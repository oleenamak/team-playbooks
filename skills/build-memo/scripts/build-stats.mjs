#!/usr/bin/env node
// Counts what a build cost, from Claude Code session transcripts and the project's git repo.
// No dependencies. Usage:
//   node build-stats.mjs --session <id-or-path> [--session ...] [--repo <path>]
//        [--since 2026-12-06T04:00] [--until 2026-12-06T21:19] [--gap 5] [--exclude app/editions] [--json]
// --session  a transcript .jsonl path, or a session id (looked up under ~/.claude/projects/*/).
//            Repeat it when a build spanned several sessions. Subagent transcripts are included.
// --since/--until  count only events in this window (ISO time, UTC unless an offset is given).
// --gap      minutes: a pause longer than this counts as time away (default 5).
// --bot      regex for commit authors that are bots, e.g. a scheduled job (default: [bot]|github-actions).
// --verbose  also list every cost line found, so you can check what the spend total adds up.
// --exclude  repo paths left out of the line count (repeatable); lockfiles are always left out.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, basename, dirname } from 'node:path';
import { homedir } from 'node:os';
import { execFileSync } from 'node:child_process';

const args = { session: [], exclude: [], gap: 5, bot: '\\[bot\\]|github-actions' };
for (let i = 2; i < process.argv.length; i++) {
  const k = process.argv[i].replace(/^--/, ''), v = process.argv[i + 1];
  if (k === 'json' || k === 'verbose') { args[k] = true; continue; }
  if (Array.isArray(args[k])) args[k].push(v); else args[k] = v;
  i++;
}
if (!args.session.length) { console.error('Give at least one --session <id-or-path>'); process.exit(1); }

const PROJECTS = join(homedir(), '.claude', 'projects');
function findSession(s) {
  if (existsSync(s)) return s;
  for (const d of readdirSync(PROJECTS)) {
    const p = join(PROJECTS, d, `${s}.jsonl`);
    if (existsSync(p)) return p;
  }
  throw new Error(`No transcript found for ${s}`);
}
const since = args.since ? Date.parse(args.since) : -Infinity;
const until = args.until ? Date.parse(args.until) : Infinity;
const inWindow = (r) => { const t = Date.parse(r.timestamp || ''); return !Number.isNaN(t) && t >= since && t < until; };
const readJsonl = (p) => readFileSync(p, 'utf8').split('\n').filter(Boolean).flatMap((l) => { try { return [JSON.parse(l)]; } catch { return []; } });

const textOf = (c) => typeof c === 'string' ? c : (c || []).filter((b) => b.type === 'text').map((b) => b.text).join(' ');
function isPrompt(r) {
  if (r.type !== 'user' || r.isMeta || r.isCompactSummary || r.isSidechain) return false;
  const c = r.message?.content;
  if (Array.isArray(c) && c.some((b) => b.type === 'tool_result')) return false;
  const t = textOf(c).trim();
  return t && !t.startsWith('<') && !t.startsWith('[Request interrupted');
}

const s = { prompts: 0, interrupts: 0, toolCalls: 0, toolsByName: {}, outTokens: 0, cacheRead: 0, cacheWrite: 0, freshIn: 0,
  subagents: 0, spendInLogs: 0, spendLines: 0, times: [] };
const seenMsg = new Set(), seenTool = new Set(), spendSeen = new Set(), spendList = [];
const SPEND = /≈ \$(\d+\.\d{2})/g; // cost lines a build prints; see SKILL.md

function countAssistant(r) {
  const m = r.message;
  for (const b of m.content || []) if (b.type === 'tool_use' && !seenTool.has(b.id)) {
    seenTool.add(b.id); s.toolCalls++; s.toolsByName[b.name] = (s.toolsByName[b.name] || 0) + 1;
  }
  // One API response is split across several transcript lines that repeat its usage: count each id once.
  if (seenMsg.has(m.id)) return;
  seenMsg.add(m.id);
  const u = m.usage || {};
  s.outTokens += u.output_tokens || 0; s.cacheRead += u.cache_read_input_tokens || 0;
  s.cacheWrite += u.cache_creation_input_tokens || 0; s.freshIn += u.input_tokens || 0;
}

for (const id of args.session) {
  const main = findSession(id);
  for (const r of readJsonl(main).filter(inWindow)) {
    s.times.push(Date.parse(r.timestamp));
    if (isPrompt(r)) s.prompts++;
    else if (r.type === 'user' && textOf(r.message?.content).startsWith('[Request interrupted')) s.interrupts++;
    if (r.type === 'assistant' && r.message) countAssistant(r);
    if (r.type === 'user' && Array.isArray(r.message?.content)) for (const b of r.message.content) {
      if (b.type !== 'tool_result') continue;
      const t = typeof b.content === 'string' ? b.content : textOf(b.content);
      // The same cost line often shows up twice (live output, then a log tail): count each distinct line once.
      for (const line of t.split('\n')) if (SPEND.test(line) && !spendSeen.has(line.trim())) {
        spendSeen.add(line.trim()); SPEND.lastIndex = 0;
        for (const m of line.matchAll(SPEND)) s.spendInLogs += +m[1];
        s.spendLines++; spendList.push(`${r.timestamp.slice(0, 16)}  ${line.trim().slice(0, 140)}`);
      } else SPEND.lastIndex = 0;
    }
  }
  const subDir = join(dirname(main), basename(main, '.jsonl'), 'subagents');
  if (existsSync(subDir)) for (const f of readdirSync(subDir).filter((f) => f.endsWith('.jsonl'))) {
    const rows = readJsonl(join(subDir, f)).filter(inWindow);
    if (rows.length) s.subagents++;
    for (const r of rows) if (r.type === 'assistant' && r.message) countAssistant(r);
  }
}

s.times.sort((a, b) => a - b);
const gapMs = args.gap * 60_000;
let active = 0;
for (let i = 1; i < s.times.length; i++) active += Math.min(s.times[i] - s.times[i - 1], gapMs);
const elapsed = s.times.length ? s.times.at(-1) - s.times[0] : 0;

// ---------- git ----------
let git = null;
if (args.repo) {
  const g = (...a) => execFileSync('git', ['-C', args.repo, ...a], { encoding: 'utf8', maxBuffer: 1 << 26 }).trim();
  const CODE = /\.(m?js|cjs|jsx|tsx?|html?|css|scss|py|rb|go|rs|swift|kt|java|php|sh|sql|vue|svelte)$/i;
  const OTHER = /\.(ya?ml|toml|md|json|webmanifest|svg)$/i;
  const LOCK = /(^|\/)(package-lock\.json|yarn\.lock|pnpm-lock\.yaml|bun\.lockb|Cargo\.lock|poetry\.lock)$/;
  const files = g('ls-files').split('\n').filter((f) => f && !LOCK.test(f) && !args.exclude.some((e) => f === e || f.startsWith(e.replace(/\/?$/, '/'))));
  let code = 0, other = 0;
  for (const f of files) {
    const p = join(args.repo, f);
    if (!existsSync(p) || statSync(p).size > 2_000_000) continue;
    const n = readFileSync(p, 'utf8').split('\n').filter((l) => l.trim()).length;
    if (CODE.test(f)) code += n; else if (OTHER.test(f)) other += n;
  }
  const log = g('log', '--format=%an|%s').split('\n').filter(Boolean);
  const bot = new RegExp(args.bot, 'i');
  git = { codeLines: code, otherLines: other, commits: log.filter((l) => !bot.test(l.split('|')[0])).length, botCommits: log.filter((l) => bot.test(l.split('|')[0])).length };
}

const hm = (ms) => `${Math.floor(ms / 3_600_000)} h ${Math.round((ms % 3_600_000) / 60_000)} min`;
const k = (n) => n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : `${Math.round(n / 1000)}k`;
const out = {
  hands_on: hm(active), hands_on_minutes: Math.round(active / 60_000), elapsed: hm(elapsed),
  first_event: s.times.length ? new Date(s.times[0]).toISOString() : null,
  last_event: s.times.length ? new Date(s.times.at(-1)).toISOString() : null,
  prompts: s.prompts, interrupts: s.interrupts, tool_calls: s.toolCalls, subagents: s.subagents,
  output_tokens: s.outTokens, cache_read_tokens: s.cacheRead, cache_write_tokens: s.cacheWrite, fresh_input_tokens: s.freshIn,
  spend_in_logs_usd: +s.spendInLogs.toFixed(2), spend_lines_found: s.spendLines, spend_lines: spendList,
  ...(git ? { code_lines: git.codeLines, other_lines: git.otherLines, commits: git.commits, bot_commits: git.botCommits } : {}),
  top_tools: Object.entries(s.toolsByName).sort((a, b) => b[1] - a[1]).slice(0, 8),
};
if (args.json) { console.log(JSON.stringify(out, null, 2)); process.exit(0); }
console.log(`Hands-on time     ${out.hands_on}  (pauses over ${args.gap} min left out; ${out.elapsed} start to finish)
Prompts           ${out.prompts}  (+${out.interrupts} interrupted)
Agent tool calls  ${out.tool_calls}  (${out.subagents} subagents)
Agent tokens      ${k(out.output_tokens)} out, ${k(out.cache_read_tokens)} cached in, ${k(out.cache_write_tokens + out.fresh_input_tokens)} new in
API spend in logs $${out.spend_in_logs_usd}  (${out.spend_lines_found} cost lines found; check them)` +
(git ? `\nCode shipped      ${out.code_lines} lines code, ${out.other_lines} lines config/docs (blank lines left out)
Commits           ${out.commits} by you or the agent, ${out.bot_commits} by bots` : ''));
if (args.verbose) console.log('\nCost lines found:\n' + spendList.join('\n'));

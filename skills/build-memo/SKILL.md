---
name: build-memo
description: Write a build memo in Oleena's voice about something she just built with Claude, with a resource scorecard (hours, prompts, tool calls, lines, commits, API spend, tokens) measured the same way every time and logged to a running ledger so build efficiency can be compared across projects. Use when she asks for a build memo, project write-up, retro or "what it took" summary of a build, or to log or compare a build's resources, even if she doesn't say "memo".
---

# Build memo

A build memo tells another builder-operator what Oleena built, why, what it took, how it works and what she learned. Its other job is measurement: every memo fills the same resource scorecard, and every scorecard goes in `ledger.csv` here, so she can see whether she's building faster over time.

The first memo, the model for this one: "Daily Digest: building my own AI-edited morning paper" (https://claude.ai/artifact/PxZSVyKrbpyZJwRRmzncMZ). Its sections are in ../../templates/build-memo.md.

## 1. Load the voice

Read her voice docs from GitHub before writing a word:

```bash
for f in 02-voice 03-tone-modes 04-style-guide 05-lexicon; do gh api "repos/oleenamak/team-playbooks/contents/brand-voice" --jq ".[] | select(.name | startswith(\"$f\")) | .download_url" | xargs curl -sL; done
```

Use the **memo** tone mode. If GitHub is unreachable, these are the rules that mattered most last time:
- Italic TL;DR up top. Numbers before narrative.
- Decisions as "**Label**—Verdict." Em dashes with no spaces. US spelling. Sentence-case headings.
- First person, plain and direct, a little dry. Builder-to-builder: technical detail is welcome, jargon for its own sake isn't.
- Never: authentic, leverage, seamless, robust.

## 2. Ask before drafting

Ask these in one message, numbered, so she can answer by number. Skip any the conversation already answers, and say what you already know for each one you skip.

1. Why did you build it? What was the itch, and is it a personal tool or for others?
2. What inspired it (a product, a post, a person)? Link it if there's one.
3. What makes it worth writing about? If the thing itself is common, what's the angle (what it says about you, a decision, a surprise)?
4. What's the honest worry or limitation you'd admit to another builder?
5. Who's reading, and what do you want them to do after?
6. What would you do next?
7. Anything you want left out (private details, a client name, cost)?

Wait for her answers. If she says "answer them yourself", draft answers from the conversation and mark each as your guess.

## 3. Measure the build

Find the session or sessions the build happened in: transcripts are in `~/.claude/projects/<folder>/<session-id>.jsonl`, and the current session's id is the newest file there. Set the window from her first prompt about this project to just before she asked for the memo, so writing the memo isn't counted as building.

```bash
node ~/.claude/skills/build-memo/scripts/build-stats.mjs \
  --session <id> [--session <id2>] --since <first prompt ISO> --until <memo request ISO> \
  --repo <project repo> --exclude <generated data folders> --bot '<scheduled-job author>|\[bot\]' --verbose
```

Then check what the script can't know:
- **API spend:** `--verbose` lists every "≈ $" cost line it found in tool output. Drop any line that's an estimate or example, not a real run. Add runs that happened outside the session (cloud runs, CI); ask her or check the provider console if they're not in the logs. If the project prints no cost lines, ask her for the console figure.
- **Idea to live:** from her first prompt to the first time she could use it for real (on her phone, deployed, shared). Read it off the transcript.
- **Redos:** times she rejected a result and it had to be built again ("nah", "not like that"). Count them from her prompts.
- **Features shipped:** list the user-visible things that shipped, one line each, and count them. Prompts per feature = prompts ÷ features.
- **Running cost:** what it costs per run or per month, if it runs on a schedule.

Report the numbers to her with how each was counted before putting them in the memo.

## 4. Draft the memo

Create it as a Claude Doc (load the docs skill first) unless she asks for a file. Follow ../../templates/build-memo.md: its section order, the resource table, and the "How it's counted" column, so the numbers stay comparable. Keep facts to what the conversation, repo and her answers show.

The "What it took" section compares this build with the earlier rows in `ledger.csv`: one or two sentences on what got faster or slower and the likely reason. On the first row there's nothing to compare yet, so say so.

## 5. Log it

Append one row to `~/.claude/skills/build-memo/ledger.csv` with the same columns. Use the measured numbers from step 3, not rounded memo copy. Put anything unusual in `notes` (a cloud run estimated, a session missing). Tell her the row was added and show the last few rows as a small table.

## Counting rules (why the numbers are comparable)

- **Hands-on time:** sum of gaps between transcript events, each capped at 5 minutes, so time away doesn't count. Keep `--gap 5` every time.
- **Prompts:** her typed messages. Tool results, system notes and "[Request interrupted]" don't count.
- **Tool calls:** every tool the agent called, subagents' calls not included.
- **Tokens:** each API response counted once (the transcript repeats usage on every line of a split response, so naive sums double it). Subagent tokens are included.
- **Code shipped:** non-blank lines in tracked code files at HEAD. Config/docs (yaml, md, json, svg) counted separately. Lockfiles and generated data excluded.
- **Commits:** all commits except those by bots or scheduled jobs.

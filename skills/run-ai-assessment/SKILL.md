---
name: run-ai-assessment
description: Builds Oleena's monthly AI Assessment report (what she built, how she works with AI, cost, time, leverage and outcomes) from records across every platform she uses. Use on @run-ai-assessment, /run-ai-assessment, "run my AI assessment" or "monthly build report".
reads: [skills/run-ai-assessment/references/template.md, skills/run-ai-assessment/references/collection-prompt.md, skills/run-ai-assessment/references/metrics.md, brand-voice/, the previous month's report]
writes: [one report doc per month, a link to it in Heptabase, a reply under the journal line]
---

# Run the AI Assessment

Once a month, turn scattered AI work into one honest report: what got built, how she works with AI, what it cost, how much time it took, how much it multiplied her, and what it actually produced. The report proves she's AI-native to employers. It also tells her whether she's improving or just staying busy.

**Done means:** a report in the template in `references/template.md`, in her voice, with every number sourced or marked unknown, compared to last month, and linked from Heptabase.

## Step 1: Set the window

- Default: the previous calendar month. If a report already exists, start the day after it ended.
- Find last month's report. Every section compares against it. The first report is the baseline.

## Step 2: Collect the records

Pull what you can reach directly, then ask her for the rest. Don't wait on her to start.

**Pull directly (if connected):**
- **GitHub:** merged and open PRs and commits across her repos (`team-playbooks`, `oleenamak.ca`, `morning-edit` and any new ones), with dates.
- **Heptabase:** journals for the window, especially tagged lines and their 🤖 replies, plus the `rnd` scope cards and build memos.
- **The activity log**, if one exists (see `references/metrics.md`). It's the most reliable source.
- **Calendar:** interviews, recruiter calls, case-study sessions, and any blocks named for builds.
- **Email:** receipts and invoices for AI tools.

**Ask her for, in one message:**
- The answers from the collection prompt (`references/collection-prompt.md`), run in each platform you can't reach: Claude, Claude Cowork, ChatGPT, Grok Bot, Hermes, Gemini and anything new.
- The AI charges from her card statement, if receipts are missing.
- Her by-hand estimate for the top 5 builds (for leverage). Never estimate this yourself.

## Step 3: Build the inventory

1. Merge every record into one list of builds. One row per build, deduplicated across platforms.
2. Put each build in one category: **Apps and tools**, **Agents, skills and automations**, **Artifacts and research**, or **Tests and experiments**.
3. Give each build one status: **Shipped**, **In progress**, **Stalled**, **Abandoned** or **Unverified**. "Unverified" means a record claims it but nothing confirms it.
4. Anything you can't identify goes in a "Not yet identified" list with its date and platform, and isn't counted.

## Step 4: Work out the metrics

Use the definitions and methods in `references/metrics.md`: **Cost**, **Time**, **Leverage** and **Outcomes**. Show this month next to last month. A number you can't source is "Unknown", never a guess. A rough estimate is labeled "estimate".

Scores (Proficiency, Productivity, Ambition) stay marked "to rework" until she defines the rubric. Productivity is measured against outcomes, not output.

## Step 5: Write the report

Follow `references/template.md` section by section.

- Write in her voice (`brand-voice/`, operator memo mode): first person, short, concrete, numbers before narrative, bad news stated plainly. **Recommendations** is the exception: it's your take, labeled as such.
- **Progress** opens with a timeline: descriptive phase names and contextual milestones ("Started my GitHub skills library"), not a list of every build.
- **Current Operating System** is a left-to-right flow (capture → agents → skills → drafts queue → her decision → shipped), with the context-engine loop underneath. Update last month's diagram rather than starting over.
- Keep tables to three or four columns and list only the main builds.

## Step 6: Deliver and close the loop

1. Create the report as a doc, titled `AI Assessment: <month range>`.
2. Link it from her Heptabase, on the `rnd` card for the AI Assessment Report.
3. If a journal line triggered the run, reply under it: "🤖 <agent>: ✅ Report ready", with the link and the one-line headline.
4. Pull the "Next Steps" into the journal as tasks only if she asks.

## Never

- Never invent a number, date, build or outcome. Unknown is an answer.
- Never estimate her leverage for her.
- Never put card numbers, account balances or anything beyond monthly totals in the report.
- Never publish or share the report. It's private by default.
- Never commit report contents to this repository. It's public.

## Before you finish

- [ ] Every build appears once, with one category and one status
- [ ] Every metric is sourced, labeled as an estimate, or marked "Unknown"
- [ ] Each metric is compared with last month (or marked as the baseline)
- [ ] The TL;DR names the one thing to fix
- [ ] Progress and Current Operating System have their visuals
- [ ] The report is linked from Heptabase and the loop is closed

## Platform notes

- **Claude (chat or Cowork):** create the report as a Claude Doc. Use connected GitHub, Heptabase, Calendar and Gmail for Step 2.
- **Claude Code:** write the report as `reports/ai-assessment-<YYYY-MM>.md` in a private repo she names. Never in `team-playbooks`.
- **Other agents:** run Step 2 from whatever you can reach, and ask her for the rest.

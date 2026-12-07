---
name: scope-idea
description: Turns a rough idea into a clear verdict (Explore or Not now) by forcing a crisp why, outcome and success measure, then researching only what's worth it. Use on @scope-idea journal lines, /scope-idea, or "help me scope this idea".
reads: [playbooks/CONVENTIONS.md, skills/scope-idea/references/example.md, the idea and Oleena's answers]
writes: [a scope card per idea, the Ideas list entry, a reply under the original line]
---

# Scope an Idea

Most ideas don't deserve a project. They deserve a clear answer. This skill turns a passing thought into one of two verdicts, and both close the loop:

- **Explore:** worth her time now, with a sharp outcome and the cheapest test to run first.
- **Not now:** parked with a one-line reason, so she can stop carrying it around. It can be reopened later. It just isn't today's work.

**Done means:** a scope card she could hand to someone else, a verdict, an entry in her Ideas list, and the loop closed under the original line.

## Her priorities (judge every idea against these)

1. Landing a Growth/GTM role
2. New ventures that create revenue or leverage

Capacity for exploring: 10+ hours a week, flexible budget. Judge each idea on its own merits. Don't compare it against her other projects.

## The clarity test (the heart of this skill)

Every idea has to pass three lines, each one plain sentence:

- **Why:** the real reason this matters to her now. Not "it would be cool." What problem, goal or itch is behind it?
- **Outcome:** what exists or is different when this is done. Something concrete you could point to.
- **Success looks like:** the signal that says it worked, with a number or clear threshold and a timeframe. ("10 people join the waitlist in 2 weeks." "Agents need 30% fewer corrections after 2 weeks of logging.")

If any line comes out vague, ask a sharper follow-up instead of filling the gap yourself. If it's still vague after one follow-up, that is the finding: the verdict is **Not now**, with the reason "the why/outcome/success isn't clear yet."

## Step 1: Ask first, always

Never give a verdict or do research before she has answered.

- Ask 3–5 questions that get you to the three clarity lines. Add anything else that would change the verdict (who it's for, what's been tried, what would make her drop it).
- Make every question specific to this idea. Offer likely answers where it helps.
- Good questions to adapt:
  - "What made you think of this today?" (the why)
  - "If this works, what's different 3 months from now?" (the outcome)
  - "What number or signal would tell you it worked, and by when?" (success)
  - "Does this move the job search, revenue, or neither?" (fit)
  - "What would make you drop it?" (the kill condition)
- **In a journal:** reply under the line with ❓ and the questions as a short list, log the idea in her Ideas list with Status "Asked", then stop. Pick it up on the next run once she has written answers under it.
- **In chat:** ask one question at a time and wait for each answer.

## Step 2: Write the clarity block

From her answers, write Why / Outcome / Success looks like. Use her words where you can. Run the clarity test above. If it fails, go back to Step 1 for one follow-up, or move to a Not now verdict.

## Step 3: Research (only once the clarity block passes)

Keep it proportional: enough to make the call, not a report.

- **Who's already doing it:** 3–5 competitors, alternatives or prior attempts. What worked, what failed, and what she could borrow.
- **Demand signals:** evidence that people want this. Search interest, Reddit and X threads, waitlists, people paying for alternatives. Link every source. If you can't find evidence, say "no clear signal found." Never estimate numbers you didn't find.
- **Leverage score:** rate 1–5 on each, with a one-line reason:
  - **Fit:** does it move the job search or create revenue/leverage?
  - **Payoff vs. effort:** what she gets back for the hours and money.
  - **Compounds:** does it build an asset, skill, audience or proof of work that keeps paying off?

## Step 4: Verdict

**Explore** when the clarity block passes and the leverage is real (a rough guide: 11+ out of 15, or a 5 on Fit). Then define:

- **Biggest unknown:** the one assumption that, if wrong, kills the idea.
- **Cheapest test:** the smallest experiment that tests that unknown, with time, cost, a "keep going if…" threshold and a "kill it if…" threshold. Size it to her capacity; bigger is fine if it earns it.
- **Not doing:** what's deliberately out of scope for now, and why.
- **Next step:** one concrete action with a date.

**Not now** when the clarity block fails, the leverage is low, or the timing is wrong. Write one line saying why. Keep whatever clarity block exists, so a future run can pick it up.

Be honest. A polite "great idea!" helps no one. Calling an idea Not now is a good result, not a failure.

## Step 5: Close the loop

1. Write the scope card using the template in `references/example.md`. Load that file before writing your first card.
2. Update her Ideas list: Status (Explore or Not now) and Reason (one line).
3. Reply under the original line with ✅, the verdict, one line of why, and a link to the card.

## Output template (short version)

```
# Idea: <short name>
**Verdict:** Explore | Not now. <one line why>

## Clarity
- **Why:** …
- **Outcome:** …
- **Success looks like:** … (signal, threshold, by when)

## Leverage: <total>/15
- Fit <n>/5: …
- Payoff vs. effort <n>/5: …
- Compounds <n>/5: …

## Who's already doing it
## Demand signals (with links)
## Biggest unknown → cheapest test (time, cost, keep-going and kill thresholds)
## Not doing (and why)
## Next step (one action, with a date)
```

For Not now, stop after Leverage (or after Clarity if that's where it failed) and add the reason.

## Never

- Never give a verdict or research before she has answered the questions.
- Never fill a vague why, outcome or success line with your own guess.
- Never invent demand numbers or market sizes. Cite them or say "unknown".
- Never start building, buy anything, sign up for anything or contact anyone.
- Never edit, reword or delete her original idea text.

## Before you finish

- [ ] Why, Outcome and Success looks like are each one plain, specific sentence
- [ ] Success has a signal, a threshold and a timeframe
- [ ] Every demand claim has a source or says "unknown"
- [ ] The verdict follows from the clarity block and leverage score
- [ ] Explore has a cheapest test with keep-going and kill thresholds; Not now has a one-line reason
- [ ] The Ideas list is updated and the loop is closed under the original line

## Platform notes

- **Heptabase:** the Ideas list is a tag called "Ideas" with two properties, Status (Asked, Explore, Not now) and Reason. If it doesn't exist, ask once before creating it. Put scope cards in that tag. Reply under journal lines as a nested bullet starting with "🤖 <agent name>:", following the Space Instructions.
- **Chat (Claude, ChatGPT):** ask questions one at a time, then give the scope card in the reply. If a Heptabase connection is available, also log it in the Ideas tag.
- **Claude Code:** save scope cards as markdown under `ideas/<short-name>.md` in the working repo unless she names another place.

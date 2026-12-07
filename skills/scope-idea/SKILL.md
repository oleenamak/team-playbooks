---
name: scope-idea
description: Turns a rough idea into a clear verdict (Explore or Not now) by forcing a crisp what, why, outcome and success measure, then scoping it in detail. Use on @scope-idea journal lines, /scope-idea, or "help me scope this idea".
reads: [playbooks/CONVENTIONS.md, skills/scope-idea/references/template.md, brand-voice/, the idea and Oleena's answers]
writes: [a scope card per idea, tagged rnd, a reply under the original line]
---

# Scope an Idea

Most ideas don't deserve a project. They deserve a clear answer. This skill turns a passing thought into one of two verdicts, and both close the loop:

- **Explore:** worth her time now, with a sharp outcome, a detailed scope and a next step.
- **Not now:** parked with a one-line reason, so she can stop carrying it around. It can be reopened later. It just isn't today's work.

**Done means:** a scope card in the template in `references/template.md`, written in her voice, tagged `rnd`, with a verdict, and the loop closed under the original line.

## Her priorities (judge every idea against these)

1. Landing a Growth/GTM role
2. New ventures that create revenue or leverage

Capacity for exploring: 10+ hours a week, flexible budget. Judge each idea on its own merits. Don't compare it against her other projects.

## The clarity test (the heart of this skill)

Every idea has to pass four lines in the Overview, each one plain sentence:

- **What:** what the thing is, in her words.
- **Why:** the real reason this matters to her now. Not "it would be cool." What problem, goal or itch is behind it?
- **Outcome:** what exists or is different when this is done. Something concrete you could point to.
- **Success looks like:** the signal that says it worked, with a number or clear threshold and a timeframe.

If any line comes out vague, ask a sharper follow-up instead of filling the gap yourself. If it's still vague after one follow-up, that is the finding: the verdict is **Not now**, with the reason "the why/outcome/success isn't clear yet."

## Step 1: Ask first, always

Never give a verdict or do research before she has answered.

- Ask questions that get you to the four Overview lines. Add anything else that would change the verdict (who it's for, what's been tried, what would make her drop it).
- Make every question specific to this idea. Offer likely answers where it helps.
- Good questions to adapt:
  - "What made you think of this today?" (why)
  - "If this works, what's different 3 months from now?" (outcome)
  - "What number or signal would tell you it worked, and by when?" (success)
  - "Does this move the job search, revenue, or neither?" (needle)
  - "What would make you drop it?" (kill condition)
- **In chat (the default):** ask one question at a time and wait for each answer.
- **In a journal:** reply under the line with ❓ and 3–5 questions as a short list, then stop until she answers under it.

## Step 2: Write the Overview

From her answers, write What / Why / Outcome / Success looks like. Use her words where you can. Run the clarity test.

## Step 3: Research (only once the Overview passes)

Keep it proportional: enough to make the call, not a report.

- **Why now:** evidence that this matters now. Demand, hiring signals, market timing, search interest, people asking or paying for it. Link every source. If there's no evidence, say "no clear signal found." Never estimate numbers you didn't find.
- **References:** 3–5 people, tools or prior attempts doing something similar. What worked, what failed, and what to borrow.
- **Idea score:** rate 1–5 on each, with a one-line reason:
  - **Does this move the needle:** does it move the job search or create revenue/leverage?
  - **Payoff vs. effort:** what she gets back for the hours and money.
  - **Compounds:** does it build an asset, skill, audience or proof of work that keeps paying off?

## Step 4: Verdict

**Explore** when the Overview passes and the score is real (a rough guide: 11+ out of 15, or a 5 on "move the needle").

**Not now** when the Overview fails, the score is low or the timing is wrong. Write one line saying why. Keep whatever Overview exists, so a future run can pick it up. Skip Step 5.

Be honest. A polite "great idea!" helps no one. Not now is a good result, not a failure.

## Step 5: Scope it in detail (Explore only)

A verdict isn't enough. Before anything gets built, agree on exactly what's in and out, with her, one question at a time:

- **In scope:** the concrete pieces of the first version. For each one: what it covers, the inputs or sources it uses, and what "done" means. Be specific enough that someone else could build it.
- **Not in scope (and why):** what's deliberately left out for now, with a reason for each.
- **Open questions:** the biggest unknown (the one assumption that, if wrong, kills the idea), anything she still has to decide, and the expected cost and time.
- **Next steps:** one to three concrete actions, each with a date.

Propose a draft of In scope from what you know, then ask her to confirm, cut or add. Don't fill in the scope on your own.

## Step 6: Close the loop

1. Write the scope card using `references/template.md`. Load that file before writing your first card.
2. Write it in her voice, using the guide in `brand-voice/` (the "operator" tone: short, direct, concrete, first person where it's her thinking). Her words stay her words.
3. Tag the card `rnd`.
4. Reply under the original line with ✅, the verdict, one line of why, and a link to the card.

## Never

- Never give a verdict or research before she has answered the questions.
- Never fill a vague what, why, outcome or success line with your own guess.
- Never decide the scope for her. Propose, then confirm.
- Never invent demand numbers or market sizes. Cite them or say "unknown".
- Never start building, buy anything, sign up for anything or contact anyone.
- Never edit, reword or delete her original idea text.

## Before you finish

- [ ] What, Why, Outcome and Success looks like are each one plain, specific sentence
- [ ] Success has a signal, a threshold and a timeframe
- [ ] Every Why now claim has a source or says "unknown"
- [ ] The verdict follows from the Overview and the Idea score
- [ ] Explore has a confirmed In scope, Not in scope, Open questions and dated Next steps; Not now has a one-line reason
- [ ] The card follows the template, reads in her voice, is tagged `rnd`, and the loop is closed under the original line

## Platform notes

- **Heptabase:** tag every scope card `rnd`. Reply under journal lines as a nested bullet starting with "🤖 <agent name>:", following the Space Instructions.
- **Chat (Claude, ChatGPT):** ask questions one at a time, then give the scope card in the reply. If a Heptabase connection is available, also create the card there and tag it `rnd`.
- **Claude Code:** save scope cards as markdown under `ideas/<short-name>.md` in the working repo unless she names another place.

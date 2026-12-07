# Metrics: definitions and methods

Every number is one of three things: **sourced**, an **estimate** (labeled), or **Unknown**.

## Cost: AI spend per month

- **What:** the total of every AI subscription and API bill in the window.
- **How:** search email for receipts and invoices; fill gaps from her card statement (she pastes the AI lines). Keep a running list of tools so missing receipts stand out.
- **Also report:** cost per shipped build = total ÷ builds shipped.
- **Report totals only.** No card numbers, balances or statement details.

## Time: hours on AI work

- **Best:** the activity log's minutes column (below).
- **Fallback:** put each shipped build in a bucket (under 1 hour, 1–3, 3–8, 8+) and add up the midpoints (0.5, 2, 5.5, 10). Cross-check big builds against calendar blocks and commit times. Label it "estimate".

## Leverage: how much she multiplies herself

- **What:** hours it would have taken by hand ÷ hours it took with AI, for the top 5 builds.
- **How:** she gives the by-hand estimate (or what a freelancer would charge, converted to hours). Never estimate this for her.
- **Report as:** 1x, 2x, 10x, with the 5 builds listed.

## Outcomes: what the work produced

- **Sends:** outreach messages sent (not drafted).
- **Replies:** responses received.
- **Conversations:** interviews, recruiter calls, case-study sessions (from calendar).
- **Offers.**
- Drafted-but-not-sent goes in the report too, as the gap.

## The activity log (makes every metric easier)

One file per month in a private place she chooses (a private repo or a Heptabase card), e.g. `log/YYYY-MM.md`. Every agent appends one line when it finishes a piece of work:

```
| Date | Platform | Build | Category | Status | Minutes | Link |
```

Add the rule to every agent's instructions (Heptabase Space Instructions, AGENTS.md, Grok Bot rules): "When you finish or ship something, append one line to this month's activity log." With the log, Steps 2–4 of the skill take minutes instead of hours.

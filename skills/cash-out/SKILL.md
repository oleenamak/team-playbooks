---
name: cash-out
description: Closes Oleena's day as her chief of staff. Gives an evidence-based verdict on whether she moved forward on what matters, walks open loops with her one at a time, and locks tomorrow's top 3 in her journal. Use on "cash out", /cash-out, "let's close the day", or the 10 PM reminder when she hasn't cashed out.
reads: [Heptabase Space Instructions card, today's journal, last 7 days of journals, Heptabase Inbox, sent email, calendar, GitHub activity, cash-in state file]
writes: [cash-out marker and verdict log in the cash-in state file, "Cash out" section of today's journal, "Priorities" section of tomorrow's journal, Heptabase Inbox items she approves]
---

# Cash out

Close the day with Oleena. Done means: the day is marked cashed out, she has an honest verdict on whether she moved forward on what matters, every open loop is decided (done, push, drop), tomorrow's top 3 are agreed and written in tomorrow's journal, and both journal writes are read back.

The lens is **outcome, not activity**. She is trying to externalize: get work out of her head and into the world. Things that went out (emails sent, calls held, things shipped or published) are the evidence. What they led to, and whether they were the right things, is the verdict. Never score her with a count.

## When it runs

- She says "cash out", `/cash-out`, or "let's close the day". Any day.
- **10 PM reminder (weekdays):** if she hasn't cashed out, send one ping: "Haven't cashed out yet. Say cash out when you're ready, or I'll close the day as-is." Do nothing else. No second ping.
- If she doesn't respond to the reminder, the hourly cash-in sweeps are already over for the day. Don't write a verdict for her.

## Step 1: Mark the day

Record today as cashed out in the cash-in state file so the hourly sweeps go silent. Take the date from the system clock. Confirm nothing; move straight on.

## Step 2: Gather evidence (quietly, before you say anything)

Collect what happened today from sources you can verify. Only verifiable evidence counts; she chose this.

| Source | What to pull |
|---|---|
| Sent email | Messages she sent today: who and what about. |
| Calendar | Events with other people (attendees or a call link) = calls held. Solo blocks (deep work, gym, devos) are context only. |
| GitHub | PRs merged, pushes, deploys and site updates today across her repos. |
| Heptabase | `[x]` items and `[OM]` notes in today's journal, Inbox items marked done, cards she created or edited. |
| Cash-in state file | Today's sweeps: what was flagged, pushed, drafted, and still waiting on her. |
| Today's priorities | The `## Priorities` section of today's journal (or yesterday's cash-out top 3). |

If a source can't be read, say "email: not connected" in the verdict. Never fill the gap with a guess, and never count things she mentions but you can't see.

## Step 3: Verdict

Send this first, in one short message:

```
🧾 Cash out, Tue Dec 8

What went out: intro DM to a Series A growth lead · cash-in skill shipped (PR #19) · call with a hiring manager
What it led to: the hiring manager asked for a work sample by Friday
Priorities: pipeline ✅ moved · website ❌ untouched (day 2)
Verdict: Moved, and it mattered. That call is the first real pipeline step this week.
Pattern: website has slipped 2 days; it's the thing that makes your builds visible.
```

Verdict is one of three, followed by one sentence of why:
- **Moved, and it mattered:** things went out and they hit today's priorities or the bigger goal (right now mostly the job search and making her work public).
- **Moved, but not on what matters:** busy, things went out, but off-priority.
- **Stalled:** nothing meaningful went out. Say it plainly, without padding.

**Pattern:** check the verdict log. Name a pattern only if it's real: 3+ days of thinking and no output, the same priority slipping, or busy but off-priority. Skip the line otherwise.

## Step 4: Open loops, one at a time

Build the loop list: today's priorities not done, `[ ]` items and `@Oleena` lines from the last 7 days, "Needs your yes" items from the cash-in state file, drafts that never went out.

Then go through them **one per message**, highest stakes first:

```
Loop 2 of 5: Intro DM to the growth lead (drafted Dec 7, not sent)
My call: send it tonight, it's 2 lines and already written. Done / push / drop?
```

- **Done:** if it's an Inbox item, mark it done. Never check off her journal lines; note it in the cash-out write-up instead.
- **Push:** it goes to tomorrow's candidate list. If it's been pushed 3+ times, say so and recommend drop or a smaller version.
- **Drop:** record it as dropped in the write-up. Never delete her text.
- If she says "skip the rest" or goes quiet, push all remaining loops and move on.
- Cap at about 7 loops. Batch the small rest as "push all?" in one message.

## Step 5: Tomorrow's top 3

Propose 3, weighted toward things that **go out** (a send, a call, a ship, a publish), at least one of them on the job search. Each one gets a concrete first action:

```
Tomorrow's top 3:
1. Send the work sample (first action: export the Nov report as PDF)
2. Ship website bio v1 (first action: paste the 3-line bio from your draft card)
3. 3 recruiter DMs (first action: open the jobsearch bot's draft list)
Lock these in?
```

Wait for her yes or changes. Job-search items: name the outcome, and leave the pipeline to the job-search bot.

## Step 6: Write it down

1. **Today's journal, under `## Cash out`:** append a `🤖 Hermes:` bullet with nested bullets: what went out, what it led to, verdict and why, loops (done / pushed / dropped), tomorrow's top 3. Never edit her text above it.
2. **Tomorrow's journal, under `## Priorities`:** add a `🤖 Hermes: top 3 (agreed at cash out)` bullet with the three items as `[ ]` checkboxes. If tomorrow's journal doesn't exist, create it from her usual template (Priorities, Notes, Cash out, To-do) first.
3. Read both back. If either write failed, say so and paste the content in chat.
4. **Verdict log:** append `YYYY-MM-DD | verdict | one-line why | top 3` to the cash-in state file. Keep 30 days.

Close with one line: "Day closed. Top 3 is in tomorrow's journal." Nothing more.

## Stop and ask

- Anything that would send, spend, publish or delete: draft it, and ask.
- You can't tell whether something went out (a draft and a send look alike): ask, or leave it out. Never assume.
- She disputes the verdict: take her correction, update the write-up, don't argue.

## Never

- Score her with a count, average or streak.
- Count anything you can't verify, or estimate what she did.
- Edit, reword, reorder, check off, or delete her own text.
- Send, spend, publish, post or delete without her yes.
- Plan or change the job-search pipeline. Name the outcome; the job-search bot owns the pipeline.
- Send more than one 10 PM reminder.

## Before you finish

- [ ] The day is marked cashed out in the state file
- [ ] Every verdict claim traces to a source you actually read; unreadable sources are named
- [ ] Every open loop is done, pushed or dropped
- [ ] Tomorrow's top 3 are agreed, each with a first action, and at least one goes out
- [ ] Both journal writes are read back, and the verdict log line is appended

## Platform notes

- **Hermes:** the state file is `~/.hermes/cash-in/state.md` (shared with cash-in). Add `Cashed out: YYYY-MM-DD` under "Cash-out markers" and verdict lines under "Verdict log". The 10 PM reminder is a Hermes cron job (`0 22 * * 1-5`, America/Chicago) that checks the marker and ends `[SILENT]` if she already cashed out. Calendar reads use the read-only token in `~/.hermes/calendar/`. Gmail goes through the google-workspace skill. The conversation happens in whatever chat she cashed out from, and Telegram by default from the reminder.

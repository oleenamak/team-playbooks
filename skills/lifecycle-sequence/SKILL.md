---
name: lifecycle-sequence
description: Turns an approved lifecycle brief into a rulebook (decision spec), a dry run of the rules on customer data, sequence maps and per-message specs, ready for copy. Use after Gate 1 on a lifecycle (email, push, in-app, SMS) campaign, or when someone says "write the rulebook", "map the sequence" or "what does each message need to say".
reads: [playbooks/CONVENTIONS.md, templates/lifecycle-rulebook.md, templates/lifecycle-sequences.md, approved brief, decisions.md, research summary, customer data snapshot]
writes: [campaigns/<campaign>/rulebook/, campaigns/<campaign>/sequences.md, campaigns/<campaign>/decisions.md, campaigns/<campaign>/campaign-record.md]
---

# Lifecycle Sequence

The brief sets the frame: the moments, the menu of messages and offers, and the limits. A decision engine picks, per person, which moments they get, which version, on which channel, or nothing. This skill writes the frame down precisely enough that:

- an engine (or a Braze Canvas) can run it
- a writer can write copy from it

We write **one spec per message version, not one sequence per segment.** The engine combines the versions into many paths per person; copy only has to cover the versions.

Read ../../playbooks/CONVENTIONS.md first. Load the approved brief (exact version), decisions.md, the research summary and the customer data snapshot. If the data doesn't say, the answer is unknown.

## 1. Check the inputs

Stop and ask if any of these are missing.

| Needed | Why |
| --- | --- |
| Brief with a recorded Gate 1 approval and its version, including conditions | The rulebook must match what was approved |
| Asks (offers or actions), audiences, key moments with dates, channels | These are the menu the engine chooses from |
| Limits: max messages, gap, per-channel caps, quiet hours, exits | Guardrails the engine can't break |
| Control group share and how it is assigned | No control, no read on what the campaign caused |
| Customer snapshot with: reachability, opt-ins per channel, activity, purchase history, the fields that make a message specific (place, distance, balance) | The dry run needs real fields, not assumed ones |

Campaign data stays in the private campaign folder. Never commit it to this repository.

## 2. Write the rulebook

Draft `campaigns/<campaign>/rulebook/rulebook.md` from ../../templates/lifecycle-rulebook.md. In order:

1. **Who's in.** Eligibility as yes/no rules on named fields.
2. **Which ask.** Ordered rules, where the first match wins. Each person gets one main ask, plus an optional second ask that ranks one step lower. Write down who gets nothing and why.
3. **Control group.** A fixed share, assigned from a stable hash of the person ID so reruns don't reshuffle it. Control gets nothing, including banners, but is logged.
4. **Menu.** One row per moment × version, with:
   - date
   - ask
   - who qualifies
   - channel order (first available wins)
   - priority (1 = keep first under the cap)
5. **Limits and tie-breaks:**
   - cap, gap, SMS cap
   - what doesn't count toward the cap (in-app, banners)
   - busy-person skip
   - quiet hours, exits
   - the in-app fallback when a moment is capped
6. **Blanks.** Each fill-in field and where it comes from. Place and offer claims come from confirmed sources only.
7. **Log fields and skip reasons.** Every decision is logged, sent or not: `person_id, group, ask, ask_rule, moment, date, variant, channel, decision, reason, blanks…, rule_version`.

Use the same audience rule order the brief was sized with. If counts don't match the brief, the rule order is wrong. Fix the rules, not the brief.

## 3. Dry-run the rules on the snapshot

Write a small rules engine for the campaign at `campaigns/<campaign>/rulebook/run_rules.py`. Use only the Python standard library. It reads the snapshot and writes `decision_log.csv` and `plan_summary.md`. Assume no one converts during the run, so message counts are the most a person could get.

Then check the plan:

```bash
python3 skills/lifecycle-sequence/scripts/check_plan.py campaigns/<campaign>/rulebook/decision_log.csv --id-col person_id --max-outbound 4 --min-gap-days 2 --max-sms 1
```

It prints the following and exits 1 if any limit is broken:
- people per ask and group
- average messages per person, overall and per ask
- people who get nothing
- sends per version and channel
- skip reasons
- who sees each version first
- the top paths per ask
- the limit checks

Fix anything it flags, then look for design problems. Each of these turned up in real use:
- **A second ask crowding out the main ask under the cap.** Rank second asks one step lower.
- **A reminder that is many people's first message.** Its spec must fully explain the offer.
- **One ask over the volume guardrail while the average is fine.** Move a moment to in-app for people who already got the launch.
- **A rule that never fires**, for example an SMS already used up by an earlier moment.
- **The same place named in every message.**

Put each fix you make in decisions.md. List the problems you don't fix as "Things to look at before go-live" in the rulebook.

## 4. Write the sequences and message specs

Draft `campaigns/<campaign>/sequences.md` from ../../templates/lifecycle-sequences.md.

- **Part 1: one sequence per ask.**
  - the story arc in a line
  - who's in
  - the exit
  - the moments table: job in the story, typical channel, reach from the log
  - the five most common real paths from the check output
- **Part 2: one spec per version.**
  - job
  - must say
  - can assume (has this person seen anything before?)
  - must not claim
  - blanks
  - CTA → destination
  - channels and formats
  - evidence, if any
- **Copy order:** versions grouped by due date. The first moment's copy is due before the first send.
- **Open before copy is final:** unknown terms, destinations, brand voice, SMS sender.

Rules for every message spec:
- Each message works on its own.
- One concrete reason per message.
- Offer terms are placeholders until finance confirms them.
- Use no claim the brief or data doesn't support.

## 5. Record and hand off

- Update campaign-record.md: stage, current versions of rulebook and sequences, next action.
- Add any new decisions to decisions.md.
- Present results using the output contract in CONVENTIONS.md.
- End with the one decision Oleena needs to make. This is usually approving the sequences so copy can start, launch messages first.

This skill doesn't write copy, build in Braze or send anything. Copy is Gate 2.

## Gotchas

- **People with zero visits can still be buyers.** Past gift card or credit buyers may never have visited. Decide on purpose whether they're eligible, and match the brief's sizing.
- **Fatigue fields in a snapshot only describe one day.** In a dry run, the busy-person check is only valid at the first moment. Say so; live, it is checked at every moment.
- **A channel can disappear mid-plan.** If SMS is a moment's only remaining channel and has already been used, skip and log `no_channel`. Don't crash on an empty channel.
- **Counts in prose drift.** Recompute every number in sequences.md from the log before handing off.

# Rulebook (decision spec) · [Campaign ID]

**Version:** v0.1 · [status] · [date]
**Built from:** [brief.md vX (Gate 1 decision, date, conditions)] · [decisions.md IDs]
**Engine:** [V1 rules: run_rules.py / Braze Canvas / other]
**Outputs:** [decision_log.csv · plan_summary.md]

This is the hand-off between the brief and the engine. For each person and moment it says: send which version on which channel, or send nothing.

## 1. Who's in

A person is eligible if all of these are true:
- [not unsubscribed, not in the global holdout]
- [opted in to at least one channel]
- [activity or purchase condition]

## 2. Which ask each person gets

Check the rules in order; the first match wins.

| # | Rule (named fields) | Ask | People |
|---|---|---|---|
| 1 | | | |
| — | Everyone else | Nothing from this campaign | |

[Second ask, if any, and who gets it. Groups that never get an offer, and why.]

## 3. Control group

- [Share] of eligible people, assigned from a stable hash of the person ID before launch.
- Control gets nothing from this campaign, including banners. It is logged.

## 4. The menu: moments, who qualifies, channel

Channels are tried in order; the first one the person can receive is used. Priority 1 is kept first under the cap.

| Moment | Date | Ask | Version | Who qualifies | Channel order | Priority |
|---|---|---|---|---|---|---|
| | | | | | | |

[Definitions used above, e.g. "app-active", "location fresh". Who gets nothing, and why that's intended.]

## 5. Limits and tie-breaks

| Rule | Value |
|---|---|
| Outbound messages (email, push, SMS) per person | max [n] |
| Gap between outbound messages | at least [n] days |
| SMS per person | max [n] |
| Doesn't count toward the cap | [in-app notifications, banners] |
| Busy people | [n]+ marketing messages in the last 7 days → skip that moment |
| Quiet hours | [ ] |
| Exit | [action] → leaves that ask |

**Over the cap:**
- Keep the moments with the best priority; if two tie, keep the earlier date.
- A second ask ranks one step lower than the main ask.
- A moment that loses out falls back to in-app if its channel list allows it. Otherwise it is skipped and logged.

## 6. Filling in the blanks

| Version | Blank | Source (confirmed facts only) |
|---|---|---|
| | | |

## 7. Decision log

`person_id · group · ask · ask_rule · moment · date · variant · channel · decision · reason · [blanks] · rule_version`

**Skip reasons:**
- control_group
- no_moment_fits
- no_channel
- fatigue
- cap
- too_soon_after_last_message
- [campaign-specific]

## 8. What the rules produce

[Paste from check_plan.py: people per ask and group, average messages per person, share who get nothing, limit checks. State the assumption that no one converts during the run.]

## 9. Example people

| Person | Who they are | What the engine decides |
|---|---|---|
| | | |

[Include one person per ask, one who gets nothing, and one in control.]

## 10. Things to look at before go-live

1. [Design problems found in the dry run and not fixed, each with an option]

## 11. How this grows up

| Stage | What changes |
|---|---|
| V1 | Fixed rules and priorities |
| V2 | Same menu and limits; learns which version and channel work for whom from the log |
| V3 | Adds uplift: holds offers back from people who'd act anyway |

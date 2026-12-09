# Campaign skill catalog

| Skill | Owner | Canonical instructions |
| --- | --- | --- |
| Discovery | Chief of Staff | [campaign-discovery](campaign-discovery/SKILL.md) |
| Research | Assigned research worker | [campaign-research](campaign-research/SKILL.md) |
| Brief | Marketing Lead; Chief of Staff may cover | [campaign-brief](campaign-brief/SKILL.md) |
| Landing page copy | Marketing Lead; Chief of Staff may cover | [landing-page](landing-page/SKILL.md) |
| Lifecycle sequence (rulebook, dry run, message specs) | Marketing Lead; Chief of Staff may cover | [lifecycle-sequence](lifecycle-sequence/SKILL.md) |
| Skill builder (interview, research, draft and store a new skill) | Any agent | [skill-builder](skill-builder/SKILL.md) |
| Scope an idea (clarity test, research, Explore or Not now verdict) | Any agent; runs on @rnd | [scope-idea](scope-idea/SKILL.md) |
| AI Assessment report (monthly: builds, cost, time, leverage, outcomes) | Any agent; runs on @run-ai-assessment | [run-ai-assessment](run-ai-assessment/SKILL.md) |
| Build memo (write-up of a build with a resource scorecard, logged to a local ledger) | Any agent | [build-memo](build-memo/SKILL.md) |
| Cash in (hourly chief-of-staff sweep: triage tagged lines, push stuck tasks, next move) | Hermes (chief of staff); runs on /cash-in | [cash-in](cash-in/SKILL.md) |
| Cash out (close the day: outcome verdict, open loops one by one, tomorrow's top 3) | Hermes (chief of staff); runs on /cash-out | [cash-out](cash-out/SKILL.md) |
| R&D Lead (scout builds with receipts, test on real work, challenge plans to 10x) | R&D Lead agent; runs on @r-d-lead | [r-d-lead](r-d-lead/SKILL.md) |

These are repository skill definitions, not automatically installed runtime agents. Explicitly load the relevant SKILL.md in GrokBot/T3 unless its harness is configured to discover it. Keep this repository canonical; do not maintain independently edited installed copies. Read setup in ../setup/campaign-brief.md.

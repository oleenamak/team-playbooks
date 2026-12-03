# Sequences and message specs · [Campaign ID]

**Version:** v0.1 · [status] · [date]
**Built from:** [brief vX] · [rulebook vX] · [decision_log.csv, snapshot date]
**Used by:** copy (Gate 2), design (Gate 3), build (Gate 4)

## How to read this

There is one sequence per ask. Each is a frame: the moments in order, what each message does in the story, and when a person leaves. The engine decides, per person, which moments they get and on which channel. [n] people follow [n] different paths, built from [n] message versions.

Copy writes one version per message, not one sequence per segment.

## Rules for every message

1. **It works on its own.** [n] people's first message is a "reminder", so every message must explain the offer in one line.
2. **One concrete reason per message:** a place, a date, an amount.
3. **Offer terms match live terms.** Use `{placeholders}` until confirmed.
4. **Place and claim facts come from confirmed sources only.**
5. [Campaign-specific rules, e.g. no visit discounts]

---

# Part 1 · The sequences

## [A. Ask name] · "[one-line arc]"

**Who:** [audience, count in sequence]
**Story:** [offer → why now → last call]
**Exit:** [action] → leaves this sequence

| Moment | Date | Message | Job in the story | Typical channel | People |
|---|---|---|---|---|---|
| | | | | | |

**Most common real paths** ([x]% of this ask, from check_plan.py):

| People | Path |
|---|---|
| | |

[Notes for copy, e.g. a reminder that is many people's first message, or a place that repeats.]

---

# Part 2 · Message specs

## Channel formats (confirm against the actual templates)

| Channel | Parts | Working limits |
|---|---|---|
| Email | Subject · preheader · hero · headline · 1–2 body blocks · CTA · terms | Subject ≤ 45, preheader ≤ 90 |
| Push | Title · body · deep link | Title ≤ 40, body ≤ 100 |
| In-app notification | Headline · one line · button | Headline ≤ 40, line ≤ 90, button ≤ 20 |
| In-app banner | Headline · subline · button · image | Headline ≤ 35, subline ≤ 60 |
| SMS | Brand prefix + message + opt-out | ≤ 160 chars total, plain text |

**Blanks available:** [field: range, typical value]
**Destinations:** [deep links, or "unknown: confirm with product"]

### [version_name] · [moment] · [date]
- **Job:**
- **Must say:**
- **Can assume:** [what this person has or hasn't seen]
- **Must not:**
- **CTA:** [label] → [destination]
- **Channels:** [channel (people)]
- **Evidence:** [if any]

---

## What copy needs, in order

| Priority | Versions | Why |
|---|---|---|
| 1 · by [date] | [first moment's versions, banners] | First send |

## Open before copy is final

1. [Offer terms (owner)]
2. [Destinations (owner)]
3. [Brand voice]
4. [SMS sender and opt-out wording]

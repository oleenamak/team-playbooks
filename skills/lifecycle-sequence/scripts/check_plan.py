"""Check a lifecycle decision log against its limits and summarise the plan.

Usage:
  python3 check_plan.py decision_log.csv [--id-col person_id] [--max-outbound 4]
                        [--min-gap-days 2] [--max-sms 1] [--outbound email,push,sms] [--top-paths 5]

Expects one row per decision with at least: <id-col>, group (sequence/control), ask,
moment, date (YYYY-MM-DD, blank for no-moment rows), variant, channel, decision (send/skip), reason.
Banners (channel == "banner") are counted separately and never as messages.
Exits 1 if any limit is broken, so it can gate a build.
"""
import argparse, csv, sys
from collections import Counter, defaultdict
from datetime import date

ap = argparse.ArgumentParser()
ap.add_argument("log")
ap.add_argument("--id-col", default="person_id")
ap.add_argument("--max-outbound", type=int, default=4)
ap.add_argument("--min-gap-days", type=int, default=2)
ap.add_argument("--max-sms", type=int, default=1)
ap.add_argument("--outbound", default="email,push,sms")
ap.add_argument("--top-paths", type=int, default=5)
a = ap.parse_args()
OUT = set(a.outbound.split(","))

rows = list(csv.DictReader(open(a.log)))
if not rows or a.id_col not in rows[0]:
    sys.exit(f"Column '{a.id_col}' not found. Columns: {list(rows[0]) if rows else 'none'}")
pid = a.id_col

group, ask = {}, {}
for r in rows:
    group[r[pid]] = r["group"]; ask[r[pid]] = r["ask"]
sends = [r for r in rows if r["decision"] == "send" and r["channel"] != "banner"]
outbound = [r for r in sends if r["channel"] in OUT]
seq = [p for p, g in group.items() if g == "sequence"]
n_out = Counter(r[pid] for r in outbound)
fmt = lambda n: f"{n:,}"

print("## People per ask\n\n| Ask | Sequence | Control |\n|---|---|---|")
for k in sorted(set(ask.values())):
    print(f"| {k} | {fmt(sum(1 for p in seq if ask[p] == k))} | "
          f"{fmt(sum(1 for p, g in group.items() if g == 'control' and ask[p] == k))} |")

print("\n## Messages per person (sequence group)\n\n| Ask | People | Avg outbound | Get nothing |\n|---|---|---|---|")
for k in sorted(set(ask[p] for p in seq)) + ["ALL"]:
    ids = [p for p in seq if k == "ALL" or ask[p] == k]
    if not ids: continue
    print(f"| {k} | {fmt(len(ids))} | {sum(n_out.get(p, 0) for p in ids) / len(ids):.2f} | "
          f"{100 * sum(n_out.get(p, 0) == 0 for p in ids) / len(ids):.0f}% |")
print(f"\nAlso: {fmt(sum(r['channel'] == 'inapp' for r in sends))} in-app notifications, "
      f"{fmt(sum(1 for r in rows if r['channel'] == 'banner' and r['decision'] == 'send'))} banners.")

print("\n## Sends by version and channel\n\n| Moment | Version | Channel | Sends |\n|---|---|---|---|")
for (m, v, c), n in sorted(Counter((r["moment"], r["variant"], r["channel"]) for r in sends).items()):
    print(f"| {m} | {v} | {c} | {fmt(n)} |")

print("\n## Skip reasons (sequence group)\n\n| Reason | Decisions |\n|---|---|")
for k, n in Counter(r["reason"] for r in rows if r["decision"] == "skip" and r["group"] == "sequence").most_common():
    print(f"| {k} | {fmt(n)} |")

paths = defaultdict(list)
for r in sends:
    if r["group"] == "sequence": paths[r[pid]].append((r["date"], r["variant"], r["channel"]))
print("\n## First message people get (check its spec explains the offer)\n\n| Version | People |\n|---|---|")
for k, n in Counter(min(v)[1] for v in paths.values()).most_common():
    print(f"| {k} | {fmt(n)} |")

print("\n## Most common paths per ask")
for k in sorted(set(ask[p] for p in seq)):
    ids = [p for p in seq if ask[p] == k]
    c = Counter(" → ".join(f"{v}:{ch}" for _, v, ch in sorted(paths.get(p, []))) or "(nothing)" for p in ids)
    top = c.most_common(a.top_paths)
    print(f"\n**{k}**: {fmt(len(ids))} people, {len(c)} distinct paths; top {len(top)} cover "
          f"{100 * sum(n for _, n in top) / len(ids):.0f}%\n\n| People | Path |\n|---|---|")
    for p, n in top: print(f"| {fmt(n)} | {p} |")

# limit checks
by = defaultdict(list)
for r in outbound: by[r[pid]].append(date.fromisoformat(r["date"]))
sms = Counter(r[pid] for r in outbound if r["channel"] == "sms")
checks = [
    (f"No one over {a.max_outbound} outbound messages", max(n_out.values(), default=0) <= a.max_outbound),
    (f"No one over {a.max_sms} SMS", max(sms.values(), default=0) <= a.max_sms),
    (f"No two outbound messages under {a.min_gap_days} days apart",
     all((ds[i + 1] - ds[i]).days >= a.min_gap_days for ds in map(sorted, by.values()) for i in range(len(ds) - 1))),
    ("Control group gets nothing", not any(r["group"] == "control" and r["decision"] == "send" for r in rows)),
]
print("\n## Limit checks\n")
for name, ok in checks: print(f"- {'PASS' if ok else 'FAIL'}: {name}")
sys.exit(0 if all(ok for _, ok in checks) else 1)

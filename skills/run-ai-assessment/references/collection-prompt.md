# Collection prompt

Paste this into each platform that can't be reached directly. Replace the dates. Every platform answers in the same format, so the answers merge cleanly.

```
I'm putting together a record of everything I've built and how I've worked with AI between <START DATE> and <END DATE>. Use everything you can see about me: our chat history, memory, projects, files, saved instructions and any logs. Only report what you have evidence for. If you're unsure of something, write "unsure". Never guess or fill gaps.

Answer in exactly this format:

## Platform: <your name, e.g. ChatGPT>

### 1. Builds
A table with one row per thing I built, set up, automated or shipped (apps, agents, skills, prompts, workflows, docs, sites, experiments):
| Name | Date(s) | What it does (1 line) | Why I built it | Tools/models used | Status (shipped / in progress / abandoned) | Evidence (chat title, link or file) |

### 2. How I worked
- What I mostly used you for (research, building, writing, planning, ops…)
- Recurring workflows or routines we ran together
- Skills, custom instructions, saved prompts or agents I created here
- Roughly how often I used you (daily, weekly, occasionally)

### 3. Then vs. now
- How I worked with you at the start of this period vs. now: what changed, with specific examples

### 4. Wins and misses
- 3 things that worked well, with specifics
- 3 things that failed, stalled or got abandoned, and why

### 5. Notable decisions
- Decisions I made in our chats about tools, setup or direction, with dates

### 6. Gaps
- Anything you can't see that would matter for this record
```

Once the activity log is in use (see `metrics.md`), this prompt only fills the gaps the log misses.

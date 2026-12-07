---
name: skill-builder
description: Builds a new reusable skill from a rough idea through a one-question-at-a-time interview, GitHub research, drafting and testing. Use when Oleena says "build me a skill", "turn this into a skill" or "I need a skill for...".
reads: [playbooks/CONVENTIONS.md, skills/README.md, existing skills/*/SKILL.md]
writes: [skills/<name>/SKILL.md, skills/<name>/references/*, skills/README.md]
---

# Skill Builder

Turn a rough idea ("I want a skill that...") into a skill that works the first time, stored in GitHub so any platform can use it. Do it in five phases, in order: **Interview → Brief → Research → Draft → Test & store.** Don't skip ahead. A skill written before the interview is a guess.

## Phase 1: Interview

Ask clarifying questions before writing anything.

- **One question at a time.** Wait for her answer, then choose the next question based on what she said. Follow up when an answer is vague ("Can you give me an example?"), and skip ahead when it already covers later questions.
- **Ask as many as the skill needs, within reason.** Usually 6–12 questions. Stop when you could fill in every line of the Phase 2 brief with confidence. If you pass ~15, wrap up with sensible defaults instead of asking more.
- **Skip anything already answered** by the request, the conversation, or what you know about her setup. Never ask a question you could answer yourself.
- Keep each question short. Offer 2–4 likely answers as options when that helps, using a multiple-choice question tool if one is available, and always leave room for her own answer.
- Show progress now and then ("A couple more and I'll have enough") so the interview doesn't feel endless.

Cover these, roughly in this order:

1. **Purpose:** what job does this skill do, and what problem goes away once it exists?
2. **Trigger:** when should it run? Ask for 2–3 real example requests, in her words, including journal tags or slash commands. Her journal tag for a skill is always `@<skill-name>`, so no need to ask about tag names.
3. **Where it runs:** Claude (chat), Claude Code, Heptabase (shared by every agent connected to her space), ChatGPT, or several of these. The GitHub copy is always the source; this answer decides where else to install it.
4. **Inputs:** what does it get each time? A journal line, a file, a URL, a pasted draft, nothing?
5. **Workflow:** how does she do this by hand today, step by step? Which steps need judgment and which are mechanical?
6. **Outcome:** what exactly comes out (a card, a doc, a reply, a file), in what format, where does it go, and how long is it?
7. **Quality bar:** what does great look like and what does bad look like? Ask for an example of each if she has one.
8. **Guardrails:** what must it never do? When must it stop and ask?
9. **Tools and voice:** apps or connectors it needs (Heptabase, Gmail, Todoist, web search), and whether output should be in her voice (if so, use the brand voice in `brand-voice/`).

## Phase 2: Brief

Play it back in one short block and get a yes before researching:

- **Name and command:** a verb-first, lowercase, hyphenated name (e.g. `scope-idea`). The journal tag is the same name: `@scope-idea`.
- **One-sentence job**
- **Runs when:** the triggers
- **Takes in / Puts out:** the inputs and the outcome
- **Steps:** 3–7 of them
- **Never:** the guardrails
- **Installed on:** the platforms from question 3, plus GitHub

If she changes anything, update the brief. Don't restart the interview.

## Phase 3: Research

Find 3–5 existing skills that do something similar, and learn from them. Don't copy them.

- **Where to look:** `anthropics/skills`, `obra/superpowers`, curated "awesome-claude-skills" lists, skills.sh, claudemarketplaces.com, and a GitHub search for `SKILL.md` plus the skill's keywords. Check this repo's `skills/` too, so the new skill doesn't overlap one she already has.
- **Read the actual SKILL.md** of the best matches, not just their READMEs.
- **For each one, note:**
  - What to **steal**: structure, a clever step, a good output template, a guardrail
  - What to **avoid**: bloat, vague triggers, steps that assume tools she doesn't have
- **Rules:**
  - Don't paste others' text into her skill. Rewrite every borrowed idea in your own words, and respect licenses.
  - Prefer recent, maintained repos. Skip anything that downloads or runs code without saying so.
- **Report back in a few lines:** the top patterns you're borrowing, with links. Then move straight to drafting.

## Phase 4: Draft

Write the skill to these standards. Where `playbooks/CONVENTIONS.md` (the "Skill format" section) says something different, follow it.

**Format**
- Use the open Agent Skills format: a folder named after the skill, holding a `SKILL.md` with YAML frontmatter, plus optional `references/` and `scripts/` folders.
- Frontmatter: `name`, `description`, `reads`, `writes` (per CONVENTIONS.md).
- `name`: same as the command name and the folder name. It must not contain "claude" or "anthropic".
- `description`: the single most important line, because agents use it to decide whether to run the skill. One sentence on what it does, then one sentence on when to use it, with her real trigger phrases.

**Body**
- Open with 1–2 lines on what the skill produces and what "done" means.
- Phases or steps follow, in imperative voice ("Read the line. Restate the idea.").
- Spell out exactly when to stop and ask instead of guessing.
- Include an output template or a filled-in example. One real example beats a page of rules.
- Put guardrails in a short "Never" list.
- End with a "Before you finish" checklist the agent runs on its own output.

**Style**
- Keep it tight: well under the ~300–500 line cap. Move long reference material (examples, style guides) into `references/` and say exactly when to load each file.
- Use concrete examples from her world (her projects, her tags) over generic ones.
- Write it so a fresh agent with only this file and the request can do the job.
- **Keep it platform-agnostic.** Describe actions in plain terms ("search the web", "create a card in Heptabase", "ask the user") and never name one platform's internal tools, so Claude, ChatGPT, Heptabase's agent or any other agent can follow it. If a platform needs special handling, put it in a short "Platform notes" section at the end, or in `references/platforms.md`.
- This repository is public. Never put credentials, client details or private records in a skill.

## Phase 5: Test & store

**Test before handing it over:**
1. Run the draft against 2 of her real example requests from Phase 1, either for real or by walking through the steps.
2. Check that both would produce what she described, that the triggers would fire on her wording, and that nothing would fire on unrelated requests.
3. Fix what breaks. Tell her in 1–2 lines what the test changed.

**Store it in GitHub, every time.** The `oleenamak/team-playbooks` repo is the source of truth, and every platform copy comes from it.
- Save the folder at `skills/<name>/SKILL.md`.
- Add a row for it to the catalog table in `skills/README.md`.
- Commit on a branch and open a pull request with a clear title (e.g. `Add scope-idea skill`). She merges it.
- To update an existing skill, edit it in place. Never create a second copy.
- If you can't push from where you are, give her the files and the exact commands to commit them. Don't tell her it's stored until the push has actually gone through.

**Then install it where it runs** (from Phase 1, question 3):
- **Claude:** offer it as a saved skill, or send a packaged `.skill` file if it has extra files.
- **Claude Code:** point `~/.claude/skills/` at a clone of the repo, or copy the folder in.
- **Heptabase:** add a line for its `@<skill-name>` tag to the Space Instructions (who handles it, what it does), and create it as a Heptabase Skill using the same instructions. Show her the name, command and one example first, and create it only after she says yes.
- **Other platforms:** paste the SKILL.md contents into that platform's instructions or skills feature, with a note pointing back to the GitHub copy.

If she wants formal evals or trigger tuning afterwards, hand off to a dedicated skill-evaluation tool.

## Never

- Never write the skill before the brief is confirmed.
- Never ask several questions in one message.
- Never copy another skill's text verbatim.
- Never keep a skill only on one platform. The GitHub copy comes first.
- Never merge, install or overwrite a skill without her yes.

## Before you finish

- [ ] The description says what the skill does **and** when to use it, using her trigger words
- [ ] Every step is something an agent can actually do
- [ ] There's at least one concrete example or output template
- [ ] Stop-and-ask points and guardrails are explicit
- [ ] It passed both test requests
- [ ] Nothing in the body depends on one platform's internal tools
- [ ] It's in `skills/<name>/`, listed in `skills/README.md`, and the pull request is open
- [ ] It's installed everywhere she said it should run

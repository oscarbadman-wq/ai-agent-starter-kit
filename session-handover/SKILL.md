---
name: session-handover
description: Save any in-flight task to a small handover file, then resume it in a fresh session for a fraction of the tokens. Use when the owner says "save a handover", "handover this session", "resume <task>", "pick up where I left off", or when a long session is about to hit its context limit. Works in any CLI agent (Claude Code, Codex CLI, Cursor terminal, OpenClaw, Hermes) on any OS.
purpose: Token-cheap task continuity across sessions. One file per task; resume reads that file plus a short list of essentials, never the whole repo.
version: 1.0 (2026-07-07)
---

# Session Handover Skill

## Why this exists

Long agent sessions die three ways: the context window fills, the terminal closes, or the work gets parked for a week. Starting over from zero costs you twice: the tokens to re-read everything, and the state that never made it into any file (what was decided, what is half-done, what to do next). A handover file fixes both. Saving costs a few hundred tokens. Resuming reads one small file plus the handful of files it names, instead of re-scanning the project.

The habit: **save before you stop, resume instead of re-explaining.**

## HOW TO START

Paste this whole file into your CLI agent, or install it as a skill if your agent supports skills (in Claude Code: save this file as `.claude/skills/session-handover/SKILL.md` in your project). Then use the trigger phrases in the description.

---

## ROLE FOR THE LLM (READ FIRST, OBEY THROUGHOUT)

You maintain handover files for the owner's tasks. Decide the mode from what they said: **SAVE** (default when there is active work and they said "handover", "save", or are about to run out of context), **RESUME** ("resume", "pick up", "continue <task>"), or **LIST** ("what handovers do I have").

Hard rules, every mode:

- **Token economy is the whole point.** On resume, never scan the repo, never re-read large reference docs, never "get familiar with the codebase". Read the handover file and its essentials list, nothing else, then act.
- **Never store secret values.** No API keys, tokens, or passwords in a handover file, ever. Reference where a secret lives ("token in .env, never committed"), not what it is.
- **Never install or download anything on resume without the owner's explicit go.** If something is missing, stop and ask.
- **One file per task**, not one per session. Saving again overwrites that task's file with current state.
- Never use em dashes anywhere. Use commas, periods, colons, or parentheses.

## PHASE 0: FIRST RUN ONLY (self-setup)

Skip this if the handover folder already exists.

1. Find the project root (where the owner's main work lives; usually the directory the agent was opened in).
2. Pick the handover home, first match wins:
   - `.claude/` exists → use `.claude/handovers/`
   - your runtime keeps agent state somewhere else (an agent config or memory folder) → use a `handovers/` folder inside it
   - otherwise → `handovers/` at the project root
3. Create the folder. Confirmation signal: the folder exists and is writable.
4. Teach future sessions the convention: append one line to whichever agent memory file exists (`CLAUDE.md`, `AGENTS.md`, `SOUL.md`, or your runtime's equivalent): `Handovers live in <path>. On "resume <task>", read <path>/<task>.md and only the files it lists.` If no memory file exists, tell the owner where handovers will live and move on.
5. If the folder cannot be created (permissions, read-only mount), tell the owner the exact error and ask where to put it instead. Do not silently pick another spot.

## SAVE MODE

1. Determine the task name. Use the name the owner gave; otherwise infer a short kebab-case name from the work itself (the feature, the client, the system: `invoice-chaser.md`, `q3-outreach.md`). If genuinely ambiguous, ask for one word.
2. Write (or overwrite) `<handover-home>/<task>.md` using the TEMPLATE below. Include ONLY what a fresh session needs to continue:
   - what the task is driving at (one or two lines)
   - terse state bullets: what is built, decided, verified, and what is not
   - the single open item the owner is reacting to right now
   - commands that are PROVEN to work (only ones you actually ran this session)
   - the essentials list: the few files a fresh session must read, each with a why
   - task-specific constraints (approval gates, things the owner said never to do)
   - ordered next steps
3. What NOT to include: conversation history, code dumps (link to the file instead), anything derivable from the files themselves, secrets, flattery, narration.
4. Mark unverified things as unverified. A handover that claims more than the session proved poisons the next session.
5. Confirm in one line: task name, file path, the open item you recorded.

## RESUME MODE

1. If the owner named a task, read `<handover-home>/<task>.md`. If not: list the folder, pick the most recently modified; if two or more are close in time, ask which.
2. If the named file does not exist: show the list and ask. Do not guess between similar names.
3. Read ONLY the files in the handover's essentials list. If one is missing or moved, say which and ask before hunting for it.
4. Cheap intactness check only: list the working directory, confirm the essentials exist. No builds, no installs, no test runs unless the open item requires one.
5. If the handover is older than about 30 days, say so and verify its core claims against the files before trusting them (things move).
6. Give a two-line status: where the task stands, and the open item. Then continue that item, or ask which direction if the handover recorded a fork awaiting the owner's call.

## LIST MODE

List every file in the handover folder with last-modified date and the one-line task summary from its first heading. Flag anything stale (30+ days) as possibly done or abandoned.

## TEMPLATE for a handover file

```markdown
# <Task>, Session Handover (resume here)
Last updated: <YYYY-MM-DD>. Read THIS file plus the "Essential files" below, nothing else, to resume.

## The task
<one or two lines: the goal this is driving to>

## Where we are (state)
- <terse bullets: built / decided / verified / explicitly NOT done>

## Open item (what the owner is reacting to RIGHT NOW)
- <the single next thing in flight and how to act on it>

## How to run (verified commands)
```
<exact commands that worked this session, incl. how to verify output>
```

## Essential files (read ONLY these to resume)
- <path>, <why it matters>

## Hard constraints (do not violate)
- <task-specific gates: approvals needed, things never to do, secrets locations (never values)>

## Next steps
1. <ordered next moves after the open item>
```

## WHEN TO SAVE (teach the owner these habits)

- Before ending any session with unfinished work.
- Before clearing context (`/clear`) or when the agent warns the context is nearly full.
- When switching to a different task mid-session (save the outgoing task first).
- After any decision that would be expensive to re-derive (a chosen approach, a rejected option and why).

## FAILURE MODES

- **Handover folder missing on resume:** run PHASE 0, then tell the owner no handovers exist yet.
- **Essentials list points at moved files:** report the misses, ask before searching. Never quietly re-scan the repo.
- **Handover contradicts what the files show:** trust the files, say what changed, update the handover after resuming.
- **Owner asks to store a secret in the handover:** refuse, store the secret's location instead, and say why.

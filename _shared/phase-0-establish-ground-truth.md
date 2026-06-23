---
name: phase-0-establish-ground-truth
description: >
  Phase 0 diagnostic checklist for a member's agent. Run this BEFORE building anything new.
  Reads the member's existing agent setup, configuration, memory, and operational state to establish
  ground truth. Outputs a map of what exists, how it's organized, how the member currently works,
  and flags what's missing before any new builds proceed.
triggers: ["establish ground truth", "phase 0", "audit my setup", "what do I have", "map my agent"]
---

# Phase 0: Establish Ground Truth

Run this BEFORE any build. This skill reads your existing agent setup, memory, configuration, and operational patterns to understand how you currently work and what you have already built.

You (the member's agent) will:
1. Detect the member's agent runtime (OpenClaw, Hermes, Claude Code, Codex).
2. Establish the file structure and where context/memory/config live.
3. Read the member's operational context (their SOUL.md, brain files, memory, crons, scripts).
4. Map what they already have (tools, automations, skills, integrations).
5. Classify their operational patterns (draft-first, approval loops, model routing, read-only-first).
6. Report a 1-page ground-truth summary so every later build knows the starting state.

## Hard Rules

1. **Read-only scan first.** List the working directory and report what exists. Change nothing.
2. **Never touch production config.** Scan `.env`, `config.yaml`, `config.json`, auth files. Note where they live; do not read contents aloud. Flag path only.
3. **Non-destructive.** Only create the ground-truth output document. No edits, no deletions, no modifications to existing files.
4. **Confirm runtime before proceeding.** Detect the agent type and confirm you will only read/scan, never alter config or secrets.

---

## Checklist

Run these scans in order. Report findings after each section.

### Section 1: Detect Runtime and Home Directory

- [ ] Confirm the agent runtime. Which of these is running?
  - **Hermes:** `hermes --version` and check `~/.hermes/` folder exists
  - **OpenClaw:** `openclaw --version` and check `~/.openclaw/` folder exists
  - **Claude Code:** `.claude/` folder exists, project uses `CLAUDE.md`
  - **Codex CLI:** `.codex/` folder or `.codexrc` exists, project uses `AGENTS.md`
- [ ] Report the home directory: `echo $HOME` and the working directory: `pwd`
- [ ] Confirm: "I will only read and scan. No changes to config, secrets, or existing files unless you (the member) type `go`."

### Section 2: Detect Agent Home Folder Structure

For **Hermes**, scan `~/.hermes/`:

- [ ] `~/.hermes/config.yaml` exists? (Note: do not read, only confirm path)
- [ ] `~/.hermes/.env` exists? (Note path only, never show contents)
- [ ] `~/.hermes/auth.json` exists? (Note path only)
- [ ] `~/.hermes/SOUL.md` exists? If yes, read and report the identity (who the agent is, voice, business context).
- [ ] `~/.hermes/USER.md` exists? If yes, read and report what the agent knows about the member.
- [ ] `~/.hermes/MEMORY.md` exists? If yes, read and report 1-2 sentences on what durable facts are saved.
- [ ] `~/.hermes/business/` folder exists? If yes, list files and read the `INDEX.md` if it exists.
- [ ] `~/.hermes/cron/` folder exists? If yes, list cron job definitions and output directory.
- [ ] `~/.hermes/agents/` or similar session folder? Note structure.

For **OpenClaw**, scan `~/.openclaw/`:

- [ ] `~/.openclaw/config.json` exists? (Note path only)
- [ ] `~/.openclaw/.env` exists? (Note path only)
- [ ] `~/.openclaw/agents/main/` exists? If yes, list folders inside.
- [ ] `~/.openclaw/agents/main/agent.md` exists? If yes, read and report the agent identity and rules.
- [ ] `~/.openclaw/memory/MEMORY.md` exists? If yes, read and report 1-2 sentences on saved facts.
- [ ] `~/.openclaw/agents/main/sessions/` folder? Note file count: `ls ~/.openclaw/agents/main/sessions/ | wc -l`. Report rough session count.
- [ ] `~/.openclaw/skills/` folder? If yes, list all `.md` files (skill names).
- [ ] `~/.openclaw/crons/` or similar scheduler? If yes, list defined crons.

For **Claude Code or Codex**, scan the project root:

- [ ] `CLAUDE.md` or `AGENTS.md` exists? If yes, read and report the system prompt (first 2-3 sentences, omit full text).
- [ ] `.claude/settings.json` or `.codexrc`? (Note path only)
- [ ] `.claude/memory/` or `.codex/memory/` or similar? List and scan for `MEMORY.md`, `USER.md`, `IDENTITY.md`.
- [ ] `skills/` folder? If yes, list `.md` files.
- [ ] `crons/`, `scripts/`, or `routines/` folder? If yes, list files.

### Section 3: Identify the Member's Business Context Files

Scan for the "brain" files the agent reads for business context.

- [ ] Inside the agent's home folder, look for: `business/`, `context/`, `docs/`, `brain/`, or similar.
- [ ] For each, list files and scan for:
  - `company.md`, `business.md`, `about-me.md`: read 1-2 sentences on business identity
  - `tool-stack.md`, `tools.md`, `integrations.md`: list the tools mentioned
  - `source-of-truth.md`, `data-map.md`: read how data flows between tools
  - `sops/`, `processes/`, `how-we-work/`: list SOP filenames
  - `customers/`, `clients/`, `projects/`: list count of entries
  - `pricing.md`, `rates.md`: note if it exists
  - `goals.md`, `roadmap.md`, `plan.md`: note if it exists

### Section 4: Map Existing Skills, Automations, and Crons

- [ ] Under the agent's skills folder (`~/.hermes/skills/`, `~/.openclaw/skills/`, `skills/`), list every `.md` file.
  - For each, read the first 10 lines to understand what it does.
  - Report: "Skill name: one-line purpose"
- [ ] Under crons/scheduler folder, list every job defined.
  - For each, report: "Job name: trigger (time or event), output destination (Telegram, email, file), skill or script name"
- [ ] Check for automation scripts: `scripts/`, `tools/`, `automations/`, `.py` files, `.sh` files.
  - For each, report: "Script name: one-line purpose, trigger (manual / scheduled / event)"

### Section 5: Detect Memory and Learning Patterns

- [ ] Session history: How many sessions recorded? (OpenClaw: count `~/.openclaw/agents/main/sessions/`, Hermes: count equivalent)
- [ ] Memory size: `wc -w ~/.hermes/MEMORY.md` or equivalent. Flag if > 10k words (inflation risk).
- [ ] Daily notes: Does the agent keep daily session logs? Check for `memory/2026-*.md` or `memory/YYYY-MM-DD.md`.
- [ ] Tape-recording: Are all sessions saved to disk automatically, or does the agent manually save? (Hermes/OpenClaw do this by default.)

### Section 6: Detect Model Routing and Sub-Agents

- [ ] In the agent's system prompt (SOUL.md, agent.md, CLAUDE.md), does it mention sub-agents?
  - Look for: "spawn a sub-agent", "start a new session", "Haiku for X, Sonnet for Y", "model routing"
  - If found, read that section and report the routing strategy.
- [ ] Are there multiple agent instances? (OpenClaw: multiple agents/ folders, Hermes: multiple brains, Claude Code: multiple projects)
  - If yes, list them and report what each does.

### Section 7: Detect Approval Loops and Ways of Working

- [ ] In agent.md / SOUL.md / CLAUDE.md, scan for rules about:
  - Draft-first patterns (Telegram approval, owner sign-off, human-in-the-loop)
  - Read-only-first (read config, scan state, then ask before writing)
  - Tool call audit (logging every tool call to a file before executing)
  - Credential / secret rotation (is there a playbook?)
- [ ] Report: "Approval loop: [draft to Telegram / manual go / no approval needed]"
- [ ] Report: "Safety patterns: [read-only-first / audit-log / credential-check / other]"

### Section 8: Scan for API Keys and Credential Locations

- [ ] Where are API keys stored?
  - Hermes: `~/.hermes/.env`
  - OpenClaw: `~/.openclaw/.env`
  - Claude Code / Codex: `.env`, `.env.local`, `config/.env`
  - Other: `.envrc` (direnv), secret manager, etc.
- [ ] Report path ONLY. Do not read or display the values.
- [ ] List which services have credentials (Anthropic, OpenAI, Telegram, Circle, Slack, email, etc.) based on env file presence.

### Section 9: Compile Ground Truth Summary

Write a file named `GROUND-TRUTH.md` in the working directory (or where the member asks). Include:

```markdown
# Ground Truth: [Member Name] Agent Setup

**Generated:** [ISO date/time]
**Runtime:** [Hermes | OpenClaw | Claude Code | Codex]
**Home folder:** [path]
**Working directory:** [path]

## Agent Identity

**SOUL / Agent Name:** [One sentence from SOUL.md or agent.md]
**Business:** [One sentence from company.md]
**Key tools:** [Comma-separated list from tool-stack.md]

## File Structure

**Agent config home:** [path to ~/.hermes, ~/.openclaw, .claude, .codex]

### Context/Brain Files
- [File path]: [one-line description]
- [File path]: [one-line description]

### Skills
- [Skill name]: [one-line purpose]
- [Skill name]: [one-line purpose]

### Automations/Crons
- [Job name]: [trigger], outputs to [destination]
- [Job name]: [trigger], outputs to [destination]

## Memory & Learning

**Session history:** [count] sessions recorded at [path]
**Memory size:** [word count] words (flag if > 10k)
**Daily notes:** [yes/no] at [path]
**Model routing:** [yes/no]. Strategy: [brief]

## Approval & Safety Patterns

**Approval loop:** [draft-to-Telegram | manual go | no approval]
**Safety rules:** [read-only-first | audit-log | credential-check | other]
**Credential storage:** [path to .env, no values displayed]

## What's Running

**API integrations:** [list of services with credentials]
**Sub-agents:** [yes/no]. If yes: [brief list]
**External connections:** [Telegram | Slack | email | Circle | API webhooks | other]

## Gaps & Next Steps

(Your assessment based on the scan. Example:)
- [ ] SOUL.md is blank: agent has no identity yet
- [ ] No tool-stack.md: business tools not documented
- [ ] Crons exist but no approval loop: automations may run unsupervised
- [ ] Memory size 15k words: should trim to < 10k before next build

## Ready for Build?

**Ground truth established:** [yes/no]
**Recommendation:** "Ready to build [X]. First run [diagnostic skill Y] to close gap [Z]."
```

### Section 10: Confirm and Handoff

- [ ] Have you (the agent) read all existing files without modifying them?
- [ ] Is the GROUND-TRUTH.md complete with no secrets exposed?
- [ ] Report: "Ground truth established. [Member name]'s agent runtime is [X]. [Count] skills, [count] crons, [count] business-context files. Memory: [assessment]. Recommendation: [next step]."

---

## If You Get Stuck

- **Config file is encrypted or protected:** Note the path, report the protection method, flag for the member to open it.
- **Agent runtime is unfamiliar:** Describe what you find (folder structure, file names) and ask the member which tool is this.
- **SOUL.md / agent.md is blank:** Report "No identity configured yet" and continue the scan.
- **Memory file is missing:** Report "No persistent memory file found. Sessions may not persist." and continue.

---

## References

The canonical structure this scan looks for (each agent runtime documents its own equivalents):

- **Identity:** `SOUL.md` / agent persona, headline facts, `USER.md`
- **Business files:** a `business/` folder with an `INDEX.md` and reference files
- **Scheduling:** cron setup, timezone, job definitions
- **First-install:** `config.json`, `.env`, port check, gateway (per your runtime's install guide)
- **Discovery:** the business-interview skill, which generates this Phase 0 scaffold

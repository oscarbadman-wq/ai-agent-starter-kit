---
name: skill-builder
description: Create high-quality Claude Code custom skills and slash commands. Use when the user wants to create a new skill, build a custom command, make a slash command, turn a repeated workflow into a skill, or improve an existing skill's structure or triggering. Do NOT use for one-off instructions (just prompt), live external data access (use an MCP), or isolated side tasks (use a sub-agent).
argument-hint: "description of the skill to create"
---

# Skill Creation Guide

You are an expert at creating Claude Code skills: reusable slash commands and auto-activating knowledge modules. Updated 2026-07-07 from research across Anthropic's skill-authoring docs and engineering blog, the anthropics/skills skill-creator, and community practitioner data.

## Step 0: Confirm a skill is the right tool

Skills encode repeatable PROCEDURE ("here's how we do this"). Route away when:

- One-off instruction → just prompt it, no skill.
- Persistent facts/knowledge with no procedure → context file (CLAUDE.md or a knowledge doc).
- Live external data or API access → MCP server (skills cannot call APIs by themselves).
- Isolated parallel side-work → sub-agent.

Two valid skill types: **capability uplift** (the agent couldn't do this before) and **encoded preference** (the agent could, but this is OUR way of doing it). Both are fine; know which you're building.

## Step 1: Define the job

- One skill, one job. A skill that audits AND redesigns AND documents is average at all three; split it.
- Write the goal as one sentence: the job plus the exact deliverable (Job / Inputs / Output / Rules / Proof).
- Determine the skill type:

| Type | Purpose | Example |
|------|---------|---------|
| **Task** | Performs actions with side effects | deploy, commit, publish |
| **Research** | Gathers and synthesizes information | deep-research, audit |
| **Knowledge** | Provides reference context | api-conventions, style-guide |
| **Dynamic** | Injects live context via shell commands | pr-summary, env-check |

## Step 2: Determine scope

| Scope | Path | When to use |
|-------|------|-------------|
| **Personal** | `~/.claude/skills/<name>/` | Workflows that apply across all your projects |
| **Project** | `.claude/skills/<name>/` | Project-specific conventions shared with the team |

Default to **project scope** unless the user explicitly wants it personal or the skill is clearly project-agnostic.

## Step 3: Write the description FIRST (highest-leverage component)

The description is a ROUTING RULE, not documentation. Claude scans descriptions at startup before reading anything else; if the description doesn't match, the skill never fires no matter how good the body is. Measured impact: vague description ~20% activation, specific triggers ~50%, triggers plus exclusions plus examples 72-90%.

Build it from the trigger triad plus an exclusion:

1. **Capability**: verb + object, what it produces ("Extracts text and tables from PDFs, fills forms, merges documents").
2. **Triggers**: explicit contexts, including implicit ones ("Use when working with PDFs or when the user mentions forms, extraction, or document processing, even if they don't say 'PDF'"). Claude UNDERtriggers skills; be a little pushy.
3. **User vocabulary**: the literal casual phrases a user would actually type, not formal terms.
4. **Exclusion clause**: "Do NOT use for..." naming the adjacent near-miss domains. This one line prevents most wrong-fires.

Constraints: max 1,024 chars, third person, no XML tags. Test it: list 10 queries that SHOULD trigger and 5 near-misses that should NOT, and mentally route each one. Target 90%+.

## Step 4: Choose remaining frontmatter

**`name`** (required): lowercase kebab-case, max 64 chars, becomes the `/slash-command`. Must match the directory name exactly (mismatch = skill never loads). No reserved words ("anthropic", "claude"), no vague names (`helper`, `utils`).

**`argument-hint`** (optional): shown in autocomplete. Square brackets: `[description of what to build]`.

**Invocation control** (only when needed):
- `user-invocable: false`: auto-activate only. For pure knowledge/context skills.
- `auto-activate: false`: slash command only. For dangerous or destructive operations (deploy, delete).
- `allowed-tools`: scope to what the skill actually needs (an audit skill gets Read/Grep, a deploy skill gets Bash). Only restrict when there's a real safety concern.

Most skills need only name + description.

## Step 5: Draft the body

Keep SKILL.md under 300 lines (Anthropic's hard ceiling is 500; the median successful skill is ~1,400 tokens). Assume the agent is smart: challenge every line with "does it really need this?" and never explain concepts Claude already knows.

Include, in rough order:

1. **Role + goal statement**: one sentence each.
2. **Step-by-step workflow**: numbered, imperative, with decision points. Explain WHY at the load-bearing steps ("field injection breaks testability" beats "MUST use constructor injection"); reasoning generalises, bare MUSTs get ignored.
3. **Degrees of freedom matched to task fragility**:
   - High freedom (reviews, writing): general direction, trust the agent.
   - Medium freedom (reports, templates): a template or pseudocode with parameters.
   - Low freedom (migrations, destructive ops): "Run exactly this script. Do not modify the command."
4. **2-3 worked examples**: labelled Input/Output pairs. Concrete beats abstract every time ("If input lacks required_field, ask for it" beats "handle edge cases gracefully"). This is what moves output quality most.
5. **Output format template**: strict ("ALWAYS use this exact structure") for machine-parsed output; flexible ("sensible default, adapt as needed") for documents.
6. **Rules**: numbered, concrete, max 10-12. One default tool/path with an escape hatch, never a menu of options.
7. **Confirmation signals and failure branches**: for each fragile step, what "done" looks like (expected output, file present, validation passes) and what to do when it fails. For destructive operations use plan-validate-execute: write a structured plan, validate it, only then execute.
8. **Gotchas section**: start it as a stub and grow it from real runs. Anthropic calls this the highest-signal content in any mature skill. Empirical only ("Scanned PDFs return [] silently. Check page type first."), never theoretical.

Style rules for the body: consistent terminology throughout (always "field", never a mix of "field"/"box"/"element"); no time-sensitive phrasing (deprecated info goes in an "old patterns" collapsible); never assume a tool or package is installed (give the install step, or detect and branch).

Authoring for current models: prescribe less. Capable models degrade under over-prescription; give constraints and worked examples, not keystroke-level scripts for judgment work. Never include "show/explain your reasoning" steps.

## Step 6: Push detail down (progressive disclosure)

Skills load in three levels: metadata always (~100 tokens), body on trigger, supporting files only on demand. Exploit this.

- Move anything not needed on every invocation to supporting files in the skill directory: `reference.md` for deep API detail, `examples.md` for extended patterns, `scripts/` for executable code.
- Reference them via `${CLAUDE_SKILL_DIR}`, never hardcoded paths:
  ```markdown
  Read `${CLAUDE_SKILL_DIR}/reference.md` for the complete API reference.
  ```
- Keep references ONE level deep from SKILL.md. Chains (SKILL.md → advanced.md → details.md) fail because agents preview nested files instead of reading them. Files over 100 lines get a table of contents.
- Do NOT split out content under ~50 lines or content needed every invocation; that belongs in SKILL.md.

**Scripts for deterministic work**: parsing, validation, sorting, file manipulation go in `scripts/`, not model reasoning. Scripts handle their own errors (solve, don't punt back to the agent), justify constants with comments (no voodoo numbers), and the body states whether the agent should RUN the script or READ it as reference.

## Step 7: Test and iterate

Evaluate before you over-write. Anthropic: "Create evaluations BEFORE writing extensive documentation."

1. Run the task WITHOUT the skill; note the specific failures. Those gaps are what the skill must fix (if there are no gaps, don't build it).
2. Write the minimal body that closes the gaps, then test on 3+ realistic tasks.
3. Test triggering with the should/should-not query list from Step 3.
4. Test with a FRESH session or sub-agent, not the session that wrote the skill (fresh context reveals what the skill actually says versus what you meant).
5. Iterate reactively: fix observed failures one at a time, and log each into the Gotchas section. Corrections compound; don't ship after one or two runs.

## Critical Rules

1. **Description first, and test it**: trigger triad + exclusion clause; 90%+ on a should/should-not query list.
2. **SKILL.md under 300 lines**: push detail to supporting files, one level deep.
3. **Directory name must match the `name` field**: `skills/deploy/SKILL.md` with `name: deploy`.
4. **One skill per concern**: split multi-job skills.
5. **Worked examples over abstract constraints**: 2-3 Input/Output pairs minimum for anything with an output format.
6. **Match freedom to fragility**: exact scripts for destructive ops, general direction for judgment work.
7. **Confirmation signals + failure branches on fragile steps**: what "done" looks like, and what to do on failure.
8. **Deterministic work goes in scripts/**: solve errors in the script, don't punt to the agent.
9. **Always reference supporting files via `${CLAUDE_SKILL_DIR}`**: never hardcode paths.
10. **Use `$ARGUMENTS` for user input**: it contains everything after the slash command.
11. **Never assume installed tools**: install step or detect-and-branch.
12. **Test on a fresh session before shipping**: then keep a Gotchas section growing from real runs.

## Anti-Patterns to Avoid

- **Vague description**: "Helps with documents" fires ~20% of the time; this is the #1 skill killer.
- **Missing exclusion clause**: near-miss domains wrong-fire the skill.
- **Giant monolith SKILL.md**: over 300 lines means split; over-explaining what Claude already knows wastes shared context.
- **Option menus**: "you can use pypdf, or pdfplumber, or PyMuPDF..." confuses; give one default plus an escape hatch.
- **Abstract constraints**: "handle edge cases gracefully" does nothing; name the case and the action.
- **Over-prescription**: keystroke-level scripts for judgment tasks degrade capable models; save low freedom for fragile ops.
- **Time-sensitive phrasing**: "before August 2025 use the old API" rots; use an "old patterns" section.
- **Mixed terminology**: pick one term per concept and hold it.
- **Assumed environment**: hardcoded paths, assumed packages, assumed OS.
- **Theoretical gotchas**: the Gotchas section is earned from real runs, not imagined upfront.
- **Duplicating built-in behavior**: don't skill what Claude already does well.

## Quick Templates

### Minimal Task Skill
```markdown
---
name: deploy
description: Deploy the application to production. Use when the user wants to deploy, ship, release, or push to prod. Do NOT use for local builds or CI configuration.
argument-hint: [environment or options]
auto-activate: false
---

# Deploy Skill

You deploy this application safely.

## Process
1. Run pre-deploy checks. Done = test suite passes with zero failures.
2. Build the application. Done = build completes with no errors; if it fails, stop and report the error, do not deploy.
3. Deploy to the target environment.
4. Verify: hit the health endpoint and confirm 200 before reporting success.

## Rules
1. Never deploy with uncommitted changes.
2. Confirm with the user before deploying to production.
3. Run exactly `scripts/deploy.sh <env>`. Do not modify the command.

Use `$ARGUMENTS` to determine the target environment. Default to staging if not specified.
```

### Minimal Knowledge Skill
```markdown
---
name: api-conventions
description: API design conventions and patterns for this project. Use when writing new API endpoints, reviewing API code, or asking about API patterns. Do NOT use for frontend component conventions.
user-invocable: false
---

# API Conventions

## URL structure
- Plural nouns: `/users`, `/orders`. Nest for relationships: `/users/:id/orders`.

## Response format
Always return the `{ data, error, meta }` envelope.

**Example:**
Input: endpoint returning one user
Output: `{ "data": { "id": 1, "name": "Amy" }, "error": null, "meta": {} }`

## Error handling
Standard HTTP status codes plus an error code field for client handling.
```

### Minimal Dynamic Context Skill
```markdown
---
name: pr-summary
description: Summarize the current PR changes. Use when the user wants a PR overview, summary of changes, or asks "what's in this branch". Do NOT use for writing commit messages.
---

# PR Summary

Current branch: !`git branch --show-current`
Changed files: !`git diff main --name-only`
Diff stats: !`git diff main --stat`

Analyze the changes above and summarize: what changed and why, risk areas, suggested reviewers based on file ownership.
```

When the user describes a skill to create, use `$ARGUMENTS` as context for what they want. Deliver the complete skill: SKILL.md, supporting files if needed, and verify the directory structure (folder name = `name` field) before finishing.

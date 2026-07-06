# Agentic GTM Starter Kit

A free kit for operators standing up their own AI agent. Everything in one place: the business interview to give your agent a brain, two production-grade skeletons (LinkedIn outreach, and an image + video studio) you point your own agent at and adapt to your setup, a session-handover skill so long jobs survive across sessions, and a skill-builder that teaches your agent to write good skills of its own.

This repo is public. Use it, fork it, share it with an operator who needs it.

## How to use this kit

1. Clone it, or download it as a zip (green **Code** button at the top).
2. Open the folder with your CLI agent (Claude Code, Codex CLI, Cursor's terminal, OpenClaw, or Hermes).
3. For each skill below, tell your agent: "Read this SKILL.md and walk me through it." The skills are written for your agent, not for you to execute by hand.

Two rules the skeletons follow, so they fit your machine, not one fixed setup:
- **Ground truth first.** Each skeleton starts by reading what you already have and branches on it. Run `_shared/phase-0-establish-ground-truth.md` first.
- **Detect, then adapt.** The reference code is shaped for one environment on purpose. Your agent detects your OS, runtime, and hardware, then builds the right version. It never pastes code blind.

---

## 1. Business interview (run this first)

`business-interview/SKILL.md`

A deep business-discovery skill for operators. Your agent interviews you one question at a time (a deep 2 to 3 hours), then writes a local intelligence layer it reads on every future job, so it actually knows your business instead of guessing. This is the data layer everything else sits on. If you do one thing from this kit, do this.

Run it in a CLI agent so it can write and run the setup script in place. A web chatbox works too, with a little copy-paste friction.

---

## 2. LinkedIn outreach skeleton

`linkedin-outreach-skeleton/SKILL.md`

A safe LinkedIn outreach engine that runs on your own machine. Your agent researches and drafts a personalised connection note per prospect, then drives your own logged-in browser to send the Connect-with-note, paced like a human and capped per day. Safe means it never automates login, never uses the API or a third-party bot, and aborts on any warning. The account is the asset; this protects it while still doing the outreach for you.

- Start with the SKILL.md. It detects your environment and picks a build path (screen / headless / fallback).
- `reference/` holds the two starting scripts (`init_profile.js`, `send_invites.js`). These are a reference shaped for macOS + Node; your agent adapts them to your machine. Do not run them blind.
- `prospects.example.csv` shows the prospect list format.
- Discipline is in the pacing and caps (15 to 20 a day, never 100), not in holding back the automation.

---

## 3. Image + video pipeline skeleton

`image-video-pipeline-skeleton/SKILL.md`

Turns your agent into an AI image and video studio (built on Higgsfield): from a first trained still to a weekly content engine that wakes you to a finished, scored slate. It opens with a content-and-marketing discovery (what you actually want), establishes ground truth, then builds only the parts you need, modularly.

- Start with the SKILL.md. It runs the discovery interview before spending a single credit.
- `studio-discovery.template.md` is the doc your agent fills with you in Phase A.
- `content-queue.example.csv` is the one-sheet that drives the optional weekly cron.
- Nothing posts itself. The studio makes the files and a report; you schedule and post.

---

## 4. Session handover

`session-handover/SKILL.md`

Save any in-flight task to a small handover file, then resume it in a fresh session for a fraction of the tokens. One file per task: state, the open item, verified commands, and the short list of files a fresh session actually needs. Your agent saves before context runs out, then resumes without re-reading the project.

- Works in any CLI agent; it detects where your agent keeps state and sets itself up on first run.
- Pairs with everything above: the interview, the skeletons, and any long build.

---

## 5. Skill builder

`skill-builder/SKILL.md`

Teaches your agent to write high-quality skills of its own: the routing-grade description, right-sized structure, worked examples, failure branches, and testing before shipping. Once your agent can build good skills, every repeated task in your business becomes a one-time build.

- Written for Claude Code's skill format; the principles carry to any agent that supports reusable instructions.
- Use it after the business interview: the best first skills encode the processes the interview surfaced.

---

## Questions

Drop them in the Open Operator community and we will help. Not a member? Open a GitHub issue on this repo.

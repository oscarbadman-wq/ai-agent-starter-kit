---
name: Safe LinkedIn Prospecting
slug: linkedin-prospecting-safe
description: >
  An INSTRUCTIONAL skill: it walks the member's agent through standing up a safe LinkedIn outreach engine on the MEMBER'S OWN system, whatever that is. The agent first detects the member's hardware and runtime (OS, whether Node can run, whether there is a visible screen, headless server or not), then builds the right version for it. The engine researches and drafts a personalised connection note per prospect, then drives the member's own logged-in browser to send the Connect-with-note, human-paced and capped. Safe means it never automates login, never uses the API or a third-party bot, and aborts on any warning. The reference code is Mac/Node-shaped on purpose; the skill's job is to ADAPT it to the member's environment, not assume one fixed setup.
status: skeleton (detect-then-adapt; run discovery + ground truth first)
phase_0: REQUIRED. Run _shared/phase-0-establish-ground-truth.md before any build step.
modularity: HARDWARE-MODULAR. The member may not run a Mac, may not have Node, may be on a headless VPS, may run Hermes/OpenClaw in a container with no display. The agent must detect this and branch. Never paste the reference code blind.
triggers:
  - "I want to do LinkedIn outreach but I'm scared of getting banned"
  - "automate my LinkedIn connection requests safely"
  - "set up the safe LinkedIn outreach engine on my system"
mcps:
  - file system (prospect list CSV, the engine scripts, the contacted ledger)
  - Google Sheets (optional, prospect list source and reply tracker)
  - Telegram (optional, run summaries and reply alerts)
  - a browser-automation MCP (optional fallback when the member cannot run Node directly)
requires:
  - "Path A/B: Node.js 18+ on a machine the member controls. Path C: a fallback for members who cannot run Node."
  - A LinkedIn account the member logs into BY HAND, once
not_industry_specific: true
---

# Safe LinkedIn Prospecting

This is an **instructional skill**. Its job is to help the member's agent stand up a safe LinkedIn outreach engine on **the member's own system**, then run it. The agent does the research and writes each personalised note, and the engine drives the member's own logged-in browser to send the Connect-with-note, paced like a human and capped per day. The member is not copy-pasting notes by hand. The engine sends. The safety is in HOW it sends.

It is modelled on a production-grade outreach engine. **That engine is macOS + Node + Chrome for Testing. Most members will not have exactly that.** So the first and most important job of this skill is not to paste code, it is to figure out what the member actually has and build the right version for it.

Written for an agent that does not yet know this member's setup. Detect the environment first, branch, then build.

## Read this before you build: this skill adapts, it does not assume

The single biggest way this skill fails is an agent that pastes the reference code as-is onto a system it was not written for: a Windows laptop, a headless Linux VPS, a containerised Hermes box with no display, a member who has never installed Node. The reference implementation below is a **starting point shaped for one environment**. Your task is to:

1. Detect the member's environment (Phase 0 + the environment probe below).
2. Pick the build path that fits it (the decision matrix).
3. Adapt the reference code to that environment (paths, install method, headless vs headful, runtime), testing incrementally on the member's actual machine.

If the member's environment cannot run the engine at all, fall back gracefully (Path C). Never leave the member with code that does not run on their box.

## Why "safe" still means safe when it is automated

Restrictions come from a specific pattern: high-volume tools hitting LinkedIn through the API or a hidden headless browser, automating login, blasting hundreds of invites a day with no pacing. This engine does the opposite on every axis, and these properties must survive whatever environment adaptation you do:

- **Never automates login.** The member logs in by hand, once, in a real browser window. Automating login is LinkedIn's number one ban trigger.
- **Drives the member's own browser session,** not the API and not a third-party server.
- **Runs in a dedicated browser instance** so the member's everyday browser is untouched.
- **Paces like a human:** randomised delays, note typed character by character, 45 to 120s between prospects.
- **Hard daily cap + contacted ledger** so it cannot run away and never double-sends.
- **Aborts on any anomaly** (checkpoint, login redirect, invite-limit warning, missing Connect). Never retries into a warning.

The point to land: this is real automation that does a lot of the outreach for the member. The discipline is in the pacing and the caps (15 to 20 a day, never 100), not in withholding the automation.

## Who this is for and the stake

Any operator who sells B2B and wants a LinkedIn pipeline without gambling their account. The account is the asset. This engine protects it while doing outreach at a volume that is hard to sustain by hand.

---

## PHASE 0: Establish ground truth + detect the environment (mandatory, do not skip)

Run `_shared/phase-0-establish-ground-truth.md`, then run this environment probe and write everything into `build-plan-linkedin-prospecting-safe.md`. The environment answers DECIDE which build path you take.

**A. Hardware + OS**
- What OS? macOS, Windows, or Linux? (Changes install commands and default file paths.)
- Is there a **visible screen** the member can watch and click on (a laptop, a Mac mini with a monitor or screen-share), or is the machine a **headless server** with no display? (Pilot mode needs a screen. Headless needs a virtual display or auto-only. This is the single most important branch.)
- Is the machine **always on**, or a laptop that sleeps? (Affects scheduling.)

**B. Software the agent can probe**
- Shell access? Can the agent run commands on this machine at all? (If the runtime is a hosted/locked-down agent with no shell, that forces Path C.)
- `node --version` -> is Node 18+ present? Can the member install software (admin rights / sudo / Homebrew / winget / apt)?
- Is this a container (Docker)? Containers often have no display and need extra Playwright system deps.

**C. Runtime**
- Claude Code (local, has a shell, usually a screen): easiest. Hermes / OpenClaw: where do THEY run? A Mac mini at home (good, has a screen), or a cloud VPS/container (headless, branch accordingly)?

**D. LinkedIn + list (same as before)**
- Account type (free / Premium / Sales Navigator), age, current pending count.
- Prospect list source (Sales Navigator export, manual CSV, or needs building).
- The one-line offer (from `business/` context) so the agent can write the note.
- Any existing automation tool on the account (retire it first; never stack two).

Output: `build-plan-linkedin-prospecting-safe.md` recording OS, screen-or-headless, shell access, Node present + installable, runtime + where it runs, account type/age/pending, list source, offer, existing tools. **Pick the build path before writing any code.**

---

## Map the environment, then pick the build path

| Member's reality | Path | What you build |
|------------------|------|----------------|
| A machine they control, with a **screen**, Node installable (Mac/Win/Linux desktop, Mac mini + monitor) | **Path A (recommended)** | The full Playwright engine. Pilot then auto. |
| A **headless** server/VPS/container they control, Node installable, no display | **Path B** | The same engine under a virtual display (xvfb), **auto-only**, extra caution. Prefer moving to a screened machine if one exists. |
| **Cannot run Node** (no shell, locked-down hosted agent) OR no machine they control to keep a browser session on | **Path C (fallback)** | Assisted outreach: agent researches + drafts to a review queue, member sends (or the agent drives a browser-automation MCP if the member has one). No engine to install. |

Decide from Phase 0. Most operators are Path A. Do not assume; confirm against the build plan. When in doubt between A and B, prefer A on a machine with a screen, it is safer and lets pilot mode work.

---

## How it stays ban-safe (must survive any adaptation)

| Risk | What the engine does |
|------|----------------------|
| Login automation (worst trigger) | Never. Member logs in by hand once; session persists to a profile dir. |
| API / third-party server fingerprint | None. Drives a real browser on the member's own machine. |
| Headless detection | Headful where possible; on Path B, a real virtual display + stealth flags. |
| Robotic speed | Randomised gaps between clicks, note typed char-by-char, 45 to 120s between prospects. |
| Volume | Hard daily cap (default 15) in code; warm-up schedule for new accounts. |
| Double-sending / spam reports | Contacted ledger (JSON); never re-sends. |
| Pushing through a warning | Aborts on checkpoint / login redirect / invite-limit / missing Connect. Never retries. |

---

## Path A: build the engine on a machine with a screen

### A1. Install Node + Playwright (pick the member's OS)

**macOS:** `node --version` (need v18+); if missing: `brew install node` or install from nodejs.org. Then:
```
mkdir -p ~/li-outreach && cd ~/li-outreach && npm init -y && npm i playwright && npx playwright install chromium
```
**Windows (PowerShell):** install Node via `winget install OpenJS.NodeJS.LTS` or nodejs.org, reopen the terminal, then:
```
mkdir %USERPROFILE%\li-outreach; cd %USERPROFILE%\li-outreach; npm init -y; npm i playwright; npx playwright install chromium
```
**Linux desktop:** install Node 18+ via your distro or nvm, then the same `npm` commands, plus `npx playwright install-deps chromium` (Playwright's browser system libraries).

CONFIRMATION: `node -e "require('playwright'); console.log('playwright ok')"` prints `playwright ok`.

### A2. Write the two engine files (REFERENCE, adapt the marked lines)

The agent writes `init_profile.js` and `send_invites.js` into the working folder. **This is a reference implementation. Before writing it to the member's disk, adapt the lines marked ADAPT** to their environment. The code already uses `os.homedir()` and `path.join()` so the profile path is cross-platform, but you still confirm: the working directory, the template, and (Path B) the headless flag.

**`init_profile.js`** (one-time hand login helper, cross-platform):
```js
// init_profile.js: open the dedicated browser profile so you log into LinkedIn
// ONCE, by hand. Never automates login. Works on macOS/Windows/Linux.
const { chromium } = require("playwright");
const os = require("os"); const path = require("path");
const USER_DATA_DIR = path.join(os.homedir(), ".li-outreach-profile"); // ADAPT: any writable dir
const CHECK = process.argv.includes("--check");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const ctx = await chromium.launchPersistentContext(USER_DATA_DIR, {
    headless: false, viewport: null,                       // ADAPT (Path B): headless:true + xvfb
    args: ["--disable-blink-features=AutomationControlled", "--test-type"],
  });
  const page = ctx.pages()[0] || (await ctx.newPage());
  await page.goto("https://www.linkedin.com/feed/", { waitUntil: "domcontentloaded" });
  await sleep(4000);
  const url = page.url();
  const loggedIn = /linkedin\.com\/feed/.test(url) && !/\/(login|uas\/login|signup|checkpoint)/.test(url);
  console.log("URL:", url, "\nSTATUS:", loggedIn ? "LOGGED-IN" : "NOT-LOGGED-IN");
  if (CHECK) { await ctx.close(); process.exit(loggedIn ? 0 : 1); }
  console.log(loggedIn ? "Authed. Close the window." : "Log in here, pass any checkpoint, land on the feed, then close it.");
  await sleep((loggedIn ? 3 : 10) * 60 * 1000);
  await ctx.close();
})();
```

**`send_invites.js`** (the engine). Same engine design, generalised. **ADAPT** the marked lines (template, and on Path B the launch options):
```js
// send_invites.js: send a Connect-with-note to each prospect in a CSV, driving
// your own logged-in browser. Human-paced, capped, ledgered, abort-on-anomaly.
// Modes: --dry-run | --doctor | --pilot (default, you click Send) | --auto
// Args:  --csv prospects.csv  --cap 15
const { chromium } = require("playwright");
const fs = require("fs"); const os = require("os"); const path = require("path");
const USER_DATA_DIR = path.join(os.homedir(), ".li-outreach-profile"); // ADAPT: match init_profile.js
const LEDGER = path.join(__dirname, "contacted.json");

// ADAPT: YOUR note template + ICP/outcome. {FirstName}/{Hook} fill per prospect. <=300 chars.
const TEMPLATE = "Hi {FirstName}. {Hook} I help {WHO} with {OUTCOME}. Open to connecting?";
const WHO = "B2B operators";                 // ADAPT
const OUTCOME = "shipping AI into their business"; // ADAPT

// ADAPT (Path B headless): set HEADLESS=true and run under xvfb-run.
const HEADLESS = process.env.HEADLESS === "true";

const PACE = { loadMin: 2500, loadMax: 5000, clickMin: 800, clickMax: 2500,
  keyMin: 45, keyMax: 95, betweenMin: 45000, betweenMax: 120000 };
const DEFAULT_CAP = 15; const PILOT_WAIT_MS = 6 * 60 * 1000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rand = (lo, hi) => Math.floor(lo + Math.random() * (hi - lo));
const jit = (lo, hi) => sleep(rand(lo, hi));
const TITLES = new Set(["dr","mr","mrs","ms","miss","prof","professor","sir","rev","hon"]);
const firstName = (n) => ((n||"").trim().split(/\s+/).find(t => !TITLES.has(t.toLowerCase().replace(/\./,""))) || "there");

function parseCsv(p) {
  const lines = fs.readFileSync(p, "utf8").split(/\r?\n/).filter(Boolean);
  const head = lines.shift().split(",").map((h) => h.trim());
  return lines.map((ln) => { const cells = ln.split(","); const o = {};
    head.forEach((h, i) => (o[h] = (cells[i] || "").trim())); return o; });
}
function renderNote(c) {
  const fn = c.first_name || firstName(`${c.first_name||""} ${c.last_name||""}`);
  const hook = c.hook ? (c.hook.endsWith(".") ? c.hook : c.hook + ".") : "Came across your profile and liked your work.";
  return TEMPLATE.replace("{FirstName}", fn).replace("{Hook}", hook)
    .replace("{WHO}", WHO).replace("{OUTCOME}", OUTCOME).slice(0, 300);
}
const norm = (u) => (u||"").trim().toLowerCase().replace(/^https?:\/\/(www\.)?/, "").split(/[?#]/)[0].replace(/\/$/, "");
const loadLedger = () => fs.existsSync(LEDGER) ? JSON.parse(fs.readFileSync(LEDGER, "utf8")) : { entries: {} };
const saveLedger = (l) => fs.writeFileSync(LEDGER, JSON.stringify(l, null, 2));
async function typeHuman(loc, text) { for (const ch of text) await loc.type(ch, { delay: rand(PACE.keyMin, PACE.keyMax) }); }
async function safeClick(loc, timeout = 6000) {
  const t = loc.first();
  try { await t.waitFor({ state: "visible", timeout }); } catch { return false; }
  await t.scrollIntoViewIfNeeded({ timeout: 3000 }).catch(() => {});
  for (const opt of [{}, { force: true }]) { try { await t.click({ timeout: 4000, ...opt }); return true; } catch {} }
  try { await t.dispatchEvent("click"); return true; } catch { return false; }
}
// Open the Connect-with-note modal, scoped to the profile owner's top-card only.
async function openNoteModal(page) {
  await page.waitForSelector("main", { timeout: 20000 });
  if (/\/(checkpoint|uas\/login|login)\b/.test(page.url())) throw new Error("ABORT: checkpoint/login redirect, stop now.");
  const tagged = await page.evaluate(() => {
    const vis = (el) => !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
    const top = (el) => el.getBoundingClientRect().top;
    document.querySelectorAll("[data-bar],[data-more],[data-connect]").forEach((e) => {
      e.removeAttribute("data-bar"); e.removeAttribute("data-more"); e.removeAttribute("data-connect"); });
    const mores = [...document.querySelectorAll('main button[aria-label="More actions"], main button[aria-label="More"]')]
      .filter(vis).sort((a, b) => top(a) - top(b));
    let barFound = false;
    if (mores[0]) { mores[0].setAttribute("data-more", "1"); let n = mores[0];
      for (let i = 0; i < 5 && n; i++) { n = n.parentElement;
        if (n && n.querySelectorAll("button").length >= 2) { n.setAttribute("data-bar", "1"); barFound = true; break; } } }
    const conn = [...document.querySelectorAll('main button[aria-label$="to connect"]')]
      .filter((b) => vis(b) && top(b) < 700).sort((a, b) => top(a) - top(b));
    if (conn[0]) conn[0].setAttribute("data-connect", "1");
    return { barFound };
  });
  const bar = page.locator("[data-bar]");
  const direct = tagged.barFound ? bar.locator('button[aria-label$="to connect"]:visible').first()
                                 : page.locator("[data-connect]:visible").first();
  const more = page.locator("[data-more]");
  let opened = false;
  if (await direct.count()) { await jit(PACE.clickMin, PACE.clickMax); opened = await safeClick(direct); }
  if (!opened && (await more.count())) {
    await jit(PACE.clickMin, PACE.clickMax); await safeClick(more);
    const dd = page.locator('.artdeco-dropdown__content:visible').first();
    await dd.waitFor({ state: "visible", timeout: 5000 }).catch(() => {});
    const item = dd.locator('[aria-label$="to connect"], button:has-text("Connect")').first();
    if (await item.count()) { await jit(PACE.clickMin, PACE.clickMax); opened = await safeClick(item); }
    if (!opened) await page.keyboard.press("Escape").catch(() => {});
  }
  if (!opened) return { gated: true };
  const add = page.locator('div[role="dialog"] button:has-text("Add a note")').first();
  try { await add.waitFor({ state: "visible", timeout: 3000 }); await jit(PACE.clickMin, PACE.clickMax); await safeClick(add); } catch {}
  const ta = page.locator('textarea[name="message"]').first();
  try { await ta.waitFor({ state: "visible", timeout: 5000 }); } catch { await page.keyboard.press("Escape").catch(() => {}); return { gated: true }; }
  return { textarea: ta };
}
async function detectLimit(page) {
  if (await page.locator('text=/weekly invitation limit|reached the weekly|out of invitations|No free personalized/i').count())
    throw new Error("ABORT: LinkedIn invite-limit warning, stop now.");
}
(async () => {
  const argv = process.argv;
  const mode = argv.includes("--auto") ? "auto" : argv.includes("--dry-run") ? "dry-run"
            : argv.includes("--doctor") ? "doctor" : "pilot";
  const cap = parseInt((argv[argv.indexOf("--cap") + 1]) || DEFAULT_CAP, 10);
  const csv = (argv[argv.indexOf("--csv") + 1]) || "prospects.csv";
  if (mode === "doctor") {
    const ok = (l, p, h) => { console.log(`${p ? "✓" : "✗"} ${l}${p ? "" : "  → " + h}`); return p; };
    let pass = true;
    pass = ok("logged-in profile present", fs.existsSync(USER_DATA_DIR), "run: node init_profile.js then log in") && pass;
    pass = ok("csv readable", fs.existsSync(csv), `missing ${csv}`) && pass;
    console.log(pass ? "\nDOCTOR: green." : "\nDOCTOR: fix the above."); process.exit(pass ? 0 : 1);
  }
  const rows = parseCsv(csv);
  if (mode === "dry-run") {
    rows.forEach((c) => { const n = renderNote(c); console.log(`\n→ ${c.first_name} ${c.last_name}  ${c.linkedin_url}\n  (${n.length}/300) ${n}`); });
    console.log(`\nDRY-RUN: ${rows.length} prospects. No browser, nothing sent.`); process.exit(0);
  }
  const ledger = loadLedger();
  const ctx = await chromium.launchPersistentContext(USER_DATA_DIR, {
    headless: HEADLESS, viewport: null,
    args: ["--disable-blink-features=AutomationControlled", "--test-type"],
  });
  const page = ctx.pages()[0] || (await ctx.newPage());
  let sent = 0;
  try {
    for (const c of rows) {
      if (sent >= cap) { console.log(`Daily cap (${cap}) reached, stopping.`); break; }
      const key = norm(c.linkedin_url);
      if (ledger.entries[key]?.status === "sent") { console.log(`skip (sent): ${c.first_name}`); continue; }
      console.log(`\n→ ${c.first_name} ${c.last_name}  ${c.linkedin_url}`);
      await page.goto(c.linkedin_url, { waitUntil: "domcontentloaded" });
      await jit(PACE.loadMin, PACE.loadMax);
      const res = await openNoteModal(page);
      if (res.gated) { console.log("  skip (no connect-with-note available)"); ledger.entries[key] = { status: "gated" }; saveLedger(ledger); continue; }
      await detectLimit(page);
      const note = renderNote(c);
      await res.textarea.click(); await typeHuman(res.textarea, note);
      console.log(`  note (${note.length}/300): ${note}`);
      if (mode === "pilot") {
        console.log("  PILOT: click Send (or close the modal to skip). Waiting…");
        const toast = page.waitForSelector('text=/invitation.*sent|Your invitation/i', { timeout: PILOT_WAIT_MS }).then(() => "sent").catch(() => null);
        const gone = page.waitForSelector('textarea[name="message"]', { state: "detached", timeout: PILOT_WAIT_MS }).then(() => "gone").catch(() => null);
        const r = await Promise.race([toast, gone]);
        if (r === "sent") { ledger.entries[key] = { status: "sent" }; sent++; console.log("  ✓ sent"); }
        else { ledger.entries[key] = { status: "skipped" }; console.log("  ⤳ skipped"); }
        saveLedger(ledger);
      } else {
        const btn = page.locator('button[aria-label="Send invitation"], button[aria-label="Send now"], button:has-text("Send")').last();
        await jit(PACE.clickMin, PACE.clickMax);
        if (!(await safeClick(btn))) throw new Error("ABORT: could not click Send.");
        try { await page.waitForSelector('text=/invitation.*sent|Your invitation/i', { timeout: 8000 }); ledger.entries[key] = { status: "sent" }; console.log("  ✓ sent"); }
        catch { ledger.entries[key] = { status: "unconfirmed" }; console.log("  ⚠ unconfirmed, not retrying"); }
        sent++; saveLedger(ledger);
      }
      if (sent < cap) await (mode === "auto" ? jit(PACE.betweenMin, PACE.betweenMax) : jit(4000, 10000));
    }
  } catch (e) { console.error(`\n${e.message}\nHalting. Investigate before re-running.`); }
  finally { if (mode === "auto") await ctx.close(); }
})();
```

ADAPT-CHECKLIST before writing to disk: (1) `USER_DATA_DIR` is a writable path on the member's OS (default is fine on all three), (2) `TEMPLATE`/`WHO`/`OUTCOME` are the member's real offer, (3) on Path B set `HEADLESS=true` and plan to run under xvfb, (4) the working folder matches A1.

CONFIRMATION: both files exist and `node send_invites.js --doctor` runs without a syntax error.

### A3. Log in once, by hand
`node init_profile.js` -> log into LinkedIn in the window that opens, land on the feed, close it. `node init_profile.js --check` should print `STATUS: LOGGED-IN`.

### A4. Prospect CSV + template
Create `prospects.csv` with header `first_name,last_name,current_role,company,linkedin_url,hook`. The agent fills an empty `hook` with one specific, real detail per prospect (job change, milestone, recent post). Then `node send_invites.js --dry-run` and read every rendered note (≤300 chars, sounds human).

### A5. Doctor -> pilot -> auto
`node send_invites.js --doctor` (green), then `node send_invites.js --pilot --cap 15` for 2 to 3 days (agent fills, member clicks Send), then `node send_invites.js --auto --cap 15` once proven. Keep the cap at 15 to 20. Never chase 100/day.

### A6. Schedule (optional): see the runtime branch below.

---

## Path B: headless server (no display)

Only if the member has no screened machine. Everything in Path A applies, plus:
- Install Playwright system deps: `npx playwright install-deps chromium` (Linux).
- Run under a virtual display: install xvfb (`sudo apt-get install -y xvfb`) and run with `xvfb-run -a node send_invites.js --auto --cap 15`, OR set `HEADLESS=true`. A real virtual display (xvfb) is preferred over pure headless (lower fingerprint).
- **Pilot mode is not available** (no screen to click). You go straight to a small-cap auto run, so test the messaging hard in `--dry-run` first, and start at `--cap 5` for the first few days.
- The one-time login: run `init_profile.js` over a remote desktop / VNC session, or log in on a local machine first and copy the `.li-outreach-profile` directory to the server. The member must log in by hand somewhere with a screen; login is never automated.
- A no-display server is a slightly higher-trust-cost setup. If the member has any screened machine, prefer Path A there.

---

## Path C: cannot run Node (fallback, no engine to install)

For members on a locked-down or hosted runtime with no shell, or no machine to keep a browser session on. Do NOT force a broken Node setup. Instead:
- The agent researches each prospect and drafts the personalised note to a review queue (Google Sheet, Telegram, or a markdown file).
- The member sends from the LinkedIn web app, 15 to 20 a day, copy-pasting the approved note.
- If the member has a browser-automation MCP available in their runtime (a hosted Playwright/Chrome MCP), the agent can drive the same Connect-with-note flow through that instead of a local Node script, keeping the same pacing and caps. Only do this if such an MCP is genuinely present; never invent one.
- This is the original "draft-and-send" model. It is slower for the member but needs zero install, and it keeps the account just as safe.

Tell the member plainly: "Your current setup can't run the automated engine, so here is the assisted version. If you later get a machine you control with Node, we can upgrade you to the full engine."

---

## Branch: where it runs + scheduling (per runtime)

- **Claude Code (local):** run the commands directly; schedule auto with a local cron/launchd entry on a weekday morning.
- **Hermes:** if Hermes runs on a screened Mac mini, Path A; schedule with `cronjob(action="create", schedule="0 9 * * 1-5", prompt="cd <dir> && node send_invites.js --auto --cap 15, then Telegram me the count.")`. If Hermes is on a cloud VPS, Path B.
- **OpenClaw:** same logic; schedule with `openclaw cron add --name "LI outreach" --cron "0 9 * * 1-5" --tz "<member tz>" --message "Run the capped LinkedIn outreach engine and report the count."` Confirm whether the OpenClaw host has a display (Path A) or not (Path B).

Always confirm the host actually has a display before promising pilot mode.

## Branch: account type

- **Sales Navigator (recommended):** tight filters, CSV export up to 2,500, prioritise Alert-flagged leads with a hook tied to the alert. 50 InMail/month (Core).
- **Premium Business:** build the list from LinkedIn search; fine for 1 to 2 batches a week.
- **Free:** ~5 personalised notes/month before restriction. Not viable for note outreach; recommend an upgrade before volume.

---

## Failure modes and safe defaults

- **Any restriction/checkpoint warning:** the engine aborts itself. Do not re-run for 48 hours; withdraw stale pending invites; resume at 10/day.
- **Acceptance below 25%:** pause; targeting too broad or notes too generic.
- **New account (<3 months):** `--cap 5` month 1, `--cap 10` month 2, `--cap 15` from month 3.
- **No Connect on a profile** (Follow-primary / pending / already connected): marked `gated`, skipped. Normal.
- **Two automation tools on one account:** never. Retire the other first.
- **Wrong environment:** if `--doctor` or the first `--pilot`/`--dry-run` fails on the member's machine, STOP and re-check the build path. Do not keep forcing Path A onto a Path B/C system.

## Model and cost notes
Per-prospect research and note-drafting on Haiku (cents per batch). The engine itself is free to run (a browser on the member's machine).

## Done-right checklist
- [ ] Phase 0 + environment probe written: OS, screen-or-headless, shell, Node, runtime, account type/age/pending, list, offer.
- [ ] Build path chosen from the matrix (A / B / C) and recorded, not assumed.
- [ ] Engine adapted to the member's environment (paths, OS install, headless flag), not pasted blind.
- [ ] Logged in by hand; `init_profile.js --check` says LOGGED-IN. Login never automated.
- [ ] Template is the member's real offer; every rendered note ≤300 chars and reads human.
- [ ] `--dry-run`, then `--pilot` (Path A) for 2 to 3 days, before `--auto`.
- [ ] Daily cap 15 to 20 (5/10 if new). Never chasing 100/day.
- [ ] Contacted ledger recording sends; abort guards present; replies checked daily.

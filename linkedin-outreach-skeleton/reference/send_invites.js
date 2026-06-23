// send_invites.js: send a Connect-with-note to each prospect in a CSV, driving
// your own logged-in browser. Human-paced, capped, ledgered, abort-on-anomaly.
// Modes: --dry-run | --doctor | --pilot (default, you click Send) | --auto
// Args:  --csv prospects.csv  --cap 15
// REFERENCE FILE: adapt the lines marked ADAPT. Read the skeleton's SKILL.md
// first (detect-then-adapt). Never paste this onto a machine it was not shaped for.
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

// init_profile.js: open the dedicated browser profile so you log into LinkedIn
// ONCE, by hand. Never automates login. Works on macOS/Windows/Linux.
// REFERENCE FILE: adapt the lines marked ADAPT before you run it. Read the
// skeleton's SKILL.md first so you build the right version for your machine.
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

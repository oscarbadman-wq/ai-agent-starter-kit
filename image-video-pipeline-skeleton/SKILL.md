---
name: AI Image and Video Studio
slug: asset-generation-pipeline
description: A comprehensive, step-by-step skill that turns the member's agent into a full AI image and video studio, following the proven method end to end. It opens with a deep content-and-marketing discovery interview (what the member actually wants out of a content system), establishes ground truth on their existing setup, then walks the entire build in exhaustive detail: wire Higgsfield to the agent, train a Soul ID, lock identity across shots, ship a personal-brand week, build the three business pipelines (UGC ads, product hero batch, cinematic pitch via MCSLA), move from MCP to CLI for scale, and stand up a weekly content cron that runs without the member.
status: skeleton (detect-then-adapt; run discovery + ground truth first)
phase_0: REQUIRED. Run _shared/phase-0-establish-ground-truth.md before any build step.
discovery: REQUIRED. Run the content-and-marketing discovery interview (below) before any build step.
triggers:
  - "help me build a content and marketing system my agent runs"
  - "turn my agent into an image and video studio"
  - "I want my agent to make my images and short videos on a repeatable pipeline"
mcps:
  - Higgsfield (over MCP first, then CLI for scale)
  - your harness (Claude Code, Codex, OpenClaw, Hermes, Cursor)
  - Google Workspace (Sheet + Drive) for the weekly cron
  - optional: Meta / TikTok / Shopify / WooCommerce MCP for handoff
not_industry_specific: true
---

# AI Image and Video Studio

A skill for the member's agent. It builds the member their own AI image and video studio, run by their agent, using the complete proven method: from a first trained still to a weekly content engine that generates a finished, scored slate while they sleep. The tool is Higgsfield, the method is the one taught across thirteen lessons, and the member's agent does the driving.

This is written for an agent that does NOT yet know this member, their business, or their setup. You will run two diagnostic passes BEFORE you build anything: a content-and-marketing discovery interview (what they actually want), then a ground-truth scan (what they already have). Only then do you build, and you build modularly: branch on what the discovery and ground truth tell you, skip parts they do not need, and never assume a generic setup.

Do not rush to the build. A studio built without the discovery produces on-brand-looking content that serves no marketing goal, which is worse than nothing because it wastes credits and the member's trust. The discovery is the most important part of this skill.

---

## HOW TO RUN THIS SKILL (read first, obey throughout)

1. **You interview, the member answers.** Phase A is a real interview. Ask ONE question at a time. Wait for the answer. Never dump the whole question list at once.
2. **Keep a RUNNING NOTES block.** After every few answers, re-print a compact RUNNING NOTES summary so the member (and a future session) can see the picture forming. If the session ends, the member pastes the latest RUNNING NOTES back to resume.
3. **Plain language.** Many members are non-technical. Explain any tool name in one clause the first time you use it. Never assume they know what MCP, a Soul ID, or a cron is until you have said what it is.
4. **Read-only until you have a build plan.** Change nothing on their system during Phase A and Phase B. The first thing you create is the discovery + build-plan document.
5. **Gate every paid step.** From the build onward, you submit nothing that costs Higgsfield credits without showing the member the plan and getting an explicit `go`.
6. **Modular by design.** Each Part stands alone. After discovery, tell the member which Parts they need and which they can skip, and follow that.

---

## PHASE A: Content and marketing discovery interview (REQUIRED, do this FIRST)

The goal of Phase A is to know exactly what this member wants out of a content system before a single credit is spent. Work through the five groups below, one question at a time, in order. Record answers into `studio-discovery.md` as you go. Do not move to Phase B until every group has an answer or a deliberate "not sure, park it".

> Tell the member up front: "Before we build anything, I want to understand what you actually want out of this. About fifteen questions, a few minutes. There are no wrong answers, and 'I don't know yet' is a fine answer. I will keep a running summary as we go."

### Group 1: The goal (why are we making content at all)
1. **What is the job of this content?** Awareness (people knowing you exist), lead generation (enquiries and bookings), direct sales (buy now), recruiting/hiring, authority/personal brand, or customer retention? Let them pick one primary and one secondary. This decides everything downstream.
2. **What does success look like in 90 days?** A concrete number where possible (e.g. "20 booked calls a month", "a LinkedIn following that takes me seriously", "five UGC ads I can actually run"). Write the number down.
3. **What have you tried before, and what stopped?** Surfaces past pain (too slow, looked AI-generated, ran out of ideas, no time) so the studio fixes the real blocker.

### Group 2: The audience and the offer
4. **Who is this for?** Their customer or audience in one or two sentences. B2B or B2C, the industry, the rough demographic.
5. **What are you selling or promoting?** The specific product, service, or offer the content points at. If multiple, which ONE comes first.
6. **What do you want them to do after they see it?** The call to action (book a call, visit a PDP, follow, DM, sign up). One primary CTA.

### Group 3: The formats and channels
7. **Where will this get posted?** LinkedIn, Instagram, TikTok, YouTube, a website hero, a sales deck, paid ads (Meta/TikTok)? List the real channels, not aspirational ones.
8. **Which content types do you actually need?** Walk them through the menu and mark what is in scope:
   - Personal-brand stills and short clips (you on camera, building authority)
   - Talking-head videos (you delivering a message, lip-synced)
   - UGC-style ads (spokesperson hooks for paid social)
   - Product hero images (clean catalogue/PDP shots at scale)
   - Cinematic pitch/brand films (a hero piece for a deck or homepage)
9. **What is the posting cadence you can sustain?** Per week, per channel. Be honest about capacity. This sizes the weekly cron later.

### Group 4: Brand, identity, and who is on camera
10. **Are YOU on camera, or not?** If yes, the Soul ID path (Part 3) is core and they need 20 photos. If no (product-only, or a hired/generated spokesperson), we skip Soul ID training and lean on product and generic-spokesperson pipelines. This is a major branch, capture it clearly.
11. **What is your brand look and voice?** Colours, fonts, logo, the feeling (premium, friendly, gritty, corporate), and any words or aesthetics you never want. Where do these live today (a brand guide, a website, nowhere yet)?
12. **Whose face or product can legally appear?** Confirm consent: their own face (fine), a team member (needs consent), a client (needs consent), a product they own (fine). Flag anything uncertain.

### Group 5: Constraints, budget, and approval
13. **What is your monthly budget for this?** Maps to a Higgsfield tier: Free ($0, learning + Soul training), Plus (~AUD $50/mo, first real business pipeline), Ultra (~AUD $120/mo, the autonomous cron). Set expectations honestly.
14. **How hands-on do you want to be?** Approve every asset, approve a weekly plan then let it run, or fully hands-off? This sets the autonomy ceiling for the cron in Part 5.
15. **Who signs off before anything is posted?** Just them, a partner, a client? Confirms the approval gate.

### Close Phase A
Print a final RUNNING NOTES summary and write `studio-discovery.md` containing: the primary goal + 90-day number, the audience + offer + CTA, the in-scope content types, the channels + cadence, the on-camera decision, the brand basics, the budget/tier, and the autonomy ceiling. Then say which Parts of the build are IN scope and which you will SKIP, and confirm with the member before Phase B.

> Example branch read-back: "Based on this: your goal is leads for your accounting firm, you are on camera, channels are LinkedIn plus a sales-deck pitch video, budget is Plus tier, and you want to approve a weekly plan then let it run. So we will do Parts 1 to 3 (wire up, train your Soul ID, ship a personal-brand week), Part 4 Pipeline C (cinematic pitch), and Part 5 (the weekly cron at LinkedIn cadence). We will SKIP the UGC ad pack and the product hero batch. Sound right?"

---

## PHASE B: Establish ground truth (REQUIRED, after discovery)

Run `_shared/phase-0-establish-ground-truth.md`, then answer these studio-specific questions and append them to `studio-discovery.md` under a GROUND TRUTH heading:

1. **Which harness runs the agent?** Claude Code, Codex, OpenClaw, Hermes, or Cursor? This decides how Higgsfield connects (Part 2) and the CLI/cron path (Part 5). Confirm by detecting the runtime, do not assume.
2. **Do they already make content with any tool today?** Canva, CapCut, a single image model, a VA, nothing? The studio replaces or wraps these; note which.
3. **What is already connected?** Any existing MCP connectors, Google Workspace access, social or ads accounts the agent can already reach. These shorten Part 5.
4. **Where will assets and the brand kit live?** Pick a working folder now (e.g. `~/studio/`) and confirm it is writable. If no brand kit exists, you will create a `brand-kit.md` stub in Step 2 below for the member to fill.
5. **What inputs are in hand?** For Soul ID: the 20 photos (front, three-quarter, profile, varied outfits, consistent lighting, recent). For product work: a SKU list or CSV. Note what exists and what is still to gather.

Output: the completed `studio-discovery.md` (discovery + ground truth + the in-scope Parts). Do not start the build until it exists and the member has confirmed scope.

---

## The method in one screen (the principles every build step uses)

Teach these to the member once, then apply them throughout. They are the difference between a studio that ships and a folder of tests.

- **MCSLA per video shot.** Brief every shot as five clean clauses: Motion (one camera verb), Composition (framing + depth of field + lens), Subject (who + one action), Lighting (direction + hardness + colour temperature), Atmosphere (one mood word). Worked example: "Slow dolly-in, medium close-up shallow depth of field on a 35mm lens, the founder raises a hand to camera, warm window light from camera-left with soft shadows, confident mood."
- **One camera move plus one subject action per shot.** Layering three moves and a complex action gives a blurry mess. Two clean clauses beat five every time.
- **Anchor in shot 1.** Spend more on the first still than the rest combined, then pass it as the reference for everything downstream. Re-describing the look every shot is the number one cause of identity drift.
- **Presets and reusable Elements over prose.** Lock the aesthetic with a tuned preset or a saved `@tag` Element (character, location, prop), not by re-writing the look each time. Prose carries the action; the reference carries the look.
- **Resolution ladder.** 480p for fast tests, 720p for internal review, 1080p for delivery winners only, 4K for hero stills only. Never draft at delivery resolution: it is four times the cost and most of it gets binned.
- **Refinement loop.** When a generation misses, change ONE descriptor. Still off, swap the preset or style. Still off, swap the model. Treat generations as cheap and plan for roughly thirty generations to five shipped pieces.

---

## PART 1: Sign up and pick a plan

### Step 1.1: Create the Higgsfield account and read the credit model
Have the member sign up at the Higgsfield site. Explain the tiers in their terms (from discovery Q13):
- **Free ($0):** a daily credit allowance (around 40/day), watermarked output, limited concurrency. Enough for Parts 1 to 3, including Soul ID training if spaced across a day.
- **Plus (~AUD $50/mo):** the tier for the first real business pipeline (Part 4).
- **Ultra (~AUD $120/mo):** worth it only if the weekly cron (Part 5) is in scope.
Recommendation: start on Free, move to Plus at Part 4, move to Ultra only if Part 5 is in scope.
CONFIRMATION SIGNAL: the member can see their credit balance in the Higgsfield UI. Have them note today's balance, they will watch how fast Soul ID training burns it.
ON FAILURE: signup issues are account-side, not the agent. Resolve before wiring. Warn them on the honest traps: "unlimited" plans throttle, credits are non-refundable once used, and the terms of service retain inputs/outputs, so for brand-sensitive client work weigh an alternative (Runway, Sora, Krea) where licence terms differ.

---

## PART 2: Wire Higgsfield to the agent (over MCP)

### Step 2.1: Add the Higgsfield MCP connector
MCP is the connector that lets the agent call Higgsfield directly (explain it that plainly). In the member's harness, add the Higgsfield MCP server (one URL, one OAuth sign-in, no API keys to copy). Branch by harness (from Phase B Q1): Claude Code/Cursor add it to the MCP config; OpenClaw/Hermes add it via their connector settings; Codex via its MCP config. Approve the OAuth flow in the browser.
Recommended permission: ask-once for read and write while getting comfortable, switch to always-allow after Part 3.
CONFIRMATION SIGNAL: ask the agent to list the available Higgsfield tools, it returns them.
ON FAILURE: re-run the OAuth. If the harness does not see the tools, restart the harness so it reloads the connector.

### Step 2.2: One-shot test render
Run a single throwaway still to prove the wire end to end:
> Agent prompt: "Generate a Soul 2.0 image of a young Australian shepherd dog sitting on Bondi Beach at sunrise, 4:5 portrait. Save the URL."
CONFIRMATION SIGNAL: about 30 seconds of polling, then a returned image URL. Roughly 3 credits.
ON FAILURE: if it hangs past two minutes, the job likely queued; have the agent poll the job id. If it errors on auth, the OAuth did not stick, redo Step 2.1.

---

## PART 3: Clone the member (Soul ID + anti-drift)

> SKIP this Part if discovery Q10 said the member is NOT on camera. Go to Part 4.

### Step 3.1: Train the Soul ID
A Soul ID is a trained likeness of the member that holds across stills and video (say it that simply). In Higgsfield, open Soul ID training, upload the 20 photos from Phase B, and name the Soul ID (the member will reference it by this name in every prompt, e.g. `yourname-2026`).
CONFIRMATION SIGNAL: generate three test stills; if two of three are clearly the member, the identity is trained. Cost is the bulk of the first hundred credits, expect a noticeable burn.
ON FAILURE: if it does not look like them, retrain with more varied photos (different outfits, cleaner lighting) rather than fighting it with prose. Two bad of three means the photo set is the problem.

### Step 3.2: Lock identity across shots (anti-drift)
Apply the four anti-drift habits: anchor in shot 1, choose presets that already play well with Soul ID (start with the curated set in the Soul 2.0 UI), tighten framing when identity wanders, and swap the reference back to the anchor instead of rewriting prose.
CONFIRMATION SIGNAL: generate a six-shot set across different presets; at most one wanders.
ON FAILURE: if two or more wander, retrain with more photos or pick presets tuned for Soul ID. Tip: Photodump Studio generates 15 stills in one batch so the member can pick the five strongest.

### Step 3.3: Ship a personal-brand week (the Part 3 graduation)
Produce seven real pieces mapped to a week of posting, matched to the member's channel from discovery:
- **5 stills** using the Soul ID across vibes (founder at work, in the wild, context shot, lifestyle, week-ahead). Agent prompt template per still:
  > "Generate a Soul 2.0 image of [Soul ID name], '[preset]' preset, [one-line context: what they are doing or where], 4:5 portrait, 1080x1350. Same person across this whole sequence."
  Cost: ~15 stills x ~3 credits = ~45 credits; picking the best 5 is free.
- **1 talking-head clip (60 to 90 seconds):** write a script (hook line, three body beats with one example, one CTA line), generate the voice with Speak 2.0 (warm/confident/direct tone), then lip-sync with Lipsync Studio passing a medium-close-up still + the audio, 9:16 or 4:5, 1080p. A 60-second clip is ~15 to 25 credits.
- **1 short cinematic clip (5 to 10 seconds):** one camera move, one subject action, via Cinema Studio. ~25 to 40 credits.
CONFIRMATION SIGNAL: seven finished assets posted to ONE chosen platform, not a folder of tests.
ON FAILURE (talking-head artefacts): mouth locked on a vowel, regenerate; weird hands, tighten to head-and-shoulders; glassy/wandering eyes, the source still had an off-axis gaze, pick a different still. Three regenerations max, then swap the still rather than the prompt. Do not over-edit: let the platform handle captions; write the real caption by hand.

---

## PART 4: The business pipelines (build only the ones discovery flagged)

### Pipeline A: UGC ad pack
> Build if discovery flagged UGC ads. Needs Plus tier.
Pick ONE product (one SKU, one offer). Generate six 9:16 variants (8 to 12 seconds, lip-synced spokesperson via Seedance 2.0) from six proven hook frames: the 30-day experiment, the problem call-out, the POV-it-worked, the authority recommendation, the don't-buy-until pattern-interrupt, the substitution. One agent prompt runs all six:
> "Generate six 9:16 UGC video variants using Seedance 2.0. Each 8 to 12 seconds, lip-synced spokesperson, casual home setting, warm natural lighting, ending with a product close-up. Product: [name + one-line description]. Hooks (one per variant): 1. [...] 2. [...] ... 6. [...]. Reference image for the product: [URL]. Run at 480p first for review; I will promote winners to 1080p separately."
Then: score the six with the Virality Predictor, promote the top two to 1080p, hand off to Meta/TikTok (directly via a Meta MCP if connected, otherwise download and upload in Ads Manager with Advantage+ creative testing).
Cost: six 480p ~90 to 120 credits; two 1080p winners ~50 credits.
CONFIRMATION SIGNAL: two scored 1080p winners ready for paid social.
ON FAILURE: a refused/`NSFW` hook consumes credits on some endpoints, so soften the language once rather than retrying the same prompt; the agent tells the member when a generation came back refused.

### Pipeline B: Product hero batch
> Build if discovery flagged product heroes (e-commerce). Needs Plus tier.
Drive it from a CSV with columns `sku, product_name, colour, scene_notes, hero_image_url` (leave the URL blank, the agent fills it). Route to Nano Banana Pro (or GPT Image 2), NOT Soul 2.0, because product work needs legible label text and Soul hallucinates text. One agent prompt:
> "Read the CSV at [path or Sheet ID]. For each row, generate a hero image using Nano Banana Pro at 4096x4096: product is the product_name + colour; scene is the scene_notes, falling back to 'white seamless, three-quarter angle, cool window light camera-left' if blank; label/packaging text must be fully legible; 1:1; editorial product photography, soft shadows, no people. Submit all rows in parallel, poll each until complete, write the URL into hero_image_url for the matching row, and report any failed rows."
Run FIVE representative SKUs first (text-heavy, strong colour, complex shape, an unsure category, the bestseller), eyeball label legibility and colour, then scale. Add lifestyle and social-tile passes as new columns. Push to Shopify/WooCommerce via MCP if connected, else manual upload.
Cost: ~5 credits/image at 4K; 50 SKUs ~250 credits.
CONFIRMATION SIGNAL: a contact sheet where under 10% of labels need a regen.
ON FAILURE: re-prompt a drifted colour with the exact hex (e.g. "colour exactly #1a1a1a matte black, slight sheen"); if three of five test SKUs miss, fix the `scene_notes` defaults before committing the full catalogue.

### Pipeline C: Cinematic pitch
> Build if discovery flagged a pitch/brand film. Works on Plus, smoother on Ultra.
Build a 3 to 6 shot sequence in Cinema Studio 3.5 using MCSLA, one character throughout (the Soul ID), consistent palette and lighting, one emotional arc. Set the three pills (Genre: pick one, do not blend; Style: a colour palette + lighting recipe + camera-move style; Camera: a body + lens + focal length + aperture). Save reusable Elements as `@tags` (`@you`, `@location`, props) so identity and environment hold across shots. Isolate spoken lines in a dedicated `Dialogue:` block for clean lip-sync. Multi-shot pattern (each ~7 to 10 seconds): establishing wide, medium with motion, close-up with the hook line, a cutaway for rhythm, return close-up with the closing line. The single agent prompt:
> "Build a 5-shot cinematic sequence in Cinema Studio 3.5. Genre: [...]. Style: [palette + lighting + move style]. Camera: [body, lens, aperture]. Shots: 1. [MCSLA prompt with @tags] ... 5. [... with closing Dialogue: block]. Render each shot at 1080p, 9:16, 7 to 10 seconds. Use keyframe interpolation where it tightens motion. Save the URLs, then stitch in order if project mode supports it, else return the five URLs."
Generate three variations of any shot that matters; change one descriptor at a time; if two still miss, change the genre or lighting pill before the prose. Stitch in Cinema Studio's project mode or CapCut/DaVinci; add a licensed music bed (Epidemic Sound or Artlist, not Higgsfield audio).
Cost: five 1080p Cinema Studio shots ~150 to 250 credits.
CONFIRMATION SIGNAL: one finished 30 to 60 second piece that flows as a sequence, not a slideshow.
ON FAILURE: the 3-pill UI carries more weight than wording, so when stuck, change the pills, not the prompt.

---

## PART 5: Make the studio autonomous

> Build only if discovery Q14 wanted weekly-plan-then-run or hands-off. Otherwise stop after Part 4 and run pipelines on demand.

### Step 5.1: Move from MCP to CLI when scaling
MCP loads the full Higgsfield tool manifest into the agent's context on every call (roughly 12,000 tokens per session), which creaks past about 100 calls or on long unattended runs. Rule of thumb: if the member will watch the loop, use MCP; if not, use the CLI. Install and authenticate:
> `npm install -g @higgsfield/cli` (Node 18+), then `higgsfield --version`, then `higgsfield auth login` (or `higgsfield auth login --device-code` on a headless server). Then add the skills pack: `npx skills add higgsfield-ai/skills`.
The skills pack turns long prompts into one-line instructions (e.g. "use higgsfield-product-photoshoot in white-seamless mode for the kettlebell SKU").
CONFIRMATION SIGNAL: `higgsfield generate image --model soul-2 --prompt "..." --aspect 4:5 --output ~/Desktop/test.png` drops a PNG in about 30 seconds.
ON FAILURE: re-run `higgsfield auth login`; confirm `higgsfield --version` prints before debugging anything else.

### Step 5.2: Build the weekly content cron (the capstone)
A five-step loop driven by ONE Google Sheet, one row per piece, columns `week, day, channel, type, theme, soul_id, status, output_url, score`. The member spends three minutes Sunday filling the queued rows for the week (sized to the cadence from discovery Q9). The five prompts the agent runs in sequence:
- **Plan:** read the queued rows, pick the Higgsfield model per type (Soul 2.0 stills, Speak 2.0 + Lipsync talking-head, Cinema Studio cinematic), draft prompts with MCSLA where applicable, and report the plan as a table. Submit nothing yet. The member approves.
- **Submit:** submit all rows via the CLI, capture each `job_id`, set status to submitted.
- **Poll:** 30-second backoff, write `output_url` and status complete as each finishes; on `FAILED`/`NSFW`, record the reason and continue.
- **Score:** run the Virality Predictor on the video pieces, write the score; skip stills.
- **Ship:** download winners to a dated Drive folder (`/Brand-Weekly/[week]`), renamed `[day]-[type].[ext]`, then email the member a Friday report with a thumbnail strip, the scores high-to-low, and any failures. Post nothing.
Wire it per the autonomy ceiling from discovery Q14:
- **Manual trigger:** keep the five prompts in a note, paste them Sunday night. Enough for most members.
- **Scheduled:** OpenClaw scheduler runs a saved weekly workflow Sunday 21:00; or on Claude Code use launchd/cron: `0 21 * * 0  cd ~/studio && claude --headless -p "$(cat weekly-content-prompts.txt)"`.
- **Split + approval:** Sunday 17:00 runs the Plan step and emails the member for a "go" reply before submitting.
CONFIRMATION SIGNAL: a Friday report email arrives with the finished, scored slate.
ON FAILURE: prove the loop manually (paste the five prompts by hand) before wiring any scheduler.

### Step 5.3: Studio audit and go-live
Confirm against the discovery doc: Higgsfield connected (MCP and, if scaling, CLI); Soul ID trained and locked (if on-camera); every in-scope pipeline shipped at least once; the resolution ladder respected; the per-run cap enforced; the cron (or manual weekly habit) running at the right cadence; the approval gate matches who signs off.
CONFIRMATION SIGNAL: the member can name their monthly tier, the one pipeline they will run every week, and their single biggest unlock.

---

## Guardrails (keep these on)

- **Discovery before build, always.** No credits spent until `studio-discovery.md` exists and scope is confirmed.
- **Nothing posts itself.** The studio produces files and reports; the member schedules and posts. The cron emails; it never publishes.
- **Every paid stage needs a `go`.** The agent reports the plan before submitting anything that costs credits.
- **Draft at draft resolution.** Iterate at 480p, promote only winners to 1080p, reserve 4K for hero stills.
- **Respect the per-run cap** from the budget answer. It is a hard stop, not a warning.
- **Write your own captions and copy.** The studio makes the asset; the member writes the words.
- **Consent and licence.** Only faces and products cleared in discovery Q12 appear; for brand-sensitive client work, weigh the licence terms before using a trained likeness.

## What you will get back

A studio scoped to what the member actually wants: a clear content-and-marketing plan, a trained identity that holds across every shot (if they are on camera), the specific business pipelines their goals need, and a weekly cron that wakes them to a finished, scored slate, with spend capped and every publish decision still theirs.

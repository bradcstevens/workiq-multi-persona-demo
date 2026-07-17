# AI Dev CoP — Live Demo Walkthrough (Columbia Sportswear)

> **Prescriptive, click-by-click run sheet** for the *From Prompt to Product* demo:
> GitHub Copilot across **Product Manager → Product Designer → QA Engineer**.
> This is the "what to click / what to say / how long" companion to the deck
> (`From-Prompt-to-Product-Columbia-AI-Dev-CoP.pptx`) and the narrative
> [`DEMO-RUNBOOK.md`](DEMO-RUNBOOK.md).

**Meeting:** Fri 2026-07-17, 11:00 AM–12:55 PM MDT (10:00–12:00 PST) · Teams · organizer Terry Kang
**Microsoft:** Terry Kang (host), Shervin Yazdidoost, Brad Stevens
**Audience:** Columbia CDT Engineering CoP (~95) — tailored to **Product Managers, QA, Designers**

---

## How to read this doc

Each demo beat uses five markers:

| Marker | Meaning |
|--------|---------|
| ⏱ **Time** | Target clock window (elapsed from demo start) |
| 🖱 **Do** | Exact action — where to click / what to type |
| 🗣 **Say** | Say this out loud (paraphrase freely) |
| ✅ **Expect** | What should appear if it works |
| 🛟 **If it breaks** | Fallback so you never stall |

> `<!-- CUSTOMIZE -->` = swap in your tenant's real meeting/repo/design before you present.

---

## Scope checklist (must all be covered)

- [ ] **PM** — meeting transcript → PRD → epic → user stories (as GitHub issues)
- [ ] **Design** — Copilot + Figma: **create** a screen, **iterate** it, **localize** it across languages
- [ ] **QA** — Copilot + Playwright: **generate** a test from acceptance criteria, run it, **self-heal** it after a UI change
- [ ] **Surfaces** — show the **Copilot app / VS Code agent** (not just CLI); mention CLI as the engine
- [ ] **Through-line** — the same feature flows PM → Design → QA (no copy-paste between roles)

**Demo thread (one feature end-to-end):** a **"Size & Fit Finder"** enhancement on a
product detail page. It is apparel-appropriate, visual, and localizes well — so it
carries cleanly across all three roles. <!-- CUSTOMIZE: swap for a real Columbia backlog item if you prefer -->

---

## Time budget (target ~75 min core + Q&A)

| Block | Window | Owner | Mode |
|-------|--------|-------|------|
| 0. Pre-flight (before attendees) | −20:00 → 0:00 | Brad | setup |
| 1. Welcome + framing (slides 1–3) | 0:00 → 5:00 | Terry → Brad | slides |
| 2. Pipeline + front doors (slides 4–5) | 5:00 → 11:00 | Brad | slides |
| 3. **PM demo** (slides 6–8) | 11:00 → 26:00 | Brad | **live** |
| 4. **Design demo** (slides 9–11) | 26:00 → 42:00 | Brad | **live** |
| 5. **QA demo** (slides 12–14) | 42:00 → 58:00 | Brad | **live** |
| 6. Takeaway + get started (slides 15–16) | 58:00 → 65:00 | Brad | slides |
| 7. WorkIQ licensing + Q&A | 65:00 → end | Terry + all | discussion |

> The three live blocks are the show. If you run long, **compress the slides, never the demos.**
> There is generous room in the 2-hour invite — Q&A can breathe.

---

## 0. Pre-flight checklist (do this ~20 min before, off-screen)

**Accounts & auth**
- [ ] GitHub Copilot signed in (app + VS Code); Copilot CLI authenticated (`copilot` runs).
- [ ] WorkIQ MCP enabled and **EULA already accepted** (don't burn stage time on it).
- [ ] Figma MCP reachable — `.vscode/mcp.json` has the `figma` server; open your Figma file once.
- [ ] Playwright MCP installed (see [Appendix A](#appendix-a--playwright-mcp-setup)); `npx playwright --version` works.
- [ ] GitHub repo open in the terminal working dir with a couple of open issues/PRs for realism.

**Data pre-stage** <!-- CUSTOMIZE -->
- [ ] PM meeting: use the **seeded planning transcript** `docs/planning/size-fit-finder-planning-meeting.md`
      (safe to show — no other customer's data). Say "here's our product planning meeting."
      *(Or point WorkIQ at a genuinely safe, non-confidential meeting.)*
- [ ] Figma: open the **Figma file** you'll design against (a PDP / component frame). Copy its URL.
- [ ] QA app: the seeded app is `app/index.html`, served at **http://127.0.0.1:4173**. Start it with
      `npx http-server ./app -p 4173 -c-1` (or just run `npx playwright test` — the config auto-starts it).

**Stage hygiene**
- [ ] Terminal + editor font bumped to ~18–20pt; light-on-dark theme; hide secrets/notifications.
- [ ] Close noisy tabs; enable Do-Not-Disturb; single monitor mirrored to Teams.
- [ ] Deck open in Presenter View (speaker notes visible to you).
- [ ] This file open on your phone/second device as the run sheet.
- [ ] **Fallbacks staged:** `docs/DEMO-OUTPUT.md` open in a tab; pre-generated localized screens saved; a short screen-recording of the QA self-heal as insurance.

**One-line recovery mantra:** *if a call is slow or empty, narrate the captured result and move on. Protect the next demo.*

---

## 1. Welcome + framing — 0:00 → 5:00  *(slides 1–3)*

- ⏱ **0:00–1:30** — Terry opens, hands to Brad.
  🗣 "Last time we showed agentic software engineering. Today we go **wider than the developer** — the same Copilot working for Product, Design, and QA. It's demo-first; I'll be in the tools most of the time."
- ⏱ **1:30–3:30** — Slide 2 (the problem).
  🗣 Name the three gaps: decisions lost after meetings, design siloed, QA the bottleneck. "We put **one Copilot on the whole pipeline**, not just the code."
- ⏱ **3:30–5:00** — Slide 3 (agenda).
  🗣 "Three role demos — PM, Designer, QA — ~13–15 min each, all live. Watch the **hand-offs disappear**."

---

## 2. Pipeline + front doors — 5:00 → 11:00  *(slides 4–5)*

- ⏱ **5:00–8:00** — Slide 4 (pipeline).
  🗣 Walk Meeting → PRD → Issues → Design → Tests → Ship. "Connected by **context**: WorkIQ (M365), GitHub (backlog/code), Figma (design), Playwright (browser). One teammate, four sources of truth."
- ⏱ **8:00–11:00** — Slide 5 (**App vs VS Code — when to use which**).
  🗣 "Two surfaces, one Copilot. The **app** is chat-first, runs anywhere — where a PM or designer lives (summarize a meeting, draft a PRD, open issues); it reaches your cloud (M365 + GitHub) but not your laptop. **VS Code agent mode** is the agent inside your editor — it edits files, runs tools and tests, drives a browser, and connects to MCP tools. **Rule of thumb: plan in the app, build in VS Code.**"
  🗣 The pivot to say plainly: "Some MCP tools — **Figma and Playwright** — connect through the **editor**, so our **Design and QA beats run in VS Code**. The PM beat works in either; I'll use the app so you see the chat-first experience."
  🖱 At 11:00, alt-tab to the **GitHub Copilot app** for the PM beat; you'll switch to **VS Code** for Design and QA.

> **Quick reference — App vs VS Code agent**
>
> | | GitHub Copilot **app** | **VS Code** agent mode |
> |---|---|---|
> | Feels like | Chat, no editor/terminal | Agent inside your editor + workspace |
> | Best for | Planning: meetings→PRD→issues, Q&A | Building: code, tests, design-to-code |
> | Reaches | Cloud: M365 (WorkIQ) + GitHub | Local files, terminal, browser + MCP tools |
> | MCP tools | Cloud/allowlisted only | Local **and** remote (Figma, Playwright) |
> | Who | PMs, designers, non-coders | Developers, QA, design-to-code |
> | This demo | **PM beat** | **Design + QA beats** |
>
> Why the split: Figma's remote MCP and the Playwright MCP connect through an **allowlisted editor** —
> VS Code qualifies; the standalone Copilot app/CLI does not. So Design and QA run in VS Code. The CLI is
> the same engine, scriptable, under both.

---

## 3. PM DEMO — 11:00 → 26:00  *(~15 min live)*  ·  slides 6–8

**Goal:** meeting transcript → PRD → epic → user stories, all grounded, all in GitHub.
**Surface:** GitHub Copilot app (chat-first) — matches the "use the app, not the CLI" ask.

### Beat 1 — Pull the decisions (11:00 → 14:30)
- 🖱 **Do:** In the Copilot app chat, paste:
  > Using WorkIQ, summarize last week's product planning meeting — list the key decisions, feature requests, and owners. <!-- CUSTOMIZE: name the exact meeting/date -->
- 🗣 **Say:** "I'm not pasting notes — Copilot is reading the **actual meeting** through WorkIQ. Watch what it pulls."
- ✅ **Expect:** A structured summary — decisions, feature asks, owners — referencing the real transcript.
- 🛟 **If it breaks:** Point at `docs/DEMO-OUTPUT.md → Beat 1`; read the captured summary. "Here's what it returns."

### Beat 2 — Draft the PRD (14:30 → 18:30)
- 🖱 **Do:** Next prompt:
  > From that meeting, draft a short PRD for the **Size & Fit Finder** on the product detail page: problem, solution, scope, and a first user-story list. Ground it in what was actually discussed.
- 🗣 **Say:** "This isn't a blank-page generation — it's **synthesized from the transcript**. Problem, solution, scope, stories."
- ✅ **Expect:** A PRD with a user-story list. Scroll it; call out one decision that traces back to the meeting.
- 🛟 **If it breaks:** Use the captured PRD in `docs/DEMO-OUTPUT.md`; keep narrating the trace-back.

### Beat 3 — Create the epic (18:30 → 21:30)
- 🖱 **Do:** Prompt:
  > Create a GitHub **epic issue** in `bradcstevens/workiq-multi-persona-demo` summarizing this feature. <!-- CUSTOMIZE repo -->
- 🗣 **Say:** "Now it uses the **GitHub** connector — two systems, one conversation, no copy-paste."
- ✅ **Expect:** A new epic issue link. Click it; show it in GitHub.
- 🛟 **If it breaks:** Show a **pre-seeded** epic issue in the repo. "Here's one it created earlier."

### Beat 4 — Break into user stories (21:30 → 24:30)
- 🖱 **Do:** Prompt:
  > Break the epic into 3–4 **user stories** as linked GitHub issues, each with clear **acceptance criteria**.
- 🗣 **Say:** "These acceptance criteria matter — **QA will turn them into tests** in a few minutes. That's the pipeline."
- ✅ **Expect:** 3–4 story issues created and linked to the epic.
- 🛟 **If it breaks:** Show pre-seeded story issues; read one set of acceptance criteria aloud.

### Beat 5 — Show the result (24:30 → 26:00)
- 🖱 **Do:** Open GitHub → the epic + linked stories.
- 🗣 **Say:** "**Meeting to backlog in minutes**, grounded in the real conversation. A PM never left the chat. Now a designer picks up one of these stories."
- ✅ **Handoff:** Copy one story's title/acceptance criteria — you'll reuse it in Design and QA.

---

## 4. DESIGN DEMO — 26:00 → 42:00  *(~16 min live)*  ·  slides 9–11

> **Deep-dive guide:** see [`FIGMA-DEMO.md`](FIGMA-DEMO.md) for the full step-by-step (Figma MCP modes,
> exact prompts, clicks, fallbacks). This section is the summary.

**Goal:** Copilot + Figma → **create**, **iterate**, **localize** — with **localization as the reliable star**.
**Surface:** VS Code **agent mode** (or the Copilot app) + the **Figma MCP**.
**Figma file:** Contoso fictitious-assets — `https://www.figma.com/design/QfVuRZrvhsj1g7FMkg5VWa/Contoso-fictitious-assets?node-id=0-1`
**Brand:** we design against **Contoso** (fictitious) so nothing misrepresents a real product line; the
built screen is `app/index.html` (Summit Trek Jacket PDP).
**Fallback always available:** pre-staged screens in `docs/demo-assets/localized-{en,fr,de,ja}.png`.

### Beat 1 — Read the real Figma file (26:00 → 29:30)  ← *let Copilot discover it live*
- 🖱 **Do (Dev Mode / Path A):** Select a Contoso frame in Figma desktop, then:
  > What do I have selected in Figma? Describe the frames, key components, and the design tokens (colors, type, spacing).
- 🖱 **Do (URL / Path B):**
  > Using the Figma file https://www.figma.com/design/QfVuRZrvhsj1g7FMkg5VWa/Contoso-fictitious-assets , describe the pages, frames, components, and design tokens. <!-- CUSTOMIZE: Dev Mode vs URL -->
- 🗣 **Say:** "I won't tell you what's in the file — watch **Copilot read it**. Real frames, components, and tokens from Figma, not a screenshot."
- ✅ **Expect:** Contoso frames + a **design-token list**; read two token names aloud.
- 🛟 **If it breaks:** Open the file in Figma on screen and narrate it.

### Beat 2 — Create on-brand from the PM story (29:30 → 33:30)
- 🖱 **Do:**
  > Using these Contoso design tokens, design the Size & Fit Finder for the Summit Trek Jacket PDP that satisfies story #15 (height + usual size + fit preference → recommended size + confidence badge). Keep it on-brand; output the component structure and CSS variables. <!-- CUSTOMIZE -->
- 🗣 **Say:** "The designer started from the **PM's story** *and* the **brand in Figma** — same feature, next stage, automatically on-brand."
- ✅ **Expect:** A finder component referencing Contoso tokens (matches `app/index.html`).
- 🛟 **If it breaks:** Show `app/index.html` — "here's that design, built."

### Beat 3 — Iterate in natural language (33:30 → 36:30)
- 🖱 **Do:**
  > Tighten the spacing to the 8px grid, add an **empty state**, and make the primary CTA use the Contoso brand accent token.
- 🗣 **Say:** "Iteration in **plain language** — the **Figma design system stays the source of truth**, so it can't drift off-brand."
- ✅ **Expect:** Updated design; point at the empty state + accent CTA already in `app/index.html`.
- 🛟 **If it breaks:** Make ONE small change only; if slow, describe the before/after from staged assets.

### Beat 4 — Localize across markets (36:30 → 40:30)  ← **headline for a global brand**
- 🖱 **Do:** Prompt:
  > Localize the Size & Fit Finder in `app/index.html` into **French, German, and Japanese** — translate the labels, button, result, and confidence text — keeping layout integrity for longer strings (watch German). <!-- CUSTOMIZE languages -->
- 🗣 **Say:** "This is usually the **slow, manual hand-off**. For a global brand it's the headline — **every market, same design, no re-drawing**."
- ✅ **Expect:** Localized variants; call out **German** (longest strings) holding the layout.
- 🛟 **If it breaks:** Show the **pre-staged** screens `docs/demo-assets/localized-{fr,de,ja}.png` (EN reference too). This is the crowd-pleaser — the insurance is already generated.

### Beat 5 (optional) — Design → code (40:30 → 42:00)
- 🖱 **Do:** If stable and time allows:
  > Scaffold/adjust the front-end for this screen to match the design tokens (the app is `app/index.html`). <!-- CUSTOMIZE -->
- 🗣 **Say:** "And when you're ready, the same agent **bridges design to code**. Now QA has to keep up — Copilot helps there too."
- 🛟 **If it breaks / low time:** Skip. Say the bridge exists and move to QA.

---

## 5. QA DEMO — 42:00 → 58:00  *(~16 min live)*  ·  slides 12–14

**Goal:** Copilot + Playwright → **generate** a test from acceptance criteria, **run** it, **self-heal** after a UI change.
**Surface:** VS Code agent mode with the Playwright MCP.

### Beat 1 — Launch the app (42:00 → 45:00)
- 🖱 **Do:** In VS Code agent chat:
  > Using Playwright, open http://127.0.0.1:4173 and describe the product detail page — the interactive elements you can see. <!-- CUSTOMIZE APP_URL -->
- 🗣 **Say:** "Copilot is **driving a real browser** — opening the page, reading the live DOM. Not guessing from a description."
- ✅ **Expect:** A launched browser + a list of real elements (buttons, inputs, the Size & Fit control).
- 🛟 **If it breaks:** Have the app open manually; show captured element list from `docs/DEMO-OUTPUT.md`.

### Beat 2 — Generate a test from acceptance criteria (45:00 → 49:00)
- 🖱 **Do:** Prompt:
  > Write a **Playwright test** that verifies this acceptance criterion: "<PASTE the PM story's acceptance criteria>". Use resilient selectors.
- 🗣 **Say:** "The test comes straight from the **PM's acceptance criteria** — the pipeline comes **full circle**."
- ✅ **Expect:** A generated `*.spec.ts` test file targeting real selectors.
- 🛟 **If it breaks:** Open a pre-written spec in the repo; walk it as "what it generates."

### Beat 3 — Run it green (49:00 → 51:30)
- 🖱 **Do:** Run the test:
  > Run this Playwright test and show the result.  *(or `npx playwright test <file>` in the terminal)*
- 🗣 **Say:** "Green. A test written **against the live app**, from the acceptance criteria, in a couple of minutes."
- ✅ **Expect:** Test passes (ideally headed so they see the browser drive).
- 🛟 **If it breaks:** Show a prior green run in the terminal history / trace viewer.

### Beat 4 — Break the UI on purpose (51:30 → 53:30)
- 🖱 **Do:** Change a label or selector in the app (e.g., rename the button text or its `data-testid`), save, re-run.
- 🗣 **Say:** "Every UI change normally breaks tests. Let me **break it on purpose** — this is where brittle suites die."
- ✅ **Expect:** The test now **fails**.
- 🛟 **If it breaks (i.e., still passes):** Pick a more load-bearing selector; or describe the failure from the staged clip.

### Beat 5 — Self-heal (53:30 → 58:00)  ← **the moment**
- 🖱 **Do:** Prompt:
  > This test is failing after a UI change. Inspect the app with Playwright, find what changed, and **fix the test**.
- 🗣 **Say:** "Watch it **diagnose the app, update the selector, and go green again**. Coverage that maintains itself — QA stops being the bottleneck."
- ✅ **Expect:** Copilot inspects, repairs the selector, re-runs → green.
- 🛟 **If it breaks:** Play the **pre-recorded self-heal clip**. This is the showstopper — always have the clip ready.
- 🗣 **Close:** "Three roles, one Copilot, one pipeline. Let's zoom back out."

---

## 6. Takeaway + get started — 58:00 → 65:00  *(slides 15–16)*

- ⏱ **58:00–61:00** — Slide 15. 🗣 Recap: same Copilot, four connectors, three role wins. "Not three tools — **one teammate on your whole pipeline**."
- ⏱ **61:00–65:00** — Slide 16. 🗣 Four steps to start Monday: connectors → front door → run the pipeline once → pilot with one squad. Show the repo URL. "This runbook **is** the demo you just watched — yours to adapt to a Columbia repo."

---

## 7. WorkIQ licensing + Q&A — 65:00 → end

- 🗣 **Brad → Terry:** "On WorkIQ licensing and governance — Terry's been running that down; Terry, over to you."
- ⚠️ **Do not improvise WorkIQ-via-Copilot billing.** Terry is confirming whether MCP/API usage bills against the 105 M365 Copilot seats or via Copilot credits. Defer specifics to him.
- 🗣 **Open Q&A:** invite a PM, a designer, and a QA each to name the first workflow they'd point this at. Use remaining time in the 2-hour slot.

---

## Appendix A — Playwright MCP setup

Add the Playwright MCP server to `.vscode/mcp.json` (already included in this repo):

```jsonc
{
  "servers": {
    "figma":      { "url": "https://mcp.figma.com/mcp", "type": "http" },
    "playwright": { "command": "npx", "args": ["-y", "@playwright/mcp@latest"] }
  }
}
```

Then, once per machine:

```bash
npx playwright install        # browsers
npx @playwright/mcp@latest --version   # verify the MCP server resolves
```

In VS Code, confirm both `figma` and `playwright` show up in the agent's MCP tool list before you present.

---

## Appendix B — Recovery kit (keep these one alt-tab away)

| Risk | Mitigation |
|------|------------|
| WorkIQ call slow/empty | Captured summary + PRD in `docs/DEMO-OUTPUT.md` |
| GitHub issue creation fails | Pre-seeded epic + story issues in the repo |
| Figma MCP hiccup | Figma file open on screen + pre-generated screens |
| Localization slow | Pre-generated FR/DE/JA variants saved locally |
| Playwright run hangs | Pre-recorded **self-heal** screen clip |
| Everything sideways | Fall back to the deck's LIVE-DEMO slides + narrate; you still land the story |

**Golden rule:** narrate the outcome, not the spinner. The story survives any single failed call.

---

*Companion to `DEMO-RUNBOOK.md` (narrative script) and `From-Prompt-to-Product-Columbia-AI-Dev-CoP.pptx` (deck with timed speaker notes).*

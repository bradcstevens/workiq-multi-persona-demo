# From Prompt to Product — Copilot for PM, Design & QA

> **Guided Demo Runbook** — GitHub Copilot + WorkIQ across **Product Management, Product Design, and Quality Engineering**
> Companion to the deck `From-Prompt-to-Product-Columbia-AI-Dev-CoP.pptx` and the click-by-click [`WALKTHROUGH.md`](WALKTHROUGH.md).

---

## Presenter Notes

| Item | Detail |
|------|--------|
| **Audience** | Columbia CDT Engineering CoP — Product Managers, QA Engineers, Designers (developers welcome) |
| **Duration** | ~55 min presented + Q&A (demo-first) |
| **Prerequisites** | GitHub Copilot (app + VS Code + CLI), WorkIQ MCP, Figma MCP, Playwright MCP, M365 tenant, a GitHub repo |
| **Data** | Live queries against your M365 tenant, GitHub repo, Figma file, and a running web app |
| **MCPs Used** | WorkIQ MCP (M365) + GitHub MCP (issues/PRs/code) + Figma MCP (design) + Playwright MCP (browser) |

**Before the demo:**
- Complete the pre-flight checklist in [`WALKTHROUGH.md`](WALKTHROUGH.md) — connectors, data, stage hygiene, fallbacks.
- Search for `<!-- CUSTOMIZE -->` markers and adapt every query to your tenant/repo/design.
- Do a dry run of each act; stage captured outputs in [`docs/DEMO-OUTPUT.md`](docs/DEMO-OUTPUT.md).

**Narrative framing:** One AI teammate — GitHub Copilot — works the whole delivery pipeline for three roles.
A **Product Manager** turns a meeting into a grounded backlog; a **Designer** creates, iterates, and localizes
from those stories; a **QA Engineer** generates and self-heals tests from the acceptance criteria. The demo thread
is one feature end-to-end: a **"Size & Fit Finder"** on the product detail page. <!-- CUSTOMIZE: swap the feature -->

---

## Prologue: Setup (~5 min)

> *"Everything you'll see runs against real Microsoft 365, GitHub, Figma, and a live browser — through the Model Context Protocol. Nothing is mocked."*

### Step 1: Accept the WorkIQ EULA (one-time)

🎯 **Goal:** Show the secure, consent-driven setup — done once, off the clock.
💬 **Talking Point:** "WorkIQ requires explicit consent before it touches any M365 data. It's a one-time acceptance."
⌨️ **Command:**

> Accept the WorkIQ EULA at https://github.com/microsoft/work-iq

📋 **Expected:** Copilot confirms the EULA is accepted and WorkIQ tools are available.
🔑 **For Executives:** Enterprise consent model — no data access without an explicit, auditable opt-in.

### Step 2: Verify the four connectors

🎯 **Goal:** Prove all four MCP sources are live before the demo.
💬 **Talking Point:** "Four connectors, one Copilot: M365, GitHub, Figma, and the browser."
⌨️ **Commands:**

> What meetings do I have today? *(WorkIQ / M365)*
> What issues are open in this repo? *(GitHub)*
> Describe the components in this Figma file: <FIGMA_URL> *(Figma)* <!-- CUSTOMIZE -->
> Using Playwright, open <APP_URL> and list the interactive elements *(Playwright)* <!-- CUSTOMIZE -->

📋 **Expected:** Each returns real data — calendar, issues, design components, page elements.
🔑 **For Executives:** Zero glue code — natural language in, your systems of record out.

### Step 3: Name the pipeline

🎯 **Goal:** Set the mental model before the demos.
💬 **Talking Point:** "Meeting → PRD → Issues → Design → Tests → Ship. The same Copilot picks up work at each stage — no copy-paste between roles."
🔑 **For Executives:** You're not buying three tools; you're giving one teammate access to the sources of truth you already use.

> *"Let's start where every feature starts — a meeting."*

---

## Act 1: Product Manager (~15 min)

> *"The most common PM pain: great decisions happen in meetings, then never make it into the backlog. Let's close that gap live — in the Copilot app, no terminal."*

#### Query 1: "Summarize last week's product planning meeting" <!-- CUSTOMIZE -->

🎯 **Goal:** Use WorkIQ to extract decisions, feature requests, and owners from a real meeting.
💬 **Talking Point:** "I'm not pasting notes — Copilot is reading the actual meeting through WorkIQ."
⌨️ **Command:**

> Using WorkIQ, summarize last week's product planning meeting — key decisions, feature requests, and owners. <!-- CUSTOMIZE: name the meeting/date -->

📋 **Expected:** A structured summary — decisions, feature asks, owners — referencing the transcript.
🔑 **For Executives:** Meeting decisions are captured automatically — no manual note-taking, nothing lost.

#### Action 2: "Draft a PRD from the meeting" <!-- CUSTOMIZE -->

🎯 **Goal:** Turn the transcript into a grounded PRD, not a blank-page generation.
💬 **Talking Point:** "Problem, solution, scope, and a first user-story list — synthesized from what was actually said."
⌨️ **Command:**

> From that meeting, draft a short PRD for the Size & Fit Finder on the product detail page: problem, solution, scope, and a user-story list. Ground it in the transcript. <!-- CUSTOMIZE -->

📋 **Expected:** A PRD with a user-story list; at least one point traces back to a meeting decision.
🔑 **For Executives:** A first-draft PRD in minutes, grounded in the real conversation — not hallucinated.

#### Action 3: "Create a GitHub Epic" <!-- CUSTOMIZE -->

🎯 **Goal:** Show Copilot using the GitHub connector to create a real epic issue.
💬 **Talking Point:** "Now it's using GitHub — two systems, one conversation, zero copy-paste."
⌨️ **Command:**

> Create a GitHub Epic issue in this repo summarizing the Size & Fit Finder feature. <!-- CUSTOMIZE repo -->

📋 **Expected:** A new epic issue is created; open the link and show it in GitHub.
🔑 **For Executives:** Meeting notes become a real, trackable backlog item — instantly.

#### Action 4: "Break the Epic into user stories" <!-- CUSTOMIZE -->

🎯 **Goal:** Generate 3–4 linked user stories with acceptance criteria.
💬 **Talking Point:** "These acceptance criteria matter — QA will turn them into tests in a few minutes."
⌨️ **Command:**

> Break the epic into 3–4 user stories as linked GitHub issues, each with clear acceptance criteria. <!-- CUSTOMIZE -->

📋 **Expected:** 3–4 story issues created and linked to the epic, each with acceptance criteria.
🔑 **For Executives:** A ready-for-work backlog with testable criteria — from a meeting, in minutes.

#### Query 5: "Show the epic and stories in GitHub"

🎯 **Goal:** Prove the output is real and land the hand-off to Design.
💬 **Talking Point:** "Meeting to backlog in minutes, grounded in the real conversation. Now a designer picks up one of these stories."
⌨️ **Command:**

> Open the epic and its linked user stories and show their acceptance criteria.

📋 **Expected:** The epic + linked stories visible in GitHub; copy one story for the next act.
🔑 **For Executives:** Full traceability from decision to backlog item — institutional memory, not tribal knowledge.

> 💼 **Executive Summary:** *"A PM turned a meeting into a grounded, testable backlog without leaving the chat. Note-taking to backlog drops from a day to a few minutes — and nothing is lost in translation."*

---

## Act 2: Product Designer (~15 min)

> *"Same backlog — now a designer picks it up. Copilot reads your Figma files directly — today the **Contoso** fictitious-assets file — so it can create, iterate, and localize from the exact stories the PM just wrote. We'll work in the VS Code agent. Full step-by-step: see FIGMA-DEMO.md."*

#### Query 1: "Read the Figma design context" <!-- CUSTOMIZE -->

🎯 **Goal:** Show Copilot reading the real Figma file through the Figma MCP.
💬 **Talking Point:** "Figma is a first-class source now — Copilot reads the actual file, not a screenshot."
⌨️ **Command:**

> Using the Figma file https://www.figma.com/design/QfVuRZrvhsj1g7FMkg5VWa/Contoso-fictitious-assets , describe the pages, frames, key components, and design tokens. *(Or in Figma Dev Mode: "describe my current selection.")* <!-- CUSTOMIZE: Dev Mode vs URL -->

📋 **Expected:** Component names, layout structure, and tokens (colors/spacing) from the real file.
🔑 **For Executives:** Design context is in the loop — not a static image pasted into a doc.

#### Action 2: "Create the screen from a user story" <!-- CUSTOMIZE -->

🎯 **Goal:** Generate an on-brand screen for a PM user story.
💬 **Talking Point:** "The designer didn't start from zero — they started from the PM's story. Same feature, next stage."
⌨️ **Command:**

> Using that design system, create the Size & Fit Finder UI for this user story: "<PASTE PM STORY + acceptance criteria>". Keep it on-brand with existing components and tokens. <!-- CUSTOMIZE -->

📋 **Expected:** A generated screen/prototype (or component spec + preview) consistent with the design system.
🔑 **For Executives:** From backlog story to a first design in minutes, on-brand by construction.

#### Action 3: "Iterate the design in natural language"

🎯 **Goal:** Refine the design conversationally while staying on-brand.
💬 **Talking Point:** "Iteration in plain language — and the design system stays the source of truth, so it can't drift."
⌨️ **Command:**

> Tighten spacing to the 8px grid, add an empty state, and make the primary CTA use our brand accent token.

📋 **Expected:** An updated design reflecting the requested changes.
🔑 **For Executives:** Faster design cycles without sacrificing brand consistency.

#### Action 4: "Localize across markets" <!-- CUSTOMIZE -->

🎯 **Goal:** Generate market-ready variants across languages — the headline for a global brand.
💬 **Talking Point:** "This is usually the slow, manual hand-off. Every market, same design, no re-drawing."
⌨️ **Command:**

> Generate market-ready variants of this screen in French, German, and Japanese, keeping layout integrity for longer strings. <!-- CUSTOMIZE languages -->

📋 **Expected:** Localized variants; text expansion handled without breaking layout.
🔑 **For Executives:** Global-ready design in seconds — the biggest manual cost in a global product org, removed.

#### Action 5: "(Optional) Scaffold front-end code from the design"

🎯 **Goal:** Show the design → code bridge if time and stability allow.
💬 **Talking Point:** "When you're ready, the same agent turns the design into front-end code that matches the tokens."
⌨️ **Command:**

> Scaffold the front-end component for this screen from the Figma design — match the design tokens. <!-- CUSTOMIZE -->

📋 **Expected:** A scaffolded component consistent with the design; skip if low on time.
🔑 **For Executives:** Design-to-code hand-off compressed — fewer round-trips between design and engineering.

> 💼 **Executive Summary:** *"A designer created, iterated, and localized a feature straight from the PM's backlog. The slowest, most manual part of global design — localization — happened in seconds, on brand."*

---

## Act 3: QA Engineer (~15 min)

> *"The feature is designed and built — now it has to be tested, fast, and kept tested. Copilot drives Playwright to generate tests from the PM's acceptance criteria and repair them when the UI changes. Back in the VS Code agent."*

#### Query 1: "Open the app with Playwright" <!-- CUSTOMIZE -->

🎯 **Goal:** Show Copilot driving a real browser via the Playwright MCP.
💬 **Talking Point:** "Copilot is opening the real page and reading the live DOM — not guessing."
⌨️ **Command:**

> Using Playwright, open <APP_URL> and describe the product detail page — the interactive elements you can see. <!-- CUSTOMIZE APP_URL -->

📋 **Expected:** A launched browser and a list of real elements (buttons, inputs, the Size & Fit control).
🔑 **For Executives:** Tests are grounded in the live app, not a brittle static script.

#### Action 2: "Generate a Playwright test from acceptance criteria" <!-- CUSTOMIZE -->

🎯 **Goal:** Turn a PM story's acceptance criteria into a runnable test — closing the loop.
💬 **Talking Point:** "The test comes straight from the PM's acceptance criteria — the pipeline comes full circle."
⌨️ **Command:**

> Write a Playwright test that verifies this acceptance criterion: "<PASTE the PM story's acceptance criteria>". Use resilient selectors. <!-- CUSTOMIZE -->

📋 **Expected:** A generated `*.spec.ts` test targeting real selectors.
🔑 **For Executives:** Coverage is generated from the same requirements the PM wrote — no translation gap.

#### Action 3: "Run the test"

🎯 **Goal:** Execute the test and show it pass in the browser.
💬 **Talking Point:** "Green — a test written against the live app, from the acceptance criteria, in minutes."
⌨️ **Command:**

> Run this Playwright test and show the result.

📋 **Expected:** The test passes (run headed so the room sees the browser drive).
🔑 **For Executives:** New coverage delivered in minutes, not days of manual scripting.

#### Action 4: "Break the UI to simulate a change" <!-- CUSTOMIZE -->

🎯 **Goal:** Simulate a normal code change that breaks a brittle test.
💬 **Talking Point:** "Every UI change breaks tests. Let me break it on purpose — this is where brittle suites die."
⌨️ **Command:**

> Rename the Size & Fit button label (or its data-testid), save, and re-run the test. <!-- CUSTOMIZE selector -->

📋 **Expected:** The test now fails on the changed selector.
🔑 **For Executives:** This is the real-world tax on QA — every change is a maintenance bill.

#### Action 5: "Self-heal the failing test"

🎯 **Goal:** The showstopper — Copilot inspects the app and repairs the test.
💬 **Talking Point:** "Watch it diagnose the app, update the selector, and go green again. Coverage that maintains itself."
⌨️ **Command:**

> This test is failing after a UI change. Inspect the app with Playwright, find what changed, and fix the test.

📋 **Expected:** Copilot inspects, repairs the selector, and re-runs → green.
🔑 **For Executives:** Test maintenance — the hidden cost that makes QA the bottleneck — is largely automated.

> 💡 **Key Insight:** *"QA generated tests from the PM's acceptance criteria, then healed them after a UI change. The bottleneck becomes a fast, self-maintaining safety net — and the pipeline that started in a meeting comes full circle."*

---

## Epilogue: Recap (~2 min)

> *"Step back and look at what one Copilot just did across three roles."*

### What We Demonstrated

| Persona | Key Capability | MCPs Used |
|---------|---------------|-----------|
| **Product Manager** | Meeting → PRD → epic → user stories, grounded in the transcript | WorkIQ + GitHub |
| **Product Designer** | Create, iterate, and localize from the same stories | Figma MCP (+ WorkIQ/GitHub) |
| **QA Engineer** | Tests from acceptance criteria that self-heal after UI changes | Playwright MCP + GitHub |

### The Common Thread

> *"One Copilot, four connectors — WorkIQ for M365, GitHub for the backlog and code, Figma for design, Playwright for the browser. It was the same teammate the whole time. You learn the workflow once; every role picks the front door that fits."*

### Next Steps

1. **Turn on the connectors** — Copilot + WorkIQ, Figma, and Playwright (consent-gated, permission-scoped).
2. **Pick your front door** — PMs & designers: the Copilot app / VS Code agent; power users: the CLI.
3. **Run the pipeline once** — on one real feature, end to end.
4. **Pilot with one squad** — measure hours saved on backlog creation, localization, and test upkeep.
5. **WorkIQ licensing & governance** — Terry to confirm the WorkIQ-via-Copilot billing/access model for the 105 M365 Copilot seats.

---

*Built with GitHub Copilot + WorkIQ, Figma, and Playwright MCP. See [`WALKTHROUGH.md`](WALKTHROUGH.md) for the click-by-click run sheet.*

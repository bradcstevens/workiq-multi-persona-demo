# Demo Run Output — Copilot for PM · Design · QA

> **Representative captured results** for the *From Prompt to Product* demo.
> Use this as your **fallback** during the live session: if a call is slow or empty,
> narrate the captured output here and keep moving.
> Demo thread: a **"Size & Fit Finder"** on the product detail page. <!-- CUSTOMIZE for your tenant/repo/app -->

---

## Prologue: Setup

### Step 1: Accept the WorkIQ EULA

**Command:** `Accept the WorkIQ EULA at https://github.com/microsoft/work-iq`

**Result:** ✅ EULA accepted. WorkIQ tools available.

### Step 2: Verify the four connectors

| Connector | Probe | Result |
|-----------|-------|--------|
| WorkIQ (M365) | "What meetings do I have today?" | ✅ Calendar returned |
| GitHub | "What issues are open in this repo?" | ✅ Open issues returned |
| Figma | "Describe the components in this Figma file" | ✅ Components + tokens returned |
| Playwright | "Open the app and list interactive elements" | ✅ Live elements returned |

---

## Act 1: Product Manager

### Query 1: "Summarize last week's product planning meeting"

**Command:** `Using WorkIQ, summarize last week's product planning meeting — key decisions, feature requests, and owners.`

**Result:** ✅ WorkIQ returned a structured summary from the meeting transcript.

**Key Decisions (representative):**
1. **Ship a Size & Fit Finder on the PDP** — reduce returns driven by sizing uncertainty.
2. **Start with apparel; footwear is a fast-follow** — scope the MVP to tops/bottoms.
3. **Localize for EU + JP at launch** — sizing conventions differ by market.

**Feature Requests:**
- Size recommendation from a few inputs (height, usual size, fit preference)
- Fit confidence indicator and a size chart fallback
- Analytics hook to measure return-rate impact

**Owners:** Product (PDP squad) leads; Design + QA engaged from sprint one.

**Key Demo Point:** Meeting decisions captured and structured automatically — no manual note-taking.

---

### Action 2: "Draft a PRD from the meeting"

**Command:** `From that meeting, draft a short PRD for the Size & Fit Finder: problem, solution, scope, and a user-story list. Ground it in the transcript.`

**Result:** ✅ Copilot produced a grounded PRD.

- **Problem:** Sizing uncertainty drives PDP drop-off and returns.
- **Solution:** An inline Size & Fit Finder that recommends a size from a few inputs, with a confidence indicator.
- **Scope (MVP):** Apparel PDP; EU + JP localization; size-chart fallback. Footwear out of scope for v1.
- **User stories (excerpt):**
  1. As a shopper, I can enter my height and usual size and get a recommended size.
  2. As a shopper, I can see a fit-confidence indicator with my recommendation.
  3. As a shopper in the EU/JP, I see sizes in my local convention.

**Key Demo Point:** A first-draft PRD in minutes, grounded in the real conversation.

---

### Action 3: "Create a GitHub Epic"

**Command:** `Create a GitHub Epic issue in this repo summarizing the Size & Fit Finder feature.`

**Result:** ✅ Epic issue created (e.g., `#[epic]` "Epic: Size & Fit Finder (PDP)") with the PRD summary in the body.

**Key Demo Point:** Meeting notes → a real, trackable backlog item, instantly.

---

### Action 4: "Break the Epic into user stories"

**Command:** `Break the epic into 3–4 user stories as linked GitHub issues, each with clear acceptance criteria.`

**Result:** ✅ Linked story issues created.

| Story | Acceptance criteria (excerpt) |
|-------|-------------------------------|
| Size recommendation | Given height + usual size + fit pref, when I submit, then a recommended size is shown within 1s |
| Fit confidence | The recommendation shows a High/Medium/Low confidence badge |
| Localization | EU and JP shoppers see sizes in their local convention |

**Key Demo Point:** A ready-for-work backlog with testable criteria — the same criteria QA will use.

---

### Query 5: "Show the epic and stories in GitHub"

**Command:** `Open the epic and its linked user stories and show their acceptance criteria.`

**Result:** ✅ Epic + linked stories visible; acceptance criteria copied for the Design and QA acts.

**Key Demo Point:** Full traceability from decision to backlog item.

---

## Act 2: Product Designer

### Query 1: "Read the Figma design context"

**Command:** `Using the Figma file https://www.figma.com/design/QfVuRZrvhsj1g7FMkg5VWa/Contoso-fictitious-assets , describe the pages, frames, components, and design tokens.`

**Result:** ✅ Figma MCP returned real design context.

- **Brand (Contoso):** wordmark, brand color tokens, type scale, product imagery, button component.
- **Components:** PDP gallery, buy box, size selector, reviews module, sticky add-to-cart.
- **Layout:** Two-column desktop (media left, buy box right); single-column mobile.
- **Tokens:** brand accent, 8px spacing grid, type scale, light/dark support.

**Key Demo Point:** Copilot reads the actual design file — not a screenshot.

---

### Action 2: "Create the screen from a user story"

**Command:** `Using the Contoso design tokens, create the Size & Fit Finder UI for the Summit Trek Jacket PDP from story #15. Keep it on-brand.`

**Result:** ✅ Generated an on-brand Size & Fit Finder panel that slots into the buy box — inputs for height/usual size/fit preference, a recommend button, and a result with a confidence badge, using existing tokens.

**Key Demo Point:** From backlog story to a first design in minutes, on-brand by construction.

---

### Action 3: "Iterate the design in natural language"

**Command:** `Tighten spacing to the 8px grid, add an empty state, and make the primary CTA use our brand accent token.`

**Result:** ✅ Updated design — tighter spacing, an empty/first-run state, and a brand-accent CTA. Design system stayed authoritative.

**Key Demo Point:** Faster iteration without brand drift.

---

### Action 4: "Localize across markets"

**Command:** `Generate market-ready variants in French, German, and Japanese, keeping layout integrity for longer strings.`

**Result:** ✅ Three localized variants. German strings (longest) handled without truncation; JP sizing shown in local convention.

**Key Demo Point:** The slowest manual step in global design — localization — done in seconds, on brand.

---

### Action 5: "(Optional) Scaffold front-end code from the design"

**Command:** `Scaffold the front-end component for this screen from the Figma design — match the design tokens.`

**Result:** ✅ A component scaffold consistent with the tokens (skip if low on time).

**Key Demo Point:** Design-to-code hand-off compressed.

---

## Act 3: QA Engineer

### Query 1: "Open the app with Playwright"

**Command:** `Using Playwright, open <APP_URL> and describe the PDP — the interactive elements you can see.`

**Result:** ✅ Playwright launched a browser and reported real elements — size selector, the new **Size & Fit** button, inputs, and the add-to-cart CTA.

**Key Demo Point:** Tests are grounded in the live app.

---

### Action 2: "Generate a Playwright test from acceptance criteria"

**Command:** `Write a Playwright test that verifies: "Given height + usual size + fit pref, when I submit, then a recommended size is shown within 1s." Use resilient selectors.`

**Result:** ✅ Generated `size-fit-finder.spec.ts` targeting real selectors (role/text/testid based).

```ts
test('recommends a size from shopper inputs', async ({ page }) => {
  await page.goto(APP_URL);
  await page.getByRole('button', { name: /size & fit/i }).click();
  await page.getByLabel('Height').fill('5\'10"');
  await page.getByLabel('Usual size').selectOption('M');
  await page.getByRole('button', { name: /recommend/i }).click();
  await expect(page.getByTestId('recommended-size')).toBeVisible({ timeout: 1000 });
});
```

**Key Demo Point:** Coverage generated from the same requirements the PM wrote — no translation gap.

---

### Action 3: "Run the test"

**Command:** `Run this Playwright test and show the result.`

**Result:** ✅ `1 passed` — the test drove the real browser and the recommendation appeared.

**Key Demo Point:** New coverage in minutes, not days.

---

### Action 4: "Break the UI to simulate a change"

**Command:** `Rename the "Size & Fit" button label to "Find my size", save, and re-run the test.`

**Result:** ✅ Test now **fails** — the `getByRole('button', { name: /size & fit/i })` selector no longer matches.

**Key Demo Point:** Every UI change is a maintenance bill on brittle suites.

---

### Action 5: "Self-heal the failing test"

**Command:** `This test is failing after a UI change. Inspect the app with Playwright, find what changed, and fix the test.`

**Result:** ✅ Copilot inspected the live DOM, found the renamed control, updated the selector to `/find my size/i`, and re-ran → `1 passed`.

**Key Demo Point:** Test maintenance — the hidden cost that makes QA the bottleneck — is largely automated.

---

## Epilogue: Results Summary

| Act | Steps | Tools Used | Status |
|-----|-------|------------|--------|
| **Prologue** | EULA + 4 connectors | WorkIQ · GitHub · Figma · Playwright | ✅ |
| **Act 1: PM** | 5 (summarize → PRD → epic → stories → show) | WorkIQ + GitHub | ✅ |
| **Act 2: Design** | 5 (read → create → iterate → localize → code) | Figma MCP | ✅ |
| **Act 3: QA** | 5 (open → generate → run → break → self-heal) | Playwright MCP + GitHub | ✅ |

### Key Takeaways Demonstrated

1. **One Copilot, four connectors** — WorkIQ, GitHub, Figma, Playwright, orchestrated from natural language.
2. **Meeting → backlog → design → localized → tested** — the whole pipeline, no copy-paste between roles.
3. **Grounded, not generated** — every artifact traces to a real source (transcript, design file, live app).
4. **Self-maintaining QA** — tests generated from acceptance criteria and repaired after UI changes.

---

*Representative output for the Columbia AI Dev CoP demo. Replace `<FIGMA_URL>` / `<APP_URL>` / repo with your own before presenting.*

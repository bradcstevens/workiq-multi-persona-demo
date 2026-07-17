# Figma Demo Guide — Design beat (deep dive)

> **The detailed run sheet for the Product Designer beat** of the AI Dev CoP demo.
> Anchored on the **Contoso fictitious-assets** Figma file (safe, fictitious brand) so the
> Design → QA hand-off stays on one coherent product: the **Summit Trek Jacket** PDP and its
> **Size & Fit Finder**.
>
> Companion to `WALKTHROUGH.md` (§4 Design) and `DEMO-RUNBOOK.md` (Act 2).

**Figma file:** `https://www.figma.com/design/QfVuRZrvhsj1g7FMkg5VWa/Contoso-fictitious-assets?node-id=0-1`
**Feature under design:** Size & Fit Finder on the Summit Trek Jacket PDP (Contoso Outdoor).
**Target time:** ~16 min live (26:00 → 42:00 on the master clock).

---

## 0. Why Contoso (say this if asked)

> "We're designing against **Contoso**, our standard *fictitious* brand — so nothing on screen
> misrepresents a real product line. The pattern is identical to what you'd do on your own Figma."

This keeps the demo safe to show while proving the exact workflow.

---

## 1. Two ways Copilot reads Figma — pick your path

There are **two** Figma MCP servers. Know which one you're using before you present.

| Path | Server | How it reads | Best when |
|------|--------|--------------|-----------|
| **A. Dev Mode MCP (local)** | `http://127.0.0.1:3845/mcp` | Reads the **current selection** in the Figma **desktop** app | You have Figma desktop open + can select frames — richest output (code, variables, images) |
| **B. Remote MCP (URL)** | `https://mcp.figma.com/mcp` | Reads a node **by URL** | You only have a link; no desktop app |

- `.mcp.json` (repo root) points at **A** (local, for Copilot CLI).
- `.vscode/mcp.json` includes **both** figma (remote) + playwright (for VS Code agent).
- **Recommendation for this demo:** use **Path A** (Dev Mode MCP) if Figma desktop is installed and
  you can open the Contoso file — the selection-based flow is the most impressive. Fall back to **Path B**
  (URL) otherwise.

### Enable Path A (do this in pre-flight)
1. Open **Figma desktop** and open the Contoso file.
2. Top-right: switch to **Dev Mode** (the `</>` toggle) — Dev Mode MCP requires it.
3. Figma menu → **Preferences → Enable Dev Mode MCP Server** (starts the local server on `:3845`).
4. In VS Code / Copilot, confirm the `figma` MCP tools appear (e.g. `get_code`, `get_image`, `get_variable_defs`, `get_metadata`).
5. Quick check: select any frame in Figma, then ask Copilot *"What have I got selected in Figma?"* — it should describe it.

> If `:3845` isn't reachable, you're not in Dev Mode or the server isn't enabled. Use Path B.

---

## 2. Pre-flight (Design-specific) — do before the room joins

- [ ] Figma **desktop** open on the **Contoso fictitious-assets** file (Dev Mode + MCP enabled) — Path A.
      *(Or just have the file URL ready — Path B.)*
- [ ] In Copilot, confirm the `figma` MCP tools are listed alongside `playwright`.
- [ ] Open `app/index.html` (the built **Summit Trek Jacket** PDP) in a browser tab — this is the
      "already-built" screen you design *toward* and localize.
- [ ] Have the fallback screens handy: `docs/demo-assets/localized-{en,fr,de,ja}.png`.
- [ ] Keep the PM story on your clipboard: **#15 — Size recommendation from shopper inputs** (its acceptance criteria drive Design and QA).

---

## 3. The beat, step by step

> Master clock 26:00 → 42:00. Each beat has 🖱 Do · 🗣 Say · ✅ Expect · 🛟 Fallback.

### Beat 1 — Read the real Figma file (26:00 → 29:30)  ·  *the reveal*

Rather than claim what's in the file, **let Copilot discover it live** — that's a strong moment.

- 🖱 **Do (Path A):** In Figma desktop, click the top-level page/frame for the Contoso brand
  (e.g. the cover or a product/brand frame). Then in Copilot:
  > What do I have selected in Figma? Describe the frames, key components, and the design tokens (colors, type, spacing) it uses.
- 🖱 **Do (Path B):** 
  > Using the Figma file https://www.figma.com/design/QfVuRZrvhsj1g7FMkg5VWa/Contoso-fictitious-assets , describe the pages and frames, the key components, and the design tokens (colors, type styles, spacing).
- 🗣 **Say:** "I'm not going to tell you what's in the file — watch **Copilot read it**. It's pulling the
  real frames, components, and design tokens straight from Figma, not a screenshot."
- ✅ **Expect:** A description of the Contoso frames + a **design-token list** (brand colors, type styles).
  Read two or three token names aloud so the room believes it's the real file.
- 🛟 **Fallback:** If the MCP hiccups, open the file on screen in Figma and narrate it, then continue with the tokens you can see.

### Beat 2 — Pull the brand into the feature (29:30 → 33:30)  ·  *create, on-brand*

Now connect Figma → the PM's story. You're designing the Size & Fit Finder **in Contoso's brand**.

- 🖱 **Do (Path A):** Select the **Contoso brand/color frame** (or a button/component) in Figma, then:
  > Using these Contoso design tokens, design the **Size & Fit Finder** panel for the Summit Trek Jacket PDP that satisfies story #15: height + usual size + fit preference → a recommended size with a confidence badge. Keep it on-brand — reuse the Contoso colors, type, and button style. Output the component structure and the CSS variables it should use.
- 🖱 **Do (Path B):** same prompt, prefixed with the file URL.
- 🗣 **Say:** "The designer didn't start from a blank canvas — they started from the **PM's story** *and*
  the **brand in Figma**. Same feature, next stage, automatically on-brand."
- ✅ **Expect:** A described/generated finder component that references the Contoso tokens (colors/type),
  matching the built screen in `app/index.html`.
- 🛟 **Fallback:** Show `app/index.html` — "here's that design built" — and point at the accent CTA + tokens.

### Beat 3 — Iterate in natural language (33:30 → 36:30)

- 🖱 **Do:**
  > Tighten spacing to the 8px grid, add an **empty state** before inputs are filled, and make the primary CTA use the Contoso brand accent token. Keep it consistent with the Figma components.
- 🗣 **Say:** "Iteration in **plain language** — and the **Figma design system stays the source of truth**,
  so it can't drift off-brand."
- ✅ **Expect:** Updated structure/preview reflecting the changes. Point at the empty state + accent CTA
  that already exist in `app/index.html`.
- 🛟 **Fallback:** Make one change only; describe before/after from the built screen.

### Beat 4 — Localize across markets (36:30 → 40:30)  ·  **the headline**

The crowd-pleaser for a global brand — and it's **bulletproof** because the fallback is pre-generated.

- 🖱 **Do:**
  > Localize the Size & Fit Finder into **French, German, and Japanese** — translate the labels, button,
  result, and confidence text — keeping layout integrity for longer strings (watch German). Base it on
  `app/index.html`.
- 🗣 **Say:** "This is normally the **slowest, most manual hand-off** in global design — re-drawing every
  screen per market. Watch: **every market, same design, no re-drawing.**"
- ✅ **Expect:** Localized variants; call out **German** (longest strings) holding the layout.
- 🛟 **Fallback (already staged):** Show `docs/demo-assets/localized-de.png`, `-fr.png`, `-ja.png`
  (and `-en.png` for reference). These are pre-rendered from the real app — the beat cannot hard-fail.

### Beat 5 (optional) — Design → code (40:30 → 42:00)

- 🖱 **Do (Path A is best — Dev Mode returns code):** Select the finder frame in Figma, then:
  > Generate the front-end code for this selected Figma frame, matching the design tokens, and reconcile it with `app/index.html`.
- 🗣 **Say:** "When you're ready, the same agent **bridges design to code** — Figma frame to a real
  component. Now QA has to keep up, and Copilot helps there too."
- 🛟 **Fallback / low time:** Skip; say the bridge exists and move to QA.

---

## 4. Hand-off to QA (say at 42:00)

> "The Size & Fit Finder is designed in Contoso's brand and localized for three markets. It's built
> in `app/index.html`. Now watch QA generate tests for it — from the **same acceptance criteria**
> the PM wrote in story #15."

This is the through-line: **PM story #15 → Design (this beat) → QA test**. One feature, three roles.

---

## 5. Prompt cheat-sheet (copy/paste)

```text
# Beat 1 — read the file (Path B / URL)
Using the Figma file https://www.figma.com/design/QfVuRZrvhsj1g7FMkg5VWa/Contoso-fictitious-assets ,
describe the pages and frames, the key components, and the design tokens (colors, type styles, spacing).

# Beat 1 — read the selection (Path A / Dev Mode)
What do I have selected in Figma? Describe the frames, key components, and the design tokens.

# Beat 2 — create on-brand
Using these Contoso design tokens, design the Size & Fit Finder panel for the Summit Trek Jacket PDP
that satisfies story #15 (height + usual size + fit preference -> recommended size + confidence badge).
Keep it on-brand: reuse the Contoso colors, type, and button style. Output the component structure and CSS variables.

# Beat 3 — iterate
Tighten spacing to the 8px grid, add an empty state, and make the primary CTA use the Contoso brand accent token.

# Beat 4 — localize
Localize the Size & Fit Finder into French, German, and Japanese - translate labels, button, result,
and confidence text - keeping layout integrity for longer strings. Base it on app/index.html.

# Beat 5 — design to code (Path A)
Generate the front-end code for this selected Figma frame, matching the design tokens, and reconcile it with app/index.html.
```

---

## 6. Fallback matrix (Design beat cannot hard-fail)

| If this fails | Do this |
|---------------|---------|
| Dev Mode MCP (`:3845`) unreachable | Switch to Path B (URL prompt) — same beats |
| Remote MCP can't read the URL | Open the file in Figma on screen and narrate; use tokens you can see |
| "Create" output is thin | Show `app/index.html` as "the design, built" |
| Localization is slow | Show `docs/demo-assets/localized-{de,fr,ja}.png` (pre-staged) |
| Everything Figma is down | Do the whole beat against `app/index.html` + the staged localized screens; the story still lands |

---

*Pairs with `WALKTHROUGH.md` (§4) and `DEMO-RUNBOOK.md` (Act 2). Brand is fictitious (Contoso) by design.*

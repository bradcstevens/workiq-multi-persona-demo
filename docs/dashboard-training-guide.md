# Size & Fit Finder — Feature Guide (sample generated artifact)

> **What this is:** an example of the cross-source document Copilot produces in the Product Manager demo —
> pulling the spec from **WorkIQ** (M365/SharePoint), the backlog/code from **GitHub**, and the UI from **Figma**.
> It is a *sample output*, not a hand-written doc. Regenerate it for your own feature during the demo.
> **Sources:** product planning meeting (WorkIQ) · epic + stories (GitHub) · PDP design (Figma MCP)

---

## 1. Product Overview

### 1.1 What the feature does

The **Size & Fit Finder** is an inline module on the product detail page (PDP) that recommends a size from a
few shopper inputs (height, usual size, fit preference) and shows a **fit-confidence** indicator. The goal is to
reduce sizing-driven drop-off and returns.

### 1.2 Key requirements (from the planning meeting via WorkIQ)

| Requirement | Detail |
|-------------|--------|
| Size recommendation | From height + usual size + fit preference, return a recommended size within ~1s |
| Fit confidence | Show a High / Medium / Low confidence badge with the recommendation |
| Size-chart fallback | Always offer the standard size chart if the shopper prefers |
| Localization | EU + JP sizing conventions at launch; layout holds for longer strings |
| Analytics | Emit events to measure return-rate and conversion impact |

### 1.3 Out of scope (v1)

- Footwear sizing (fast-follow)
- Body-scan / photo-based sizing
- Personalized fit history across sessions

---

## 2. Backlog & Code (via GitHub)

- **Epic:** "Size & Fit Finder (PDP)" — links the PRD summary and the stories below.
- **User stories:** size recommendation · fit confidence · localization (each with acceptance criteria).
- **Acceptance criteria** are the contract QA turns into Playwright tests (see `docs/DEMO-OUTPUT.md`, Act 3).

---

## 3. UI Walkthrough (via Figma MCP)

The module slots into the PDP **buy box**, above add-to-cart:

- **Trigger** — a "Find my size" control in the buy box.
- **Inputs** — height, usual size (select), fit preference (relaxed / true / snug).
- **Result** — recommended size + a confidence badge, with a link to the full size chart.
- **States** — first-run/empty state, loading, result, and low-confidence fallback to the size chart.

**Design tokens:** brand accent for the primary CTA, 8px spacing grid, existing type scale, light/dark support.

---

## 4. Getting Started

### 4.1 Prerequisites

- GitHub Copilot (app / VS Code agent / CLI), WorkIQ MCP, Figma MCP, Playwright MCP
- Access to the M365 tenant, the GitHub repo, the Figma file, and a running PDP build

### 4.2 Quick verification

```
# WorkIQ — M365
> Summarize last week's product planning meeting

# GitHub — backlog
> Show the Size & Fit Finder epic and its user stories

# Figma — design
> Describe the PDP buy box components in this Figma file

# Playwright — live app
> Open the PDP and list the interactive elements
```

### 4.3 Common workflows

| Task | Prompt pattern |
|------|----------------|
| Meeting → PRD | `Draft a PRD for <feature> from last week's planning meeting` |
| PRD → backlog | `Create a GitHub epic and user stories with acceptance criteria` |
| Story → design | `Create the <feature> UI for this story, on-brand with our design system` |
| Localize | `Generate FR/DE/JA variants, keeping layout for longer strings` |
| Story → test | `Write a Playwright test for this acceptance criterion` |
| Fix broken test | `Inspect the app and repair this failing test` |

---

*Sample artifact generated from WorkIQ (M365), GitHub, and Figma MCP. Replace the feature and sources with your own.*

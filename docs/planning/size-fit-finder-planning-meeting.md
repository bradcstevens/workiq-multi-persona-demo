# Product Planning Meeting — Size & Fit Finder

> **Meeting:** Product Planning — PDP Conversion Workstream
> **Date:** 2026-07-14 · **Duration:** 45 min
> **Attendees:** PM (chair), Design lead, Engineering lead, QA lead, Merchandising
> **Purpose:** Scope the next PDP enhancement to reduce sizing-driven returns.
> *(Representative planning transcript — used as the seed for the AI Dev CoP demo. Safe to show.)*

---

## Transcript (abridged)

**PM:** Returns data is clear — the number-one reason customers send apparel back is sizing.
On the product detail page we give them a size grid and a static size chart, and that's it. We
lose people right there. I want us to ship a **Size & Fit Finder** that recommends a size from a
couple of quick inputs.

**Merchandising:** Agreed. For most of our apparel, items run true to size, but customers don't
trust that. If we ask height, their usual size, and whether they like it relaxed or snug, we can
give a confident recommendation.

**Design lead:** I can design an inline module in the buy box — three inputs and a recommend
button, then a result with a confidence indicator. It should reuse our existing components and
tokens so it stays on brand. I'd want an empty state before they've entered anything.

**Engineering lead:** Keep it client-side for the MVP — no backend changes. The recommendation
logic can be a simple mapping first; we can get smarter later. The result element needs a stable
hook so QA can automate against it.

**QA lead:** As long as the recommended size and the confidence badge are identifiable, I can
write automated tests straight from the acceptance criteria. I'll want a test for the happy path
and one for the size-chart fallback.

**PM:** Good. Two more things. First, we launch in **EU and Japan** at the same time, so the sizes
have to show in local conventions and the layout can't break on longer localized strings —
German especially. Second, always keep the **size chart** one click away as a fallback for people
who'd rather self-serve.

**Design lead:** Localization is usually our slowest step — every market means re-drawing screens.
If we can generate those variants quickly, that's a big win.

**PM:** That's the plan. Apparel first; footwear is a fast-follow. Let's get it into the backlog.

---

## Decisions

1. **Ship a Size & Fit Finder on the PDP** to reduce sizing-driven returns.
2. **Client-side MVP, no backend changes** — simple recommendation mapping to start.
3. **Launch localized for EU + JP**; layout must hold for longer strings.
4. **Keep the size chart as an always-available fallback.**
5. **Scope MVP to apparel**; footwear is a fast-follow.

## Feature requests

- Size recommendation from height, usual size, and fit preference.
- Fit-confidence indicator (High / Medium / Low).
- Localized sizing for EU and Japan.
- Size-chart fallback link, always visible.

## Owners / action items

- **PM:** write the PRD and open the epic + user stories.
- **Design:** design the finder module, on-brand, with an empty state; produce localized variants.
- **Engineering:** implement the client-side MVP with stable automation hooks.
- **QA:** author automated tests from the acceptance criteria (happy path + fallback).

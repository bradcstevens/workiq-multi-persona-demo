# WorkIQ Multi-Persona Demo — PM · Design · QA

A guided demo showing **GitHub Copilot + WorkIQ** working the whole delivery pipeline for three roles:

1. **Product Manager** — meeting transcript → PRD → epic → user stories (WorkIQ + GitHub)
2. **Product Designer** — Copilot + Figma: create, iterate, and localize designs (Figma MCP)
3. **QA Engineer** — Copilot + Playwright: generate and self-heal automated web tests (Playwright MCP)

> Built for the **Columbia Sportswear AI Dev CoP** — "From Prompt to Product."

## Quick Start

1. Read [`WALKTHROUGH.md`](WALKTHROUGH.md) — the click-by-click run sheet with time budgets and fallbacks.
2. Read [`DEMO-RUNBOOK.md`](DEMO-RUNBOOK.md) — the narrative presenter script (Prologue → PM → Design → QA → Epilogue).
3. Search for `<!-- CUSTOMIZE -->` markers and adapt queries to your M365 tenant, repo, Figma file, and app.
4. Present the deck `From-Prompt-to-Product-Columbia-AI-Dev-CoP.pptx` (timed speaker notes included).

## Prerequisites

- GitHub Copilot — app, VS Code (agent mode), and CLI, authenticated
- WorkIQ MCP available (EULA acceptance is walked through in the runbook)
- Access to a Microsoft 365 tenant with email, calendar, Teams, and SharePoint
- A GitHub repository with open issues/PRs (for the PM and QA scenarios)
- **Figma MCP** configured (see `.vscode/mcp.json`) with access to a design file
- **Playwright MCP** configured (see `.vscode/mcp.json`) + `npx playwright install`
- A running web app URL for the QA scenario

## Structure

| Section | Duration | Persona |
|---------|----------|---------|
| Prologue: Setup | ~5 min | — |
| Act 1 | ~15 min | Product Manager |
| Act 2 | ~15 min | Product Designer |
| Act 3 | ~15 min | QA Engineer |
| Epilogue | ~2 min | — |

## Files

- [`DEMO-RUNBOOK.md`](DEMO-RUNBOOK.md) — presenter script (validated by `tests/validate_runbook.py`)
- [`WALKTHROUGH.md`](WALKTHROUGH.md) — click-by-click demo run sheet (what to click / say / how long)
- [`FIGMA-DEMO.md`](FIGMA-DEMO.md) — **deep-dive guide for the Figma/Design beat** (Contoso file, MCP modes, prompts)
- **Presenter console (interactive HTML):** open [`demo-console.html`](demo-console.html) → **Open all three tabs**
  - [`walkthrough.html`](walkthrough.html) · [`figma.html`](figma.html) · [`runbook.html`](runbook.html) — 3 named tabs with a **synced demo timer**, copy-prompt buttons, and persistent checklists
- [`docs/DEMO-OUTPUT.md`](docs/DEMO-OUTPUT.md) — captured/representative demo results (fallback during the live demo)
- [`docs/dashboard-training-guide.md`](docs/dashboard-training-guide.md) — sample artifact Copilot generates from spec + code + design
- `.vscode/mcp.json` — Figma + Playwright MCP server config

## Links

- [WorkIQ](https://github.com/microsoft/work-iq)
- [GitHub Copilot CLI Docs](https://docs.github.com/en/copilot/github-copilot-in-the-cli)
- [Playwright MCP](https://github.com/microsoft/playwright-mcp)

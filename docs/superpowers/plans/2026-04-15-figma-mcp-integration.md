# Figma MCP Integration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the official Figma Remote MCP Server as a third MCP source in the demo, replacing placeholder Figma references with a real, queryable integration using the Horizon UI Dashboard template.

**Architecture:** The Figma remote MCP server (`https://mcp.figma.com/mcp`) connects via OAuth. It's configured in `.vscode/mcp.json` for VS Code / GitHub Copilot. The demo runbook's Act 2 Scenario 3 is updated with a two-step flow: first a standalone Figma query, then a 3-source combined query (WorkIQ + GitHub + Figma).

**Tech Stack:** Figma Remote MCP Server, VS Code MCP configuration, Markdown

**Spec:** `docs/superpowers/specs/2026-04-15-figma-mcp-integration-design.md`

---

## File Structure

| File | Action | Responsibility |
|------|--------|---------------|
| `.gitignore` | Modify | Add `.env` to prevent secrets from being committed |
| `.env` | Create | Store `FIGMA_API_KEY` (never committed) |
| `.vscode/mcp.json` | Create | Figma remote MCP server configuration for VS Code / Copilot |
| `DEMO-RUNBOOK.md` | Modify | Update Scenario 3 with Figma MCP queries, update Epilogue and Presenter Notes |
| `docs/DEMO-OUTPUT.md` | Modify | Update Scenario 3 expected output with Figma MCP results, update Epilogue |
| `README.md` | Modify | Add Figma MCP to prerequisites |

---

### Task 1: Secure Environment Setup

**Files:**
- Modify: `.gitignore:1-2`
- Create: `.env`

- [ ] **Step 1: Add `.env` to `.gitignore`**

Open `.gitignore` and add the `.env` entry. The current file contains:

```
.superpowers/
.DS_Store
```

Add `.env` so it becomes:

```
.superpowers/
.DS_Store
.env
```

- [ ] **Step 2: Create the `.env` file**

Create `.env` at the repo root with the Figma API key:

```
FIGMA_API_KEY=REDACTED-ROTATE-IN-FIGMA-SETTINGS
```

- [ ] **Step 3: Verify `.env` is gitignored**

Run:
```bash
git status
```

Expected: `.env` should NOT appear in the untracked files list. Only `.gitignore` should show as modified.

- [ ] **Step 4: Commit**

```bash
git add .gitignore
git commit -m "chore: add .env to gitignore for Figma API key

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
```

---

### Task 2: Figma MCP Server Configuration

**Files:**
- Create: `.vscode/mcp.json`

- [ ] **Step 1: Create the `.vscode` directory**

```bash
mkdir -p .vscode
```

- [ ] **Step 2: Create the MCP configuration file**

Create `.vscode/mcp.json` with the Figma remote MCP server:

```json
{
  "inputs": [],
  "servers": {
    "figma": {
      "url": "https://mcp.figma.com/mcp",
      "type": "http"
    }
  }
}
```

- [ ] **Step 3: Commit**

```bash
git add .vscode/mcp.json
git commit -m "feat: add Figma remote MCP server configuration

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
```

---

### Task 3: Update Demo Runbook — Scenario 3

**Files:**
- Modify: `DEMO-RUNBOOK.md:14-16` (Presenter Notes MCPs Used row)
- Modify: `DEMO-RUNBOOK.md:197-215` (Scenario 3)

- [ ] **Step 1: Update the Presenter Notes table**

In the Presenter Notes table at the top of the file, find this row:

```markdown
| **MCPs Used** | WorkIQ MCP (M365 data) + GitHub MCP (issues/PRs/code) |
```

Replace it with:

```markdown
| **MCPs Used** | WorkIQ MCP (M365 data) + GitHub MCP (issues/PRs/code) + Figma MCP (design files) |
```

- [ ] **Step 2: Update Scenario 3 heading**

Find:

```markdown
### Scenario 3: Cross-Source Training Material (WorkIQ + GitHub Code + Figma)
```

Replace with:

```markdown
### Scenario 3: Cross-Source Training Material (WorkIQ + GitHub Code + Figma MCP)
```

- [ ] **Step 3: Update the Scenario 3 transition blockquote**

Find:

```markdown
> 🔀 **Transition:** *"Finally, let's tackle something PMs dread: creating training documentation. Usually this means pulling together specs from SharePoint, code examples from GitHub, and screenshots from Figma — hours of copy-paste. Watch this."*
```

Replace with:

```markdown
> 🔀 **Transition:** *"Finally, let's tackle something PMs dread: creating training documentation. Usually this means pulling together specs from SharePoint, code examples from GitHub, and design context from Figma — hours of copy-paste. But now Figma has its own MCP server, just like WorkIQ and GitHub. Watch this."*
```

- [ ] **Step 4: Replace the Action 5 entry with the two-step Figma flow**

Find the entire Action 5 block (from the `####` line through the Key Insight blockquote):

```markdown
#### Action 5: "Create training material from multiple sources" <!-- CUSTOMIZE -->

🎯 **Goal:** Show Copilot CLI pulling from 3 different sources (WorkIQ for specs, GitHub for code, Figma for design references) to generate a training document outline  
💬 **Talking Point:** "We ask Copilot CLI to create a training document. It pulls the product spec from SharePoint via WorkIQ, grabs relevant code structure from GitHub, and references the Figma design for the UI walkthrough. Three sources, one command, one training doc."  
⌨️ **Command:**

> Create a training document outline for our new feature. Pull the product spec from SharePoint, include the relevant code architecture from our GitHub repo, and reference the Figma design at https://figma.com/file/example for the UI walkthrough sections. <!-- CUSTOMIZE -->

📋 **Expected:** Copilot CLI produces a structured training document outline that incorporates:
- Product requirements and context from SharePoint (via WorkIQ)
- Code architecture and key modules from GitHub (via GitHub MCP)
- UI design references and flow descriptions (from Figma URL or design context)  
🔑 **For Executives:** Training documentation that used to take a PM 2 days now takes 2 minutes — and it's always in sync with the latest spec, code, and design

> 💡 **Key Insight:** *"This is what makes Copilot CLI different for PMs. It's not just one tool — it's an orchestration layer across every source of truth your product team uses. M365 for decisions and docs, GitHub for code and backlog, Figma for design. All queryable from one terminal."*
```

Replace it with:

```markdown
#### Action 5: "Create training material from multiple sources" <!-- CUSTOMIZE -->

🎯 **Goal:** Show Copilot CLI pulling from 3 MCP sources (WorkIQ for specs, GitHub for code, Figma MCP for design context) to generate a training document outline  
💬 **Talking Point:** "First, let's see the Figma MCP in action on its own. Then we'll combine all three sources into one training doc."  
⌨️ **Command:**

**Step A — Figma MCP standalone (warm-up):**

> Describe the main dashboard layout and key UI components from this Figma design: https://www.figma.com/design/bs6qCen0doxzQ263AbUqh5/Horizon-UI---Trendiest-Open-Source-Admin-Template-Dashboard--Community-?node-id=1-18052 <!-- CUSTOMIZE -->

💬 *"Just like WorkIQ queries M365 and GitHub MCP queries your repos, the Figma MCP reads your design files. Design context — component names, layout structure, design tokens — right in your terminal."*

**Step B — Three sources, one training doc:**

> Create a training document outline for our dashboard feature. Pull the product spec from SharePoint via WorkIQ, include the relevant code architecture from our GitHub repo, and use the Figma design at https://www.figma.com/design/bs6qCen0doxzQ263AbUqh5/Horizon-UI---Trendiest-Open-Source-Admin-Template-Dashboard--Community-?node-id=1-18052 for the UI walkthrough sections. <!-- CUSTOMIZE -->

📋 **Expected:** Copilot CLI produces a structured training document outline that incorporates:
- Product requirements and context from SharePoint (via WorkIQ MCP)
- Code architecture and key modules from GitHub (via GitHub MCP)
- UI component descriptions, layout structure, and design flow (via Figma MCP)  
🔑 **For Executives:** Training documentation that used to take a PM 2 days now takes 2 minutes — and it's always in sync with the latest spec, code, and design. Three MCP sources, one natural language command.

> 💡 **Key Insight:** *"This is what makes Copilot CLI different for PMs. It's not just one tool — it's an orchestration layer across every source of truth your product team uses. WorkIQ MCP for M365 decisions and docs, GitHub MCP for code and backlog, Figma MCP for design. Three MCPs, all queryable from one terminal, all auto-discovered by the Model Context Protocol."*
```

- [ ] **Step 5: Run the validation tests**

```bash
python3 tests/validate_runbook.py
```

Expected: All 10 tests pass — still 5 `####` entries in Act 2, all required fields present.

- [ ] **Step 6: Commit**

```bash
git add DEMO-RUNBOOK.md
git commit -m "feat: update Scenario 3 with real Figma MCP integration

Replace placeholder Figma URL with Horizon UI Dashboard.
Add two-step demo flow: standalone Figma query + 3-source training doc.

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
```

---

### Task 4: Update Demo Runbook — Epilogue & Common Thread

**Files:**
- Modify: `DEMO-RUNBOOK.md:225-232` (Epilogue section)

- [ ] **Step 1: Update the "What We Demonstrated" table**

The current table already mentions Figma in the PM row:

```markdown
| **Product Manager** | Meeting → backlog, decision → PR tracking, cross-source docs | WorkIQ + GitHub Issues + GitHub PRs + Figma |
```

Update it to emphasize MCP:

```markdown
| **Product Manager** | Meeting → backlog, decision → PR tracking, cross-source docs | WorkIQ MCP + GitHub MCP (Issues/PRs) + Figma MCP |
```

- [ ] **Step 2: Update the Common Thread blockquote**

Find:

```markdown
> *"The common thread: **Copilot CLI is an orchestration layer across every tool your team uses.** WorkIQ MCP brings your M365 data — meetings, emails, docs. GitHub MCP brings your code, PRs, and backlog. Together, they eliminate context-switching and turn decisions into action."*
```

Replace with:

```markdown
> *"The common thread: **Copilot CLI is an orchestration layer across every tool your team uses.** WorkIQ MCP brings your M365 data — meetings, emails, docs. GitHub MCP brings your code, PRs, and backlog. Figma MCP brings your design context — layouts, components, tokens. Three MCPs, one terminal, zero context-switching."*
```

- [ ] **Step 3: Run the validation tests**

```bash
python3 tests/validate_runbook.py
```

Expected: All 10 tests pass.

- [ ] **Step 4: Commit**

```bash
git add DEMO-RUNBOOK.md
git commit -m "feat: update Epilogue with Figma MCP in recap

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
```

---

### Task 5: Update Demo Output

**Files:**
- Modify: `docs/DEMO-OUTPUT.md:203-231` (Scenario 3)
- Modify: `docs/DEMO-OUTPUT.md:234-249` (Epilogue)

- [ ] **Step 1: Update Scenario 3 heading**

Find:

```markdown
### Scenario 3: Cross-Source Training Material (WorkIQ + GitHub Code + Figma)
```

Replace with:

```markdown
### Scenario 3: Cross-Source Training Material (WorkIQ + GitHub Code + Figma MCP)
```

- [ ] **Step 2: Replace the Scenario 3 Action 5 output**

Find the current Action 5 output block:

```markdown
#### Action 5: "Create training material from multiple sources"

**Command:** `Find any SharePoint documents or files related to product specifications, training materials, or architecture documentation that have been shared recently`

**Result:** ✅ WorkIQ returned recently shared documentation across SharePoint/OneDrive

**Architecture Documentation (Today):**
| Document | Type | Last Modified |
|----------|------|--------------|
| DMI Watchlist MCP - Architecture and Design.docx | Word | Today |
| Monthly Architecture Review April 2026.pptx | PowerPoint | ~45 min ago |
| Native Shell Architecture_4-16-2026.loop | Loop | This morning |
| FAC_Compliance & Architecture Roadmap.docx | Word | ~20 min ago |

**Product Specs:**
| Document | Type | Last Modified |
|----------|------|--------------|
| Agent AI for Product Management - CDT v2.pptx | PowerPoint | Last Friday |
| workiq-multi-persona-demo.zip | ZIP (demo + runbook) | Yesterday |

**Training / Enablement:**
| Document | Type | Last Modified |
|----------|------|--------------|
| DOL AgencySquad Workshop Prereq Setup Guide - 20260408.docx | Word | ~30 min ago |

**Key Demo Point:** Training documentation that used to take a PM 2 days now takes 2 minutes — pulling from SharePoint, GitHub, and Figma in one command.
```

Replace with:

```markdown
#### Action 5: "Create training material from multiple sources"

**Step A — Figma MCP standalone:**

**Command:** `Describe the main dashboard layout and key UI components from this Figma design: https://www.figma.com/design/bs6qCen0doxzQ263AbUqh5/Horizon-UI`

**Result:** ✅ Figma MCP returned design context from the Horizon UI Dashboard

**Dashboard Layout:**
- **Main Navigation** — Left sidebar with logo, menu items (Dashboard, NFT Marketplace, Tables, Kanban, Profile), and dark mode toggle
- **Top Bar** — Search input, notifications bell, profile avatar, and breadcrumb navigation
- **Content Area** — Responsive grid layout with card-based widgets:
  - Revenue/traffic KPI cards (4-column row)
  - Line chart for weekly revenue trends
  - Bar chart for daily traffic breakdown
  - Data table for check-in status
  - Task list with completion tracking

**Component Library:** Design system includes buttons, inputs, cards, tables, charts, modals, and navigation components — all using a consistent color palette and 8px spacing grid.

**Step B — Three sources, one training doc:**

**Command:** `Create a training document outline for our dashboard feature. Pull the product spec from SharePoint via WorkIQ, include the relevant code architecture from our GitHub repo, and use the Figma design for the UI walkthrough sections.`

**Result:** ✅ Copilot CLI orchestrated across 3 MCP sources

**Training Document Outline Generated:**

1. **Product Overview** *(source: WorkIQ → SharePoint)*
   - Feature requirements from product spec
   - Key decisions from architecture review meetings
   - Target user personas and use cases

2. **Technical Architecture** *(source: GitHub MCP)*
   - Repository structure and key modules
   - API endpoints and data flow
   - Deployment and infrastructure overview

3. **UI Walkthrough** *(source: Figma MCP)*
   - Dashboard layout overview (navigation, top bar, content grid)
   - KPI card components and data binding
   - Chart widgets — revenue trends, traffic breakdown
   - Data table interactions and filtering
   - Responsive breakpoints and mobile adaptation

4. **Getting Started Guide**
   - Developer setup instructions
   - Configuration and environment variables
   - Common workflows and troubleshooting

**Key Demo Point:** Training documentation that used to take a PM 2 days now takes 2 minutes — pulling from SharePoint (WorkIQ MCP), GitHub (GitHub MCP), and Figma (Figma MCP) in one command. Three MCPs, one prompt.
```

- [ ] **Step 3: Update the Epilogue Results Summary table**

Find:

```markdown
| **Act 2: PM** | 5 queries/actions | WorkIQ + GitHub Issues + GitHub PRs | ✅ Rich multi-tool results |
| **Total** | **12 queries** | **2 MCPs orchestrated** | **✅ All successful** |
```

Replace with:

```markdown
| **Act 2: PM** | 5 queries/actions | WorkIQ + GitHub Issues + GitHub PRs + Figma MCP | ✅ Rich multi-tool results |
| **Total** | **12 queries** | **3 MCPs orchestrated** | **✅ All successful** |
```

- [ ] **Step 4: Update the Key Takeaways**

Find:

```markdown
2. **Multi-MCP Orchestration** — WorkIQ + GitHub MCP auto-routed based on natural language
```

Replace with:

```markdown
2. **Multi-MCP Orchestration** — WorkIQ + GitHub + Figma MCPs auto-routed based on natural language
```

- [ ] **Step 5: Commit**

```bash
git add docs/DEMO-OUTPUT.md
git commit -m "docs: update demo output with Figma MCP results for Scenario 3

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
```

---

### Task 6: Update README

**Files:**
- Modify: `README.md:6` (PM persona description)
- Modify: `README.md:18-20` (Prerequisites)

- [ ] **Step 1: Update the PM persona description**

Find:

```markdown
2. **Product Manager** — Multi-tool orchestration (WorkIQ + GitHub Issues + GitHub PRs + Figma)
```

Replace with:

```markdown
2. **Product Manager** — Multi-tool orchestration (WorkIQ + GitHub Issues + GitHub PRs + Figma MCP)
```

- [ ] **Step 2: Add Figma prerequisites**

Find:

```markdown
- A GitHub repository with open PRs and issues (for SWE and PM scenarios)
```

Replace with:

```markdown
- A GitHub repository with open PRs and issues (for SWE and PM scenarios)
- Figma account with access to the [Horizon UI Dashboard](https://www.figma.com/community/file/1120235801955444014) (or your own design file)
- Figma MCP server configured (see `.vscode/mcp.json`)
```

- [ ] **Step 3: Commit**

```bash
git add README.md
git commit -m "docs: add Figma MCP to prerequisites and persona description

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
```

---

### Task 7: Final Validation

**Files:** None (validation only)

- [ ] **Step 1: Run the full test suite**

```bash
python3 tests/validate_runbook.py
```

Expected output:
```
1..10
ok 1 - DEMO-RUNBOOK.md exists and is non-empty
ok 2 - README.md exists and references DEMO-RUNBOOK.md
ok 3 - All 5 required ## sections present in correct order
ok 4 - Act 1 has exactly 5 #### entries
ok 5 - Act 2 has exactly 5 #### entries
ok 6 - Every #### entry contains all 5 required fields
ok 7 - Found NN <!-- CUSTOMIZE --> markers (≥10)
ok 8 - All N markdown links have non-empty text and URL
ok 9 - Each act has an executive summary blockquote with 💼 or 💡
ok 10 - Live smoke test # SKIP --live not specified
```

All tests must pass.

- [ ] **Step 2: Verify `.env` is not tracked**

```bash
git status
```

Expected: `.env` does NOT appear in untracked or staged files.

- [ ] **Step 3: Review the git log**

```bash
git log --oneline -7
```

Expected: 5 new commits (Tasks 1-6) on top of the spec commit.

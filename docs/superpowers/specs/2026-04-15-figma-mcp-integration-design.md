# Figma MCP Integration Design

**Date:** 2026-04-15
**Status:** Approved
**Scope:** Add Figma as a third MCP source in the WorkIQ Multi-Persona Demo

---

## Problem

The demo runbook references Figma integration in Act 2, Scenario 3 ("Cross-Source Training Material") but currently uses a placeholder URL (`https://figma.com/file/example`). There is no actual Figma MCP configuration, no real Figma file, and no `.env` setup for the API key. This makes Scenario 3 aspirational rather than executable.

## Approach

Integrate the official Figma Remote MCP Server (`https://mcp.figma.com/mcp`) so Copilot CLI can query Figma designs directly — the same pattern as WorkIQ and GitHub MCP. Use the Horizon UI Dashboard Community template as the demo Figma file. Store the Figma API key securely in a gitignored `.env` file as a backup for direct API use.

## Design

### 1. MCP Configuration

Add the Figma remote MCP server to the workspace VS Code MCP config:

**File:** `.vscode/mcp.json`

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

Auth uses OAuth — during the demo, the presenter authenticates via browser (one-time). This mirrors the WorkIQ EULA acceptance pattern and reinforces the "secure by default" narrative.

### 2. Environment Setup

**File:** `.env` (gitignored, never committed)

```
FIGMA_API_KEY=figd_<redacted>
```

**File:** `.gitignore` — add `.env` entry.

### 3. Figma Design File

**Template:** Horizon UI — Trendiest Open Source Admin Template Dashboard (Figma Community)
**URL:** `https://www.figma.com/design/bs6qCen0doxzQ263AbUqh5/Horizon-UI---Trendiest-Open-Source-Admin-Template-Dashboard--Community-?node-id=1-18052&p=f&t=KCJTyf9TmssmpvKQ-0`

This is a SaaS dashboard with charts, tables, and forms — relatable to enterprise audiences and rich enough for the Figma MCP to provide meaningful design context.

### 4. Demo Runbook Changes (DEMO-RUNBOOK.md)

#### Scenario 3 Updated Flow

The existing single `#### Action 5` entry is preserved (keeping 5 total `####` entries in Act 2 to pass validation tests). The entry now contains a two-step demo flow:

**Step 1 — Figma standalone query (conversational lead-in):**
- Goal: Show Figma MCP working in isolation before combining sources
- Command: Ask Copilot CLI to describe the main dashboard layout from the Figma design URL
- Talking point: "Figma is now a queryable MCP source — design context right in your terminal"

**Step 2 — 3-source training doc (the main action):**
- Goal: Show 3 MCPs orchestrating (WorkIQ + GitHub + Figma)
- Command: Create training doc pulling product spec from SharePoint (WorkIQ), code architecture (GitHub MCP), and UI walkthrough from the Figma design
- Replace placeholder URL with real Horizon UI Figma link
- Talking point: "Three sources, one command, one training doc"

Both steps live under the same `#### Action 5` heading. **Key Insight blockquote updated** to emphasize 3 MCPs.

#### Epilogue Updates

Update the recap table to show Figma as a third MCP alongside WorkIQ and GitHub for the PM persona.

### 5. Demo Output Updates (docs/DEMO-OUTPUT.md)

Update Scenario 3 section with expected Figma MCP output — design descriptions, component lists, and layout information from the Horizon UI template.

### 6. README Updates

Add Figma MCP to prerequisites:
- Figma account with access to the Horizon UI design (or your own design)
- Figma MCP server configured in VS Code / Copilot CLI

### 7. Test Impact

The existing `validate_runbook.py` validates structural elements (sections, field counts, markers). These changes maintain the existing structure (still 5 `####` entries per act, still the required fields per entry). No test changes needed — the new Figma query replaces/extends the existing Scenario 3 entries while preserving the structural pattern.

## Files Changed

| File | Action | Description |
|------|--------|-------------|
| `.gitignore` | Edit | Add `.env` |
| `.env` | Create | Figma API key (not committed) |
| `.vscode/mcp.json` | Create | Figma remote MCP server config |
| `DEMO-RUNBOOK.md` | Edit | Update Scenario 3 with Figma MCP queries |
| `docs/DEMO-OUTPUT.md` | Edit | Update Scenario 3 expected output |
| `README.md` | Edit | Add Figma to prerequisites |

## Out of Scope

- Figma MCP setup for GitHub Copilot CLI (terminal-only mode) — this uses VS Code's MCP config
- Creating custom Figma designs — using existing Community template
- Direct Figma REST API integration — API key is stored for backup, not primary use
- Changes to Act 1 or Act 2 Scenarios 1-2

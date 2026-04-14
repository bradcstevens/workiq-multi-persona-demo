# A Day with Copilot CLI + WorkIQ

> **Guided Demo Runbook** — WorkIQ MCP + GitHub Copilot CLI across Software Engineering, Product Management, and Agent Development

---

## Presenter Notes

| Item | Detail |
|------|--------|
| **Audience** | Mixed (technical leaders + developers) |
| **Duration** | 30–45 minutes |
| **Prerequisites** | GitHub Copilot CLI installed, WorkIQ MCP available, M365 tenant access, GitHub repo with open PRs |
| **Data** | Live queries against your M365 tenant |
| **MCPs Used** | WorkIQ MCP (M365 data) + GitHub MCP (code/PRs) |

**Before the demo:**
- Search for `<!-- CUSTOMIZE -->` markers and adapt queries to your tenant data
- Do a dry run of each query to confirm expected outputs
- Have your GitHub repo open in the terminal working directory

**Narrative framing:** You are a developer named "Brad" starting your Monday. Instead of context-switching between GitHub, Outlook, Teams, and SharePoint, you stay in the terminal using Copilot CLI as your single pane of glass.

---

## Prologue: Setup (~5 min)

> *"Before we dive into the day, let's get set up. WorkIQ connects your Microsoft 365 data to Copilot CLI through the Model Context Protocol."*

### Step 1: Accept the WorkIQ EULA

🎯 **Goal:** Show the one-time setup process — secure, consent-driven  
💬 **Talking Point:** "WorkIQ requires explicit consent before accessing any M365 data. This is the EULA acceptance — a one-time step."  
⌨️ **Command:**

> Accept the WorkIQ EULA at https://github.com/microsoft/work-iq-mcp

📋 **Expected:** Copilot CLI displays the EULA URL and confirms acceptance  
🔑 **For Executives:** Enterprise-grade consent model — no data access without explicit opt-in

### Step 2: First Query — "Hello World"

🎯 **Goal:** Verify the connection works with a simple, relatable query  
💬 **Talking Point:** "Let's verify everything works. We'll ask a simple question about our calendar — something everyone can relate to."  
⌨️ **Command:**

> What meetings do I have today?

📋 **Expected:** WorkIQ returns today's calendar entries with meeting titles, times, and attendees  
🔑 **For Executives:** Zero configuration — ask a natural language question, get M365 data

### Step 3: Highlight the MCP Architecture

🎯 **Goal:** Explain how MCP routing works under the hood  
💬 **Talking Point:** "Notice how Copilot CLI automatically used the WorkIQ MCP tool — it understood the question needed M365 data and routed it through the secure MCP connection. No API keys, no custom code. The Model Context Protocol is doing the orchestration."

**Key Value Props to Land:**

| Prop | Message |
|------|---------|
| 🔐 Secure by Default | EULA-gated, enterprise auth, no credentials in code |
| 🔌 Zero Config | MCP auto-discovery — just ask natural language questions |
| 🧠 Context-Aware | Copilot CLI routes to the right MCP automatically |
| 💻 Developer-First | Stay in your terminal — no context switching to browser |

> *"Now that we're set up, let's see what a typical Monday looks like..."*

---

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

## Act 1: Software Engineer (~10 min)

> *"It's Monday morning. Brad is getting ready for standup. Instead of context-switching between GitHub, Outlook, and Teams, he stays in the terminal."*

### Scenario 1: PR & Code Review Context

#### Query 1: "What PRs need my review?"

🎯 **Goal:** Show GitHub MCP integration — pull request awareness in the terminal  
💬 **Talking Point:** "Copilot CLI pulls from GitHub MCP — same data as github.com but right in your flow. No browser tab needed."  
⌨️ **Command:**

> What PRs need my review?

📋 **Expected:** GitHub MCP returns a list of open PRs where you are a requested reviewer, with titles, authors, and repo names  
🔑 **For Executives:** Developer workflow stays in one place — no context switching to GitHub.com

#### Query 2: "Any discussion about the auth refactor PR?" <!-- CUSTOMIZE -->

🎯 **Goal:** Show WorkIQ + GitHub MCP working together — bridging code and communication  
💬 **Talking Point:** "Here's the magic — WorkIQ bridges the gap between your code and your communication. The decision context that lives in emails and Teams chats is now accessible alongside your PRs."  
⌨️ **Command:**

> Were there any emails or Teams messages about the auth refactor PR? <!-- CUSTOMIZE -->

📋 **Expected:** WorkIQ returns relevant email threads and Teams messages that mention the PR topic, with summaries  
🔑 **For Executives:** Decision context that lives in communication is now accessible alongside code — no more "what did we agree on?"

#### Query 3: "Summarize what I worked on last week"

🎯 **Goal:** Show both MCPs auto-orchestrating for standup prep  
💬 **Talking Point:** "Standup prep in 30 seconds. Both MCPs work together automatically — Copilot CLI decides which tool to call based on the question."  
⌨️ **Command:**

> Summarize what I worked on last week

📋 **Expected:** Combined response with GitHub activity (commits, PRs merged/reviewed) and M365 activity (meetings attended, emails sent) from WorkIQ  
🔑 **For Executives:** Standup prep drops from 30 minutes to 30 seconds

### Scenario 2: Meeting-Informed Development

#### Query 4: "What did we decide about the database migration?" <!-- CUSTOMIZE -->

🎯 **Goal:** Show meeting transcripts as a queryable knowledge base  
💬 **Talking Point:** "Ever had that feeling — 'I know we discussed this, but I can't remember the decision'? WorkIQ makes your meetings queryable. The transcript is searchable, the decisions are extractable."  
⌨️ **Command:**

> What did we decide in Friday's architecture review about the database migration? <!-- CUSTOMIZE -->

📋 **Expected:** WorkIQ returns relevant meeting transcript excerpts with the specific decision points highlighted  
🔑 **For Executives:** Meeting decisions become institutional memory, not tribal knowledge

#### Query 5: "Action items assigned to me"

🎯 **Goal:** Show action item extraction from meeting context  
💬 **Talking Point:** "Action items that would otherwise get lost in meeting notes — surfaced right where you're about to start coding."  
⌨️ **Command:**

> Are there any action items from that meeting assigned to me?

📋 **Expected:** WorkIQ extracts and lists action items from the referenced meeting, filtered to the current user  
🔑 **For Executives:** Action items don't fall through the cracks

> 💼 **Executive Summary:** *"Your developers spend 30–60 minutes per day context-switching between tools to piece together what they should work on. This reduces that to under 5 minutes — and it's all in the same terminal where they'll write the code."*

---

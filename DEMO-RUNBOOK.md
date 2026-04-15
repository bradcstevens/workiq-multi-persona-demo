# A Day with Copilot CLI + WorkIQ

> **Guided Demo Runbook** — WorkIQ MCP + GitHub Copilot CLI across Software Engineering and Product Management

---

## Presenter Notes

| Item | Detail |
|------|--------|
| **Audience** | Mixed (technical leaders + developers) |
| **Duration** | 30–35 minutes |
| **Prerequisites** | GitHub Copilot CLI installed, WorkIQ MCP available, M365 tenant access, GitHub repo with open PRs/issues |
| **Data** | Live queries against your M365 tenant |
| **MCPs Used** | WorkIQ MCP (M365 data) + GitHub MCP (issues/PRs/code) + Figma MCP (design files) |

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

## Act 2: Product Manager (~15 min)

> *"After standup, Brad puts on his PM hat. Unlike Act 1 where we queried one tool at a time, now we'll see Copilot CLI orchestrate across multiple tools — WorkIQ, GitHub Issues, GitHub PRs, and code — to do real product management work."*

### Scenario 1: Meeting → Epic & Stories (WorkIQ + GitHub Issues)

> 🔀 **Transition:** *"A PM's most common pain: great decisions happen in meetings, but they never make it into the backlog. Let's fix that."*

#### Query 1: "Summarize the product planning meeting" <!-- CUSTOMIZE -->

🎯 **Goal:** Use WorkIQ to extract structured decisions and feature requests from a meeting  
💬 **Talking Point:** "First, we pull the key decisions and feature requests from last week's product meeting. WorkIQ searches the meeting transcript and gives us actionable summaries."  
⌨️ **Command:**

> Summarize the key decisions and feature requests from last week's product planning meeting <!-- CUSTOMIZE -->

📋 **Expected:** WorkIQ returns a structured summary with decisions, feature requests, and owners from the meeting transcript  
🔑 **For Executives:** Meeting decisions are captured and structured automatically — no manual note-taking required

#### Action 2: "Create an Epic and user stories from the meeting" <!-- CUSTOMIZE -->

🎯 **Goal:** Show Copilot CLI using WorkIQ output to create GitHub Issues — multiple MCPs orchestrating together  
💬 **Talking Point:** "Now here's the magic — we take those meeting decisions and ask Copilot CLI to create a GitHub Epic and break it into user stories. It uses the meeting context from WorkIQ and creates the issues in GitHub. Two MCPs, one command."  
⌨️ **Command:**

> Based on the meeting decisions above, create a GitHub Epic issue in our repo summarizing the key feature decisions. Break it into 3-4 user stories with acceptance criteria. <!-- CUSTOMIZE -->

📋 **Expected:** Copilot CLI creates a GitHub Epic issue and linked user story issues, with titles, descriptions, and acceptance criteria derived from the meeting summary  
🔑 **For Executives:** Meeting notes → actionable backlog in 60 seconds. No copy-paste, no manual ticket creation.

> 💼 **Scenario Takeaway:** *"Meetings stop being where decisions go to die. WorkIQ captures the decisions, GitHub MCP creates the backlog. The PM stays in the terminal."*

### Scenario 2: Architecture Decision → PR Verification (WorkIQ + GitHub PR)

> 🔀 **Transition:** *"Next question every PM asks: 'Did the team actually do what we agreed to?' Let's check."*

#### Query 3: "What architecture changes did we agree to?" <!-- CUSTOMIZE -->

🎯 **Goal:** Use WorkIQ to retrieve architecture decisions from a meeting  
💬 **Talking Point:** "We start by pulling the architecture decisions from the most recent review meeting. This gives us the 'what was decided' baseline."  
⌨️ **Command:**

> What architecture changes did we agree to in the most recent architecture review meeting? <!-- CUSTOMIZE -->

📋 **Expected:** WorkIQ returns specific architecture decisions from the meeting transcript (e.g., "consolidate APIM," "adopt Service Bus," "standardize on Front Door → APIM → Functions")  
🔑 **For Executives:** Architecture decisions become trackable commitments, not tribal knowledge

#### Query 4: "Are there PRs implementing these changes?" <!-- CUSTOMIZE -->

🎯 **Goal:** Show Copilot CLI cross-referencing WorkIQ meeting context with GitHub PR data  
💬 **Talking Point:** "Now we ask: are there any open PRs that implement these architecture changes? Copilot CLI takes the decisions from the meeting and searches GitHub for matching PRs. This is accountability — from decision to code."  
⌨️ **Command:**

> Check if there are any open PRs in our repos that relate to the architecture changes we just discussed — like APIM consolidation, Front Door changes, or Service Bus migration <!-- CUSTOMIZE -->

📋 **Expected:** GitHub MCP searches for PRs matching the architecture decision topics, returning relevant PRs with their status, or noting gaps where no PR exists yet  
🔑 **For Executives:** Decisions are tracked from meeting room to pull request — no more "I thought we agreed to do X"

> 💼 **Scenario Takeaway:** *"The PM doesn't need to chase engineers for status. They query WorkIQ for the decision, then query GitHub for the implementation. If there's a gap, they know immediately."*

### Scenario 3: Cross-Source Training Material (WorkIQ + GitHub Code + Figma MCP)

> 🔀 **Transition:** *"Finally, let's tackle something PMs dread: creating training documentation. Usually this means pulling together specs from SharePoint, code examples from GitHub, and design context from Figma — hours of copy-paste. But now Figma has its own MCP server, just like WorkIQ and GitHub. Watch this."*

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

---

## Epilogue: Recap (~2 min)

> *"Let's step back and look at what we just did."*

### What We Demonstrated

| Persona | Key Capability | MCPs Used |
|---------|---------------|-----------|
| **Software Engineer** | PR context + meeting decisions without leaving the terminal | GitHub MCP + WorkIQ |
| **Product Manager** | Meeting → backlog, decision → PR tracking, cross-source docs | WorkIQ MCP + GitHub MCP (Issues/PRs) + Figma MCP |

### The Common Thread

> *"The common thread: **Copilot CLI is an orchestration layer across every tool your team uses.** WorkIQ MCP brings your M365 data — meetings, emails, docs. GitHub MCP brings your code, PRs, and backlog. Figma MCP brings your design context — layouts, components, tokens. Three MCPs, one terminal, zero context-switching."*

### Next Steps

1. **Try it yourself** — This runbook is yours. Adapt the queries to your tenant and walk through it
2. **Setup guide** — [WorkIQ MCP GitHub repo](https://github.com/microsoft/work-iq-mcp) has full setup documentation
3. **Go deeper** — We can schedule a follow-up session focused on your specific workflows and use cases

---

*Built with GitHub Copilot CLI + WorkIQ MCP*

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

## Act 2: Product Manager (~10 min)

> *"After standup, Brad puts on his PM hat. He needs to prepare for sprint planning and follow up on stakeholder requests. The same tool that helped with code context now helps with product context."*

### Scenario 1: Stakeholder Intelligence

#### Query 1: "Customer feedback from this past week" <!-- CUSTOMIZE -->

🎯 **Goal:** Show WorkIQ as a queryable inbox — turning email chaos into structured insight  
💬 **Talking Point:** "PMs live in email. WorkIQ turns your inbox from a firehose into a queryable database. No more scrolling through hundreds of threads."  
⌨️ **Command:**

> What feature requests or feedback came in from customers this past week via email? <!-- CUSTOMIZE -->

📋 **Expected:** WorkIQ returns summarized email threads containing customer feedback, grouped by theme  
🔑 **For Executives:** Product signal from email is no longer buried — it's queryable

#### Query 2: "Product strategy meeting decisions" <!-- CUSTOMIZE -->

🎯 **Goal:** Show meeting summary extraction for PM workflows  
💬 **Talking Point:** "Meeting summaries are available instantly — no waiting for someone to write up notes. And you can drill into specific topics."  
⌨️ **Command:**

> Summarize the key decisions from the product strategy meeting last Thursday <!-- CUSTOMIZE -->

📋 **Expected:** WorkIQ returns a structured summary of decisions, owners, and follow-ups from the meeting  
🔑 **For Executives:** Meeting ROI goes up — decisions are captured and retrievable

#### Query 3: "Find Q3 roadmap documents" <!-- CUSTOMIZE -->

🎯 **Goal:** Show cross-surface document search (SharePoint, OneDrive, Teams files)  
💬 **Talking Point:** "Documents scattered across SharePoint, OneDrive, Teams — WorkIQ finds them all. One query, every surface."  
⌨️ **Command:**

> What files in SharePoint or OneDrive are related to the Q3 roadmap? <!-- CUSTOMIZE -->

📋 **Expected:** WorkIQ returns a list of relevant files across M365 surfaces with titles, locations, and last-modified dates  
🔑 **For Executives:** No more "where did we put that document?" — every M365 surface is searchable

### Scenario 2: Cross-Functional Alignment

#### Query 4: "Mobile app launch status" <!-- CUSTOMIZE -->

🎯 **Goal:** Show status aggregation across communication channels  
💬 **Talking Point:** "Status updates are scattered across Teams, email, and chat. WorkIQ synthesizes them. Instead of asking 'hey, where are we on X?' — just query it."  
⌨️ **Command:**

> What's the latest status on the mobile app launch? Check emails and Teams messages. <!-- CUSTOMIZE -->

📋 **Expected:** WorkIQ aggregates recent communications about the topic and presents a synthesized status summary  
🔑 **For Executives:** Cross-functional status is always up to date — no more status meetings about status

#### Query 5: "Key contributors to API redesign" <!-- CUSTOMIZE -->

🎯 **Goal:** Show communication pattern analysis for stakeholder mapping  
💬 **Talking Point:** "Know who to loop in, who's already informed, and who the key decision-makers are — all derived from actual communication patterns."  
⌨️ **Command:**

> Who has been most involved in discussions about the API redesign? <!-- CUSTOMIZE -->

📋 **Expected:** WorkIQ identifies people who have been active in communications about the topic, with context on their involvement  
🔑 **For Executives:** Stakeholder mapping from real data, not assumptions

> 💼 **Executive Summary:** *"Product managers spend hours synthesizing information from email, meetings, and documents. WorkIQ reduces that to natural language queries — the same tool your developers already use."*

---

## Act 3: Agent Developer (~10 min)

> *"In the afternoon, Brad switches to building. He's been asked to create an internal agent that helps the team answer onboarding questions. Instead of starting from scratch, he uses Copilot CLI to scaffold and WorkIQ to inform the agent's design."*

> 🔀 **Transition:** *"So far we've used Copilot CLI + WorkIQ as consumers of information — querying M365 data to make better decisions. But what if we could build agents that automate these workflows? That's where Agent Development comes in."*

### Scenario 1: Requirements Gathering via WorkIQ

#### Query 1: "Onboarding pain points" <!-- CUSTOMIZE -->

🎯 **Goal:** Show WorkIQ as a requirements mining tool — turning real conversations into agent design input  
💬 **Talking Point:** "Instead of guessing what the agent should do, we mine real conversations for requirements. WorkIQ turns institutional knowledge into agent design input."  
⌨️ **Command:**

> What pain points has the team raised about onboarding new engineers? Check emails and meeting notes. <!-- CUSTOMIZE -->

📋 **Expected:** WorkIQ surfaces pain points, common questions, and recurring themes from actual communications  
🔑 **For Executives:** Agent design grounded in real user needs, not assumptions

#### Query 2: "Existing deployment docs" <!-- CUSTOMIZE -->

🎯 **Goal:** Show document discovery as a knowledge base building step  
💬 **Talking Point:** "Before building, we find what already exists. These documents become the agent's knowledge base — no need to recreate what's already written."  
⌨️ **Command:**

> Find any existing documentation or runbooks about our deployment process <!-- CUSTOMIZE -->

📋 **Expected:** WorkIQ returns a list of relevant documents from SharePoint/OneDrive with titles and locations  
🔑 **For Executives:** Existing documentation becomes an agent's knowledge base automatically

### Scenario 2: Agent Scaffolding with Copilot CLI

#### Action 3: Scaffold a declarative agent

🎯 **Goal:** Show Copilot CLI's ability to generate agent project structure from a natural language description  
💬 **Talking Point:** "We tell Copilot CLI what we want, and it generates the full agent project — manifest, instructions, and configuration. No boilerplate by hand."  
⌨️ **Command:**

> Create a declarative agent that helps engineers with onboarding questions. It should have access to our SharePoint documentation.

📋 **Expected:** Copilot CLI creates agent project files including manifest, instructions file, and plugin configuration  
🔑 **For Executives:** Agent development goes from days to minutes

#### Action 4: Refine agent instructions with WorkIQ context <!-- CUSTOMIZE -->

🎯 **Goal:** Show the feedback loop — WorkIQ provides context, Copilot CLI uses it to improve the agent  
💬 **Talking Point:** "Now we use WorkIQ to pull the actual FAQ questions new hires asked in Teams, and feed those into the agent's instructions to make it more useful."  
⌨️ **Command:**

> What questions do new engineers most commonly ask in the #onboarding Teams channel? Use those to improve the agent's instructions. <!-- CUSTOMIZE -->

📋 **Expected:** WorkIQ retrieves common questions, then Copilot CLI updates the agent's instruction file to address them  
🔑 **For Executives:** Agents learn from your organization's real conversations

#### Action 5: Review the generated agent

🎯 **Goal:** Show the complete agent output and close the loop  
💬 **Talking Point:** "The full agent was built without leaving the terminal — requirements from WorkIQ, scaffolding from Copilot CLI, refinement from both. This is the agent development loop."  
⌨️ **Command:**

> Show me the agent files we just created and summarize what the agent can do

📋 **Expected:** Copilot CLI displays the generated agent manifest and instructions, with a summary of capabilities  
🔑 **For Executives:** Full agent lifecycle — from requirements to working prototype — in one terminal session

> 💡 **Key Insight:** *"WorkIQ isn't just a query tool — it's a knowledge pipeline for agent development. Your M365 data (meetings, emails, docs) becomes training material and context for AI agents. The same platform that helps you query information helps you build things that query information."*

---

## Epilogue: Recap (~2 min)

> *"Let's step back and look at what we just did."*

### What We Demonstrated

| Persona | Key Capability | MCP Used |
|---------|---------------|----------|
| **Software Engineer** | PR context + meeting decisions without leaving the terminal | GitHub MCP + WorkIQ |
| **Product Manager** | Queryable inbox, meeting summaries, cross-surface doc search | WorkIQ |
| **Agent Developer** | Requirements mining + agent scaffolding from M365 data | WorkIQ + Copilot CLI |

### The Common Thread

> *"The common thread: **WorkIQ MCP turns Microsoft 365 into a queryable knowledge base**, and **GitHub MCP brings your code context alongside it**. Together in Copilot CLI, they eliminate context-switching across every role."*

### Next Steps

1. **Try it yourself** — This runbook is yours. Adapt the queries to your tenant and walk through it
2. **Setup guide** — [WorkIQ MCP GitHub repo](https://github.com/microsoft/work-iq-mcp) has full setup documentation
3. **Go deeper** — We can schedule a follow-up session focused on your specific workflows and use cases

---

*Built with GitHub Copilot CLI + WorkIQ MCP*

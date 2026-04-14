# WorkIQ Multi-Persona Demo — Design Spec

**Date:** 2026-04-14  
**Author:** Brad Stevens  
**Status:** Approved

## Problem

Customers need a guided walkthrough that demonstrates WorkIQ MCP + GitHub Copilot CLI across multiple personas. The demo should show both setup guidance and real-world scenarios, landing the value proposition for mixed audiences (technical leaders + developers).

## Approach

A **guided runbook** (single markdown file) telling a linear narrative: "A Day with Copilot CLI + WorkIQ." One character ("Brad") uses the same tool across three roles — SWE, PM, Agent Developer — showing how WorkIQ + GitHub MCP together eliminate context-switching.

## Format & Audience

- **Format:** Guided script/runbook (markdown with copy-paste commands and talking points)
- **Audience:** Mixed (execs + devs) — layered approach with executive talking points and technical depth
- **Duration:** 30–45 minutes
- **Data:** Live queries against a real M365 tenant
- **MCPs showcased:** WorkIQ MCP + GitHub MCP together

## Structure

| Section | Duration | Focus |
|---------|----------|-------|
| Prologue: Setup | ~5 min | EULA, first query, architecture overview |
| Act 1: Software Engineer | ~10 min | PRs, code review context, meeting-informed development |
| Act 2: Product Manager | ~10 min | Stakeholder intelligence, cross-functional alignment |
| Act 3: Agent Developer | ~10 min | Requirements mining, agent scaffolding |
| Epilogue: Recap | ~2 min | Key value props, next steps |

## Runbook Entry Format

Each query/action in the runbook follows this structure:

```
### Query N: [Natural language prompt]

🎯 **Goal:** What this demonstrates  
💬 **Talking Point:** What to say to the audience  
⌨️ **Command:** The exact prompt to type  
📋 **Expected:** What the audience should see  
🔑 **For Executives:** One-line value statement  
```

## Prologue: Setup (Day Zero)

### Step 1: Accept the EULA

- **Talking Point:** "WorkIQ connects your Microsoft 365 data to Copilot CLI through the Model Context Protocol. Before we start, we accept the EULA."
- **Command:** Ask Copilot CLI to accept the WorkIQ EULA
- **Expected:** EULA URL displayed, acceptance confirmed

### Step 2: First Query — "Hello World"

- **Talking Point:** "Let's verify everything works with a simple calendar question."
- **Command:** "What meetings do I have today?"
- **Expected:** WorkIQ returns today's calendar entries

### Step 3: Highlight MCP Architecture

- **Talking Point:** "Notice how Copilot CLI automatically used the WorkIQ MCP tool — it understood the question needed M365 data and routed it through the secure MCP connection. No API keys, no custom code."

### Key Value Props to Land

| Prop | Message |
|------|---------|
| 🔐 Secure by Default | EULA-gated, enterprise auth, no credentials in code |
| 🔌 Zero Config | MCP auto-discovery — just ask natural language questions |
| 🧠 Context-Aware | Copilot CLI routes to the right MCP automatically |
| 💻 Developer-First | Stay in your terminal — no context switching to browser |

## Act 1: Software Engineer (~10 min)

**Narrative:** "It's Monday morning. Brad is getting ready for standup. Instead of context-switching between GitHub, Outlook, and Teams, he stays in the terminal."

### Scenario 1: PR & Code Review Context

**Query 1:** "What PRs need my review?"
- Uses GitHub MCP to list open PRs assigned for review
- **Talking Point:** "Copilot CLI pulls from GitHub MCP — same data as github.com but in your flow."

**Query 2:** "Were there any emails or Teams messages about the auth refactor PR?"
- Uses WorkIQ to search emails + Teams for context around a specific PR
- **Talking Point:** "Here's the magic — WorkIQ bridges the gap between your code and your communication. The decision context that lives in emails and chats is now accessible alongside code."

**Query 3:** "Summarize what I worked on last week"
- WorkIQ pulls recent activity + GitHub MCP shows commits/PRs merged
- **Talking Point:** "Standup prep in 30 seconds. Both MCPs work together automatically."

### Scenario 2: Meeting-Informed Development

**Query 4:** "What did we decide in Friday's architecture review about the database migration?"
- WorkIQ searches meeting transcripts and notes
- **Talking Point:** "Ever had that feeling — 'I know we discussed this, but I can't remember the decision'? WorkIQ makes your meetings queryable."

**Query 5:** "Are there any action items from that meeting assigned to me?"
- WorkIQ extracts action items from meeting context
- **Talking Point:** "Action items surfaced right where you're about to start coding."

**Executive Talking Point:** "Your developers spend 30–60 minutes per day context-switching between tools. This reduces that to under 5 minutes — and it's all in the same terminal where they'll write code."

## Act 2: Product Manager (~10 min)

**Narrative:** "After standup, Brad puts on his PM hat for sprint planning. The same tool that helped with code context now helps with product context."

### Scenario 1: Stakeholder Intelligence

**Query 1:** "What feature requests or feedback came in from customers this past week via email?"
- WorkIQ searches emails for customer feedback patterns
- **Talking Point:** "PMs live in email. WorkIQ turns your inbox from a firehose into a queryable database."

**Query 2:** "Summarize the key decisions from the product strategy meeting last Thursday"
- WorkIQ pulls meeting transcript summaries and key decisions
- **Talking Point:** "Meeting summaries are available instantly — no waiting for someone to write up notes."

**Query 3:** "What files in SharePoint or OneDrive are related to the Q3 roadmap?"
- WorkIQ searches across M365 file surfaces
- **Talking Point:** "Documents scattered across SharePoint, OneDrive, Teams — WorkIQ finds them all."

### Scenario 2: Cross-Functional Alignment

**Query 4:** "What's the latest status on the mobile app launch? Check emails and Teams messages."
- WorkIQ aggregates status updates across communication channels
- **Talking Point:** "Instead of asking 'hey, where are we on X?' — just query it."

**Query 5:** "Who has been most involved in discussions about the API redesign?"
- WorkIQ identifies key contributors across communication
- **Talking Point:** "Know who to loop in and who the key decision-makers are — derived from actual communication patterns."

## Act 3: Agent Developer (~10 min)

**Narrative:** "In the afternoon, Brad builds an internal agent. He uses Copilot CLI to scaffold and WorkIQ to inform the agent's design."

**Transition:** "So far we've used Copilot CLI + WorkIQ as consumers of information. But what if we could build agents that automate these workflows?"

### Scenario 1: Requirements Gathering via WorkIQ

**Query 1:** "What pain points has the team raised about onboarding new engineers? Check emails and meeting notes."
- WorkIQ surfaces real pain points from actual communications
- **Talking Point:** "Instead of guessing what the agent should do, we mine real conversations for requirements."

**Query 2:** "Find any existing documentation or runbooks about our deployment process"
- WorkIQ searches M365 for existing docs that the agent should know about
- **Talking Point:** "Before building, we find what already exists. These docs become the agent's knowledge base."

### Scenario 2: Agent Scaffolding with Copilot CLI

**Action 3:** Scaffold a declarative agent for M365 Copilot
- Copilot CLI generates agent project structure (manifest, instructions, configuration)
- **Prompt:** "Create a declarative agent that helps engineers with onboarding questions. It should have access to our SharePoint documentation."
- **Talking Point:** "Tell it what you want, and it generates the manifest, instructions, and configuration."

**Action 4:** Refine the agent's instructions using meeting context
- WorkIQ provides context, Copilot CLI edits agent config
- **Prompt:** "What questions do new engineers most commonly ask in the #onboarding Teams channel? Use those to improve the agent's instructions."
- **Talking Point:** "We use WorkIQ to pull the actual FAQ questions and feed those into the agent's instructions."

**Action 5:** Review and iterate
- Copilot CLI shows the generated agent files for review
- **Talking Point:** "The full agent was built without leaving the terminal — requirements from WorkIQ, scaffolding from Copilot CLI, refinement from both."

**Key Insight:** "WorkIQ isn't just a query tool — it's a knowledge pipeline for agent development. Your M365 data becomes training material and context for AI agents."

## Epilogue: Recap (~2 min)

### Summary Talking Points

> "Today we saw one tool — Copilot CLI — serve three different workflows:
> 1. **Software Engineers** get PR context + meeting decisions without leaving their terminal
> 2. **Product Managers** query stakeholder communications and find docs across M365
> 3. **Agent Developers** use M365 data as a knowledge pipeline to build smarter agents
>
> The common thread: WorkIQ MCP turns Microsoft 365 into a queryable knowledge base, and GitHub MCP brings your code context alongside it. Together in Copilot CLI, they eliminate context-switching."

### Next Steps to Offer

1. Share the runbook — the customer can try these queries themselves
2. Point to the [WorkIQ MCP GitHub repo](https://github.com/microsoft/work-iq-mcp) for setup docs
3. Offer a follow-up session for their specific use cases

## Customization Note

Query examples reference specific topics ("auth refactor PR", "Q3 roadmap", "#onboarding channel") as realistic placeholders. The presenter should adapt these to match their actual M365 tenant data before the demo. The runbook will include `<!-- CUSTOMIZE -->` markers next to queries that need tenant-specific adaptation.

## Deliverable

A single file: `DEMO-RUNBOOK.md` in the repository root, containing:

1. Presenter notes (audience, timing, prerequisites)
2. All five sections (Prologue + 3 Acts + Epilogue)
3. Each query with: command, expected behavior, talking point, executive summary
4. Copy-paste ready commands throughout

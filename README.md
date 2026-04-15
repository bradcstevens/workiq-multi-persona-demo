# WorkIQ Multi-Persona Demo

A guided demo runbook showcasing **WorkIQ MCP + GitHub Copilot CLI** across two personas:

1. **Software Engineer** — PR context, meeting-informed development
2. **Product Manager** — Multi-tool orchestration (WorkIQ + GitHub Issues + GitHub PRs + Figma MCP)

## Quick Start

1. Open `DEMO-RUNBOOK.md` — this is the full presenter script
2. Search for `<!-- CUSTOMIZE -->` markers and adapt queries to your M365 tenant
3. Ensure you have GitHub Copilot CLI with WorkIQ MCP enabled
4. Follow the runbook section by section

## Prerequisites

- GitHub Copilot CLI installed and authenticated
- WorkIQ MCP available (EULA not yet accepted — the demo walks through this)
- Access to a Microsoft 365 tenant with email, calendar, Teams, and SharePoint data
- A GitHub repository with open PRs and issues (for SWE and PM scenarios)
- Figma account with access to the [Horizon UI Dashboard](https://www.figma.com/community/file/1120235801955444014) (or your own design file)
- Figma MCP server configured (see `.vscode/mcp.json`)

## Structure

| Section | Duration | Persona |
|---------|----------|---------|
| Prologue: Setup | ~5 min | — |
| Act 1 | ~10 min | Software Engineer |
| Act 2 | ~15 min | Product Manager |
| Epilogue | ~2 min | — |

## Links

- [WorkIQ MCP GitHub Repo](https://github.com/microsoft/work-iq-mcp)
- [GitHub Copilot CLI Docs](https://docs.github.com/en/copilot/github-copilot-in-the-cli)

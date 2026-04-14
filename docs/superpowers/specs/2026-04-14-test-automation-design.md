# Test Automation Script — Design Spec

**Date:** 2026-04-14  
**Author:** Brad Stevens  
**Status:** Approved

## Problem

The DEMO-RUNBOOK.md needs automated validation to ensure its structure, content completeness, and optionally its live WorkIQ connectivity are correct. This prevents regressions if the runbook is edited and gives presenters confidence the demo is ready.

## Approach

A single Python script (`tests/validate_runbook.py`) with zero external dependencies that validates the runbook's markdown structure and content. Optionally runs a live WorkIQ smoke test when a `--live` flag is passed (skipped by default since it requires MCP connectivity).

## Deliverable

**File:** `tests/validate_runbook.py`

**Language:** Python 3.8+ (stdlib only, no pip dependencies)

**Output format:** TAP (Test Anything Protocol) — human-readable, CI-friendly

```
1..12
ok 1 - DEMO-RUNBOOK.md exists and is non-empty
ok 2 - All 6 required sections present in order
ok 3 - Act 1 has 5 query/action entries
...
not ok 10 - Query 2 in Act 1 missing 'For Executives' field
```

**Exit code:** 0 if all tests pass, 1 if any fail

## Test Cases

### Structure Validation (always runs)

1. **File existence** — `DEMO-RUNBOOK.md` exists and is non-empty
2. **README existence** — `README.md` exists and references `DEMO-RUNBOOK.md`
3. **Section order** — All 6 required `##` sections present in correct order:
   - Presenter Notes
   - Prologue: Setup
   - Act 1: Software Engineer
   - Act 2: Product Manager
   - Act 3: Agent Developer
   - Epilogue: Recap
4. **Act 1 entry count** — Has exactly 5 query/action entries (#### headings)
5. **Act 2 entry count** — Has exactly 5 query/action entries (#### headings)
6. **Act 3 entry count** — Has exactly 5 query/action entries (#### headings)
7. **Required fields per entry** — Every `####` query/action entry contains all 5 fields:
   - `🎯 **Goal:**`
   - `💬 **Talking Point:**`
   - `⌨️ **Command:**`
   - `📋 **Expected:**`
   - `🔑 **For Executives:**`
8. **CUSTOMIZE markers** — At least 10 `<!-- CUSTOMIZE -->` markers present
9. **Markdown links valid** — All `[text](url)` links have non-empty text and URL
10. **Executive summaries** — Each Act has an executive summary blockquote (💼 or 💡)

### Live Smoke Test (only with `--live` flag)

11. **WorkIQ connectivity** — Runs a simple WorkIQ query ("What meetings do I have today?") and verifies a non-error response is returned

## CLI Interface

```bash
# Structure validation only (default)
python tests/validate_runbook.py

# Structure + live WorkIQ smoke test
python tests/validate_runbook.py --live

# Custom runbook path
python tests/validate_runbook.py --runbook path/to/DEMO-RUNBOOK.md
```

## Script Structure

```
tests/validate_runbook.py
├── parse_sections(content) → dict of section_name → content
├── parse_entries(section_content) → list of entry dicts
├── check_file_exists(path) → bool
├── check_sections_order(content) → (bool, details)
├── check_entry_count(section, expected) → (bool, details)
├── check_required_fields(entries) → (bool, details)
├── check_customize_markers(content, min_count) → (bool, details)
├── check_links(content) → (bool, details)
├── check_executive_summaries(content) → (bool, details)
├── run_live_smoke_test() → (bool, details)  # only with --live
└── main() → runs all checks, prints TAP output, exits with code
```

No classes needed — pure functions with a main() entry point.

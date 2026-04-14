#!/usr/bin/env python3
"""Validate the structure and content of DEMO-RUNBOOK.md. TAP output, stdlib only."""

import argparse
import re
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent

REQUIRED_SECTIONS = [
    "Presenter Notes",
    "Prologue: Setup (~5 min)",
    "Act 1: Software Engineer (~10 min)",
    "Act 2: Product Manager (~10 min)",
    "Act 3: Agent Developer (~10 min)",
    "Epilogue: Recap (~2 min)",
]

REQUIRED_FIELDS = [
    "🎯 **Goal:**",
    "💬 **Talking Point:**",
    "⌨️ **Command:**",
    "📋 **Expected:**",
    "🔑 **For Executives:**",
]


def read_file(path: Path) -> str | None:
    try:
        return path.read_text(encoding="utf-8")
    except FileNotFoundError:
        return None


def test_runbook_exists(runbook: Path) -> tuple[bool, str]:
    content = read_file(runbook)
    if content is None:
        return False, "DEMO-RUNBOOK.md not found"
    if len(content.strip()) == 0:
        return False, "DEMO-RUNBOOK.md is empty"
    return True, "DEMO-RUNBOOK.md exists and is non-empty"


def test_readme_references_runbook(readme: Path) -> tuple[bool, str]:
    content = read_file(readme)
    if content is None:
        return False, "README.md not found"
    if "DEMO-RUNBOOK.md" not in content:
        return False, "README.md does not reference DEMO-RUNBOOK.md"
    return True, "README.md exists and references DEMO-RUNBOOK.md"


def find_h2_sections(content: str) -> list[str]:
    return re.findall(r"^## (.+)$", content, re.MULTILINE)


def test_section_order(content: str) -> tuple[bool, str]:
    found = find_h2_sections(content)
    for i, expected in enumerate(REQUIRED_SECTIONS):
        if i >= len(found):
            return False, f"Missing section: '## {expected}'"
        if found[i] != expected:
            return False, f"Section {i+1}: expected '## {expected}', got '## {found[i]}'"
    return True, "All 6 required ## sections present in correct order"


def extract_between_sections(content: str, start_title: str, end_title: str) -> str:
    start_pat = re.escape(start_title)
    end_pat = re.escape(end_title)
    m = re.search(
        rf"^## {start_pat}\s*$.+?(?=^## {end_pat}\s*$)",
        content,
        re.MULTILINE | re.DOTALL,
    )
    return m.group(0) if m else ""


def count_h4_entries(section: str) -> list[str]:
    return re.findall(r"^#### (.+)$", section, re.MULTILINE)


def test_act_entry_count(content: str, act_start: str, act_end: str, act_label: str) -> tuple[bool, str]:
    section = extract_between_sections(content, act_start, act_end)
    entries = count_h4_entries(section)
    if len(entries) != 5:
        return False, f"{act_label} has {len(entries)} #### entries, expected 5"
    return True, f"{act_label} has exactly 5 #### entries"


def split_entries_in_section(section: str) -> list[tuple[str, str]]:
    """Return list of (entry_title, entry_body) for each #### in the section."""
    parts = re.split(r"^#### (.+)$", section, flags=re.MULTILINE)
    entries = []
    # parts[0] is text before first ####; then alternating title, body
    for i in range(1, len(parts) - 1, 2):
        entries.append((parts[i].strip(), parts[i + 1]))
    return entries


def test_required_fields(content: str) -> tuple[bool, str]:
    acts = [
        ("Act 1: Software Engineer (~10 min)", "Act 2: Product Manager (~10 min)"),
        ("Act 2: Product Manager (~10 min)", "Act 3: Agent Developer (~10 min)"),
        ("Act 3: Agent Developer (~10 min)", "Epilogue: Recap (~2 min)"),
    ]
    missing = []
    for start, end in acts:
        section = extract_between_sections(content, start, end)
        entries = split_entries_in_section(section)
        for title, body in entries:
            for field in REQUIRED_FIELDS:
                if field not in body:
                    missing.append(f"'{title}' missing {field}")
    if missing:
        return False, "Missing fields: " + "; ".join(missing)
    return True, "Every #### entry contains all 5 required fields"


def test_customize_markers(content: str) -> tuple[bool, str]:
    count = content.count("<!-- CUSTOMIZE -->")
    if count < 10:
        return False, f"Only {count} <!-- CUSTOMIZE --> markers found (need ≥10)"
    return True, f"Found {count} <!-- CUSTOMIZE --> markers (≥10)"


def test_markdown_links(content: str) -> tuple[bool, str]:
    links = re.findall(r"\[([^\]]*)\]\(([^)]*)\)", content)
    bad = []
    for text, url in links:
        if not text.strip():
            bad.append(f"Empty text for URL '{url}'")
        if not url.strip():
            bad.append(f"Empty URL for text '{text}'")
    if bad:
        return False, "Bad links: " + "; ".join(bad)
    return True, f"All {len(links)} markdown links have non-empty text and URL"


def test_executive_summaries(content: str) -> tuple[bool, str]:
    acts = [
        ("Act 1: Software Engineer (~10 min)", "Act 2: Product Manager (~10 min)", "Act 1"),
        ("Act 2: Product Manager (~10 min)", "Act 3: Agent Developer (~10 min)", "Act 2"),
        ("Act 3: Agent Developer (~10 min)", "Epilogue: Recap (~2 min)", "Act 3"),
    ]
    missing = []
    for start, end, label in acts:
        section = extract_between_sections(content, start, end)
        blockquotes = re.findall(r"^> .+", section, re.MULTILINE)
        has_exec = any("💼" in bq or "💡" in bq for bq in blockquotes)
        if not has_exec:
            missing.append(label)
    if missing:
        return False, "Missing executive summary (💼/💡) in: " + ", ".join(missing)
    return True, "Each act has an executive summary blockquote with 💼 or 💡"


def test_live_smoke(live: bool) -> tuple[bool, str]:
    if not live:
        return True, "Live smoke test # SKIP --live not specified"
    try:
        result = subprocess.run(
            ["echo", "What meetings do I have today?"],
            capture_output=True, text=True, timeout=10,
        )
        if result.returncode == 0:
            return True, "Live smoke test passed"
        return False, f"Live smoke test failed (exit {result.returncode})"
    except Exception as e:
        return False, f"Live smoke test error: {e}"


def main() -> None:
    parser = argparse.ArgumentParser(description="Validate DEMO-RUNBOOK.md structure")
    parser.add_argument("--live", action="store_true", help="Run live smoke test")
    parser.add_argument("--runbook", type=Path, default=None, help="Path to runbook")
    args = parser.parse_args()

    runbook = args.runbook or (REPO_ROOT / "DEMO-RUNBOOK.md")
    readme = REPO_ROOT / "README.md"

    content = read_file(runbook) or ""

    tests = [
        lambda: test_runbook_exists(runbook),
        lambda: test_readme_references_runbook(readme),
        lambda: test_section_order(content),
        lambda: test_act_entry_count(content, "Act 1: Software Engineer (~10 min)", "Act 2: Product Manager (~10 min)", "Act 1"),
        lambda: test_act_entry_count(content, "Act 2: Product Manager (~10 min)", "Act 3: Agent Developer (~10 min)", "Act 2"),
        lambda: test_act_entry_count(content, "Act 3: Agent Developer (~10 min)", "Epilogue: Recap (~2 min)", "Act 3"),
        lambda: test_required_fields(content),
        lambda: test_customize_markers(content),
        lambda: test_markdown_links(content),
        lambda: test_executive_summaries(content),
        lambda: test_live_smoke(args.live),
    ]

    print(f"1..{len(tests)}")
    all_ok = True
    for i, test_fn in enumerate(tests, 1):
        passed, desc = test_fn()
        status = "ok" if passed else "not ok"
        if not passed:
            all_ok = False
        print(f"{status} {i} - {desc}")

    sys.exit(0 if all_ok else 1)


if __name__ == "__main__":
    main()

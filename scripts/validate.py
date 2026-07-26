#!/usr/bin/env python3
"""Structural validator for launch-decision-kit. No dependencies.

Checks:
  - every skills/*/SKILL.md has frontmatter with `name` and `description`,
    and `name` matches its directory name
  - every examples/*.md (except README.md) and practice/*/prompt.md has
    frontmatter with a `provenance` field set to an allowed value

This checks structure, not content. It cannot and does not check the
confidentiality boundary described in CONTRIBUTING.md -- that's a human read,
every time.
"""
from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ALLOWED_PROVENANCE = {"synthetic-capability-case", "professional-experience-anonymized"}
MIN_DESCRIPTION_LEN = 20
MAX_DESCRIPTION_LEN = 1024


def parse_frontmatter(text: str) -> dict[str, str] | None:
    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        return None
    fields: dict[str, str] = {}
    for line in lines[1:]:
        if line.strip() == "---":
            return fields
        if ":" not in line:
            continue
        key, _, value = line.partition(":")
        fields[key.strip()] = value.strip()
    return None  # no closing "---" found


def check_skills(errors: list[str]) -> int:
    skills_dir = ROOT / "skills"
    if not skills_dir.is_dir():
        return 0
    count = 0
    for skill_dir in sorted(p for p in skills_dir.iterdir() if p.is_dir()):
        skill_file = skill_dir / "SKILL.md"
        if not skill_file.is_file():
            errors.append(f"{skill_dir.name}: missing SKILL.md")
            continue
        count += 1
        fm = parse_frontmatter(skill_file.read_text(encoding="utf-8"))
        if fm is None:
            errors.append(f"{skill_file}: missing or unclosed frontmatter block")
            continue
        name = fm.get("name")
        description = fm.get("description")
        if not name:
            errors.append(f"{skill_file}: frontmatter missing 'name'")
        elif name != skill_dir.name:
            errors.append(
                f"{skill_file}: name '{name}' does not match directory '{skill_dir.name}'"
            )
        if not description:
            errors.append(f"{skill_file}: frontmatter missing 'description'")
        elif not (MIN_DESCRIPTION_LEN <= len(description) <= MAX_DESCRIPTION_LEN):
            errors.append(
                f"{skill_file}: description length {len(description)} outside "
                f"[{MIN_DESCRIPTION_LEN}, {MAX_DESCRIPTION_LEN}]"
            )
    return count


def check_provenance_labels(errors: list[str]) -> int:
    targets: list[Path] = []
    examples_dir = ROOT / "examples"
    if examples_dir.is_dir():
        targets += [p for p in examples_dir.glob("*.md") if p.name != "README.md"]
    practice_dir = ROOT / "practice"
    if practice_dir.is_dir():
        targets += list(practice_dir.glob("*/prompt.md"))

    count = 0
    for path in sorted(targets):
        count += 1
        fm = parse_frontmatter(path.read_text(encoding="utf-8"))
        if fm is None:
            errors.append(f"{path}: missing or unclosed frontmatter block")
            continue
        provenance = fm.get("provenance")
        if not provenance:
            errors.append(f"{path}: frontmatter missing 'provenance'")
        elif provenance not in ALLOWED_PROVENANCE:
            errors.append(
                f"{path}: provenance '{provenance}' not one of {sorted(ALLOWED_PROVENANCE)}"
            )
    return count


def main() -> int:
    errors: list[str] = []
    skill_count = check_skills(errors)
    labelled_count = check_provenance_labels(errors)

    if errors:
        print(f"launch-decision-kit validator: {len(errors)} problem(s) found\n")
        for e in errors:
            print(f"  - {e}")
        return 1

    print(
        "launch-decision-kit validator: OK "
        f"({skill_count} skill(s), {labelled_count} labelled file(s))"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())

# Contributing

This repo stays small on purpose. Before opening a PR, read this whole page — it bounds
what's in scope and what isn't, and it's shorter than a rejected PR.

## What's welcome

- **New practice scenarios** — a near-miss you can generalize, or a decision shape this
  set doesn't cover yet. Open an issue with the `new-scenario` template first.
- **New synthetic examples** — a worked LDR that shows the format handling a situation
  the current examples don't. Open an issue with the `new-example` template first.
- **Org-specific adaptations** — a variant of a template shaped for how your team
  actually works, contributed back as an additional template, not a replacement of the
  existing ones.
- **Translations** of the spec and templates.
- **Fixes** to unclear wording, broken links, or the validator.

## What goes through an issue first

Any of the above. Opening the issue first means the confidentiality check happens
before you've spent time writing the PR, not after someone flags it in review.

## What changes the spec itself

Spec changes are different from everything above — they change what every existing
record and template means. Open an issue proposing the change and the reasoning before
touching `spec/launch-decision-record.md`. PRs that change the spec without a prior
issue will be asked to open one and closed until it exists.

## The confidentiality check

Every new example or scenario must pass this before it's reviewed for anything else:

- No real customer, studio, title, franchise, product, platform, named event, date, or
  internal artifact appears anywhere in it.
- No combination of otherwise-generic details would let a reader identify a real
  engagement — check this deliberately, not just item by item.
- If it's based on real experience, it's generalized enough that the specific company
  and specific incident cannot be reconstructed from it, and its frontmatter says so
  honestly (`provenance: professional-experience-anonymized`). If it's invented for the
  format, it says that instead (`provenance: synthetic-capability-case`).

**PRs containing real employer data, real incident specifics, or identifiable customer
information will be closed without merging.** This isn't a formality — it protects you
as a contributor as much as it protects anyone whose real work you might be drawing on.

## Review

`scripts/validate.py` runs automatically on every PR and checks structure — frontmatter
present, provenance labelled, skill directories matching their `name` field. It does
not and cannot check the confidentiality boundary above. That part is a human read,
every time, no exceptions for small PRs.

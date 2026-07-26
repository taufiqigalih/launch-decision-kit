---
provenance: synthetic-capability-case
---

# Scenario 0002 — Hotfix or Wait for the Scheduled Patch

> Synthetic scenario. Studio, product, and people are invented.

You're the release manager for a live-service title. A bug shipped three days ago: a
specific inventory-management action can, under a timing condition support has not
fully characterized, cause a player's crafted items to silently disappear. Support
tickets confirm it's real, but the trigger isn't reliably reproducible in QA yet — it
looks timing-related, not deterministic.

Affected players are a small fraction of the active population by ticket volume, but
the loss is emotionally significant to the people it happens to, and it's starting to
surface in community channels.

Two paths exist:

- **Hotfix now.** Engineering has a candidate fix, but it's had less than a day of
  testing — normal hotfix process calls for at least two, and the fix touches a shared
  inventory code path used by several other features.
- **Hold for the scheduled patch**, five days out, which allows full regression testing
  but extends the window during which the bug can keep happening.

Support wants a fix now. Engineering wants the full test window. Neither has the
authority to make this call — that's yours.

Draft the LDR you'd write today.

---
provenance: synthetic-capability-case
---

# Scenario 0001 — Scope Cut Under a Fixed Deadline

> Synthetic scenario. Studio, product, and people are invented.

You're the technical producer on a live-service title's next content update. The date
is fixed — it's tied to a marketing beat that can't move. Three weeks out, two
disciplines disagree about what's actually blocking the update:

- **Engineering** says the new matchmaking logic is functionally done, but the
  telemetry needed to confirm it behaves correctly under real concurrent load won't be
  ready until four days before launch — too late for a full regression pass afterward.
- **Design** says a secondary feature — cosmetic loadouts tied to the same update — is
  the actual risk, because the content pipeline that generates them has missed its last
  two internal deadlines and nobody has said out loud that it might not make it.

Both leads are confident in their own read and skeptical of the other's. Neither has
escalated. You have no personal expertise to independently verify either claim — that's
not your job — but you own the decision about what ships in this update and what gets
cut or deferred to hold the date.

Draft the LDR you'd write **today**, three weeks out — not the one you'd write after
the telemetry lands or the pipeline either recovers or doesn't.

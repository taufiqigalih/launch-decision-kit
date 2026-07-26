---
provenance: professional-experience-anonymized
status: accepted
---

# LDR-0003: Choosing a Mitigation Over Waiting for a Direct Fix During a Live AAA Launch

**Date:** (undated — generalized)
**Status:** Accepted

> This record is genuine professional experience, generalized to protect
> confidentiality. Studio, title, event, dates, platforms, internal artifacts, and
> identifying delivery details are intentionally omitted, consistent with the
> author's published case this record is drawn from.

> ⚠️ **Draft — four fields below are unconfirmed.** Scope, Decision, Known, Accepted
> risk, Owners, and Recovery are copied from the author's own published case and are
> confirmed accurate. The fields marked *(drafted)* — Assumed, Conditions, "What would
> change the call," and Outcome — are AI-inferred from that case, not yet confirmed by
> the author. Tracked in [`VALIDATION.md`](../VALIDATION.md); this notice comes down
> once he's reviewed them.

## Scope

A live-service title's worldwide launch, after players were already active in the
game. One platform-side service path began showing a live issue under real, high
concurrent-user load — a condition pre-launch testing had not surfaced.

## Decision

Do not wait for a direct engineering fix before acting. Coordinate a mitigation or
workaround that reduces player and customer impact and unblocks the affected service
while root-cause investigation continues in parallel.

## Evidence, separated

**Known**
- Pre-launch testing did not surface this failure mode; it only appeared at real
  concurrent-player scale.

**Assumed** *(drafted — unconfirmed, see [`VALIDATION.md`](../VALIDATION.md))*
- The workaround would reduce player-facing impact without introducing a new failure
  mode of its own, based on the responsible team's assessment at the time — not
  independently stress-tested under the same concurrent-load conditions that exposed
  the original issue.

**Unvalidated**
- Whether a direct, permanent fix could land fast enough to make the interim
  mitigation unnecessary.

## Accepted risk

The mitigation's full effectiveness wasn't proven before committing to it — the
alternative was sustained, unmitigated player impact while waiting on a direct fix
with no interim action.

## Conditions *(drafted — unconfirmed, see [`VALIDATION.md`](../VALIDATION.md))*

The mitigation holds only as long as it visibly reduces reported impact by the next
monitoring checkpoint. A steady or worsening rate of affected-player reports after the
workaround went live would have escalated the response beyond the interim action.

## Owners

| Workstream | Owner |
|---|---|
| Diagnosis and recovery | Internal engineering / operations teams |
| Cadence, ownership, and stakeholder/customer communication | Delivery owner (author) |

## Recovery

Interim mitigation stayed in place while investigation toward the permanent fix
continued, with an explicit next-checkpoint cadence to internal stakeholders and the
customer.

## What would change the call *(drafted — unconfirmed, see [`VALIDATION.md`](../VALIDATION.md))*

A stable or worsening rate of affected-player reports after the workaround was live,
or the internal team's technical read on the mitigation's safety reversing.

## Outcome — added after *(drafted — unconfirmed, see [`VALIDATION.md`](../VALIDATION.md))*

The mitigation held: player impact was reduced while internal teams progressed toward
a direct fix, and the launch continued without a broader rollback. Consistent with the
published case this is drawn from, no specific timeline or metric is claimed here —
the standing outcome is qualitative: delivery ownership was maintained through the
complete lifecycle, including the response when the launch stopped behaving like the
plan.

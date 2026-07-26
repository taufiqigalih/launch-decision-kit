---
provenance: synthetic-capability-case
status: accepted
---

# LDR-0001: Ship the Regional Payment Path Dark, Behind a Flag

**Date:** 2026-03-14 (fictional)
**Status:** Accepted

> This record is a synthetic capability case. The organization, product, region,
> figures, and outcome are invented to demonstrate the format — they do not describe a
> real employer, customer, or engagement.

## Scope

A live-service title's scheduled platform update, shipping to all regions. One region
gets a new payment-processing path alongside the update; every other region is
unaffected by this decision.

## Decision

Proceed with the scheduled update in all regions. The new regional payment path ships
dark, behind a feature flag — off by default, flippable without a redeploy.

## Evidence, separated

**Known**
- The existing payment path is load-tested at 3x modeled peak traffic for this update.
- The rollback procedure for the new path has been verified in staging: flag off,
  traffic reverts to the existing path, no data loss.

**Assumed**
- Regional network latency will hold within tolerance under real traffic. Only
  synthetic load has been tested against it — no live traffic has touched it yet.

**Unvalidated**
- How the new path behaves under a concurrent promotional traffic spike. No test plan
  currently covers that combination.

## Accepted risk

If the flag can't be confirmed safe to enable before a promotional event scheduled
after launch, that region's rollout of the new path slips past its target window. No
player-facing risk is accepted by this decision — only a timeline risk to the new path
itself.

## Conditions

This decision holds only as long as no promotional event in the affected region is
moved earlier than currently scheduled. If marketing pulls that date forward, this
record needs to be revisited before the update ships, not after.

## Owners

| Workstream | Owner |
|---|---|
| Flag and rollback execution | Payments engineering |
| Regional monitoring | Operations |
| Go/no-go call and stakeholder communication | Release |

## Recovery

Flip the flag off. Traffic reverts to the existing payment path with no data loss.
Trigger: error rate on the new path crosses the agreed threshold across two consecutive
monitoring checkpoints, or Operations flags an anomaly they can't yet explain.

## What would change the call

If the promotional event's date moves earlier — see Conditions — this decision reopens
before launch, not after. Absent that, no update is expected before the next scheduled
checkpoint.

## Outcome — added after

The flag stayed off for six days following launch, after the promotional event drove
traffic beyond the load level the path had been modeled against. No incident occurred —
the existing payment path absorbed the full load as designed. Closed as "recovery path
performed as intended"; the traffic model was revised as an input to the next region's
capacity plan, and the new path enabled on schedule the following week once revised
load evidence was in hand.

---
provenance: synthetic-capability-case
status: accepted
---

# LDR-0004: Scaling Infrastructure Mid-Launch Without Waiting for Root Cause

**Date:** 2026-02-19 (fictional)
**Status:** Accepted

> This record is a synthetic capability case. The organization, infrastructure,
> figures, and outcome are invented to demonstrate the format — they do not describe a
> real employer, customer, or engagement.

## Scope

A live-service title's launch-week traffic exceeds the provisioned capacity plan. API
response times degrade for a subset of regions; the affected service tier is
identified but the reason the capacity plan undershot demand is not yet known.

## Decision

Scale the affected infrastructure tier immediately using the pre-approved emergency
scaling runbook, in parallel with — not blocked on — root-cause investigation into why
the provisioned capacity plan undershot actual demand.

## Evidence, separated

**Known**
- API latency and error rate breached the alert threshold in two regions.
- The scaling runbook's action is pre-approved and reversible.

**Assumed**
- Scaling the tier resolves the immediate symptom without a code change — the
  on-call engineer's initial read of the metrics, not yet confirmed as root cause.

**Unvalidated**
- Why the original capacity plan undershot demand: a forecasting error, an
  unexpected traffic pattern, and a regression in a recent change are all still open.

## Accepted risk

Scaling before root cause is understood could mask an underlying regression that
resurfaces later, and it increases infrastructure cost for as long as the added
capacity stays active.

## Conditions

This decision holds only if the scaling action visibly stabilizes latency and error
rate within the next monitoring checkpoint.

## Owners

| Workstream | Owner |
|---|---|
| Scaling execution and monitoring | On-call engineering |
| Cadence, checkpoint, and stakeholder communication; scale-further/de-scale call | Release (incident commander) |

## Recovery

If scaling does not stabilize the metrics within the checkpoint window, escalate to
the next response tier — traffic shedding, or a feature-flag rollback of the change
most plausibly correlated with the spike — rather than continuing to scale
indefinitely.

## What would change the call

If monitoring shows the degradation is isolated to one specific new feature rather
than general load, the call shifts from "scale infrastructure" to "flag off the
feature" — a materially different action, not just a bigger version of this one.

## Outcome — added after

Scaling stabilized latency and error rate within the first checkpoint. Root-cause
investigation, run in parallel, found the capacity plan's demand forecast had not
accounted for a concurrent marketing push in one region. Closed with the scaled
capacity retained through the marketing window and the forecasting input added to the
next launch's capacity plan.

# Scenario 0003 — Model Answer

> One defensible call, not the only one. The reasoning matters more than the fields.

## Decision

Proceed toward the announced date on all platforms. On the affected last-gen hardware
tier specifically, ship with a conservative default settings profile that reduces the
performance inconsistency's likelihood, while the deeper fix continues in parallel for
a possible post-launch patch.

## Evidence, separated

**Known**
- The build passes every certification-relevant check.
- The inconsistency is confirmed on specific hardware, not universal across
  platforms.

**Assumed**
- The conservative settings profile reduces the inconsistency's frequency — not yet
  verified across the full range of conditions that trigger it.

**Unvalidated**
- Whether the deeper fix will be ready by launch or needs a post-launch patch.

## Why this call, not the reverse

The scenario is designed to make "just ship it, it's not a cert blocker" and "delay
for marketing" both feel like the only two options. Neither is — a mitigation that
measurably reduces the risk on the one affected tier, shipped alongside the
unaffected majority, is a materially different call from either extreme, and it's the
one that doesn't require an authority (moving the date) you don't have.

## Accepted risk

Some players on the affected hardware tier may still experience the issue even with
the conservative profile. A lower default settings profile is itself a
player-experience trade-off on that tier, accepted deliberately over shipping
unmitigated.

## Conditions

Holds only if the mitigation is validated to meaningfully reduce — not necessarily
eliminate — the issue's frequency before the submission deadline.

## Owners

| Workstream | Owner |
|---|---|
| Deeper fix and mitigation validation | Engineering lead |
| Go/no-go, and the call on informing marketing | Launch manager |

## Recovery

If post-launch reports show the issue at a meaningfully higher rate than pre-launch
validation suggested, expedite the deeper fix into an urgent patch.

## What would change the call

If the mitigation fails validation before the deadline, the call changes shape
entirely: it becomes a conversation with marketing about accepting a known
hardware-specific risk against a fixed date — a decision above the launch manager's
sole authority, which is exactly why the record has to say so explicitly rather than
quietly deciding it alone.

## Outcome — added after

*(Left as `TODO` in a real record — this is a practice scenario with no real outcome
to report.)*

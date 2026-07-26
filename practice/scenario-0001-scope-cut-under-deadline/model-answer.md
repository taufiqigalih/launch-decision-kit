# Scenario 0001 — Model Answer

> One defensible call, not the only one. The reasoning matters more than the fields.

## Decision

Proceed toward the fixed date. Matchmaking logic ships as planned. Cosmetic loadouts
are provisionally cut from this update pending a checkpoint in one week; the pipeline
team gets that week to either recover or confirm the cut.

## Evidence, separated

**Known**
- Matchmaking logic is functionally complete per Engineering's own testing.
- The cosmetics pipeline has missed its last two internal deadlines — a directly
  observed pattern, not a guess.

**Assumed**
- Matchmaking will behave correctly under real concurrent load. This is Engineering's
  professional judgment, not yet independently confirmed — the telemetry that would
  confirm it doesn't land until four days out.

**Unvalidated**
- Whether the cosmetics pipeline can recover in the remaining time. Neither lead has
  produced evidence on this either way — only confidence.

## Why this call, not the reverse

Neither lead's confidence is evidence by itself — that's the trap in the scenario. What
tips the decision is that only one of the two risks has an observable track record
(cosmetics: two missed deadlines, a pattern) versus one that's a single unconfirmed
professional judgment with a known verification date (matchmaking: telemetry lands in
four days, before launch). A pattern of missed deadlines is a stronger signal than an
unverified "it's fine." The cut falls on the risk with the worse track record, not the
louder argument.

## Accepted risk

If matchmaking's real-load behavior turns out wrong, there's no time left to regress it
properly before launch — that risk is accepted, not eliminated, by proceeding today.

## Conditions

This decision holds only if the matchmaking telemetry, once it lands four days out,
shows no material anomaly. It also holds only if the cosmetics checkpoint in one week
doesn't show clear recovery — if it does, the cut is provisional, not final, and gets
revisited then.

## Owners

| Workstream | Owner |
|---|---|
| Matchmaking telemetry review at T-4 days | Engineering lead |
| Cosmetics pipeline recovery checkpoint | Design lead |
| Go/no-go on the cosmetics cut, and communicating it | Technical producer |

## Recovery

If matchmaking telemetry shows a material anomaly at T-4: hold the matchmaking change
behind a flag, ship the update without it, revisit for the following update. If
cosmetics recovers by the one-week checkpoint: reinstate it, no further action needed.

## What would change the call

A missed telemetry window (T-4 slips) reopens the matchmaking half of this decision
immediately — it does not wait for the recovery trigger to fire on its own.

## Outcome — added after

*(Left as `TODO` in a real record — this is a practice scenario with no real outcome to
report.)*

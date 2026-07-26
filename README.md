# Launch Decision Kit

*Welcome to the launch deck — the record for the call, not just the outcome.*

Release readiness is not certainty. It's an accountable decision about which risk to
accept, under what conditions, with the right owners and recovery options in place —
and most teams keep no durable record of that decision, only of what happened after.

Games has always kept a place for the honest account of what happened — the
postmortem, "What Went Right / What Went Wrong," running in print since 1997. It costs
nothing to be honest once the ending is already known. Nobody keeps the same kind of
record for the moment *before* that — when a release manager, launch manager, or
technical producer accepts a risk, names an owner, and holds a recovery path open
without knowing yet how it ends.

This is that record: a format, three templates, a worked example, a practice loop, and
three AI skills that help draft one under real time pressure — without pretending the
evidence is more complete than it is.

## What's in the box

| | |
|---|---|
| [`spec/`](./spec/launch-decision-record.md) | The Launch Decision Record (LDR) format — every field, and why it exists |
| [`templates/`](./templates/) | Minimal (under 10 minutes), full, and leadership-brief versions |
| [`examples/`](./examples/) | Worked, labelled records — synthetic unless stated otherwise |
| [`practice/`](./practice/) | Scenarios to draft against, checked against a model answer |
| [`skills/`](./skills/) | Three Claude Agent Skills — organizing evidence and preparing a first pass, never making the call |
| [`scripts/validate.py`](./scripts/validate.py) | Dependency-free structural check, run on every PR |

## Use it in 60 seconds

Copy [`templates/ldr-minimal.md`](./templates/ldr-minimal.md). Fill five fields:
decision, accepted risk, owner, recovery, and outcome — leave outcome as `TODO` until
you actually have one. That's a usable record. The [full template](./templates/ldr-full.md)
adds scope, separated evidence, conditions, and a "what would change the call" field for
when the blast radius warrants it.

## One worked example

From [`examples/ldr-0001-regional-payment-cutover.md`](./examples/ldr-0001-regional-payment-cutover.md)
(synthetic):

> **Decision.** Proceed with the scheduled update in all regions. The new regional
> payment path ships dark, behind a feature flag — off by default, flippable without a
> redeploy.
>
> **Accepted risk.** If the flag can't be confirmed safe to enable before a
> promotional event scheduled after launch, that region's rollout of the new path
> slips past its target window. No player-facing risk is accepted by this decision —
> only a timeline risk to the new path itself.
>
> **Recovery.** Flip the flag off, revert to the existing path, no data loss. Trigger:
> error rate crosses the agreed threshold across two consecutive checkpoints.
>
> **Outcome — added after.** The flag stayed off for six days after a promotional
> event exceeded the modeled traffic ceiling. No incident occurred. Closed as
> "recovery path performed as intended"; the traffic model was revised for the next
> region's capacity plan.

The full record separates known, assumed, and unvalidated evidence, and names an owner
per workstream — read it whole to see why that separation is the actual discipline.

## The practice loop

[`practice/`](./practice/) has no direct precedent for this role — the closest relative
is [Wheel of Misfortune](https://github.com/dastergon/wheel-of-misfortune), built for
on-call engineers debugging outages. This aims at the decision-owner instead: read a
deliberately incomplete scenario, draft your own record, then compare it against a
model answer that shows its reasoning, not just its fields.

## Who this is for

Release manager, launch manager, technical producer — different titles, the same
underlying job in a lot of organizations: owning the delivery system around a launch,
not the engineering inside it. The scenarios and examples here are meant to span all
three, not just one.

## Contributing

New scenarios, new synthetic examples, org-specific template variants, and
translations are welcome — see [`CONTRIBUTING.md`](./CONTRIBUTING.md). Every
contribution involving a real situation goes through a confidentiality check before
it's reviewed for anything else; PRs containing real employer or customer data are
closed, not edited.

## License

[Apache-2.0](./LICENSE).

---

Maintained by [Taufiqi G. Utomo](https://taufiqiutomo.com), a Release & Launch Manager
for games and live-service platforms.

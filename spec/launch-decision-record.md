# The Launch Decision Record

A Launch Decision Record (LDR) captures a release, launch, or production call at the
moment it's made — not after the outcome is known. It exists for the person who owns
that call: a release manager, a launch manager, a technical producer, or whoever in a
given org carries the accountability, regardless of what their title says.

## Lineage

Games has kept a public tradition of honest after-the-fact writing since Gamasutra's
"Postmortem" column began in 1997 — what went right, what went wrong, written once the
ending is already known. That tradition costs nothing to be honest in; the ending has
already happened. The LDR is written *before* that point, in the same spirit: the risk
being accepted, the owner, the recovery path, stated while they still carry weight.

It also owes a structural debt to Michael Nygard's 2011 lightweight Architecture
Decision Record format and to [MADR](https://adr.github.io/madr/) — numbered records, a
status lifecycle, a standalone rationale. What a launch decision needs that an
architecture decision doesn't: the evidence is incomplete *by definition*, not by
oversight, because a launch is a deadline, not a milestone you can slip. And a recovery
path has to exist and be named before the decision is made, not discovered afterward.

## Status lifecycle

`Proposed → Accepted → Superseded` — a record can also be marked `Rejected` if the call
was made not to proceed. A record is never deleted once accepted; a changed mind gets a
new record that supersedes the old one and says why.

## Fields

**Title & number.** Short, present-tense, describes the call — not the situation.
`LDR-0003: Ship the regional payment path dark, behind a flag.`

**Date & status.**

**Scope.** What is actually shipping — a build, a region, a feature flag, a
certification submission, a patch. Precise enough that someone reading it in a year
knows exactly what was and wasn't covered.

**Decision.** The call itself, one or two sentences, stated as what will happen — not a
menu of options that were considered.

**Evidence, separated.** Three lists, kept apart on purpose:
- **Known** — verified, tested, or directly observed.
- **Assumed** — believed true, not independently verified for this launch.
- **Unvalidated** — acknowledged gaps; nobody has evidence either way.

Collapsing these into one "readiness" status is how an assumption quietly becomes a
fact. Keeping them apart is the entire discipline.

**Accepted risk.** The specific cost you are knowingly signing up for if this goes
wrong — not a general disclaimer. If you can't name what you're risking, the decision
isn't ready to record.

**Conditions.** What has to stay true for this decision to still hold. A decision made
under conditions that silently stopped applying is the most common way a record becomes
a liability instead of a defense.

**Owners.** Named per workstream, not a team name. Who owns the technical action, who
owns communication, who owns the go/no-go authority itself. A record with no named
owner for a workstream is a record that will fail exactly there.

**Recovery.** The reversible path if this goes wrong, and the *exact* signal that
triggers moving to it — not "if things get bad." A trigger that isn't measurable isn't
a trigger.

**What would change the call.** The update that reopens this decision before the
recovery trigger fires — the difference between a decision that gets revisited and one
that gets executed blind because nobody names what could challenge it.

**Outcome — added after, not before.** What actually happened. Mandatory. See below.

## Why the outcome section is mandatory

A decision record that's never closed out is paperwork, not learning. It's also how the
"Decision Documentation Theater" problem happens to ADRs generally — teams adopt the
format, then stop maintaining it within a couple of years because nothing forces anyone
to come back. Making the outcome field required, not optional, is the one structural
choice in this spec that exists specifically to prevent that: a record isn't finished
when the decision is made, only when the loop closes.

## What this is not

It is not a status dashboard, a certification checklist, or a retrospective template.
Those all have their place; this format's only job is the accountable call and what it
cost.

---

> **TODO(taufiqi):** which of these fields have you personally watched go missing right
> before something broke — i.e., which ones are non-negotiable in your own practice,
> versus genuinely optional depending on the release?
>
> **TODO(taufiqi):** the go/no-go question you ask that other people in the room tend to
> forget to ask.
>
> **TODO(taufiqi):** a signal or type of "readiness" claim you've learned to distrust on
> sight — the thing that sounds like evidence but usually isn't.

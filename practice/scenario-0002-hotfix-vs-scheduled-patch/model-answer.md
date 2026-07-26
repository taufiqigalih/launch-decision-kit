# Scenario 0002 — Model Answer

> One defensible call, not the only one. The reasoning matters more than the fields.

## Decision

Do not hotfix on the compressed timeline. Ship a mitigation, not a fix: disable the
specific inventory action implicated in the reports within the next few hours via
existing configuration, not a code change, while the properly tested fix rides the
scheduled patch in five days.

## Evidence, separated

**Known**
- The bug is real and confirmed by support tickets, tied to a specific inventory
  action.
- The candidate code fix has had less than a day of testing against a two-day norm,
  and touches a shared code path used by other features.

**Assumed**
- The trigger is timing-related, based on QA's difficulty reproducing it
  deterministically — not yet confirmed as the actual mechanism.
- Disabling the specific action via configuration removes the trigger entirely. This
  is a reasonable inference from what's known about the bug, not independently
  verified yet.

**Unvalidated**
- Whether the rushed code fix introduces a regression elsewhere in the shared
  inventory path — this is exactly what the skipped test day would have caught.

## Why this call, not the reverse

The trap in this scenario is treating "ship something now" and "rush the code fix
now" as the same option. They aren't. A configuration-level mitigation avoids the
specific risk everyone is actually worried about — an undertested change to shared
code — while still stopping the harm within hours instead of days. It gives up
nothing on response time and gives up the two skipped testing days on the part that
actually needed them.

## Accepted risk

Disabling the inventory action removes functionality players may be actively using
for legitimate purposes until the scheduled patch ships the real fix. That's a
usability cost, accepted deliberately, in exchange for not shipping an undertested
change to shared code.

## Conditions

This decision holds only if the configuration-level disable is confirmed to actually
stop the item loss — see Recovery below for what happens if it doesn't.

## Owners

| Workstream | Owner |
|---|---|
| Configuration-level mitigation, deployed within hours | Release |
| Properly tested code fix, riding the scheduled patch | Engineering lead |
| Support communication on the disabled action and timeline | Release |

## Recovery

If reports of item loss continue after the mitigation deploys, the "timing-related"
assumption is wrong and the record needs to be reopened immediately — not held for
the scheduled patch. Trigger: any confirmed report after the mitigation's deployment
timestamp.

## What would change the call

If engineering can produce a fix with the full two-day test window inside the
five-day patch window without slipping the patch, that's not actually a hotfix
decision anymore — the mitigation still buys the safety margin either way, so this
scenario's call doesn't change even if the timeline tightens slightly.

## Outcome — added after

*(Left as `TODO` in a real record — this is a practice scenario with no real outcome
to report.)*

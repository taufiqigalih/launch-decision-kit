---
provenance: synthetic-capability-case
status: accepted
---

# LDR-0002: Submit for Certification Without the Pending Crash Fix

**Date:** 2026-05-02 (fictional)
**Status:** Accepted

> This record is a synthetic capability case. The organization, platform, figures, and
> outcome are invented to demonstrate the format — they do not describe a real
> employer, customer, or engagement.

## Scope

A console submission for a title's next update, tied to a fixed certification window
that only reopens in three weeks if missed. One known low-frequency crash, tied to a
specific and uncommon hardware/save-data combination, has a fix in progress but not
yet verified.

## Decision

Submit the build for certification today, without the pending crash fix. If the
platform holder's review flags the crash, the fix ships in a day-one patch approved in
parallel; if it doesn't get flagged, the fix still ships day-one regardless.

## Evidence, separated

**Known**
- The crash reproduces reliably only under one specific hardware/save-data
  combination, confirmed by QA against the platform holder's own compliance
  checklist categories.
- The platform holder's own certification requirements do not classify this failure
  mode as an automatic-fail category based on the public requirements documentation.

**Assumed**
- The reviewer assigned to this submission will not encounter the specific
  combination during their standard pass. This is a pattern from prior submissions,
  not a guarantee for this one.

**Unvalidated**
- Whether the in-progress fix will be verified and ready before the certification
  window closes if submission is delayed to wait for it — the fix owner has not
  committed to a date.

## Accepted risk

If the crash is flagged during review, the submission is rejected and the window
closes before a resubmission can complete — pushing the update out by the length of
the next certification cycle. This is a schedule risk, not a data-loss or save-corrupt
risk; the crash's known failure mode does not affect saved progress.

## Conditions

This decision holds only as long as no other known issue is discovered before
submission that raises the automatic-fail risk further. If QA finds a second,
unrelated issue before the submission deadline, this record needs to be revisited
before submitting, not treated as still covering the new issue.

## Owners

| Workstream | Owner |
|---|---|
| Crash fix verification, day-one patch | Engineering lead |
| Submission and platform holder communication | Launch manager |
| Go/no-go on submitting without the fix | Launch manager |

## Recovery

If the submission is rejected for this crash: resubmit with the fix included as soon
as it's verified, and communicate the schedule impact to stakeholders immediately
rather than waiting for the platform holder's formal rejection notice to arrive.
Trigger: rejection notice, or the fix becoming verified before submission closes,
whichever comes first — the second case allows including it without waiting for a
rejection.

## What would change the call

If the fix owner confirms a verified fix before the submission deadline, this record
is superseded — submit with the fix included instead of planning a day-one patch.

## Outcome — added after

The build was accepted in certification without the specific hardware combination
being flagged. The crash fix was verified two days later and shipped in the day-one
patch as planned. Closed as "accepted risk did not materialize"; the pattern of this
reviewer category not encountering this failure mode was logged as a data point for
future certification-window decisions, not treated as a rule to rely on again without
re-checking.

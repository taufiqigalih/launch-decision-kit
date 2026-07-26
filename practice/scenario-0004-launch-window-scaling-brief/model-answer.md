# Scenario 0004 — Model Answer

> One defensible version, not the only one. The discipline matters more than the
> wording.

**Current state.** Two regions are showing degraded API latency for the [affected
service]. Players in those regions may be experiencing slower responses; no full
outage.

**Working diagnosis, with confidence level.** Likely capacity-related — traffic in
both regions is running above the provisioned plan, and the timing correlates. Not yet
confirmed as the sole cause; a regression in a recent change hasn't been ruled out.

**Action already taken.** Triggered the pre-approved emergency scaling runbook for the
affected tier in both regions.

**Risk accepted.** Degraded performance continues for players in the affected regions
until scaling takes effect or a different cause is found. Additional infrastructure
cost is accepted regardless of whether scaling fully resolves the issue.

**Next recovery option.** If scaling doesn't stabilize latency and error rate by the
next checkpoint, escalate to targeted traffic shedding or a feature-flag rollback of
the most likely correlated recent change.

**Owner.** [Incident commander name/role] — this brief's author.

**Next checkpoint.** [X] minutes from now — will confirm whether latency and error
rate have returned within threshold in both regions.

---

Note what this brief does *not* do: it doesn't promise the scaling will work, doesn't
name a root cause it hasn't confirmed, and doesn't ask leadership for a decision that's
already been made and is already in motion. It reports the call, not a hope.

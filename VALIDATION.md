# Validation checklist

Content in this repo that was drafted by AI inference — from the author's published
portfolio and CV — rather than dictated by him directly. Every item below is also
flagged inline, visibly, in its own source file (not hidden in a comment) — this page
exists so they can all be reviewed in one place instead of hunting file by file.

Nothing here changes a provenance label or gets treated as final until it's been
through this list. For each item: either confirm it's accurate as drafted, or replace
it with the real answer.

---

## `examples/ldr-0003-aaa-launch-mitigation.md`

Provenance: `professional-experience-anonymized`. Scope, Decision, Known, Accepted
risk, Owners, and Recovery are copied from the author's already-published case and are
already confirmed. The four fields below are the only unconfirmed parts of this file.

**Evidence, separated → Assumed**
> The workaround would reduce player-facing impact without introducing a new failure
> mode of its own, based on the responsible team's assessment at the time — not
> independently stress-tested under the same concurrent-load conditions that exposed
> the original issue.

Your correction (or write "confirmed"):
```

```

**Conditions**
> The mitigation holds only as long as it visibly reduces reported impact by the next
> monitoring checkpoint. A steady or worsening rate of affected-player reports after
> the workaround went live would have escalated the response beyond the interim
> action.

Your correction (or write "confirmed"):
```

```

**What would change the call**
> A stable or worsening rate of affected-player reports after the workaround was live,
> or the internal team's technical read on the mitigation's safety reversing.

Your correction (or write "confirmed"):
```

```

**Outcome — added after**
> The mitigation held: player impact was reduced while internal teams progressed
> toward a direct fix, and the launch continued without a broader rollback. No
> specific timeline or metric is claimed.

Your correction (or write "confirmed"):
```

```

---

## `spec/launch-decision-record.md` — "In practice" section

Not tied to a provenance label (it's spec commentary, not a case), but drafted the
same way and flagged the same way — visibly, in the file itself.

**Which field goes missing right before something breaks**
> Recovery — specifically a recovery path that was never re-verified against the
> current build. Owners is the close second: a workstream logged as a team name
> instead of a person.

Your correction (or write "confirmed"):
```

```

**The go/no-go question people forget to ask**
> Whether the rollback has actually been re-tested against what's shipping today —
> not re-documented, re-tested.

Your correction (or write "confirmed"):
```

```

**The readiness claim to distrust on sight**
> "Tested and passed" with no environment or scope attached.

Your correction (or write "confirmed"):
```

```

---

## When you're done

- [ ] All items above confirmed or corrected in this file
- [ ] Corrections copied into the actual source files (`examples/ldr-0003-...md`,
      `spec/launch-decision-record.md`)
- [ ] The `⚠️ Draft` banner and inline `*(drafted — unconfirmed)*` tags removed from
      `ldr-0003-aaa-launch-mitigation.md` once every field in it is confirmed
- [ ] The italic disclaimer at the top of the spec's "In practice" section removed
      once those three notes are confirmed
- [ ] Delete this file, or keep it as a record of the review — your call

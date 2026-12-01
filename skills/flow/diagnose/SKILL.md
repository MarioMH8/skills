---
name: diagnose
description: >
  Find the root cause of a hard bug or a performance regression before changing
  code, starting from a tight feedback loop. Use when the trigger is unknown,
  the bug is intermittent, a regression appeared between two known states, or a
  first fix attempt failed.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: flow
---

# Diagnose

No theory without a red loop. The loop is the instrument; the fix comes last.

## Phase 1 — build the feedback loop

One command that goes red on this bug and green when it is fixed.

- Deterministic: same input, same failure.
- Fast: seconds, not minutes.
- Narrow: one test, one script, one request.

If the bug is intermittent, raise the repetition count until the failure is
reliable, then shrink the input until it is still reproducible. No loop, no
diagnosis.

## Phase 2 — reproduce and minimise

- Capture the smallest input that fails.
- Compare known-good and known-bad states: commit, version, config, data.
- Read the actual error and the stack, not the symptom the user described.
- Remove one variable at a time until the trigger is isolated.

## Phase 3 — hypotheses

- Write two to four plausible causes before testing any of them.
- Order them by cost: cheapest check first.
- Change one variable per experiment.
- Prefer evidence from the system: logs, traces, bisect, instrumentation.
- A hypothesis that cannot fail is not a hypothesis.

## Phase 4 — fix and lock it

- Write the regression test first; watch it fail for the right reason.
- Apply the minimal fix.
- Verify the loop, then the narrow suite, then the repository's checks.
- Record the root cause in the issue or in `docs/content/`.

## Rules

- No fix before a red loop.
- No guessing in place of an experiment.
- No two variables in one experiment.
- No "works on my machine" as a conclusion.
- If the real finding is a missing seam or a bad module boundary, hand off to
  `chart` or `spec` instead of forcing a patch.

## Output

```
Root cause:
Evidence:
Regression test:
Fix:
Checks run:
Still unknown:
```

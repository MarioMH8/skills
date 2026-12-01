---
name: review
description: >
  Review a diff against the repository standards and the ticket spec, then
  return a verdict with actionable findings. Use before opening a pull request,
  when reviewing someone else's branch, or after a fix to decide whether it is
  ready.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: flow
---

# Review

Two axes, one verdict. The standards axis asks whether the code belongs in this
repository; the spec axis asks whether it does what the ticket promised.

## Inputs

- The diff against the base branch, not the whole repository.
- The ticket, its parent and its acceptance criteria.
- `AGENTS.md`, `CONTRIBUTING.md`, `docs/agents/*`, `CONTEXT.md`.
- The checks that actually ran.

## Axis 1 — standards

- Lint, typecheck and tests: did they run, and did they pass?
- Conventions a linter cannot see: naming, layering, error handling, logging.
- Security: secrets, injection, unsafe deserialisation, permissions.
- Scope: does the diff contain work that belongs to another ticket?
- Tests: do they test behaviour rather than implementation details?

## Axis 2 — spec

- Every acceptance criterion has evidence in the diff or in a check.
- Out-of-scope promises were not quietly added.
- Edge cases named in the ticket are covered.
- The implementation matches the vocabulary in `CONTEXT.md`.

## Findings

Classify every finding:

| Level | Meaning | Action |
| --- | --- | --- |
| **Blocker** | Wrong, unsafe or breaks a criterion | Fix before merge |
| **Should fix** | Real debt, but not a merge blocker | Open a child issue and link it |
| **Nit** | Taste or polish | Optional; do not block on it |

A "should fix" that needs more than a small edit becomes an issue under the
ticket's parent. Do not grow the pull request silently.

## Output

```
Verdict: approve | request changes

Blockers:
- path:line — what is wrong, why it matters, the fix

Should fix:
- path:line — finding, proposed issue

Nits:
- path:line — suggestion

Checks run:
- <command> — <result>
Checks not run:
- <command> — <reason>
```

State what could not run. A review that hides a missing check is worse than no
review.

## Comment style

- Start with the actionable point; context after.
- Critique the code, not the person.
- One finding per comment, with the file and line.
- Say "this will break when…" instead of "this is wrong".
- Approve explicitly when the work is ready; do not leave a silent approval.

## Never

- Approve without reading the spec.
- Nitpick what the linter already owns.
- Rewrite the branch yourself instead of leaving a finding.
- Call it reviewed when the tests never ran.

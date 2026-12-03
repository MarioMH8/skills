---
name: simplify
description: >
  Remove unnecessary complexity from a recent diff without changing behaviour.
  Use after an implementation or a fix, before the review, when the code works
  but the diff is noisier than it needs to be.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.1"
  category: flow
---

# Simplify

The tests are green and the behaviour is right. This pass removes what the change
does not need.

## When to use

- A working diff is larger than the problem it solves.
- The implementation introduced an abstraction with one caller.
- A fix left dead code, a duplicated branch or a comment that restates the code;
  the comment policy is in `typescript`.
- Before `review`, so the reviewer reads the change, not the noise.

Do not use it to change behaviour, to refactor a module the ticket did not
touch, or to chase style the linter already owns.

## Preconditions

- The change is complete and the tests pass.
- You can see the diff: uncommitted changes, or a branch against its base.
- The ticket's scope is known; anything outside it is out of bounds.

## Lenses

Review the diff through four lenses. If the harness supports parallel agents,
run one per lens; otherwise run them in sequence. Each lens reports findings
with `path:line` and a one-line reason.

| Lens | Looks for |
| --- | --- |
| Duplication | The same logic twice, or a copy with one line changed |
| Dead weight | Unused code, unreachable branches, flags that are always true |
| Speculation | Abstractions with one caller, config nobody sets, options nobody passes |
| Naming and structure | A name that lies, a file in the wrong layer, a comment restating the code; see `typescript` |

## Classify

Every finding is one of:

- **Safe cleanup**: mechanical, behaviour-preserving, no decision needed.
- **Needs a decision**: the simplification changes a contract or a trade-off.
- **Out of scope**: real, but belongs to another ticket.

Apply safe cleanups. Open an issue for a decision that is not yours. Leave out
of scope alone and mention it in the PR.

## Apply

1. Make one cleanup per commit-sized change; keep the diff reviewable.
2. Re-run the narrow test after each cleanup.
3. Stop and revert if a cleanup makes a test fail. The tests are the contract.
4. Do not add a new abstraction while removing another.
5. Do not touch formatting the linter owns.

## Output

```
Removed:
- <what and why>

Rejected:
- <finding that needed a decision, with the issue if opened>

Out of scope:
- <finding left for another ticket>

Checks:
- <command> — <result>
```

## Handoff

- Clean diff → `review`.
- A finding that changes behaviour → `implement` or `fix`, not here.
- A structural finding that needs a plan → `chart` or `spec`.

## Never

- Change behaviour in the name of simplification.
- Rewrite a module the ticket did not touch.
- Delete a test to make a cleanup pass.
- Add an abstraction to remove duplication that appears twice.
- Claim the checks passed without running them.

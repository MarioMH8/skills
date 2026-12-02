# chart

Maps a large, foggy effort as decision tickets before committing to a build.

## When to use

- The destination is clear but the way is not.
- The work spans several sessions or packages.
- A design question blocks the first implementation.

## When not to

- The feature fits one session.
- The path is already known; use `spec`.

## What it needs

- The goal and the constraints.
- The repository's issue tracker and glossary.

## What it produces

- A map issue and decision tickets with dependencies.
- A frontier of questions that can be answered now.

## How it works

1. Open the map with the goal and the unknowns.
2. Cut one ticket per decision, not per file.
3. Resolve the frontier in order.
4. Hand off resolved branches to `spec`.

## Example

A billing rewrite becomes tickets for the pricing model, the invoice state machine and the migration path, with the first two unblocked.

## Related skills

- [`grill`](grill.md) — Interviews you until every branch of the decision tree is resolved.
- [`spec`](spec.md) — Turns a settled idea into a spec and a GitHub issue hierarchy with labels and dependencies.
- [`probe`](probe.md) — Answers one design question with throwaway code, then keeps the answer and drops the code.
- [`research`](research.md) — Investigates a question against primary sources and captures the findings in a cited Markdown note.

## Source

[`SKILL.md`](../../../skills/flow/chart/SKILL.md)

# research

Investigates a question against primary sources and captures the findings in a cited Markdown note.

## When to use

- A decision needs facts, docs or API details.
- The reading can be delegated to a background agent.

## When not to

- The decision needs a trade-off; take the note to `grill`.
- You already know the answer from the repository; read the code.

## What it needs

- One question.
- Access to the primary sources.

## What it produces

- A cited note in `docs/research/<slug>.md`.
- A clear separation of fact, inference and unknown.

## How it works

1. Delegate to a fresh context when possible.
2. Follow every claim to the source that owns it.
3. Write one note with evidence and limits.
4. Hand it to `grill` or `spec` if a design fork remains.

## Example

A question about Base UI's dialog API becomes a note with the version, the docs section and the migration caveat.

## Related skills

- [`grill`](grill.md) — Interviews you until every branch of the decision tree is resolved.
- [`spec`](spec.md) — Turns a settled idea into a spec and a GitHub issue hierarchy with labels and dependencies.
- [`chart`](chart.md) — Maps a large, foggy effort as decision tickets before committing to a build.
- [`probe`](probe.md) — Answers one design question with throwaway code, then keeps the answer and drops the code.

## Source

[`SKILL.md`](../../../skills/flow/research/SKILL.md)

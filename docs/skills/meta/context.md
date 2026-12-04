# context

Keeps the repository's memory consistent: glossaries, ADRs and implementation records.

## When to use

- A term is ambiguous.
- A decision is hard to reverse.
- A finished task needs a record.

## When not to

- There is no term or decision to record.
- You are writing a spec; use `spec`.

## What it needs

- The existing glossary, ADRs and records.

## What it produces

- `GLOSSARY-MAP.md` and per-context `GLOSSARY.md`.
- `docs/adr/NNNN-*.md` for hard decisions.
- Implementation records in `docs/content/`.
- The shared repository preflight.

## How it works

1. Read the map, then the glossary of the area.
2. Add a term only when it is resolved.
3. Write an ADR only for a hard-to-reverse decision.
4. Link the record to its issue hierarchy.
5. Run the [repository preflight](../../../skills/meta/context/references/repository-preflight.md) before planning or implementing.

## Example

`Combatant` is defined with its avoided synonyms; the decision to use object mothers gets an ADR.

## Related skills

- [`grill`](../flow/grill.md) — Interviews you until every branch of the decision tree is resolved.
- [`implement`](../flow/implement.md) — Implements one approved leaf ticket with TDD, a two-axis review and an implementation record.
- [`agents`](agents.md) — Writes and maintains progressive-disclosure `AGENTS.md` guides: a short root file plus task guides under `docs/agents/`.

## Source

[`SKILL.md`](../../../skills/meta/context/SKILL.md)

---
name: context
description: >
  Keep the repository's memory consistent: CONTEXT-MAP, per-context CONTEXT
  glossaries, ADRs and implementation records. Use when a term is ambiguous,
  a decision is hard to reverse, or a finished task needs a written record.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: meta
---

# Context

Three artefacts, three jobs:

- `CONTEXT.md` — what the words mean.
- `docs/adr/` — why a hard-to-reverse decision was made.
- `docs/content/` — what one implementation actually did.

## CONTEXT-MAP.md

At the root of a multi-context repository, point at each context:

```markdown
# Context Map

- **Combat** — `packages/combat/CONTEXT.md`. State and rules.
- **Session** — `packages/game-session/CONTEXT.md`. A play session.
```

A single-context repository has one `CONTEXT.md` at the root and no map.

## CONTEXT.md

A glossary, not documentation:

```markdown
# Combat

**Combatant**: A combat-local participant with a Creature snapshot.
_Avoid_: Creature, player

**Combat Turn**: The ordered resolution of the actions declared for one turn.
_Avoid_: Round, game loop
```

- One term per entry, in the project's language.
- Definition first, then the synonyms the project rejects.
- Add a term when it is resolved, not before. Do not create an empty glossary.
- When code and glossary disagree, the glossary is the bug to fix or the code is
  the bug to fix; surface it, do not ignore it.

## ADRs

`docs/adr/NNNN-short-title.md`, numbered, never renumbered:

```markdown
# 0007 Use object mothers and in-memory repositories

## Context
## Decision
## Consequences
## Alternatives considered
```

Write one when the decision is expensive to reverse: a public contract, a data
format, a dependency, a boundary between packages. Do not write an ADR for a
rename.

If new work contradicts an ADR, say so explicitly:

> Contradicts ADR-0007, but worth reopening because…

## Implementation records

`docs/content/<issue>-<slug>.md` in the repository that changed, one per
standard or epic task: scope, decisions, fixture, results, acceptance criteria,
references. `implement` owns the template; this skill owns the consistency.

- A fast-path change writes one only when it made a decision worth keeping.
- Results are pasted, not claimed.
- Link the epic, the story and the task at the top.

## Reading order

Before exploring code:

1. `CONTEXT-MAP.md`, then the `CONTEXT.md` of the area.
2. The ADRs that touch it.
3. The implementation records of nearby tickets.

If a file does not exist, continue silently. Create it lazily, when there is a
term or a decision to record.

## Checklist

- [ ] A new term is in the right `CONTEXT.md`, with its avoided synonyms.
- [ ] A hard-to-reverse decision has an ADR.
- [ ] An implementation record links its issue hierarchy.
- [ ] Results are real command output.
- [ ] No file was created just to fill the structure.

Templates: [context-templates.md](references/context-templates.md).

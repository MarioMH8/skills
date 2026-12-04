---
name: context
description: >
  Keep the repository's memory consistent: GLOSSARY-MAP, per-context glossaries,
  ADRs and implementation records. Accepts legacy CONTEXT-MAP and CONTEXT files
  and recommends renaming them. Use when a term is ambiguous, a decision is hard
  to reverse, or a finished task needs a written record.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "2.1"
  category: meta
---

# Context

Three artefacts, three jobs:

- `GLOSSARY.md` — what the words mean.
- `docs/adr/` — why a hard-to-reverse decision was made.
- `docs/content/` — what one implementation actually did.

## GLOSSARY-MAP.md

At the root of a multi-context repository, point at each context:

```markdown
# Glossary Map

- **Combat** — `packages/combat/GLOSSARY.md`. State and rules.
- **Session** — `packages/game-session/GLOSSARY.md`. A play session.
```

A single-context repository has one `GLOSSARY.md` at the root and no map.

## GLOSSARY.md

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
- No implementation details. The glossary is not a spec or a scratch pad.
- When code and glossary disagree, surface it: one of them is wrong.

## Legacy names

Repositories created before this standard may still use:

| Legacy | Current |
| --- | --- |
| `CONTEXT-MAP.md` | `GLOSSARY-MAP.md` |
| `CONTEXT.md` | `GLOSSARY.md` |

They are the same artefact. Read whichever exists:

1. Prefer `GLOSSARY-MAP.md` / `GLOSSARY.md`.
2. If absent, fall back to `CONTEXT-MAP.md` / `CONTEXT.md`.

Rules:

- Never create both in one repository.
- New repositories use `GLOSSARY.md`.
- In a legacy repository, keep reading `CONTEXT.md` until the file is touched.
  When you edit it, rename it to `GLOSSARY.md`, update the map and every link in
  the same commit, and say so in the commit message.
- Do not rename a legacy file in a pull request that is about something else.

## ADRs

`docs/adr/NNNN-short-title.md`, numbered, never renumbered:

```markdown
# 0007 Use object mothers and in-memory repositories

## Context
## Decision
## Consequences
## Alternatives considered
```

Write one only when all three are true:

1. The decision is hard to reverse.
2. A future reader will wonder why it was made.
3. There was a real trade-off and a reason to pick this side.

If any is missing, skip the ADR. If new work contradicts one, say so explicitly:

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

1. `GLOSSARY-MAP.md` (or legacy `CONTEXT-MAP.md`), then the glossary of the area.
2. The ADRs that touch it.
3. The implementation records of nearby tickets.

If a file does not exist, continue silently. Create it lazily, when there is a
term or a decision to record.

## Repository preflight

Before planning, implementing or opening a pull request, read the
[repository preflight](references/repository-preflight.md). It names the gate,
base branch, checks, record location and hierarchy. `breakdown`, `implement`,
`fix` and `pr` link here instead of repeating the same reads.

## Checklist

- [ ] A new term is in the right glossary, with its avoided synonyms.
- [ ] A hard-to-reverse decision has an ADR.
- [ ] An implementation record links its issue hierarchy.
- [ ] Results are real command output.
- [ ] Only one glossary name exists in the repository.
- [ ] A rename updated the map and every link.

Templates: [context-templates.md](references/context-templates.md).

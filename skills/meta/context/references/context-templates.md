# Context templates

## GLOSSARY-MAP.md

```markdown
# Glossary Map

This repository uses a multi-context domain layout. Each context has its own
`GLOSSARY.md`.

- **<Context>** — `packages/<name>/GLOSSARY.md`. <One line.>
- **<Context>** — `plugins/<name>/GLOSSARY.md`. <One line.>
```

## GLOSSARY.md

```markdown
# <Context>

<One paragraph: what this context owns and where its boundary is.>

## Language

**<Term>**:
<Definition in one or two sentences.>
_Avoid_: <synonym>, <synonym>

**<Term>**:
<Definition.>
_Avoid_: <synonym>
```

Rules:

- One term per entry.
- Definition first, avoided synonyms after.
- A term that needs a diagram is two terms.
- Do not add a term until it is resolved.
- No implementation details.

## Legacy names

Before `GLOSSARY.md`, the same files were called `CONTEXT-MAP.md` and
`CONTEXT.md`. Read whichever exists; prefer the glossary names. Never create
both. In a legacy repository, keep `CONTEXT.md` until the file is edited, then
rename it and update the map and links in the same commit.

## ADR

`docs/adr/NNNN-short-title.md`

```markdown
# NNNN <Decision in the imperative>

## Context

<What forced a decision. Constraints, prior art, the problem.>

## Decision

<What was decided, in one paragraph.>

## Consequences

<What becomes easier, what becomes harder, what must be revisited.>

## Alternatives considered

- <Alternative> — <why not>.
```

## Implementation record

`docs/content/<issue>-<slug>.md`

```markdown
# <Title>

> Epic: #<n> — <title>
> User story: #<n> — <title>
> Task: #<n> — <title>

## Scope and privacy

## Decisions

## Fixture and scenarios

## Results

Executed on <date>:

| Command | Result |
| --- | --- |

| Acceptance criterion | Test or evidence | Result |
| --- | --- | --- |

## Acceptance criteria

- [x] <criterion>
- [ ] <criterion still open, with the reason>

## References

- Epic #<n>
- Parent #<n>
- Related ADR: `docs/adr/NNNN-*.md`
- Glossary: `GLOSSARY.md`
```

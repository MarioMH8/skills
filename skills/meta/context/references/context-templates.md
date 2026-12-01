# Context templates

## CONTEXT-MAP.md

```markdown
# Context Map

This repository uses a multi-context domain layout. Each context has its own
`CONTEXT.md`.

- **<Context>** — `packages/<name>/CONTEXT.md`. <One line.>
- **<Context>** — `plugins/<name>/CONTEXT.md`. <One line.>
```

## CONTEXT.md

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
- Glossary: `CONTEXT.md`
```

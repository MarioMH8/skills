# Implementation record

Copy this into `docs/content/<issue>-<slug>.md` in the repository that changed.
Keep it factual: what was done, how it was proven, what is still open.

```markdown
# <title>

> Epic: #<n> — <title>
> User story: #<n> — <title>
> Task: #<n> — <title>

## Scope and privacy

What this change covers, which module or package owns it, and what it
deliberately does not touch. Remove or generalise anything private: hostnames,
addresses, account identifiers, internal URLs.

## Decisions

The decisions made while implementing, with the reason. Link the ADR when one
was written.

## Fixture and scenarios

The data, state or environment used to exercise the change. If a scenario is not
reachable through the product path, say so explicitly.

## Results

Executed on <date>:

| Command | Result |
| --- | --- |
| `<command>` | <pass/fail, counts> |

| Acceptance criterion | Test or evidence | Result |
| --- | --- | --- |
| <criterion> | <test name or command> | pass/fail |

## Acceptance criteria

- [x] <criterion>
- [ ] <criterion still open, with the reason>

## References

- Epic #<n>
- Parent #<n>
- Related ADR: `docs/adr/NNNN-*.md`
- Glossary: `GLOSSARY.md` (or legacy `CONTEXT.md`)
```

Rules:

- Paste real command output, not a claim that it passed.
- If a check could not run, say why and leave it unchecked.
- The record is part of the change: it ships in the same pull request.

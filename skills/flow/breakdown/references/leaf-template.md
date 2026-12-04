# Leaf template

Use one per issue that opens a pull request: a `kind:task` without subtasks or a
`kind:subtask`. It must be self-contained enough for another agent to start.

```markdown
# <Leaf title>

Part of #<user-story>.

## Problem

<The specific problem this leaf solves.>

## Expected outcome

<The observable result when this leaf is done.>

## Acceptance criteria

- [ ] <Verifiable statement.>
- [ ] <Verifiable statement.>

## Out of scope

- <What this leaf deliberately does not do.>

## Dependencies

Blocked by: #<issue>, #<issue> (or "None")

## Test plan

<The seams, cases and fixtures that prove the acceptance criteria.>

## Verification

```bash
<command>  # expected result
```

## Implementation notes

- <Files, packages or areas to touch, if they are known.>
- <A decision, constraint or edge case the implementer must preserve.>

## References

- User story: #<US>
- Epic: #<epic>
- Phase: <phase>
- ADR or glossary: <link or "None">
```

Labels: `kind:task` or `kind:subtask`, `status:approved`, `ready-for:agent`,
`type:*` and `priority:*`.

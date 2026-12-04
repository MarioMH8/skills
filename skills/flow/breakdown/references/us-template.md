# User story template

Use one per user story. The story is a container; its children are the work.

```markdown
# <User story title>

Part of #<epic>.

## Problem

<The user problem this story solves, in the project's language.>

## Expected outcome

<What the user can do or see when this story is complete.>

## Acceptance criteria

- [ ] <Verifiable statement.>
- [ ] <Verifiable statement.>

## Out of scope

- <What this story deliberately does not do.>

## Children

- [ ] #<task or subtask> — <one line>
- [ ] #<task or subtask> — <one line>

## Dependencies

Blocked by: #<issue>, #<issue> (or "None")

## Phase

<Phase name or number from the epic.>

## Test plan

<How the story's acceptance criteria are proven, at the story or product level.>

## References

- Epic: #<epic>
- ADR: <link or "None">
- Glossary: <link or "None">
```

A US does not carry `type:*` or `ready-for:*`. Those belong to its leaves.

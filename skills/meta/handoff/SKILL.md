---
name: handoff
description: >
  Write a short handoff for the next session or another agent: current state,
  decisions, dead ends, next actions and exact commands. Use when a task will
  outlive the current context, or when someone else takes over mid-flight.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.1"
  category: meta
---

# Handoff

A handoff is a baton, not a memoir. The next agent needs the state, the next
move and the traps, not the story of how you got there.

Write it for unfinished work. Finished work belongs in the issue, the PR and
`docs/content/`; `handoff` covers the gap between them.

For a read-only repository continuity pass before writing the handoff, follow
[repository continuity](references/repository-continuity.md).

## 1. Ask what comes next

One question: what will the next session focus on? A handoff for debugging, for
review and for writing a PR are different documents. If the user does not say,
assume "continue the current task" and state the assumption.

## 2. Collect the state

- The objective, in one sentence.
- What is done, what is in flight, what is untouched.
- Decisions made and why, with links to ADRs or issues.
- What was tried and failed, so the next agent does not repeat it.
- The next three actions, in order.
- The exact commands that work, including the working directory.
- Files and branches that matter.
- Open questions and who owns them.
- Skills the next agent should load.

## 3. Where it lives

`docs/handoff/<YYYY-MM-DD>-<slug>.md`.

The user decides whether it is committed:

- **Committed**: the handoff is part of the project record; keep it until the
  task closes.
- **Local only**: exclude `docs/handoff/` from git and say how. Prefer
  `.git/info/exclude` for a personal exclusion; use `.gitignore` only when the
  repository should carry the rule.

Ask before editing either file. Never put the handoff in `/tmp`; a next-day
session will not find it.

## Template

```markdown
# Handoff: <task>

> Date: <YYYY-MM-DD>
> Issue: #<n>
> Branch: `<branch>`

## Objective

<One sentence.>

## State

- Done: <...>
- In flight: <...>
- Untouched: <...>

## Decisions

- <Decision> — <why>, <link to ADR or comment>.

## Dead ends

- <What was tried> — <why it failed>.

## Next actions

1. <Action> — `<command>`
2. <Action>
3. <Action>

## Files

- `<path>` — <why it matters>.

## Open questions

- <Question> — <owner>.

## Suggested skills

- `<skill>` — <why>.

## Do not

- <Trap or forbidden action>.
```

## Rules

- One page. If it is longer, the task is not ready for a handoff; the issue is
  missing a decision.
- Link, do not duplicate: specs, ADRs, issues, commits, diffs.
- Paste the command, not a description of the command.
- Redact secrets, tokens, private hosts and personal data.
- State what is unknown; do not fill gaps with guesses.
- Update or delete the file when the task closes, or it becomes a lie.
- The next agent reads the handoff and the linked artifacts, not this
  conversation.

## Never

- Write a handoff for a finished task; write the record instead.
- Hide a failing check or an unresolved question.
- Turn the handoff into a plan for a task nobody approved.
- Leave a stale handoff in the repository.

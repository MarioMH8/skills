# Repository preflight

Run this before planning, implementing or opening a pull request. It is the one
thing the old router did that every flow needs.

## Read what exists

- `AGENTS.md`, `CONTRIBUTING.md`, `docs/agents/*`.
- `GLOSSARY-MAP.md` and the area's `GLOSSARY.md`; legacy `CONTEXT-MAP.md` and
  `CONTEXT.md` are equivalent.
- The ADRs that touch the area.
- Issue templates, labels (`gh label list`) and the repository's issue types.
- `package.json` or equivalent scripts, CI workflows and the base branch.

If a file is missing, continue. Do not create repository infrastructure as part
of preflight.

## State the contract

Before the first edit, write one short paragraph:

> Gate: `<label or none>`. Base: `<branch>`. Checks: `<commands>`. Record:
> `<path or none>`. Hierarchy: `<sub-issues, task list or flat>`.

The repository's gate wins over the skill. If it has no approval label, there is
no approval gate; if it has no sub-issues, use a task list; if it has no
`docs/content/`, record in the issue comment.

## Rules

- Read the repository before choosing a path or a code pattern.
- The repository's `AGENTS.md`, `CONTRIBUTING.md` and `docs/agents/` win.
- Do not invent labels, issue types, dependencies or checks.
- Do not run the same preflight twice in one task unless the repository changed.

---
name: route
description: >
  Pick the smallest workflow that still satisfies the repository, then hand the
  task to the first skill in that path. Use when a task arrives without a clear
  process, when you need to choose between fix, implement and chart, or when a
  repository's own gates are unclear.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: flow
---

# Route

A router, not a ceremony. Read the repository, classify the task, choose one of
three speeds, and say what the path is before doing any work.

## When to use

- A task arrives and nobody has decided whether it is a bug, a feature or an
  epic.
- Two skills could apply and the order matters.
- The repository's gates are unknown (approval labels, issue templates, CI).

Skip it when the task is already a leaf ticket (`implement`), an obvious bug
(`fix`) or a message that did not land (`wait-what`).

## Step 1 — read the repository

Read what exists, never what you expect:

- `AGENTS.md`, `CONTRIBUTING.md`, `docs/agents/*`
- `GLOSSARY-MAP.md`, `GLOSSARY.md` (or legacy `CONTEXT-MAP.md`, `CONTEXT.md`),
  `docs/adr/`
- issue templates and labels (`gh label list`)
- `package.json` scripts and the base branch

If a file is missing, continue. Do not create it as part of routing.

## Step 2 — classify the task

| Signal | Path |
| --- | --- |
| A failing test, a crash, wrong behaviour with a known trigger | `fix`, or `diagnose` when the cause is not obvious |
| A feature with acceptance criteria | `grill` → `spec` → `implement` |
| A working diff that is correct but noisy | `simplify`, before `review` |
| Several packages, several sessions, or an undecided approach | `chart` |
| An issue or pull request you did not create | `triage` |
| A repository that does not follow the conventions yet | `migrate` |
| A merge or rebase in progress | `pr` (conflict section) |
| A message that did not land | `wait-what` |
| A question that needs primary-source facts | `research`, then `grill` or `spec` |
| A module interface or seam that is not settled | `codebase-design`, before `spec` or `testing` |
| A finished session that should improve the next one | `retro` |
| A task that will outlive this session | `handoff` |

## Step 3 — choose the speed

| Speed | Objective limit | Path |
| --- | --- | --- |
| Fast | One production file or about 80 changed lines; no public contract change; no new dependency | `fix` → `review` → `commits` |
| Standard | Verifiable acceptance criteria; fits one session | `grill` → `spec` → `implement` → `review` → `pr` |
| Epic | More than one session, more than one package, or an open design decision | `chart` → `spec` → `implement` per leaf → record per task |

When in doubt, choose the slower speed. The cost of a missing decision is
higher than the cost of one extra round of questions.

## Step 4 — state the path

Write one short paragraph before starting:

> Path: `fix` → `review` → `commits`. Issue gate: `CONTRIBUTING.md` requires an
> approved issue, so the bug issue is opened first. Checks: `bun run lint`,
> `bun test`.

Name the gate and the checks. Do not produce a plan document for a fast path.

## Step 5 — hand off

Load the first skill in the path and continue there. Routing produces no code
and no issues of its own.

## Degradation

Repositories differ. When something is missing:

- No `kind:*` labels: create flat issues and link them with `Part of #N`.
- No sub-issues: put the checklist in the parent body.
- No glossary: skip it, do not create one.
- No approval labels: the repository has no approval gate; do not invent one.
- No `docs/content/`: the record goes in the issue comment instead.

The repository always wins over this library.

## Never

- Run `spec` and `tickets` for a one-file bug.
- Skip an issue gate the repository documents.
- Start an epic without `chart`.
- Route the same task twice; once the path is stated, continue.

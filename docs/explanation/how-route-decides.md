# How `route` decides

`route` is the only router. It reads the repository, classifies the task,
chooses a speed and states the path before any work starts.

## 1. Read the repository

It reads what exists, never what it expects:

- `AGENTS.md`, `CONTRIBUTING.md`, `docs/agents/*`
- `GLOSSARY-MAP.md`, `GLOSSARY.md` (or legacy `CONTEXT-MAP.md`, `CONTEXT.md`)
- issue templates and labels (`gh label list`)
- `package.json` scripts and the base branch

If a file is missing, it continues. It does not create files as part of routing.

## 2. Classify the task

| Signal | Path |
| --- | --- |
| A failing test, a crash, wrong behaviour with a known trigger | `fix`, or `diagnose` when the cause is not obvious |
| A feature with acceptance criteria | `grill` → `spec` → `implement` |
| A working diff that is correct but noisy | `simplify`, before `review` |
| Several packages, several sessions or an undecided approach | `chart` |
| An issue or pull request you did not create | `triage` |
| A repository that does not follow the conventions yet | `migrate` |
| A merge or rebase in progress | `pr` (conflict section) |
| A message that did not land | `wait-what` |
| A question that needs primary-source facts | `research`, then `grill` or `spec` |
| A module interface or seam that is not settled | `codebase-design`, before `spec` or `testing` |
| A finished session that should improve the next one | `retro` |
| A task that will outlive this session | `handoff` |

## 3. Choose the speed

| Speed | Limit | Path |
| --- | --- | --- |
| Fast | One production file or about 80 changed lines; no public contract change; no new dependency | `fix` → `review` → `commits` |
| Standard | Verifiable acceptance criteria; fits one session | `grill` → `spec` → `implement` → `review` → `pr` |
| Epic | More than one session, more than one package, or an open design decision | `chart` → `spec` → `implement` per leaf → record per task |

When in doubt, it chooses the slower speed. A missing decision costs more than
one extra round of questions.

## 4. State the path

Before starting, it writes one short paragraph:

> Path: `fix` → `review` → `commits`. Issue gate: `CONTRIBUTING.md` requires an
> approved issue, so the bug issue is opened first. Checks: `bun run lint`,
> `bun test`.

It names the gate and the checks. It does not write a plan document for a fast
path.

## 5. Hand off

It loads the first skill in the path and continues there. Routing produces no
code and no issues of its own.

## When the repository is different

`route` degrades instead of inventing:

- No `kind:*` labels: flat issues linked with `Part of #N`.
- No sub-issues: the checklist lives in the parent body.
- No glossary: skip it.
- No approval labels: no approval gate.
- No `docs/content/`: the record goes in the issue comment.

The repository always wins over the library.

## What `route` does not do

- It does not implement.
- It does not open issues.
- It does not choose a stack pattern.
- It does not run the same task twice.

Once the path is stated, the next skill takes over.

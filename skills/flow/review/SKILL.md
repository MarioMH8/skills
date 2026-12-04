---
name: review
description: >
  Review the changes since a fixed point along two axes: Standards (does the
  code follow the repository's documented standards and a Fowler smell
  baseline?) and Spec (does it implement the originating issue or spec?). Run
  both axes as parallel reviewers when the harness supports it, then report them
  side by side. Use when reviewing a branch, a pull request or work in progress.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "2.3"
  category: flow
---

# Review

Two axes, one evidence trail. The standards axis asks whether the code belongs
in this repository; the spec axis asks whether it does what the ticket promised.
Report them separately: one axis must not mask the other.

## Before review

The work units must be committed first. Uncommitted changes are not a review
surface; commit them with `commits` before review. If the review requires
changes, commit them as follow-up work units and review again. Do not amend a
commit that has already been reviewed.

The commit history must map each planned work unit to its own commit. A commit
that covers several units is a blocker; send it back to `commits` before
reviewing the diff.

## 1. Pin the fixed point

Whatever the user names: a commit, a branch, a tag, `main`, `HEAD~5`. If there
is none, ask. Capture the command once:

```bash
git diff <fixed-point>...HEAD
git log <fixed-point>..HEAD --oneline
```

Three dots compare against the merge-base. Confirm the ref resolves and the diff
is not empty before spawning anything.

## 2. Find the spec

In order:

1. Issue references in the commit messages (`#123`, `Closes #45`).
2. A path the user passed.
3. A spec under `docs/`, `specs/` or the ticket body.
4. If none, ask. If the user says there is no spec, the Spec axis reports
   "no spec available" and does not invent one.

## 3. Find the standards

Collect every file that documents how code is written: `AGENTS.md`,
`CONTRIBUTING.md`, `docs/agents/*`, `CODING_STANDARDS.md`, and
`GLOSSARY.md` (or the legacy `CONTEXT.md`).

On top of them, apply the smell baseline in [smells.md](references/smells.md):
twelve Fowler smells, always judgement calls. The repository overrides the
baseline: a documented standard wins over a smell. Skip anything tooling already
enforces.

## 4. Run both axes

Run them as parallel reviewers when the harness supports delegation; otherwise
run them sequentially and keep the reports separate. Each reviewer starts with a
fresh context and neither sees the other's output.

**Standards reviewer** gets the diff command, the commit list, the standards
files and the smell baseline. Brief:

> Report, per file or hunk, every place the diff violates a documented standard
> (cite the file and the rule) and every baseline smell you spot (name it and
> quote the hunk). Documented breaches can be hard; baseline smells are always
> judgement calls. Skip anything tooling enforces. Under 400 words.

**Spec reviewer** gets the diff command, the commit list and the spec. Brief:

> Report requirements the spec asked for that are missing or partial, behaviour
> the spec did not ask for, and requirements that look implemented but wrong.
> Quote the spec line for each finding. Under 400 words.

If there is no spec, skip the Spec reviewer and say so in the final report.

## Code shape

When the diff is TypeScript application or library code, `typescript` owns two
rules:

- A comment explains **why**, never **what**. A comment that restates the code
  is a should-fix; if it hides a misleading name, the name is the blocker.
- A function belongs to a class. A top-level `function` or `export function` is
  a finding; the exception must be named: React component or hook, script or
  entrypoint, framework handler or test callback.

Report the file and line. Do not rewrite the branch; leave the finding.

## 5. Aggregate

Present `## Standards` and `## Spec` side by side. Do not merge or rerank the
findings: the separation is the point. Classify each finding inside its own
axis:

| Level | Meaning | Action |
| --- | --- | --- |
| **Blocker** | Wrong, unsafe or breaks a criterion | Fix before merge |
| **Should fix** | Real debt, not a merge blocker | Open a child issue |
| **Nit** | Taste or polish | Optional; do not block on it |

End with a one-line summary per axis and the worst issue within each axis. Never
pick a single winner across axes.

## Output

```
Verdict: approve | request changes

## Standards
<report, classified>

## Spec
<report, classified>

Checks run:
- <command> — <result>

Checks not run:
- <command> — <reason>

Summary:
- Standards: <n> findings, worst: <one line>
- Spec: <n> findings, worst: <one line>
```

State what could not run. A review that hides a missing check is worse than no
review.

## Comment style

- Start with the actionable point; context after.
- Critique the code, not the person.
- One finding per comment, with the file and line.
- Say "this will break when…" instead of "this is wrong".
- Approve explicitly when the work is ready.

## Never

- Approve a comment that narrates the code or a standalone function without naming the exception.
- Rerank findings across axes.
- Nitpick what the linter already owns.
- Rewrite the branch yourself instead of leaving a finding.
- Review uncommitted work; commit the work units first.
- Review a commit that mixes independent work units as if it were one.
- Call it reviewed when the tests never ran.

---
name: triage
description: >
  Turn incoming issues and pull requests into labelled, agent-ready work. Use
  when a repository receives bug reports or feature requests you did not create,
  or when the backlog needs status, type and priority labels before anyone can
  implement it.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: flow
---

# Triage

Triage is for work that arrived raw. Tickets produced by `spec` are already
agent-ready; do not send them through triage again.

## When to use

- External bug reports and feature requests.
- Pull requests treated as requests by the repository.
- A backlog without `status:*`, `type:*` or `priority:*` labels.

Do not triage your own tickets. Do not implement during triage.

## Step 1 — list the untriaged

```bash
gh issue list --state open --json number,title,body,labels,author \
  --jq '[.[] | select([.labels[].name] | any(startswith("status:")) | not)]'
```

For pull requests used as a request surface, filter to authors whose association
is `CONTRIBUTOR`, `FIRST_TIME_CONTRIBUTOR` or `NONE`.

## Step 2 — classify

Read the body and the comments. Answer three questions:

1. **What is it?** Bug, feature, question, duplicate, out of scope.
2. **Is it reproducible or specified?** A bug needs steps; a feature needs an
   outcome.
3. **Is it verifiable?** If nobody can say when it is done, it is not ready.

## Step 3 — label

| Situation | Labels |
| --- | --- |
| Needs information | `status:needs-info` |
| Ready and agreed | `status:approved` + `type:*` + `priority:*` |
| Waiting on another issue | `status:blocked` |
| Out of scope | `status:wont-fix` + a reason |
| Duplicate | Link the original and close |

Approve only when the brief has verifiable acceptance criteria. `type:*` and
`ready-for:*` belong to the leaf that will open the pull request.

## Step 4 — write the agent-ready brief

Comment on the issue with:

```
Problem:      what is wrong or missing
Expected:     what should happen
Acceptance:   verifiable statements
Pointers:     files, modules, docs, prior attempts
Out of scope: what not to touch
Test plan:    how to prove it
```

Then apply the labels. The issue can now be picked up by `implement`.

## Step 5 — close what should close

- Duplicate: comment with the original number, close.
- Question: answer, then close if resolved.
- Out of scope: explain why, label `status:wont-fix`, close.

## Rules

- Ask for missing information once, concretely, not as a questionnaire.
- Never approve without acceptance criteria.
- Never rewrite the reporter's issue so it says something they did not say.
- Never let an issue sit unlabelled after triage.

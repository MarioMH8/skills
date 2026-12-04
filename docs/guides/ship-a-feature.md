# Ship a feature

Use this when the outcome is clear enough to describe but not yet a ticket, or
when a change needs acceptance criteria before code.

## The path

```mermaid
flowchart LR
  A[grill] --> B[spec] --> C[breakdown] --> D[deliver] --> E[review] --> F[pr]
```

If the idea is not settled, add `research` before `grill`. If the effort spans
several sessions or packages, add `chart` before `spec`.

## 1. Settle the idea with `grill`

`grill` interviews you until every branch of the decision tree is resolved. It
asks one question at a time, offers a recommended answer and records decisions
in the glossary or an ADR as they land.

Do not skip this because the idea "is obvious". The questions are where the
hidden constraints appear.

## 2. Turn the decision into `spec`

`spec` writes:

- the problem and the outcome;
- acceptance criteria that can be verified;
- one top-level issue: a task, user story or epic;
- dependencies with `blocked_by`;
- `type:*` and `ready-for:*` only when that root is a task (a leaf).

The spec is a comment or an issue body, not a separate document nobody reads.
`spec` creates the root only; `breakdown` creates its children.

## 3. Cut the root with `breakdown`

`breakdown` turns an approved root into work:

1. it accepts an epic, a standalone US, a US inside an epic, a phase, N user stories or the whole epic;
2. it creates the sub-issues with full US and leaf bodies;
3. it applies `kind`, `type`, `status:approved`, `ready-for:agent` and `priority:*`;
4. it links the `blocked_by` edges.

The US is the delivery unit; the leaves are the PRs, and a leaf may contain
several work-unit commits. It is additive: a second run creates only what is
missing. A root task skips `breakdown` and goes to
`implement`; a root US or epic is a container and needs `breakdown`.

## 4. Deliver one US with `deliver`

`deliver` takes one approved US and its leaves:

1. builds the dependency graph and splits it into chains;
2. implements each leaf with `implement`, without opening a PR;
3. reviews each leaf before shipping it;
4. opens all PRs at the end, with chained bases and a `Stack` section;
5. creates one native stack per dependent chain.

A blocked chain stops without stopping independent chains. A bug found on the
way becomes a `type:bug` leaf and is inserted into the chain.

## 5. Review and open the stack

`review` runs per leaf and once over the final stack. `pr` writes each PR body,
labels and `Stack` section; `deliver` owns the topology.

The story stays open after the delivery comment. A person or a repository
automation closes it when every leaf is closed.

## The issue hierarchy

```text
epic            kind:epic
└── user story  kind:user-story
    └── task    kind:task       status:approved
        └── subtask  kind:subtask  type:* + ready-for:*
```

The **leaf** is a task or subtask with no children; it carries `type:*` and
`ready-for:*`. Epics and user stories are containers even before they have
children; a task with subtasks is a container.
A standalone user story or task can be the root; `breakdown` adds children to a
container.

## When it goes wrong

| Problem | Move |
| --- | --- |
| The idea has an unresolved fork | Back to `grill` |
| The spec has no verifiable criterion | Back to `grill` then `spec` |
| The root has no children | `breakdown`; a root US or epic is not deliverable yet |
| The ticket is too large | Split it, or go back to `chart` |
| The review finds a design problem | Open a child issue; do not grow the PR |
| The implementation changes the contract | Stop, update the spec and the ADR |

## Done when

- [ ] Every acceptance criterion has evidence.
- [ ] The review has no blockers.
- [ ] The implementation record exists and its results are pasted.
- [ ] The commit follows the convention.
- [ ] The stack is linked, each PR links its leaf and the delivery comment is on the US.

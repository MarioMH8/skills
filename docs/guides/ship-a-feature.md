# Ship a feature

Use this when the outcome is clear enough to describe but not yet a ticket, or
when a change needs acceptance criteria before code.

## The path

```mermaid
flowchart LR
  A[grill] --> B[spec]
  B --> C[implement]
  C --> D[review]
  D --> E[pr]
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
- the issue hierarchy: epic, user story, task, subtask;
- dependencies with `blocked_by`;
- labels on the leaf that will open the PR.

The spec is a comment or an issue body, not a separate document nobody reads.

## 3. Implement one leaf with `implement`

`implement` takes one approved, unblocked leaf ticket. It:

1. reads the issue, the parent story and the epic;
2. claims the ticket and creates the branch;
3. builds in TDD slices;
4. runs `review`;
5. writes `docs/content/<issue>-<slug>.md`;
6. hands off to `commits` and `pr`.

If a leaf is blocked, work on the blocker or pick another leaf. Do not remove
the dependency.

## 4. Review before the PR

`review` has two axes:

- **Standards**: the repository's rules and the Fowler smell baseline.
- **Spec**: the acceptance criteria.

A blocker goes back to `implement`. A should-fix becomes a child issue under the
parent. A nit does not grow the diff.

## 5. Open the PR

`pr` writes Summary, Scope, Work units, Verification, the repository checklist
and Out of scope, plus evidence and merge danger when needed. The PR links the
leaf and states which checks ran.

## The issue hierarchy

```text
epic            kind:epic
└── user story  kind:user-story
    └── task    kind:task       type:* + ready-for:*
        └── subtask  kind:subtask  type:* + ready-for:*
```

The last level that opens a pull request carries `type:*` and `ready-for:*`.

## When it goes wrong

| Problem | Move |
| --- | --- |
| The idea has an unresolved fork | Back to `grill` |
| The spec has no verifiable criterion | Back to `grill` then `spec` |
| The ticket is too large | Split it, or go back to `chart` |
| The review finds a design problem | Open a child issue; do not grow the PR |
| The implementation changes the contract | Stop, update the spec and the ADR |

## Done when

- [ ] Every acceptance criterion has evidence.
- [ ] The review has no blockers.
- [ ] The implementation record exists and its results are pasted.
- [ ] The commit follows the convention.
- [ ] The PR links the leaf, lists the work units and verification, and states the merge danger.

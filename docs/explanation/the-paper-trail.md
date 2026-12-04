# The paper trail

A change is not done when the code works. It is done when the next person can
see what changed, why, what was verified and what is still open.

## The chain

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
Dependencies use `blocked_by` when available; otherwise the child body starts
with `Blocked by: #N`.

## The record

Standard and epic changes leave one file in the repository they changed:

```text
docs/content/<issue>-<slug>.md
```

It contains:

- scope and privacy;
- decisions;
- fixture and scenarios;
- results, with pasted command output;
- acceptance criteria, checked or still open;
- references to the epic, parent, ADR and glossary.

A fast-path change writes one only when it made a decision worth keeping.

## The commit and the PR

`commits` turns the work into reviewable units with Conventional Commit
messages and a changeset when package behaviour changed.

`pr` opens the pull request with:

- a visual summary, scope and work units;
- verification: the checks that ran, and the ones that did not;
- the repository checklist and out-of-scope items;
- evidence and merge danger when the change needs them.

The PR is a request for a decision. Merging is a human decision.

## The ADR and the glossary

An ADR records a decision that is hard to reverse and had a real trade-off. A
glossary records what the words mean. Both are permanent, and both are linked
from the record instead of copied into it.

## The handoff

A handoff is the exception: it covers **unfinished** work. It lives in
`docs/handoff/`, is one page and is deleted or updated when the task closes.
It is not a second spec.

## Why it matters

An agent can read the issue, the record and the diff and reconstruct the work.
A human can review the decision without reading the whole conversation. A future
maintainer can find the reason behind a hard-to-reverse choice.

The trail is not ceremony. It is the difference between a change that can be
reviewed and a change that can only be trusted.

# Artifacts

Every path leaves something behind. The artifact is how the next person, or the
next agent, knows what happened without reading the whole conversation.

| Artifact | Written by | Lives in | Lifetime |
| --- | --- | --- | --- |
| Issue | `fix`, `spec`, `breakdown`, `triage` | GitHub | Until closed |
| Spec | `spec` | Issue body or `docs/` | With the ticket |
| Implementation record | `implement` | `docs/content/<issue>-<slug>.md` | Permanent |
| ADR | `grill`, `context` | `docs/adr/NNNN-*.md` | Permanent |
| Glossary | `grill`, `context` | `GLOSSARY.md` | Permanent |
| Commit | `commits` | Git history | Permanent |
| Pull request | `pr` | GitHub | Until merged |
| Handoff | `handoff` | `docs/handoff/` | Until the task closes |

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
Dependencies use `blocked_by` when available; otherwise the child body starts
with `Blocked by: #N`.

## The implementation record

Standard and epic changes leave one file in the repository they changed:

```text
docs/content/<issue>-<slug>.md
```

It contains scope, decisions, fixture, results, acceptance criteria and
references. Results are pasted command output, not claims.

A fast-path change writes one only when it made a decision worth keeping.

## The ADR

An ADR is for a decision that is hard to reverse, will make a future reader ask
"why?", and had a real trade-off. One file per decision:

```text
docs/adr/NNNN-short-title.md
```

Context, decision, consequences, alternatives. Never renumber.

## The glossary

`GLOSSARY-MAP.md` points at one `GLOSSARY.md` per context. Each entry is a term,
a definition and the synonyms the project rejects. New repositories use
`GLOSSARY.md`; legacy repositories may still use `CONTEXT.md`, and the skills
read whichever exists.

## The handoff

`docs/handoff/<YYYY-MM-DD>-<slug>.md` is a one-page baton for unfinished work:
state, decisions, dead ends, next actions and exact commands. It is not a second
spec. When the task closes, update it or delete it.

## Reference, do not duplicate

A record links to the issue, the ADR and the glossary instead of repeating them.
Two copies of the same decision drift; one canonical home does not.

## What goes where

- The **issue** says what to do and why.
- The **spec** says what "done" means.
- The **record** says what was done and what the result was.
- The **ADR** says why a hard decision was made.
- The **glossary** says what the words mean.
- The **handoff** says where the work stopped.
- The **commit** and **PR** say what changed and how to review it.

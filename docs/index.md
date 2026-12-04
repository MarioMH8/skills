# Documentation

This library gives an agent a path through a task, not a pile of prompts. Read
this page if you have five minutes. Read [Start with one change](start.md) if
you want to try it.

New here? [Install](install.md) first, then follow the tutorial.

## Choose by what you have

| You have... | Read |
| --- | --- |
| A bug with a known trigger | [Fix a bug](guides/fix-a-bug.md) |
| An idea that needs shape | [Ship a feature](guides/ship-a-feature.md) |
| A new root issue to write | [spec](skills/flow/spec.md) |
| An approved epic or standalone user story that needs cutting | [breakdown](skills/flow/breakdown.md) |
| A user story with leaves | [deliver](skills/flow/deliver.md) |
| A task or subtask to implement | [implement](skills/flow/implement.md) |
| A decision that is not settled | [Explore a decision](guides/explore-a-decision.md) |
| An issue or PR you did not create | [Triage an issue](guides/triage-an-issue.md) |
| Work that will outlive this session | [Hand off work](guides/hand-off-work.md) |
| A session that should improve the next one | [Run a retro](guides/run-a-retro.md) |

## The model in one page

The library has three layers:

- `flow` decides **when** and **in what order**. The work item's `kind` and
  `type` choose the entry point.
- `stack` decides **how the code is written**. It starts with the repository's
  own conventions.
- `meta` decides **how the work is recorded and shipped**. It ends with a
  commit, a pull request and a record.

The workflow follows the work item:

| Item | Path |
| --- | --- |
| New idea | `grill` → `spec` |
| New root issue | `spec`: task, user story or epic |
| Epic | `breakdown` → `deliver` per US |
| User story, standalone or under an epic | `breakdown` if it has no children, then `deliver` |
| Task or subtask | `implement` → `commits` → `review` → `pr` |
| Bug | `fix`, or a `type:bug` leaf inside a US |

Every skill runs the repository preflight. The repository's rules always win.

## Reference

- [All skills](skills/index.md) — one page per skill, by layer and by task.
- [Glossary](reference/glossary.md) — the words this library uses in a specific way.
- [The contract](reference/contract.md) — what a skill must contain.
- [Labels](reference/labels.md) — `type:*`, `status:*`, `ready-for:*`.
- [Artifacts](reference/artifacts.md) — issues, records, ADRs and handoffs.
- [Troubleshooting](reference/troubleshooting.md) — when a path does not fit.

## Why it is designed this way

- [Why three layers](explanation/why-three-layers.md).
- [How work flows](explanation/how-work-flows.md).
- [The paper trail](explanation/the-paper-trail.md).

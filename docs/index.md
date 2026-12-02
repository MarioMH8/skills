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
| A decision that is not settled | [Explore a decision](guides/explore-a-decision.md) |
| An issue or PR you did not create | [Triage an issue](guides/triage-an-issue.md) |
| Work that will outlive this session | [Hand off work](guides/hand-off-work.md) |
| A session that should improve the next one | [Run a retro](guides/run-a-retro.md) |

## The model in one page

The library has three layers:

- `flow` decides **when** and **in what order**. It starts with `route`.
- `stack` decides **how the code is written**. It starts with the repository's
  own conventions.
- `meta` decides **how the work is recorded and shipped**. It ends with a
  commit, a pull request and a record.

The workflow has three speeds:

| Speed | Use it when | Path |
| --- | --- | --- |
| Fast | One file, no public contract change | `fix` → `review` → `commits` |
| Standard | A feature with acceptance criteria | `grill` → `spec` → `implement` → `review` → `pr` |
| Epic | Many sessions, packages or an open design | `chart` → `spec` → `implement` per leaf |

`route` reads the repository and chooses the speed. It is optional: every skill
works on its own, and the repository's rules always win.

## Reference

- [All skills](skills/index.md) — one page per skill, by layer and by task.
- [Glossary](reference/glossary.md) — the words this library uses in a specific way.
- [The contract](reference/contract.md) — what a skill must contain.
- [Labels](reference/labels.md) — `type:*`, `status:*`, `ready-for:*`.
- [Artifacts](reference/artifacts.md) — issues, records, ADRs and handoffs.
- [Troubleshooting](reference/troubleshooting.md) — when a path does not fit.

## Why it is designed this way

- [Why three layers](explanation/why-three-layers.md).
- [How `route` decides](explanation/how-route-decides.md).
- [The paper trail](explanation/the-paper-trail.md).

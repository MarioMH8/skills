# route

Reads the repository and picks the smallest workflow that still satisfies its gates.

## When to use

- A task arrives without a clear process.
- Two skills could apply and the order matters.
- The repository's gates are unknown.

## When not to

- The task is already a leaf ticket (`implement`).
- The bug is obvious (`fix`).
- The message did not land (`wait-what`).

## What it needs

- A task description.
- The repository's `AGENTS.md`, `CONTRIBUTING.md`, labels, glossary and scripts.

## What it produces

- A one-paragraph path, with the gate and the checks named.
- No code and no issues of its own.

## How it works

1. Read the repository before classifying.
2. Classify the task and choose a speed.
3. State the path, the gate and the checks.
4. Hand off to the first skill.

## Example

A failing test with a known trigger routes to `fix` → `review` → `commits`; a feature with acceptance criteria routes to `grill` → `spec` → `implement`.

## Related skills

- [`fix`](fix.md) — Fast path for a small bug: issue, reproduction, test, minimal fix, review and commit.
- [`implement`](implement.md) — Implements one approved leaf ticket with TDD, a two-axis review and an implementation record.
- [`chart`](chart.md) — Maps a large, foggy effort as decision tickets before committing to a build.
- [`triage`](triage.md) — Moves incoming issues and pull requests through a small state machine and publishes an agent-ready brief.
- [`research`](research.md) — Investigates a question against primary sources and captures the findings in a cited Markdown note.
- [`codebase-design`](../stack/codebase-design.md) — Gives a shared vocabulary for deep modules: a lot of behaviour behind a small interface, at a clean seam.
- [`retro`](../meta/retro.md) — Runs a retrospective on a session and proposes improvements to the agent's environment, not the code.
- [`handoff`](../meta/handoff.md) — Writes a one-page handoff so the next session or agent can continue unfinished work.

## Source

[`SKILL.md`](../../../skills/flow/route/SKILL.md)

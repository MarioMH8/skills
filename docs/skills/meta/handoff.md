# handoff

Writes a one-page handoff so the next session or agent can continue unfinished work.

## When to use

- A task will outlive the current context.
- Another agent or person takes over mid-flight.

## When not to

- The task is finished; write the record instead.
- The state is already in an issue and nothing is in flight.

## What it needs

- The current state, the next focus and the exact commands.

## What it produces

- `docs/handoff/<YYYY-MM-DD>-<slug>.md`, committed or excluded by the user.

## How it works

1. Ask what the next session is for.
2. Collect state, decisions, dead ends and next actions.
3. Write one page and link the artifacts.
4. Close or update it when the task ends.

## Example

A half-finished migration gets a handoff with the two migrated surfaces, the `asChild` dead end and the next command.

## Related skills

- [`retro`](retro.md) — Runs a retrospective on a session and proposes improvements to the agent's environment, not the code.
- [`context`](context.md) — Keeps the repository's memory consistent: glossaries, ADRs and implementation records.
- [`implement`](../flow/implement.md) — Implements one approved leaf ticket with TDD, a two-axis review and an implementation record.

## Source

[`SKILL.md`](../../../skills/meta/handoff/SKILL.md)

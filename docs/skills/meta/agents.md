# agents

Writes and maintains progressive-disclosure `AGENTS.md` guides: a short root file plus task guides under `docs/agents/`.

## When to use

- A repository needs agent instructions.
- The root `AGENTS.md` has grown into a manual.

## When not to

- You are writing a skill; use `skills`.
- You are writing user documentation; keep it out of `AGENTS.md`.

## What it needs

- The repository map and the tasks an agent performs.

## What it produces

- A short root guide with navigation pointers.
- Focused guides under `docs/agents/`.

## How it works

1. Discover the existing instructions before editing.
2. Write the root guide with pointers, not detail.
3. Split task guides by what the agent does.
4. Give each guide a contract and a validation command.

## Example

The root `AGENTS.md` says 'read `docs/agents/tests.md` before touching tests'; the guide carries the test layout.

## Related skills

- [`context`](context.md) — Keeps the repository's memory consistent: glossaries, ADRs and implementation records.
- [`skills`](skills.md) — Creates, edits and audits agent skills that stay small, portable and easy to route.

## Source

[`SKILL.md`](../../../skills/meta/agents/SKILL.md)

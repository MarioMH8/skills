# retro

Runs a retrospective on a session and proposes improvements to the agent's environment, not the code.

## When to use

- A build went sideways.
- The same mistake repeats.
- The user asks what would make the next run better.

## When not to

- You want a code review; use `review`.
- You want to change the product; use `spec`.

## What it needs

- The session transcript, diff, commands and CI output.

## What it produces

- Findings with evidence, severity and a proposed change.
- A mechanical check or a judgement rule, depending on the mistake.

## How it works

1. Name the session and read the primary sources.
2. Look for navigation, checks, standards, steering, tooling and information gaps.
3. Classify each mistake as mechanical or judgement.
4. Present by severity and apply only what is approved.

## Example

A broken import that lint would catch becomes a lint rule; a vague review comment becomes a `CODING_STANDARDS.md` rule.

## Related skills

- [`handoff`](handoff.md) — Writes a one-page handoff so the next session or agent can continue unfinished work.
- [`agents`](agents.md) — Writes and maintains progressive-disclosure `AGENTS.md` guides: a short root file plus task guides under `docs/agents/`.
- [`skills`](skills.md) — Creates, edits and audits agent skills that stay small, portable and easy to route.

## Source

[`SKILL.md`](../../../skills/meta/retro/SKILL.md)

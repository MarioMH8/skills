# diagnose

Finds the root cause of a hard bug or a performance regression before changing code.

## When to use

- The trigger is unknown or the bug is intermittent.
- A regression appeared between two known states.
- A first fix attempt failed.

## When not to

- The bug is obvious and small; use `fix`.
- You cannot run the system and cannot get a captured artefact; say so first.

## What it needs

- A feedback loop that goes red on the bug.
- Redacted commands, outputs and traces.

## What it produces

- A root cause with evidence.
- A regression test at a correct seam.
- A minimal fix, or a documented missing seam.

## How it works

1. Redact before showing anything.
2. Build and tighten the feedback loop.
3. Reproduce, minimise and rank three to five falsifiable hypotheses.
4. Instrument one variable at a time, fix and clean up.

## Example

An intermittent 500 becomes a 50% reproduction, a failing test at the HTTP seam and a fix in the retry policy.

## Related skills

- [`fix`](fix.md) — Fast path for a small bug: issue, reproduction, test, minimal fix, commit and review.
- [`testing`](../stack/testing.md) — Writes Bun tests at pre-agreed seams, with the right layout and the repository's Object Mother and mock conventions.
- [`research`](research.md) — Investigates a question against primary sources and captures the findings in a cited Markdown note.
- [`codebase-design`](../stack/codebase-design.md) — Gives a shared vocabulary for deep modules: a lot of behaviour behind a small interface, at a clean seam.

## Source

[`SKILL.md`](../../../skills/flow/diagnose/SKILL.md)

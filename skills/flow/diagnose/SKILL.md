---
name: diagnose
description: >
  Find the root cause of a hard bug or a performance regression before changing
  code, starting from a tight feedback loop. Use when the trigger is unknown,
  the bug is intermittent, a regression appeared between two known states, or a
  first fix attempt failed.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "2.0"
  category: flow
---

# Diagnose

A discipline for hard bugs. Skip a phase only when you can justify it. When
exploring the codebase, read `GLOSSARY.md` (or the legacy `CONTEXT.md`) and the
ADRs that touch the area.

## Redact

You will show commands, outputs and captured artefacts. **Redact every secret
first**: write `<REDACTED>` in its place. Build loops against environment
variables, so the credential stays in the environment and not in what you show.
Captured traces carry auth headers; quote only the lines that carry the signal.

If the redacted output is not enough to diagnose the bug, say so and ask.

## Phase 1 — build a feedback loop

**This is the skill.** Everything else is mechanical. A tight pass/fail signal
that goes red on _this_ bug will find the cause; bisection, hypothesis testing
and instrumentation all just consume it. Spend disproportionate effort here. Be
aggressive. Refuse to give up.

Ways to build one, roughly in order: a failing test at the reachable seam, a
curl or HTTP script, a CLI fixture diffed against a known-good snapshot, a
headless browser script, a replayed captured trace, a throwaway harness, a
property or fuzz loop, a bisection harness, a differential loop, or a
human-in-the-loop script as a last resort. The full list, with when each fits,
is in [feedback-loops.md](references/feedback-loops.md).

### Tighten the loop

Treat the loop as a product:

- Faster: cache setup, skip unrelated init, narrow the scope.
- Sharper: assert the specific symptom, not "did not crash".
- More deterministic: pin time, seed the RNG, isolate the filesystem, freeze the
  network.

A 30-second flaky loop is barely better than no loop. A 2-second deterministic
one is a debugging superpower.

### Non-deterministic bugs

The goal is not a clean repro but a higher reproduction rate. Loop the trigger
100 times, parallelise, add stress, narrow timing windows, inject sleeps. A 50%
flake is debuggable; 1% is not. Keep raising the rate until it is.

### When you cannot build a loop

Stop and say so. List what you tried. Ask for: access to the environment that
reproduces it, a redacted captured artefact (HAR, log dump, core dump, screen
recording with timestamps), or permission to add temporary instrumentation. Do
not proceed to hypotheses without a loop.

### Completion criterion

You can name **one command** you have already run at least once, with its
redacted output, and it is:

- **Red-capable**: drives the bug path and asserts the user's exact symptom.
- **Deterministic**: same verdict every run (or a pinned high reproduction rate).
- **Fast**: seconds, not minutes.
- **Agent-runnable**: unattended; a human only through a structured loop.

If you catch yourself reading code to build a theory before this command exists,
stop. That is the exact failure this skill prevents.

## Phase 2 — reproduce and minimise

Run the loop and watch it go red. Confirm:

- The failure is the one the **user** described, not a nearby different failure.
- It reproduces across runs (or at a debug-able rate).
- You captured the exact symptom for later verification.

Then shrink the repro to the smallest scenario that still goes red. Cut inputs,
callers, config, data and steps **one at a time**, re-running after each cut. Keep
only what is load-bearing. Done when removing any remaining element makes the
loop go green.

Do not proceed until you have reproduced **and** minimised.

## Phase 3 — hypotheses

Generate **3–5 ranked hypotheses** before testing any of them. A single
hypothesis anchors on the first plausible idea.

Each one must be falsifiable:

> If <X> is the cause, then <changing Y> will make the bug disappear, and
> <changing Z> will make it worse.

If you cannot state the prediction, it is a vibe. Discard or sharpen it.

Show the ranked list to the user before testing. They often re-rank it instantly
with domain knowledge, or know what has already been ruled out. Do not block on
it; proceed if the user is away.

## Phase 4 — instrument

Every probe maps to a specific prediction. **Change one variable at a time.**

1. Debugger or REPL inspection first. One breakpoint beats ten logs.
2. Targeted logs at the boundaries that distinguish hypotheses.
3. Never "log everything and grep".

Tag every debug log with a unique prefix, for example `[DEBUG-a4f2]`. Cleanup
becomes a single grep. Untagged logs survive; tagged logs die.

**Performance branch**: logs are usually wrong. Establish a baseline (timing
harness, profiler, query plan), then bisect. Measure first, fix second.

## Phase 5 — fix and lock it

Write the regression test **before** the fix, but only at a **correct seam**:
one that exercises the real bug pattern as it occurs at the call site. A test at
a seam too shallow gives false confidence.

If no correct seam exists, that is itself the finding: the architecture is
preventing the bug from being locked down. Note it and hand off to `chart` or
`spec` when it matters.

If a seam exists:

1. Turn the minimised repro into a failing test.
2. Watch it fail. If you forced the red, diff against a pristine copy to prove
   the mutation landed.
3. Apply the minimal fix.
4. Watch it pass.
5. Re-run the Phase 1 loop against the original scenario.

## Phase 6 — cleanup

Before declaring done:

- [ ] The original repro no longer reproduces.
- [ ] The regression test passes, or the missing seam is documented.
- [ ] All `[DEBUG-…]` instrumentation is removed.
- [ ] Throwaway prototypes are deleted or marked as debug material.
- [ ] The correct hypothesis is in the commit or PR message.

## Output

```
Root cause:
Evidence:
Regression test:
Fix:
Checks run:
Still unknown:
```

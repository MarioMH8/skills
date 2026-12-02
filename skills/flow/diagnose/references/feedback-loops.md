# Feedback loops

Build the loop before the theory. These are ordered by how directly they drive
the bug path.

1. **Failing test** at any seam that reaches the bug: unit, integration, e2e.
2. **Curl or HTTP script** against a running development server.
3. **CLI invocation** with a fixture input, diffing stdout against a known-good
   snapshot.
4. **Headless browser script** (Playwright, Puppeteer) that drives the UI and
   asserts on DOM, console or network.
5. **Replay a captured trace**: save a real request, payload or event log to
   disk and replay it through the code path in isolation.
6. **Throwaway harness**: a minimal subset of the system, one service with
   mocked dependencies, that exercises the bug path with one call.
7. **Property or fuzz loop**: run many random inputs and look for the failure
   mode.
8. **Bisection harness**: automate "boot at state X, check, repeat" so
   `git bisect run` can drive it.
9. **Differential loop**: run the same input through old and new versions, or
   two configs, and diff the outputs.
10. **Human-in-the-loop script**: last resort. If a human must click, drive them
    with a short script that captures the result and feeds it back.

## Tightening checklist

- [ ] One command, already run at least once, with redacted output.
- [ ] Red-capable: it asserts the user's exact symptom.
- [ ] Deterministic: same verdict every run, or a pinned high flake rate.
- [ ] Fast: seconds, not minutes.
- [ ] Agent-runnable: no unscripted human step.

## When the loop is impossible

Stop and say so. Ask for one of:

- Access to the environment that reproduces it.
- A redacted artefact: HAR file, log dump, core dump, screen recording with
  timestamps.
- Permission to add temporary instrumentation.

Do not move to hypotheses without a loop. A guess dressed as a diagnosis is
worse than an honest blocker.

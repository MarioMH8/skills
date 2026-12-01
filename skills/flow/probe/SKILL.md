---
name: probe
description: >
  Answer one design question with throwaway code, then keep the answer and drop
  the code. Use when a state model, a UI shape or a performance assumption
  cannot be settled on paper and a small runnable experiment will decide it.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: flow
---

# Probe

A probe is a question with a program attached. It is disposable by design: the
value is the answer, not the code.

## When to use

- A design decision depends on how something feels or behaves when run.
- Two state models are plausible and only one survives contact with real data.
- A performance claim needs a measurement, not an opinion.

Do not probe what the codebase already answers, and do not probe to avoid
writing the real implementation.

## Rules

1. **One question per probe.** Write it down before coding.
2. **Timebox it.** If the answer is not visible in a short session, the question
   is too big; split it.
3. **Throwaway code.** No tests, no abstractions, no production wiring.
4. **Never merge the probe.** Keep it on a branch or in a scratch directory and
   reference it from the ticket.
5. **Keep the answer.** A probe that produces no written conclusion was wasted.

## Steps

1. State the question and the decision it unblocks.
2. Build the smallest program that can answer it.
3. Run it against realistic inputs.
4. Write the answer, the evidence and the limits of the evidence.
5. Delete the probe or archive it on a branch; link it from the issue.

## Output

```
Question:
Answer:        yes | no | option A | option B
Evidence:      commands, numbers, screenshots
Recommendation:
Does not prove: what this experiment cannot tell us
```

The last line matters. A probe that overclaims is worse than no probe.

## Handoff

- The answer settles the design → `grill` or `spec`.
- The answer changes the approach → `chart`.
- The answer is a bug → `diagnose`.

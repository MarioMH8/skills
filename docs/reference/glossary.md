# Glossary

The words the library uses in a specific way. If a term is missing, the
repository's own glossary wins.

**ADR**: Architecture Decision Record. A short file in `docs/adr/` that records a
hard-to-reverse decision, its consequences and the alternatives. See
[artifacts](artifacts.md).

**Agent brief**: An issue comment that a fresh agent can pick up without the
triage conversation: problem, expected behaviour, acceptance criteria, pointers,
out of scope, test plan and verification.

**Epic path**: The slowest workflow, for work that spans sessions or packages:
`chart` → `spec` → `implement` per leaf. See [the three layers](../explanation/why-three-layers.md).

**Fast path**: The smallest workflow, for a bug with a known trigger:
`fix` → `review` → `commits`.

**Flow**: The layer that decides **when** and **in what order**. It starts with
`route`.

**Guardrail**: An automated check that catches a mechanical mistake: lint,
typecheck, test, filesystem check or CI job.

**Handoff**: A one-page document for **unfinished** work, written so the next
session or agent can continue. It lives in `docs/handoff/` and closes with the
task.

**Leaf**: The last level in the issue hierarchy that opens a pull request, task
or subtask. It carries `type:*` and `ready-for:*`.

**Mechanical mistake**: A fixed pattern a check can catch: syntax, a banned API,
an import shape, a file location. The fix is a check, not a standard.

**Meta**: The layer that decides **how work is recorded and shipped**: issues,
commits, pull requests, records, ADRs, glossaries and handoffs.

**Mother**: An Object Mother: a factory that builds valid test data with
sensible defaults and accepts overrides.

**Paper trail**: The chain from issue to record to commit to pull request. See
[the paper trail](../explanation/the-paper-trail.md).

**Retro**: A retrospective on the agent's environment, not the code. It turns
mistakes into checks or standards.

**Route**: The optional router. It reads the repository and picks the smallest
workflow that still satisfies its gates.

**Seam**: The public boundary where tests observe behaviour without reaching
inside the implementation.

**Spec**: The written outcome of a settled decision: problem, acceptance
criteria, issue hierarchy and dependencies.

**Stack**: The layer that decides **how the code is written**, following the
repository's conventions.

**Standard path**: The middle workflow, for a feature with acceptance criteria:
`grill` → `spec` → `implement` → `review` → `pr`.

**Judgement call**: A rule no check can enforce: cross-file consistency,
"matches the surrounding style". It belongs in `CODING_STANDARDS.md` and is
applied during review.

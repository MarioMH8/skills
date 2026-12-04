# Glossary

The words the library uses in a specific way. If a term is missing, the
repository's own glossary wins.

**ADR**: Architecture Decision Record. A short file in `docs/adr/` that records a
hard-to-reverse decision, its consequences and the alternatives. See
[artifacts](artifacts.md).

**Agent brief**: An issue comment that a fresh agent can pick up without the
triage conversation: problem, expected behaviour, acceptance criteria, pointers,
out of scope, test plan and verification.

**Breakdown**: The skill that cuts an approved epic or standalone user story into user stories, tasks and leaves with labels, dependencies and agent-ready bodies.

**Epic path**: The delivery workflow for an approved epic: `breakdown` → `deliver` per US. See [the three layers](../explanation/why-three-layers.md).

**Fast path**: The smallest workflow, for a bug with a known trigger:
`fix` → `commits` → `review` → `pr`.

**Flow**: The layer that decides **when** and **in what order**. The work item's
`kind` and `type` choose the entry point.

**Deliver**: The skill that implements one user story as a dependency-ordered stack of leaf pull requests.

**Guardrail**: An automated check that catches a mechanical mistake: lint,
typecheck, test, filesystem check or CI job.

**Handoff**: A one-page document for **unfinished** work, written so the next
session or agent can continue. It lives in `docs/handoff/` and closes with the
task.

**Leaf**: A task or subtask with no children; it carries `type:*` and
`ready-for:*`. Epics and user stories are containers even before they have
children.

**Mechanical mistake**: A fixed pattern a check can catch: syntax, a banned API,
an import shape, a file location. The fix is a check, not a standard.

**Meta**: The layer that decides **how work is recorded and shipped**: issues,
commits, pull requests, records, ADRs, glossaries and handoffs.

**Mother**: An Object Mother: a factory that builds valid test data with
sensible defaults and accepts overrides.

**Paper trail**: The chain from issue to record to commit to pull request. See
[the paper trail](../explanation/the-paper-trail.md).

**Repository preflight**: The shared read of the repository's gates, base branch, checks, labels and record location. It lives in
`context/references/repository-preflight.md`.

**Retro**: A retrospective on the agent's environment, not the code. It turns
mistakes into checks or standards.

**Root**: The issue `spec` creates: a task, user story or epic. Children come
from `breakdown`; a root task is already a leaf.

**Seam**: The public boundary where tests observe behaviour without reaching
inside the implementation.

**Spec**: The written outcome of a settled decision: problem, acceptance
criteria, one root issue and dependencies.

**Stack**: The layer that decides **how the code is written**, following the
repository's conventions.

**Standard path**: The middle workflow, for a feature with acceptance criteria:
`grill` → `spec` → `breakdown` → `deliver`.

**Judgement call**: A rule no check can enforce: cross-file consistency,
"matches the surrounding style". It belongs in `CODING_STANDARDS.md` and is
applied during review.

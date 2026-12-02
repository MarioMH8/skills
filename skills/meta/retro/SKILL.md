---
name: retro
description: >
  Run a retrospective on a session and propose improvements to the agent's
  environment, not the code. Use after a build, especially one that went
  sideways, when the same mistake repeats, or when the user asks what would make
  the next run better.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: meta
---

# Retro

A retro improves the environment the agent works in: navigation, checks,
standards, steering files and tooling. It does not review the code; `review`
does that.

## Steps

1. **Name the session.** Default to the current one. If the user points at
   another, read its transcript, not your memory of it.
2. **Read the primary sources.** Session log, diff, commands run, CI output,
   review comments. Quote the moment that shows the problem.
3. **Look for candidates** in the categories below. One finding per candidate.
4. **Classify** the mistake: mechanical or judgement. The classification decides
   where the fix goes.
5. **Present by severity**: finding, evidence, proposed change, expected effect.
6. **Apply only what the user approves.** A retro proposes; it does not rewrite
   the environment on its own.

## Where to look

- **Navigation**: did the agent spend a long time finding the right file? Is
  there a hidden dependency? A navigation pointer in `AGENTS.md` or a doc may be
  the fix.
- **Automated checks**: could a lint, typecheck, test or filesystem check have
  caught the mistake? Read the repo's existing `lint`, `check` and CI commands
  first. A check that exists but is unwired or silently broken is the finding.
  A repo with no guardrail at all is also a finding.
- **Coding standards**: did the reviewer miss a rule? Should a rule be added,
  removed or clarified? Mechanical violations become a deterministic check;
  judgement calls go to `CODING_STANDARDS.md`.
- **AGENTS.md**: is a steering instruction too large, duplicated or a no-op?
  Keep pointers, move detail to docs.
- **Tool economy**: did the agent make an expensive call that could be
  streamlined? Is a custom CLI or MCP token-inefficient?
- **Information access**: was a crucial fact unavailable? Tee dev server logs,
  add read-only access, or point at the source.
- **No-ops**: read the steering files and delete instructions that do not change
  behaviour.

## Mechanical vs judgement

| Kind | Examples | Fix |
| --- | --- | --- |
| Mechanical | Fixed syntax, banned API, import shape, file location | Linter rule, pre-commit hook or CI job |
| Judgement | Cross-file consistency, "matches the surrounding style" | `CODING_STANDARDS.md`, enforced by the reviewer |

Default to the check. A standard that a check could enforce is a standard that
will drift.

## Implementation vs review

The implementation agent carries the context pressure: exploration, code,
debugging. The review agent receives a diff and has room. Put coding standards
in the review stage, not in the implementation prompt.

## Output

```
Finding: <what went wrong>
Severity: high | medium | low
Evidence: <session moment, command, diff line>
Change: <pointer, check, rule or tool>
Expected effect: <what it prevents next time>
```

## Never

- Review the code; that is `review`.
- Add a standard that a check could enforce.
- Propose a check that already exists but is not wired; wire it instead.
- Propose a change without naming the evidence.
- Apply the change without approval.

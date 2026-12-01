---
name: grill
description: >
  Sharpen an idea, a plan or a design with a relentless interview before anyone
  writes a spec or code. Use when the request is vague, when the scope is
  unclear, when a decision is hard to reverse, or when the user asks to be
  challenged before building.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: flow
---

# Grill

Facts are the agent's job. Decisions are the user's job. The interview exists
to separate the two before a plan is written.

## When to use

- The idea is still a sentence.
- Two designs are plausible and nobody has chosen.
- The work touches a contract, data or a public API.
- The user says "grill me", "challenge this" or "what am I missing?".

Do not grill a bug with a known trigger (`diagnose`) or a ticket that is already
approved (`implement`).

## Rules

1. **One round at a time.** Ask at most three or four questions, then wait.
2. **Never ask what the code can answer.** Read the repository first.
3. **No solution before the problem is clear.** Resist proposing an
   implementation in round one.
4. **Use the project's words.** If `CONTEXT.md` exists, use its terms and flag
   the ones that conflict.
5. **Decisions are explicit.** End each round by restating what was decided and
   what is still open.

## Rounds

### Round 1 — problem and outcome

- Who has the problem, and what changes for them?
- How will we know it worked?
- What happens if we do nothing?

### Round 2 — constraints

- What is explicitly out of scope?
- Which compatibility promises are real: API, data, URLs, saved state?
- Is the decision easy or expensive to reverse?

### Round 3 — evidence

- What exists today: code, docs, tickets, prior attempts?
- What has already failed, and why?
- Which parts are assumptions that nobody has tested?

### Round 4 — decisions

Only the forks that change the design. For each one, state the options, the
trade-off and a recommendation. The user picks.

## Record as you go

If the repository has the files, write while the answers are fresh:

- `CONTEXT.md` — when a term is resolved, add it as
  `**Term**: definition` with an `_Avoid_:` line for the synonyms the project
  rejects.
- `docs/adr/NNNN-*.md` — when the decision is hard to reverse: context,
  decision, consequences, alternatives.
- No files? Keep the brief in the conversation. Do not create documentation the
  repository does not use.

## Exit criteria

The interview ends when every question that changes the design is either
answered or explicitly deferred. Then produce a brief:

```
Problem:
Outcome:
Constraints:
Out of scope:
Decisions:
Open questions:
Recommended speed: fast | standard | epic
```

## Handoff

- Standard feature → `spec`.
- Scope still unknown → `chart`.
- The answer needs running code → `probe`.
- The answer is small and clear → `fix` or `implement` directly.

## Never

- Ask ten questions in one message.
- Solve the problem in the interview.
- Pretend a decision was made when the user deferred it.
- Write production code.

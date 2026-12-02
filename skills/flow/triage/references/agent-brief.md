# Agent brief

A brief is durable: a fresh agent should be able to pick up the issue without
the triage conversation.

```markdown
## Brief

**Problem**: <what is wrong or missing>

**Expected**: <what should happen>

**Acceptance criteria**:

- [ ] <verifiable statement>
- [ ] <verifiable statement>

**Pointers**:

- `<file or module>` — <why it matters>
- `<doc or ADR>` — <the relevant rule>

**Out of scope**: <what not to touch>

**Test plan**: <how to prove it>

**Verification**: <what triage already confirmed, or "not reproduced">

**Blocked by**: <#issue, or "nothing">
```

Rules:

- Acceptance criteria are verifiable. "Works well" is not a criterion.
- Pointers are places to start, not a solution. Do not prescribe the
  implementation.
- Verification says what was actually run and seen. "Reproduced on `bun test
  path`" is evidence; "looks like a bug" is not.
- The brief is a comment on the issue, not a replacement for the issue body.
- Keep the reporter's facts; add yours under a separate heading.

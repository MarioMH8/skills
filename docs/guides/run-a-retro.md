# Run a retro

Use this after a session, especially one that went sideways, or when the same
mistake keeps repeating.

A retro improves the environment the agent works in. It does not review the
code; `review` does that.

## 1. Name the session

Default to the current one. If you point at another, read its transcript, not
your memory of it.

## 2. Read the primary sources

Session log, diff, commands run, CI output and review comments. Quote the moment
that shows the problem.

## 3. Look for candidates

| Category | Question |
| --- | --- |
| Navigation | Did the agent take too long to find the right file? Is there a hidden dependency? |
| Automated checks | Could a lint, typecheck, test or filesystem check have caught the mistake? |
| Coding standards | Did the reviewer miss a rule? Should a rule be added, removed or clarified? |
| `AGENTS.md` | Is a steering instruction too large, duplicated or a no-op? |
| Tool economy | Did the agent make an expensive call that could be streamlined? |
| Information access | Was a crucial fact unavailable? |
| No-ops | Which instructions do not change behaviour? |

For each candidate, name the evidence: the command, the diff line, the session
moment.

## 4. Classify the mistake

| Kind | Examples | Fix |
| --- | --- | --- |
| Mechanical | Fixed syntax, banned API, import shape, file location | Linter rule, pre-commit hook or CI job |
| Judgement | Cross-file consistency, "matches the surrounding style" | `CODING_STANDARDS.md`, enforced by the reviewer |

Default to the check. A standard that a check could enforce will drift.

## 5. Present by severity

```text
Finding: <what went wrong>
Severity: high | medium | low
Evidence: <session moment, command, diff line>
Change: <pointer, check, rule or tool>
Expected effect: <what it prevents next time>
```

## 6. Apply only what is approved

A retro proposes. It does not rewrite the environment on its own.

## Where the fix goes

- **Navigation pointer**: `AGENTS.md` or a doc.
- **Automated check**: the repo's existing lint, check or CI command. If the
  check exists but is unwired, wire it.
- **Judgement rule**: `CODING_STANDARDS.md`, read during review.
- **Procedure**: a skill, reached by a pointer.

## Done when

- [ ] Every finding has evidence.
- [ ] Every mechanical finding has a proposed check.
- [ ] Every judgement finding has a rule and an owner.
- [ ] The user has approved or rejected each proposal.
- [ ] What was applied is committed; what was rejected is not left implied.

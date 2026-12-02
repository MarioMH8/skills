# Hand off work

Use this when a task will outlive the current session, or when another agent or
person takes over mid-flight.

A finished task does not need a handoff. It needs a record: the issue, the PR
and `docs/content/`.

## Where it lives

```text
docs/handoff/<YYYY-MM-DD>-<slug>.md
```

The user decides whether it is committed:

- **Committed**: the handoff is part of the project record; keep it until the
  task closes.
- **Local only**: exclude `docs/handoff/` from git. Prefer `.git/info/exclude`
  for a personal exclusion; use `.gitignore` only when the repository should
  carry the rule.

Ask before editing either file. Never use `/tmp`: a next-day session will not
find it.

## What goes in it

One page:

```markdown
# Handoff: <task>

> Date: <YYYY-MM-DD>
> Issue: #<n>
> Branch: `<branch>`

## Objective
<One sentence.>

## State
- Done: <...>
- In flight: <...>
- Untouched: <...>

## Decisions
- <Decision> — <why>, <link to ADR or comment>.

## Dead ends
- <What was tried> — <why it failed>.

## Next actions
1. <Action> — `<command>`
2. <Action>
3. <Action>

## Files
- `<path>` — <why it matters>.

## Open questions
- <Question> — <owner>.

## Suggested skills
- `<skill>` — <why>.

## Do not
- <Trap or forbidden action>.
```

## Rules

- **One page.** If it is longer, the task is not ready for a handoff; the issue
  is missing a decision.
- **Link, do not duplicate.** Specs, ADRs, issues, commits and diffs are
  referenced by path or URL.
- **Paste the command**, not a description of the command.
- **Redact** secrets, tokens, private hosts and personal data.
- **State what is unknown.** Do not fill gaps with guesses.
- **Close it.** Update or delete the file when the task closes, or it becomes a
  lie.
- **Write for the next focus.** A handoff for debugging and a handoff for
  writing the PR are different documents.

## Example

> Objective: finish the Radix to Base UI migration for the dialog.
> State: the dialog and the menu are migrated; the popover is untouched.
> Dead end: `asChild` on the Base UI trigger lost the ref, so the wrapper uses
> `render` instead.
> Next: migrate the popover, run `bun test packages/ui`, then update the ADR.

## Done when

- [ ] The next three actions are concrete and ordered.
- [ ] Every command has a working directory.
- [ ] The links resolve.
- [ ] Nothing sensitive is in the file.
- [ ] The file has an owner and an expiry: the task that closes it.

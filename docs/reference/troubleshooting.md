# Troubleshooting

## The skill is not loaded

Check that it is installed where the agent scans:

```bash
npx skills add MarioMH8/skills --list
npx skills add MarioMH8/skills --skill breakdown --skill review
```

If it is installed, the description may not match the task. Load the skill
explicitly by name, or start with `breakdown` for an approved epic and `fix` for
a known bug.

## The work item type is unclear

The workflow follows the issue's `kind` and `type`. If the item is still fog, use
`chart`; if it is a new idea, use `grill` and then `spec`. Do not invent a router
or a fifth category.

## `deliver` stopped in the middle

Read the delivery comment. A blocked chain stops without stopping independent
chains. Fix the blocker or remove the dependency; then rerun `deliver`, which
resumes from the existing branches and PRs.

## The repository has no issue gate

Then do not invent one. `fix` and `implement` read `CONTRIBUTING.md` first. If
it does not require an approved issue, proceed without one. If it requires an
issue but has no approval label, open the issue and continue.

## `review` found too much

Classify before fixing:

- **Blocker**: wrong, unsafe or breaks an acceptance criterion. Fix it now.
- **Should fix**: real debt, not a merge blocker. Open a child issue.
- **Nit**: taste. Do not grow the diff for it.

A review that finds ten blockers usually means the ticket was too large or the
spec was vague. Stop and fix the ticket, not only the code.

## `implement` is blocked

Read the dependency, not the symptom. If the blocker is another ticket, work on
that one or pick an unblocked leaf. Do not remove the `blocked_by` link to make
the board look green.

## `fix` keeps growing

A fix that touches a public contract, a migration or several packages is not a
fast path. Stop, keep the reproduction and move to `grill` → `spec`.

## `handoff` is stale

Update it or delete it. A handoff that describes a state that no longer exists
is worse than no handoff. The rule is: when the task closes, the file closes.

## `docs:check` fails

- `missing page: docs/skills/<layer>/<name>.md`: add the page for an active
  skill.
- `broken link`: resolve the relative path from the file that contains it, not
  from the repository root.
- A link to a heading (`#section`) is not checked; a link to a file is.

## A skill contradicts the repository

The repository wins. `AGENTS.md`, `CONTRIBUTING.md`, the labels and the
`docs/agents/` guides take precedence over anything in this library. If the
contradiction is real, the skill is a candidate for a retro finding, not for a
silent override.

## The agent wants to merge or deploy

It must not. `pr` opens the pull request; the human reviews and merges. If an
agent claims it merged, check the repository, not the message.

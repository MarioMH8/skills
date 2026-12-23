---
name: commits
description: >
  Plan commits as reviewable work units with Conventional Commits and the
  repository's changeset rules. Use when splitting work before a commit, when a
  diff mixes unrelated changes, or when a PR grows past what one reviewer can
  hold.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.4"
  category: meta
---

# Commits

A commit is the smallest change a reviewer can understand, verify and revert on
its own.

## Work units

One commit = one behaviour or one deliverable, with the code, the test and the
documentation that explain it.

- `feat(auth): validate tokens at login`, not three commits for model, service
  and test.
- Reverting one commit must not remove unrelated work.
- A refactor and a behaviour change go in separate commits, even in the same PR.
- A formatting-only change is its own commit and says so.
- A fixture belongs to the first unit whose behaviour needs it; do not stage a
  fixture with an earlier unit.
- Behaviour docs belong with the behaviour. A `docs(...)` commit is for
  independent documentation or the issue record, not for describing a code
  commit that is already too large.

Do not use a `docs(...)` commit to compensate for a code commit that mixes
several behaviours. Split the code, not the paperwork.

A PR can contain several commits. "One commit per PR" is not a work-unit rule;
it usually means the leaf was not split.

## Before review

Review starts from committed work units. Commit the units before running
`review`; a review of uncommitted changes has no stable diff to cite. If the
review requires changes, commit them as follow-up work units and review again.
Do not amend a commit that has already been reviewed.

## Before staging

Inspect `git status` and the unstaged diff before editing or staging. Separate pre-existing user changes from the task: preserve them byte-for-byte, do not reset, overwrite, reformat, or stage them accidentally, and commit only the scoped work unless the user explicitly asks otherwise. A user's branch edits are intentional even if they differ from the task plan.

Answer these before `git add`:

1. How many work units are in this diff? More than one means split.
2. Does this commit contain code, tests, behaviour docs and the changeset for
   one unit? Mark missing pieces as N/A; do not defer them to a follow-up
   commit.
3. Does it approach ~400 changed lines? Split the PR before staging.
4. Is the changeset with the behaviour, not in a separate docs commit?

If the plan has more than one unit, a single commit for the whole diff fails the
audit. Stage and commit unit by unit; do not `git add .` and call the leaf done.

## Conventional Commits

```
<type>(<scope>)!: <description>

[body]

[footer]
```

| Type | Use |
| --- | --- |
| `feat` | New behaviour |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `refactor` | No behaviour change |
| `chore` | Maintenance, dependencies, tooling |
| `test` | Tests only |
| `style` | Formatting, no logic |
| `perf` | Performance |
| `build` | Build system |
| `ci` | CI configuration |
| `revert` | Revert |

Scope is optional and names the module or package. Breaking changes add `!` and
a `BREAKING CHANGE:` footer.

## Changesets

When the repository publishes packages and the change touches behaviour, add a
changeset:

```bash
bun changeset add
```

- Patch for a fix, minor for a feature, major for a breaking change.
- The changeset text is user-facing; write it for the changelog.
- A docs-only or CI-only change does not need one.
- Do not commit a changeset for a package that did not change.

## Staging

- Stage by hunk (`git add -p`), not by file, when a file mixes concerns.
- Check `git diff --staged` before committing: it is the review you get for
  free.
- Never commit a secret, a local path or a debug print.

## Message body

- Explain *why*, not *what*; the diff already says what.
- Link the issue when the commit closes it.
- Mention a follow-up issue if the commit leaves work behind.

## Size

Around 400 changed lines, a PR stops being reviewable in one pass. Split it
into chained PRs or stacked branches, each with its own issue and work units.
A large commit is not a shortcut; it is a review debt.

## Hooks

Husky runs lint-staged on commit and commitlint on the message. Run the same
commands before staging; do not bypass the hook with `--no-verify` unless the
hook is broken and you say why.

## Checklist

- [ ] One behaviour per commit.
- [ ] Work-unit plan exists and this commit matches one unit.
- [ ] One PR may contain several commits; a leaf is a PR, not a commit.
- [ ] Work units committed before review; review fixes are new units.
- [ ] Conventional message, correct type and scope.
- [ ] Test and docs in the same unit as the code.
- [ ] Fixtures travel with the unit that needs them.
- [ ] Changeset when package behaviour changed, in the behaviour commit.
- [ ] No unrelated formatting or dependency bump.
- [ ] `git diff --staged` reviewed before commit.

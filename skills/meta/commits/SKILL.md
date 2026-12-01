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
  version: "1.0"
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
- [ ] Conventional message, correct type and scope.
- [ ] Test and docs in the same unit as the code.
- [ ] Changeset when package behaviour changed.
- [ ] No unrelated formatting or dependency bump.
- [ ] `git diff --staged` reviewed before commit.

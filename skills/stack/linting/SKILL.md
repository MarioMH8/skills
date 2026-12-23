---
name: linting
description: >
  Keep @hexadrop/eslint-config green without fighting it: import order, tabs,
  sorted props, Astro class lists and the cache. Use when lint fails, before a
  commit, or when adding files that the existing rules have never seen.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.2"
  category: stack
---

# Linting

The linter is the repository's cheapest reviewer. Fix it early; do not negotiate
with it in the pull request.

## Commands

```bash
bun run lint        # eslint --cache
bun run lint:fix    # eslint --cache --fix
bun run lint:ci     # eslint --cache --cache-strategy content
```

`lint:staged` runs through Husky on commit in repositories that use it. Run
`lint:fix` before staging, not after the hook complains.

When changing a staged-file hook, verify its path-to-command selection with a
representative staged file and `bunx lint-staged --debug`; inspect the generated
task map rather than inferring behavior from the config alone. Debug mode still
executes the generated commands, so review them first and use an isolated
worktree if they can make external requests or other side effects.

## Rules that bite

- **Tabs**, not spaces, in `.ts`, `.tsx`, `.astro`, `.css` and config files.
- **Single quotes**, semicolons, trailing commas.
- **Import order**: builtin, external, internal aliases, relative; one group per
  block. The autofix sorts them; run it instead of moving lines by hand.
- **Sorted objects and JSX props** (`perfectionist/sort-objects`,
  `perfectionist/sort-jsx-props`). Alphabetical, so `aria-label` comes before
  `className`, and `href` before `title`.
- **`unicorn/no-await-expression-member`**: assign the awaited value first, then
  access the member.
- **`astro/prefer-object-class-list`**: `class:list={{ ... }}` instead of ternary
  strings; object keys stay sorted.
- **No floating promises** and no unused imports or variables.
- **`typescript/noStandaloneFunctions`** (opt-in): when the TypeScript config enables it, `no-restricted-syntax` flags top-level functions and module-level function/arrow bindings. Class methods pass; add overrides for React components/hooks, scripts, tests and framework handlers. See `typescript`.

## Fixing a failure

1. Read the rule name, not just the line.
2. Run `bun run lint:fix` on the changed files.
3. Fix the rest by hand; a disable comment is the last resort.
4. If a rule is genuinely wrong for the file, disable it on one line with a
   reason:

```ts
// eslint-disable-next-line no-relative-packages -- the package is local by design
```

Never disable a rule for a whole file to avoid one finding.

## Cache

The cache makes lint fast and can hide a stale result. If a file still fails
after a fix, delete the cache and rerun:

```bash
rm -rf .eslintcache
bun run lint
```

CI uses `--cache-strategy content` so the cache key follows the file content.

## Baseline noise

A repository may already have lint errors on the base branch. Record the
baseline before editing, then lint only the changed files and require zero
errors there. Do not report pre-existing failures as yours, and do not fix them
in an unrelated pull request.

## Never

- Commit with a known lint error because "CI will catch it".
- Reformat files you did not change.
- Add a rule exception without a reason.
- Claim lint passed when it was not run on the changed files.

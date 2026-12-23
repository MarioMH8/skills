# Migration checklist

Reference: `MarioMH8/pocket-forge`. Commands assume a clone and `gh` auth.

## 0. Read the target

```bash
cat AGENTS.md CONTRIBUTING.md README.md package.json 2>/dev/null
ls .github/workflows .husky 2>/dev/null
gh label list
gh repo view --json defaultBranchRef,hasDiscussions
```

## 1. GitFlow

```bash
git switch main && git pull
git switch -c develop && git push -u origin develop
gh repo edit --default-branch develop
```

Only if the repository builds software and the user agrees.

## 2. Husky + commitlint + lint-staged

```bash
bun add -d husky @commitlint/cli @commitlint/config-conventional lint-staged
bunx husky init
```

`.husky/pre-commit` → `bunx lint-staged`; `.husky/commit-msg` →
`bunx commitlint --edit "$1"`. Add `commitlint.config.ts` extending
`@commitlint/config-conventional`.

## 3. Package files

Every publishable `package.json` declares `files: ["dist"]`. Remove per-package
`.npmignore` when `files` exists.

```bash
npm pack --dry-run
```

It must list only `dist`, `package.json`, `README.md` and `LICENSE`.

## 4. tsdown

- `tsup.config.ts` → `tsdown.config.ts`.
- `entry`, `dts`, `format: ['esm']`, `sourcemap`.
- Replace `external` with `deps: { neverBundle: [...] }`.
- `prepublishOnly` runs `tsdown`.

## 5. ESM exports

- Remove `typesVersions`.
- `exports` points at `./dist/*.mjs` and `./dist/*.d.mts`.
- Remove top-level `main`/`types` when `exports` covers them.
- `type: "module"`.

## 6. Typecheck

```json
{ "exclude": ["**/dist", "**/node_modules"] }
```

## 7. Workflows

Copy the set from `hexadrop/github-workflows`:

`ci`, `release`, `release-prepare`, `pr-validate`, `pr-labeler`,
`sync-to-develop`, `pr-renovate-changesets`.

Keep the repository's deploy workflow. Align triggers with the branch model.

## 8. ESLint cache

- `lint`: `eslint --cache`
- `lint:fix`: `eslint --cache --fix`
- `lint:ci`: `eslint --cache --cache-strategy content`
- `.eslintcache` in `.gitignore`.

## 9. Labels

Minimum set:

`kind:epic`, `kind:user-story`, `kind:task`, `kind:subtask`,
`status:approved`, `status:blocked`, `status:in-progress`,
`status:needs-review`, `status:wont-fix`, `status:needs-info`,
`type:bug`, `type:feature`, `type:refactor`, `type:chore`, `type:docs`,
`type:breaking-change`, `priority:critical`, `priority:high`,
`priority:medium`, `priority:low`, `ready-for:agent`, `ready-for:human`,
`dependencies`, `renovate`.

## 10. Rulesets

Read the repository's current ruleset and branch protection through the forge
UI or API. Compare effective policy with the canonical reference, but validate
branch refs, required-check contexts, bypass actors, and enforcement for this
repository rather than copying blindly. Establish and run required checks first;
activate and read back the replacement ruleset before removing classic branch
protection. Inspect open PRs for newly blocked reviews or unsigned commits.

## 11. CONTRIBUTING

Adapt the reference: issue-first flow, commands, workflow table, merge methods,
release process. Replace URLs and package names.

## 12. AGENTS guides

Root `AGENTS.md` plus `docs/agents/`. Use the `agents` skill. Add
`docs/agents/issue-tracker.md`, `triage-labels.md` and `domain.md` when the
repository adopts the hierarchy and the domain docs.

## 13. Finish

- Push the branch; open a PR.
- List skipped steps and why.
- Run the new checks once before requiring them.

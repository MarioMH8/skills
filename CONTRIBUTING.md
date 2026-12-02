# Contributing

This repository is a portable skill library. Contributions are welcome when
they keep the contract in [AGENTS.md](AGENTS.md) intact.

## Adding or changing a skill

1. Open an issue describing the decision the skill encodes and why the current
   library does not cover it.
2. Add the entry to `manifest.json` (`status: planned`).
3. Create `skills/<category>/<name>/SKILL.md` and set the manifest entry to
   `status: active`.
4. Add `docs/skills/<category>/<name>.md` so the catalogue stays complete.
5. Run `bun run validate` and `bun run docs:check`.
6. Open a pull request with the validation output.

## Commit convention

Conventional Commits, one deliverable unit per commit:

```
feat(flow): add the fast path for small bugs
fix(stack): correct the tailwind variant example
docs: record the provenance of the design skill
```

Types: `feat`, `fix`, `docs`, `refactor`, `chore`, `style`, `perf`, `test`,
`build`, `ci`, `revert`. Add `!` and a `BREAKING CHANGE:` footer for breaking
changes.

## Pull requests

- One skill or one contract change per pull request.
- State what you validated and paste the command output.
- Keep third-party inspiration in `THANKS.md`, never copied text.

## Roadmap

- Replace `radix` with `base-ui` when the first repository migrates.
- Adopt the issue hierarchy in repositories that still use flat issues.

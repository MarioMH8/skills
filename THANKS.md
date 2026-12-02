# Thanks

Most of this library is written from scratch. Where a skill takes an idea from
someone else's work, the table below records the source and the original skill.
`grill` is a close adaptation of MIT-licensed text; the original notice is in
`LICENSES/mattpocock-skills-MIT.txt`.

## Adapted skills

| Skill | Source | Original |
| --- | --- | --- |
| `route` | `mattpocock/skills` | `ask-matt` |
| `grill` | `mattpocock/skills` | `grilling`, `grill-me`, `grill-with-docs` |
| `spec` | `mattpocock/skills` | `to-spec`, `to-tickets` |
| `implement` | `mattpocock/skills` | `implement` |
| `diagnose` | `mattpocock/skills`; `obra/superpowers` (via Hermes) | `diagnosing-bugs`; `systematic-debugging` |
| `review` | `mattpocock/skills`; `obra/superpowers` (via Hermes) | `code-review`; `requesting-code-review` |
| `triage` | `mattpocock/skills` | `triage` |
| `chart` | `mattpocock/skills` | `wayfinder` |
| `probe` | `mattpocock/skills`; `gsd-build/get-shit-done` (via Hermes) | `prototype`; `spike` |
| `wait-what` | `mattpocock/skills` | `wait-what` |
| `context` | `mattpocock/skills` | `domain-modeling` |
| `testing` | `mattpocock/skills` | `tdd` |
| `commits` | `gentleman-programming/gentle-ai` | `work-unit-commits` |
| `pr` | `gentleman-programming/gentle-ai`; `mattpocock/skills`; `humanlayer/skills` (via Matt) | `gentle-ai-chained-pr`, `comment-writer`; `pr`; `show-me` |
| `design` | `leonxlnx/taste-skill`; `pbakaus/impeccable`; `petergyang/no-ai-slop`; `miqdadbadjuber/anti-slop` | `design-taste-frontend`, `high-end-visual-design`, `redesign-existing-projects`, `brandkit`; `impeccable`; `no-ai-slop`; `antislop-code` |
| `skills` | `anthropics/skills`; `mattpocock/skills` | `skill-creator`; `writing-for-agents` |
| `research` | `mattpocock/skills` | `research` |
| `codebase-design` | `mattpocock/skills` | `codebase-design` |
| `retro` | `mattpocock/skills` | `retro` |
| `handoff` | `mattpocock/skills` | `handoff` |
| `simplify` | `anthropics/claude-code` (via Hermes) | `simplify` |
| `humanizer` | `blader/humanizer`; `op7418/humanizer-zh` | `humanizer`; `humanizer-zh` |

`grill` is the closest adaptation: its design-tree mechanics, round format and
frontier rule follow `mattpocock/skills`' `grilling` almost verbatim.

Everything not listed is original: `typescript`, `hexagonal`, `react`, `radix`,
`tailwind`, `a11y`, `astro`, `linting`, `agents`, `migrate` and `fix`.

## Indirect sources

Some Hermes bundled skills that this library replaces were themselves adapted:

- **obra/superpowers** — `systematic-debugging`, `requesting-code-review` and
  `test-driven-development`.
- **gsd-build/get-shit-done** — `spike`.
- **Claude Code `/simplify`** — `simplify-code`.
- **hardikpandya/stop-slop** — concision and editing checks referenced by
  `op7418/humanizer-zh`.

They are recorded because the replacement inherits the idea, not the text.

## Tooling

- **vercel-labs/skills** — the open `SKILL.md` discovery contract that makes
  `npx skills add` work with this repository.

## License status

The `license` field in `sources.json` is `not verified` until the upstream
LICENSE file has been read. `mattpocock/skills` is MIT; its notice is reproduced
in `LICENSES/mattpocock-skills-MIT.txt`.

<div align="center">

# skills

**Agent skills for planning, building and shipping software.**

[![ci](https://github.com/MarioMH8/skills/actions/workflows/ci.yml/badge.svg)](https://github.com/MarioMH8/skills/actions/workflows/ci.yml)
[![license](https://img.shields.io/badge/license-Apache--2.0-2f81f7.svg)](LICENSE)
[![skills](https://img.shields.io/badge/skills-26-6e7781.svg)](manifest.json)
[![npx skills](https://img.shields.io/badge/npx-skills-8957e5.svg)](https://skills.sh)

</div>

Three layers, one router, three speeds. Every skill is a directory with a
`SKILL.md`; every workflow leaves a paper trail in the repository it touches.

```mermaid
flowchart TD
  T([task]) --> R{route}
  R -->|"small bug"| F[fix]
  R -->|"feature"| G[grill]
  R -->|"multi-session"| C[chart]
  F --> V[review]
  G --> S[spec] --> I[implement] --> V
  C --> S
  V --> M[commits] --> P[pr]
```

## The three layers

| Layer | Question | Skills |
| --- | --- | --- |
| `flow` | When, and in what order? | `route` `grill` `spec` `implement` `fix` `diagnose` `review` `triage` `chart` `probe` |
| `stack` | How is the code written? | `typescript` `testing` `hexagonal` `react` `radix` `tailwind` `a11y` `astro` `design` |
| `meta` | How is the work recorded and delivered? | `agents` `context` `commits` `pr` `migrate` `skills` `wait-what` |

`route` is the only router. It reads the repository first — `AGENTS.md`,
`CONTRIBUTING.md`, labels, `CONTEXT-MAP.md`, `package.json` — and picks the
smallest path that still satisfies that repository's gates. It is optional: any
skill can be invoked on its own.

## The three speeds

| Speed | When | Path |
| --- | --- | --- |
| **Fast** | One production file, no contract change | `fix` → `review` → `commits` |
| **Standard** | A feature with verifiable acceptance criteria | `grill` → `spec` → `implement` → `review` → `pr` |
| **Epic** | Multi-session, multi-package, or an open design question | `chart` → `spec` → `implement` per leaf → `docs/content` per task |

A bug always gets an issue. The fast path skips planning and the ticket
hierarchy; it never skips the issue a repository requires. `fix` reads the
repository's own rules first. Where no gate exists, it opens a `type:bug` issue
before touching code.

When `review` finds a real deficit, the finding becomes an issue under the
parent ticket and the loop continues. `implement` and `fix` close through
`commits`, so every change follows the same commit and changeset rules.

## The paper trail

```
epic            kind:epic
└── user story  kind:user-story
    └── task    kind:task       type:* + ready-for:*
        └── subtask  kind:subtask  type:* + ready-for:*
```

The last level that opens a pull request carries `type:*` and `ready-for:*`,
whether that is a task or a subtask. Dependencies use GitHub's native
`blocked_by`; where unavailable, the child body starts with `Blocked by: #N`.

Standard and epic changes leave `docs/content/<issue>-<slug>.md` in the
repository they change: scope, decisions, fixture, results, acceptance criteria
and references. A fast-path change writes one only when it made a decision worth
keeping.

## Precedence

1. The repository's `AGENTS.md`, `CONTRIBUTING.md` and `docs/agents/` win.
2. `stack` wins on how code is written.
3. `flow` wins on the order of work.
4. `meta` wins on how work is documented and delivered.

## Install

```bash
# List what this repository publishes
npx skills add MarioMH8/skills --list

# Project scope
npx skills add MarioMH8/skills --skill route --skill grill --skill implement

# Global scope
npx skills add MarioMH8/skills -g --all
```

The CLI discovers every `SKILL.md` up to three levels under `skills/`, which is
why the layer directories are part of the layout. Any agent that reads
`SKILL.md` files can also load a skill directory directly.

Details and scope rules: [docs/install.md](docs/install.md).

## Status

The whole `flow` layer is implemented: `route`, `grill`, `spec`, `implement`,
`fix`, `diagnose`, `review`, `triage`, `chart` and `probe`. The `stack` and
`meta` layers are declared in [`manifest.json`](manifest.json) and land next.

`node scripts/validate.ts` checks the contract: frontmatter, category/name
match, references, harness-neutral vocabulary and secrets. It runs in CI.

## Roadmap

- Replace `radix` with `base-ui` when the first repository migrates.
- Adopt the issue hierarchy in repositories that still use flat issues.

## Contributing

Read [AGENTS.md](AGENTS.md) for the skill contract and
[CONTRIBUTING.md](CONTRIBUTING.md) for the change flow.

## License

Apache-2.0. Inspiration and provenance live in [THANKS.md](THANKS.md) and
[`sources.json`](sources.json); no third-party text is copied verbatim.

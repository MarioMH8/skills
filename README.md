# MarioMH skills

Portable agent skills for my workflow, stack and repository conventions. One
source of truth for the laptop (OpenCode, Copilot and any other agent that reads
`SKILL.md`) and for Hermes.

## Layout

```
skills/
├── flow/    the process: route, sharpen, spec, implement, fix, diagnose,
│            review, triage, chart, probe
├── stack/   how code is written: typescript, testing, hexagonal, react,
│            radix, tailwind, a11y, astro, design
└── meta/    how work is documented and delivered: agents, context, commits,
             pr, migrate, skills, rephrase
```

Categories are two levels under `skills/`, which keeps `npx skills` discovery
working (it walks up to three levels). `manifest.json` is the source of truth
for what exists, whether it is core, and what it replaces.

## Install

Not run from this repository. Consumers install skills with the open CLI:

```bash
# Browse what this repository publishes
npx skills add MarioMH8/skills --list

# Install the core flow into a project
npx skills add MarioMH8/skills --skill route --skill implement --skill review

# Install globally for one agent
npx skills add MarioMH8/skills -g -a opencode
```

Hermes reads the same `SKILL.md` files; its installer is documented in
[`docs/install.md`](docs/install.md) and is not part of this phase.

## The flow

Three speeds, one router. `route` is optional: any skill can be invoked
directly, but `route` decides when a task needs the full process.

| Speed | When | Path |
| --- | --- | --- |
| Fast | Small bug, one production file, no contract change | `fix`: issue → repro → test → fix → `review` → `commits` |
| Standard | Feature with verifiable acceptance criteria, one session | `sharpen` → `spec` → `implement` → `review` → `pr` |
| Epic | Multi-session, multi-package or open design decisions | `chart` → `spec` → `implement` per leaf → `docs/content` per task |

**A bug always has an issue.** The fast path skips the spec and the ticket
hierarchy; it never skips the issue the repository requires. `fix` reads the
repository's `CONTRIBUTING.md` and `docs/agents/` first and follows whatever
gate that repo defines; where no gate exists, it opens a `type:bug` issue before
touching code.

**Review feeds back into the hierarchy.** When `implement` or `fix` finishes a
change and `review` finds a real deficit, the finding becomes an issue attached
to the parent ticket (or to the change's own issue when there is no parent), and
the loop continues until the deficit is closed. Both skills close by using
`commits`, so every change follows the same commit and changeset rules.

### Issue hierarchy

```
epic            kind:epic
└── user story  kind:user-story
    └── task    kind:task      type:* + ready-for:*
        └── subtask  kind:subtask  type:* + ready-for:*
```

The **last level that opens a pull request** carries `type:*` and
`ready-for:*`, whether that is a task or a subtask. Epics and user stories
carry `kind:*`, `status:*` and `priority:*` only. Dependencies use GitHub's
native `blocked_by`; where they are unavailable, the child body starts with
`Blocked by: #N`.

### Implementation record

Every standard or epic change leaves `docs/content/<issue>-<slug>.md` in the
repository it changes, with scope, decisions, fixture, results, acceptance
criteria and references. A fast path change writes one only when it made a
decision worth preserving.

## Precedence

1. The repository's own `AGENTS.md`, `CONTRIBUTING.md` and `docs/agents/` win.
2. `stack` wins on how code is written.
3. `flow` wins on the order of work.
4. `meta` wins on how work is documented and delivered.

## Status

Phase 1: scaffold. Every skill is declared in `manifest.json` with
`status: planned`; none is implemented yet. `bun run validate` enforces the
contract as skills land.

## Roadmap

- Replace the `radix` skill with `base-ui` once the migration starts. Tracked
  as a repository issue; the current skill documents Radix, not Base UI.
- Adopt the hierarchy above in repositories that still use flat issues.
- Add `docs/install.md` when the Hermes and laptop installers are designed.

## License

Apache-2.0. See [LICENSE](LICENSE). Inspiration and provenance are recorded in
[THANKS.md](THANKS.md) and `sources.json`; no third-party text is copied
verbatim.

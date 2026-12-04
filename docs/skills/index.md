# All skills

Thirty-five skills, three layers. Each page follows the same shape: what it
promises, when to use it, what it needs, what it leaves behind and one example.
The `SKILL.md` remains the operational instruction; these pages are for the
person choosing the skill.

## By layer

### flow — when, and in what order

| Skill | One line |
| --- | --- |
| [`grill`](flow/grill.md) | Interviews you until the decision tree is resolved. |
| [`spec`](flow/spec.md) | Turns a settled idea into a spec and a top-level issue. |
| [`breakdown`](flow/breakdown.md) | Cuts an approved epic or user story into executable issues. |
| [`deliver`](flow/deliver.md) | Implements one user story as a dependency-ordered stack. |
| [`implement`](flow/implement.md) | Implements one approved leaf ticket with TDD and a record. |
| [`fix`](flow/fix.md) | Fast path for a small bug with a known trigger. |
| [`diagnose`](flow/diagnose.md) | Finds the root cause from a tight feedback loop. |
| [`review`](flow/review.md) | Reviews a diff against standards and the ticket spec. |
| [`triage`](flow/triage.md) | Moves incoming issues and PRs through a state machine. |
| [`chart`](flow/chart.md) | Maps a large, foggy effort as decision tickets. |
| [`probe`](flow/probe.md) | Answers one design question with throwaway code. |
| [`research`](flow/research.md) | Investigates a question against primary sources. |
| [`simplify`](flow/simplify.md) | Removes complexity from a recent diff without changing behaviour. |

### stack — how the code is written

| Skill | One line |
| --- | --- |
| [`typescript`](stack/typescript.md) | Strict TypeScript: const types, flat interfaces, no `any`. |
| [`testing`](stack/testing.md) | Bun tests at agreed seams, with mothers and mocks. |
| [`hexagonal`](stack/hexagonal.md) | Domain, application and infrastructure with explicit ports. |
| [`codebase-design`](stack/codebase-design.md) | Vocabulary for deep modules, interfaces and seams. |
| [`react`](stack/react.md) | React 19 with the compiler and `ref` as a prop. |
| [`radix`](stack/radix.md) | Accessible Radix wrappers with `asChild` and `data-state`. |
| [`tailwind`](stack/tailwind.md) | Tailwind 4 with semantic tokens and CVA variants. |
| [`a11y`](stack/a11y.md) | WCAG 2.2 AA for keyboard, focus, forms and dialogs. |
| [`astro`](stack/astro.md) | Content collections, layouts, islands and images. |
| [`design`](stack/design.md) | A visual direction before decoration, with anti-slop rules. |
| [`linting`](stack/linting.md) | Keeps `@hexadrop/eslint-config` green. |

### meta — how work is recorded and shipped

| Skill | One line |
| --- | --- |
| [`agents`](meta/agents.md) | Progressive-disclosure `AGENTS.md` guides. |
| [`context`](meta/context.md) | Glossaries, ADRs and implementation records. |
| [`commits`](meta/commits.md) | Reviewable work units and Conventional Commits. |
| [`pr`](meta/pr.md) | Pull requests with a work-unit body, verification and merge danger. |
| [`handoff`](meta/handoff.md) | A one-page baton for the next session or agent. |
| [`retro`](meta/retro.md) | Improves the agent's environment after a session. |
| [`humanizer`](meta/humanizer.md) | Removes AI-sounding prose without changing meaning. |
| [`migrate`](meta/migrate.md) | Moves a repository to the current conventions. |
| [`skill-distribution`](meta/skill-distribution.md) | Installs the library into agent runtimes. |
| [`skills`](meta/skills.md) | Creates, edits and audits skills. |
| [`wait-what`](meta/wait-what.md) | Re-pitches a message that did not land. |

## By task

| I need to... | Skills |
| --- | --- |
| Fix a bug with a known trigger | `fix` → `commits` → `review` |
| Investigate a bug with no clear cause | `diagnose` → `fix` → `commits` → `review` |
| Turn an idea into a plan | `research` → `grill` → `spec` |
| Cut an approved epic or standalone user story into executable issues | `breakdown` |
| Deliver one user story as a stack | `deliver` → `review` → `pr` |
| Map work that is too big for one session | `chart` → `spec` |
| Implement an approved ticket | `implement` → `commits` → `review` → `pr` |
| Triage an issue or PR I did not create | `triage` |
| Choose a workflow | the issue's `kind` and `type` |
| Decide where a seam goes | `codebase-design` → `testing` |
| Write a test | `testing` |
| Open a pull request | `commits` → `pr` |
| Hand off unfinished work | `handoff` |
| Improve the next session | `retro` |
| Rewrite a draft that sounds generic | `humanizer` |
| Create or fix a skill | `skills` |
| Install the library elsewhere | `skill-distribution` |

## How to read a skill page

1. **When to use / When not to**: the decision.
2. **What it needs / produces**: the contract with the rest of the workflow.
3. **How it works**: the shape, not every step.
4. **Example**: one concrete case.
5. **Related**: the next or sibling skill.
6. **Source**: the `SKILL.md` the agent actually loads.

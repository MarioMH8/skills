---
name: skills
description: >
  Create, edit and audit agent skills that stay small, portable and easy to
  route. Use when a new skill is needed, when an existing one has grown or
  drifted, or when several skills overlap and one should absorb another.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.1"
  category: meta
---

# Skills

A skill is a procedure the agent runs, not a document it reads. Write the
smallest text that changes behaviour.

## Create or extend

Create a skill when the task class recurs and the procedure is not obvious.
Extend an existing skill when the new case is a branch of the same decision.

One skill per decision. If two skills are always invoked together, merge them.
If a skill only exists for one incident, it is a note, not a skill.

## Contract

- One directory: `skills/<category>/<name>/SKILL.md`.
- `name` matches the directory.
- `description` says what it does and when to use it, in third person.
- `license: Apache-2.0`, `metadata.author`, `metadata.version`,
  `metadata.category`.
- Target 200 lines; 400 is the hard limit. Detail goes in `references/`.
- No harness-specific commands, no local paths, no secrets.

## Shape

1. **When to use** — the trigger, and when not to.
2. **Steps** — ordered, each with a completion criterion.
3. **Decision points** — the branches that change the path.
4. **Gates** — what must be true before the next step.
5. **Handoff** — which skill continues.
6. **Never** — the hard guardrails.

A skill that is all reference and no steps is a document. A skill that is all
steps and no rules is a checklist. Most useful skills mix both.

## Writing for agents

- **Pointer**: the description is the trigger. Front-load the leading word; one
  trigger per branch; cut identity the body already carries.
- **Two loads**: always-loaded text costs context on every turn; material behind
  a pointer costs only the pointer. Disclose what only some branches need.
- **Hierarchy**: in-file step, in-file reference, disclosed reference. Push down
  when the top bloats; do not hide what every branch needs.
- **Leading words**: one compact word the model already knows, repeated as a
  token, anchors a behaviour. Prefer an existing word over a coined one.
- **Pruning**: one meaning in one place; delete a no-op sentence entirely; cut a
  line that no longer bears on the task.
- **Negation**: state the target behaviour. A prohibition drags the forbidden
  behaviour into context.

More: [writing-for-agents.md](references/writing-for-agents.md).
Skill-specific mechanics: [skill-mechanics.md](references/skill-mechanics.md).

## Editing an existing skill

1. Read the whole skill and its references.
2. Check for overlap with a neighbouring skill before adding a section.
3. Trace the repository's maintained mirrors and generated surfaces (catalog,
   docs, provenance, manifest); update the source and every required counterpart
   in the same change. Keep references portable across install layouts: link
   within the same skill relatively, but refer to another skill by its name and
   its own reference path; category directories may be flattened on install.
   Ensure validation catches relative links that escape a skill directory.
4. Run the repository's own schema, docs/link and type/build checks that apply;
   a single skill validator does not prove its published docs are consistent.
5. Keep the diff honest: a rename updates every pointer.

## Auditing

- Exact duplicates: same text or same hash.
- Functional alternatives: same trigger, different wording.
- Complements: different triggers, shared vocabulary.
- Orphans: declared but unused, or used but undeclared.

An audit produces decisions, not a rewrite.

## Never

- A skill named after an incident or a session.
- A skill that restates the environment (`package.json`, folder tree).
- A second skill for a branch of an existing one.
- A description that lists features instead of triggers.
- A change that edits a skill without updating the manifest.

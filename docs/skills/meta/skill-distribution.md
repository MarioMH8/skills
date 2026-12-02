# skill-distribution

Distributes the canonical skill library into agent runtimes with a pinned CLI and verified installs.

## When to use

- Provisioning a new machine or agent.
- Repairing an installed copy.

## When not to

- You are editing a skill; edit the canonical repository first.

## What it needs

- The canonical repository, the target runtimes and a pinned CLI version.

## What it produces

- Installed skills and a lock file per consumer.
- A verification that the installed copy matches the source.

## How it works

1. Pin the CLI version.
2. Choose the targets and scope.
3. Install and record the lock.
4. Verify the installed skill count and content.

## Example

`bunx skills@X.Y.Z add MarioMH8/skills -g` installs the library globally and writes the consumer lock.

## Related skills

- [`skills`](skills.md) — Creates, edits and audits agent skills that stay small, portable and easy to route.

## Source

[`SKILL.md`](../../../skills/meta/skill-distribution/SKILL.md)

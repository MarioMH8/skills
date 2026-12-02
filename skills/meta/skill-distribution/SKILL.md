---
name: skill-distribution
description: "Distribute a canonical skill library into agent runtimes with a pinned CLI, explicit targets and verified installs. Use when provisioning or repairing an installed skill set."
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: meta
---

# Skill distribution

Use this workflow to provision a maintained skill repository into one or more agent runtimes. For CLI-specific ownership and verification details, read [distribution](references/distribution.md).

## Steps

1. Confirm the canonical source, selected skills, pinned installer version, and supported agent identifiers.
2. Check the install CLI's own discovery/help for source validity, agent IDs, install locations, home overrides, and ownership of links and lock files.
3. Make one system authoritative: pin the source and CLI, pass agent targets explicitly, and avoid a second vendored copy or hand-maintained links when the CLI owns them.
4. Verify source discovery, command construction, and real installation as separate checks. Use an isolated disposable profile or machine for integration; inspect installed content, provenance, links, and repeat-run behavior.
5. Retire old copies only after the new path is verified. Review the staged diff and report exactly which checks ran and which did not.

## Gates

- A stub executable proves argument construction only, not installation.
- Do not rely on an undocumented home override; a global CLI may resolve the actual user home independently.
- Finish only after the install targets and provenance match the intended source and agents.

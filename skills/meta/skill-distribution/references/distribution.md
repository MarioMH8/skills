# Distribution reference

What an install CLI owns, and how to verify it without trusting its summary.
Written against `skills` (Vercel Labs), but the shapes repeat across tools.

## What the CLI owns

- **One canonical copy per scope.** Global: `~/.agents/skills/<name>` with the
  record in `~/.agents/.skill-lock.json`. Project: `.agents/skills/` with
  `skills-lock.json` in the repository.
- **The agent links.** By default each agent's skills directory gets a symlink
  to the canonical entry. `--copy` writes independent copies instead, for agents
  that do not follow symlinks.
- **One universal mode.** An agent whose skills directory *is* `.agents/skills`
  reads the canonical directly. When every selected target is universal, the CLI
  switches to copy mode, writes the canonical and creates no per-agent links.
  That is the correct result, not a missing step.
- **Discovery.** Every `SKILL.md` up to three levels under `skills/` is a skill,
  so `skills/<layer>/<name>/SKILL.md` installs without changes.
- **Update.** `update -g -y` walks the lock: it refreshes what is already
  installed and never discovers anything new. A skill added upstream arrives
  through `add` again — re-run the installer, not the update — and `add` skips
  whatever the lock already tracks. A skill deleted upstream stays installed
  until it is removed by name.

## Pinning and targets

- Pin the installer version in whatever invokes it (`skills@X.Y.Z`), not
  `@latest`: an install script must produce the same layout next month.
- Pass agents explicitly (`-a <id>`). `--all` and `-a '*'` install to every
  agent the CLI supports, including ones the machine does not have.
- Check the ids against the CLI's own `docs/agents.md` before trusting a table
  copied into a README.
- Keep the source, the version and the target list as environment overrides in
  one script, so the installer has a single owner.

## Verification, in this order

1. **Catalog.** `add <owner>/<repo> --list` prints the skill names the CLI
   discovers. Compare the count and the names with the manifest.
2. **Command construction.** Run the installer with a stub binary first on
   `PATH` and print its arguments. This proves quoting, arrays and overrides.
   It proves nothing about installation.
3. **Real installation.** Run it and read the whole output. Every skill prints
   its destination; an agent that does not appear is a skipped target.
4. **Disk.** Count the canonical directories, then `readlink` one link per
   agent. A list command that reads the lock can report agents and skills that
   were never written.
5. **Repeat run.** Run the installer twice. The second run must change nothing
   and must not duplicate entries.

## Traps

- **`HOME` does not isolate.** The CLI resolves the real user's home
  (`getpwuid`), not the environment variable. A probe with `HOME=/tmp` writes
  into your own home and into every agent directory it finds. Use another
  machine, another user, or a container for integration tests.
- **The lock is intent, not state.** It records the agents that were requested.
  A skill listed there can be absent from disk, and an agent listed for it can
  have no link at all.
- **`remove` is loud but imprecise.** Removing from a universal agent targets the
  shared directory, so back up the lock and re-run the install if the canonical
  count drops.
- **Nothing prunes old agents.** Dropping an agent id leaves its directory
  behind, with links into the canonical. Remove those directories by hand after
  verifying the new target works.
- **`--force` rewrites the canonical.** Use it when a link is missing or the
  lock and the disk disagree; not as a general repair.

## Inside a dotfiles repository

- The dotfiles repository runs the installer; it does not vendor the catalog and
  does not carry a second lock file.
- Do not declare the agent links in the dotfiles manager (dotbot, chezmoi,
  stow). Two owners for the same path means one silently wins.
- Order the steps so the dotfiles manager cleans stale links first, then the CLI
  recreates them.
- Retiring a vendored copy and adopting the CLI are one change: delete the old
  tree and its lock in the same commit that adds the installer.

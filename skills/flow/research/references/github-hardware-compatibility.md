# GitHub research for hardware compatibility

Use this workflow when a user asks what projects support a particular device, board, or product.

## 1. Resolve the exact hardware

- Start with the product's manufacturer documentation and the listing, photos, or identifiers the user supplied. Compare the model number, MCU/SoC, memory, display size and resolution, display/touch controllers, and distinctive peripherals.
- Treat marketplace titles and feature lists as claims, not ground truth. If details conflict, identify which source owns each fact and state the mismatch instead of silently selecting one version.
- Distinguish revisions and near-identical boards by their MCU and pin/peripheral configuration. Similar names, enclosure, screen, or marketing copy do not establish firmware compatibility.

## 2. Search broadly, then verify each candidate

- Search GitHub for the exact board identifier and aliases first, then the chip and product family. Use both repository and code search, for example `gh search repos 'EXACT_MODEL' --limit 30 --json fullName,description,stargazersCount,updatedAt` and `gh search code 'EXACT_MODEL' --limit 30 --json repository,path`.
- Treat search results as leads only. Inspect repository metadata, README, file tree, and the actual board config, manifest, build target, or source that supports the claimed board. With `gh`, useful reads include `gh api repos/OWNER/REPO`, `gh api repos/OWNER/REPO/readme`, and the repository's recursive Git tree endpoint.
- Prefer first-party hardware docs and project-owned configuration/source over third-party summaries. A catalog or pinout resource is useful evidence, but classify it as reference material rather than firmware.

## 3. Classify support precisely

For every useful result, identify:

- **Direct board support:** the exact model/revision is named and has a board-specific configuration or code path.
- **Chip/platform support only:** the MCU is supported, but there is no configuration for this board.
- **Sibling adaptation:** related board firmware exists, but the MCU, pins, display/touch controller, or peripherals differ; adaptation is required and must not be presented as drop-in compatible.
- **Reference/example only:** docs, schematics, pinouts, or vendor demos without an independently usable project for the requested use.

A board definition proves that a configuration exists, not that it builds against the user's toolchain or works on physical hardware. Check project requirements and test/build claims; label unverified hardware behavior explicitly. Generic platform support (for example, a framework recognizing an MCU family) does not imply a ready-to-flash board integration.

## 4. Present useful findings

- Lead with the exact product identity and any source discrepancy that changes compatibility.
- Group direct matches separately from siblings and adjacent projects. Include repository links, what each actually does, and a brief compatibility/status qualifier.
- Use stars and last-update dates only as context, not as quality or compatibility evidence. Avoid inflating the result with unrelated repositories just because they share a keyword.
- Cite claims inline to the repository file or first-party documentation that supports them. State when findings came from source inspection but were not compiled or tested on hardware.
- Keep the answer focused on the user's decision: what they can use as-is, what needs adaptation, and which path looks most promising. Put speculative or secondary possibilities in a clearly separate note or omit them.

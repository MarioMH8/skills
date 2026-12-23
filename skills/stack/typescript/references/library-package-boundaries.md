# TypeScript library package boundaries

Use this when changing a library's public entrypoints, optional dependencies, generated declarations or runtime validation.

## Procedure

1. **Map the public surface.** Read the package manifest's `exports`, `types`/`typings`, build configuration and source entrypoints. Trace each public barrel export to its implementation and type imports. Record which symbols must remain available from each entrypoint before changing code.
2. **Inspect both dependency graphs.** Build once, then inspect the emitted JavaScript and declaration files separately. A dependency is not truly optional if a public `.d.ts`/`.d.mts` imports or names its types, even when the JavaScript externalizes it or the application only imports type aliases. Check the whole built package, not just the entrypoint source.
3. **Separate wire data from parsed data.** For every boundary parser, identify transformations as well as validation. `coerce`, preprocessors, defaults and transforms can make the returned type differ from `JSON.parse` output. Do not replace a parser with a cast or bare JSON parse while claiming identical API types; either preserve the transformation or explicitly make the wire type the public contract and account for the breaking change.
4. **Make optionality and validation policy explicit.** If one entrypoint works without a dependency and another offers validation, keep the validated entrypoint isolated and declare the dependency optional only if the core entrypoint's runtime and declarations both avoid it. Preserve the old export path or call out the removal as a breaking change; moving exports is public API change even when the underlying symbols still exist elsewhere. Never switch a published library between strict and relaxed validation based on `NODE_ENV`: the consumer owns that environment, and tests may run under a different condition than production. Make strictness a stable entrypoint/API choice. If an entrypoint promises strict validation, use closed object schemas and the declared literal unions; replacing a union schema with `string()` silently weakens the public contract. Keep unvalidated/tolerant behaviour on a distinct explicit path.
5. **Guard generated contracts.** If types are generated from schemas or source declarations, commit generated output when repository typecheck needs it before build. Add a deterministic check mode that fails when regeneration changes files, and compile-time parity tests between generated public types and schema-inferred types. Make missing schema/contract registrations a compile-time error, for example with an exhaustive typed map and `satisfies`, rather than a runtime omission.
6. **Verify as consumers.** Run the package build and typecheck, then compile small consumer fixtures against each public export path: the dependency-free entrypoint without the optional package installed, and the strict entrypoint with it installed. Assert public types and runtime behaviour at each boundary. For a strict parser, test a valid real/recorded payload plus representative unknown object keys and unknown enum values; assert those invalid cases reject through the exported entrypoint. Search emitted JS and declarations for the dependency name and confirm no unexpected references remain.

## Pitfalls

- Check declarations before calling a peer optional: declaration imports participate in consumer typechecking and can force installation even if runtime JS is clean.
- Treat parser coercion as part of the API contract: erasing it can produce values whose declared types lie, while preserving it can make two entrypoints observably different.
- Don't silently narrow a package root's exports to remove a dependency: consumers may import schemas or other runtime values from that root, so moving them to a subpath is a breaking change.
- Don't generate the only copy of types into `dist` when repository lint or typecheck runs from a clean checkout; those commands need source-visible generated output or an explicit generation prerequisite.
- Don't infer dependency removal from a smaller bundle alone; verify built runtime and declaration graphs independently.

## Where the declaration graph leaks

A dependency-free declaration file is easy to declare and hard to achieve. Three
specific leaks, all silent in the source tree:

1. **One build, two entries, one shared declaration chunk.** With two entrypoints
   in a single `tsdown`/rolldown build, the bundler emits a shared `.d.mts` chunk
   that both entry declarations import. That chunk holds the optional
   dependency's declarations, so the dependency-free entry declares an import of
   it. Configure one build per entrypoint (two objects in `defineConfig([...])`)
   and accept the duplicated runtime.
2. **Type imports through a barrel that also exports values.**
   `import type { ParentType } from './schema'` is erased at runtime, but the
   declaration bundler still walks `./schema` to resolve the name, loads the
   schema modules, and keeps a bare `import "zod";` in the output as a pruned
   side-effect import. Generate a type-only barrel (`export type * from
   './x/x.types'`) and import types from it, and point generated types at
   sibling `.types` files, never at the folder barrel.
3. **A parity guard or a codegen helper that imports the dependency for types.**
   `import type { z } from 'zod'` in a check file is enough to reintroduce the
   bare import. Compare against `ReturnType<typeof Schema.parse>` instead of
   `z.infer<typeof Schema>`: same type, no import.

The cheapest detector is structural, not textual: `grep -n "^import"
 dist/<entry>.d.mts` must print nothing for a dependency-free entrypoint, and a
consumer fixture compiled with `skipLibCheck: false` and no `node_modules/zod`
reports `TS2882` (side-effect import of a missing module) when a leak survives.
`grep -c zod` also matches prose in comments, so read every hit.

## Printing types with the compiler

`checker.typeToString` on `z.infer` aliases looks like the cheap way to drop a
schema dependency, and it fails: nested subschemas have no alias symbol, so they
are inlined (`ChildType` embeds the whole `ParentType`, `Partial<Record<K, V>>`
repeats its value type once per key) and the output is several times larger than
the declaration file you were replacing. Emit from the schema tree instead,
substituting every registered schema by identity with its alias name, and add a
compile-time parity check so the generated text cannot drift from the schema.

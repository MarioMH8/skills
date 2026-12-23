# API library audit

Use this workflow when checking whether a client library covers and correctly
models an evolving HTTP API.

## 1. Establish the comparison baseline

- Read repository instructions, package metadata, exports, endpoint modules,
  tests, and relevant types. Record the branch/commit and working-tree state.
- Use the API's official endpoint index and resource pages as the contract
  baseline; record when they were checked.
- Inspect the named repository's open issues/PRs for related gaps. Do not inspect
  other repositories merely because the current GitHub session can access them.

## 2. Build a bidirectional coverage map

- Enumerate documented routes and group them by resource; map each to a public
  library method and route construction.
- Count coverage only after reconciling aliases, parameterized routes, and
  separately documented resources. Show the numerator, denominator, and what
  was included, so the percentage is reproducible.
- Check for methods with no corresponding documented endpoint as well as
  documented endpoints without methods. Separate API-surface gaps from unrelated
  CI, dependency, or repository-maintenance issues.

## 3. Compare contracts at two levels

- Compare types to documented fields, enums, nullability, optionality, formats,
  pagination, limits, and error shapes.
- Inspect representative current responses for fields and enum values that may
  have drifted. Treat documentation and live behavior as separate evidence; when
  they disagree, report both rather than silently choosing one.
- A field missing from one response is not proof that it is unsupported. Use
  multiple representative objects or targeted queries, and mark absence as
  unknown unless the contract establishes it.

## 4. Exercise runtime behavior safely

- Trace request construction and response decoding, including query parameters,
  non-JSON formats, headers, rate limits, batching, retries, and error handling.
- Reproduce suspected local behavior with an injected fake fetch/transport and
  controllable sleep where available; assert request counts and returned errors,
  not just a successful response.
- Use a small number of live requests for facts only the service can establish.
  Identify the client in its User-Agent when required, respect published limits,
  and avoid bulk downloads or exhaustive endpoint probing.
- Run relevant tests, type checks, lint, and build when the task asks for a
  repository assessment; distinguish offline checks from tests that depend on a
  live service.

## 5. Investigate APIs without a published contract

When no official endpoint index or schema exists, do not treat the frontend as the
contract. Use it to discover candidates, then verify each claim independently:

1. Read the site's own loaded JavaScript bundles and trace route strings to the
   request builder that supplies methods, query parameters, and body shape. Keep
   this as a discovery map, not proof that a route is public or stable.
2. Probe only a small, representative set of read-only requests without
   credentials. Record exact path, query, client/runtime, status, content type,
   and whether the response is JSON or an HTML challenge/error page. Stop on
   access denial, throttling, or challenge responses; do not try to evade them.
3. Compare observed responses with the repository's schemas using several
   representative objects and resource paths. A missing field in one payload is
   evidence for that response, not proof of global optionality; mark uncertainty
   and test other response variants before recommending a nullable schema.
4. Exercise the library's actual transport separately from a command-line probe.
   Different clients and transports can produce different service responses;
   a successful request with a probe tool does not establish that the
   application's real client will work. Check status and content type before
   decoding JSON, and report
   client-specific behavior rather than proposing a spoofed browser identity as a
   durable fix.
5. Verify query semantics with a discriminating query and inspect result fields;
   accepting a parameter without changing results does not establish that the
   parameter is supported. Prefer the frontend's real parameter names and values
   as candidates, then record which ones were actually observed to filter or sort.

Do not enumerate every route or download every bundle when a bounded sample can
answer the decision. Separate observed behavior from inferred endpoint purpose,
and label private/undocumented routes as unstable even when they currently work
without authentication.

## 6. Report for a decision

- Lead with coverage and the highest-impact drift/behavior findings.
- For every item, identify whether it is an endpoint gap, type mismatch, runtime
  bug, documentation issue, or unrelated issue; give a source link and a
  repository path/line where applicable.
- State the observation date for live data, rate limits, totals, and changing
  enum values. Quantities are snapshots, not permanent contract facts.
- Include uncertainties and likely compatibility impact, but do not choose a
  release strategy or expand scope beyond the user's request.

## 7. Assess validation and dependency claims

- Separate test evidence by what it can establish: unit tests with fake
  transports prove local behavior; fixtures prove the parser accepts those
  recorded shapes; read-only live tests can reveal current service drift. Do not
  describe fixtures as independent confirmation of an undocumented API contract.
- Check whether live tests run in CI, require credentials, depend on third-party
  mutable resources, or mutate a real account. Keep write-capable tests opt-in,
  isolated to a test account, and explicit about cleanup and credential rotation;
  prefer stable owned resources for public read-only checks.
- When recommending live coverage, state its operational limits and what it
  detects that offline tests cannot. A manually invoked suite is useful evidence
  only when somebody actually runs it; do not imply it is a continuous alarm.
- Evaluate strict parsing as a compatibility policy, not just a validation
  feature. Decide explicitly whether unknown fields should fail or be stripped
  in production, and whether strict unknown-field detection belongs in a drift
  test; upstream additive fields can otherwise break consumers.
- Distinguish package runtime dependencies from optional peers, development
  dependencies, and dependencies bundled only by a separate entrypoint. Verify
  the claim through the package manifest and a fresh build of each public entry;
  ignored or stale build output is not evidence about the current source.
- Check coercion and normalization at the boundary: permissive date/number
  coercion may accept values the API never sends, while a lightweight default
  parser may produce different runtime values from a strict parser. Report the
  actual divergence and compatibility consequence rather than assuming two
  entrypoints are equivalent because their declared signatures match.

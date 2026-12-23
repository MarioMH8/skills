# HTTP interception in Bun tests

Use an HTTP interceptor when the behavior under test crosses the real `fetch` boundary: request URL/method/headers, response parsing, status mapping, retries, or plain-text responses. Keep direct function stubs for code whose contract is the injected function itself. Schema-only tests need neither interception nor network fixtures.

## Workflow

1. Read the existing tests and fetcher factory to find the narrowest public path that exercises the real request. Check the package manifest and installed Bun/MSW versions before choosing a major.
2. Prototype one focused test at that seam before migrating a test suite. Install MSW as a development dependency only if the experiment succeeds under the repository's runtime.
3. Prefer one Bun test preload over per-file interceptor setup: configure `bunfig.toml` with `[test] preload = ["./test/setup.ts"]`, then put the complete interception setup in that module—network/interceptor construction, enable/disable lifecycle, default handlers and per-test reset—before test modules are evaluated. Test files should only import/use the configured network when they need to inspect or override handlers; they must not initialize MSW themselves. Keep setup-only helpers in `test/setup.ts` rather than a `test-utils` module used only by the preload. Verify with a probe that a static import of the API client captures the intercepted `fetch`; module-scope fetcher construction makes setup order significant. Keep per-test overrides only for error/edge responses or deliberately different payloads, and reset handlers and request logs after each test.
4. Return real `Response` objects from handlers. Record the intercepted `Request` when asserting outbound details such as `User-Agent`; this verifies the request crossing the transport boundary rather than an intermediate options object.
5. Cover representative success and failure paths (JSON, text, HTML/non-JSON, 4xx/5xx, 429/`Retry-After`) and confirm unmatched requests fail instead of leaking to the network.
6. Run the targeted test, full suite, typecheck, lint and build. Report the exact runtime/library versions and real command results; keep the experiment in an isolated branch/worktree until the migration decision is made.

## Bun compatibility note

For Bun 1.4.5 with MSW 3.0.10, the verified Node-test setup uses `defineNetwork` from `msw/experimental` with `InterceptorSource` and `FetchInterceptor` from `@mswjs/interceptors/fetch/web`; do not use `setupServer()` or import `msw/node` in this setup, since its Node interceptor can fail while loading `llhttp.wasm`. Keep this construction and lifecycle inline in the single preload unless another independent test module needs the abstraction. This API is experimental and version-sensitive: prototype it on the actual runtime, check `use`/`resetHandlers`/`disable` lifecycle and unhandled-request behavior, and keep dependency versions explicit. A `bunfig.toml` preload runs before test files, so enabling interception there lets static API imports capture the intercepted `fetch`. Do not assume a shim around `tls.TLSSocket` fixes the Node-interceptor import, and do not silently fall back to a fetch stub after an interceptor failure.

## Diagnosing and injecting alternate transports

When a live request is blocked, compare the default runtime transport with a
candidate transport against the same safe, idempotent endpoint from the same
host and network. Record status, content type and relevant response headers;
repeat enough to isolate the transport rather than changing URL, identity,
headers and network together. A browser `User-Agent` changes HTTP headers, not
the TLS handshake, so do not treat it as a TLS-fingerprint workaround or name a
root cause from a lone `curl`-versus-`fetch` comparison.

If a supported alternate transport is necessary, expose a narrow injectable
`fetch`-compatible function on the shared client and default it to global
`fetch`. Construct every endpoint module from that same transport and retain
the library's common headers, retries, error mapping, parsing and validation
around it. Test propagation through representative modules, including both
JSON and text responses, rather than only asserting that the option is stored.
Keep specialized transport packages optional when they are consumer-selected.
Before documenting an adapter, run its exact example against the real public
endpoint and runtime, and state operational costs such as native binary
installation or spawning a subprocess per request.

For an integration-only transport, keep optional packages out of production
and test manifests unless the project explicitly chooses to require them. Load
an optional package dynamically inside the integration helper, select a
portable fallback when it is absent, and provide an explicit environment
override to force each path. Run the same live suite once with the optional
transport and once with the fallback; separately verify that absence really
selects the fallback, rather than inferring it from a green run. Preserve HTTP
status, headers and body in both adapters, and document the install/override
commands next to the integration test instructions. Do not silently make a
locally installed optional package part of the repository lockfile just to
exercise that branch.

## Fixtures and scope

MSW replaces the transport mock; it does not replace recorded API payload fixtures. Keep representative payloads in one shared fixture location and build reusable happy-path handlers from them; record requests centrally when many tests assert outbound URLs or headers. Reset the handler list to the defaults after every test (install defaults as the initial handler set, not as temporary runtime overrides), and clear the request log at the same boundary. Prefer MSW for API/fetcher tests that need URL, headers, response parsing, or status behavior; do not migrate pure schema parsing tests just to use the same tool.

Keep live integration tests out of default discovery: use a filename that does not match the repository's unit-test glob (for example, `.integration.ts` rather than `.test.ts`) and invoke that file explicitly from a separate integration script. A Bun preload still runs for explicitly named files, so gate interceptor setup on an explicit integration environment flag; otherwise live requests can be silently replaced by default fixtures. Verify both `bun test` with no arguments and the explicit integration command. Do not assume a directory argument selects files; check Bun's actual discovery behavior in the project.

When the live integration suite intentionally enables strict schema validation to detect upstream drift, keep that validation enabled. For a schema failure, inspect the live payload and identify the exact new, changed, or absent field; update its schema from observed evidence, distinguishing required, optional and nullable semantics. Do not weaken a test-only strictness helper or mark a field optional merely to accommodate stale unit fixtures. Update or preserve fixtures according to the verified contract, then rerun both deterministic tests and the live integration suite.

When a live request fails, distinguish interception failures from external HTTP failures. An unmatched-handler error is an MSW setup/coverage issue; a 403 HTML response with CDN/WAF headers is an upstream/network response. Inspect status, content type, and response headers, and report the external block accurately. For an injected adapter, first test a synthetic non-2xx `Response` and confirm it exposes status, content type and body unchanged; missing metadata can make a real 403 appear as `content-type: unknown`, which is an adapter defect, not evidence about the server. Then compare the default and candidate transports against the same safe endpoint from the same host and network. Do not attribute a block specifically to TLS fingerprinting, IP reputation, or a request header based only on a curl-versus-Bun comparison; isolate those causes with controlled evidence before stating them.

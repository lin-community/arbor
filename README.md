English | [简体中文](README.zh-CN.md)

# arbor

**[Developer Site](https://lin-community.github.io/arbor/)** · **[Examples](examples/)** · **[LLM Reference (`llms.txt`)](llms.txt)** · **[AI Cookbook (`docs/llms-full.txt`)](docs/llms-full.txt)**

**Full-stack web engineering, rooted in [Lin](https://github.com/linlang-dev/lin) `>=0.22.0`** (companion to [grove](https://github.com/lin-community/grove) `>=0.9.0`). `arbor` (`v0.4.7`) unites **Single-Port 4-in-1** (HTTP + RFC 6455 WebSocket + `app.StreamSse` SSE + MCP Streamable HTTP on one `:8080` port), **lock-free copy-on-write route snapshots + zero-`box` value `SmartFastContext` + 16-shard cache-line-isolated counters** (**1.244M `/healthz` & 769.1k `/hello/:name` RPS** on `p=16`, **1.90×–3.07× Go `1.27.5 net/http`**, `14.9 MB` RSS, `5.14 MiB` binary), compile-time zero-reflection **`@Controller`/`@Get`/`@Ws`/`@McpTool` + `std.gen`** (`ARBOR001` enforced at compile time), **`std.hot` Ed25519 Signed Live-Reload** (`HotReloadManager` + `/_admin/hot/revert`), **`@Embed` Single-Binary SPA** (`ETag`/`304`), 6-line Hello World & `RouteGroup`/`:id` ergonomics, `smart-http` (`^0.2.4`) kernel zero-copy `SendFile`, `std.runtime.SetMemoryLimit` (`LIN_MEMLIMIT`), native `SIGINT`/`SIGTERM` graceful shutdown, opt-in community LEGO adapters, 5-layer hardened `/_install` wizard, zero-CDN `/_docs` OpenAPI 3.1 UI, `ARBOR001`–`ARBOR010` guardrails, and opt-in MLPS3 / GM-TLCP / PQC compliance.

## Installation

Requires **Lin `>=0.22.0`**.

```toml
[dependencies]
arbor = { pkg = "lin-community/arbor", version = "0.4.7" }
# Opt-in community LEGO adapters (validator, captcha, authz, webhook, queue, i18n, report):
# arbor = { pkg = "lin-community/arbor", version = "0.4.7", features = ["starter", "lego"] }
# Full enterprise presets:
# arbor = { pkg = "lin-community/arbor", version = "0.4.7", features = ["pro"] }
# arbor = { pkg = "lin-community/arbor", version = "0.4.7", features = ["gov-pqc"] }
# Minimal core (zero smart-http / ws / mcp / LEGO / Redis / AI / OTel / ClickHouse / DB drivers):
# arbor = { pkg = "lin-community/arbor", version = "0.4.7", features = [] }
```

## 6-Line Hello World

```lin
import arbor

fun Main() {
	let app = arbor.New()
	app.Public("/hello/:name") { ctx =>
		arbor.Text("Hello, " + ctx.ParamOr("name", "Lin") + "!")
	}
	app.Listen(8080)
}
```

## Features (v0.4.7)

- **Lock-Free Zero-Allocation Hot Path (`v0.4.7` + `smart-http ^0.2.0` + `grove >=0.8.3`)**:
  - **Immutable Copy-on-Write `ArborRouteSnapshot`**: Eliminates global `LockArbor` acquisition on every HTTP dispatch (`1` atomic acquire load, 100% `--race`-clean even under concurrent `RegisterRoute`/`Use`).
  - **Zero-`box` Value `SmartFastContext` & Lazy `StdFastContext`**: Scans `smart-http` request headers directly with zero per-request `box`, `Map[String, String]`, or `ArborLock` allocation (`0 B / 0 allocs` on `/healthz` fast path), generating UUIDv7 `TraceId`, CIDR `ClientIp`, and `ClientMeta` strictly on demand.
  - **Zero-Alloc Implicit `DefaultSecurityHeaders` + Inline `:param` Slots**: `arbor.Text` / `arbor.Json` / `arbor.Html` / `arbor.Sse` emit all 5 security headers directly onto the wire without materializing a per-response 5-entry `Map`, while `MatchedRouteParams` handles 1–2 path params without allocating a `Map` or `Split` list.
  - **16-Shard Cache-Line-Isolated Counters (`128 B` padded)** + automatic `SwitchableProtocol` bypass on pure-HTTP apps unlock `smart-http 0.2.0`'s zero-lock engine.
- **Single-Port 4-in-1 Server (HTTP + WebSocket + SSE + MCP on ONE `:8080` port)**:
  - **`app.StreamSse(path, policyName, handler)` / `app.StreamSsePublic` / `SseStream` / `arbor.Sse`**: Ergonomic AI/LLM token streaming (`Send`, `SendJson`, `SendData`, `Heartbeat`) with `ARBOR001` enforcement, `text/event-stream; charset=utf-8`, `Cache-Control: no-cache`, `X-Accel-Buffering: no`, and CR/LF injection blocking.
  - **`app.Ws(path, authMode, handler)` / `app.WsPublic` / `group.Ws`**: Upgrades RFC 6455 WebSocket handshakes seamlessly on the SAME `smart-http` port via `SwitchableProtocol` + `ws` zero-alloc frame codec, enforcing `ArborContext` dual-track auth, Origin allowlisting, `PolicyEngine`, `AuditChain`, and `ARBOR001` BEFORE sending `101 Switching Protocols` (ergonomic `WsSession` with `SendText`, `SendBinary`, `SendPing`, `SendPong`, `Close`, `Context()`).
  - **`app.MountMcp(path, mcpServer, authMode)` / `app.MountMcpPublic`**: Serves MCP Streamable HTTP / JSON-RPC 2.0 + SSE (`Accept: text/event-stream`) on the SAME port alongside REST APIs, SSE streams, and WebSockets with unified `ArborContext` auth / `PolicyEngine` / `AuditChain`.
- **Compile-Time Zero-Reflection `@Attribute` + `std.gen` Codegen (`ArborGen`)**:
  - Typed Lin annotations (`@Controller`, `@Get`, `@Post`, `@Put`, `@Patch`, `@Delete`, `@Ws`, `@Public`, `@Policy`, `@McpTool`, `@Audit`, `@Summary`) scanned at compile time by `ArborGen.GenerateFromSnapshot` to emit static, zero-reflection `RegisterGeneratedRoutes` + `RegisterGeneratedMcpTools` while enforcing **compile-time fail-closed `ARBOR001`**.
- **Lin-Native `std.hot` Signed Live-Reload (`HotReloadManager`)**:
  - Dev-mode `.lbc` file polling (`PollDevWatch`) and fail-closed production Ed25519 signature verification (`LoadOptions.Strict(pubKey, sig)` + monotonic `patchId` anti-downgrade), full `AuditChain` event emission, atomic `RevertAll()`, and guarded `GET /_admin/hot` & `POST /_admin/hot/revert` admin routes (with clean WASI fallback).
- **`@Embed` Single-Binary Static/SPA Bundle (`RegisterEmbeddedDir` / `ArborResponse.EmbeddedAsset`)**:
  - Zero-I/O in-memory serving for compile-time `@Embed` `core.embed.Fs` assets with deterministic SHA-256 `ETag` + `If-None-Match` (`304 Not Modified`), `Cache-Control`, MIME detection, traversal guards, and optional SPA `index.html` fallback.
- **Production-Grade Compiled Radix Router, Explicit Onion Middleware & Guardrails (`:id`, `*wildcard`, `405 Allow`, `app.Use`, `RouteGroup`, `app.Serve`)**:
  - Concise `app.GetPublic` / `PostPublic` (require non-empty `publicReason`), `app.Get` / `Post` / `Put` / `Patch` / `Delete` (require non-empty `policyName`), `app.Group(prefix, moduleName)` (`RouteGroup` with nested `.Group` & `.Use(mw)`), `:id`/`{id}` params (`ctx.Param("id")`), `*wildcard` catch-all routes, and URL query params (`ctx.Query("page")`, `ctx.QueryOr("limit", "20")`) — strictly preserving `ARBOR001` fail-closed enforcement and auto-normalizing `:id` -> `{id}` in OpenAPI 3.1.
  - O(1) method-partitioned static fast-path + compiled segment-trie radix matcher (`static > :param > *wildcard` priority with backtracking, registration-time `:param`/`*wildcard` conflict rejection, RFC 9110 `405 Method Not Allowed` with deterministic `Allow:` header, and automatic `HEAD` fallback for `GET` routes) cut API dispatch latency by 39.0% (`573 ns`, `2 allocs/op`).
  - Explicit zero-magic cross-cutting onion pipeline (`app.Use(mw)` + `group.Use(mw)` + built-in `RequestTimingMiddleware`, `CorsMiddleware`, `AccessLogMiddleware`) replaces runtime reflection / AOP proxy magic with compile-time typed composition.
- **High-Performance HTTP Server Unification, Zero-Copy `SendFile` & `SetMemoryLimit` (`smart-http ^0.1.0` + `std.http` `ka=0`)**:
  - `SmartHttpArborHandler` (`smart_http.HttpHandler`) and `SmartHttpAdapter` (`smart_http.HttpServerAdapter`) bridge `ArborApp` routes, middlewares, and dual-track auth directly onto `smart-http` with `maxKeepAliveRequests = 0` (unlimited keep-alive), zero-delay `p=1` flush & pipelined coalescing, `RequestCtxPool` zero-leak isolation, `SwitchableProtocol` / `Hijack` hooks, native `SIGINT`/`SIGTERM` `ServeUntilShutdown`, and validated TLS 1.3 / PQC-hybrid & optional GM/T 0024 SM2 TLCP dual-cert transport hooks.
  - **Zero-Copy Static/File Streaming (`ArborResponse.File` / `FileRange` / `StaticFile` + `app.RegisterStaticDir`)**: Streams files via `smart-http`'s kernel `sendfile(2)` / `TransmitFile` on TCP (bounded 32 KiB chunked fallback on TLS/TLCP) and `StdHttpAdapter` `std.fs` fallback, while preserving full `DefaultSecurityHeaders` and fail-closed traversal rejection (`..`, `%2e%2e`, `\`, drive prefixes).
  - **Container Memory Limit (`std.runtime.SetMemoryLimit`)**: `ParseMemoryLimitBytes` / `ApplyMemoryLimit` wire `ArborConfig.memoryLimitBytes` (`server.memory_limit`) and `LIN_MEMLIMIT` into server startup (with safe non-GC/WASI fallbacks).
  - `StdHttpAdapter` preserves the standard-library `std.http` fallback with explicit **`maxKeepAliveRequests = 0`** (eliminating the `ka=100` reconnect-churn footgun).
  - **Fast-Path `/healthz` & `/readyz` Probe Bypass**: Executes operational probes ahead of `ArborRequestContext` (UUIDv7 + CIDR proxy resolution + ClientMeta) and `AuthenticateDualTrack` allocation while preserving exact JSON probe bodies and security headers.
- **Opt-In Community LEGO Adapters (Zero Bloat in Core, `--features lego` or per-feature)**:
  - `validator ^0.1.0` (`--features validator`): JSON request validation middleware with multi-error RFC 9457 `422` collection, including China Mobile, **GB 11643-1999** Resident ID, and **GB 32100-2015** USCC rules.
  - `captcha ^0.1.0` (`--features captcha`): Stateless HMAC-SHA256 signed text/math/slider anti-bot challenge middleware with constant-time verification, TTL expiry, and bounded anti-replay `ReplayCache`.
  - `authz ^0.1.0` (`--features authz`): Multi-tenant RBAC / ABAC / ReBAC policy enforcement middleware with Casbin-style `.conf`/`.csv` loading, atomic hot-reload, and MLPS3 Three-Officer checks.
  - `webhook ^0.1.0` (`--features webhook`): Standard Webhooks 1.0 HMAC-SHA256 signed outbound dispatch hook (fail-closed SSRF guard, retry backoff, per-endpoint circuit breaker, DLQ) + inbound signature verification middleware.
  - `queue ^0.1.0` (`--features queue`, included in `jobs`): `JobBroker` DIP background job enqueue/dedup (`UniqueKey` TTL)/priority/delay/retry/DLQ adapter.
  - `i18n ^0.1.0` (`--features i18n`): RFC 9110 `Accept-Language` (`q`-weight + BCP-47 fallback chain) locale negotiation middleware stamping `Content-Language` & `Vary: Accept-Language` with CLDR plural & named interpolation helpers.
  - `report ^0.1.0` (`--features report`): Declarative enterprise BI report export route helper (`ReportExportHandler`) rendering XLSX (with OWASP formula-injection neutralization), PDF, HTML/SVG, and Table reports with grouping, exact `decimal` aggregations, and pagination.
- **5-Layer Hardened `/_install` Setup Wizard**: Graphical + Sans-IO JSON 5-step installer (`GET /_install`, `POST /_install/{check,test-db,configure,migrate,finish}`) with CSPRNG one-time Bootstrap Token, HMAC-SHA256 signed external `install.lock` (permanent `404` fuse + fail-closed tamper detection), per-response CSPRNG script/style CSP `nonce`, Argon2id admin setup, `@Embed` rolling SQL migrations, and genesis audit logging.
- **Zero-CDN `/_docs` Interactive API Docs & OpenAPI 3.1 `components.schemas`**: Pure-Lin interactive documentation UI grouped by module tags with built-in "Try It Out" debugger and strict CSP `nonce` (prod default `404`; opt-in enforces admin auth).
- **Deterministic Internal Docs (`arbor docs gen [--check]`) & Static Guardrails (`ARBOR001`–`ARBOR010`)**: Generates 4 zero-drift Markdown docs (`ARCHITECTURE.md`, `API_REFERENCE.md`, `DB_DICTIONARY.md`, `SECURITY_AND_AUDIT.md`) and enforces vertical-slice security/layering/naming invariants.
- **Dual-Track Stateless Auth, RFC 9457 Errors & Compliance Presets**: Cookie+CSRF / Bearer+Refresh rotation with replay family revocation, `TicketStore`, default-deny policy + MLPS3 Three-Officer separation, tamper-evident `AuditChain`, `magic-mime` uploads, and `starter` / `lego` / `pro` / `gov-pqc` feature presets.

## Layered Architecture (`src/` Acyclic DAG)

`arbor` preserves a strict 6-layer acyclic subpackage DAG (`0` cycles) with a thin root facade (`import arbor`):

```text
arbor/
├── cmd/arbor/                  # CLI (version, new, g, db, introspect, check, compliance, sdk, add, docs)
└── src/
    ├── arbor.lin               # Root facade (VERSION, high-frequency structs/enums, forwarders)
    ├── core/                  # Layer 1: config, context, error, logging, model, sync_lock, traits_ext
    ├── security/              # Layer 2: audit, auth (+ argon2/fallback), crypto (+ blake3/sha256), policy
    ├── data/                  # Layer 3: db_bridge, outbox, store, upload
    ├── web/                   # Layer 4: api_docs, http_app, http_openapi (+ fallback), sdk_gen, view (+ loom),
    │                          #          std_http_adapter (ka=0), smart_http_handler, smart_http_adapter
    ├── install/               # Layer 5: install_wizard (+ fs/nofs lock stores)
    └── features/              # Layer 6: opt-in lego/pro/gov-pqc/micro adapters (22 feat_*.lin modules, 0 bytes when off)
```

> Root `import arbor` directly re-exports core types, helpers, and DIP traits via `Lin 0.22.0` `pub import`; subpackages (`arbor.core`, `arbor.security`, `arbor.data`, `arbor.web`, `arbor.install`, `arbor.features`) remain directly importable for fine-grained layering.

## Verified Quality & Benchmarks

Same-machine HTTP loopback benchmarks on `Apple M6` (`12` cores, `32 GiB` RAM, `aarch64-macos`, `Lin 0.22.0-rc.1 --opt speed`, `-t 4 -c 64`, `0` errors, `0` reconnects):

| Stack / Endpoint | Wire Size | Binary | `p=1` RPS | `p=1` P99 | `p=16` RPS | `p=16` P99 | Peak RSS (`p=1`) |
|---|---:|---:|---:|---:|---:|---:|---:|
| **`smart-http 0.2.0`** (`features=[]`, `/ping`) | 141 B | 6.0 MiB | **182,766** | **0.16 ms** | **2,457,874** | **1.02 ms** | **9.1 MiB** |
| **`lin/std.http`** (`ka=0`, `/ping`) | 102 B | 5.1 MiB | **180,855** | 0.89 ms | **1,268,387** | 2.00 ms | **16.0 MiB** |
| **`arbor 0.4.3` Smart** `/healthz` *(+5 sec hdrs)* | 512 B | **5.14 MiB** | **179,816** | **0.65 ms** | **1,244,008** | **2.74 ms** | **14.9 MB** |
| **`arbor 0.4.3` Smart** `/ping` *(real route, +5 hdrs)* | 476 B | **5.14 MiB** | **172,385** | **0.74 ms** | **766,777** | 4.85 ms | **18.4 MB** |
| **`arbor 0.4.3` Smart** `/hello/:name` *(radix param)* | 484 B | **5.14 MiB** | **151,482** | **0.94 ms** | **769,141** | **3.96 ms** | **19.7 MB** |
| **`arbor 0.4.3` Std** `/healthz` *(ka=0, +5 sec hdrs)* | 491 B | **5.14 MiB** | 128,630 | 2.37 ms | **593,741** | 3.74 ms | **17.3 MB** |
| **`arbor 0.4.3` Std** `/ping` *(real route, +5 hdrs)* | 455 B | **5.14 MiB** | **161,318** | 1.08 ms | **589,889** | 4.47 ms | **14.7 MB** |
| **`Go 1.27.5 net/http`** (`/ping`, 0 sec hdrs) | 115 B | 7.9 MiB | 150,019 | 0.95 ms | 405,115 | 3.25 ms | 21.3 MiB |

In-process `lin bench --opt speed --time 100ms --samples 3 .` highlights (`arbor 0.4.7`, `Lin 0.22.0`, `aarch64-macos`, zero `Channel[Bool](1)` pseudo-locks):
- `BenchArborSmartHttpHealthzFastPath`: **`1.7 us`** (**`0 B / 0 allocs`**)
- `BenchArborHealthzFastPath`: **`180.1 ns`** (`113 B / 1 alloc`)
- `BenchArborDispatchApi`: **`537.0 ns`** (`144 B / 2 allocs`)
- `BenchArborRfc9457Sanitize`: **`1.0 us`** (`800 B / 3 allocs`)
- `BenchArborIdempotencyReplay`: **`438.3 ns`** (`46 B / 2 allocs`) · `BenchArborStatelessAuthVerifyCached`: **`611.1 ns`** (`64 B / 1 alloc`)
- `BenchArborSmartHttpPing`: **`2.5 us`** (`172 B / 2 allocs`) · `BenchArborSmartHttpParamRoute`: **`3.0 us`** (`309 B / 4 allocs`)

- **Cross-Target `lin check --deny-warnings` (`0w`)**:
  - `default` (`starter`, incl. `smart-http ^0.2.0`, `grove >=0.8.3`, `dts >=0.1.11`): `native --include-tests`, `x86_64-linux`, `x86_64-windows`
  - `--features lego`: `native --include-tests`, `x86_64-linux`
  - `--features pro,gov-pqc`: `native --include-tests`, `x86_64-linux`
  - minimal core (`--features ""`): `native --include-tests`, `wasm32-wasi`
  - CLI (`./cmd/arbor`): `native --include-tests` · Examples (`01_hello` + `01..05`): `6/6`
- **Test Suites (`lin test --no-cache`, `Lin 0.22.0`, default / `--opt speed` / `--race` PASS)**:
  - Default (`starter` 4-in-1 HTTP+WS+SSE+MCP + lock-free COW snapshot `--race` + `SseStream` + `SendFile` + `@Embed` SPA + `std.hot` + `ArborGen` + permanent `src/s_tier_security_test.lin` security/boundary/redaction/rate-limit/parity suite): **`46/46`** (default, `--opt speed`, `--race`)
  - LEGO (`--features lego`): **`46/46`** · Minimal (`--features ""`): **`39/39`** · CLI (`./cmd/arbor`): **`1/1`**

## Honest Notes

- Live loopback E2E tests exercise `SmartHttpAdapter` over real TCP sockets (`120` pipelined keep-alive requests on 1 connection + concurrent `--race` + zero cross-request context leak), while remote external daemons (`s3`/`ai`/`ck`/`smtp`/Nacos/etcd/live PG/MySQL) remain covered by unit and adversarial tests (Gate 7 tracks live external interop).
- Local `Lin 0.22.0` verification and timed concurrent stress + fault-injection runs were executed on `aarch64-macos`; a 24-hour `x86_64-linux` production soak was NOT run locally.
- `SmartHttpAdapter` exposes `WithServerCustomizer`, `WithTlsHook`, and `WithTlcpHook` (plus `BuildSmartHttpPqcTlsHook` / `BuildSmartHttpTlcpHook` under `pqc-hybrid` / `gm-tlcp`) for TLS 1.3 and SM2 TLCP dual-cert wiring.
- Root `import arbor` re-exports core types, helpers, and DIP traits via `pub import` (`Lin 0.22.0-rc.1`), while `arbor.{core,security,data,web,install,features}` remain cleanly layered with `0` cycles.

## License

Licensed under the [Apache License, Version 2.0](LICENSE).

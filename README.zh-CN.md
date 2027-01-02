[English](README.md) | 简体中文

# arbor

**[开发者门户](https://lin-community.github.io/arbor/)** · **[示例项目](examples/)** · **[AI 参考 (`llms.txt`)](llms.txt)** · **[AI 完整手册 (`docs/llms-full.txt`)](docs/llms-full.txt)**

**根植 [Lin](https://github.com/linlang-dev/lin) `>=0.22.0` 原生，疾速构筑全栈服务**（与 [grove](https://github.com/lin-community/grove) `>=0.9.0` 生态一脉相承）。`arbor`（`v0.4.7`）原生吃透 Lin 0.22 语言红利：支持 **单端口 4 合 1 引擎**（HTTP + RFC 6455 WebSocket + `app.StreamSse` SSE + MCP Streamable HTTP 共用 `:8080`）、**无锁写时复制路由快照 + 零 `box` 值语义 `SmartFastContext` + 16 分片缓存行隔离计数**（`p=16` 达 **1.244M `/healthz` 与 769.1k `/hello/:name` RPS**，达 **Go `1.27.5 net/http` 的 1.90×–3.07×**，`14.9 MB` RSS，`5.14 MiB` 单二进制）、**编译期零反射 `@Controller`/`@Get`/`@Ws`/`@McpTool` + `std.gen`**（编译期熔断 `ARBOR001`）、**`std.hot` Ed25519 签名热更新**（`HotReloadManager` + `/_admin/hot/revert`）、**`@Embed` 单二进制 SPA**（`ETag`/`304`）、6 行极简启动与 `RouteGroup`/`:id`、`smart-http`（`^0.2.4`）内核零拷贝 `SendFile`、`std.runtime.SetMemoryLimit`（`LIN_MEMLIMIT`）、原生 `SIGINT`/`SIGTERM` 优雅停机、按需社区乐高适配器、5 层加固 `/_install`、零 CDN `/_docs` OpenAPI 3.1 与三级等保 / 国密 TLCP / 抗量子合规基座。

## 安装

要求 **Lin `>=0.22.0`**。

```toml
[dependencies]
arbor = { pkg = "lin-community/arbor", version = "0.4.7" }
# 按需启用社区乐高适配器（validator, captcha, authz, webhook, queue, i18n, report）：
# arbor = { pkg = "lin-community/arbor", version = "0.4.7", features = ["starter", "lego"] }
# 全栈 / 合规预设：
# arbor = { pkg = "lin-community/arbor", version = "0.4.7", features = ["pro"] }
# arbor = { pkg = "lin-community/arbor", version = "0.4.7", features = ["gov-pqc"] }
# 极简核心（零 smart-http / ws / mcp / 乐高 / Redis / AI / OTel / ClickHouse / DB 驱动）：
# arbor = { pkg = "lin-community/arbor", version = "0.4.7", features = [] }
```

## 6 行极简启动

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

## 核心能力（v0.4.7）

- **无锁零分配热路径（`v0.4.7` + `smart-http ^0.2.0` + `grove >=0.8.3`）**：
  - **不可变写时复制 `ArborRouteSnapshot`**：消除每次请求分发的全局 `LockArbor` 锁竞争（仅 1 次原子加载，并发 `RegisterRoute`/`Use` 下 100% `--race` 安全）。
  - **零 `box` 值语义 `SmartFastContext` 与惰性 `StdFastContext`**：直接零拷贝扫描请求头切片，免去逐请求 `box`、`Map` 与 `ArborLock` 分配（`/healthz` 快路径 `0 B / 0 allocs`），仅在读取时按需生成 UUIDv7 `TraceId`、CIDR `ClientIp` 与 `ClientMeta`。
  - **零分配隐式 `DefaultSecurityHeaders` + 内联 `:param` 槽位**：`arbor.Text`/`Json`/`Html`/`Sse` 直写 5 项安全响应头而免去逐响应 5 项 `Map` 构建；`MatchedRouteParams` 内联 1–2 个路径参数免去 `Map` 与 `Split` 分配。
  - **16 分片 128 B 缓存行隔离计数** + 纯 HTTP 应用自动绕过 `SwitchableProtocol`，完全释放 `smart-http 0.2.0` 无锁引擎。
- **单端口 4 合 1 引擎（HTTP + WebSocket + SSE + MCP 共用 `:8080`）**：
  - **`app.StreamSse(path, policyName, handler)` / `app.StreamSsePublic` / `SseStream` / `arbor.Sse`**：面向 AI/LLM Token 流式输出的 SSE 构建器（`Send`/`SendJson`/`SendData`/`Heartbeat`），内置 `ARBOR001` 校验、`Cache-Control: no-cache`、`X-Accel-Buffering: no` 与 CR/LF 注入拦截。
  - **`app.Ws(path, authMode, handler)` / `app.WsPublic` / `group.Ws`**：基于 `smart-http` `SwitchableProtocol` + `ws` 零分配 RFC 6455 帧编解码器，在同一个 HTTP 端口原地升级 WebSocket，并在 `101 Switching Protocols` 之前强制执行 `ArborContext` 双轨鉴权、Origin 白名单、`PolicyEngine`、`AuditChain` 与 `ARBOR001`（提供 `WsSession` 的 `SendText`/`SendBinary`/`SendPing`/`SendPong`/`Close`/`Context()`）。
  - **`app.MountMcp(path, mcpServer, authMode)` / `app.MountMcpPublic`**：将 MCP Streamable HTTP / JSON-RPC 2.0 + SSE（`Accept: text/event-stream`）挂载在同一端口，与 REST API、SSE 与 WebSocket 共享统一鉴权、策略与审计链。
- **编译期零反射 `@Attribute` + `std.gen` 控制器与 MCP 生成器（`ArborGen`）**：
  - 提供强类型注解 `@Controller`、`@Get`、`@Post`、`@Put`、`@Patch`、`@Delete`、`@Ws`、`@Public`、`@Policy`、`@McpTool`、`@Audit`、`@Summary`，由 `ArborGen.GenerateFromSnapshot` 在编译期静态生成 `RegisterGeneratedRoutes` 与 `RegisterGeneratedMcpTools`（零反射代理），并在编译期 fail-closed 拦截缺失鉴权的 `ARBOR001` 违规。
- **Lin 原生 `std.hot` Ed25519 签名热更新（`HotReloadManager`）**：
  - 支持开发期 `PollDevWatch` 秒级热替换与生产期 fail-closed Ed25519 签名校验（`LoadOptions.Strict(pubKey, sig)` + 单调 `patchId` 防降级）、全程写入 `AuditChain`、原子 `RevertAll()` 一键回滚及受保护的 `GET /_admin/hot` 与 `POST /_admin/hot/revert` 运维路由（WASI 自动回退）。
- **`@Embed` 单二进制静态与 SPA 资源包（`RegisterEmbeddedDir` / `ArborResponse.EmbeddedAsset`）**：
  - 零磁盘 IO 内存服务编译期 `@Embed` `core.embed.Fs`，支持确定性 SHA-256 `ETag` 与 `If-None-Match`（`304 Not Modified`）、`Cache-Control`、MIME 推断、防路径穿越与可选 SPA `index.html` 回退。
- **生产级编译期基数树路由、显式洋葱中间件与静态护栏（`:id`、`*wildcard`、`405 Allow`、`app.Use`、`RouteGroup`、`app.Serve`）**：
  - 提供 `app.GetPublic` / `PostPublic`（强制非空 `publicReason`）、`app.Get` / `Post` / `Put` / `Patch` / `Delete`（强制非空 `policyName`）、`app.Group(prefix, moduleName)`（支持嵌套 `.Group` 与 `.Use(mw)`）、`:id`/`{id}` 路径参数（`ctx.Param("id")`）、`*wildcard` 通配路由与查询参数（`ctx.Query("page")`、`ctx.QueryOr("limit", "20")`），严格守护 `ARBOR001` 并将 `:id` 自动规范为 OpenAPI 3.1 `{id}`。
  - O(1) 按方法分表静态快路径 + 编译期段基数树（严格 `static > :param > *wildcard` 优先级与回溯、注册期冲突检测、RFC 9110 `405 Method Not Allowed` 与有序 `Allow:` 头、以及 `GET` 自动 `HEAD` 回退），将 API 分发延迟降低 39.0%（`573 ns`，`2 allocs/op`）。
  - 显式零魔法洋葱中间件管线（`app.Use(mw)` + `group.Use(mw)` + 内置 `RequestTimingMiddleware`、`CorsMiddleware`、`AccessLogMiddleware`），以编译期强类型组合替代运行时反射与 AOP 动态代理。
- **高性能 HTTP 服务端、零拷贝 `SendFile` 与 `SetMemoryLimit`（`smart-http ^0.1.0` + `std.http` `ka=0`）**：
  - `SmartHttpArborHandler`（实现 `smart_http.HttpHandler`）与 `SmartHttpAdapter`（实现 `smart_http.HttpServerAdapter`）将 `ArborApp` 路由、中间件与双轨鉴权直接桥接至 `smart-http`，默认 `maxKeepAliveRequests = 0`（无限长连接）、`p=1` 零延迟刷写与管线化合并刷写、`RequestCtxPool` 零泄漏隔离、`SwitchableProtocol` / `Hijack` 钩子、原生 `SIGINT`/`SIGTERM` `ServeUntilShutdown` 优雅停机，并提供已校验的 TLS 1.3 / 抗量子混合与可选国密 GM/T 0024 SM2 TLCP 双证书配置钩子。
  - **零拷贝静态文件与下载（`ArborResponse.File` / `FileRange` / `StaticFile` + `app.RegisterStaticDir`）**：TCP 直通内核 `sendfile(2)` / `TransmitFile`（TLS/TLCP 自动 32 KiB 分块流式回退，`StdHttpAdapter` 自动 `std.fs` 回退），完整保留安全响应头并 fail-closed 拦截路径穿越（`..`、`%2e%2e`、`\`、盘符）。
  - **容器内存软上限（`std.runtime.SetMemoryLimit`）**：`ParseMemoryLimitBytes` / `ApplyMemoryLimit` 支持 `server.memory_limit` 与 `LIN_MEMLIMIT`（自动兼容非 GC / WASI 目标）。
  - `StdHttpAdapter` 保留标准库 `std.http` 回退适配器，并显式设置 **`maxKeepAliveRequests = 0`**（彻底消除 `ka=100` 连接反复重建开销）。
  - **`/healthz` & `/readyz` 快速探针旁路**：在 `ArborRequestContext`（UUIDv7 + CIDR 代理校验 + ClientMeta）与 `AuthenticateDualTrack` 分配之前直接返回精确 JSON 响应并完整保留安全响应头。
- **按需启用社区乐高适配器（核心零膨胀，`--features lego` 或按单特性按需开启）**：
  - `validator ^0.1.0`（`--features validator`）：JSON 请求载荷校验中间件，收集多字段 RFC 9457 `422` 错误，内置中国大陆手机号、**GB 11643-1999** 身份证与 **GB 32100-2015** 统一社会信用代码校验。
  - `captcha ^0.1.0`（`--features captcha`）：无状态 HMAC-SHA256 签名字符/算术/滑块反爬虫中间件，支持常数时间校验、TTL 过期与有界 `ReplayCache` 防重放。
  - `authz ^0.1.0`（`--features authz`）：多租户 RBAC / ABAC / ReBAC 策略执行中间件，支持 Casbin 风格 `.conf`/`.csv` 加载、原子热更新与等保三员分离检查。
  - `webhook ^0.1.0`（`--features webhook`）：Standard Webhooks 1.0 HMAC-SHA256 签名出站分发钩子（fail-closed SSRF 防线、指数退避重试、端点熔断、死信队列）与入站验签中间件。
  - `queue ^0.1.0`（`--features queue`，已纳入 `jobs`）：基于 `JobBroker` DIP 的后台任务入队、`UniqueKey` TTL 去重、优先级调度、延迟/重试与死信队列适配器。
  - `i18n ^0.1.0`（`--features i18n`）：RFC 9110 `Accept-Language`（`q` 权重 + BCP-47 回退链）语言协商中间件，自动写入 `Content-Language` 与 `Vary: Accept-Language`，支持 CLDR 复数与安全插值。
  - `report ^0.1.0`（`--features report`）：企业级声明式 BI 报表导出路由辅助（`ReportExportHandler`），支持 XLSX（含 OWASP 公式注入中和）、PDF、HTML/SVG 与 Table 四大真实渲染器、分组聚合（精确 `decimal`）与动态分页。
- **5 层纵深安全 `/_install` 图形化安装向导**：支持 HTML 与 Sans-IO JSON 5 步向导（CSPRNG 一次性 Bootstrap Token、HMAC-SHA256 签名外置 `install.lock` 永久 `404` 熔断、逐响应 CSPRNG script/style CSP `nonce`、Argon2id 强口令、`@Embed` 滚动 SQL 迁移与创世审计日志）。
- **零 CDN `/_docs` 交互式 API 文档与 OpenAPI 3.1 `components.schemas`**：纯 Lin 交互式文档页与内置 "Try It Out" 调试器（`prod` 模式默认硬返 `404`，显式开启时强制管理员鉴权）。
- **零漂移内部文档生成（`arbor docs gen [--check]`）与静态护栏（`ARBOR001`–`ARBOR010`）**：自动生成 `ARCHITECTURE.md` / `API_REFERENCE.md` / `DB_DICTIONARY.md` / `SECURITY_AND_AUDIT.md` 并执行全链路静态合规检查。
- **双轨无状态认证、RFC 9457 统一错误与渐进裁剪**：Cookie+CSRF / Bearer+轮换刷新令牌、`TicketStore`、默认拒绝策略 + 等保三员分离、防篡改 `AuditChain`、`magic-mime` 上传安检及 `starter` / `lego` / `pro` / `gov-pqc` 特性预设。

## 6 层严格无环子包架构（`src/` DAG）

按 Lin 原生目录即模块保持 6 层严格无环子包（`0` 循环依赖），根门面 `import arbor` 保留 `VERSION` 与高频结构体/枚举/转发辅助函数：

```text
arbor/
├── cmd/arbor/                  # CLI（version, new, g, db, introspect, check, compliance, sdk, add, docs）
└── src/
    ├── arbor.lin               # 根门面（VERSION、高频结构体/枚举与转发函数）
    ├── core/                  # 第 1 层：config, context, error, logging, model, sync_lock, traits_ext
    ├── security/              # 第 2 层：audit, auth（含 argon2/fallback）, crypto（含 blake3/sha256）, policy
    ├── data/                  # 第 3 层：db_bridge, outbox, store, upload
    ├── web/                   # 第 4 层：api_docs, http_app, http_openapi（含 fallback）, sdk_gen, view（含 loom）,
    │                          #          std_http_adapter（ka=0）, smart_http_handler, smart_http_adapter
    ├── install/               # 第 5 层：install_wizard（含 fs/nofs 锁存储）
    └── features/              # 第 6 层：按需启用 lego/pro/gov-pqc/micro 适配器（22 个 feat_*.lin，关闭时零字节）
```

> 根门面 `import arbor` 已通过 `Lin 0.22.0` `pub import` 统一再导出高频类型、辅助函数与 DIP Trait；同时保留 `arbor.{core,security,data,web,install,features}` 分层子包供精细导入。

## 已验证质量与基准性能

同机同条件 HTTP 基准实测（`Apple M6`，`12` 核，`32 GiB` RAM，`aarch64-macos`，`Lin 0.22.0-rc.1 --opt speed`，`-t 4 -c 64`，`0` 错误，`0` 重连）：

| 服务端栈 / 端点 | 响应大小 | 二进制体积 | `p=1` RPS | `p=1` P99 | `p=16` RPS | `p=16` P99 | 峰值 RSS (`p=1`) |
|---|---:|---:|---:|---:|---:|---:|---:|
| **`smart-http 0.2.0`**（`features=[]`，`/ping`） | 141 B | 6.0 MiB | **182,766** | **0.16 ms** | **2,457,874** | **1.02 ms** | **9.1 MiB** |
| **`lin/std.http`**（`ka=0`，`/ping`） | 102 B | 5.1 MiB | **180,855** | 0.89 ms | **1,268,387** | 2.00 ms | **16.0 MiB** |
| **`arbor 0.4.3` Smart** `/healthz`（+5 安全头） | 512 B | **5.14 MiB** | **179,816** | **0.65 ms** | **1,244,008** | **2.74 ms** | **14.9 MB** |
| **`arbor 0.4.3` Smart** `/ping`（真实路由 +5 安全头） | 476 B | **5.14 MiB** | **172,385** | **0.74 ms** | **766,777** | 4.85 ms | **18.4 MB** |
| **`arbor 0.4.3` Smart** `/hello/:name`（动态参数路由） | 484 B | **5.14 MiB** | **151,482** | **0.94 ms** | **769,141** | **3.96 ms** | **19.7 MB** |
| **`arbor 0.4.3` Std** `/healthz`（`ka=0` +5 安全头） | 491 B | **5.14 MiB** | 128,630 | 2.37 ms | **593,741** | 3.74 ms | **17.3 MB** |
| **`arbor 0.4.3` Std** `/ping`（真实路由 +5 安全头） | 455 B | **5.14 MiB** | **161,318** | 1.08 ms | **589,889** | 4.47 ms | **14.7 MB** |
| **`Go 1.27.5 net/http`**（`/ping`，无安全头） | 115 B | 7.9 MiB | 150,019 | 0.95 ms | 405,115 | 3.25 ms | 21.3 MiB |

进程内 `lin bench --opt speed --time 100ms --samples 3 .` 核心指标（`arbor 0.4.7`，`Lin 0.22.0`，`aarch64-macos`，全库 0 `Channel[Bool](1)` 伪锁）：
- `BenchArborSmartHttpHealthzFastPath`：**`1.7 us`**（**`0 B / 0 allocs`**）
- `BenchArborHealthzFastPath`：**`180.1 ns`**（`113 B / 1 alloc`）
- `BenchArborDispatchApi`：**`537.0 ns`**（`144 B / 2 allocs`）
- `BenchArborRfc9457Sanitize`：**`1.0 us`**（`800 B / 3 allocs`）
- `BenchArborIdempotencyReplay`：**`438.3 ns`**（`46 B / 2 allocs`）· `BenchArborStatelessAuthVerifyCached`：**`611.1 ns`**（`64 B / 1 alloc`）
- `BenchArborSmartHttpPing`：**`2.5 us`**（`172 B / 2 allocs`）· `BenchArborSmartHttpParamRoute`：**`3.0 us`**（`309 B / 4 allocs`）

- **跨目标 `lin check --deny-warnings`（`0w`）**：
  - 默认（`starter`，含 `smart-http ^0.2.0`、`grove >=0.8.3`、`dts >=0.1.11`）：`native --include-tests`、`x86_64-linux`、`x86_64-windows`
  - `--features lego`：`native --include-tests`、`x86_64-linux`
  - `--features pro,gov-pqc`：`native --include-tests`、`x86_64-linux`
  - 极简核心（`--features ""`）：`native --include-tests`、`wasm32-wasi`
  - CLI（`./cmd/arbor`）：`native --include-tests` · 示例（`01_hello` + `01..05`）：`6/6`
- **测试矩阵（`lin test --no-cache`，`Lin 0.22.0`，默认 / `--opt speed` / `--race` 全绿）**：
  - 默认（`starter` 4 合 1 + 无锁 COW 路由快照 `--race` + `SseStream` + `SendFile` + `@Embed` SPA + `std.hot` + `ArborGen` + 永久安全/边界/脱敏/限流/多并发一致性测试 `src/s_tier_security_test.lin`）：**`46/46`**（默认、`--opt speed`、`--race`）
  - 乐高（`--features lego`）：**`46/46`** · 极简核心（`--features ""`）：**`39/39`** · CLI（`./cmd/arbor`）：**`1/1`**

## 诚实说明

- 实时回环 E2E 测试通过真实 TCP 套接字验证 `SmartHttpAdapter`（单连接 `120` 管线化长连接请求 + 并发 `--race` + 跨请求零泄漏），而远端外部服务（`s3`/`ai`/`ck`/`smtp`/Nacos/etcd/外部 PG/MySQL）保持通过单元与对抗测试覆盖（Gate 7 跟踪真实外部联调）。
- 本次 `Lin 0.22.0` 验证与定时并发压力/故障注入测试在 `aarch64-macos` 本地执行；未在本地运行 24 小时 `x86_64-linux` 生产长稳压测。
- `SmartHttpAdapter` 提供 `WithServerCustomizer`、`WithTlsHook` 与 `WithTlcpHook`（并在 `pqc-hybrid` / `gm-tlcp` 下提供 `BuildSmartHttpPqcTlsHook` / `BuildSmartHttpTlcpHook`）以挂载 TLS 1.3 与国密 SM2 TLCP 双证书配置。
- 根门面 `import arbor` 已通过 `pub import` 再导出核心类型、辅助函数与 DIP Trait，同时保持 6 层子包严格无环（`0` 循环依赖）。

## 许可证

本项目基于 [Apache License, Version 2.0](LICENSE) 开源。

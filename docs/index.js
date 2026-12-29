(() => {
  "use strict";

  const I18N = {
    en: {
      "meta.title": "arbor 0.4.0 · Lin-Native 4-in-1 Full-Stack Web Framework",
      "meta.desc": "Lin-native, stateless-first full-stack web framework (v0.4.0) with Single-Port 4-in-1 (HTTP + WebSocket + SSE + MCP), compile-time zero-reflection @Controller/@Get/@Ws/@McpTool + std.gen, std.hot Ed25519 signed live-reload, @Embed single-binary SPA, smart-http zero-copy SendFile, SetMemoryLimit, and ARBOR001-ARBOR010 guardrails.",
      "nav.skip": "Skip to content",
      "nav.quickstart": "Quickstart",
      "nav.capabilities": "Capabilities",
      "nav.features": "Features",
      "nav.builder": "Builder",
      "nav.benchmarks": "Benchmarks",
      "nav.architecture": "Architecture",
      "nav.cli": "CLI & Docs",
      "hero.release": "v0.4.0 · 4-in-1 & Zero-Reflection",
      "hero.badge": "Lin >= 0.22.0 · Apache-2.0",
      "hero.title": "Full-stack web engineering, rooted in Lin.",
      "hero.lead": "Lin-native full-stack framework uniting Single-Port 4-in-1 (HTTP + WebSocket + SSE + MCP), compile-time zero-reflection @Controller/@McpTool codegen, std.hot Ed25519 signed live-reload, @Embed single-binary SPAs, and ARBOR001–ARBOR010 guardrails.",
      "hero.ctaPrimary": "Build Your Stack",
      "hero.tabCli": "Terminal",
      "hero.foot.app.tag": "6-line Hello World",
      "hero.foot.app.hint": "smart-http ka=0 · graceful drain · ARBOR001",
      "hero.foot.controller.tag": "@Attribute + std.gen",
      "hero.foot.controller.hint": "4-in-1 (:8080 HTTP+WS+SSE+MCP) · ARBOR001",
      "hero.foot.crud.tag": "RouteGroup · :id & ?page=",
      "hero.foot.crud.hint": "O(1) fast path · SendFile · OpenAPI {id}",
      "hero.foot.cli.tag": "arbor CLI · vertical slices",
      "hero.foot.cli.hint": "SmartHttpAdapter + migrations + 8 tests",
      "kpi.p1": "p=1 RPS Keep-Alive",
      "kpi.p16": "p=16 RPS Pipelined",
      "kpi.rss": "Peak p=1 RSS",
      "kpi.deps": "External Runtime Deps",
      "features.eyebrow": "Why Arbor",
      "features.title": "Precision defaults. Zero bloat in core.",
      "features.sub": "Write a 6-line Hello World or scale to enterprise compliance—every capability stays isolated behind feature gates and Dependency Inversion traits.",
      "hl.1.title": "Single-Port 4-in-1 & SendFile",
      "hl.1.desc": "One smart-http port serves REST, RFC 6455 WebSocket (SwitchableProtocol), SSE, and MCP JSON-RPC + kernel SendFile, @Embed SPA bundles, ka=0 keep-alive, and LIN_MEMLIMIT.",
      "hl.2.title": "Zero-Reflection @Attribute + std.hot",
      "hl.2.desc": "Spring-level @Controller/@Get/@Ws/@McpTool ergonomics compiled via std.gen with zero reflection & compile-time ARBOR001, plus std.hot Ed25519 signed live-reload & atomic /_admin/hot/revert.",
      "hl.3.title": "Security & Compliance Ready",
      "hl.3.desc": "Default-deny PolicyEngine, dual-track Cookie+CSRF & Bearer+Refresh auth, tamper-evident AuditChain, MLPS3 Three-Officer separation, and opt-in GM/T 0024 SM2 TLCP & PQC TLS 1.3.",
      "hl.4.title": "Hardened /_install & /_docs",
      "hl.4.desc": "5-layer hardened /_install setup wizard with HMAC-signed install.lock fuse, zero-CDN OpenAPI 3.1 /_docs UI with strict CSP nonce, and zero-dep TypeScript SDK generation.",
      "caps.eyebrow": "Under the Hood",
      "caps.title": "Full Capabilities & Zero-Magic Patterns",
      "caps.sub": "Everything built into arbor's 6 layers—from 4-channel redacted logging and transactional Outbox to compiled radix routing, explicit onion middleware, and 0-byte feature pruning.",
      "caps.badge": "Zero Reflection · 12 DIP Traits",
      "aop.kicker": "Zero-Magic vs Java AOP",
      "aop.title": "Explicit Onion Pipelines, Never Hidden Proxies",
      "aop.sub": "Cross-cutting concerns (CORS, timing, access logs, rate-limits, audit, panic recovery) compose explicitly via app.Use(mw) and group.Use(mw)—compile-time typed, zero reflection, 23 MB RSS.",
      "foot.kicker": "Light-Pack Footprint",
      "foot.title": "Pay Only for What You Enable",
      "foot.sub": "Unused optional adapters compile out to 0 bytes behind Lin @file:When feature gates—start from a 0-dep WASI core or enable enterprise compliance on demand.",
      "foot.col.preset": "Preset / Flag",
      "foot.col.deps": "Optional Deps",
      "foot.col.target": "Runtime & Footprint",
      "builder.eyebrow": "LEGO Configurator",
      "builder.title": "Interactive Stack & Feature Builder",
      "builder.sub": "Pick a base preset and toggle optional LEGO, infrastructure, or compliance features to generate your exact lin.toml and CLI commands.",
      "builder.addLego": "+ Toggle all LEGO (7)",
      "builder.removeLego": "− Remove LEGO extras",
      "builder.reset": "Reset",
      "builder.step1": "1. Choose Base Preset",
      "builder.step2": "2. Toggle Optional Features",
      "builder.cmdTitle": "Verify & Run Commands",
      "builder.summaryTitle": "Included Capabilities",
      "preset.tag.default": "Default",
      "preset.tag.full": "Enterprise",
      "preset.tag.gov": "Compliance",
      "preset.tag.wasm": "WASM / Core",
      "preset.starter": "smart-http 4-in-1 (HTTP+WS+SSE+MCP), LinDB/PG/MySQL, ORM, HTML/Loom views, OpenAPI, Auth, Audit",
      "preset.pro": "starter + lego + Redis, S3, OTel, ClickHouse, Jobs, AI, MCP, KB, WS, Micro",
      "preset.gov": "starter + MLPS3 Three-Officer, GM/T 0024 SM2 TLCP dual-cert, PQC-hybrid TLS 1.3",
      "preset.minimal": "Zero optional deps (core, security, data, web, install only)",
      "grp.lego": "HTTP Engine & Community LEGO Adapters",
      "grp.infra": "Infrastructure, Real-Time & AI",
      "grp.compliance": "Compliance & Post-Quantum Crypto",
      "summary.count": "{n} active capabilities",
      "summary.note.minimal": "Minimal core: zero optional external packages, compiles cleanly to native and wasm32-wasi.",
      "summary.note.normal": "All inactive feature modules compile to 0 bytes. Copy the lin.toml block directly into your project.",
      "showcase.eyebrow": "Real Code, Verified APIs",
      "showcase.title": "Production Patterns in Pure Lin",
      "showcase.sub": "Every snippet maps directly to real arbor v0.4.0 exports in src/ and runnable examples/.",
      "tab.routing": "Routing, :id & Groups",
      "tab.smarthttp": "SmartHttp & SendFile",
      "tab.auth": "Auth & Policy",
      "tab.db": "DB & Migrations",
      "tab.installdocs": "/_install & /_docs",
      "tab.guardrails": "ARBOR001–010 Guardrails",
      "bench.eyebrow": "Verified Benchmarks",
      "bench.title": "High Throughput, Tiny Footprint",
      "bench.sub": "Measured on Apple M6 (12 cores, 32 GiB RAM, macOS), LIN_MAXPROCS=8, -t 4 -c 64, 3 × 2 s trials, 0 errors.",
      "bench.tab.p1": "p=1 Keep-Alive",
      "bench.tab.p16": "p=16 Pipelining",
      "bench.tab.rss": "Memory (RSS)",
      "bench.col.server": "Stack / Endpoint",
      "bench.col.p1": "p=1 RPS",
      "bench.col.p16": "p=16 RPS",
      "bench.col.p99": "P99 (p=1)",
      "bench.col.rss": "Peak RSS",
      "bench.chart.p1.title": "HTTP/1.1 Keep-Alive Throughput (p=1)",
      "bench.chart.p1.hint": "Higher is better · RPS",
      "bench.chart.p16.title": "HTTP/1.1 Pipelined Throughput (p=16)",
      "bench.chart.p16.hint": "Higher is better · RPS",
      "bench.chart.rss.title": "Peak Resident Memory Footprint (RSS at p=1)",
      "bench.chart.rss.hint": "Lower is better · MB",
      "bench.footnote": "Honest note: arbor SmartHttpAdapter serves /healthz (511 B JSON + 5 security headers, +89.0% RPS, 7.2× lower P99, 10.7× lower RSS vs std.http ka=100 baseline), whereas smart-http and Go net/http references serve a minimal 141 B /ping response. Compiled radix trie, O(1) method maps, and atomic counters deliver 573 ns / 2 allocs API route dispatch.",
      "arch.eyebrow": "Strict Acyclic DAG",
      "arch.title": "6-Layer Architecture · Zero Cycles",
      "arch.sub": "Unidirectional imports from core upward to opt-in features. Root `import arbor` re-exports core types, helpers, and DIP traits via Lin 0.22 pub import.",
      "arch.badge": "0 circular dependencies",
      "cli.eyebrow": "Developer Workflow",
      "cli.title": "CLI Command Cheatsheet & Guardrails",
      "cli.sub": "Scaffold vertical slices, verify rolling migrations, enforce ARBOR001–ARBOR010 invariants, and generate zero-drift internal docs from one CLI.",
      "guard.summary": "ARBOR001–ARBOR010 Static Guardrails Reference (10 Rules)",
      "guard.cmd": "arbor check --strict",
      "guard.col.rule": "Rule",
      "guard.col.scope": "Scope",
      "guard.col.desc": "Enforcement",
      "footer.copy": "Apache-2.0 · Built for Lin >= 0.22.0",
      "footer.examples": "Examples",
      "footer.lin": "Lin Website",
      "footer.packages": "Lin Packages",
      "common.copy": "Copy",
      "common.copied": "Copied!",
      "toast.copied": "Copied to clipboard!",
      "toast.copyFail": "Select and copy manually"
    },
    zh: {
      "meta.title": "arbor 0.4.0 · 面向 Lin 的单端口四合一全栈 Web 框架",
      "meta.desc": "面向 Lin >= 0.22.0 的原生全栈 Web 框架（v0.4.0）：单端口 4 合 1（HTTP + WebSocket + SSE + MCP）、编译期零反射 @Controller/@Get/@Ws/@McpTool + std.gen、std.hot Ed25519 签名热更新、@Embed 单二进制 SPA、smart-http 零拷贝 SendFile 与 ARBOR001-ARBOR010 护栏。",
      "nav.skip": "跳转到正文",
      "nav.quickstart": "快速开始",
      "nav.capabilities": "完整能力",
      "nav.features": "核心特性",
      "nav.builder": "特性构建器",
      "nav.benchmarks": "性能基准",
      "nav.architecture": "架构分层",
      "nav.cli": "CLI 与文档",
      "hero.release": "v0.4.0 · 四合一引擎与零反射注解",
      "hero.badge": "Lin >= 0.22.0 · Apache-2.0",
      "hero.title": "根植 Lin 原生，\n疾速构筑全栈服务。",
      "hero.lead": "面向 Lin 的原生全栈框架：单端口 4 合 1（HTTP + WebSocket + SSE + MCP）、编译期零反射 @Controller/@McpTool 代码生成、std.hot Ed25519 签名热更新、@Embed 单二进制 SPA 与 ARBOR001–ARBOR010 静态护栏。",
      "hero.ctaPrimary": "定制你的技术栈",
      "hero.tabCli": "终端命令",
      "hero.foot.app.tag": "6 行极简启动",
      "hero.foot.app.hint": "smart-http ka=0 · 优雅停机 · ARBOR001",
      "hero.foot.controller.tag": "零反射 @Attribute + std.gen",
      "hero.foot.controller.hint": "单端口 4 合 1（HTTP+WS+SSE+MCP）· 编译期 ARBOR001",
      "hero.foot.crud.tag": "RouteGroup · :id 与 ?page=",
      "hero.foot.crud.hint": "O(1) 快路径 · 零拷贝 SendFile · OpenAPI",
      "hero.foot.cli.tag": "arbor CLI · 纵向切片",
      "hero.foot.cli.hint": "生成 SmartHttpAdapter、迁移与 8 项安全测试",
      "kpi.p1": "p=1 长连接 RPS",
      "kpi.p16": "p=16 管线化 RPS",
      "kpi.rss": "p=1 峰值内存 RSS",
      "kpi.deps": "外部运行时依赖",
      "features.eyebrow": "为什么选择 Arbor",
      "features.title": "精密默认配置，核心零膨胀。",
      "features.sub": "6 行写出第一个接口，也可平滑演进至企业级合规栈——全部扩展能力均由特性门控与依赖倒置 Trait 清晰隔离。",
      "hl.1.title": "单端口 4 合 1 与零拷贝 SendFile",
      "hl.1.desc": "单个 smart-http 端口同时承载 REST、RFC 6455 WebSocket（SwitchableProtocol）、SSE 与 MCP JSON-RPC，集成内核 SendFile、@Embed 单二进制 SPA 与 LIN_MEMLIMIT。",
      "hl.2.title": "零反射 @Attribute + std.hot 热更新",
      "hl.2.desc": "@Controller/@Get/@Ws/@McpTool 注解在编译期由 std.gen 生成静态路由（0 反射、编译期拦截 ARBOR001）；内置 std.hot Ed25519 签名热更新与 /_admin/hot/revert 回滚。",
      "hl.3.title": "安全与合规开箱即用",
      "hl.3.desc": "默认拒绝 PolicyEngine、Cookie+CSRF 与 Bearer+刷新双轨认证、防篡改 AuditChain 审计链、等保三级三员分离，以及可选国密 SM2 TLCP 与抗量子 PQC TLS 1.3。",
      "hl.4.title": "加固 /_install 与零 CDN /_docs",
      "hl.4.desc": "内置 5 层加固 /_install 安装向导（HMAC 签名 install.lock 永久熔断）、严格 CSP nonce 的交互式 OpenAPI 3.1 /_docs 调试页，以及零依赖 TypeScript SDK 生成器。",
      "caps.eyebrow": "全景能力矩阵",
      "caps.title": "完整内置能力与零魔法架构",
      "caps.sub": "一览 arbor 6 层核心宝库：4 通道脱敏日志、事务 Outbox、安全上传、编译期基数树路由、显式洋葱中间件与 0 字节按需裁剪。",
      "caps.badge": "零反射 · 12 大 DIP Trait",
      "aop.kicker": "零魔法架构 vs Java AOP",
      "aop.title": "显式洋葱中间件，拒绝隐藏代理魔法",
      "aop.sub": "日志、耗时、CORS、限流、审计与异常映射全部通过 app.Use(mw) 与 group.Use(mw) 显式编排——编译期强类型、零反射代理，仅占 23 MB RSS。",
      "foot.kicker": "轻装上阵 · 按需裁剪",
      "foot.title": "只为启用的能力买单",
      "foot.sub": "未开启的可选适配器在 Lin @file:When 特性门控下编译为 0 字节——既可零依赖运行于 WASM，也能按需装配全套企业与国密合规栈。",
      "foot.col.preset": "预设 / 特性参数",
      "foot.col.deps": "可选依赖",
      "foot.col.target": "运行目标与开销",
      "builder.eyebrow": "乐高配置器",
      "builder.title": "交互式技术栈与特性构建器",
      "builder.sub": "选择基础预设并自由勾选乐高、基础设施或合规特性，实时生成可直接复制的 lin.toml 与校验命令。",
      "builder.addLego": "+ 一键勾选全部乐高 (7)",
      "builder.removeLego": "− 移除额外乐高",
      "builder.reset": "重置默认",
      "builder.step1": "1. 选择基础预设",
      "builder.step2": "2. 按需勾选可选特性",
      "builder.cmdTitle": "校验与运行命令",
      "builder.summaryTitle": "当前包含能力",
      "preset.tag.default": "默认推荐",
      "preset.tag.full": "企业全栈",
      "preset.tag.gov": "合规 / 抗量子",
      "preset.tag.wasm": "极简 / WASM",
      "preset.starter": "smart-http 4 合 1（HTTP+WS+SSE+MCP）、LinDB/PG/MySQL、ORM、HTML/Loom 视图、OpenAPI、认证与审计",
      "preset.pro": "starter + lego + Redis、S3、OTel、ClickHouse、任务队列、AI、MCP、知识库、WS、微服务",
      "preset.gov": "starter + 等保三级三员分离、国密 GM/T 0024 SM2 TLCP 双证书、PQC 混合 TLS 1.3",
      "preset.minimal": "零可选依赖（仅含 core、security、data、web、install）",
      "grp.lego": "HTTP 引擎与社区乐高适配器",
      "grp.infra": "基础设施、实时通信与 AI",
      "grp.compliance": "安全合规与抗量子密码",
      "summary.count": "已启用 {n} 项能力",
      "summary.note.minimal": "极简核心模式：零可选外部依赖，可无障碍交叉编译至原生与 wasm32-wasi。",
      "summary.note.normal": "未勾选的特性模块编译体积为 0 字节，直接将上方 lin.toml 片段粘贴至项目即可。",
      "showcase.eyebrow": "真实代码 · 实测 API",
      "showcase.title": "纯 Lin 生产级开发范式",
      "showcase.sub": "每段示例均严格对应 arbor v0.4.0 的 src/ 真实导出与可运行 examples/。",
      "tab.routing": "路由、:id 与分组",
      "tab.smarthttp": "SmartHttp 与 SendFile",
      "tab.auth": "认证与策略",
      "tab.db": "数据库与迁移",
      "tab.installdocs": "/_install 与 /_docs",
      "tab.guardrails": "ARBOR001–010 护栏",
      "bench.eyebrow": "实测性能基准",
      "bench.title": "极速吞吐，超低内存占用",
      "bench.sub": "测试环境：Apple M6（12 核，32 GiB RAM，macOS），LIN_MAXPROCS=8，-t 4 -c 64，3 × 2 秒中位数，零错误。",
      "bench.tab.p1": "p=1 长连接",
      "bench.tab.p16": "p=16 管线化",
      "bench.tab.rss": "内存占用 (RSS)",
      "bench.col.server": "服务端栈 / 端点",
      "bench.col.p1": "p=1 RPS",
      "bench.col.p16": "p=16 RPS",
      "bench.col.p99": "P99 延迟 (p=1)",
      "bench.col.rss": "峰值 RSS",
      "bench.chart.p1.title": "HTTP/1.1 长连接吞吐量 (p=1)",
      "bench.chart.p1.hint": "越高越好 · RPS",
      "bench.chart.p16.title": "HTTP/1.1 管线化吞吐量 (p=16)",
      "bench.chart.p16.hint": "越高越好 · RPS",
      "bench.chart.rss.title": "p=1 峰值常驻内存占用 (RSS)",
      "bench.chart.rss.hint": "越低越好 · MB",
      "bench.footnote": "透明说明：arbor SmartHttpAdapter 实测接口为 /healthz（511 B JSON + 5 项安全响应头，对比 std.http ka=100 基线提升 +89.0% RPS、P99 降低 7.2×、RSS 降低 10.7×）；smart-http 与 Go net/http 参考项为极简 141 B /ping 接口。O(1) 按方法分表路由、编译期基数树与原子计数实现 573 ns / 2 allocs 路由分发。",
      "arch.eyebrow": "严格无环 DAG",
      "arch.title": "6 层清晰架构 · 零循环依赖",
      "arch.sub": "自 core 向 features 严格单向依赖。根门面 import arbor 基于 Lin 0.22 pub import 统一再导出核心类型、辅助函数与 DIP Trait。",
      "arch.badge": "0 循环依赖",
      "cli.eyebrow": "开发者工作流",
      "cli.title": "CLI 速查表与静态护栏",
      "cli.sub": "一个 CLI 覆盖纵向切片脚手架、滚动迁移校验、ARBOR001–ARBOR010 安全检查与零漂移文档生成。",
      "guard.summary": "ARBOR001–ARBOR010 静态护栏规则总表（10 条）",
      "guard.cmd": "arbor check --strict",
      "guard.col.rule": "规则码",
      "guard.col.scope": "检查范围",
      "guard.col.desc": "强制约束说明",
      "footer.copy": "Apache-2.0 · 面向 Lin >= 0.22.0 构建",
      "footer.examples": "代码示例",
      "footer.lin": "Lin 官网",
      "footer.packages": "Lin 包索引",
      "common.copy": "复制",
      "common.copied": "已复制!",
      "toast.copied": "已复制到剪贴板!",
      "toast.copyFail": "请手动选中复制"
    }
  };

  const HERO_SNIPPETS = {
    app: {
      lang: "lin",
      code: `import arbor

fun Main() {
  let app = arbor.New()
  app.Public("/hello/:name") { ctx =>
    arbor.Text("Hello, " + ctx.ParamOr("name", "Lin") + "!")
  }
  app.Listen(8080)
}`
    },
    controller: {
      lang: "lin",
      code: `@arbor.Controller(prefix: "/api/v1/orders", moduleName: "orders")
struct OrdersCtrl {}

def OrdersCtrl {
  @arbor.Get("/:id") @arbor.Policy("orders:read")
  pub fun Get(self, ctx: dyn arbor.RequestContext, _: String)
    -> arbor.ArborResponse ! arbor.ArborError {
    let id = ctx.Param("id") ?? ""
    .Ok(arbor.ArborResponse.Json(200, #"{"id":""# + id + "\\"}"))
  }
  @arbor.Ws(path: "/live") @arbor.Policy("orders:stream")
  pub fun Live(self, s: arbor.WsSession, ev: arbor.WsEvent) {
    if let .Text(m) = ev { _ = s.SendText("echo:" + m) }
  }
  @arbor.McpTool(name: "lookup_order") @arbor.Policy("mcp:orders")
  pub fun Lookup(self, args: json.Value)
    -> mcp.ToolResult ! mcp.McpError {
    .Ok(mcp.ToolResult.Text(args.GetStr("id") ?? ""))
  }
}`
    },
    crud: {
      lang: "lin",
      code: `import arbor

fun MountOrders(app: arbor.ArborApp) -> Unit ! arbor.ArborError {
  let orders = app.Group("/api/v1/orders", "orders")
  try orders.Get("", "orders.CanRead") { ctx, _ =>
    let page = ctx.QueryOr("page", "1")
    .Ok(arbor.ArborResponse.Json(200, #"{"page":""# + page + "\\"}"))
  }
  try orders.Get("/:id", "orders.CanRead") { ctx, _ =>
    let id = ctx.Param("id") ?? ""
    .Ok(arbor.ArborResponse.Json(200, #"{"id":""# + id + "\\"}"))
  }
  try app.RegisterStaticDir("/assets", "public", "max-age=3600")
  .Ok(.())
}`
    },
    cli: {
      lang: "sh",
      code: `# 1. Scaffold a vertical-slice arbor app (SmartHttpAdapter included)
$ arbor new hello-app --preset starter --ui html --db lindb
$ cd hello-app && lin fetch .

# 2. Generate an 8-file module + rolling SQL + 8 security tests
$ arbor g module orders --fields code:string,amount:i64

# 3. Verify static guardrails, rolling migrations & zero-drift docs
$ arbor check --strict . && arbor db check-rolling . && arbor docs gen --check .

# 4. Run high-throughput smart-http server
$ lin run .`
    }
  };

  const LEGO_FEATURES = ["validator", "captcha", "authz", "webhook", "queue", "i18n", "report"];

  const PRESET_INCLUDES = {
    starter: ["smart-http", "ws", "mcp"],
    pro: ["smart-http", ...LEGO_FEATURES, "redis", "s3", "otel", "ck", "jobs", "ws", "smtp", "ai", "mcp", "kb", "micro"],
    "gov-pqc": ["smart-http", "ws", "mcp", "mlps3", "gm-tlcp", "pqc-hybrid"],
    minimal: []
  };

  const FEATURE_GROUPS = [
    {
      titleKey: "grp.lego",
      items: ["smart-http", "validator", "captcha", "authz", "webhook", "queue", "i18n", "report"]
    },
    {
      titleKey: "grp.infra",
      items: ["redis", "s3", "otel", "ck", "jobs", "ws", "smtp", "ai", "mcp", "kb", "micro"]
    },
    {
      titleKey: "grp.compliance",
      items: ["mlps3", "gm-tlcp", "pqc-hybrid"]
    }
  ];

  const CAPABILITY_LABELS = {
    en: {
      starter: ["LinDB / PG / MySQL + ORM", "HTML & Loom Views", "OpenAPI 3.1 + /_docs", "Argon2id + JWT Auth", "AuditChain"],
      minimal: ["ArborApp Sans-IO Core", "RFC 9457 Errors", "PolicyEngine", "5-Layer /_install"],
      "smart-http": "smart-http HTTP/1.1",
      validator: "PRC Validator (GB 11643/32100)",
      captcha: "HMAC Captcha",
      authz: "RBAC/ABAC/ReBAC Authz",
      webhook: "Standard Webhooks 1.0",
      queue: "JobBroker Queue + DLQ",
      i18n: "Accept-Language i18n",
      report: "XLSX/PDF/HTML Report",
      redis: "Redis Store",
      s3: "S3 Object Storage",
      otel: "OpenTelemetry",
      ck: "ClickHouse",
      jobs: "Cron Jobs",
      ws: "WebSocket Hub",
      smtp: "SMTP Mailer",
      ai: "LLM Client",
      mcp: "MCP Server",
      kb: "Vector KB / RAG",
      micro: "gRPC / Nacos / Etcd",
      mlps3: "MLPS3 Three-Officer + WebAuthn",
      "gm-tlcp": "GM/T 0024 SM2 TLCP",
      "pqc-hybrid": "PQC-Hybrid TLS 1.3"
    },
    zh: {
      starter: ["LinDB / PG / MySQL + ORM", "HTML 与 Loom 视图", "OpenAPI 3.1 + /_docs", "Argon2id + JWT 认证", "AuditChain 审计链"],
      minimal: ["ArborApp 无 IO 核心", "RFC 9457 错误", "默认拒绝 PolicyEngine", "5 层 /_install 向导"],
      "smart-http": "smart-http 高性能引擎",
      validator: "校验器 (手机号/身份证/信用码)",
      captcha: "无状态 HMAC 验证码",
      authz: "多租户 RBAC/ABAC/ReBAC",
      webhook: "Standard Webhooks 1.0",
      queue: "异步队列 + DLQ",
      i18n: "BCP-47 国际化协商",
      report: "XLSX/PDF/HTML 报表",
      redis: "Redis 分布式存储",
      s3: "S3 对象存储",
      otel: "OpenTelemetry 可观测性",
      ck: "ClickHouse 分析库",
      jobs: "Cron 定时任务",
      ws: "WebSocket 实时通信",
      smtp: "SMTP 邮件发送",
      ai: "LLM 大模型适配",
      mcp: "MCP 协议服务",
      kb: "向量知识库 / RAG",
      micro: "gRPC / Nacos / Etcd",
      mlps3: "等保三级三员分离 + WebAuthn",
      "gm-tlcp": "国密 GM/T 0024 SM2 TLCP",
      "pqc-hybrid": "抗量子混合 TLS 1.3"
    }
  };

  const SHOWCASE = {
    routing: {
      file: "examples/01_hello_starter.lin",
      lang: "lin",
      badge: "arbor.web · :id & RouteGroup",
      source: "src/web/router_sugar.lin · examples/01_hello_starter.lin",
      en: {
        title: "6-Line Hello World, :id Params & RouteGroup",
        desc: "Start with arbor.New(), app.Public, arbor.Text/Json/Html, and app.Listen(8080)—or graduate seamlessly to RouteGroup, policy-protected Get/Post/Put/Patch/Delete, and OpenAPI 3.1 {id} schemas under ARBOR001.",
        points: [
          "Zero stutter: arbor.New(), arbor.Text/Json/Html, ctx.ParamOr, app.Public, and app.Listen(8080).",
          "Protected shortcuts fail-closed on empty policyName; public mutation routes require publicReason.",
          "app.Listen(8080) marks ready, applies LIN_MEMLIMIT, and handles SIGINT/SIGTERM graceful drain."
        ]
      },
      zh: {
        title: "6 行极简启动、:id 参数与 RouteGroup",
        desc: "用 arbor.New()、app.Public、arbor.Text/Json/Html 与 app.Listen(8080) 六行起飞，无缝平滑演进至 RouteGroup、策略保护写路由与 OpenAPI 3.1 {id} 文档。",
        points: [
          "零啰嗦语法糖：arbor.New()、arbor.Text/Json/Html、ctx.ParamOr、app.Public 与 app.Listen(8080)。",
          "受保护路由空 policyName 或公开写路由空 publicReason 均在注册期 fail-closed 拦截。",
          "app.Listen(8080) 一行完成 MarkReady、LIN_MEMLIMIT 内存软上限与优雅停机。"
        ]
      },
      code: `import arbor

fun BuildHelloApp() -> arbor.ArborApp ! arbor.ArborError {
  let app = try arbor.ArborApp.Default()
  try app.GetPublic("/hello/:name", "public greeting") { ctx, _ =>
    let name = ctx.Param("name") ?? "world"
    let lang = ctx.QueryOr("lang", "en")
    .Ok(arbor.ArborResponse.Json(200, #"{"hello":""# + name + #"","lang":""# + lang + "\\"}"))
  }
  let orders = app.Group("/api/v1/orders", "orders")
  try orders.Get("/:id", "orders.CanRead") { ctx, _ =>
    let id = ctx.Param("id") ?? ""
    .Ok(arbor.ArborResponse.Json(200, #"{"id":""# + id + #"","trace_id":""# + ctx.TraceId() + "\\"}"))
  }
  app.MarkReady()
  .Ok(app)
}`
    },
    smarthttp: {
      file: "examples/02_smart_http_server.lin",
      lang: "lin",
      badge: "smart-http ^0.1.0 · SendFile",
      source: "src/web/smart_http_adapter.lin · src/web/response.lin",
      en: {
        title: "SmartHttpAdapter, Zero-Copy SendFile & SetMemoryLimit",
        desc: "Serve static directories and downloads via kernel sendfile(2) on TCP (32 KiB chunked fallback on TLS/TLCP), enforce container memory limits via std.runtime.SetMemoryLimit, and drain gracefully on SIGINT/SIGTERM.",
        points: [
          "RegisterStaticDir & ArborResponse.File bypass heap buffering while preserving full security headers.",
          "ResolveSafeStaticPath blocks .., %2e%2e, backslashes, and drive prefixes with 403 ProblemDetail.",
          "ParseMemoryLimitBytes(\"512MiB\") + LIN_MEMLIMIT tighten GC pacing and idle page scavenging."
        ]
      },
      zh: {
        title: "SmartHttpAdapter、零拷贝 SendFile 与内存软上限",
        desc: "基于 smart-http 在 TCP 上以内核 sendfile(2) 零拷贝直出静态目录与文件下载（TLS/TLCP 自动 32 KiB 分块流式回退），配合 std.runtime.SetMemoryLimit 与原生信号优雅停机。",
        points: [
          "RegisterStaticDir 与 ArborResponse.File 绕过整文件堆缓冲并完整保留安全响应头。",
          "ResolveSafeStaticPath 严格拦截 ..、%2e%2e、反斜杠与盘符路径穿越并返 403。",
          "支持 server.memory_limit 与 LIN_MEMLIMIT，自动拉紧容器 GC 节奏与物理页归还。"
        ]
      },
      code: `import std.time
import arbor

fun StartSmartServer() -> Unit ! arbor.ArborError {
  var cfg = arbor.ArborConfig.Default()
  cfg.memoryLimitBytes = try arbor.ParseMemoryLimitBytes("512MiB")
  let app = try arbor.ArborApp.New(cfg)
  try app.RegisterStaticDir("/assets", "docs/assets", "max-age=3600")
  try app.GetPublic("/api/v1/ping", "public ping") { ctx, _ =>
    let body = #"{"pong":true,"trace_id":""# + ctx.TraceId() + "\\\"}"
    .Ok(arbor.ArborResponse.Json(200, body))
  }
  app.MarkReady()

  let sCfg = arbor.SmartHttpAdapterConfig.Default()
  var adapter = try arbor.SmartHttpAdapter.New(app, sCfg)
  if let .Err(e) = adapter.Listen("0.0.0.0", 8080u16) {
    return .Err(arbor.ArborError.Internal("LISTEN_FAILED", e.ToString()))
  }
  _ = adapter.ServeUntilShutdown(time.Duration.FromSeconds(30))
  .Ok(.())
}`
    },
    auth: {
      file: "examples/03_crud_auth_policy.lin",
      lang: "lin",
      badge: "arbor.security · Zero Sticky Sessions",
      source: "src/security/auth.lin · src/security/policy.lin · src/security/audit.lin",
      en: {
        title: "Dual-Track Auth, PolicyEngine & AuditChain",
        desc: "Authenticate browsers (Cookie + CSRF) and APIs/mobile clients (Bearer + Refresh rotation) side by side, enforce default-deny RBAC/MLPS3 Three-Officer separation, and seal actions into AuditChain.",
        points: [
          "StatelessTokenCodec verifies Ed25519/AES-GCM tokens locally with ~721 ns cached hot path.",
          "PolicyEngine enforces strict mutual exclusion among sysadmin, secadmin, and auditor.",
          "AuditChain links every event via BLAKE3/SHA-256 hash chain with VerifyRange proofs."
        ]
      },
      zh: {
        title: "双轨无状态认证、策略引擎与审计链",
        desc: "同时支持浏览器（Cookie + CSRF）与 API/移动端（Bearer + 刷新轮换），通过默认拒绝 PolicyEngine 落实等保三级三员分离，并将关键操作写入防篡改 AuditChain。",
        points: [
          "StatelessTokenCodec 本地校验 Ed25519/AES-GCM 令牌，缓存热路径约 721 ns。",
          "PolicyEngine 严格强制 sysadmin / secadmin / auditor 三员角色互斥。",
          "AuditChain 基于 BLAKE3/SHA-256 哈希链串联日志并支持 VerifyRange 完整性校验。"
        ]
      },
      code: `import std.time
import arbor.core as tcore
import arbor.security as tsec

let profile = try tsec.StandardProfile.New("kid-1", aesKey32, edSeed32)
let codec = try tsec.StatelessTokenCodec.New(
  profile, "kid-1", "arbor-app", 900, 604800,
)
let policy = tsec.PolicyEngine.New(true)
policy.Grant("editor", "items", "create", false)

let auth = try tsec.AuthenticateDualTrack(
  codec, "POST", reqHeaders, "arbor_session", "arbor_csrf",
)
try policy.Authorize(ctx, "items", "create")

let audit = tsec.AuditChain.New(profile, "kid-1")
_ = audit.Append(tsec.AuditEvent{
  action: "items.create"; resource: "items"; outcome: "allow"
  actorId: auth.principal.subjectId; tenantId: auth.principal.tenantId
  timestampMs: time.SystemTime.Now().UnixMillis()
})`
    },
    db: {
      file: "src/data/outbox.lin",
      lang: "lin",
      badge: "arbor.data · @Embed Migrations",
      source: "src/core/model.lin · src/data/outbox.lin · cmd/arbor/checks.lin",
      en: {
        title: "Multi-Tenant RecordMeta, Rolling SQL & Outbox",
        desc: "Standardize tenant, audit, and soft-delete columns across LinDB, PostgreSQL, MySQL, and SQLite. Ship zero-downtime paired migrations and transactional outbox event delivery.",
        points: [
          "UniqueActiveIndexSql builds partial/filtered indexes safe for soft-deleted rows.",
          "arbor db check-rolling blocks destructive DDL across paired NNNN_name.{up,down}.sql.",
          "TransactionalOutbox provides lease polling, backoff retries, and _arbor_outbox_dlq."
        ]
      },
      zh: {
        title: "多租户 RecordMeta、滚动迁移与事务 Outbox",
        desc: "在 LinDB、PostgreSQL、MySQL 与 SQLite 间统一租户、审计与软删除字段；结合成对 @Embed 滚动迁移与事务 Outbox 实现零停机演进与可靠异步投递。",
        points: [
          "UniqueActiveIndexSql 生成兼容软删除语义的唯一索引 SQL。",
          "arbor db check-rolling 校验成对 NNNN_name.{up,down}.sql 的滚动升级安全性。",
          "TransactionalOutbox 内置租约拉取、指数退避重试与 _arbor_outbox_dlq 死信表。"
        ]
      },
      code: `import migrate
import arbor.core as tcore
import arbor.data as tdata

// Consistent multi-tenant & soft-delete base columns
let baseSql = tcore.BaseColumnsSql(migrate.SqlDialect.Postgres)
let idxSql = try tcore.UniqueActiveIndexSql("orders", "order_no")
let meta = tcore.NewRecordMeta(tenantId, actorId, nowMs)

// Atomic outbox table + dead-letter queue DDL
let outboxDdl = tdata.OutboxTableDdl()
let dlqDdl = tdata.OutboxDlqTableDdl()
let job = tdata.JobEnvelope{
  topic: "orders.created"
  tenantId: meta.tenantId
  payloadJson: #"{"order_no":"ORD-1001"}"#
  idempotencyKey: "ord-1001"
}`
    },
    installdocs: {
      file: "install_and_docs.lin",
      lang: "lin",
      badge: "arbor.install + arbor.web · Zero CDN",
      source: "src/install/install_wizard.lin · src/web/api_docs.lin · src/web/sdk_gen.lin",
      en: {
        title: "5-Layer /_install Wizard, /_docs & TS SDK",
        desc: "Provide a hardened 5-step browser/JSON installer that permanently fuses to 404 after completion, plus a zero-CDN OpenAPI 3.1 /_docs UI and zero-dependency TypeScript SDK generator.",
        points: [
          "CSPRNG Bootstrap Token (constant-time verify + 5-fail lockout) & HMAC-signed install.lock.",
          "Per-response CSPRNG CSP nonce protects inline scripts/styles on both /_install and /_docs.",
          "GenerateTsTypes & GenerateAdapter target fetch, uni, and taro with zero runtime deps."
        ]
      },
      zh: {
        title: "5 层加固 /_install 向导、/_docs 与 TS SDK",
        desc: "内置浏览器与 Sans-IO JSON 五步安装向导（完成后永久 404 熔断），以及零外部 CDN 的交互式 OpenAPI 3.1 /_docs 调试页与零依赖 TypeScript SDK 生成器。",
        points: [
          "CSPRNG 一次性 Bootstrap Token（常数时间校验 + 5 次失败锁定）与 HMAC 签名 install.lock。",
          "/_install 与 /_docs 均使用逐响应 CSPRNG CSP nonce 严格隔离内联脚本与样式。",
          "GenerateTsTypes / GenerateAdapter 一键生成面向 fetch、uni、taro 的零依赖 TS 客户端。"
        ]
      },
      code: `import arbor.install as tinst
import arbor.web as tweb

// 1. Mount 5-layer hardened /_install setup wizard
let wizard = try tinst.InstallWizard.New(
  tinst.InstallWizardConfig{ appName: "acme-portal"; lockSigningKey: signingKey },
  tinst.MemoryInstallLockStore.New(),
  dbAdapter,
)
app.MountInstallWizard(wizard)

// 2. Register OpenAPI 3.1 schema for /_docs & generate zero-dep TS SDK
try app.RegisterSchema(tweb.ApiSchemaSpec{
  name: "CreateItemReq"
  description: "Request body for creating a tenant-scoped item."
  fields: [tweb.SchemaFieldSpec{ name: "title"; fieldType: "string"; required: true }]
})
let openApiJson = try app.OpenApiJson()
let fetchAdapterTs = tweb.GenerateAdapter(tweb.SdkAdapterKind.Fetch)`
    },
    guardrails: {
      file: "arbor-check.sh",
      lang: "sh",
      badge: "ARBOR001–ARBOR010 · CI Enforced",
      source: "cmd/arbor/checks.lin · cmd/arbor/docs_gen.lin",
      en: {
        title: "ARBOR001–ARBOR010 Static Guardrails",
        desc: "Prevent AI-assisted drift and security regressions before code ever merges. arbor check --strict enforces route policies, parameterized SQL, layering boundaries, and 8 security tests per module.",
        points: [
          "ARBOR001–ARBOR005 block unguarded mutations, dynamic SQL concat, tenant leaks, N+1 loops, and skipped security tests.",
          "ARBOR006–ARBOR010 enforce external arbor.toml, clean handler/service/repo layering, and 7+1 vertical-slice whitelists.",
          "Combine with arbor compliance check --profile mlps3 --format sarif in CI."
        ]
      },
      zh: {
        title: "ARBOR001–ARBOR010 静态护栏体系",
        desc: "在代码合入前拦截 AI 编码漂移与安全回归。arbor check --strict 静态检查路由鉴权策略、参数化 SQL、层级边界以及每个模块必备的 8 项安全测试。",
        points: [
          "ARBOR001–ARBOR005 拦截无策略写路由、动态 SQL 拼接、租户越权、N+1 循环查询与跳过安全测试。",
          "ARBOR006–ARBOR010 强制外置 arbor.toml、严格 handler/service/repo 分层与 7+1 纵向切片目录白名单。",
          "可在 CI 中配合 arbor compliance check --profile mlps3 --format sarif 自动化阻断。"
        ]
      },
      code: `# Enforce all 10 ARBOR001-ARBOR010 guardrails on server or WASM targets
$ arbor check --strict --target server .

# Verify @Embed paired rolling SQL migrations (NNNN_name.{up,down}.sql)
$ arbor db check-rolling .

# Ensure generated internal architecture & API docs have zero drift
$ arbor docs gen --check .

# Run MLPS3 8-domain compliance audit with SARIF output for CI
$ arbor compliance check --profile mlps3 --format sarif .`
    }
  };

  const BENCH_DATA = [
    {
      key: "smart",
      nameEn: "smart-http",
      subEn: "/ping · 141 B ref",
      nameZh: "smart-http",
      subZh: "/ping · 141 B 参考",
      p1: 166188,
      p16: 276004,
      p99: "0.76 ms",
      rssVal: 21.0,
      rssLabel: "21.0 MB",
      cls: "smart"
    },
    {
      key: "arbor4",
      nameEn: "arbor v0.4 SmartHttpAdapter",
      subEn: "/healthz · 511 B JSON + 5 headers",
      nameZh: "arbor v0.4 SmartHttpAdapter",
      subZh: "/healthz · 511 B JSON + 5 安全头",
      p1: 159176,
      p16: 264269,
      p99: "1.04 ms",
      rssVal: 23.0,
      rssLabel: "23.0 MB",
      cls: "arbor",
      highlight: true
    },
    {
      key: "go",
      nameEn: "Go net/http",
      subEn: "/ping · ref",
      nameZh: "Go net/http",
      subZh: "/ping · 参考",
      p1: 153737,
      p16: 374510,
      p99: "—",
      rssVal: null,
      rssLabel: "—",
      cls: "go"
    },
    {
      key: "arborLegacy",
      nameEn: "arbor std.http (ka=100)",
      subEn: "/healthz · std.http baseline",
      nameZh: "arbor std.http (ka=100)",
      subZh: "/healthz · std.http 基线",
      p1: 84227,
      p16: 99854,
      p99: "7.54 ms",
      rssVal: 245.5,
      rssLabel: "245.5 MB",
      cls: "old"
    }
  ];

  const BENCH_DELTAS = {
    en: {
      p1: [
        { val: "+89.0%", title: "p=1 Keep-Alive Gain", desc: "159,176 vs 84,227 RPS (smart-http vs std.http)", cls: "" },
        { val: "7.2×", title: "Lower P99 Tail Latency", desc: "1.04 ms vs 7.54 ms under -c 64 load", cls: "indigo" },
        { val: "10.7×", title: "Lower Memory RSS", desc: "23.0 MB vs 245.5 MB at peak p=1", cls: "ok" }
      ],
      p16: [
        { val: "2.65×", title: "p=16 Pipelined Gain", desc: "264,269 vs 99,854 RPS (smart-http vs std.http)", cls: "" },
        { val: "9.9×", title: "Lower Pipelined P99", desc: "7.46 ms vs 74.09 ms P99 latency", cls: "indigo" },
        { val: "0", title: "Socket Errors", desc: "Zero errors across 3 × 2 s runs", cls: "ok" }
      ],
      rss: [
        { val: "23.0 MB", title: "arbor v0.4 Peak RSS", desc: "Full framework + 5 security headers", cls: "ok" },
        { val: "10.7×", title: "Memory Reduction", desc: "Down from 245.5 MB on std.http ka=100", cls: "" },
        { val: "83 B", title: "SmartHttp Fast-Path", desc: "2 allocs/op with RequestCtxPool reuse", cls: "indigo" }
      ]
    },
    zh: {
      p1: [
        { val: "+89.0%", title: "p=1 长连接吞吐提升", desc: "159,176 对比 84,227 RPS（smart-http vs std.http）", cls: "" },
        { val: "7.2×", title: "P99 尾延迟降低", desc: "-c 64 并发下由 7.54 ms 降至 1.04 ms", cls: "indigo" },
        { val: "10.7×", title: "峰值内存降低", desc: "p=1 峰值 RSS 由 245.5 MB 降至 23.0 MB", cls: "ok" }
      ],
      p16: [
        { val: "2.65×", title: "p=16 管线吞吐倍增", desc: "264,269 对比 99,854 RPS（smart-http vs std.http）", cls: "" },
        { val: "9.9×", title: "管线化 P99 显著下降", desc: "P99 延迟由 74.09 ms 降至 7.46 ms", cls: "indigo" },
        { val: "0", title: "连接与请求错误", desc: "3 × 2 秒高压压测全程零错误", cls: "ok" }
      ],
      rss: [
        { val: "23.0 MB", title: "arbor v0.4 峰值 RSS", desc: "完整框架路由 + 5 项安全响应头", cls: "ok" },
        { val: "10.7×", title: "常驻内存大幅瘦身", desc: "相比 std.http ka=100 的 245.5 MB 降低 90.6%", cls: "" },
        { val: "83 B", title: "探针快路径分配", desc: "RequestCtxPool 复用，仅 2 次分配/请求", cls: "indigo" }
      ]
    }
  };

  const CAPABILITY_PILLARS = [
    {
      name: "arbor.core",
      tagEn: "12 files · Foundation",
      tagZh: "12 文件 · 核心底座",
      color: "#0284c7",
      en: [
        "<strong>4-Channel Redacted Logging:</strong> Isolated access/app/sql/audit channels with automatic secret firewall, CRLF guard, and UTF-8 16 KiB cap.",
        "<strong>Multi-Tenant RecordMeta:</strong> RFC 9562 UUIDv7 IDs, tenant_id, optimistic version lock, and soft-delete DDL helpers.",
        "<strong>Context &amp; Config:</strong> TrustedProxyResolver (CIDR trie), ClientMeta (Web/iOS/Android/H5/MiniProgram), 4-layer ValidateBase/ValidateProd, LIN_MEMLIMIT (SetMemoryLimit), and 12 DIP Traits."
      ],
      zh: [
        "<strong>4 通道脱敏日志：</strong>物理隔离 access/app/sql/audit 通道，内置敏感字段防火墙、CRLF 注入中和与 16 KiB UTF-8 安全截断。",
        "<strong>多租户 RecordMeta：</strong>统一 RFC 9562 UUIDv7 主键、tenant_id、乐观锁 version 与软删除四方言 DDL 生成。",
        "<strong>上下文与配置：</strong>TrustedProxyResolver（CIDR 树）、ClientMeta（多端识别）、4 层配置 ValidateBase/ValidateProd、LIN_MEMLIMIT 与 12 大 DIP Trait。"
      ]
    },
    {
      name: "arbor.data",
      tagEn: "Outbox · Upload · Migrate",
      tagZh: "Outbox · 上传 · 迁移",
      color: "#0d9488",
      en: [
        "<strong>Transactional Outbox + DLQ:</strong> Lease-based atomic event polling, exponential backoff retries, and _arbor_outbox_dlq recovery.",
        "<strong>Hardened Upload Governance:</strong> magic-mime 512 B polyglot/executable blocking, forced UUIDv7 keys, 3-tier ACL, and S3/RustFS/MinIO/Local backends.",
        "<strong>@Embed Rolling Migrations &amp; Stores:</strong> Zero-downtime paired SQL migrations plus W-TinyLFU cache, idempotency, and rate-limit stores."
      ],
      zh: [
        "<strong>事务 Outbox + 死信队列：</strong>基于租约的原子事件拉取、指数退避重试与 _arbor_outbox_dlq 故障回放。",
        "<strong>安全上传治理：</strong>magic-mime 首 512 B 魔数与多态文件拦截、强制 UUIDv7 对象键、三级 ACL 与 S3/RustFS/MinIO/Local 多后端。",
        "<strong>@Embed 滚动迁移与状态存储：</strong>零停机成对 SQL 迁移，内置 W-TinyLFU 缓存、幂等键与限流存储。"
      ]
    },
    {
      name: "arbor.web",
      tagEn: "4-in-1 · Radix · @Embed · std.hot",
      tagZh: "四合一 · 基数树 · @Embed · 热更新",
      color: "#4f46e5",
      en: [
        "<strong>Single-Port 4-in-1 (:8080):</strong> REST, RFC 6455 WebSocket (SwitchableProtocol + app.Ws), SSE, and MCP Streamable HTTP (app.MountMcp) share one port &amp; PolicyEngine/AuditChain.",
        "<strong>Zero-Reflection Codegen &amp; Radix:</strong> @Controller/@Get/@Ws/@McpTool + std.gen (compile-time ARBOR001), static &gt; :param &gt; *wildcard trie, RFC 405 Allow, and app.Use/group.Use onion middleware.",
        "<strong>SendFile, @Embed SPA &amp; std.hot:</strong> Kernel sendfile(2), zero-I/O @Embed SPA (ETag/304), Ed25519 signed HotReloadManager (/_admin/hot/revert), TS SDK gen, /_install &amp; /_docs."
      ],
      zh: [
        "<strong>单端口 4 合 1（:8080）：</strong>REST、RFC 6455 WebSocket（SwitchableProtocol + app.Ws）、SSE 与 MCP（app.MountMcp）共用单端口与统一 PolicyEngine/AuditChain。",
        "<strong>零反射注解与基数树：</strong>@Controller/@Get/@Ws/@McpTool + std.gen 编译期静态生成（拦截 ARBOR001），基数树路由、RFC 405 Allow 与显式洋葱中间件。",
        "<strong>SendFile、@Embed 与 std.hot：</strong>内核 sendfile(2)、零 IO @Embed SPA（ETag/304）、Ed25519 签名热更新（/_admin/hot/revert）、TS SDK 与 /_docs。"
      ]
    },
    {
      name: "arbor.security & arbor.install",
      tagEn: "Zero-Trust · 5-Layer Fuse",
      tagZh: "零信任 · 5 层熔断",
      color: "#059669",
      en: [
        "<strong>Dual-Track Stateless Auth:</strong> Browser Cookie+CSRF alongside API Bearer+Refresh rotation with replay family revocation and WS/SSE TicketStore.",
        "<strong>PolicyEngine &amp; AuditChain:</strong> Default-deny RBAC/ABAC, MLPS3 Three-Officer separation, Argon2id, and tamper-evident BLAKE3/SHA-256 hash chain.",
        "<strong>5-Layer /_install Wizard:</strong> CSPRNG one-time token, 5-fail lockout, per-response CSP nonce, and HMAC-signed install.lock permanent 404 fuse."
      ],
      zh: [
        "<strong>双轨无状态认证：</strong>同时支持浏览器 Cookie+CSRF 与 API Bearer+刷新令牌轮换（重放家族吊销）及一次性 WS/SSE TicketStore。",
        "<strong>策略与防篡改审计链：</strong>默认拒绝 RBAC/ABAC、等保三员互斥、Argon2id 强哈希与 BLAKE3/SHA-256 哈希审计链。",
        "<strong>5 层加固 /_install 向导：</strong>CSPRNG 一次性口令、5 次失败锁定、逐响应 CSP nonce 与 HMAC 签名 install.lock 永久 404 熔断。"
      ]
    }
  ];

  const AOP_COMPARE_ROWS = {
    en: [
      { oldTag: "Java / Spring AOP", old: "Runtime reflection, bytecode weaving & dynamic proxies", newTag: "arbor @Attribute + std.gen", neu: "@Controller/@Get/@Ws/@McpTool + app.Use — 0 reflection, 573 ns dispatch" },
      { oldTag: "Implicit Annotations", old: "Hidden @Transactional / @PreAuthorize runtime surprises", newTag: "Compile-Time ARBOR001", neu: "Missing @Policy/@Public fails the build before a binary exists" },
      { oldTag: "Heavy Runtime + Restart", old: "250+ MB JVM warmup & full container restart on hotfix", newTag: "23 MB RSS + std.hot", neu: "Native binary, @Embed SPA, Ed25519 signed hot-reload & /_admin/hot/revert" }
    ],
    zh: [
      { oldTag: "Java / Spring AOP", old: "运行时反射、字节码增强与动态代理层层嵌套", newTag: "arbor @Attribute + std.gen", neu: "@Controller/@Get/@Ws/@McpTool + app.Use —— 零反射，573 ns 分发" },
      { oldTag: "运行时隐式鉴权", old: "漏标 @PreAuthorize 直到线上暴露才发现风险", newTag: "编译期 ARBOR001 熔断", neu: "缺 @Policy 或 @Public 直接阻断编译，零漏网写接口" },
      { oldTag: "重型容器 + 重启发布", old: "250+ MB 内存预热，热修复必须整容器重启", newTag: "23 MB RSS + std.hot", neu: "原生单二进制 + @Embed SPA + Ed25519 签名热更新与一键回滚" }
    ]
  };

  const FOOTPRINT_ROWS = {
    en: [
      ["minimal (--features \"\")", "0 optional deps", "Core + Radix + @Embed + Security + Outbox · Native & wasm32-wasi"],
      ["starter (default)", "4-in-1 + DB/Views", "159k p=1 / 264k p=16 RPS · 23 MB RSS · HTTP+WS+SSE+MCP + SendFile"],
      ["+ lego (--features lego)", "+7 community adapters", "validator, captcha, authz, webhook, queue, i18n, report (0 B when off)"],
      ["pro / gov-pqc", "On-demand enterprise", "Redis, S3, OTel, AI, MLPS3, SM2 TLCP & PQC TLS 1.3 (0 B unused)"]
    ],
    zh: [
      ["minimal (--features \"\")", "0 可选外部依赖", "核心 + 基数树 + @Embed + 安全 + Outbox · 原生与 wasm32-wasi"],
      ["starter（默认）", "4 合 1 + DB/视图", "159k p=1 / 264k p=16 RPS · 23 MB RSS · HTTP+WS+SSE+MCP + SendFile"],
      ["+ lego (--features lego)", "+7 社区乐高适配器", "validator/captcha/authz/webhook/queue/i18n/report（关闭 0 字节）"],
      ["pro / gov-pqc", "按需企业与合规栈", "Redis/S3/OTel/AI、等保三级、国密 TLCP 与抗量子（未用 0 字节）"]
    ]
  };

  const ARCH_LAYERS = [
    {
      idx: "L1",
      name: "arbor.core",
      color: "#0284c7",
      en: "ArborConfig, ArborRequestContext, RFC 9457 ArborError, ArborLogger, RecordMeta, sync_lock & DIP traits.",
      zh: "ArborConfig、请求上下文、RFC 9457 错误、结构化日志、多租户 RecordMeta 与扩展 DIP Trait。"
    },
    {
      idx: "L2",
      name: "arbor.security",
      color: "#4f46e5",
      en: "Dual-track Auth (Argon2id/JWT/TicketStore), PolicyEngine (Three-Officer), StandardProfile & AuditChain.",
      zh: "双轨认证（Argon2id/JWT/TicketStore）、默认拒绝策略（三员分离）、密码学与 AuditChain 审计链。"
    },
    {
      idx: "L3",
      name: "arbor.data",
      color: "#0d9488",
      en: "DB bridge, TransactionalOutbox + DLQ, W-TinyLFU cache / idempotency / rate-limit stores & magic-mime uploads.",
      zh: "数据库桥接、事务 Outbox 与死信队列、缓存/幂等/限流状态存储与 magic-mime 上传安检。"
    },
    {
      idx: "L4",
      name: "arbor.web",
      color: "#059669",
      en: "ArborApp router, SmartHttpAdapter, StdHttpAdapter (ka=0), OpenAPI 3.1, zero-CDN /_docs, TS SDK & views.",
      zh: "ArborApp 路由容器、SmartHttp/StdHttp 适配器、OpenAPI 3.1、零 CDN /_docs、TS SDK 与视图层。"
    },
    {
      idx: "L5",
      name: "arbor.install",
      color: "#d97706",
      en: "5-layer hardened /_install setup wizard with CSPRNG token & HMAC-signed external install.lock stores.",
      zh: "5 层纵深加固 /_install 安装向导，含一次性 CSPRNG 令牌与 HMAC 签名外置 install.lock 存储。"
    },
    {
      idx: "L6",
      name: "arbor.features",
      color: "#7c3aed",
      en: "22 opt-in feat_*.lin adapters (lego, pro, gov-pqc, micro) — compiles to 0 bytes when disabled.",
      zh: "22 个按需特性适配器（lego / pro / gov-pqc / micro），关闭时零字节编译。"
    }
  ];

  const CLI_COMMANDS = [
    {
      cmd: "arbor new hello-app --preset starter --ui html --db lindb",
      en: { title: "Scaffold Application", desc: "Create a vertical-slice project with chosen preset (starter|pro|gov-pqc), UI mode (html|api|spa), and DB driver." },
      zh: { title: "创建新应用脚手架", desc: "生成纵向切片工程，自由组合预设（starter|pro|gov-pqc）、三态前端（html|api|spa）与数据库驱动。" }
    },
    {
      cmd: "arbor g module orders --fields code:string,amount:i64",
      en: { title: "Generate Vertical Slice", desc: "Emit an 8-file module (model, schema, repo, service, handler, policy), paired rolling SQL migration, and 8 security tests." },
      zh: { title: "生成纵向业务切片", desc: "一键生成 8 文件模块骨架、成对滚动 SQL 迁移文件及 8 项必备安全回归测试。" }
    },
    {
      cmd: "arbor check --strict --target server .",
      en: { title: "Run ARBOR001–010 Guardrails", desc: "Enforce route policies, parameterized SQL, layer boundaries, and WASM/server sandbox invariants." },
      zh: { title: "执行 ARBOR001–010 静态护栏", desc: "严格检查写操作策略、参数化 SQL、层级边界与服务端/WASM 沙箱约束。" }
    },
    {
      cmd: "arbor docs gen --out docs/generated --check",
      en: { title: "Generate Zero-Drift Docs", desc: "Emit and CI-verify ARCHITECTURE.md, API_REFERENCE.md, DB_DICTIONARY.md, and SECURITY_AND_AUDIT.md." },
      zh: { title: "生成零漂移内部文档", desc: "确定性生成并校验架构图、API 手册、数据库字典与安全审计说明 4 份文档。" }
    },
    {
      cmd: "arbor db check-rolling && arbor db migrate",
      en: { title: "Rolling DB Migrations", desc: "Verify backward-compatible paired NNNN_name.{up,down}.sql scripts and apply @Embed migrations." },
      zh: { title: "滚动数据库迁移", desc: "校验成对 NNNN_name.{up,down}.sql 的滚动发布安全性并执行 @Embed 迁移。" }
    },
    {
      cmd: "arbor sdk gen --lang ts --adapter fetch",
      en: { title: "TypeScript SDK Generator", desc: "Generate zero-dependency typed TypeScript clients targeting fetch, uni-app, or Taro runtimes." },
      zh: { title: "生成 TypeScript SDK", desc: "生成零依赖强类型 TypeScript 客户端，原生适配 fetch、uni-app 与 Taro。" }
    }
  ];

  const GUARDRAILS = [
    ["ARBOR001", "RouteMeta / runtime", { en: "Mutation routes (POST/PUT/PATCH/DELETE) must declare policyName, or isPublic: true with publicReason.", zh: "写操作路由（POST/PUT/PATCH/DELETE）必须声明 policyName，或显式设置 isPublic: true 与 publicReason。" }],
    ["ARBOR002", "app/ & db/", { en: "Dynamic SQL string concatenation or interpolation in Query/Exec is forbidden; use parameterized sql_builder.", zh: "禁止在 Query/Exec 中动态拼接或插值 SQL 字符串，必须使用参数化 sql_builder。" }],
    ["ARBOR003", "app/modules/", { en: "Cross-module boundary isolation and strict multi-tenant scoping checks.", zh: "跨模块边界隔离与严格多租户作用域校验。" }],
    ["ARBOR004", "app/", { en: "Detects potential N+1 database queries executed inside loops.", zh: "静态检测循环内潜在的 N+1 数据库查询。" }],
    ["ARBOR005", "*_test.lin", { en: "Requires all 8 mandatory security regression tests per module without @Suppress.", zh: "每个模块必须包含全部 8 项安全回归测试，禁止使用 @Suppress 跳过。" }],
    ["ARBOR006", "lin.toml & app/", { en: "Runtime arbor.toml must stay external (never @Embed); forbids hardcoded default credentials.", zh: "运行时 arbor.toml 必须外置（禁止 @Embed）；禁止硬编码默认口令。" }],
    ["ARBOR007", "app/modules/", { en: "handler.lin must not import db or call *Repo directly; use ArborLogger instead of Print/Println.", zh: "handler.lin 禁止导入 db 或直接调用 *Repo；模块内应统一使用 ArborLogger。" }],
    ["ARBOR008", "Structure", { en: "Strict 7+1 file whitelist per module, paired NNNN_name.{up,down}.sql migrations, no catch-all dirs.", zh: "模块目录严格 7+1 文件白名单、成对迁移命名，禁止 utils/common/helpers 等杂项目录。" }],
    ["ARBOR009", "Domain purity", { en: "Pure model.lin/schema.lin, no cross-module *Repo in service.lin, no raw models returned by handler.lin.", zh: "保持 model/schema 纯净，禁止 service 跨模块访问 *Repo，禁止 handler 直接返回模型实体。" }],
    ["ARBOR010", "Conventions", { en: "Lowercase snake_case modules, naming suffixes (*Service/*Repo/*Req|Resp|Dto), file & handler line ceilings.", zh: "小写 snake_case 模块目录、命名后缀规范（*Service/*Repo/*Req|Resp|Dto）与文件/函数行数上限。" }]
  ];

  const LIN_KW = new Set([
    "import", "as", "pub", "fun", "let", "var", "try", "match",
    "if", "else", "for", "in", "break", "continue", "return", "defer",
    "const", "struct", "enum", "trait", "type", "true", "false"
  ]);

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightLin(src) {
    const re = /(\/\/[^\n]*|#"[\s\S]*?"#|"(?:\\.|[^"\\])*"|@[A-Za-z_][A-Za-z0-9_]*|\b\d+(?:\.\d+)?(?:u8|u16|u32|u64|i8|i16|i32|i64|f32|f64)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = re.exec(src)) !== null) {
      if (m.index > last) out += escapeHtml(src.slice(last, m.index));
      const tok = m[0];
      if (tok.startsWith("//")) {
        out += `<span class="tok-cm">${escapeHtml(tok)}</span>`;
      } else if (tok.startsWith('"') || tok.startsWith('#"')) {
        out += `<span class="tok-str">${escapeHtml(tok)}</span>`;
      } else if (tok.startsWith("@")) {
        out += `<span class="tok-attr">${escapeHtml(tok)}</span>`;
      } else if (/^\d/.test(tok)) {
        out += `<span class="tok-num">${escapeHtml(tok)}</span>`;
      } else if (LIN_KW.has(tok)) {
        out += `<span class="tok-kw">${tok}</span>`;
      } else if (/^[A-Z]/.test(tok)) {
        out += `<span class="tok-ty">${tok}</span>`;
      } else {
        out += escapeHtml(tok);
      }
      last = re.lastIndex;
    }
    if (last < src.length) out += escapeHtml(src.slice(last));
    return out;
  }

  function highlightToml(src) {
    return src.split("\n").map((line) => {
      if (/^\s*#/.test(line)) return `<span class="tok-cm">${escapeHtml(line)}</span>`;
      if (/^\s*\[[^\]]+\]\s*$/.test(line)) return `<span class="tok-sec">${escapeHtml(line)}</span>`;
      const re = /("(?:\\.|[^"\\])*"|\b[a-zA-Z_][a-zA-Z0-9_-]*(?=\s*=))/g;
      let out = "";
      let last = 0;
      let m;
      while ((m = re.exec(line)) !== null) {
        if (m.index > last) out += escapeHtml(line.slice(last, m.index));
        const tok = m[0];
        if (tok.startsWith('"')) out += `<span class="tok-str">${escapeHtml(tok)}</span>`;
        else out += `<span class="tok-key">${escapeHtml(tok)}</span>`;
        last = re.lastIndex;
      }
      if (last < line.length) out += escapeHtml(line.slice(last));
      return out;
    }).join("\n");
  }

  function highlightSh(src) {
    return src.split("\n").map((line) => {
      if (/^\s*#/.test(line)) return `<span class="tok-cm">${escapeHtml(line)}</span>`;
      const re = /(^\$\s|\B--?[a-zA-Z0-9_-]+|"(?:\\.|[^"\\])*"|\b(?:arbor|lin|cd)\b)/g;
      let out = "";
      let last = 0;
      let m;
      while ((m = re.exec(line)) !== null) {
        if (m.index > last) out += escapeHtml(line.slice(last, m.index));
        const tok = m[0];
        if (tok.startsWith("$")) out += `<span class="tok-prompt">${escapeHtml(tok)}</span>`;
        else if (tok.startsWith("-")) out += `<span class="tok-flag">${escapeHtml(tok)}</span>`;
        else if (tok.startsWith('"')) out += `<span class="tok-str">${escapeHtml(tok)}</span>`;
        else out += `<span class="tok-cmd">${escapeHtml(tok)}</span>`;
        last = re.lastIndex;
      }
      if (last < line.length) out += escapeHtml(line.slice(last));
      return out;
    }).join("\n");
  }

  function highlightCode(src, kind) {
    if (kind === "toml") return highlightToml(src);
    if (kind === "sh") return highlightSh(src);
    return highlightLin(src);
  }

  const LANG_KEY = "arbor-doc-lang-v2";
  const params = new URLSearchParams(location.search);
  const qLang = params.get("lang");
  function detectDefaultLang() {
    if (typeof navigator !== "undefined") {
      const langs = Array.isArray(navigator.languages) && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language];
      if (langs.some((l) => typeof l === "string" && /^zh\b|^zh[-_]/i.test(l.trim()))) {
        return "zh";
      }
    }
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (/^Asia\/(Shanghai|Chongqing|Harbin|Urumqi|Hong_Kong|Taipei|Macau)$/i.test(tz)) {
        return "zh";
      }
    } catch {}
    return "en";
  }
  let lang = detectDefaultLang();
  try {
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang === "zh" || savedLang === "en") lang = savedLang;
  } catch {}
  if (qLang === "zh" || qLang === "en") lang = qLang;

  let heroTab = "app";
  let preset = "starter";
  let extraFeatures = new Set();
  let activeShowcase = "routing";
  let activeBench = "p1";
  let toastTimer = null;

  const toastEl = document.getElementById("toast");

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function showToast(key) {
    toastEl.textContent = t(key);
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1700);
  }

  const copyTimers = new WeakMap();
  function copyText(text, btn) {
    const clean = text.replace(/^\$\s/gm, "").trim();
    const onSuccess = () => {
      showToast("toast.copied");
      if (!btn) return;
      clearTimeout(copyTimers.get(btn));
      btn.classList.add("copied");
      const label = btn.querySelector("span[data-i18n], .copy-label");
      if (label) label.textContent = t("common.copied");
      copyTimers.set(btn, setTimeout(() => {
        btn.classList.remove("copied");
        if (label) label.textContent = t("common.copy");
      }, 1500));
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(clean).then(onSuccess).catch(() => fallbackCopy(clean, onSuccess));
    } else {
      fallbackCopy(clean, onSuccess);
    }
  }

  function fallbackCopy(text, onSuccess) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (ok) onSuccess();
      else showToast("toast.copyFail");
    } catch {
      showToast("toast.copyFail");
    }
  }

  function renderHeroCode() {
    const item = HERO_SNIPPETS[heroTab];
    const codeEl = document.querySelector("#heroCode code");
    codeEl.innerHTML = highlightCode(item.code, item.lang);
    document.getElementById("heroFootTag").textContent = t(`hero.foot.${heroTab}.tag`);
    document.getElementById("heroFootHint").textContent = t(`hero.foot.${heroTab}.hint`);
    document.getElementById("heroCopyBtn").dataset.copyRaw = item.code;
  }

  function effectiveFeatures() {
    const inc = new Set(PRESET_INCLUDES[preset]);
    const list = [];
    if (preset !== "minimal") list.push(preset);
    const extras = Array.from(extraFeatures).filter((f) => !inc.has(f));
    const allLegoSelected = preset !== "pro" && LEGO_FEATURES.every((f) => extras.includes(f));
    if (allLegoSelected) {
      list.push("lego");
      extras.filter((f) => !LEGO_FEATURES.includes(f)).forEach((f) => list.push(f));
    } else {
      extras.forEach((f) => list.push(f));
    }
    return list;
  }

  function renderBuilder() {
    const inc = new Set(PRESET_INCLUDES[preset]);
    const host = document.getElementById("featureChipGroups");
    host.innerHTML = "";

    FEATURE_GROUPS.forEach((grp) => {
      const wrap = document.createElement("div");
      wrap.className = "chip-group";
      const title = document.createElement("div");
      title.className = "chip-group-title";
      title.textContent = t(grp.titleKey);
      const row = document.createElement("div");
      row.className = "chip-row";

      grp.items.forEach((feat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        const isInc = inc.has(feat);
        const isOn = isInc || extraFeatures.has(feat);
        btn.className = "feat-chip" + (isInc ? " included" : isOn ? " active" : "");
        btn.textContent = (isOn ? "✓ " : "+ ") + feat;
        btn.setAttribute("aria-pressed", String(isOn));
        btn.addEventListener("click", () => {
          if (isInc) return;
          if (extraFeatures.has(feat)) extraFeatures.delete(feat);
          else extraFeatures.add(feat);
          renderBuilder();
        });
        row.appendChild(btn);
      });

      wrap.appendChild(title);
      wrap.appendChild(row);
      host.appendChild(wrap);
    });

    const toggleLegoBtn = document.getElementById("toggleLegoBtn");
    const legoAllOn = LEGO_FEATURES.every((f) => inc.has(f) || extraFeatures.has(f));
    toggleLegoBtn.textContent = legoAllOn && preset !== "pro" ? t("builder.removeLego") : t("builder.addLego");
    toggleLegoBtn.disabled = preset === "pro";
    toggleLegoBtn.style.opacity = preset === "pro" ? "0.5" : "1";

    const feats = effectiveFeatures();
    const featAttr = feats.length > 0
      ? `features = [${feats.map((f) => `"${f}"`).join(", ")}]`
      : `features = []`;
    const toml = `[dependencies]\narbor = { pkg = "lin-community/arbor", version = "0.4.0", ${featAttr} }`;
    document.querySelector("#tomlOutput code").innerHTML = highlightCode(toml, "toml");
    document.getElementById("copyTomlBtn").dataset.copyRaw = toml;

    const flag = feats.length > 0 ? `--features ${feats.join(",")}` : `--features ""`;
    const cmds = `$ lin check --deny-warnings ${flag} .\n$ lin run ${flag} .`;
    document.querySelector("#checkCmdOutput code").innerHTML = highlightCode(cmds, "sh");
    document.getElementById("copyCmdBtn").dataset.copyRaw = cmds;

    const labels = CAPABILITY_LABELS[lang];
    const caps = [];
    if (preset === "minimal") {
      caps.push(...labels.minimal);
    } else {
      caps.push(...labels.starter);
    }
    const allEnabled = new Set([...PRESET_INCLUDES[preset], ...extraFeatures]);
    for (const f of allEnabled) {
      if (labels[f]) caps.push(labels[f]);
    }
    document.getElementById("summaryCount").textContent = t("summary.count").replace("{n}", String(caps.length));
    const pillsHost = document.getElementById("summaryPills");
    pillsHost.innerHTML = caps.map((c) => `<span class="cap-pill">${escapeHtml(c)}</span>`).join("");
    document.getElementById("summaryNote").textContent =
      feats.length === 0 ? t("summary.note.minimal") : t("summary.note.normal");
  }

  function renderShowcase() {
    const item = SHOWCASE[activeShowcase];
    const copy = item[lang];
    document.getElementById("showcaseBadge").textContent = item.badge;
    document.getElementById("showcaseHeading").textContent = copy.title;
    document.getElementById("showcaseDesc").textContent = copy.desc;
    document.getElementById("showcaseSource").textContent = item.source;
    document.getElementById("showcaseFile").textContent = item.file;
    document.querySelector("#showcaseCode code").innerHTML = highlightCode(item.code, item.lang);
    document.getElementById("showcaseCopyBtn").dataset.copyRaw = item.code;

    const ul = document.getElementById("showcasePoints");
    ul.innerHTML = copy.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("");
  }

  function renderBenchmarks() {
    document.getElementById("benchChartTitle").textContent = t(`bench.chart.${activeBench}.title`);
    document.getElementById("benchChartHint").textContent = t(`bench.chart.${activeBench}.hint`);

    const barsHost = document.getElementById("benchBars");
    let items = [];
    if (activeBench === "rss") {
      items = BENCH_DATA.filter((d) => d.rssVal !== null).sort((a, b) => a.rssVal - b.rssVal);
    } else {
      items = [...BENCH_DATA].sort((a, b) => b[activeBench] - a[activeBench]);
    }
    const maxVal = activeBench === "rss"
      ? Math.max(...items.map((d) => d.rssVal))
      : Math.max(...items.map((d) => d[activeBench]));

    barsHost.innerHTML = "";
    items.forEach((d) => {
      const val = activeBench === "rss" ? d.rssVal : d[activeBench];
      const pct = Math.max(7, Math.round((val / maxVal) * 100));
      const label = lang === "zh" ? d.nameZh : d.nameEn;
      const sub = lang === "zh" ? d.subZh : d.subEn;
      const formatted = activeBench === "rss"
        ? `${d.rssVal.toFixed(1)} MB`
        : `${val.toLocaleString("en-US")} RPS`;

      const row = document.createElement("div");
      row.className = "bar-row";
      row.innerHTML = `
        <div class="bar-meta">
          <span class="bar-name">${escapeHtml(label)}<span class="bar-sub">${escapeHtml(sub)}</span></span>
          <span class="bar-val">${escapeHtml(formatted)}</span>
        </div>
        <div class="bar-track"><div class="bar-fill ${d.cls}" style="width:${pct}%"></div></div>
      `;
      barsHost.appendChild(row);
    });

    const hlHost = document.getElementById("benchHighlights");
    hlHost.innerHTML = BENCH_DELTAS[lang][activeBench].map((card) => `
      <div class="delta-card ${card.cls}">
        <div class="delta-val">${escapeHtml(card.val)}</div>
        <div class="delta-title">${escapeHtml(card.title)}</div>
        <div class="delta-desc">${escapeHtml(card.desc)}</div>
      </div>
    `).join("");

    const tbody = document.getElementById("benchRows");
    tbody.innerHTML = BENCH_DATA.map((d) => {
      const name = lang === "zh" ? d.nameZh : d.nameEn;
      const sub = lang === "zh" ? d.subZh : d.subEn;
      return `
        <tr class="${d.highlight ? "row-highlight" : ""}">
          <td>${escapeHtml(name)} <span style="color:var(--muted);font-size:12.5px">(${escapeHtml(sub)})</span></td>
          <td class="num">${d.p1.toLocaleString("en-US")}</td>
          <td class="num">${d.p16.toLocaleString("en-US")}</td>
          <td class="num">${escapeHtml(d.p99)}</td>
          <td class="num">${escapeHtml(d.rssLabel)}</td>
        </tr>
      `;
    }).join("");
  }

  function renderCapabilities() {
    const grid = document.getElementById("capsGrid");
    if (grid) {
      grid.innerHTML = CAPABILITY_PILLARS.map((p) => `
        <article class="cap-card" style="--cap-color:${p.color}">
          <div class="cap-card-head">
            <h3>${escapeHtml(p.name)}</h3>
            <span class="cap-card-tag">${escapeHtml(lang === "zh" ? p.tagZh : p.tagEn)}</span>
          </div>
          <ul class="cap-list">
            ${p[lang].map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </article>
      `).join("");
    }
    const aopHost = document.getElementById("aopCompare");
    if (aopHost) {
      aopHost.innerHTML = AOP_COMPARE_ROWS[lang].map((r) => `
        <div class="aop-row">
          <div class="aop-old"><b>${escapeHtml(r.oldTag)}</b>${escapeHtml(r.old)}</div>
          <div class="aop-new"><b>${escapeHtml(r.newTag)}</b>${escapeHtml(r.neu)}</div>
        </div>
      `).join("");
    }
    const fpHost = document.getElementById("footprintRows");
    if (fpHost) {
      fpHost.innerHTML = FOOTPRINT_ROWS[lang].map(([presetName, deps, target]) => `
        <tr>
          <td class="mono" style="font-weight:650">${escapeHtml(presetName)}</td>
          <td>${escapeHtml(deps)}</td>
          <td style="color:var(--muted)">${escapeHtml(target)}</td>
        </tr>
      `).join("");
    }
  }

  function renderArchitecture() {
    const host = document.getElementById("archStrip");
    host.innerHTML = ARCH_LAYERS.map((l) => `
      <article class="arch-card" style="--layer-color:${l.color}">
        <div class="arch-idx">${l.idx}</div>
        <h3>${l.name}</h3>
        <p>${escapeHtml(l[lang])}</p>
      </article>
    `).join("");
  }

  function renderCli() {
    const host = document.getElementById("cliGrid");
    host.innerHTML = "";
    CLI_COMMANDS.forEach((item) => {
      const copy = item[lang];
      const card = document.createElement("article");
      card.className = "cli-card";
      card.innerHTML = `
        <div class="cli-top">
          <span class="cli-title">${escapeHtml(copy.title)}</span>
          <button type="button" class="cli-copy">
            <svg class="icon icon-copy" aria-hidden="true"><use href="#i-copy"></use></svg>
            <svg class="icon icon-tick" aria-hidden="true"><use href="#i-tick"></use></svg>
            <span class="copy-label">${escapeHtml(t("common.copy"))}</span>
          </button>
        </div>
        <div class="cli-cmd">${highlightSh("$ " + item.cmd)}</div>
        <p class="cli-desc">${escapeHtml(copy.desc)}</p>
      `;
      card.querySelector(".cli-copy").addEventListener("click", (e) => {
        copyText(item.cmd, e.currentTarget);
      });
      host.appendChild(card);
    });
  }

  function renderGuardrails() {
    const tbody = document.getElementById("guardRows");
    tbody.innerHTML = GUARDRAILS.map(([rule, scope, desc]) => `
      <tr>
        <td><span class="rule-tag">${rule}</span></td>
        <td class="mono">${escapeHtml(scope)}</td>
        <td>${escapeHtml(desc[lang])}</td>
      </tr>
    `).join("");
  }

  function applyI18n() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t("meta.title");
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = t("meta.desc");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    const langLabel = document.getElementById("langLabel");
    if (langLabel) langLabel.textContent = lang === "zh" ? "EN" : "中文";

    renderHeroCode();
    renderCapabilities();
    renderBuilder();
    renderShowcase();
    renderBenchmarks();
    renderArchitecture();
    renderCli();
    renderGuardrails();
  }

  // Event listeners
  document.getElementById("themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("arbor-doc-theme", next); } catch {}
  });

  document.getElementById("langBtn").addEventListener("click", () => {
    lang = lang === "en" ? "zh" : "en";
    try { localStorage.setItem(LANG_KEY, lang); } catch {}
    applyI18n();
  });

  const menuBtn = document.getElementById("menuBtn");
  const mainNav = document.getElementById("mainNav");
  menuBtn.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  mainNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll(".win-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      heroTab = btn.getAttribute("data-hero-tab");
      document.querySelectorAll(".win-tab").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
      renderHeroCode();
    });
  });

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy"), btn));
  });
  ["heroCopyBtn", "copyTomlBtn", "copyCmdBtn", "showcaseCopyBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => copyText(el.dataset.copyRaw || "", el));
  });

  document.querySelectorAll("#presetButtons .preset-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      preset = btn.getAttribute("data-preset");
      if (preset === "minimal") extraFeatures = new Set();
      document.querySelectorAll("#presetButtons .preset-card").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-checked", String(on));
      });
      renderBuilder();
    });
  });

  document.getElementById("toggleLegoBtn").addEventListener("click", () => {
    if (preset === "pro") return;
    const allOn = LEGO_FEATURES.every((f) => extraFeatures.has(f));
    LEGO_FEATURES.forEach((f) => {
      if (allOn) extraFeatures.delete(f);
      else extraFeatures.add(f);
    });
    renderBuilder();
  });

  document.getElementById("resetBuilderBtn").addEventListener("click", () => {
    preset = "starter";
    extraFeatures = new Set();
    document.querySelectorAll("#presetButtons .preset-card").forEach((b) => {
      const on = b.getAttribute("data-preset") === "starter";
      b.classList.toggle("active", on);
      b.setAttribute("aria-checked", String(on));
    });
    renderBuilder();
  });

  document.querySelectorAll("#showcaseTabs .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeShowcase = btn.getAttribute("data-tab");
      document.querySelectorAll("#showcaseTabs .tab-btn").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
      renderShowcase();
    });
  });

  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeBench = btn.getAttribute("data-bench");
      document.querySelectorAll(".seg-btn").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
      renderBenchmarks();
    });
  });

  // Keyboard ArrowLeft/ArrowRight/Home/End navigation for all ARIA tablists.
  document.querySelectorAll('[role="tablist"]').forEach((list) => {
    list.addEventListener("keydown", (e) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
      const tabs = Array.from(list.querySelectorAll('[role="tab"]:not([disabled])'));
      if (tabs.length < 2) return;
      const idx = tabs.indexOf(document.activeElement);
      if (idx < 0) return;
      e.preventDefault();
      let next = idx;
      if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
      else if (e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      tabs[next].focus();
      tabs[next].click();
    });
  });

  // Active section scroll-spy highlight for primary nav links.
  const navLinks = Array.from(mainNav.querySelectorAll('a[href^="#"]'));
  const navMap = new Map(navLinks.map((a) => [a.getAttribute("href").slice(1), a]));
  const observedSections = Array.from(navMap.keys())
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  if ("IntersectionObserver" in window && observedSections.length > 0) {
    const setActiveNav = (id) => {
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
    };
    setActiveNav(observedSections[0].id);
    const io = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((en) => en.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible.length > 0) setActiveNav(visible[0].target.id);
    }, { rootMargin: "-20% 0px -65% 0px", threshold: [0.05, 0.25, 0.5] });
    observedSections.forEach((sec) => io.observe(sec));
  }

  applyI18n();
})();

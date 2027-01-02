(() => {
  "use strict";

  const I18N = {
    en: {
      "meta.title": "Arbor · Full-Stack Web Framework for Lin Programming Language (Lin Lang)",
      "meta.desc": "Arbor 0.4.7 is a full-stack web framework for the Lin Programming Language (Lin Lang). Serve HTTP, WebSocket, SSE and MCP on one port, embed your SPA into a single native binary, and configure features for lin.toml.",
      "nav.skip": "Skip to content",
      "nav.label": "Main navigation",
      "nav.resources": "Resources",
      "nav.menu": "Toggle navigation",
      "nav.theme": "Toggle color theme",
      "nav.quickstart": "Quickstart",
      "nav.capabilities": "Protocols",
      "nav.showcase": "Examples",
      "nav.builder": "Features",
      "nav.benchmarks": "Benchmarks",
      "nav.architecture": "Architecture",
      "nav.cli": "CLI",
      "nav.features": "Arbor features",
      "hero.lead": "Arbor brings routing, authentication and database migrations to Lin. Embed your frontend and ship the whole app as a single native binary.",
      "hero.copy": "Copy lin add lin-community/arbor",
      "hl.1.title": "One port",
      "hl.1.desc": "Serve HTTP, WebSocket, SSE and MCP from the same Arbor app.",
      "hl.2.title": "Modular builds",
      "hl.2.desc": "Choose a preset and add the database, queue or AI features you need.",
      "hl.3.title": "Static routes",
      "hl.3.desc": "Generate routes from @Controller and @Get without runtime reflection.",
      "hl.4.title": "AI collaboration",
      "hl.4.desc": "Run arbor check on generated code to review policies, SQL and module boundaries.",
      "start.title": "Start a web server",
      "start.sub": "Register a public GET route and read a name from its path.",
      "start.setup": "Create a Lin project",
      "start.requires": "Install Lin ≥ 0.22.0",
      "start.save": "Save the example as hello.lin",
      "start.file": "Place it next to lin.toml in the project root.",
      "start.run": "Start the server",
      "start.open": "Open the URL in your browser while the server is running.",
      "start.visit": "Local URL",
      "start.result": "Response",
      "ports.title": "Four ways to connect",
      "ports.source": "Combined example",
      "ports.intro": "Register each route on the same ArborApp, then call app.Listen(8080) once. The default starter preset includes WebSocket and MCP.",
      "ports.tablist": "Connection types",
      "ports.http": "Public JSON endpoint",
      "ports.http.note": "Public registers a GET route. The handler returns a response with a JSON content type.",
      "ports.ws": "Two-way messages",
      "ports.ws.note": "The HTTP connection upgrades on /live. This public demo echoes text frames.",
      "ports.sse": "Server-sent events",
      "ports.sse.note": "StreamSsePublic builds CR/LF-safe SSE frames with Cache-Control: no-cache and heartbeats for AI and live feeds.",
      "ports.mcp": "Tools for AI clients",
      "ports.mcp.note": "The starter preset includes dep_mcp. Pass a configured MCP server and grant callers the mcp:invoke policy.",
      "showcase.title": "Arbor in code",
      "showcase.view": "All examples",
      "tab.controller": "Route attributes",
      "tab.embed": "Embedded UI",
      "tab.auth": "Authentication",
      "tab.db": "Database",
      "tab.installdocs": "Setup & docs",
      "tab.guardrails": "Static checks",
      "builder.title": "Configure Arbor",
      "builder.step1": "Choose a preset (editable starting point)",
      "builder.step2": "Customize features",
      "builder.addLego": "+ Add all 7 LEGO adapters",
      "builder.removeLego": "− Remove 7 LEGO adapters",
      "builder.reset": "Reset",
      "builder.cmdTitle": "Scaffold, check & run",
      "builder.sub": "Start from any preset and freely toggle individual features on or off. Paste the lin.toml line under [dependencies] in your project.",
      "builder.fromPreset": "Included by active preset — click to toggle off",
      "builder.customHint": "Click to toggle",
      "builder.ffiNote": "Uses native FFI binding",
      "builder.pureStatus": "100% Pure Lin · 0 FFI · ~4.3 MiB single binary",
      "builder.ffiStatus": "Includes native FFI ({deps})",
      "builder.removedDeps": "Also removed {deps} (depends on {feat})",
      "preset.custom": "Custom",
      "preset.tag.default": "Default",
      "preset.tag.full": "Full stack",
      "preset.tag.gov": "Compliance",
      "preset.tag.minimal": "Core",
      "preset.starter": "HTTP, WebSocket, SSE, MCP, databases, views and auth.",
      "preset.pro": "Starter with adapters, jobs, AI, storage and tracing.",
      "preset.minimal": "Core framework with Arbor’s optional features off.",
      "grp.transport": "1 · Transport & Protocols",
      "grp.data": "2 · Data & Storage",
      "grp.views": "3 · Views & API",
      "grp.ops": "4 · Auth, Business & Ops",
      "grp.ai": "5 · AI & Compliance",
      "summary.count": "Enabled features ({n})",
      "bench.title": "HTTP performance",
      "bench.tab.p1": "Keep-alive",
      "bench.tab.p16": "Pipelining",
      "bench.tab.rss": "Peak RSS",
      "bench.raw": "Test conditions and raw data",
      "bench.source": "Arbor 0.4.7 benchmark figures",
      "bench.chart.p1.title": "Keep-alive throughput · p=1",
      "bench.chart.p1.hint": "Higher is better",
      "bench.chart.p16.title": "Pipelined throughput · p=16",
      "bench.chart.p16.hint": "Higher is better",
      "bench.chart.rss.title": "Peak resident memory · p=1",
      "bench.chart.rss.hint": "Lower is better",
      "bench.footnote": "Arbor 0.4.7 in-process Lin 0.22.0 GA highlights: SmartHttpHealthzFastPath 1.7 us (0 B/0 allocs), HealthzFastPath 180.1 ns, DispatchApi 537.0 ns, StatelessAuthVerifyCached 611.1 ns. Loopback chart preserves Apple M6 Arbor 0.4.3 SmartHttpAdapter /healthz (512 B JSON), /ping (476 B), and /hello/:name (484 B) — all with 5 security headers — vs smart-http 0.2.0, Lin std.http, and Go 1.27.5 net/http.",
      "bench.sub": "Arbor 0.4.7 verified on Lin 0.22.0 GA (aarch64-macos, 46/46 tests def/speed/race); loopback chart measured on Apple M6 (12 cores, 32 GiB RAM, -t 4 -c 64, 0 errors, 0 reconnects).",
      "bench.col.server": "Stack / endpoint",
      "bench.col.p1": "p=1 RPS",
      "bench.col.p16": "p=16 RPS",
      "bench.col.p99": "P99 (p=1)",
      "bench.col.rss": "Peak RSS",
      "arch.title": "Package layers",
      "arch.sub": "Import common types from arbor or use the subpackages directly. Each layer can import the layers above it.",
      "arch.link": "Root exports",
      "arch.hot": "Signed hot updates and rollback",
      "cli.title": "Command reference",
      "cli.install": "Install the CLI",
      "guard.summary": "Static checks · ARBOR001–ARBOR010",
      "guard.col.rule": "Rule",
      "guard.col.scope": "Scope",
      "guard.col.desc": "Check",
      "footer.vs": "vs Go / Rust / Spring",
      "footer.guide": "Quickstart Guide",
      "footer.readme": "README",
      "footer.lin": "Lin Lang",
      "footer.packages": "Packages",
      "footer.art": "Artwork source",
      "footer.top": "Back to top",
      "common.copy": "Copy",
      "toast.copied": "Copied to clipboard",
      "toast.copyFail": "Select and copy the code manually",
      "preset.gov-pqc": "Starter with MLPS3, GM-TLCP and hybrid TLS."
    },
    zh: {
      "meta.title": "Arbor · Lin 编程语言全栈 Web 框架（Lin Programming Language）",
      "meta.desc": "Arbor 0.4.7 是面向 Lin 编程语言（Lin Programming Language / Lin Lang）的全栈 Web 框架：单端口四合一（HTTP+WebSocket+SSE+MCP）、@Embed 单二进制、零反射路由与可选三级等保/国密 TLCP/抗量子合规栈。",
      "nav.skip": "跳到正文",
      "nav.label": "主导航",
      "nav.resources": "相关资源",
      "nav.menu": "展开或收起导航",
      "nav.theme": "切换明暗主题",
      "nav.quickstart": "快速开始",
      "nav.capabilities": "单端口服务",
      "nav.showcase": "代码示例",
      "nav.builder": "特性配置",
      "nav.benchmarks": "性能基准",
      "nav.architecture": "架构",
      "nav.cli": "命令行",
      "nav.features": "框架特性",
      "hero.lead": "Arbor 内置路由、鉴权和数据库迁移。用 @Embed 把前端资源和后端服务打包成一个原生程序。",
      "hero.copy": "复制 lin add lin-community/arbor",
      "hl.1.title": "共用一个端口",
      "hl.1.desc": "同一个应用同时提供 HTTP、WebSocket、SSE 和 MCP 服务。",
      "hl.2.title": "按需编译",
      "hl.2.desc": "从四种预设开始，按需启用数据库驱动、消息队列和 AI 模块。",
      "hl.3.title": "编译期路由",
      "hl.3.desc": "根据 @Controller 和 @Get 生成静态路由，无需运行时反射。",
      "hl.4.title": "AI 协作",
      "hl.4.desc": "用 arbor check 检查 AI 生成代码中的鉴权、SQL 和模块边界。",
      "start.title": "启动第一个服务",
      "start.sub": "注册一条公开的 GET 路由，从路径中读取名字。",
      "start.setup": "创建 Lin 项目",
      "start.requires": "安装 Lin ≥ 0.22.0",
      "start.save": "将示例保存为 hello.lin",
      "start.file": "文件放在项目根目录，与 lin.toml 同级。",
      "start.run": "启动服务",
      "start.open": "服务启动后，在浏览器中打开示例地址。",
      "start.visit": "本地地址",
      "start.result": "响应内容",
      "ports.title": "四种服务，一个端口",
      "ports.source": "查看完整示例",
      "ports.intro": "将路由注册到同一个 ArborApp，最后调用一次 app.Listen(8080)。默认预设已包含 WebSocket 和 MCP。",
      "ports.tablist": "接入方式",
      "ports.http": "返回 JSON 响应",
      "ports.http.note": "Public 注册公开的 GET 路由。arbor.Json 为响应设置 JSON 内容类型。",
      "ports.ws": "双向消息",
      "ports.ws.note": "客户端在 /live 发起连接升级。这个公开示例会原样发回收到的文本帧。",
      "ports.sse": "服务端推送事件",
      "ports.sse.note": "StreamSsePublic 自动设置 Cache-Control: no-cache 与安全头，适合 AI 流式输出与实时推送。",
      "ports.mcp": "向 AI 客户端提供工具",
      "ports.mcp.note": "starter 已包含 dep_mcp。传入已注册工具的 MCP 服务，调用者需具备 mcp:invoke 权限。",
      "showcase.title": "代码示例",
      "showcase.view": "查看完整示例",
      "tab.controller": "注解路由",
      "tab.embed": "嵌入前端",
      "tab.auth": "认证与授权",
      "tab.db": "数据库",
      "tab.installdocs": "安装与文档",
      "tab.guardrails": "静态检查",
      "builder.title": "配置项目特性",
      "builder.step1": "选择起点预设（可自由增删）",
      "builder.step2": "按需勾选或取消特性",
      "builder.addLego": "+ 一键启用 7 个乐高适配器",
      "builder.removeLego": "− 移除 7 个乐高适配器",
      "builder.reset": "恢复默认",
      "builder.cmdTitle": "创建、检查并运行",
      "builder.sub": "以任意预设为起点，随时点击取消不需要的驱动或特性，实时生成纯净的 lin.toml 依赖配置。",
      "builder.fromPreset": "当前预设默认包含 · 点击可取消勾选",
      "builder.customHint": "点击切换开关",
      "builder.ffiNote": "包含原生 FFI 绑定",
      "builder.pureStatus": "100% 纯 Lin · 0 FFI · ~4.3 MiB 原生单二进制",
      "builder.ffiStatus": "包含原生 FFI 依赖（{deps}）",
      "builder.removedDeps": "已同步取消 {deps}（依赖 {feat}）",
      "preset.custom": "自定义",
      "preset.tag.default": "默认",
      "preset.tag.full": "全栈",
      "preset.tag.gov": "合规",
      "preset.tag.minimal": "精简",
      "preset.starter": "HTTP、WebSocket、SSE、MCP、数据库、视图和鉴权。",
      "preset.pro": "扩展 starter，加入社区适配器、后台任务、AI 和可观测性。",
      "preset.minimal": "只保留框架核心，关闭 Arbor 的可选特性。",
      "grp.transport": "① 传输与协议",
      "grp.data": "② 数据与存储",
      "grp.views": "③ 视图与接口",
      "grp.ops": "④ 认证、业务与运维",
      "grp.ai": "⑤ AI 与安全合规",
      "summary.count": "已启用的可选特性（{n}）",
      "bench.title": "HTTP 性能基准",
      "bench.tab.p1": "长连接",
      "bench.tab.p16": "管线化",
      "bench.tab.rss": "峰值内存",
      "bench.raw": "测试条件与完整数据",
      "bench.source": "Arbor 0.4.7 基准数据来源",
      "bench.chart.p1.title": "长连接吞吐量 · p=1",
      "bench.chart.p1.hint": "越高越好",
      "bench.chart.p16.title": "管线化吞吐量 · p=16",
      "bench.chart.p16.hint": "越高越好",
      "bench.chart.rss.title": "峰值常驻内存 · p=1",
      "bench.chart.rss.hint": "越低越好",
      "bench.footnote": "Arbor 0.4.7（Lin 0.22.0 GA）进程内实测：SmartHttpHealthzFastPath 1.7 us（0 B/0 allocs）、HealthzFastPath 180.1 ns、DispatchApi 537.0 ns、StatelessAuthVerifyCached 611.1 ns。回环柱状图保留 Apple M6 上 Arbor 0.4.3 SmartHttpAdapter 携带 5 项安全响应头的 /healthz、/ping、/hello/:name 对比参考。",
      "bench.sub": "Arbor 0.4.7 实测于 Lin 0.22.0 GA（aarch64-macos，46/46 全量测试 def/speed/race 通过）；回环基准采自 Apple M6（12 核，32 GiB，-t 4 -c 64，零错误零重连）。",
      "bench.col.server": "服务端与端点",
      "bench.col.p1": "p=1 RPS",
      "bench.col.p16": "p=16 RPS",
      "bench.col.p99": "P99 (p=1)",
      "bench.col.rss": "峰值 RSS",
      "arch.title": "六层模块结构",
      "arch.sub": "常用类型可直接从 arbor 导入，也可以按需引用子包。各层可以引用上方的模块。",
      "arch.link": "查看根模块导出",
      "arch.hot": "签名热更新与回滚",
      "cli.title": "命令行速查",
      "cli.install": "安装命令行工具",
      "guard.summary": "静态检查规则 · ARBOR001–ARBOR010",
      "guard.col.rule": "规则",
      "guard.col.scope": "范围",
      "guard.col.desc": "检查内容",
      "footer.vs": "对比 Go / Rust / Spring",
      "footer.guide": "快速上手指南",
      "footer.readme": "使用指南",
      "footer.lin": "Lin 语言",
      "footer.packages": "包索引",
      "footer.art": "插画源码",
      "footer.top": "回到顶部",
      "common.copy": "复制",
      "toast.copied": "已复制到剪贴板",
      "toast.copyFail": "请选中代码手动复制",
      "preset.gov-pqc": "扩展 starter，加入等保三级、国密 TLCP 和混合 TLS。"
    }
  };

  // Public features and their transitive dependencies in Arbor's lin.toml.
  const INCLUDES = {
    "starter": ["smart-http", "ws", "mcp", "db-lindb", "db-postgres", "db-mysql", "orm", "views-html", "views-loom", "openapi", "auth-basic", "audit"],
    "lego": ["validator", "captcha", "authz", "webhook", "queue", "i18n", "report"],
    "pro": ["starter", "lego", "redis", "s3", "otel", "ck", "jobs", "mcp", "kb", "ai", "ws", "smtp", "report", "micro"],
    "gov-pqc": ["starter", "mlps3", "gm-tlcp", "pqc-hybrid"],
    "ui-api": ["openapi"],
    "jobs": ["queue"],
    "ai-llama": ["ai"],
    "ai-onnx": ["ai"],
    "mlps3": ["auth-basic", "audit", "s3"]
  };

  const FFI_FEATURES = new Set(["db-sqlite", "ai-llama", "ai-onnx"]);

  const FEATURE_GROUPS = [
    ["grp.transport", ["smart-http", "ws", "mcp"]],
    ["grp.data", ["db-lindb", "db-postgres", "db-mysql", "db-sqlite", "orm", "redis", "s3", "ck"]],
    ["grp.views", ["views-html", "views-loom", "ui-api", "openapi"]],
    ["grp.ops", ["auth-basic", "authz", "audit", "validator", "captcha", "webhook", "queue", "jobs", "i18n", "report", "smtp", "otel", "micro"]],
    ["grp.ai", ["ai", "kb", "ai-llama", "ai-onnx", "mlps3", "gm-tlcp", "pqc-hybrid"]]
  ];

  const CAPABILITIES = {
    "smart-http": { en: "HTTP/1.1 Engine", zh: "HTTP 引擎" },
    "ws": { en: "WebSocket", zh: "WebSocket" },
    "mcp": { en: "MCP Server", zh: "MCP 协议" },
    "db-lindb": { en: "LinDB", zh: "LinDB" },
    "db-postgres": { en: "PostgreSQL", zh: "PostgreSQL" },
    "db-mysql": { en: "MySQL", zh: "MySQL" },
    "db-sqlite": { en: "SQLite", zh: "SQLite" },
    "orm": { en: "ORM", zh: "ORM" },
    "redis": { en: "Redis", zh: "Redis" },
    "s3": { en: "S3 Storage", zh: "S3 存储" },
    "ck": { en: "ClickHouse", zh: "ClickHouse" },
    "views-html": { en: "HTML Views", zh: "HTML 视图" },
    "views-loom": { en: "Loom Views", zh: "Loom 视图" },
    "ui-api": { en: "API Mode", zh: "纯 API 模式" },
    "openapi": { en: "OpenAPI 3.1", zh: "OpenAPI 3.1" },
    "auth-basic": { en: "Auth Basic", zh: "基础认证" },
    "authz": { en: "RBAC/ABAC", zh: "访问控制" },
    "audit": { en: "Audit Chain", zh: "审计链" },
    "validator": { en: "Validation", zh: "请求校验" },
    "captcha": { en: "Captcha", zh: "验证码" },
    "webhook": { en: "Webhooks", zh: "Webhook" },
    "queue": { en: "Job Queue", zh: "任务队列" },
    "jobs": { en: "Cron Jobs", zh: "定时任务" },
    "i18n": { en: "i18n Locale", zh: "多语言" },
    "report": { en: "BI Reports", zh: "报表导出" },
    "smtp": { en: "SMTP Mail", zh: "邮件发送" },
    "otel": { en: "OpenTelemetry", zh: "链路追踪" },
    "micro": { en: "Microservices", zh: "微服务" },
    "ai": { en: "LLM Client", zh: "大模型" },
    "kb": { en: "Knowledge Base", zh: "知识库" },
    "ai-llama": { en: "llama.cpp", zh: "llama.cpp" },
    "ai-onnx": { en: "ONNX Runtime", zh: "ONNX 推理" },
    "mlps3": { en: "MLPS3", zh: "等保三级" },
    "gm-tlcp": { en: "SM2 TLCP", zh: "国密 TLCP" },
    "pqc-hybrid": { en: "PQC TLS 1.3", zh: "抗量子 TLS" }
  };

  const PROTOCOLS = {
    http: {
      file: "status.lin",
      code: `import arbor

fun MountStatus(app: arbor.ArborApp) {
    app.Public("/status") { _ =>
        arbor.Json(#"{"status":"ready"}"#)
    }
}`
    },
    ws: {
      file: "live.lin",
      code: `import arbor

fun MountLive(app: arbor.ArborApp) -> Unit ! arbor.ArborError {
    app.WsPublic("/live", "Echo demo") { session, event =>
        match event {
            .Text(msg) => _ = session.SendText(msg)
            _ => {}
        }
    }
}`
    },
    sse: {
      file: "events.lin",
      code: `import arbor

fun MountEvents(app: arbor.ArborApp) -> Unit ! arbor.ArborError {
    app.StreamSsePublic("/events", "Status feed") { _ctx, sse =>
        try sse.SendWithRetry("status", "1", "ready", 3000)
        try sse.SendJson("delta", #"{"token":"Lin"}"#)
        sse.Heartbeat()
        .Ok(.())
    }
}`
    },
    mcp: {
      file: "tools.lin",
      code: `import arbor
import dep_mcp as mcp

fun MountTools(
    app: arbor.ArborApp,
    server: mcp.McpServer,
) -> Unit ! arbor.ArborError {
    app.MountMcp("/mcp", server, .Policy("mcp:invoke"))
}`
    }
  };

  const SHOWCASE = {
    controller: {
      file: "controller.lin",
      lang: "lin",
      badge: "@arbor.Controller",
      source: ["examples/05_controller_4in1.lin", "src/web/codegen.lin"],
      en: {
        title: "Declare a route on a method",
        desc: "ArborGen reads the controller prefix and method attributes to generate static route registrations.",
        points: [
          "The full path is GET /api/ping.",
          "@Public records why this endpoint is open.",
          "Use @Policy for a protected operation."
        ]
      },
      zh: {
        title: "在方法上声明路由",
        desc: "ArborGen 读取控制器前缀和方法注解，生成静态路由注册代码。",
        points: [
          "前缀和路径拼成 GET /api/ping。",
          "@Public 说明公开访问的原因。",
          "需要鉴权的操作使用 @Policy。"
        ]
      },
      code: `import arbor

@arbor.Controller(prefix: "/api", moduleName: "status")
struct StatusController {}

def StatusController {
    @arbor.Get("/ping")
    @arbor.Public("Health check")
    @arbor.Summary("Service availability")
    pub fun Ping(
        self,
        _ctx: dyn arbor.RequestContext,
        _body: String,
    ) -> arbor.ArborResponse ! arbor.ArborError {
        .Ok(arbor.Text("pong"))
    }
}`
    },
    embed: {
      file: "pages.lin",
      lang: "lin",
      badge: "@Embed",
      source: ["examples/05_controller_4in1.lin", "src/web/embedded_assets.lin"],
      en: {
        title: "Ship a UI in the binary",
        desc: "Bundle the frontend at compile time and serve it from /ui on the same app as your API.",
        points: [
          "Put the built site in assets/ next to pages.lin.",
          "Include assets/index.html for SPA routes.",
          "Register the directory before app.Listen."
        ]
      },
      zh: {
        title: "把前端编入服务",
        desc: "用 @Embed 在编译期打包前端文件，在同一个应用的 /ui 路径下提供页面。",
        points: [
          "将构建产物放到 pages.lin 同级的 assets/。",
          "准备 assets/index.html 作为单页应用入口。",
          "在 app.Listen 之前注册目录。"
        ]
      },
      code: `import core.embed
import arbor

@Embed("assets/**/*")
const WEB_FILES: embed.Fs

fun MountPages(
    app: arbor.ArborApp,
) -> Unit ! arbor.ArborError {
    app.RegisterEmbeddedDir(
        "/ui",
        WEB_FILES,
        arbor.EmbeddedMountOptions.Spa("assets"),
    )
}`
    },
    auth: {
      file: "policy.lin",
      lang: "lin",
      badge: "arbor.PolicyEngine",
      source: ["examples/03_crud_auth_policy.lin", "src/security/policy.lin"],
      en: {
        title: "Authenticate and authorize",
        desc: "Authenticate browser requests with a cookie and CSRF token, or use a bearer token for API clients.",
        points: [
          "Pass the verified principal into the request context.",
          "Grant the editor role permission to create items.",
          "Authorize checks the current user before the write."
        ]
      },
      zh: {
        title: "验证身份与操作权限",
        desc: "浏览器使用 Cookie 和 CSRF 令牌，API 客户端使用 Bearer 令牌。两种方式共用一个认证入口。",
        points: [
          "把验证后的身份传入请求上下文。",
          "授予 editor 角色创建条目的权限。",
          "写入前用 Authorize 检查当前用户。"
        ]
      },
      code: `import arbor
import arbor.security as auth

fun Verify(
    codec: arbor.StatelessTokenCodec,
    headers: Map[String, String],
) -> arbor.Principal ! arbor.ArborError {
    let result = try auth.AuthenticateDualTrack(
        codec, "POST", headers, "arbor_session", "arbor_csrf",
    )
    .Ok(result.principal)
}

fun CheckCreate(
    ctx: dyn arbor.RequestContext,
) -> Unit ! arbor.ArborError {
    let policy = arbor.PolicyEngine.New(true)
    policy.Grant("editor", "items", "create", false)
    policy.Authorize(ctx, "items", "create")
}`
    },
    db: {
      file: "outbox.lin",
      lang: "lin",
      badge: "arbor.JobEnvelope",
      source: ["src/data/outbox.lin", "src/core/model.lin"],
      en: {
        title: "Queue a transactional event",
        desc: "Build a job from tenant metadata and a payload. Write it to the outbox in the same transaction as the business record.",
        points: [
          "Include the tenant ID and an idempotency key.",
          "Use EnqueueInTx to stage the event.",
          "Failed deliveries can be retried or sent to a dead-letter queue."
        ]
      },
      zh: {
        title: "在事务中记录待投递事件",
        desc: "用租户元数据和消息内容构造任务。业务记录与待投递事件可以写入同一个数据库事务。",
        points: [
          "任务包含租户标识与幂等键。",
          "通过 EnqueueInTx 在事务内入队。",
          "投递失败后可以重试，超过上限后进入死信队列。"
        ]
      },
      code: `import arbor
import arbor.data as data

fun NewEvent(
    meta: arbor.RecordMeta,
    payload: String,
    key: String,
) -> arbor.JobEnvelope {
    arbor.JobEnvelope{
        topic: "items.created"
        tenantId: meta.tenantId
        payloadJson: payload
        idempotencyKey: key
    }
}

fun OutboxTables() -> List[String] {
    [data.OutboxTableDdl(), data.OutboxDlqTableDdl()]
}`
    },
    installdocs: {
      file: "setup.lin",
      lang: "lin",
      badge: "arbor.InstallWizard",
      source: ["src/install/install_wizard.lin", "src/web/api_docs.lin", "src/web/sdk_gen.lin"],
      en: {
        title: "Install the app and describe its API",
        desc: "Mount the setup wizard at /_install. Register a request schema and export the OpenAPI document.",
        points: [
          "Persist the install lock so the wizard stays closed across restarts.",
          "The /_docs interface uses local assets.",
          "The SDK generator supports fetch, uni-app and Taro."
        ]
      },
      zh: {
        title: "安装应用与生成接口文档",
        desc: "将安装向导挂载到 /_install，再注册请求结构，导出 OpenAPI 文档。",
        points: [
          "持久化安装锁，重启后安装入口仍保持关闭。",
          "/_docs 使用本地资源，提供交互式接口调试。",
          "SDK 生成器支持 fetch、uni-app 和 Taro。"
        ]
      },
      code: `import arbor

fun Configure(
    app: arbor.ArborApp,
    config: arbor.InstallWizardConfig,
    locks: dyn arbor.InstallLockStore,
    db: dyn arbor.InstallDbAdapter,
) -> String ! arbor.ArborError {
    let wizard = try arbor.InstallWizard.New(config, locks, db)
    app.MountInstallWizard(wizard)
    try app.RegisterSchema(arbor.ApiSchemaSpec{
        name: "CreateItemReq"
        fields: [
            arbor.SchemaFieldSpec{
                name: "title"
                fieldType: "string"
                required: true
            },
        ]
    })
    app.OpenApiJson()
}`
    },
    guardrails: {
      file: "checks.sh",
      lang: "sh",
      badge: "arbor check --strict",
      source: ["cmd/arbor/checks.lin", "cmd/arbor/docs_gen.lin"],
      en: {
        title: "Review generated code",
        desc: "Run these commands in the project root to check changes from developers and AI assistants.",
        points: [
          "Check write policies and SQL construction.",
          "Catch cross-module access and missing tests.",
          "Use arbor docs gen --check in CI once the docs are committed."
        ]
      },
      zh: {
        title: "检查 AI 和开发者的改动",
        desc: "在项目根目录运行以下命令，检查路由权限、数据库迁移和模块依赖。",
        points: [
          "检查写操作的权限声明和 SQL 拼接。",
          "检查跨模块访问和缺失的回归测试。",
          "提交生成的文档后，用 arbor docs gen --check 检查差异。"
        ]
      },
      code: `# Inspect the module graph
arbor introspect --json .

# Check application code and paired migrations
arbor check --strict --target server .
arbor db check-rolling .

# Optional once project docs are in version control
# arbor docs gen --check .`
    }
  };

  const BENCH_DATA = [
    {
      nameEn: "smart-http 0.2.0",
      subEn: "/ping · 141 B ref",
      nameZh: "smart-http 0.2.0",
      subZh: "/ping · 141 B 参考",
      p1: 182766,
      p16: 2457874,
      p99: "0.16 ms",
      rssVal: 9.1,
      rssLabel: "9.1 MiB"
    },
    {
      nameEn: "Lin std.http (ka=0)",
      subEn: "/ping · 102 B ref",
      nameZh: "Lin std.http (ka=0)",
      subZh: "/ping · 102 B 参考",
      p1: 180855,
      p16: 1268387,
      p99: "0.89 ms",
      rssVal: 16.0,
      rssLabel: "16.0 MiB"
    },
    {
      nameEn: "Arbor 0.4.3 · smart-http",
      subEn: "/healthz · 512 B JSON + 5 headers",
      nameZh: "Arbor 0.4.3 · smart-http",
      subZh: "/healthz · 512 B JSON + 5 安全头",
      p1: 179816,
      p16: 1244008,
      p99: "0.65 ms",
      rssVal: 14.9,
      rssLabel: "14.9 MB",
      highlight: true
    },
    {
      nameEn: "Arbor 0.4.3 · smart-http",
      subEn: "/ping · real route, 476 B + 5 headers",
      nameZh: "Arbor 0.4.3 · smart-http",
      subZh: "/ping · 真实路由, 476 B + 5 安全头",
      p1: 172385,
      p16: 766777,
      p99: "0.74 ms",
      rssVal: 18.4,
      rssLabel: "18.4 MB",
      highlight: true
    },
    {
      nameEn: "Arbor 0.4.3 · smart-http",
      subEn: "/hello/:name · radix param, 484 B + 5 headers",
      nameZh: "Arbor 0.4.3 · smart-http",
      subZh: "/hello/:name · 动态参数路由, 484 B + 5 安全头",
      p1: 151482,
      p16: 769141,
      p99: "0.94 ms",
      rssVal: 19.7,
      rssLabel: "19.7 MB"
    },
    {
      nameEn: "Arbor 0.4.3 · std.http",
      subEn: "/ping · ka=0, 455 B + 5 headers",
      nameZh: "Arbor 0.4.3 · std.http",
      subZh: "/ping · ka=0, 455 B + 5 安全头",
      p1: 161318,
      p16: 589889,
      p99: "1.08 ms",
      rssVal: 14.7,
      rssLabel: "14.7 MB"
    },
    {
      nameEn: "Go 1.27.5 net/http",
      subEn: "/ping · 115 B ref",
      nameZh: "Go 1.27.5 net/http",
      subZh: "/ping · 115 B 参考",
      p1: 150019,
      p16: 405115,
      p99: "0.95 ms",
      rssVal: 21.3,
      rssLabel: "21.3 MiB"
    }
  ];

  const BENCH_DELTAS = {
    en: {
      p1: [
        { val: "179.8k", title: "Arbor /healthz (p=1)", desc: "+19.9% over Go 1.27.5 net/http (150.0k RPS), 0.65 ms P99" },
        { val: "172.4k", title: "Real /ping route (p=1)", desc: "+14.9% over Go net/http with 5 security headers, 0.74 ms P99" },
        { val: "5.14 MiB", title: "Single native binary", desc: "35% smaller than Go net/http (7.9 MiB) with full starter stack" }
      ],
      p16: [
        { val: "3.07×", title: "Arbor /healthz vs Go", desc: "1,244,008 RPS (+51.6% vs v0.4.1) vs Go 405,115 RPS" },
        { val: "1.90×", title: "Param /hello/:name vs Go", desc: "769,141 RPS (radix param + 5 security headers) · 0 errors" },
        { val: "2.46M", title: "smart-http 0.2.0 engine", desc: "2,457,874 RPS (6.07× Go) · 9.1 MiB RSS · 0 socket errors" }
      ],
      rss: [
        { val: "14.9 MB", title: "Arbor /healthz peak RSS", desc: "Down 36.9% from 23.6 MB in v0.4.1 at p=1 (0 B/0 allocs fast path)" },
        { val: "14.7 MB", title: "Arbor std.http /ping RSS", desc: "161,318 p=1 & 589,889 p=16 RPS with ka=0 and 5 security headers" },
        { val: "0 locks", title: "Hot-path dispatch", desc: "Immutable COW route snapshot + zero-box SmartFastContext + 16 shards" }
      ]
    },
    zh: {
      p1: [
        { val: "179.8k", title: "Arbor /healthz (p=1)", desc: "领先 Go 1.27.5 net/http（150.0k RPS）+19.9%，P99 0.65 ms" },
        { val: "172.4k", title: "真实 /ping 路由 (p=1)", desc: "领先 Go net/http +14.9%，携带 5 项安全头，P99 0.74 ms" },
        { val: "5.14 MiB", title: "原生单二进制体积", desc: "比 Go net/http（7.9 MiB）小 35%，含完整 starter 全栈" }
      ],
      p16: [
        { val: "3.07×", title: "Arbor /healthz 对比 Go", desc: "1,244,008 RPS（较 v0.4.1 +51.6%）对比 Go 405,115 RPS" },
        { val: "1.90×", title: "动态 /hello/:name 对比 Go", desc: "769,141 RPS（基数树参数路由 + 5 安全头）· 零错误" },
        { val: "2.46M", title: "smart-http 0.2.0 引擎", desc: "2,457,874 RPS（6.07× Go）· 9.1 MiB RSS · 零连接错误" }
      ],
      rss: [
        { val: "14.9 MB", title: "Arbor /healthz 峰值内存", desc: "较 v0.4.1 的 23.6 MB 降低 36.9%（快路径 0 B / 0 allocs）" },
        { val: "14.7 MB", title: "Arbor std.http /ping 内存", desc: "ka=0 下达 161,318 p=1 与 589,889 p=16 RPS 并保留 5 安全头" },
        { val: "0 锁", title: "热路径路由分发", desc: "不可变 COW 路由快照 + 零 box 值上下文 + 16 分片计数" }
      ]
    }
  };

  const ARCH_LAYERS = [
    ["core", "Configuration, request context, errors and structured logs.", "应用配置、请求上下文、错误类型与结构化日志。"],
    ["security", "Identity, authorization policies and audit records.", "身份认证、授权策略与审计记录。"],
    ["data", "Database access, transactional outbox, caching and uploads.", "数据库访问、事务发件箱、缓存与文件上传。"],
    ["web", "HTTP, WebSocket, SSE, MCP, static routes, hot updates and OpenAPI.", "HTTP、WebSocket、SSE、MCP、静态路由、热更新与 OpenAPI。"],
    ["install", "Setup wizard, initial migrations and the install lock.", "安装向导、初始化迁移与安装锁。"],
    ["features", "Optional adapters for queues, AI, storage and more.", "队列、AI、存储等可选适配器。"]
  ];

  const CLI_COMMANDS = [
    {
      cmd: "arbor new hello-app --preset starter --ui html --db lindb\ncd hello-app",
      en: { title: "Create an application", desc: "Choose a preset, UI mode and database driver. Run the remaining commands in the new project." },
      zh: { title: "创建应用", desc: "指定预设、前端模式和数据库驱动。后续命令在新项目中运行。" }
    },
    {
      cmd: "arbor g module entries --fields title:str,score:i64",
      en: { title: "Generate a module", desc: "Create a module, paired SQL migrations and eight security tests." },
      zh: { title: "生成业务模块", desc: "生成模块代码、成对的 SQL 迁移文件与 8 项安全回归测试。" }
    },
    {
      cmd: "arbor check --strict --target server .",
      en: { title: "Run static checks", desc: "Check route policies, SQL queries, module boundaries and platform restrictions." },
      zh: { title: "运行静态检查", desc: "检查路由权限、SQL、模块边界和目标平台限制。" }
    },
    {
      cmd: "arbor docs gen . --out docs/generated",
      en: { title: "Generate project docs", desc: "Write architecture, API, database and security docs. Use --check to compare in CI." },
      zh: { title: "生成项目文档", desc: "生成架构、API、数据库字典和安全说明。CI 中用 --check 检查差异。" }
    },
    {
      cmd: "arbor db check-rolling .",
      en: { title: "Check migrations", desc: "Check paired SQL scripts before running arbor db migrate." },
      zh: { title: "检查迁移文件", desc: "运行 arbor db migrate 前，校验成对的 SQL 迁移文件。" }
    },
    {
      cmd: "arbor sdk gen --lang ts --adapter fetch",
      en: { title: "Generate a TypeScript SDK", desc: "Generate a typed client for fetch, uni-app or Taro with no runtime dependencies." },
      zh: { title: "生成 TypeScript SDK", desc: "生成零依赖强类型 TypeScript 客户端，原生适配 fetch、uni-app 与 Taro。" }
    }
  ];

  const GUARDRAILS = [
    ["ARBOR001", "RouteMeta / runtime", { en: "Mutation routes (POST/PUT/PATCH/DELETE) must declare policyName, or isPublic: true with publicReason.", zh: "写操作路由（POST/PUT/PATCH/DELETE）必须声明 policyName，或显式设置 isPublic: true 与 publicReason。" }],
    ["ARBOR002", "app/ & db/", { en: "Use sql_builder parameters in Query and Exec. Avoid string concatenation and interpolation.", zh: "禁止在 Query/Exec 中动态拼接或插值 SQL 字符串，必须使用参数化 sql_builder。" }],
    ["ARBOR003", "app/modules/", { en: "Cross-module boundary isolation and strict multi-tenant scoping checks.", zh: "跨模块边界隔离与严格多租户作用域校验。" }],
    ["ARBOR004", "app/", { en: "Detects potential N+1 database queries executed inside loops.", zh: "静态检测循环内潜在的 N+1 数据库查询。" }],
    ["ARBOR005", "*_test.lin", { en: "Requires all 8 mandatory security regression tests per module without @Suppress.", zh: "每个模块必须包含全部 8 项安全回归测试，禁止使用 @Suppress 跳过。" }],
    ["ARBOR006", "lin.toml & app/", { en: "Keep arbor.toml external and credentials out of source code.", zh: "将 arbor.toml 保留为外部文件，禁止内嵌配置和硬编码默认口令。" }],
    ["ARBOR007", "app/modules/", { en: "Keep db imports and direct *Repo calls out of handler.lin. Log through ArborLogger.", zh: "handler.lin 禁止导入 db 或直接调用 *Repo。模块内统一使用 ArborLogger。" }],
    ["ARBOR008", "Structure", { en: "Strict 7+1 file whitelist per module, paired NNNN_name.{up,down}.sql migrations, no catch-all dirs.", zh: "模块目录严格 7+1 文件白名单、成对迁移命名，禁止 utils/common/helpers 等杂项目录。" }],
    ["ARBOR009", "Domain purity", { en: "Pure model.lin/schema.lin, no cross-module *Repo in service.lin, no raw models returned by handler.lin.", zh: "保持 model/schema 纯净，禁止 service 跨模块访问 *Repo，禁止 handler 直接返回模型实体。" }],
    ["ARBOR010", "Conventions", { en: "Lowercase snake_case modules, naming suffixes (*Service/*Repo/*Req|Resp|Dto), file & handler line ceilings.", zh: "小写 snake_case 模块目录、命名后缀规范（*Service/*Repo/*Req|Resp|Dto）与文件/函数行数上限。" }]
  ];

  const LIN_KW = new Set([
    "import", "as", "pub", "fun", "let", "var", "try", "match",
    "if", "else", "for", "in", "break", "continue", "return", "defer",
    "const", "struct", "enum", "trait", "type", "alias", "dyn", "true", "false"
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

  const root = document.documentElement;
  let lang = root.lang === "zh-CN" ? "zh" : "en";
  const byId = (id) => document.getElementById(id);
  const t = (key) => I18N[lang][key];
  const ALL_LEAF_FEATURES = FEATURE_GROUPS.flatMap(([, items]) => items);
  const chips = new Map();
  let activePreset = "starter";
  let selected = new Set();
  let example = "controller";
  let protocol = "http";
  let metric = "p1";
  let toastTimer;

  function expandLeaves(features) {
    const raw = new Set(features);
    for (const name of raw) {
      for (const dep of INCLUDES[name] || []) raw.add(dep);
    }
    const leaves = new Set();
    for (const name of raw) {
      if (CAPABILITIES[name]) leaves.add(name);
    }
    return leaves;
  }

  const PRESET_LEAVES = {
    starter: expandLeaves(["starter"]),
    pro: expandLeaves(["pro"]),
    "gov-pqc": expandLeaves(["gov-pqc"]),
    minimal: new Set()
  };

  function setsEqual(a, b) {
    if (a.size !== b.size) return false;
    for (const item of a) if (!b.has(item)) return false;
    return true;
  }

  function isSuperset(set, sub) {
    for (const item of sub) if (!set.has(item)) return false;
    return true;
  }

  function setPreset(name) {
    activePreset = name;
    selected = new Set(PRESET_LEAVES[name]);
    for (const input of document.querySelectorAll("input[name=preset]")) {
      input.checked = input.value === name;
    }
    renderBuilder();
  }

  function syncPresetState() {
    for (const p of ["minimal", "starter", "gov-pqc", "pro"]) {
      if (setsEqual(selected, PRESET_LEAVES[p])) {
        activePreset = p;
        for (const input of document.querySelectorAll("input[name=preset]")) {
          input.checked = input.value === p;
        }
        return;
      }
    }
    if (activePreset && activePreset !== "minimal" && isSuperset(selected, PRESET_LEAVES[activePreset])) {
      for (const input of document.querySelectorAll("input[name=preset]")) {
        input.checked = input.value === activePreset;
      }
      return;
    }
    activePreset = null;
    for (const input of document.querySelectorAll("input[name=preset]")) {
      input.checked = false;
    }
  }

  function toastText(message) {
    const el = byId("toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  function toast(key) {
    toastText(t(key));
  }

  function toggleFeature(feature) {
    if (selected.has(feature)) {
      selected.delete(feature);
      const removed = [];
      let changed = true;
      while (changed) {
        changed = false;
        for (const cand of Array.from(selected)) {
          const deps = expandLeaves([cand]);
          deps.delete(cand);
          for (const dep of deps) {
            if (!selected.has(dep)) {
              selected.delete(cand);
              removed.push(cand);
              changed = true;
              break;
            }
          }
        }
      }
      if (removed.length > 0) {
        toastText(t("builder.removedDeps").replace("{deps}", removed.join(", ")).replace("{feat}", feature));
      }
    } else {
      for (const leaf of expandLeaves([feature])) selected.add(leaf);
    }
    syncPresetState();
    renderBuilder();
  }

  function savePreference(key, value) {
    try { localStorage.setItem(arborPreferenceKeys[key], value); } catch {}
    // A query parameter overrides storage. Keep shared preview links in sync.
    const url = new URL(location.href);
    if (url.searchParams.has(key)) {
      url.searchParams.set(key, value);
      history.replaceState(null, "", url);
    }
  }

  async function copyText(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.readOnly = true;
      area.style.cssText = "position:fixed;opacity:0;top:0";
      document.body.append(area);
      try {
        area.select();
        if (!document.execCommand("copy")) return toast("toast.copyFail");
      } catch {
        return toast("toast.copyFail");
      } finally {
        area.remove();
        btn.focus({ preventScroll: true });
      }
    }
    btn.classList.add("copied");
    clearTimeout(btn.resetCopy);
    btn.resetCopy = setTimeout(() => btn.classList.remove("copied"), 1600);
    toast("toast.copied");
  }

  // Use the visible snippet for every copy action, including the command in the hero.
  document.addEventListener("click", (event) => {
    const btn = event.target.closest(".copy-btn, .cmd-chip");
    if (!btn) return;
    const header = btn.closest(".window-head");
    const block = header ? header.nextElementSibling : btn.parentElement;
    const code = block.querySelector("code").textContent;
    copyText(code.replace(/^\$ /gm, "").trim(), btn);
  });

  function buildChips() {
    for (const [key, items] of FEATURE_GROUPS) {
      const group = document.createElement("fieldset");
      group.className = "chip-group";
      const title = document.createElement("legend");
      title.dataset.i18n = key;
      const row = document.createElement("div");
      row.className = "chip-row";
      for (const feature of items) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "feat-chip";
        const labelSpan = document.createElement("span");
        labelSpan.className = "chip-label";
        const keySpan = document.createElement("span");
        keySpan.className = "chip-key";
        keySpan.textContent = feature;
        btn.append(labelSpan, keySpan);
        if (FFI_FEATURES.has(feature)) {
          const badge = document.createElement("span");
          badge.className = "ffi-badge";
          badge.textContent = "FFI";
          btn.append(badge);
        }
        btn.addEventListener("click", () => toggleFeature(feature));
        chips.set(feature, btn);
        row.append(btn);
      }
      group.append(title, row);
      byId("featureChipGroups").append(group);
    }
  }

  function compressFeatures(leafSet) {
    const rem = new Set(leafSet);
    const out = [];
    for (const p of ["pro", "gov-pqc", "starter"]) {
      if (isSuperset(rem, PRESET_LEAVES[p])) {
        out.push(p);
        for (const f of PRESET_LEAVES[p]) rem.delete(f);
        break;
      }
    }
    if (INCLUDES.lego.every(f => rem.has(f))) {
      out.push("lego");
      for (const f of INCLUDES.lego) rem.delete(f);
    }
    // Omit features already implied by another remaining feature (e.g. queue implied by jobs).
    const implied = new Set();
    for (const f of rem) {
      for (const dep of expandLeaves([f])) {
        if (dep !== f) implied.add(dep);
      }
    }
    for (const f of ALL_LEAF_FEATURES) {
      if (rem.has(f) && !implied.has(f)) out.push(f);
    }
    return out;
  }

  function renderBuilder() {
    const presetLeaves = activePreset ? PRESET_LEAVES[activePreset] : new Set();
    const isCustom = activePreset === null;
    const customPill = byId("customPresetPill");
    if (customPill) customPill.hidden = !isCustom;

    const names = [];
    for (const [name, btn] of chips) {
      const label = CAPABILITIES[name][lang];
      const active = selected.has(name);
      const fromPreset = active && presetLeaves.has(name);
      btn.disabled = false;
      btn.setAttribute("aria-pressed", String(active));
      if (fromPreset) btn.dataset.fromPreset = "true";
      else delete btn.dataset.fromPreset;
      const labelEl = btn.querySelector(".chip-label");
      const keyEl = btn.querySelector(".chip-key");
      labelEl.textContent = label;
      const showKey = label.toLowerCase() !== name.toLowerCase();
      keyEl.hidden = !showKey;
      const tipParts = [label + " (" + name + ")"];
      if (FFI_FEATURES.has(name)) tipParts.push(t("builder.ffiNote"));
      tipParts.push(fromPreset ? t("builder.fromPreset") : t("builder.customHint"));
      btn.title = tipParts.join(" · ");
      if (active) names.push(label);
    }

    const allLegoOn = INCLUDES.lego.every(name => selected.has(name));
    const toggle = byId("toggleLegoBtn");
    toggle.disabled = false;
    toggle.textContent = t(allLegoOn ? "builder.removeLego" : "builder.addLego");

    const isDefaultStarter = setsEqual(selected, PRESET_LEAVES.starter);
    const filters = compressFeatures(selected);
    let toml;
    if (isDefaultStarter) {
      toml = `[dependencies]\n# default = ["starter"]\narbor = { pkg = "lin-community/arbor", version = ">=0.4.7" }`;
    } else {
      const list = filters.map(name => `"${name}"`).join(", ");
      toml = `[dependencies]\narbor = { pkg = "lin-community/arbor", version = ">=0.4.7", features = [${list}] }`;
    }
    byId("tomlOutput").querySelector("code").innerHTML = highlightToml(toml);

    // Dynamic scaffold + check + run commands
    const scaffoldPreset = activePreset || (selected.size === 0 ? "minimal" : "starter");
    const uiMode = (selected.has("ui-api") || (!selected.has("views-html") && !selected.has("views-loom"))) ? "api" : "html";
    const dbChoice = selected.has("db-lindb") ? "lindb"
      : selected.has("db-postgres") ? "postgres"
      : selected.has("db-mysql") ? "mysql"
      : selected.has("db-sqlite") ? "sqlite"
      : null;
    const newCmd = `arbor new hello-app --preset ${scaffoldPreset} --ui ${uiMode}` + (dbChoice ? ` --db ${dbChoice}` : "");
    const featFlag = isDefaultStarter ? ""
      : filters.length === 0 ? ` --features ""`
      : ` --features ${filters.join(",")}`;
    const cmdText = `${newCmd}\nlin check --deny-warnings${featFlag} .\nlin run${featFlag} .`;
    byId("checkCmdOutput").querySelector("code").innerHTML = highlightSh(cmdText);

    // Live Pure Lin vs FFI status pill
    const activeFfi = Array.from(FFI_FEATURES).filter(f => selected.has(f));
    const banner = byId("purityBanner");
    const bannerText = byId("purityText");
    if (banner && bannerText) {
      banner.classList.toggle("is-pure", activeFfi.length === 0);
      banner.classList.toggle("is-ffi", activeFfi.length > 0);
      bannerText.textContent = activeFfi.length === 0
        ? t("builder.pureStatus")
        : t("builder.ffiStatus").replace("{deps}", activeFfi.join(" / "));
    }

    byId("summaryCount").textContent = t("summary.count").replace("{n}", names.length);
    byId("summaryPills").replaceChildren(...names.map(name => {
      const tag = document.createElement("span");
      tag.textContent = name;
      return tag;
    }));
    if (!names.length) byId("summaryPills").textContent = t("preset.minimal");
  }

  function renderProtocol() {
    const item = PROTOCOLS[protocol];
    const block = byId("protocolCode");
    byId("protocolFile").textContent = item.file;
    byId("protocolNote").textContent = t(`ports.${protocol}.note`);
    block.querySelector("code").innerHTML = highlightLin(item.code);
    block.scrollTop = block.scrollLeft = 0;
  }

  function renderShowcase() {
    const item = SHOWCASE[example];
    const copy = item[lang];
    byId("showcaseBadge").textContent = item.badge;
    byId("showcaseHeading").textContent = copy.title;
    byId("showcaseDesc").textContent = copy.desc;
    byId("showcaseFile").textContent = item.file;
    const block = byId("showcaseCode");
    block.querySelector("code").innerHTML = highlightCode(item.code, item.lang);
    block.scrollTop = block.scrollLeft = 0;
    byId("showcasePoints").innerHTML = copy.points.map(text => `<li>${escapeHtml(text)}</li>`).join("");
    byId("showcaseSource").innerHTML = item.source.map(path =>
      `<a href="https://github.com/lin-community/arbor/blob/main/${path}" target="_blank" rel="noopener noreferrer">${path}<svg class="icon" aria-hidden="true"><use href="#i-external"></use></svg></a>`
    ).join("");
  }

  function renderBenchmarks() {
    byId("benchChartTitle").textContent = t(`bench.chart.${metric}.title`);
    byId("benchChartHint").textContent = t(`bench.chart.${metric}.hint`);
    const memory = metric === "rss";
    const value = row => memory ? row.rssVal : row[metric];
    const name = row => lang === "zh" ? row.nameZh : row.nameEn;
    const sub = row => lang === "zh" ? row.subZh : row.subEn;
    const items = BENCH_DATA.filter(row => value(row) !== null);
    items.sort((a, b) => memory ? value(a) - value(b) : value(b) - value(a));
    const max = Math.max(...items.map(value));
    byId("benchBars").innerHTML = items.map(row => `
      <div class="bar-row ${row.highlight ? "is-arbor" : ""}">
        <div class="bar-meta">
          <span>${name(row)} <small>${sub(row)}</small></span>
          <strong>${memory ? row.rssLabel : value(row).toLocaleString("en-US") + " RPS"}</strong>
        </div>
        <div class="bar-track"><div style="width:${100 * value(row) / max}%"></div></div>
      </div>
    `).join("");
    byId("benchHighlights").innerHTML = BENCH_DELTAS[lang][metric].map(item => `
      <div class="delta">
        <strong>${item.val}</strong>
        <div>${item.title}<small>${item.desc}</small></div>
      </div>
    `).join("");
    byId("benchRows").innerHTML = BENCH_DATA.map(row => `
      <tr class="${row.highlight ? "is-arbor" : ""}">
        <th scope="row">${name(row)} <small>${sub(row)}</small></th>
        <td class="num">${row.p1.toLocaleString("en-US")}</td>
        <td class="num">${row.p16.toLocaleString("en-US")}</td>
        <td class="num">${row.p99}</td>
        <td class="num">${row.rssLabel}</td>
      </tr>
    `).join("");
  }

  function renderReference() {
    byId("archStrip").innerHTML = ARCH_LAYERS.map(([name, en, zh]) => `
      <li>
        <a href="https://github.com/lin-community/arbor/tree/main/src/${name}" target="_blank" rel="noopener noreferrer">arbor.${name}</a>
        <span>${lang === "zh" ? zh : en}</span>
      </li>
    `).join("");
    const copyButton = document.querySelector(".cli-install .copy-btn").cloneNode(true);
    copyButton.classList.remove("copied");
    byId("cliGrid").innerHTML = CLI_COMMANDS.map(item => `
      <div class="cli-item">
        <div><h3>${item[lang].title}</h3><p>${item[lang].desc}</p></div>
        <div class="command-block">
          <pre><code>${highlightSh(item.cmd)}</code></pre>
          ${copyButton.outerHTML}
        </div>
      </div>
    `).join("");
    byId("guardRows").innerHTML = GUARDRAILS.map(([rule, scope, desc]) => `
      <tr>
        <th scope="row">${rule}</th>
        <td>${escapeHtml(scope)}</td>
        <td>${escapeHtml(desc[lang])}</td>
      </tr>
    `).join("");
  }

  function applyLanguage() {
    root.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t("meta.title");
    document.querySelector('meta[name="description"]').content = t("meta.desc");
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-label]").forEach(el => el.setAttribute("aria-label", t(el.dataset.label)));
    byId("langLabel").textContent = lang === "zh" ? "EN" : "中文";
    byId("langBtn").setAttribute("aria-label", lang === "zh" ? "English" : "简体中文");
    byId("readmeLink").href = "https://github.com/lin-community/arbor/blob/main/" + (lang === "zh" ? "README.zh-CN.md" : "README.md");
    renderBuilder();
    renderProtocol();
    renderShowcase();
    renderBenchmarks();
    renderReference();
  }

  function bindTabs(selector, change) {
    const tabs = [...document.querySelectorAll(selector)];
    function select(tab) {
      for (const other of tabs) {
        other.setAttribute("aria-selected", String(tab === other));
        other.tabIndex = tab === other ? 0 : -1;
      }
      byId(tab.getAttribute("aria-controls")).setAttribute("aria-labelledby", tab.id);
      change(tab.dataset);
    }
    tabs.forEach((tab, i) => {
      tab.tabIndex = i === 0 ? 0 : -1;
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", event => {
        const keys = { Home: 0, End: tabs.length - 1, ArrowRight: i + 1, ArrowLeft: i - 1 };
        if (tab.hasAttribute("data-protocol")) {
          keys.ArrowDown = i + 1;
          keys.ArrowUp = i - 1;
        }
        const next = keys[event.key];
        if (next === undefined) return;
        event.preventDefault();
        const target = tabs[(next + tabs.length) % tabs.length];
        target.focus();
        select(target);
      });
    });
  }

  bindTabs("[data-protocol]", data => {
    protocol = data.protocol;
    renderProtocol();
  });
  bindTabs("[data-tab]", data => {
    example = data.tab;
    renderShowcase();
  });
  bindTabs("[data-bench]", data => {
    metric = data.bench;
    renderBenchmarks();
  });

  byId("themeBtn").addEventListener("click", () => {
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    savePreference("theme", theme);
  });

  byId("langBtn").addEventListener("click", () => {
    lang = lang === "en" ? "zh" : "en";
    savePreference("lang", lang);
    applyLanguage();
  });

  const menuBtn = byId("menuBtn");
  const nav = byId("mainNav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }
  menuBtn.addEventListener("click", event => {
    const open = !nav.classList.contains("open");
    setMenu(open);
    if (open && event.detail === 0) nav.querySelector("a").focus();
  });
  document.addEventListener("click", event => {
    if (!menuBtn.contains(event.target)) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !nav.classList.contains("open")) return;
    setMenu(false);
    menuBtn.focus();
  });
  document.addEventListener("focusin", event => {
    if (!nav.contains(event.target) && !menuBtn.contains(event.target)) setMenu(false);
  });

  const links = Array.from(nav.querySelectorAll("a"));
  const sections = links.map(link => document.querySelector(link.hash));
  function updateNav() {
    const current = sections.findLastIndex(section => section.getBoundingClientRect().top <= 115);
    links.forEach((link, i) => {
      if (i === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", updateNav, { passive: true });
  window.addEventListener("resize", updateNav);

  byId("presetButtons").addEventListener("change", (event) => {
    const input = event.target;
    if (input && input.name === "preset") setPreset(input.value);
  });
  byId("toggleLegoBtn").addEventListener("click", () => {
    const remove = INCLUDES.lego.every(name => selected.has(name));
    for (const name of INCLUDES.lego) {
      if (remove) selected.delete(name);
      else selected.add(name);
    }
    if (remove && !selected.has("queue")) selected.delete("jobs");
    syncPresetState();
    renderBuilder();
  });
  byId("resetBuilderBtn").addEventListener("click", () => {
    setPreset("starter");
  });

  for (const code of document.querySelectorAll(".command-block code, #checkCmdOutput code, #helloCode code")) {
    code.innerHTML = highlightCode(code.textContent, code.closest("#helloCode") ? "lin" : "sh");
  }
  buildChips();
  selected = new Set(PRESET_LEAVES.starter);
  applyLanguage();
  updateNav();
})();

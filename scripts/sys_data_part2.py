# -*- coding: utf-8 -*-
"""Module 11: System Architecture & Engineering Patterns — Part 2 (30 items + symmetric contrasts)."""

ITEMS_PART2 = [
    # =========================================================
    # DIM 3 (Remaining 6): resilience-traffic
    # =========================================================
    {
        "id": "sys-res-idempotency-key",
        "name": "幂等键防重放机制",
        "aliases": ["Idempotency Key & Deduplication", "重试安全一次生效"],
        "dimension": "resilience-traffic",
        "branch": "protection-isolation",
        "entity_type": "resilience_pattern",
        "taxonomy_basis": "fault_tolerance",
        "taxonomy_path": ["高可用、容错与流量治理", "熔断与隔离"],
        "summary": "客户端在写请求头携带唯一 `Idempotency-Key`；服务端通过原子锁记录执行结果，网络超时重试时直接回放原响应，杜绝重复扣款。",
        "distinguishing_features": [
            "支付、下单、发放优惠券等有副作用 POST 写接口的黄金底线",
            "与业务状态变更置于同一本地事务写入幂等表，防止崩溃窗口重放",
            "同时校验相同 Key 的请求体指纹（Payload Hash），防客户端误复用 Key"
        ],
        "failure_note": "故障注入：若仅靠内存 Map 做去重会在多实例集群失效；若幂等键 TTL 过短，延迟到达的重试队列仍可能触发二次扣款。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "strong_sync", "ops_complexity": "low", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Enforce Idempotency-Key headers on all state-mutating APIs by storing key + payload hash + serialized response atomically alongside the business write in persistent storage (24h+ TTL).",
            "negative_guardrails": "Avoid in-memory-only deduplication in multi-replica clusters or mutating state before acquiring the idempotency lock.",
            "parameters": {"header": "Idempotency-Key", "storage": "atomic_db_table", "ttl_hours": 24}
        },
        "pairs_with": ["sys-dat-transactional-outbox", "sys-res-exponential-backoff-jitter", "sys-dat-saga-orchestration"]
    },
    {
        "id": "sys-res-graceful-degradation",
        "name": "静态兜底与优雅降级",
        "aliases": ["Graceful Degradation & Fallback", "核心保活非核心降级"],
        "dimension": "resilience-traffic",
        "branch": "protection-isolation",
        "entity_type": "resilience_pattern",
        "taxonomy_basis": "fault_tolerance",
        "taxonomy_path": ["高可用、容错与流量治理", "熔断与隔离"],
        "summary": "当个性化推荐、复杂搜索或大模型润色等非核心依赖不可用时，自动切换至预计算静态缓存或基础规则路径，保证主流程可用。",
        "distinguishing_features": [
            "把页面拆分为「强依赖主骨架」与「可降级增强块」，局部故障不白屏",
            "预置只读静态兜底快照（Stale-If-Error），用户几乎无感知度过抖动",
            "支持通过特性开关在大促峰值手动一键关闭高耗能非核心特性"
        ],
        "failure_note": "故障注入：从未在演练中真实触发过的 Fallback 代码往往存在隐蔽 Bug，真正大故障切过去时反而引发二次崩溃。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "resilience_guard", "ops_complexity": "low", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Design Graceful Degradation tiers separating P0 core flows from optional enrichments, providing stale-if-error static snapshots and rule-based fallbacks continuously verified via chaos drills.",
            "negative_guardrails": "Avoid letting non-critical recommendation/analytics failures cause HTTP 500 on core checkout or reading pages.",
            "parameters": {"fallback_source": "stale_if_error_snapshot", "drill_tested": True}
        },
        "pairs_with": ["sys-res-circuit-breaker", "sys-ops-feature-flag-killswitch", "sys-ops-chaos-fault-injection"]
    },
    {
        "id": "sys-res-hedged-requests",
        "name": "对冲请求降长尾延迟",
        "aliases": ["Hedged Requests (Tail Latency)", "P99 冗余竞速请求"],
        "dimension": "resilience-traffic",
        "branch": "throttling-recovery",
        "entity_type": "resilience_pattern",
        "taxonomy_basis": "fault_tolerance",
        "taxonomy_path": ["高可用、容错与流量治理", "限流与平滑恢复"],
        "summary": "对无副作用只读请求，若超过 P95 预期耗时仍未返回，自动向另一健康副本发出第二份冗余请求并取先回结果，大幅削平 P99 长尾。",
        "distinguishing_features": [
            "Google《The Tail at Scale》经典模式：仅增加 ~5% 额外负载即可把 P99 延迟腰斩",
            "仅在首请求延迟跨越 P95 阈值后才触发对冲，而非盲目并发双发",
            "收到任一响应立即取消另一路在途请求，释放下游算力"
        ],
        "failure_note": "故障注入：若整个集群已处于 CPU 饱和过载态仍继续发对冲请求，会雪上加霜加速系统雪崩；必须绑定全局对冲配额预算（≤5%）。",
        "facets": {"scale_tier": "hyperscale", "consistency_model": "resilience_guard", "ops_complexity": "medium", "risk_profile": "tradeoff_required"},
        "ai_invocation": {
            "prompt": "Implement Hedged Requests for idempotent read paths: dispatch a secondary request to another replica only after P95 latency elapses, cancel the slower in-flight call on first response, and cap hedging with a <=5% load budget.",
            "negative_guardrails": "Avoid hedging non-idempotent mutations or firing hedged requests when the backend cluster is already saturated.",
            "parameters": {"trigger_delay": "p95_latency", "budget_cap": "5%", "read_only": True}
        },
        "pairs_with": ["sys-dat-read-write-split", "sys-ops-llm-gateway-router", "sys-res-load-shedding-priority"]
    },
    {
        "id": "sys-res-dead-letter-queue",
        "name": "死信队列与毒丸隔离",
        "aliases": ["Dead-Letter Queue (DLQ)", "毒丸消息旁路重放"],
        "dimension": "resilience-traffic",
        "branch": "protection-isolation",
        "entity_type": "resilience_pattern",
        "taxonomy_basis": "fault_tolerance",
        "taxonomy_path": ["高可用、容错与流量治理", "熔断与隔离"],
        "summary": "当某条异常格式或永久失败的「毒丸消息」重试超限后，自动移出主队列投入死信队列（DLQ），避免卡死整个消费分区。",
        "distinguishing_features": [
            "保护主异步流水线永不被单条坏数据无限重试阻塞",
            "保留完整原始消息体、错误堆栈与重试次数元数据，便于事后根因排查",
            "修复代码 Bug 后支持一键按批次将 DLQ 消息重放（Redrive）回主队列"
        ],
        "failure_note": "故障注入：把 DLQ 当成「无人看管的垃圾桶」是最常见失误——若无 DLQ 深度告警与定期重放演练，业务丢单数周都无人察觉。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "eventual_async", "ops_complexity": "low", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Attach a Dead-Letter Queue (DLQ) to every asynchronous consumer with max-receive-count bounds, structured failure metadata, automated DLQ depth alerting, and a safe redrive script.",
            "negative_guardrails": "Avoid infinite poison-pill retry loops blocking partitions or leaving DLQs unmonitored without alerting and redrive tooling.",
            "parameters": {"max_retries_before_dlq": 5, "alert_on_depth": ">0", "redrive_supported": True}
        },
        "pairs_with": ["sys-res-queue-load-leveling", "sys-dat-saga-orchestration", "sys-ops-structured-log-pipeline"]
    },
    {
        "id": "sys-res-blue-green-canary",
        "name": "蓝绿部署与金丝雀灰度",
        "aliases": ["Blue-Green & Canary Rollout", "渐进放量秒级回滚"],
        "dimension": "resilience-traffic",
        "branch": "throttling-recovery",
        "entity_type": "resilience_pattern",
        "taxonomy_basis": "fault_tolerance",
        "taxonomy_path": ["高可用、容错与流量治理", "限流与平滑恢复"],
        "summary": "先向 1%→5%→25% 金丝雀流量放行新版本并自动比对错误率/P99 延迟，指标健康再全量切流；异常则 10 秒内切回旧绿环境。",
        "distinguishing_features": [
            "将发布故障影响面锁定在极小比例流量，告别「全量上线即全站事故」",
            "自动化灰度分析（Argo Rollouts/Flagger）基于 SLO 指标自动推进或中止回滚",
            "要求数据库 Schema 变更严格遵循「先扩展后收缩（Expand & Contract）」向后兼容"
        ],
        "failure_note": "故障注入：若新版本直接执行破坏性删列 SQL 迁移，蓝绿切回旧代码版本会立刻因字段缺失全面报错，导致回滚彻底失效。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "resilience_guard", "ops_complexity": "medium", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Implement progressive Canary / Blue-Green deployment (1% -> 5% -> 25% -> 100%) gated by automated error-rate and P99 latency checks, paired with backward-compatible Expand-and-Contract DB migrations.",
            "negative_guardrails": "Avoid destructive DB column drops in the same release as code cutover, or rolling 100% traffic at once without instant rollback.",
            "parameters": {"stages": ["1%", "5%", "25%", "100%"], "db_migration": "expand_and_contract", "auto_rollback": True}
        },
        "pairs_with": ["sys-top-strangler-fig", "sys-ops-feature-flag-killswitch", "sys-ops-red-golden-signals"]
    },
    {
        "id": "sys-res-active-active-multi-region",
        "name": "多活异地灾备架构",
        "aliases": ["Active-Active Multi-Region", "跨区域 RPO≈0 高可用"],
        "dimension": "resilience-traffic",
        "branch": "throttling-recovery",
        "entity_type": "resilience_pattern",
        "taxonomy_basis": "fault_tolerance",
        "taxonomy_path": ["高可用、容错与流量治理", "限流与平滑恢复"],
        "summary": "在两个及以上物理隔离地理区域同时承接生产读写流量，单个云区域整体断网或断电时通过全局 DNS/Anycast 秒级切流无损接管。",
        "distinguishing_features": [
            "就近路由降低全球用户物理光速延迟，同时消除「冷备机房从未演练用不起来」的假容灾",
            "每个区域均预留接管故障区流量所需的容量余量（Headroom）",
            "数据层采用用户归属地主写（Geo-Partitioning）或多主冲突收敛策略"
        ],
        "failure_note": "故障注入：跨洲强同步写会产生 100ms+ 物理光速 RTT 税；若双区域同时失联触发脑裂（Split-Brain）且无写冲突仲裁，数据合并会变成灾难。",
        "facets": {"scale_tier": "hyperscale", "consistency_model": "eventual_async", "ops_complexity": "high", "risk_profile": "tradeoff_required"},
        "ai_invocation": {
            "prompt": "Architect an Active-Active Multi-Region deployment with GeoDNS/Anycast routing, regional data home-partitioning, automated health-check failover, and pre-provisioned failover headroom.",
            "negative_guardrails": "Avoid unpartitioned multi-master writes without conflict resolution, or synchronous cross-continent 2PC on latency-sensitive paths.",
            "parameters": {"rto_sec": 30, "data_locality": "geo_partitioned", "failover_headroom": "50%"}
        },
        "pairs_with": ["sys-top-cell-based-arch", "sys-top-edge-cdn-compute", "sys-ops-chaos-fault-injection"]
    },

    # =========================================================
    # DIM 4: ai-observability-ops (12)
    # =========================================================
    {
        "id": "sys-ops-llm-gateway-router",
        "name": "多模型智能路由网关",
        "aliases": ["LLM Gateway & Fallback Router", "模型分层路由与灾备"],
        "dimension": "ai-observability-ops",
        "branch": "llm-engineering",
        "entity_type": "ops_ai_pattern",
        "taxonomy_basis": "operational_pipeline",
        "taxonomy_path": ["AI 工程管线与可观测性", "AI 网关、缓存与评测工程"],
        "summary": "在应用与多家大模型 API 之间架设统一 AI 网关，按任务难度分层路由（小模型/旗舰模型）、自动跨供应商故障转移并统一计量 Token。",
        "distinguishing_features": [
            "80% 简单分类/抽取路由至低成本快速模型，20% 复杂推理路由至旗舰模型，降本 50–70%",
            "主模型 API 触发 429 限流或 503 宕机时，毫秒级无感降级至备用供应商",
            "集中收口 API Key 轮换、PII 敏感信息脱敏、审计日志与单租户预算熔断"
        ],
        "failure_note": "故障注入：不同模型的输出格式（JSON Schema 遵从度、Function Calling 细微差异）存在偏差，盲目跨厂商降级若无统一结构化校验会引发下游解析崩溃。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "resilience_guard", "ops_complexity": "medium", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Deploy a unified LLM Gateway & Router providing complexity-based model tiering (fast/cheap vs frontier), automatic multi-provider failover on 429/5xx, PII redaction, and per-tenant token accounting.",
            "negative_guardrails": "Avoid hardcoding a single model provider directly in business code or failing over across models without output schema validation.",
            "parameters": {"routing": "complexity_tiered", "failover": "multi_provider_auto", "pii_redaction": True}
        },
        "pairs_with": ["sys-ops-semantic-cache", "sys-ops-finops-token-quota", "sys-ops-streaming-sse-backpressure"]
    },
    {
        "id": "sys-ops-semantic-cache",
        "name": "语义向量缓存层",
        "aliases": ["Semantic Prompt Caching", "高相似提问向量命中"],
        "dimension": "ai-observability-ops",
        "branch": "llm-engineering",
        "entity_type": "ops_ai_pattern",
        "taxonomy_basis": "operational_pipeline",
        "taxonomy_path": ["AI 工程管线与可观测性", "AI 网关、缓存与评测工程"],
        "summary": "将用户提问编码为向量并在缓存中检索高相似度历史问答（如余弦相似度 ≥0.96），命中即 50ms 内零 Token 返回结果，并联动模型前缀缓存。",
        "distinguishing_features": [
            "对客服 FAQ、文档检索、常见代码问答可命中 30–60% 重复语义流量",
            "结合 Provider Prompt Prefix Caching，长系统提示词与知识库前缀成本直降 75%+",
            "按 `tenant_id + 知识库版本号` 严格分区，防止跨租户或旧版本污染"
        ],
        "failure_note": "故障注入：相似度阈值设得过低（如 0.85）会导致「问 A 答 B」的语义误命中（例如把「如何开通」错答成「如何注销」）；时间敏感查询必须禁用语义缓存。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "eventual_async", "ops_complexity": "medium", "risk_profile": "tradeoff_required"},
        "ai_invocation": {
            "prompt": "Add a tenant-scoped Semantic Cache layer ahead of LLM inference using strict similarity thresholds (>=0.96), versioned knowledge-base keys, and bypass rules for time-sensitive or personalized queries.",
            "negative_guardrails": "Avoid loose similarity thresholds (<0.92), sharing cache namespaces across tenants, or caching real-time/transactional user queries.",
            "parameters": {"cosine_threshold": 0.96, "namespace": "tenant_and_kb_ver", "prefix_cache": True}
        },
        "pairs_with": ["sys-ops-llm-gateway-router", "sys-dat-vector-hybrid-rag", "sys-ops-finops-token-quota"]
    },
    {
        "id": "sys-ops-agent-tool-sandbox",
        "name": "智能体工具调用沙箱",
        "aliases": ["Agent Tool-Use Sandbox", "最小权限执行与人工闸门"],
        "dimension": "ai-observability-ops",
        "branch": "llm-engineering",
        "entity_type": "ops_ai_pattern",
        "taxonomy_basis": "operational_pipeline",
        "taxonomy_path": ["AI 工程管线与可观测性", "AI 网关、缓存与评测工程"],
        "summary": "将 AI Agent 的代码执行、终端命令与外部 API 调用隔离在短生命周期容器/微虚机沙箱内，并对写操作强制执行步数上限与人工审批闸门。",
        "distinguishing_features": [
            "计算在无持久化权限的短命微容器（Firecracker/gVisor）内执行，默认断网或白名单出网",
            "区分只读工具（自动放行）与破坏性/对外写工具（Human-in-the-Loop 确认卡）",
            "硬性限制最大循环步数（Max Steps）与单任务 Token 上限，防 Agent 陷入死循环烧钱"
        ],
        "failure_note": "故障注入：若将宿主环境密钥直接注入沙箱或未做 Prompt Injection 输入输出边界隔离，恶意网页/文档可诱导 Agent 窃取凭证或越权删库。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "resilience_guard", "ops_complexity": "high", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Isolate AI Agent tool and code execution inside ephemeral least-privilege sandboxes (no host credentials, egress allowlist), enforcing max-step/token budgets and human-approval gates for side-effecting writes.",
            "negative_guardrails": "Avoid running LLM-generated code on the host OS, exposing root/prod DB secrets to agent tools, or omitting loop-step caps.",
            "parameters": {"isolation": "ephemeral_microvm", "write_gate": "human_approval", "max_steps": 15}
        },
        "pairs_with": ["sys-ops-llm-gateway-router", "sys-ops-zero-trust-mtls", "sys-top-plugin-microkernel"]
    },
    {
        "id": "sys-ops-async-eval-harness",
        "name": "模型评测飞轮与影子回放",
        "aliases": ["LLM Eval Harness & Shadow Run", "防退化回归评测体系"],
        "dimension": "ai-observability-ops",
        "branch": "llm-engineering",
        "entity_type": "ops_ai_pattern",
        "taxonomy_basis": "operational_pipeline",
        "taxonomy_path": ["AI 工程管线与可观测性", "AI 网关、缓存与评测工程"],
        "summary": "将 Prompt、检索参数与模型版本纳入 CI 黄金测试集自动回归，线上通过异步 LLM-as-a-Judge 抽检与影子流量对比防止静默质量退化。",
        "distinguishing_features": [
            "每次修改 Prompt 或切换底层模型前，必须在百条级黄金用例上跑通断言与打分门禁",
            "生产线上真实 Bad Case 一键回流沉淀进评测集，形成持续数据飞轮",
            "影子回放（Shadow Eval）在不影响用户的前提下对比新旧模型延迟、成本与准确率"
        ],
        "failure_note": "故障注入：若只用同一个弱模型当裁判（LLM-as-a-Judge）而不定期做人工盲评校准，裁判偏差会放过格式正确但事实胡扯的幻觉。",
        "facets": {"scale_tier": "mvp_small", "consistency_model": "eventual_async", "ops_complexity": "medium", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Build an automated LLM Evaluation Harness gating every prompt/model change on a versioned golden dataset in CI, plus async production sampling and shadow replay calibrated against human rubrics.",
            "negative_guardrails": "Avoid shipping prompt or model swaps based on 2-3 manual eyeball checks or trusting uncalibrated LLM-as-a-Judge scores blindly.",
            "parameters": {"ci_gate": "golden_dataset", "prod_eval": "async_shadow_sampling", "human_calibration": "weekly"}
        },
        "pairs_with": ["sys-dat-vector-hybrid-rag", "sys-res-blue-green-canary", "sys-ops-distributed-tracing"]
    },
    {
        "id": "sys-ops-streaming-sse-backpressure",
        "name": "SSE 流式输出与背压控制",
        "aliases": ["Streaming SSE & Backpressure", "逐 Token 低首字延迟流"],
        "dimension": "ai-observability-ops",
        "branch": "llm-engineering",
        "entity_type": "ops_ai_pattern",
        "taxonomy_basis": "operational_pipeline",
        "taxonomy_path": ["AI 工程管线与可观测性", "AI 网关、缓存与评测工程"],
        "summary": "通过 Server-Sent Events（SSE）将长耗时 AI 生成逐 Token 实时推向前端，把感知延迟从 15s 降至 <1s，并在客户端断连时立即取消上游推理。",
        "distinguishing_features": [
            "基于标准 HTTP/2 复用连接，天然穿透企业代理与 CDN，比 WebSocket 更轻量",
            "监听客户端 AbortSignal 及时中断上游模型生成，避免用户关闭页面后白烧 Token",
            "反向代理（Nginx/ALB）显式关闭响应缓冲（`X-Accel-Buffering: no`）并发送心跳保活"
        ],
        "failure_note": "故障注入：若未配置断连取消或单用户并发流上限，恶意脚本或刷新重试会迅速占满网关长连接与上游 GPU 并发槽位。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "eventual_async", "ops_complexity": "low", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Stream LLM responses over SSE with proxy buffering disabled, periodic keepalive comments, bounded per-user concurrent streams, and immediate upstream inference cancellation when the client disconnects.",
            "negative_guardrails": "Avoid blocking HTTP responses until full completion or letting aborted client streams keep burning upstream LLM tokens.",
            "parameters": {"transport": "http2_sse", "cancel_on_disconnect": True, "proxy_buffering": "disabled"}
        },
        "pairs_with": ["sys-ops-llm-gateway-router", "sys-top-bff-gateway", "sys-res-token-bucket-rate-limit"]
    },
    {
        "id": "sys-ops-distributed-tracing",
        "name": "分布式全链路追踪（OTel）",
        "aliases": ["OpenTelemetry Distributed Tracing", "跨服务火焰图定位"],
        "dimension": "ai-observability-ops",
        "branch": "observability-delivery",
        "entity_type": "ops_ai_pattern",
        "taxonomy_basis": "operational_pipeline",
        "taxonomy_path": ["AI 工程管线与可观测性", "可观测性与交付"],
        "summary": "在入口生成全局 `traceparent`（TraceID + SpanID）沿 HTTP、gRPC 与消息队列透传，自动拼出跨服务、缓存、SQL 与 LLM 调用的耗时瀑布图。",
        "distinguishing_features": [
            "秒级定位「究竟是哪一跳慢、哪里发生了 N+1 查询或重试放大」",
            "采用 OpenTelemetry 开放标准，一次埋点可自由切换 Jaeger/Tempo/Datadog 后端",
            "结合尾部采样（Tail Sampling）：100% 保留慢请求与报错链路，正常请求按 1% 采样省成本"
        ],
        "failure_note": "故障注入：异步消息队列消费端若忘记从 Header 还原 Trace Context，链路会在 MQ 处断成两截，丢失端到端因果视图。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "eventual_async", "ops_complexity": "medium", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Instrument all HTTP, RPC, DB, queue, and LLM boundaries with OpenTelemetry W3C TraceContext propagation and tail-based sampling that retains 100% of errors and high-latency traces.",
            "negative_guardrails": "Avoid breaking trace context across async message queues or storing 100% verbose traces at high QPS without tail sampling.",
            "parameters": {"standard": "w3c_otel", "sampling": "tail_100pct_errors", "propagation": "sync_and_async"}
        },
        "pairs_with": ["sys-top-microservices-mesh", "sys-ops-structured-log-pipeline", "sys-ops-red-golden-signals"]
    },
    {
        "id": "sys-ops-red-golden-signals",
        "name": "黄金四信号与 SLO 误差预算",
        "aliases": ["Golden Signals & SLO Error Budget", "延迟/流量/错误/饱和度"],
        "dimension": "ai-observability-ops",
        "branch": "observability-delivery",
        "entity_type": "ops_ai_pattern",
        "taxonomy_basis": "operational_pipeline",
        "taxonomy_path": ["AI 工程管线与可观测性", "可观测性与交付"],
        "summary": "以延迟（P95/P99）、流量、错误率与饱和度四大黄金信号定义服务 SLO，用「误差预算消耗速率（Burn Rate）」驱动告警与发布节奏。",
        "distinguishing_features": [
            "告别只盯均值延迟与 CPU 80% 的噪音告警，直接衡量终端用户真实可用性",
            "多窗口 Burn Rate 告警：既能分钟级捕获严重故障，也能发现缓慢恶化",
            "误差预算充裕时加速迭代发布，预算耗尽时自动冻结需求优先还稳定性债"
        ],
        "failure_note": "故障注入：只看平均延迟（Mean）会完全掩盖 P99 长尾超时灾难；把 SLO 盲目定成 99.999% 而非业务合理的 99.9% 会让研发成本呈十倍飙升。",
        "facets": {"scale_tier": "mvp_small", "consistency_model": "resilience_guard", "ops_complexity": "low", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Define service observability around the Four Golden Signals (P95/P99 Latency, Traffic, Errors, Saturation) and multi-window SLO error-budget burn-rate alerts tied to release velocity policy.",
            "negative_guardrails": "Avoid alerting on average latency or raw CPU spikes disconnected from user-facing SLO impact.",
            "parameters": {"signals": ["p99_latency", "traffic", "errors", "saturation"], "alerting": "multi_window_burn_rate"}
        },
        "pairs_with": ["sys-ops-distributed-tracing", "sys-res-blue-green-canary", "sys-top-modular-monolith"]
    },
    {
        "id": "sys-ops-structured-log-pipeline",
        "name": "结构化日志聚合与脱敏管线",
        "aliases": ["Structured Log Pipeline", "宽事件 JSON 日志流"],
        "dimension": "ai-observability-ops",
        "branch": "observability-delivery",
        "entity_type": "ops_ai_pattern",
        "taxonomy_basis": "operational_pipeline",
        "taxonomy_path": ["AI 工程管线与可观测性", "可观测性与交付"],
        "summary": "以单请求一条高基数「宽事件（Wide Event）」JSON 日志取代零散文本打印，经采集端 PII 脱敏后统一入库检索，关联 TraceID。",
        "distinguishing_features": [
            "一条宽事件携带 `trace_id / tenant_id / user_tier / latency_ms / error_code`，极大降低日志行数与存储账单",
            "原生结构化字段支持秒级按租户与错误码聚合分析，告别低效正则 grep",
            "管线层统一脱敏 Token、手机号、邮箱与银行卡号，杜绝敏感信息落盘"
        ],
        "failure_note": "故障注入：在高频循环内打 `INFO` 级别非结构化日志或把完整大对象/Prompt 原文无采样写入日志，会直接把磁盘 I/O 与日志账单打爆。",
        "facets": {"scale_tier": "mvp_small", "consistency_model": "eventual_async", "ops_complexity": "low", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Emit one canonical structured JSON Wide Event per request containing trace_id, tenant_id, route, status, and latency breakdowns, scrubbed of PII/secrets in the log collector pipeline.",
            "negative_guardrails": "Avoid logging plaintext secrets/PII, unstructured multi-line print statements inside tight loops, or unbounded payload dumps.",
            "parameters": {"format": "canonical_json_wide_event", "pii_scrubbing": "collector_pipeline", "trace_linked": True}
        },
        "pairs_with": ["sys-ops-distributed-tracing", "sys-res-dead-letter-queue", "sys-dat-lsm-append-log"]
    },
    {
        "id": "sys-ops-feature-flag-killswitch",
        "name": "运行时特性开关与急停阀",
        "aliases": ["Feature Flag & Kill Switch", "部署与发布解耦控制"],
        "dimension": "ai-observability-ops",
        "branch": "observability-delivery",
        "entity_type": "ops_ai_pattern",
        "taxonomy_basis": "operational_pipeline",
        "taxonomy_path": ["AI 工程管线与可观测性", "可观测性与交付"],
        "summary": "将「代码上线部署」与「面向用户开启功能」彻底解耦，支持按租户/比例动态放量，以及故障时 1 秒内关闭高风险路径的急停阀。",
        "distinguishing_features": [
            "无需重新构建部署即可秒级止血故障功能或切回静态降级模式",
            "SDK 本地缓存规则并定时增量拉取，开关控制面宕机时自动回退安全默认值",
            "强制为临时发布开关设置过期清理日期（TTL），防止代码中堆满僵尸 if-else"
        ],
        "failure_note": "故障注入：若把临时发布开关长期留存且互相嵌套组合，会产生指数级不可测分支爆炸（著名 Knight Capital 4.4 亿美元事故根源之一）。",
        "facets": {"scale_tier": "mvp_small", "consistency_model": "resilience_guard", "ops_complexity": "low", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Decouple deployment from feature release using locally-cached Feature Flags and operational Kill Switches with safe offline defaults and mandatory expiration dates for short-lived release flags.",
            "negative_guardrails": "Avoid remote synchronous flag lookups on every request or letting stale release flags accumulate permanently in core paths.",
            "parameters": {"evaluation": "local_in_memory_sdk", "offline_default": "safe_closed", "flag_ttl_days": 30}
        },
        "pairs_with": ["sys-res-blue-green-canary", "sys-res-graceful-degradation", "sys-top-strangler-fig"]
    },
    {
        "id": "sys-ops-chaos-fault-injection",
        "name": "混沌工程与故障演练（GameDay）",
        "aliases": ["Chaos Engineering & Fault Injection", "主动注错验证韧性"],
        "dimension": "ai-observability-ops",
        "branch": "observability-delivery",
        "entity_type": "ops_ai_pattern",
        "taxonomy_basis": "operational_pipeline",
        "taxonomy_path": ["AI 工程管线与可观测性", "可观测性与交付"],
        "summary": "在可控爆炸半径内主动向测试或生产子集注入网络延迟、丢包、节点宕机与缓存失效，提前暴露未生效的熔断、降级与监控盲区。",
        "distinguishing_features": [
            "以「稳态假设（Steady State）」为基准，设定自动化紧急中止条件（Stop Button）",
            "把「以为配好了超时和熔断」转化为「亲眼验证过真实生效」的工程确信",
            "定期 GameDay 演练同时检验值班 Runbook、告警触达与跨团队排障默契"
        ],
        "failure_note": "故障注入：在连基本可观测性、备份恢复与急停按钮都尚未建好的系统上盲目跑生产混沌测试，不是混沌工程而是「人工制造事故」。",
        "facets": {"scale_tier": "hyperscale", "consistency_model": "resilience_guard", "ops_complexity": "high", "risk_profile": "tradeoff_required"},
        "ai_invocation": {
            "prompt": "Run scoped Chaos Engineering fault-injection experiments (latency, packet loss, dependency blackhole) anchored to a measurable steady-state hypothesis and an automated kill switch.",
            "negative_guardrails": "Avoid injecting faults into production before observability, automated rollback, and minimal blast-radius scoping are verified.",
            "parameters": {"scope": "single_az_or_canary", "abort_guard": "automated_slo_stop", "cadence": "monthly_gameday"}
        },
        "pairs_with": ["sys-res-graceful-degradation", "sys-res-active-active-multi-region", "sys-ops-red-golden-signals"]
    },
    {
        "id": "sys-ops-zero-trust-mtls",
        "name": "零信任身份与双向 mTLS",
        "aliases": ["Zero-Trust & Mutual TLS", "永不信任始终校验"],
        "dimension": "ai-observability-ops",
        "branch": "observability-delivery",
        "entity_type": "ops_ai_pattern",
        "taxonomy_basis": "operational_pipeline",
        "taxonomy_path": ["AI 工程管线与可观测性", "可观测性与交付"],
        "summary": "摒弃「内网即安全」的传统边界假设，要求每次服务间调用都携带短生命周期加密工作负载身份（SPIFFE/mTLS）并按最小权限鉴权。",
        "distinguishing_features": [
            "双向 mTLS 加密内网全流量，自动每小时轮换短命证书消除长效静态密钥泄露",
            "细粒度服务间授权策略（如订单服务只能调支付服务，无权直连用户敏感表）",
            "即使单个边缘容器被攻破，攻击者也无法在内网横向移动"
        ],
        "failure_note": "故障注入：若证书自动轮换控制面失效且未监控证书到期预警，到期瞬间会引发全集群服务间握手失败的雪崩级中断。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "resilience_guard", "ops_complexity": "high", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Enforce Zero-Trust service-to-service security using SPIFFE/mTLS with automated short-lived certificate rotation and least-privilege identity-based authorization policies.",
            "negative_guardrails": "Avoid relying solely on VPC IP allowlists or long-lived static shared API secrets across internal microservices.",
            "parameters": {"identity": "spiffe_mtls", "cert_ttl_hours": 24, "policy": "least_privilege"}
        },
        "pairs_with": ["sys-top-sidecar-ambassador", "sys-top-multi-tenant-silo", "sys-ops-agent-tool-sandbox"]
    },
    {
        "id": "sys-ops-finops-token-quota",
        "name": "租户配额与算力 FinOps 计量",
        "aliases": ["Tenant Quota & Token FinOps", "实时额度熔断与归因"],
        "dimension": "ai-observability-ops",
        "branch": "observability-delivery",
        "entity_type": "ops_ai_pattern",
        "taxonomy_basis": "operational_pipeline",
        "taxonomy_path": ["AI 工程管线与可观测性", "可观测性与交付"],
        "summary": "在网关与推理层实时采集每租户的 Token、GPU 秒数与存储消耗，写入计量账本并执行软告警与硬额度熔断，守住 AI 产品毛利底线。",
        "distinguishing_features": [
            "请求前预扣（Reserve）+ 完成后按实际用量结算（Reconcile），防止并发超额透支",
            "支持按租户/功能/模型维度精细归因单位经济成本（Cost per Active User）",
            "异常刷量或死循环 Agent 触达日预算阈值即刻自动限速或降级小模型"
        ],
        "failure_note": "故障注入：若仅靠次日离线账单统计成本，一个被攻破的 API Key 或失控循环脚本一夜之间就能烧光数万美元大模型额度。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "strong_sync", "ops_complexity": "medium", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Implement real-time Tenant Quota & Token FinOps metering using pre-request credit reservation, post-response token reconciliation, cost attribution tags, and hard daily spend circuit breakers.",
            "negative_guardrails": "Avoid relying solely on next-day cloud billing alerts to detect runaway LLM token consumption or tenant abuse.",
            "parameters": {"accounting": "reserve_and_reconcile", "hard_cap": "enforced_realtime", "attribution": "tenant_feature_model"}
        },
        "pairs_with": ["sys-ops-llm-gateway-router", "sys-res-token-bucket-rate-limit", "sys-top-multi-tenant-silo"]
    },

    # =========================================================
    # DIM 5: architecture-antipatterns (12)
    # =========================================================
    {
        "id": "sys-trp-distributed-monolith",
        "name": "分布式单体陷阱",
        "aliases": ["Distributed Monolith", "微服务壳+单体强耦合"],
        "dimension": "architecture-antipatterns",
        "branch": "structural-rot",
        "entity_type": "architecture_antipattern",
        "taxonomy_basis": "failure_antipattern",
        "taxonomy_path": ["架构反模式与故障排雷", "结构腐化与耦合"],
        "summary": "表面拆成了十几个微服务，但彼此紧密同步依赖、共享数据模型且必须「全员锁步一起发版」，同时承受单体的耦合与分布式的网络税。",
        "distinguishing_features": [
            "改一个字段要同时提 5 个仓库 PR 并按固定顺序依次上线",
            "任何单个小服务重启都会导致整条核心链路不可用",
            "正确替代方案：合并回「模块化单体」，或彻底按领域解耦异步事件与私有库"
        ],
        "failure_note": "反模式排雷：最昂贵的架构失败形态——没有任何独立部署收益，却凭空多出跨进程序列化、网络超时与分布式排障成本。",
        "facets": {"scale_tier": "anti_pattern", "consistency_model": "hazard_mode", "ops_complexity": "high", "risk_profile": "red_flag"},
        "ai_invocation": {
            "prompt": "Audit the architecture to eliminate Distributed Monolith symptoms (lockstep deployments, cyclic sync RPCs, shared domain models) by either consolidating into a Modular Monolith or enforcing async event contracts.",
            "negative_guardrails": "Never split code into separate network services that still require coordinated lockstep deployments.",
            "parameters": {"antipattern": True, "remediation": "modular_monolith_or_async_boundary"}
        },
        "pairs_with": ["sys-top-modular-monolith", "sys-top-microservices-mesh", "sys-dat-transactional-outbox"]
    },
    {
        "id": "sys-trp-shared-database-coupling",
        "name": "多服务直连共享数据库",
        "aliases": ["Shared Database Anti-Pattern", "隐蔽跨服务表耦合"],
        "dimension": "architecture-antipatterns",
        "branch": "structural-rot",
        "entity_type": "architecture_antipattern",
        "taxonomy_basis": "failure_antipattern",
        "taxonomy_path": ["架构反模式与故障排雷", "结构腐化与耦合"],
        "summary": "多个独立微服务直接读写同一张数据库核心表，导致表结构变更牵一发而动全身、锁表争抢失控且数据所有权无人负责。",
        "distinguishing_features": [
            "A 服务改一个列名或索引，无声无息把 B/C 服务的线上查询全打挂",
            "后台报表服务的慢查询直接锁死核心交易写入连接池",
            "正确替代方案：强制一库一主权（API/Outbox 事件读取）或独立只读投影视图"
        ],
        "failure_note": "反模式排雷：把数据库当成隐式 IPC 集成总线会让整个系统陷入「谁都不敢改表结构」的演进僵化，且单库故障导致全服务团灭。",
        "facets": {"scale_tier": "anti_pattern", "consistency_model": "hazard_mode", "ops_complexity": "medium", "risk_profile": "red_flag"},
        "ai_invocation": {
            "prompt": "Eliminate Shared Database anti-patterns by assigning single-service write ownership per table/schema and exposing cross-domain data strictly via APIs, Transactional Outbox events, or read replicas.",
            "negative_guardrails": "Never let multiple independently deployed services mutate the same underlying database tables directly.",
            "parameters": {"antipattern": True, "remediation": "single_owner_plus_outbox"}
        },
        "pairs_with": ["sys-top-microservices-mesh", "sys-dat-transactional-outbox", "sys-dat-cqrs-projection"]
    },
    {
        "id": "sys-trp-retry-storm",
        "name": "无抖动重试风暴（惊群效应）",
        "aliases": ["Retry Storm / Thundering Herd", "同步重试自杀式放大"],
        "dimension": "architecture-antipatterns",
        "branch": "runtime-cascade",
        "entity_type": "architecture_antipattern",
        "taxonomy_basis": "failure_antipattern",
        "taxonomy_path": ["架构反模式与故障排雷", "运行时雪崩与热点"],
        "summary": "下游刚出现短暂抖动，成千上万客户端与多层中间服务按固定间隔立刻同步重试，瞬间把 1x 流量放大为 10x–80x 彻底压死正在恢复的后端。",
        "distinguishing_features": [
            "即使原始故障已经消失，系统也会被自身持续的同步重试波峰死死按在地上起不来",
            "多层微服务叠加重试会导致指数级流量爆炸（Metastable Failure 亚稳态崩溃）",
            "正确替代方案：指数退避 + 随机抖动（Full Jitter）+ 熔断器 + 全局 Retry Budget"
        ],
        "failure_note": "反模式排雷：最经典的「救命逻辑变成致命毒药」事故；绝不可在每一层调用栈都开启无上限固定间隔重试。",
        "facets": {"scale_tier": "anti_pattern", "consistency_model": "hazard_mode", "ops_complexity": "low", "risk_profile": "red_flag"},
        "ai_invocation": {
            "prompt": "Prevent Retry Storms by replacing fixed-interval multi-hop retries with single-layer Exponential Backoff + Full Jitter, a strict <=10% retry budget, and upstream Circuit Breakers.",
            "negative_guardrails": "Never configure unjittered immediate retries or stack retries across every layer of a microservice call graph.",
            "parameters": {"antipattern": True, "remediation": "exp_backoff_jitter_plus_breaker"}
        },
        "pairs_with": ["sys-res-exponential-backoff-jitter", "sys-res-circuit-breaker", "sys-res-token-bucket-rate-limit"]
    },
    {
        "id": "sys-trp-cache-stampede",
        "name": "缓存击穿与雪崩（狗群效应）",
        "aliases": ["Cache Stampede / Dogpile", "热键失效瞬间打爆数据库"],
        "dimension": "architecture-antipatterns",
        "branch": "runtime-cascade",
        "entity_type": "architecture_antipattern",
        "taxonomy_basis": "failure_antipattern",
        "taxonomy_path": ["架构反模式与故障排雷", "运行时雪崩与热点"],
        "summary": "某个极高并发热点缓存键到期（或整批缓存采用相同 TTL 同时失效），数千并发请求瞬间穿透缓存同时涌向数据库执行同一条重查询。",
        "distinguishing_features": [
            "平时 DB CPU 仅 15%，热键过期 1 秒内 DB CPU 飙至 100% 且连接池耗尽",
            "重查超时又触发上游重试，形成「缓存空 → DB 死 → 永无法回填缓存」死循环",
            "正确替代方案：Singleflight 请求合并 + 随机 TTL 抖动 + 逻辑过期异步刷新"
        ],
        "failure_note": "反模式排雷：热点首页、大促商品详情与配置中心最易中招；所有批量预热缓存必须加 ±15% 随机 TTL 抖动。",
        "facets": {"scale_tier": "anti_pattern", "consistency_model": "hazard_mode", "ops_complexity": "low", "risk_profile": "red_flag"},
        "ai_invocation": {
            "prompt": "Eliminate Cache Stampede / Dogpile risk by adding randomized TTL jitter, singleflight request coalescing for hot-key misses, and stale-while-revalidate background refreshes.",
            "negative_guardrails": "Never assign identical expiration timestamps to bulk-loaded cache keys or allow unbounded concurrent DB fallbacks on a single missing key.",
            "parameters": {"antipattern": True, "remediation": "singleflight_plus_ttl_jitter"}
        },
        "pairs_with": ["sys-dat-cache-aside", "sys-res-graceful-degradation", "sys-top-edge-cdn-compute"]
    },
    {
        "id": "sys-trp-sync-chain-cascade",
        "name": "长同步调用链级联雪崩",
        "aliases": ["Long Synchronous Call Chain", "多跳串行可用性连乘崩塌"],
        "dimension": "architecture-antipatterns",
        "branch": "runtime-cascade",
        "entity_type": "architecture_antipattern",
        "taxonomy_basis": "failure_antipattern",
        "taxonomy_path": ["架构反模式与故障排雷", "运行时雪崩与热点"],
        "summary": "一次用户请求需要同步串行穿透 A→B→C→D→E 五层以上服务；根据概率连乘效应，哪怕每层可用性 99.9%，10 层串行可用性暴跌至 99.0%。",
        "distinguishing_features": [
            "端到端延迟等于所有串行环节 P99 之和，极易触发超时雪崩",
            "最末端一个非关键推荐/积分服务抖动就能把最前端下单接口整条拖死",
            "正确替代方案：异步事件解耦非核心步骤、并行扇出 + 舱壁隔离与静态降级"
        ],
        "failure_note": "反模式排雷：可用性连乘公式 $A_{total} = A^N$ 是分布式物理铁律；同步核心链路深度应严格控制在 ≤3 跳。",
        "facets": {"scale_tier": "anti_pattern", "consistency_model": "hazard_mode", "ops_complexity": "medium", "risk_profile": "red_flag"},
        "ai_invocation": {
            "prompt": "Break Long Synchronous Call Chains (>3 hops) by converting non-blocking side effects to async Outbox events, parallelizing independent reads, and wrapping optional calls with circuit breakers.",
            "negative_guardrails": "Never chain >3 synchronous blocking RPC hops in a user-facing request path.",
            "parameters": {"antipattern": True, "remediation": "async_decouple_and_parallel_fanout"}
        },
        "pairs_with": ["sys-dat-transactional-outbox", "sys-res-bulkhead-isolation", "sys-top-bff-gateway"]
    },
    {
        "id": "sys-trp-dual-write-inconsistency",
        "name": "跨库/库+MQ 无保护双写",
        "aliases": ["Unsafe Dual-Write", "部分成功静默数据漂移"],
        "dimension": "architecture-antipatterns",
        "branch": "runtime-cascade",
        "entity_type": "architecture_antipattern",
        "taxonomy_basis": "failure_antipattern",
        "taxonomy_path": ["架构反模式与故障排雷", "运行时雪崩与热点"],
        "summary": "应用代码顺序执行「写数据库」再「发 Kafka / 写 ES / 写另一个库」，只要两步之间发生进程崩溃或网络抖动，两边数据便永久静默不一致。",
        "distinguishing_features": [
            "平时测试 99.9% 看似正常，上线后每周悄然产生几十笔「库里有、搜索/下游没有」的幽灵账",
            "两个并发写请求以相反顺序到达库与缓存/索引，还会造成永久乱序覆盖",
            "正确替代方案：采用「事务性发件箱（Transactional Outbox + CDC）」单点写入、下游衍生"
        ],
        "failure_note": "反模式排雷：在分布式系统中，没有任何应用层 `try/catch` 能保证跨越两个无共享事务资源的双写原子性。",
        "facets": {"scale_tier": "anti_pattern", "consistency_model": "hazard_mode", "ops_complexity": "low", "risk_profile": "red_flag"},
        "ai_invocation": {
            "prompt": "Replace Unsafe Dual-Writes (DB + MQ/ES in application code) with single-source-of-truth local ACID commits plus Transactional Outbox / CDC streaming to downstream stores.",
            "negative_guardrails": "Never perform unprotected dual writes to a database and a message broker or search index from application request handlers.",
            "parameters": {"antipattern": True, "remediation": "transactional_outbox_cdc"}
        },
        "pairs_with": ["sys-dat-transactional-outbox", "sys-dat-cqrs-projection", "sys-dat-two-phase-commit"]
    },
    {
        "id": "sys-trp-hot-partition-skew",
        "name": "分片热点倾斜（名人效应）",
        "aliases": ["Hot Partition / Key Skew", "单分片打爆整体闲置"],
        "dimension": "architecture-antipatterns",
        "branch": "runtime-cascade",
        "entity_type": "architecture_antipattern",
        "taxonomy_basis": "failure_antipattern",
        "taxonomy_path": ["架构反模式与故障排雷", "运行时雪崩与热点"],
        "summary": "集群明明扩了 32 个分片，但 90% 流量全砸在某一个超级大 V、默认租户或当前日期分片上，导致单节点 CPU 100% 宕机而其余 31 个节点全闲置。",
        "distinguishing_features": [
            "集群平均负载仅 12%，但监控 P99 延迟爆表、单分片频繁 OOM 驱逐",
            "盲目继续加机器扩容完全无效，因为热点 Key 依然哈希到同一节点",
            "正确替代方案：热点 Key 加盐拆分（Key Salting）、多级本地缓存与高基数复合分片键"
        ],
        "failure_note": "反模式排雷：大促秒杀、头部网红直播间与按 `created_date` 分区的时序表是热点倾斜的重灾区。",
        "facets": {"scale_tier": "anti_pattern", "consistency_model": "hazard_mode", "ops_complexity": "medium", "risk_profile": "red_flag"},
        "ai_invocation": {
            "prompt": "Mitigate Hot Partition / Key Skew by choosing high-cardinality composite shard keys, salting known celebrity keys across N sub-partitions, and absorbing hot reads in local/edge caches.",
            "negative_guardrails": "Never partition high-write tables solely by current date/status or ignore per-shard P99 saturation metrics.",
            "parameters": {"antipattern": True, "remediation": "high_cardinality_key_plus_salting"}
        },
        "pairs_with": ["sys-dat-sharding-consistent-hash", "sys-dat-cache-aside", "sys-top-cell-based-arch"]
    },
    {
        "id": "sys-trp-n-plus-one-query",
        "name": "N+1 循环查询放大",
        "aliases": ["N+1 Query Amplification", "ORM 懒加载百倍往返"],
        "dimension": "architecture-antipatterns",
        "branch": "runtime-cascade",
        "entity_type": "architecture_antipattern",
        "taxonomy_basis": "failure_antipattern",
        "taxonomy_path": ["架构反模式与故障排雷", "运行时雪崩与热点"],
        "summary": "先查出 100 条主记录，再在循环里逐条发 100 次 SQL/RPC 查关联详情，把 1 次 5ms 查询硬生生放大成 101 次网络往返拖垮数据库。",
        "distinguishing_features": [
            "本地开发库只有 5 条假数据时丝滑流畅，上线 500 条真实数据瞬间超时",
            "常见于 ORM 默认懒加载（Lazy Loading）与未配 DataLoader 的 GraphQL 解析器",
            "正确替代方案：显式批量 `IN (...)` 预加载、JOIN 投影或请求级 DataLoader 批合并"
        ],
        "failure_note": "反模式排雷：在 CI 测试中开启 SQL 查询次数断言（Max Queries per Endpoint）和分布式链路火焰图可第一时间抓出 N+1。",
        "facets": {"scale_tier": "anti_pattern", "consistency_model": "hazard_mode", "ops_complexity": "low", "risk_profile": "red_flag"},
        "ai_invocation": {
            "prompt": "Eliminate N+1 Query Amplification by replacing lazy loop queries with eager batch loading (IN queries / JOINs) or per-request DataLoader batching, enforced by query-count assertions in tests.",
            "negative_guardrails": "Never execute database or RPC queries inside a per-item loop over collection results.",
            "parameters": {"antipattern": True, "remediation": "eager_batch_or_dataloader"}
        },
        "pairs_with": ["sys-ops-distributed-tracing", "sys-dat-materialized-view", "sys-dat-cache-aside"]
    },
    {
        "id": "sys-trp-unbounded-queue-oom",
        "name": "无界队列与内存溢出崩溃",
        "aliases": ["Unbounded Queue / OOM Crash", "缺少背压撑爆堆内存"],
        "dimension": "architecture-antipatterns",
        "branch": "runtime-cascade",
        "entity_type": "architecture_antipattern",
        "taxonomy_basis": "failure_antipattern",
        "taxonomy_path": ["架构反模式与故障排雷", "运行时雪崩与热点"],
        "summary": "服务内部使用无上限长度的内存队列/线程池缓冲请求，下游变慢时上游源源不断涌入堆积，最终触发 GC 停顿与 OOM Killer 强杀进程并丢光在途任务。",
        "distinguishing_features": [
            "表面看入口没有报错，实则内存曲线单调飙升直至容器反复 CrashLoopBackOff",
            "重启后所有积压在内存中的未处理任务瞬间灰飞烟灭",
            "正确替代方案：所有内存队列必须设为有界（Bounded）+ 满队快速拒绝或持久化外部 MQ + 过载丢弃"
        ],
        "failure_note": "反模式排雷：Java `LinkedBlockingQueue()` 默认无界、Go 无限制 `go handle()` 协程风暴是生产 OOM 崩溃头号元凶。",
        "facets": {"scale_tier": "anti_pattern", "consistency_model": "hazard_mode", "ops_complexity": "low", "risk_profile": "red_flag"},
        "ai_invocation": {
            "prompt": "Replace all unbounded in-memory queues and goroutine/thread pools with strictly bounded capacities that propagate backpressure or shed load cleanly, offloading durable buffering to external queues.",
            "negative_guardrails": "Never instantiate unbounded in-memory work queues or spawn uncapped concurrent worker routines per incoming request.",
            "parameters": {"antipattern": True, "remediation": "bounded_queue_plus_load_shedding"}
        },
        "pairs_with": ["sys-res-load-shedding-priority", "sys-res-queue-load-leveling", "sys-res-bulkhead-isolation"]
    },
    {
        "id": "sys-trp-premature-microservices",
        "name": "小团队过早微服务化",
        "aliases": ["Premature Microservices", "简历驱动过度架构"],
        "dimension": "architecture-antipatterns",
        "branch": "structural-rot",
        "entity_type": "architecture_antipattern",
        "taxonomy_basis": "failure_antipattern",
        "taxonomy_path": ["架构反模式与故障排雷", "结构腐化与耦合"],
        "summary": "5 人初创团队在业务边界尚未验证前就拆分 15 个微服务 + K8s + Service Mesh，把 80% 研发时间消耗在 CI/CD、契约同步与跨服务联调上。",
        "distinguishing_features": [
            "服务数量超过工程师人数，本地启动完整开发环境需要 32GB 内存与半小时",
            "业务模型还在每周剧变，跨服务重构边界成本高出单体 10 倍",
            "正确替代方案：先建「模块化单体」，等团队 >30 人或出现真实独立扩容瓶颈再按绞杀者模式拆分"
        ],
        "failure_note": "反模式排雷：微服务是组织规模扩展的解法而非免费的性能魔法；在 PMF 验证期搞重分布式等于主动给迭代绑上沙袋。",
        "facets": {"scale_tier": "anti_pattern", "consistency_model": "hazard_mode", "ops_complexity": "high", "risk_profile": "red_flag"},
        "ai_invocation": {
            "prompt": "Avoid Premature Microservices for small teams (<25 engineers): start with a well-structured Modular Monolith and extract standalone services only when independent scaling or team autonomy bottlenecks are proven.",
            "negative_guardrails": "Never adopt microservices and service meshes before domain boundaries stabilize and dedicated ops capacity exists.",
            "parameters": {"antipattern": True, "remediation": "start_with_modular_monolith"}
        },
        "pairs_with": ["sys-top-modular-monolith", "sys-top-strangler-fig", "sys-top-hexagonal-ports"]
    },
    {
        "id": "sys-trp-missing-timeout-hang",
        "name": "缺失超时导致线程池耗尽",
        "aliases": ["Missing Timeout / Thread Exhaustion", "无限挂起拖死全站"],
        "dimension": "architecture-antipatterns",
        "branch": "runtime-cascade",
        "entity_type": "architecture_antipattern",
        "taxonomy_basis": "failure_antipattern",
        "taxonomy_path": ["架构反模式与故障排雷", "运行时雪崩与热点"],
        "summary": "HTTP/DB/LLM 客户端使用默认「永不超时」配置；当下游发生 TCP 半开黑洞静默丢包时，所有工作线程永久卡死等待，整个服务假死不可用。",
        "distinguishing_features": [
            "CPU 几乎为 0%，但所有新请求全部卡在入口等待空闲线程直至网关 504",
            "单个冷门第三方 Webhook 接口挂起就能拖垮核心主进程",
            "正确替代方案：全链路显式设置 Connect/Read/Total 三级超时 + 截止时间传播（Deadline Propagation）+ 熔断"
        ],
        "failure_note": "反模式排雷：永远不要信任语言标准库 HTTP 客户端的默认超时（Python `requests`、Go `http.DefaultClient` 默认均无超时！）。",
        "facets": {"scale_tier": "anti_pattern", "consistency_model": "hazard_mode", "ops_complexity": "low", "risk_profile": "red_flag"},
        "ai_invocation": {
            "prompt": "Mandate explicit connect, read, and end-to-end deadline timeouts on every outbound HTTP, DB, cache, and LLM client, paired with bulkhead pools and circuit breakers.",
            "negative_guardrails": "Never use default HTTP/RPC clients with infinite timeouts or omit deadline propagation across hops.",
            "parameters": {"antipattern": True, "remediation": "explicit_connect_read_deadline_timeouts"}
        },
        "pairs_with": ["sys-res-circuit-breaker", "sys-res-bulkhead-isolation", "sys-ops-streaming-sse-backpressure"]
    },
    {
        "id": "sys-trp-silent-prompt-drift",
        "name": "无版本评测的 Prompt 静默退化",
        "aliases": ["Silent Prompt / Model Drift", "凭感觉改提示词引发回归"],
        "dimension": "architecture-antipatterns",
        "branch": "runtime-cascade",
        "entity_type": "architecture_antipattern",
        "taxonomy_basis": "failure_antipattern",
        "taxonomy_path": ["架构反模式与故障排雷", "运行时雪崩与热点"],
        "summary": "直接在生产后台修改 Prompt 或被模型厂商静默升级权重，却没有自动化评测集与输出 Schema 校验，导致格式崩坏、幻觉飙升数周才被用户投诉发现。",
        "distinguishing_features": [
            "为了修 1 个 Case 改了两句提示词，结果悄悄打坏了另外 30% 既有场景",
            "绑定可变别名（如 `latest`）导致模型底层行为未经测试突然飘移",
            "正确替代方案：锁定模型快照版本 + Prompt 版本化进 Git + CI 黄金评测集门禁 + 线上异步抽检"
        ],
        "failure_note": "反模式排雷：AI 系统的「编译错误」不会在构建时报错，只会以自然语言幻觉静默上线；没有 Eval Harness 就是在盲飞。",
        "facets": {"scale_tier": "anti_pattern", "consistency_model": "hazard_mode", "ops_complexity": "low", "risk_profile": "red_flag"},
        "ai_invocation": {
            "prompt": "Prevent Silent Prompt & Model Drift by pinning immutable model snapshot versions, versioning prompts in Git, validating structured outputs against JSON schemas, and gating releases with an automated Eval Harness.",
            "negative_guardrails": "Never point production AI pipelines to floating 'latest' model aliases or edit prompts live without automated regression evals.",
            "parameters": {"antipattern": True, "remediation": "pinned_versions_plus_eval_harness"}
        },
        "pairs_with": ["sys-ops-async-eval-harness", "sys-ops-llm-gateway-router", "sys-ops-feature-flag-killswitch"]
    },
]

# 75 symmetric contrast pairs covering ALL 60 items with >= 2 contrasts each
CONTRAST_PAIRS = [
    # Topology contrasts
    ("sys-top-modular-monolith", "sys-top-microservices-mesh", "单体零网络延迟边界 vs 多进程独立部署网格", "部署单元与运维税"),
    ("sys-top-modular-monolith", "sys-trp-premature-microservices", "先建强边界单体 vs 团队过小过早拆微服务", "演进时机与认知负荷"),
    ("sys-top-modular-monolith", "sys-trp-distributed-monolith", "诚实的单进程模块化 vs 披着微服务壳的强耦合", "部署独立性"),
    ("sys-top-microservices-mesh", "sys-top-cell-based-arch", "按业务域纵向切分 vs 按租户整栈细胞隔离", "故障爆炸半径控制"),
    ("sys-top-microservices-mesh", "sys-trp-distributed-monolith", "真正松耦合自治服务 vs 锁步发版分布式单体", "独立发版能力"),
    ("sys-top-bff-gateway", "sys-top-edge-cdn-compute", "中心多端聚合裁剪网关 vs 全球边缘节点下沉计算", "物理距离与回源合并"),
    ("sys-top-bff-gateway", "sys-trp-sync-chain-cascade", "可控并行扇出聚合 vs 失控深层串行调用链", "扇出深度与延迟"),
    ("sys-top-hexagonal-ports", "sys-top-plugin-microkernel", "内圈领域隔离外部框架 vs 极简内核托管第三方插件", "扩展方向与生态边界"),
    ("sys-top-hexagonal-ports", "sys-top-modular-monolith", "单服务内依赖倒置 vs 跨业务域垂直模块边界", "隔离维度"),
    ("sys-top-strangler-fig", "sys-res-blue-green-canary", "跨月遗留架构渐进替换 vs 单次发版渐进放量灰度", "变更时间跨度"),
    ("sys-top-strangler-fig", "sys-trp-premature-microservices", "按路径验证渐进抽离 vs 拍脑袋一次性重拆", "迁移风险控制"),
    ("sys-top-sidecar-ambassador", "sys-top-bff-gateway", "进程级本地伴生治理代理 vs 集群南北向入口聚合网关", "代理部署位置"),
    ("sys-top-sidecar-ambassador", "sys-ops-zero-trust-mtls", "基础设施代理形态 vs 零信任双向身份安全模型", "形态与安全目标"),
    ("sys-top-serverless-faas", "sys-top-edge-cdn-compute", "事件驱动按需缩容至零 vs 全球边缘低延迟常驻节点", "冷启动与触发方式"),
    ("sys-top-serverless-faas", "sys-res-queue-load-leveling", "弹性无状态执行函数 vs 持久化异步削峰缓冲队列", "执行层与缓冲层"),
    ("sys-top-edge-cdn-compute", "sys-res-active-active-multi-region", "无状态边缘缓存加速 vs 完整读写多活异地容灾", "读写状态能力"),
    ("sys-top-cell-based-arch", "sys-top-multi-tenant-silo", "同构细胞水平封顶故障 vs 按客户层级分层隔离", "隔离驱动力"),
    ("sys-top-plugin-microkernel", "sys-ops-agent-tool-sandbox", "宿主确定性插件扩展 vs 不可信 AI 工具容器隔离", "信任边界"),
    ("sys-top-local-first-sync", "sys-dat-two-phase-commit", "本地 0ms 离线 CRDT 合并 vs 中心强一致分布式锁", "CAP 权衡两极"),
    ("sys-top-local-first-sync", "sys-dat-event-sourcing", "端侧多主状态同步 vs 服务端不可变事实账本", "写入主权位置"),
    ("sys-top-multi-tenant-silo", "sys-trp-shared-database-coupling", "带 RLS/孤岛的受控租户隔离 vs 无主权多服务混连共享库", "数据隔离与权限"),

    # Data & consistency contrasts
    ("sys-dat-cache-aside", "sys-trp-cache-stampede", "带 Singleflight+抖动的安全旁路缓存 vs 热键齐失效打爆库", "高并发失效防护"),
    ("sys-dat-cache-aside", "sys-ops-semantic-cache", "精确 Key 哈希命中 vs 高维向量语义相似度命中", "匹配机制"),
    ("sys-dat-read-write-split", "sys-dat-cqrs-projection", "同构表主从物理复制 vs 异构模型读写分离投影", "数据模型复杂度"),
    ("sys-dat-read-write-split", "sys-dat-sharding-consistent-hash", "单主库扩读副本 vs 多分片水平扩写吞吐", "扩展读还是扩展写"),
    ("sys-dat-cqrs-projection", "sys-dat-materialized-view", "应用事件驱动跨库异构投影 vs 数据库/流引擎声明式物化表", "维护机制与复杂度"),
    ("sys-dat-cqrs-projection", "sys-dat-event-sourcing", "读写模型分离模式 vs 状态仅存不可变事件日志", "存储形态正交性"),
    ("sys-dat-event-sourcing", "sys-dat-lsm-append-log", "业务领域不可变事件建模 vs 存储引擎底层顺序写结构", "抽象层级"),
    ("sys-dat-transactional-outbox", "sys-trp-dual-write-inconsistency", "同事务落库+CDC 可靠投递 vs 应用层无保护跨资源双写", "故障窗口原子性"),
    ("sys-dat-transactional-outbox", "sys-dat-two-phase-commit", "单库 ACID + 异步最终一致 vs 跨库强一致两阶段锁", "吞吐与一致权衡"),
    ("sys-dat-saga-orchestration", "sys-dat-two-phase-commit", "无锁长事务+逆向补偿 vs 短锁强一致原子提交", "锁持有与隔离性"),
    ("sys-dat-saga-orchestration", "sys-dat-transactional-outbox", "多服务编排状态机 vs 单服务可靠事件发件箱", "编排范围"),
    ("sys-dat-sharding-consistent-hash", "sys-trp-hot-partition-skew", "高基数均匀分片与虚拟节点 vs 选错分片键致单节点打爆", "负载均衡性"),
    ("sys-dat-lsm-append-log", "sys-dat-read-write-split", "写优化顺序日志引擎 vs 读优化主从副本拓扑", "读写优化方向"),
    ("sys-dat-lambda-kappa-stream", "sys-dat-materialized-view", "统一流处理重放管道 vs 预计算增量聚合读表", "计算与存储职责"),
    ("sys-dat-lambda-kappa-stream", "sys-res-queue-load-leveling", "持久化可重放事件流计算 vs 瞬时削峰缓冲任务队列", "消息消费后是否保留"),
    ("sys-dat-vector-hybrid-rag", "sys-ops-semantic-cache", "多路召回重排注入上下文 vs 相似提问直接短路返回", "查知识还是跳推理"),
    ("sys-dat-vector-hybrid-rag", "sys-trp-n-plus-one-query", "批处理并行双路召回 vs 循环逐条查询放大", "检索往返效率"),
    ("sys-dat-materialized-view", "sys-trp-n-plus-one-query", "写时预聚合 O(1) 点查 vs 读时循环百次往返", "读延迟量级"),

    # Resilience & traffic contrasts
    ("sys-res-circuit-breaker", "sys-res-bulkhead-isolation", "故障后主动切断止损 vs 故障前物理分舱隔离", "事前隔离 vs 事后止损"),
    ("sys-res-circuit-breaker", "sys-trp-missing-timeout-hang", "显式超时+快速失败跳闸 vs 无超时无限挂起耗尽线程", "失败速度"),
    ("sys-res-bulkhead-isolation", "sys-res-load-shedding-priority", "静态资源分舱隔离 vs 过载时动态按优先级弃车保帅", "容量保护机制"),
    ("sys-res-token-bucket-rate-limit", "sys-res-load-shedding-priority", "按配额/租户前置限速 vs 按系统饱和度入口自适应丢弃", "触发依据"),
    ("sys-res-token-bucket-rate-limit", "sys-ops-finops-token-quota", "保护后端 QPS 速率限制 vs 保护毛利的算力额度账本", "限速 vs 限账单"),
    ("sys-res-exponential-backoff-jitter", "sys-trp-retry-storm", "带随机抖动与预算的退避 vs 固定间隔同步惊群重试", "流量波峰形态"),
    ("sys-res-exponential-backoff-jitter", "sys-res-hedged-requests", "报错后延迟再试 vs 未报错超 P95 提前竞速冗余", "错误恢复 vs 降 P99"),
    ("sys-res-load-shedding-priority", "sys-trp-unbounded-queue-oom", "逼近拐点主动拒低优请求 vs 无上限排队直至 OOM 崩溃", "过载生存策略"),
    ("sys-res-queue-load-leveling", "sys-trp-unbounded-queue-oom", "持久化外部队列+积压告警 vs 进程内无界内存队列", "缓冲边界与持久化"),
    ("sys-res-idempotency-key", "sys-dat-transactional-outbox", "入口防客户端重放去重 vs 出口防事件丢失可靠投递", "入口去重 vs 出口可靠"),
    ("sys-res-idempotency-key", "sys-res-exponential-backoff-jitter", "重试安全的服务端基石 vs 重试节奏的客户端策略", "协同前提"),
    ("sys-res-graceful-degradation", "sys-ops-feature-flag-killswitch", "故障时自动降级静态兜底 vs 人工/策略运行时一键急停", "自动兜底 vs 主动开关"),
    ("sys-res-graceful-degradation", "sys-trp-sync-chain-cascade", "非核心故障静态兜底保活 vs 末端故障连环拖死全站", "故障传播边界"),
    ("sys-res-hedged-requests", "sys-ops-llm-gateway-router", "同质副本竞速降 P99 vs 异构模型分层路由与灾备", "同构竞速 vs 异构路由"),
    ("sys-res-dead-letter-queue", "sys-res-queue-load-leveling", "毒丸异常消息旁路隔离 vs 正常突发流量削峰缓冲", "异常隔离 vs 常规缓冲"),
    ("sys-res-dead-letter-queue", "sys-trp-retry-storm", "超限即刻隔离防阻塞 vs 无限死循环重试拖垮消费", "毒丸处置"),
    ("sys-res-blue-green-canary", "sys-ops-feature-flag-killswitch", "进程版本流量比例切换 vs 同版本内代码分支动态开关", "基础设施切流 vs 逻辑开关"),
    ("sys-res-active-active-multi-region", "sys-ops-chaos-fault-injection", "跨区域双活容灾架构 vs 主动注错验证容灾真实有效", "建设容灾 vs 验证容灾"),

    # AI & Observability contrasts
    ("sys-ops-llm-gateway-router", "sys-trp-silent-prompt-drift", "统一版本路由与格式校验 vs 散落无版本调用静默漂移", "可控治理"),
    ("sys-ops-agent-tool-sandbox", "sys-ops-zero-trust-mtls", "不可信代码/工具容器隔离 vs 微服务间加密身份鉴权", "执行沙箱 vs 网络身份"),
    ("sys-ops-async-eval-harness", "sys-trp-silent-prompt-drift", "黄金测试集 CI 门禁回归 vs 凭肉眼改 Prompt 静默退化", "质量护栏"),
    ("sys-ops-async-eval-harness", "sys-ops-chaos-fault-injection", "验证 AI 语义质量不退化 vs 验证系统基础设施抗故障", "语义评测 vs 韧性演练"),
    ("sys-ops-streaming-sse-backpressure", "sys-trp-missing-timeout-hang", "逐 Token 流式+断连即取消 vs 长耗时同步干等无超时", "长耗时体验与资源释放"),
    ("sys-ops-distributed-tracing", "sys-ops-structured-log-pipeline", "跨服务耗时因果火焰图 vs 单请求高基数结构化宽事件", "拓扑耗时 vs 细节现场"),
    ("sys-ops-distributed-tracing", "sys-trp-n-plus-one-query", "全链路火焰图一眼定位慢跳 vs 盲目上线循环查询放大", "排障可见性"),
    ("sys-ops-red-golden-signals", "sys-ops-distributed-tracing", "聚合宏观指标与 SLO 告警 vs 单次请求微观调用追踪", "宏观告警 vs 微观定位"),
    ("sys-ops-structured-log-pipeline", "sys-ops-red-golden-signals", "离散事件检索与排障现场 vs 连续时序聚合指标曲线", "日志 vs 指标"),
    ("sys-ops-chaos-fault-injection", "sys-res-blue-green-canary", "主动制造可控故障检验韧性 vs 渐进放量降低发布风险", "主动压测 vs 谨慎发布"),
    ("sys-ops-zero-trust-mtls", "sys-trp-shared-database-coupling", "严格工作负载身份最小权限 vs 无鉴权多服务随意直连库", "权限边界"),
    ("sys-ops-finops-token-quota", "sys-ops-semantic-cache", "实时额度预扣与预算熔断 vs 向量命中直接省掉推理调用", "计量封顶 vs 源头降本"),

    # Extra anti-pattern pairs to guarantee every anti-pattern has >= 2 contrasts
    ("sys-trp-shared-database-coupling", "sys-trp-dual-write-inconsistency", "强耦合共用一库 vs 无保护跨库双写漂移", "耦合与一致性两极"),
    ("sys-trp-cache-stampede", "sys-trp-hot-partition-skew", "时间维度并发失效击穿 vs 空间维度单分片流量倾斜", "时间尖峰 vs 空间倾斜"),
    ("sys-trp-missing-timeout-hang", "sys-trp-unbounded-queue-oom", "线程卡死等待耗尽连接 vs 内存队列无限膨胀 OOM", "资源耗尽形态"),
    ("sys-trp-retry-storm", "sys-trp-sync-chain-cascade", "重复发包放大流量雪崩 vs 多跳串行延迟可用性崩塌", "雪崩放大机理"),
    ("sys-trp-distributed-monolith", "sys-trp-premature-microservices", "拆分失败后的耦合烂摊子 vs 业务未稳时的盲目开拆", "成因与结果"),
    ("sys-trp-hot-partition-skew", "sys-top-multi-tenant-silo", "单大租户打爆共享分片 vs 大租户独立孤岛隔离", "吵闹邻居治理"),
    ("sys-ops-streaming-sse-backpressure", "sys-res-queue-load-leveling", "实时逐 Token 流式直推 vs 异步队列离线削峰消费", "实时流 vs 异步批"),
]

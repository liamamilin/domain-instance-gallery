# -*- coding: utf-8 -*-
"""Module 11: System Architecture & Engineering Patterns — Part 1 (30 items: dims 1-2 + 6 of dim 3)."""

ITEMS_PART1 = [
    # =========================================================
    # DIM 1: topology-boundaries (12)
    # =========================================================
    {
        "id": "sys-top-modular-monolith",
        "name": "模块化单体架构",
        "aliases": ["Modular Monolith", "单进程强边界单体"],
        "dimension": "topology-boundaries",
        "branch": "monolith-modular",
        "entity_type": "topology_pattern",
        "taxonomy_basis": "structural_boundary",
        "taxonomy_path": ["拓扑边界与服务拆分", "单体与模块化"],
        "summary": "在单一部署进程内通过显式模块接口与独立 Schema 强制隔离业务域，兼顾零网络延迟调用与未来拆分弹性。",
        "distinguishing_features": [
            "单进程部署与原子发布，跨模块调用走进程内接口而非 RPC",
            "按领域垂直切分代码包与数据库表前缀/Schema，禁止跨模块直查内部表",
            "30 人以下团队交付效率最高，保留随时按边界拆出微服务的退路"
        ],
        "failure_note": "故障注入：若缺乏架构守护测试（ArchUnit/Lint）阻止跨模块偷读内部表，6 个月内会退化为「大泥球单体」；高并发下单一进程也无法独立为热点模块水平扩容。",
        "facets": {"scale_tier": "mvp_small", "consistency_model": "strong_sync", "ops_complexity": "low", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Design a Modular Monolith architecture with strict in-process domain module boundaries, explicit public service interfaces, isolated database schemas per module, and automated boundary lint rules preventing cross-module table joins.",
            "negative_guardrails": "Avoid premature microservices, shared mutable global state across modules, or undocumented cross-module SQL joins.",
            "parameters": {"deploy_units": 1, "inter_module_rpc": "in-process", "schema_isolation": "strict"}
        },
        "pairs_with": ["sys-dat-cache-aside", "sys-res-token-bucket-rate-limit", "sys-ops-red-golden-signals"]
    },
    {
        "id": "sys-top-microservices-mesh",
        "name": "微服务与服务网格",
        "aliases": ["Microservices & Service Mesh", "独立部署服务群"],
        "dimension": "topology-boundaries",
        "branch": "distributed-services",
        "entity_type": "topology_pattern",
        "taxonomy_basis": "structural_boundary",
        "taxonomy_path": ["拓扑边界与服务拆分", "分布式与边界拆分"],
        "summary": "将大型系统按业务限界上下文拆分为独立进程与独立数据库，并通过 Sidecar 服务网格统一治理流量、加密与观测。",
        "distinguishing_features": [
            "每个服务拥有独立代码库、发布流水线与私有数据存储（Database per Service）",
            "服务间通信经由 Envoy 等数据面代理完成 mTLS、重试、熔断与追踪",
            "支持异构技术栈与按热点服务独立弹性伸缩"
        ],
        "failure_note": "故障注入：网络分区与级联超时成为常态；若团队人数不足 30 人或缺少平台 SRE，维护网格控制面与分布式事务的认知税会拖垮业务迭代。",
        "facets": {"scale_tier": "hyperscale", "consistency_model": "eventual_async", "ops_complexity": "high", "risk_profile": "tradeoff_required"},
        "ai_invocation": {
            "prompt": "Architect a Microservices topology with strict database-per-service ownership, asynchronous domain events for cross-service workflows, and a Service Mesh data plane handling mTLS, retries, circuit breaking, and distributed tracing.",
            "negative_guardrails": "Avoid shared databases across services, deep synchronous RPC call chains (>3 hops), or adopting a service mesh for small teams.",
            "parameters": {"db_ownership": "per_service", "mesh_proxy": "sidecar_mtls", "max_sync_hops": 3}
        },
        "pairs_with": ["sys-dat-transactional-outbox", "sys-res-circuit-breaker", "sys-ops-distributed-tracing"]
    },
    {
        "id": "sys-top-bff-gateway",
        "name": "BFF 与聚合 API 网关",
        "aliases": ["Backend for Frontend (BFF)", "多端聚合网关"],
        "dimension": "topology-boundaries",
        "branch": "distributed-services",
        "entity_type": "topology_pattern",
        "taxonomy_basis": "structural_boundary",
        "taxonomy_path": ["拓扑边界与服务拆分", "分布式与边界拆分"],
        "summary": "为 Web、iOS、小程序等不同终端提供专属轻量聚合层，裁剪响应字段并收口鉴权、限流与下游并发扇出。",
        "distinguishing_features": [
            "移动端只收最小必要 JSON 载荷，避免通用 API 过度拉取（Over-fetching）",
            "统一处理 OAuth/JWT 验签、CORS、版本路由与下游多服务并行聚合",
            "隔离前端频繁 UI 改版与核心领域服务的接口稳定性"
        ],
        "failure_note": "故障注入：若把复杂核心业务逻辑写进 BFF，会导致 Web/App 两套 BFF 逻辑漂移；网关本身若无超时隔离，单个慢下游会打满网关连接池。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "strong_sync", "ops_complexity": "medium", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Design a Backend-for-Frontend (BFF) aggregation layer behind an API Gateway that handles auth, rate limiting, parallel fan-out aggregation, and client-specific payload shaping for Web and Mobile clients.",
            "negative_guardrails": "Avoid embedding core domain write logic or direct database queries inside the BFF layer.",
            "parameters": {"clients": ["web", "mobile"], "fanout": "parallel_with_timeout", "auth": "jwt_edge"}
        },
        "pairs_with": ["sys-dat-cache-aside", "sys-res-token-bucket-rate-limit", "sys-ops-zero-trust-mtls"]
    },
    {
        "id": "sys-top-hexagonal-ports",
        "name": "六边形端口与适配器",
        "aliases": ["Hexagonal Architecture", "Ports & Adapters / Clean Arch"],
        "dimension": "topology-boundaries",
        "branch": "monolith-modular",
        "entity_type": "topology_pattern",
        "taxonomy_basis": "structural_boundary",
        "taxonomy_path": ["拓扑边界与服务拆分", "单体与模块化"],
        "summary": "将核心业务领域置于内圈且零外部框架依赖，所有 HTTP、数据库、队列与 LLM API 均通过端口接口由外圈适配器注入。",
        "distinguishing_features": [
            "依赖方向严格由外向内，核心领域逻辑可脱离数据库与网络毫秒级单测",
            "切换数据库（Postgres→SQLite）或模型供应商只需替换适配器实现",
            "天然防御 ORM 注解与第三方 SDK 污染核心业务规则"
        ],
        "failure_note": "故障注入：在简单 CRUD 服务中强行套用多层 DTO 映射与抽象接口，会产生大量样板代码与跳转噪音，得不偿失。",
        "facets": {"scale_tier": "mvp_small", "consistency_model": "strong_sync", "ops_complexity": "low", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Structure the application using Hexagonal Architecture (Ports and Adapters): keep pure domain entities and use cases at the core with zero framework imports, and inject HTTP, SQL, queue, and external API adapters via explicit interfaces.",
            "negative_guardrails": "Avoid leaking ORM models into domain logic or over-abstracting trivial read-only CRUD endpoints.",
            "parameters": {"dependency_rule": "inward_only", "core_external_deps": 0, "test_speed": "in_memory_ms"}
        },
        "pairs_with": ["sys-top-modular-monolith", "sys-ops-async-eval-harness", "sys-res-idempotency-key"]
    },
    {
        "id": "sys-top-strangler-fig",
        "name": "绞杀者渐进迁移模式",
        "aliases": ["Strangler Fig Pattern", "遗留系统无痛替换"],
        "dimension": "topology-boundaries",
        "branch": "distributed-services",
        "entity_type": "topology_pattern",
        "taxonomy_basis": "structural_boundary",
        "taxonomy_path": ["拓扑边界与服务拆分", "分布式与边界拆分"],
        "summary": "在遗留系统前方架设流量路由代理，按业务路径逐块把请求切向新服务，逐步替换旧系统直至安全下线。",
        "distinguishing_features": [
            "拒绝高风险「推倒重来 Big Bang 重写」，每条路径可独立灰度与秒级回滚",
            "新旧系统共存期间通过反腐层（ACL）与双写/CDC 校验数据一致性",
            "支持按 URL 前缀、租户白名单或百分比渐进切流"
        ],
        "failure_note": "故障注入：若迁移到一半停滞，系统会永久背负「两套架构 + 同步桥接」的双重运维债务；切流前必须做影子流量比对（Shadow Diff）。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "eventual_async", "ops_complexity": "medium", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Plan a Strangler Fig migration using an edge routing facade to incrementally shift traffic path-by-path from a legacy monolith to new services, backed by an Anti-Corruption Layer and shadow traffic parity checks.",
            "negative_guardrails": "Avoid big-bang cutovers without instant route rollback or leaving half-migrated dual paths permanently unretired.",
            "parameters": {"routing_granularity": "path_and_tenant", "verification": "shadow_diff", "rollback": "instant_route_flip"}
        },
        "pairs_with": ["sys-res-blue-green-canary", "sys-dat-transactional-outbox", "sys-ops-feature-flag-killswitch"]
    },
    {
        "id": "sys-top-sidecar-ambassador",
        "name": "边车与大使代理模式",
        "aliases": ["Sidecar & Ambassador Pattern", "同 Pod 伴生代理"],
        "dimension": "topology-boundaries",
        "branch": "distributed-services",
        "entity_type": "topology_pattern",
        "taxonomy_basis": "structural_boundary",
        "taxonomy_path": ["拓扑边界与服务拆分", "分布式与边界拆分"],
        "summary": "将日志采集、mTLS 加密、服务发现与连接池等横切能力下沉到与主容器同生命周期的本地伴生进程，解耦多语言 SDK。",
        "distinguishing_features": [
            "主业务容器通过 localhost 极低延迟与 Sidecar 通信，无需内置复杂治理库",
            "跨 Go/Python/Rust/Java 异构服务实现统一的证书轮换与指标采集",
            "基础设施升级可独立于业务代码镜像完成"
        ],
        "failure_note": "故障注入：每个 Pod 额外增加代理内存与 CPU 开销（大规模集群下可达 10–15% 算力税），且 Sidecar 崩溃或启动竞态会阻塞主容器网络就绪。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "resilience_guard", "ops_complexity": "medium", "risk_profile": "tradeoff_required"},
        "ai_invocation": {
            "prompt": "Co-locate a lightweight Sidecar/Ambassador proxy alongside each service instance to offload mTLS, telemetry export, connection pooling, and outbound retry policies cleanly across polyglot runtimes.",
            "negative_guardrails": "Avoid putting domain business logic inside the sidecar or ignoring sidecar startup ordering and memory overhead.",
            "parameters": {"ipc": "loopback_localhost", "responsibilities": ["mtls", "telemetry", "retries"], "lifecycle": "co-scheduled"}
        },
        "pairs_with": ["sys-top-microservices-mesh", "sys-ops-zero-trust-mtls", "sys-ops-distributed-tracing"]
    },
    {
        "id": "sys-top-serverless-faas",
        "name": "无服务器事件函数编排",
        "aliases": ["Serverless / FaaS Pipeline", "按需弹缩函数流"],
        "dimension": "topology-boundaries",
        "branch": "distributed-services",
        "entity_type": "topology_pattern",
        "taxonomy_basis": "structural_boundary",
        "taxonomy_path": ["拓扑边界与服务拆分", "分布式与边界拆分"],
        "summary": "将突发异步任务（图片转码、Webhook、定时清洗）拆分为无状态事件触发函数，闲时缩容至零、峰时毫秒级并发。",
        "distinguishing_features": [
            "按实际执行毫秒数计费，零闲置服务器维护成本",
            "天然适配对象存储上传、消息队列与定时触发等事件驱动场景",
            "通过状态机（Step Functions/Workflow）编排多步失败重试"
        ],
        "failure_note": "故障注入：冷启动延迟（Cold Start）会击穿低延迟同步 API 的 P99 预算；高并发函数瞬时拉起 1000 实例时极易打爆下游关系型数据库连接数。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "eventual_async", "ops_complexity": "low", "risk_profile": "tradeoff_required"},
        "ai_invocation": {
            "prompt": "Design an event-driven Serverless FaaS pipeline triggered by object storage and message queues for bursty async workloads, with connection pooling proxy protection and bounded concurrency limits.",
            "negative_guardrails": "Avoid opening direct unpooled SQL connections per function invocation or using cold-start-prone FaaS for strict <20ms sync APIs.",
            "parameters": {"billing": "per_invocation_ms", "scale_to_zero": True, "concurrency_cap": "enforced"}
        },
        "pairs_with": ["sys-res-queue-load-leveling", "sys-res-dead-letter-queue", "sys-res-idempotency-key"]
    },
    {
        "id": "sys-top-edge-cdn-compute",
        "name": "边缘计算与 CDN 源站盾",
        "aliases": ["Edge Compute & Origin Shield", "全球边缘节点下沉"],
        "dimension": "topology-boundaries",
        "branch": "distributed-services",
        "entity_type": "topology_pattern",
        "taxonomy_basis": "structural_boundary",
        "taxonomy_path": ["拓扑边界与服务拆分", "分布式与边界拆分"],
        "summary": "将静态资源、鉴权校验、A/B 分流与轻量 SSR 下沉至离用户最近的全球边缘节点，并用 Origin Shield 合并回源请求。",
        "distinguishing_features": [
            "首字节延迟（TTFB）从 300ms+ 压缩至 20–50ms，大幅卸载中心源站带宽",
            "Origin Shield 汇聚多地边缘未命中回源，防止突发流量击穿中心集群",
            "边缘拦截恶意爬虫、WAF 规则与无效 Token，不让脏流量进入核心内网"
        ],
        "failure_note": "故障注入：边缘节点缓存失效策略（TTL/Purge）设计不当会导致用户读到陈旧权限或错乱价格；边缘运行时受限，切忌在边缘做多次跨洋回源串行查询。",
        "facets": {"scale_tier": "hyperscale", "consistency_model": "eventual_async", "ops_complexity": "medium", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Deploy an Edge Compute and CDN Origin Shield tier to handle static assets, stale-while-revalidate caching, JWT verification, and bot mitigation at global PoPs while collapsing cache-miss requests before hitting the origin.",
            "negative_guardrails": "Avoid caching personalized private responses without Vary/Cache-Control isolation or making multi-hop cross-region DB calls from edge workers.",
            "parameters": {"ttfb_target_ms": 40, "origin_shield": True, "cache_strategy": "stale-while-revalidate"}
        },
        "pairs_with": ["sys-dat-cache-aside", "sys-res-graceful-degradation", "sys-top-bff-gateway"]
    },
    {
        "id": "sys-top-cell-based-arch",
        "name": "单元化故障隔离架构",
        "aliases": ["Cell-Based Architecture", "爆炸半径封顶单元"],
        "dimension": "topology-boundaries",
        "branch": "distributed-services",
        "entity_type": "topology_pattern",
        "taxonomy_basis": "structural_boundary",
        "taxonomy_path": ["拓扑边界与服务拆分", "分布式与边界拆分"],
        "summary": "将完整应用栈与数据存储打包为多个互不共享状态的独立「细胞单元」，通过薄路由层按租户哈希分流，将单点故障爆炸半径锁死在 1/N。",
        "distinguishing_features": [
            "每个 Cell 包含独立计算、缓存与数据库，Cell 间零同步依赖",
            "最薄的 Cell Router 只做确定性哈希路由，自身极少变更且超高可用",
            "灰度发布按单 Cell 推进，最坏故障仅影响单个单元内租户"
        ],
        "failure_note": "故障注入：跨 Cell 聚合查询与全局唯一索引实现成本极高；若 Cell Router 自身发生配置污染或单点故障，仍会导致全局路由中断。",
        "facets": {"scale_tier": "hyperscale", "consistency_model": "resilience_guard", "ops_complexity": "high", "risk_profile": "tradeoff_required"},
        "ai_invocation": {
            "prompt": "Design a Cell-Based Architecture partitioning tenants across isolated full-stack cells behind a minimal stateless cell router, strictly bounding blast radius to 1/N cells with zero cross-cell synchronous calls.",
            "negative_guardrails": "Avoid shared cross-cell databases or adding complex business logic to the thin cell router.",
            "parameters": {"blast_radius": "1/N_cells", "cross_cell_sync": False, "rollout": "cell_by_cell"}
        },
        "pairs_with": ["sys-res-active-active-multi-region", "sys-res-bulkhead-isolation", "sys-res-blue-green-canary"]
    },
    {
        "id": "sys-top-plugin-microkernel",
        "name": "微内核与插件宿主架构",
        "aliases": ["Microkernel / Plugin Host", "核心+扩展生态架构"],
        "dimension": "topology-boundaries",
        "branch": "monolith-modular",
        "entity_type": "topology_pattern",
        "taxonomy_basis": "structural_boundary",
        "taxonomy_path": ["拓扑边界与服务拆分", "单体与模块化"],
        "summary": "保持极简稳定的核心引擎（生命周期、事件总线、权限沙箱），将所有行业定制与第三方集成封装为可热插拔插件。",
        "distinguishing_features": [
            "核心内核极少改动，通过稳定 Extension Point 契约向插件暴露能力",
            "典型代表如 VS Code、Obsidian、Figma 与 AI Skill 扩展体系",
            "插件可独立版本化与按需加载，不污染核心代码库"
        ],
        "failure_note": "故障注入：若插件与内核运行在同一进程且无权限/资源沙箱，单个低质量插件的内存泄漏或死循环会直接拖垮整个宿主。",
        "facets": {"scale_tier": "mvp_small", "consistency_model": "strong_sync", "ops_complexity": "medium", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Architect a Microkernel host with a minimal stable core (lifecycle, typed event bus, capability permissions) and isolated pluggable extensions communicating strictly over versioned contracts.",
            "negative_guardrails": "Avoid letting plugins mutate internal host state directly or running untrusted third-party plugins without resource/permission sandboxing.",
            "parameters": {"extension_contract": "versioned_api", "isolation": "sandboxed_worker", "hot_reload": True}
        },
        "pairs_with": ["sys-top-hexagonal-ports", "sys-ops-agent-tool-sandbox", "sys-ops-feature-flag-killswitch"]
    },
    {
        "id": "sys-top-local-first-sync",
        "name": "本地优先与 CRDT 同步引擎",
        "aliases": ["Local-First & CRDT Sync", "离线零延迟协同架构"],
        "dimension": "topology-boundaries",
        "branch": "monolith-modular",
        "entity_type": "topology_pattern",
        "taxonomy_basis": "structural_boundary",
        "taxonomy_path": ["拓扑边界与服务拆分", "单体与模块化"],
        "summary": "所有读写直接命中本地数据库（SQLite/IndexedDB）实现 0ms 响应，后台通过增量同步协议与 CRDT 无冲突合并多端离线修改。",
        "distinguishing_features": [
            "交互完全脱离网络 RTT，断网状态下依然可完整编辑与检索",
            "使用 Yjs/Automerge 或状态向量增量同步，多端并发编辑自动收敛一致",
            "极大削减云端读写算力成本，服务器退化为轻量同步中继与备份"
        ],
        "failure_note": "故障注入：历史操作日志（Tombstone）长期累积会导致本地存储膨胀；涉及强全局不变量（如余额扣款、唯一库存）的业务不可仅靠 CRDT 最终一致。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "eventual_async", "ops_complexity": "medium", "risk_profile": "tradeoff_required"},
        "ai_invocation": {
            "prompt": "Design a Local-First architecture where UI reads and writes hit a local embedded store (SQLite/IndexedDB) at 0ms latency while a background sync engine replicates deltas using CRDTs with periodic state compaction.",
            "negative_guardrails": "Avoid using CRDTs for strict global invariants like financial ledger balances, and never omit tombstone garbage collection.",
            "parameters": {"local_latency_ms": 0, "conflict_resolution": "crdt_auto_merge", "offline_capable": True}
        },
        "pairs_with": ["sys-dat-event-sourcing", "sys-top-plugin-microkernel", "sys-res-idempotency-key"]
    },
    {
        "id": "sys-top-multi-tenant-silo",
        "name": "多租户孤岛/桥接/池化模型",
        "aliases": ["Multi-Tenant Silo / Bridge / Pool", "SaaS 租户隔离光谱"],
        "dimension": "topology-boundaries",
        "branch": "distributed-services",
        "entity_type": "topology_pattern",
        "taxonomy_basis": "structural_boundary",
        "taxonomy_path": ["拓扑边界与服务拆分", "分布式与边界拆分"],
        "summary": "针对 B2B SaaS 按客户付费层级与合规要求，在共享表池化（Pool）、独立 Schema（Bridge）与独立实例孤岛（Silo）间分层隔离。",
        "distinguishing_features": [
            "免费/中小客户走 Pool 共享库 + PostgreSQL RLS 行级安全，边际成本最低",
            "大企业合规客户走 Silo 独立库/VPC，消除「吵闹邻居」与越权风险",
            "上下文全链路强制携带 `tenant_id`，禁止无租户谓词的裸查询"
        ],
        "failure_note": "故障注入：池化模型下若 ORM 忘记强制注入 `tenant_id` 或 RLS 策略失效，会酿成致命的跨租户数据泄露；单个大租户慢查询也会拖慢全库。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "strong_sync", "ops_complexity": "medium", "risk_profile": "tradeoff_required"},
        "ai_invocation": {
            "prompt": "Design a tiered Multi-Tenant SaaS architecture supporting Pooled storage with database Row-Level Security (RLS) for SMB tenants and Silo isolated instances for enterprise compliance tiers, with mandatory tenant_id context propagation.",
            "negative_guardrails": "Avoid relying solely on application-layer WHERE clauses without DB RLS enforcement, or letting one noisy tenant starve pooled resources.",
            "parameters": {"tiers": ["pool_rls", "bridge_schema", "silo_dedicated"], "tenant_isolation": "db_rls_enforced"}
        },
        "pairs_with": ["sys-res-bulkhead-isolation", "sys-ops-finops-token-quota", "sys-ops-zero-trust-mtls"]
    },

    # =========================================================
    # DIM 2: data-storage-flow (12)
    # =========================================================
    {
        "id": "sys-dat-cache-aside",
        "name": "旁路缓存模式",
        "aliases": ["Cache-Aside / Lazy Loading", "先查缓存未命中回库"],
        "dimension": "data-storage-flow",
        "branch": "read-write-scaling",
        "entity_type": "data_flow_pattern",
        "taxonomy_basis": "data_consistency",
        "taxonomy_path": ["数据流、存储与一致性", "读写扩展与缓存"],
        "summary": "读请求先查 Redis 缓存，未命中再回源数据库并回填缓存；写请求先更新数据库再删除（失效）对应缓存键。",
        "distinguishing_features": [
            "缓存只装载真实热数据，内存利用率高且缓存宕机时可自动回退数据库",
            "更新时采用「更新 DB + 删除 Cache」而非「更新 Cache」，降低并发写乱序概率",
            "配合短随机抖动 TTL 与 Singleflight 互斥锁可抵御击穿与雪崩"
        ],
        "failure_note": "故障注入：若高并发热键同时过期且无 Singleflight 合并回源，会瞬间演变为缓存击穿风暴；先删缓存再写库在并发读下易写入永久脏数据。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "eventual_async", "ops_complexity": "low", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Implement Cache-Aside with read-through fallback, update-DB-then-invalidate-cache write ordering, jittered TTLs, and singleflight request coalescing for hot keys.",
            "negative_guardrails": "Avoid updating cache before DB commit, using identical TTLs across keys, or omitting singleflight protection on hot keys.",
            "parameters": {"write_order": "update_db_then_delete_cache", "ttl_jitter": "15%", "hot_key_guard": "singleflight"}
        },
        "pairs_with": ["sys-top-modular-monolith", "sys-dat-read-write-split", "sys-res-graceful-degradation"]
    },
    {
        "id": "sys-dat-read-write-split",
        "name": "读写分离与主从复制",
        "aliases": ["Read-Write Splitting", "主库写从库读扩展"],
        "dimension": "data-storage-flow",
        "branch": "read-write-scaling",
        "entity_type": "data_flow_pattern",
        "taxonomy_basis": "data_consistency",
        "taxonomy_path": ["数据流、存储与一致性", "读写扩展与缓存"],
        "summary": "所有写入事务路由至主库（Primary），高并发只读查询水平分散至多个只读副本（Read Replicas），突破单机读瓶颈。",
        "distinguishing_features": [
            "对业务透明扩容读吞吐，适合 80/20 以上读多写少的典型互联网应用",
            "主库专注事务写入与 WAL 复制，分析型重查询路由至专用只读从库",
            "支持结合写后读会话粘滞（Read-Your-Writes）保证当前用户即时可见"
        ],
        "failure_note": "故障注入：异步主从复制存在几十毫秒至数秒的复制延迟（Replication Lag）；若用户刚下单立刻查询从库，会看到「订单不存在」的幽灵状态。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "eventual_async", "ops_complexity": "low", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Configure Read-Write Splitting routing writes to the primary DB and read queries across read replicas, with read-your-writes session pinning (primary fallback for N seconds after write) and replica lag monitoring.",
            "negative_guardrails": "Avoid routing financial balance checks or immediate post-write reads to asynchronously lagging replicas.",
            "parameters": {"read_write_ratio": "85:15", "post_write_pin_sec": 3, "lag_alert_ms": 500}
        },
        "pairs_with": ["sys-dat-cache-aside", "sys-res-load-shedding-priority", "sys-ops-red-golden-signals"]
    },
    {
        "id": "sys-dat-cqrs-projection",
        "name": "命令查询职责分离（CQRS）",
        "aliases": ["CQRS & Read Projection", "读写异构模型分离"],
        "dimension": "data-storage-flow",
        "branch": "event-consistency",
        "entity_type": "data_flow_pattern",
        "taxonomy_basis": "data_consistency",
        "taxonomy_path": ["数据流、存储与一致性", "事件流与一致性"],
        "summary": "将强校验写模型（Command，如规范化关系表）与高频复杂查询模型（Query，如宽表/Elasticsearch 投影）物理分离，通过事件异步投影同步。",
        "distinguishing_features": [
            "写库保持范式化与事务完整性，读库按前端页面结构预聚合反范式宽表",
            "同一份写事件可同时投影到搜索索引、报表宽表与图数据库",
            "读写独立扩容，彻底消除复杂多表 JOIN 对核心交易写入的锁竞争"
        ],
        "failure_note": "故障注入：写成功与读视图可见之间存在异步投影延迟；若投影消费失败或乱序，读模型会与真实账本永久漂移，必须具备全量重建投影能力。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "eventual_async", "ops_complexity": "high", "risk_profile": "tradeoff_required"},
        "ai_invocation": {
            "prompt": "Implement CQRS separating a normalized transactional command store from denormalized read projections updated asynchronously via domain events, including an idempotent projection rebuilder.",
            "negative_guardrails": "Avoid applying CQRS to simple CRUD modules or omitting projection lag metrics and rebuild scripts.",
            "parameters": {"write_store": "normalized_sql", "read_store": "denormalized_projection", "sync": "async_events"}
        },
        "pairs_with": ["sys-dat-event-sourcing", "sys-dat-transactional-outbox", "sys-dat-materialized-view"]
    },
    {
        "id": "sys-dat-event-sourcing",
        "name": "事件溯源与状态重放",
        "aliases": ["Event Sourcing & Replay", "不可变事件账本"],
        "dimension": "data-storage-flow",
        "branch": "event-consistency",
        "entity_type": "data_flow_pattern",
        "taxonomy_basis": "data_consistency",
        "taxonomy_path": ["数据流、存储与一致性", "事件流与一致性"],
        "summary": "不直接覆盖更新当前状态，而是将每次业务变更作为不可变事实追加写入事件日志，当前状态由历史事件折叠（加定期快照）重建。",
        "distinguishing_features": [
            "自带 100% 完整审计轨迹与时间旅行调试能力（可重放到任意历史时刻）",
            "天然适配金融账本、库存流水、协同编辑与合规审计系统",
            "支持事后新增全新业务报表视图，只需从头重放历史事件流"
        ],
        "failure_note": "故障注入：事件 Schema 演进（Upcasting）和 GDPR 物理删除（加密碎纸）复杂度极高；若缺少定期快照（Snapshot），百万级事件聚合重建会拖垮延迟。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "eventual_async", "ops_complexity": "high", "risk_profile": "tradeoff_required"},
        "ai_invocation": {
            "prompt": "Build an Event Sourcing append-only event store with optimistic concurrency versioning, periodic state snapshots every N events, and explicit event schema upcasters.",
            "negative_guardrails": "Avoid mutating committed events in place, omitting snapshots on long-lived aggregates, or using event sourcing where simple CRUD audit logs suffice.",
            "parameters": {"mutability": "append_only", "snapshot_interval": 100, "concurrency": "optimistic_version"}
        },
        "pairs_with": ["sys-dat-cqrs-projection", "sys-dat-lsm-append-log", "sys-top-local-first-sync"]
    },
    {
        "id": "sys-dat-transactional-outbox",
        "name": "事务性发件箱（Outbox + CDC）",
        "aliases": ["Transactional Outbox", "可靠事件发布模式"],
        "dimension": "data-storage-flow",
        "branch": "event-consistency",
        "entity_type": "data_flow_pattern",
        "taxonomy_basis": "data_consistency",
        "taxonomy_path": ["数据流、存储与一致性", "事件流与一致性"],
        "summary": "在同一个本地数据库事务中同时写入业务表与 `outbox` 事件表，再由后台轮询或 CDC（Debezium）可靠投递至消息队列，根治双写不一致。",
        "distinguishing_features": [
            "用单库 ACID 事务替代昂贵的分布式 2PC，确保「业务落库与事件发出」同生共死",
            "消息队列短暂不可用时事件安全暂存本地表，恢复后自动断点续传",
            "下游消费端配合幂等去重即可达成端到端「恰好一次（Effectively-Once）」语义"
        ],
        "failure_note": "故障注入：Outbox 模式提供的是「至少一次（At-Least-Once）」投递，若下游消费者未做幂等去重，网络抖动会导致重复扣款或重复发通知。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "eventual_async", "ops_complexity": "medium", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Implement the Transactional Outbox pattern: write domain mutations and outbox event rows inside one local DB transaction, relay events via CDC/Debezium to Kafka/SQS, and enforce consumer-side idempotency.",
            "negative_guardrails": "Avoid publishing to a message broker directly inside or right after a DB transaction without an outbox table.",
            "parameters": {"delivery": "at_least_once_cdc", "atomicity": "local_acid_tx", "consumer_req": "idempotent"}
        },
        "pairs_with": ["sys-dat-saga-orchestration", "sys-res-idempotency-key", "sys-top-microservices-mesh"]
    },
    {
        "id": "sys-dat-saga-orchestration",
        "name": "分布式长事务编排（Saga）",
        "aliases": ["Saga Pattern & Compensation", "正向步骤+逆向补偿"],
        "dimension": "data-storage-flow",
        "branch": "event-consistency",
        "entity_type": "data_flow_pattern",
        "taxonomy_basis": "data_consistency",
        "taxonomy_path": ["数据流、存储与一致性", "事件流与一致性"],
        "summary": "将跨多微服务的长事务拆解为一系列本地短事务，每一步配对一个逆向补偿动作；任一步失败则按逆序自动执行补偿回滚。",
        "distinguishing_features": [
            "全程无跨服务长锁阻塞，支持跨分钟甚至跨天的异步履约流程（订票/扣款/发货）",
            "编排器（Orchestrator，如 Temporal）集中可视化状态机，避免事件网状失控",
            "明确区分「可重试步骤」「枢轴事务（Pivot）」与「必须成功的补偿步骤」"
        ],
        "failure_note": "故障注入：Saga 不具备隔离性（I），中间态可能被其他事务读到（脏读风险，需语义锁如「待确认」状态）；补偿动作自身必须绝对幂等且不能永久失败。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "eventual_async", "ops_complexity": "high", "risk_profile": "tradeoff_required"},
        "ai_invocation": {
            "prompt": "Design a Saga Orchestration workflow (e.g., Temporal/state machine) with explicit forward local transactions, semantic pending locks, and idempotent compensating actions executed in reverse order on failure.",
            "negative_guardrails": "Avoid non-idempotent compensations or hiding multi-service sagas in undocumented peer-to-peer choreography chains.",
            "parameters": {"style": "orchestrated_state_machine", "isolation": "semantic_lock", "compensation": "idempotent_reverse"}
        },
        "pairs_with": ["sys-dat-transactional-outbox", "sys-res-idempotency-key", "sys-res-dead-letter-queue"]
    },
    {
        "id": "sys-dat-sharding-consistent-hash",
        "name": "一致性哈希与水平分片",
        "aliases": ["Consistent Hashing & Sharding", "无共享水平分库"],
        "dimension": "data-storage-flow",
        "branch": "read-write-scaling",
        "entity_type": "data_flow_pattern",
        "taxonomy_basis": "data_consistency",
        "taxonomy_path": ["数据流、存储与一致性", "读写扩展与缓存"],
        "summary": "按分片键（如 `tenant_id` / `user_id`）将数据水平切分至多台独立节点，并通过带虚拟节点的一致性哈希环将扩缩容数据迁移量降至最低。",
        "distinguishing_features": [
            "突破单机磁盘容量与写 IOPS 物理上限，实现近线性写吞吐扩展",
            "虚拟节点（Virtual Nodes）消除哈希环分布不均，单节点增删仅迁移 1/N 数据",
            "热点业务查询严格绑定分片键路由，单次直达目标分片"
        ],
        "failure_note": "故障注入：选错分片键（如按时间戳或大 V 账户）会引发严重热点倾斜；跨分片 JOIN 与跨分片分布式事务代价极高，务必先压榨单机与读写分离再分片。",
        "facets": {"scale_tier": "hyperscale", "consistency_model": "strong_sync", "ops_complexity": "high", "risk_profile": "tradeoff_required"},
        "ai_invocation": {
            "prompt": "Architect horizontal data sharding using consistent hashing with virtual nodes (vnodes >= 128 per physical node) keyed on a high-cardinality partition key to prevent hot shards and minimize rebalancing traffic.",
            "negative_guardrails": "Avoid sharding on monotonic timestamps, low-cardinality enums, or before exhausting vertical scaling and read replicas.",
            "parameters": {"vnodes_per_node": 128, "rebalance_ratio": "1/N", "cross_shard_join": "disallowed"}
        },
        "pairs_with": ["sys-top-cell-based-arch", "sys-dat-cache-aside", "sys-ops-red-golden-signals"]
    },
    {
        "id": "sys-dat-lsm-append-log",
        "name": "追加日志与 LSM-Tree 写入",
        "aliases": ["Append-Only Log & LSM-Tree", "顺序写吞吐引擎"],
        "dimension": "data-storage-flow",
        "branch": "read-write-scaling",
        "entity_type": "data_flow_pattern",
        "taxonomy_basis": "data_consistency",
        "taxonomy_path": ["数据流、存储与一致性", "读写扩展与缓存"],
        "summary": "将随机磁盘写入转化为内存 MemTable + 磁盘顺序 WAL 追加，后台异步归并压缩为只读 SSTable，实现极高写吞吐。",
        "distinguishing_features": [
            "把随机 I/O 变成纯顺序写，写入吞吐较传统 B-Tree 提升数倍至一个量级",
            "配合布隆过滤器（Bloom Filter）快速跳过不存在键的 SSTable 读取",
            "广泛应用于 RocksDB、Cassandra、Kafka 与时序指标库"
        ],
        "failure_note": "故障注入：后台多层级 Compaction 压缩会造成写放大与周期性 I/O 尖峰（拉高 P99 读延迟）；高更新频率场景必须限速 Compaction 带宽。",
        "facets": {"scale_tier": "hyperscale", "consistency_model": "strong_sync", "ops_complexity": "medium", "risk_profile": "tradeoff_required"},
        "ai_invocation": {
            "prompt": "Use an append-only WAL + LSM-Tree storage layout with Bloom filters and rate-limited background SSTable compaction for write-heavy telemetry, time-series, or event-log workloads.",
            "negative_guardrails": "Avoid unthrottled compaction competing with foreground read IOPS or using LSM without Bloom filters on point-lookup-heavy workloads.",
            "parameters": {"write_pattern": "sequential_wal", "read_accel": "bloom_filter", "compaction": "rate_limited"}
        },
        "pairs_with": ["sys-dat-event-sourcing", "sys-dat-lambda-kappa-stream", "sys-ops-structured-log-pipeline"]
    },
    {
        "id": "sys-dat-lambda-kappa-stream",
        "name": "流批一体 Kappa 数据管道",
        "aliases": ["Kappa Streaming Pipeline", "不可变日志流处理"],
        "dimension": "data-storage-flow",
        "branch": "event-consistency",
        "entity_type": "data_flow_pattern",
        "taxonomy_basis": "data_consistency",
        "taxonomy_path": ["数据流、存储与一致性", "事件流与一致性"],
        "summary": "以可持久重放的消息日志（Kafka）为唯一数据源，所有实时计算与历史重算统一由同一套流处理作业（Flink）完成，淘汰双套代码。",
        "distinguishing_features": [
            "彻底消除 Lambda 架构中「实时流一套代码 + 离线批另一套代码」的逻辑漂移",
            "算法升级时只需启动新版本流作业从历史 Offset 并行重放并原子切换读表",
            "支持事件时间水位线（Watermark）正确处理乱序迟到数据"
        ],
        "failure_note": "故障注入：若水位线允许迟到窗口过短会丢弃慢端数据，过长又会撑爆流计算状态后端（RocksDB）内存；反压未治理会导致全链路消费延迟雪球式累积。",
        "facets": {"scale_tier": "hyperscale", "consistency_model": "eventual_async", "ops_complexity": "high", "risk_profile": "tradeoff_required"},
        "ai_invocation": {
            "prompt": "Architect a Kappa streaming pipeline using a durable replayable log (Kafka) feeding a single stream processor (Flink) with event-time watermarks, checkpointing, and parallel offset replay for schema/logic upgrades.",
            "negative_guardrails": "Avoid maintaining duplicate batch and stream business logic (legacy Lambda drift) or ignoring backpressure and watermark skew.",
            "parameters": {"backbone": "replayable_log", "time_semantics": "event_time_watermark", "codebases": 1}
        },
        "pairs_with": ["sys-dat-lsm-append-log", "sys-dat-materialized-view", "sys-res-dead-letter-queue"]
    },
    {
        "id": "sys-dat-vector-hybrid-rag",
        "name": "混合检索与向量 RAG 管线",
        "aliases": ["Hybrid Vector + BM25 RAG", "双路召回重排管线"],
        "dimension": "data-storage-flow",
        "branch": "read-write-scaling",
        "entity_type": "data_flow_pattern",
        "taxonomy_basis": "data_consistency",
        "taxonomy_path": ["数据流、存储与一致性", "读写扩展与缓存"],
        "summary": "并行执行稠密向量语义检索与 BM25 关键词精确检索，经 RRF 倒数排名融合与交叉编码器（Reranker）精排后注入 LLM 上下文。",
        "distinguishing_features": [
            "弥补纯向量检索对专有名词、错误码与精确型号召回不足的短板",
            "元数据前置过滤（tenant_id/权限/时间）严格防止跨权限文档泄露",
            "文档分块携带父子上下文与来源引用锚点，支持可核验生成"
        ],
        "failure_note": "故障注入：离线切片索引与源文档更新不同步会导致「过时事实幻觉」；若把 Reranker 召回 Top-K 设得过大，会直接推高首字延迟（TTFT）与 Token 账单。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "eventual_async", "ops_complexity": "medium", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Build a Hybrid RAG retrieval pipeline combining dense vector search and BM25 lexical search with pre-filtering by tenant ACL, Reciprocal Rank Fusion (RRF), cross-encoder reranking, and source citation grounding.",
            "negative_guardrails": "Avoid pure vector search without keyword fallback, post-filtering ACLs after top-K retrieval, or unbounded context stuffing.",
            "parameters": {"retrieval": "vector+bm25", "fusion": "rrf", "rerank_top_k": 8, "acl": "pre_filter"}
        },
        "pairs_with": ["sys-ops-llm-gateway-router", "sys-ops-semantic-cache", "sys-ops-async-eval-harness"]
    },
    {
        "id": "sys-dat-materialized-view",
        "name": "增量物化视图",
        "aliases": ["Incremental Materialized View", "预计算读加速视图"],
        "dimension": "data-storage-flow",
        "branch": "read-write-scaling",
        "entity_type": "data_flow_pattern",
        "taxonomy_basis": "data_consistency",
        "taxonomy_path": ["数据流、存储与一致性", "读写扩展与缓存"],
        "summary": "将高频重聚合查询（看板指标、排行榜、多表统计）提前持久化为物化表，随底层变更增量刷新，把秒级查询压缩为毫秒级点查。",
        "distinguishing_features": [
            "将读时 O(N) 全表扫描均摊为写时 O(1) 增量维护",
            "相比应用层手动拼装缓存，由数据库/流引擎声明式维护一致性更可靠",
            "非常适合高并发仪表盘、漏斗统计与计费汇总"
        ],
        "failure_note": "故障注入：若采用定时全量 `REFRESH` 而非增量刷新，大表刷新期间会锁表或打满 CPU；高频写入表上挂过多物化视图会显著放大写延迟。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "eventual_async", "ops_complexity": "low", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Use Incremental Materialized Views to pre-aggregate heavy multi-table dashboard queries into low-latency read tables updated incrementally on source deltas.",
            "negative_guardrails": "Avoid full blocking REFRESH TABLE locks on hot production tables or stacking excessive views on write-saturated tables.",
            "parameters": {"refresh_mode": "incremental", "read_complexity": "O(1)_lookup", "lock_impact": "non_blocking"}
        },
        "pairs_with": ["sys-dat-cqrs-projection", "sys-dat-lambda-kappa-stream", "sys-ops-finops-token-quota"]
    },
    {
        "id": "sys-dat-two-phase-commit",
        "name": "两阶段强一致提交（2PC / 共识）",
        "aliases": ["Two-Phase Commit (2PC)", "强一致原子提交协议"],
        "dimension": "data-storage-flow",
        "branch": "event-consistency",
        "entity_type": "data_flow_pattern",
        "taxonomy_basis": "data_consistency",
        "taxonomy_path": ["数据流、存储与一致性", "事件流与一致性"],
        "summary": "通过协调者在 Prepare（锁定预写）与 Commit（正式提交）两阶段达成跨节点原子一致性，保证绝不出现部分提交。",
        "distinguishing_features": [
            "严格满足跨分片/跨资源强一致性（ACID），无脏读与中间态暴露",
            "现代 NewSQL（Spanner/CockroachDB）结合 Raft 共识消除单点协调者阻塞",
            "仅应限定于核心金融账本、库存扣减与分布式元数据强一致场景"
        ],
        "failure_note": "故障注入：经典 2PC 是阻塞协议，协调者在 Prepare 后宕机会导致所有参与者长期持锁；跨地域多轮 RTT 会让吞吐断崖式下跌。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "strong_sync", "ops_complexity": "high", "risk_profile": "tradeoff_required"},
        "ai_invocation": {
            "prompt": "Restrict Two-Phase Commit / Raft-backed distributed transactions strictly to core invariant-critical operations (e.g., ledger transfers), keeping transaction duration minimal and avoiding cross-region synchronous locks on hot paths.",
            "negative_guardrails": "Avoid holding 2PC locks across external HTTP/LLM calls or using 2PC for long-running cross-service workflows where Saga + Outbox fits better.",
            "parameters": {"consistency": "serializable_acid", "lock_scope": "minimal_short_tx", "coordinator": "raft_replicated"}
        },
        "pairs_with": ["sys-res-idempotency-key", "sys-res-active-active-multi-region", "sys-ops-red-golden-signals"]
    },

    # =========================================================
    # DIM 3 (First 6): resilience-traffic
    # =========================================================
    {
        "id": "sys-res-circuit-breaker",
        "name": "熔断器三态保护",
        "aliases": ["Circuit Breaker", "闭合/断开/半开快速失败"],
        "dimension": "resilience-traffic",
        "branch": "protection-isolation",
        "entity_type": "resilience_pattern",
        "taxonomy_basis": "fault_tolerance",
        "taxonomy_path": ["高可用、容错与流量治理", "熔断与隔离"],
        "summary": "持续监控下游错误率与超时率；一旦越过阈值立即跳闸「断开」并快速失败返回兜底，冷却后放行少量「半开」探针探测恢复。",
        "distinguishing_features": [
            "避免上游线程持续苦等已故障下游，毫秒级释放连接与工作线程",
            "给濒临崩溃的下游宝贵的「喘息恢复窗口」，阻止级联雪崩",
            "三态自动闭环（Closed → Open → Half-Open），无需人工半夜手动摘流"
        ],
        "failure_note": "故障注入：熔断阈值设得过敏感会在正常小抖动时误跳闸；若未配置合理的兜底降级（Fallback），跳闸后用户仍会看到大面积报错。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "resilience_guard", "ops_complexity": "low", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Wrap every remote dependency call in a 3-state Circuit Breaker (Closed/Open/Half-Open) tripping on sliding-window error/timeout rate, returning a deterministic fallback while open, and probing recovery with bounded half-open traffic.",
            "negative_guardrails": "Avoid sharing one global circuit breaker across unrelated downstream endpoints or tripping on client-side 4xx validation errors.",
            "parameters": {"states": ["closed", "open", "half_open"], "error_threshold": "50%", "cooldown_sec": 30}
        },
        "pairs_with": ["sys-res-graceful-degradation", "sys-res-bulkhead-isolation", "sys-res-exponential-backoff-jitter"]
    },
    {
        "id": "sys-res-bulkhead-isolation",
        "name": "舱壁资源隔离",
        "aliases": ["Bulkhead Isolation", "线程池/连接池物理分舱"],
        "dimension": "resilience-traffic",
        "branch": "protection-isolation",
        "entity_type": "resilience_pattern",
        "taxonomy_basis": "fault_tolerance",
        "taxonomy_path": ["高可用、容错与流量治理", "熔断与隔离"],
        "summary": "效仿船体水密隔舱，为不同下游依赖或租户等级分配独立线程池、连接池与信号量，确保单个慢接口只淹没自己的隔舱。",
        "distinguishing_features": [
            "核心支付链路与非核心推荐/统计链路物理隔舱，互不抢占线程与连接",
            "付费大客户与免费用户分舱，彻底阻断「吵闹邻居」效应",
            "即使某个下游完全挂起且未及时熔断，其余 90% 功能仍毫秒级正常"
        ],
        "failure_note": "故障注入：过度细分隔舱会导致资源碎片化与整体利用率下降；信号量隔离不提供独立超时中断能力，慢阻塞 I/O 需配独立池与显式超时。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "resilience_guard", "ops_complexity": "medium", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Apply Bulkhead Isolation by assigning dedicated bounded thread/connection pools or concurrency semaphores per downstream dependency and tenant tier so a slow non-critical service cannot exhaust core request capacity.",
            "negative_guardrails": "Avoid sharing a single unbounded HTTP/DB connection pool across both critical checkout and slow background analytics paths.",
            "parameters": {"isolation_unit": "per_dependency_pool", "core_reserve": "60%", "overflow_behavior": "fast_reject"}
        },
        "pairs_with": ["sys-res-circuit-breaker", "sys-res-load-shedding-priority", "sys-top-multi-tenant-silo"]
    },
    {
        "id": "sys-res-token-bucket-rate-limit",
        "name": "令牌桶与分级限流",
        "aliases": ["Token Bucket Rate Limiting", "突发容忍平滑限流"],
        "dimension": "resilience-traffic",
        "branch": "throttling-recovery",
        "entity_type": "resilience_pattern",
        "taxonomy_basis": "fault_tolerance",
        "taxonomy_path": ["高可用、容错与流量治理", "限流与平滑恢复"],
        "summary": "以固定速率向桶内注入令牌，请求消耗令牌放行；允许短时合理突发，同时在超限时返回标准 `429 + Retry-After` 保护后端。",
        "distinguishing_features": [
            "相比固定时间窗口（Fixed Window），消除窗口边界双倍流量突刺",
            "支持按 IP、API Key、租户与单路由四层维度叠加限流",
            "Redis Lua 原子脚本实现分布式集群毫秒级精准计数"
        ],
        "failure_note": "故障注入：若限流返回 429 却未附带 `Retry-After` 且客户端疯狂无退避重试，限流网关本身会被重试流量打满。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "resilience_guard", "ops_complexity": "low", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Enforce distributed Token Bucket rate limiting at the API gateway per tenant and route using atomic Redis Lua scripts, returning HTTP 429 with Retry-After and X-RateLimit-Remaining headers.",
            "negative_guardrails": "Avoid naive fixed-window counters vulnerable to boundary bursts or silently dropping requests without 429 signaling.",
            "parameters": {"algorithm": "token_bucket_lua", "burst_allowance": "2x_refill", "response": "429_retry_after"}
        },
        "pairs_with": ["sys-top-bff-gateway", "sys-res-exponential-backoff-jitter", "sys-ops-finops-token-quota"]
    },
    {
        "id": "sys-res-exponential-backoff-jitter",
        "name": "指数退避与随机抖动",
        "aliases": ["Exponential Backoff with Jitter", "打散重试波峰"],
        "dimension": "resilience-traffic",
        "branch": "throttling-recovery",
        "entity_type": "resilience_pattern",
        "taxonomy_basis": "fault_tolerance",
        "taxonomy_path": ["高可用、容错与流量治理", "限流与平滑恢复"],
        "summary": "遇到瞬时 5xx/网络超时按 $2^n$ 拉长重试间隔，并叠加随机 Full Jitter 与全局重试预算，彻底打散同步重试洪峰。",
        "distinguishing_features": [
            "随机抖动（Jitter）将成千上万客户端的对齐重试波峰平滑摊平为匀速微流",
            "严格限定最大重试次数（如 3 次）与 Retry Budget（≤10% 总流量）",
            "仅对幂等操作或携带幂等键的请求开启自动重试"
        ],
        "failure_note": "故障注入：多层微服务若每一层都独立配置 3 次重试，4 层调用链在底层抖动时会放大为 $3^4 = 81$ 倍流量，瞬间击穿系统。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "resilience_guard", "ops_complexity": "low", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Configure client retries using capped Exponential Backoff with Full Jitter, a strict max-attempts limit (<=3), a global retry budget (<=10% of active traffic), and retry-only-on-idempotent-or-transient-errors rules.",
            "negative_guardrails": "Avoid fixed-interval retries without jitter, retrying non-idempotent POSTs without keys, or stacking retries at every hop of a deep call chain.",
            "parameters": {"backoff": "full_jitter_exp", "max_attempts": 3, "retry_budget": "10%"}
        },
        "pairs_with": ["sys-res-idempotency-key", "sys-res-circuit-breaker", "sys-res-token-bucket-rate-limit"]
    },
    {
        "id": "sys-res-load-shedding-priority",
        "name": "分级过载丢弃（Load Shedding）",
        "aliases": ["Priority Load Shedding", "弃车保帅过载保护"],
        "dimension": "resilience-traffic",
        "branch": "throttling-recovery",
        "entity_type": "resilience_pattern",
        "taxonomy_basis": "fault_tolerance",
        "taxonomy_path": ["高可用、容错与流量治理", "限流与平滑恢复"],
        "summary": "当系统队列深度或 CPU/并发延迟逼近饱和拐点时，在入口按业务优先级（P0 支付 > P1 浏览 > P2 推荐）主动快速拒绝低优请求。",
        "distinguishing_features": [
            "避免系统陷入「所有请求都排队超时、有效吞吐跌至 0」的死亡悬崖",
            "采用 CoDel / Little's Law 并发自适应算法，无需死板猜测静态 QPS 阈值",
            "优先丢弃已超客户端截止时间（Deadline Exceeded）的无效请求"
        ],
        "failure_note": "故障注入：若无请求优先级标记而做盲目随机丢弃，会误杀登录、支付与健康检查等核心 P0 流量。",
        "facets": {"scale_tier": "hyperscale", "consistency_model": "resilience_guard", "ops_complexity": "medium", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Implement priority-aware adaptive Load Shedding at service ingress based on queue latency/concurrency saturation, shedding P2/P3 traffic and expired-deadline requests early to preserve 100% P0 throughput.",
            "negative_guardrails": "Avoid letting ingress queues grow unbounded until every request times out, or shedding P0 health/checkout traffic indiscriminately.",
            "parameters": {"priorities": ["P0_critical", "P1_core", "P2_best_effort"], "signal": "queue_sojourn_time"}
        },
        "pairs_with": ["sys-res-bulkhead-isolation", "sys-res-graceful-degradation", "sys-ops-red-golden-signals"]
    },
    {
        "id": "sys-res-queue-load-leveling",
        "name": "队列削峰填谷",
        "aliases": ["Queue-Based Load Leveling", "异步缓冲平滑消费"],
        "dimension": "resilience-traffic",
        "branch": "throttling-recovery",
        "entity_type": "resilience_pattern",
        "taxonomy_basis": "fault_tolerance",
        "taxonomy_path": ["高可用、容错与流量治理", "限流与平滑恢复"],
        "summary": "在突发写入入口与脆弱后端数据库之间插入持久化消息队列，将瞬时 10x 流量洪峰吸收为匀速平滑的后台消费流。",
        "distinguishing_features": [
            "入口只做轻量校验入队即刻返回 `202 Accepted`，吞吐提升一个量级",
            "下游消费者按数据库最舒适的固定速率拉取，彻底消除峰值写锁争抢",
            "天然适配秒杀下单、邮件/通知推送、文档解析与批量 AI 生成任务"
        ],
        "failure_note": "故障注入：必须为队列配置最大深度与消费积压告警（Consumer Lag）；若消费速度长期低于入队速度，队列会变成延迟数小时的「定时炸弹」。",
        "facets": {"scale_tier": "growth_mid", "consistency_model": "eventual_async", "ops_complexity": "low", "risk_profile": "safe_default"},
        "ai_invocation": {
            "prompt": "Decouple bursty producers from capacity-bounded workers with a durable Queue-Based Load Leveling buffer, returning 202 Accepted on ingress while consumers pull at a steady rate with lag autoscaling.",
            "negative_guardrails": "Avoid using synchronous blocking waits on heavy background jobs or leaving queue depth unmonitored without backpressure/DLQ.",
            "parameters": {"ingress_status": "202_accepted", "consumer_rate": "steady_bounded", "dlq_attached": True}
        },
        "pairs_with": ["sys-res-dead-letter-queue", "sys-top-serverless-faas", "sys-res-idempotency-key"]
    },
]

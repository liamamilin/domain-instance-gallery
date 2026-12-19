#!/usr/bin/env python3
"""
Digital Product Forms Gallery v3.0 additions (+5 items -> 65 total, 13 per dimension)
and 11 symmetric contrast pairs ensuring contrasts_with >= 2 and 0 pairs_with islands.
"""

DPF_V3_NEW_ITEMS = [
    {
        "id": "dpf-cre-schema-designer",
        "name": "可视化数据模型与 Schema 设计器",
        "aliases": ["Visual Schema & ERD Designer", "Prisma / Supabase Table Modeler"],
        "dimension": "creation",
        "branch": "asset-studio",
        "summary": "在可平移缩放的画布上以“数据表卡片（主键/字段类型/非空约束）+ 外键基数连线（1:N / M:N）”可视化建模业务数据结构，并实时双向同步生成 SQL DDL / Prisma / TypeScript 类型定义与迁移差异脚本。",
        "distinguishing_features": [
            "每个节点是一张强类型实体表卡片（PK/FK 图标、数据类型徽章、索引标记），连线端点明确标注一对多/多对多关系基数",
            "与数据表/节点流截然不同：右侧或底部抽屉实时编译出可复制的 `CREATE TABLE` DDL、ORM Schema 与安全迁移 Diff",
            "内置循环外键、缺失索引与破坏性删列警告，在写第一行业务代码前锁死核心数据模型边界",
        ],
        "production_use_cases": [
            "全栈产品与 AI 编程（Supabase / Prisma / Drizzle）起步前的数据表结构可视化设计（dbdiagram / Eraser ERD）",
            "遗留数据库逆向解析生成可交互实体关系图与表字段字典",
            "多团队 API 契约与领域驱动设计（DDD）核心实体评审画布",
        ],
        "facets": {
            "interaction_loop": "author_render",
            "state_complexity": "rich_document",
            "collaboration_mode": "team_sync",
            "build_scope": "fullstack_app",
            "monetization_fit": "internal_dev",
        },
        "ai_invocation": {
            "prompt": "Build a Visual Schema & ERD Designer web app: pan-and-zoom canvas displaying draggable database table cards (columns with PK/FK badges, SQL types, nullable flags) connected by cardinality lines (1:1, 1:N), inline column editor, right live code-sync drawer outputting SQL DDL / Prisma Schema, and destructive-change lint warnings.",
            "negative_guardrails": "禁止做成只能画无语义矩形框的通用流程图；字段类型、主键/外键关系与右侧生成的 DDL 源码必须双向同步。",
            "parameters": {
                "core_loop": "Model Tables & FKs → Validate Relations → Emit Live SQL/Prisma DDL",
                "paradigm": "dbdiagram / Supabase Schema Visualizer",
            },
        },
        "pairs_with": ["dpf-cre-code-ide", "dpf-sim-api-playground", "dpf-wfl-diff-reviewer"],
        "focus_note": "实体表卡片 + 外键基数连线 + SQL/Prisma 实时双向同步",
    },
    {
        "id": "dpf-sim-roleplay-coach",
        "name": "交互式模拟面试与角色陪练台",
        "aliases": ["Interactive Roleplay & Rubric Coach", "Mock Interview / Pitch Rehearsal"],
        "dimension": "simulation",
        "branch": "learn-story",
        "summary": "围绕特定高压力沟通场景（技术面试、融资路演、客户异议谈判、外语口试）构建带明确人设与追问策略的对手角色，在多轮对话结束后逐条对照评分量表（Rubric）高亮原文弱点并给出改写示范。",
        "distinguishing_features": [
            "顶部/侧栏常驻场景人设卡（如“挑剔的 Series A 投资人”）、计时器与当前回合目标，支持实时切换严格度与追问深度",
            "与普通聊天框不同：强制引入“结构化评分量表（如 STAR 结构 / 论据量化 / 抗压回应）”实时追踪与逐句批注复盘",
            "结束后自动生成“高光表达 vs 可改进原句”对照表与一键重练薄弱环节入口，形成可量化进步闭环",
        ],
        "production_use_cases": [
            "求职模拟面试（行为面 STAR、系统设计、英语口语面试）与即时 Rubric 评分复盘",
            "B2B 销售异议处理、涨价谈判与高管汇报路演高压预演",
            "客服/医疗/心理咨询新人上岗前的真实对话情景陪练台",
        ],
        "facets": {
            "interaction_loop": "param_simulate",
            "state_complexity": "realtime_async",
            "collaboration_mode": "human_ai",
            "build_scope": "fullstack_app",
            "monetization_fit": "content_growth",
        },
        "ai_invocation": {
            "prompt": "Build an Interactive Roleplay & Rubric Coach app: scenario selector with persona card (role, difficulty, time limit), live turn-by-turn rehearsal stage with optional voice/text input and subtle coaching nudges, right live Rubric checklist (e.g. Structure, Evidence, Clarity), and an end-of-session transcript debrief highlighting specific quotes with rewritten upgrades.",
            "negative_guardrails": "禁止做成毫无评分标准与复盘批注的普通闲聊窗；陪练对手须按设定人设真实追问，不能每回合无脑夸奖。",
            "parameters": {
                "core_loop": "Pick Persona & Goal → Multi-Turn Pressure Rehearsal → Rubric Quote Debrief",
                "grading": "Structured multi-axis rubric + line-level rewrites",
            },
        },
        "pairs_with": ["dpf-ai-memory-graph", "dpf-sim-practice-drill", "dpf-wfl-habit-tracker"],
        "focus_note": "对抗人设追问 + 实时 Rubric 量表 + 逐句复盘改写",
    },
    {
        "id": "dpf-ana-cost-finops",
        "name": "云与 Token 成本治理看板",
        "aliases": ["FinOps & Token Cost Explorer", "Unit-Cost & Quota Attribution"],
        "dimension": "analytics",
        "branch": "monitor-bi",
        "summary": "面向云架构师与 AI 工程团队的单位经济与算力费用分析台：按模型/服务/租户/Prompt 版本归因每日 Token 与云资源消耗，实时追踪月度预算燃尽率、异常账单尖峰与缓存命中节省额。",
        "distinguishing_features": [
            "核心视角是“单位成本与配额归因”：支持一键按 Model / Feature / Customer / Environment 拆解每千次请求成本与 Input/Output Token 占比",
            "内置预算燃尽条（Burn Rate Forecast）与异常费用尖峰检测，直接标出哪条新上线路由或死循环 Agent 烧掉了预算",
            "提供“优化机会卡片”（如启用 Prompt Caching、降级轻量模型路由）并估算月度可节省金额",
        ],
        "production_use_cases": [
            "大模型应用 Token 消耗、各模型单价归因与 Prompt 缓存节省治理（Helicone / Portkey / Langfuse Cost）",
            "SaaS 多租户单客户毛利核算与云账单异常尖峰告警（AWS Cost Explorer / Vantage）",
            "研发团队季度算力配额分配与部门级成本分摊（Chargeback / Showback）",
        ],
        "facets": {
            "interaction_loop": "query_insight",
            "state_complexity": "realtime_async",
            "collaboration_mode": "team_sync",
            "build_scope": "fullstack_app",
            "monetization_fit": "internal_dev",
        },
        "ai_invocation": {
            "prompt": "Build a FinOps & Token Cost Explorer dashboard: top budget burn-rate bar with projected month-end spend, stacked daily cost chart filterable by Model/Feature/Tenant, unit-cost breakdown table (Input vs Output tokens, cache-hit savings, $/1k calls), and actionable anomaly/optimization callout cards.",
            "negative_guardrails": "禁止只给一个笼统总金额却无法下钻到具体模型/功能/租户归因；必须区分实际已发生费用与月末线性预测值。",
            "parameters": {
                "core_loop": "Attribute Spend by Model/Tenant → Track Burn Rate → Trigger Quota/Caching Savings",
                "metrics": "Total Spend + $/1k Calls + Cache Savings + Forecast",
            },
        },
        "pairs_with": ["dpf-ana-log-trace-viewer", "dpf-wfl-feature-flags", "dpf-ai-eval-harness"],
        "focus_note": "按模型/租户成本归因 + 预算燃尽预测 + 缓存节省建议",
    },
    {
        "id": "dpf-wfl-feature-flags",
        "name": "灰度发布与特性开关控制台",
        "aliases": ["Feature Flag & Progressive Rollout", "Kill-Switch & Targeting Console"],
        "dimension": "workflow",
        "branch": "task-ops",
        "summary": "将“代码部署”与“功能发布”彻底解耦的运行时控制中枢：通过定向人群规则、百分比放量滑块（5% → 25% → 100%）与一键紧急熔断开关（Kill-Switch），安全控制新功能与新模型版本上线。",
        "distinguishing_features": [
            "每条特性开关清晰呈现多环境状态（Dev / Staging / Prod）、受众定向规则（如内部员工 / Beta 企业租户）与灰度放量百分比滑块",
            "内置高可见度一键熔断（Kill-Switch）与变更审批/审计轨迹，线上指标异常时 1 秒切回旧版本而无需重新发版",
            "支持绑定 A/B 实验分桶与过期开关清理提醒，防止代码库堆积僵尸条件分支",
        ],
        "production_use_cases": [
            "新功能分阶段灰度放量、VIP 白名单内测与线上故障秒级止血（LaunchDarkly / Statsig / Unleash）",
            "AI 模型版本灰度切换（如 10% 流量切至新推理模型）与 Prompt 线上 AB 路由",
            "大促/高并发期间非核心重耗能功能的动态降级开关",
        ],
        "facets": {
            "interaction_loop": "delegate_verify",
            "state_complexity": "realtime_async",
            "collaboration_mode": "team_sync",
            "build_scope": "fullstack_app",
            "monetization_fit": "internal_dev",
        },
        "ai_invocation": {
            "prompt": "Build a Feature Flag & Progressive Rollout Console: flag list with environment badges (Dev/Stg/Prod), targeting rule builder (User Segment / Region / Plan), percentage rollout slider (0–100%) with variant split bar, prominent Kill-Switch toggle with confirmation guard, and immutable change audit log.",
            "negative_guardrails": "禁止允许无二次确认直接全量切换生产环境高危开关；每条开关变更必须记录操作人、时间戳与变更前后差异。",
            "parameters": {
                "core_loop": "Define Targeting Rules → Ramp Rollout % → Monitor / Kill-Switch",
                "paradigm": "LaunchDarkly / Statsig / Unleash",
            },
        },
        "pairs_with": ["dpf-wfl-config-vault", "dpf-ana-cost-finops", "dpf-ai-human-in-loop"],
        "focus_note": "人群定向规则 + 灰度百分比滑块 + 秒级熔断与审计",
    },
    {
        "id": "dpf-ai-memory-graph",
        "name": "智能体记忆与上下文管理台",
        "aliases": ["Agent Memory & Context Inspector", "Editable Long-Term Persona & Context Vault"],
        "dimension": "ai-agent",
        "branch": "copilot-canvas",
        "summary": "把黑盒化的 AI 长期记忆变成人类可审计、可纠偏、可分作用域开关的透明控制台：分栏管理“核心画像/偏好规则/项目记忆/对话摘要”，标明来源与更新时间，并实时显示当前上下文窗口 Token 占用。",
        "distinguishing_features": [
            "记忆条目卡片清晰标出作用域（全局偏好 vs 单项目）、置信度/来源对话与最后核验时间，支持一键编辑、锁定或彻底遗忘",
            "顶部常驻上下文预算条（Context Window Budget：系统指令 / 长期记忆 / 检索片段 / 近期对话），直观防止上下文膨胀导致注意力稀释",
            "彻底区分“外部静态文档库（RAG）”与“动态演化的用户个体记忆”，让个人 AI 助手越用越准且绝不越界",
        ],
        "production_use_cases": [
            "个人 AI 助手长期偏好、工作习惯与人际/项目上下文的透明管理（ChatGPT Memory / Mem0 / Letta）",
            "AI 陪练、学习导师与客服智能体的用户状态档案审查与纠错后台",
            "多项目研发 Agent 的上下文注入调试与 Token 预算优化面板",
        ],
        "facets": {
            "interaction_loop": "delegate_verify",
            "state_complexity": "rich_document",
            "collaboration_mode": "human_ai",
            "build_scope": "fullstack_app",
            "monetization_fit": "saas_workspace",
        },
        "ai_invocation": {
            "prompt": "Build an Agent Memory & Context Inspector web app: top stacked context-window token budget bar (System / Memory / RAG / Chat), left memory-scope filter (Global Preferences, Active Projects, Entities, Exclusions), central editable memory cards with source citation, timestamp, pin/forget toggles, and a live 'Preview Injected Context' drawer.",
            "negative_guardrails": "禁止把长期记忆做成不可见、不可删除的黑盒文本；必须标明每条记忆的提取来源，并允许用户显式写入负向约束（如不再提及某话题）。",
            "parameters": {
                "core_loop": "Inspect Extracted Memories → Pin/Edit/Forget → Budget Injected Context",
                "paradigm": "Mem0 / Letta / Transparent AI Memory Vault",
            },
        },
        "pairs_with": ["dpf-sim-roleplay-coach", "dpf-ai-source-notebook", "dpf-cre-outliner-graph"],
        "focus_note": "可编辑长期记忆卡片 + 来源审计 + 上下文 Token 预算条",
    },
]

DPF_V3_CONTRAST_PAIRS = [
    (
        "dpf-cre-schema-designer",
        "dpf-cre-node-flow-editor",
        "两者都采用可缩放画布、卡片节点与贝塞尔连线，极易在形态选型时混淆。",
        "节点流编排器连线表达的是“运行时数据执行流向与计算步骤（DAG）”；可视化 Schema 设计器连线表达的是“静态持久化实体表之间的外键关系基数（1:N / M:N）”，并实时同步输出 SQL/ORM 建模代码。",
    ),
    (
        "dpf-cre-schema-designer",
        "dpf-cre-spreadsheet-app",
        "两者都围绕强类型字段、数据表与关联关系展开，新手常纠结该先建多维表还是先画 ERD。",
        "多维表格面向“直接录入与查看真实业务行记录”；Schema 设计器面向“定义表结构、主键约束、索引与迁移脚本（DDL）”，画布上不展示业务明细行。",
    ),
    (
        "dpf-sim-roleplay-coach",
        "dpf-sim-branching-scenario",
        "两者都模拟真实职场/沟通情境并进行多回合推演。",
        "分支决策剧场通过预设有限选项按钮推动剧情树与资源仪表变动；角色陪练台允许用户自由输入开放式语言作答，由对抗人设动态追问并在终局按结构化 Rubric 量表逐句批注改写。",
    ),
    (
        "dpf-sim-roleplay-coach",
        "dpf-sim-practice-drill",
        "两者都服务于高频技能刻意练习与即时反馈。",
        "刷题训练场聚焦客观题/代码题的确定性自动化判题与连击闯关；角色陪练台聚焦面试、谈判、路演等无唯一标准答案的开放式沟通演练与多维量表评述。",
    ),
    (
        "dpf-ana-cost-finops",
        "dpf-ana-exec-dashboard",
        "两者都包含财务金额指标卡片、趋势柱图与预算达成追踪。",
        "高管经营驾驶舱关注营收、毛利、留存等全公司顶层业务北极星；云与 Token 成本治理看板专攻基础设施与模型算力的细粒度归因（按 Model/Tenant/Prompt 拆单价）与缓存节省建议。",
    ),
    (
        "dpf-ana-cost-finops",
        "dpf-ana-realtime-ops",
        "两者都面向工程与运维团队并监控线上服务与模型调用异常。",
        "实时运维监控台聚焦秒级可用性、P99 延迟与故障告警（服务挂没挂）；成本治理看板聚焦单位调用费用、月度预算燃尽率与配额超支归因（钱烧在哪里）。",
    ),
    (
        "dpf-wfl-feature-flags",
        "dpf-wfl-config-vault",
        "两者都按 Dev / Staging / Prod 多环境管理运行时开关与参数。",
        "配置与凭据保险库聚焦静态密钥、连接串的密文存储、轮换与防泄露；灰度发布控制台聚焦面向用户群体的动态定向规则、百分比放量滑块与秒级故障熔断开关。",
    ),
    (
        "dpf-wfl-feature-flags",
        "dpf-wfl-checklist-runner",
        "两者都服务于生产发布风险管控与上线安全防线。",
        "SOP 检查单依赖人工逐项勾消核对流程步骤（流程防呆）；特性开关控制台通过代码级运行时流量切分与 Kill-Switch 实现技术隔离与秒级回滚（系统防呆）。",
    ),
    (
        "dpf-ai-memory-graph",
        "dpf-ai-source-notebook",
        "两者都在侧栏管理供大模型调用的知识上下文，极易混淆用途。",
        "资料溯源工作台管理外部导入的静态文档语料（PDF/网页）并强调句级 RAG 引文；智能体记忆管理台管理随对话动态沉淀的用户偏好、项目状态与纠偏约束，并可视化上下文 Token 预算。",
    ),
    (
        "dpf-ai-memory-graph",
        "dpf-wfl-bookmark-vault",
        "两者都沉淀个人长期知识片段并支持标签分类与检索。",
        "剪藏保险库面向人类主动收藏阅读的外部文章与高亮摘录；智能体记忆台面向大模型系统提示词自动注入的结构化事实卡片，强调作用域开关、时效核验与遗忘机制。",
    ),
    (
        "dpf-ai-memory-graph",
        "dpf-cre-outliner-graph",
        "两者都以原子化条目组织个人长期上下文与关联关系。",
        "大纲双链图谱是人类主动思考写作的双向链接知识编辑器；智能体记忆台是面向人机共创的上下文审计与控制面板，核心动作是核验 AI 提取的记忆、锁定或遗忘条目并管控注入 Token 占比。",
    ),
]

DPF_V3_EXTRA_PAIRS = {
    "dpf-cre-code-ide": ["dpf-cre-schema-designer"],
    "dpf-sim-api-playground": ["dpf-cre-schema-designer"],
    "dpf-sim-practice-drill": ["dpf-sim-roleplay-coach"],
    "dpf-ana-log-trace-viewer": ["dpf-ana-cost-finops"],
    "dpf-wfl-config-vault": ["dpf-wfl-feature-flags"],
    "dpf-ai-human-in-loop": ["dpf-wfl-feature-flags"],
    "dpf-ai-source-notebook": ["dpf-ai-memory-graph"],
}

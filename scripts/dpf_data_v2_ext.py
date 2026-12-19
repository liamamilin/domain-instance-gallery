#!/usr/bin/env python3
"""
Digital Product Forms Gallery v2.0 extension — 10 canonical items (2 per dimension, 1 per branch)
+ 21 curated symmetric contrast pairs, upgrading the gallery from 50 → 60 items (12 per dimension).
"""

DPF_ITEMS_V2_EXT = [
    # 01. Creation (+2 -> 12)
    {
        "id": "dpf-cre-outliner-graph",
        "name": "大纲与双向链接知识图谱",
        "aliases": ["Outliner & Bidirectional Graph", "Obsidian / Logseq / Workflowy"],
        "dimension": "creation",
        "branch": "doc-canvas",
        "summary": "以可无限缩进折叠的节点大纲（Bullet Outliner）和 `[[双向链接]]` 反链引用为原子，配合局部知识图谱视图，把碎片灵感编织为非线性可生长的个人第二大脑。",
        "distinguishing_features": [
            "任意层级条目可一键「聚焦下钻（Zoom In）」成为独立子文档，并用 `((块引用))` 在多处复用同一观点而不产生副本漂移",
            "页面底部自动聚合「反向链接（Backlinks）」与未链接提及，持续暴露跨时间、跨主题的隐性知识连接",
            "与线性块级文档（Notion）的根本差异在于“网状拓扑优先于树状文件夹”，更适配长期研究与复利写作",
        ],
        "production_use_cases": ["个人长期知识库、卡片盒笔记法（Zettelkasten）与学术研究网络（Obsidian / Logseq）", "复杂小说世界观、人物关系与设定资料库管理", "个人每日日志（Daily Notes）驱动的轻量任务与灵感沉淀"],
        "facets": {"interaction_loop": "author_render", "state_complexity": "rich_document", "collaboration_mode": "solo_tool", "build_scope": "fullstack_app", "monetization_fit": "saas_workspace"},
        "ai_invocation": {
            "prompt": "Build an Outliner & Bidirectional Graph notes workspace: infinite collapsible bullet-tree editor supporting `[[wiki-link]]` autocomplete, click-to-zoom breadcrumb path on any bullet, bottom Backlinks reference panel, and a right mini local knowledge-graph preview.",
            "negative_guardrails": "禁止把双向链接退化成单向超链接（必须自动生成双向反链计数与上下文摘录）；大纲快捷键 Tab/Shift+Tab 缩进必须零延迟响应。",
            "parameters": {"core_loop": "Indent Bullet → `[[Link]]` Entities → Surface Backlinks & Local Graph", "atom": "Addressable bullet / note node"},
        },
        "pairs_with": ["dpf-wfl-bookmark-vault", "dpf-ai-source-notebook", "dpf-cre-markdown-split"],
        "focus_note": "无限缩进大纲聚焦 + `[[双链]]` 自动反链 + 局部图谱",
    },
    {
        "id": "dpf-cre-page-builder",
        "name": "可视化网页与落地页搭建器",
        "aliases": ["Visual Web & Landing Page Builder", "Framer / Webflow Paradigm"],
        "dimension": "creation",
        "branch": "asset-studio",
        "summary": "面向营销落地页、官网与产品发布页的响应式可视搭建台：顶部一键切换桌面/平板/移动三端断点，左侧语义区块库拖放，右侧盒模型/Flex 属性微调并一键发布上线。",
        "distinguishing_features": [
            "核心差异于纯图形设计工具（Figma）：所有元素严格遵循真实 CSS 盒模型、响应式断点与语义化 HTML 标签，所见即所得可上线",
            "内置 Hero / 定价表 / 客户证言 / FAQ 等高转化落地页区块模板与 SEO Meta 面板，非研发团队也能当天上线活动页",
            "常配一键发布静态站点、自定义域名绑定与内置 A/B 转化埋点能力",
        ],
        "production_use_cases": ["SaaS 产品官网、新品发布落地页与活动报名页（Framer / Webflow）", "个人作品集、独立开发者产品主页与 Waitlist 收集页", "营销团队快速复制多渠道广告投放着陆页"],
        "facets": {"interaction_loop": "author_render", "state_complexity": "rich_document", "collaboration_mode": "team_sync", "build_scope": "engine_heavy", "monetization_fit": "saas_workspace"},
        "ai_invocation": {
            "prompt": "Build a Visual Landing Page Builder: top responsive breakpoint switcher (Desktop 1440 / Tablet 768 / Mobile 390) and Publish button, left semantic section library (Hero, Features, Pricing, FAQ), central live box-model canvas with hover insertion slots, and right style/SEO inspector.",
            "negative_guardrails": "禁止允许绝对像素定位随意重叠导致移动端崩坏；必须遵循流式/Flex/Grid 响应式布局约束并实时预览窄屏折行。",
            "parameters": {"core_loop": "Drag Section → Edit Responsive Breakpoints → Publish Live URL", "breakpoints": "Desktop | Tablet | Mobile"},
        },
        "pairs_with": ["dpf-sim-ab-configurator", "dpf-ana-product-analytics", "dpf-cre-form-builder"],
        "focus_note": "三端断点实时切换 + 语义区块流式排布 + 一键上线",
    },

    # 02. Simulation (+2 -> 12)
    {
        "id": "dpf-sim-scenario-planner",
        "name": "多情景分支财务与排期沙盒",
        "aliases": ["Multi-Scenario Forecast & Planning Sandbox", "Causal / Runway Paradigm"],
        "dimension": "simulation",
        "branch": "calc-sandbox",
        "summary": "超越单组滑块试算的战略推演工作台：在同一套模型上并行维护“保守 / 基准 / 激进”多条情景分支（Scenarios），支持覆写局部关键假设并叠加对比现金流跑道或交付日期曲线。",
        "distinguishing_features": [
            "核心结构是「基准模型 + 情景差异覆写层（Assumption Overrides）」：修改某一情景的招聘人数或转化率，不影响基准线",
            "主图表同时叠加 3 条情景预测曲线与现金耗尽预警线（Runway Zero），高管一眼看懂最坏情况下的安全边际",
            "支持把“假设变量表”与“情景对比折线/瀑布图”左右联动，比传统 Excel 多 Sheet 复制粘贴安全十倍",
        ],
        "production_use_cases": ["创业公司现金流跑道（Runway）、招聘计划与融资情景推演（Runway / Causal）", "供应链产能波动、定价策略调整与利润敏感度多情景对拍", "大型项目里程碑排期在“正常 / 延期 / 加人”三情景下的完工预测"],
        "facets": {"interaction_loop": "param_simulate", "state_complexity": "rich_document", "collaboration_mode": "team_sync", "build_scope": "fullstack_app", "monetization_fit": "saas_workspace"},
        "ai_invocation": {
            "prompt": "Build a Multi-Scenario Planning Sandbox: top scenario pill tabs (Base / Optimistic / Conservative + Compare All), left assumption-overrides table highlighting deltas from Base, and right synchronized multi-curve forecast chart showing cash runway / milestone divergence and break-even markers.",
            "negative_guardrails": "禁止把多情景做成互不关联的独立孤立表（所有情景必须继承同一基准公式并显式高亮覆写项）；图例必须清晰区分三条情景线。",
            "parameters": {"core_loop": "Clone Base → Override Key Assumptions → Compare Multi-Scenario Curves", "scenarios": "Conservative | Base | Upside"},
        },
        "pairs_with": ["dpf-cre-spreadsheet-app", "dpf-ana-exec-dashboard", "dpf-sim-whatif-calculator"],
        "focus_note": "基准+多情景假设覆写 + 叠加预测曲线 + 安全边际预警",
    },
    {
        "id": "dpf-sim-practice-drill",
        "name": "交互式刷题与实时判题训练场",
        "aliases": ["Interactive Practice & Auto-Graded Drill Lab", "Duolingo / LeetCode Drill"],
        "dimension": "simulation",
        "branch": "learn-story",
        "summary": "专为高频刻意练习设计的即时反馈闭环：顶部连击进度条 + 中央单题交互区（代码用例/填空/词序拼装/听力听写）+ 提交后毫秒级判题与错因解析，驱动肌肉记忆快速成型。",
        "distinguishing_features": [
            "极短单题反馈周期（10–90 秒）：提交即给出绿色通过 / 红色错因高亮、标准参考解与薄弱点标签归档",
            "内置自适应难度与错题本自动回流机制，优先推送答错或耗时过长的题型，而非机械线性刷完题库",
            "与「分步教学教程」不同，训练场弱化大段概念讲解，聚焦高密度输出与自动化判题校验",
        ],
        "production_use_cases": ["编程语言/SQL/算法在线刷题与自动化测试用例判题（LeetCode / Exercism）", "外语高频造句、听写、跟读与语法刻意练习（Duolingo）", "职业资格考试、金融建模与逻辑推理限时模拟训练"],
        "facets": {"interaction_loop": "param_simulate", "state_complexity": "stateless_light", "collaboration_mode": "solo_tool", "build_scope": "single_file_mvp", "monetization_fit": "content_growth"},
        "ai_invocation": {
            "prompt": "Build an Interactive Practice & Auto-Graded Drill Lab: top progress bar + combo streak badge, focused single-challenge prompt card with interactive input (code/fill-in/reorder), instant Check button revealing pass/fail test assertions and concise error explanation, plus a 'Retry Mistakes' queue.",
            "negative_guardrails": "禁止判错后只显示“回答错误”却不展示期望输出与具体错因定位；错题必须自动收集供结束前集中复练。",
            "parameters": {"core_loop": "Solve Challenge → Instant Auto-Grade → Inspect Mistake → Mastery Queue", "feedback": "Sub-second pass/fail + diff"},
        },
        "pairs_with": ["dpf-sim-spaced-flashcard", "dpf-ai-voice-multimodal", "dpf-wfl-habit-tracker"],
        "focus_note": "高频单题输出 + 毫秒级自动判题解析 + 错题回流训练",
    },

    # 03. Analytics (+2 -> 12)
    {
        "id": "dpf-ana-product-analytics",
        "name": "产品事件漏斗与会话回放台",
        "aliases": ["Product Analytics & Session Replay Studio", "PostHog / Mixpanel Paradigm"],
        "dimension": "analytics",
        "branch": "monitor-bi",
        "summary": "专为产品与增长团队打造的用户行为分析台：上方用步骤转化漏斗与留存曲线量化流失比例，点击任意流失步骤可直接下钻查看真实用户的操作会话回放（Session Replay）定位 UX 卡点。",
        "distinguishing_features": [
            "打通“定量漏斗（哪里掉了 42% 用户）”与“定性回放（用户为什么在按钮前犹豫反复点击）”的黄金诊断闭环",
            "支持按用户分群（新客/付费/设备端）快速切分对比漏斗转化率，并标注愤怒点击（Rage Click）或报错事件时间戳",
            "与高管经营看板（看财务大盘）和运维监控（看服务器延迟）正交，直指产品体验与增长转化根因",
        ],
        "production_use_cases": ["SaaS 注册引导、支付转化漏斗诊断与留存归因（PostHog / Mixpanel）", "电商加购结账流失排查与表单卡点会话回放", "新功能上线灰度期间的用户采用率与异常交互定位"],
        "facets": {"interaction_loop": "query_insight", "state_complexity": "realtime_async", "collaboration_mode": "team_sync", "build_scope": "fullstack_app", "monetization_fit": "saas_workspace"},
        "ai_invocation": {
            "prompt": "Build a Product Analytics & Session Replay workbench: top funnel step builder (e.g. Visit → Signup → Activate → Pay) with step-by-step conversion percentages and drop-off bars, paired with a drill-down session timeline panel highlighting rage-clicks, console errors, and user replay scrub bar.",
            "negative_guardrails": "禁止只展示冷冰冰的转化率百分比而不允许点击流失柱下钻具体样本；会话回放必须默认遮罩密码与隐私输入框。",
            "parameters": {"core_loop": "Define Event Funnel → Spot Drop-Off → Drill into Session Replay → Fix UX", "privacy": "PII auto-masking on replay"},
        },
        "pairs_with": ["dpf-cre-page-builder", "dpf-ana-map-explorer", "dpf-ana-bi-explorer"],
        "focus_note": "步骤转化漏斗定量定位 + 会话回放定性复现 UX 卡点",
    },
    {
        "id": "dpf-ana-curated-feed",
        "name": "多维信息流与智能简报聚合器",
        "aliases": ["Curated Signal Feed & Intelligence Digest", "Feedly / Intelligence Radar"],
        "dimension": "analytics",
        "branch": "compare-curate",
        "summary": "面向高信噪比情报追踪的定时聚合阅读台：左侧按行业主题与权威信源分组订阅，主区自动聚类去重同一事件的多源报道并附 AI 一句话要点摘要，支持一键归档或转存研究库。",
        "distinguishing_features": [
            "核心价值是“降噪与聚类”：把 100 条 RSS/新闻/论文/更新日志按事件簇合并，剔除重复转载与标题党",
            "支持「高密速览流（Headline Scan）」与「每日/每周智能简报（Digest View）」双视角切换，10 分钟扫完行业全貌",
            "与主动搜索（带问题去查）互补，专攻“持续跟踪未知变化（What changed since yesterday?）”",
        ],
        "production_use_cases": ["行业竞品动态、政策法规更新与前沿论文追踪雷达（Feedly / Inoreader）", "投研分析师每日早报聚合与舆情异动提醒", "个人高信噪比 RSS 订阅、播客与 Newsletter 统一阅读中心"],
        "facets": {"interaction_loop": "query_insight", "state_complexity": "realtime_async", "collaboration_mode": "solo_tool", "build_scope": "fullstack_app", "monetization_fit": "content_growth"},
        "ai_invocation": {
            "prompt": "Build a Curated Signal Feed & Intelligence Digest app: left topic & source folders with unread counters, top Today/Digest view switcher and noise-filter pills, main deduplicated story cards showing source cluster count, 1-line AI takeaway, and quick Save-to-Vault / Mark-Read actions.",
            "negative_guardrails": "禁止做成无止境算法推荐刷屏的成瘾瀑布流（必须有清晰“已读完今日简报”终点线与来源溯源链接）。",
            "parameters": {"core_loop": "Ingest Multi-Sources → Cluster & Summarize → Scan Digest → Save Signal", "ux": "Finite daily completion line"},
        },
        "pairs_with": ["dpf-wfl-bookmark-vault", "dpf-ai-scheduled-agent", "dpf-ana-semantic-search"],
        "focus_note": "多信源去重聚类 + 一句话要点简报 + 有限终点线防信息过载",
    },

    # 04. Workflow (+2 -> 12)
    {
        "id": "dpf-wfl-service-desk",
        "name": "客户自助门户与工单服务台",
        "aliases": ["Service Desk & External Client Portal", "Zendesk / Linear Asks / Portal"],
        "dimension": "workflow",
        "branch": "task-ops",
        "summary": "打通外部客户与内部交付团队的双轨协作门户：外部客户通过自助表单提交请求并查看脱敏进度条，内部客服/工程师在同一工单下使用“内部私密备注”协同排查并受 SLA 倒计时约束。",
        "distinguishing_features": [
            "严格的「对外公开回复（Public Reply）」与「对内私密讨论（Internal Note，黄色高亮防误发）」视觉隔离机制",
            "每张工单醒目挂载 SLA 首次响应与解决倒计时徽章，临近超时自动升级预警",
            "与内部项目看板的本质差异在于“外部干系人可见性控制与服务承诺履约”",
        ],
        "production_use_cases": ["B2B SaaS 技术支持工单系统与客户自助进度门户（Intercom / Zendesk）", "设计/咨询/软件外包工作室的客户需求提交与交付验收门户", "企业内部 IT 报修、法务审核与 HR 服务台（Service Desk）"],
        "facets": {"interaction_loop": "delegate_verify", "state_complexity": "realtime_async", "collaboration_mode": "team_sync", "build_scope": "fullstack_app", "monetization_fit": "saas_workspace"},
        "ai_invocation": {
            "prompt": "Build a Service Desk & Client Portal workbench: left ticket queue with live SLA countdown badges and priority tags, center conversation thread strictly separating Public Customer Replies from amber-tinted Internal Team Notes, and right customer context + status/macro sidebar.",
            "negative_guardrails": "严禁将对外回复输入框与对内备注输入框做成相同底色（极易导致内部吐槽误发给外部客户）；必须明确显示 SLA 剩余时间。",
            "parameters": {"core_loop": "Client Submits Request → Track SLA → Internal Note / Public Reply → Resolve", "safety": "Strict Public vs Internal lane"},
        },
        "pairs_with": ["dpf-wfl-inbox-triage", "dpf-wfl-crm-pipeline", "dpf-ai-human-in-loop"],
        "focus_note": "SLA 倒计时 + 对外回复/对内私密备注强隔离 + 客户透明进度",
    },
    {
        "id": "dpf-wfl-config-vault",
        "name": "多环境凭据与配置保险库",
        "aliases": ["Secret, Env & Config Matrix Vault", "Doppler / 1Password Env Manager"],
        "dimension": "workflow",
        "branch": "micro-utility",
        "summary": "专为开发者与工程团队设计的环境变量与密钥安全矩阵：按 `Dev / Staging / Prod` 列对齐展示配置项，默认星号脱敏遮罩、点击按需显影或一键复制，并记录每次变更的差异审计日志。",
        "distinguishing_features": [
            "一眼横向对比同一 Key 在开发、预发与生产三套环境中的缺失或不一致（Diff Highlight），消灭上线漏配环境变量故障",
            "默认全密文遮罩（`••••••••`）+ 按需显影超时自动重新遮罩 + 一键导出 `.env` / CLI 同步，兼顾安全与效率",
            "所有读取、修改与轮换（Rotation）操作强制写入人员与时间戳审计日志",
        ],
        "production_use_cases": ["多环境 API Key、数据库连接串与 Feature Flag 集中管理（Doppler / Infisical）", "团队共享账号凭据、证书到期提醒与安全权限分发（1Password）", "AI 应用多模型提供商 Key 轮换与预算配额配置面板"],
        "facets": {"interaction_loop": "delegate_verify", "state_complexity": "stateless_light", "collaboration_mode": "team_sync", "build_scope": "single_file_mvp", "monetization_fit": "internal_dev"},
        "ai_invocation": {
            "prompt": "Build a Multi-Environment Secret & Config Vault matrix: rows of config keys across Dev / Staging / Prod columns highlighting missing overrides, masked secret values (`••••••••`) with click-to-reveal and one-click Copy, import/export `.env` modal, and a collapsible change-audit log.",
            "negative_guardrails": "严禁在列表默认态明文暴露全部生产密钥或允许不经二次确认直接覆盖 Prod 环境配置；必须清晰标红缺失项。",
            "parameters": {"core_loop": "Inspect Env Matrix → Mask/Reveal & Sync → Audit Rotation", "envs": "Dev | Staging | Prod"},
        },
        "pairs_with": ["dpf-cre-code-ide", "dpf-wfl-checklist-runner", "dpf-ana-realtime-ops"],
        "focus_note": "Dev/Staging/Prod 横向对齐 + 默认脱敏遮罩 + 变更审计",
    },

    # 05. AI-Agent (+2 -> 12)
    {
        "id": "dpf-ai-media-canvas",
        "name": "AI 视觉生成与局部重绘画布",
        "aliases": ["Generative Media & Inpainting Studio", "Firefly / Midjourney Web / Krea"],
        "dimension": "ai-agent",
        "branch": "copilot-canvas",
        "summary": "面向图像、视频与视觉资产的交互式生成画布：支持参考图/风格权重绑定、画笔涂抹蒙版局部重绘（Inpaint）与画幅外扩（Outpaint），底部保留生成历史胶片带随时对比回退。",
        "distinguishing_features": [
            "突破纯文生图盲盒抽奖：通过画笔选区蒙版（Mask）精确限定“只重画画面这一块，其余像素 100% 锁定不变”",
            "左侧控制参考图（Style / Character Ref）、构图控制强度、画幅比例与种子（Seed），实现可控商业出图",
            "底部缩略图历史条支持一键将任意候选升采样（Upscale）、抠图或拖入局部精修",
        ],
        "production_use_cases": ["电商主图换背景、模特换装与局部瑕疵修复（Adobe Firefly / Krea）", "品牌概念图、分镜草图与游戏美术资产可控风格化迭代", "视频首尾帧控制生成与多比例封面自动外扩延展"],
        "facets": {"interaction_loop": "author_render", "state_complexity": "rich_document", "collaboration_mode": "human_ai", "build_scope": "engine_heavy", "monetization_fit": "saas_workspace"},
        "ai_invocation": {
            "prompt": "Build a Generative Media & Inpainting Studio: central zoomable image canvas with brush-mask overlay for selective inpainting and outpaint frame handles, left controls for prompt, style/character reference image weights, aspect ratio and seed, and bottom generation history filmstrip.",
            "negative_guardrails": "禁止覆盖原始底图而不保留非破坏性历史版本条；蒙版画笔必须提供清晰的羽化半径与擦除切换。",
            "parameters": {"core_loop": "Paint Mask / Set Refs → Generate Variations → Pick & Upscale", "controls": "Inpaint Mask + Style Ref + Seed"},
        },
        "pairs_with": ["dpf-cre-vector-canvas", "dpf-ai-batch-studio", "dpf-cre-timeline-sequencer"],
        "focus_note": "参考图权重 + 涂抹蒙版局部重绘/外扩 + 历史变体胶片带",
    },
    {
        "id": "dpf-ai-scheduled-agent",
        "name": "定时巡检与事件触发后台智能体",
        "aliases": ["Scheduled & Triggered Background Agent Hub", "Heartbeat / Cron Agent Console"],
        "dimension": "ai-agent",
        "branch": "agent-orchestration",
        "summary": "面向“无人值守持续运转”的后台智能体控制中心：配置定时周期（每日早报/每小时巡检）或外部事件触发器（新邮件/价格异动），定义“无异常则静默（Condition Gate）”规则，并集中审计每次运行日志与 Token 成本。",
        "distinguishing_features": [
            "核心差异于前台单次自主执行体：它按 Cron/事件长期自动唤醒，内置「静默门禁（仅当满足条件才推送通知）」避免每日垃圾轰炸",
            "每条巡检任务显式配置预算上限（Max Runs / Cost Cap）、暂停开关与最近 10 次运行结果状态灯（正常推送 / 条件未触发静默 / 失败）",
            "是将 AI 从“你问一句它答一句的被动工具”升级为“7×24 小时主动值守数字员工”的关键产品形态",
        ],
        "production_use_cases": ["每日行业情报早报、竞品价格变动监控与论文自动巡检推送", "收件箱紧急邮件自动筛查、日程冲突预警与周报自动汇总", "研发构建失败自动诊断与云账单异常波动后台哨兵"],
        "facets": {"interaction_loop": "delegate_verify", "state_complexity": "realtime_async", "collaboration_mode": "human_ai", "build_scope": "fullstack_app", "monetization_fit": "saas_workspace"},
        "ai_invocation": {
            "prompt": "Build a Scheduled & Triggered Background Agent Hub: list of recurring/event-driven agent jobs showing cadence/trigger pill, active/paused toggle, condition-gate rule ('Notify only when...'), recent run-status dots (Notified / Silent / Error), cost cap indicator, and expandable execution log drawer.",
            "negative_guardrails": "禁止缺少一键暂停开关、执行频率上限与历史运行日志就启动后台循环智能体；无异常静默态须与报错态明确区分。",
            "parameters": {"core_loop": "Configure Schedule/Trigger + Condition Gate → Autonomous Run → Silent or Notify → Audit", "guardrail": "Budget cap + Pause switch"},
        },
        "pairs_with": ["dpf-wfl-automation-rules", "dpf-ana-curated-feed", "dpf-ai-human-in-loop"],
        "focus_note": "Cron/事件触发 + 条件静默门禁 + 运行状态灯与成本护栏",
    },
]

# 21 curated symmetric contrast pairs for the 10 new v2.0 items (bringing total from 62 -> 83 pairs)
DPF_CONTRAST_PAIRS_V2 = [
    ("dpf-cre-outliner-graph", "dpf-cre-block-editor", "两者都是高频个人与团队结构化文档知识库工具", "块级富文档以树状页面和富媒体排版见长，适合对外交付与团队 Wiki；大纲双链图谱以可无限缩进节点与 `[[双向反链]]` 见长，适合网状长期研究与碎片灵感复利连接。"),
    ("dpf-cre-outliner-graph", "dpf-cre-infinite-whiteboard", "两者都用于打破线性文档束缚、建立非线性知识连接", "无限画布通过二维空间位置和显式连线做即兴发散聚类；大纲双链图谱保持高密键盘文本输入效率，通过双向链接与局部图谱管理数千条长期沉淀的文字节点。"),
    ("dpf-cre-outliner-graph", "dpf-wfl-bookmark-vault", "两者都是个人知识管理（PKM）体系中的核心底座", "稍后读剪藏库偏“外部资料输入与阅读划线收纳”；大纲双链图谱偏“内化消化、自主重构观点与建立自有知识网络”。"),
    ("dpf-cre-page-builder", "dpf-cre-vector-canvas", "两者都提供可视化拖拽画布与右侧属性检查器排版界面", "矢量设计工坊（Figma）产出静态视觉设计稿，自由度最高但需研发二次切图还原；可视化网页搭建器严格遵循 CSS 盒模型与响应式断点，编辑完直接一键发布线上网站。"),
    ("dpf-cre-page-builder", "dpf-cre-slide-deck-maker", "两者都围绕模块化排版区块快速组装对外展示内容", "幻灯片编排器面向固定 16:9 画幅的线性演讲汇报；可视化网页搭建器面向可滚动、适配桌面/平板/手机三端断点且带交互表单与 SEO 的公开网页。"),
    ("dpf-sim-scenario-planner", "dpf-sim-whatif-calculator", "两者都通过调节关键假设变量预测未来财务或业务结果", "What-If 计算器主打单组滑块瞬时交互与单人快速试算；多情景规划沙盒主打“保守 / 基准 / 激进”多分支覆写并列叠加对比，面向管理层严肃财务与排期决策。"),
    ("dpf-sim-scenario-planner", "dpf-cre-spreadsheet-app", "两者都广泛用于企业财务模型、预算与跑道预测", "电子表格自由度极高但做多情景对比极易复制出脆弱的公式错误；多情景规划沙盒原生内置基准继承与情景覆写机制，把多曲线对比与假设差异一等公民化。"),
    ("dpf-sim-practice-drill", "dpf-sim-interactive-tutorial", "两者都通过动手作答与自动校验来强化学习效果", "分步交互教程侧重“零基础新概念引导教学（左讲右练逐步解锁）”；刷题训练场侧重“高密度反复刻意练习、毫秒级自动判题与错题回流巩固”。"),
    ("dpf-sim-practice-drill", "dpf-sim-spaced-flashcard", "两者都是语言学习与备考中最高频的每日练习形态", "间隔重复闪卡侧重离散记忆点的主动回忆与遗忘曲线排期；交互式训练场侧重真实解题、写代码、造句拼装等带自动判题与错因解析的实操输出。"),
    ("dpf-ana-product-analytics", "dpf-ana-exec-dashboard", "两者都通过核心指标图表呈现业务健康度", "高管经营驾驶舱聚焦宏观收入/毛利/营收结果指标；产品事件漏斗与回放台聚焦微观用户点击路径、步骤流失率与真实操作会话录像，直指产品体验优化。"),
    ("dpf-ana-product-analytics", "dpf-ana-bi-explorer", "两者都用于产品与数据团队下钻追问业务变化原因", "自助式 BI 擅长通用关系表的多维交叉聚合（按地区/品类汇总金额）；产品分析台原生针对“时序行为事件流”优化，擅长步骤漏斗、留存队列与会话回放。"),
    ("dpf-ana-curated-feed", "dpf-ana-semantic-search", "两者都能帮助知识工作者高效获取行业与领域高价值信息", "AI 语义检索是“拉取式（Pull）”——带着明确问题主动搜索直答；智能简报聚合器是“推送/订阅式（Push）”——持续跟踪选定信源并自动聚类去重生成每日增量简报。"),
    ("dpf-ana-curated-feed", "dpf-wfl-bookmark-vault", "两者都常见于个人日常信息摄取与阅读工作流", "智能简报聚合器负责上游“从几十个信源实时扫描、降噪筛选值得看的内容”；知识剪藏库负责下游“把精选好文永久保存、精读划线并归档复用”。"),
    ("dpf-wfl-service-desk", "dpf-wfl-project-tracker", "两者都以编号工单/议题流转状态驱动团队解决事项", "项目追踪器面向内部研发与交付迭代，所有成员共享同一视野；客户工单服务台面向外部客户请求，核心在于 SLA 倒计时与“对外公开回复 vs 对内私密备注”的严格隔离。"),
    ("dpf-wfl-service-desk", "dpf-wfl-inbox-triage", "两者都呈现左队列右会话的高频消息响应处理台", "高频收件箱分拣台侧重个人极速清零（归档/延后/简短回复）；客户工单服务台面向团队协同售后，内置客户自助进度门户、SLA 升级与内部私密协同备注。"),
    ("dpf-wfl-config-vault", "dpf-wfl-converter-utility", "两者都是开发者高频使用的轻量工程效率工具", "单任务转换工具零登录、无状态、用完即走；多环境配置保险库是有状态的安全协同矩阵，核心在于跨环境差异对齐、默认脱敏遮罩与变更审计留痕。"),
    ("dpf-wfl-config-vault", "dpf-cre-spreadsheet-app", "两者都采用规整的行列网格管理键值或结构化数据", "电子表格面向通用数值计算与业务台账，绝不适合存放明文密钥；配置保险库专为环境变量与凭据设计，强制默认密文遮罩、环境列缺失预警与密钥轮换审计。"),
    ("dpf-ai-media-canvas", "dpf-ai-batch-studio", "两者都是 AI 时代高频的视觉与创意资产生成工作台", "批量矩阵工坊强在“批量输入 × 风格网格”高吞吐广撒网挑选；AI 视觉重绘画布强在围绕单张重点画面用蒙版画笔做局部重绘、外扩与参考图精准控制。"),
    ("dpf-ai-media-canvas", "dpf-cre-vector-canvas", "两者都在画布上直接创作和修改视觉设计作品", "矢量设计工坊（Figma）基于确定性路径、图层与精确排版控制像素；AI 视觉重绘画布基于扩散模型、参考图权重与涂抹蒙版按自然语言生成与重绘图像区域。"),
    ("dpf-ai-scheduled-agent", "dpf-ai-autonomous-runner", "两者都由自主智能体在后台调用多种工具完成多步骤任务", "长程执行监视器面向单次即时委派的复杂任务，强调前台过程直播与随时插话纠偏；定时/事件后台智能体面向 7×24 小时周期巡检，强调触发规则、无异常静默门禁与成本护栏。"),
    ("dpf-ai-scheduled-agent", "dpf-wfl-automation-rules", "两者都在后台按定时或外部事件自动触发执行后续动作", "传统规则自动化器（Zapier）执行确定性字段搬运与固定条件分支；后台智能体中心能自主阅读网页/邮件做语义研判，仅在满足复杂判断条件时才整理摘要通知人类。"),
]


DPF_EXTRA_PAIRS = {
    "dpf-cre-vector-canvas": ["dpf-ai-media-canvas"],
    "dpf-cre-page-builder": ["dpf-ai-media-canvas"],
    "dpf-wfl-bookmark-vault": ["dpf-cre-outliner-graph"],
    "dpf-ai-source-notebook": ["dpf-cre-outliner-graph"],
    "dpf-sim-interactive-tutorial": ["dpf-sim-practice-drill"],
    "dpf-sim-spaced-flashcard": ["dpf-sim-practice-drill"],
    "dpf-cre-spreadsheet-app": ["dpf-sim-scenario-planner"],
    "dpf-ana-exec-dashboard": ["dpf-sim-scenario-planner"],
    "dpf-sim-api-playground": ["dpf-wfl-config-vault"],
    "dpf-wfl-automation-rules": ["dpf-wfl-config-vault"],
    "dpf-wfl-crm-pipeline": ["dpf-wfl-service-desk"],
    "dpf-ai-human-in-loop": ["dpf-wfl-service-desk"],
}

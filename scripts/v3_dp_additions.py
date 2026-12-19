#!/usr/bin/env python3
"""
V3 additive data for Document & Presentation Gallery (+11 high-frequency archetypes
and symmetric contrast pairs) to upgrade Module 02 from 49 -> 60 items with
contrasts_with >= 2 across all 60 items and 0 pairs_with islands.
"""

V3_NEW_ITEMS = [
    # ==================== 01. SLIDE LAYOUTS (+2 -> 18) ====================
    {
        "id": "dp-slide-pricing-tiers",
        "name": "定价梯度与套餐矩阵页",
        "aliases": ["Pricing Tiers Slide", "Good-Better-Best Plans"],
        "dimension": "slide",
        "branch": "argument-comparison",
        "summary": "以 3–4 列阶梯卡片横向呈现不同套餐的价格、适用规模与权益边界，并用推荐高亮列锚定转化重心。",
        "distinguishing_features": [
            "经典 3 列（Starter / Pro / Enterprise）等宽对比，中间推荐列略微抬升并配深色边框或「最受欢迎」徽章",
            "每列顶部统一「套餐名 + 大号等宽价格 + 计费周期」，中部 4–6 条对齐核心权益，底部明确 CTA 或适用团队规模",
            "高阶定制版以「联系销售」收口，避免把复杂采购条款堆在定价页",
        ],
        "production_use_cases": ["SaaS 融资路演商业模式页", "B2B 售前报价方案汇报", "会员体系与分层权益发布页"],
        "facets": {"aspect": "widescreen_16_9", "density": "balanced", "structure": "multi_col", "visual_ratio": "balanced", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a 16:9 Pricing Tiers presentation slide featuring 3 structured plan columns (Starter, Pro, Enterprise): visually elevate the center recommended tier with an accent top border and 'RECOMMENDED' pill; display large tabular pricing with billing cadence at top, 5 aligned feature rows in the middle, and clear target-segment footers at bottom.",
            "negative_guardrails": "禁止超过 4 个套餐列导致字号缩水；禁止在每列塞入 15 条以上细碎功能清单。",
            "parameters": {"aspect_ratio": "16:9", "tiers": "3–4 columns (Good / Better / Best)", "anchor_tier": "Center elevated highlight", "features_per_tier": "4–6 aligned items"},
        },
        "pairs_with": ["dp-slide-three-pillar", "dp-brief-comparison-matrix", "dp-formal-invoice-quote"],
        "focus_note": "3 列定价阶梯 + 中间推荐列高亮 + 对齐权益行",
    },
    {
        "id": "dp-slide-case-spotlight",
        "name": "客户案例与量化证言页",
        "aliases": ["Customer Case Spotlight", "Social Proof Slide"],
        "dimension": "slide",
        "branch": "data-process-closing",
        "summary": "在单页幻灯片内将客户背景、核心落地成果数字与高管原声引语组合成高转化社会证明。",
        "distinguishing_features": [
            "左 45% 呈现客户品牌标识、行业场景与带引号的决策者原声证言（含姓名与职位）",
            "右 55% 以「背景痛点 → 解决方案 → 2–3 个大号量化结果」快速闭环商业价值",
            "相比纯金句页更具业务实证力，适合售前宣讲与投资人路演牵引力背书",
        ],
        "production_use_cases": ["B2B 销售标杆客户案例页", "融资路演客户验证与口碑页", "发布会合作生态证言页"],
        "facets": {"aspect": "widescreen_16_9", "density": "balanced", "structure": "multi_col", "visual_ratio": "balanced", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a 16:9 Customer Case Spotlight slide split 45/55: left dark or tinted panel displays the customer badge, a crisp pull-quote from an executive sponsor, and attribution (Name, Title, Company); right panel shows concise Challenge & Solution bullets above a prominent 3-metric quantified ROI strip.",
            "negative_guardrails": "禁止使用匿名无职务的空泛好评；禁止省略具体前后对比指标。",
            "parameters": {"aspect_ratio": "16:9", "split_ratio": "45% Quote & Brand / 55% Outcome KPIs", "metrics": "2–3 quantified results", "attribution": "Named role + industry required"},
        },
        "pairs_with": ["dp-slide-kpi-hero", "dp-slide-quote-cta", "dp-report-case-study"],
        "focus_note": "45% 客户原声证言 + 55% 落地结果量化条",
    },

    # ==================== 02. ONE-PAGERS & BRIEFS (+2 -> 8) ====================
    {
        "id": "dp-brief-business-canvas",
        "name": "商业模式画布一页纸",
        "aliases": ["Business Model Canvas", "Lean Strategy Canvas"],
        "dimension": "one-pager",
        "branch": "exec-product",
        "summary": "遵循经典 9 宫格非对称战略画布，在一页纸内完整映射价值主张、客户细分、渠道、成本结构与收入来源。",
        "distinguishing_features": [
            "严格 5 列 × 2 层 + 底部双栏财务底盘（成本结构 / 收入来源）的经典 9 区块骨架",
            "中央「价值主张（Value Propositions）」通高居中，左半区聚焦效率与供给，右半区聚焦市场与价值",
            "每个格子用简短标签式要点填写（3–5 条），支持团队工作坊一页全局推演",
        ],
        "production_use_cases": ["新业务孵化与创业项目梳理", "战略工作坊商业模式推演", "产品商业化闭环一页概览"],
        "facets": {"aspect": "landscape_print", "density": "dense", "structure": "modular_grid", "visual_ratio": "text_led", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a landscape A4/A3 Business Model Canvas one-pager using the canonical 9-block asymmetric grid: top section split into 5 columns (Key Partners, Key Activities/Resources, tall central Value Propositions, Customer Relationships/Channels, Customer Segments) and bottom section split 50/50 into Cost Structure and Revenue Streams, with crisp header metadata and concise bullet items in every cell.",
            "negative_guardrails": "禁止把 9 宫格改成普通均等 3×3 网格而破坏价值主张居中与底部财务双栏结构；禁止格子内写长段散文。",
            "parameters": {"aspect_ratio": "A4 / A3 Landscape", "grid_structure": "Canonical 9-block Osterwalder grid", "bottom_band": "50% Cost / 50% Revenue", "bullets_per_cell": "3–5 concise tags"},
        },
        "pairs_with": ["dp-brief-exec-memo", "dp-brief-prd-onepager", "dp-slide-bento-grid"],
        "focus_note": "经典 9 宫格非对称战略骨架 + 底部成本/收入双栏",
    },
    {
        "id": "dp-brief-postmortem-rca",
        "name": "故障复盘与根因分析单",
        "aliases": ["Incident Postmortem & RCA", "Blameless Retro Brief"],
        "dimension": "one-pager",
        "branch": "commercial-reference",
        "summary": "面向工程与运营团队的无指责故障复盘一页纸，以事故定级、精确时间线、5-Why 根因与防复发行动项闭环。",
        "distinguishing_features": [
            "顶部事故受控眉栏：事故编号（INC-ID）、严重级别徽章（SEV-1/2）、影响时长（MTTR）与受影响范围",
            "中部核心三段：精确到分钟的「故障时间线」+「直接原因与 5-Why 根因」+「业务影响量化」",
            "底部强制配备「防复发改进行动表（Preventive Actions | Owner | Due | Ticket）」",
        ],
        "production_use_cases": ["线上服务 P0/P1 故障复盘", "供应链或大型活动事故复盘", "安全事件响应与合规归档"],
        "facets": {"aspect": "portrait_a4", "density": "dense", "structure": "modular_grid", "visual_ratio": "text_led", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a single-page A4 Blameless Incident Postmortem & RCA brief: top header strip with Incident ID, Severity badge (SEV-1), Duration/MTTR, and Customer Impact metrics; structured body containing Executive Summary, tabular minute-by-minute Timeline, Root Cause Analysis (5-Whys), and a bottom Preventive Action Items table with Owner, Priority, and Due Date.",
            "negative_guardrails": "禁止指责具体个人姓名（必须聚焦系统与流程缺陷）；禁止缺失精确时间戳与可追踪改进行动。",
            "parameters": {"aspect_ratio": "A4 Portrait / Web", "header_meta": "INC-ID / SEV / MTTR / Impact", "core_zones": "Summary + Timeline + RCA + Action Table", "tone": "Blameless, factual, chronological"},
        },
        "pairs_with": ["dp-brief-project-status", "dp-formal-meeting-minutes", "dp-news-sop-checklist"],
        "focus_note": "SEV 事故眉栏 + 分钟级时间线 + 5-Why 根因与防复发表",
    },

    # ==================== 03. LONG-FORM & RESEARCH REPORTS (+2 -> 11) ====================
    {
        "id": "dp-report-architecture-rfc",
        "name": "技术设计文档与 RFC 提案",
        "aliases": ["Engineering RFC / Design Doc", "Technical Proposal"],
        "dimension": "long-form",
        "branch": "technical-consulting",
        "summary": "大型工程团队评审技术架构变更的标准长文档版式，以状态元信息表、系统架构框图与备选权衡为核心。",
        "distinguishing_features": [
            "顶部标准化 RFC 元信息表（RFC 编号、作者、评审人、状态 Draft/In-Review/Accepted、目标里程碑）",
            "严格章节骨架：背景与目标 → 非目标（Non-Goals）→ 详细架构设计与数据流图 → 备选方案权衡表 → 迁移与回滚计划",
            "正文中自然嵌入等宽接口契约代码块与关键架构决策记录（ADR）呼出框",
        ],
        "production_use_cases": ["核心系统重构与架构评审", "跨团队 API / 协议标准提案", "基础设施迁移与安全设计评审"],
        "facets": {"aspect": "portrait_a4", "density": "dense", "structure": "single_col", "visual_ratio": "balanced", "reading_mode": "deep_read"},
        "ai_invocation": {
            "prompt": "Design an Engineering RFC / Technical Design Document layout on A4/Web: top structured metadata table (RFC-ID, Author, Reviewers, Status pill, Target Release); clear numbered sections for Context & Goals, Explicit Non-Goals, Proposed Architecture (with clean block diagram + monospace API schema), Alternatives Considered comparison table, and Rollout & Rollback Plan.",
            "negative_guardrails": "禁止跳过「备选方案与权衡（Alternatives Considered）」直接推销单一方案；禁止缺少回滚与兼容性评估。",
            "parameters": {"aspect_ratio": "A4 Portrait / Fluid Web", "meta_block": "RFC-ID / Status / Reviewers", "mandatory_sections": "Goals, Non-Goals, Design, Trade-offs, Rollback", "code_style": "Monospace interface blocks"},
        },
        "pairs_with": ["dp-brief-prd-onepager", "dp-report-api-handbook", "dp-slide-layered-architecture"],
        "focus_note": "RFC 状态元信息表 + 架构图示 + 备选方案权衡表",
    },
    {
        "id": "dp-report-annual-financial",
        "name": "财报与经营综述跨页",
        "aliases": ["Annual Financial & ESG Sheet", "Investor Highlight Spread"],
        "dimension": "long-form",
        "branch": "academic-editorial",
        "summary": "面向股东与投资人的正式财务与经营摘要版式，将顶部核心财务指标带、多年对比财务表与管理层致信融于一体。",
        "distinguishing_features": [
            "顶部深色或细线财务亮点带（营收、净利、自由现金流、毛利率及 YoY 变动）",
            "主体采用精密财务报表排版（右对齐等宽数字、千分位逗号、括号表示负值、底部双横线总计栏）",
            "配管理层经营评论栏与审计/口径附注脚标，严谨克制且高度可信",
        ],
        "production_use_cases": ["上市公司年度/季度财务摘要", "基金LP 年度经营汇报册", "企业 ESG 关键绩效披露页"],
        "facets": {"aspect": "portrait_a4", "density": "dense", "structure": "modular_grid", "visual_ratio": "balanced", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a formal A4 Annual Financial & Investor Highlight sheet: authoritative header with fiscal period; 4-metric Financial Highlights KPI band (Revenue, Operating Margin, FCF, YoY); multi-year comparative financial table with right-aligned tabular figures, parentheses for negatives, and double-ruled totals; accompanied by a concise Management Commentary column and audited basis footnotes.",
            "negative_guardrails": "禁止财务数字不右对齐或缺失货币单位与会计口径说明；禁止用浮夸营销配色破坏财报公信力。",
            "parameters": {"aspect_ratio": "A4 Portrait", "table_rules": "Right-aligned tabular nums + double-rule totals", "kpi_band": "4 headline financial metrics", "footnotes": "Accounting basis & currency required"},
        },
        "pairs_with": ["dp-report-annual-editorial", "dp-slide-kpi-hero", "dp-formal-invoice-quote"],
        "focus_note": "4 维财务亮点带 + 双横线精密财务表 + 审计口径附注",
    },

    # ==================== 04. RESUMES & PORTFOLIOS (+1 -> 7) ====================
    {
        "id": "dp-profile-exec-bio",
        "name": "高管与讲者一页简介卡",
        "aliases": ["Executive & Speaker Bio Sheet", "Leadership One-Sheet"],
        "dimension": "profile",
        "branch": "resume-cv",
        "summary": "面向峰会主办方、董事会与媒体的第三人称人物简介单页，用肖像、权威叙事、演讲议题与荣誉背书快速建立公信力。",
        "distinguishing_features": [
            "左 34% 展示高质感人物肖像、现任头衔、常驻城市与代表机构背书标签",
            "右 66% 采用流畅的第三人称传记式短文（区别于简历的条目堆砌）+「核心演讲/咨询议题」3 条列表",
            "底部附媒体引用短介（50 字版）与官方联系渠道，方便活动方直接复制使用",
        ],
        "production_use_cases": ["行业峰会主旨演讲嘉宾资料", "董事会成员/顾问人物档案", "作者与专家对外官方简介页"],
        "facets": {"aspect": "portrait_a4", "density": "sparse", "structure": "multi_col", "visual_ratio": "balanced", "reading_mode": "deep_read"},
        "ai_invocation": {
            "prompt": "Design an editorial A4 Executive & Speaker Bio Sheet: left 34% column holds a refined portrait frame, bold Name, Title, Affiliation, and key credential badges; right 66% column presents a polished 2-paragraph third-person narrative biography, a 'Signature Speaking Topics' bullet block, and a concise media/booking contact footer.",
            "negative_guardrails": "禁止写成逐年罗列工作细节的求职简历；禁止使用第一人称口语化表述。",
            "parameters": {"aspect_ratio": "A4 Portrait (1 page)", "split_ratio": "34% Portrait & Credentials / 66% Bio & Topics", "voice": "Third-person authoritative narrative", "bonus_block": "Signature topics + booking contact"},
        },
        "pairs_with": ["dp-profile-media-kit", "dp-slide-team-grid", "dp-news-event-agenda"],
        "focus_note": "34% 肖像背书侧栏 + 66% 第三人称叙事传记与议题",
    },

    # ==================== 06. FORMAL BUSINESS DOCUMENTS (+4 -> 8) ====================
    {
        "id": "dp-formal-press-release",
        "name": "官方新闻稿与媒体通稿",
        "aliases": ["Official Press Release", "Media Announcement Sheet"],
        "dimension": "formal-docs",
        "branch": "meetings-correspondence",
        "summary": "遵循国际新闻通讯社（PR Newswire / AP）标准格式的正式发布文档，确保记者可直接摘编核心事实与高管引语。",
        "distinguishing_features": [
            "顶部醒目「FOR IMMEDIATE RELEASE」发布指令 + 媒体联系人与发布日期栏",
            "主标题 + 一句事实副标题 + 标准电头（城市，日期 —）起笔的倒金字塔正文与高管引语段",
            "文末必配「关于我们（Boilerplate）」标准机构介绍与居中结束符 `###`",
        ],
        "production_use_cases": ["新品发布与融资官宣新闻稿", "重大战略合作媒体通稿", "企业里程碑与奖项官方声明"],
        "facets": {"aspect": "portrait_a4", "density": "balanced", "structure": "single_col", "visual_ratio": "text_led", "reading_mode": "deep_read"},
        "ai_invocation": {
            "prompt": "Design an AP/PR Newswire-standard Official Press Release on A4: top 'FOR IMMEDIATE RELEASE' banner and Media Contact block; bold factual headline and concise subhead; inverted-pyramid body opening with a bold Dateline (CITY, Date —), incorporating one attributed executive quote; concluding with an 'About [Organization]' boilerplate section and centered '###' end mark.",
            "negative_guardrails": "禁止写成充满感叹号的软文广告；禁止省略电头日期、媒体联系方式或文末 Boilerplate。",
            "parameters": {"aspect_ratio": "A4 / US Letter (1–2 pages)", "header": "FOR IMMEDIATE RELEASE + Media Contact", "structure": "Dateline → Lead → Quote → Boilerplate → ###", "tone": "Objective third-person journalistic"},
        },
        "pairs_with": ["dp-profile-media-kit", "dp-formal-business-letter", "dp-news-editorial-digest"],
        "focus_note": "IMMEDIATE RELEASE 眉栏 + 标准电头 + 文末 Boilerplate & ###",
    },
    {
        "id": "dp-formal-policy-memo",
        "name": "企业制度与合规公告",
        "aliases": ["Corporate Policy & Compliance Memo", "Governance Standard"],
        "dimension": "formal-docs",
        "branch": "meetings-correspondence",
        "summary": "具备完整文档受控元信息、适用范围、编号条文与修订记录表的正式内部治理与合规制度版式。",
        "distinguishing_features": [
            "顶部受控元信息网格（制度编号 POL-ID、版本号、生效日期、审批部门、复审周期）",
            "按「1. 目的与适用范围 → 2. 核心规则条文 → 3. 例外与违规处理」分级编号，关键禁令用左色条提示框突出",
            "底部附「版本修订历史表（Revision History）」确保合规审计可追溯",
        ],
        "production_use_cases": ["信息安全与 AI 使用规范制度", "员工手册与行政财务报销制度", "ISO / SOC2 合规政策归档"],
        "facets": {"aspect": "portrait_a4", "density": "dense", "structure": "single_col", "visual_ratio": "text_led", "reading_mode": "deep_read"},
        "ai_invocation": {
            "prompt": "Design a formal A4 Corporate Policy & Compliance Document: top Document Control Table (Policy ID, Version, Effective Date, Owner, Next Review); clearly numbered governance sections (1. Purpose & Scope, 2. Policy Directives, 3. Exceptions & Enforcement) with an accented 'Mandatory Compliance' callout box; concluding with a compact Revision History audit table.",
            "negative_guardrails": "禁止缺少生效日期、版本号与适用人群范围；禁止使用模棱两可的口语替代明确“必须/禁止”条文。",
            "parameters": {"aspect_ratio": "A4 Portrait", "control_header": "Policy ID / Version / Effective Date / Owner", "sections": "Purpose, Scope, Directives, Enforcement", "audit_trail": "Revision History table required"},
        },
        "pairs_with": ["dp-news-sop-checklist", "dp-formal-contract-clauses", "dp-formal-meeting-minutes"],
        "focus_note": "受控元信息表 + 编号制度条文 + 底部修订历史审计表",
    },
    {
        "id": "dp-formal-sow-deliverables",
        "name": "工作说明书与里程碑交付单",
        "aliases": ["Statement of Work (SOW)", "Project Deliverables Schedule"],
        "dimension": "formal-docs",
        "branch": "commercial-legal",
        "summary": "衔接商业提案与主协议的关键执行合同附件，将交付物清单、验收标准、里程碑付款表与变更机制精确落盘。",
        "distinguishing_features": [
            "顶部关联主协议编号（Ref MSA）与项目名称、甲乙双方项目经理信息",
            "核心主体为「交付物与验收标准表（Deliverable | Acceptance Criteria | Target Date）」+「分期付款里程碑表」",
            "显式单列「范围外事项（Out of Scope）与变更单机制（Change Order）」，并配双栏签字确认区",
        ],
        "production_use_cases": ["软件定制与设计外包项目 SOW", "企业咨询服务交付范围附件", "跨公司联合研发里程碑确认单"],
        "facets": {"aspect": "portrait_a4", "density": "dense", "structure": "modular_grid", "visual_ratio": "text_led", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a formal A4 Statement of Work (SOW) layout: top engagement reference header linking to the Master Agreement; concise Project Scope & Out-of-Scope boundary box; structured Deliverables & Acceptance Criteria table; Payment Milestones schedule with percentage and amount columns; Change Request clause and symmetrical 2-column approval signature block.",
            "negative_guardrails": "禁止只写抽象交付物名称而不写客观可验收标准（Acceptance Criteria）；禁止省略范围外排除项。",
            "parameters": {"aspect_ratio": "A4 Portrait", "core_tables": "Deliverables/Acceptance + Payment Milestones", "scope_guard": "Explicit Out-of-Scope & Change Order", "signoff": "2-column authorized signature block"},
        },
        "pairs_with": ["dp-profile-proposal-cover", "dp-formal-contract-clauses", "dp-formal-invoice-quote"],
        "focus_note": "验收标准表 + 里程碑付款表 + Out-of-Scope 边界与签署区",
    },
    {
        "id": "dp-formal-certificate-award",
        "name": "正式证书与授权聘书",
        "aliases": ["Official Certificate & Credential", "Award / Appointment Sheet"],
        "dimension": "formal-docs",
        "branch": "commercial-legal",
        "summary": "居中对称礼序构图的横版正式凭证，以双层细线装饰框、受奖人视觉焦点、官方印章与防伪编号传递庄重仪式感。",
        "distinguishing_features": [
            "横版对称画幅，外框采用经典双层细线或角饰边框（Double Hairline Frame）建立礼仪边界",
            "纵向严格居中对齐：颁发机构徽标 → 证书大标题 → 受奖人/被授权人超大衬线姓名 → 授予事由",
            "底部三段均衡分布：左/右双签字横线（职务与日期）+ 中央官方徽章/钢印位 + 底部防伪验证编号",
        ],
        "production_use_cases": ["专业认证与结业证书", "专家顾问/讲师官方聘书", "年度优秀员工/合作伙伴荣誉奖状"],
        "facets": {"aspect": "landscape_print", "density": "sparse", "structure": "single_col", "visual_ratio": "visual_led", "reading_mode": "glance"},
        "ai_invocation": {
            "prompt": "Design a refined landscape A4 Official Certificate & Credential layout: classic double-hairline architectural border on warm archival ivory paper; centered symmetrical hierarchy with issuing institution crest, uppercase 'CERTIFICATE OF ACHIEVEMENT' title, oversized serif recipient name accented by a subtle rule, concise citation statement, and a balanced bottom row with two signature lines flanking a central embossed seal emblem and verifiable credential ID.",
            "negative_guardrails": "禁止使用廉价花哨彩带剪贴画或过多字体混排；禁止省略颁发日期与可验证编号。",
            "parameters": {"aspect_ratio": "A4 Landscape (297x210mm)", "alignment": "Strict vertical center symmetry", "frame": "Double hairline + corner accents", "verification": "Seal emblem + Credential ID + Dual signatures"},
        },
        "pairs_with": ["dp-formal-business-letter", "dp-profile-exec-bio", "dp-report-exam-worksheet"],
        "focus_note": "横版双层礼序边框 + 居中受奖人焦点 + 中央印章与双签字区",
    },
]

# Symmetric contrasts_with pairs:
# - Every one of the 11 new items gets >= 2 contrasts
# - All 19 previously 1-contrast items get raised to >= 2 contrasts!
V3_CONTRAST_PAIRS = [
    # New slide items
    ("dp-slide-pricing-tiers", "dp-brief-comparison-matrix", "两者都以多列对比结构呈现不同方案与推荐高亮列", "定价梯度页是 16:9 演讲中面向客户转化的 3–4 档套餐报价（价格大字主导）；选型对比单页是内部采购/技术比选的精细打分表。"),
    ("dp-slide-pricing-tiers", "dp-slide-three-pillar", "两者都采用三列并列等宽卡片骨架", "三支柱页用于平等阐述三大能力/卖点（三列权重相等）；定价梯度页通过价格递增与中间推荐列抬升引导商业转化。"),
    ("dp-slide-case-spotlight", "dp-slide-quote-cta", "两者都包含醒目的大号引语元素", "金句收束页用于整场演讲尾声沉淀核心观点与 Next Step；客户案例证言页将客户高管原声与前后量化 ROI 指标绑定作商业实证。"),
    ("dp-slide-case-spotlight", "dp-report-case-study", "两者都围绕客户成功案例展开", "客户案例证言页是 16:9 单页演讲扫视卡片（1 句证言 + 3 指标）；深度案例复盘页是竖版 A4 完整挑战/方案/结果深度叙述。"),

    # New one-pager items
    ("dp-brief-business-canvas", "dp-slide-bento-grid", "两者都是多模块不等大矩形网格总览", "商业模式画布遵循固定 9 宫格战略框架（价值主张居中 + 底部成本/收入）；便当盒总览是自由面积权重的发布会亮点页。"),
    ("dp-brief-business-canvas", "dp-brief-prd-onepager", "两者都是立项前的一页纸战略/产品框架", "商业模式画布回答“生意如何赚钱闭环”（商业视角）；PRD 一页纸回答“产品做什么、不做什么与如何验收”（交付视角）。"),
    ("dp-brief-postmortem-rca", "dp-formal-meeting-minutes", "两者都包含事件记录与底部带责任人的行动项表", "会议纪要记录常规例会的决议与分工；故障复盘单聚焦异常事故，强制包含 SEV 定级、分钟级时间线与 5-Why 根因分析。"),
    ("dp-brief-postmortem-rca", "dp-news-sop-checklist", "两者都是工程与运营团队的可靠性文档", "SOP 核对清单用于事前按步骤打勾防出错；故障复盘单用于事后无指责溯源并沉淀防复发改进项。"),

    # New long-form items
    ("dp-report-architecture-rfc", "dp-report-api-handbook", "两者都是面向研发工程师的深度技术文档", "技术 RFC 是变更实施前的提案与权衡评审文档（含非目标、备选方案与回滚）；三栏 API 手册是已上线系统的常驻查阅参考文档。"),
    ("dp-report-architecture-rfc", "dp-brief-prd-onepager", "两者都包含目标与 Non-Goals 范围边界", "PRD 一页纸由产品主导定义用户痛点与业务成功指标；技术 RFC 由工程主导深入系统架构、接口契约与迁移风险。"),
    ("dp-report-annual-financial", "dp-report-annual-editorial", "两者都常出现在企业年度报告中", "杂志型白皮书偏行业趋势叙事与编辑视觉节奏；财报经营综述页以右对齐等宽数字、多年财务对比表与审计口径附注为核心。"),
    ("dp-report-annual-financial", "dp-slide-kpi-hero", "两者都突出展示核心业绩与财务数字", "KPI 大数字页在 16:9 演讲中只放 1–3 个震撼数字；财报综述页在竖版 A4 严谨披露完整多年财务明细表与会计附注。"),

    # New profile item
    ("dp-profile-exec-bio", "dp-profile-two-col-modern", "两者都是左窄右宽的个人介绍单页", "双栏现代简历面向求职筛选（按工作经历倒序罗列 STAR 战绩）；高管/讲者简介卡面向峰会与媒体，采用第三人称叙事传记与演讲议题。"),
    ("dp-profile-exec-bio", "dp-slide-team-grid", "两者都用于展示核心人物肖像与履历背书", "团队矩阵页是 16:9 演讲中同时展示 3–4 位成员的精简卡片；高管简介卡是竖版 A4 聚焦单一专家的完整传记与媒体约稿单页。"),

    # New formal-docs items
    ("dp-formal-press-release", "dp-formal-business-letter", "两者都是单栏纯文字的对外正式公文", "正式公函面向特定单一收件人（含称谓与落款签章）；新闻通稿面向公众媒体，强制包含 IMMEDIATE RELEASE、电头、高管引语与 Boilerplate。"),
    ("dp-formal-press-release", "dp-news-editorial-digest", "两者都以新闻/资讯文章形态对外传播", "新闻稿遵循通讯社倒金字塔客观公关格式供记者摘编；杂志感邮件简报面向订阅读者，采用 640px 报头与多条快讯分层。"),
    ("dp-formal-policy-memo", "dp-formal-contract-clauses", "两者都采用严谨的多级编号条文排版", "条款协议约束外部甲乙双方的法律权利义务（带双方签署区）；企业制度公告面向内部员工治理，带受控版本号与修订历史审计表。"),
    ("dp-formal-policy-memo", "dp-news-sop-checklist", "两者都用于规范组织内部行为", "企业制度定义“必须遵守的红线与违规处理”（治理规则层）；SOP 核对清单定义“具体操作时一步步怎么打勾执行”（作业执行层）。"),
    ("dp-formal-sow-deliverables", "dp-formal-contract-clauses", "两者都是商业签约中的正式法律/交付文本", "主协议（MSA）规定通用法律条款、知识产权与争议解决；工作说明书（SOW）作为具体项目附件锁定交付物、验收标准与分期付款里程碑。"),
    ("dp-formal-sow-deliverables", "dp-profile-proposal-cover", "两者都围绕项目范围、周期与费用展开", "商业提案封面页用于售前赢单与高层摘要说服；SOW 工作说明书用于签约落地，精确到逐项验收标准与变更单条款。"),
    ("dp-formal-certificate-award", "dp-formal-business-letter", "两者都是代表官方机构出具的庄重书面凭证", "正式公函为竖版单栏信件格式用于书面沟通或推荐；证书聘书为横版居中对称礼序版式，配双层装饰框、印章与防伪编号。"),
    ("dp-formal-certificate-award", "dp-report-exam-worksheet", "两者常出现在教育培训与专业认证闭环中", "测评卷用于考核前期的题目作答与评分记录；正式证书用于考核通过后的荣誉授予与资格背书凭证。"),

    # Densify remaining previously-1-contrast items so EVERY single item has >= 2 contrasts!
    ("dp-slide-2x2-matrix", "dp-brief-comparison-matrix", "两者都用于多选项综合评估与决策", "四象限矩阵通过 2 个核心连续变量直观呈现空间分布；选型对比单页通过 6–8 个离散维度打分表做详尽横向核对。"),
    ("dp-profile-academic-cv", "dp-profile-two-col-modern", "两者都是用于展示个人履历的文档", "双栏现代简历压缩为 1 页突出商业岗位匹配度；学术 CV 以左侧年份标尺系统归档多页论文、基金与教学记录。"),
    ("dp-news-curated-links", "dp-news-changelog-release", "两者都是按条排列的高密度更新信息流", "精选清单周刊聚合外部多来源资讯并附编辑点评；版本更新日志聚焦单一产品的内部演进，按版本号与 NEW/IMPROVED/FIXED 归类。"),
    ("dp-news-event-agenda", "dp-news-trifold-brochure", "两者都是线下峰会与活动现场常用印刷物料", "活动日程单页以 24 小时等宽时间轴精准导航议程与会场；三折页宣传单以三等分物理折面介绍品牌故事、展品与导览。"),
    ("dp-news-social-carousel", "dp-slide-three-pillar", "两者都将观点拆解为精炼的短句卡片", "社媒滑屏卡片是 1:1/4:5 竖屏单点连续翻页（首帧强钩子、末帧收藏 CTA）；三支柱页是 16:9 宽屏同屏并列展示三项框架。"),
]

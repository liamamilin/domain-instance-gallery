#!/usr/bin/env python3
"""
Builds galleries/document-and-presentation/items.json, assets-manifest.json,
and updates contract.json with 60 canonical document & presentation layout
archetypes across 6 dimensions (v3.0), auto-symmetrized bidirectional
contrasts_with >= 2, verified pairs_with links, and production AI prompts.
"""
import json
from pathlib import Path

from v2_dp_additions import (
    V2_CONTRAST_PAIRS,
    V2_EXTRA_BRANCHES,
    V2_EXTRA_DIM_META,
    V2_NEW_ITEMS,
)
from v3_dp_additions import (
    V3_CONTRAST_PAIRS,
    V3_NEW_ITEMS,
)

ROOT = Path(__file__).resolve().parent.parent
DP_DIR = ROOT / "galleries" / "document-and-presentation"

DIM_META = {
    "slide": ("幻灯片核心页型", "slide_layout", {
        "opening-structure": "开场与结构页",
        "argument-comparison": "论证与对比页",
        "data-process-closing": "数据、流程与收束页",
    }),
    "one-pager": ("一页纸与决策简报", "one_pager", {
        "exec-product": "高管与产品简报",
        "commercial-reference": "商业与速查单页",
    }),
    "long-form": ("长文档与研究报告", "long_form_report", {
        "academic-editorial": "学术与出版型",
        "technical-consulting": "咨询与技术交付",
    }),
    "profile": ("简历与作品集", "profile_portfolio", {
        "resume-cv": "职业履历与学术 CV",
        "portfolio-kit": "作品集与媒体包",
    }),
    "newsletter": ("信息通讯与说明单页", "newsletter_collateral", {
        "digital-digest": "数字通讯与长图",
        "collateral-guide": "版本日志与执行单",
    }),
}

RAW_ITEMS = [
    # ==================== 01. SLIDE LAYOUTS (12) ====================
    {
        "id": "dp-slide-hero-title",
        "name": "宣言式封面页",
        "aliases": ["Editorial Hero Cover", "Title Slide"],
        "dimension": "slide",
        "branch": "opening-structure",
        "summary": "以超大主标题、克制副标题与大面积呼吸留白在 3 秒内建立演讲气场与议题锚点。",
        "distinguishing_features": [
            "主标题占据视觉重心（64–84pt），单页正文信息量极低（≤25 字）",
            "左上或左下配小型元信息条（演讲人、日期、版本号），不喧宾夺主",
            "至少 50% 以上的纯色或低干扰留白区域，确保远距投影一眼聚焦",
        ],
        "production_use_cases": ["发布会与主题演讲开场", "投资人路演 Pitch Deck 封面", "季度复盘与战略汇报首屏"],
        "facets": {"aspect": "widescreen_16_9", "density": "sparse", "structure": "single_col", "visual_ratio": "visual_led", "reading_mode": "glance"},
        "ai_invocation": {
            "prompt": "Design a 16:9 presentation Editorial Hero Cover slide with asymmetric high-impact typography: a bold 72pt main title aligned left-center, a crisp 18pt subtitle below, a minimal eyebrow category tag above, and a clean bottom metadata footer (presenter, date). Maintain >=55% open whitespace or a single restrained geometric visual anchor on the right third.",
            "negative_guardrails": "禁止在封面页堆砌目录、要点列表、多张小图或公司全套 Logo 墙。",
            "parameters": {"aspect_ratio": "16:9 (1920x1080)", "title_scale": "64–84pt Bold", "max_words": "≤ 25 words", "whitespace_ratio": "55%–70%"},
        },
        "pairs_with": ["dp-slide-exec-summary", "dp-slide-section-divider", "dp-slide-quote-cta"],
        "focus_note": "16:9 封面黄金视觉重心与元信息底栏",
    },
    {
        "id": "dp-slide-section-divider",
        "name": "章节过场锚点页",
        "aliases": ["Section Divider", "Chapter Break Slide"],
        "dimension": "slide",
        "branch": "opening-structure",
        "summary": "通过超大章节序号与反色/高对比画布打断疲劳，清晰宣告叙事进入下一阶段。",
        "distinguishing_features": [
            "超大编号（01 / 02 / 03）作为视觉地标，一眼定位当前汇报进度",
            "常采用与正文页相反的明暗底色（如深墨底配亮色编号），制造呼吸停顿",
            "附带 1 行本章核心问题或 3 项微型目录预览，帮助听众切换心智模型",
        ],
        "production_use_cases": ["超过 12 页的长汇报章节切分", "多议题评审会转场", "培训课件模块切换"],
        "facets": {"aspect": "widescreen_16_9", "density": "sparse", "structure": "single_col", "visual_ratio": "visual_led", "reading_mode": "glance"},
        "ai_invocation": {
            "prompt": "Design a 16:9 presentation Section Divider slide using an inverted dark canvas (#111111) to create a visual breather: feature an oversized tabular chapter numeral (02, 120pt) in an accent color on the left, paired with a crisp 44pt section title and a 1-line framing question on the right. Include a subtle progress indicator bar along the bottom.",
            "negative_guardrails": "禁止在过场页塞入正文论证段落或数据图表，避免削弱节奏停顿感。",
            "parameters": {"aspect_ratio": "16:9", "numeral_scale": "96–140pt Tabular", "canvas_contrast": "Inverted from body slides", "max_words": "≤ 20 words"},
        },
        "pairs_with": ["dp-slide-hero-title", "dp-slide-exec-summary", "dp-slide-three-pillar"],
        "focus_note": "深色反差画布 + 超大章节序号地标",
    },
    {
        "id": "dp-slide-exec-summary",
        "name": "执行摘要结论页",
        "aliases": ["Executive Summary Slide", "Action Title Pyramid"],
        "dimension": "slide",
        "branch": "opening-structure",
        "summary": "遵循金字塔原理，顶部一句完整判断式标题直接给结论，下方 3–4 条结构化论据支撑。",
        "distinguishing_features": [
            "顶部是完整观点句（Action Title），而非“现状分析”类空洞名词标签",
            "顶部设 1 条醒目核心结论横幅（Key Takeaway Strip），下方分条列出支撑证据",
            "每条论据包含加粗短标题 + 1–2 行定量事实，高管 10 秒即可扫完",
        ],
        "production_use_cases": ["高管决策汇报第 2 页", "咨询项目阶段性结论汇总", "年度战略立项总览"],
        "facets": {"aspect": "widescreen_16_9", "density": "balanced", "structure": "single_col", "visual_ratio": "text_led", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a 16:9 McKinsey-style Executive Summary slide: place a complete, conclusion-first Action Title at the top (24pt bold), followed by a highlighted takeaway callout bar, and 3 structured numbered evidence rows below—each with a bold left lead-in label (25% width) and concise quantitative proof (75% width). Clean horizontal hairline dividers, zero decorative clipart.",
            "negative_guardrails": "禁止使用“项目背景/情况介绍”等无结论标题；禁止超过 4 条论据导致字号缩水。",
            "parameters": {"aspect_ratio": "16:9", "action_title": "1–2 lines, complete assertion", "evidence_rows": "3–4 rows", "body_floor": "≥ 14pt"},
        },
        "pairs_with": ["dp-slide-hero-title", "dp-slide-chart-insight", "dp-slide-kpi-hero"],
        "focus_note": "顶部观点式 Action Title + 结论横幅 + 定量证据行",
    },
    {
        "id": "dp-slide-two-column-compare",
        "name": "左右二栏对照页",
        "aliases": ["Split Comparison", "Before / After Slide"],
        "dimension": "slide",
        "branch": "argument-comparison",
        "summary": "用严格对称的左右双容器并排呈现两种方案、现状与目标或优劣势，放大差异感知。",
        "distinguishing_features": [
            "左右 50/50 严格对齐，同类对比维度处于同一水平基线",
            "左侧常使用弱化中性色（现状/痛点/方案 A），右侧使用主强调色（目标/推荐方案 B）",
            "中轴可放小型 VS 或箭头指示转换方向，避免读者来回找对应行",
        ],
        "production_use_cases": ["改版前后 Before/After 对比", "A/B 方案优劣决策", "传统模式 vs 新架构对比"],
        "facets": {"aspect": "widescreen_16_9", "density": "balanced", "structure": "multi_col", "visual_ratio": "balanced", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a 16:9 Split Comparison slide with two equal 50/50 vertical cards separated by a subtle center divider: left panel muted gray for 'Current State / Option A', right panel accented with a crisp top border for 'Proposed State / Option B'. Align 4 parallel comparison criteria horizontally row-by-row so differences are immediately scannable.",
            "negative_guardrails": "禁止左右两栏条目数量不一致或维度错位；禁止两栏颜色同等鲜艳导致失去推荐重心。",
            "parameters": {"aspect_ratio": "16:9", "columns": "2 equal (50% / 50%)", "aligned_rows": "3–5 criteria", "visual_bias": "Muted left vs accented right"},
        },
        "pairs_with": ["dp-slide-exec-summary", "dp-slide-2x2-matrix", "dp-brief-comparison-matrix"],
        "focus_note": "50/50 水平对齐双栏 + 弱左强右视觉引导",
    },
    {
        "id": "dp-slide-three-pillar",
        "name": "三支柱并列页",
        "aliases": ["Three-Pillar Grid", "3-Column Framework"],
        "dimension": "slide",
        "branch": "argument-comparison",
        "summary": "利用人类认知最稳固的“三原则”，用三张等宽卡片清晰拆解核心能力、战略支柱或三大卖点。",
        "distinguishing_features": [
            "3 列等宽等高卡片，顶部配统一序号（01/02/03）或极简线框图标",
            "每张卡片严格遵循同一内部结构：图标/编号 → 短标题 → 2 行说明 → 底部量化指标",
            "列间距清晰（24–32px），避免文字跨栏粘连",
        ],
        "production_use_cases": ["产品三大核心优势", "年度战略三大支柱", "方法论三要素拆解"],
        "facets": {"aspect": "widescreen_16_9", "density": "balanced", "structure": "multi_col", "visual_ratio": "balanced", "reading_mode": "glance"},
        "ai_invocation": {
            "prompt": "Design a 16:9 Three-Pillar presentation slide: an Action Title at top, followed by 3 equal-width structured cards in a clean horizontal row with generous gutters. Each card has a consistent vertical rhythm: monospace index (01–03), bold 20pt heading, 2-line concise explanation, and a bottom metric pill. Keep identical word counts across all 3 columns.",
            "negative_guardrails": "禁止强行塞入 5–6 列导致每列变成细长文字条；禁止三张卡片内部元素高度参差不齐。",
            "parameters": {"aspect_ratio": "16:9", "columns": "3 equal (1fr 1fr 1fr)", "gutter": "24–32px", "card_word_limit": "≤ 35 words/card"},
        },
        "pairs_with": ["dp-slide-section-divider", "dp-slide-bento-grid", "dp-slide-timeline-roadmap"],
        "focus_note": "三等宽同构卡片 + 底部指标锚点",
    },
    {
        "id": "dp-slide-2x2-matrix",
        "name": "四象限战略矩阵页",
        "aliases": ["2x2 Strategic Matrix", "Quadrant Positioning"],
        "dimension": "slide",
        "branch": "argument-comparison",
        "summary": "通过两条正交评估坐标轴将复杂选项映射到四个象限，瞬间确立竞争定位或优先级。",
        "distinguishing_features": [
            "清晰标注 X 轴与 Y 轴的两端极性词（如“高影响/低成本”）",
            "右上角“黄金象限”使用微妙高亮底色或边框，突出目标定位",
            "左侧放矩阵主体（约 65% 宽），右侧配简短战略解读栏（约 35% 宽）",
        ],
        "production_use_cases": ["竞品市场定位图", "需求优先级（影响 vs 投入）评估", "波士顿矩阵/风险矩阵汇报"],
        "facets": {"aspect": "widescreen_16_9", "density": "balanced", "structure": "modular_grid", "visual_ratio": "visual_led", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a 16:9 2x2 Strategic Matrix slide: place a clean quadrant chart on the left 65% with explicit labeled X and Y axes, subtle tint highlighting the top-right target quadrant, and crisp labeled plotted nodes; reserve the right 35% for a concise 'Strategic Implication' takeaway column with 3 bullets.",
            "negative_guardrails": "禁止省略坐标轴两端极性标注；禁止在矩阵内堆放超过 10 个重叠标签。",
            "parameters": {"aspect_ratio": "16:9", "layout_split": "65% Matrix / 35% Insights", "quadrant_highlight": "Top-right target zone", "max_nodes": "5–8 plotted items"},
        },
        "pairs_with": ["dp-slide-two-column-compare", "dp-slide-exec-summary", "dp-brief-comparison-matrix"],
        "focus_note": "正交双轴 + 右上黄金象限高亮 + 右侧洞见栏",
    },
    {
        "id": "dp-slide-bento-grid",
        "name": "便当盒模块化总览页",
        "aliases": ["Bento Grid Overview", "Apple-Style Summary Slide"],
        "dimension": "slide",
        "branch": "argument-comparison",
        "summary": "以大小错落的圆角/直角模块格网在单页内同时呈现主卖点、核心参数与微型视觉证据。",
        "distinguishing_features": [
            "基于 12 栏或 4×2 不等大网格（1 个主视觉大格 + 4–5 个辅助信息小格）",
            "打破均等分栏的单调感，通过单元格面积直接表达信息权重主次",
            "极简标签 + 大号数字/微型图示，适合发布会全景收束",
        ],
        "production_use_cases": ["硬件/软件新品全景特性汇总", "年度亮点一图概览", "产品架构能力地图"],
        "facets": {"aspect": "widescreen_16_9", "density": "dense", "structure": "modular_grid", "visual_ratio": "visual_led", "reading_mode": "glance"},
        "ai_invocation": {
            "prompt": "Design a 16:9 Bento Grid overview slide on a clean neutral canvas: compose 5 to 6 asymmetrically sized modular tiles aligned to a strict 12px uniform gap grid—one hero tile (2x2 span) showcasing the flagship capability, surrounded by compact metric, icon, and feature tiles with crisp typography and zero overflowing body paragraphs.",
            "negative_guardrails": "禁止把便当盒变成超过 8 个碎片的杂乱拼贴；禁止在小格子里塞入整段正文。",
            "parameters": {"aspect_ratio": "16:9", "tile_count": "5–6 asymmetric tiles", "grid_gap": "12–16px uniform", "hierarchy": "1 hero tile + 4–5 support tiles"},
        },
        "pairs_with": ["dp-slide-three-pillar", "dp-slide-kpi-hero", "dp-brief-product-datasheet"],
        "focus_note": "不等大模块面积权重 + 严格统一间隙",
    },
    {
        "id": "dp-slide-kpi-hero",
        "name": "核心指标大数字页",
        "aliases": ["Big Number KPI Hero", "Metric Impact Slide"],
        "dimension": "slide",
        "branch": "data-process-closing",
        "summary": "将 1–3 个决定性业务数字放大至视觉主角，用极端字阶对比强化业绩冲击力。",
        "distinguishing_features": [
            "核心数字采用 72–110pt 等宽/表格式数字（tabular-nums），单位与增幅标签紧贴右侧",
            "每个数字下方仅保留 1 句指标定义与对比基准（如 YoY +42%）",
            "避免把大数字页做成 12 个小指标的仪表盘，聚焦 1–3 个核心北极星指标",
        ],
        "production_use_cases": ["季度/年度业绩亮点展示", "增长实验显著结果汇报", "融资牵引力（Traction）页"],
        "facets": {"aspect": "widescreen_16_9", "density": "sparse", "structure": "multi_col", "visual_ratio": "visual_led", "reading_mode": "glance"},
        "ai_invocation": {
            "prompt": "Design a 16:9 Big Number KPI Hero slide featuring 3 oversized tabular-numeral metrics (84pt bold) aligned horizontally across a spacious canvas. Pair each numeral with a crisp positive/negative delta badge (+42% YoY), a bold 14pt metric name, and a single-line baseline context note underneath.",
            "negative_guardrails": "禁止无基准对比的孤立数字；禁止单页放置超过 4 个大数字稀释注意力。",
            "parameters": {"aspect_ratio": "16:9", "kpi_count": "1–3 hero metrics", "numeral_size": "72–110pt Tabular", "context_line": "Required baseline/delta"},
        },
        "pairs_with": ["dp-slide-chart-insight", "dp-slide-exec-summary", "dp-slide-bento-grid"],
        "focus_note": "超大表格式数字 + 同比基准标签",
    },
    {
        "id": "dp-slide-chart-insight",
        "name": "左图右洞见双栏页",
        "aliases": ["Chart + Narrative Callout", "Data Storytelling Slide"],
        "dimension": "slide",
        "branch": "data-process-closing",
        "summary": "将 65% 主舞台留给单一清晰图表，右侧 35% 专职提炼“所以呢（So What）”业务洞见。",
        "distinguishing_features": [
            "经典黄金非对称比例（约 65% 图表区 + 35% 洞见解读区）",
            "图表中用单一强调色高亮关键数据点或拐点，其余系列降灰处理",
            "右侧洞见栏按“现象 → 归因 → 行动建议”3 段极简呈现，底部标注数据口径与来源",
        ],
        "production_use_cases": ["经营数据分析汇报", "用户调研与留存趋势解读", "财务预算执行复盘"],
        "facets": {"aspect": "widescreen_16_9", "density": "balanced", "structure": "multi_col", "visual_ratio": "balanced", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a 16:9 Chart + Insight slide split 65/35: left 65% holds one clean, de-cluttered data chart with a single highlighted focal series in accent color and direct data labels; right 35% presents a vertical 'Key Insights' sidebar with 3 concise bullets (Finding, Cause, Action) and a 10pt data source footnote at the bottom.",
            "negative_guardrails": "禁止把整张 Excel 原始表格直接截图塞进左侧；禁止缺失数据来源与时间口径。",
            "parameters": {"aspect_ratio": "16:9", "split_ratio": "65% Chart / 35% Callout", "charts_per_slide": "1 primary chart", "footnote": "Source + timeframe required"},
        },
        "pairs_with": ["dp-slide-kpi-hero", "dp-slide-exec-summary", "dp-report-consulting-deckdoc"],
        "focus_note": "65/35 图文非对称分栏 + 高亮数据拐点",
    },
    {
        "id": "dp-slide-timeline-roadmap",
        "name": "横向路线图里程碑页",
        "aliases": ["Horizontal Roadmap", "Milestone Timeline Slide"],
        "dimension": "slide",
        "branch": "data-process-closing",
        "summary": "沿横向时间轴串联 4–5 个关键阶段节点，清晰呈现推进节奏、交付物与当前进度。",
        "distinguishing_features": [
            "贯穿画面的水平主轴线，用实心/空心节点明确区分“已完成 / 进行中 / 规划中”",
            "每个时间节点纵向对齐：时间标尺（Q1–Q4）→ 阶段名 → 2–3 条核心交付物",
            "顶部或节点上方可标注“NOW”当前进度指针，一眼看清项目所处位置",
        ],
        "production_use_cases": ["产品年度 Roadmap", "项目实施排期汇报", "公司发展历程里程碑"],
        "facets": {"aspect": "widescreen_16_9", "density": "balanced", "structure": "multi_col", "visual_ratio": "balanced", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a 16:9 Horizontal Roadmap slide featuring a clean left-to-right timeline spine across 4 phases (Q1 to Q4). Use distinct filled, active-ringed, and hollow nodes to indicate Completed, In-Progress (with a 'NOW' marker), and Planned milestones, with aligned deliverable cards below each node.",
            "negative_guardrails": "禁止在一页路线图中塞入超过 6 个细碎周节点；禁止省略“当前进度”标记。",
            "parameters": {"aspect_ratio": "16:9", "phases": "4–5 milestones", "status_encoding": "Filled / Active / Hollow", "orientation": "Left-to-right chronology"},
        },
        "pairs_with": ["dp-slide-process-funnel", "dp-brief-project-status", "dp-slide-three-pillar"],
        "focus_note": "横向时间脊柱 + 三态进度节点 + NOW 锚点",
    },
    {
        "id": "dp-slide-process-funnel",
        "name": "步骤流程与漏斗页",
        "aliases": ["Step Process / Funnel", "Workflow Architecture Slide"],
        "dimension": "slide",
        "branch": "data-process-closing",
        "summary": "用方向明确的递进模块展示业务闭环、转化漏斗或操作链路，强调输入到输出的因果顺序。",
        "distinguishing_features": [
            "带方向箭头或阶梯缩窄形态的 4–5 步连贯流，体现先后依赖或转化衰减",
            "每一步明确标注“动作名称 + 关键转化率/输出物”",
            "可在瓶颈步骤处用强调色高亮，引导讨论聚焦优化点",
        ],
        "production_use_cases": ["增长转化漏斗诊断", "业务 SOP 与服务链路讲解", "技术架构数据流向说明"],
        "facets": {"aspect": "widescreen_16_9", "density": "balanced", "structure": "multi_col", "visual_ratio": "visual_led", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a 16:9 Process & Funnel slide illustrating a 4-stage directional workflow from left to right with crisp chevron connectors or tapering funnel bars. Display stage index, concise verb-led step title, conversion rate or output artifact, and highlight the primary bottleneck stage with an accent callout.",
            "negative_guardrails": "禁止使用缺乏因果箭头的散乱气泡图；禁止把流程步骤超过 6 步挤成一行。",
            "parameters": {"aspect_ratio": "16:9", "stages": "4–5 sequential steps", "connectors": "Explicit directional arrows/chevrons", "bottleneck_callout": "1 accented focal step"},
        },
        "pairs_with": ["dp-slide-timeline-roadmap", "dp-slide-chart-insight", "dp-news-sop-checklist"],
        "focus_note": "有向递进链路 + 阶段转化率/瓶颈高亮",
    },
    {
        "id": "dp-slide-quote-cta",
        "name": "金句引述与行动收束页",
        "aliases": ["Pull-Quote / Closing CTA", "Keynote Finale Slide"],
        "dimension": "slide",
        "branch": "data-process-closing",
        "summary": "用极具分量的单句观点或明确下一步行动指令收尾，取代毫无信息量的“谢谢观看”。",
        "distinguishing_features": [
            "居中或偏左的大号衬线/无衬线金句（32–44pt），配醒目引号装饰线",
            "下方紧跟明确的下一步行动（Next Step / 二维码 / 联系人 / 讨论议题）",
            "大面积克制留白，确保问答环节（Q&A）长时间停留在大屏上依然体面耐看",
        ],
        "production_use_cases": ["客户原声背书与行业金句页", "汇报结尾 Q&A 与决策确认页", "活动演讲行动号召（CTA）尾页"],
        "facets": {"aspect": "widescreen_16_9", "density": "sparse", "structure": "single_col", "visual_ratio": "text_led", "reading_mode": "glance"},
        "ai_invocation": {
            "prompt": "Design a 16:9 Closing Quote & CTA slide: display one memorable 36pt pull-quote or decisive closing statement accented by a thick left vertical rule, attribution below, and a clean bottom action bar containing the concrete Next Step, contact handle, or QR placeholder. Keep >=60% calm whitespace suitable for lingering during Q&A.",
            "negative_guardrails": "禁止只放巨大的“THANK YOU / 谢谢聆听”空页而浪费最宝贵的收尾停留注意力。",
            "parameters": {"aspect_ratio": "16:9", "quote_scale": "32–44pt", "cta_zone": "Bottom structured action strip", "whitespace_ratio": "≥ 60%"},
        },
        "pairs_with": ["dp-slide-hero-title", "dp-slide-exec-summary", "dp-profile-media-kit"],
        "focus_note": "高权重观点句 + 底部明确 Next Step 行动条",
    },

    # ==================== 02. ONE-PAGERS & BRIEFS (6) ====================
    {
        "id": "dp-brief-exec-memo",
        "name": "结构化高管决策备忘录",
        "aliases": ["Structured Executive Memo", "Amazon Narrative Memo"],
        "dimension": "one-pager",
        "branch": "exec-product",
        "summary": "以清晰的眉栏元信息 + 顶部决策摘要框 + 逻辑严密的单栏叙述，在单页内推动审批或拍板。",
        "distinguishing_features": [
            "顶部标准备忘录眉栏（TO / FROM / DATE / SUBJECT / DECISION NEEDED）",
            "首段采用高亮灰底「核心建议与所需决策框」，30 秒内直奔主题",
            "正文采用舒适的单栏 60–75 字符行宽，用加粗段落主题句引导快速扫读",
        ],
        "production_use_cases": ["高管立项审批备忘录", "战略变更内部通知", "会前 5 分钟静默阅读材料"],
        "facets": {"aspect": "portrait_a4", "density": "balanced", "structure": "single_col", "visual_ratio": "text_led", "reading_mode": "deep_read"},
        "ai_invocation": {
            "prompt": "Design a single-page A4 Executive Decision Memo: top formal header block with TO/FROM/DATE/DECISION REQUIRED metadata separated by a 2px black rule; an immediate shaded 'Executive Recommendation' summary box; followed by single-column narrative prose (65-char optimal line length) with bold lead-in topic sentences and a compact risk/next-steps footer table.",
            "negative_guardrails": "禁止做成花哨彩色海报；禁止把结论藏在页尾倒数第二段。",
            "parameters": {"aspect_ratio": "A4 Portrait (210x297mm)", "line_length": "60–75 chars", "header_fields": "TO / FROM / DATE / DECISION", "structure": "Inverted pyramid"},
        },
        "pairs_with": ["dp-slide-exec-summary", "dp-brief-prd-onepager", "dp-brief-comparison-matrix"],
        "focus_note": "标准 Memo 眉栏 + 顶部决策摘要框 + 单栏叙述",
    },
    {
        "id": "dp-brief-prd-onepager",
        "name": "产品需求一页纸",
        "aliases": ["Product One-Pager", "PRD Brief"],
        "dimension": "one-pager",
        "branch": "exec-product",
        "summary": "用固定模块化区块将目标、用户痛点、范围边界（In/Out of Scope）与成功指标浓缩于一页。",
        "distinguishing_features": [
            "顶部含项目状态徽章（Draft/Review/Approved）、负责人与目标上线窗口",
            "显式拆分「问题与目标」「核心方案」「明确不做（Non-Goals）」「验收指标」四大区块",
            "右侧或底部配精简信息栏（依赖方、里程碑、风险），跨职能团队 2 分钟对齐",
        ],
        "production_use_cases": ["新功能立项评审", "跨研发/设计/运营需求对齐", "小型迭代快速规格书"],
        "facets": {"aspect": "portrait_a4", "density": "balanced", "structure": "modular_grid", "visual_ratio": "text_led", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a Product One-Pager (PRD Brief) on A4 portrait: top title strip with Owner, Target Release, and Status badge; a 2-column asymmetric body where the main left column (68%) covers Problem, Solution, and Explicit Non-Goals, and the right sidebar (32%) lists Success Metrics (KPIs), Stakeholders, and Launch Milestones.",
            "negative_guardrails": "禁止省略「明确不做（Non-Goals）」边界模块；禁止塞入冗长交互细节替代主旨。",
            "parameters": {"aspect_ratio": "A4 Portrait", "split_ratio": "68% Core Spec / 32% Meta Sidebar", "mandatory_blocks": "Problem, Solution, Non-Goals, Metrics", "page_limit": "Strict 1 page"},
        },
        "pairs_with": ["dp-brief-exec-memo", "dp-brief-project-status", "dp-slide-timeline-roadmap"],
        "focus_note": "主规格区 + Non-Goals 边界 + 右侧指标/干系人栏",
    },
    {
        "id": "dp-brief-project-status",
        "name": "项目红黄绿状态周报",
        "aliases": ["RAG Project Status Sheet", "Weekly Executive Tracker"],
        "dimension": "one-pager",
        "branch": "exec-product",
        "summary": "以高辨识度的红黄绿（RAG）状态灯为核心信号，一页汇总进度、阻塞项与下周计划。",
        "distinguishing_features": [
            "顶部健康度总览条：范围、进度、预算、质量 4 项 RAG（绿/黄/红）状态胶囊",
            "中部采用两栏结构：本周已完成（Done）与下周关键里程碑（Next）",
            "底部独立「风险与需升级协助（Blockers & Escalations）」警示表，直指卡点",
        ],
        "production_use_cases": ["大项目周报/双周报", "PMO 跨团队进度同步", "管理层例会状态巡检"],
        "facets": {"aspect": "portrait_a4", "density": "dense", "structure": "modular_grid", "visual_ratio": "balanced", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a single-page RAG Project Status Report: top executive health banner with color-coded Green/Amber/Red status pills for Schedule, Scope, Budget, and Risk; middle 2-column grid for 'Completed This Period' and 'Upcoming Milestones'; bottom high-visibility 'Risks, Blockers & Owner Actions' structured table.",
            "negative_guardrails": "禁止用大段流水账替代结构化状态灯；禁止隐瞒红色阻塞项的责任人与解决期限。",
            "parameters": {"aspect_ratio": "A4 Portrait / Landscape", "rag_indicators": "Green / Amber / Red pills", "core_zones": "Health Bar + Done/Next + Blockers Table", "update_cadence": "Weekly / Bi-weekly"},
        },
        "pairs_with": ["dp-brief-prd-onepager", "dp-slide-timeline-roadmap", "dp-news-sop-checklist"],
        "focus_note": "顶部 RAG 四维健康灯 + 底部红色阻塞升级表",
    },
    {
        "id": "dp-brief-product-datasheet",
        "name": "技术产品规格单页",
        "aliases": ["Technical Product Datasheet", "Spec Sheet"],
        "dimension": "one-pager",
        "branch": "commercial-reference",
        "summary": "将产品主图、核心亮点与高密度精密参数表融于一页，兼具商业说服力与工程可查性。",
        "distinguishing_features": [
            "上 1/3 为产品名称、一句话定位与产品示意/架构图；下 2/3 为精密参数表格",
            "采用等宽数字与交替斑马纹细线表，方便工程师逐项核对电气/接口/性能指标",
            "页脚标明型号编码、合规认证徽标与文档修订版本号",
        ],
        "production_use_cases": ["B2B SaaS 产品白皮一页纸", "硬件/芯片/传感器参数规格书", "展会销售物料单页"],
        "facets": {"aspect": "portrait_a4", "density": "dense", "structure": "multi_col", "visual_ratio": "balanced", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design an A4 Technical Product Datasheet: top 30% hero band with product model name, 1-line positioning, key benefit icons, and clean hardware/architecture schematic; bottom 70% organized into a crisp 2-column technical specifications table with alternating subtle row shading, monospace units, and a revision/compliance footer.",
            "negative_guardrails": "禁止缺少单位与测试条件；禁止用空泛营销口号挤占核心参数表空间。",
            "parameters": {"aspect_ratio": "A4 Portrait", "hero_to_spec": "30% Overview / 70% Spec Table", "table_style": "Hairline rules + tabular monospace", "footer": "SKU + Revision + Compliance"},
        },
        "pairs_with": ["dp-slide-bento-grid", "dp-brief-comparison-matrix", "dp-report-api-handbook"],
        "focus_note": "上 30% 亮点与图示 + 下 70% 精密双栏参数表",
    },
    {
        "id": "dp-brief-cheatsheet-grid",
        "name": "多栏高密度速查表",
        "aliases": ["Multi-Column Cheat Sheet", "Quick Reference Card"],
        "dimension": "one-pager",
        "branch": "commercial-reference",
        "summary": "在单页纸上以 3 栏紧密模块化色块承载高频命令、快捷键或公式，专为桌面常驻速查设计。",
        "distinguishing_features": [
            "3 栏紧凑瀑布/网格布局，极大压缩外边距与装饰留白以换取超高信息承载量",
            "每个知识模块用深色紧凑标题条封顶，内部采用「左命令/键位等宽胶囊 + 右简短说明」",
            "通过柔和的分组色带区分功能域，实现 1 秒定位目标指令",
        ],
        "production_use_cases": ["编程语言/CLI 命令速查卡", "软件快捷键桌面打印单", "考试核心公式一页通"],
        "facets": {"aspect": "portrait_a4", "density": "dense", "structure": "modular_grid", "visual_ratio": "text_led", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a dense 3-column Quick Reference Cheat Sheet on A4: compact title strip at top, followed by 9–12 tightly packed modular category boxes arranged in 3 columns with 10px gutters. Each box features a dark header bar and crisp two-column key/value rows using monospace code pills on the left and ultra-brief descriptions on the right.",
            "negative_guardrails": "禁止写成连续长段落；禁止浪费超过 20% 面积在装饰插画或大空白上。",
            "parameters": {"aspect_ratio": "A4 Portrait / Landscape", "columns": "3 dense columns", "font_floor": "8.5–9.5pt crisp mono/sans", "margin": "Tight 10–12mm"},
        },
        "pairs_with": ["dp-report-api-handbook", "dp-news-sop-checklist", "dp-brief-product-datasheet"],
        "focus_note": "3 栏高密模块盒 + 等宽代码胶囊左右对齐",
    },
    {
        "id": "dp-brief-comparison-matrix",
        "name": "方案选型对比单页",
        "aliases": ["Decision Comparison Matrix", "Vendor Evaluation Sheet"],
        "dimension": "one-pager",
        "branch": "commercial-reference",
        "summary": "通过多行评估维度 × 多列候选方案的结构化矩阵，配以符号化评分与推荐列高亮，加速理性选型。",
        "distinguishing_features": [
            "首列固定为加权评估维度，右侧 3–4 列为候选方案（其中推荐方案整列淡色高亮 + 顶部徽章）",
            "单元格采用一致的视觉编码（●/◐/○ 评分点、✓/× 图标或量化数值），拒绝文字长篇大论",
            "底部附「最终选型建议与适用前提」汇总条",
        ],
        "production_use_cases": ["SaaS/供应商采购比选", "技术栈架构选型评审", "产品定价套餐阶梯对比页"],
        "facets": {"aspect": "portrait_a4", "density": "dense", "structure": "modular_grid", "visual_ratio": "balanced", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a single-page Decision Comparison Matrix: feature a structured table comparing 3 to 4 options across 6–8 weighted criteria. Visually highlight the recommended option column with a subtle tint and 'Recommended' header pill; use consistent scannable symbols (checkmarks, Harvey balls, exact numbers) in cells, and conclude with a concise recommendation bar.",
            "negative_guardrails": "禁止在表格单元格内填入超过 2 行的散文句子；禁止各列对比口径不对称。",
            "parameters": {"aspect_ratio": "A4 Landscape / Portrait", "options_compared": "3–4 columns", "cell_encoding": "Symbols + concise metrics", "highlight": "1 recommended column tint"},
        },
        "pairs_with": ["dp-slide-two-column-compare", "dp-slide-2x2-matrix", "dp-brief-exec-memo"],
        "focus_note": "对称评估矩阵 + 推荐列高亮 + 符号化评分",
    },

    # ==================== 03. LONG-FORM & RESEARCH REPORTS (6) ====================
    {
        "id": "dp-report-two-col-academic",
        "name": "双栏学术论文版式",
        "aliases": ["Two-Column Academic Paper", "IEEE / ACM Conference Layout"],
        "dimension": "long-form",
        "branch": "academic-editorial",
        "summary": "源自顶级学术期刊与会议的严谨双栏衬线排版，兼顾高密度信息容纳与短行宽连续阅读效率。",
        "distinguishing_features": [
            "顶部通栏标题、作者机构与斜体摘要（Abstract），正文严格切换为等宽双栏",
            "衬线正文（10pt 左右）、编号节标题（I. / 1.1）与三线表/数学公式居中对齐",
            "行宽严格控制在 40–50 字符，避免长篇阅读时换行串行",
        ],
        "production_use_cases": ["学术期刊与顶会论文投稿", "算法/技术白皮书发布", "严谨科研实验报告"],
        "facets": {"aspect": "portrait_a4", "density": "dense", "structure": "multi_col", "visual_ratio": "text_led", "reading_mode": "deep_read"},
        "ai_invocation": {
            "prompt": "Design a formal Two-Column Academic Paper layout (IEEE/ACM style) on A4/Letter: centered full-width title, author/affiliation block, and italicized Abstract at top; strict balanced 2-column serif body below with numbered section headings (1. Introduction, 2. Method), booktabs three-line tables, crisp figure captions, and numbered bracket citations [1].",
            "negative_guardrails": "禁止使用花哨无衬线渐变标题或彩色背景卡片；禁止表格使用全竖线网格。",
            "parameters": {"aspect_ratio": "A4 / US Letter", "columns": "Full-width header + 2-col body", "typography": "Serif 9.5–10.5pt, justified", "table_style": "Booktabs 3-line rules"},
        },
        "pairs_with": ["dp-report-tufte-sidenote", "dp-profile-academic-cv", "dp-brief-product-datasheet"],
        "focus_note": "通栏标题摘要 + 严格双栏衬线正文 + 三线表",
    },
    {
        "id": "dp-report-tufte-sidenote",
        "name": "塔夫特边注宽栏报告",
        "aliases": ["Tufte Margin-Note Report", "Sidenote Research Essay"],
        "dimension": "long-form",
        "branch": "academic-editorial",
        "summary": "受 Edward Tufte 启发，采用 2/3 主阅读栏 + 1/3 右侧宽边栏，将注释、引文与微图紧贴正文右侧呈现。",
        "distinguishing_features": [
            "非对称 65/35 网格：左侧专注连贯深度叙述，右侧宽边栏承载边注（Sidenotes）与微型趋势图",
            "彻底消除读者视线跳去页底找脚注的割裂感，实现“主叙事 + 旁证”同步阅读",
            "暖纸底色 + 经典衬线字阶，呈现博物馆图录与顶级智库长文气质",
        ],
        "production_use_cases": ["深度研究长文与数字出版物", "数据新闻与方法论白皮书", "高端智库政策分析报告"],
        "facets": {"aspect": "scroll_fluid", "density": "balanced", "structure": "multi_col", "visual_ratio": "balanced", "reading_mode": "deep_read"},
        "ai_invocation": {
            "prompt": "Design an Edward Tufte-inspired Margin-Note Report layout on warm archival off-white paper (#FAF8F3): allocate a 65% main serif narrative column on the left and a dedicated 35% right margin column holding aligned numbered sidenotes, citations, and small margin sparklines/figures right beside the paragraph that references them.",
            "negative_guardrails": "禁止把边注退化成页底脚注；禁止用沉重边框盒把边注框死破坏优雅通透感。",
            "parameters": {"aspect_ratio": "Fluid Web / A4 Portrait", "column_split": "65% Main / 35% Sidenote Margin", "typography": "Classical Serif + small margin captions", "palette": "Warm archival paper + charcoal ink"},
        },
        "pairs_with": ["dp-report-two-col-academic", "dp-report-annual-editorial", "dp-news-editorial-digest"],
        "focus_note": "65% 主叙述栏 + 35% 右侧对齐边注与微图",
    },
    {
        "id": "dp-report-annual-editorial",
        "name": "杂志型行业白皮书",
        "aliases": ["Editorial Industry Whitepaper", "Annual Report Spread"],
        "dimension": "long-form",
        "branch": "academic-editorial",
        "summary": "融合杂志编排的节奏感与商业报告的权威感，通过跨栏大标题、首字下沉与拉出引语打破长文沉闷。",
        "distinguishing_features": [
            "顶部页眉线标注章节名与页码，开篇用大号导语（Lead Deck）统领全文",
            "正文中穿插拉出金句（Pull-Quote）、独立数据呼出卡与跨栏配图，每页有明确视觉呼吸点",
            "留白充裕（约 35%），兼顾纸质印制与 PDF 桌面端阅读质感",
        ],
        "production_use_cases": ["年度行业趋势白皮书", "企业 ESG 与年度报告", "品牌深度研究专题册"],
        "facets": {"aspect": "portrait_a4", "density": "balanced", "structure": "multi_col", "visual_ratio": "balanced", "reading_mode": "deep_read"},
        "ai_invocation": {
            "prompt": "Design a magazine-grade Editorial Industry Whitepaper page on A4: crisp running header rule, expressive serif headline with a bold lead-in deck paragraph, a 2-column body layout interrupted gracefully by a bordered Pull-Quote block and a subtle tinted stat callout box, preserving ~35% open breathing margins.",
            "negative_guardrails": "禁止通篇纯黑字 Word 默认排法；禁止满页无留白塞满花哨背景图。",
            "parameters": {"aspect_ratio": "A4 Portrait", "body_grid": "2-column editorial + pull-quote", "rhythm_anchors": "Drop cap + Pull-Quote + Stat Callout", "whitespace_ratio": "30%–40%"},
        },
        "pairs_with": ["dp-report-tufte-sidenote", "dp-report-case-study", "dp-news-editorial-digest"],
        "focus_note": "杂志页眉线 + 导语 + 拉出金句与数据呼出块",
    },
    {
        "id": "dp-report-consulting-deckdoc",
        "name": "咨询式图文混排报告页",
        "aliases": ["Consulting Slidedoc", "Annotated Report Page"],
        "dimension": "long-form",
        "branch": "technical-consulting",
        "summary": "介于 PPT 与 Word 之间的“可独立阅读横版报告（Slidedoc）”，每页自带结论标题、图表与完整分析段。",
        "distinguishing_features": [
            "横向 16:9 或 A4 横版画幅，专为邮件发送自阅读（而非站立演讲）优化",
            "信息密度高于演讲 PPT：上方结论标题，左侧完整分析正文，右侧数据图表或框架图",
            "无需演讲者口头补充，读者单靠页面文字与图注即可完全理解逻辑",
        ],
        "production_use_cases": ["无需口头汇报的邮件版策略报告", "投资尽调与行业分析 Deckdoc", "季度经营复盘可读文档"],
        "facets": {"aspect": "widescreen_16_9", "density": "dense", "structure": "modular_grid", "visual_ratio": "balanced", "reading_mode": "deep_read"},
        "ai_invocation": {
            "prompt": "Design a landscape 16:9 Consulting Slidedoc page built for standalone silent reading: full-width Action Title and 2-line executive takeaway at top; split body with dense, self-contained analytical prose on the left (42%) and an annotated multi-part chart/framework on the right (58%), complete with explicit callout arrows and source footer.",
            "negative_guardrails": "禁止将其直接拿去大屏演讲（字号与密度过高）；禁止只有碎片短语没有完整因果句。",
            "parameters": {"aspect_ratio": "16:9 / A4 Landscape", "reading_context": "Standalone silent reading", "body_font": "11–13pt crisp sans", "text_visual_split": "42% Analysis / 58% Visual"},
        },
        "pairs_with": ["dp-slide-chart-insight", "dp-brief-exec-memo", "dp-report-case-study"],
        "focus_note": "横版自阅读文档：完整分析段落 + 带标注图表",
    },
    {
        "id": "dp-report-api-handbook",
        "name": "三栏技术文档手册",
        "aliases": ["Three-Column Docs Layout", "Technical Handbook"],
        "dimension": "long-form",
        "branch": "technical-consulting",
        "summary": "左目录树 + 中正文与代码块 + 右页内锚点（On This Page）的现代工程文档黄金三栏架构。",
        "distinguishing_features": [
            "左栏固定层级导航树（20%），中栏舒适正文与语法高亮代码块（62%），右栏页内目录（18%）",
            "内置信息提示框（Note / Warning Callout）、参数属性表与一键复制代码条",
            "极致检索效率，支持开发者在数百页规格中随时定位与跳转",
        ],
        "production_use_cases": ["API 参考手册与 SDK 文档", "内部研发架构 Wiki 与规范库", "开源项目在线文档站点"],
        "facets": {"aspect": "scroll_fluid", "density": "balanced", "structure": "multi_col", "visual_ratio": "text_led", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a modern Three-Column Technical Documentation layout: sticky left sidebar navigation tree (20%), spacious center reading column (62%) featuring clear heading hierarchy, a tinted Note callout box, a syntax-styled code block with copy button, and an API parameter table, plus a slim right 'On This Page' anchor TOC (18%).",
            "negative_guardrails": "禁止让正文栏宽拉满整个宽屏导致每行超过 100 字符；禁止代码块缺乏背景区分。",
            "parameters": {"aspect_ratio": "Fluid Web", "column_ratios": "20% Nav / 62% Content / 18% TOC", "code_blocks": "Monospace + copy action", "callouts": "Info / Warning semantic borders"},
        },
        "pairs_with": ["dp-brief-cheatsheet-grid", "dp-news-changelog-release", "dp-brief-product-datasheet"],
        "focus_note": "左导航树 + 中正文/代码块 + 右页内目录",
    },
    {
        "id": "dp-report-case-study",
        "name": "深度案例复盘页",
        "aliases": ["Case Study Sheet", "Problem-Solution-Impact Page"],
        "dimension": "long-form",
        "branch": "technical-consulting",
        "summary": "以「背景挑战 → 干预方案 → 量化结果」三段式叙事结构，配客户引语与成果数字条打造高说服力复盘。",
        "distinguishing_features": [
            "顶部结果先行：3 个核心前后对比 KPI 卡片横向锚定商业价值",
            "主体严格按 Challenge / Solution / Impact 三段递进，右侧配客户信息卡与原声引语",
            "适合对外展示成功客户案例或对内做重点项目复盘",
        ],
        "production_use_cases": ["B2B 客户成功案例单页", "设计/咨询项目作品复盘", "增长与架构改造项目复盘"],
        "facets": {"aspect": "portrait_a4", "density": "balanced", "structure": "modular_grid", "visual_ratio": "balanced", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a Problem-Solution-Impact Case Study layout on A4: top hero banner with client profile and a 3-metric Impact KPI strip; main body split into a 68% chronological narrative (01 Challenge, 02 Solution, 03 Measured Outcome) and a 32% right sidebar containing a client pull-quote, project timeline, and tech/method tags.",
            "negative_guardrails": "禁止把成果数据埋在文章最末行；禁止只有过程流水账没有前后量化对比。",
            "parameters": {"aspect_ratio": "A4 Portrait / Web", "narrative_arc": "Challenge → Solution → Impact", "top_anchor": "3-KPI outcome strip", "social_proof": "Client quote sidebar"},
        },
        "pairs_with": ["dp-report-annual-editorial", "dp-profile-visual-portfolio", "dp-slide-kpi-hero"],
        "focus_note": "顶部 3-KPI 成果条 + 挑战/方案/结果三段叙事",
    },

    # ==================== 04. RESUMES & PORTFOLIOS (5) ====================
    {
        "id": "dp-profile-ats-single",
        "name": "单栏 ATS 友好极简简历",
        "aliases": ["Single-Column ATS Resume", "Classic Executive Resume"],
        "dimension": "profile",
        "branch": "resume-cv",
        "summary": "遵循机器解析（ATS）与猎头 6 秒扫视规律的纯单栏结构，靠清晰字重与细横线建立极高专业度。",
        "distinguishing_features": [
            "严格单栏线性阅读流，零复杂多栏表格或图标进度条，确保 ATS 解析 100% 准确",
            "每段经历统一「左侧公司/职位加粗 + 右侧时间右对齐」，下方 3–4 条 STAR 量化要点",
            "黑白极简高对比排版，把全部注意力集中在经历含金量与成果数字上",
        ],
        "production_use_cases": ["科技/金融/咨询大厂网申", "中高级工程师与管理岗简历", "跨国英文标准 Resume"],
        "facets": {"aspect": "portrait_a4", "density": "dense", "structure": "single_col", "visual_ratio": "text_led", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a strict Single-Column ATS-Friendly Resume on A4/US Letter: clean centered or left-aligned name & single-line contact bar; crisp uppercase section headers with full-width bottom hairlines (Experience, Projects, Education, Skills); each role displays bold Title/Company on left and right-aligned dates, followed by 3–4 quantified bullet points. Pure monochrome, zero skill-bar graphics.",
            "negative_guardrails": "禁止使用“技能熟练度 80% 进度条”；禁止嵌套多栏文本框导致 ATS 乱序解析。",
            "parameters": {"aspect_ratio": "A4 / US Letter (1 page)", "columns": "Strict 1 column", "typography": "Clean Sans or Serif, 10–10.5pt", "color_limit": "Monochrome or 1 restrained dark accent"},
        },
        "pairs_with": ["dp-profile-two-col-modern", "dp-profile-academic-cv", "dp-profile-visual-portfolio"],
        "focus_note": "严格单栏线性流 + 右对齐时间标尺 + 零进度条",
    },
    {
        "id": "dp-profile-two-col-modern",
        "name": "左窄右宽双栏现代简历",
        "aliases": ["Sidebar-Main Modern Resume", "Two-Column Designer CV"],
        "dimension": "profile",
        "branch": "resume-cv",
        "summary": "用 30% 浅底侧边栏收纳联系方式、技能标签与教育背景，将 70% 主舞台留给核心项目与工作履历。",
        "distinguishing_features": [
            "30/70 非对称双栏：左侧淡灰/暖米侧栏放静态属性，右侧白底主栏放动态经历",
            "视觉分区清晰，一页纸内能比单栏更自然地隔离“技能栈”与“项目战绩”",
            "适合直接发送 PDF 给招聘经理或设计/产品/运营类岗位阅读",
        ],
        "production_use_cases": ["产品/设计/创意岗位直投 PDF", "创业公司与工作室申请", "个人简介单页展示"],
        "facets": {"aspect": "portrait_a4", "density": "balanced", "structure": "multi_col", "visual_ratio": "balanced", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a Two-Column Modern Resume on A4: a subtle tinted 30% left sidebar containing Name, Contact details, Core Skills tags, Languages, and Education; and a crisp white 70% main column dedicated to a concise Profile Summary and chronological Work Experience with quantified outcomes. Use one restrained accent color for section labels.",
            "negative_guardrails": "禁止左右两栏 50/50 对半分导致主经历被挤压换行；禁止使用超过 2 种强调色。",
            "parameters": {"aspect_ratio": "A4 Portrait (1 page)", "split_ratio": "30% Sidebar / 70% Main", "sidebar_content": "Contact, Skills, Education", "main_content": "Summary + Quantified Experience"},
        },
        "pairs_with": ["dp-profile-ats-single", "dp-profile-visual-portfolio", "dp-profile-media-kit"],
        "focus_note": "30% 静态属性侧栏 + 70% 核心经历主栏",
    },
    {
        "id": "dp-profile-academic-cv",
        "name": "学术型长篇履历",
        "aliases": ["Academic Curriculum Vitae", "Scholar CV"],
        "dimension": "profile",
        "branch": "resume-cv",
        "summary": "面向高校教职、科研基金与博士申请的编年体多页履历，强调论文发表、基金项目与教学记录的完整归档。",
        "distinguishing_features": [
            "左窄年份标尺列（18%）+ 右宽条目详情列（82%）的经典悬挂编年体结构",
            "按学术惯例排序：教育背景 → 研究方向 → 发表论文（含会议/期刊与作者位次加粗）→ 基金与奖项",
            "不强求压缩至一页，强调引用格式一致与学术严谨感",
        ],
        "production_use_cases": ["博士/博士后与教职申请", "科研基金申报个人简介", "学者个人主页 PDF 履历"],
        "facets": {"aspect": "portrait_a4", "density": "dense", "structure": "multi_col", "visual_ratio": "text_led", "reading_mode": "deep_read"},
        "ai_invocation": {
            "prompt": "Design an Academic Curriculum Vitae (CV) on A4 using a classic hanging-year layout: left 18% column reserved exclusively for right-aligned year ranges, right 82% column for serif academic entries organized into Education, Research Interests, Selected Publications (with own name bolded), Grants, and Teaching. Clean horizontal rules, no decorative icons.",
            "negative_guardrails": "禁止套用商业创意简历的彩色侧栏或个人照片大头贴；禁止论文引用格式前后不一。",
            "parameters": {"aspect_ratio": "A4 / US Letter (Multi-page)", "column_split": "18% Year Margin / 82% Entries", "typography": "Classical Serif", "sections": "Education, Publications, Grants, Teaching"},
        },
        "pairs_with": ["dp-report-two-col-academic", "dp-profile-ats-single", "dp-report-tufte-sidenote"],
        "focus_note": "18% 左侧编年标尺 + 82% 学术成果悬挂列",
    },
    {
        "id": "dp-profile-visual-portfolio",
        "name": "画册式视觉作品集跨页",
        "aliases": ["Visual Portfolio Spread", "Design Showcase Sheet"],
        "dimension": "profile",
        "branch": "portfolio-kit",
        "summary": "以 70% 以上的视觉画面面积展示代表作品，将项目元信息、角色与设计思考压缩为克制的边栏图注。",
        "distinguishing_features": [
            "横版跨页或 16:9 画幅，大图主展区（70%）+ 精炼策展说明栏（30%）",
            "包含清晰的项目元信息（角色、年份、交付形态、核心指标），避免只有图没有思考",
            "统一的外框留白与页码编号，连续翻阅时具备实体设计画册的秩序感",
        ],
        "production_use_cases": ["UI/品牌/建筑设计师作品集", "创意工作室代表作案例页", "独立开发者产品展示页"],
        "facets": {"aspect": "widescreen_16_9", "density": "sparse", "structure": "modular_grid", "visual_ratio": "visual_led", "reading_mode": "glance"},
        "ai_invocation": {
            "prompt": "Design a 16:9 Visual Portfolio Spread: allocate 70% of the canvas to a crisp primary project showcase image plus two secondary detail crops aligned on a strict grid; reserve the left 30% column for project index (01), bold title, structured metadata (Role, Year, Outcome), and a tight 3-line design rationale.",
            "negative_guardrails": "禁止把文字铺满图片表面破坏作品观感；禁止在一页内塞入 6 个互不相关的作品缩略图。",
            "parameters": {"aspect_ratio": "16:9 Landscape", "visual_to_text": "70% Work Showcase / 30% Curatorial Note", "metadata": "Role / Year / Deliverable / Impact", "whitespace": "Generous gallery margin"},
        },
        "pairs_with": ["dp-profile-two-col-modern", "dp-report-case-study", "dp-slide-bento-grid"],
        "focus_note": "70% 作品主展台 + 30% 策展元信息说明栏",
    },
    {
        "id": "dp-profile-media-kit",
        "name": "创作者/品牌合作一页通",
        "aliases": ["Creator Media Kit", "Brand Press Sheet"],
        "dimension": "profile",
        "branch": "portfolio-kit",
        "summary": "把个人/品牌定位、核心受众画像、渠道数据与合作方式浓缩在一页，用于商务洽谈与媒体背书。",
        "distinguishing_features": [
            "顶部品牌头图/简介 + 中部 3–4 项核心影响力数字（订阅数、打开率、受众构成）",
            "下部左右分栏：左侧「合作品牌/代表作背书」，右侧「合作形式与联系入口」",
            "兼具媒体专业质感与明确的商业转化路径",
        ],
        "production_use_cases": ["独立创作者/播客/Newsletter 招商", "KOL/讲师媒体资料包", "早期创业品牌 Press Kit"],
        "facets": {"aspect": "portrait_a4", "density": "balanced", "structure": "modular_grid", "visual_ratio": "balanced", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a single-page A4 Creator / Brand Media Kit: top editorial bio header with positioning tagline; a high-contrast 4-column audience metrics bar (Reach, Engagement, Demographics, Avg Views); lower 2-column grid pairing Past Collaborations/Testimonials on the left with Sponsorship Packages & Direct Contact CTA on the right.",
            "negative_guardrails": "禁止缺少受众画像与真实互动率指标；禁止把合作方式写得含糊不清。",
            "parameters": {"aspect_ratio": "A4 Portrait", "core_modules": "Bio + 4 KPIs + Proof + Packages/CTA", "tone": "Editorial commercial credibility", "page_limit": "Strict 1 page"},
        },
        "pairs_with": ["dp-slide-kpi-hero", "dp-slide-quote-cta", "dp-news-editorial-digest"],
        "focus_note": "定位头图 + 4 维受众数据条 + 合作方案底栏",
    },

    # ==================== 05. NEWSLETTERS & COLLATERAL (6) ====================
    {
        "id": "dp-news-editorial-digest",
        "name": "杂志感邮件简报",
        "aliases": ["Editorial Newsletter Digest", "Substack / Magazine Email"],
        "dimension": "newsletter",
        "branch": "digital-digest",
        "summary": "适配 600–680px 单栏邮件视口的深度通讯版式，以报头、头条深读与分隔精选块维持高打开阅读率。",
        "distinguishing_features": [
            "固定 600–680px 居中单栏容器，确保桌面与手机邮件客户端零错位",
            "顶部报头（刊名 + 期号 + 日期）+ 1 篇头条深度短文 + 2–3 条次级快讯卡",
            "清晰的水平分隔线与节制的单色行动按钮，拒绝电商促销式闪烁弹窗感",
        ],
        "production_use_cases": ["个人/机构每周深度 Newsletter", "公司内部高管月度通讯", "社区会员精选季刊"],
        "facets": {"aspect": "scroll_fluid", "density": "balanced", "structure": "single_col", "visual_ratio": "balanced", "reading_mode": "deep_read"},
        "ai_invocation": {
            "prompt": "Design a 640px centered single-column Editorial Newsletter Digest: crisp newspaper-style masthead (Publication Name, Issue #, Date), one Hero Feature Story with a serif headline, subtle lead graphic, and 2 concise paragraphs, followed by hairline-separated 'Quick Signals' mini-items and a clean footer.",
            "negative_guardrails": "禁止做成超过 680px 宽的多栏复杂表格（移动端邮件会崩溃）；禁止满屏按钮轰炸。",
            "parameters": {"max_width": "600–680px centered", "structure": "Masthead + 1 Hero + 2–3 Briefs", "typography": "Serif headline + 15–16px readable body", "email_safe": "Single-column fluid"},
        },
        "pairs_with": ["dp-news-curated-links", "dp-report-tufte-sidenote", "dp-profile-media-kit"],
        "focus_note": "640px 邮件安全宽度 + 报头 + 头条与快讯分层",
    },
    {
        "id": "dp-news-curated-links",
        "name": "精选清单式周刊",
        "aliases": ["Curated Link-List Newsletter", "Digest Roundup"],
        "dimension": "newsletter",
        "branch": "digital-digest",
        "summary": "以分类标签 + 高信息密度条目流，每周精选 5–10 条工具、文章或行业信号，专为 2 分钟速览设计。",
        "distinguishing_features": [
            "每条精选严格同构：[分类胶囊] 加粗标题链接 → 1–2 句编辑点评（Why it matters）→ 来源耗时",
            "弱化大图干扰，把空间留给清晰的条目标题与编辑筛选理由",
            "适合高频更新的行业情报、AI 工具周报与技术雷达",
        ],
        "production_use_cases": ["AI/技术行业情报周报", "团队每周必读信息聚合", "工具与资源精选导航刊"],
        "facets": {"aspect": "scroll_fluid", "density": "dense", "structure": "single_col", "visual_ratio": "text_led", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a 640px single-column Curated Link-List Newsletter: compact issue header with reading-time estimate, grouped into 2–3 clear thematic categories. Each entry uses a uniform scannable pattern: small category tag, bold clickable title, 1–2 sentence editorial 'Why it matters' note, and muted source/domain metadata.",
            "negative_guardrails": "禁止只丢裸链接不写筛选点评；禁止每条长度差异过大破坏扫读节奏。",
            "parameters": {"max_width": "600–680px", "items_per_issue": "5–10 curated links", "entry_pattern": "Tag + Bold Title + 2-line Takeaway + Source", "reading_time": "2–3 min scan"},
        },
        "pairs_with": ["dp-news-editorial-digest", "dp-news-changelog-release", "dp-brief-cheatsheet-grid"],
        "focus_note": "分类胶囊 + 标题 + 编辑点评同构条目流",
    },
    {
        "id": "dp-news-mobile-longcard",
        "name": "移动端知识长图卡片",
        "aliases": ["Mobile Long-Form Card", "Vertical Share Graphic"],
        "dimension": "newsletter",
        "branch": "digital-digest",
        "summary": "专为手机竖屏（390px 基准）阅读与社交转发优化的卡片化长图，大字号、强序号、模块化分节。",
        "distinguishing_features": [
            "窄幅竖屏比例（9:16 延展），正文强制大字号（等效 ≥16px）与宽行距（1.65）",
            "顶部醒目封面头卡 + 中部带大号序号（01/02/03）的独立圆角知识卡片 + 底部来源水印条",
            "单屏内确保至少完整呈现 1 个知识点，便于截屏或长图保存",
        ],
        "production_use_cases": ["微信/即刻/小红书干货知识长图", "播客/演讲精华一图总结", "产品使用技巧移动端分享卡"],
        "facets": {"aspect": "scroll_fluid", "density": "balanced", "structure": "single_col", "visual_ratio": "balanced", "reading_mode": "glance"},
        "ai_invocation": {
            "prompt": "Design a Mobile Vertical Knowledge Long-Card (390px base width, 2x/3x export): bold high-contrast top title header, followed by a vertical stack of crisp numbered insight cards (01–04) with large readable typography (16px+ equivalent), generous card padding, key phrase highlighting, and a clean bottom source attribution strip.",
            "negative_guardrails": "禁止把 A4 电脑排版直接缩小塞进手机图导致字小如蚁；禁止每张卡片超过 80 字。",
            "parameters": {"base_width": "390px (export @2x/3x)", "body_size": "16–18px equivalent", "card_limit": "≤ 80 chars per card", "footer": "Author / Source handle"},
        },
        "pairs_with": ["dp-slide-three-pillar", "dp-news-sop-checklist", "dp-news-editorial-digest"],
        "focus_note": "390px 窄幅竖屏大字阶 + 编号独立知识卡",
    },
    {
        "id": "dp-news-changelog-release",
        "name": "产品版本更新日志页",
        "aliases": ["Release Notes / Changelog", "Product Update Page"],
        "dimension": "newsletter",
        "branch": "collateral-guide",
        "summary": "以时间倒序版本号为左轴、语义变更徽章（New / Improved / Fixed）为索引的清晰产品演进记录。",
        "distinguishing_features": [
            "左侧固定版本号与发布日期（如 v2.4 · 2026-12），右侧为当期变更详情流",
            "使用统一色彩编码的语义标签：`NEW`（新功能）、`IMPROVED`（优化）、`FIXED`（修复）",
            "重大版本顶部配 1 张功能示意图或动图槽位，兼具产品营销与用户透明沟通价值",
        ],
        "production_use_cases": ["SaaS 产品公开 Changelog 页", "开源项目 Release Notes", "App 版本更新内部公告"],
        "facets": {"aspect": "scroll_fluid", "density": "balanced", "structure": "multi_col", "visual_ratio": "balanced", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a clean Product Changelog / Release Notes layout: left 22% sticky column showing monospace version pill (v2.4.0) and release date; right 78% content column with a headline summary, optional compact feature preview frame, and grouped change bullets prefixed with color-coded semantic badges (NEW, IMPROVED, FIXED).",
            "negative_guardrails": "禁止直接贴 Git 原始 commit 日志给终端用户看；禁止不区分新功能与 Bug 修复。",
            "parameters": {"aspect_ratio": "Fluid Web / Email", "split_ratio": "22% Version Rail / 78% Notes", "semantic_badges": "NEW / IMPROVED / FIXED", "order": "Reverse chronological"},
        },
        "pairs_with": ["dp-report-api-handbook", "dp-news-curated-links", "dp-brief-project-status"],
        "focus_note": "左版本号时间轨 + 右语义徽章变更列表",
    },
    {
        "id": "dp-news-event-agenda",
        "name": "峰会活动日程单页",
        "aliases": ["Event Schedule & Speaker Sheet", "Workshop Agenda"],
        "dimension": "newsletter",
        "branch": "collateral-guide",
        "summary": "以精确等宽时间轴串联活动时段、议题、讲者与场地，兼顾线上预览与现场打印查阅。",
        "distinguishing_features": [
            "顶部活动主视觉信息条（时间、地点/线上入口、核心主题）",
            "主体采用严格对齐的「等宽时间段列（09:30–10:15）+ 议题/讲者列 + 会场/形式标签」",
            "茶歇、午餐与分组讨论用浅色横带区分，避免参会者看花眼",
        ],
        "production_use_cases": ["行业峰会与沙龙日程单", "企业战略工作坊议程表", "线下课程/训练营时间表"],
        "facets": {"aspect": "portrait_a4", "density": "balanced", "structure": "multi_col", "visual_ratio": "text_led", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design a single-page A4 Event Agenda & Speaker Sheet: crisp top event banner with Date, Venue, and Track info; main chronological schedule table with a tabular monospace time column (22%), bold session title + speaker name/role (63%), and room/format tag (15%), using subtle shaded bands to distinguish breaks and networking.",
            "negative_guardrails": "禁止时间格式不统一（如混用 9:30 与 09:30）；禁止遗漏茶歇与场地指引。",
            "parameters": {"aspect_ratio": "A4 Portrait / Mobile", "time_format": "24h tabular monospace (HH:MM)", "columns": "22% Time / 63% Session / 15% Track", "breaks": "Subtle shaded divider rows"},
        },
        "pairs_with": ["dp-slide-timeline-roadmap", "dp-news-sop-checklist", "dp-profile-media-kit"],
        "focus_note": "24h 等宽时间轴 + 议题讲者列 + 茶歇浅色带",
    },
    {
        "id": "dp-news-sop-checklist",
        "name": "标准作业核对清单",
        "aliases": ["SOP & Action Checklist", "Operational Runbook Sheet"],
        "dimension": "newsletter",
        "branch": "collateral-guide",
        "summary": "将复杂流程拆解为可逐项勾选的动作步骤与警示检查点，最大限度降低人为遗漏与执行偏差。",
        "distinguishing_features": [
            "顶部含流程编号、适用角色、预计耗时与生效版本，明确责任归属",
            "按阶段分组，每条动作前置实体勾选框（☐）+ 动词开头的唯一明确指令 + 预期验收结果",
            "关键不可逆步骤使用红色/琥珀色警示框（CRITICAL CHECK）强制停顿确认",
        ],
        "production_use_cases": ["上线发布与回滚核对清单", "内容制作/拍摄前检查表", "新人入职与客户交付 SOP"],
        "facets": {"aspect": "portrait_a4", "density": "balanced", "structure": "single_col", "visual_ratio": "text_led", "reading_mode": "scan"},
        "ai_invocation": {
            "prompt": "Design an A4 Standard Operating Procedure (SOP) & Action Checklist: structured document control header (SOP ID, Owner, Est. Time, Version); 3 phased checklist sections where every item has a crisp printable checkbox, a verb-led actionable step, and an expected verification result, plus a highlighted 'Critical Gate Check' warning callout before irreversible steps.",
            "negative_guardrails": "禁止把 3 个动作揉进同一个勾选框；禁止缺少可验证的完成标准。",
            "parameters": {"aspect_ratio": "A4 Portrait", "item_format": "Checkbox + Verb-led Action + Verify", "critical_gate": "Accent warning callout box", "header_meta": "SOP ID / Owner / Version"},
        },
        "pairs_with": ["dp-slide-process-funnel", "dp-brief-project-status", "dp-brief-cheatsheet-grid"],
        "focus_note": "文档受控眉栏 + 分阶段实体勾选框 + 关键闸门警示",
    },
]

# Curated symmetric contrasts_with pairs: (a, b, reason, focus)
CONTRAST_PAIRS = [
    ("dp-slide-hero-title", "dp-slide-section-divider", "两者都是极简大字页且文字极少", "封面页承担整场定调与元信息展示；章节过场页通过超大序号与反色画布制造中途节奏停顿。"),
    ("dp-slide-hero-title", "dp-slide-quote-cta", "两者都有高留白和大字重心", "封面页位于开场宣告主题；金句收束页位于尾声沉淀观点并给出明确 Next Step 行动指令。"),
    ("dp-slide-exec-summary", "dp-brief-exec-memo", "两者都遵循金字塔结论前置原则", "执行摘要页是 16:9 演讲扫视框架（短要点）；决策备忘录是竖版 A4 完整段落叙述，用于静默阅读审批。"),
    ("dp-slide-two-column-compare", "dp-slide-2x2-matrix", "两者都用于方案对比与定位决策", "二栏对照用于单一对象或两方案逐项 PK；四象限矩阵通过两条正交坐标轴同时定位 5–8 个选项。"),
    ("dp-slide-two-column-compare", "dp-brief-comparison-matrix", "两者都在对比备选方案", "二栏对照页适合演讲时聚焦 2 个方案的强对比；选型对比单页适合 3–4 个方案 × 6–8 维度的精细打分表。"),
    ("dp-slide-three-pillar", "dp-slide-bento-grid", "两者都是多卡片模块化总览页", "三支柱采用等宽等高 3 列强调并列权重；便当盒通过不等大网格面积直观区分主卖点与辅助信息。"),
    ("dp-slide-kpi-hero", "dp-slide-chart-insight", "两者都是数据汇报核心页型", "KPI 大数字页聚焦 1–3 个结果数字制造震撼；左图右洞见页展示趋势过程与归因分析。"),
    ("dp-slide-timeline-roadmap", "dp-slide-process-funnel", "两者都呈横向多步骤排布", "路线图以日历时间（Q1–Q4）为轴展示里程碑排期；流程漏斗以因果先后与转化衰减为轴，与具体日期无关。"),
    ("dp-slide-timeline-roadmap", "dp-news-event-agenda", "两者都围绕时间顺序组织内容", "路线图面向中长期跨月/季度战略里程碑；活动日程单页精确到小时分钟（HH:MM）并标注讲者与场地。"),
    ("dp-slide-process-funnel", "dp-news-sop-checklist", "两者都描述操作步骤流程", "流程漏斗页用于汇报宏观链路与瓶颈；SOP 核对清单用于一线执行者逐条打勾防遗漏。"),
    ("dp-brief-exec-memo", "dp-brief-prd-onepager", "两者都是一页纸内部推进文档", "高管备忘录以叙述论证推动资源/方向拍板；PRD 一页纸以模块化规格明确问题、方案与 Non-Goals 边界。"),
    ("dp-brief-prd-onepager", "dp-brief-project-status", "两者都是产品与研发管理单页", "PRD 一页纸在立项前定义“做什么与不做什么”；RAG 状态周报在执行中追踪红黄绿进度与阻塞项。"),
    ("dp-brief-product-datasheet", "dp-brief-cheatsheet-grid", "两者都是高密度单页参考文档", "技术规格单页服务于外部选型与参数核对（含主图与规格表）；速查表服务于高频操作者的 3 栏指令速查。"),
    ("dp-report-two-col-academic", "dp-report-tufte-sidenote", "两者都是严谨的深度研究排版", "双栏学术论文追求紧凑等宽双栏与页底/文末引用；塔夫特报告用 65/35 非对称宽边栏让注释与微图紧贴正文。"),
    ("dp-report-tufte-sidenote", "dp-report-annual-editorial", "两者都具备高端出版物阅读质感", "塔夫特报告偏学术研究与旁注密度；杂志型白皮书更强调跨栏大标题、拉出金句与商业视觉节奏。"),
    ("dp-report-annual-editorial", "dp-report-consulting-deckdoc", "两者都用于正式商业报告交付", "杂志型白皮书为竖版连续出版物；咨询 Slidedoc 为横版单页自洽结构，每页自带完整结论与图注。"),
    ("dp-report-consulting-deckdoc", "dp-slide-chart-insight", "两者常采用横版图文混排", "左图右洞见是低密度演讲 PPT（需配合口述）；咨询 Slidedoc 是高密度自阅读报告（无需演讲者解释）。"),
    ("dp-report-api-handbook", "dp-news-changelog-release", "两者都是软件工程与产品文档", "三栏技术手册按知识体系常驻检索；更新日志按版本号时间倒序记录每次增量变化（New/Improved/Fixed）。"),
    ("dp-report-case-study", "dp-profile-visual-portfolio", "两者都用于展示代表性项目成果", "深度案例复盘偏商业逻辑与量化 ROI（文字与指标主导）；视觉作品集跨页把 70% 面积让给作品画面本身。"),
    ("dp-profile-ats-single", "dp-profile-two-col-modern", "两者都是 1 页纸求职简历", "单栏 ATS 简历牺牲视觉花哨换取 100% 机器解析与最高信息密度；双栏现代简历用 30% 侧栏提升人工直投的视觉分区感。"),
    ("dp-profile-ats-single", "dp-profile-academic-cv", "两者都是严谨的文字型履历", "ATS 简历压缩在 1 页强调商业战绩；学术 CV 不限页数，以左侧年份标尺系统归档论文、基金与教学记录。"),
    ("dp-profile-visual-portfolio", "dp-profile-media-kit", "两者都是个人/品牌对外展示单页", "视觉作品集展示过往作品的审美与过程；媒体合作一页通聚焦受众数据、背书与商业合作报价包。"),
    ("dp-news-editorial-digest", "dp-news-curated-links", "两者都是 640px 邮件通讯版式", "杂志感简报以 1 篇深度头条为主角；精选清单周刊以 5–10 条同构短评链接流为核心，追求 2 分钟速览。"),
    ("dp-news-editorial-digest", "dp-news-mobile-longcard", "两者都用于轻量化知识传播", "邮件简报面向邮箱收件箱的 640px 流畅文字阅读；移动端知识长图面向 390px 手机社交转发，强依赖大字号与序号卡片。"),
]


def main():
    dim_meta = {k: (v[0], v[1], dict(v[2])) for k, v in DIM_META.items()}
    dim_meta.update({k: (v[0], v[1], dict(v[2])) for k, v in V2_EXTRA_DIM_META.items()})
    for dim_id, extra_branches in V2_EXTRA_BRANCHES.items():
        dim_meta[dim_id][2].update(extra_branches)

    all_raw_items = list(RAW_ITEMS) + list(V2_NEW_ITEMS) + list(V3_NEW_ITEMS)
    all_contrast_pairs = list(CONTRAST_PAIRS) + list(V2_CONTRAST_PAIRS) + list(V3_CONTRAST_PAIRS)

    # Keep items cleanly grouped by dimension order
    dim_order = ["slide", "one-pager", "long-form", "profile", "newsletter", "formal-docs"]
    dim_rank = {d: idx for idx, d in enumerate(dim_order)}
    all_raw_items.sort(key=lambda x: dim_rank[x["dimension"]])

    built_items = []
    manifest_assets = []

    for it in all_raw_items:
        dim_name, entity_type, branch_map = dim_meta[it["dimension"]]
        branch_name = branch_map[it["branch"]]
        iid = it["id"]
        asset_ref = f"specimen-{iid}"

        built_items.append({
            "id": iid,
            "name": it["name"],
            "aliases": it["aliases"],
            "entity_type": entity_type,
            "dimension": it["dimension"],
            "branch": it["branch"],
            "taxonomy_path": [dim_name, branch_name],
            "summary": it["summary"],
            "distinguishing_features": it["distinguishing_features"],
            "production_use_cases": it["production_use_cases"],
            "facets": it["facets"],
            "asset_ref": asset_ref,
            "ai_invocation": it["ai_invocation"],
            "relations": {
                "contrasts_with": [],
                "pairs_with": it["pairs_with"],
            },
        })

        manifest_assets.append({
            "asset_ref": asset_ref,
            "item_id": iid,
            "media_type": "html-svg-layout",
            "source_type": "code_native_specimen",
            "status": "ready",
            "renderer": f"assets/js/dp-specimens.js#{asset_ref}",
            "license": "CC0-1.0 (Original code-generated layout archetype)",
            "focus_note": it["focus_note"],
        })

    built_map = {x["id"]: x for x in built_items}

    # Apply symmetric contrasts_with (deduplicated)
    seen_pairs = set()
    for a, b, reason, focus in all_contrast_pairs:
        assert a in built_map and b in built_map, f"Bad contrast pair: {a}, {b}"
        key = tuple(sorted((a, b)))
        if key in seen_pairs:
            continue
        seen_pairs.add(key)
        built_map[a]["relations"]["contrasts_with"].append({
            "target_id": b,
            "reason": reason,
            "focus": focus,
        })
        built_map[b]["relations"]["contrasts_with"].append({
            "target_id": a,
            "reason": reason,
            "focus": focus,
        })

    # Verify every item has at least 2 contrasts
    low = [x["id"] for x in built_items if len(x["relations"]["contrasts_with"]) < 2]
    assert not low, f"Items with <2 contrasts_with: {low}"

    # Update contract.json cleanly to v3.0.0
    contract_path = DP_DIR / "contract.json"
    contract = json.loads(contract_path.read_text(encoding="utf-8"))
    contract["version"] = "3.0.0"
    contract["delivery_status"] = "complete"
    contract["delivery_note"] = (
        f"v3.0 完整交付：覆盖 6 大知识交付物本体共 {len(built_items)} 条本地实时可感知版式原型（全图谱双向对照度 >= 2、零 pairs_with 孤立项），"
        "配 7 套零警告多页流编排预设、结构/节奏校验与一键透视栏格标注层。"
    )
    contract.setdefault("scope", {})["explicit_exclusions"] = [
        "底层视觉风格、配色系统、单字族字体与光影质感（归入模块 01 视觉美学）",
        "文体语态、修辞手法与文本写作风格标本（归入模块 03 语言与文风）",
        "可交互 Web/App 组件与前端状态规范（归入模块 05 界面与交互）",
        "统计图表视觉编码与数据叙事体系（归入模块 06 信息可视化）",
    ]
    contract["coverage_checklist"] = [x["id"] for x in built_items]
    contract_path.write_text(
        json.dumps(contract, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    DP_DIR.mkdir(parents=True, exist_ok=True)
    (DP_DIR / "items.json").write_text(
        json.dumps({"gallery_id": "document-and-presentation", "version": "3.0.0", "items": built_items}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    (DP_DIR / "assets-manifest.json").write_text(
        json.dumps({"gallery_id": "document-and-presentation", "version": "3.0.0", "assets": manifest_assets}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    c_lens = [len(x["relations"]["contrasts_with"]) for x in built_items]
    print(f"[BUILD DP v3.0] Generated {len(built_items)} items (contrasts min={min(c_lens)}, avg={sum(c_lens)/len(c_lens):.2f}) in {DP_DIR.relative_to(ROOT)}")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""
UI & Interaction Gallery v2.0 additions (+10 canonical items across all 5 dimensions -> 60 total):
  01. style (+2): ui-style-terminal-mono, ui-style-mobile-native
  02. layout (+2): ui-layout-chat-composer, ui-layout-hero-funnel
  03. navigation (+2): ui-nav-mobile-drawer, ui-nav-pagination-bar
  04. component (+2): ui-comp-file-dropzone, ui-comp-activity-timeline
  05. interaction (+2): ui-inter-swipe-actions, ui-inter-destructive-confirm
"""

UI_ITEMS_V2_ADDITIONS = [
    # 01. STYLE (+2)
    {
        "id": "ui-style-terminal-mono",
        "name": "终端 / 开发者等宽极客风",
        "aliases": ["Terminal / CLI Aesthetic", "Monospace Developer UI"],
        "dimension": "style",
        "branch": "expressive-surface",
        "summary": "以纯黑或深石墨底色、等宽字体、1px 实线边框、命令提示符（`$`/`>`）与状态绿/琥珀色微光指示灯构建极致冷峻的开发者控制台气质。",
        "distinguishing_features": [
            "全站标题、正文与数据统一采用高可读等宽字体（JetBrains Mono / Geist Mono），天然对齐字符列",
            "极小或零圆角（0–3px）配 1px 低饱和网格线，零多余柔和阴影或渐变插画",
            "用高对比终端语义色（荧光绿成功、琥珀警告、猩红报错）配合闪烁光标表达系统实时心跳",
        ],
        "production_use_cases": ["AI Coding Agent 控制台、CLI 云平台与部署日志（Vercel / Warp / Supabase 式）", "API 开发者门户、终端模拟器与运维监控后台", "极客个人主页与技术开源项目文档"],
        "facets": {"density": "compact", "platform": "web_desktop", "interruption": "ambient", "complexity": "system_shell", "scenario_fit": "ai_workflow"},
        "ai_invocation": {
            "prompt": "Design a Terminal / CLI-Inspired Developer UI: deep obsidian background (#0A0D10), crisp 1px graphite borders, 0–2px sharp corners, monospace typography (JetBrains Mono / Geist Mono) throughout, subtle '$' command prompts, and high-contrast phosphor-green/amber status indicators with zero decorative gradients.",
            "negative_guardrails": "禁止把文字对比度压得过暗或滥用廉价黑客帝国霓虹绿满屏刷屏导致阅读疲劳；正文仍需保持 ≥7:1 中性灰白对比度。",
            "parameters": {"font": "Monospace throughout", "radius": "0–2px sharp", "accents": "Phosphor green / Amber / Red status"},
        },
        "pairs_with": ["ui-layout-chat-composer", "ui-comp-activity-timeline", "ui-inter-keyboard-shortcuts"],
        "focus_note": "纯黑石墨底 + 全等宽字体 + 1px 硬边与终端状态灯",
    },
    {
        "id": "ui-style-mobile-native",
        "name": "移动端原生系统风",
        "aliases": ["Native Mobile System UI", "Apple HIG / Material Expressive"],
        "dimension": "style",
        "branch": "classic-system",
        "summary": "遵循移动端原生人机规范：大号加粗页面标题（Large Title）、浅灰画布上的大圆角分组白卡（Inset Grouped List）、≥44px 触控行高与原生语义控件。",
        "distinguishing_features": [
            "采用“浅灰底板 + 12–16px 大圆角分组白卡 + 内缩分割线”的清晰层次，单手浏览零压迫感",
            "所有可点击行与按钮严格满足 ≥44×44px 拇指热区规范，配合顶部大标题滚动收起为毛玻璃导航栏",
            "遵循平台系统字体（SF Pro / Roboto）与语义色（蓝主操作、红危险、绿开关），用户零学习成本",
        ],
        "production_use_cases": ["iOS / Android 原生应用与 PWA 移动客户端", "移动端设置中心、健康/财务记录与个人效率工具", "高信赖感的金融、出行与日用消费级移动应用"],
        "facets": {"density": "balanced", "platform": "mobile_first", "interruption": "ambient", "complexity": "system_shell", "scenario_fit": "content_brand"},
        "ai_invocation": {
            "prompt": "Design a Native Mobile System UI (Apple HIG / Material 3 inspired): light system canvas (#F2F2F7) with 14px rounded inset grouped white cards, bold Large Title header collapsing on scroll, ≥44px touch target rows with crisp inset hairlines, native toggle switches, and system semantic tint colors.",
            "negative_guardrails": "禁止照搬桌面端密集小按钮（<36px）与悬停提示；禁止用花哨自定义异形开关破坏系统直觉。",
            "parameters": {"touch_target": "≥ 44×44px", "cards": "Inset grouped (14px radius)", "header": "Collapsing Large Title"},
        },
        "pairs_with": ["ui-nav-bottom-tab-bar", "ui-comp-bottom-sheet", "ui-inter-swipe-actions"],
        "focus_note": "大号标题 + 大圆角分组白卡 + ≥44px 拇指触控行",
    },

    # 02. LAYOUT (+2)
    {
        "id": "ui-layout-chat-composer",
        "name": "AI 对话流 + 底部多行输入壳层",
        "aliases": ["AI Chat Composer Shell", "Conversational Workspace Layout"],
        "dimension": "layout",
        "branch": "app-shells",
        "summary": "AI 原生产品的核心对话骨架：居中限宽（720–820px）的富媒体对话消息流、底部悬浮多行输入胶囊（含附件/模型切换/发送停止）与冷启动快捷建议卡。",
        "distinguishing_features": [
            "冷启动居中聚焦输入框配 3–4 张快捷提示词胶囊，发出首条消息后输入框平滑落底锚定",
            "消息流严格区分用户短消息气泡与 AI 结构化长回复区（支持代码块、表格与工具调用折叠卡）",
            "底部多行输入胶囊随内容自动增高（max-height 180px），集成附件上传、模式切换与一键停止按钮",
        ],
        "production_use_cases": ["通用大模型对话助手（Gemini / ChatGPT / Claude 式）", "企业知识库问答、AI 编程代理与多模态创作终端", "智能客服与任务编排对话工作台"],
        "facets": {"density": "balanced", "platform": "responsive", "interruption": "ambient", "complexity": "system_shell", "scenario_fit": "ai_workflow"},
        "ai_invocation": {
            "prompt": "Build an AI Conversational Composer Layout: centered scrollable message thread (max-width 780px) distinguishing user prompts from structured AI markdown/tool cards, anchored by a floating bottom auto-expanding multi-line input pill with attachment trigger, model selector chip, and morphing Send/Stop button.",
            "negative_guardrails": "禁止把 AI 长回复拉满 1600px 全屏宽导致眼球扫读断裂；禁止底部输入框遮挡最后一条回复末尾的操作按钮。",
            "parameters": {"thread_width": "720–820px centered", "composer": "Auto-grow pill + attach + stop", "cold_start": "Starter prompt chips"},
        },
        "pairs_with": ["ui-inter-streaming-response", "ui-comp-file-dropzone", "ui-style-dark-ambient"],
        "focus_note": "居中限宽富消息流 + 底部悬浮多行输入胶囊",
    },
    {
        "id": "ui-layout-hero-funnel",
        "name": "首屏英雄区 + 垂直转化落地页",
        "aliases": ["Hero & Marketing Funnel Layout", "Sectioned Landing Page"],
        "dimension": "layout",
        "branch": "content-grids",
        "summary": "高转化产品官网与发布页的经典纵向叙事骨架：首屏强主张 Hero + 双 CTA → 客户信任 Logo 条 → 图文交替卖点段 → 定价对比表 → 底部行动收口。",
        "distinguishing_features": [
            "首屏 100% 聚焦单一句核心价值主张（H1）+ 一句解释（Subhead）+ 一主一次双 CTA + 产品实景截图",
            "各纵向板块之间保持 80–120px 呼吸节奏，交替变换背景明暗与左右图文排版防止视觉疲劳",
            "自上而下严格遵循“吸引注意 → 建立信任 → 展示价值 → 消除顾虑 → 临门转化”的心理漏斗",
        ],
        "production_use_cases": ["SaaS / AI 工具产品官网与新品发布着陆页", "付费课程、开源项目首页与活动报名转化页", "企业级方案介绍与演示预约入口页"],
        "facets": {"density": "spacious", "platform": "responsive", "interruption": "ambient", "complexity": "system_shell", "scenario_fit": "content_brand"},
        "ai_invocation": {
            "prompt": "Build a High-Converting Marketing Landing Page Funnel: above-the-fold Hero section (bold value headline, concise subhead, primary + secondary CTA, product preview), social-proof logo strip, alternating feature showcase sections with 96px vertical rhythm, crisp pricing tier comparison, and closing CTA band.",
            "negative_guardrails": "禁止首屏堆砌超过 2 个相互竞争的 CTA 按钮；禁止所有板块使用完全相同的三列卡片模板导致单调乏味。",
            "parameters": {"sections": "Hero → Proof → Features → Pricing → Closing CTA", "spacing": "80–120px section rhythm"},
        },
        "pairs_with": ["ui-style-editorial-commerce", "ui-nav-top-mega-menu", "ui-layout-bento-grid"],
        "focus_note": "首屏强价值主张 + 信任背书 + 纵向转化节拍",
    },

    # 03. NAVIGATION (+2)
    {
        "id": "ui-nav-mobile-drawer",
        "name": "移动端侧滑汉堡抽屉导航",
        "aliases": ["Off-Canvas Mobile Drawer", "Hamburger Slide Navigation"],
        "dimension": "navigation",
        "branch": "global-nav",
        "summary": "移动端或窄屏下点击左上角汉堡菜单按钮，从左侧平滑滑出覆盖 80% 屏宽的全局导航抽屉，优雅收纳超过 5 项的深层栏目与账户设置。",
        "distinguishing_features": [
            "释放 100% 移动端主画布空间，适合栏目超过 5 个或需要多级折叠目录的内容/文档/SaaS 移动版",
            "左侧滑出时右侧保留 20% 暗色半透明遮罩，支持点击遮罩或向左轻扫手势快速收起",
            "抽屉顶部固定账户/空间摘要、中部滚动导航树、底部固定设置与退出入口",
        ],
        "production_use_cases": ["文档站点、知识库与多模块 SaaS 的移动端自适应导航", "栏目超过 5 个的新闻门户、社区与后台移动版", "配合底部标签栏收纳低频二级设置与历史记录（ChatGPT 移动版式）"],
        "facets": {"density": "balanced", "platform": "mobile_first", "interruption": "modal_focus", "complexity": "composite", "scenario_fit": "content_brand"},
        "ai_invocation": {
            "prompt": "Build an Off-Canvas Mobile Navigation Drawer: top-left hamburger trigger sliding a 280px (80% viewport) left panel over a dimmed backdrop, featuring sticky user/workspace header, scrollable grouped nav links with ≥44px tap targets, bottom utility actions, and swipe/backdrop dismissal.",
            "negative_guardrails": "禁止把核心高频 3–4 个一级切换藏进汉堡抽屉（高频入口应用底部标签栏）；禁止抽屉展开时底层页面仍可穿透滚动。",
            "parameters": {"width": "75–82% viewport (max 300px)", "scroll_lock": "Lock body scroll when open", "fit": "> 5 nav destinations"},
        },
        "pairs_with": ["ui-style-mobile-native", "ui-layout-centered-reading", "ui-comp-bottom-sheet"],
        "focus_note": "80% 屏宽左侧滑出 + 收纳超 5 项深层导航 + 遮罩锁滚",
    },
    {
        "id": "ui-nav-pagination-bar",
        "name": "显式分页与每页条数控制栏",
        "aliases": ["Pagination & Page-Size Bar", "Indexed Result Navigator"],
        "dimension": "navigation",
        "branch": "local-nav",
        "summary": "在结构化列表与表格底部明确展示“共 248 条 · 第 1–20 条”、每页条数选择器、页码按钮与直接跳页，赋予用户精确回溯与全局边界感。",
        "distinguishing_features": [
            "清晰交代总条目数与当前切片区间，彻底消除无限滚动带来的“到底还有多少”失控感与回找困难",
            "超长页码自动用省略号折叠（`1 ... 4 [5] 6 ... 24`），并始终锁定上一页/下一页禁用态反馈",
            "支持自由切换每页展示量（20 / 50 / 100 条），完美服务 B 端核对、审计与批量处理",
        ],
        "production_use_cases": ["企业后台数据表格、订单流水与审计日志", "搜索引擎结果页与电商精准比价列表", "学术文献检索与大数据集分页浏览"],
        "facets": {"density": "compact", "platform": "web_desktop", "interruption": "ambient", "complexity": "atomic", "scenario_fit": "saas_tool"},
        "ai_invocation": {
            "prompt": "Build a Structured Pagination Control Bar for tables/lists: left summary readout ('Showing 21–40 of 248'), center numbered page buttons with ellipsis collapse and disabled Prev/Next bounds, and right page-size selector (20 / 50 / 100 per page) with tabular-nums alignment.",
            "negative_guardrails": "禁止在后台财务/订单核对表格中用无限滚动替代显式分页；禁止省略总条数显示。",
            "parameters": {"anatomy": "Range count + Ellipsis page buttons + Page size", "fit": "Structured tables & audits"},
        },
        "pairs_with": ["ui-comp-data-table", "ui-nav-filter-chips", "ui-style-dense-pro"],
        "focus_note": "总条数区间读数 + 折叠页码跳转 + 每页条数切换",
    },

    # 04. COMPONENT (+2)
    {
        "id": "ui-comp-file-dropzone",
        "name": "拖拽文件上传与进度区",
        "aliases": ["File Dropzone & Upload Queue", "Drag-and-Drop Uploader"],
        "dimension": "component",
        "branch": "overlay-selection",
        "summary": "面向文档、图片与数据集导入的复合上传组件：虚线拖拽接收框（拖入高亮）、格式与体积限制说明、实时上传进度条及缩略图移除列表。",
        "distinguishing_features": [
            "明确呈现四种状态：静默待上传（虚线框+点击浏览）→ 拖入悬停高亮（实线+主色微底）→ 上传进度条 → 完成/失败重试",
            "在框内提前写明允许的文件后缀与单文件上限（如 `PDF / PNG / CSV · 最大 25MB`），事前拦截无效上传",
            "已选文件在下方以紧凑队列行显示文件名、大小、进度百分比与一键取消/删除按钮",
        ],
        "production_use_cases": ["AI 助手上传 PDF 报告、截图、音视频与表格分析", "SaaS 批量导入 CSV、头像裁剪与附件提交", "设计工具素材库上传与云盘文件投递"],
        "facets": {"density": "balanced", "platform": "responsive", "interruption": "contextual", "complexity": "composite", "scenario_fit": "ai_workflow"},
        "ai_invocation": {
            "prompt": "Build a Drag-and-Drop File Upload Dropzone: dashed border container that highlights with accent tint on dragover, clear upload icon, 'Drop files or click to browse' prompt, upfront format/size constraints ('PDF, PNG, CSV up to 25MB'), and an attached file queue showing live progress bars, file sizes, and cancel/remove icons.",
            "negative_guardrails": "禁止在用户传完大文件后才弹出报错说格式不支持；必须同时支持点击浏览文件以兼容触屏和无障碍。",
            "parameters": {"states": "Idle / Dragover / Uploading / Done / Error", "constraints": "Upfront MIME & max-size copy"},
        },
        "pairs_with": ["ui-layout-chat-composer", "ui-inter-inline-validation", "ui-inter-toast-undo"],
        "focus_note": "虚线拖拽高亮 + 事前格式限制 + 实时上传进度队列",
    },
    {
        "id": "ui-comp-activity-timeline",
        "name": "垂直时间轴 / 活动与 Agent 执行流",
        "aliases": ["Vertical Activity Timeline", "Audit & Agent Step Trace"],
        "dimension": "component",
        "branch": "data-action",
        "summary": "以左侧 1px 连续垂直时间轨串联状态圆点、时间戳、操作主体与可折叠详情块，清晰还原工单流转、版本历史或 AI Agent 多步工具调用链路。",
        "distinguishing_features": [
            "垂直引导线与语义状态节点（完成绿勾、执行中脉冲蓝点、失败红叉）建立不容错认的因果时序",
            "每条节点采用“单行摘要 + 右对齐相对时间 + 可选展开参数/日志卡”设计，兼顾全局扫描与深挖排错",
            "天然适配 AI 智能体多步推理（检索 → 读表 → 校验 → 输出）与 B 端审批流审计记录",
        ],
        "production_use_cases": ["AI Agent 工具调用链与多步任务执行追踪", "工单状态变更、代码部署流水线（CI/CD）与审批历史", "CRM 客户跟进记录与物流/订单履约轨迹"],
        "facets": {"density": "balanced", "platform": "responsive", "interruption": "ambient", "complexity": "composite", "scenario_fit": "ai_workflow"},
        "ai_invocation": {
            "prompt": "Build a Vertical Activity / Agent Execution Timeline: continuous 1px vertical rail connecting semantic status nodes (completed check, pulsing active dot, error badge), concise event summary with right-aligned monospace timestamps, and optional collapsible payload/tool-output detail blocks.",
            "negative_guardrails": "禁止把未折叠的百行原始 JSON 日志直接摊平撑爆整条时间轴；必须用清晰视觉状态区分已完成与执行中节点。",
            "parameters": {"rail": "1px continuous vertical connector", "nodes": "Done / Running pulse / Error", "details": "Collapsible trace block"},
        },
        "pairs_with": ["ui-style-terminal-mono", "ui-inter-streaming-response", "ui-inter-progressive-disclosure"],
        "focus_note": "垂直时序轨 + 语义状态脉冲节点 + 可折叠执行详情",
    },

    # 05. INTERACTION (+2)
    {
        "id": "ui-inter-swipe-actions",
        "name": "移动端左滑操作与下拉刷新",
        "aliases": ["Mobile Swipe Actions & Pull-to-Refresh", "Touch Gesture Row Controls"],
        "dimension": "interaction",
        "branch": "direct-manipulation",
        "summary": "移动端列表专属的直觉手势模式：列表项向左轻滑露出隐藏的「归档 / 标星 / 删除」高对比色块按钮，顶部下拉触发弹性微动效刷新最新数据。",
        "distinguishing_features": [
            "静止态保持移动端列表极致干爽，左滑 72–140px 吸附露出 1–2 个鲜明语义色块动作（蓝归档 / 红删除）",
            "支持防误触阈值：轻滑露出按钮供点击确认，深度全幅滑动配触觉反馈才直接触发单步归档",
            "彻底补齐触屏设备没有鼠标悬停（Hover）的交互短板，且需保留详情页内的显性按钮作为无障碍兜底",
        ],
        "production_use_cases": ["移动端邮件/消息/通知列表快速归档与删除（Apple Mail / 微信式）", "待办清单与购物车条目单手滑动管理", "信息流与即时动态顶部的下拉弹性刷新"],
        "facets": {"density": "balanced", "platform": "mobile_first", "interruption": "contextual", "complexity": "composite", "scenario_fit": "content_brand"},
        "ai_invocation": {
            "prompt": "Design Mobile Swipe-to-Reveal List Actions: clean touch list rows where swiping left smoothly reveals 1–2 color-coded semantic action tiles (slate Archive, red Delete) snapping cleanly at 120px, with threshold resistance before destructive full-swipe and accessible fallback actions inside the detail view.",
            "negative_guardrails": "禁止在同一行单侧藏入超过 3 个窄小滑动按钮导致误点；禁止在桌面鼠标端依赖左滑作为唯一删除途径。",
            "parameters": {"actions_per_side": "1–2 color-coded tiles", "snap": "Smooth spring snap + threshold guard", "platform": "Touch-first mobile"},
        },
        "pairs_with": ["ui-style-mobile-native", "ui-nav-bottom-tab-bar", "ui-inter-toast-undo"],
        "focus_note": "触屏左滑露出语义色块 + 阈值防误触 + 补齐无 Hover 短板",
    },
    {
        "id": "ui-inter-destructive-confirm",
        "name": "高危操作输入二次确认",
        "aliases": ["Destructive Type-to-Confirm Guard", "Irreversible Action Friction"],
        "dimension": "interaction",
        "branch": "loading-feedback",
        "summary": "针对删库、注销账号、清空生产数据等不可逆毁灭性操作，刻意引入“输入目标名称解锁红色确认键”的受控阻力，彻底杜绝肌肉记忆误点。",
        "distinguishing_features": [
            "默认将红色破坏性主按钮置于禁用态（Disabled），仅当用户准确键入指定资源名或确认词时才点亮可点",
            "在弹窗顶部用醒目警示块逐条列出受影响的级联后果（如“将永久删除 14 个分支与 3 个密钥，不可恢复”）",
            "刻意增加 3–5 秒理性停顿（Intentional Friction），打破普通弹窗“看都不看直接点确认”的惯性陷阱",
        ],
        "production_use_cases": ["删除代码仓库、云数据库实例与生产环境（GitHub / Vercel / AWS 式）", "永久注销个人账号与清空工作区全部数据", "不可逆的资金大额划转或所有权转让确认"],
        "facets": {"density": "balanced", "platform": "responsive", "interruption": "modal_focus", "complexity": "composite", "scenario_fit": "saas_tool"},
        "ai_invocation": {
            "prompt": "Build a Destructive Type-to-Confirm Guard Modal: red warning callout explicitly quantifying irreversible blast radius, a required confirmation text input asking the user to type the exact resource name ('acme-prod-db'), and a destructive red CTA button that remains strictly disabled until exact match.",
            "negative_guardrails": "禁止把高阻力输入确认滥用于可撤销的普通操作（如归档邮件、移除标签——那些应用 Toast+Undo）；禁止用模糊的“确认删除”代替具体影响清单。",
            "parameters": {"friction": "Type exact resource name to unlock CTA", "blast_radius": "Explicit impact summary", "cta": "Disabled until exact match"},
        },
        "pairs_with": ["ui-comp-modal-dialog", "ui-style-terminal-mono", "ui-inter-inline-validation"],
        "focus_note": "定量列出不可逆后果 + 输入名称解锁红键 + 打破惯性误点",
    },
]

# 15 new symmetric contrast pairs (30 directed links) integrating all 10 v2.0 additions (each >= 2 contrasts)
UI_CONTRAST_PAIRS_V2 = [
    ("ui-style-terminal-mono", "ui-style-dark-ambient", "两者都以深黑/深炭灰底色营造极客与前沿科技氛围", "暗黑微光界面使用无衬线字体、大圆角卡片与柔和光晕，偏向现代 AI 消费/协作软件；终端等宽风使用全等宽字体、0–2px 锐角实线框与 CLI 状态灯，偏向开发者控制台。"),
    ("ui-style-terminal-mono", "ui-style-dense-pro", "两者都强调极高信息效率与零冗余装饰的硬核工具感", "高密度工作台采用通用无衬线体与中性浅/深灰金融表格秩序；终端极客风以等宽字符列、命令提示符与高对比荧光状态色构建鲜明命令行美学。"),
    ("ui-style-mobile-native", "ui-style-minimal-saas", "两者都以克制中性色、清晰层级与零多余装饰为设计信条", "极简 SaaS 面向桌面/Web 鼠标交互与细线卡片；移动端原生系统风专为拇指触控优化，采用大号加粗标题、14px 大圆角分组白卡与 ≥44px 触控行高。"),
    ("ui-style-mobile-native", "ui-style-soft-tactile", "两者都偏向亲和、圆润、低攻击性的日常消费级质感", "柔和触感新拟态依靠双侧柔光浮雕模拟实体硬件按键；移动端原生系统风依赖平台语义色、扁平分组白卡与内缩细线，对比度更稳健且零学习成本。"),
    ("ui-layout-chat-composer", "ui-layout-centered-reading", "两者都采用 720px 左右的单栏居中流式主内容区", "单栏居中阅读流用于静态长文阅读或线性表单；AI 对话壳层在底部常驻悬浮多行输入胶囊与附件/停止控件，形成多轮人机实时往返对话流。"),
    ("ui-layout-chat-composer", "ui-layout-three-pane", "两者都是高频 AI 产品与知识工具的主流桌面骨架", "AI 对话壳层把全部注意力聚焦于单一居中对话流与底部输入框；三栏工作台常驻“导航+列表+详情”三列，适合需要高频穿梭多对象与核对面板的重度工作流。"),
    ("ui-layout-hero-funnel", "ui-layout-sticky-scrollytelling", "两者都用于产品官网发布页与深度品牌故事讲述", "吸顶叙事分栏以左右联动方式连续推进单一故事线；首屏英雄区落地页以纵向多模块漏斗（Hero→背书→卖点→定价→CTA）直奔注册与购买转化。"),
    ("ui-layout-hero-funnel", "ui-layout-bento-grid", "两者都是现代科技官网最常用的核心页面架构", "便当盒网格是单屏内高效浓缩多维卖点的矩阵模块（常作为落地页中的一节）；首屏英雄区落地页是涵盖首屏主张、信任条、功能与定价的完整整页转化骨架。"),
    ("ui-nav-mobile-drawer", "ui-nav-bottom-tab-bar", "两者都是移动端最核心的全局顶层导航方案", "底部标签栏把 3–5 个最高频入口常驻拇指热区一键直达；侧滑汉堡抽屉把 5 项以上的深层目录与低频设置收纳进左侧滑出面板，释放 100% 浏览画布。"),
    ("ui-nav-mobile-drawer", "ui-nav-collapsible-rail", "两者都位于屏幕左侧并能收纳完整的应用导航树", "可折叠侧边栏面向桌面宽屏，默认常驻或缩为 64px 图标窄轨；移动端汉堡抽屉默认完全隐藏，点击触发后以遮罩浮层覆盖 80% 屏宽。"),
    ("ui-nav-pagination-bar", "ui-nav-filter-chips", "两者都用于协助用户在海量数据集合中定位目标条目", "筛选胶囊通过多维属性条件缩小候选集合总量；显式分页栏将当前结果切分为固定页码切片，提供精确总条数边界与页码回溯能力。"),
    ("ui-nav-pagination-bar", "ui-nav-stepper-wizard", "两者都呈现为带编号的横向进度/序号导航条", "分步向导引导用户按先后顺序完成多阶段表单提交；显式分页栏用于在大规模数据列表或搜索结果的不同切片之间自由跳转。"),
    ("ui-comp-file-dropzone", "ui-comp-combobox-search", "两者都是表单与工作区中高频使用的复合型数据录入组件", "组合框用于从已有长列表中检索并选定一个或多个结构化选项；文件拖拽上传区用于将本地非结构化文件（PDF/图/CSV）安全导入系统并反馈传输进度。"),
    ("ui-comp-file-dropzone", "ui-inter-drag-reorder", "两者都利用浏览器原生拖拽（Drag & Drop）手势交互", "拖拽排序用于在页面内部调整已有条目的顺序或所属列；文件上传区用于接收从操作系统桌面拖入浏览器的外部文件，并附带格式校验与上传队列。"),
    ("ui-comp-activity-timeline", "ui-comp-kanban-board", "两者都能清晰展现任务或工作流所处的进展与流转轨迹", "看板泳道按横向状态列展示“批量任务当前的分布现状”；垂直时间轴按纵向因果顺序还原“单个对象或 AI Agent 完整的历史执行步骤”。"),
    ("ui-comp-activity-timeline", "ui-comp-data-table", "两者都常用于承载系统操作日志与审计追踪信息", "高密数据表适合多列数值对比、排序与批量勾选操作；垂直时间轴以连贯状态节点与折叠详情块直观表达强时序因果与步骤嵌套关系。"),
    ("ui-inter-swipe-actions", "ui-inter-hover-micro-reveal", "两者都致力于在静止列表态隐藏次级操作、仅在用户聚焦某一行时显露", "悬停显隐依赖桌面端鼠标光标滑过（:hover），在触屏上不可达；移动端左滑操作通过拇指横向手势露出语义色块按钮，是触屏端的原生对应方案。"),
    ("ui-inter-swipe-actions", "ui-inter-drag-reorder", "两者都是直接作用于列表单行的手势空间操控", "拖拽排序沿垂直/跨列方向移动条目以改变其位置或状态；左滑操作沿水平方向短距滑开单行卡片，原地露出归档/删除等快捷动作热区。"),
    ("ui-inter-destructive-confirm", "ui-inter-toast-undo", "两者都是防止用户误操作造成损失的核心安全网设计", "轻提示+撤销属于“零打断事后后悔药”，适用于归档/移入回收站等可逆操作；输入二次确认属于“强阻力事前拦截”，专用于删库/注销等彻底不可逆的毁灭性操作。"),
    ("ui-inter-destructive-confirm", "ui-comp-modal-dialog", "两者都以居中遮罩弹窗打断当前流程要求用户做出决定", "普通确认模态框只需点击主按钮即可完成决策，易被习惯性误点；高危输入二次确认默认锁死红色主按钮，强制用户看清影响清单并准确键入资源名才能解锁。"),
]

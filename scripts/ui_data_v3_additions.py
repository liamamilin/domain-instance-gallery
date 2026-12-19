#!/usr/bin/env python3
"""
UI & Interaction Gallery v3.0 additions (+20 canonical items across all 5 dimensions -> 80 total, 16 per dimension, 8 per branch):
  01. style (+4):
      - classic-system: ui-style-m3-expressive, ui-style-high-contrast-a11y
      - expressive-surface: ui-style-liquid-glass, ui-style-spatial-layered
  02. layout (+4):
      - app-shells: ui-layout-mobile-app-shell, ui-layout-settings-split
      - content-grids: ui-layout-dashboard-grid, ui-layout-pricing-tiers
  03. navigation (+4):
      - global-nav: ui-nav-fab-speed-dial, ui-nav-tree-explorer
      - local-nav: ui-nav-infinite-scroll, ui-nav-floating-dock
  04. component (+4):
      - overlay-selection: ui-comp-date-range-picker, ui-comp-token-tag-input
      - data-action: ui-comp-bulk-action-bar, ui-comp-ai-prompt-bar
  05. interaction (+4):
      - loading-feedback: ui-inter-offline-sync-banner, ui-inter-coachmark-tour
      - direct-manipulation: ui-inter-ai-citation-trust, ui-inter-inline-ghost-diff
"""

UI_ITEMS_V3_ADDITIONS = [
    # ==================== 01. STYLE (+4) ====================
    {
        "id": "ui-style-m3-expressive",
        "name": "弹性表现力系统风",
        "aliases": ["Material 3 Expressive", "Connected Tactile Controls"],
        "dimension": "style",
        "branch": "classic-system",
        "summary": "以动态主题色板、大跨度字重对比、胶囊与圆角矩形之间的弹性形变（Shape Morphing）以及连接式按钮组（Connected Button Groups）构建充满生命力与清晰触感的现代应用界面。",
        "distinguishing_features": [
            "同组关联操作采用紧凑连接式按钮组（外端大圆角、内缝小圆角），选中态触发圆角形变与色彩反转",
            "通过高辨识度主色容器（Primary / Tonal Container）区分动作优先级，取代扁平灰线框",
            "配合弹簧物理阻尼曲线与强调型大号展示字体，在消费级应用与跨端工具中兼具秩序与温度",
        ],
        "production_use_cases": ["现代 Android / Flutter / 跨端消费级应用与媒体播放器（Material 3 Expressive）", "需要强情感共鸣的健康、效率与智能硬件配套 App", "强调品牌色自适应换肤（Dynamic Color）的现代 Web 应用"],
        "facets": {"density": "balanced", "platform": "responsive", "interruption": "ambient", "complexity": "system_shell", "scenario_fit": "content_brand"},
        "ai_invocation": {
            "prompt": "Design a Material 3 Expressive UI visual system: dynamic tonal color containers (surface, primary container, tertiary accent), emphasized high-contrast display typography, connected pill-to-rounded-square button groups with shape-morphing active states, and spring-based tactile elevation.",
            "negative_guardrails": "禁止把所有按钮都涂成高饱和主色导致层级坍塌；同一视图内仅保留 1 处高强调 Primary 容器，其余操作使用 Tonal 或 Outlined 弱化层级。",
            "parameters": {"tokens": "Dynamic tonal containers", "shape": "Pill ↔ rounded morph", "motion": "Spring physics"},
        },
        "pairs_with": ["ui-layout-mobile-app-shell", "ui-nav-fab-speed-dial", "ui-comp-split-button"],
        "focus_note": "动态色调容器 + 连接式按钮组形变 + 高对比强调排版",
    },
    {
        "id": "ui-style-high-contrast-a11y",
        "name": "高对比无障碍专注风",
        "aliases": ["High-Contrast Accessible UI", "WCAG AAA Focus-First System"],
        "dimension": "style",
        "branch": "classic-system",
        "summary": "以 WCAG AAA（≥7:1）极致对比度、显式双层焦点环（Focus Ring）、永不单靠颜色传递语义的图标/纹理冗余与零干扰减动效设计，保障弱视、色盲、全键盘及高光户外环境下的无障碍操作。",
        "distinguishing_features": [
            "正文与交互标签严格达到 ≥7:1 对比度，边框采用清晰实线而非若有若无的 4% 浅灰投影",
            "所有可聚焦元素配备 2px 偏移高可见焦点环（`:focus-visible`），支持 200% 字号放大不破版",
            "状态反馈采用“图标形状 + 文字标签 + 边框样式”三重编码，杜绝仅凭红绿颜色区分成功与报错",
        ],
        "production_use_cases": ["政务、金融、医疗与教育等强合规无障碍数字服务（GOV.UK / WCAG AAA）", "面向全键盘重度用户与高龄群体的无障碍模式开关", "强光户外手持设备与高可靠性工业控制台"],
        "facets": {"density": "spacious", "platform": "responsive", "interruption": "ambient", "complexity": "system_shell", "scenario_fit": "saas_tool"},
        "ai_invocation": {
            "prompt": "Design a High-Contrast Accessible UI system (WCAG AAA): minimum 7:1 text contrast, explicit 2px solid borders on interactive controls, unmistakable high-visibility offset focus rings (:focus-visible), redundant icon+label status encoding (never color-only), 44x44px minimum touch targets, and prefers-reduced-motion compliance.",
            "negative_guardrails": "禁止使用浅灰占位符充当表单标签或移除浏览器默认焦点轮廓而不提供更强替代；禁止仅靠红/绿圆点区分状态。",
            "parameters": {"contrast": "WCAG AAA >= 7:1", "focus_ring": "2px solid + 2px offset", "touch_target": ">= 44x44px"},
        },
        "pairs_with": ["ui-layout-settings-split", "ui-inter-inline-validation", "ui-inter-keyboard-shortcuts"],
        "focus_note": "≥7:1 极致对比 + 显式偏移焦点环 + 图标文字双重语义编码",
    },
    {
        "id": "ui-style-liquid-glass",
        "name": "液态玻璃与渐进模糊控制层",
        "aliases": ["Liquid Glass Control Layer", "Progressive Blur Chrome"],
        "dimension": "style",
        "branch": "expressive-surface",
        "summary": "将半透明折射控制层（导航栏、悬浮胶囊、工具坞）严格限定在内容层之上独立悬浮，并结合顶部/底部的渐进模糊（Progressive Blur）让滚动内容自然透出而不与控件文字打架。",
        "distinguishing_features": [
            "与传统整屏毛玻璃的核心分水岭：仅导航栏、Tab 栏与悬浮控制条使用液态折射，下方内容区保持纯净不透明材质",
            "边缘带有细腻高光折射内描边与环境色调自适应，在浅色/彩色内容滚过时自动维持控件可读性",
            "顶部/底部固定区使用多阶渐进模糊渐变代替生硬的一刀切横线，消除内容滚入导航栏时的截断感",
        ],
        "production_use_cases": ["Apple HIG 新一代跨端应用导航栏、悬浮标签栏与媒体控制条", "摄影画廊、地图探索与内容流产品的悬浮胶囊工具栏", "桌面端画布/阅读器顶部无割裂感吸顶控制栏"],
        "facets": {"density": "spacious", "platform": "responsive", "interruption": "ambient", "complexity": "system_shell", "scenario_fit": "content_brand"},
        "ai_invocation": {
            "prompt": "Design a Liquid Glass & Progressive Blur Control Layer UI: keep the underlying content layer crisp and opaque, float only navigation/chrome controls (pill tab bar, sticky header, floating toolbar) in a translucent refractive glass layer with specular hairline rim highlights, adaptive tinting, and a soft progressive-blur top/bottom edge mask.",
            "negative_guardrails": "禁止把正文卡片、表格或密集表单也做成多层叠毛玻璃导致文字糊成一片；低端设备需提供高不透明度降级方案。",
            "parameters": {"layer_rule": "Chrome-only translucency", "edge": "Progressive blur mask", "rim": "Specular 1px inner highlight"},
        },
        "pairs_with": ["ui-nav-floating-dock", "ui-layout-mobile-app-shell", "ui-nav-bottom-tab-bar"],
        "focus_note": "仅控制层悬浮液态折射 + 渐进模糊过渡 + 内容层保持清晰",
    },
    {
        "id": "ui-style-spatial-layered",
        "name": "轻量空间景深界面",
        "aliases": ["Spatial Layered UI", "Vision-Style Depth Interface"],
        "dimension": "style",
        "branch": "expressive-surface",
        "summary": "在二维屏幕或空间计算视口中通过清晰的 Z 轴景深层级（背景环境 → 主窗口玻璃板 → 前景浮起控件）、柔和环境投影与视线/悬停微抬升，建立直觉化的物理前后空间关系。",
        "distinguishing_features": [
            "严格划分 3 个 Z 轴平面：深景环境层、半透明主窗口面板与沿 Z 轴前探的悬浮操作坞（Ornament）",
            "交互反馈不依赖突兀变色，而是以柔和微光高光（Specular Hover Glow）与 2–4px 轻微前浮表达聚焦",
            "留足组件间呼吸间隙与大圆角窗口轮廓，降低长时间在暗环境/空间屏中凝视的视觉疲劳",
        ],
        "production_use_cases": ["空间计算（visionOS / XR）与车载大屏的多窗口交互界面", "3D 产品展示、WebGPU 创意工坊与沉浸式媒体影院前端", "高端智能家居中控台与次世代多模态操作系统面板"],
        "facets": {"density": "spacious", "platform": "web_desktop", "interruption": "ambient", "complexity": "system_shell", "scenario_fit": "content_brand"},
        "ai_invocation": {
            "prompt": "Design a Spatial Layered (Vision-Style) UI: distinct Z-axis depth hierarchy with atmospheric backdrop, frosted rounded primary window glass, detached forward-floating bottom ornament dock, subtle specular hover-light rim feedback, generous pill padding, and gentle depth shadows without noisy borders.",
            "negative_guardrails": "禁止堆砌廉价倾斜 3D 透视变形导致文字难以阅读；所有文本面板保持正交可读平面，仅用景深与光照区分层级。",
            "parameters": {"z_planes": "Backdrop / Window / Forward Ornament", "hover": "Specular light glow + subtle lift", "radius": "20–28px window"},
        },
        "pairs_with": ["ui-nav-floating-dock", "ui-layout-canvas-inspector", "ui-inter-progressive-disclosure"],
        "focus_note": "三层 Z 轴景深面板 + 前探悬浮饰条 + 微光聚焦反馈",
    },

    # ==================== 02. LAYOUT (+4) ====================
    {
        "id": "ui-layout-mobile-app-shell",
        "name": "移动端安全区应用壳层",
        "aliases": ["Mobile Safe-Area App Shell", "Thumb-Zone App Frame"],
        "dimension": "layout",
        "branch": "app-shells",
        "summary": "专为手机端与 PWA 打造的完整纵向应用壳层：顶部避让灵动岛/状态栏安全区、中部单列可滚主内容流、底部拇指黄金区固定标签栏或主操作栏并适配底部 Home 指示条安全区。",
        "distinguishing_features": [
            "显式预留 `env(safe-area-inset-top)` 与 `env(safe-area-inset-bottom)` 安全区，杜绝刘海与手势条遮挡",
            "核心高频操作全部下沉至屏幕底部 1/3 拇指舒适区，顶部仅留标题、返回与轻量次级操作",
            "采用 `100dvh` 动态视口高度而非 `100vh`，防止移动端浏览器地址栏收放引起底部栏跳动或裁切",
        ],
        "production_use_cases": ["移动优先 Web App / PWA 与小程序主应用骨架", "移动端电商、社交、记账与出行类 App 主界面", "响应式 SaaS 在窄屏断点下的移动端专属壳层"],
        "facets": {"density": "balanced", "platform": "mobile_first", "interruption": "ambient", "complexity": "system_shell", "scenario_fit": "content_brand"},
        "ai_invocation": {
            "prompt": "Build a Mobile Safe-Area App Shell layout: 100dvh flex column with sticky translucent top bar respecting env(safe-area-inset-top), independently scrollable single-column main feed, and thumb-zone fixed bottom tab/action bar respecting env(safe-area-inset-bottom) with >=44px tap targets.",
            "negative_guardrails": "禁止使用死板的 100vh 导致 iOS Safari 底部操作栏被地址栏遮住；禁止把主高频操作塞在左上角远离拇指的区域。",
            "parameters": {"viewport": "100dvh + safe-area-inset", "thumb_zone": "Bottom 1/3 primary actions", "scroll": "Isolated main container"},
        },
        "pairs_with": ["ui-style-mobile-native", "ui-nav-bottom-tab-bar", "ui-nav-mobile-drawer"],
        "focus_note": "100dvh 动态视口 + 上下安全区避让 + 底部拇指黄金操作区",
    },
    {
        "id": "ui-layout-settings-split",
        "name": "分组设置中心与粘性保存条",
        "aliases": ["Settings Sectioned Split", "Dirty-State Sticky Save Layout"],
        "dimension": "layout",
        "branch": "app-shells",
        "summary": "面向账户、权限、账单与系统配置的经典双栏骨架：左侧垂直分组导航、右侧按主题分块的表单卡片，并配备脏状态侦测（Dirty State）——一旦修改配置，底部即浮起粘性“放弃 / 保存更改”确认条。",
        "distinguishing_features": [
            "表单按逻辑域切分为独立卡片区块（左标题说明 + 右控件组），高危操作（删除空间）沉底隔离为红框危险区",
            "未修改时不显多余保存按钮；任意字段变更后底部滑出粘性保存条，防止用户切页丢失未保存配置",
            "支持 URL 锚点直达具体配置项（如 `#billing` / `#api-keys`），方便客服或文档一键定位",
        ],
        "production_use_cases": ["SaaS 团队设置、账单订阅、SSO 与 API 密钥管理中心（Stripe / GitHub / Linear）", "桌面客户端与开发者工具的偏好设置面板", "企业后台的角色权限与通知策略配置页"],
        "facets": {"density": "balanced", "platform": "web_desktop", "interruption": "ambient", "complexity": "system_shell", "scenario_fit": "saas_tool"},
        "ai_invocation": {
            "prompt": "Build a Settings Sectioned Split layout: left sticky category nav (Profile, Security, Billing, API Keys), right column of bordered setting cards (label+description paired with controls), an isolated bottom Danger Zone card, and a dirty-state sticky bottom save bar ('Unsaved changes · Discard / Save') that appears only when fields change.",
            "negative_guardrails": "禁止把 40 个表单字段塞进一张无分组长表且把保存按钮藏在最底部；高危删除按钮必须与常规保存按钮物理隔离。",
            "parameters": {"dirty_bar": "Sticky bottom Discard/Save", "danger_zone": "Isolated red-bordered footer card", "nav": "Left sticky category list"},
        },
        "pairs_with": ["ui-inter-inline-validation", "ui-inter-destructive-confirm", "ui-comp-token-tag-input"],
        "focus_note": "左侧设置分类 + 右侧分块表单卡 + 脏状态粘性保存条",
    },
    {
        "id": "ui-layout-dashboard-grid",
        "name": "多列指标与图表仪表盘栅格",
        "aliases": ["KPI + Chart Dashboard Grid", "Analytics Bento Layout"],
        "dimension": "layout",
        "branch": "content-grids",
        "summary": "面向业务监控与经营复盘的 12 列结构化分析栅格：顶部全局时间/筛选控制栏、第一排 3–4 张核心 KPI 摘要卡、中部 8:4 主趋势图与构成图、底部全宽明细数据表。",
        "distinguishing_features": [
            "遵循“全局筛选 → 顶层 KPI 脉搏 → 趋势/拆解图表 → 底部明细表”的倒金字塔阅读动线",
            "卡片严格对齐 12 列基线网格与统一内边距，主图占据 2/3 宽度保证时间轴可读，辅图占 1/3",
            "响应式断点自动将 4 列 KPI 折叠为 2×2，将 8:4 图表行降级为单列堆叠，图表比例不畸变",
        ],
        "production_use_cases": ["SaaS 经营驾驶舱、电商营收后台与广告投放概览（Stripe / Mixpanel）", "云资源监控、API 用量计费与运维健康总览页", "财务与个人资产分析看板主页"],
        "facets": {"density": "compact", "platform": "responsive", "interruption": "ambient", "complexity": "system_shell", "scenario_fit": "saas_tool"},
        "ai_invocation": {
            "prompt": "Build a KPI + Chart Dashboard Grid layout: top filter toolbar (date range + segment filters), Row 1 of 4 equal KPI stat cards with delta badges, Row 2 of an 8-column primary trend chart paired with a 4-column breakdown card, and Row 3 full-width interactive data table on a strict 12-column responsive grid.",
            "negative_guardrails": "禁止在首屏塞满 8 张尺寸杂乱、无主次之分的迷你图表；顶栏筛选器必须明确作用于下方所有指标卡与图表。",
            "parameters": {"grid": "12-col CSS Grid (4x3 / 8+4 / 12)", "hierarchy": "Filter → KPI → Chart → Table", "gap": "16–20px uniform"},
        },
        "pairs_with": ["ui-comp-kpi-stat-card", "ui-comp-date-range-picker", "ui-comp-data-table"],
        "focus_note": "顶栏全局筛选 → 4 列 KPI → 8:4 图表行 → 底部明细表",
    },
    {
        "id": "ui-layout-pricing-tiers",
        "name": "多档对比定价与推荐锚点页",
        "aliases": ["Tiered Pricing Comparison Grid", "SaaS Plans & Matrix Layout"],
        "dimension": "layout",
        "branch": "content-grids",
        "summary": "面向商业转化的 3–4 档并列定价卡片布局：顶部“按月 / 按年省 20%”计费切换、中部等高方案卡突出 1 张“推荐（Most Popular）”视觉锚点卡，下方衔接可展开的逐项权益对比矩阵。",
        "distinguishing_features": [
            "严格控制 3–4 档并行，通过顶部高亮标签、品牌色边框与实心主 CTA 锁定唯一推荐档位（价格锚定）",
            "所有卡片的价格区、CTA 按钮与权益清单起始线严格横向对齐，避免长短不一破坏横向扫视",
            "顶部计费周期切换开关即时刷新价格数字与折扣徽章，底部补充 FAQ 与企业定制入口承接长尾疑虑",
        ],
        "production_use_cases": ["SaaS 订阅产品定价页与会员升级弹窗（Linear / Notion / Vercel）", "AI API 套餐额度对比与云服务计费档位展示", "课程、社区与数字产品多版本权益对比页"],
        "facets": {"density": "balanced", "platform": "responsive", "interruption": "ambient", "complexity": "composite", "scenario_fit": "content_brand"},
        "ai_invocation": {
            "prompt": "Build a Tiered Pricing Comparison layout: centered Monthly/Annual (-20% badge) billing toggle, 3 aligned equal-height plan cards (Starter, Pro highlighted as 'Most Popular' with accent ring and primary CTA, Enterprise), strictly aligned price/CTA/feature baselines, and a collapsible feature comparison matrix below.",
            "negative_guardrails": "禁止同时给两张以上卡片打“推荐”高亮或塞入 6 个以上并行档位造成选择瘫痪；每张卡片权益清单精简至 5–7 条核心差异。",
            "parameters": {"tiers": "3–4 columns max", "anchor": "Single highlighted Pro tier", "toggle": "Monthly / Annual live price swap"},
        },
        "pairs_with": ["ui-layout-hero-funnel", "ui-nav-segmented-tabs", "ui-inter-progressive-disclosure"],
        "focus_note": "月/年付切换 + 三档等高对齐 + 单推荐档位视觉锚点",
    },

    # ==================== 03. NAVIGATION (+4) ====================
    {
        "id": "ui-nav-fab-speed-dial",
        "name": "浮动主操作按钮与展开菜单",
        "aliases": ["FAB & Expandable Speed Dial", "Floating Action Menu"],
        "dimension": "navigation",
        "branch": "global-nav",
        "summary": "锚定于屏幕右下角拇指舒适区的唯一高强调浮动动作按钮（FAB），点击后原地扇形或垂直展开 2–4 个带标签的快捷创建/高频动作（Speed Dial），兼顾一触即达与极简主画布。",
        "distinguishing_features": [
            "全屏仅保留 1 枚高对比悬浮主钮（圆形或带图标+文字的 Extended FAB），滚动时可平滑收缩为纯图标",
            "展开 Speed Dial 时主钮旋转 45° 变为关闭键，上方依次浮出带文字气泡的子动作与轻暗背景遮罩",
            "定位在视口右下角并避让底部导航栏与安全区，不打断当前列表浏览即可随时新建内容",
        ],
        "production_use_cases": ["移动端笔记、邮件、日程与记账 App 的快捷新建入口（Material 3 FAB Menu）", "地图、画布与多模态工具的右下角快捷工具触发器", "客服、AI 助手与反馈工单的全局悬浮快捷入口"],
        "facets": {"density": "spacious", "platform": "mobile_first", "interruption": "contextual", "complexity": "atomic", "scenario_fit": "content_brand"},
        "ai_invocation": {
            "prompt": "Build a Floating Action Button (FAB) with Expandable Speed Dial Menu: single prominent primary pill/circle button anchored bottom-right above safe area, rotating '+' to '×' on click to reveal 3 vertically stacked labeled mini-action pills with subtle backdrop scrim and Escape/outside-click dismiss.",
            "negative_guardrails": "禁止在同一页面右下角堆叠 2 个以上互相打架的浮动圆球；Speed Dial 子项不超过 5 个且必须附带清晰文字标签。",
            "parameters": {"position": "Bottom-right thumb zone", "max_actions": "2–5 labeled speed-dial items", "elevation": "Floating shadow + scrim"},
        },
        "pairs_with": ["ui-style-m3-expressive", "ui-layout-mobile-app-shell", "ui-nav-bottom-tab-bar"],
        "focus_note": "右下角唯一悬浮主钮 + 点击展开 3–4 项带标签快捷动作",
    },
    {
        "id": "ui-nav-tree-explorer",
        "name": "层级树形目录与折叠大纲",
        "aliases": ["Hierarchical Tree Explorer", "Nested File / Outline Tree"],
        "dimension": "navigation",
        "branch": "global-nav",
        "summary": "用于浏览深层嵌套文件夹、知识库页面或组件图层树的缩进式可折叠导航器：支持展开箭头、垂直缩进引导线、键盘方向键漫游、节点筛选与悬停快捷新建子项。",
        "distinguishing_features": [
            "每一层级采用固定 14–16px 缩进配极细垂直引导线（Indent Guide），5 层以上依然一眼看清父子归属",
            "支持键盘 `↑/↓` 移动选中、`→` 展开目录、`←` 折叠或回到父节点，并配备节点图标区分容器与叶子",
            "选中当前激活文档时自动高亮整行并展开祖先路径，支持拖拽节点跨目录重新归档",
        ],
        "production_use_cases": ["代码 IDE 文件资源管理器与设计工具图层树（VS Code / Figma）", "多层文档知识库、Notion 嵌套页面与个人笔记目录", "企业后台组织架构树、权限树与分类目管理"],
        "facets": {"density": "compact", "platform": "web_desktop", "interruption": "ambient", "complexity": "composite", "scenario_fit": "saas_tool"},
        "ai_invocation": {
            "prompt": "Build a Hierarchical Tree Explorer navigation component: nested collapsible folder/file nodes with chevron toggles, 16px per-level indent guides, type icons, full keyboard arrow navigation (Up/Down/Left/Right), active node highlight, hover quick-add icon, and ARIA tree/treeitem roles.",
            "negative_guardrails": "禁止缺失缩进引导线导致深层节点视觉漂移；长文件名需单行省略并配完整 Tooltip，禁止换行撑乱整棵树。",
            "parameters": {"indent": "16px + vertical guide line", "keyboard": "Arrow Up/Down/Left/Right", "aria": "role=tree / treeitem"},
        },
        "pairs_with": ["ui-layout-three-pane", "ui-nav-breadcrumbs", "ui-inter-drag-reorder"],
        "focus_note": "折叠箭头 + 垂直缩进引导线 + 键盘方向键层级漫游",
    },
    {
        "id": "ui-nav-infinite-scroll",
        "name": "无限滚动与“加载更多”哨兵",
        "aliases": ["Infinite Scroll & Load-More Sentinel", "Hybrid Progressive Feed"],
        "dimension": "navigation",
        "branch": "local-nav",
        "summary": "面向连续浏览与探索型信息流的渐进式加载导航：滚动接近底部哨兵（IntersectionObserver Sentinel）时自动无缝追加下一批内容，并在 2–3 屏后切换为显式“加载更多”按钮以防页脚永远无法触达。",
        "distinguishing_features": [
            "在内容流底部设置轻量加载骨架/微光旋转哨兵，配合总进度提示（如“已浏览 40 / 180 项”）缓解迷失感",
            "采用混合策略（前 2 次自动滚载 + 后续显式“加载更多”按钮），既保留丝滑探索又保住页脚可达性",
            "点击某条目进入详情再返回时，通过历史状态恢复精确滚动位置，绝不把用户弹回列表顶部",
        ],
        "production_use_cases": ["社交动态流、视觉图库与短视频/灵感瀑布流（Pinterest / X）", "电商商品探索页与新闻资讯信息流", "聊天记录历史消息向上滚动按需加载"],
        "facets": {"density": "balanced", "platform": "responsive", "interruption": "ambient", "complexity": "composite", "scenario_fit": "content_brand"},
        "ai_invocation": {
            "prompt": "Build a Hybrid Infinite Scroll & Load-More Sentinel pattern: IntersectionObserver sentinel at feed bottom that auto-fetches next page with subtle inline loading indicator, transitions to an explicit 'Load More' button after 2 auto-loads to keep the footer reachable, shows loaded count progress, and preserves scroll restoration on back navigation.",
            "negative_guardrails": "禁止在需要按页码精确复核、比对或记住位置的后台表格中用纯无限滚动替代显式分页；禁止无限吞噬页面页脚。",
            "parameters": {"trigger": "IntersectionObserver sentinel", "hybrid_cap": "2 auto-loads → Load More btn", "counter": "Showing N of Total"},
        },
        "pairs_with": ["ui-layout-masonry-feed", "ui-inter-skeleton-shimmer", "ui-nav-filter-chips"],
        "focus_note": "底部哨兵自动续载 + 显式加载更多兜底 + 进度计数",
    },
    {
        "id": "ui-nav-floating-dock",
        "name": "悬浮胶囊工具坞",
        "aliases": ["Floating Pill Dock", "Contextual Bottom Toolbar"],
        "dimension": "navigation",
        "branch": "local-nav",
        "summary": "脱离边缘边框、居中悬浮于画布或内容底部（或顶部）的高辨识胶囊工具栏：仅收纳当前创作/预览模式最核心的 4–7 个高频切换工具，最大化释放主视口空间。",
        "distinguishing_features": [
            "采用居中胶囊外框（`border-radius: 999px`）、柔和环境投影与分组竖线，与下方画布形成明确前后分层",
            "工具图标配短文字或悬停快捷键提示（如 `V 选择` / `T 文本`），当前激活工具以高对比填充胶囊高亮",
            "在滚动或专注创作时可自动微缩或淡隐，避免像固定通栏那样永久侵占宝贵的纵向画布高度",
        ],
        "production_use_cases": ["无限白板、矢量设计工具与思维导图底部核心工具坞（Figma / FigJam / Excalidraw）", "演示文稿预览、图片标注与 3D 场景视角切换栏", "现代空间界面与桌面端应用悬浮快捷控制条"],
        "facets": {"density": "balanced", "platform": "web_desktop", "interruption": "ambient", "complexity": "atomic", "scenario_fit": "saas_tool"},
        "ai_invocation": {
            "prompt": "Build a Floating Pill Dock contextual toolbar: centered bottom-floating capsule (border-radius 999px) with elevated shadow, translucent backdrop, 5–7 grouped tool icon buttons separated by subtle vertical dividers, active tool filled highlight, and hover shortcut tooltips.",
            "negative_guardrails": "禁止在悬浮胶囊里塞入超过 8–9 个拥挤图标或嵌套二级文本菜单；它只承载当前模式最高频的一级工具。",
            "parameters": {"shape": "Centered floating pill (999px)", "items": "4–7 core tools + dividers", "position": "Bottom-center offset 16–24px"},
        },
        "pairs_with": ["ui-layout-canvas-inspector", "ui-style-liquid-glass", "ui-inter-keyboard-shortcuts"],
        "focus_note": "画布底部居中胶囊 + 分组工具图标 + 激活态高亮",
    },

    # ==================== 04. COMPONENT (+4) ====================
    {
        "id": "ui-comp-date-range-picker",
        "name": "双月历日期范围与快捷预设选择器",
        "aliases": ["Date Range Picker & Presets", "Dual-Calendar Range Selector"],
        "dimension": "component",
        "branch": "overlay-selection",
        "summary": "面向数据看板、报表筛选与酒店/航班预订的复合日期选择浮层：左侧提供“近 7 天 / 近 30 天 / 本季度”一键快捷预设，右侧展示连续起止高亮的双月历网格与起止日期输入框。",
        "distinguishing_features": [
            "将 80% 高频需求收口到左侧快捷预设列表（Today / Last 7d / Last 30d / MTD），一键选中无需翻月",
            "日历网格内清晰区分起止端点（深色实心胶囊）与中间连续区间（浅色连通色带），悬停即时预览区间长度",
            "底部附带精确输入栏、时区标注与“取消 / 应用”按钮，避免误点单日立即触发昂贵的后端查询",
        ],
        "production_use_cases": ["BI 仪表盘、广告投放分析与财务对账的时间范围过滤（Stripe / GA4）", "酒店、机票、租车与会议室预约的起止日期选择", "日志审计、工单导出与排期甘特图的时间窗设定"],
        "facets": {"density": "compact", "platform": "web_desktop", "interruption": "contextual", "complexity": "composite", "scenario_fit": "saas_tool"},
        "ai_invocation": {
            "prompt": "Build a Date Range Picker & Presets popover component: left sidebar of quick presets (Today, Last 7 Days, Last 30 Days, This Quarter), right dual-month calendar grid with solid start/end caps and tinted continuous range band on hover/select, plus footer date inputs and explicit Cancel/Apply actions.",
            "negative_guardrails": "禁止让用户选一个 90 天跨度还得连点 10 次切月箭头；移动端需自动降级为单月纵向滚动日历而非挤爆双月视图。",
            "parameters": {"presets": "Quick relative ranges on left", "range_ui": "Solid endpoints + soft band", "apply": "Explicit Apply button"},
        },
        "pairs_with": ["ui-layout-dashboard-grid", "ui-comp-data-table", "ui-nav-filter-chips"],
        "focus_note": "左侧快捷周期预设 + 双月历连续区间色带 + 显式应用确认",
    },
    {
        "id": "ui-comp-token-tag-input",
        "name": "多选令牌与标签输入框",
        "aliases": ["Tag / Token Multi-Select Input", "Chip Input Field"],
        "dimension": "component",
        "branch": "overlay-selection",
        "summary": "将多个离散实体（邮箱收件人、文章标签、过滤条件、技能词）以可独立删除的胶囊令牌（Tokens/Chips）内联嵌入输入框中，支持回车/逗号生成令牌、退格键逐个回删与下拉自动补全。",
        "distinguishing_features": [
            "输入文本按 Enter / 逗号即时转为带 `×` 删除按钮的紧凑胶囊，并可携带头像或颜色圆点增强辨识",
            "原生键盘流体验：输入框为空时按一次 Backspace 高亮末尾令牌，再按一次删除，零鼠标即可高效编辑",
            "配合异步下拉建议菜单与非法格式校验（如无效邮箱标红），同时支持粘贴逗号分隔列表一键批量拆词",
        ],
        "production_use_cases": ["邮件收件人（To/CC）、协作成员邀请与日程参会人输入", "工单/内容管理系统的多标签分类与技能筛选框", "高级搜索栏与条件规则引擎的多值输入控件"],
        "facets": {"density": "compact", "platform": "responsive", "interruption": "contextual", "complexity": "atomic", "scenario_fit": "saas_tool"},
        "ai_invocation": {
            "prompt": "Build a Tag / Token Multi-Select Input component: flex-wrap input container displaying selected items as removable pill tokens (with optional avatar/dot and '×' button), Enter/comma token creation, Backspace-to-remove-last keyboard flow, autocomplete dropdown suggestions, and invalid-token red highlight state.",
            "negative_guardrails": "禁止把大量已选标签挤在单行横滚容器里看不清全貌；超过预设数量上限时需清晰提示或优雅折叠为 `+N more`。",
            "parameters": {"keys": "Enter/Comma add, Backspace remove", "wrap": "Multi-line flex-wrap pills", "paste": "Split comma/newline batch"},
        },
        "pairs_with": ["ui-comp-combobox-search", "ui-layout-settings-split", "ui-inter-inline-validation"],
        "focus_note": "内联可删胶囊令牌 + 回车成词/退格回删 + 下拉自动补全",
    },
    {
        "id": "ui-comp-bulk-action-bar",
        "name": "悬浮多选批量操作栏",
        "aliases": ["Floating Bulk Action Bar", "Multi-Select Contextual Toolbar"],
        "dimension": "component",
        "branch": "data-action",
        "summary": "默认完全隐藏、仅当用户在表格、卡片网格或图库中勾选 ≥1 项时自底部居中浮起的深色高对比操作条：清晰汇报已选数量，并集中提供批量打标、归档、导出、删除与一键取消全选。",
        "distinguishing_features": [
            "零常态占位：未勾选时界面保持绝对清爽，勾选首项后平滑滑出高对比悬浮胶囊操作条",
            "左侧明确展示“已选 N 项”徽章与“全选跨页 / 清除选择”快捷切换，消除误操作范围不清的焦虑",
            "右侧将常用批量动作（移动、改状态、导出）与高危动作（批量删除）用分割线隔开，配合撤销 Toast",
        ],
        "production_use_cases": ["后台管理表格、CRM 线索库与邮件收件箱批量处理（Linear / Gmail / Airtable）", "媒体资产库、照片图库与文件管理器的批量移动/下载/删除", "任务清单与审批队列的多选批量通过"],
        "facets": {"density": "compact", "platform": "web_desktop", "interruption": "contextual", "complexity": "composite", "scenario_fit": "saas_tool"},
        "ai_invocation": {
            "prompt": "Build a Floating Bulk Action Bar component: hidden by default, smoothly slides up centered at the bottom viewport when >=1 table/grid rows are selected, displaying an inverted high-contrast dark pill with selected count badge, 'Clear' / 'Select all', grouped batch action buttons (Tag, Export), separated red Delete action, and Esc-to-deselect.",
            "negative_guardrails": "禁止在未勾选任何条目时把一堆置灰的批量按钮永久挂在表格顶部占位；批量删除必须触发二次确认或可撤销 Toast。",
            "parameters": {"trigger": "Appears when selectedCount >= 1", "surface": "High-contrast inverted pill", "dismiss": "Clear button or Esc"},
        },
        "pairs_with": ["ui-comp-data-table", "ui-inter-toast-undo", "ui-nav-pagination-bar"],
        "focus_note": "勾选即现的底部深色浮条 + 已选计数 + 批量动作与危险隔离",
    },
    {
        "id": "ui-comp-ai-prompt-bar",
        "name": "AI 意图提示栏与建议指令胶囊",
        "aliases": ["AI Prompt Bar & Action Chips", "Contextual AI Command Input"],
        "dimension": "component",
        "branch": "data-action",
        "summary": "取代笨重全屏聊天窗的嵌入式 AI 意图输入组件：将自然语言输入框、上下文附件/范围标签、3–5 个一键预设动作胶囊（Suggested Chips）与模型/参数微调收口在业务页原位。",
        "distinguishing_features": [
            "降低“面对空白输入框不知怎么问”的冷启动阻力：输入框下方直接排布 3–5 枚结合当前页面上下文的快捷意图胶囊",
            "显式展示当前绑定的上下文范围芯片（如 `@当前表格` / `@近30天数据`），让用户清楚 AI 看到了什么",
            "支持快捷键唤起、回车即触发，结果可直接原地注入页面或展开局部结果卡，无需跳出工作流",
        ],
        "production_use_cases": ["嵌入式文档、表格、BI 看板与设计画布中的原位 AI 助手入口", "搜索框升级为“搜索 + AI 问答 + 快捷动作”的混合意图栏", "电商导购、内容生成与研发控制台的参数化提示词输入条"],
        "facets": {"density": "balanced", "platform": "responsive", "interruption": "contextual", "complexity": "composite", "scenario_fit": "ai_workflow"},
        "ai_invocation": {
            "prompt": "Build a Contextual AI Prompt Bar component: elevated rounded input box with sparkle icon, attached context scope pills (e.g. '@Current Table'), inline submit/shortcut hint, optional model/tone selector, and a row of 3–4 clickable suggested action chips underneath to eliminate blank-prompt friction.",
            "negative_guardrails": "禁止在只有一个确定性功能的页面强行塞入开放式空白聊天框；必须显式标明 AI 当前读取的上下文范围。",
            "parameters": {"cold_start": "3–5 suggested action chips", "scope": "Explicit @context pills", "placement": "Inline in workflow (not chat silo)"},
        },
        "pairs_with": ["ui-inter-ai-citation-trust", "ui-inter-streaming-response", "ui-nav-command-palette"],
        "focus_note": "上下文范围芯片 + 嵌入式意图框 + 一键建议动作胶囊",
    },

    # ==================== 05. INTERACTION (+4) ====================
    {
        "id": "ui-inter-offline-sync-banner",
        "name": "离线状态与同步冲突恢复横幅",
        "aliases": ["Offline / Sync Status Banner", "Local-First Resilience Pattern"],
        "dimension": "interaction",
        "branch": "loading-feedback",
        "summary": "面向协作编辑、离线笔记与弱网移动应用的韧性状态反馈模式：断网时立即在顶栏显式提示“离线编辑中（N 项变更已暂存本地）”，恢复连接后自动重试同步，遇到冲突时提供清晰对比与手工重试入口。",
        "distinguishing_features": [
            "清晰区分 4 种系统同步态：在线已同步（静默）、弱网/离线暂存（琥珀提示条）、重连同步中（微动效进度）与同步失败/冲突（红条 + 重试）",
            "明确告知用户“你的修改已保存在本地，不会丢失”，彻底消除弱网下继续输入的恐惧",
            "断网恢复后自动指数退避重连，同时保留“立即重试”按钮把控制权交给用户",
        ],
        "production_use_cases": ["本地优先（Local-First）笔记、文档与白板协作工具（Linear / Notion / Figma）", "移动端通勤阅读、外勤巡检表单与离线记账应用", "高频交易、实时监控与长表单填写页的断连保护"],
        "facets": {"density": "compact", "platform": "responsive", "interruption": "ambient", "complexity": "atomic", "scenario_fit": "saas_tool"},
        "ai_invocation": {
            "prompt": "Build an Offline & Sync Status Recovery Banner pattern: non-blocking top status strip transitioning cleanly across Offline (amber pill + 'Saved locally · 3 pending changes'), Reconnecting (spinner + countdown), Sync Failed (red alert + 'Retry now' button), and auto-dismissing Synced confirmation once online.",
            "negative_guardrails": "禁止断网时直接弹出全屏阻断错误页丢弃用户输入，也禁止静默吞掉保存失败让用户误以为已同步云端。",
            "parameters": {"states": "Offline / Pending / Syncing / Retry", "queue": "Local pending count badge", "control": "Auto-retry + manual Retry CTA"},
        },
        "pairs_with": ["ui-inter-optimistic-ui", "ui-layout-mobile-app-shell", "ui-inter-toast-undo"],
        "focus_note": "离线本地暂存提示 + 队列计数 + 自动重连与手动重试",
    },
    {
        "id": "ui-inter-coachmark-tour",
        "name": "聚光灯新手引导与步骤气泡",
        "aliases": ["Onboarding Coachmark", "Spotlight Guided Tour"],
        "dimension": "interaction",
        "branch": "loading-feedback",
        "summary": "在真实界面之上以半透明遮罩聚光灯（Spotlight Cutout）高亮 1 个目标控件，旁侧锚定极简步骤气泡（“1/3 · 下一步 · 跳过”），用 3 步以内教会用户关键新能力而不脱离真实上下文。",
        "distinguishing_features": [
            "直接挖空高亮真实页面上的按钮或面板，用户一眼记住功能在界面中的真实空间位置",
            "气泡内严格控制在 1 句核心价值 + 步骤进度（如 `2 / 3`）+ 显眼“跳过（Skip）”按钮，绝不强行绑架",
            "支持按需触发或在新功能上线时仅对未触达用户展示一次，并记录已读状态避免反复骚扰",
        ],
        "production_use_cases": ["复杂 SaaS 工作台与专业创作软件的首次冷启动引导", "重大版本更新后对新增核心入口（如 AI 提示栏/快捷键）的定向聚焦提示", "B2B 企业软件新员工上手任务清单联动导览"],
        "facets": {"density": "spacious", "platform": "web_desktop", "interruption": "modal_focus", "complexity": "composite", "scenario_fit": "saas_tool"},
        "ai_invocation": {
            "prompt": "Build a Spotlight Coachmark Guided Tour pattern: dimmed viewport scrim with a clean rounded spotlight cutout around the target UI control, anchored popover card with concise 1-sentence value copy, step indicator ('2 of 3'), primary Next/Done button, and always-visible Skip/Esc exit.",
            "negative_guardrails": "禁止设计超过 5 步的冗长强制教程或隐藏“跳过”按钮；用户首次打开空工作台时优先用可操作空状态而非十连弹窗。",
            "parameters": {"steps": "Max 3–4 focused steps", "cutout": "Spotlight highlight ring on real target", "escape": "Always-visible Skip + Esc"},
        },
        "pairs_with": ["ui-inter-empty-state", "ui-comp-popover-menu", "ui-comp-ai-prompt-bar"],
        "focus_note": "半透明遮罩挖空高亮目标 + 3 步内气泡 + 随时可跳过",
    },
    {
        "id": "ui-inter-ai-citation-trust",
        "name": "AI 溯源引用气泡与可撤销信任态",
        "aliases": ["AI Citation Popover & Trust States", "Verifiable AI Output Pattern"],
        "dimension": "interaction",
        "branch": "direct-manipulation",
        "summary": "建立 AI 生成内容可信度的核心交互组合：行内可悬停/点击的编号溯源徽章（`[1]`）、展开显示原文片段的引用浮卡、显式置信度/边界声明、一键撤销（Undo）以及生成失败时的优雅手工降级路径。",
        "distinguishing_features": [
            "每个关键结论后紧跟可交互溯源角标，悬停即浮现来源标题、摘录原文与直达链接，实现 1 秒核验",
            "底部工具栏固定配备“撤销/恢复原文（Undo）”“重新生成”“复制”与轻量“AI 生成 · 请复核关键数据”透明标识",
            "当检索无结果或模型超时时，展示结构化降级卡片并提供手动填写/切换数据源路径，绝不胡编凑数",
        ],
        "production_use_cases": ["RAG 知识库问答、AI 研究助手与法律/金融研报总结界面（Perplexity / NotebookLM）", "SaaS 产品内的 AI 自动填表、摘要生成与决策建议卡片", "企业级 AI 客服与工单草稿辅助回复面板"],
        "facets": {"density": "balanced", "platform": "responsive", "interruption": "contextual", "complexity": "composite", "scenario_fit": "ai_workflow"},
        "ai_invocation": {
            "prompt": "Build an AI Citation & Trust States UI pattern: generated output card featuring inline interactive numeric citation badges ([1], [2]) that reveal source snippet popovers on hover/click, a subtle confidence/verification notice, an always-working Undo/Revert action, and a graceful fallback card with manual path on failure.",
            "negative_guardrails": "禁止输出无溯源、无撤销按钮的“黑盒断言”结果；禁止把所有引用链接一股脑堆在文末而无法与具体句段对应。",
            "parameters": {"citations": "Inline [N] badges + snippet popover", "reversibility": "1-click Undo / Revert", "transparency": "Source + confidence + fallback"},
        },
        "pairs_with": ["ui-comp-ai-prompt-bar", "ui-inter-streaming-response", "ui-comp-popover-menu"],
        "focus_note": "行内 [1] 溯源气泡 + 一键撤销回退 + 透明边界与失败降级",
    },
    {
        "id": "ui-inter-inline-ghost-diff",
        "name": "行内幽灵补全与 Diff 采纳浮条",
        "aliases": ["Inline Ghost-Text & Diff Accept/Reject", "AI Co-Editing Suggestion Pattern"],
        "dimension": "interaction",
        "branch": "direct-manipulation",
        "summary": "面向代码编辑器与智能写作的原位人机共创交互：光标处以低不透明度斜体/浅灰呈现幽灵补全（Tab 采纳 / Esc 忽略），修改已有段落时原地渲染红删绿增 Diff 并附带悬浮“全部接受 / 拒绝”操作条。",
        "distinguishing_features": [
            "零弹窗、零侧边栏来回复制：建议内容直接生长在用户当前视觉焦点与光标所在行",
            "明确的视觉分层区分“已确认正文（实色）”与“待确认 AI 建议（45% 透明度幽灵字或绿底新增块）”",
            "高频键盘微操闭环：`Tab` 一键采纳、`Cmd+→` 逐词采纳、`Esc` 零成本退回，保持心流不断档",
        ],
        "production_use_cases": ["AI 代码编辑器行内补全与局部重构审阅（Cursor / GitHub Copilot）", "智能写作工具、邮件润色与合同条款修改建议审阅", "公式/SQL/正则生成器的原位预览与采纳"],
        "facets": {"density": "compact", "platform": "web_desktop", "interruption": "ambient", "complexity": "atomic", "scenario_fit": "ai_workflow"},
        "ai_invocation": {
            "prompt": "Build an Inline Ghost-Text & Diff Accept/Reject pattern: render AI completion inline at the caret in 45% muted ghost text with a tiny 'Tab' keycap hint, and for edits render inline red-strikethrough removals + green-tinted additions with a floating mini toolbar ('Accept ⌘↵ / Reject Esc') directly anchored above the hunk.",
            "negative_guardrails": "禁止未经用户确认直接静默覆盖原文且无法查看改了哪里；幽灵补全字色必须与已输入正文形成清晰灰度差。",
            "parameters": {"ghost": "45% muted inline preview + Tab hint", "diff": "Inline red del / green add hunk", "controls": "Accept ⌘↵ / Reject Esc"},
        },
        "pairs_with": ["ui-comp-inline-edit", "ui-inter-keyboard-shortcuts", "ui-style-terminal-mono"],
        "focus_note": "光标处半透明幽灵补全 + 原位红绿 Diff + Tab/Esc 极速采纳",
    },
]

# Symmetric contrast pairs for all 20 v3.0 items (every new item gets >= 2 sharp contrasts)
UI_CONTRAST_PAIRS_V3 = [
    # 01. style
    ("ui-style-liquid-glass", "ui-style-glassmorphism", "两者都运用半透明背景模糊（backdrop-filter）与层次透叠", "传统毛玻璃常把卡片、表单与弹窗大面积做成半透明；液态玻璃规范严格限定仅顶/底导航与悬浮控制层透明折射，下方内容层保持纯净不透明并配渐进模糊防文字打架。"),
    ("ui-style-liquid-glass", "ui-style-spatial-layered", "两者都强调轻盈透叠与前后空间层次感", "液态玻璃聚焦常规二维屏上的浮动导航控制条与渐进模糊；轻量空间景深界面面向大屏/头显多窗口，强调三层 Z 轴景深、前探饰条与微光凝视反馈。"),
    ("ui-style-m3-expressive", "ui-style-mobile-native", "两者都是面向跨端与移动应用的现代官方系统视觉语言", "移动端原生系统风偏重克制中性的浅灰底+白卡分组秩序（Apple HIG 经典范式）；弹性表现力系统风强调动态色调容器、大跨度字重对比与连接式按钮组的弹簧形变。"),
    ("ui-style-m3-expressive", "ui-style-soft-tactile", "两者都在追求按钮与容器的物理触感反馈", "柔和触感新拟态依靠同色系凹凸双阴影容易牺牲对比度；弹性表现力系统风依靠高区分度色调容器与圆角形变传递触感，可读性与无障碍性远高于新拟态。"),
    ("ui-style-high-contrast-a11y", "ui-style-neobrutalism", "两者都使用高对比度色彩与清晰醒目的实线边框", "新粗野主义以粗黑偏移硬阴影和高饱和撞色追求叛逆审美张力；高对比无障碍专注风以 WCAG AAA ≥7:1 可读性、清晰偏移焦点环和三重状态编码服务无障碍与合规效率。"),
    ("ui-style-high-contrast-a11y", "ui-style-minimal-saas", "两者都追求克制无装饰、信息清晰高效的工具气质", "极简 SaaS 常使用极淡浅灰边框和低饱和次级文字换取轻盈感；高对比无障碍风主动放弃弱灰边框，确保所有边界、焦点环与字号放大 200% 后依然清晰无歧义。"),
    ("ui-style-spatial-layered", "ui-style-dark-ambient", "两者都常以深色环境为基底并用微光塑造高级科技感", "暗黑微光界面主打深底霓虹径向光晕与科技叙事氛围；轻量空间景深界面重心在物理 Z 轴窗口分层、悬浮饰条与克制的镜面高光聚焦。"),

    # 02. layout
    ("ui-layout-mobile-app-shell", "ui-layout-centered-reading", "两者在移动端都呈现单列纵向浏览流", "单栏居中阅读流只关注文章容器的最佳行宽（60–75 字符）与纯净排版；移动端安全区应用壳层解决的是完整 App 框架：100dvh 动态视口、上下安全区避让与底部拇指固定栏。"),
    ("ui-layout-mobile-app-shell", "ui-layout-sidebar-main", "两者分别是移动端与桌面端最经典的全局应用主壳层", "左侧固定栏+主区依赖桌面横向宽度实现常驻导航；移动端安全区应用壳层将导航下沉至底部拇指区并隔离主滚容器，适配单手窄屏操作。"),
    ("ui-layout-settings-split", "ui-layout-master-detail", "两者都是左列目录、右列展示对应内容的双栏联动骨架", "列表-详情联动面向动态增长的记录流（邮件/工单）频繁切换查看；分组设置中心面向有限静态配置分类，核心特征是分块表单卡、底部危险区隔离与脏状态粘性保存条。"),
    ("ui-layout-settings-split", "ui-layout-holy-grail", "两者都包含左侧固定分类导航与右侧长内容滚动区", "圣杯文档布局面向只读知识阅读，右侧配吸顶目录锚点；分组设置中心面向高频写操作与配置保存，右侧以表单控件卡和粘性保存条为核心。"),
    ("ui-layout-dashboard-grid", "ui-layout-bento-grid", "两者都采用多列网格排布不同尺寸的圆角数据卡片", "便当盒网格偏向品牌展示与特性叙事，追求非对称视觉节奏；仪表盘栅格服务严谨经营分析，遵循“顶栏筛选 → 4 列 KPI → 8:4 图表 → 明细表”的倒金字塔动线。"),
    ("ui-layout-dashboard-grid", "ui-layout-three-pane", "两者都是桌面端高信息密度的专业工作台骨架", "三栏工作台适合对象浏览与属性编辑（邮件/IDE）；仪表盘栅格没有窄列表栏，而是以 12 列宽屏画布承载多维度指标监控与图表下钻。"),
    ("ui-layout-pricing-tiers", "ui-layout-hero-funnel", "两者都直接服务商业转化与产品官网营销页", "首屏英雄区转化页负责讲清价值主张并引导点击；多档定价对比页是转化临门一脚，核心在月/年付切换、等高对齐与单推荐档位的价格锚定设计。"),
    ("ui-layout-pricing-tiers", "ui-layout-bento-grid", "两者都通过并列卡片展示产品能力与卖点", "便当盒网格用来展示并行的多个功能亮点，彼此无互斥关系；多档定价页用于帮助用户在互斥套餐间快速决策，强调横向基线对齐与单一推荐高亮。"),

    # 03. navigation
    ("ui-nav-fab-speed-dial", "ui-nav-bottom-tab-bar", "两者都位于移动端屏幕底部的拇指黄金触控区", "底部标签栏负责在 3–5 个顶级页面间切换上下文；浮动主操作按钮（FAB）聚焦全屏唯一的最高频创建/主动作，不承担页面路由切换。"),
    ("ui-nav-fab-speed-dial", "ui-nav-floating-dock", "两者都是悬浮在主内容之上的高辨识快捷操作载体", "FAB 锚定在右下角，常态收敛为单点按钮、按需展开子动作；悬浮胶囊工具坞居中平铺 4–7 个并列模式工具，适合桌面画布高频直点切换。"),
    ("ui-nav-tree-explorer", "ui-nav-breadcrumbs", "两者都用于表达多层嵌套目录与文件父子层级关系", "面包屑只展示当前节点到根节点的单条线性路径，占极小水平空间；层级树形目录完整展开多分支全貌，支持跨分支跳转、折叠大纲与键盘方向键漫游。"),
    ("ui-nav-tree-explorer", "ui-nav-collapsible-rail", "两者都常作为桌面应用最左侧的纵向导航容器", "可折叠图标侧栏适合 5–8 个扁平一级模块切换；树形目录专为深层递归结构（文件、文档、图层）设计，提供缩进引导线与任意层级展开。"),
    ("ui-nav-infinite-scroll", "ui-nav-pagination-bar", "两者都是处理数百至数千条长列表数据的核心加载导航", "显式分页栏支持精确跳页、记住页码位置并保持页脚可达，适合后台管理表格；无限滚动哨兵提供无中断连续浏览体验，适合社交流、图库与探索型信息流。"),
    ("ui-nav-infinite-scroll", "ui-inter-skeleton-shimmer", "两者常配合出现在异步数据加载场景中", "骨架屏微光用于首屏或局部容器等待渲染时的空间占位；无限滚动哨兵是一种列表分页加载机制，负责在滚近底部时触发续载并用“加载更多”保住页脚。"),
    ("ui-nav-floating-dock", "ui-nav-segmented-tabs", "两者都常呈现为紧凑的胶囊状横向按钮组", "分段选项卡用于切换同一容器内的互斥视图或状态（如列表/看板）；悬浮胶囊工具坞脱离文档流浮于画布上方，承载画笔、选择、批注等高频创作工具。"),

    # 04. component
    ("ui-comp-date-range-picker", "ui-comp-combobox-search", "两者都是点击后展开浮层进行精确条件选择的表单控件", "可搜索组合框用于从长文本选项列表中模糊匹配枚举项；双月历日期范围选择器专为连续时间跨度设计，核心在快捷周期预设与跨月连续色带预览。"),
    ("ui-comp-date-range-picker", "ui-nav-filter-chips", "两者常共同出现在数据后台顶部的条件筛选栏中", "筛选胶囊栏用于管理多个已激活的离散过滤条件并支持逐一移除；日期范围选择器是高密度时间窗专精组件，支持起止端点与相对周期一键切换。"),
    ("ui-comp-token-tag-input", "ui-comp-combobox-search", "两者都支持输入关键词进行模糊检索与下拉联想选择", "组合框通常聚焦单选或把多选结果收进下拉框内；令牌标签输入框把已选多项以可独立删除的胶囊直接内联渲染在输入框中，支持回车成词与退格键逐个回删。"),
    ("ui-comp-token-tag-input", "ui-nav-filter-chips", "两者都在视觉上呈现为一行可点击关闭的圆角胶囊标签", "筛选胶囊栏位于列表上方用于展示和移除只读筛选态；令牌输入框本身是可聚焦、可键入、可粘贴拆词的表单输入控件。"),
    ("ui-comp-bulk-action-bar", "ui-comp-split-button", "两者都在同一操作入口聚合多个关联动作以节省界面空间", "主次分裂按钮常驻展示，把 1 个主动作和若干次级变体折叠在下拉箭头里；悬浮批量操作栏平时完全隐藏，仅在勾选 ≥1 项记录时浮现以执行跨行批量处理。"),
    ("ui-comp-bulk-action-bar", "ui-inter-toast-undo", "两者都常在屏幕底部居中以深色高对比悬浮胶囊形态出现", "轻提示与撤销 Toast 是操作完成后的短暂状态反馈（3–5 秒自动消失）；悬浮批量操作栏是操作前的主动工具条，持续停留直至用户执行批量动作或清空勾选。"),
    ("ui-comp-ai-prompt-bar", "ui-layout-chat-composer", "两者都以自然语言提示词输入框作为 AI 交互核心", "对话流壳层占据整屏或多轮历史记录，适合开放式长对话；AI 意图提示栏是轻量嵌入式组件，以“范围芯片 + 建议指令胶囊”嵌入业务页原位，降低空白输入阻力。"),
    ("ui-comp-ai-prompt-bar", "ui-nav-command-palette", "两者都支持快捷键唤起并通过单行输入直达动作", "命令面板（⌘K）面向确定性的页面跳转与系统指令模糊匹配；AI 意图提示栏面向开放式生成与语义指令，配上下文范围芯片与可点击建议胶囊。"),

    # 05. interaction
    ("ui-inter-offline-sync-banner", "ui-inter-toast-undo", "两者都负责向用户传递系统的异步状态变化", "Toast 适合短暂一次性的成功或撤销提示；离线/同步恢复横幅是持续可见的韧性状态条，必须常驻告知本地暂存数量并在断网恢复时提供重连与手动重试。"),
    ("ui-inter-offline-sync-banner", "ui-inter-optimistic-ui", "两者共同构成现代本地优先（Local-First）应用的体验闭环", "乐观更新解决的是“点击瞬间零等待”的响应速度；离线同步横幅解决的是“网络异常或写入失败时诚实兜底、不丢数据”的信任保障。"),
    ("ui-inter-coachmark-tour", "ui-inter-empty-state", "两者都用于降低新用户首次进入产品时的理解与冷启动门槛", "引导型空状态在数据为空时自然占据内容区给出创建入口；聚光灯新手引导悬浮在已有界面的真实控件之上，通过局部挖空高亮分步教会用户关键功能位置。"),
    ("ui-inter-coachmark-tour", "ui-comp-popover-menu", "两者都采用带小三角箭头、锚定目标元素的轻量浮层卡片", "锚点气泡菜单由用户主动点击触发、承载快捷操作或详情；聚光灯新手引导由系统主动触发并附带全屏半透明遮罩挖空与步骤进度，聚焦单次教学。"),
    ("ui-inter-ai-citation-trust", "ui-inter-streaming-response", "两者共同决定用户在 AI 生成过程中的掌控感与可信度", "流式生成 UI 解决“等待过程不卡顿、随时可停止”的实时感；AI 溯源信任态解决“结果从哪来、错了怎么一键撤销或走手工兜底”的可靠性问题。"),
    ("ui-inter-ai-citation-trust", "ui-inter-inline-ghost-diff", "两者都强调人类对 AI 产出的透明审核与最终控制权", "溯源信任态面向问答、摘要与分析卡片，核心是行内 `[1]` 引用核验与一键回退；行内幽灵 Diff 面向写作与代码共创，核心是光标处原位预览与 Tab/Esc 极速采纳。"),
    ("ui-inter-inline-ghost-diff", "ui-comp-inline-edit", "两者都允许用户在原位直接完成文本修改而无需打开弹窗", "点击就地编辑是纯人类主动触发的文本字段修改；行内幽灵补全与 Diff 是 AI 主动提出修改建议、由人类通过半透明预览或红绿对比做采纳/拒绝的共创模式。"),
    ("ui-inter-inline-ghost-diff", "ui-inter-streaming-response", "两者都用于将大模型生成的文本呈现在界面上", "流式输出在独立回复气泡中逐词吐出完整新段落；行内幽灵补全直接附着在用户当前光标或原有代码/文段中，以低不透明度预览或红绿 Diff 保持编辑心流。"),
]

# Natural backlinks to eliminate all 5 prior pairs_with islands AND ensure 0 islands across all 80 items
UI_EXTRA_PAIRS_V3 = {
    # Eliminate the 5 previously unreferenced items + backlink all 20 new items
    "ui-style-minimal-saas": ["ui-layout-settings-split", "ui-comp-ai-prompt-bar"],
    "ui-style-dense-pro": ["ui-layout-dashboard-grid", "ui-comp-bulk-action-bar", "ui-nav-tree-explorer"],
    "ui-style-editorial-commerce": ["ui-layout-hero-funnel", "ui-layout-pricing-tiers"],
    "ui-style-mobile-native": ["ui-layout-mobile-app-shell", "ui-nav-mobile-drawer", "ui-nav-fab-speed-dial"],
    "ui-style-glassmorphism": ["ui-style-liquid-glass", "ui-style-spatial-layered"],
    "ui-style-dark-ambient": ["ui-style-spatial-layered", "ui-inter-inline-ghost-diff"],
    "ui-style-swiss-editorial": ["ui-style-high-contrast-a11y", "ui-layout-pricing-tiers"],
    "ui-style-soft-tactile": ["ui-style-m3-expressive"],
    "ui-layout-sidebar-main": ["ui-nav-tree-explorer", "ui-layout-dashboard-grid"],
    "ui-layout-canvas-inspector": ["ui-nav-floating-dock", "ui-style-spatial-layered"],
    "ui-layout-masonry-feed": ["ui-nav-infinite-scroll"],
    "ui-layout-chat-composer": ["ui-comp-ai-prompt-bar", "ui-inter-ai-citation-trust"],
    "ui-nav-filter-chips": ["ui-comp-date-range-picker", "ui-comp-token-tag-input", "ui-comp-combobox-search"],
    "ui-nav-pagination-bar": ["ui-comp-bulk-action-bar"],
    "ui-comp-data-table": ["ui-nav-pagination-bar", "ui-comp-bulk-action-bar", "ui-comp-date-range-picker"],
    "ui-comp-modal-dialog": ["ui-inter-destructive-confirm"],
    "ui-comp-inline-edit": ["ui-inter-inline-ghost-diff"],
    "ui-inter-empty-state": ["ui-inter-coachmark-tour"],
    "ui-inter-optimistic-ui": ["ui-inter-offline-sync-banner"],
    "ui-inter-streaming-response": ["ui-inter-ai-citation-trust"],
}

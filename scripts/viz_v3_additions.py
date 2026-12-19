#!/usr/bin/env python3
"""
Information Visualization Gallery v3.0 additions (+5 items, 1 per dimension → 65 total, 13 per dim):
  01. comparison / temporal-change: viz-cmp-bump-chart (凹凸排名变迁图)
  02. distribution / single-distribution: viz-dist-ecdf (经验累积分布与分位数图)
  03. hierarchy / part-to-whole: viz-hier-circle-packing (圆形嵌套打包图)
  04. network / system-process: viz-net-service-blueprint (用户旅程与服务蓝图)
  05. spatial / editorial-infographic: viz-spa-decision-tree (可视化决策树与选型导图)
"""

VIZ_V3_NEW_ITEMS = [
    {
        "id": "viz-cmp-bump-chart",
        "name": "凹凸排名变迁图",
        "aliases": ["Bump Chart", "Multi-Period Rank Change Chart"],
        "dimension": "comparison",
        "branch": "temporal-change",
        "summary": "在 3 个以上连续时间节点上舍弃绝对数值、专攻“相对名次（#1, #2, #3...）”的升降交错轨迹，让榜单洗牌、黑马逆袭与头部易主一目了然。",
        "distinguishing_features": [
            "纵轴严格锁定为离散整数排名（第 1 名置顶），彻底消除量级悬殊导致的中尾部线条贴底挤作一团",
            "使用平滑 S 型贝塞尔丝带连接相邻期排名节点，左右两端直接锚定实体名与最终名次，免去来回查图例",
            "高亮 1–2 条逆势飙升或骤降的主角轨迹，其余竞争者统一压为浅灰背景丝带以防视觉过载",
        ],
        "production_use_cases": [
            "多季度大模型榜单（LMSYS/SWE-bench）与编程语言流行度排名演进",
            "各品牌/产品线连续 4–8 个季度的市场份额名次洗牌追踪",
            "体育联赛积分榜、热门品类或城市竞争力历年排位变迁",
        ],
        "facets": {
            "data_role": "compare_trend",
            "variable_count": "multi_3plus",
            "audience_level": "executive",
            "visual_encoding": "position_length",
            "tool_fit": "chart_lib",
        },
        "ai_invocation": {
            "prompt": "Generate a crisp Bump Chart tracking rank changes (#1 at top to #6 at bottom) across 5 time periods: smooth S-curve ribbons with clear circular rank nodes at each period, 1–2 rising/falling focus entities highlighted in bold accent hues against muted grey peers, and direct left/right end entity labels.",
            "negative_guardrails": "禁止把绝对数值差距很大的数据直接画成凹凸图却不提醒“仅看名次、不反映绝对差值”；实体数量控制在 5–10 条以免交叉成团。",
            "parameters": {
                "y_axis": "Discrete ordinal rank (#1 top)",
                "periods": "3–8 time steps",
                "focus": "1–2 accent ribbons + grey peers",
            },
        },
        "pairs_with": ["viz-cmp-slope", "viz-cmp-horizontal-bar", "viz-spa-annotated-story"],
        "focus_note": "离散名次纵轴（#1 置顶）+ 平滑 S 曲线追踪多期榜单洗牌",
    },
    {
        "id": "viz-dist-ecdf",
        "name": "经验累积分布与分位数图",
        "aliases": ["ECDF & Percentile Curve", "P50/P95/P99 SLA Curve"],
        "dimension": "distribution",
        "branch": "single-distribution",
        "summary": "将样本按数值从小到大单调累加绘制 0%→100% 阶梯/平滑曲线，无需任何分箱宽度的主观假设，直接用水平虚线精准读出 P50 / P95 / P99 分位数与 SLA 达标率。",
        "distinguishing_features": [
            "彻底免去直方图分箱（Bin Width）与小提琴核带宽（Bandwidth）调参陷阱，100% 忠实保留每一个原始观测点的累积比例",
            "在纵轴 50%、95%、99% 处拉出水平虚线与曲线交点，1 秒读出“95% 的请求在 180ms 内完成”",
            "多条 ECDF 曲线同图叠加极度清爽（靠左越陡 = 性能越快越稳定），是工程性能优化与 SLA 验收的黄金标准图",
        ],
        "production_use_cases": [
            "后端接口与 LLM 首字延迟（TTFT）P50 / P95 / P99 SLA 达标验收",
            "版本优化前后（v1 vs v2）全量延迟分布整体左移验证",
            "客单价、订单履约时长与金融风险 VaR 分位数阈值测算",
        ],
        "facets": {
            "data_role": "dist_corr",
            "variable_count": "uni_bi",
            "audience_level": "technical",
            "visual_encoding": "position_length",
            "tool_fit": "chart_lib",
        },
        "ai_invocation": {
            "prompt": "Generate a clean ECDF (Empirical Cumulative Distribution Function) percentile curve from 0% to 100% on the Y-axis against latency/value on the X-axis: compare v1 (muted) vs v2 (bold accent), with crisp dashed horizontal reference lines at P50 and P95/P99 dropping vertically to direct millisecond callouts.",
            "negative_guardrails": "禁止随意截断纵轴 0%–100% 区间；向非技术受众展示时务必在曲线旁用一句自然语言标出 P95 读法（如“95% 请求 ≤ 180ms”）。",
            "parameters": {
                "y_axis": "Cumulative proportion 0%–100%",
                "markers": "Explicit P50 / P95 / P99 crosshairs",
                "advantage": "Zero binning or KDE parameter bias",
            },
        },
        "pairs_with": ["viz-dist-histogram", "viz-hier-icicle", "viz-cmp-bullet"],
        "focus_note": "零分箱偏差 + 0%–100% 累积曲线 + P50/P95/P99 直读",
    },
    {
        "id": "viz-hier-circle-packing",
        "name": "圆形嵌套打包图",
        "aliases": ["Circle Packing", "Nested Bubble Hierarchy"],
        "dimension": "hierarchy",
        "branch": "part-to-whole",
        "summary": "用大小相切嵌套的圆圈表达 2–3 层父子包含关系，以柔和的留白呼吸感让层级隶属比矩形树图更直观，适合主题集群、社区规模与内容分类全景展示。",
        "distinguishing_features": [
            "外层浅色半透明父圆包裹内层实心子圆，父子嵌套归属感比紧挨的矩形边界更一目了然",
            "叶节点圆面积严格与数值成正比（半径 ∝ √数值），牺牲约 20% 画布填充率换取极高编辑审美与分组辨识度",
            "最适合 2–3 层、15–80 个节点的宏观体量感知；若需精确比较相近数值，应改用排序水平条形图",
        ],
        "production_use_cases": [
            "内容平台话题聚类、知识库目录结构与社区板块规模全景",
            "产品功能模块使用体量与多级标签生态占比展示",
            "投资组合赛道分布、开源仓库文件/代码量层级速览",
        ],
        "facets": {
            "data_role": "part_flow",
            "variable_count": "relational",
            "audience_level": "executive",
            "visual_encoding": "area_color",
            "tool_fit": "editorial_svg",
        },
        "ai_invocation": {
            "prompt": "Generate a clean 2-level Circle Packing hierarchy diagram: soft tinted translucent outer parent circles with crisp subtle borders containing tightly packed inner child circles whose AREA is proportional to value (r = sqrt(v)), clear centered labels on major clusters, and harmonious categorical hues.",
            "negative_guardrails": "严禁将数值直接映射到圆半径（必须按面积开方缩放）；禁止超过 3 层嵌套导致最内层圆点沦为不可读的像素噪点。",
            "parameters": {
                "depth": "2–3 nested hierarchy levels",
                "scaling": "Circle area ∝ value (r ∝ √v)",
                "tradeoff": "Clearer containment than treemap, lower space efficiency",
            },
        },
        "pairs_with": ["viz-hier-treemap", "viz-dist-bubble", "viz-spa-annotated-story"],
        "focus_note": "同心相切嵌套圆 + 强父子包含直觉 + 面积开方缩放",
    },
    {
        "id": "viz-net-service-blueprint",
        "name": "用户旅程与服务蓝图",
        "aliases": ["Service Blueprint", "Frontstage & Backstage Journey Map"],
        "dimension": "network",
        "branch": "system-process",
        "summary": "以水平阶段为时间轴、垂直泳道切分“物理触点 / 用户行为 / 前台交互 / 后台支撑”四层，并用清晰的“可见性分界线（Line of Visibility）”把前端体验痛点与后端系统瓶颈打通。",
        "distinguishing_features": [
            "顶部横向展开端到端用户旅程阶段（发现→试用→下单→售后），下方以两条关键虚线切分：交互线（用户 vs 前台）与可见性分界线（前台 vs 后台系统）",
            "将看似纯体验侧的卡顿（如页面等待、人工审核）直接向下追溯到后台微服务的真实故障点或组织交接断点",
            "常在底部附带情绪波动折线或瓶颈警示标，是产品设计、服务设计与跨部门运营对齐的顶层蓝图",
        ],
        "production_use_cases": [
            "全渠道用户注册、购买、履约与退换货端到端体验瓶颈诊断",
            "AI Copilot / 客服工单人机协同（前台对话 × 后台模型/知识库/人工兜底）设计",
            "B2B 客户成功与企业实施交付全周期跨部门 SOP 对齐",
        ],
        "facets": {
            "data_role": "relation_struct",
            "variable_count": "relational",
            "audience_level": "executive",
            "visual_encoding": "topology_link",
            "tool_fit": "diagram_dsl",
        },
        "ai_invocation": {
            "prompt": "Generate a structured Service Blueprint diagram spanning 4 horizontal journey stages across 4 stacked lanes: Customer Actions, Frontstage Touchpoints, dashed 'Line of Visibility', Backstage Processes, and Support Systems, with crisp vertical handoff arrows and amber callout badges marking friction bottlenecks.",
            "negative_guardrails": "禁止缺少“可见性分界线（Line of Visibility）”退化成普通单层泳道图；禁止把细碎代码异常逻辑塞满服务蓝图。",
            "parameters": {
                "lanes": "Customer / Frontstage / Backstage / Support",
                "divider": "Explicit dashed Line of Visibility",
                "markers": "Pain points & wait-time bottlenecks",
            },
        },
        "pairs_with": ["viz-net-flowchart", "viz-spa-decision-tree", "viz-cmp-dumbbell"],
        "focus_note": "端到端阶段 × 前后台可见性分界线 + 体验痛点直连后台瓶颈",
    },
    {
        "id": "viz-spa-decision-tree",
        "name": "可视化决策树与选型导图",
        "aliases": ["Visual Decision Tree", "Diagnostic Selection Guide"],
        "dimension": "spatial",
        "branch": "editorial-infographic",
        "summary": "以“二元/三元清晰判别问题”为分叉节点、逐层剪枝导向唯一可执行结论叶节点，把复杂的选型标准、排查手册或策略规则转化为 30 秒自助通关图解。",
        "distinguishing_features": [
            "严格无环单向树状分叉（区别于允许循环回退的系统流程图），每个分支边上必须标明互斥且穷尽（MECE）的判断条件（是 / 否、阈值区间）",
            "叶节点用高辨识度色块胶囊直接给出明确动作或推荐方案，读完路径即刻落地决策",
            "深度严格控制在 3–4 层以内，既可直接用作编辑级选型信息图，也可直接承载机器学习规则树解释",
        ],
        "production_use_cases": [
            "技术选型指南（如“该用 RAG、微调还是长上下文？”可视化选型图）",
            "图表选型导图、故障自助排查决策卡与审批权限分流规则",
            "可解释 AI 分类决策树（CART）规则路径面向业务方的图解",
        ],
        "facets": {
            "data_role": "relation_struct",
            "variable_count": "relational",
            "audience_level": "executive",
            "visual_encoding": "topology_link",
            "tool_fit": "editorial_svg",
        },
        "ai_invocation": {
            "prompt": "Generate an editorial Visual Decision Tree (3 levels deep) starting from a bold root diagnostic question, splitting via labeled Yes/No orthogonal branches with crisp condition pills, and terminating in color-coded actionable recommendation leaf cards.",
            "negative_guardrails": "禁止出现死循环回指箭头（有循环应改用流程图或状态机）；禁止同一分叉下的条件相互重叠或遗漏（必须 MECE）。",
            "parameters": {
                "depth": "2–4 levels max (acyclic tree)",
                "branches": "MECE labeled Yes/No or threshold splits",
                "leaves": "Distinct actionable outcome badges",
            },
        },
        "pairs_with": ["viz-spa-matrix-2x2", "viz-net-service-blueprint", "viz-spa-annotated-story"],
        "focus_note": "无环 MECE 逐层剪枝 + 边条件标注 + 直达唯一动作叶节点",
    },
]

# 11 symmetric contrast pairs ensuring all 5 new items have >= 2 contrasts (zero dangling IDs)
VIZ_V3_CONTRAST_PAIRS = [
    (
        "viz-cmp-bump-chart",
        "viz-cmp-slope",
        "两者都用连线交叉表现排名变化，常在多期榜单对比时混用。",
        "斜率图仅对比首尾 2 个时间点且可同时保留绝对数值斜率；凹凸排名图专攻 3 个以上连续时期的离散整数名次洗牌，完全舍弃绝对数值差。",
    ),
    (
        "viz-cmp-bump-chart",
        "viz-cmp-multi-line",
        "两者都在连续时间横轴上绘制多条趋势曲线。",
        "多系列折线图纵轴是连续绝对指标（看增速与差距幅度）；凹凸排名图纵轴强制归一化为 #1, #2, #3 离散排位（专看谁反超了谁）。",
    ),
    (
        "viz-cmp-bump-chart",
        "viz-hier-alluvial",
        "两者在多期横向演进中都呈现丝带交错穿梭的视觉形态。",
        "冲积图丝带宽度编码样本流向的绝对体量守恒与分流合并；凹凸排名图每条丝带等宽且一对一跟踪固定实体的名次升降。",
    ),
    (
        "viz-dist-ecdf",
        "viz-dist-histogram",
        "两者都用于刻画单连续变量的完整分布形态。",
        "直方图依赖主观分箱宽度且易隐藏长尾分位精确值；ECDF 零分箱参数偏差，可直接从 0%–100% 纵轴精确读取 P50/P95/P99 分位阈值。",
    ),
    (
        "viz-dist-ecdf",
        "viz-dist-boxplot",
        "两者都常用于多组延迟或指标分位数稳定性对比。",
        "箱线图仅给出 5 个离散汇总点并丢失箱内分布细节；ECDF 完整保留从 P1 到 P99.9 的连续累积曲线，尤其擅长高分位 SLA 长尾对比。",
    ),
    (
        "viz-hier-circle-packing",
        "viz-hier-treemap",
        "两者都用嵌套图形的面积编码多层级权重占比。",
        "矩形树图铺满画布空间利用率近 100%，但深层父子边界易粘连；圆形打包牺牲约 20% 留白换取极强的父子包含直觉与编辑美感。",
    ),
    (
        "viz-hier-circle-packing",
        "viz-hier-sunburst",
        "两者都以圆形视觉语言表达多层级隶属与占比关系。",
        "旭日图由中心向外辐射同心扇环，强调层层路径展开；圆形打包以相切嵌套圆簇聚集，更擅长呈现主题聚类体量与有机分组。",
    ),
    (
        "viz-net-service-blueprint",
        "viz-net-flowchart",
        "两者都采用多泳道与箭头刻画跨角色业务流程。",
        "泳道流程图侧重系统分支判断与异常回退控制流；服务蓝图以端到端用户旅程为横轴、以“可见性分界线”纵向打通前台触点与后台系统瓶颈。",
    ),
    (
        "viz-net-service-blueprint",
        "viz-net-sequence",
        "两者都从左到右按时间展开多主体之间的交互协作。",
        "时序图聚焦接口级同步/异步消息协议与严格调用栈时序；服务蓝图聚焦用户体验阶段、服务触点与前后台组织支撑协同。",
    ),
    (
        "viz-spa-decision-tree",
        "viz-net-flowchart",
        "两者都包含条件判断分叉与路径引导，极易混为一谈。",
        "流程图允许循环回退、并行汇合与复杂状态流转；可视化决策树严格无环单向剪枝（MECE），目标是引导读者 30 秒直达唯一选型结论。",
    ),
    (
        "viz-spa-decision-tree",
        "viz-spa-matrix-2x2",
        "两者都是战略与产品沟通中高频使用的定性决策信息图。",
        "2×2 象限矩阵同时用两条连续张力轴对一批候选对象做全景归类；决策树用一连串阶梯式是非问题逐层筛选出单个最终行动方案。",
    ),
]

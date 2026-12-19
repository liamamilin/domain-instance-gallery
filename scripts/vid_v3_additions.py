#!/usr/bin/env python3
"""
Video & Animation Gallery v3.0 additions:
  +6 high-frequency cinematography, editing, motion-physics & animation archetypes
  (bringing total from 54 -> 60 items across 5 orthogonal dimensions)
  +13 symmetric contrast pairs guaranteeing contrasts_with >= 2 across all 60 items.
"""

VID_V3_NEW_ITEMS = [
    # 1. shot (shot-scale) -> 12 -> 13
    {
        "id": "vid-shot-two-shot",
        "name": "双人关系中景",
        "aliases": ["Two-Shot", "Dialogue Two-Shot", "关系双人镜"],
        "dimension": "shot",
        "branch": "shot-scale",
        "summary": "在同一画幅内平等纳入两位主体，借左右站位、肢体距离与视线交汇直接呈现双方互动关系与权力平衡。",
        "distinguishing_features": [
            "两名角色（或人与大型核心产品）分居画面左右三分线，均保持清晰面部与手势可读性",
            "无需频繁正反打切镜即可同步捕捉说话者与倾听者的即时微反应，建立平权对话场域",
            "35–50mm 中焦段兼顾空间完整度与人物亲和度，是播客对谈、访谈与双人剧情的基准关系镜",
        ],
        "production_use_cases": [
            "双人视频播客与创始人对谈主镜头",
            "剧情片双人互动、默契或对峙关系交代",
            "产品共创演示与双人教学协作场景",
        ],
        "facets": {
            "pace": "measured",
            "energy": "focused",
            "spatial_depth": "layered_25d",
            "production_mode": "camera_ai_video",
            "scenario_fit": "explainer_edu",
        },
        "ai_invocation": {
            "prompt": "Balanced conversational two-shot (MS), 40mm lens: two subjects framed waist-up on opposing left and right rule-of-thirds lines facing slightly toward each other, equal visual weight, clear eye contact and hand gestures, clean studio depth of field (f/3.2), steady eye-level horizon.",
            "negative_guardrails": "禁止把其中一人严重虚化或挤到画框边缘（那是过肩镜头 OTS）；禁止两人站位过散导致中间出现巨大空洞。",
            "parameters": {
                "focal_length": "35–50mm",
                "composition": "Balanced left/right thirds",
                "aperture": "f/2.8–f/4 (both subjects sharp)",
                "role": "Relationship & simultaneous reaction",
            },
        },
        "pairs_with": ["vid-shot-ots", "vid-edit-jl-cut", "vid-cam-static"],
        "focus_note": "双主体平权同框 + 同步捕捉互动与倾听反应",
    },

    # 2. camera (axis-motion) -> 12 -> 13
    {
        "id": "vid-cam-whip-pan",
        "name": "极速甩镜摇移",
        "aliases": ["Whip Pan", "Swish Pan", "高速甩摇"],
        "dimension": "camera",
        "branch": "axis-motion",
        "summary": "在单镜头内部瞬间高速甩动云台，利用剧烈横向动态模糊把视线从对象 A 猛然抛向对象 B，制造爆发式喜剧或高能节拍。",
        "distinguishing_features": [
            "甩动耗时极短（约 120–220ms / 4–7 帧），中间帧完全拉成方向性水平动态模糊条纹",
            "属于单镜头内连续完成的物理/AI 运镜动作，落地刹停干脆利落（常配轻微过冲稳住）",
            "与慢速水平横摇的沉稳观察截然相反，专用于制造突发转折、节奏重音与高能串联",
        ],
        "production_use_cases": [
            "快节奏商业广告与多场景串联节拍",
            "喜剧反转、惊讶反应与信息突袭镜头",
            "AI 视频高能连贯运镜（Kling / Runway / Veo）",
        ],
        "facets": {
            "pace": "energetic",
            "energy": "dramatic",
            "spatial_depth": "layered_25d",
            "production_mode": "camera_ai_video",
            "scenario_fit": "cinema_social",
        },
        "ai_invocation": {
            "prompt": "High-energy whip pan (swish pan) camera move within one continuous shot: camera holds cleanly on Subject A, then snaps violently sideways in 6 frames creating heavy horizontal directional motion blur streaks before locking crisply onto Subject B with a taut micro-settle.",
            "negative_guardrails": "禁止匀速慢摇（必须有明显高速动态模糊条纹）；禁止落地后持续左右晃动停不稳。",
            "parameters": {
                "duration": "120–220ms (4–7 frames blur)",
                "motion_blur": "Heavy directional horizontal streaks",
                "settle": "Crisp snap-stop on Subject B",
            },
        },
        "pairs_with": ["vid-edit-invisible-cut", "vid-edit-speed-ramp", "vid-style-kinetic-type"],
        "focus_note": "单镜高速甩摇 + 水平动态模糊条纹 + 干脆刹停",
    },

    # 3. editing (narrative-cuts) -> 11 -> 12
    {
        "id": "vid-edit-invisible-cut",
        "name": "遮挡隐藏剪辑 / 伪一镜到底",
        "aliases": ["Invisible Cut", "Hidden Cut", "Wipe-by-Object Oner", "伪一镜到底"],
        "dimension": "editing",
        "branch": "narrative-cuts",
        "summary": "借前景柱子、行人、门框或纯黑阴影扫过全屏的瞬间藏入剪辑点，将多段独立拍摄或 AI 短片无缝缝合为连贯“一镜到底”。",
        "distinguishing_features": [
            "剪辑缝隙被物理前景遮挡物（Foreground Wipe）或同向甩镜模糊完全吞没，观众察觉不到切点",
            "前后镜头必须在运动方向、角速度与色温曝光上保持连续，才能维持空间不中断的错觉",
            "也是把 5–10 秒 AI 视频生成片段无痕拼接成 30 秒以上长镜头的核心工业技法",
        ],
        "production_use_cases": [
            "品牌创意片与电影级伪一镜到底长镜头",
            "多段 AI 视频短片无缝串联成连续空间穿行",
            "跨时间/跨服装的魔术式丝滑换场",
        ],
        "facets": {
            "pace": "energetic",
            "energy": "focused",
            "spatial_depth": "cinematic_3d",
            "production_mode": "hybrid",
            "scenario_fit": "product_brand",
        },
        "ai_invocation": {
            "prompt": "Seamless invisible hidden cut (wipe-by-object oner): camera tracks continuously sideways as a dark vertical foreground pillar sweeps completely across the lens for 4 frames, seamlessly hiding the edit point so Scene A emerges directly into Scene B with identical lateral velocity and matched color grading.",
            "negative_guardrails": "禁止前景遮挡前后运镜速度或方向突变；禁止遮挡物未完全覆盖画面就硬切露出破绽。",
            "parameters": {
                "mask_window": "3–6 frames full foreground occlusion",
                "continuity": "Matched camera velocity & direction",
                "use_case": "Stitching multi-clip oners & AI clips",
            },
        },
        "pairs_with": ["vid-cam-truck", "vid-cam-whip-pan", "vid-cam-fpv"],
        "focus_note": "前景遮挡全屏扫过 + 同速连贯藏切缝成一镜到底",
    },

    # 4. physics (easing-curves) -> 9 -> 10
    {
        "id": "vid-phys-bounce",
        "name": "重力回弹物理",
        "aliases": ["Gravity Bounce", "Damped Floor Bounce", "重力落地弹跳"],
        "dimension": "physics",
        "branch": "easing-curves",
        "summary": "模拟刚体受重力加速坠落、撞击硬质边界后瞬时折返并逐次衰减的抛物线弹跳，带来干脆清脆的物理落地反馈。",
        "distinguishing_features": [
            "下落段遵循二次方重力加速，撞击地面瞬间速度符号突变（折角尖点），而非弹簧的正弦平滑过冲",
            "每次弹起高度按恢复系数递减（如 100% → 42% → 16% → 0%），节奏由宽变密直至静止",
            "适合徽章落位、卡片掉入槽位、通知弹窗与游戏化物理掉落反馈",
        ],
        "production_use_cases": [
            "徽章/标签/图标掉落到地面的真实重力反馈",
            "移动端游戏化奖励弹窗与轻快营销动效",
            "物理引擎演示与刚体碰撞教学动效",
        ],
        "facets": {
            "pace": "energetic",
            "energy": "focused",
            "spatial_depth": "flat_2d",
            "production_mode": "motion_2d",
            "scenario_fit": "product_brand",
        },
        "ai_invocation": {
            "prompt": "Realistic damped gravity bounce physics animation: rigid object accelerates downward under gravity, strikes a solid floor plane with a crisp directional velocity reversal, and executes 3 progressively smaller parabolic rebounds (45% -> 18% -> 5% height) before settling firmly at rest.",
            "negative_guardrails": "禁止用柔和正弦上下漂浮替代硬边界碰撞折角；禁止弹跳次数超过 4 次显得拖沓烦躁。",
            "parameters": {
                "rebound_decay": "100% → 42% → 16% → 0%",
                "contact_curve": "Sharp velocity cusp at floor",
                "duration": "650–950ms total settle",
            },
        },
        "pairs_with": ["vid-style-3d-clay-product", "vid-style-ui-motion", "vid-phys-squash-stretch"],
        "focus_note": "重力加速下落 + 硬边界尖角折返 + 能量逐次衰减",
    },

    # 5. style (graphic-motion) -> 10 -> 11
    {
        "id": "vid-style-data-story-motion",
        "name": "数据叙事动态图表",
        "aliases": ["Data Storytelling Motion", "Animated Chart Narrative", "动态数据叙事"],
        "dimension": "style",
        "branch": "graphic-motion",
        "summary": "以动态柱状图、趋势折线、高亮区间与同步跳动数字为核心主角，配合口播节奏逐层揭示量化对比与结论。",
        "distinguishing_features": [
            "坐标轴、刻度线、数据系列与高亮标注框按阅读顺序分步入场，避免整张图表一次性砸屏",
            "核心数据列用高对比强调色拉出，非焦点系列主动降饱和退后，一眼锁定结论阈值",
            "常伴随清晰等宽数字滚动计数与简洁注释箭头，是财报解读、数据新闻与 B 站科普的主力视觉样式",
        ],
        "production_use_cases": [
            "财报解读、宏观经济与数据新闻视频（Vox / WSJ 风格）",
            "年度报告与增长复盘动态数据短片",
            "产品性能跑分与量化对比演示",
        ],
        "facets": {
            "pace": "measured",
            "energy": "focused",
            "spatial_depth": "flat_2d",
            "production_mode": "motion_2d",
            "scenario_fit": "explainer_edu",
        },
        "ai_invocation": {
            "prompt": "Editorial data storytelling motion graphics (Vox / FT style): clean coordinate grid establishing first, followed by staggered animated bars and a crisp highlight callout band isolating the key +184% inflection point, tabular monospace counter readout, muted slate background series with one vivid accent series, smooth expo ease-out.",
            "negative_guardrails": "禁止所有图表元素同时炸开导致观众不知看哪；禁止过度 3D 透视旋转扭曲数值比例可读性。",
            "parameters": {
                "hierarchy": "Axes → Baseline series → Highlight callout",
                "typography": "Tabular monospace numerals",
                "easing": "Staggered Expo Ease-Out",
            },
        },
        "pairs_with": ["vid-phys-stagger", "vid-cam-static", "vid-edit-jl-cut"],
        "focus_note": "分步入场动态图表 + 焦点高亮带 + 等宽数字叙事",
    },

    # 6. style (expressive-motion) -> 11 -> 12
    {
        "id": "vid-style-3d-clay-product",
        "name": "3D 软材质与粘土产品动效",
        "aliases": ["3D Clay & Soft-Render Motion", "Matte 3D Product Motion", "哑光3D产品动效"],
        "dimension": "style",
        "branch": "expressive-motion",
        "summary": "采用圆润倒角、哑光软陶/磨砂塑料质感与柔和全局光照的 3D 体积动画，在丝滑微浮与旋转中传达现代科技亲和力。",
        "distinguishing_features": [
            "所有几何体均带柔和圆角与高雅哑光漫反射（Soft Matte / Clay GI），彻底规避生硬金属锯齿感",
            "三点棚拍柔光配合柔和环境光遮蔽（AO）与轮廓高光，物体漂浮或组合时有温润可触的实体分量",
            "60fps 丝滑流体/缓动运动，广泛应用于 AI 产品首页、品牌抽象概念片与当代硬件/SaaS 宣发",
        ],
        "production_use_cases": [
            "AI 与 SaaS 品牌首页 Hero 3D 概念动效",
            "消费电子与智能硬件温润质感展示片",
            "抽象技术概念（云端、加密、协作）的可爱实体化演绎",
        ],
        "facets": {
            "pace": "calm",
            "energy": "focused",
            "spatial_depth": "cinematic_3d",
            "production_mode": "hybrid",
            "scenario_fit": "product_brand",
        },
        "ai_invocation": {
            "prompt": "Tactile 3D clay and matte soft-render product motion (Blender / Cinema 4D Octane aesthetic): smooth beveled geometric forms in pastel matte ceramic and frosted glass floating gracefully with soft global illumination, subtle ambient occlusion shadows, warm studio rim lighting, silky 60fps ease-in-out levitation.",
            "negative_guardrails": "禁止出现廉价高饱和塑料反光或杂乱硬阴影；禁止使用 10fps 抽帧破坏丝滑 3D 渲染质感。",
            "parameters": {
                "material": "Soft matte clay / frosted translucent",
                "lighting": "Soft studio GI + subtle rim highlight",
                "frame_rate": "60fps silky smooth",
            },
        },
        "pairs_with": ["vid-phys-ease-in-out", "vid-cam-orbit", "vid-phys-bounce"],
        "focus_note": "圆润倒角哑光 3D 体积 + 棚拍柔光全局光照 + 丝滑悬浮",
    },
]

# Symmetric contrast pairs for the 6 new v3.0 items (each new item gets >= 2 contrasts)
VID_V3_CONTRAST_PAIRS = [
    (
        "vid-shot-two-shot",
        "vid-shot-ots",
        "同为双人对话常用镜头，但视角偏置与前景遮挡结构不同",
        "双人关系中景让双方平权清晰同框；过肩镜头以一人虚化肩背作前景框景，将主观重心强烈偏向对面说话者。",
    ),
    (
        "vid-shot-two-shot",
        "vid-shot-ms",
        "同属腰部以上的中景尺度，但画内主体数量与空间调度意图不同",
        "标准中景聚焦单人居中表达与手势操作；双人关系中景强调左右双主体之间的空间张力与实时互动反应。",
    ),
    (
        "vid-cam-whip-pan",
        "vid-cam-pan",
        "同为云台水平绕轴旋转，但角速度与动态模糊程度完全相反",
        "水平横摇以克制匀速展示连续空间或平缓转视线；极速甩镜在 4–7 帧内拉出强烈水平模糊条纹，制造突发重音与高能节拍。",
    ),
    (
        "vid-cam-whip-pan",
        "vid-edit-whip-wipe",
        "视觉上都出现横向高速模糊，但前者是单镜实拍运镜、后者是后期双镜转场",
        "极速甩镜在同一个连续镜头内从 A 甩到 B；甩镜遮罩转场则是将两段不同时空素材在高速模糊峰值处拼接转场。",
    ),
    (
        "vid-edit-invisible-cut",
        "vid-edit-hard-cut",
        "同为叙事剪辑衔接，但对“剪辑缝隙是否可见”采取截然相反的美学策略",
        "硬切坦然暴露零帧切换并靠构图/节奏建立清晰分镜感；遮挡隐藏剪辑借前景扫屏彻底藏起切点，营造连贯一镜到底幻觉。",
    ),
    (
        "vid-edit-invisible-cut",
        "vid-edit-match-cut",
        "都能实现极高流畅度的跨镜衔接，但衔接机制一个是物理遮挡、一个是图形隐喻",
        "遮挡隐藏剪辑靠前景实体扫过镜头缝合同一连续运动；匹配剪辑保留显性切点，靠相似几何形状或动作惯性完成跨时空呼应。",
    ),
    (
        "vid-phys-bounce",
        "vid-phys-spring",
        "两者都带有来回往复的物理余震，但核心数学曲线与边界形态不同",
        "弹簧过冲是平滑对称的正弦阻尼振荡（可越过目标点）；重力回弹撞击硬质地面后速度瞬时折返形成尖角，能量逐次衰减。",
    ),
    (
        "vid-phys-bounce",
        "vid-phys-squash-stretch",
        "常在同一弹跳动画中共现，但分别负责刚体轨迹与软体形变两个正交层面",
        "重力回弹定义刚体高度与速度衰减曲线；挤压与拉伸定义软体受压/拉长时的体积守恒形变（W×H≈1）。",
    ),
    (
        "vid-style-data-story-motion",
        "vid-style-line-infographic",
        "同属信息类平面动效，但信息结构与视觉主角差异明显",
        "路径描边信息图以单一矢量线条渐进勾勒流程或示意轮廓；数据叙事动态图表以坐标系、动态柱/折线、高亮带与等宽数字为核心主角。",
    ),
    (
        "vid-style-data-story-motion",
        "vid-style-swiss-editorial",
        "两者都强调网格秩序与高可读性，但承载的内容重心不同",
        "极简瑞士编辑风以大字号排版层级、细线分割与文字裁切动效为主角；数据叙事动态图表以量化统计图形与数值变化为主角。",
    ),
    (
        "vid-style-3d-clay-product",
        "vid-style-isometric-explode",
        "同为立体空间产品动效，但光照材质与表达目的截然不同",
        "等轴爆炸图侧重 30° 正交投影与工程层级拆解；3D 软材质粘土动效侧重圆润倒角、柔和全局光照与温润可触的品牌质感。",
    ),
    (
        "vid-style-3d-clay-product",
        "vid-style-stop-motion",
        "两者都具有极强的手作/实体触感魅力，但帧率哲学与制作媒介相反",
        "定格剪纸刻意降帧至 8–12fps 突出手工跳跃感与纸张毛边；3D 软材质产品动效采用 60fps 丝滑 CG 渲染与柔光悬浮。",
    ),
    (
        "vid-cam-whip-pan",
        "vid-cam-fpv",
        "同属高肾上腺素高速运镜，但自由度与空间位移本质不同",
        "极速甩镜在定点绕垂直轴做单次高速横甩；FPV 穿越机在三维空间高速前冲俯冲并伴随压弯滚转穿越障碍。",
    ),
]

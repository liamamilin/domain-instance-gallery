"""V2 expansion data — Part 2: Composition (+9), Materials (+9), Lighting (+13), Forms (+12), Techniques (+14)."""

NEW_COMPOSITIONS = [
    {
        "id": "va-comp-golden-ratio",
        "name": "黄金比例螺旋构图",
        "en_name": "Golden Ratio / Phi Spiral",
        "aliases": ["Fibonacci Spiral", "斐波那契螺旋构图", "1:1.618 黄金分割"],
        "branch": "order-balance",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "依据 1:1.618 黄金矩形递归分割形成的对数螺线，将视线从开阔外弧自然卷入最紧密的螺旋眼焦点。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "flat"},
        "distinguishing_features": [
            "焦点比三分法更偏近画面中心内侧（约 38.2% / 61.8% 交汇处）",
            "外围大弧区铺陈环境与导语，螺旋向内收紧自然牵引视线落到核心主体",
            "兼顾数学精确性与贝壳、植物般的自然有机美感",
            "开启辅助线可直观看到 1:1.618 递归方格与螺线轨迹"
        ],
        "production_use_cases": ["自然风光/静物艺术海报、高端产品主图与经典画册跨页", "比三分法更富流动优雅感的焦点编排"],
        "ai_invocation": {
            "prompt": "Compose along a Golden Ratio (1:1.618) Fibonacci spiral: anchor the focal subject tightly inside the inner spiral eye near the 61.8% / 38.2% intersection, sweep environmental curves along the outer golden arc to naturally guide the viewer's gaze inward.",
            "negative_guardrails": "禁止把元素硬塞进每个小方格里（螺旋是视线引导路径，不是格子填充表）。",
            "parameters": {"ratio": "1 : 1.618 (38.2% / 61.8%)", "eye_flow": "外弧宽阔导入 → 螺旋眼精准收束"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-comp-rule-of-thirds", "reason": "最常被并提的两大黄金比例近似构图", "focus": "黄金螺旋呈曲线卷入、焦点更靠内且带流动引导；三分法是直线 3×3 网格，操作更直白利落。"}
            ],
            "pairs_with": ["va-style-renaissance", "va-form-organic-biomorphic", "va-palette-editorial-paper"]
        }
    },
    {
        "id": "va-comp-asymmetric-balance",
        "name": "非对称力学平衡",
        "en_name": "Asymmetric Balance",
        "aliases": ["Asymmetric Composition", "动态不对称平衡", "杠杆平衡构图"],
        "branch": "order-balance",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "放弃左右镜像，用一侧体量大的低对比块面与另一侧体积小但高对比/高饱和的焦点形成杠杆式视觉重量平衡。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "neutral", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "左右形态完全不同，却在视觉重量（面积 × 对比度 × 色彩纯度）上精准配平",
            "常见解法：左侧大块沉静主体或灰阶图文，右侧高饱和小红点/深黑竖块压秤",
            "比中轴对称更具现代活力与呼吸感，又不失稳重",
            "现代平面设计与网页 Hero 首屏最核心的高级构图技法"
        ],
        "production_use_cases": ["现代官网 Hero 区、瑞士风/包豪斯海报、杂志目录与产品发布页", "摆脱呆板居中又保持画面稳固的场景"],
        "ai_invocation": {
            "prompt": "Compose with Asymmetric Visual Balance: counterbalance a large low-contrast structural mass on the left against a compact high-chroma focal accent and crisp typography anchor on the right, achieving dynamic fulcrum equilibrium without mirroring.",
            "negative_guardrails": "禁止一侧堆满重元素而另一侧彻底失衡倾倒（必须有明确配重锚点）。",
            "parameters": {"principle": "视觉重量 = 面积 × 对比度 × 彩度（杠杆配平）", "axis": "偏心支点，严禁左右镜像"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-comp-central-symmetry", "reason": "平衡构图的两种根本对立范式", "focus": "非对称平衡靠异质元素配重，灵动现代；中轴对称靠左右镜像，庄重静态。"}
            ],
            "pairs_with": ["va-style-swiss-international", "va-style-bauhaus-geometric", "va-palette-swiss-vermilion"]
        }
    },
    {
        "id": "va-comp-triangular-pyramid",
        "name": "三角形稳定构图",
        "en_name": "Triangular / Pyramid",
        "aliases": ["Pyramid Composition", "金字塔构图", "正三角稳固构图"],
        "branch": "dynamics-rhythm",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "将主体或群组轮廓组织为底宽顶窄的正三角形（金字塔），赋予画面磐石般的稳固感、庄严度与向上聚拢的视线引导。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "warm", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "底座宽厚扎实贴近画面下缘，两侧斜边自然向上汇聚至单一顶点",
            "正三角传递稳固、权威与信任；倒三角则可反转为危险与悬念",
            "多件产品/群像合影时，用高低错落的三角轮廓瞬间消除散乱感",
            "文艺复兴群像与现代高端产品家族图的共同骨架"
        ],
        "production_use_cases": ["产品家族静物图、人物肖像与群像、建筑/山峰封面与权威徽章", "需要传递可靠、稳固、核心崇高感的画面"],
        "ai_invocation": {
            "prompt": "Compose in a stable Triangular Pyramid structure: arrange base elements broadly across the lower third and taper silhouettes upward to a single clear apex near the upper center, projecting architectural stability, authority, and natural upward eye convergence.",
            "negative_guardrails": "禁止把顶点切出画框顶部，禁止底座过于窄小导致头重脚轻。",
            "parameters": {"shape": "正三角形底座宽 65%–75%，顶点留呼吸边距", "effect": "稳固、权威、向上聚焦"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-comp-diagonal-tension", "reason": "都依赖斜线引导视线", "focus": "三角形左右双斜边闭合稳固、重心沉稳；单对角线开放斜切、制造冲刺与不稳定动势。"}
            ],
            "pairs_with": ["va-style-renaissance", "va-light-rembrandt", "va-comp-central-symmetry"]
        }
    },
    {
        "id": "va-comp-s-curve",
        "name": "S 形流动构图",
        "en_name": "S-Curve Flow",
        "aliases": ["S-Curve", "蜿蜒曲线构图", "柔美流动引导"],
        "branch": "dynamics-rhythm",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "借助蜿蜒的 S 形曲线（道路、河流、飘带、光轨或排版流）牵引视线从前景优雅盘旋深入远景，柔化画面并延长观看停留时间。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "flat"},
        "distinguishing_features": [
            "流畅的双向反弯曲线贯穿前景至远景，视线如水流般自然游走",
            "大幅延长读者在画面内的停留时长，比直线更具诗意与优雅韵律",
            "曲线拐点处放置次要视觉锚点，终点锁定核心主体",
            "天然适配风景、织物、飘带、丝路壁画与柔性产品展示"
        ],
        "production_use_cases": ["风景与旅行主图、丝绸/香氛/美妆广告、长图故事路径与绘本插画", "消除机械生硬感、注入优雅律动的构图"],
        "ai_invocation": {
            "prompt": "Compose around a sweeping S-Curve visual path winding gracefully from the lower-left foreground through the center and curving toward the upper-right focal subject, creating organic rhythm, serene depth, and unhurried eye movement.",
            "negative_guardrails": "禁止折角生硬的锯齿线替代平滑 S 弧，禁止曲线中途断裂失去连贯引导。",
            "parameters": {"path": "双反弯平滑贝塞尔 S 曲线", "anchors": "拐点承接过渡，曲线末端落焦"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-comp-leading-lines", "reason": "同属视线路径引导型构图", "focus": "S 形构图以柔和弯曲延展优雅韵律；引导线构图多用笔直汇聚射线制造强烈纵深速度感。"}
            ],
            "pairs_with": ["va-style-rococo", "va-style-dunhuang", "va-form-curve-wave"]
        }
    },
    {
        "id": "va-comp-radial-burst",
        "name": "放射式汇聚构图",
        "en_name": "Radial Composition",
        "aliases": ["Radial Burst", "向心/离心放射构图", "焦点爆发构图"],
        "branch": "dynamics-rhythm",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "所有线条、色块或重复元素围绕单一中心点向四周呈 360° 辐射或向心汇聚，制造不可抗拒的视觉引力与爆发力。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "warm", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "多条射线或环形元素共享同一圆心，视线在 0.2 秒内被强行吸向中心",
            "既可表现光能爆发、速度冲刺，也可表现建筑穹顶的宏大秩序",
            "中心点既可居中（庄严爆发），也可偏置至一角（动感聚焦）",
            "装饰艺术太阳纹、构成主义海报与新品首发主图的强力引擎"
        ],
        "production_use_cases": ["重磅产品首发主视觉、活动促销冲击海报、建筑穹顶与徽章图形", "需要在海量信息流中强行锁定中心焦点的封面"],
        "ai_invocation": {
            "prompt": "Compose with a dynamic Radial Burst structure: arrange clean geometric rays, concentric rings, or repeating architectural ribs radiating outward from a single magnetic focal hub, pulling viewer attention instantaneously to the center with explosive clarity.",
            "negative_guardrails": "禁止射线过密过细导致摩尔纹眩晕，中心主体必须与周围射线保持明确对比留白。",
            "parameters": {"hub": "单一辐射圆心（居中或偏角）", "rays": "8–16 组疏密均衡射线"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-comp-leading-lines", "reason": "都通过汇聚线条锁定单一焦点", "focus": "放射构图 360° 四面八方辐射爆发；引导线通常从底边/两侧单向延伸深入透视灭点。"}
            ],
            "pairs_with": ["va-style-art-deco", "va-style-constructivism", "va-light-volumetric-godrays"]
        }
    },
    {
        "id": "va-comp-leading-lines",
        "name": "引导线纵深构图",
        "en_name": "Leading Lines",
        "aliases": ["Converging Lines", "透视引导线", "走廊/道路纵深构图"],
        "branch": "dynamics-rhythm",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "利用道路、走廊、栏杆、光束或网格边沿等自然直线向画面深处汇聚，强力牵引视线直达远端主体并拉伸空间纵深。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "cool", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "两条或多条清晰透视线从画面底角/侧边斜向延伸至同一灭点",
            "核心主体精准放置在引导线交汇终点，视线零犹豫直奔主角",
            "在二维平面上瞬间打开极强的三维纵深与临场沉浸感",
            "建筑摄影、合成波网格与电影长镜头最核心的空间语法"
        ],
        "production_use_cases": ["建筑与街拍大片、科技未来感首屏、电影分镜与路径叙事海报", "强力引导视线落到指定核心元素或 CTA"],
        "ai_invocation": {
            "prompt": "Compose with strong Converging Leading Lines: use crisp architectural corridors, walkways, or perspective rails receding from the lower corners toward a single vanishing point where the primary subject stands, maximizing three-dimensional depth and unmistakable visual pull.",
            "negative_guardrails": "禁止引导线把视线带出画框边缘而不指向任何主体。",
            "parameters": {"lines": "2–4 条明确透视汇聚线", "endpoint": "汇聚终点必须放置核心主体"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-comp-s-curve", "reason": "同为路径引导构图", "focus": "引导线以笔直汇聚制造速度与强烈纵深；S 形曲线以蜿蜒绕行制造悠闲诗意。"},
                {"target_id": "va-comp-radial-burst", "reason": "同用多线指向焦点", "focus": "引导线依托三维空间透视单向深入；放射构图呈平面 360° 全向辐射。"}
            ],
            "pairs_with": ["va-style-synthwave-grid", "va-style-bw-documentary", "va-form-straight-orthogonal"]
        }
    },
    {
        "id": "va-comp-repetition-rhythm",
        "name": "重复与节奏构图",
        "en_name": "Repetition & Rhythm",
        "aliases": ["Pattern & Break", "韵律重复构图", "破格焦点构图"],
        "branch": "dynamics-rhythm",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "通过相同或渐进变化的形态重复排列建立视觉节拍，并在关键节点引入一处「破格异变（颜色/方向/缺口）」瞬间引爆焦点。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "neutral", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "重复的柱廊、阶梯、阵列单元形成音乐般的视觉节拍（Rhythm）",
            "高阶用法「破格（Pattern Break）」：在 15 个统一黑灰元素中令 1 个变红或转向，形成极强概念张力",
            "兼具秩序美感与强烈观念表达力",
            "海报设计、建筑摄影与品牌广告最经典的创意构图手法"
        ],
        "production_use_cases": ["差异化品牌广告、产品特性对比海报、建筑立面与概念封面", "表达「脱颖而出」「打破常规」或「系统规模感」"],
        "ai_invocation": {
            "prompt": "Compose using Repetition & Rhythm with a deliberate Pattern Break: arrange a crisp rhythmic array of identical architectural arches or geometric modules across the frame, then break the pattern at one key intersection with a contrasting color or rotated element to create an unforgettable focal statement.",
            "negative_guardrails": "禁止超过两处以上杂乱破格（破格越多越显无序，1 处最有力）。",
            "parameters": {"pattern": "等距重复阵列建立节拍", "break": "单一高对比异变点（色彩/角度/缺失）"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-comp-swiss-modular-grid", "reason": "都呈现高度秩序化的网格重复感", "focus": "重复节奏强调同类单元的韵律阵列与单点破格；瑞士模块化网格强调不同类型图文块的跨格拼装。"}
            ],
            "pairs_with": ["va-form-repeating-motif", "va-style-op-art-kinetic", "va-palette-swiss-vermilion"]
        }
    },
    {
        "id": "va-comp-framing",
        "name": "框架式套景构图",
        "en_name": "Frame-within-a-Frame",
        "aliases": ["Natural Framing", "画中画框景", "门窗借景构图"],
        "branch": "space-depth",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "利用前景的门洞、窗框、拱廊、树影或几何画框将核心主体自然「框住」，形成画中画纵深与偷窥般的专注聚焦。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "neutral", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "前景形成明显暗部或实色外框（门、窗、拱门），天然屏蔽边缘杂乱信息",
            "外框与框内亮部主体构成明暗与远近双重层次",
            "赋予画面强烈剧场感、故事窥视感与古典园林「借景」诗意",
            "即使主体较小，被前景框住后依然拥有极强视觉权重"
        ],
        "production_use_cases": ["建筑/旅行/电影感海报、产品礼盒展示、新艺术海报与故事封面", "在复杂环境中快速隔离杂乱并锁定主角"],
        "ai_invocation": {
            "prompt": "Compose with Frame-within-a-Frame natural framing: place a darker architectural archway, doorway, or geometric border in the foreground to cleanly enclose the brightly lit primary subject in the middle ground, creating layered depth and theatrical focus.",
            "negative_guardrails": "禁止前景画框过于花哨抢戏，外框明度通常应压暗或简化以衬托框内主角。",
            "parameters": {"frame": "前景暗调/简化门窗拱框占边沿 20%–30%", "subject": "明亮主体居中或偏置于框内"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-comp-layering-perspective", "reason": "都通过前景元素建立三维纵深", "focus": "框架构图用闭合或半闭合外框包裹主角（画中画聚焦）；层叠透视用多片开放前后景物重叠拉远空间。"}
            ],
            "pairs_with": ["va-style-art-nouveau", "va-style-surrealism", "va-style-ukiyo-e"]
        }
    },
    {
        "id": "va-comp-layering-perspective",
        "name": "前中后景层叠与透视",
        "en_name": "Layered Depth & Perspective",
        "aliases": ["Foreground Midground Background", "三层纵深构图", "大气透视层叠"],
        "branch": "space-depth",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "明确构建「深色近景 → 清晰中景主体 → 浅淡远景」三层重叠剪影，结合近大远小与空气透视（越远越淡越冷）打造立体剧场纵深。",
        "facets": {"contrast": "medium", "density": "dense", "temperature": "cool", "geometry": "mixed", "finish": "flat"},
        "distinguishing_features": [
            "严格划分三层空间：前景压暗略虚、中景清晰高对比（主角位）、远景降对比退入空气薄雾",
            "利用物体前后遮挡（Overlap）和近大远小建立无可争议的深度顺序",
            "广泛用于风景插画、剪纸多层艺术、电影镜头与游戏视差卷轴",
            "能把简单二维矢量瞬间赋予宏大三维世界感"
        ],
        "production_use_cases": ["电影分镜、游戏场景背景、视差滚动网页与史诗感风景插画", "需要宏大空间感与沉浸层次的画面"],
        "ai_invocation": {
            "prompt": "Compose with three-tier Layered Depth and Atmospheric Perspective: dark silhouetted foreground elements overlapping a crisp high-contrast midground focal subject, receding into pale hazy cool-toned distant background layers, clear scale diminution and depth separation.",
            "negative_guardrails": "禁止前中后景对比度与色彩饱和度完全相同（会导致画面压扁贴在一起）。",
            "parameters": {"layers": "前景（暗/近）→ 中景（锐/主角）→ 远景（淡/空气透视）", "depth_cue": "遮挡关系 + 明度阶梯退远"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-comp-framing", "reason": "同属利用前景制造空间纵深", "focus": "层叠透视靠多层开放错落与空气明度退远拉深全景；框架构图靠闭合门窗外框集中锁焦。"}
            ],
            "pairs_with": ["va-style-cinematic-teal-orange", "va-palette-warm-cool-contrast", "va-light-volumetric-godrays"]
        }
    }
]

NEW_MATERIALS = [
    {
        "id": "va-mat-natural-wood",
        "name": "原木纹理材质",
        "en_name": "Natural Wood Grain",
        "aliases": ["Oak / Walnut Wood", "天然原木肌理", "温润木纹"],
        "branch": "natural-organic",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "以有机年轮纤维走向、暖棕至蜜色天然色差与柔和哑光半丝光反射构成的亲和自然木质表面。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "纵向有机波状年轮纹理，明暗纤维自然交替而非机械直线",
            "暖橡木、胡桃木或白蜡木色调传递温暖、诚恳与器物手作感",
            "表面多为哑光或极柔和的缎面木蜡油反光，无刺眼塑料高光",
            "与陶瓷、亚麻、黑曜石搭配极易形成高级器物美学"
        ],
        "production_use_cases": ["家居/咖啡/器物/北欧品牌视觉、实体工作台背景与产品渲染材质", "给冰冷科技产品注入人性温度"],
        "ai_invocation": {
            "prompt": "Natural oiled oak and walnut wood surface material, flowing organic longitudinal wood grain fibers and subtle growth rings, warm honey-brown tonal variation (#B6895B to #6E4B2A), soft satin matte oil finish with zero glossy plastic reflection, warm architectural craft feel.",
            "negative_guardrails": "禁止高光廉价漆面反光、禁止重复感极强的假贴图瓷砖接缝。",
            "parameters": {"grain": "纵向有机波状年轮纤维", "finish": "哑光/缎面木蜡油柔和漫反射", "tone": "#B6895B ~ #6E4B2A"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-mat-veined-stone", "reason": "同属自然建筑与器物本体材质", "focus": "原木温暖轻盈、带定向有机木纤维；石材冰凉沉重、带矿脉裂纹与冷峻硬度。"}
            ],
            "pairs_with": ["va-palette-terracotta-earth", "va-style-japanese-ma", "va-light-soft-diffused"]
        }
    },
    {
        "id": "va-mat-veined-stone",
        "name": "大理石与天然石材",
        "en_name": "Veined Marble & Stone",
        "aliases": ["Carrara Marble", "天然石材肌理", "矿脉大理石"],
        "branch": "natural-organic",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "以冷白或深灰矿石基底穿插不规则分支矿脉纹路、微凉坚硬质感与柔润抛光光泽构成的高贵建筑石材表面。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "cool", "geometry": "organic", "finish": "luminous"},
        "distinguishing_features": [
            "不规则自然分支矿脉（Veining）在冷白/浅灰石基上蜿蜒扩散，粗细疏密有致",
            "坚硬、微凉、高密度的矿物重量感，边缘可呈微柔抛光高光",
            "卡拉拉白（Carrara）偏经典雕塑优雅，深灰洞石偏当代建筑冷峻",
            "天然自带博物馆、建筑立面与精品零售的恒久质感"
        ],
        "production_use_cases": ["美妆/珠宝/建筑品牌产品底座、高端画册背景与雕塑主题视觉", "营造永恒、沉稳、微凉的奢华材质锚点"],
        "ai_invocation": {
            "prompt": "Natural honed Carrara marble stone material, cool alabaster white mineral base (#ECEEEB) traversed by delicate branching smoky gray mineral veins (#8E9499), subtle low-gloss honed satin sheen, cool dense geological weight.",
            "negative_guardrails": "禁止粗糙灰黑脏斑（那是混凝土），禁止过度镜面反光显得像廉价贴纸。",
            "parameters": {"veining": "不规则有机分支灰脉", "finish": "亚光柔抛光 (Honed Satin)", "tone": "#ECEEEB 底 + #8E9499 矿脉"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-mat-natural-wood", "reason": "同为自然本体建筑材质", "focus": "大理石冰凉坚硬、呈不规则矿脉；原木温暖轻盈、呈定向年轮纤维。"},
                {"target_id": "va-mat-raw-concrete", "reason": "同为冷灰硬质建筑石面", "focus": "大理石精致细腻带矿脉微光泽（典雅奢华）；清水混凝土粗粝多孔带浇筑模板缝（粗野工业）。"}
            ],
            "pairs_with": ["va-style-neoclassicism", "va-palette-nordic-mist", "va-light-soft-diffused"]
        }
    },
    {
        "id": "va-mat-woven-fabric",
        "name": "亚麻织物布料",
        "en_name": "Woven Linen Fabric",
        "aliases": ["Linen Textile", "粗纺亚麻布", "经纬编织肌理"],
        "branch": "natural-organic",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "以肉眼可见的十字经纬交错纱线、柔和哑光吸光表面与微微粗细不均的自然棉麻节结构成的亲肤纺织肌理。",
        "facets": {"contrast": "low", "density": "balanced", "temperature": "warm", "geometry": "geometric", "finish": "tactile"},
        "distinguishing_features": [
            "细密规整的经纬（Warp & Weft）十字交织网格，伴随轻微天然纱线粗细变化",
            "极度柔软哑光，光线落在织物上呈温暖漫反射，绝无硬镜面高光",
            "原色亚麻（#E6DEC8）或靛蓝粗布传递极强的日常亲肤与手工诚恳感",
            "常用于精装书布面封面、生活方式品牌与柔和背景底纹"
        ],
        "production_use_cases": ["精装书封面设计、服饰/家居/茶饮品牌背景与温暖触感卡片", "替代平淡纯色底的柔和织物底纹"],
        "ai_invocation": {
            "prompt": "Natural raw woven linen fabric texture, crisp visible crosshatch warp-and-weft threads with subtle organic slub thickness variations, warm unbleached flax tone (#E6DEC8), completely matte soft light absorption, tactile bookcloth craftsmanship.",
            "negative_guardrails": "禁止丝绸般的刺眼高光反光、禁止僵硬塑料网格感。",
            "parameters": {"weave": "十字经纬交织 + 轻微天然纱结", "gloss": "0% 纯哑光柔吸光", "tone": "原麻米白 #E6DEC8"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-mat-archival-paper", "reason": "同属暖米白哑光柔和底材", "focus": "亚麻布料具有明显的十字经纬编织网格方向性；典藏纸张是各向同性的随机纤维微粒。"}
            ],
            "pairs_with": ["va-palette-editorial-paper", "va-style-japanese-ma", "va-type-humanist-warm"]
        }
    },
    {
        "id": "va-mat-raw-leather",
        "name": "植鞣皮革肌理",
        "en_name": "Full-Grain Leather",
        "aliases": ["Vegetable-Tanned Leather", "头层牛皮肌理", "复古鞍革质感"],
        "branch": "natural-organic",
        "taxonomy_basis": "industry_convention",
        "asset_status": "pending_raster",
        "summary": "以自然细密鹅卵石皮纹、温润油脂包浆光泽与干邑棕/深褐厚重触感构成的经典手工皮具材质。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "不规则细密自然毛孔与微皱皮纹，随受力弯折呈现轻微色阶变化",
            "表面带温润内敛的皮革油脂微光（Semi-matte Patina），非廉价漆皮反光",
            "鞍革棕、干邑褐与深栗色自带经典箱包、笔记本与精密复古相机气质",
            "常配细腻压印（Debossing）或明线缝合作为工艺锚点"
        ],
        "production_use_cases": ["精品箱包/笔记本/相机配件视觉、复古工业产品渲染与高端包装", "传递耐用、经典、随时间增值的手工质感"],
        "ai_invocation": {
            "prompt": "Macro studio texture of full-grain vegetable-tanned cognac brown leather (#7C4728), organic fine pebbled grain pores and subtle natural creases, rich warm satin patina sheen, soft directional studio light revealing tactile supple depth.",
            "negative_guardrails": "禁止高反光塑料人造革质感、禁止均匀机械压花纹。",
            "parameters": {"grain": "自然细密头层毛孔皮纹", "sheen": "温润油脂半哑光包浆", "tone": "干邑棕 #7C4728"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-mat-woven-fabric", "reason": "同属亲肤柔软天然触感材质", "focus": "植鞣皮革致密厚实、呈有机皮纹与温润微光；亚麻布料透气松软、呈经纬网格与纯哑光。"}
            ],
            "pairs_with": ["va-palette-terracotta-earth", "va-palette-obsidian-amber", "va-light-side-split"]
        }
    },
    {
        "id": "va-mat-matte-clay",
        "name": "素烧黏土与哑光陶瓷",
        "en_name": "Matte Ceramic & Clay",
        "aliases": ["Bisque Ceramic", "陶土黏土质感", "柔雾瓷器肌理"],
        "branch": "natural-organic",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "以细腻矿粉哑光、宽广柔和的漫反射明暗过渡与温润厚实边缘构成的素烧陶瓷与现代 3D 黏土渲染材质。",
        "facets": {"contrast": "low", "density": "sparse", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "近乎零镜面高光，光线在球体/曲面表面形成丝绒般宽广柔和的明暗过渡",
            "略带极细微矿物砂点，传递手捏陶土与素烧瓷坯的温润厚度",
            "在现代数字设计中广泛演变为亲切友好的 3D Claymorphism 材质",
            "色彩偏柔和陶白、暖灰、浅赤陶，极具治愈雕塑感"
        ],
        "production_use_cases": ["现代产品 3D 概念模型、手工艺器物视觉、莫兰迪静物与柔和图标", "去攻击性、高亲和力的立体造型材质"],
        "ai_invocation": {
            "prompt": "Matte unglazed bisque ceramic and fine sculptor's clay surface material, velvety wide diffuse light falloff with zero sharp specular glare, subtle microscopic mineral speckles, warm stone-terracotta tone (#D8C2B0), calm sculptural tactility.",
            "negative_guardrails": "禁止玻璃釉面强高光反射、禁止锐利金属倒角反光。",
            "parameters": {"roughness": "0.85–0.95（高粗糙度纯漫反射）", "specular": "近乎零镜面高光", "tone": "素陶暖白/浅赤陶 #D8C2B0"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-mat-matte-plastic", "reason": "同为高粗糙度柔和哑光曲面材质", "focus": "素烧黏土陶瓷带微细矿物砂感与自然手工厚重；哑光软触塑料绝对均匀平滑、带现代消费电子工业精度。"}
            ],
            "pairs_with": ["va-palette-morandi-muted", "va-tech-3d-clay-pbr", "va-light-soft-diffused"]
        }
    },
    {
        "id": "va-mat-mirror-chrome",
        "name": "镜面液态镀铬",
        "en_name": "Mirror Liquid Chrome",
        "aliases": ["Liquid Chrome", "镜面金属", "水银反射材质"],
        "branch": "industrial-synthetic",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "粗糙度趋近于零、将环境明暗地平线直接压缩为极致锐利黑白银对比反射带的镜面金属与液态水银材质。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "cool", "geometry": "mixed", "finish": "luminous"},
        "distinguishing_features": [
            "粗糙度极低（Roughness < 0.05），表面几乎没有固有色，完全由环境反射定义",
            "标志性的「地平线高反差条带」：上半部冷白高光、中线深黑切带、底部微冷反光",
            "锐利刺眼的星点高光（Specular Glint），极具前卫科幻与潮流冲击力",
            "Y2K、液态字体、先锋电子音乐与概念硬件的招牌表面"
        ],
        "production_use_cases": ["Y2K 潮流标题与图形、前沿科技/AI 视觉主图标、汽车与先锋首饰展示", "制造瞬间吸睛的冰冷未来金属冲击"],
        "ai_invocation": {
            "prompt": "Ultra-reflective mirror liquid chrome metal surface, near-zero roughness (0.02), razor-sharp high-contrast horizon environment reflections shifting abruptly from blinding white specular highlights to deep obsidian reflections with subtle cool cyan-violet iridescence, sleek futuristic mercury finish.",
            "negative_guardrails": "禁止模糊哑光雾面（那是拉丝金属），环境反射边缘必须清晰锐利。",
            "parameters": {"roughness": "0.01–0.05（极低粗糙度全镜面）", "signature": "强对比环境地平线反射带 + 锐利高光点"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-mat-brushed-metal", "reason": "同属银灰金属材质家族", "focus": "镜面镀铬绝对光滑、映出清晰锐利环境高对比反光；拉丝金属带细密方向拉丝微纹，反光柔和拉散呈缎面质感。"}
            ],
            "pairs_with": ["va-style-y2k-chrome", "va-form-fluid-metaball", "va-palette-cyber-acid"]
        }
    },
    {
        "id": "va-mat-matte-plastic",
        "name": "哑光软触塑料/橡胶",
        "en_name": "Matte Soft-Touch Polymer",
        "aliases": ["Soft-Touch Matte", "类肤哑光工业塑料", "Braun/TE 硬件材质"],
        "branch": "industrial-synthetic",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "细腻无颗粒杂质的均质哑光聚合物表面，呈现宽柔缎面高光与极高色彩纯度，是现代极简工业硬件与消费电子的标志性触感。",
        "facets": {"contrast": "low", "density": "sparse", "temperature": "neutral", "geometry": "geometric", "finish": "tactile"},
        "distinguishing_features": [
            "完全均质无纤维/无矿斑，色彩极其纯净均匀（如纯白、暖灰、工业橙）",
            "边缘倒角处泛出极柔和宽广的缎面漫反射高光，触感如硅胶或类肤涂层",
            "比金属更轻盈亲和，比廉价光面塑料高级克制",
            "迪特·拉姆斯（Braun）与 Teenage Engineering 硬件美学的核心材质"
        ],
        "production_use_cases": ["消费电子/智能硬件工业渲染、现代 3D 产品卡片与极简按钮组件", "传达精确、现代、亲手可握的产品感"],
        "ai_invocation": {
            "prompt": "Precision matte soft-touch molded polymer and silicone rubber material (Braun / Teenage Engineering hardware finish), ultra-uniform smooth micro-bead matte surface with broad gentle satin specular roll-off along chamfered edges, crisp pure industrial off-white (#ECEAE4) and safety orange accent, zero glossy plastic glare.",
            "negative_guardrails": "禁止高光反光廉价亚克力塑料感、禁止粗糙砂砾裂纹。",
            "parameters": {"roughness": "0.45–0.60（均质微珠哑光）", "feel": "类肤顺滑、精确工业倒角"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-mat-matte-clay", "reason": "同属柔和哑光表面", "focus": "哑光塑料均质平滑、带精确工业消费电子感；素烧黏土带细微矿物颗粒与手工器物温度。"}
            ],
            "pairs_with": ["va-style-swiss-international", "va-light-soft-diffused", "va-form-geometric-pure"]
        }
    },
    {
        "id": "va-mat-metallic-foil",
        "name": "烫金金属箔",
        "en_name": "Hot-Stamped Metallic Foil",
        "aliases": ["Gold Foil Stamping", "烫金/烫银工艺质感", "压印金箔"],
        "branch": "industrial-synthetic",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "以微凹压印边缘包裹高定向金/铜色斜向高光色带，在哑光深纸或艺术纸上形成极具礼赠与典藏价值的局部工艺焦点。",
        "facets": {"contrast": "high", "density": "sparse", "temperature": "warm", "geometry": "geometric", "finish": "luminous"},
        "distinguishing_features": [
            "斜向线性金属光泽渐变（暗古铜 → 暖金 → 耀眼香槟白高光 → 暖金）",
            "通常以细线条、徽章或标题字的形式局部压印在纯哑光纸面上，靠「亮箔 vs 哑纸」制造极致材质反差",
            "边缘伴随极细微的凹陷阴影与亮边，强化实体压印触感",
            "面积越克制越显尊贵，大面积满铺反而显俗气"
        ],
        "production_use_cases": ["高端请柬/礼盒/精装书封面、奖项证书徽章与装饰艺术海报", "在哑光平面上制造瞬间视觉聚焦与尊贵工艺感"],
        "ai_invocation": {
            "prompt": "Hot-stamped champagne gold metallic foil material embossed onto deep matte archival paper, diagonal anisotropic golden sheen transitioning from burnished bronze (#8A6A1C) through rich gold (#D4AF37) to crisp specular champagne highlight (#FFF2C6), crisp micro-debossed edge shadow, restrained luxury print finish.",
            "negative_guardrails": "禁止纯平脏黄色替代金属箔（必须有斜向高光暗部反差带），禁止整页满铺金色。",
            "parameters": {"sheen": "斜向 35° 多段香槟金高光带", "substrate_contrast": "必须搭配纯哑光底材形成材质反差"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-mat-brushed-metal", "reason": "同属带有定向光泽的金属表面", "focus": "烫金箔是局部压印在纸面上的暖金华贵工艺点缀；拉丝金属是整块冷银工业结构件表面。"}
            ],
            "pairs_with": ["va-style-art-deco", "va-palette-jewel-tones", "va-palette-obsidian-amber"]
        }
    },
    {
        "id": "va-mat-film-grain",
        "name": "35mm 银盐胶片颗粒",
        "en_name": "Analog Film Grain",
        "aliases": ["Silver Halide Grain", "胶片噪点肌理", "有机胶片颗粒"],
        "branch": "print-optical-grain",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "由不规则有机银盐晶粒簇构成的微细明暗颗粒层，在中灰调最明显、高光与深黑自然收敛，瞬间赋予数字画面电影呼吸感。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "neutral", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "单色或极微弱色彩的有机不规则晶粒，区别于刺眼的红绿蓝彩色数码噪点",
            "颗粒感在中灰调区域最清晰，在最亮高光和极黑暗部自然变柔",
            "叠加在渐变或扁平色块上可立刻消除数字色带断层（Banding）与塑料感",
            "赋予任何网页背景、摄影或插画即时的模拟胶片温度"
        ],
        "production_use_cases": ["摄影调色收尾、极简网页/海报细腻底纹、电影感视频封面与编辑插画", "消除 AI 生成图与纯色渐变「太干净显假」的问题"],
        "ai_invocation": {
            "prompt": "Authentic fine 35mm monochrome silver-halide film grain texture overlay, organic irregular luminance micro-clumps most visible in midtones and gently tapering in highlights/shadows, zero harsh digital RGB color speckle, subtle tactile cinema emulsion feel.",
            "negative_guardrails": "禁止使用刺眼高饱和彩色数码噪点，禁止颗粒过粗遮挡主体细节。",
            "parameters": {"svg_filter": "feTurbulence fractalNoise baseFrequency=0.78 + monochrome saturate(0) + soft-light/overlay opacity 0.14", "distribution": "中灰调最明显，高光/死黑自然衰减"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-mat-risograph-halftone", "reason": "同属覆盖画面的颗粒印刷/光学肌理", "focus": "胶片颗粒细密有机、无规则排列、服务摄影真实感；孔版网点是规则粗网点阵列配专色叠印，服务平面印刷风格化。"}
            ],
            "pairs_with": ["va-style-film-analog", "va-style-bw-documentary", "va-light-low-key-chiaroscuro"]
        }
    }
]

NEW_LIGHTING = [
    {
        "id": "va-light-front-flat",
        "name": "正面顺光",
        "en_name": "Front / Flat Lighting",
        "aliases": ["Frontal Light", "顺光照明", "平光无影"],
        "branch": "direction-geometry",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "主光源正对主体前方（与相机同向），几乎消除正面阴影，最大限度还原物体固有色与纹理细节，立体起伏最弱。",
        "facets": {"contrast": "low", "density": "balanced", "temperature": "neutral", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "主体正面均匀受光，阴影被藏到物体正后方，画面平面感强",
            "色彩还原度最高、瑕疵与褶皱最不明显，适合证件/美妆/图鉴记录",
            "缺乏明暗体积雕塑感，戏剧张力最弱",
            "在统一影棚球体上表现为正中亮斑、四周均匀温和渐变"
        ],
        "production_use_cases": ["电商白底产品标准图、美妆/时尚平光人像、科学图鉴与服装平拍", "追求色彩准确、信息清晰无阴影干扰的场景"],
        "ai_invocation": {
            "prompt": "Even front flat studio lighting positioned directly along the camera axis, minimal frontal shadows pushed behind the subject, maximum color fidelity and clean surface detail, smooth low-contrast illumination.",
            "negative_guardrails": "禁止侧面强阴影或戏剧黑背景。",
            "parameters": {"angle": "水平 0° 正面顺光", "shadow": "阴影隐藏于主体后方，极低明暗比"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-light-side-split", "reason": "光位方向最直接的对照（0° 正面 vs 90° 正侧）", "focus": "正面顺光抹平阴影、还原色彩但显平面；侧光将主体一分为二明暗对半，体积雕塑感极强。"},
                {"target_id": "va-light-backlight-rim", "reason": "光线方向完全相反（0° 正面 vs 180° 背后）", "focus": "正面光打亮主体正面、背景偏暗；逆光把主体压为暗剪影、仅勾勒发光边缘轮廓。"}
            ],
            "pairs_with": ["va-style-scientific-illustration", "va-light-high-key", "va-comp-central-symmetry"]
        }
    },
    {
        "id": "va-light-side-split",
        "name": "90° 侧光 / 分割光",
        "en_name": "Side / Split Lighting",
        "aliases": ["Split Lighting", "侧光雕塑光", "阴阳分割光"],
        "branch": "direction-geometry",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "光源置于主体正侧面 90°，将球体/面部精准切分为一半明亮、一半深影，最大化凸显立体结构、表面肌理与心理张力。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "neutral", "geometry": "geometric", "finish": "luminous"},
        "distinguishing_features": [
            "明暗交界线（Terminator）笔直穿过主体中轴，一侧全亮一侧全暗",
            "掠射光线极度放大表面凹凸肌理（石材、混凝土、皮肤、织物纹路）",
            "地面投射出清晰的水平长影，戏剧冲突与力量感极强",
            "人物肖像中常用于表达坚毅、神秘或双重性格"
        ],
        "production_use_cases": ["硬汉/人物深度访谈肖像、工业产品材质特写、黑白纪实与悬疑海报", "瞬间强化三维体积感与表面纹理真实度"],
        "ai_invocation": {
            "prompt": "Dramatic 90-degree side split studio lighting, illuminating exactly one half of the subject while plunging the opposite half into deep shadow along a crisp central terminator line, raking light emphasizing surface texture and sculptural volume, strong horizontal cast shadow.",
            "negative_guardrails": "禁止开启强正面补光把暗面彻底打亮（会失去分割光戏剧感）。",
            "parameters": {"angle": "水平 90° 正侧光", "key_fill_ratio": "8:1 高明暗比"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-light-front-flat", "reason": "正光与侧光是体积感控制的最基础开关", "focus": "侧光制造强烈明暗分割与质感起伏；正面光抹平起伏追求均匀清晰。"},
                {"target_id": "va-light-rembrandt", "reason": "同属戏剧性侧向布光", "focus": "分割光暗侧完全陷入阴影；伦勃朗光从斜前上方 45° 投射，在暗侧脸颊留下一块经典倒三角形亮斑。"}
            ],
            "pairs_with": ["va-mat-raw-concrete", "va-mat-raw-leather", "va-style-bw-documentary"]
        }
    },
    {
        "id": "va-light-backlight-rim",
        "name": "逆光与轮廓光",
        "en_name": "Backlight & Rim Light",
        "aliases": ["Rim Lighting", "轮廓勾边光", "剪影逆光"],
        "branch": "direction-geometry",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "主光源位于主体正后方或侧后方，在主体外沿勾勒出一圈锐利耀眼的发光轮廓线（Rim），将主体从深色背景中彻底剥离。",
        "facets": {"contrast": "high", "density": "sparse", "temperature": "cool", "geometry": "geometric", "finish": "luminous"},
        "distinguishing_features": [
            "主体正面处于低明度半剪影状态，外轮廓环绕一圈高亮发光边缘光",
            "极其擅长在深色背景中勾勒人物发丝、产品倒角与玻璃透明边缘",
            "阴影朝镜头前景方向拉长，带来强烈英雄感、神秘感与电影纵深",
            "科技新品发布会与电影感镜头最常用的「高光勾边」手法"
        ],
        "production_use_cases": ["科技硬件发布会暗黑首屏、电影感人物背影、玻璃/液态材质通透展示", "让深色主体在暗背景上瞬间立体剥离"],
        "ai_invocation": {
            "prompt": "Dramatic backlighting with razor-sharp luminous rim light positioned behind the subject, carving a glowing bright halo along the silhouette edge while keeping the front face in moody low-key shadow, clean separation from dark background, cinematic depth.",
            "negative_guardrails": "禁止正面强光压过轮廓光导致边缘光消失。",
            "parameters": {"angle": "后方 150°–180° 逆向勾边", "role": "轮廓剥离 + 英雄/神秘氛围"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-light-front-flat", "reason": "光线入射角完全相反（背后 vs 正面）", "focus": "逆光轮廓光强调剪影与外沿发亮；正面光强调正面细节与色彩还原。"}
            ],
            "pairs_with": ["va-style-cinematic-teal-orange", "va-palette-obsidian-amber", "va-mat-frosted-glass"]
        }
    },
    {
        "id": "va-light-top-overhead",
        "name": "顶光照明",
        "en_name": "Top / Overhead Lighting",
        "aliases": ["Overhead Spotlight", "正顶聚光", "展柜顶光"],
        "branch": "direction-geometry",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "光源垂直位于主体正上方，照亮顶部受光面并在主体正下方投射紧凑圆形重影，自带美术馆展柜、审讯室与神圣聚光氛围。",
        "facets": {"contrast": "high", "density": "sparse", "temperature": "neutral", "geometry": "geometric", "finish": "luminous"},
        "distinguishing_features": [
            "物体顶部高亮、下半部渐入深影，底部正下方形成紧致深黑投影",
            "人物肖像下眼窝与鼻下阴影加深，营造孤独、肃穆或悬疑感",
            "静物/雕塑展陈中则呈现极度纯净的博物馆聚光仪式感",
            "阴影面积紧凑不向两侧大面积蔓延，构图利落聚焦"
        ],
        "production_use_cases": ["博物馆雕塑/高端腕表展陈大片、悬疑电影海报与舞台独白视觉", "聚焦单一展品的垂直光柱仪式感"],
        "ai_invocation": {
            "prompt": "Focused vertical top overhead spotlight directly above the subject, illuminating the crown and upper planes brightly while casting a tight deep shadow directly underneath the base, museum vitrine drama and stark vertical tonal falloff.",
            "negative_guardrails": "禁止底部强反光破坏顶光垂直压迫感。",
            "parameters": {"angle": "正上方 90° 垂直顶光", "shadow": "紧贴底座正下方的深重短影"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-light-under-uplight", "reason": "垂直光轴上的完全倒置（正顶 vs 正底）", "focus": "顶光符合自然日光直觉，呈展陈庄重或沉思感；底光违背自然重力光向，瞬间制造诡异、惊悚或舞台反叛张力。"}
            ],
            "pairs_with": ["va-comp-central-symmetry", "va-mat-veined-stone", "va-palette-obsidian-amber"]
        }
    },
    {
        "id": "va-light-under-uplight",
        "name": "底光戏剧照明",
        "en_name": "Underlighting / Uplight",
        "aliases": ["Uplighting", "反常规底光", "惊悚/舞台脚光"],
        "branch": "direction-geometry",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "光源从主体正下方仰角射出，彻底颠倒人类习惯的「上亮下暗」自然光认知，制造强烈诡谲、超现实或舞台脚光冲击力。",
        "facets": {"contrast": "high", "density": "sparse", "temperature": "warm", "geometry": "mixed", "finish": "luminous"},
        "distinguishing_features": [
            "物体底面与下缘被强烈照亮，顶部与上方反而陷入深邃阴影",
            "阴影向上拉长投射在背景上方，打破日常视觉安全感",
            "源自手电筒、篝火、舞台脚光或发光屏幕映射的典型戏剧光源",
            "极易在海报与概念艺术中制造悬疑、反派、赛博屏幕映照或超现实氛围"
        ],
        "production_use_cases": ["悬疑/惊悚电影海报、先锋音乐现场、建筑夜景仰照与屏幕映脸场景", "刻意打破平静制造视觉惊奇感"],
        "ai_invocation": {
            "prompt": "Unconventional dramatic underlighting positioned below the subject shining upward, illuminating lower undersides brightly while casting tall ominous shadows upward across the upper planes and background, uncanny theatrical footlight intensity.",
            "negative_guardrails": "禁止加装明亮顶光抵消底光的反重力戏剧效果。",
            "parameters": {"angle": "下方仰角 -60° ~ -90°", "psychology": "颠倒自然光直觉，强悬疑/戏剧冲击"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-light-top-overhead", "reason": "垂直光向完全颠倒", "focus": "底光下亮上暗、违背自然直觉具强烈悬疑感；顶光上亮下暗、庄重聚光。"}
            ],
            "pairs_with": ["va-style-expressionism", "va-light-low-key-chiaroscuro", "va-palette-cyber-acid"]
        }
    },
    {
        "id": "va-light-hard-harsh",
        "name": "硬光锐利阴影",
        "en_name": "Hard Direct Light",
        "aliases": ["Hard Light", "直射硬光", "正午锐影"],
        "branch": "quality-atmosphere",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "来自小面积点光源（烈日、裸灯、聚光筒）的直射光线，产生刀割般清晰锐利的阴影边缘与高饱和明暗反差。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "warm", "geometry": "geometric", "finish": "luminous"},
        "distinguishing_features": [
            "阴影边缘（Shadow Edge）像刀切般清晰锐利，几乎无羽化过渡带",
            "高光集中耀眼、色彩饱和度显著提升，自带地中海烈日或时尚大片锋芒",
            "投影本身成为极强的几何图形构图元素（百叶窗影、建筑斜影）",
            "与柔光漫射共同构成光质光谱的两极"
        ],
        "production_use_cases": ["时尚先锋大片、夏日饮品/墨镜广告、建筑几何光影摄影与超现实海报", "需要锐利力量感、图形化投影与高反差冲击的场景"],
        "ai_invocation": {
            "prompt": "Crisp hard direct sunlight from a small bare point light source, razor-sharp high-contrast cast shadow edges with zero soft feathering, punchy specular highlights, graphic geometric shadow patterns cutting across clean surfaces.",
            "negative_guardrails": "禁止柔和羽化模糊的阴影边缘（必须清晰如刀切）。",
            "parameters": {"source_size": "极小点光源（烈日/裸闪/聚光筒）", "shadow_edge": "锐利硬边，零羽化"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-light-soft-diffused", "reason": "光质（硬 vs 柔）最根本的二元对照", "focus": "硬光阴影边缘如刀切般锐利、反差强烈图形化；柔光阴影边缘宽广羽化、过渡丝滑温柔。"}
            ],
            "pairs_with": ["va-style-surrealism", "va-style-bw-documentary", "va-comp-diagonal-tension"]
        }
    },
    {
        "id": "va-light-soft-diffused",
        "name": "柔光漫射照明",
        "en_name": "Soft Diffused Light",
        "aliases": ["Softbox / Overcast Light", "漫射柔光", "大窗自然柔光"],
        "branch": "quality-atmosphere",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "来自大面积柔光箱、北向大窗或阴天云层的漫射光，阴影边缘宽广羽化、明暗过渡极其丝滑，呈现高雅包容的商业与人文质感。",
        "facets": {"contrast": "low", "density": "sparse", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "明暗交界线宽广柔和，投影边缘像水墨晕开般自然消散，无生硬切线",
            "极大柔化表面瑕疵，同时保留细腻温润的立体圆润度",
            "高端静物、护肤品、家居与现代 3D 黏土渲染最通用的「百搭高级光」",
            "情绪平和、洁净、令人放松"
        ],
        "production_use_cases": ["高端护肤/家居/陶瓷静物、人像自然光摄影、极简产品渲染与教育产品", "追求温和、干净、无压迫感的高质感照明"],
        "ai_invocation": {
            "prompt": "Large-source soft diffused window lighting (north-facing overcast daylight / giant octabox), ultra-smooth gradual tonal wrap across curved surfaces, wide heavily feathered soft shadows with zero harsh edges, serene natural studio elegance.",
            "negative_guardrails": "禁止出现尖锐硬边黑影或刺眼点状高光。",
            "parameters": {"source_size": "大面积漫射光源（柔光箱/阴天大窗）", "shadow_edge": "宽广平滑羽化过渡"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-light-hard-harsh", "reason": "光质光谱绝对两极", "focus": "柔光漫射包裹温柔、阴影羽化；硬光锐利直冲、阴影刀切。"}
            ],
            "pairs_with": ["va-mat-matte-clay", "va-palette-morandi-muted", "va-style-film-analog"]
        }
    },
    {
        "id": "va-light-volumetric-godrays",
        "name": "体积光 / 丁达尔光束",
        "en_name": "Volumetric Light Shafts",
        "aliases": ["God Rays", "丁达尔效应", "空气光柱"],
        "branch": "quality-atmosphere",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "定向强光穿透薄雾、尘埃或高窗缝隙时在空气中形成肉眼可见的斜向光柱（丁达尔效应），让「空气本身」成为可视化的神圣空间层次。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "warm", "geometry": "geometric", "finish": "luminous"},
        "distinguishing_features": [
            "斜向半透明光束穿透较暗空间，光线路径本身清晰可见",
            "天然携带空气微尘颗粒与纵深薄雾，赋予画面神圣感、史诗感或电影氛围",
            "光束方向同时充当强有力的对角引导线，自然落焦到主体身上",
            "教堂高窗、森林晨雾、赛博雨夜与大型建筑空间的灵魂光源"
        ],
        "production_use_cases": ["电影级建筑/森林/科幻概念场景、发布会主视觉与史诗游戏插画", "用可见光线瞬间赋予空旷空间戏剧纵深"],
        "ai_invocation": {
            "prompt": "Dramatic volumetric light shafts (Tyndall effect god rays) piercing diagonally through subtle atmospheric mist and high architectural apertures into a moody dim interior, visible glowing beams of light illuminating floating dust motes and spotlighting the focal subject.",
            "negative_guardrails": "禁止在完全明亮无阴影的白背景里画假白色条纹（体积光必须依托暗部背景反差才能显现）。",
            "parameters": {"medium": "空气薄雾/微尘散射介质", "backdrop": "较暗环境衬托斜向发光光柱"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-light-soft-diffused", "reason": "都带有温和空气氛围感", "focus": "体积光束具有清晰可见的定向光柱与暗部高反差；柔光漫射均匀包裹全空间，看不见独立光柱。"}
            ],
            "pairs_with": ["va-style-cyberpunk", "va-comp-layering-perspective", "va-comp-radial-burst"]
        }
    },
    {
        "id": "va-light-high-key",
        "name": "高调明亮布光",
        "en_name": "High-Key Lighting",
        "aliases": ["High-Key", "高调白净布光", "清透低反差光"],
        "branch": "classic-setups",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "画面 80% 以上区域处于高明度亮灰至纯白区间，配合充沛柔和补光消除重影，传递极度洁净、轻盈、乐观与现代科技感。",
        "facets": {"contrast": "low", "density": "sparse", "temperature": "cool", "geometry": "geometric", "finish": "luminous"},
        "distinguishing_features": [
            "直方图整体大幅偏右（高亮区间为主），几乎无大面积纯黑暗部",
            "主光、补光与背景光比例接近（约 1:1.5），通透明亮无压迫感",
            "洁白或浅粉彩背景让主体边缘轻盈漂浮，自带医疗、美妆、极简消费电子洁净感",
            "情绪指向绝对正向：清新、纯粹、无忧、未来洁净室"
        ],
        "production_use_cases": ["极简科技产品官网、护肤美妆与健康医疗视觉、清新时尚摄影", "打造无压力、极致通透的明亮首屏"],
        "ai_invocation": {
            "prompt": "Crisp High-Key studio lighting, over 80% of tonal values in bright airy whites and pale silvers, generous wrap-around fill eliminating heavy dark shadows, radiant clean purity, optimistic clinical-modern aesthetic.",
            "negative_guardrails": "禁止大面积死黑暗部或阴沉暗角，注意保留亮部细微层次防止彻底过曝惨白。",
            "parameters": {"histogram": "80%+ 集中于高明度区", "key_fill_ratio": "1.5:1 ~ 2:1 极柔和低反差"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-light-low-key-chiaroscuro", "reason": "影调明暗体系的两个绝对极端（高调 vs 低调）", "focus": "高调布光明亮通透、近乎无重影、清新乐观；低调布光深黑主导、仅留局部高光、深沉戏剧。"}
            ],
            "pairs_with": ["va-style-rococo", "va-palette-nordic-mist", "va-light-front-flat"]
        }
    },
    {
        "id": "va-light-low-key-chiaroscuro",
        "name": "低调与明暗对照法",
        "en_name": "Low-Key & Chiaroscuro",
        "aliases": ["Low-Key", "Chiaroscuro", "暗调戏剧光"],
        "branch": "classic-setups",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "画面 75% 以上沉入深邃暗影，仅以克制的局部定向主光雕刻核心主体高光，营造极致厚重、神秘、奢华与电影级聚焦。",
        "facets": {"contrast": "high", "density": "sparse", "temperature": "warm", "geometry": "organic", "finish": "luminous"},
        "distinguishing_features": [
            "直方图大幅偏左，深黑暗部充当天然「暗色负空间」吞噬无关杂物",
            "单一受控光束精准点亮主角关键轮廓与核心面，光比高达 8:1 以上",
            "源自古典明暗对照法（Chiaroscuro）与黑色电影（Film Noir）的核心光影语言",
            "瞬间赋予普通静物或人像博物馆级别的深沉质感与高溢价"
        ],
        "production_use_cases": ["豪华汽车/腕表/音频硬件暗黑大片、悬疑影视海报与深色发布会 Keynote", "用极致暗影把全部注意力锁死在唯一主体上"],
        "ai_invocation": {
            "prompt": "Moody Low-Key Chiaroscuro studio lighting, over 75% of the frame enveloped in deep velvet darkness, a single sculpted directional key light carving luminous highlights across the subject's primary contours, high 10:1 contrast ratio, dramatic luxury mystery.",
            "negative_guardrails": "禁止开启强环境补光把背景打灰（背景必须沉稳深黑），禁止高光过曝丢细节。",
            "parameters": {"histogram": "75%+ 集中于深暗影区", "key_fill_ratio": ">= 8:1 强戏剧对比"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-light-high-key", "reason": "影调光谱的两个极端", "focus": "低调深黑沉静、戏剧神秘；高调明亮纯白、轻盈清透。"},
                {"target_id": "va-light-rembrandt", "reason": "伦勃朗光常用于低调布光环境", "focus": "低调/明暗对照泛指大面积暗部+局部强光的整体影调体系；伦勃朗光特指斜前 45° 高位光在暗侧脸颊形成的经典倒三角亮斑。"}
            ],
            "pairs_with": ["va-style-baroque", "va-palette-obsidian-amber", "va-mat-film-grain"]
        }
    },
    {
        "id": "va-light-rembrandt",
        "name": "伦勃朗三角光",
        "en_name": "Rembrandt Lighting",
        "aliases": ["Rembrandt Triangle", "伦勃朗布光", "45度经典人像光"],
        "branch": "classic-setups",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "主光置于主体斜前侧 45° 且略高于视线，在受光暗侧的脸颊/球面留下一个标志性倒三角形受光亮斑，兼具立体雕塑感与自然古典优雅。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "luminous"},
        "distinguishing_features": [
            "最核心辨识特征：暗侧颧骨/眼下出现一块清晰的倒三角形受光区（亮斑宽不超过眼宽、长不超过鼻长）",
            "比 90° 正侧分割光多了一份古典油画般的立体呼吸与眼神光，不显冷酷生硬",
            "单灯即可完成，是西方古典人像与现代人物专访最经久不衰的黄金布光",
            "在暗调背景下尤其显得深邃、沉稳、有故事厚度"
        ],
        "production_use_cases": ["人物深度访谈与创始人肖像、古典油画风人像生图与高端影视特写", "兼得强立体感与温暖人文深度的肖像布光"],
        "ai_invocation": {
            "prompt": "Classic Rembrandt studio portrait lighting, directional warm key light positioned 45 degrees to the side and slightly elevated, casting an iconic inverted triangle of light beneath the eye on the shadowed cheek, deep rich shadow modeling with luminous catchlight in the eyes, timeless painterly depth.",
            "negative_guardrails": "禁止把暗侧彻底照平导致三角亮斑消失，禁止光源放太低变成仰照底光。",
            "parameters": {"angle": "水平 45° 斜前侧 + 垂直仰角 35°–45°", "signature": "暗侧脸颊经典倒三角形亮斑"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-light-side-split", "reason": "同属单灯戏剧侧向布光", "focus": "伦勃朗光在暗侧保留经典三角亮斑，更古典温润；90° 侧光将明暗一刀两断，更冷峻极端。"},
                {"target_id": "va-light-butterfly-paramount", "reason": "经典影棚人像布光双雄", "focus": "伦勃朗光偏侧 45°、重深邃戏剧与立体雕塑；蝴蝶光居中正上方、重对称优雅与时尚美颜。"},
                {"target_id": "va-light-low-key-chiaroscuro", "reason": "二者常配合使用", "focus": "伦勃朗光是具体的 45° 几何灯位与三角光斑法则；低调明暗对照是整体的暗调高反差影调风格。"}
            ],
            "pairs_with": ["va-style-baroque", "va-comp-triangular-pyramid", "va-palette-obsidian-amber"]
        }
    },
    {
        "id": "va-light-butterfly-paramount",
        "name": "蝴蝶光 / 派拉蒙光",
        "en_name": "Butterfly / Paramount Lighting",
        "aliases": ["Paramount Lighting", "美人光", "正上方对称人像光"],
        "branch": "classic-setups",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "主光置于镜头正上方中轴高位向下投射，在鼻下/主体下缘投出对称精致的蝶形短影，并配合下方反光板柔化下颌阴影，是好莱坞黄金时代经典美颜时尚光。",
        "facets": {"contrast": "medium", "density": "sparse", "temperature": "warm", "geometry": "geometric", "finish": "luminous"},
        "distinguishing_features": [
            "光源严格居中正上方高位，左右双侧受光完全对称",
            "核心标志：在鼻尖正下方形成一枚精致对称的「蝴蝶形」短阴影（不触及上唇）",
            "高光沿额头、鼻梁与颧骨中轴自然提亮，极具雕塑瘦脸与高级时尚杂志感",
            "下缘配柔和反光补光（Clamshell 贝壳光变体），肌肤质感清透优雅"
        ],
        "production_use_cases": ["时尚杂志封面、美妆护肤人像、对称高端产品静物与经典明星海报", "追求对称优雅、高级光泽与精致五官立体感的照明"],
        "ai_invocation": {
            "prompt": "Classic Hollywood Paramount Butterfly beauty lighting, key light centered directly above the camera axis angling downward to sculpt symmetrical high cheekbones and cast a delicate butterfly-shaped shadow directly beneath the nose, subtle lower reflector fill (clamshell glow), timeless glamorous editorial polish.",
            "negative_guardrails": "禁止光源偏斜破坏左右对称，禁止光源过高把眼窝打成漆黑熊猫眼。",
            "parameters": {"angle": "正中轴 0° 水平 + 高位俯角 35°–45°", "signature": "鼻下对称蝴蝶短影 + 颧骨高光"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-light-rembrandt", "reason": "人像摄影最经典的两大影棚灯位", "focus": "蝴蝶光正中对称、主打时尚精致与清透美颜；伦勃朗光侧偏 45°、主打深邃戏剧与油画质感。"}
            ],
            "pairs_with": ["va-comp-central-symmetry", "va-style-art-deco", "va-light-high-key"]
        }
    },
    {
        "id": "va-light-dual-multicolor",
        "name": "双色 / 多色凝胶光",
        "en_name": "Dual-Gel Multicolor Lighting",
        "aliases": ["Bisexual Lighting", "双色霓虹棚光", "青粉凝胶光"],
        "branch": "classic-setups",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "在主体左右两侧分别架设高饱和冷暖/互补色凝胶灯（如电光青 + 霓虹洋红），让两种色光在物体曲面自然过渡交融，制造强烈当代潮流与电子未来感。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "cool", "geometry": "mixed", "finish": "luminous"},
        "distinguishing_features": [
            "左右两侧呈鲜明双色高光（如左侧青蓝 #00E5FF、右侧洋红 #FF2A85），中线暗带过渡为深紫",
            "即使面对纯白石膏球或日常人物，也能瞬间转化为先锋音乐/赛博视觉",
            "高光带色相鲜明，必须配合深暗环境背景防止杂光冲淡饱和度",
            "当代电子音乐 MV、游戏硬件广告与 AI 概念视觉的标志性布光"
        ],
        "production_use_cases": ["电子音乐/播客封面、电竞与科技硬件大片、夜店/潮流活动主视觉", "让极简纯色物体瞬间充满赛博与先锋张力"],
        "ai_invocation": {
            "prompt": "Vibrant Dual-Gel Multicolor studio lighting on a dark backdrop, intense electric cyan gel key light (#00E5FF) raking from the left and hot magenta-pink gel rim light (#FF2A85) from the right, blending into deep violet shadows across the center contours, bold modern synth-pop and cyberpunk studio glow.",
            "negative_guardrails": "禁止同时开启明亮白光棚灯（白光会瞬间把彩色凝胶光洗成发灰脏色）。",
            "parameters": {"gels": "左侧电光青 #00E5FF × 右侧洋红 #FF2A85", "ambient": "压暗至近黑以保色光纯度"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-light-side-split", "reason": "同属强戏剧侧向布光", "focus": "双色凝胶光在左右两侧注入互补高饱和彩光，极具潮流未来感；常规侧光以单色白光+纯黑阴影塑造经典雕塑感。"}
            ],
            "pairs_with": ["va-style-cyberpunk", "va-style-synthwave-grid", "va-palette-warm-cool-contrast"]
        }
    }
]

NEW_FORMS = [
    {
        "id": "va-form-geometric-pure",
        "name": "纯粹几何形态",
        "en_name": "Pure Geometric Forms",
        "aliases": ["Euclidean Primitives", "欧氏基本几何", "圆方三角形态"],
        "branch": "form-morphology",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "严格由正圆、正方形、等边三角形与精准比例切割构成的无情绪理性形态语言，是现代主义图形与图标系统的底层原子。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "neutral", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "所有边角遵循严格数学比例、直尺与圆规构造（圆、方、三角、半圆）",
            "轮廓极度清晰干脆，缩小至 16px 图标尺寸依然保持完美辨识度",
            "天然传达秩序、工业精度、现代感与跨文化通用性",
            "与有机形态构成基础形态语言最核心的二元对立"
        ],
        "production_use_cases": ["品牌 Logo 几何构造、包豪斯/瑞士风图形、UI 图标系统与数据徽章", "需要极高清晰度与理性结构感的视觉符号"],
        "ai_invocation": {
            "prompt": "Pure Euclidean Geometric Form language constructed strictly from perfect circles, squares, equilateral triangles, and crisp mathematical intersections, razor-sharp edges, balanced modernist proportion, monochrome clarity.",
            "negative_guardrails": "禁止手绘抖动不规则边缘或松散流体软边。",
            "parameters": {"primitives": "正圆 / 正方 / 三角 / 精准布尔切割", "precision": "严格尺规数学比例"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-form-organic-biomorphic", "reason": "视觉形态最底层的二元光谱（几何 vs 有机）", "focus": "纯粹几何直尺圆规、理性锐利；有机生物形态不规则柔曲、充满自然生长生命力。"}
            ],
            "pairs_with": ["va-style-bauhaus-geometric", "va-style-swiss-international", "va-palette-achromatic-mono"]
        }
    },
    {
        "id": "va-form-organic-biomorphic",
        "name": "有机与生物形态",
        "en_name": "Organic & Biomorphic Forms",
        "aliases": ["Biomorphic", "仿生有机形态", "鹅卵石/细胞轮廓"],
        "branch": "form-morphology",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "源自细胞、鹅卵石、叶片与云朵的不对称平滑曲线轮廓，彻底摒弃尖锐直角，传递自然生长、亲切包容与生命韵律。",
        "facets": {"contrast": "medium", "density": "sparse", "temperature": "warm", "geometry": "organic", "finish": "flat"},
        "distinguishing_features": [
            "完全无 90° 硬直角的平滑自由贝塞尔闭合轮廓（Blob / Pebble / Leaf）",
            "不对称但视觉饱满舒适，像被水流打磨千年的河石或生长中的植物",
            "极大软化科技与信息产品的冰冷机械感",
            "阿尔普（Jean Arp）、中世纪现代设计与当代身心健康品牌的核心形态语汇"
        ],
        "production_use_cases": ["健康/环保/母婴/教育品牌视觉、中世纪现代插画与亲和背景遮罩", "柔化刚硬网格、传达温暖生命力的造型"],
        "ai_invocation": {
            "prompt": "Organic Biomorphic Form language inspired by river pebbles, botanical silhouettes, and cellular contours, smooth asymmetrical closed curves with zero sharp 90-degree corners, calm living elasticity and natural balance.",
            "negative_guardrails": "禁止机械正圆/直角矩形或尖锐多边形折角。",
            "parameters": {"contour": "平滑非对称闭合贝塞尔曲线", "corners": "零尖锐直角"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-form-geometric-pure", "reason": "形态语言两大基石", "focus": "有机生物形态自由圆润具生命感；纯粹几何精准对称具工业理性。"},
                {"target_id": "va-form-fluid-metaball", "reason": "都无直角且轮廓柔滑", "focus": "有机生物形态偏静谧稳重的鹅卵石/植物单体；流体粘球形态强调液态融合、拉丝桥接与强动态张力。"}
            ],
            "pairs_with": ["va-style-midcentury-modern", "va-style-japanese-ma", "va-palette-botanical-sage"]
        }
    },
    {
        "id": "va-form-fluid-metaball",
        "name": "流体与液态粘连形态",
        "en_name": "Fluid & Metaball Forms",
        "aliases": ["Liquid Metaball", "融球液态形态", "流动粘滞形"],
        "branch": "form-morphology",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "模拟水银滴或熔岩灯在表面张力下相互靠近、拉丝桥接、融合分离的液态融球（Metaball）形态，充满流动性与前卫数字能量。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "cool", "geometry": "organic", "finish": "luminous"},
        "distinguishing_features": [
            "标志性的「液态颈部桥接（Liquid Bridge）」——两个圆球靠近时边缘向彼此拉长融合",
            "光滑连续的高曲率流动轮廓，视觉上仿佛仍在缓慢涌动变形",
            "搭配银铬镜面呈 Y2K 未来感，纯黑白剪影则极具先锋平面张力",
            "广泛用于 AI 语音/能量体视觉、潮流字体与动态品牌识别"
        ],
        "production_use_cases": ["AI 智能体动态视觉隐喻、Y2K 潮牌图形、音乐节主视觉与液态背景", "表现融合、流动、自适应与前沿科技能量"],
        "ai_invocation": {
            "prompt": "Fluid Metaball liquid form language, glossy merging droplets connected by smooth surface-tension liquid bridges and undulating viscous silhouettes, kinetic flow without rigid corners, stark high-contrast sculptural clarity.",
            "negative_guardrails": "禁止出现生硬锯齿断口或松散毫无张力的普通圆形堆叠。",
            "parameters": {"signature": "表面张力液态桥接（Metaball 融球）", "motion_cue": "粘滞流动与融合拉丝"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-form-organic-biomorphic", "reason": "同属无直角柔和曲线形态", "focus": "流体粘球强调水银般的拉丝融接与动态势能；有机生物形态偏沉静独立的自然鹅卵石与叶片。"}
            ],
            "pairs_with": ["va-style-y2k-chrome", "va-mat-mirror-chrome", "va-palette-cyber-acid"]
        }
    },
    {
        "id": "va-form-parametric-wave",
        "name": "参数化渐变形体",
        "en_name": "Parametric Algorithmic Forms",
        "aliases": ["Parametric Ribbon", "参数化波形阵列", "算法渐变曲面"],
        "branch": "form-morphology",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "通过数学函数控制数十条线条或切片按微小步长连续旋转、缩放与相位偏移，涌现出极具未来建筑感与精密计算美学的扭转曲面。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "cool", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "由 15–40 条等距或渐进微调的细线/薄片叠加出宏大三维扭转错觉",
            "每一条曲线都服从统一数学公式，精密如扎哈·哈迪德参数化建筑或声波可视化",
            "单色细线即可支撑整张科技大会主海报，极其耐看高级",
            "天然适配 SVG/Canvas 程序化生成与实时交互调参"
        ],
        "production_use_cases": ["AI/算力/数据科学峰会主视觉、声学与金融科技官网背景、生成艺术海报", "零具象元素即传达精密算法与前沿科技感"],
        "ai_invocation": {
            "prompt": "Parametric Algorithmic Form graphic, 30 fine monochrome contour ribbons progressing through smooth mathematical phase shifts and rotational interpolation to form a sweeping twisted 3D architectural wave illusion, razor-crisp hairline precision.",
            "negative_guardrails": "禁止手工随意乱画杂线（相邻曲线的间距与角度变化必须严格连续平滑）。",
            "parameters": {"method": "数学相位插值阵列（20–40 层连续微变）", "stroke": "0.8px–1.5px 均匀精密细线"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-form-fractal-recursive", "reason": "同属数学算法驱动的生成形态", "focus": "参数化形态强调连续平滑的曲面渐变插值；分形形态强调局部与整体自相似的树状/几何无限递归分支。"}
            ],
            "pairs_with": ["va-style-op-art-kinetic", "va-palette-nordic-mist", "va-type-mono-technical"]
        }
    },
    {
        "id": "va-form-fractal-recursive",
        "name": "分形递归形态",
        "en_name": "Fractal Recursive Forms",
        "aliases": ["Fractal Geometry", "自相似分形", "递归分支结构"],
        "branch": "form-morphology",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "严格遵循「局部与整体自相似」规则不断递归迭代生成的分形树、谢尔宾斯基三角或雪花结构，展现自然界与数学深层的无限秩序。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "neutral", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "放大任意局部都能看到与整体同构的重复缩放子结构（自相似性）",
            "常见两类原型：对称递归几何（谢尔宾斯基三角/科赫雪花）与自然分支树（L-System）",
            "随着迭代层级加深（4–6 层），从极简规则涌现出惊人的复杂精密美感",
            "极佳地隐喻知识网络、演化生长与复杂系统"
        ],
        "production_use_cases": ["科学/数学/AI 书籍封面、复杂系统架构隐喻图与生成艺术徽章", "表达自生长、层级演进与精密规律"],
        "ai_invocation": {
            "prompt": "Mathematical Fractal Recursive Form graphic, crisp self-similar branching L-system tree or nested Sierpinski geometric recursion iterated across 5 clean scale levels, stark monochrome ink precision on clean off-white canvas, infinite structured complexity.",
            "negative_guardrails": "禁止杂乱无规则的迷幻涂鸦或无限迭代糊成一团黑斑（控制在 4–6 层清晰可读）。",
            "parameters": {"rule": "自相似递归迭代（4–6 层清晰尺度）", "prototypes": "分支分形树 / 谢尔宾斯基嵌套几何"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-form-parametric-wave", "reason": "同属数学生成形态", "focus": "分形靠层级缩放自相似递归分支；参数化靠平行切片/线条的连续相位插值扭转。"}
            ],
            "pairs_with": ["va-style-scientific-illustration", "va-type-mono-technical", "va-palette-achromatic-mono"]
        }
    },
    {
        "id": "va-form-origami-lowpoly",
        "name": "折纸与低多边形形态",
        "en_name": "Origami & Low-Poly Facets",
        "aliases": ["Low-Poly Faceted", "多面体折纸形", "三角切面造型"],
        "branch": "form-morphology",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "全部曲面被刻意离散化为锐利平整的三角形/多边形折面，每块切面呈现单一纯色明度，兼具折纸手作巧思与硬朗数字雕塑感。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "cool", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "彻底取消平滑曲线，完全由直边三角形/菱形平面拼折出三维体积",
            "每片折面内部采用纯平单色，依靠相邻折面间的明度阶梯瞬间建立硬朗立体感",
            "棱线锐利清晰，如折纸工艺品或极简多面体水晶",
            "极易在低信息复杂度下表现动物、山峰与建筑雕塑"
        ],
        "production_use_cases": ["独立游戏美术、科技品牌几何吉祥物、矢量山脉背景与立体纸艺海报", "用极少面数呈现干脆利落的三维造型"],
        "ai_invocation": {
            "prompt": "Crisp Origami & Low-Poly Faceted Form design, three-dimensional sculptural subject constructed entirely from sharp flat triangular facets, each polygon filled with a distinct flat grayscale luminance step to define crisp folded creases, zero smooth curves.",
            "negative_guardrails": "禁止给每个小三角加平滑圆角或模糊渐变（硬折棱是灵魂）。",
            "parameters": {"mesh": "全直边三角/多边形平切面", "shading": "单面平涂明度阶梯（Flat Shading）"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-form-fluid-metaball", "reason": "立体造型的两个极端（绝对硬折面 vs 绝对软液态）", "focus": "折纸低多边形全由锐利平直三角折面构成；流体融球全由顺滑连续的液态曲面构成。"}
            ],
            "pairs_with": ["va-style-cubism", "va-style-synthwave-grid", "va-light-hard-harsh"]
        }
    },
    {
        "id": "va-form-straight-orthogonal",
        "name": "直线与正交折线",
        "en_name": "Straight & Orthogonal Lines",
        "aliases": ["Orthogonal Linework", "横平竖直与折线", "建筑电路线条"],
        "branch": "line-grammar",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "仅由水平、垂直与 45°/90° 刚性折线组成的克制线条语法，如电路板走线与建筑平面图般精准、冷静、零冗余。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "cool", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "严格限定 0°、90°（及可选 45°）方向行进，转折干脆利落",
            "等宽细线配小圆点/十字端点锚记，自带工程图纸与系统流程图权威感",
            "传递冷静、精确、可靠与逻辑严密的情绪",
            "天然契合网格边框、架构连接线与科技目录索引"
        ],
        "production_use_cases": ["系统架构图、产品拆解标注线、科技官网背景与极简信息图", "建立硬朗秩序与工程精确感"],
        "ai_invocation": {
            "prompt": "Crisp Straight & Orthogonal Line grammar, rigid 90-degree and 45-degree architectural routing lines of uniform technical stroke weight with tiny precision node circles and tick marks, clean schematic clarity on stark off-white ground.",
            "negative_guardrails": "禁止松软手绘抖动线或有机圆弧。",
            "parameters": {"angles": "仅限 0° / 90° / 45°", "stroke": "均匀等宽 1.2–2px 工程线"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-form-curve-wave", "reason": "线条语法最基础的直曲对立", "focus": "直线正交刚硬理性、指向工程秩序；曲线波浪柔和流动、指向自然韵律。"}
            ],
            "pairs_with": ["va-comp-leading-lines", "va-style-isometric-technical", "va-type-mono-technical"]
        }
    },
    {
        "id": "va-form-curve-wave",
        "name": "柔和曲线与波浪线",
        "en_name": "Flowing Curves & Waves",
        "aliases": ["Sine Wave Lines", "流动曲线语法", "声波/水纹线条"],
        "branch": "line-grammar",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "以连续平滑的正弦波、水纹弧线与舒展藤蔓弧度构建的柔美线条语法，传递律动、温和、音乐性与自然流体感。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "flat"},
        "distinguishing_features": [
            "平滑连续的波峰与波谷节奏，彻底消除尖锐折角带来的心理防御",
            "多组平行或轻微相位差的波浪线可形成迷人的声波、等高线与水纹韵律",
            "兼具柔和治愈情绪与优雅的视线滑动引导",
            "从新艺术藤蔓到现代音频/冥想 App 界面的通用柔性线语言"
        ],
        "production_use_cases": ["音乐/冥想/健康产品背景、品牌柔美辅助图形与水纹/地形插画", "柔化页面硬边界并注入舒适律动"],
        "ai_invocation": {
            "prompt": "Flowing Curves & Wave Line grammar, graceful parallel sinusoidal ribbons and sweeping organic arcs gliding smoothly across the canvas with rhythmic spacing, soft calm motion and zero sharp angular corners.",
            "negative_guardrails": "禁止生硬锯齿折线或凌乱交叉毛线团。",
            "parameters": {"curve": "平滑连续正弦/贝塞尔大弧", "rhythm": "平行等距或渐进相位波纹"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-form-straight-orthogonal", "reason": "基础线条语言的直与曲对照", "focus": "曲线波浪柔和优雅、具流体韵律；直线正交硬朗克制、具机械秩序。"}
            ],
            "pairs_with": ["va-style-art-nouveau", "va-comp-s-curve", "va-palette-botanical-sage"]
        }
    },
    {
        "id": "va-form-continuous-monoline",
        "name": "一笔连续线描",
        "en_name": "Continuous Single-Line",
        "aliases": ["One-Line Art", "毕加索一笔画", "连续等宽线描"],
        "branch": "line-grammar",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "从起点到终点全程不抬笔，仅凭一根等宽流畅线条的转折回环勾勒出人物、器物或抽象意象的极简高辨识线描艺术。",
        "facets": {"contrast": "high", "density": "sparse", "temperature": "warm", "geometry": "organic", "finish": "flat"},
        "distinguishing_features": [
            "全图由一根连续不断开的等宽单线（Monoline）一气呵成",
            "极度提炼主体最核心特征，省略 90% 冗余细节，靠留白补全想象",
            "优雅、聪明、艺术画廊气质极浓，与大留白和衬线体绝配",
            "极易转化为动态 SVG 路径描边动画（stroke-dashoffset）"
        ],
        "production_use_cases": ["精品咖啡/花艺/出版品牌标志、极简人物肖像插图与网页加载描边动效", "以最少墨水传递最高雅的艺术品位"],
        "ai_invocation": {
            "prompt": "Minimalist Continuous Single-Line (One-Line) drawing in the spirit of Picasso line studies, a single unbroken uniform-weight black monoline gracefully looping to suggest a refined silhouette against generous warm off-white paper, effortless poetic economy.",
            "negative_guardrails": "禁止出现多段断开零碎短线、禁止填充复杂明暗阴影。",
            "parameters": {"path": "单一连续无断点矢量路径", "stroke": "等宽 2px–2.5px 圆头单线"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-form-variable-calligraphic", "reason": "同属极简高表现力纯线条艺术", "focus": "一笔连续线描保持恒定等宽、强调不抬笔的连贯巧思；粗细变化线条靠提按顿挫的宽窄反差表现力量与笔锋。"}
            ],
            "pairs_with": ["va-comp-negative-space", "va-palette-editorial-paper", "va-type-editorial-serif"]
        }
    },
    {
        "id": "va-form-variable-calligraphic",
        "name": "粗细变化动态线条",
        "en_name": "Variable-Width Expressive Stroke",
        "aliases": ["Calligraphic Line", "提按粗细线", "钢笔/毛笔顿挫线"],
        "branch": "line-grammar",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "同一根线条随行笔方向与压力在极细发丝与厚重墨笔间动态伸缩，仅靠线宽变化就能赋予平面图形鲜活的生命力、光影暗面与速度感。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "受光面线条极细轻盈、背光暗面与转折发力处线条加粗厚重",
            "自带毛笔、沾水钢笔与日本漫画笔锋（G-Pen）的有机力量与节奏",
            "即使完全不填色，也能让平面线稿拥有惊人的体积感与动感",
            "告别死板等宽矢量线条最立竿见影的视觉升级手段"
        ],
        "production_use_cases": ["漫画/国风/新艺术线稿、书法品牌徽标与高张力手绘插画", "让纯黑白线稿瞬间「活起来」的笔锋控制"],
        "ai_invocation": {
            "prompt": "Expressive Variable-Width Calligraphic Ink Linework, dynamic tapered brush and dip-pen strokes swelling thick on shaded curves and tapering to razor-fine hairlines on highlights, energetic rhythmic ink weight contrast on clean ivory ground.",
            "negative_guardrails": "禁止通篇死板等宽 1px 计算机默认线条。",
            "parameters": {"taper": "线宽动态比 >= 5:1（发丝细至厚墨粗）", "rule": "受光细、背光与转折顿挫粗"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-form-continuous-monoline", "reason": "同属纯线条主导的极简表现", "focus": "粗细变化线条靠提按宽窄反差传递力量与笔意；一笔连续线描靠等宽不断笔传递理性诗意。"}
            ],
            "pairs_with": ["va-style-art-nouveau", "va-type-cjk-kaiti-calligraphy", "va-tech-fine-line-ink"]
        }
    },
    {
        "id": "va-form-repeating-motif",
        "name": "周期重复纹样",
        "en_name": "Repeating Geometric Motif",
        "aliases": ["Pattern Motif", "传统/现代连续纹样", "青海波/回纹/波点"],
        "branch": "pattern-tessellation",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "将单一经典图形母题（如青海波、菱格、拱扇或十字星）按固定周期平铺延展，构成富有节奏感与文化识别度的装饰底纹。",
        "facets": {"contrast": "medium", "density": "dense", "temperature": "neutral", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "独立图形单元（Motif）在二维平面上按平移/镜像周期规律重复，单元间留有清晰底色呼吸",
            "缩小为细密底纹可丰富卡片层次，放大则可直接成为包装与海报主视觉",
            "承载深厚文化基因（如东亚青海波、中式回纹、装饰艺术扇纹）",
            "SVG `<pattern>` 原生支持无限无缝延展"
        ],
        "production_use_cases": ["品牌包装衬纸、文创/节庆背景底纹、织物印花与会员卡面设计", "用极低体积代码建立强品牌识别纹理"],
        "ai_invocation": {
            "prompt": "Clean Repeating Geometric Motif surface pattern (inspired by Seigaiha waves or modernist concentric arches), uniform tileable unit repeating rhythmically with balanced negative breathing space between motifs, crisp flat monochrome vector precision.",
            "negative_guardrails": "禁止图案过大过密抢夺前景文字可读性（作背景时需降低对比度）。",
            "parameters": {"tile": "SVG seamless pattern 周期平铺", "breath": "单元间保留清晰底色间隙"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-form-tessellation", "reason": "同属可无限平铺的二维平面纹样，极易混为一谈", "focus": "周期重复纹样是独立图形单元隔空重复（留有底色间隙）；无缝镶嵌密铺是正负形严丝合缝咬合铺满整个平面、零空隙。"}
            ],
            "pairs_with": ["va-comp-repetition-rhythm", "va-style-art-deco", "va-mat-archival-paper"]
        }
    },
    {
        "id": "va-form-tessellation",
        "name": "无缝镶嵌密铺",
        "en_name": "Interlocking Tessellation",
        "aliases": ["Escher Tessellation", "正负形密铺", "伊斯兰几何镶嵌"],
        "branch": "pattern-tessellation",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "多边形或正负形单元像拼图般严丝合缝咬合铺满整个二维平面（无任何空隙或重叠），展现埃舍尔与伊斯兰几何般的极致数学巧思。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "neutral", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "平面覆盖率 100%：相邻单元共享边界、零缝隙零重叠（如等距立方体、六角蜂巢、伊斯兰星纹）",
            "黑白双色或三色交替填充时常产生迷人的正负形翻转（Figure-Ground Reversal）视错觉",
            "比普通重复纹样更具智力美感与紧密建筑结构感",
            "极具辨识度的数学艺术、瓷砖工艺与先锋科技视觉语言"
        ],
        "production_use_cases": ["科技/数学/建筑品牌视觉母题、高端瓷砖与包装图案、生成艺术封面", "传递严密咬合、系统协同与数学之美"],
        "ai_invocation": {
            "prompt": "Seamless mathematical Interlocking Tessellation pattern (tumbling isometric cubes / Islamic geometric star tiling / Escher-inspired figure-ground interlock), zero gaps and zero overlaps filling 100% of the plane with crisp high-contrast monochrome facets.",
            "negative_guardrails": "禁止单元之间散开留白（一旦散开就退化为普通重复纹样而非密铺）。",
            "parameters": {"coverage": "100% 平面密铺，共享边界零空隙", "illusion": "正负形交替/等距翻滚视错觉"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-form-repeating-motif", "reason": "同属规律平铺纹样", "focus": "镶嵌密铺单元严丝合缝咬合铺满 100% 平面；周期重复纹样允许图形单元间保留底色间隙。"}
            ],
            "pairs_with": ["va-style-op-art-kinetic", "va-style-isometric-technical", "va-palette-achromatic-mono"]
        }
    }
]

NEW_TECHNIQUES = [
    {
        "id": "va-tech-pencil-sketch",
        "name": "素描排线技法",
        "en_name": "Graphite / Charcoal Sketch",
        "aliases": ["Pencil Drawing", "铅笔/炭笔素描", "手绘排线草图"],
        "branch": "traditional-media",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "以石墨铅笔或木炭条在素描纸上通过平行/交叉排线（Hatching）、擦笔揉擦与留白高光表现形体结构与明暗调子的经典单色绘制技法。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "neutral", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "清晰可见的铅笔颗粒排线纹理与辅助构造线，传递「正在思考与草拟」的真实过程感",
            "亮面直接保留素描纸白，暗面靠多角度叠加排线与炭笔揉擦压深",
            "与工业设计草图、建筑速写及古典人物研究高度契合",
            "属于基础表现媒介，可自由服务于写实、建筑或奇幻任意风格"
        ],
        "production_use_cases": ["产品工业草图、建筑概念速写、书籍章节小插图与教学原理图解", "营造原始构思、诚恳手绘与过程透明度"],
        "ai_invocation": {
            "prompt": "Rendered in traditional graphite pencil and charcoal sketch technique on toothy off-white sketchbook paper, visible directional hatching and cross-hatching shading, subtle construction guide lines, soft smudged midtones and crisp paper-white highlights, raw studio drawing authenticity.",
            "negative_guardrails": "禁止光滑矢量黑线或全彩数码上色。",
            "parameters": {"medium": "2B/6B 石墨铅笔 + 木炭排线", "highlights": "保留纸白而非涂白颜料"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-tech-fine-line-ink", "reason": "同属单色手绘线条表现媒介", "focus": "素描排线有柔和灰阶颗粒与擦笔过渡，气质松弛草图化；精细钢笔线描墨黑锐利、全靠疏密交叉排线表达明暗，更精密锐利。"}
            ],
            "pairs_with": ["va-mat-archival-paper", "va-style-renaissance", "va-light-side-split"]
        }
    },
    {
        "id": "va-tech-watercolor",
        "name": "水彩湿画渲染",
        "en_name": "Watercolor Wash",
        "aliases": ["Watercolor", "透明水彩技法", "水色晕染"],
        "branch": "traditional-media",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "以水为稀释媒介、依靠透明颜料在水彩纸上自然扩散、层层罩染与水痕边缘（Blooms）形成清透空灵质感的绘画技法。",
        "facets": {"contrast": "low", "density": "sparse", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "颜料高度透明，底层纸白透出形成独特发光清透感，不可覆盖重涂",
            "标志性的湿画晕染（Wet-on-Wet）、颜料沉淀颗粒与自然水渍硬边（Backruns）",
            "边缘虚实相生，极其轻盈、柔和、充满偶然呼吸美感",
            "严格区分于「印象主义」等流派——水彩是媒介，可画写实博物也可画抽象"
        ],
        "production_use_cases": ["博物植物图鉴、旅行速写、绘本插画、茶饮/婚礼与疗愈主题视觉", "传递轻盈通透、温柔流动的手绘温度"],
        "ai_invocation": {
            "prompt": "Rendered in transparent watercolor wash technique on cold-press textured cotton paper, luminous wet-on-wet pigment blooms, delicate translucent layered glazes letting paper white glow through, subtle dried pigment edge lines, airy effortless brushwork.",
            "negative_guardrails": "禁止厚重不透明油画堆砌感、禁止生硬矢量渐变。",
            "parameters": {"transparency": "高透明罩染，纸白即最亮高光", "signature": "湿画晕染 + 自然水痕边缘"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-tech-gouache-acrylic", "reason": "同属水性颜料绘画媒介，极易混淆", "focus": "水彩高度透明、依赖纸白发光、边缘晕染轻盈；水粉/丙烯不透明哑光、可浅色盖深色、色块饱满平整。"},
                {"target_id": "va-tech-ink-wash", "reason": "同以水为媒介在纸面晕染", "focus": "水彩以多色透明矿/植物彩罩染为主，偏轻快清新；水墨以黑墨五色浓淡与飞白枯笔为主，偏东方写意气韵。"}
            ],
            "pairs_with": ["va-style-scientific-illustration", "va-mat-archival-paper", "va-palette-macaron-pastel"]
        }
    },
    {
        "id": "va-tech-oil-impasto",
        "name": "油画厚涂技法",
        "en_name": "Oil Impasto Painting",
        "aliases": ["Oil Painting", "厚涂油彩", "画刀肌理油画"],
        "branch": "traditional-media",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "以浓郁黏稠油画颜料借猪鬃刷与刮刀层层堆叠（Impasto），在亚麻画布上留下真实三维笔触厚度与微润油彩光泽的经典厚重媒介。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "颜料具有实体厚度与雕塑感笔触脊线，斜光下甚至产生细微自身投影",
            "色彩饱和醇厚、暗部深邃不发灰、冷暖油彩在画布上直接湿混",
            "隐约可见底层粗亚麻画布编织肌理",
            "适合承载文艺复兴、巴洛克、印象派与当代厚涂肖像等广泛风格"
        ],
        "production_use_cases": ["高端艺术联名封面、古典/后印象风格概念插画与强情感肖像", "赋予画面厚重实体颜料触感与博物馆价值感"],
        "ai_invocation": {
            "prompt": "Rendered in rich oil impasto painting technique on woven linen canvas, thick sculptural bristle-brush and palette-knife paint ridges catching subtle directional sheen, deep saturated pigment layering and buttery wet-in-wet blending, tactile fine-art materiality.",
            "negative_guardrails": "禁止平滑无笔触的数字喷枪修图、禁止轻薄透明水彩感。",
            "parameters": {"thickness": "可见立体颜料堆叠脊线 (Impasto)", "support": "亚麻油画布底纹"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-tech-gouache-acrylic", "reason": "同属可覆盖厚涂的浓郁绘画媒介", "focus": "油画厚涂带油润微光泽、慢干湿混过渡浑厚；水粉/哑光丙烯速干呈粉质纯哑光、色块更平整干爽。"}
            ],
            "pairs_with": ["va-style-baroque", "va-style-impressionism", "va-style-post-impressionism"]
        }
    },
    {
        "id": "va-tech-gouache-acrylic",
        "name": "水粉与哑光丙烯平涂",
        "en_name": "Gouache & Matte Acrylic",
        "aliases": ["Gouache Painting", "不透明水彩/水粉", "哑光丙烯插画"],
        "branch": "traditional-media",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "高遮盖力、干后呈天鹅绒般纯哑光粉质平面的不透明水性颜料技法，兼得饱满平整色块与温柔手绘笔触边缘。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "完全不透明、遮盖力强，可在深色块上直接点画明亮浅色细节",
            "干透后呈丝绒纯哑光（Velvety Matte），绝无油画反光",
            "笔触边缘干脆又带轻微手绘呼吸感，是吉卜力背景、中世纪海报与绘本的黄金媒介",
            "扫描或拍照后色彩饱和均匀、极具插画出版级美感"
        ],
        "production_use_cases": ["儿童绘本、动画美术背景、独立杂志插画与复古商业海报", "既要平整高级色块又要真实手绘温度的场景"],
        "ai_invocation": {
            "prompt": "Rendered in opaque designer gouache and matte acrylic painting technique on heavyweight paper, velvety dead-matte flat pigment coverage with charming hand-painted brush edges, crisp light-over-dark accent strokes, rich storybook color density.",
            "negative_guardrails": "禁止油亮反光、禁止透明水渍扩散（那是水彩）。",
            "parameters": {"opacity": "高遮盖不透明，支持浅盖深", "finish": "丝绒纯哑光无反光"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-tech-watercolor", "reason": "同为水性颜料媒介", "focus": "水粉不透明、纯哑光、色块扎实；水彩透明清透、依赖纸白与水晕。"},
                {"target_id": "va-tech-oil-impasto", "reason": "同为高覆盖力厚实颜料", "focus": "水粉干爽丝绒哑光、偏扁平插画感；油画油润厚重、立体笔触脊线明显。"}
            ],
            "pairs_with": ["va-style-picture-book", "va-style-midcentury-modern", "va-palette-terracotta-earth"]
        }
    },
    {
        "id": "va-tech-ink-wash",
        "name": "水墨晕染技法",
        "en_name": "Ink Wash Rendering",
        "aliases": ["Sumi-e Wash", "水墨渲染媒介", "泼墨与枯笔飞白"],
        "branch": "traditional-media",
        "taxonomy_basis": "historical_consensus",
        "taxonomy_note": "本条目聚焦水墨作为图像渲染媒介的笔触与渗化物理特性（枯湿浓淡、宣纸渗化），与「01 视觉风格 → 中国水墨美学」的整体文化构图体系区分。",
        "asset_status": "pending_raster",
        "summary": "以碳素墨汁与清水在吸水性生宣上的快速渗化、浓淡破墨与枯笔飞白表现明暗与动态张力的单色水墨渲染媒介。",
        "facets": {"contrast": "high", "density": "sparse", "temperature": "neutral", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "高吸水生宣带来自然毛边渗化与水墨扩散层次（湿笔晕染）",
            "高速行笔形成留白丝缕的「飞白」枯笔肌理，动态速度感极强",
            "仅靠单一墨色加水稀释即拉出从纯黑到极淡烟灰的完整明暗谱",
            "可用于传统山水，也可跨界用于现代概念建筑、武侠/科幻分镜"
        ],
        "production_use_cases": ["国风/武侠/东方概念设定、书法视觉动效底稿与高速度感概念草图", "用极简墨韵制造强烈虚实与速度张力"],
        "ai_invocation": {
            "prompt": "Rendered in expressive sumi ink wash medium on absorbent xuan paper, organic capillary ink bleeds, dramatic contrast between dry flying-white (feibai) scratchy brush strokes and watery pale gray washes, spontaneous calligraphic ink energy.",
            "negative_guardrails": "禁止光滑均匀数码灰渐变、禁止彩铅排线感。",
            "parameters": {"physics": "生宣毛细渗化 + 干笔飞白", "tones": "单一碳墨加水 5 阶浓淡"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-tech-watercolor", "reason": "同以水在纸面扩散晕染", "focus": "水墨重单色碳墨浓淡对比与枯笔飞白的速度张力；水彩重多色透明罩染与清新水痕。"}
            ],
            "pairs_with": ["va-style-chinese-ink", "va-form-variable-calligraphic", "va-comp-negative-space"]
        }
    },
    {
        "id": "va-tech-fine-line-ink",
        "name": "精细线描 / 钢笔排线",
        "en_name": "Fine-Line Ink & Cross-Hatching",
        "aliases": ["Pen & Ink", "针管笔线描", "钢笔交叉排线"],
        "branch": "traditional-media",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "以极细纯黑针管笔或钢笔绘制清晰轮廓，完全依靠平行线与交叉排线（Cross-Hatching）的疏密密度塑造精确体积与阴影的黑白技法。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "neutral", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "纯黑墨水零中间灰阶——所有灰调均由密集细线的黑白占比视觉混合而成",
            "受光面稀疏留白、中调单向排线、深暗面双向/三向交叉排线",
            "极度精密、克制、复古出版与建筑/机械图解权威感极强",
            "可 100% 原生高保真矢量呈现，放大不失真"
        ],
        "production_use_cases": ["建筑/机械手绘插图、精酿/咖啡标签、独立书籍插图与博物图版", "零色彩依赖的高精密度黑白视觉"],
        "ai_invocation": {
            "prompt": "Rendered in fine-line technical pen and ink cross-hatching technique, crisp pure black ink linework on warm cream paper, tonal shading built strictly through dense parallel hatching and multi-angle cross-hatching lines with clean white highlights, zero gray washes.",
            "negative_guardrails": "禁止灰色水彩晕染或模糊喷枪阴影（阴影必须由清晰墨线构成）。",
            "parameters": {"method": "纯黑细线疏密 + 交叉排线 (Cross-Hatching)", "stroke": "0.5px–1.2px 锐利墨线"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-tech-pencil-sketch", "reason": "同属单色排线绘制媒介", "focus": "钢笔线描纯黑锐利精密、无柔和灰晕；铅笔素描有柔和石墨灰阶与擦笔揉擦感。"},
                {"target_id": "va-tech-stippling-pointillism", "reason": "同属纯黑白针管笔高精密技法", "focus": "精细线描用连续交叉直线排线构建明暗；点彩用离散微小圆点密度构建细腻颗粒过渡。"}
            ],
            "pairs_with": ["va-style-scientific-illustration", "va-form-variable-calligraphic", "va-palette-editorial-paper"]
        }
    },
    {
        "id": "va-tech-woodcut-linocut",
        "name": "木刻与麻胶版画",
        "en_name": "Woodcut / Linocut Print",
        "aliases": ["Relief Print", "木刻版画", "黑白凸版雕刻"],
        "branch": "printmaking-collage",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "以刻刀在木板或麻胶板上剔除留白、保留厚重凸起墨面印制而成的强烈黑白粗犷刀刻技法，充满原始力量与民俗/先锋版画张力。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "warm", "geometry": "mixed", "finish": "tactile"},
        "distinguishing_features": [
            "极致二元黑白块面，阴影与肌理由粗犷尖锐的 V 形/U 形刻刀留白线条（Gouge Marks）雕出",
            "绝无平滑细碎灰阶，每一刀都果断有力、边缘略带手工印刷墨渍质感",
            "粗粝、原始、极具视觉重量感与抗争/故事张力",
            "适合独立出版物、精酿酒标、诗歌插图与强观点封面"
        ],
        "production_use_cases": ["文艺/社科书封、精酿/咖啡复古包装、独立音乐海报与寓言插画", "用粗犷黑白刀味瞬间拉满视觉辨识度"],
        "ai_invocation": {
            "prompt": "Rendered in bold Woodcut / Linocut relief printmaking technique, stark high-contrast black ink masses carved with expressive sharp white gouge marks and directional chisel lines on warm cream paper, rugged handcrafted print edge texture, zero smooth gray gradients.",
            "negative_guardrails": "禁止细腻平滑的铜版发丝线或柔和数码灰阶渐变。",
            "parameters": {"method": "凸版粗刀刻白 + 大块纯黑墨面", "contrast": "极致二元黑白（无中间灰）"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-tech-copperplate-engraving", "reason": "同属传统黑白版画技法，质感截然相反", "focus": "木刻版画粗犷厚重、大块纯黑配明显白刀痕；铜版蚀刻纤细如发丝、雕工极度精密典雅（如钞票纹路）。"}
            ],
            "pairs_with": ["va-style-expressionism", "va-style-ukiyo-e", "va-mat-archival-paper"]
        }
    },
    {
        "id": "va-tech-copperplate-engraving",
        "name": "铜版雕刻蚀刻",
        "en_name": "Copperplate Engraving",
        "aliases": ["Intaglio Etching", "凹版铜版画", "钞票精细雕版"],
        "branch": "printmaking-collage",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "用尖锐雕刀在金属铜板上刻出极细弧形凹槽填墨压印的凹版印刷技法，线条精准如钞票与古籍插图，自带古典权威与微缩精工感。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "warm", "geometry": "geometric", "finish": "tactile"},
        "distinguishing_features": [
            "随物体曲面弯曲的极其细密平行雕线（Contour Engraving），两端尖锐收细",
            "能以纯黑单色刻画出丝绸、云层、金属与人脸的惊人微缩层次",
            "常带压印版框痕迹（Plate Mark）与深棕黑或普鲁士蓝古典油墨色调",
            "传递百年典藏、金融权威与工匠级精密信任感"
        ],
        "production_use_cases": ["高端烈酒/香氛/金融品牌徽章、古典文学插图与典藏证书边框", "极高精密度的复古权威视觉"],
        "ai_invocation": {
            "prompt": "Rendered in antique Copperplate Intaglio Engraving technique (fine currency and 18th-century encyclopedia plate quality), ultra-fine tapering contoured burin lines curving precisely around 3D volumes, dense delicate cross-hatching in deep sepia-black ink on cream cotton paper with subtle recessed plate mark.",
            "negative_guardrails": "禁止粗犷大块木刻刀痕、禁止现代平滑喷枪渐变。",
            "parameters": {"line": "随形体曲面弯曲的极细收尖雕线", "ink": "深棕黑 / 普鲁士蓝凹版墨"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-tech-woodcut-linocut", "reason": "传统黑白版画中粗犷与精密的两极", "focus": "铜版雕刻纤细精密如钞票古籍；木刻版画粗犷豪放、刀味强烈。"}
            ],
            "pairs_with": ["va-style-neoclassicism", "va-style-scientific-illustration", "va-type-editorial-serif"]
        }
    },
    {
        "id": "va-tech-screenprint",
        "name": "丝网分色印刷",
        "en_name": "Silkscreen Flat Overprint",
        "aliases": ["Screenprint", "丝网版画", "专色套印技法"],
        "branch": "printmaking-collage",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "通过丝网漏印将 2–4 层高遮盖或半透明专色油墨逐层套印在纸面上，以干脆锐利的平涂色块、局部叠色与轻微套准偏移形成经典海报表现力。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "warm", "geometry": "geometric", "finish": "tactile"},
        "distinguishing_features": [
            "严格按专色分版（2–4 层实色油墨），无连续全彩渐变",
            "油墨层略带厚实哑光触感，交叠区域产生迷人的半透明叠印第三色",
            "保留 1–2px 轻微人工套准错位，兼具现代工业平面感与实体印刷魅力",
            "从波普艺术、摇滚巡演海报到中世纪现代插画的通用印刷媒介"
        ],
        "production_use_cases": ["演唱会/艺术展限量海报、潮牌 T 恤图形、播客封面与复古插画", "用极少色数做出超高辨识度的平面大片"],
        "ai_invocation": {
            "prompt": "Rendered in limited-edition Silkscreen printmaking technique, 3 crisp flat spot-ink color layers (vermilion, deep teal, ochre) overprinted on warm matte poster stock, subtle 1.5px manual registration offset, clean sharp stencil edges with light matte ink grain, zero continuous photographic gradients.",
            "negative_guardrails": "禁止全彩 3D 光滑渲染、禁止杂乱超过 5 种以上色版。",
            "parameters": {"layers": "2–4 专色实色分版 + 局部叠印", "offset": "1–2px 轻微套准错位"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-tech-flat-vector", "reason": "同样由锐利纯平色块构成画面", "focus": "丝网印刷强调分色套印叠色、哑光墨感与轻微手工错位；扁平矢量追求绝对像素级精确、零颗粒与屏幕纯洁度。"}
            ],
            "pairs_with": ["va-style-pop-art", "va-style-midcentury-modern", "va-mat-risograph-halftone"]
        }
    },
    {
        "id": "va-tech-stippling-pointillism",
        "name": "点彩与针管点画",
        "en_name": "Stippling & Pointillism",
        "aliases": ["Dotwork", "点画技法", "微点疏密明暗"],
        "branch": "printmaking-collage",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "完全放弃连续线条与平涂色块，仅靠成千上万个微小墨点/色点的空间疏密分布，让视网膜自动混合出丝绒般的细腻明暗与立体质感。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "neutral", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "明暗完全由「单位面积内的圆点密度」决定：高光稀疏近白，暗部密集趋黑",
            "无任何生硬轮廓线或渐变带，呈现极其精致的颗粒雾面雕塑感",
            "黑白单色称 Stippling（博物/纹身/科普经典），多色并置称 Pointillism（修拉点彩）",
            "自带极强的耐心工艺感与博物学精密氛围"
        ],
        "production_use_cases": ["科学博物插图、精酿/咖啡/香氛包装主图、艺术版画与极简黑白插画", "用极致细腻的点阵肌理替代常规阴影"],
        "ai_invocation": {
            "prompt": "Rendered in meticulous Stippling dotwork technique, shading and three-dimensional volume created exclusively through thousands of tiny pure-black ink dots varying smoothly from dense dark clusters to sparse bright highlights on warm archival paper, zero continuous shading washes.",
            "negative_guardrails": "禁止涂抹灰色渐变底色（所有灰阶必须完全由离散圆点疏密构成）。",
            "parameters": {"unit": "0.8px–1.6px 离散墨点密度分布", "edge": "无硬轮廓，靠点阵自然收边"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-tech-fine-line-ink", "reason": "同为纯黑白高精密针管笔技法", "focus": "点彩完全由离散圆点疏密构成柔和雾感；精细线描由连续平行与交叉直线构成硬朗雕刻感。"}
            ],
            "pairs_with": ["va-style-scientific-illustration", "va-mat-archival-paper", "va-palette-editorial-paper"]
        }
    },
    {
        "id": "va-tech-mixed-collage",
        "name": "剪贴拼贴技法",
        "en_name": "Editorial Paper Collage",
        "aliases": ["Mixed-Media Collage", "杂志剪贴拼贴", "达达/当代拼贴"],
        "branch": "printmaking-collage",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "将撕边色卡纸、剪报纹理、黑白半调剪影与几何色片手工层叠拼贴，借纸张边缘微弱投影与异质材质碰撞制造鲜明观念冲击。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "warm", "geometry": "mixed", "finish": "tactile"},
        "distinguishing_features": [
            "清晰可见的剪刀裁切硬边或手撕毛糙白纸边（Torn Paper Edge）",
            "各图层之间保留 2–4px 轻微贴合投影，凸显真实纸片叠压的物理厚度",
            "擅长把黑白旧照片、彩色几何卡纸、打字机文字条大胆混搭出当代观念感",
            "天然带有独立出版、音乐现场与前卫评论专栏的机智反叛气息"
        ],
        "production_use_cases": ["播客/音乐专辑封面、深度文化评论插图、活动海报与创意简历", "用异质素材碰撞快速制造高辨识观念视觉"],
        "ai_invocation": {
            "prompt": "Rendered in Editorial Mixed-Media Paper Collage technique, hand-cut geometric color paper scraps, rough torn kraft paper edges, and vintage halftone cutouts layered with crisp 2px tactile paper drop shadows over warm off-white board, bold conceptual juxtaposition.",
            "negative_guardrails": "禁止把不同素材边缘羽化融合（拼贴的灵魂就是清晰可见的裁切边与层叠厚度）。",
            "parameters": {"edges": "锐利剪裁边 + 手撕纸毛边", "depth": "2–4px 纸片层叠微投影"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-tech-flat-vector", "reason": "同属高度平面化的图形构成技法", "focus": "剪贴拼贴强调异质材质碰撞、手撕边缘与纸片叠压投影；扁平矢量强调纯净无缝的纯数字几何色块。"}
            ],
            "pairs_with": ["va-style-cubism", "va-style-vaporwave", "va-style-constructivism"]
        }
    },
    {
        "id": "va-tech-flat-vector",
        "name": "扁平矢量插画技法",
        "en_name": "Flat Vector Rendering",
        "aliases": ["Clean Vector", "贝塞尔扁平矢量", "纯净矢量图形"],
        "branch": "digital-3d-photo",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "以精准数学贝塞尔曲线与纯平色块构建的零像素失真数字媒介，边缘绝对锐利、体积极小且可无限无损缩放。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "neutral", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "任何缩放倍率下边缘均保持刀锋般平滑锐利（SVG 数学路径）",
            "色块均匀纯净、无杂讯、极易在网页/App/印刷多端保持 100% 色彩一致",
            "信息传达效率最高，适合图标、信息图、等距架构与现代编辑插画",
            "可通过叠加轻微颗粒或阴影迅速向编辑插画或丝网感延伸"
        ],
        "production_use_cases": ["产品官网插画、UI 图标与徽章、技术架构图与响应式 SVG 动效", "零加载负担、全分辨率锐利的数字图形生产"],
        "ai_invocation": {
            "prompt": "Rendered in crisp Flat Vector Illustration technique, mathematically smooth Bézier curves, clean razor-sharp unblurred edges, solid harmonious flat color planes with disciplined geometric simplification, infinite SVG-grade scalability.",
            "negative_guardrails": "禁止脏污杂乱笔触、禁止廉价默认放射渐变。",
            "parameters": {"format": "SVG / 数学贝塞尔路径", "edge": "绝对平滑锐利，无限缩放不失真"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-tech-screenprint", "reason": "同属平涂色块主导技法", "focus": "扁平矢量极致洁净精准、零颗粒无错位；丝网印刷带哑光油墨颗粒、叠印混色与手工错位温度。"},
                {"target_id": "va-tech-mixed-collage", "reason": "同为平面图形组织技法", "focus": "扁平矢量统一纯粹；剪贴拼贴异质混搭、强调纸边厚度。"}
            ],
            "pairs_with": ["va-style-editorial-illustration", "va-style-isometric-technical", "va-form-geometric-pure"]
        }
    },
    {
        "id": "va-tech-3d-clay-pbr",
        "name": "三维黏土与 PBR 渲染",
        "en_name": "3D Clay & PBR Rendering",
        "aliases": ["Octane / Blender 3D", "三维物理渲染", "黏土/PBR 立体渲染"],
        "branch": "digital-3d-photo",
        "taxonomy_basis": "industry_convention",
        "asset_status": "pending_raster",
        "summary": "基于物理光学追踪（Raytracing / Global Illumination）与 PBR 材质球渲染出的真实三维立体画面，涵盖温润极简黏土 3D 与高精度工业写实渲染。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "neutral", "geometry": "geometric", "finish": "luminous"},
        "distinguishing_features": [
            "真实全局光照（GI）、环境光遮蔽（Ambient Occlusion）与物理准确的倒角高光",
            "黏土分支以柔和圆润倒角 + 哑光陶土材质营造友好现代产品感；PBR 分支精确还原金属/玻璃折射",
            "可自由控制相机焦距（如 85mm 长焦微缩感或正交等距相机）",
            "当代科技产品发布、独立图标与概念硬件展示的核心三维媒介"
        ],
        "production_use_cases": ["科技硬件与产品概念图、现代 App 立体图标、品牌 3D 主视觉与微缩场景", "用物理级光影与材质真实感瞬间提升视觉说服力"],
        "ai_invocation": {
            "prompt": "Rendered in high-craft 3D Studio Clay & PBR Raytraced Rendering (Blender Cycles / Octane), physically accurate soft global illumination and clean ambient occlusion in crevices, smooth beveled edges, tactile matte ceramic/polymer and brushed metal PBR shaders, crisp studio cyclorama sweep.",
            "negative_guardrails": "禁止低模锯齿伪影、禁止廉价塑料刺眼高光和生硬点光源阴影。",
            "parameters": {"engine_style": "全局光照 (GI) + 环境光遮蔽 (AO) + PBR 材质", "camera": "85mm 棚拍焦段或正交微缩视角"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-tech-photographic-capture", "reason": "高保真 PBR 三维渲染常与实拍照片难分彼此", "focus": "三维渲染拥有绝对受控的完美几何倒角、理想化无尘棚光与超现实微缩构图；光学摄影保留真实世界微小瑕疵、镜头呼吸与不可预测环境光。"}
            ],
            "pairs_with": ["va-mat-matte-clay", "va-mat-matte-plastic", "va-light-soft-diffused"]
        }
    },
    {
        "id": "va-tech-photographic-capture",
        "name": "光学摄影表现",
        "en_name": "Photographic Capture",
        "aliases": ["Optical Photography", "实拍光学影像", "镜头景深表现"],
        "branch": "digital-3d-photo",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "以真实光学镜头成像物理为核心——依赖焦段透视、光圈景深虚化（Bokeh）、快门动态模糊与真实传感器/胶片宽容度记录世界的写实媒介。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "neutral", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "具备真实光学镜头特征：焦平面精准锐利、焦外自然光学散景（f/1.8–f/2.8）、边缘微妙暗角",
            "保留真实世界的微尘、织物毛絮、皮肤纹理与非完美环境反射光",
            "可通过焦段参数精确控制画面空间压缩感（24mm 广角张力 vs 85mm 压缩人像）",
            "作为基础表现媒介，可自由承载胶片、黑白纪实、电影感或商业棚拍风格"
        ],
        "production_use_cases": ["真实商业产品与人像大片、纪实专题与生活方式品牌影像", "追求最高现实可信度与光学临场感的 AI 生图基础指令"],
        "ai_invocation": {
            "prompt": "Captured as an authentic real-world optical photograph on full-frame 50mm prime lens at f/2.2, razor-sharp focus plane with natural optical bokeh falloff, true-to-life micro-textures and subtle natural imperfections, realistic dynamic range and lens physics.",
            "negative_guardrails": "禁止塑料磨皮、禁止过度 CGI 光泽与虚假 HDR 锐化。",
            "parameters": {"lens": "明确指定焦段与光圈（如 35mm f/2 / 85mm f/1.8）", "truth": "真实微观瑕疵 + 自然光学散景"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-tech-3d-clay-pbr", "reason": "同属高度逼真的三维立体成像媒介", "focus": "光学摄影依托真实镜头景深与自然界微观不完美；三维渲染依托理想化几何模型与绝对可控的数字布光。"}
            ],
            "pairs_with": ["va-style-film-analog", "va-style-bw-documentary", "va-style-cinematic-teal-orange"]
        }
    }
]

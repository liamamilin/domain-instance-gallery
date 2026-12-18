"""V2 expansion data — Part 1: Visual Styles (+25), Color Systems (+10), Typography & Layout (+8)."""

NEW_STYLES = [
    # Classical Art (4) — pending_raster
    {
        "id": "va-style-renaissance",
        "name": "文艺复兴古典写实",
        "en_name": "High Renaissance",
        "aliases": ["Renaissance", "文艺复兴风格", "古典人文油画"],
        "branch": "classical-art",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "以线性焦点透视、金字塔稳定构图、解剖比例精准与晕涂柔光（Sfumato）为核心的 15–16 世纪西方古典美学。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "严谨的一点线性透视与古典建筑拱廊纵深",
            "人物与静物呈稳定等腰三角形（金字塔）重心排布",
            "边缘采用柔和烟雾过渡（Sfumato），明暗自然圆润而非剧烈切割",
            "暖赭、群青、朱砂与深橄榄绿的油画罩染层次"
        ],
        "production_use_cases": ["文化历史专题插图、古典叙事海报与博物馆数字展陈", "需要庄重典雅与人文平衡感的书籍装帧"],
        "ai_invocation": {
            "prompt": "High Renaissance oil painting style, balanced pyramidal composition, strict one-point architectural linear perspective, soft sfumato atmospheric transitions, anatomical proportion accuracy, warm glazed palette of burnt umber, ultramarine, ochre, and muted crimson, gentle directional daylight, fine linen canvas oil brushwork.",
            "negative_guardrails": "禁止巴洛克式的极端漆黑强聚光、禁止现代扁平矢量轮廓、禁止荧光与霓虹色调。",
            "parameters": {"perspective": "一点焦点透视 + 建筑拱廊纵深", "composition": "等腰三角形稳定重心", "lighting": "柔和自然侧光 + 晕涂过渡 (Sfumato)"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-baroque", "reason": "同属西方古典写实油画传统，常被混称古典风", "focus": "文艺复兴理性平衡、光线温和、构图静止稳定；巴洛克强戏剧动势、极暗背景配强聚光（明暗对照法）与斜向张力。"},
                {"target_id": "va-style-neoclassicism", "reason": "都崇尚古希腊罗马秩序与清晰结构", "focus": "文艺复兴色调温润、带晕涂柔和边界；新古典主义轮廓冷峻锐利、雕塑感极强、色彩更克制冷清。"}
            ],
            "evolves_from": [],
            "influences": ["va-style-baroque", "va-style-neoclassicism"],
            "pairs_with": ["va-comp-triangular-pyramid", "va-light-soft-diffused", "va-tech-oil-impasto"]
        }
    },
    {
        "id": "va-style-baroque",
        "name": "巴洛克戏剧明暗",
        "en_name": "Baroque Chiaroscuro",
        "aliases": ["Baroque", "巴洛克艺术", "卡拉瓦乔明暗风"],
        "branch": "classical-art",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "以剧烈明暗对照（Chiaroscuro）、漆黑深渊背景、斜向动势与浓郁丝绒金红质感构成的 17 世纪强戏剧古典风格。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "深邃近黑背景中突现单束斜向强聚光（Tenebrism），高光与暗部反差极大",
            "对角线构图与翻涌衣褶营造强烈的瞬间动态张力",
            "浓郁暖金、深酒红、琥珀褐与天鹅绒质感细节丰盈",
            "情绪浓烈饱满，极具舞台剧场与史诗叙事力量"
        ],
        "production_use_cases": ["悬疑/史诗影视概念海报、高端酒饮与古典音乐专辑视觉", "强调戏剧冲突与厚重历史感的主题插画"],
        "ai_invocation": {
            "prompt": "17th-century Baroque oil painting style, dramatic tenebrism chiaroscuro lighting with a single raking golden beam emerging from a near-black background, dynamic diagonal composition, rich velvet folds and opulent metallic glints, deep crimson, burnished gold, and umber palette, expressive impasto brushwork.",
            "negative_guardrails": "禁止高调粉嫩浅色背景、禁止均匀无阴影的平光、禁止现代极简留白。",
            "parameters": {"contrast_ratio": "极高明暗比（暗部占画面 55%+）", "lighting": "单束斜向硬/半硬聚光 (Tenebrism)", "palette": "深棕黑 / 暗酒红 / 暖琥珀金"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-renaissance", "reason": "同为欧洲古典油画高峰", "focus": "巴洛克暗底强聚光、斜向动势激烈；文艺复兴光线柔和均匀、构图静止平和。"},
                {"target_id": "va-style-rococo", "reason": "洛可可紧随巴洛克发展而来，都富装饰性", "focus": "巴洛克深沉庄重、暗调强对比；洛可可轻盈明快、粉彩高调、曲线纤巧俏皮。"}
            ],
            "evolves_from": ["va-style-renaissance"],
            "influences": ["va-style-rococo"],
            "pairs_with": ["va-light-low-key-chiaroscuro", "va-light-rembrandt", "va-comp-diagonal-tension"]
        }
    },
    {
        "id": "va-style-rococo",
        "name": "洛可可粉彩轻奢",
        "en_name": "Rococo Pastel Ornate",
        "aliases": ["Rococo", "洛可可风格", "18世纪宫廷粉彩"],
        "branch": "classical-art",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "以轻盈高调粉彩（婴儿蓝、淡蔷薇、奶油金）、非对称 C/S 形贝壳卷草曲线与柔光丝绸质感为特征的 18 世纪优雅装饰风格。",
        "facets": {"contrast": "low", "density": "dense", "temperature": "warm", "geometry": "organic", "finish": "luminous"},
        "distinguishing_features": [
            "高明度低饱和粉彩色阶：奶油白、淡粉、浅天蓝、薄荷绿配浅香槟金",
            "大量非对称 C 形与 S 形卷曲藤蔓、贝壳与花环装饰线条",
            "笔触轻快飘逸，光线漫射通透，无沉重黑影",
            "氛围甜美、浪漫、轻盈且充满沙龙仪式感"
        ],
        "production_use_cases": ["甜品/香水/美妆礼盒视觉、浪漫奇幻插画与婚礼邀请视觉", "高明度华丽复古专题页面装饰"],
        "ai_invocation": {
            "prompt": "18th-century Rococo painting and decorative aesthetic, airy high-key pastel palette of blush pink, powder blue, ivory cream, and delicate champagne gold leaf, graceful asymmetric C-curves and S-scroll rocaille motifs, feathery soft brushwork, diffused luminous daylight, playful aristocratic elegance.",
            "negative_guardrails": "禁止深黑重影与压抑暗调、禁止硬朗直角工业网格、禁止荧光刺眼高饱和色。",
            "parameters": {"palette": "奶油白 / 蔷薇粉 / 粉蓝 / 浅金", "line_motif": "非对称 C/S 卷草与贝壳曲线", "key": "高调漫射柔光"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-baroque", "reason": "同为欧洲华丽宫廷艺术体系", "focus": "洛可可轻盈粉彩、高调漫射光、纤巧俏皮；巴洛克深沉浓烈、暗底强聚光、雄浑庄重。"},
                {"target_id": "va-style-art-nouveau", "reason": "都大量运用流动曲线与花草自然装饰", "focus": "洛可可偏 18 世纪油画笔触与宫廷粉彩金箔；新艺术运动偏 1900 年代平面粗轮廓线、鞭梢曲线与版画海报感。"}
            ],
            "evolves_from": ["va-style-baroque"],
            "influences": ["va-style-art-nouveau"],
            "pairs_with": ["va-palette-macaron-pastel", "va-light-high-key", "va-comp-s-curve"]
        }
    },
    {
        "id": "va-style-neoclassicism",
        "name": "新古典主义雕塑秩序",
        "en_name": "Neoclassicism",
        "aliases": ["Neoclassical", "新古典主义", "古典雕塑理性风"],
        "branch": "classical-art",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "以古希腊罗马雕塑般锐利清晰的轮廓、冷静克制的色彩与水平/对称宏大架构反叛洛可可浮华的 18–19 世纪理性古典风格。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "cool", "geometry": "geometric", "finish": "tactile"},
        "distinguishing_features": [
            "轮廓线清晰锐利如大理石浮雕，笔触平滑细腻几乎不可见",
            "背景常出现简洁多立克柱式、石质拱门与水平平行层次（浅浮雕空间）",
            "色彩冷静节制（石膏白、冷灰、深青、克制朱红），拒绝甜腻粉彩",
            "人物与器物姿态庄严、克制、具有理性英雄主义气息"
        ],
        "production_use_cases": ["文化机构/大学/出版物权威封面、建筑与雕塑专题视觉", "理性克制的纪念碑式品牌主视觉"],
        "ai_invocation": {
            "prompt": "Neoclassical painting aesthetic inspired by Jacques-Louis David, crisp sculptural contours with smooth porcelain-like finish, shallow frieze-like spatial depth framed by austere Doric stone columns, cool restrained palette of marble white, slate gray, deep navy, and muted vermilion, clear crisp studio daylight, solemn heroic order.",
            "negative_guardrails": "禁止松散狂放的印象派笔触、禁止洛可可碎花卷草、禁止赛博霓虹元素。",
            "parameters": {"contour": "清晰锐利雕塑感轮廓，平滑无粗笔触", "architecture": "水平分层 + 简洁石柱/拱门", "tone": "冷静大理石白灰 + 克制主色"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-renaissance", "reason": "同宗古希腊罗马人文传统", "focus": "新古典主义更冷峻锐利、平滑如雕塑；文艺复兴更温润柔和、带晕涂空气感。"}
            ],
            "evolves_from": ["va-style-renaissance"],
            "influences": [],
            "pairs_with": ["va-comp-central-symmetry", "va-mat-veined-stone", "va-type-editorial-serif"]
        }
    },
    # Modern Art (6)
    {
        "id": "va-style-impressionism",
        "name": "印象主义光色笔触",
        "en_name": "Impressionism",
        "aliases": ["Impressionist", "印象派", "户外光色印象风"],
        "branch": "modern-art",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "以可见的短促并置色点笔触（Broken Color）、户外瞬息自然光与蓝紫彩色阴影取代黑色轮廓的 19 世纪光色革命风格。",
        "facets": {"contrast": "medium", "density": "dense", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "放弃黑色硬轮廓线，物体边缘消融在短促、方向交错的纯色笔触中",
            "阴影绝不用纯黑，而是由蓝紫、青灰与互补色并置调出空气通透感",
            "捕捉户外阳光在水面、树叶与织物上的瞬时闪烁高光",
            "远看光色自然融通，近看保留生动松弛的颜料肌理"
        ],
        "production_use_cases": ["旅行/自然/文化主题插画、书封与艺术活动主视觉", "温暖松弛、富有阳光呼吸感的叙事配图"],
        "ai_invocation": {
            "prompt": "French Impressionist plein-air oil painting style, visible short broken brushstrokes of pure unmixed pigments placed side by side, luminous natural sunlight dappling surfaces, vibrant violet-blue and cool teal shadows with zero pure black outlines, soft atmospheric shimmer, spontaneous painterly light.",
            "negative_guardrails": "禁止黑色硬描边、禁止平滑塑料 3D 渲染、禁止死黑阴影。",
            "parameters": {"brushwork": "短促并置色点 (Broken Color)", "shadow_color": "蓝紫/冷青彩色阴影，禁用纯黑", "light": "户外漫射与闪烁自然光"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-post-impressionism", "reason": "历史紧密衔接，都使用可见油画笔触与明亮色彩", "focus": "印象主义追求瞬时客观光影闪烁、轮廓消融；后印象主义恢复清晰结构轮廓、强化主观情感色彩与旋涡/几何笔触。"}
            ],
            "evolves_from": [],
            "influences": ["va-style-post-impressionism", "va-style-expressionism"],
            "pairs_with": ["va-light-soft-diffused", "va-tech-oil-impasto", "va-palette-analogous"]
        }
    },
    {
        "id": "va-style-post-impressionism",
        "name": "后印象主义结构色彩",
        "en_name": "Post-Impressionism",
        "aliases": ["Post-Impressionist", "后印象派", "情绪笔触与几何块面"],
        "branch": "modern-art",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "在印象派明亮色彩基础上重新强化主观情绪、粗重轮廓线与富有韵律感的旋涡或几何色块笔触。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "warm", "geometry": "mixed", "finish": "tactile"},
        "distinguishing_features": [
            "色彩脱离客观写实，采用强烈主观互补色（如钴蓝配明黄、翠绿配朱橙）",
            "笔触形成有组织的方向性韵律（旋涡长笔触或塞尚式几何色面）",
            "重新引入深色清晰轮廓线，物体体积感与象征张力大幅增强",
            "兼具厚重油彩触感与强烈个人情感表达"
        ],
        "production_use_cases": ["深度人文专栏插画、独立音乐/书评视觉与情感叙事海报", "辨识度极高的艺术联名与主题封面"],
        "ai_invocation": {
            "prompt": "Post-Impressionist oil painting style, expressive rhythmic directional impasto brushstrokes, bold subjective complementary colors (cobalt blue, cadmium yellow, deep ochre, emerald), structured simplified volumes with deliberate dark contour accents, emotionally charged painterly texture.",
            "negative_guardrails": "禁止平淡写实照片感、禁止完全消融结构的模糊水雾、禁止数字平滑渐变。",
            "parameters": {"brushwork": "方向性韵律厚涂笔触", "palette": "高饱和主观互补色", "contour": "清晰结构化暗色轮廓"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-impressionism", "reason": "同源 19 世纪末法国现代绘画", "focus": "后印象主义重主观色彩、厚重韵律笔触与清晰结构；印象主义重瞬时自然光影与松散消融边缘。"},
                {"target_id": "va-style-expressionism", "reason": "都通过色彩与笔触表达强烈主观情绪", "focus": "后印象主义仍保持和谐装饰美感与自然原型；表现主义刻意夸张扭曲造型、用尖锐冲突色传递焦虑或剧烈心理张力。"}
            ],
            "evolves_from": ["va-style-impressionism"],
            "influences": ["va-style-expressionism", "va-style-cubism"],
            "pairs_with": ["va-palette-complementary", "va-tech-oil-impasto", "va-comp-s-curve"]
        }
    },
    {
        "id": "va-style-expressionism",
        "name": "表现主义情绪张力",
        "en_name": "Expressionism",
        "aliases": ["Expressionist", "表现派", "德国表现主义视觉"],
        "branch": "modern-art",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "以刻意夸张扭曲的锐角造型、激烈刺眼的非自然撞色与粗犷狂放笔触/刀痕直接外化内心情绪冲击。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "warm", "geometry": "mixed", "finish": "tactile"},
        "distinguishing_features": [
            "造型主动拉长、倾斜或锐角化，打破常规透视以制造心理压迫或激动感",
            "强烈非自然撞色（酸黄、猩红、毒绿、深普鲁士蓝）配粗黑斜切阴影",
            "笔触或木刻刀痕粗犷有力、带有明显原始爆发感",
            "情感指向极度鲜明（焦虑、反叛、戏剧冲突）"
        ],
        "production_use_cases": ["悬疑/心理题材影视海报、先锋戏剧与摇滚/独立音乐视觉", "强观点社论插画与反常规视觉宣言"],
        "ai_invocation": {
            "prompt": "German Expressionist art style, jagged distorted angular forms and tilted dramatic perspective, raw forceful brushstrokes and harsh black shadow cuts, jarring non-naturalistic palette of acid yellow, crimson red, deep Prussian blue, and stark black, intense psychological tension.",
            "negative_guardrails": "禁止甜美治愈粉彩、禁止严谨对称平静构图、禁止光滑商业广告修图感。",
            "parameters": {"distortion": "倾斜透视 + 锐角夸张造型", "contrast": "粗黑切影 + 冲突撞色", "mood": "强情绪张力与原始笔触"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-post-impressionism", "reason": "同以主观色彩和强烈笔触著称", "focus": "表现主义刻意扭曲透视与锐角变形制造心理冲击；后印象主义整体更重画面韵律与自然造型结构。"}
            ],
            "evolves_from": ["va-style-post-impressionism"],
            "influences": [],
            "pairs_with": ["va-comp-diagonal-tension", "va-tech-woodcut-linocut", "va-light-under-uplight"]
        }
    },
    {
        "id": "va-style-cubism",
        "name": "立体主义多视角拼面",
        "en_name": "Cubism",
        "aliases": ["Cubist", "立体派", "多维切面解构"],
        "branch": "modern-art",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "打破单一焦点透视，将主体拆解为正面、侧面与顶面同时并置的几何棱面与浅空间拼贴结构。",
        "facets": {"contrast": "medium", "density": "dense", "temperature": "warm", "geometry": "geometric", "finish": "tactile"},
        "distinguishing_features": [
            "同一物体同时呈现多个观察视角（如正面眼配侧面鼻），打破传统透视",
            "形体被切割为相互穿插、半透明叠压的三角形、菱形与矩形几何切面",
            "分析立体主义偏克制赭石、暖灰与炭黑；综合立体主义融入剪报与鲜明色块",
            "空间被压缩为极浅的浮雕式层叠平面"
        ],
        "production_use_cases": ["现代艺术/哲学/思维类书籍封面、爵士/先锋音乐专辑视觉", "解构主义品牌海报与概念插图"],
        "ai_invocation": {
            "prompt": "Early 20th-century Cubist composition, subject fractured into interlocking geometric facets showing simultaneous front and profile viewpoints, shallow compressed pictorial depth, muted analytical palette of warm ochre, slate gray, burnt sienna, charcoal, and matte cream paper collage accents, crisp angular plane intersections.",
            "negative_guardrails": "禁止传统单点写实透视、禁止光滑 3D 球面渐变、禁止现代低多边形游戏发光特效。",
            "parameters": {"viewpoint": "多视角同时并置解构", "planes": "交错半透明几何切面", "palette": "赭石 / 暖灰 / 炭黑 / 局部拼贴色块"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-constructivism", "reason": "都以几何切面和平面重构为语言", "focus": "立体主义解构具象物体（人物/吉他/静物）的多视角切面；构成主义面向工业宣传海报，以纯抽象红黑几何与斜排大字为核心。"}
            ],
            "evolves_from": ["va-style-post-impressionism"],
            "influences": ["va-style-constructivism", "va-style-art-deco"],
            "pairs_with": ["va-form-origami-lowpoly", "va-tech-mixed-collage", "va-palette-terracotta-earth"]
        }
    },
    {
        "id": "va-style-surrealism",
        "name": "超现实主义梦境并置",
        "en_name": "Surrealism",
        "aliases": ["Surrealist", "超现实派", "达利/马格利特梦境风"],
        "branch": "modern-art",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "用高度逼真清晰的写实光影与材质，将逻辑上不可能共存的物体、尺度与空间（如悬浮巨石、无尽地平线、异质置换）冷静并置。",
        "facets": {"contrast": "high", "density": "sparse", "temperature": "cool", "geometry": "mixed", "finish": "tactile"},
        "distinguishing_features": [
            "核心魔力在于「极度写实的局部质感 + 违背物理常识的梦境组合」",
            "常出现无尽空旷地平线、悬浮物、尺度突变（巨型日常物）与奇异投影",
            "光线清晰锐利（常呈午后长影），营造冷静、诡谲又诗意的潜意识剧场",
            "不靠混乱涂抹，而靠清晰逻辑悖论制造震撼"
        ],
        "production_use_cases": ["AI 概念大片、创意广告、深度科技/心理学/播客主视觉", "强记忆点书籍封面与品牌奇想海报"],
        "ai_invocation": {
            "prompt": "Classic Surrealist visual aesthetic in the spirit of René Magritte, hyper-clear crisp painterly realism depicting an impossible poetic juxtaposition (floating everyday objects, paradoxical scale shifts, doorways opening to endless skies), vast empty horizon with long sharp afternoon shadows, calm cerulean sky and warm stone tones, uncanny dreamlike stillness.",
            "negative_guardrails": "禁止把画面画成杂乱无章的迷幻涂鸦、禁止低清模糊失焦（超现实依赖清晰写实制造反差）。",
            "parameters": {"mechanism": "写实细节 × 物理/尺度悖论并置", "space": "开阔空旷地平线 + 锐利长影", "mood": "冷静、诡谲、诗意"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-vaporwave", "reason": "都常出现悬浮雕像、空旷网格或超现实拼贴元素", "focus": "超现实主义以写实绘画质感与诗意逻辑悖论为核心；蒸汽波以 90s 低保真数字粉青色、Windows 窗口与消费怀旧拼贴为核心。"}
            ],
            "evolves_from": [],
            "influences": ["va-style-vaporwave"],
            "pairs_with": ["va-comp-negative-space", "va-light-hard-harsh", "va-comp-framing"]
        }
    },
    {
        "id": "va-style-pop-art",
        "name": "波普艺术网点漫画",
        "en_name": "Pop Art",
        "aliases": ["Pop Art", "波普风", "本戴网点波普"],
        "branch": "modern-art",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "借用大众消费品、连环漫画粗黑线、本戴网点（Ben-Day Dots）与高饱和三原色平涂打造的强冲击波普视觉。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "warm", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "标志性规则大号本戴圆点（Ben-Day Dots）填充明暗与背景",
            "粗重纯黑漫画轮廓线包裹高饱和柠檬黄、正红、青蓝与洋红平涂色块",
            "常采用四宫格异色重复（安迪·沃霍尔式）或漫画拟声爆炸框构图",
            "直白、喧闹、反精英主义的大众传播瞬间抓力"
        ],
        "production_use_cases": ["消费品牌促销主视觉、潮流海报、播客/短视频强吸睛封面", "年轻化社群活动与表情/贴纸视觉系统"],
        "ai_invocation": {
            "prompt": "1960s American Pop Art graphic style inspired by Roy Lichtenstein and Andy Warhol, bold thick black comic ink outlines, visible oversized Ben-Day halftone dot screens, flat high-saturation primary yellow (#FFE01B), cherry red (#E62429), cyan blue (#00A8E8), and crisp white highlights, high-contrast commercial screenprint punch.",
            "negative_guardrails": "禁止柔和莫兰迪灰调、禁止精细写实光影渐变、禁止极简大面积空寂留白。",
            "parameters": {"halftone": "大号可见 Ben-Day 圆点阵", "stroke": "3–4px 纯黑漫画轮廓线", "palette": "#FFE01B / #E62429 / #00A8E8 / #111111"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-memphis-postmodern", "reason": "同样高饱和、粗黑描边且带有波普趣味", "focus": "波普艺术以漫画粗黑线、Ben-Day 网点与大众消费/人像为核心；孟菲斯以 80s 漂浮抽象几何、锯齿波浪与斑点装饰拼贴为核心。"},
                {"target_id": "va-style-risograph-editorial", "reason": "都使用网点与有限高饱和印刷色", "focus": "波普艺术线条粗黑锐利、饱和度极高、带商业漫画张力；孔版印刷边缘柔和错位、无粗黑漫画框、带独立书展手作温度。"}
            ],
            "evolves_from": [],
            "influences": ["va-style-memphis-postmodern"],
            "pairs_with": ["va-palette-bauhaus-primary", "va-tech-screenprint", "va-type-condensed-poster"]
        }
    },
    # Eastern Aesthetics (4 new; japanese-ma retained)
    {
        "id": "va-style-chinese-ink",
        "name": "中国水墨美学",
        "en_name": "Chinese Ink Wash Aesthetics",
        "aliases": ["Shuimohua", "写意水墨风", "国风山水意境"],
        "branch": "eastern-aesthetics",
        "taxonomy_basis": "historical_consensus",
        "taxonomy_note": "本条目聚焦中国水墨的整体美学语法（留白造境、墨分五色、散点透视与诗书画印）；具体笔墨渲染媒介见「08 图像表现技法 → 水墨晕染技法」。",
        "asset_status": "pending_raster",
        "summary": "以「计白当黑」的虚实留白、焦浓重淡清「墨分五色」、散点透视与朱红印章落款构成的东方写意视觉体系。",
        "facets": {"contrast": "high", "density": "sparse", "temperature": "neutral", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "大面积生宣留白化为云雾、水面或虚空，以无胜有（计白当黑）",
            "墨色呈现焦、浓、重、淡、清五层自然过渡，辅以飞白干笔与湿润泼墨",
            "采用高远/深远/平远散点透视，不受西方单一灭点束缚",
            "克制的题跋书法与朱砂印章形成画面的视觉收口与节奏平衡"
        ],
        "production_use_cases": ["文化品牌、茶/香/出版物封面、国风游戏概念场景与纪录片片头", "追求东方意境与呼吸感的高端主视觉"],
        "ai_invocation": {
            "prompt": "Traditional Chinese ink wash painting aesthetic (Shuimohua), vast unpainted raw xuan paper negative space suggesting mist and distance, five tonal gradations of sumi ink from dry scorched black strokes to watery pale gray washes, multi-point scattered perspective, tiny vermilion red seal stamp anchor, poetic Song-dynasty restraint.",
            "negative_guardrails": "禁止塞满高饱和艳俗色彩、禁止西方焦点透视硬投影、禁止塑料光泽特效。",
            "parameters": {"ink_tones": "焦/浓/重/淡/清五阶墨色", "whitespace": "50%–75% 宣纸虚空留白", "accent": "极小面积朱砂印章"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-gongbi-aesthetic", "reason": "同属中国传统绘画两大核心美学体系", "focus": "水墨写意重笔意挥洒、墨韵晕染与大留白；工笔重彩重极细铁线勾勒、层层矿彩罩染与精密写实细节。"},
                {"target_id": "va-style-japanese-ma", "reason": "都源自东亚留白美学，常被混为一谈", "focus": "中国水墨强调笔墨气韵、飞白浓淡与山水意境；日式留白极简偏当代平面克制、低对比几何/器物与静寂结构。"}
            ],
            "evolves_from": [],
            "influences": ["va-style-japanese-ma"],
            "pairs_with": ["va-tech-ink-wash", "va-comp-negative-space", "va-type-cjk-vertical"]
        }
    },
    {
        "id": "va-style-gongbi-aesthetic",
        "name": "工笔重彩美学",
        "en_name": "Chinese Gongbi Fine-Line",
        "aliases": ["Gongbi", "工笔画风", "宋代院体工笔"],
        "branch": "eastern-aesthetics",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "以极细匀称的毛笔墨线勾勒轮廓，在熟绢/熟宣上经多次矿物颜料分染罩染形成的典雅精微东方装饰美学。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "细腻精准的「十八描」中锋匀线勾勒花鸟、衣纹与器物细节",
            "色彩来自天然矿石与植物（石青、石绿、朱砂、藤黄、蛤粉），通透层叠不厚重",
            "熟绢仿古暖金底色（#E6D9BE）带来温润宫廷典藏气息",
            "强调平面装饰韵律而非西方明暗投影，细节极度工整雅致"
        ],
        "production_use_cases": ["国潮精品包装、节气海报、文博衍生品与精致花鸟/人物插画", "典雅高质感东方品牌主视觉"],
        "ai_invocation": {
            "prompt": "Classical Song-dynasty Chinese Gongbi fine-line painting aesthetic on warm aged silk (#E6D9BE), razor-delicate uniform ink contour linework, translucent layered mineral pigment washes (azurite blue, malachite green, cinnabar red, ochre gold), flat refined decorative shading without harsh Western cast shadows, exquisite botanical and textile precision.",
            "negative_guardrails": "禁止粗犷写意泼墨、禁止西方厚涂油画笔触、禁止刺眼荧光现代配色。",
            "parameters": {"ground": "熟绢/仿古暖黄底色 (#E6D9BE)", "line": "极细匀称中锋墨线勾勒", "pigments": "石青 / 石绿 / 朱砂 / 藤黄透明分染"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-chinese-ink", "reason": "同为中国传统绘画主干美学", "focus": "工笔重彩线细工整、敷彩典雅华丽；水墨写意笔墨奔放、以墨代色、大片留白。"},
                {"target_id": "va-style-dunhuang", "reason": "同属中国传统矿物重彩体系", "focus": "工笔偏宋代文人/院体清雅精微；敦煌壁画偏盛唐西域华丽、浓烈铁线、飞天飘带与岁月底斑驳质感。"}
            ],
            "evolves_from": [],
            "influences": [],
            "pairs_with": ["va-palette-editorial-paper", "va-type-cjk-songti", "va-mat-archival-paper"]
        }
    },
    {
        "id": "va-style-dunhuang",
        "name": "敦煌壁画美学",
        "en_name": "Dunhuang Mural Aesthetics",
        "aliases": ["Dunhuang Art", "莫高窟壁画风", "丝路矿物重彩"],
        "branch": "eastern-aesthetics",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "融合中原线描与西域凹凸晕染，以青金石蓝、石绿、土红、金箔与风化泥壁斑驳肌理铸就的瑰丽丝路壁画美学。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "高辨识丝路矿物色组：青金石蓝、孔雀石绿、铁锈土红、赭黄与局部氧化金箔",
            "流畅飞扬的飘带、藻井几何纹样、莲花宝相花与祥云构图",
            "粗糙麦草泥墙基底伴随自然氧化斑驳与岁月剥落肌理",
            "构图饱满华丽、兼具神圣宗教庄严与动态飞舞气韵"
        ],
        "production_use_cases": ["文博/丝路主题大展、国风游戏美术设定、节庆礼盒与大型视觉海报", "宏大华丽的东方史诗视觉叙事"],
        "ai_invocation": {
            "prompt": "Tang-dynasty Dunhuang Mogao Caves mural aesthetic, weathered earthen plaster wall texture with subtle aged mineral patina, rich mineral pigments of lapis lazuli blue, malachite green, iron-oxide terracotta red, ochre, and tarnished gold leaf, flowing rhythmic ribbons, lotus caisson motifs, expressive iron-wire brushwork, sumptuous Silk Road grandeur.",
            "negative_guardrails": "禁止现代光滑塑料质感、禁止日漫大眼二次元比例、禁止冷白极简空底。",
            "parameters": {"palette": "青金石蓝 / 石绿 / 土红 / 赭黄 / 氧化金", "surface": "风化泥壁斑驳哑光底", "motifs": "飘带、藻井、宝相花、祥云"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-gongbi-aesthetic", "reason": "同用天然矿物颜料与传统线描", "focus": "敦煌壁画热烈饱满、带风化泥壁斑驳与西域飞动感；工笔清雅克制、落在细腻丝绢之上。"}
            ],
            "evolves_from": [],
            "influences": [],
            "pairs_with": ["va-palette-jewel-tones", "va-comp-s-curve", "va-mat-metallic-foil"]
        }
    },
    {
        "id": "va-style-ukiyo-e",
        "name": "浮世绘木刻美学",
        "en_name": "Ukiyo-e Woodblock",
        "aliases": ["Ukiyo-e", "浮世绘风", "江户木版画美学"],
        "branch": "eastern-aesthetics",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "以均匀墨线勾边、无投影纯平色块、木版擦印渐变（Bokashi）与戏剧性近景裁切构图著称的江户木刻版画美学。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "清晰黑色墨线勾勒轮廓，人物与景物呈高度平面化装饰色块，无西方体积阴影",
            "标志性普鲁士蓝（贝罗蓝）、靛蓝、朱红、鹅黄与暖米纸底",
            "天空或水面采用木版手工擦印渐变（Bokashi），并隐约透出木纹肌理",
            "大胆非对称近景大裁切（前景巨浪/树枝压框）配竖排题签方框"
        ],
        "production_use_cases": ["餐饮/清酒/潮牌插画、音乐专辑封面与故事海报", "强平面节奏感的复古东方主题设计"],
        "ai_invocation": {
            "prompt": "Edo-period Japanese Ukiyo-e woodblock print aesthetic (Hokusai / Hiroshige), crisp black key-block outlines, flat unshaded decorative color planes in Prussian blue, indigo, vermilion, and warm ochre on textured mulberry paper, subtle hand-wiped bokashi sky gradient, dramatic asymmetric foreground cropping, vertical cartouche title box.",
            "negative_guardrails": "禁止 3D 写实光影与透视景深模糊、禁止现代赛博发光特效。",
            "parameters": {"palette": "普鲁士蓝 / 靛青 / 朱红 / 暖米纸", "gradient": "木版手工擦印 Bokashi 渐变", "composition": "近景大裁切 + 竖排题签"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-art-nouveau", "reason": "浮世绘深刻影响了新艺术运动，二者都重平面线描装饰", "focus": "浮世绘是江户木刻套印、普鲁士蓝与大胆留白裁切；新艺术运动是欧洲鞭梢藤蔓曲线、彩色玻璃感与女性花草边框。"}
            ],
            "evolves_from": [],
            "influences": ["va-style-art-nouveau", "va-style-impressionism"],
            "pairs_with": ["va-tech-woodcut-linocut", "va-comp-framing", "va-mat-archival-paper"]
        }
    },
    # Graphic Design (2 new: Art Nouveau, Constructivism; 6 retained)
    {
        "id": "va-style-art-nouveau",
        "name": "新艺术运动曲线装饰",
        "en_name": "Art Nouveau",
        "aliases": ["Art Nouveau", "穆夏风格", "新艺术海报风"],
        "branch": "graphic-design",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "以自然界植物藤蔓启发的「鞭梢曲线（Whiplash Curve）」、拱形光环边框、柔和复古石版画色阶打造的 1890–1910 优雅装饰海报风格。",
        "facets": {"contrast": "medium", "density": "dense", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "流动修长的 S 形「鞭梢曲线」（藤蔓、鸢尾花、飘逸发丝与绸带）贯穿画面",
            "标志性圆形/拱形马赛克光环背景框住核心主体",
            "主轮廓线粗重流畅、内部细节线纤细（典型穆夏石版画分级线宽）",
            "柔和复古橄榄绿、暖金、蜜桃粉与深褐石版印刷配色"
        ],
        "production_use_cases": ["精品茶饮/香氛/文创包装、艺术展览与剧院海报、塔罗/书封设计", "优雅复古且辨识度极高的装饰插画"],
        "ai_invocation": {
            "prompt": "1900s Art Nouveau lithograph poster style inspired by Alphonse Mucha, flowing organic whiplash curves of botanical vines and lilies, ornate circular halo and arched decorative border framing the subject, varied-weight crisp ink outlines (bold outer contour, delicate inner lines), muted vintage palette of olive sage, antique gold, dusty rose, and warm cream.",
            "negative_guardrails": "禁止装饰艺术（Art Deco）式的硬朗直线尖角和放射金字塔、禁止现代极简无装饰留白。",
            "parameters": {"curve": "自然植物 S 形鞭梢曲线 + 拱形光环", "line_hierarchy": "外粗内细石版画双级墨线", "palette": "橄榄绿 / 复古金 / 藕粉 / 暖米白"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-art-deco", "reason": "名称仅一字之差且年代紧邻，是设计史最高频易混对", "focus": "新艺术运动是 1900 年代有机植物藤蔓曲线、柔和暖粉绿；装饰艺术是 1920 年代硬朗直线折角、阶梯放射纹与黑金奢华。"},
                {"target_id": "va-style-rococo", "reason": "都崇尚自然卷草曲线与优雅装饰", "focus": "新艺术运动是平面石版画粗轮廓线与植物对称拱框；洛可可是 18 世纪油画笔触、粉彩高光与宫廷蓬松感。"},
                {"target_id": "va-style-ukiyo-e", "reason": "新艺术运动直接吸收了浮世绘平面线描语法", "focus": "新艺术运动以对称拱门花环与欧洲藤蔓线条为核心；浮世绘以江户木刻套印与非对称近景裁切为核心。"}
            ],
            "evolves_from": ["va-style-rococo", "va-style-ukiyo-e"],
            "influences": ["va-style-art-deco"],
            "pairs_with": ["va-form-curve-wave", "va-comp-framing", "va-palette-botanical-sage"]
        }
    },
    {
        "id": "va-style-constructivism",
        "name": "构成主义先锋海报",
        "en_name": "Russian Constructivism",
        "aliases": ["Constructivism", "苏联构成主义", "罗德琴科先锋风"],
        "branch": "graphic-design",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "以锐利斜向红黑楔形、强烈放射光束、高对比黑白剪影与宣言式粗大无衬线斜排字打造的 1920s 工业先锋宣传美学。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "warm", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "严格锁定三色：工业革命红 (#D62828)、深黑 (#141414) 与泛黄旧报纸米白 (#EFE6D5)",
            "强硬的 30°–45° 对角线楔形、箭头与放射扇面直指焦点",
            "高对比黑白照片拼贴（Photomontage）或剪影与厚重全大写无衬线大字强力碰撞",
            "极具动员力、宣言感与硬核工业力量"
        ],
        "production_use_cases": ["重磅观点文章/播客封面、音乐现场/设计节海报、科技发布会宣言页", "极高远距离抓力的红黑复古视觉"],
        "ai_invocation": {
            "prompt": "1920s Soviet Constructivist graphic poster style inspired by Alexander Rodchenko and El Lissitzky, aggressive diagonal red wedges (#D62828) and sharp black geometric beams (#141414) on aged newsprint cream (#EFE6D5), radiating angular megaphone rays, high-contrast black-and-white halftone silhouette cutout, bold compressed all-caps slanted grotesque typography, stark propaganda punch.",
            "negative_guardrails": "禁止柔和渐变、禁止粉嫩马卡龙色、禁止圆润可爱卡通造型。",
            "parameters": {"palette": "革命红 #D62828 / 纯黑 #141414 / 报纸米 #EFE6D5", "angle": "强对角线楔形与放射扇面", "typography": "粗黑全大写斜置无衬线"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-bauhaus-geometric", "reason": "同为 1920s 前卫几何现代主义", "focus": "构成主义偏向锐利红黑楔形、强烈斜向动员感与黑白剪影；包豪斯偏向红黄蓝三原色均衡构成与教学实验感。"},
                {"target_id": "va-style-cubism", "reason": "构成主义脱胎于立体主义与未来主义的几何解构", "focus": "构成主义服务于工业海报与强力视觉口号，纯抽象几何主导；立体主义聚焦画布上具象物体的多视角棱面拆解。"}
            ],
            "evolves_from": ["va-style-cubism"],
            "influences": ["va-style-bauhaus-geometric", "va-style-swiss-international"],
            "pairs_with": ["va-comp-diagonal-tension", "va-comp-radial-burst", "va-type-condensed-poster"]
        }
    },
    # Contemporary Digital (3 new: Y2K, Cyberpunk, Vaporwave; 3 retained)
    {
        "id": "va-style-y2k-chrome",
        "name": "Y2K 千禧金属未来",
        "en_name": "Y2K Cyber-Metallic",
        "aliases": ["Y2K Aesthetic", "千禧年未来主义", "液态银铬风"],
        "branch": "contemporary-digital",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "以液态银铬反光、冰蓝与电光粉渐变、椭圆轨道环、星芒图标与粗圆未来字打造的 1998–2004 千禧科技乐观美学。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "cool", "geometry": "mixed", "finish": "luminous"},
        "distinguishing_features": [
            "液态流动银铬金属（Liquid Chrome）与透明气泡光泽质感",
            "标志性装饰符号：倾斜椭圆行星轨道环、锐角四角星芒（Sparkle）、微缩科技条码与像素十字",
            "冷银白、冰川蓝 (#60A5FA)、电光紫粉 (#F472B6) 与酸绿点缀",
            "传递千禧年前后对互联网与太空时代的乐观炫酷想象"
        ],
        "production_use_cases": ["潮牌/电子音乐/播客封面、年轻化数码产品专题页与潮流徽章", "高辨识度千禧复古数字界面与海报"],
        "ai_invocation": {
            "prompt": "Late-1990s Y2K Cyber-Metallic graphic aesthetic, glossy liquid chrome 3D blobs and metallic silver typography, tilted elliptical orbital rings, sharp four-point chrome sparkles, translucent icy blue (#60A5FA) and electric magenta (#F472B6) iridescent gradients over cool silver-white grid, micro technical barcodes, optimistic millennium futurism.",
            "negative_guardrails": "禁止做旧纸张或泥土大地色、禁止暗黑压抑赛博废土脏污感。",
            "parameters": {"finish": "液态银铬镜面 + 彩虹偏光渐变", "motifs": "倾斜椭圆轨道环 + 四角星芒 + 微缩条码", "palette": "银灰 / 冰蓝 / 电光粉 / 酸绿点缀"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-cyberpunk", "reason": "同属科技未来主义数字美学", "focus": "Y2K 明亮乐观、银白冰蓝液态铬光泽、时尚轻盈；赛博朋克阴郁暗夜、雨夜霓虹、高科技低生活反乌托邦。"},
                {"target_id": "va-style-vaporwave", "reason": "同属 90s/00s 复古数字文化", "focus": "Y2K 聚焦 2000 年前后的液态金属、轨道星芒与前卫酷感；蒸汽波聚焦 90s 柔和粉青、希腊雕像与旧电脑窗口怀旧。"}
            ],
            "evolves_from": [],
            "influences": [],
            "pairs_with": ["va-mat-mirror-chrome", "va-form-fluid-metaball", "va-palette-cyber-acid"]
        }
    },
    {
        "id": "va-style-cyberpunk",
        "name": "赛博朋克霓虹暗夜",
        "en_name": "Cyberpunk",
        "aliases": ["Cyberpunk Noir", "赛博朋克风", "高科技低生活"],
        "branch": "contemporary-digital",
        "taxonomy_basis": "industry_convention",
        "asset_status": "pending_raster",
        "summary": "以潮湿雨夜高密都市、高饱和霓虹青/洋红/琥珀反光、密集全息招牌与暗沉工业机械细节构建的反乌托邦科幻视觉。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "cool", "geometry": "mixed", "finish": "luminous"},
        "distinguishing_features": [
            "永远处于潮湿夜晚或烟雾笼罩的深蓝黑环境，湿润地面强烈反射霓虹色光",
            "高饱和青蓝 (#00F0FF) 与洋红 (#FF007F) 形成双色体积光与轮廓光",
            "高密度视觉堆叠：管线、全息广告牌、义体接口、旧建筑与尖端科技并存",
            "核心气质是「高科技、低生活」（High Tech, Low Life）的粗粝电影沉浸感"
        ],
        "production_use_cases": ["科幻游戏/小说概念图、硬核技术大会暗黑主视觉与影视分镜", "高信息密度暗色未来主题视觉"],
        "ai_invocation": {
            "prompt": "Gritty Cyberpunk cinematic visual aesthetic, rain-slicked dark megacity atmosphere reflecting intense neon cyan (#00F0FF) and magenta (#FF007F) holographic signage, dense layered industrial cables and worn urban surfaces, misty volumetric light shafts, moody high-contrast dual-gel lighting, High-Tech Low-Life realism.",
            "negative_guardrails": "禁止干净整齐的 80s 矢量落日网格（那是 Synthwave）、禁止白天明亮干净的苹果风极简空间。",
            "parameters": {"atmosphere": "雨夜湿地反光 + 烟雾体积光", "lighting": "青/洋红双色霓虹硬光与轮廓光", "density": "极高环境与机械细节密度"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-synthwave-grid", "reason": "都用暗紫底 + 青/洋红霓虹，是 AI 绘图最高频混淆对", "focus": "赛博朋克是潮湿写实、高密脏旧反乌托邦都市电影感；合成波是干净抽象的 80s 透视激光网格、横纹落日与矢量复古未来。"},
                {"target_id": "va-style-y2k-chrome", "reason": "同属千禧前后科幻数字美学", "focus": "赛博朋克暗黑潮湿反乌托邦；Y2K 明亮银白乐观液态金属。"}
            ],
            "evolves_from": [],
            "influences": [],
            "pairs_with": ["va-light-dual-multicolor", "va-light-volumetric-godrays", "va-palette-cyber-acid"]
        }
    },
    {
        "id": "va-style-vaporwave",
        "name": "蒸汽波复古拼贴",
        "en_name": "Vaporwave",
        "aliases": ["Vaporwave", "蒸汽波美学", "90s 怀旧数字拼贴"],
        "branch": "contemporary-digital",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "以柔和粉青/薰衣草紫渐变、古希腊石膏雕像、棕榈树剪影、棋盘格透视与 Windows 95 灰色窗口拼贴构成的 1990s 梦幻消费怀旧美学。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "cool", "geometry": "mixed", "finish": "luminous"},
        "distinguishing_features": [
            "标志性柔和粉彩霓虹：薄荷青 (#67E8F9)、泡泡糖粉 (#F9A8D4) 与薰衣草紫 (#C4B5FD)",
            "经典文化符号超现实混搭：古典石膏半身像、棕榈树、黑白棋盘格与旧式灰色对话框",
            "常配全角拉宽英文字母（ＡＥＳＴＨＥＴＩＣ）或日文片假名装饰",
            "整体节奏慵懒、梦幻、略带 VHS 录像带扫描线怀旧感"
        ],
        "production_use_cases": ["Lo-Fi 音乐/播客封面、独立文化活动海报与复古网页彩蛋", "梦幻怀旧情绪的主题视觉"],
        "ai_invocation": {
            "prompt": "1990s Vaporwave aesthetic collage, dreamy pastel gradient sky from bubblegum pink (#F9A8D4) to mint cyan (#67E8F9) and lavender (#C4B5FD), classical Greek marble bust silhouette juxtaposed with checkerboard perspective floor, palm tree silhouette, and classic gray Windows 95 dialog window frame, subtle CRT scanlines, spaced full-width typography.",
            "negative_guardrails": "禁止阴暗硬核的赛博朋克雨夜脏污、禁止浓黑高对比合成波暗紫（蒸汽波更粉嫩明亮慵懒）。",
            "parameters": {"palette": "薄荷青 #67E8F9 / 泡泡粉 #F9A8D4 / 薰衣草 #C4B5FD", "symbols": "石膏像 + 棋盘格 + 旧窗口 + 棕榈剪影", "vibe": "慵懒梦幻 90s 数字怀旧"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-synthwave-grid", "reason": "中文常把蒸汽波和合成波混为一谈", "focus": "蒸汽波偏浅粉青/紫的 90s 梦幻拼贴（雕像+Win95窗口+棋盘格）；合成波偏深黑紫底、高对比橙粉落日与 80s 激光速度网格。"},
                {"target_id": "va-style-surrealism", "reason": "都使用跨时空异质物体并置", "focus": "蒸汽波依托 90s 低保真数字消费文化符号；超现实主义依托写实油画质感与潜意识诗意悖论。"},
                {"target_id": "va-style-y2k-chrome", "reason": "同属互联网早期复古风格", "focus": "蒸汽波慵懒粉彩、雕像拼贴；Y2K 锐利银铬液态金属与太空星芒。"}
            ],
            "evolves_from": ["va-style-surrealism"],
            "influences": [],
            "pairs_with": ["va-palette-macaron-pastel", "va-tech-mixed-collage", "va-type-mono-technical"]
        }
    },
    # Illustration Aesthetics (3 new; isometric & pixel retained)
    {
        "id": "va-style-editorial-illustration",
        "name": "现代编辑概念插画",
        "en_name": "Modern Editorial Illustration",
        "aliases": ["Editorial Illustration", "纽约客/专栏插画", "概念扁平颗粒插画"],
        "branch": "illustration-aesthetics",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "以简洁隐喻构图、无描边大色块配合柔和颗粒阴影（Grain Shading）与克制 3–4 色组打造的当代深度媒体专栏插画风格。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "warm", "geometry": "mixed", "finish": "tactile"},
        "distinguishing_features": [
            "核心在于「用简单视觉隐喻讲清抽象议题」（如放大镜、阶梯、天平、门窗）",
            "无黑色硬轮廓，靠色块明度对比与柔和喷枪颗粒（Noise Grain）塑造轻体积感",
            "克制的 3–4 种协调高级色（如钴蓝、陶土橙、暖米白、深靛蓝）",
            "人物比例适度风格化拉长或几何简化，聪明利落不幼稚"
        ],
        "production_use_cases": ["深度文章配图、SaaS 官网博客头图、研究报告章节插图与播客封面", "将抽象商业/科技概念可视化为一眼看懂的视觉隐喻"],
        "ai_invocation": {
            "prompt": "Contemporary Editorial Illustration style (New York Times / The New Yorker digital feature), clever conceptual visual metaphor with simplified geometric-organic shapes, no harsh black outlines, subtle textured riso/airbrush grain shading for gentle depth, disciplined 4-color palette (deep navy #1E293B, terracotta #E06D4A, warm mustard #EAB308, off-white #F8F5EE), smart modern clarity.",
            "negative_guardrails": "禁止俗套的「企业孟菲斯大蓝人（Corporate Alegria）」僵硬肢体、禁止写实 3D 光泽渲染。",
            "parameters": {"shading": "无硬黑描边 + 轻颗粒渐变阴影", "palette_limit": "严格 3–4 色协调组", "focus": "单一核心概念隐喻"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-picture-book", "reason": "同属当代叙事型插画大类", "focus": "编辑插画服务成人深度阅读，造型洗练抽象、重概念隐喻；儿童绘本重手绘童趣笔触、温暖故事场景与可爱角色亲和力。"},
                {"target_id": "va-style-midcentury-modern", "reason": "都采用无描边简化色块与暖哑光颗粒", "focus": "现代编辑插画造型更当代抽象、服务当下科技/社科概念隐喻；中世纪现代带有鲜明 1950s 原子星芒与复古生活造型符号。"}
            ],
            "evolves_from": ["va-style-midcentury-modern"],
            "influences": [],
            "pairs_with": ["va-tech-flat-vector", "va-palette-terracotta-earth", "va-comp-rule-of-thirds"]
        }
    },
    {
        "id": "va-style-picture-book",
        "name": "儿童绘本手作插画",
        "en_name": "Children's Picture Book",
        "aliases": ["Picture Book Illustration", "童书绘本风", "彩铅水粉童趣插画"],
        "branch": "illustration-aesthetics",
        "taxonomy_basis": "industry_convention",
        "asset_status": "pending_raster",
        "summary": "以柔和圆润造型、可见水粉/彩铅手绘笔触、温暖童话光感与富有故事细节的亲切场景构成的绘本插画美学。",
        "facets": {"contrast": "low", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "角色与物体轮廓柔和圆润、略带可爱头身比夸张，无锋利冰冷直角",
            "融合水粉平涂、彩铅绒毛线条与水彩纸纹理的真实手作触感",
            "色彩明快温暖但不过度荧光刺眼，光线如午后阳光般柔和包裹",
            "画面富含可供细看的生活小细节（小动物、植物、窗台、星光）"
        ],
        "production_use_cases": ["儿童教育/语言启蒙应用、绘本故事页、温馨节日卡片与亲子品牌视觉", "降低认知焦虑、营造安全陪伴感的交互界面插图"],
        "ai_invocation": {
            "prompt": "Warm handmade Children's Picture Book illustration style, soft gouache and colored pencil textures on toothy watercolor paper, charming rounded silhouettes with gentle whimsical proportions, cozy storybook lighting, inviting warm palette of honey yellow, sage green, soft coral, and sky blue, tender narrative details.",
            "negative_guardrails": "禁止冰冷硬边矢量渐变、禁止过度成熟的成人写实解剖比例、禁止暗黑恐怖阴影。",
            "parameters": {"medium_feel": "水粉 + 彩铅 + 粗纹纸手作感", "shapes": "圆润亲和、去尖锐直角", "mood": "温暖安全的故事叙述感"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-editorial-illustration", "reason": "同属叙事插画", "focus": "儿童绘本温暖具象、手作彩铅水粉质感强；编辑插画洗练理性、以成人概念隐喻为主。"},
                {"target_id": "va-style-scientific-illustration", "reason": "二者都常描绘动植物与自然世界", "focus": "儿童绘本主动拟人化与可爱变形；科学博物插画严格忠于客观解剖结构与真实比例。"}
            ],
            "evolves_from": [],
            "influences": [],
            "pairs_with": ["va-tech-gouache-acrylic", "va-type-humanist-warm", "va-mat-archival-paper"]
        }
    },
    {
        "id": "va-style-scientific-illustration",
        "name": "科学博物图鉴插画",
        "en_name": "Scientific & Botanical Illustration",
        "aliases": ["Natural History Plate", "博物手绘风", "科学解剖图版"],
        "branch": "illustration-aesthetics",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "pending_raster",
        "summary": "以客观精准的形态解剖细节、干净纯白/米黄图版底色、精细点画排线与编号拉丁文标注构成的 18–19 世纪自然史图鉴美学。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "剥离杂乱环境背景，主体孤立悬置在干净的典藏米白图版中央",
            "极度忠于真实解剖结构、叶脉/羽翼/机械剖面比例精准，常附局部放大剖视图",
            "精细针管笔点画排线（Stippling/Hatching）叠透明水彩淡染",
            "配细线引出标号（Fig. 1, Fig. 2）与优雅斜体衬线学名标注"
        ],
        "production_use_cases": ["科普/百科/自然教育产品、咖啡/茶/植物品牌包装、硬件结构拆解图鉴", "建立专业权威与博物馆典藏信任感的图版设计"],
        "ai_invocation": {
            "prompt": "19th-century Natural History Scientific Botanical Illustration plate, meticulously accurate anatomical rendering of the subject isolated on clean warm cream archival paper (#F7F3E8), fine ink cross-hatching and stippling layered with delicate translucent watercolor washes, neat numbered callout lines (Fig. 1, Fig. 2) and crisp italic serif taxonomy labels, zero background clutter.",
            "negative_guardrails": "禁止随意夸张变形、禁止重影背景风景、禁止粗犷抽象笔触。",
            "parameters": {"background": "纯净典藏纸白，零环境背景干扰", "technique": "精细线描点画 + 透明水彩淡染", "annotations": "细引线 + Fig. 编号 + 斜体衬线标注"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-picture-book", "reason": "同样常描绘自然植物、动物与器物", "focus": "科学博物插画追求绝对客观精准与图版编号秩序；儿童绘本追求情感温暖与童趣夸张变形。"},
                {"target_id": "va-style-isometric-technical", "reason": "同属高度精确的信息图解插画", "focus": "科学博物插画采用手绘点画/水彩表现有机自然对象；等距技术矢量采用 30° 几何矢量表现现代工程与数字系统。"}
            ],
            "evolves_from": [],
            "influences": [],
            "pairs_with": ["va-tech-stippling-pointillism", "va-tech-watercolor", "va-type-editorial-serif"]
        }
    },
    # Photographic Visual (3 new)
    {
        "id": "va-style-film-analog",
        "name": "35mm 胶片摄影视觉",
        "en_name": "35mm Analog Film Aesthetic",
        "aliases": ["Analog Film Look", "柯达/富士胶片风", "复古银盐胶片"],
        "branch": "photographic-visual",
        "taxonomy_basis": "industry_convention",
        "asset_status": "pending_raster",
        "summary": "以有机银盐颗粒、柔和滚落的高光（Highlight Rolloff）、微微抬起的暗部黑位与胶片标志性暖黄/青绿偏色构成的经典模拟影像质感。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "暗部不压死为纯黑，呈轻微发灰或微绿/微暖的胶片暗部层次（Lifted Blacks）",
            "高光过渡极其平滑自然，强光边缘偶现柔和红晕（Halation）",
            "全画面覆盖均匀有机银盐颗粒，消除现代数码锐化过度的「塑料感」",
            "色彩呈现温和怀旧偏移（如柯达 Portra 暖肤色或富士青绿暗部）"
        ],
        "production_use_cases": ["生活方式/旅行/人物品牌摄影指导、独立杂志与播客视觉", "为 AI 生图消除「一眼假塑料数码味」"],
        "ai_invocation": {
            "prompt": "Authentic 35mm analog film photograph shot on Kodak Portra 400, natural organic silver-halide film grain, gentle smooth highlight roll-off with subtle warm halation, slightly lifted matte blacks, warm skin tones paired with muted emerald-teal shadows, candid natural daylight, zero over-sharpened digital HDR look.",
            "negative_guardrails": "禁止 HDR 过度锐化、禁止死黑死白高反差数码修图、禁止虚假霓虹磨皮。",
            "parameters": {"stock_ref": "Kodak Portra 400 / Fuji Superia 色彩曲线", "blacks": "暗部微抬（Matte Lifted Blacks）", "grain": "有机细密 35mm 银盐颗粒"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-bw-documentary", "reason": "同属传统胶片纪实影像传统", "focus": "35mm 胶片视觉保留温和怀旧彩色偏色与柔和反差；黑白纪实彻底抽离色彩、以硬朗反差和几何光影直指主体。"},
                {"target_id": "va-style-cinematic-teal-orange", "reason": "同为高质感摄影/影像视觉语言", "focus": "胶片视觉自然日常、低干预、带颗粒温度；电影感青橙叙事经过精密调色与宽银幕布光控制，戏剧化更强。"}
            ],
            "evolves_from": [],
            "influences": ["va-style-cinematic-teal-orange"],
            "pairs_with": ["va-mat-film-grain", "va-light-soft-diffused", "va-tech-photographic-capture"]
        }
    },
    {
        "id": "va-style-bw-documentary",
        "name": "黑白纪实摄影视觉",
        "en_name": "B&W Documentary Photography",
        "aliases": ["Monochrome Street", "玛格南黑白纪实", "高反差黑白摄影"],
        "branch": "photographic-visual",
        "taxonomy_basis": "industry_convention",
        "asset_status": "pending_raster",
        "summary": "彻底剥离色彩干扰，以丰富黑白灰阶、果断硬影构图与真实「决定性瞬间」抓拍直击人物情绪与空间结构的纪实影像美学。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "neutral", "geometry": "mixed", "finish": "tactile"},
        "distinguishing_features": [
            "纯黑白单色系统，依赖丰富中间灰阶与扎实深黑锚定画面重量",
            "用自然硬光投射出的建筑几何阴影分割空间、引导视线",
            "抓拍真实自然动态与面部微表情，拒绝摆拍糖水滤镜",
            "粗粝 400/1600 ISO 黑白银盐颗粒增强现场真实与历史厚重感"
        ],
        "production_use_cases": ["人物深度访谈专题、新闻/纪实画册、建筑空间与极简品牌故事", "需要极强真实感、力量感与时间沉淀的视觉表达"],
        "ai_invocation": {
            "prompt": "Classic Magnum-style black and white documentary photograph shot on Kodak Tri-X 400, rich tonal silver-gelatin contrast from deep obsidian blacks to crisp luminous highlights, bold natural architectural shadows framing a candid human moment, authentic 35mm monochrome grain, raw unposed truth.",
            "negative_guardrails": "禁止平淡发灰的低对比伪黑白、禁止过度磨皮的商业棚拍摆拍感。",
            "parameters": {"stock_ref": "Kodak Tri-X 400 / Ilford HP5", "contrast": "高反差银盐黑白灰阶", "framing": "自然硬影 + 纪实抓拍"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-film-analog", "reason": "同源于 35mm 胶片摄影文化", "focus": "黑白纪实剥离色彩直击光影与瞬间力量；彩色胶片靠温和色偏传递日常氛围与怀旧温度。"}
            ],
            "evolves_from": [],
            "influences": [],
            "pairs_with": ["va-palette-achromatic-mono", "va-light-hard-harsh", "va-mat-film-grain"]
        }
    },
    {
        "id": "va-style-cinematic-teal-orange",
        "name": "电影感宽银幕叙事",
        "en_name": "Cinematic Anamorphic Look",
        "aliases": ["Cinematic Film Look", "青橙电影感", "2.39:1 电影视觉"],
        "branch": "photographic-visual",
        "taxonomy_basis": "industry_convention",
        "asset_status": "pending_raster",
        "summary": "以 2.39:1 宽银幕画幅、冷青暗部与暖琥珀高光（Teal & Orange）互补调色、浅景深散景与层次化大气光影构建的叙事影像美学。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "cool", "geometry": "mixed", "finish": "luminous"},
        "distinguishing_features": [
            "标志性冷暖互补调色：环境暗部偏深青蓝，主体受光与实用光源（台灯/街灯）呈暖琥珀橙",
            "宽银幕变形镜头质感（2.39:1 比例、椭圆形柔和散景、克制水平光斑）",
            "明确的前景虚化框景 + 主体精准合焦 + 远景空气透视三层空间",
            "每一帧都像正在发生的电影关键镜头，自带强烈故事悬念"
        ],
        "production_use_cases": ["视频封面与预告片分镜、品牌大片主视觉、AI 叙事短片关键帧", "快速赋予静态画面强戏剧空间与叙事张力"],
        "ai_invocation": {
            "prompt": "Cinematic widescreen 2.39:1 film still shot on 35mm anamorphic lens, controlled teal-and-orange color grading (deep cool teal shadows contrasting warm amber practical key light on subject), shallow depth of field with gentle foreground framing blur, subtle atmospheric haze catching directional rim light, narrative movie frame composition.",
            "negative_guardrails": "禁止把整张图粗暴染成脏绿和荧光橘（调色须保留自然肤色与暗部层次）、禁止扁平无景深证件照构图。",
            "parameters": {"aspect": "2.39:1 宽银幕电影画幅", "grading": "冷青暗部 + 暖琥珀主光互补调色", "depth": "前中后三层浅景深 + 大气薄雾"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-style-film-analog", "reason": "同为追求胶片质感的摄影美学", "focus": "电影感强调宽银幕构图、精密冷暖互补调色与戏剧布光；日常胶片风更松弛自然、低戏剧干预。"}
            ],
            "evolves_from": ["va-style-film-analog"],
            "influences": [],
            "pairs_with": ["va-palette-warm-cool-contrast", "va-light-backlight-rim", "va-comp-layering-perspective"]
        }
    }
]

NEW_PALETTES = [
    {
        "id": "va-palette-monochromatic",
        "name": "单色系明度阶梯",
        "en_name": "Monochromatic Scale",
        "aliases": ["Monochromatic", "同色相明度渐变", "单色钴蓝系"],
        "branch": "color-harmony",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "锁定单一色相（如钴蓝 218°），仅通过明度与饱和度的 5 级阶梯拉开主次层次，零色相冲突且极度统一。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "cool", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "全盘严格共享同一色相角（Hue 固定），绝不引入第二色相干扰",
            "靠浅底（96% 亮度）、中面（88%）、辅色（55%）与深字（14%）建立清晰层级",
            "天然具备高度专业统一感，适合数据看板与极简品牌系统",
            "配色容错率最高，任何两色相邻都不会产生色相打架"
        ],
        "production_use_cases": ["单一主题数据看板、金融/科技品牌系统、极简专题报告", "需要快速零失误建立克制统一视觉的场景"],
        "ai_invocation": {
            "prompt": "Apply a Monochromatic Cobalt Blue color system locked to Hue 218°: pale ice canvas #F1F5FB (RGB 241,245,251 · 62%), soft mist surface #DCE7F7 (RGB 220,231,247 · 18%), deep navy ink #0F1E38 (RGB 15,30,56 · 12%), vivid cobalt primary accent #2563EB (RGB 37,99,235 · 8%). Zero competing hues; build hierarchy purely through lightness steps.",
            "negative_guardrails": "禁止混入暖橙、紫红等其他色相，否则将破坏单色阶梯的纯粹统一感。",
            "parameters": {
                "harmony_rule": "单色相固定（H=218°），靠 5 阶明度分层",
                "hex_rgb": "#F1F5FB (241,245,251) | #DCE7F7 (220,231,247) | #0F1E38 (15,30,56) | #2563EB (37,99,235)",
                "ratio_60_30_10": "浅底 62% / 浅面 18% / 深字 12% / 钴蓝主强调 8%"
            }
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-palette-analogous", "reason": "同属高度和谐低冲突的色轮关系", "focus": "单色系只用 1 个色相靠明暗变化；类似色跨越色轮相邻 30°–60°（如蓝→青→绿），色彩更丰富有自然过渡。"},
                {"target_id": "va-palette-complementary", "reason": "色轮关系光谱的两个极端", "focus": "单色系极度克制统一；互补色横跨 180° 对立色相制造强烈视觉撞击。"}
            ],
            "pairs_with": ["va-style-isometric-technical", "va-type-grotesk-swiss", "va-comp-swiss-modular-grid"]
        }
    },
    {
        "id": "va-palette-analogous",
        "name": "类似色自然和谐",
        "en_name": "Analogous Harmony",
        "aliases": ["Analogous Colors", "邻近色配色", "青绿蓝和谐系"],
        "branch": "color-harmony",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "选取色轮上相邻 30°–60° 的三支邻近色相（深海蓝、孔雀青、翡翠绿）配浅净底色，兼具色彩丰富度与天然顺滑过渡。",
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "cool", "geometry": "organic", "finish": "flat"},
        "distinguishing_features": [
            "色相在色轮上连续相邻（如 160° 绿 → 190° 青 → 215° 蓝），视觉过渡如自然界山海般流畅",
            "明确选定 1 支为主色、另外 2 支为邻近辅色，避免三色均分显得平庸",
            "比单色系更具生命力和信息区分度，又远比互补色温和耐看",
            "特别适合多层级图表、自然品牌与舒缓交互产品"
        ],
        "production_use_cases": ["生态/健康/海洋与科技产品 UI、渐变背景与多系列柔和图表", "既想要多色层次又不想太刺眼的演示文稿"],
        "ai_invocation": {
            "prompt": "Apply an Analogous Harmony palette spanning adjacent blue-teal-emerald hues (160°–215°): crisp pale sea-mist canvas #F2F8F7 (RGB 242,248,247 · 62%), deep ocean ink #102A36 (RGB 16,42,54 · 14%), primary teal #0D7A7E (RGB 13,122,126 · 14%), neighboring cobalt #235FA4 (RGB 35,95,164 · 5%) and emerald #2A9D7C (RGB 42,157,124 · 5%).",
            "negative_guardrails": "禁止突然插入 180° 对立高饱和暖红破坏邻近和谐，禁止三色面积完全相等。",
            "parameters": {
                "harmony_rule": "色轮相邻 30°–60°（蓝→青→绿）",
                "hex_rgb": "#F2F8F7 (242,248,247) | #102A36 (16,42,54) | #0D7A7E (13,122,126) | #235FA4 (35,95,164) | #2A9D7C (42,157,124)",
                "ratio_60_30_10": "浅底 62% / 深字 14% / 主青 14% / 邻近蓝绿 10%"
            }
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-palette-monochromatic", "reason": "同为低冲突和谐色系", "focus": "类似色包含相邻多色相渐变层次；单色系严格锁定单一色相。"},
                {"target_id": "va-palette-split-complementary", "reason": "都使用 3 个色相且比直接互补更平衡", "focus": "类似色三色全部挤在色轮同一侧（全冷或全暖）；分裂互补跨到对立侧引入冷暖张力。"}
            ],
            "pairs_with": ["va-style-impressionism", "va-comp-s-curve", "va-mat-frosted-glass"]
        }
    },
    {
        "id": "va-palette-complementary",
        "name": "互补色强对比",
        "en_name": "Complementary Contrast",
        "aliases": ["Complementary", "对立互补配色", "钴蓝亮橙撞色"],
        "branch": "color-harmony",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "取色轮 180° 正对的两支互补色（如深钴蓝 #1D4ED8 与炽热橙 #EA580C），以一大一小面积配比制造最强视觉聚焦与活力。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "neutral", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "180° 对立色相同时激发冷暖与色相双重对比，视线瞬间锁定焦点",
            "黄金法则：绝不 50:50 对半平分（会引发边缘视觉震颤），必须 75:25 或 85:15 主次悬殊",
            "以大面积中性浅白或深灰缓冲两支互补色，避免画面刺眼廉价",
            "高转化 CTA 按钮、运动品牌与强对比海报的经典引擎"
        ],
        "production_use_cases": ["高点击率海报与视频封面、落地页强转化 CTA、双阵营对比图", "需要一眼分清「背景/基调」与「唯一行动点」的界面"],
        "ai_invocation": {
            "prompt": "Apply a Complementary Contrast palette (180° opposite blue and orange) with strict asymmetric area balance: clean neutral canvas #F8F9FA (RGB 248,249,250 · 60%), deep royal cobalt primary #1D4ED8 (RGB 29,78,216 · 24%), dark slate ink #111827 (RGB 17,24,39 · 8%), and high-energy burnt orange complementary accent #EA580C (RGB 234,88,12 · 8%). Never split blue and orange 50/50.",
            "negative_guardrails": "禁止将互补两色 1:1 等面积直接贴边相撞（会产生刺眼色边震颤），禁止再加入第三高饱和色。",
            "parameters": {
                "harmony_rule": "色轮 180° 正对互补（蓝 × 橙）+ 不等面积主次控制",
                "hex_rgb": "#F8F9FA (248,249,250) | #1D4ED8 (29,78,216) | #111827 (17,24,39) | #EA580C (234,88,12)",
                "ratio_60_30_10": "中性底 60% / 主蓝 24% / 深字 8% / 互补橙焦点 8%"
            }
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-palette-monochromatic", "reason": "色轮对比度光谱两端", "focus": "互补色靠 180° 强色相撞击抓眼球；单色系靠单一色相明暗维持沉静统一。"},
                {"target_id": "va-palette-split-complementary", "reason": "同属对立对比系配色法则", "focus": "互补色是 1 对 1 正面硬碰硬，冲击力最强；分裂互补把对立色拆成左右两支邻近色，张力更柔和优雅、更易驾驭。"}
            ],
            "pairs_with": ["va-style-post-impressionism", "va-comp-diagonal-tension", "va-type-condensed-poster"]
        }
    },
    {
        "id": "va-palette-split-complementary",
        "name": "分裂互补平衡色",
        "en_name": "Split-Complementary",
        "aliases": ["Split Complementary", "Y字分裂互补", "高级对比三色"],
        "branch": "color-harmony",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "以一支主色（深靛蓝）搭配其互补色两侧相邻的两支暖色（琥珀黄与珊瑚红），兼得强烈对比张力与成熟设计平衡感。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "neutral", "geometry": "mixed", "finish": "flat"},
        "distinguishing_features": [
            "呈 Y 字形色轮结构：1 支沉稳主色 + 2 支对立侧的邻近暖色",
            "保留了互补色的高辨识度，同时彻底消除了正互补的生硬刺眼感",
            "天然具备「主结构 + 主强调 + 次提示」三层语义映射能力",
            "插画师与资深 UI 设计师最常用的高阶三色公式"
        ],
        "production_use_cases": ["概念编辑插画、多状态 SaaS 界面、品牌主视觉与活动专题页", "既要鲜明对比又要避免俗气撞色的场景"],
        "ai_invocation": {
            "prompt": "Apply a Split-Complementary Y-triad palette: warm ivory canvas #FAF8F5 (RGB 250,248,245 · 60%), deep indigo primary #1E3A5F (RGB 30,58,95 · 24%), split-complement amber gold #E09F3E (RGB 224,159,62 · 10%), and coral terracotta secondary accent #D95D39 (RGB 217,93,57 · 6%). High contrast without harsh clashing.",
            "negative_guardrails": "禁止三个彩色都拉到 100% 荧光饱和度，保持深靛主色沉稳压阵。",
            "parameters": {
                "harmony_rule": "Y 字分裂互补（主色 212° + 对立两侧 36° & 14°）",
                "hex_rgb": "#FAF8F5 (250,248,245) | #1E3A5F (30,58,95) | #E09F3E (224,159,62) | #D95D39 (217,93,57)",
                "ratio_60_30_10": "暖白底 60% / 深靛蓝 24% / 琥珀金 10% / 珊瑚红 6%"
            }
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-palette-complementary", "reason": "同为对立色相对比公式", "focus": "分裂互补将对立端拆为两支邻近色，层次更丰富细腻；直接互补是一对一硬撞击。"},
                {"target_id": "va-palette-analogous", "reason": "同为三色和谐结构", "focus": "分裂互补跨色轮对立端（含冷暖撞击）；类似色全在同一侧（柔和无冲突）。"}
            ],
            "pairs_with": ["va-style-editorial-illustration", "va-type-serif-sans-pair", "va-comp-rule-of-thirds"]
        }
    },
    {
        "id": "va-palette-tetradic",
        "name": "四角色矩形平衡",
        "en_name": "Tetradic Double-Complementary",
        "aliases": ["Tetradic Colors", "四色矩形配色", "双互补多类目色板"],
        "branch": "color-harmony",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "由两组互补色构成色轮矩形四色体系（深青、暖橙、靛紫、芥末黄），经严格一主三辅与中性白底控场，专为多维分类与丰富场景设计。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "neutral", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "包含 4 个彼此独立清晰可辨的色相，天然适配 4 类别数据与多角色系统",
            "必须指定 1 个主色占主导、其余 3 色作小面积标记，并配大面积纯净中性底",
            "统一 4 支彩色的明度与饱和度基线，避免画面变成杂乱彩虹",
            "信息密度高、充满结构活力与系统分类辨识度"
        ],
        "production_use_cases": ["多系列数据可视化图表、复杂系统架构图、多主题课程/图鉴标签", "需要 4 个明确语义色相并行展示的页面"],
        "ai_invocation": {
            "prompt": "Apply a disciplined Tetradic (Double-Complementary) 4-hue palette anchored on crisp neutral white #F9FAFB (RGB 249,250,251 · 60%): dominant deep teal #0F766E (RGB 15,118,110 · 16%), warm rust orange #D95D39 (RGB 217,93,57 · 9%), muted indigo violet #5B4B8A (RGB 91,75,138 · 8%), and ochre gold #D4A017 (RGB 212,160,23 · 7%). Keep saturation balanced so the four hues never clash.",
            "negative_guardrails": "禁止四色等面积平铺或拉满荧光纯度（必显凌乱刺眼）。",
            "parameters": {
                "harmony_rule": "双互补四色矩形（青/橙 + 紫/黄）",
                "hex_rgb": "#F9FAFB (249,250,251) | #0F766E (15,118,110) | #D95D39 (217,93,57) | #5B4B8A (91,75,138) | #D4A017 (212,160,23)",
                "ratio_60_30_10": "中性底 60% / 主深青 16% / 其余三类色 24%"
            }
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-palette-bauhaus-primary", "reason": "同为多色相高区分度几何色板", "focus": "四角色覆盖双互补 4 个色相适合多分类图表与系统；包豪斯三原严格锁定红黄蓝 3 支原色并带强烈现代主义海报印记。"}
            ],
            "pairs_with": ["va-comp-swiss-modular-grid", "va-type-mono-technical", "va-style-isometric-technical"]
        }
    },
    {
        "id": "va-palette-warm-cool-contrast",
        "name": "冷暖温度对比",
        "en_name": "Warm-Cool Thermal Contrast",
        "aliases": ["Teal & Orange", "冷暖对冲配色", "冰火叙事色板"],
        "branch": "color-harmony",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "以深邃冷青蓝占据背景空间、温暖琥珀橘红点亮核心主体，通过人类视觉对冷退暖进的本能感知瞬间拉开前后纵深。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "cool", "geometry": "mixed", "finish": "luminous"},
        "distinguishing_features": [
            "利用「冷色后退、暖色前进」的光学心理，无需复杂透视即产生强烈空间分离",
            "冷区采用深石油青 (#0E2A38 / #164E63)，暖区采用柔和琥珀橘 (#F59E0B / #EA580C)",
            "好莱坞电影调色、游戏概念图与高戏剧感海报最经久不衰的视觉公式",
            "比普通红蓝撞色更具电影质感与空间沉浸度"
        ],
        "production_use_cases": ["电影感海报、叙事型视频封面、游戏场景与科技产品大片", "需要让前景核心人物/产品从环境瞬间「跳出来」的设计"],
        "ai_invocation": {
            "prompt": "Apply a Warm-Cool Thermal Contrast palette: deep abyssal teal background #0C2330 (RGB 12,35,48 · 58%), cool slate-cyan midtone #1A4B5C (RGB 26,75,92 · 20%), crisp pale mist text #EDF5F7 (RGB 237,245,247 · 10%), and glowing warm amber-orange focal accents #F28C28 (RGB 242,140,40 · 12%). Cold recedes into depth while warm advances as hero focus.",
            "negative_guardrails": "禁止把冷暖两色都做成高明度粉彩（会失去电影级冷退暖进张力）。",
            "parameters": {
                "harmony_rule": "冷退暖进双温区空间分离",
                "hex_rgb": "#0C2330 (12,35,48) | #1A4B5C (26,75,92) | #EDF5F7 (237,245,247) | #F28C28 (242,140,40)",
                "ratio_60_30_10": "深青冷背景 78% / 亮白文字 10% / 暖琥珀前景 12%"
            }
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-palette-obsidian-amber", "reason": "同为深底配暖琥珀金的高质感暗色方案", "focus": "冷暖对比把暗部明确推向冷石油青蓝，制造强戏剧温差；黑曜石琥珀暗部保持中性炭黑，更偏沉稳硬件/奢华感。"}
            ],
            "pairs_with": ["va-style-cinematic-teal-orange", "va-light-dual-multicolor", "va-comp-layering-perspective"]
        }
    },
    {
        "id": "va-palette-achromatic-mono",
        "name": "黑白灰无彩色阶",
        "en_name": "Achromatic Monochrome",
        "aliases": ["Grayscale", "无彩色系", "极致黑白灰"],
        "branch": "tonal-attributes",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "完全去除所有色相（饱和度=0%），纯粹依靠纯黑、纯白与 5 阶中性灰的明度结构承载全部信息与质感。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "neutral", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "零色相干扰（S=0%），迫使观看者 100% 聚焦于构图、字体、比例与光影",
            "通过精确灰阶梯队（#FFFFFF / #F3F3F3 / #D4D4D4 / #666666 / #111111）建立清晰边界",
            "极度克制、永恒、去情绪化，自带美术馆与先锋建筑气质",
            "作为摄影/作品集画布时，绝不与作品本身色彩发生竞争"
        ],
        "production_use_cases": ["摄影/建筑/设计作品集、黑白纪实画册、极简工具与印刷手册", "需要绝对中立、不抢夺内容色彩的展示容器"],
        "ai_invocation": {
            "prompt": "Apply a pure Achromatic Monochrome grayscale system (0% saturation across all tokens): crisp paper white #FAFAFA (RGB 250,250,250 · 65%), light neutral surface #EAEAEA (RGB 234,234,234 · 15%), mid architectural gray #6B6B6B (RGB 107,107,107 · 8%), and deep ink black #111111 (RGB 17,17,17 · 12%). Zero chromatic accent.",
            "negative_guardrails": "禁止混入偏蓝灰或偏黄灰（保持 RGB 三通道等值中性），禁止偷偷塞入彩色按钮。",
            "parameters": {
                "harmony_rule": "纯无彩色阶（R=G=B，饱和度 0%）",
                "hex_rgb": "#FAFAFA (250,250,250) | #EAEAEA (234,234,234) | #6B6B6B (107,107,107) | #111111 (17,17,17)",
                "ratio_60_30_10": "纯白 65% / 浅灰面 15% / 中灰与深黑 20%"
            }
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-palette-swiss-vermilion", "reason": "同为极简黑白主导系统", "focus": "黑白灰彻底无彩色（零色相）；瑞士朱红保留一支高纯度朱红作为核心信号锚点。"}
            ],
            "pairs_with": ["va-style-bw-documentary", "va-style-op-art-kinetic", "va-form-geometric-pure"]
        }
    },
    {
        "id": "va-palette-morandi-muted",
        "name": "莫兰迪灰调色系",
        "en_name": "Morandi Muted Tones",
        "aliases": ["Morandi Palette", "高级灰低饱和", "灰粉灰绿静物色"],
        "branch": "curated-moods",
        "taxonomy_basis": "industry_convention",
        "taxonomy_note": "行业惯用称呼，源于意大利画家乔治·莫兰迪静物画中「所有色彩均掺入大量暖灰与白」的柔和低饱和调性。",
        "asset_status": "ready",
        "summary": "将粉、蓝、绿、赭等所有色相均匀掺入暖灰降饱和，形成极度舒缓、雅致且互不刺眼的低饱和静物色系。",
        "facets": {"contrast": "low", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "所有色相饱和度严格压在 12%–26% 之间，像隔着一层轻薄柔光暖灰滤镜",
            "灰藕粉 (#C7B1A8)、雾霾蓝 (#96A5B0)、灰橄榄 (#9FA696) 与燕麦底 (#F0ECE6) 和谐共存",
            "色彩边缘极其温和，营造宁静、沉思、去攻击性的室内与品牌氛围",
            "必须配深炭褐文字 (#3D3835) 保障可读性，避免整页发灰发闷"
        ],
        "production_use_cases": ["家居/香氛/服饰/美妆品牌、静物摄影调色与柔和叙事 PPT", "需要舒缓雅致、不喧哗的高质感界面"],
        "ai_invocation": {
            "prompt": "Apply a Morandi Muted Tones palette where every hue is softened with warm gray (saturation 12%–25%): oat stone canvas #F0ECE6 (RGB 240,236,230 · 58%), dusty rose clay #C7B1A8 (RGB 199,177,168 · 15%), misty slate blue #96A5B0 (RGB 150,165,176 · 12%), muted sage #9FA696 (RGB 159,166,150 · 7%), and deep warm charcoal ink #3D3835 (RGB 61,56,53 · 8%).",
            "negative_guardrails": "禁止把文字也做成浅灰（必须用深炭褐兜底对比度），禁止混入高纯度亮色。",
            "parameters": {
                "harmony_rule": "全色相统一掺入暖灰（S: 12%–25%）",
                "hex_rgb": "#F0ECE6 (240,236,230) | #C7B1A8 (199,177,168) | #96A5B0 (150,165,176) | #9FA696 (159,166,150) | #3D3835 (61,56,53)",
                "ratio_60_30_10": "燕麦底 58% / 灰粉灰蓝灰绿 34% / 深炭字 8%"
            }
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-palette-macaron-pastel", "reason": "同属柔和低侵略性多色组合，极易混淆", "focus": "莫兰迪掺的是「灰」（明度中等、沉静内敛）；马卡龙掺的是「纯白」（高明度、清甜明快有少女/甜品感）。"},
                {"target_id": "va-palette-botanical-sage", "reason": "都呈现低饱和柔和感", "focus": "莫兰迪涵盖粉/蓝/绿/褐多支灰调色相；鼠尾草植物系聚焦单一绿灰与奶油白的自然清润。"}
            ],
            "pairs_with": ["va-mat-matte-clay", "va-light-soft-diffused", "va-type-humanist-warm"]
        }
    },
    {
        "id": "va-palette-macaron-pastel",
        "name": "马卡龙粉彩色系",
        "en_name": "Macaron Pastel",
        "aliases": ["Pastel Tones", "马卡龙色", "甜品高明度粉彩"],
        "branch": "curated-moods",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "将清新色相混入大量纯白提亮至 80%–92% 高明度，形成轻盈、甜美、充满春日与糖果活力的马卡龙粉彩体系。",
        "facets": {"contrast": "low", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "flat"},
        "distinguishing_features": [
            "高明度（L: 80%–92%）配中等清新纯度：樱花粉、薄荷绿、鹅黄、淡丁香紫",
            "底色纯净奶白 (#FFFDF9)，视觉轻快明媚、毫无灰暗沉重感",
            "正文与交互按钮需用深莓紫或深炭蓝 (#2E294E) 压住对比度，避免发飘",
            "天生具备亲切、趣味、年轻与治愈情绪感染力"
        ],
        "production_use_cases": ["甜品/母婴/手账/轻社交应用、儿童启蒙工具与春日营销活动", "轻松愉悦的插画与蒸汽波/洛可可衍生视觉"],
        "ai_invocation": {
            "prompt": "Apply a Macaron Pastel high-lightness palette: pure milk-white canvas #FFFDF9 (RGB 255,253,249 · 56%), pastel blossom pink #FBCFE8 (RGB 251,207,232 · 13%), mint sherbet #B8F2E6 (RGB 184,242,230 · 11%), buttercream yellow #FEF08A (RGB 254,240,138 · 10%), and deep plum-indigo ink #2E294E (RGB 46,41,78 · 10%) for crisp text legibility.",
            "negative_guardrails": "禁止使用白色文字叠加在马卡龙浅色块上（对比度严重不达标），禁止掺灰变脏。",
            "parameters": {
                "harmony_rule": "全色相混白提亮（L: 80%–92%）+ 深紫蓝字锚定",
                "hex_rgb": "#FFFDF9 (255,253,249) | #FBCFE8 (251,207,232) | #B8F2E6 (184,242,230) | #FEF08A (254,240,138) | #2E294E (46,41,78)",
                "ratio_60_30_10": "奶白底 56% / 粉彩三色 34% / 深莓紫字 10%"
            }
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-palette-morandi-muted", "reason": "同属浅柔和多色盘", "focus": "马卡龙靠掺白提亮、清甜明快；莫兰迪靠掺灰降纯、沉静内敛。"}
            ],
            "pairs_with": ["va-style-rococo", "va-style-vaporwave", "va-style-picture-book"]
        }
    },
    {
        "id": "va-palette-jewel-tones",
        "name": "宝石浓郁深彩",
        "en_name": "Rich Jewel Tones",
        "aliases": ["Jewel Tones", "祖母绿蓝宝深彩", "浓郁古典宝石色"],
        "branch": "curated-moods",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "源自祖母绿、蓝宝石、红宝石与鎏金的低明度高醇度深彩体系，浓郁华贵、自带博物馆丝绒与盛唐重彩气场。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "warm", "geometry": "organic", "finish": "luminous"},
        "distinguishing_features": [
            "深沉而饱和的矿石/宝石色：祖母绿 (#0F5132)、皇家蓝宝 (#1B3B6F)、石榴红 (#8B1E3F)",
            "以暖香槟金 (#D4AF37) 与象牙白 (#F6F1E7) 点亮细节并承担可读文字",
            "色彩醇厚有深度，绝不轻浮刺眼，传递高溢价、典藏与仪式感",
            "既可用于深底奢华界面，也可在暖纸底上充当重彩主色"
        ],
        "production_use_cases": ["高端珠宝/酒饮/剧院与颁奖礼视觉、敦煌/装饰艺术主题页面", "高辨识度的文化典藏与重磅发布会主视觉"],
        "ai_invocation": {
            "prompt": "Apply a Rich Jewel Tones luxury palette: deep emerald velvet background #0D2B24 (RGB 13,43,36 · 58%), sapphire blue surface #1B3B6F (RGB 27,59,111 · 18%), ruby garnet accent #8B1E3F (RGB 139,30,63 · 10%), burnished gold highlights #D4AF37 (RGB 212,175,55 · 6%), and warm ivory ink #F6F1E7 (RGB 246,241,231 · 8%).",
            "negative_guardrails": "禁止混入荧光亮色或惨白灰底，否则立刻破坏宝石醇厚度。",
            "parameters": {
                "harmony_rule": "低明度高醇度宝石三色 + 暖金象牙提亮",
                "hex_rgb": "#0D2B24 (13,43,36) | #1B3B6F (27,59,111) | #8B1E3F (139,30,63) | #D4AF37 (212,175,55) | #F6F1E7 (246,241,231)",
                "ratio_60_30_10": "深祖母绿 58% / 蓝宝与红宝 28% / 鎏金与象牙 14%"
            }
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-palette-obsidian-amber", "reason": "同属深底高端奢华色系", "focus": "宝石色系同时调度绿/蓝/红浓郁彩度，华丽丰盈；黑曜石琥珀几乎纯黑底配单一暖金，极度冷静克制。"}
            ],
            "pairs_with": ["va-style-art-deco", "va-style-dunhuang", "va-mat-metallic-foil"]
        }
    }
]

NEW_TYPOGRAPHY = [
    {
        "id": "va-type-script-handwritten",
        "name": "手写与笔刷字系",
        "en_name": "Expressive Script & Handwritten",
        "aliases": ["Handwritten Script", "手写体排版", "斜体笔刷签名风"],
        "branch": "western-type-families",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "以连笔斜体或自然手写笔触作为情绪主标或批注点缀，搭配克制无衬线正文，传递私人温度、手作感与个性签名魅力。",
        "facets": {"contrast": "medium", "density": "sparse", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "连笔流动感与轻重提按笔触带来强烈的「人手书写」亲近度",
            "严格限定仅用于短标题、签名、批注箭标，正文必须回退至清晰无衬线/衬线体",
            "避免全大写排版（手写体全大写几乎不可读）",
            "系统回退说明：优先调用本地 Snell Roundhand / Bradley Hand / cursive 合法系统字族"
        ],
        "production_use_cases": ["独立品牌故事、邀请函、个人笔记/手账批注、轻生活方式海报", "在理性版面中注入一笔鲜活手作情绪"],
        "ai_invocation": {
            "prompt": "Use an Expressive Script & Handwritten accent typography system: flowing calligraphic or organic pen script (Snell Roundhand / Caveat / Bradley Hand style) reserved strictly for short 2–5 word headlines, handwritten margin annotations, or signatures (32–44px, mixed case never all-caps), anchored by crisp clean sans-serif body text (15px, line-height 1.65).",
            "negative_guardrails": "严禁把手写体用于长段落正文或全大写标题，否则可读性彻底崩塌。",
            "parameters": {"font_stack": "'Snell Roundhand', 'Bradley Hand', 'Segoe Script', cursive", "usage_rule": "仅限短主标/签名/批注，禁止长正文与全大写", "fallback_check": "若系统无连笔字族需显式引入开源手写字体（如 Caveat）以防退化为普通斜体"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-type-mono-technical", "reason": "分别代表「极致手作感性」与「极致机械理性」两极", "focus": "手写字系连笔有机、富个人温度；等宽技术字系等距机械、精准客观。"}
            ],
            "pairs_with": ["va-style-picture-book", "va-mat-archival-paper", "va-palette-terracotta-earth"]
        }
    },
    {
        "id": "va-type-cjk-songti",
        "name": "中文宋体典籍体系",
        "en_name": "CJK Songti / Ming Editorial",
        "aliases": ["宋体排版", "思源宋体", "明体出版字系"],
        "branch": "cjk-typography",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "以横细竖粗、撇捺带三角衬线饰角的宋体（明体）为核心，打造兼具中国雕版书卷气与现代深度出版权威感的中文阅读体系。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "横细竖粗的鲜明笔画反差与收笔三角饰角，赋予汉字极强的文雅与印刷精密度",
            "标题宜用中粗宋体（600–700）并略收字距，正文 16–18px 配 1.8 宽行高防止细横线发虚",
            "搭配标点挤压与段首呼吸留白，中文长文阅读极度耐看",
            "系统字体栈：Songti SC / STSong / Noto Serif SC / SimSun（低分屏注意防细笔画发虚）"
        ],
        "production_use_cases": ["中文深度长文、书籍电子版、文化专栏、研究报告封面与茶/器物品牌", "需要书卷气与文化信任感的中文数字出版物"],
        "ai_invocation": {
            "prompt": "Use a CJK Songti (Ming) editorial typography system: refined high-contrast Songti serif ('Songti SC', 'Noto Serif SC', 'STSong', serif), bold 600 display titles (34–42px, letter-spacing 0.02em), generous Chinese body reading scale (16–17px, line-height 1.85, max-width 36–42 CJK characters per line) on warm paper ground #F6F3EC.",
            "negative_guardrails": "禁止在 12px 以下小字号使用高反差细宋体（屏幕像素不足会导致横画断裂发虚）。",
            "parameters": {"font_stack": "'Songti SC', 'Noto Serif SC', 'STSong', serif", "line_length": "每行 35–42 个汉字，行高 1.8–1.85", "fallback_check": "Windows 退回 SimSun 时字形偏旧，生产环境推荐加载开源思源宋体 (Noto Serif SC)"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-type-cjk-heiti", "reason": "中文现代排版最核心的二元选择（宋体 vs 黑体）", "focus": "宋体横细竖粗有饰角、偏典雅人文与长文出版；黑体笔画等粗无饰角、偏现代屏显 UI 与信息效率。"},
                {"target_id": "va-type-cjk-kaiti-calligraphy", "reason": "同属具文化底蕴的中文传统书体", "focus": "宋体源于雕版印刷、结构工整端庄适合作正文；楷体书法保留毛笔手写倾斜与笔意，更适合引文、标题与题跋。"}
            ],
            "pairs_with": ["va-palette-editorial-paper", "va-style-gongbi-aesthetic", "va-mat-archival-paper"]
        }
    },
    {
        "id": "va-type-cjk-heiti",
        "name": "中文黑体现代体系",
        "en_name": "CJK Heiti / Gothic Modern",
        "aliases": ["黑体排版", "苹方/思源黑体", "现代屏显中文"],
        "branch": "cjk-typography",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "以笔画粗细均匀、去饰角、字面饱满的现代无衬线黑体为核心，在各类屏幕尺寸与信息密度下均保持极高清晰度与现代秩序。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "neutral", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "横竖笔画等粗、无衬线尖角，即使在 11–13px 极小屏幕标签下也锐利不糊",
            "依靠多字重梯队（Heavy 800 / Semibold 600 / Regular 400）精准拉开信息层级",
            "中宫适中、字面方正，天然契合现代网格、卡片与移动端界面",
            "系统字体栈：PingFang SC / Noto Sans SC / Microsoft YaHei（零额外加载成本）"
        ],
        "production_use_cases": ["现代 Web/App 界面、科技发布会 PPT、数据看板与高效率工具文档", "全平台高可读性中文主流视觉系统"],
        "ai_invocation": {
            "prompt": "Use a modern CJK Heiti sans-serif typography system ('PingFang SC', 'Noto Sans SC', 'Microsoft YaHei', sans-serif): crisp weight hierarchy (700–800 bold titles with tight tracking -0.02em, 500 subheadings, 400 clean body at 15px / line-height 1.65), tabular numerals, zero ornamental strokes, sharp screen legibility.",
            "negative_guardrails": "禁止全篇单一字重加相同字号平铺（黑体缺乏笔画反差，必须靠字重和字号级差制造层次）。",
            "parameters": {"font_stack": "'PingFang SC', 'Noto Sans SC', 'Hiragino Sans GB', sans-serif", "weights": "标题 700–800 / 副标 600 / 正文 400", "fallback_check": "全平台原生黑体一致度高，退化风险最低"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-type-cjk-songti", "reason": "中文排版最核心的两种基础字族", "focus": "黑体等粗锐利、偏现代屏显与界面效率；宋体横细竖粗、偏典雅人文与书刊阅读。"}
            ],
            "pairs_with": ["va-style-swiss-international", "va-palette-nordic-mist", "va-comp-swiss-modular-grid"]
        }
    },
    {
        "id": "va-type-cjk-kaiti-calligraphy",
        "name": "中文楷体与传统书法",
        "en_name": "CJK Kaiti & Calligraphic",
        "aliases": ["楷体/仿宋/书法", "文人引文字系", "东方笔意标题"],
        "branch": "cjk-typography",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "保留毛笔起收提按与楷书/行楷笔意的传统书体体系，用于古诗词、引文、节气海报与东方品牌标题，自带温润文人风骨。",
        "facets": {"contrast": "medium", "density": "sparse", "temperature": "warm", "geometry": "organic", "finish": "tactile"},
        "distinguishing_features": [
            "横画微斜上扬、撇捺舒展有毛笔提按顿挫，鲜活而不呆板",
            "楷体适合短引文、批注与诗歌；行楷/书法大字适合做视觉主图形",
            "需配充裕字距（0.06–0.12em）与大留白宣纸底色，忌挤在狭小 UI 按钮里",
            "系统字体栈：Kaiti SC / STKaiti / FangSong / KaiTi（注意跨平台字重偏轻）"
        ],
        "production_use_cases": ["东方茶饮/国风品牌主视觉、节气海报、书籍扉页题词与引文区块", "在现代版面中点出传统人文气韵"],
        "ai_invocation": {
            "prompt": "Use a CJK Kaiti & Calligraphic typography system ('Kaiti SC', 'STKaiti', 'KaiTi', serif): expressive brush-inflected Kaiti characters with generous tracking (0.08em–0.15em) for poetic headlines, epigraphs, and pull-quotes over generous warm paper whitespace, paired with subtle vermilion seal mark and clean Songti or Heiti metadata.",
            "negative_guardrails": "禁止把楷体/仿宋用于密集数据表格、代码区或小号 UI 控件。",
            "parameters": {"font_stack": "'Kaiti SC', 'STKaiti', 'KaiTi', serif", "tracking": "标题 +0.08em ~ +0.15em 舒展呼吸", "fallback_check": "Linux/部分安卓设备无内置楷体时易退回黑体，线上发布须内嵌子集化开源楷体"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-type-cjk-songti", "reason": "同具中国古典书卷气", "focus": "楷体带明显毛笔手写倾角与笔意，适合诗意标题/引文；宋体工整印刷化，适合大段严肃正文。"}
            ],
            "pairs_with": ["va-style-chinese-ink", "va-type-cjk-vertical", "va-comp-negative-space"]
        }
    },
    {
        "id": "va-type-cjk-vertical",
        "name": "中文传统竖排版式",
        "en_name": "Vertical CJK Typesetting",
        "aliases": ["竖排排版", "writing-mode: vertical-rl", "东亚传统纵排"],
        "branch": "cjk-typography",
        "taxonomy_basis": "historical_consensus",
        "asset_status": "ready",
        "summary": "沿用东亚传统从上到下、自右向左（vertical-rl）的纵向阅读流，配合细竖栏线与宽行距，瞬间赋予页面典藏书册与静谧东亚仪式感。",
        "facets": {"contrast": "medium", "density": "sparse", "temperature": "warm", "geometry": "geometric", "finish": "tactile"},
        "distinguishing_features": [
            "CSS 原生 `writing-mode: vertical-rl` 实现真实纵排文本流（自右向左换列）",
            "纵列之间留足 1.9–2.2 倍列距，常配 1px 细竖界格线（乌丝栏）",
            "英文/数字短词通过 `text-combine-upright` 竖中横排或保持直立清晰",
            "与大留白和朱砂小印章天然共生，一眼区别于所有常规横排网页"
        ],
        "production_use_cases": ["东方文化展陈专题、诗歌/散文精选页、海报主标与书籍封面", "高辨识度东亚美学官网 Hero 区域"],
        "ai_invocation": {
            "prompt": "Use a traditional East Asian Vertical CJK Typesetting layout: CSS writing-mode: vertical-rl reading top-to-bottom and right-to-left, Songti or Kaiti display column (24–30px, letter-spacing 0.14em), generous column spacing (line-height 2.0), hairline vertical column rules, anchored by generous negative space and tiny vermilion seal stamp.",
            "negative_guardrails": "禁止在包含大量英文 URL、代码或复杂表单的功能页强行竖排，仅用于文化/标题/诗文区块。",
            "parameters": {"css": "writing-mode: vertical-rl; text-orientation: mixed;", "spacing": "字距 0.12em / 列距 2.0", "direction": "自上而下，自右向左"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-type-magazine-spread", "reason": "分别代表东方传统纵排与西方现代多栏横排的经典版式", "focus": "竖排版式纵向流动、静谧克制、适合短诗与文化海报；杂志多栏横向分栏、节奏明快、适合长篇现代图文报道。"}
            ],
            "pairs_with": ["va-style-japanese-ma", "va-style-chinese-ink", "va-type-cjk-kaiti-calligraphy"]
        }
    },
    {
        "id": "va-type-magazine-spread",
        "name": "杂志多栏编辑版式",
        "en_name": "Editorial Magazine Multi-Column",
        "aliases": ["Magazine Layout", "杂志跨页排版", "多栏图文编排"],
        "branch": "layout-architectures",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "融合通栏导语、2–3 栏等宽正文、首字下沉（Drop Cap）、跨栏拉出引文（Pull Quote）与细线栏眉的经典纸媒杂志编排结构。",
        "facets": {"contrast": "high", "density": "balanced", "temperature": "warm", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "顶栏配细线栏眉（栏目名 + 期号 + 页码），立刻建立出版物秩序",
            "多栏窄行宽（2–3 栏）加快视线扫读节奏，配首字下沉引导阅读起点",
            "独立大号引文块（Pull Quote）打破长文单调，制造视觉停顿点",
            "图文跨栏穿插，信息丰盈却井然有序"
        ],
        "production_use_cases": ["深度长文专题页、年度报告、HTML 编辑简报与品牌志", "将大段文字升级为有节奏感的杂志阅读体验"],
        "ai_invocation": {
            "prompt": "Use an Editorial Magazine Multi-Column layout: crisp running header rule with issue metadata, large asymmetric headline spanning columns, 2-to-3 column balanced body text with an oversized drop cap on paragraph one, bold pull-quote callout framed by top/bottom hairline rules, generous column gutters (24px).",
            "negative_guardrails": "禁止在移动端窄屏硬塞 3 栏（移动端必须响应式折叠为单栏）。",
            "parameters": {"columns": "桌面端 2–3 栏（gutter 24px），移动端折叠 1 栏", "anchors": "栏眉细线 + 首字下沉 + 拉出引文", "measure": "单栏 32–45ch 轻快扫读"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-type-cjk-vertical", "reason": "东西方两种截然不同的经典出版物版式", "focus": "杂志多栏以横向多栏与引文穿插提升信息节奏；传统竖排以纵向单流与留白营造静谧韵律。"},
                {"target_id": "va-type-generous-whitespace", "reason": "同属高级编辑风但信息密度相反", "focus": "杂志多栏信息丰盈、多区块协同；大留白版式极致克制、每屏只留核心一言。"}
            ],
            "pairs_with": ["va-type-editorial-serif", "va-palette-editorial-paper", "va-comp-swiss-modular-grid"]
        }
    },
    {
        "id": "va-type-dense-info",
        "name": "高密度信息规格版式",
        "en_name": "High-Density Spec & Index",
        "aliases": ["Dense Info Layout", "终端规格表版式", "彭博/目录高密排版"],
        "branch": "layout-architectures",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "以紧致字号（11–13px）、等宽对齐数值、1px 细格线与状态徽章在单屏内高效呈现海量结构化数据而不显凌乱。",
        "facets": {"contrast": "high", "density": "dense", "temperature": "cool", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "摒弃浪费空间的巨型圆角卡片和多余装饰，采用紧凑表格与键值矩阵",
            "所有数值强制等宽右对齐（tabular-nums），便于上下列瞬间比对",
            "用微弱 1px 网格线、小号全大写表头与高对比标签色区分字段状态",
            "单屏信息吞吐量极高，专为专业高频决策与技术检索而生"
        ],
        "production_use_cases": ["金融/运维监控终端、硬件参数规格单、API 文档与大型索引目录", "追求零废话、一眼扫完关键指标的专业工具"],
        "ai_invocation": {
            "prompt": "Use a High-Density Spec & Index layout: compact 11–13px typography with tabular-nums right-aligned metrics, crisp 1px hairline grid tables and key-value metadata strips, tiny uppercase micro-labels (10px), restrained status pills, minimal padding waste, Bloomberg/Linear-grade scannable precision.",
            "negative_guardrails": "禁止随意放大留白浪费首屏空间，禁止给密集表格加厚重阴影或花哨渐变。",
            "parameters": {"density": "紧致行高 1.35，单元格内距 6px 10px", "alignment": "文字左对齐 / 数值右对齐 + tabular-nums", "borders": "1px 细线替代厚重卡片阴影"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-type-generous-whitespace", "reason": "信息密度光谱的绝对两极", "focus": "高密度版式追求单屏最大信息吞吐与快速扫描；大留白版式追求极致减法与停顿聚焦。"}
            ],
            "pairs_with": ["va-type-mono-technical", "va-palette-nordic-mist", "va-comp-swiss-modular-grid"]
        }
    },
    {
        "id": "va-type-generous-whitespace",
        "name": "大留白宣言版式",
        "en_name": "Generous Whitespace Editorial",
        "aliases": ["Minimalist Whitespace Layout", "呼吸感极简版式", "画廊宣言排版"],
        "branch": "layout-architectures",
        "taxonomy_basis": "industry_convention",
        "asset_status": "ready",
        "summary": "主动让 65%–80% 页面保持纯净留白，仅在视觉黄金位置放置一句精炼宣言与极小索引注脚，以极致克制放大每一字的重量。",
        "facets": {"contrast": "low", "density": "sparse", "temperature": "warm", "geometry": "geometric", "finish": "flat"},
        "distinguishing_features": [
            "大幅外边距（padding >= 12%–18% 视口宽度），拒绝塞满屏幕四角",
            "每个视口只承载 1 个核心论点或 1 组图+句，杜绝侧边栏干扰",
            "字体克制优雅、行距舒展，空白本身承担视觉节奏与高端溢价感",
            "显著降低认知负荷，迫使读者完整读完核心短句"
        ],
        "production_use_cases": ["品牌理念页、发布会章节过渡页、个人作品集首屏与高客单价产品页", "希望用户慢下来真正记住一句话的场景"],
        "ai_invocation": {
            "prompt": "Use a Generous Whitespace Editorial layout: 70%+ uncluttered breathing margins around a single focal statement (28–36px refined serif or light sans, generous line-height 1.45), one crisp hairline rule, tiny muted index caption at bottom corner, zero sidebars or badge clutter.",
            "negative_guardrails": "禁止往空白区域硬塞装饰图标、悬浮角标或多余说明段落。",
            "parameters": {"whitespace": "65%–80% 纯净留白", "focal_limit": "单屏仅 1 句核心主张 + 1 处微注脚", "margins": "外边距 >= 12% 视口宽"}
        },
        "relations": {
            "contrasts_with": [
                {"target_id": "va-type-dense-info", "reason": "信息密度光谱两极", "focus": "大留白版式靠减法放大单句分量；高密度版式靠紧凑矩阵提升多维检索效率。"},
                {"target_id": "va-type-magazine-spread", "reason": "同属编辑排版家族", "focus": "大留白版式极少元素、单流聚焦；杂志多栏信息丰盈、多栏穿插。"}
            ],
            "pairs_with": ["va-comp-negative-space", "va-style-japanese-ma", "va-palette-editorial-paper"]
        }
    }
]

#!/usr/bin/env python3
"""
Visual Aesthetics Gallery v3.0 additions:
  1. +8 high-frequency canonical items across 4 thinner branches (136 -> 144 total, all 8 native SVG ready):
     - lighting/quality-atmosphere (+2): va-light-golden-hour, va-light-blue-hour
     - style/photographic-visual (+2): va-style-studio-product-macro, va-style-aerial-topdown
     - material/print-optical-grain (+2): va-mat-holographic-foil, va-mat-crt-chromatic
     - technique/digital-3d-photo (+2): va-tech-cel-shaded-anime, va-tech-isometric-diorama
  2. Symmetric contrast pairs raising every single item across all 144 entries to contrast degree >= 2.
  3. Cross-dimension pairs_with backlinks eliminating all 20 prior islands + backlinking all 8 new items (0/144 islands).
"""

VA_ITEMS_V3 = [
    # 1. lighting/quality-atmosphere (+2)
    {
        "id": "va-light-golden-hour",
        "name": "黄金时刻暖斜阳",
        "aliases": ["Golden Hour", "Magic Hour Warm Grazing Light"],
        "dimension": "lighting",
        "branch": "quality-atmosphere",
        "entity_type": "lighting_shadow",
        "asset_status": "ready",
        "taxonomy_basis": "industry_convention",
        "summary": "日出后或日落前 30 分钟的低角度暖金斜射自然光：色温 2800K–3500K、拉长柔和投影、逆光边缘泛起琥珀色轮廓光，赋予人物、建筑与风景电影级温暖叙事氛围。",
        "distinguishing_features": [
            "太阳高度角极低（<12°），形成长而柔和的斜向投影与温暖高光过渡，零顶光生硬黑眼圈",
            "暖琥珀主光（3000K）与天空浅冷青阴影自然形成微妙冷暖互补，画面自带胶片级通透感",
            "发丝、树叶与玻璃边缘产生柔和暖金轮廓光（Rim Flare），情绪治愈且极具商业亲和力",
        ],
        "production_use_cases": ["品牌生活方式广告、人像写真与旅行文旅主视觉", "建筑外观黄昏渲染与汽车/户外产品情感大片", "电影级暖调叙事封面与 AI 生图最常用自然光提示词"],
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "warm", "geometry": "organic", "finish": "luminous"},
        "ai_invocation": {
            "prompt": "Golden hour warm grazing sunlight: low-angle 3000K amber sun near the horizon casting long soft shadows, luminous golden rim light along silhouettes and edges, gentle warm atmospheric haze, natural filmic dynamic range, and subtle cool sky fill in shadow areas.",
            "negative_guardrails": "禁止把整张画面刷成廉价橘黄色滤镜导致肤色发脏；高光保持暖金而暗部保留自然中性冷灰层次。",
            "parameters": {"color_temp": "2800K–3500K warm amber", "sun_angle": "Low grazing (<12 deg)", "shadows": "Long, soft-edged"},
        },
        "pairs_with": ["va-style-film-analog", "va-palette-terracotta-earth", "va-comp-leading-lines"],
    },
    {
        "id": "va-light-blue-hour",
        "name": "蓝调时刻冷暮光",
        "aliases": ["Blue Hour", "Twilight Ambient Cool Light"],
        "dimension": "lighting",
        "branch": "quality-atmosphere",
        "entity_type": "lighting_shadow",
        "asset_status": "ready",
        "taxonomy_basis": "industry_convention",
        "summary": "日落后或日出前的短暂暮色漫射光（7000K–10000K）：天空呈深钴蓝与靛青色，与城市橱窗、路灯或室内 2700K 暖灯形成极具诗意与电影孤独感的冷暖双色平衡。",
        "distinguishing_features": [
            "无直射太阳硬影，整个环境浸润在均匀深邃的钴蓝/靛青漫射天光中，暗部仍有细腻层次",
            "天然放大室内暖窗、霓虹招牌与车灯的琥珀色点光源，构成经典蓝橙电影对比",
            "情绪沉静、克制、微带忧郁与高级感，适合夜景建筑、科技发布与都市电影感画面",
        ],
        "production_use_cases": ["现代建筑夜景摄影、酒店与地产高端暮色外观图", "都市电影感封面、科技硬件暗调发布海报", "情绪人像、音乐专辑封面与沉浸式故事场景"],
        "facets": {"contrast": "medium", "density": "balanced", "temperature": "cool", "geometry": "mixed", "finish": "luminous"},
        "ai_invocation": {
            "prompt": "Blue hour twilight ambient lighting: deep cobalt and indigo dusk sky (8000K cool diffuse light) with zero harsh sun shadows, balanced against glowing 2700K warm interior window lights and soft streetlamp pools, serene cinematic twilight atmosphere with crisp shadow detail.",
            "negative_guardrails": "禁止把天空压成死黑一片（那就成了深夜而非蓝调时刻）；必须保留深靛蓝天空渐变与暖色人造光源的冷暖呼应。",
            "parameters": {"color_temp": "7500K–10000K cobalt sky", "accent_light": "2700K warm practical lamps", "mood": "Serene twilight"},
        },
        "pairs_with": ["va-palette-obsidian-amber", "va-style-cinematic-teal-orange", "va-comp-layering-perspective"],
    },

    # 2. style/photographic-visual (+2)
    {
        "id": "va-style-studio-product-macro",
        "name": "极简商业棚拍静物",
        "aliases": ["Minimal Studio Product Photography", "Commercial Tabletop Macro"],
        "dimension": "style",
        "branch": "photographic-visual",
        "entity_type": "visual_style",
        "asset_status": "ready",
        "taxonomy_basis": "industry_convention",
        "summary": "以无缝柔光背景纸、精准控光高光带（Gradient Specular Strip）、干净接触阴影与微距材质锐度为核心的商业工业产品棚拍视觉（Apple / Dieter Rams / 旗舰硬件发布范式）。",
        "distinguishing_features": [
            "主体占据画面核心，背景为极简无缝渐变灰/纯白/深石墨无影棚，零杂乱环境道具干扰",
            "金属倒角、玻璃曲面与磨砂外壳上呈现清晰可控的长条柔光箱高光反射，凸显精密工业公差",
            "物体底部紧贴台面的深实接触阴影（Contact Shadow）配大范围柔和漫射环境影，真实稳重",
        ],
        "production_use_cases": ["消费电子、腕表、香水、音频与智能硬件旗舰发布主视觉", "高端电商品牌官网 Hero 图与工业设计作品集", "需要极致材质可信度与高级克制感的商业广告"],
        "facets": {"contrast": "medium", "density": "sparse", "temperature": "neutral", "geometry": "geometric", "finish": "tactile"},
        "ai_invocation": {
            "prompt": "Minimalist commercial studio product photography: hero industrial object centered on a seamless matte cyclorama backdrop, precision softbox gradient specular reflections along chamfered edges, crisp micro-texture sharpness, grounded soft contact shadow, clean zero-clutter luxury hardware aesthetic.",
            "negative_guardrails": "禁止塞入无关花瓣/水花/廉价光效分散主体注意力；必须保留真实接触阴影防止产品像 P 上去的悬浮贴图。",
            "parameters": {"backdrop": "Seamless studio cyclorama", "lighting": "Controlled strip softbox", "focus": "Razor-sharp macro detail"},
        },
        "pairs_with": ["va-mat-brushed-metal", "va-light-soft-diffused", "va-comp-negative-space"],
    },
    {
        "id": "va-style-aerial-topdown",
        "name": "高空航拍几何俯视",
        "aliases": ["Aerial Drone Top-Down", "90° Bird's-Eye Abstract Geometry"],
        "dimension": "style",
        "branch": "photographic-visual",
        "entity_type": "visual_style",
        "asset_status": "ready",
        "taxonomy_basis": "industry_convention",
        "summary": "以垂直 90° 上帝视角（Top-Down / Flat-Lay Drone）俯拍大地地貌、城市道路、海岸线或建筑群，将三维现实世界压缩为极具抽象美感与尺度震撼力的平面几何色块与肌理构图。",
        "distinguishing_features": [
            "镜头严格垂直向下（90° Nadir），消除地平线与天空，把现实地形转化为类现代抽象画的平面构成",
            "利用道路、农田、海浪泡沫线与集装箱阵列形成强烈重复节奏、对角分割与自然色带对比",
            "低角度斜阳在地面投下细长人影或树影，瞬间点明真实空间尺度与立体纵深",
        ],
        "production_use_cases": ["品牌年度报告封面、ESG/地理气候专题与宏大叙事主视觉", "城市规划、文旅目的地与科技基础设施宣传大图", "高格调桌面壁纸、杂志跨页与抽象纹理背景"],
        "facets": {"contrast": "high", "density": "balanced", "temperature": "cool", "geometry": "geometric", "finish": "flat"},
        "ai_invocation": {
            "prompt": "90-degree vertical top-down aerial drone photography: bird's-eye orthographic view transforming landscape/architecture/coastline into bold abstract geometric color blocks and rhythmic repeating lines, zero horizon, long crisp diagonal shadows revealing scale, high-resolution crisp natural texture.",
            "negative_guardrails": "禁止拍成普通 45° 斜拍风景照（会失去上帝视角的平面抽象震撼力）；画面严禁出现地平线与天空。",
            "parameters": {"angle": "Strict 90° nadir top-down", "composition": "Abstract flat-plane geometry", "scale_cue": "Long cast shadows"},
        },
        "pairs_with": ["va-comp-repetition-rhythm", "va-comp-diagonal-tension", "va-palette-nordic-mist"],
    },

    # 3. material/print-optical-grain (+2)
    {
        "id": "va-mat-holographic-foil",
        "name": "全息镭射彩虹箔",
        "aliases": ["Holographic Iridescent Foil", "Prismatic Metallic Film"],
        "dimension": "material",
        "branch": "print-optical-grain",
        "entity_type": "material_texture",
        "asset_status": "ready",
        "taxonomy_basis": "industry_convention",
        "summary": "模拟微观光栅衍射膜与镭射烫印工艺的虹彩金属质感：随光线与视角流动在银白基底上折射出青蓝、粉紫、柠檬黄与薄荷绿的液态光谱高光，兼具防伪收藏感与潮流未来气质。",
        "distinguishing_features": [
            "以冷银/珠光白为底层反射基质，叠加斜向流动的窄带彩虹光谱（青→紫→粉→金）而非均匀涂色",
            "常用于局部烫印徽章、限量卡片边框、实体黑胶封套或高光字体点缀，自带稀缺与数字未来辨识度",
            "与纯色烫金箔（单色金属反光）不同，全息镭射在明暗转折处呈现多光谱色散渐变",
        ],
        "production_use_cases": ["潮牌包装、限量实体卡片、音乐节海报与黑胶唱片封套", "Web3 / AI 科技峰会视觉、会员身份勋章与数字藏品", "Y2K 千禧未来风格与时尚美妆联名主视觉"],
        "facets": {"contrast": "high", "density": "balanced", "temperature": "cool", "geometry": "mixed", "finish": "luminous"},
        "ai_invocation": {
            "prompt": "Holographic iridescent foil surface material: metallic silver-pearl diffraction film refracting crisp diagonal prismatic bands of cyan, magenta, violet, and pale gold with specular sheen and subtle micro-etched sheen texture, luxury collector-grade foil stamping finish.",
            "negative_guardrails": "禁止做成低俗高饱和彩虹条纹背景铺满全屏导致文字无法阅读；镭射箔需保留银灰中性高光基底并控制使用面积。",
            "parameters": {"base": "Silver-pearl metallic film", "spectrum": "Prismatic cyan/violet/gold", "usage": "Accent foil / badges / edges"},
        },
        "pairs_with": ["va-style-y2k-chrome", "va-mat-mirror-chrome", "va-palette-cyber-acid"],
    },
    {
        "id": "va-mat-crt-chromatic",
        "name": "CRT 扫描线与光学色散",
        "aliases": ["CRT Scanline & Chromatic Aberration", "Analog Signal Optical Grain"],
        "dimension": "material",
        "branch": "print-optical-grain",
        "entity_type": "material_texture",
        "asset_status": "ready",
        "taxonomy_basis": "industry_convention",
        "summary": "还原复古阴极射线管显示器与老式模拟信号光学的肌理层：均匀细腻的水平磷光扫描线、高光边缘 1–2px 红青 RGB 色散偏移（Chromatic Aberration）与微微泛光的屏幕辉光（Phosphor Bloom）。",
        "distinguishing_features": [
            "细腻的等距水平扫描线与隐约 RGB 亚像素磷光栅格，赋予纯数字画面强烈的硬件物理媒介感",
            "高对比轮廓边缘出现克制的红/青通道错位色散与轻微暗角（Vignette），模拟老镜头或显像管边缘畸变",
            "暗底上的亮色字符自带轻微磷光辉晕（Halation/Bloom），瞬间建立复古科幻、黑客终端或独立游戏氛围",
        ],
        "production_use_cases": ["复古科幻电影片头、合成波音乐封面与像素/独立游戏界面", "极客开发者视觉、赛博终端主题与实验艺术海报", "营造模拟录像带（VHS）与旧显示器记忆感的怀旧视觉"],
        "facets": {"contrast": "high", "density": "dense", "temperature": "cool", "geometry": "geometric", "finish": "luminous"},
        "ai_invocation": {
            "prompt": "CRT scanline and optical chromatic aberration texture overlay: fine horizontal phosphor scanlines, subtle 1–2px red/cyan RGB channel edge fringing, gentle phosphor bloom around bright highlights, and faint curved-glass vignette evoking vintage analog monitors.",
            "negative_guardrails": "禁止把色散错位拉得超过 5px 或把扫描线调得过黑导致画面像故障坏屏无法辨认主体；保持克制光学质感。",
            "parameters": {"scanlines": "Fine horizontal 2–3px pitch", "aberration": "1–2px RGB edge split", "glow": "Subtle phosphor halation"},
        },
        "pairs_with": ["va-style-synthwave-grid", "va-style-pixel-16bit", "va-style-cyberpunk"],
    },

    # 4. technique/digital-3d-photo (+2)
    {
        "id": "va-tech-cel-shaded-anime",
        "name": "赛璐璐日式平涂技法",
        "aliases": ["Cel-Shaded Anime Flat-Light", "Hard-Edge 2-Tone Anime Rendering"],
        "dimension": "technique",
        "branch": "digital-3d-photo",
        "entity_type": "rendering_technique",
        "asset_status": "ready",
        "taxonomy_basis": "industry_convention",
        "summary": "源自传统手绘赛璐璐动画片的硬边分层上色技法：清晰纤细的轮廓线、2–3 阶锐利切分的明暗色块（无模糊软笔刷渐变）、高饱和清透天空与戏剧性高光边缘切角。",
        "distinguishing_features": [
            "明暗交界线采用利落硬边切分（Hard Shadow Cutoff），仅用受光面、暗部色与边缘高光 3 层塑造立体感",
            "轮廓线精致均匀且在逆光处融入彩色线稿（Colored Lineart），画面比美式粗黑描边更轻盈通透",
            "暗部阴影绝不混黑变脏，而是偏向冷紫/钴蓝/群青等高纯度环境反射色，色彩极具空气感",
        ],
        "production_use_cases": ["日式二次元动画分镜、轻小说封面与游戏角色立绘", "青年向科技/消费品牌联名插画与独立游戏美术（Persona / 新海诚光影系）", "需要极强情绪感染力与角色辨识度的故事插画"],
        "facets": {"contrast": "high", "density": "balanced", "temperature": "cool", "geometry": "mixed", "finish": "flat"},
        "ai_invocation": {
            "prompt": "Japanese cel-shaded anime rendering technique: crisp clean colored lineart, sharp hard-edge two-tone shadow cutoffs without muddy soft airbrush gradients, cool violet-blue shadow tints, luminous crisp rim highlights, and airy translucent sky light.",
            "negative_guardrails": "禁止用脏灰软笔刷过度涂抹明暗过渡（会变成油腻半厚涂而非赛璐璐）；阴影色必须保持清透色相偏移而非加黑。",
            "parameters": {"shading": "2–3 step hard-edge cel cut", "lineart": "Fine clean colored lines", "shadow_tint": "Cool blue/violet shift"},
        },
        "pairs_with": ["va-light-golden-hour", "va-palette-warm-cool-contrast", "va-form-variable-calligraphic"],
    },
    {
        "id": "va-tech-isometric-diorama",
        "name": "微缩立体等距盒景渲染",
        "aliases": ["Isometric 3D Miniature Diorama", "Cutaway Toy-Scale 3D Render"],
        "dimension": "technique",
        "branch": "digital-3d-photo",
        "entity_type": "rendering_technique",
        "asset_status": "ready",
        "basis": "industry_convention",
        "summary": "将房间、城市街区、工厂流程或产品生态压缩在一块悬浮方台/剖面盒中的等距 3D 微缩场景渲染：30° 正交无透视畸变视角、玩具级微圆角体块、柔光全局照明与细腻小物件叙事。",
        "distinguishing_features": [
            "采用严格等距正交相机（无近大远小畸变），场景切片整齐悬浮于纯色背景中央，像可把玩的微缩建筑模型",
            "所有硬边缘带 2–4% 柔和倒角（Bevel）捕获细微高光，搭配柔和全局光（GI）与环境光遮蔽（AO）",
            "擅长用一帧画面完整讲清一个多步骤空间故事或产品生态全貌，趣味性与信息密度兼得",
        ],
        "production_use_cases": ["科技产品官网功能生态图、SaaS 场景插画与年度总结页", "游戏地图关卡预览、盲盒/潮玩微缩场景与城市文旅插画", "复杂业务流程、供应链或智慧园区的一图读懂立体图解"],
        "facets": {"contrast": "medium", "density": "dense", "temperature": "warm", "geometry": "geometric", "finish": "tactile"},
        "ai_invocation": {
            "prompt": "Isometric 3D miniature diorama rendering: floating square cutaway room/scene tile viewed from strict 30-degree orthographic isometric camera, soft beveled toy-scale geometry, warm global illumination with soft ambient occlusion shadows, matte clay-and-plastic tactile shaders on a clean solid background.",
            "negative_guardrails": "禁止使用广角强透视破坏等距盒景的工整积木感；边缘避免锋利零倒角导致廉价低模塑料感。",
            "parameters": {"camera": "Orthographic 30° isometric", "base": "Floating cutaway square tile", "shading": "Soft GI + AO + beveled edges"},
        },
        "pairs_with": ["va-style-isometric-technical", "va-mat-matte-clay", "va-light-soft-diffused"],
    },
]

# Curated symmetric contrast pairs:
# Covers ALL 69 prior items with contrast < 2 AND gives all 8 new v3.0 items >= 2 sharp contrasts!
VA_CONTRAST_PAIRS_V3 = [
    # --- New v3.0 items contrasts ---
    ("va-light-golden-hour", "va-light-blue-hour", "两者都是摄影与电影中极具诗意辨识度的自然暮色光线", "黄金时刻在日落前呈 3000K 暖金斜射光与拉长柔影，情绪温暖治愈；蓝调时刻在日落后呈 8000K 深钴蓝漫射天光，衬托室内暖灯形成沉静冷暖电影感。"),
    ("va-light-golden-hour", "va-light-backlight-rim", "两者都常利用低角度光源在主体边缘勾勒发光轮廓", "逆光轮廓光强调光源位于主体正后方形成剪影与强高光边，不限色温；黄金时刻特指日出日落前后的暖金斜阳，兼顾正面柔暖受光与大气金雾。"),
    ("va-light-blue-hour", "va-light-dual-multicolor", "两者都擅长在画面中制造戏剧性的冷暖双色光影反差", "双色凝胶光是人造棚拍/舞台打出的高饱和红蓝/青品红人工硬色光；蓝调时刻是自然天光深蓝与现实暖色实用灯（路灯/窗灯）形成的克制自然反差。"),
    ("va-style-studio-product-macro", "va-style-film-analog", "两者都是高真实度的摄影视觉语言", "35mm 胶片摄影强调生活现场感、随机银盐颗粒与轻微色彩偏移；极简商业棚拍静物追求零杂物无影棚、精准柔光箱高光带与极致工业锐度。"),
    ("va-style-studio-product-macro", "va-style-aerial-topdown", "两者都通过极度克制的镜头控制把现实物体拍出设计感", "商业棚拍静物以微距特写聚焦单一工业品的材质与倒角细节；高空航拍俯视以 90° 上帝视角把宏大地貌与城市压缩为抽象平面几何构图。"),
    ("va-style-aerial-topdown", "va-style-bw-documentary", "两者都以真实纪实摄影为媒介捕捉客观世界", "黑白纪实摄影深入街头平视人物瞬间，依靠灰度反差传达人文叙事；高空航拍俯视抽离个体细节，以垂直几何色块与长影表达宏观空间秩序。"),
    ("va-mat-holographic-foil", "va-mat-metallic-foil", "两者都属于高端印刷与包装中的金属反射烫印工艺肌理", "传统烫金金属箔呈单一纯粹的金/银/铜单色镜面反光，气质典雅稳重；全息镭射箔通过微观光栅衍射折射出青紫金多光谱虹彩，气质潮流未来。"),
    ("va-mat-holographic-foil", "va-mat-mirror-chrome", "两者都具备高反射率的液态金属光泽与未来感", "镜面液态镀铬忠实反射周围环境色彩与高对比明暗扭曲；全息镭射箔自带独立于环境的彩虹衍射光谱带，偏平面薄膜与包装装饰质感。"),
    ("va-mat-crt-chromatic", "va-mat-film-grain", "两者都是赋予数字画面复古物理媒介感的光学肌理层", "35mm 银盐胶片颗粒呈随机有机颗粒分布，唤起暗房化学冲洗记忆；CRT 扫描线与色散呈规则水平磷光栅格与 RGB 边缘错位，唤起复古电子显像管记忆。"),
    ("va-mat-crt-chromatic", "va-mat-risograph-halftone", "两者都通过色彩通道轻微错位与规则纹理制造独特媒介风格", "孔版网点叠印来自实体油墨滚筒套印偏位，呈纸面哑光网点；CRT 色散来自电子束与发光荧光粉，呈暗底自发光扫描线与红青光晕。"),
    ("va-tech-cel-shaded-anime", "va-tech-flat-vector", "两者都采用清晰边界与极少色彩阶梯的扁平化上色方式", "扁平矢量插画以几何贝塞尔色块为主、常弱化外轮廓线，偏现代商业图解；赛璐璐平涂保留精致彩色线稿与戏剧性 2–3 阶硬边光影切角，服务角色与情绪叙事。"),
    ("va-tech-cel-shaded-anime", "va-tech-watercolor", "两者都常用于清透灵动的插画与动画美术表现", "水彩湿画依赖水分自然晕染与柔和渗边；赛璐璐平涂强调锐利干净的硬边阴影切分与清透色相偏移，毫无水渍晕散。"),
    ("va-tech-isometric-diorama", "va-tech-3d-clay-pbr", "两者都依托三维软件渲染具有触感的立体造型", "3D 黏土/PBR 渲染泛指单体产品或抽象形体的材质光追表现；微缩立体等距盒景强调 30° 正交无畸变视角与悬浮方台剖面叙事，擅长一图讲清完整微缩生态。"),
    ("va-tech-isometric-diorama", "va-style-isometric-technical", "两者都严格遵循 30° 等距轴测投影几何视角", "等距技术矢量属于二维平面矢量线条与平涂色块，轻盈适合技术架构图；微缩等距盒景是三维全局光照渲染，具备真实柔和投影、倒角高光与玩具级微缩质感。"),

    # --- Upgrade all 69 prior contrast==1 items to >= 2 ---
    # Style (10 items)
    ("va-style-neoclassicism", "va-style-baroque", "两者同属欧洲古典学院派艺术巅峰，均具备极高写实功底", "巴洛克以斜向动势、剧烈明暗对照与华丽张力煽动情绪；新古典主义反其道而行，追求大理石雕塑般的冷静对称、清晰轮廓与克制理性秩序。"),
    ("va-style-impressionism", "va-style-expressionism", "两者都打破学院派光滑写实，以奔放可见笔触重塑现代绘画", "印象主义忠实捕捉户外瞬息自然光色，情绪明亮轻盈；表现主义将画笔转向内心焦虑与冲突，采用扭曲形体与强烈撞色宣泄主观情绪。"),
    ("va-style-cubism", "va-style-bauhaus-geometric", "两者都将自然物象拆解为高度理性的几何切面与直线结构", "立体主义在同一画布上拼贴同一对象的多角度碎片，探索空间解构；包豪斯以功能主义与三原色基本形服务现代工业与平面设计。"),
    ("va-style-surrealism", "va-style-pop-art", "两者都通过拼贴日常物象与打破常规语境制造强烈视觉惊奇", "超现实主义以精密写实技法在梦境荒原中并置潜意识隐喻，氛围诡谲神秘；波普艺术以高饱和网点与重复图像放大消费符号，直白幽默。"),
    ("va-style-dunhuang", "va-style-ukiyo-e", "两者都是东方传统绘画体系中色彩浓郁、线条极具装饰性的巅峰范式", "敦煌壁画依托矿物石青石绿与土红泥壁呈现飞天飘带与岁月底蕴；浮世绘依托木版套印黑线与大面积平涂色块定格江户市井与风景瞬间。"),
    ("va-style-op-art-kinetic", "va-style-swiss-international", "两者都高度依赖精确数学网格与极简高对比黑白几何构成", "瑞士国际主义以网格服务信息清晰阅读与理性层级；欧普艺术故意利用高频黑白周期图形诱发视网膜震颤与视错觉动势。"),
    ("va-style-bw-documentary", "va-style-cinematic-teal-orange", "两者都是以镜头语言为核心的叙事性摄影视觉范式", "黑白纪实彻底抽离色彩，仅靠灰阶反差、抓拍瞬间与粗糙颗粒直指真实情绪；电影感青橙叙事以宽银幕构图与刻意调色的冷暖互补营造戏剧大片感。"),

    # Palette (6 items)
    ("va-palette-tetradic", "va-palette-split-complementary", "两者都是兼顾丰富色彩变化与整体平衡的多色轮搭配方案", "分裂互补以 1 主色 + 2 邻近辅色为主，主次分明易掌控；四角色矩形配色含两组互补色共 4 色，视觉丰富度更高但必须严格限定 1 主色面积占比防花哨。"),
    ("va-palette-warm-cool-contrast", "va-palette-complementary", "两者都通过强烈色相对立制造高视觉冲击与画面焦点", "互补色严格取色轮 180° 正对面两色（如红绿/紫黄）；冷暖温度对比聚焦冷色相区与暖色相区的面积温度对抗（如冰蓝与暖琥珀），更易调出高级电影感。"),
    ("va-palette-cyber-acid", "va-palette-jewel-tones", "两者都以深暗底色托举高饱和亮色，视觉张力极强", "荧光酸色暗夜使用霓虹青、荧光绿与电光品红，锋利叛逆偏赛博潮玩；宝石浓郁深彩使用祖母绿、蓝宝石与酒红，醇厚典雅偏奢华艺术。"),
    ("va-palette-achromatic-mono", "va-palette-monochromatic", "两者都刻意放弃多色相撞色，依靠明度阶梯构建秩序", "黑白灰无彩色阶完全零色相、零饱和度，纯粹靠明暗与材质说话；单色系明度阶梯围绕单一主色相展开深浅层次，仍保留明确品牌色情绪。"),
    ("va-palette-macaron-pastel", "va-palette-botanical-sage", "两者都是明度偏高、视觉柔和无攻击性的友好配色体系", "马卡龙粉彩高明度清甜多色（粉/薄荷/鹅黄），偏甜美轻快与年轻消费；鼠尾草植物色偏低饱和自然灰绿与暖米，气质沉静有机。"),

    # Typography (8 items)
    ("va-type-humanist-warm", "va-type-grotesk-swiss", "两者都是现代界面与长文阅读中广泛使用的无衬线字族体系", "瑞士新无衬线笔画均匀、字怀闭合紧凑，冷静客观如工具仪器；人文无衬线保留手写笔势与微弱粗细变化、字怀开阔，长时间阅读更亲和舒缓。"),
    ("va-type-condensed-poster", "va-type-generous-whitespace", "两者都常用于品牌主视觉首屏与海报大标题宣言", "窄体海报冲击通过极高纵横比压缩字宽把大字撑满整行，气势咄咄逼人；大留白宣言版式让字号克制居中、四周保留 70%+ 呼吸留白，以静制动。"),
    ("va-type-script-handwritten", "va-type-cjk-kaiti-calligraphy", "两者都保留真实手写笔触、提按连笔与强烈人情温度", "西文手写与笔刷字系自由随性，常用于潮流签名、咖啡烘焙与情感标语；中文楷体与书法扎根毛笔中锋提按与间架法度，兼具典籍风雅与文化仪式感。"),
    ("va-type-serif-sans-pair", "va-type-cjk-heiti", "两者都是现代数字产品与品牌官网中极为常用的排版方案", "纯中文黑体现代体系通篇无衬线，高效统一、科技工具感强；衬线标题+无衬线正文混排用标题衬线建立文化格调，再用正文无衬线保障屏幕清晰度。"),
    ("va-type-cjk-heiti", "va-type-grotesk-swiss", "两者同属现代主义无衬线字体体系，强调几何整洁与屏幕高可读性", "瑞士无衬线针对拉丁字母比例与字偶间距优化，轻快利落；中文黑体需在方块字内平衡极高笔画密度与均匀灰度，重心与字面率控制完全不同。"),
    ("va-type-cjk-vertical", "va-type-cjk-songti", "两者都常用来营造典籍、诗集与东方人文书卷气", "中文宋体典籍体系指横细竖粗带三角装饰的字体骨架，横排竖排皆宜；中文传统竖排是一种阅读动线与版式架构（自上而下、从右至左），强仪式感但长屏阅读效率低于横排。"),
    ("va-type-dense-info", "va-type-mono-technical", "两者都是工程文档、参数表与专业仪表盘高频采用的理性排版", "等宽技术规格体系聚焦字体等宽对齐特性（数字/代码列整齐）；高密度信息规格版式是整页网格架构，通过紧凑行距、细线分割与多栏标签最大化单屏信息容量。"),

    # Composition (9 items)
    ("va-comp-golden-ratio", "va-comp-s-curve", "两者都通过优美的自然曲线路径优雅引导观众视线游走", "黄金比例螺旋遵循严格 1:1.618 斐波那契对数螺线，最终锁定单一视觉焦核；S 形流动构图通过蜿蜒道路或河流把视线从前景平滑引向深远背景。"),
    ("va-comp-asymmetric-balance", "va-comp-rule-of-thirds", "两者都主动打破中轴对称，在偏移布局中寻找生动视觉平衡", "三分法通过将单一主体落位九宫格交点实现稳妥偏移；非对称力学平衡依靠“大面积轻元素 vs 小面积重元素”的视觉杠杆配重，更具现代设计张力。"),
    ("va-comp-triangular-pyramid", "va-comp-central-symmetry", "两者都是赋予画面极高庄重感、权威感与稳固结构的经典构图", "中轴对称左右完全镜像，仪式感与冷峻秩序最强；三角形稳定构图依靠宽阔底座与向上收敛顶点建立重心沉稳的古典金字塔安全感，内部元素无需严格镜像。"),
    ("va-comp-radial-burst", "va-comp-central-symmetry", "两者都将视觉核心牢牢锁定在画面正中央形成强聚焦", "中轴对称呈静态左右均衡，沉稳端庄；放射式汇聚构图让所有线条、光束或元素向中心高速冲刺或向外爆发，充满动势与速度冲击。"),
    ("va-comp-repetition-rhythm", "va-comp-leading-lines", "两者都依靠几何秩序在画面中建立清晰的方向感与视觉节律", "引导线纵深依靠透视汇聚线把目光迅速拉向远方焦点；重复与节奏构图依靠同类形态的等距/渐变排列制造韵律感，并在唯一“打破重复的异质点”处形成焦点。"),
    ("va-comp-negative-space", "va-comp-framing", "两者都是通过“做减法或加遮挡”强迫视线集中到唯一主体的高级构图", "大面积负空间依靠 70%+ 纯净留白孤立主体，空灵极简；框架式套景依靠前景门窗、拱廊或树枝形成天然画框围合主体，增加窥视纵深感。"),
    ("va-comp-layering-perspective", "va-comp-leading-lines", "两者都是在二维平面上制造强烈三维纵深空间感的核心构图", "引导线纵深依靠线性透视把视线沿明确轨迹拉入深处；前中后景层叠依靠前景虚化遮挡、中景清晰主体与远景大气透视分层拉开空间距离。"),

    # Material (8 items)
    ("va-mat-natural-wood", "va-mat-archival-paper", "两者都是源自植物纤维的温暖天然有机材质", "粗纹典藏纸张轻盈哑光、带细腻纤维与手工毛边，偏印刷与文化书卷气；原木纹理材质厚重温润、带清晰年轮导管，偏建筑家居与器物手作感。"),
    ("va-mat-raw-leather", "va-mat-matte-clay", "两者都具备随触摸和使用越发迷人的温润大地系手作触感", "素烧黏土与哑光陶瓷呈干爽微颗粒矿物粉质感、硬度高；植鞣皮革柔韧有弹性、带自然毛孔褶皱与温润油光包浆，偏复古奢华与随身器物。"),
    ("va-mat-frosted-glass", "va-mat-mirror-chrome", "两者都是现代工业与数字界面中极具辨识度的光学反射/折射材质", "磨砂毛玻璃通过漫射模糊柔化背后色彩，轻盈通透；镜面液态镀铬完全不透明且呈高对比锐利环境镜像，冷冽锋利。"),
    ("va-mat-matte-plastic", "va-mat-raw-concrete", "两者都属于无高光反射的哑光现代工业材质", "清水混凝土粗粝冷硬、带气孔与模板接缝，偏粗野建筑尺度；哑光软触塑料/橡胶细腻亲肤、倒角圆润，偏 Dieter Rams 式精密消费电子手感。"),
    ("va-mat-metallic-foil", "va-mat-archival-paper", "两者常在同一高端印品中搭档出现，形成极致的质感反差", "粗纹典藏纸张完全吸光哑面、朴素克制；烫金金属箔局部高反光闪耀，仅需极小面积即可在哑光纸面上点亮奢华视觉锚点。"),

    # Lighting (8 items)
    ("va-light-top-overhead", "va-light-front-flat", "两者都是方向性相对对称、常用于标准展示或戏剧氛围的单向光位", "正面顺光正对镜头抹平阴影，干净讨喜适合商业清晰展示；顶光从正上方垂直打下，在眼窝与物体下方投下深重阴影，营造孤独、审讯或美术馆射灯感。"),
    ("va-light-under-uplight", "va-light-side-split", "两者都是故意制造大面积阴影以强化悬疑或戏剧张力的极端布光", "90° 侧光/分割光将主体精准切为明暗两半，凸显立体与内心双面性；底光违背自然太阳从上照下的本能认知，瞬间制造诡异、惊悚或篝火仰照的强烈戏剧感。"),
    ("va-light-hard-harsh", "va-light-volumetric-godrays", "两者都能在画面中投射出清晰可见的光影几何边界", "硬光强调物体表面与地面上如刀切般锐利的深黑投影；体积光（丁达尔光束）强调光线穿过雾气、尘埃或窗格时在空气中显形的立体光柱，氛围神圣空灵。"),
    ("va-light-high-key", "va-light-soft-diffused", "两者都呈现出柔和明亮、阴影极浅的清新画面气质", "柔光漫射指光源面积大、阴影边缘过渡柔顺（可用于亮场景也可用于暗场景）；高调明亮布光是整幅画面的曝光影调体系，90% 以上像素集中在高明度浅白区。"),
    ("va-light-butterfly-paramount", "va-light-front-flat", "两者都位于主体正前方轴线上，擅长修饰人像与展示正面轮廓", "正面顺光几乎彻底消除阴影、画面偏平；蝴蝶光将主光抬高至镜头正上方 45°，在鼻下与颧骨下方雕塑出精致蝶形影与立体轮廓，是好莱坞经典美颜布光。"),

    # Form (10 items)
    ("va-form-geometric-pure", "va-form-origami-lowpoly", "两者都由精准直线与硬朗棱面构成，充满理性秩序感", "纯粹几何形态使用极简圆、方、三角等原始基本形，高度抽象克制；折纸与低多边形以密集三角面片切分出三维棱面明暗，更具立体雕塑与数字工艺感。"),
    ("va-form-parametric-wave", "va-form-curve-wave", "两者都以流动平滑的曲线营造韵律感与现代优雅气息", "柔和曲线与波浪线是自由单条或少量装饰线条；参数化渐变形体通过数学函数驱动数十条等距线或曲面连续步进扭转，呈现精密算法建筑与声波视觉。"),
    ("va-form-fractal-recursive", "va-form-repeating-motif", "两者都通过规则重复生成极具视觉吸引力的复杂图形", "周期重复纹样以相同尺寸的单元等距平铺，节奏平稳可控；分形递归形态按自相似比例跨尺度无限嵌套缩放，充满数学神秘感与微观宇宙纵深。"),
    ("va-form-straight-orthogonal", "va-form-continuous-monoline", "两者都以极简克制的线条语言构建高辨识度图形符号", "直线与正交折线严格遵循 90°/45° 工业网格，冷静硬朗；一笔连续线描保持恒定线宽且起落不断笔，流畅灵动、充满巧思与现代品牌极简优雅。"),
    ("va-form-variable-calligraphic", "va-form-curve-wave", "两者都富有流畅优美的动态曲线美感", "柔和波浪线通常保持均匀线宽，偏柔和背景装饰；粗细变化动态线条通过起笔锋利、转折顿挫的宽窄对比直接传递书写力度与漫画/书法生命力。"),
    ("va-form-tessellation", "va-form-geometric-pure", "两者都依赖严谨数学几何法则组织画面空间", "纯粹几何形态在留白画布上独立排布基本形；无缝镶嵌密铺（如埃舍尔/伊斯兰几何）要求图形边边咬合、零缝隙铺满整个平面，极致考验空间咬合巧思。"),

    # Technique (10 items)
    ("va-tech-pencil-sketch", "va-tech-stippling-pointillism", "两者都是单色手绘中通过微观笔触密度塑造立体明暗的素描技法", "素描排线以平行与交叉直线段叠加灰度，流畅迅速、保留铅笔纸纹；点彩与针管点画彻底摒弃线条，仅靠成千上万枚圆点的疏密排列堆叠出极细腻的复古版画质感。"),
    ("va-tech-oil-impasto", "va-tech-ink-wash", "两者都是高度依赖画材物理流变特性的大师级传统绘画技法", "油画厚涂用刮刀和猪鬃笔堆砌出高耸立体颜料浮雕，厚重浓烈；水墨晕染让水与墨在宣纸纤维中自然渗透流淌，空灵轻逸、计白当黑。"),
    ("va-tech-woodcut-linocut", "va-tech-screenprint", "两者同属经典版画印刷技法，均以高度概括的强对比色块见长", "木刻与麻胶版画依赖刻刀在硬板上留下的粗犷刀痕与黑白阳刻张力；丝网分色印刷依靠高饱和专色油墨层层叠印与锐利边缘，现代海报与波普感更强。"),
    ("va-tech-copperplate-engraving", "va-tech-fine-line-ink", "两者都以极致精密的细密线条刻画写实结构与复古博物细节", "钢笔精细线描直接在纸面手绘排线，灵活自由；铜版雕刻蚀刻通过金属版凹槽压印出极具锐度的交叉网线与微妙压痕，自带百年典籍与钞票级精致权威感。"),
    ("va-tech-mixed-collage", "va-tech-screenprint", "两者都常用于前卫杂志、音乐封面与独立出版物的实验视觉", "丝网印刷画面平面统一、色彩由专色网版精准套印；剪贴拼贴把真实照片、旧报刊字条与撕纸边缘并置叠放并保留真实投影，荒诞且充满手作叛逆感。"),
    ("va-tech-photographic-capture", "va-style-studio-product-macro", "两者都以真实光学镜头成像物理规律为核心基础", "光学摄影表现技法涵盖景深、快门、焦外散景等通用摄影物理语言；极简商业棚拍静物是聚焦工业产品无影棚、精确控光与极简构图的特定商业摄影流派。"),
]

# Natural backlinks eliminating ALL 20 prior pairs_with islands + backlinking ALL 8 new v3.0 items
VA_EXTRA_PAIRS_V3 = {
    "va-style-swiss-international": ["va-comp-asymmetric-balance", "va-type-dense-info", "va-type-cjk-heiti"],
    "va-style-japanese-ma": ["va-type-generous-whitespace", "va-mat-natural-wood", "va-mat-woven-fabric"],
    "va-style-editorial-illustration": ["va-type-magazine-spread", "va-palette-split-complementary"],
    "va-style-renaissance": ["va-comp-golden-ratio", "va-tech-pencil-sketch"],
    "va-style-scientific-illustration": ["va-tech-copperplate-engraving"],
    "va-style-art-nouveau": ["va-type-script-handwritten", "va-form-continuous-monoline"],
    "va-style-op-art-kinetic": ["va-form-fractal-recursive", "va-form-tessellation"],
    "va-style-bauhaus-geometric": ["va-palette-tetradic", "va-form-parametric-wave"],
    "va-style-film-analog": ["va-light-golden-hour", "va-light-butterfly-paramount", "va-palette-monochromatic"],
    "va-style-cinematic-teal-orange": ["va-light-blue-hour", "va-light-top-overhead"],
    "va-style-y2k-chrome": ["va-mat-holographic-foil"],
    "va-style-synthwave-grid": ["va-mat-crt-chromatic"],
    "va-style-isometric-technical": ["va-tech-isometric-diorama"],
    "va-style-pop-art": ["va-tech-cel-shaded-anime"],
    "va-mat-brushed-metal": ["va-style-studio-product-macro"],
    "va-comp-repetition-rhythm": ["va-style-aerial-topdown"],
}

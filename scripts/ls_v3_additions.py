#!/usr/bin/env python3
"""
Language & Style Gallery v3.0 additions:
  +8 high-frequency practical writing archetypes across all 5 dimensions (52 -> 60)
  +22 curated symmetric contrasts_with pairs ensuring 100% of 60 items have contrasts_with >= 2
"""

LS_V3_NEW_ITEMS = [
    # ==================== 01. REGISTER (+2 -> 15) ====================
    {
        "id": "ls-style-product-ux-microcopy",
        "name": "产品界面微文案体",
        "aliases": ["UX Microcopy & System UI Copy", "Product Interface Writing"],
        "dimension": "register",
        "branch": "editorial-pro",
        "summary": "以极致压缩、动词前置、零系统黑话与即时给出下一步动作的方式，撰写按钮、空状态、报错提示与引导弹层文案。",
        "distinguishing_features": [
            "每个词都按像素计费：去掉客套词与解释性铺垫，直接用“动词 + 对象”写清后果",
            "报错与空状态绝不责怪用户或甩出错误码，而是明确交代“发生了什么 + 现在点哪里解决”",
            "术语前后 100% 统一（选了“看板”就绝不混用“面板/工作台”），消除认知切换成本",
        ],
        "production_use_cases": ["SaaS 与 App 的按钮、空状态、报错与权限引导文案", "表单校验提示与二次确认弹窗", "Onboarding 渐进式引导卡片"],
        "facets": {"formality": "casual", "temperature": "balanced", "density": "airy", "abstraction": "concrete", "medium_fit": "workplace_doc"},
        "specimens": {
            "workplace": "[[状态标题|周五周报已停用]][[清晰动作引导|40 人团队的进度现已迁移至实时异步看板。点击下方按钮认领本周任务卡片，若阻塞超过 24 小时请直接标记“需协助”。]][[动词前置按钮|前往异步看板 · 仅需 30 秒]]",
            "product": "[[状态标题|当前处于纯写作模式]][[清晰动作引导|这台 1999 元墨水屏终端未内置浏览器与消息推送，以确保零打断创作。按 Cmd+S 即可将文稿加密同步至云端。]][[动词前置按钮|新建第一篇文稿]]",
        },
        "ai_invocation": {
            "prompt": "Write in Product UX Microcopy style (产品界面微文案体): keep every label, empty state, and alert ultra-concise, jargon-free, and verb-first. State what happened in plain human language and give one clear next action; maintain 100% terminology consistency and never blame the user.",
            "negative_guardrails": "禁止输出“系统异常错误码 500”或“亲爱的用户您好，非常抱歉地通知您”等冗长客套话；禁止同一功能混用多个近义词。",
            "parameters": {"length": "Ultra-short, pixel-conscious", "verbs": "Front-loaded action verbs", "error_handling": "Plain cause + 1 next step", "terminology": "100% strict consistency"},
        },
        "pairs_with": ["ls-tone-warm-peer", "ls-rhythm-modular-scannable", "ls-style-tech-docs"],
        "focus_note": "像素级极简 + 动词前置 + 明确下一步动作",
    },
    {
        "id": "ls-style-founder-letter",
        "name": "创始人公开信体",
        "aliases": ["Founder / Shareholder Letter", "Long-Term Principle Memo"],
        "dimension": "register",
        "branch": "literary-media",
        "summary": "以第一人称坦诚叙事回望取舍、直面得失并锚定长期第一性原理，常见于年度股东信、致用户公开信与重大转型宣言。",
        "distinguishing_features": [
            "真诚的第一人称（“我/我们”）直接对话读者，不躲在公关腔与被动语态背后",
            "主动摊开当初的纠结、踩过的坑与放弃了什么，用“自曝取舍”换取极高信任感",
            "把当下的具体决定上升到可穿越周期的长期价值观与第一性原理",
        ],
        "production_use_cases": ["致股东/致客户年度公开信", "产品重大转型或定价调整说明信", "独立开发者/品牌主理人发刊词"],
        "facets": {"formality": "professional", "temperature": "balanced", "density": "moderate", "abstraction": "mixed", "medium_fit": "long_read"},
        "specimens": {
            "workplace": "[[坦诚回望|各位伙伴：过去一年，我们 40 人的团队每周五都要花掉整整 60 小时整理周报。老实说，我自己也曾迷信那份工整的汇总表带来的掌控感。]][[长期原理定锚|但回头看，真正帮我们打赢硬仗的从来不是周五的总结，而是周二下午就暴露在台面上的卡点]]。从今天起我们停用周报、启用实时异步看板——[[信念收束|我们选择信任透明的过程，而不是漂亮的汇报。]]",
            "product": "[[坦诚回望|致每一位写作者：在打磨这台 1999 元的黑白墨水屏终端时，我们内部争论最多的问题是“要不要顺手加上浏览器”。]][[长期原理定锚|加上它很容易，卖点也会更好写；但我们非常清楚，只要留下一个网页入口，专注就会在三分钟内瓦解]]。因此我们选择做减法——[[信念收束|世界不缺多功能的屏幕，只缺一张让你安心写完的书桌。]]",
        },
        "ai_invocation": {
            "prompt": "Write in Founder / Shareholder Letter style (创始人公开信体): speak in candid first-person voice, openly share the real trade-offs and past missteps behind a decision, and anchor the choice in enduring first principles. Sound grounded, reflective, and long-term oriented—never slick PR.",
            "negative_guardrails": "禁止使用公关通稿式自夸或宏大空话；禁止隐瞒真实代价与纠结过程。",
            "parameters": {"perspective": "Candid 1st-person", "trust_driver": "Explicit trade-offs & past lessons", "horizon": "Long-term first principles"},
        },
        "pairs_with": ["ls-tone-candid-direct", "ls-narr-chronicle-milestone", "ls-rhet-concession-pivot", "ls-rhythm-airy-whitespace"],
        "focus_note": "第一人称坦陈取舍 + 自曝纠结 + 长期主义定锚",
    },

    # ==================== 02. TONE (+2 -> 14) ====================
    {
        "id": "ls-tone-candid-direct",
        "name": "坦诚直给反馈",
        "aliases": ["Radical Candor", "Direct & Caring Feedback"],
        "dimension": "tone",
        "branch": "rational-authoritative",
        "summary": "在“关心对方长期成功”的前提下彻底去掉绕弯与粉饰，直指核心事实与明确期望，做到“对事极度坦率、对人高度尊重”。",
        "distinguishing_features": [
            "拒绝“先夸两句再藏批评”的虚伪三明治话术，直奔最关键的事实偏差与影响",
            "批评严格锁定具体行为或机制而非人格定性，同时明确表达“我希望帮你把这件事做成”",
            "清晰给出可验证的改进标准，让对方听完感到被信任而非被冒犯",
        ],
        "production_use_cases": ["绩效反馈与关键项目复盘直评", "合伙人/核心骨干坦诚对齐", "致用户坦率说明产品边界与取舍"],
        "facets": {"formality": "professional", "temperature": "balanced", "density": "moderate", "abstraction": "concrete", "medium_fit": "workplace_doc"},
        "specimens": {
            "workplace": "[[直指事实偏差|直说一个事实：我们 40 人团队每周花 60 小时写的周五周报，大多数时候只是在重复已知信息，并没有帮大家提前发现阻塞。]][[对事不对人|这不是任何人的执行态度问题，而是周报这套机制本身已经拖慢了交付]]。从下周起我们停用周报、切到实时异步看板——[[明确期望|我希望我们把精力直接用在解决真实卡点上，而不是把进度写得好看。]]",
            "product": "[[直指事实偏差|说句大实话：如果你指望一台 1999 元的设备既能刷网页、回微信，又能看高清视频，那这台黑白墨水屏终端完全不适合你，请不要买。]][[明确边界价值|我们故意砍掉了浏览器和一切弹窗，只为了服务一类人——想在两小时内不受打扰地写完三千字的创作者]]。[[明确期望|我们宁愿提前劝退需求不匹配的用户，也要把核心体验做到极致。]]",
        },
        "ai_invocation": {
            "prompt": "Adopt a Radical Candor / Direct Feedback tone (坦诚直给反馈): state the core truth or gap plainly without sugarcoating or compliment-sandwich padding, separate the issue strictly from personal blame, and pair blunt honesty with genuine care and a clear standard forward.",
            "negative_guardrails": "禁止人身攻击或居高临下指责；禁止为了不得罪人而把核心问题含糊带过。",
            "parameters": {"honesty": "Direct, zero sugarcoating", "target": "Behavior/mechanism, never character", "intent": "Explicit care for reader's outcome"},
        },
        "pairs_with": ["ls-style-founder-letter", "ls-style-mckinsey-brief", "ls-rhet-concession-pivot"],
        "focus_note": "去粉饰直指事实 + 对事不对人 + 清晰边界期望",
    },
    {
        "id": "ls-tone-curious-exploratory",
        "name": "好奇探索共创",
        "aliases": ["Curious & Exploratory", "Open Inquiry Co-Creation Tone"],
        "dimension": "tone",
        "branch": "relational-expressive",
        "summary": "以低防御、开放假设与真诚好奇的姿态抛砖引玉，邀请读者一起推演尚未定论的问题边界，激发高质量讨论。",
        "distinguishing_features": [
            "把观点标定为“阶段性工作假设”而非终极定论，主动亮出尚未想透的盲区",
            "高频使用开放式共创句式（“一个有意思的观察是……”“如果反过来想，会不会……”）",
            "天然降低沟通防御心理，极适合头脑风暴、RFC 征求意见、社区共创与播客对谈",
        ],
        "production_use_cases": ["早期产品构想与技术 RFC 征求反馈", "社区开放讨论帖与共创问卷", "跨学科头脑风暴与探索性随笔"],
        "facets": {"formality": "casual", "temperature": "balanced", "density": "airy", "abstraction": "mixed", "medium_fit": "spoken_social"},
        "specimens": {
            "workplace": "[[开放假设|最近我们在 40 人团队里试着做了一个小实验：停掉每周耗时 60 小时的周五周报，换成实时异步看板。]][[亮出探索边界|目前看来阻塞暴露快了不少，但我们也在好奇一个问题——当大家不再需要每周集中复盘一次，长期的阶段性思考会不会变少？]][[邀请共创|你们团队有没有遇到过类似的取舍？很想听听不同的解法。]]",
            "product": "[[开放假设|如果我们把一台 1999 元的写作设备做得极度“残缺”——只有黑白墨水屏、砍掉浏览器和所有通知，创作者的产出真的会翻倍吗？]][[亮出探索边界|首批内测的数据很有意思，但我们也仍在摸索：在纯粹离线的环境里，查资料的最小摩擦接口到底该怎么设计？]][[邀请共创|如果你每天都在写长文，你会希望它保留哪唯一一个联网能力？]]",
        },
        "ai_invocation": {
            "prompt": "Adopt a Curious & Exploratory tone (好奇探索共创): frame current insights as working hypotheses rather than final verdicts, openly surface genuine open questions, and invite the reader into low-ego collaborative thinking.",
            "negative_guardrails": "禁止故作无知或毫无干货的空泛提问；必须先拿出自己有洞察的初步观察再邀请共创。",
            "parameters": {"stance": "Low-ego working hypothesis", "energy": "Curious & collaborative", "closing": "1 concrete open question"},
        },
        "pairs_with": ["ls-tone-warm-peer", "ls-rhythm-dialogue-qa", "ls-narr-tradeoff-matrix"],
        "focus_note": "阶段性工作假设 + 坦诚暴露开放问题 + 邀请共创",
    },

    # ==================== 03. NARRATIVE (+2 -> 12) ====================
    {
        "id": "ls-narr-tradeoff-matrix",
        "name": "多方案权衡推演",
        "aliases": ["Options & Trade-offs RFC Arc", "Structured Decision Matrix Narrative"],
        "dimension": "narrative",
        "branch": "persuasion-logic",
        "summary": "面对无完美解的复杂决策时，先定锚评估标尺，再客观并列 2–3 个备选方案的收益与代价，最后给出推荐选择及可逆/回退条件。",
        "distinguishing_features": [
            "绝不假装推荐方案零缺点：每个选项都对称列出“获得什么”与“牺牲什么”",
            "明确标出核心决策权重（如交付速度 > 汇报完整性）与试错回退阈值",
            "显著减少评审会议上的无意义拉扯，让反对者看到自己的顾虑已被严肃评估",
        ],
        "production_use_cases": ["技术架构 RFC 与选型评审", "产品重大路线图取舍提案", "个人职业/商业重大决策备忘录"],
        "facets": {"formality": "professional", "temperature": "cool", "density": "dense", "abstraction": "analytical", "medium_fit": "workplace_doc"},
        "specimens": {
            "workplace": "[[方案并列权衡|围绕 40 人团队的进度同步，我们评估了三个方案：方案 A（保留周报）汇报工整，但每周固定消耗 60 小时且风险滞后；方案 B（全员日会）响应最快，但每天打断深度开发；方案 C（实时异步看板 + 周一 15 分钟异常对齐）初期需建立更新习惯，却能兼顾零打断与当日暴露阻塞。]][[推荐与回退条件|综合研发专注度权重，推荐方案 C；若四周内卡片更新率低于 85%，再回退至轻量双周报。]]",
            "product": "[[方案并列权衡|关于这台 1999 元墨水屏终端的联网形态，我们权衡了两条路径：路径 A（内置完整浏览器）上手门槛低、参数好看，但会立刻瓦解专注心智；路径 B（彻底移除浏览器，仅保留一键云同步）会劝退泛娱乐用户，却能守住深度写作的极致纯净。]][[推荐与回退条件|基于核心人群的专注度权重，我们坚定选择路径 B，并仅在未来收到高频刚需时评估受限词典插件。]]",
        },
        "ai_invocation": {
            "prompt": "Structure the argument as an Options & Trade-offs RFC Arc (多方案权衡推演): present 2–3 concrete candidate options symmetrically with both their upside and explicit cost, state the governing decision criterion, recommend one option clearly, and specify the concrete rollback or revisit trigger.",
            "negative_guardrails": "禁止设置“稻草人选项”（把其他方案写得一无是处来衬托推荐方案）；推荐方案必须也交代清楚真实代价。",
            "parameters": {"structure": "Options (Pro/Con) → Governing Criterion → Recommendation + Rollback Trigger", "fairness": "Symmetric trade-off evaluation"},
        },
        "pairs_with": ["ls-style-tech-docs", "ls-tone-skeptical-analytical", "ls-rhet-concession-pivot", "ls-rhythm-modular-scannable"],
        "focus_note": "对称拆解多方案利弊 → 明确权重 → 推荐与回退条件",
    },
    {
        "id": "ls-narr-chronicle-milestone",
        "name": "时间轴演进复盘",
        "aliases": ["Chronological Milestone Arc", "Inflection-Point Evolution"],
        "dimension": "narrative",
        "branch": "story-sequence",
        "summary": "以 3–4 个关键时间拐点为锚，清晰展示事物如何从早期形态一步步演化到今天的必然结果，赋予当下决定历史纵深感。",
        "distinguishing_features": [
            "不记流水账，只抽取改变轨迹的 3 个关键阶段（早期有效 → 规模拐点失效 → 新范式跃迁）",
            "用清晰的时间标记（“一年前……上季度……今天……”）建立不可逆的演进因果链",
            "让读者自然理解“不是以前做错了，而是阶段变了，所以必须升级”",
        ],
        "production_use_cases": ["年度复盘与创始人公开信", "产品架构演进史与版本里程碑", "行业趋势变迁深度文章"],
        "facets": {"formality": "professional", "temperature": "balanced", "density": "moderate", "abstraction": "concrete", "medium_fit": "long_read"},
        "specimens": {
            "workplace": "[[阶段1·早期有效|两年前团队只有 10 个人时，一封周五周报曾帮我们高效对齐所有进展。]][[阶段2·规模拐点|但当团队扩编至 40 人后，同样的制度变成了每周吞噬 60 小时、且掩盖三天阻塞的沉重负担。]][[阶段3·范式跃迁|今天，我们正式停用周报、切入实时异步看板——这不是推翻过去，而是协同方式随团队规模完成的必然进化。]]",
            "product": "[[阶段1·早期有效|十年前，我们渴望把写作、搜索、社交全塞进一块屏幕，那是效率工具的聚合时代。]][[阶段2·过载拐点|过去三年，无休止的弹窗与标签页却让深度写作变得越来越奢侈。]][[阶段3·范式跃迁|今天这台定价 1999 元、回归黑白墨水屏且移除浏览器的写作终端，正是效率工具从“大而全”走向“专而纯”的新起点。]]",
        },
        "ai_invocation": {
            "prompt": "Structure the piece as a Chronological Milestone Arc (时间轴演进复盘): trace 3 clear inflection points (when the old approach worked → the scale/context shift where it broke → today's necessary evolution) so the current decision feels like a natural, inevitable progression rather than an abrupt reversal.",
            "negative_guardrails": "禁止写成平铺直叙的日期流水账；每个时间节点必须解释“阶段变化如何触发下一次演进”。",
            "parameters": {"beats": "Past fit → Inflection breakdown → Present evolution", "tone_effect": "Historical inevitability without blaming the past"},
        },
        "pairs_with": ["ls-style-founder-letter", "ls-style-economist-essay", "ls-rhythm-long-short-wave"],
        "focus_note": "3 个演进拐点（曾有效 → 规模失效 → 今日必然跃迁）",
    },

    # ==================== 04. RHETORIC (+1 -> 11) ====================
    {
        "id": "ls-rhet-concession-pivot",
        "name": "让步转折锚定",
        "aliases": ["Concession & Pivot", "Preemptive Trade-off Framing"],
        "dimension": "rhetoric",
        "branch": "clarity-framing",
        "summary": "在读者开口质疑前，主动先大方承认本方方案的真实代价或短板，再以“但正因如此”瞬间转折锚定核心优势，可信度倍增。",
        "distinguishing_features": [
            "先退半步（“诚然，这样做确实会牺牲 X”），瞬间缴械读者的防御与挑刺心理",
            "转折词精准有力（“但也正因为守住了这一条，才换来了 Y”），把短板与核心价值绑定为因果一体",
            "避免王婆卖瓜式的单向吹嘘，展现成熟、客观且经得起推敲的说服力",
        ],
        "production_use_cases": ["高客单价/强取舍产品的定位说明", "管理层变革沟通与提案答辩", "深度评论与公关危机坦诚回应"],
        "facets": {"formality": "professional", "temperature": "balanced", "density": "moderate", "abstraction": "mixed", "medium_fit": "workplace_doc"},
        "specimens": {
            "workplace": "[[主动让步|诚然，取消 40 人团队的周五周报、改用实时异步看板后，管理者确实少了一份周五傍晚可以一口气读完的“精美汇总报告”；]][[反手锚定|但正因为省掉了每周 60 小时的包装时间，团队才第一次把所有真实阻塞都暴露在了当天就能解决的窗口里。]]",
            "product": "[[主动让步|不可否认，售价 1999 元却既没有彩色屏幕也没有浏览器，在参数表上看起来确实不够“划算”；]][[反手锚定|但也正因为硬件层面彻底关掉了娱乐与网页的入口，它才成了书桌上唯一一台打开就能让你连续写完两小时的机器。]]",
        },
        "ai_invocation": {
            "prompt": "Apply Concession & Pivot (让步转折锚定): preemptively acknowledge the most real, tangible trade-off or limitation of your own proposal ('Admittedly, this sacrifices X...'), then pivot immediately ('yet it is precisely that constraint that unlocks Y') to turn the trade-off into proof of credibility.",
            "negative_guardrails": "禁止假装让步实则自夸（如“我们唯一的缺点就是太完美”）；所承认的代价必须真实、坦诚。",
            "parameters": {"move": "Honest Concession → Causal Pivot → Core Value Lock", "credibility_boost": "High"},
        },
        "pairs_with": ["ls-style-founder-letter", "ls-tone-candid-direct", "ls-narr-tradeoff-matrix"],
        "focus_note": "抢先承认真实代价 + 因果转折锁定核心价值",
    },

    # ==================== 05. RHYTHM (+1 -> 8) ====================
    {
        "id": "ls-rhythm-parallel-cadence",
        "name": "排比鼓点递进节奏",
        "aliases": ["Anaphora & Parallel Cadence", "Rhythmic Escalation"],
        "dimension": "rhythm",
        "branch": "pacing-architecture",
        "summary": "通过连续 3–4 组相同句头或同构对称短句层层叠加声律势能，在末句破格收束，专用于演讲高潮、宣言与品牌大片旁白。",
        "distinguishing_features": [
            "重复相同的引导词（“不再……不再……不再……”“当……当……当……”）制造强烈听觉鼓点",
            "语义逐拍递进（从表象到深层、从小处到大局），绝不原地同义反复",
            "最后一拍主动打破对称结构，用一句干脆定论完成势能释放",
        ],
        "production_use_cases": ["发布会 Keynote 演讲高潮段落", "品牌年度宣言视频旁白", "团队动员信与愿景收尾"],
        "facets": {"formality": "professional", "temperature": "warm_sharp", "density": "airy", "abstraction": "concrete", "medium_fit": "spoken_social"},
        "specimens": {
            "workplace": "[[排比鼓点1|不再为了周五的表格去拼凑昨天的记忆，]][[排比鼓点2|不再让 60 小时的创造力耗散在重复的抄写里，]][[排比鼓点3|不再等到项目延期才看见早已存在的暗礁。]][[破格定调|40 人的团队切换实时异步看板——让进展自己说话，把时间还给行动。]]",
            "product": "[[排比鼓点1|没有跳动的红点催促你回头，]][[排比鼓点2|没有无尽的标签页拉扯你的视线，]][[排比鼓点3|没有多余的算法替你决定下一秒该看什么。]][[破格定调|1999 元，一块黑白墨水屏——这一次，整张书桌只听你一个人的。]]",
        },
        "ai_invocation": {
            "prompt": "Write with Anaphora & Parallel Cadence (排比鼓点递进节奏): build rhetorical momentum using 3 escalating parallel clauses sharing the same opening anchor ('No longer... No longer... No longer...'), progressing from surface friction to deeper meaning, then break the pattern with one crisp, grounded payoff sentence.",
            "negative_guardrails": "禁止把同一个意思换三个近义词原地打转；禁止全篇通篇排比导致疲劳煽情，仅用于开篇定调或结尾高潮。",
            "parameters": {"parallel_beats": "3 escalating identical-lead clauses", "release": "1 pattern-breaking payoff line", "scope": "Climax/manifesto sections only"},
        },
        "pairs_with": ["ls-tone-manifesto-bold", "ls-style-apple-launch", "ls-rhet-rule-of-three"],
        "focus_note": "3 拍同构句头层层递进 + 末句破格释放势能",
    },
]

# +22 curated symmetric contrasts_with pairs:
# covers all 8 new v3.0 items (>= 2 each) AND raises all 9 previously-1-contrast items to >= 2
LS_V3_CONTRAST_PAIRS = [
    ("ls-style-product-ux-microcopy", "ls-style-tech-docs", "两者都追求零歧义、高可执行性的产品功能文字", "产品界面微文案活在按钮/空状态/报错等像素受限区域，必须一句话给结论和下一步动作；现代技术文档面向系统学习与排查，展开完整步骤、前置条件与参数表。"),
    ("ls-style-product-ux-microcopy", "ls-style-apple-launch", "两者都极度精炼、少废话且围绕产品体验", "产品界面微文案服务于“用起来零障碍”的交互指引；极简科技宣发体服务于“买单前的向往感与品牌溢价”。"),
    ("ls-style-founder-letter", "ls-style-ap-newswire", "两者常用于发布企业或产品的重大决定", "创始人公开信用坦诚第一人称交代纠结、取舍与长期信念；客观新闻通稿严格用第三人称 5W1H 播报事实并把观点放进引语。"),
    ("ls-style-founder-letter", "ls-style-mckinsey-brief", "两者都是高层常用的战略级书面体裁", "麦肯锡咨询简报追求去个人化、结论先行与指标拆解；创始人公开信刻意保留个人温度、反思过程与长期价值观定锚。"),
    ("ls-tone-candid-direct", "ls-tone-diplomatic-tactful", "两者都用于处理分歧、拒绝对方或给出负面反馈", "外交式委婉优先照顾体面与缓冲摩擦，层层过渡；坦诚直给反馈面向高信任团队，直接去掉包装说核心事实，同时明示关心对方结果。"),
    ("ls-tone-candid-direct", "ls-tone-decisive-executive", "两者都干脆直接、绝不拖泥带水", "高管拍板强调权责归属与下达指令；坦诚直给反馈强调平等对话中的真实直言与共同成长标准。"),
    ("ls-tone-curious-exploratory", "ls-tone-socratic-mentor", "两者都善用提问引导思考而非直接塞答案", "启发式导师站在更有经验的教练位提供诊断框架；好奇探索共创站在平等探索位，坦承自己也没有最终答案并邀请共创。"),
    ("ls-tone-curious-exploratory", "ls-tone-skeptical-analytical", "两者都会对现有方案提出未解问题", "审慎质疑剖析聚焦红队挑刺与防守风险边界；好奇探索共创聚焦开放假设与激发新可能性的正向推演。"),
    ("ls-narr-tradeoff-matrix", "ls-narr-dialectic-synthesis", "两者都不只讲单一立场，而是并列呈现多方视角", "正反合辩证升维在两种对立观点中提炼出超越两者的第三层新框架；多方案权衡推演在 2–3 个具体落地方案间量化利弊、按权重拍板并设回退条件。"),
    ("ls-narr-tradeoff-matrix", "ls-narr-prep-pyramid", "两者都是高频职场决策与评审论证骨架", "PREP 适合立场已定、需要单刀直入说服听众的场景；多方案权衡推演适合争议较大、必须展示“为什么不选另外两个方案”的评审场景。"),
    ("ls-narr-chronicle-milestone", "ls-narr-star-postmortem", "两者都按时间先后梳理真实经历与变化", "STAR 复盘聚焦单一项目的“瓶颈→动作→量化结果”闭环归因；时间轴演进复盘拉长视距，通过 3 个时代/规模拐点解释范式跃迁的历史必然性。"),
    ("ls-narr-chronicle-milestone", "ls-narr-before-after-bridge", "两者都通过今昔对比突出改变的价值", "前后对照架桥直接对比旧痛点与新状态两帧画面以促成转化；时间轴演进复盘展开三阶段演化因果，肯定过去在当时的合理性。"),
    ("ls-rhet-concession-pivot", "ls-rhet-steelman-reframe", "两者都会先承认对方或对立面的合理之处再反转", "钢铁侠重构是帮“反对者的论点”补强到最硬再升维反驳；让步转折锚定是主动坦白“己方方案的真实代价”，再把代价因果绑定为核心优势。"),
    ("ls-rhet-concession-pivot", "ls-rhet-myth-vs-reality", "两者都通过认知转折来建立强烈说服力", "迷思粉碎是直接推翻大众的错误直觉（旧认知是错的）；让步转折是承认批评者的顾虑确实存在（顾虑是对的），但证明换来的核心收益更值。"),
    ("ls-rhythm-parallel-cadence", "ls-rhet-rule-of-three", "两者都高频使用“三拍递进”来增强感染力", "三段式递进是藏在句内的修辞结构（如三个短语阶梯递增）；排比鼓点递进节奏是跨整句的宏观声律排布，靠重复句头层层蓄力并在末句破格收束。"),
    ("ls-rhythm-parallel-cadence", "ls-rhythm-staccato-punch", "两者都具备极强的节拍感与现场动员能量", "短句连击靠极短单句密集砸点制造紧迫感；排比鼓点靠同构长短句头排比蓄势，更具仪式感与宏大宣讲气场。"),
    ("ls-tone-urgent-action", "ls-tone-manifesto-bold", "两者都拥有极高的行动号召能量与紧迫张力", "紧迫动员指令面向具体截止时间与眼前危机，强调“立刻按步骤止损”；宣言式宏大立意面向长期愿景，号召听众加入一场价值变革。"),
    ("ls-narr-zoom-in-out", "ls-narr-in-medias-res", "两者开篇都拒绝平铺直叙的抽象背景，直接把读者拉进具体画面", "从高潮切入倒叙聚焦单一冲突瞬间的悬念张力；微观切口宏观升维以普通小人物/小细节起手，核心在镜头平滑拉远至时代或行业结构规律。"),
    ("ls-rhet-rhetorical-question", "ls-rhythm-dialogue-qa", "两者都在文中频繁出现问号与互动感", "反问蓄力破局用不需回答的尖锐设问逼出共鸣与情绪势能；对话式设问推进把全文拆成“读者追问—作者作答”的平实双人聊天节奏。"),
    ("ls-tone-accountable-apology", "ls-tone-candid-direct", "两者都要求零借口、不粉饰地直面坏消息与失误", "坦诚直给反馈用于日常协作中指出偏差与对齐期望；诚恳担责致歉专用于“己方已造成实质损失或失误”时的正式认错与补偿闭环。"),
    ("ls-narr-inverted-pyramid", "ls-narr-scqa", "两者都是高频专业信息组织的开篇结构", "SCQA 先铺垫情境与冲突再引出方案（适合立项说服）；倒金字塔零铺垫首句直接全量抛核心事实（适合新闻通稿与突发快报）。"),
    ("ls-narr-before-after-bridge", "ls-narr-pas-copy", "两者都是高转化的产品与变革说服弧线", "PAS 痛点放大刻意把痛点写痛、制造紧迫感再给解药；前后对照架桥重点描绘“改变后的理想画面”，靠向往感而非焦虑感驱动行动。"),
    ("ls-narr-zoom-in-out", "ls-narr-chronicle-milestone", "两者都能把具体事件升维出宏大格局与纵深感", "微观切口宏观升维沿“空间尺幅”由一个具体细节平滑拉远至行业/时代规律；时间轴演进复盘沿“时间纵轴”通过 3 个拐点交代范式演化的历史必然性。"),
    ("ls-rhet-rhetorical-question", "ls-rhet-myth-vs-reality", "两者都常用于开篇打破读者惯性、制造强烈认知冲击", "反问蓄力破局用无需作答的尖锐设问直接施压与蓄势；迷思粉碎先平实说出大众深信的直觉常识，再用底层因果干脆翻盘。"),
    ("ls-rhythm-dialogue-qa", "ls-rhythm-modular-scannable", "两者都通过显性分段标记大幅降低长文阅读阻力", "高扫读模块化短段用加粗标签服务 5 秒速扫检索（职场文档）；对话式设问推进用“读者追问—作者作答”的模拟聊天节奏维持沉浸式追读（科普/口播）。"),
]

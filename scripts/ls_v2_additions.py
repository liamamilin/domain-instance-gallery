#!/usr/bin/env python3
"""
Language & Style Gallery v2.0 additions:
  +11 high-frequency practical writing archetypes across all 5 dimensions (41 -> 52)
  +20 curated symmetric contrasts_with pairs (30 -> 50 pairs, 100 directed links)
"""

LS_V2_NEW_ITEMS = [
    # ==================== 01. REGISTER (+3 -> 13) ====================
    {
        "id": "ls-style-apple-launch",
        "name": "极简科技品牌宣发体",
        "aliases": ["Apple Launch Copy", "Minimalist Product Marketing Prose"],
        "dimension": "register",
        "branch": "literary-media",
        "summary": "以克制物理感动词、极简主谓短句与“把减法说成奢侈品”的自信定力，打造高溢价科技与设计产品官网文案。",
        "distinguishing_features": [
            "用具体感官与物理动作替代空洞技术参数（不说“低蓝光刷新率”，而说“像摊开一页干净的纸”）",
            "频繁采用“短主句 + 轻巧转折副句”的极简节奏，自带留白与高端溢价感",
            "从不贬低竞品或大喊“超高性价比”，而是笃定地定义新标准",
        ],
        "production_use_cases": ["硬件/SaaS 产品官网首屏与功能页", "新品发布会 Keynote 讲稿", "极简消费品牌宣传册"],
        "facets": {"formality": "professional", "temperature": "balanced", "density": "airy", "abstraction": "concrete", "medium_fit": "spoken_social"},
        "specimens": {
            "workplace": "[[定义新标准|协同本该如此轻盈。]]40 人的产品团队告别冗长的周五周报，迎来一目了然的实时异步看板。[[物理感体验|进展随手可见，阻塞即刻点亮，每周 60 小时重新回到创造本身]]。少一份汇报表单，[[克制收尾|多一整段专注前行的力量]]。",
            "product": "[[定义新标准|为纯粹的思考而生。]]一块类纸黑白墨水屏，一副清脆的实体键盘，仅此而已。[[物理感体验|我们拿走了浏览器，静音了所有弹窗，只留下一张随时为你亮起的安静书桌]]。定价 1999 元，[[克制收尾|少即是多，这一次，彻底如此]]。",
        },
        "ai_invocation": {
            "prompt": "Write in Minimalist Tech Brand Launch Copy (Apple-style 极简科技品牌宣发体): translate technical specs into tactile human experience using crisp, airy sentences and confident understatement. Frame intentional constraints as luxury features; never shout discounts, attack competitors, or stuff buzzwords.",
            "negative_guardrails": "禁止使用“性价比之王/全网最低/吊打友商”等叫卖词；禁止堆砌晦涩硬件参数缩写。",
            "parameters": {"diction": "Tactile, plain, confident", "rhythm": "Airy headline + crisp payoff", "framing": "Constraints as craftsmanship", "hype": "Restrained confidence"},
        },
        "pairs_with": ["ls-tone-manifesto-bold", "ls-rhet-contrast-antithesis", "ls-rhythm-airy-whitespace"],
        "focus_note": "定义新标准 + 感官物理动词 + 减法溢价感",
    },
    {
        "id": "ls-style-ap-newswire",
        "name": "客观新闻通稿体",
        "aliases": ["AP News Wire Style", "Objective Press Release Prose"],
        "dimension": "register",
        "branch": "editorial-pro",
        "summary": "遵循标准通讯社新闻规范：导语首句浓缩 5W1H 核心事实，全程第三人称客观引述，便于媒体直接摘编转发。",
        "distinguishing_features": [
            "首段（Lead）一句话完整交代谁、何时、做了什么、核心数字与直接影响",
            "主观评价绝不以作者口吻说出，而是严格放进“相关负责人表示……”的直接或间接引语中",
            "用词平实克制、时间地点明确、绝无第一人称“我们”与情绪叹号",
        ],
        "production_use_cases": ["企业重大发布与融资新闻通稿", "对外官方公告与合作声明", "行业快讯与事实简报"],
        "facets": {"formality": "formal", "temperature": "cool", "density": "dense", "abstraction": "concrete", "medium_fit": "workplace_doc"},
        "specimens": {
            "workplace": "[[5W1H导语|本周，一家 40 人规模的产品研发团队宣布正式停用传统周五书面周报，全面启用实时异步进度看板以提升跨职能协作效率。]]据团队内部测算，此举预计每周可节省约 60 小时重复汇总工时，并将阻塞项暴露周期由平均 3.2 天缩短至当日。[[引语归属|该团队负责人表示，新机制旨在将成员精力从静态总结回归至实时问题解决。]]",
            "product": "[[5W1H导语|一款定价人民币 1999 元、主打无干扰写作的黑白电子墨水屏终端今日正式发布，该产品出厂移除网页浏览器及消息推送功能。]]资料显示，该终端配备实体键盘并支持一键加密同步至云端文档库，主要面向长文作者与学术研究人员。[[引语归属|产品团队称，通过硬件层面的功能克制，希望为用户提供零打断的深度输入环境。]]",
        },
        "ai_invocation": {
            "prompt": "Write in Objective AP News Wire Style (客观新闻通稿体): pack the core 5W1H facts and primary metric into the opening lead sentence in strict third-person voice. Attribute all opinions or intentions exclusively to named spokespeople ('the team stated...'), avoid first-person 'we' and marketing adjectives, and order subsequent facts by descending importance.",
            "negative_guardrails": "禁止使用第一人称“我们荣幸宣布”；禁止在客观叙述中夹带“划时代/重磅震撼”等营销修饰词。",
            "parameters": {"perspective": "Strict 3rd-person wire style", "lead": "5W1H in sentence 1", "attribution": "Quotes for all opinions", "hype": "Zero"},
        },
        "pairs_with": ["ls-tone-clinical-objective", "ls-narr-inverted-pyramid", "ls-rhythm-modular-scannable"],
        "focus_note": "首句 5W1H 事实导语 + 第三人称 + 引语归属",
    },
    {
        "id": "ls-style-feynman-explainer",
        "name": "费曼式降维科普体",
        "aliases": ["Feynman Clear Explainer", "Zero-Jargon Teaching Prose"],
        "dimension": "register",
        "branch": "editorial-pro",
        "summary": "假定读者聪明但不懂本行黑话：用剥洋葱式的直觉阶梯，把复杂机制拆解成“听一遍就能讲给别人听”的清晰逻辑。",
        "distinguishing_features": [
            "每引入一个陌生机制，必须先给生活直觉锚点，再给准确名称（先懂原理，后记名词）",
            "善用“你可以把它想象成……”“换句话说，核心其实就一件事”消除理解卡顿",
            "绝不为了显得高深而保留多余术语，也不为了通俗而牺牲底层因果准确性",
        ],
        "production_use_cases": ["面向外行的技术与商业科普长文", "新员工/非专业干系人概念培训", "知识类视频与书籍核心原理段"],
        "facets": {"formality": "casual", "temperature": "balanced", "density": "moderate", "abstraction": "concrete", "medium_fit": "long_read"},
        "specimens": {
            "workplace": "[[直觉起手|为什么 40 个人的团队取消周报，反而更能看清进度？]]你可以把传统周报想象成每周五拍一张静态照片：[[原理拆解|它只能告诉你过去发生了什么，却挡不住周二就埋下的坑]]。而实时异步看板更像一扇透明玻璃窗——谁推进到哪一步、哪儿卡住了，随时抬头就能看见。[[一句话浓缩|换句话说，它省掉的不是沟通，而是把“事后补作业”换成了“过程本身就可见”]]。",
            "product": "[[直觉起手|为什么一台 1999 元、连浏览器都没有的黑白墨水屏机器，反而能帮你写得更快？]]秘密不在硬件有多强，而在大脑的工作方式：[[原理拆解|每次你切出去回一条消息或查一个网页，大脑都需要十几分钟才能重新回到刚才的思路深处]]。这台终端用物理方式把诱惑关在门外，[[一句话浓缩|本质上是在替你省下反复“重启注意力”的隐形耗电]]。",
        },
        "ai_invocation": {
            "prompt": "Write in Feynman Clear Explainer Style (费曼式降维科普体): treat the reader as intelligent but unfamiliar with insider jargon. Explain the underlying mechanism from first principles using everyday intuition before naming technical terms, step cleanly from 'why it happens' to 'how it works', and distill the core insight into one unforgettable plain-language takeaway.",
            "negative_guardrails": "禁止用专业术语解释专业术语；禁止居高临下把读者当小学生哄。",
            "parameters": {"order": "Intuition first → Mechanism → Plain takeaway", "jargon": "Translated immediately", "audience": "Smart non-specialist"},
        },
        "pairs_with": ["ls-rhet-concrete-analogy", "ls-tone-socratic-mentor", "ls-rhythm-dialogue-qa"],
        "focus_note": "生活直觉破题 + 底层机制拆解 + 零黑话浓缩",
    },

    # ==================== 02. TONE (+3 -> 12) ====================
    {
        "id": "ls-tone-diplomatic-tactful",
        "name": "外交式高情商委婉",
        "aliases": ["Diplomatic & Tactful Pushback", "Graceful Boundary Setting"],
        "dimension": "tone",
        "branch": "relational-expressive",
        "summary": "在拒绝不合理需求、给出负面反馈或跨部门博弈时，先肯定对方善意与共同目标，再温和却坚定地划出边界与替代方案。",
        "distinguishing_features": [
            "采用「对齐共同目标 → 客观说明现实约束 → 给出折中/替代方案」三步缓冲",
            "把分歧从“我和你对立”转化为“我们共同面对资源/时间约束”，保住双方体面",
            "礼貌但不软弱——底线与“不能做什么”依然清晰可见，绝不模糊让步",
        ],
        "production_use_cases": ["拒绝跨部门临时加塞需求邮件", "向上管理同步延期与取舍", "商务谈判与客户委婉拒单"],
        "facets": {"formality": "professional", "temperature": "balanced", "density": "moderate", "abstraction": "mixed", "medium_fit": "workplace_doc"},
        "specimens": {
            "workplace": "[[对齐共同目标|非常理解大家希望保留周五周报，来确保管理层对 40 人团队的进展心里有底]]。[[客观约束与边界|不过从近期复盘来看，每周 60 小时的汇总成本确实挤压了核心交付进度，因此我们这次不再继续沿用文本周报]]。[[建设性替代|为了同样满足全局可见的需求，我们把所有关键里程碑和阻塞项都同步进了实时异步看板，随时欢迎查阅，周一例会也会集中对齐异常项]]。",
            "product": "[[对齐共同目标|非常感谢大家对这台 1999 元墨水屏终端提出“加上浏览器”的建议，这确实能让单机功能看上去更全面]]。[[客观约束与边界|但在反复权衡后，我们决定坚持出厂不预装浏览器，以守住深度写作者最看重的零干扰体验]]。[[建设性替代|如果写作中确实需要查资料，建议搭配一键云同步功能，在电脑端完成检索后再回到墨水屏专注成稿]]。",
        },
        "ai_invocation": {
            "prompt": "Adopt a Diplomatic & Tactful Pushback tone (外交式高情商委婉): validate the other party's underlying goal or good intent first; state the constraint and firm boundary objectively without blame or defensiveness; and offer a constructive alternative path that preserves mutual respect.",
            "negative_guardrails": "禁止阴阳怪气或居高临下；禁止为了礼貌而把“拒绝”说得含糊不清导致对方误以为答应了。",
            "parameters": {"arc": "Validate Goal → Firm Objective Boundary → Constructive Alternative", "face_saving": "High", "clarity_of_no": "Unambiguous"},
        },
        "pairs_with": ["ls-style-mckinsey-brief", "ls-tone-warm-peer", "ls-narr-scqa"],
        "focus_note": "对齐共同目标 + 坚定清晰边界 + 体面替代方案",
    },
    {
        "id": "ls-tone-accountable-apology",
        "name": "诚恳担责致歉",
        "aliases": ["Accountable & Humble Apology", "Zero-Excuse Ownership Tone"],
        "dimension": "tone",
        "branch": "relational-expressive",
        "summary": "面对失误、延期或服务中断时的最高信任修复语态：零借口直接认错、交代清晰根因、给出立刻生效的止损与防复发措施。",
        "distinguishing_features": [
            "第一句直接承担责任（“这是我们的失误”），绝不使用“如果给您带来不便深表歉意”式甩锅假道歉",
            "客观交代真实根因与影响范围，不推诿给“不可抗力”或个别员工",
            "落脚于具体的补偿/修复动作与防止再犯的系统性改动",
        ],
        "production_use_cases": ["线上事故与服务中断致歉公告", "项目延期/交付失误对外说明", "客户投诉高层诚恳回信"],
        "facets": {"formality": "formal", "temperature": "balanced", "density": "moderate", "abstraction": "concrete", "medium_fit": "workplace_doc"},
        "specimens": {
            "workplace": "[[零借口担责|过去半年，我们在 40 人团队里沿用繁琐的周五周报，导致大家每周多花了 60 小时做重复整理，却依然没能提前暴露项目阻塞——这是我在协作流程设计上的失职。]][[根因与止损|我误把“收到文字总结”当成了“掌握真实进展”。即日起我们正式停用周报，全部切换至实时异步看板]]，过渡期所有配置与迁移支持由我负责到位。",
            "product": "[[零借口担责|对于首批购买 1999 元墨水屏写作终端、却因宣传页说明不够醒目而误以为内置浏览器的用户，我们诚恳致歉，这是我们信息披露不够透明的责任。]][[根因与止损|我们设计这款产品的初衷是提供零干扰纯写作环境，但理应在下单前做出更明确的功能边界提示]]。即日起我们已更新详情页标注，并为所有有疑虑的首批用户开通 30 天无理由全额退货通道。",
        },
        "ai_invocation": {
            "prompt": "Adopt an Accountable & Humble Apology tone (诚恳担责致歉): own the mistake plainly in sentence 1 with zero excuses or conditional phrasing ('sorry if you felt...'). State the honest root cause and scope of impact transparently, then commit to concrete remediation and systemic prevention steps.",
            "negative_guardrails": "禁止使用“给您带来不便敬请谅解/由于客观原因”等公关推诿套话；禁止过度卑微煽情。",
            "parameters": {"ownership": "Unconditional first-sentence ownership", "excuses": "Zero", "remediation": "Concrete fix + prevention"},
        },
        "pairs_with": ["ls-narr-star-postmortem", "ls-tone-empathetic-reassuring", "ls-style-ap-newswire"],
        "focus_note": "首句零借口担责 + 透明根因 + 明确止损补偿",
    },
    {
        "id": "ls-tone-socratic-mentor",
        "name": "启发式导师教练",
        "aliases": ["Socratic Mentor & Coach", "Reflective Guiding Voice"],
        "dimension": "tone",
        "branch": "rational-authoritative",
        "summary": "不急于直接塞给标准答案，而是用精准的思考框架与追问帮对方看清盲区、自己做出高质量判断。",
        "distinguishing_features": [
            "温和沉稳的经验者视角，提供观察棱镜（“不妨从两个问题切入”），而非直接发号施令",
            "把决策权与思考成就感留给对方，激发深层自驱力",
            "适合 1-on-1 辅导、教学反馈、咨询陪伴与深度方法论写作",
        ],
        "production_use_cases": ["团队成员 1-on-1 成长反馈", "深度教程与训练营导师点评", "个人决策思考引导指南"],
        "facets": {"formality": "professional", "temperature": "balanced", "density": "airy", "abstraction": "mixed", "medium_fit": "long_read"},
        "specimens": {
            "workplace": "[[提供观察棱镜|在决定 40 人团队要不要取消周五周报之前，不妨先问自己两个问题]]：第一，过去一个月里，有多少关键决策是真正靠读周报做出来的？第二，如果把大家每周花掉的 60 小时拿回来，团队最值得投入的方向是什么？[[留白交权|当你把实时异步看板当成一面镜子去对照这两个答案时，取舍其实就已经非常清楚了]]。",
            "product": "[[提供观察棱镜|判断这台 1999 元、没有浏览器的黑白墨水屏终端值不值得买，别急着去和全能平板比参数]]。试着回顾过去一周：你写不出东西，究竟是因为缺信息检索工具，还是因为手边的屏幕太容易把你拉走？[[留白交权|想明白你真正卡住的那一环，你就知道自己需要的是一台多功能终端，还是一个纯粹的写作边界]]。",
        },
        "ai_invocation": {
            "prompt": "Adopt a Socratic Mentor & Coach tone (启发式导师教练): offer a calm, structured lens and 1–2 probing diagnostic questions that help the reader spot their own blind spots and arrive at a grounded decision themselves, rather than handing down rigid orders.",
            "negative_guardrails": "禁止变成故弄玄虚的鸡汤大师；所提思考框架必须具体、可操作、直指核心变量。",
            "parameters": {"role": "Calm guiding mentor", "method": "Diagnostic lens + 1–2 core questions", "agency": "Kept with the reader"},
        },
        "pairs_with": ["ls-style-feynman-explainer", "ls-rhet-rhetorical-question", "ls-rhythm-dialogue-qa"],
        "focus_note": "提供诊断棱镜 + 精准引导追问 + 尊重自主判断",
    },

    # ==================== 03. NARRATIVE (+2 -> 10) ====================
    {
        "id": "ls-narr-inverted-pyramid",
        "name": "倒金字塔事实递减",
        "aliases": ["Inverted Pyramid Structure", "Top-Loaded Fact Reporting"],
        "dimension": "narrative",
        "branch": "persuasion-logic",
        "summary": "按信息重要度严格由高到低排列：第一句全盘托出最核心事实，随后依次展开关键细节与次要背景，任意截断都不丢主干。",
        "distinguishing_features": [
            "顶层（第 1 句）承载全部核心新闻事实（谁/做了什么/核心数字），绝不卖关子",
            "中层补充直接原因、范围边界与关键支撑数据",
            "底层放置历史背景或延伸参考——读者只读前 30% 也能 100% 掌握要闻",
        ],
        "production_use_cases": ["对外新闻稿与重要运营公告", "突发事件/故障快报", "高信息密度行业简讯"],
        "facets": {"formality": "formal", "temperature": "cool", "density": "dense", "abstraction": "concrete", "medium_fit": "workplace_doc"},
        "specimens": {
            "workplace": "[[核心要闻|40 人产品团队今日起全面取消周五周报，改用实时异步看板同步进度，预计每周释放 60 小时工时。]][[关键支撑|新规要求成员在任务状态变化当日更新卡片，阻塞超 24 小时须标红并 @ 依赖方，仅保留周一 15 分钟异常项对齐会。]][[延伸背景|该团队此前已连续两年沿用共享表格汇总周报，此次调整源于上季度跨组阻塞响应偏慢的复盘结论。]]",
            "product": "[[核心要闻|售价 1999 元的极简黑白墨水屏写作终端今日正式发售，系统彻底移除网页浏览器与通知推送。]][[关键支撑|机身重 380 克，配备实体低噪键盘与 14 天续航，支持一键将 Markdown 文稿加密同步至云端。]][[延伸背景|开发团队历时 14 个月打磨该硬件，此前曾针对 30 位职业作者开展两轮封闭内测。]]",
        },
        "ai_invocation": {
            "prompt": "Structure the text as an Inverted Pyramid (倒金字塔事实递减): front-load the single most essential fact package (Who, What, Key Number) into sentence 1, follow with critical operational details in sentence 2, and relegate historical context to the end so the piece remains complete even if truncated halfway.",
            "negative_guardrails": "禁止把关键结果藏在最后一段；禁止用铺垫故事延误核心事实披露。",
            "parameters": {"order": "Most critical facts → Key details → Background", "truncation_safe": "Yes, readable from top 30%"},
        },
        "pairs_with": ["ls-style-ap-newswire", "ls-tone-clinical-objective", "ls-rhythm-modular-scannable"],
        "focus_note": "首句全量核心事实 → 关键细节 → 末段延伸背景",
    },
    {
        "id": "ls-narr-star-postmortem",
        "name": "STAR 复盘归因结构",
        "aliases": ["STAR / Postmortem Causal Arc", "Context-Action-Result Review"],
        "dimension": "narrative",
        "branch": "story-sequence",
        "summary": "以「背景目标（S/T）→ 关键动作（A）→ 量化结果与沉淀（R）」严密还原因果链路，专用于项目复盘、履历陈述与事故分析。",
        "distinguishing_features": [
            "严格区分“客观背景”“团队实际采取的动作”与“可归因的量化结果”，拒绝混为一谈",
            "动作段用强动词精确描述改变了什么机制，结果段给出前后对比基线数字",
            "尾句提炼一条可复用的组织经验或教训，完成复盘闭环",
        ],
        "production_use_cases": ["季度项目复盘与线上事故 Postmortem", "求职简历与晋升答辩案例", "B2B 客户落地案例拆解"],
        "facets": {"formality": "professional", "temperature": "cool", "density": "dense", "abstraction": "concrete", "medium_fit": "workplace_doc"},
        "specimens": {
            "workplace": "[[S/T·背景目标|面对 40 人团队每周耗费 60 小时写周报、且阻塞项平均滞后 3.2 天暴露的瓶颈，我们需要在不降低透明度的前提下压缩协作摩擦。]][[A·关键动作|我们停用了周五文本周报，上线实时异步看板并设定“状态变更当日更新 + 超 24 小时标红升级”规则。]][[R·量化结果|试运行四周后，周报耗时归零，跨组阻塞平均响应时间缩短至 4 小时，团队按期交付率提升 22%。]]",
            "product": "[[S/T·背景目标|针对创作者在通用电脑上频频被网页与弹窗打断、单次专注时长不足 15 分钟的痛点，团队立项打造专职写作硬件。]][[A·关键动作|我们在 1999 元成本线内采用黑白墨水屏配实体键盘，并在固件层彻底裁剪浏览器与第三方通知服务。]][[R·量化结果|30 位内测作者两周内单次连续写作时长提升 2.4 倍，首发批次 48 小时内售罄。]]",
        },
        "ai_invocation": {
            "prompt": "Structure the review using the STAR / Postmortem Causal Arc (Situation/Task → Action → Quantified Result): concisely frame the baseline bottleneck, detail the exact structural Actions taken using active verbs, and close with before-vs-after quantified Results and one transferable takeaway.",
            "negative_guardrails": "禁止把“做了很多努力”当成结果；结果段必须与背景段的基线问题直接对应。",
            "parameters": {"beats": "Situation/Task → Action → Quantified Result", "causality": "Strict baseline-to-outcome link"},
        },
        "pairs_with": ["ls-style-mckinsey-brief", "ls-tone-accountable-apology", "ls-rhet-data-humanize"],
        "focus_note": "基线瓶颈 → 关键机制动作 → 前后量化结果闭环",
    },

    # ==================== 04. RHETORIC (+2 -> 10) ====================
    {
        "id": "ls-rhet-myth-vs-reality",
        "name": "迷思粉碎反常识",
        "aliases": ["Myth vs. Reality Inversion", "Counter-Intuitive Debunking"],
        "dimension": "rhetoric",
        "branch": "clarity-framing",
        "summary": "先精准点出大众深信不疑的“默认常识（迷思）”，再用硬核机制或数据一刀翻盘，制造强烈的认知刷新感。",
        "distinguishing_features": [
            "迷思句必须说中读者的真实直觉（“大多数人以为……”），而非编造没人相信的蠢话",
            "翻转句干脆利落（“但真相恰恰相反……”），紧跟一个令人拍案的底层原因",
            "极强的信息增益与传播力，适合专栏开篇、科普拆解与产品教育",
        ],
        "production_use_cases": ["行业误区科普与深度专栏破题", "新品类心智教育文案", "演讲认知颠覆开场"],
        "facets": {"formality": "professional", "temperature": "warm_sharp", "density": "moderate", "abstraction": "mixed", "medium_fit": "spoken_social"},
        "specimens": {
            "workplace": "[[常见迷思|大多数管理者以为，取消周报会让 40 人的团队失去纪律、进度变成一笔糊涂账。]][[反常识翻盘|但真实运行下来的结果恰恰相反：周报才是掩盖风险的最大温床]]——因为它允许问题潜伏到周五再被漂亮措辞包裹；换成实时异步看板后，阻塞当天就会亮红灯，团队的透明度反而翻了一倍。",
            "product": "[[常见迷思|人们总以为，提升写作效率的办法是买一台性能更强、屏幕更炫、能同时开二十个窗口的超级电脑。]][[反常识翻盘|但决定你能不能写完稿子的，从来不是算力，而是阻力]]——这台 1999 元、砍掉浏览器的黑白墨水屏终端之所以让人文思泉涌，恰恰是因为它把“分心”的成本提高到了无穷大。",
        },
        "ai_invocation": {
            "prompt": "Apply Myth vs. Reality Inversion (迷思粉碎反常识): open by naming a widely held, intuitive belief that sounds reasonable on the surface; then cleanly invert it ('in reality, the exact opposite is true') backed by a crisp causal mechanism or empirical fact.",
            "negative_guardrails": "禁止攻击根本没人相信的假常识；翻盘后的结论必须有坚实逻辑支撑，而非哗众取宠。",
            "parameters": {"move": "Common Belief → Clean Inversion → Causal Proof", "effect": "High cognitive surprise & retention"},
        },
        "pairs_with": ["ls-style-feynman-explainer", "ls-tone-provocative-contrarian", "ls-style-internet-sharp"],
        "focus_note": "精准命名直觉迷思 + 干脆反转 + 底层因果佐证",
    },
    {
        "id": "ls-rhet-aphorism-compression",
        "name": "格言警句凝练",
        "aliases": ["Aphorism & Principle Compression", "Epigrammatic Takeaway"],
        "dimension": "rhetoric",
        "branch": "sensory-impact",
        "summary": "将一段复杂的实践洞察蒸馏成 10–22 字高度凝练的原创原则句，脱离上下文依然成立且自带传播穿透力。",
        "distinguishing_features": [
            "高度压缩：删去全部具体案例名词，只保留放之四海而皆准的底层规律",
            "结构紧实、动词精准，读起来有“被钉在墙上的原则”般的质感",
            "通常置于段落或全文最末，作为压轴点题，绝不整篇堆满格言造成说教感",
        ],
        "production_use_cases": ["深度文章与演讲压轴金句", "团队工程/产品核心原则手册", "品牌 Slogan 与书腰推荐语"],
        "facets": {"formality": "professional", "temperature": "cool", "density": "airy", "abstraction": "analytical", "medium_fit": "long_read"},
        "specimens": {
            "workplace": "40 人的产品团队停用周五周报、切换实时异步看板，省下的不只是每周 60 小时工时，更打破了“为了汇报而整理”的惯性。说到底，[[警句凝练|当过程本身足够透明，事后的总结就不再是刚需]]。",
            "product": "一台售价 1999 元、只有黑白墨水屏且没有浏览器的写作终端，看似在参数表上做尽了减法，却精准回应了数字时代最昂贵的稀缺品。[[警句凝练|在一切都在争夺注意力的时代，克制本身就是最高级的功能]]。",
        },
        "ai_invocation": {
            "prompt": "Apply Aphorism & Principle Compression (格言警句凝练): distill the underlying universal truth of the passage into one razor-sharp 10–22 character closing principle that stands on its own without context. Use at most one aphorism per section so it lands with maximum weight.",
            "negative_guardrails": "禁止套用陈旧名人名言或空洞心灵鸡汤；禁止连续堆砌多句格言导致油腻说教。",
            "parameters": {"length": "10–22 chars", "placement": "Closing anchor sentence", "frequency": "Max 1 per section"},
        },
        "pairs_with": ["ls-style-economist-essay", "ls-style-classic-chinese-modern", "ls-rhythm-long-short-wave"],
        "focus_note": "抽离具体细节 + 10–22 字原创底层原则压轴",
    },

    # ==================== 05. RHYTHM (+1 -> 7) ====================
    {
        "id": "ls-rhythm-airy-whitespace",
        "name": "单句留白呼吸节奏",
        "aliases": ["Airy Single-Line Pacing", "White-Space Breathing Cadence"],
        "dimension": "rhythm",
        "branch": "pacing-architecture",
        "summary": "以高频分段与大量视觉留白放慢阅读流速，让每一句关键表达独立悬浮在纸面上，自带真诚、笃定与深呼吸感。",
        "distinguishing_features": [
            "每段仅 1–2 句，不加粗标签也不编号，靠空行本身的静默停顿制造情感重量",
            "兼顾手机竖屏零压迫感阅读与致用户长信的真诚仪式感",
            "与带加粗锚点的职场模块化短段不同，它追求“慢下来读进去”，而非“5 秒扫完走人”",
        ],
        "production_use_cases": ["创始人致用户/致团队公开信", "高端品牌故事页与产品发售长文", "移动端深度随笔与个人专栏"],
        "facets": {"formality": "casual", "temperature": "balanced", "density": "airy", "abstraction": "concrete", "medium_fit": "spoken_social"},
        "specimens": {
            "workplace": "[[独立呼吸段1|从这周五开始，我们不再写周报了。]]\n\n[[独立呼吸段2|40 个人的团队，每周花 60 小时把做过的事重新抄一遍，其实大家都累了。]]\n\n实时异步看板已经上线。进展随时可见，卡点当天就解决。\n\n[[留白轻收|把周五的傍晚，还给真正重要的事。]]",
            "product": "[[独立呼吸段1|1999 元，一块黑白墨水屏，没有浏览器。]]\n\n[[独立呼吸段2|我们知道，它看起来不够“全能”。]]\n\n但当你真正想写完一篇文章时，全能往往是最温柔的干扰。\n\n[[留白轻收|按下开机键，这一次，只和文字待在一起。]]",
        },
        "ai_invocation": {
            "prompt": "Write with Airy Single-Line Pacing (单句留白呼吸节奏): give key thoughts room to breathe using generous paragraph breaks (1–2 crisp sentences per paragraph) with zero bold lead-in labels or bullet lists. Let the white space itself slow the reader down and add quiet emotional weight.",
            "negative_guardrails": "禁止加上“一、二、三”或加粗职场标签破坏呼吸留白感；禁止把所有短句变成碎片电报口号。",
            "parameters": {"paragraph_length": "1–2 sentences", "formatting": "Plain text + generous blank lines", "no_scaffolding": "No bold lead-ins or bullets"},
        },
        "pairs_with": ["ls-style-apple-launch", "ls-style-classic-chinese-modern", "ls-tone-warm-peer"],
        "focus_note": "1–2 句独立成段 + 无标签大留白 + 放慢阅读流速",
    },
]

# +22 curated symmetric contrasts_with pairs:
# covers all 11 new v2.0 items AND raises contrast density for sparse v1.0 items
LS_V2_CONTRAST_PAIRS = [
    # New Register contrasts
    ("ls-style-apple-launch", "ls-style-hemingway-iceberg", "两者都极简、克制、少形容词且重留白", "苹果宣发体服务于商业价值传递与产品溢价感（善用感官物理动词定义新标准）；海明威极简体服务于冷峻文学白描，绝不推销产品。"),
    ("ls-style-apple-launch", "ls-style-internet-sharp", "两者都适合短平快的新媒体与产品传播", "极简科技宣发体从容笃定、绝不制造焦虑或攻击他人；锐利新媒体短评体靠反常识钩子与强冲突抓停屏注意力。"),
    ("ls-style-ap-newswire", "ls-style-academic-paper", "两者都严格采用第三人称客观正式语域", "新闻通稿体首句甩 5W1H 事实并借引语表态，面向公众与媒体；学术论文体强调研究方法、审慎限定词（Hedging）与局限性，面向同行评审。"),
    ("ls-style-ap-newswire", "ls-style-legal-precise", "两者都高度正式、精确且零情绪色彩", "新闻通稿体追求清晰易懂地播报已发生事实；法务契约体追求穷尽权责边界、强制义务词与除外条款以防止争议。"),
    ("ls-style-feynman-explainer", "ls-style-tech-docs", "两者都在帮读者把复杂事情弄明白", "费曼科普体解决“为什么如此”的认知理解门槛（用生活直觉讲原理）；现代技术文档体解决“具体怎么操作”的执行摩擦（直接给步骤与规则）。"),
    ("ls-style-feynman-explainer", "ls-style-spoken-script", "两者都通俗易懂、去书面腔且亲切", "费曼科普体核心在于“由浅入深拆解底层原理”；极简口播体核心在于“听觉节奏、一口气短意群与耳朵友好度”。"),
    # New Tone contrasts
    ("ls-tone-diplomatic-tactful", "ls-tone-warm-peer", "两者都温和友善、注重维护合作关系", "温和同行协作者用于顺畅协作时的轻松同步；外交式委婉专用于“拒绝、负反馈、守底线”的博弈场景，核心是在体面中守住明确边界。"),
    ("ls-tone-diplomatic-tactful", "ls-tone-decisive-executive", "两者都在职场中明确划定边界与决定", "高管拍板直接自上而下定调并承担后果；外交式委婉用于平级或对外沟通，先对齐共同目标再给建设性替代方案。"),
    ("ls-tone-accountable-apology", "ls-tone-empathetic-reassuring", "两者都用于化解焦虑、不满与信任危机", "共情安抚型侧重先接住对方情绪与变革顾虑；诚恳担责致歉专用于“确实犯了错”，核心是首句零借口认错 + 透明根因 + 实质补偿。"),
    ("ls-tone-socratic-mentor", "ls-tone-skeptical-analytical", "两者都高频使用追问来穿透表象", "审慎质疑剖析是在红队评审中挑出隐性风险与二阶代价；启发式导师教练是在陪伴辅导中提供诊断棱镜，帮对方自己想透决策。"),
    ("ls-tone-socratic-mentor", "ls-tone-warm-peer", "两者都不居高临下说教，让读者感到舒适", "温和同行站在身旁一起出主意；启发式导师刻意留出思考空间，用精准框架提问而不替对方做决定。"),
    # New Narrative contrasts
    ("ls-narr-inverted-pyramid", "ls-narr-prep-pyramid", "两者都把最重要的内容放在第一句", "倒金字塔按“事实重要度”递减播报（新闻/公告），任意截断不失主干；PREP 按“观点→理由→例证→重申”闭环论证（说服/答辩）。"),
    ("ls-narr-star-postmortem", "ls-narr-hero-journey-compact", "两者都记录了“从困境到结果”的完整过程", "STAR 复盘结构理性客观，聚焦基线指标、机制动作与量化归因；转变弧线偏感性故事，刻意突出“试错低谷”与“顿悟时刻”的人性共鸣。"),
    ("ls-narr-star-postmortem", "ls-narr-scqa", "两者都是高频职场结构化叙事骨架", "SCQA 用于事前“立项说服”（引出将要做的方案）；STAR 复盘用于事后“成果归因”（还原已做动作带来的真实变化）。"),
    # New Rhetoric contrasts
    ("ls-rhet-myth-vs-reality", "ls-rhet-steelman-reframe", "两者都在回应并翻转一种既有观点", "迷思粉碎针对“大众常见直觉误区”干脆翻盘；钢铁侠重构针对“严肃反对者的最强论点”，先充分肯定对方再升维换标尺。"),
    ("ls-rhet-aphorism-compression", "ls-rhet-understatement-punch", "两者都是高级文章常用的压轴收束技法", "格言警句凝练把洞察升华为放之四海而皆准的抽象原则句；克制留白反高潮故意压低音量轻描淡写，靠音量反差制造余震。"),
    ("ls-rhet-aphorism-compression", "ls-rhet-contrast-antithesis", "两者都极易产出可被截图转发的金句", "排比对偶反差靠“不是A而是B”的镜像结构劈开边界；格言警句凝练不依赖二元对称，而是将底层因果压缩成一句独立定律。"),
    # New Rhythm contrasts + boosting v1.0 sparse items
    ("ls-rhythm-airy-whitespace", "ls-rhythm-modular-scannable", "两者都采用极短段落来降低屏幕阅读压力", "高扫读模块化短段用加粗锚点与结构标签追求 5 秒速扫（职场文档）；单句留白呼吸节奏剥离一切标签，靠空行放慢流速营造真诚仪式感。"),
    ("ls-rhythm-airy-whitespace", "ls-rhythm-staccato-punch", "两者都视觉稀疏、单句简短有力", "短句连击靠句号密打制造紧迫鼓点与冲击波；单句留白呼吸靠大段空行放慢节奏，情绪更沉静从容。"),
    ("ls-style-newyorker-feature", "ls-style-classic-chinese-modern", "两者都兼具极高的文学质感与从容叙事节奏", "纽约客特稿体偏客观记者视角，用具体人物动作与对话推进故事；当代散文雅致体偏第一人称沉思，重器物起兴与汉语声调韵律。"),
    ("ls-rhet-show-dont-tell", "ls-rhet-data-humanize", "两者都旨在把枯燥信息变成读者有体感的证据", "细节白描用可拍摄的动作与感官画面替代形容词；数据人性化转译把精确数字折算成时间、人力或日常消费尺度。"),
    ("ls-rhet-rule-of-three", "ls-rhythm-listicle-atomic", "两者都通过平行结构让多点信息更易记忆", "三段式递进藏在流畅句内，靠严格三拍阶梯递增制造演讲爆发力；原子化清单分行排布，靠严格同词性开头追求最低检索成本。"),
]

# -*- coding: utf-8 -*-
"""Module 09 Experimentation & Evidence Patterns — Part 2 (30 items: qualitative/demand 6, metrics-inference 12, biases-traps 12) + symmetric contrast pairs."""

EXP_ITEMS_PART2 = [
    # ==================== 3. qualitative-discovery / demand-pricing-probe (6) ====================
    {
        "id": "exp-qul-mom-test",
        "name": "妈妈测试深度访谈",
        "aliases": ["The Mom Test Interview", "Past-Behavior Discovery"],
        "entity_type": "qualitative_method",
        "dimension": "qualitative-discovery",
        "branch": "demand-pricing-probe",
        "taxonomy_path": ["质性验证与原型探针", "需求探针与认知深访"],
        "summary": "彻底禁止问“你觉得这个点子好不好 / 上线后你会不会买”，转而只追问受访者**过去已经发生过的真实行为、花过的时间与掏过的钱**，剥离客套赞美与虚假承诺，验证问题是否真实存在。",
        "distinguishing_features": [
            "三条铁律：谈论对方的生活而非你的创意；追问过去的具体事实而非未来假设；少说多听并索取微小真实承诺（时间/预付/引荐）",
            "一句“我觉得超棒，上线我肯定买”毫无证据价值；一句“我上个月为了解决这事花了 ¥800 买了套烂软件还自己写了脚本”才是硬证据",
            "极低成本（10–15 次 30 分钟深访），是 0→1 独立产品立项与避开伪需求的首选滤网"
        ],
        "production_use_cases": [
            "独立产品与创业项目写第一行代码前的痛点真伪验证",
            "B2B 客户预算归属、采购流程与现有替代方案摸底",
            "排查“为什么用户调研全说好，上线却没人付钱”"
        ],
        "facets": {
            "causal_strength": "exploratory_signal",
            "sample_requirement": "micro_qual",
            "decision_stage": "problem_discovery",
            "primary_output": "behavior_insight",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Draft a Mom Test customer discovery script: forbid pitching the solution or asking 'would you buy this?'; focus strictly on past concrete events, current workarounds, time/money already spent, and ask for a tangible next-step commitment (intro, deposit, or calendar slot).",
            "negative_guardrails": "严禁在访谈前半段推销自己产品或诱导对方说“听起来不错”，客套赞美是创业者最贵的毒药。",
            "parameters": {"rule": "Past facts > Future promises", "sample": "10–15 target interviews"}
        },
        "pairs_with": ["exp-qul-contextual-inquiry", "exp-qul-fake-door", "exp-qul-pre-mortem"],
        "invalidation_note": "失效条件：忍不住提前推销点子诱发礼貌性赞美，或只访谈了熟人/同行而非真实付费决策人。"
    },
    {
        "id": "exp-qul-fake-door",
        "name": "假门与落地页需求探针",
        "aliases": ["Fake Door / Painted Door Test", "Smoke-Test Landing Page"],
        "entity_type": "qualitative_method",
        "dimension": "qualitative-discovery",
        "branch": "demand-pricing-probe",
        "taxonomy_path": ["质性验证与原型探针", "需求探针与认知深访"],
        "summary": "在真正投入数月研发前，先在产品内放置一个功能入口按钮或搭建单页官网 + 预约/预购按钮，用真实点击率与留资/定金转化率检验“用户是否真的愿意为这个承诺付出行动”。",
        "distinguishing_features": [
            "相比口头问卷，用真实行为成本（点击、留邮箱、甚至支付可退定金）把“嘴上说想要”和“真的愿意用”区分开来",
            "伦理底线：用户点击后必须立即坦诚告知“功能正在打磨中，留下邮箱享早鸟免费/优先体验”，绝不能伪造报错欺骗用户",
            "高点击率只证明“标题和卖点很诱人”，并不保证做出来的实际体验能留住人"
        ],
        "production_use_cases": [
            "评估 3 个候选新功能或独立 SaaS 创意哪个真实需求最旺",
            "测试不同价值主张文案与定价档位的真实点击意向",
            "极小团队在立项评审前用 48 小时获取行为级市场信号"
        ],
        "facets": {
            "causal_strength": "exploratory_signal",
            "sample_requirement": "mid_cohort",
            "decision_stage": "problem_discovery",
            "primary_output": "behavior_insight",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Design a Painted-Door / Smoke-Test Landing Page experiment: expose a clear value proposition and high-intent CTA (waitlist/pre-order) to targeted traffic, measure click-through and email/deposit conversion, and show a transparent 'coming soon + early-bird reward' modal upon click.",
            "negative_guardrails": "禁止高频对同一批核心老用户滥用假门按钮（会严重透支品牌信任），也禁止点击后假装 404 报错。",
            "parameters": {"signal": "Click + Email / Deposit commitment", "ethics": "Transparent coming-soon + reward"}
        },
        "pairs_with": ["exp-qul-wizard-of-oz", "exp-qul-five-second", "exp-qul-mom-test"],
        "invalidation_note": "失效条件：仅测出“标题党点击好奇心”而非长期复购价值，或频繁假门引发老用户信任反噬。"
    },
    {
        "id": "exp-qul-wizard-of-oz",
        "name": "绿野仙踪人工模拟原型",
        "aliases": ["Wizard of Oz Prototype", "Concierge MVP"],
        "entity_type": "qualitative_method",
        "dimension": "qualitative-discovery",
        "branch": "demand-pricing-probe",
        "taxonomy_path": ["质性验证与原型探针", "需求探针与认知深访"],
        "summary": "前端呈现极简交互界面（或聊天框），后台暂不写复杂算法/AI/自动化引擎，而是由团队成员在幕后纯人工实时处理并交付结果，用几天时间验证“假如这台魔法机器造出来了，用户是否真的高频复用并愿意付费”。",
        "distinguishing_features": [
            "最适合验证昂贵的 AI Agent、复杂推荐算法与自动化工作流产品，避免花半年训模型却发现用户根本不需要该输出形态",
            "人工幕后履约的过程中，团队还能直接积累最珍贵的真实 Prompt、边界案例（Edge Cases）与高质量微调数据集",
            "与 Concierge（礼宾式，明着告诉用户是人工服务）的区别在于：Wizard of Oz 隐藏了人工环节以测试真实自动化交互预期"
        ],
        "production_use_cases": [
            "AI 助手、智能投顾、自动剪辑/研报生成等高研发成本产品冷启动",
            "验证复杂双边撮合平台在写调度算法前的真实撮合转化率",
            "收集真实用户输入分布以反推后端工程与算法架构边界"
        ],
        "facets": {
            "causal_strength": "exploratory_signal",
            "sample_requirement": "micro_qual",
            "decision_stage": "problem_discovery",
            "primary_output": "behavior_insight",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Scope a Wizard-of-Oz Prototype test for 15–30 early adopters: build a lightweight front-end submission UI, execute the backend intelligence manually behind the curtain within an agreed SLA, log every edge case and repeat-usage rate before writing automation code.",
            "negative_guardrails": "切勿把“人工超水平贴身服务”带来的满意误判成“粗制滥造的自动化脚本”也能达到同样留存。",
            "parameters": {"goal": "Validate real outcome value before engineering", "bonus": "Collects golden edge-case data"}
        },
        "pairs_with": ["exp-qul-fake-door", "exp-qul-contextual-inquiry", "exp-qul-diary-study"],
        "invalidation_note": "失效条件：幕后人工质量远超后续真实算法上限（过度承诺），导致自动化上线后体验断崖下跌。"
    },
    {
        "id": "exp-qul-van-westendorp",
        "name": "价格敏感度四问测算",
        "aliases": ["Van Westendorp Price Sensitivity Meter (PSM)", "WTP Range Probe"],
        "entity_type": "qualitative_method",
        "dimension": "qualitative-discovery",
        "branch": "demand-pricing-probe",
        "taxonomy_path": ["质性验证与原型探针", "需求探针与认知深访"],
        "summary": "向 100–300 名目标客群展示清晰价值主张后，依次询问四个锚点价格——“便宜到怀疑质量 / 划算到超值 / 有点贵但仍考虑 / 贵到绝不买”，绘出四条累积分布交点曲线，锁定可接受定价区间与最优价格点（OPP）。",
        "distinguishing_features": [
            "绕开直接问“你愿意出多少钱”（用户永远故意报最低价）的博弈心理，用四维心理边界框出真实支付意愿（WTP）走廊",
            "四个关键交点：PMC（边际过廉点，低于此怀疑质量）、PME（边际过贵点，高于此大面积流失）、OPP（最优价格点）与 IDP（无差异点）",
            "适合在正式做线上定价 A/B 测试前先缩小 3–4 个合理候选价位，避免盲目试错"
        ],
        "production_use_cases": [
            "新 SaaS、AI 会员或课程产品上线前的初始定价走廊摸底",
            "区分不同客群（个人版 vs 团队版）的支付意愿断层",
            "搭配真实支付页分流实验确定最终零售价"
        ],
        "facets": {
            "causal_strength": "exploratory_signal",
            "sample_requirement": "mid_cohort",
            "decision_stage": "problem_discovery",
            "primary_output": "behavior_insight",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Design a Van Westendorp Price Sensitivity survey (n=150–300 target buyers): ask the 4 price thresholds (Too Cheap, Bargain, Expensive, Too Expensive), clean inconsistent responses, plot cumulative intersections (PMC, OPP, IDP, PME), and narrow candidates for live checkout testing.",
            "negative_guardrails": "严禁对毫无同类参照物的全新颠覆品类直接迷信问卷价格数字（受访者缺乏锚点会胡乱填数），也禁止忽略非目标羊毛党样本。",
            "parameters": {"intersections": "PMC / OPP / IDP / PME", "sample": "100–300 qualified target users"}
        },
        "pairs_with": ["exp-qul-kano-survey", "exp-qul-fake-door", "exp-onl-ab-classic"],
        "invalidation_note": "失效条件：问卷仅测口头意愿存在假设偏差（Hypothetical Bias），且全新无参照品类受访者无心理锚点。"
    },
    {
        "id": "exp-qul-kano-survey",
        "name": "Kano 功能优先级双问法",
        "aliases": ["Kano Model Survey", "Functional-Dysfunctional Feature Probe"],
        "entity_type": "qualitative_method",
        "dimension": "qualitative-discovery",
        "branch": "demand-pricing-probe",
        "taxonomy_path": ["质性验证与原型探针", "需求探针与认知深访"],
        "summary": "对每个候选功能同时问正向（“如果有它你感觉如何”）与反向（“如果没有它你感觉如何”）两道配对题，将需求精准映射为**基本型（Must-Be）、期望型（Performance）、兴奋型（Delighter）与无差异型（Indifferent）**。",
        "distinguishing_features": [
            "打破“把所有用户想要的功能按投票数排序”的线性谬误：基本型（如导出无乱码）做再好也不会让人尖叫，但不做直接流失；兴奋型不做没人骂，做了立刻口碑引爆",
            "能直接砍掉占研发排期 40%+ 的“无差异型”伪需求与甚至招致反感的“反向型（Reverse）”画蛇添足功能",
            "必须控制单次问卷测试功能数在 10–15 个以内，避免正反配对题过多引发受访者疲劳乱填"
        ],
        "production_use_cases": [
            "季度产品路线图（Roadmap）与大版本功能砍需求评审",
            "区分“必须补齐的底线短板”与“值得重兵押注的差异化卖点”",
            "付费档位功能切分（基本型放基础版、期望/兴奋型放 Pro 版）"
        ],
        "facets": {
            "causal_strength": "exploratory_signal",
            "sample_requirement": "mid_cohort",
            "decision_stage": "problem_discovery",
            "primary_output": "behavior_insight",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Construct a Kano Model Survey for 8–12 candidate features: pair functional ('if present') and dysfunctional ('if absent') 5-point questions, map responses via the Kano evaluation matrix into Must-Be, Performance, Delighter, Indifferent, and Reverse, and prioritize roadmap tiers.",
            "negative_guardrails": "禁止一次性塞入 40 个功能让受访者填 80 道重复题（后半段全是随机乱选噪声），也需注意兴奋型需求会随时间退化为基本型。",
            "parameters": {"categories": "Must-Be / Performance / Delighter / Indifferent", "cap": "<= 12 features per survey"}
        },
        "pairs_with": ["exp-qul-van-westendorp", "exp-qul-mom-test", "exp-qul-pre-mortem"],
        "invalidation_note": "失效条件：功能描述抽象难懂或题量过大引发答题疲劳，导致大量需求错误堆积在“无差异型”。"
    },
    {
        "id": "exp-qul-pre-mortem",
        "name": "事前验尸与证伪推演",
        "aliases": ["Pre-Mortem & Falsification Protocol", "Pre-Registration Red Team"],
        "entity_type": "qualitative_method",
        "dimension": "qualitative-discovery",
        "branch": "demand-pricing-probe",
        "taxonomy_path": ["质性验证与原型探针", "需求探针与认知深访"],
        "summary": "在实验开跑或项目立项前，先假设“3 个月后这个项目/实验彻底失败或结论被证伪”，让团队独立写下最致命的 3 个死因，并提前白纸黑字锁死实验主指标、样本量与“什么结果下立刻放弃”的预注册退出线。",
        "distinguishing_features": [
            "Gary Klein 提出的认知解药：把“假设失败已经发生”变成既定事实，绕过团队乐观偏差与迎合老板的群体沉默，让隐藏隐患提前浮出水面",
            "与科研界**预注册（Pre-Registration）**同源：在看到任何数据之前锁死成功标准与停止线，彻底堵死事后改口、挑指标圆谎（HARKing / p-Hacking）的后路",
            "零流量成本，却能拦截绝大多数“方向做反、指标选错、上线后无法收场”的昂贵实验"
        ],
        "production_use_cases": [
            "重大定价改版、核心架构迁移与高风险实验开跑前的立项评审",
            "锁死实验设计文档（One-Pager）中的唯一 OEC、护栏红线与决策树",
            "跨部门争议项目的低对抗风险对齐"
        ],
        "facets": {
            "causal_strength": "exploratory_signal",
            "sample_requirement": "micro_qual",
            "decision_stage": "problem_discovery",
            "primary_output": "validity_guard",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Run a Pre-Mortem & Pre-Registration session before launching the experiment: assume the launch failed catastrophically 90 days later, list top 5 failure mechanisms (confounders, guardrail breaks, user backlash), and lock pre-registered primary OEC, sample horizon, and kill criteria.",
            "negative_guardrails": "禁止流于形式只在口头讨论而不落盘文档——没有事前白纸黑字写下的退出线，事后必然演变成事后诸葛亮。",
            "parameters": {"core": "Assume failure already happened -> lock kill criteria", "anti": "Blocks HARKing & p-hacking"}
        },
        "pairs_with": ["exp-trp-p-hacking", "exp-met-oec-guardrail", "exp-qul-mom-test"],
        "invalidation_note": "失效条件：事前未真正落盘锁死成功/放弃标准，看到不利数据后又临时找借口修改评估口径。"
    },
    # ==================== 4. metrics-inference / power-decision (6) ====================
    {
        "id": "exp-met-power-mde",
        "name": "统计功效与最小可检测效应",
        "aliases": ["Statistical Power & MDE", "Sample Size Calculation"],
        "entity_type": "inference_framework",
        "dimension": "metrics-inference",
        "branch": "power-decision",
        "taxonomy_path": ["指标体系与统计推断", "统计功效与推断框架"],
        "summary": "在实验启动前，根据基线均值/方差、显著性水平（α=0.05）、目标统计功效（1-β=80%）与业务有意义的最小可检测效应（MDE），精确算出每组所需样本量与运行天数，从源头杜绝“跑了两周却根本测不出真效果”的无效实验。",
        "distinguishing_features": [
            "核心平方反比律：`n ∝ 1 / MDE²`——想检测的提升幅度缩小一半（如从 +4% 缩到 +2%），所需流量立刻暴涨 **4 倍**",
            "低功效实验（如 Power 仅 20%）的隐蔽灾难：不仅 80% 真改进测不出来，而且一旦偶然测出 p < 0.05，其估计提升幅度几乎必然被严重夸大（Winner's Curse / Type M Error）",
            "样本量不够时的四条正解：拉长周期、换用更灵敏的近端指标、上 CUPED 降方差，或干脆改做大刀阔斧的大改动（提高预期 MDE）"
        ],
        "production_use_cases": [
            "所有 A/B 实验立项文档（Design Doc）第一项必填可行性测算",
            "劝阻低流量业务在微调按钮颜色上浪费数周研发与等待时间",
            "评估引入 CUPED 降方差后可节省的实验周期天数"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "mid_cohort",
            "decision_stage": "ship_decision",
            "primary_output": "validity_guard",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Compute A/B test Statistical Power and Minimum Detectable Effect (MDE): given baseline conversion/variance, alpha=0.05, power=80%, and daily eligible traffic, output required sample size per arm, runtime in full weeks, and warn if MDE exceeds realistic business impact.",
            "negative_guardrails": "严禁拿实验结束后的观测效应反算“事后功效（Post-Hoc Power）”（数学上只是 p 值的冗余映射，毫无意义）。",
            "parameters": {"law": "n ∝ 16 * sigma^2 / MDE^2", "standard": "alpha=0.05, power=80%"}
        },
        "pairs_with": ["exp-onl-ab-classic", "exp-onl-cuped-variance", "exp-met-frequentist-ci", "exp-trp-base-rate"],
        "invalidation_note": "失效条件：低估真实指标方差（如忽视集群相关性或长尾分布）导致严重低估所需样本量。"
    },
    {
        "id": "exp-met-frequentist-ci",
        "name": "频率学派置信区间与 NHST",
        "aliases": ["Frequentist CI & NHST", "Two-Sample Welch t-Test"],
        "entity_type": "inference_framework",
        "dimension": "metrics-inference",
        "branch": "power-decision",
        "taxonomy_path": ["指标体系与统计推断", "统计功效与推断框架"],
        "summary": "基于零假设显著性检验（NHST）与 Welch 双样本 t 检验，同时报告点估计、95% 置信区间（CI）与 p 值——强调用**区间宽度与业务底线**做决策，而非只盯着“p 是否小于 0.05”的二元开关。",
        "distinguishing_features": [
            "正确解读 p 值：它是在“原假设成立（真实无差异）”前提下看到当前或更极端数据的概率，**绝不是**“方案 B 比 A 好的概率”",
            "95% 置信区间比 p 值信息量大得多：同样是不显著，`[-0.1%, +4.5%]` 说明可能大赚值得补样本，而 `[-0.2%, +0.2%]` 说明基本确定没戏可直接砍掉",
            "大流量下“统计显著 ≠ 业务有意义”：1000 万流量测出 +0.02% 显著（p=0.001），若维护成本远高于这点收益仍应果断拒绝"
        ],
        "production_use_cases": [
            "标准固定样本量 A/B 实验的最终结项汇报与上线评审",
            "非劣效性检验（Non-Inferiority Test：如重构代码只求置信区间下界不低于 -0.5%）",
            "科研论文与监管机构要求的标准可复现统计报告"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "large_traffic",
            "decision_stage": "ship_decision",
            "primary_output": "ate_ci",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Report Frequentist inference using Welch's two-sample t-test: always display point estimate, 95% confidence interval, and p-value side-by-side; judge practical significance against the Minimum Viable Effect rather than binary p < 0.05 alone.",
            "negative_guardrails": "严禁把“p = 0.25（不显著）”曲解为“证明了新版本完全没有负面影响”（证据缺失不等于无效应的证据）。",
            "parameters": {"display": "Point Lift + 95% CI + p-value", "pitfall": "p=0.04 is NOT 96% chance B wins"}
        },
        "pairs_with": ["exp-met-power-mde", "exp-met-bayesian-prob", "exp-onl-sequential-test"],
        "invalidation_note": "失效条件：将 p 值误读为“B 胜出概率”、将不显著误读为“零伤害”，或中途反复偷窥破坏 I 类错误率。"
    },
    {
        "id": "exp-met-bayesian-prob",
        "name": "贝叶斯后验与预期损失",
        "aliases": ["Bayesian A/B Inference", "Probability to Beat & Expected Loss"],
        "entity_type": "inference_framework",
        "dimension": "metrics-inference",
        "branch": "power-decision",
        "taxonomy_path": ["指标体系与统计推断", "统计功效与推断框架"],
        "summary": "将业务先验信念（Prior）与实时实验数据通过贝叶斯定理更新为参数后验分布，直接回答业务方最关心的问题：“B 胜过 A 的概率是多少（P(B > A)）”以及“如果现在选错上线 B，预期损失有多大（Expected Loss）”。",
        "distinguishing_features": [
            "天然对接商业风险决策：当“选错 B 的预期损失 < 业务容忍阈值 ε（如 0.05% 转化率）”时即可果断上线，沟通成本远低于解释频率学派 p 值",
            "可通过历史同类型实验沉淀的经验收缩先验（Empirical Bayes Shrinkage）有效抑制小样本极端夸张提升（缓解 Winner's Curse）",
            "警惕误区：贝叶斯并非“免疫偷窥的魔法”——如果使用无信息平坦先验且每天偷看 P(B>A) > 95% 就停，依然会产生大量错误决策"
        ],
        "production_use_cases": [
            "中小样本创业团队在“快速决策速度”与“可控犯错成本”间做权衡",
            "融合历史实验先验与地理增粉先验的 MMM / 多臂老虎机引擎",
            "向非统计背景高管直观呈现“胜率 + 95% 可信区间 + 最坏损失”"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "mid_cohort",
            "decision_stage": "ship_decision",
            "primary_output": "ate_ci",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Compute Bayesian A/B posterior inference: specify a weakly informative or historical shrinkage prior, derive posterior credible interval, P(B > A), and Expected Loss of choosing B; ship when Expected Loss drops below business tolerance epsilon.",
            "negative_guardrails": "严禁随意挑选偏向自己观点的主观强先验（Prior Hacking），或误以为贝叶斯框架下可以无视样本量与周周期。",
            "parameters": {"outputs": "P(B > A) + 95% Credible Interval + Expected Loss", "prior": "Historical shrinkage preferred"}
        },
        "pairs_with": ["exp-onl-mab-bandit", "exp-cau-mmm-media", "exp-met-frequentist-ci"],
        "invalidation_note": "失效条件：人为挑选过于乐观的主观先验操纵后验，或用平坦先验频繁偷看提前停机导致高错误率。"
    },
    {
        "id": "exp-met-multiple-fdr",
        "name": "多重检验校正与 FDR 控制",
        "aliases": ["Multiple Testing Correction", "Bonferroni vs Benjamini-Hochberg FDR"],
        "entity_type": "inference_framework",
        "dimension": "metrics-inference",
        "branch": "power-decision",
        "taxonomy_path": ["指标体系与统计推断", "统计功效与推断框架"],
        "summary": "当你同时测试 10 个版本、监控 20 个指标或切分 15 个细分人群时，至少出现 1 个假阳性的概率会从 5% 飙升至 64%；通过 Bonferroni（严控族错误率 FWER）或 Benjamini-Hochberg（控制错误发现率 FDR）动态收紧显著性门槛，守住整体可信度。",
        "distinguishing_features": [
            "直观对比：同时看 20 个独立随机指标，哪怕改动完全无效，也有 `1 - 0.95^20 = 64.2%` 概率至少撞出 1 个“p < 0.05 的假喜报”",
            "两种流派选型：高危不可逆发布（如医疗/核心支付）用严苛的 **Bonferroni / Holm**（α/m）；大规模探索筛选（如 100 个推荐特征/子群 Uplift）用更均衡的 **Benjamini-Hochberg FDR**",
            "最治本的办法仍然是事先收敛只设 1 个主指标（OEC），把校正压力降到最低"
        ],
        "production_use_cases": [
            "多臂实验（A/B/C/D/E）与多变量因子实验（MVT）结项检验",
            "实验看板同时展示 15–30 个细分人群切片或次级指标时的自动校正",
            "大规模特征筛选、基因/生物信息与多策略批量回测"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "large_traffic",
            "decision_stage": "retrospective_audit",
            "primary_output": "validity_guard",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Apply Multiple Testing Correction across m simultaneous metrics/variants/segments: use Holm-Bonferroni when strict Family-Wise Error Rate (FWER) is required for high-stakes decisions, or Benjamini-Hochberg (FDR at q=0.05–0.10) for exploratory discovery.",
            "negative_guardrails": "禁止把未校正的 20 个子指标里唯一亮绿灯的那个挑出来当主结论（Cherry-Picking）。",
            "parameters": {"fwer": "Bonferroni / Holm (alpha/m)", "fdr": "Benjamini-Hochberg (q=0.05)"}
        },
        "pairs_with": ["exp-onl-multivariate", "exp-cau-uplift-hte", "exp-trp-p-hacking"],
        "invalidation_note": "失效条件：只对最终写进报告的 3 个指标做校正，却隐藏了后台其实筛选过 50 个候选指标的事实。"
    },
    {
        "id": "exp-met-nonparametric",
        "name": "非参数与自助法重抽样",
        "aliases": ["Bootstrap & Permutation Test", "Mann-Whitney U / Quantile CI"],
        "entity_type": "inference_framework",
        "dimension": "metrics-inference",
        "branch": "power-decision",
        "taxonomy_path": ["指标体系与统计推断", "统计功效与推断框架"],
        "summary": "当业务指标严重偏态、呈多峰分布或目标统计量是中位数/P95 延迟/比值（没有简洁正态解析方差公式）时，用计算机有放回重抽样（Bootstrap）或随机置换标签（Permutation Test）直接构造经验分布与精确 p 值。",
        "distinguishing_features": [
            "完全摆脱“数据必须服从正态分布”的脆弱前提，对中小样本的延迟分位数（P90/P99）、转化漏斗比值与复杂自定义指标天然友好",
            "置换检验（Permutation Test）尤其适合只有 10–30 个城市/门店的聚类实验：直接穷举或随机打乱 10,000 次处理标签，产出无偏精确 p 值",
            "注意集群结构：如果随机单元是用户或城市，重抽样也必须按整户/整城做 **Cluster Bootstrap**，不可把同一用户的多次事件拆散重抽"
        ],
        "production_use_cases": [
            "P95/P99 页面加载延迟、API 响应耗时等分位数护栏指标显著性检验",
            "极度长尾、多零膨胀（Zero-Inflated）营收指标的中小样本稳健推断",
            "聚类数极少（如 16 个城市）的 Geo-Lift 与时间片实验精确置换检验"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "mid_cohort",
            "decision_stage": "ship_decision",
            "primary_output": "ate_ci",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Compute distribution-free inference via Cluster Bootstrap (B=5,000 resamples at the randomization unit) or Exact Permutation Test: output BCa 95% confidence intervals for skewed medians, P95 latency, or small-cluster experiments without normality assumptions.",
            "negative_guardrails": "严禁对存在集群相关性的多次事件做逐行普通 Bootstrap（必须按 randomization_unit 整块重抽）。",
            "parameters": {"methods": "BCa Bootstrap / Permutation / Mann-Whitney", "unit": "Resample at randomization unit"}
        },
        "pairs_with": ["exp-met-trimmed-winsor", "exp-met-ratio-delta", "exp-onl-cluster-geo"],
        "invalidation_note": "失效条件：重抽样粒度错配（按曝光行而非按用户/城市整块重抽），导致置信区间人为过窄。"
    },
    {
        "id": "exp-met-sensitivity-bounds",
        "name": "敏感性分析与稳健边界",
        "aliases": ["Sensitivity Analysis & E-Value", "Rosenbaum / Manski Bounds"],
        "entity_type": "inference_framework",
        "dimension": "metrics-inference",
        "branch": "power-decision",
        "taxonomy_path": ["指标体系与统计推断", "统计功效与推断框架"],
        "summary": "在观测因果研究或存在样本流失的实验中，不再只给一个脆弱点估计，而是反向定量测算：“一个未被观测到的混淆因子需要有多强（如 E-Value / Rosenbaum Γ），才能把当前观测到的因果效应彻底推翻归零？”",
        "distinguishing_features": [
            "把模糊的口水仗“万一有未观测混淆呢？”转化为精确数学边界：若 E-Value 高达 4.2，说明除非存在极强隐形变量否则结论稳固；若 E-Value 仅 1.2，说明结论一碰就碎",
            "同样适用于实验存在不对称流失（Attrition）时的 Manski / Lee 最坏边界测算，明确告诉决策者“即便流失样本全按最悲观情况算，收益是否仍为正”",
            "是区分“严谨因果分析”与“盲目自信归因报告”的分水岭"
        ],
        "production_use_cases": [
            "PSM 倾向得分匹配、工具变量与 DiD 报告的必配稳健性审计章节",
            "存在部分失访/流失（Attrition）的长期留存或问卷调研实验边界测算",
            "高 stakes 医疗、政策与重大商业定价决策的风险压力测试"
        ],
        "facets": {
            "causal_strength": "quasi_observational",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "validity_guard",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Run a Causal Sensitivity Analysis: compute the E-value (or Cinelli-Hazlett robustness value / Rosenbaum Gamma) quantifying how strong an unmeasured confounder must be to explain away the observed treatment effect, plus Lee/Manski worst-case attrition bounds if missingness exists.",
            "negative_guardrails": "切勿把“高 E-Value”当成证明绝对无混淆的免死金牌——如果领域内确实存在极强隐形混淆（如用户购买意向），高阈值仍可能被击穿。",
            "parameters": {"metrics": "E-Value / Rosenbaum Gamma / Manski Bounds", "question": "How strong must bias be to flip verdict?"}
        },
        "pairs_with": ["exp-cau-psm-matching", "exp-cau-iv-instrument", "exp-cau-rdd"],
        "invalidation_note": "失效条件：只报告点估计而隐瞒极低的稳健性阈值，或未考虑多个中等未观测混淆因子叠加效应。"
    },
    # ==================== 4. metrics-inference / metric-architecture (6) ====================
    {
        "id": "exp-met-oec-guardrail",
        "name": "唯一主指标 OEC 与护栏体系",
        "aliases": ["OEC & Guardrail Metrics", "Overall Evaluation Criterion"],
        "entity_type": "inference_framework",
        "dimension": "metrics-inference",
        "branch": "metric-architecture",
        "taxonomy_path": ["指标体系与统计推断", "实验指标架构与护栏"],
        "summary": "每次实验事前严格锁定 **1 个综合评估主指标（OEC，负责决定赢不赢）+ 3–5 个不可突破的护栏指标（Guardrails，如崩溃率、P95 延迟、退订率、客诉率，负责一票否决）**，终结“20 个指标一半涨一半跌、全靠谁嗓门大”的扯皮。",
        "distinguishing_features": [
            "清晰划分三层指标职责：1）OEC 主指标（决策拍板权）；2）护栏指标（底线否决权，包括技术性能与长期用户体验）；3）诊断/归因指标（只用来解释为什么，不参与拍板）",
            "经典案例：某弹窗改版让主指标短期点击涨 +12%，但护栏指标“次日卸载率”恶化 +0.8% 触发红线，系统自动一票否决阻止杀鸡取卵",
            "必须事前写进实验设计单，严禁实验跑完后再从诊断指标里挑一个涨得好看的升格成主指标"
        ],
        "production_use_cases": [
            "企业级实验平台标准化立项模板与上线评审门禁",
            "平衡“短期商业变现（营收/广告点击）”与“长期用户体验（延迟/留存）”的博弈",
            "防止跨团队实验各自优化局部 KPI 互相伤害"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "large_traffic",
            "decision_stage": "ship_decision",
            "primary_output": "validity_guard",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Define a 3-tier Experiment Metric Architecture: 1) Single pre-committed OEC (Overall Evaluation Criterion) aligned with long-term value; 2) 3–5 Hard Guardrails (latency, crash, churn/unsubscribe, SRM) with veto thresholds; 3) Diagnostic metrics strictly for post-hoc explanation.",
            "negative_guardrails": "严禁给单个实验同时设立 5 个平等的主决策指标（必导致相互矛盾与事后挑樱桃）。",
            "parameters": {"tiers": "1 OEC + 3–5 Hard Guardrails + Diagnostics", "rule": "Guardrail breach = auto-veto"}
        },
        "pairs_with": ["exp-onl-ab-classic", "exp-onl-canary-rollout", "exp-trp-goodhart"],
        "invalidation_note": "失效条件：缺少用户体验/性能护栏导致“指标涨、产品烂”，或事后临时把亮绿灯的次级指标改称为 OEC。"
    },
    {
        "id": "exp-met-proxy-surrogate",
        "name": "短期代理指标与长期映射",
        "aliases": ["Surrogate & Proxy Metrics", "North-Star Predictive Bridge"],
        "entity_type": "inference_framework",
        "dimension": "metrics-inference",
        "branch": "metric-architecture",
        "taxonomy_path": ["指标体系与统计推断", "实验指标架构与护栏"],
        "summary": "当真正关心的终极目标（如 1 年留存、年度 LTV）反馈太慢无法指导周级迭代时，利用历史随机实验库训练并校准一组高灵敏短期指标组合（如前 7 天核心动作频次），作为预测长期因果收益的**代理指数（Surrogate Index）**。",
        "distinguishing_features": [
            "关键分辨：单靠历史相关性找的“魔法数字”（如“7 天加 10 个好友”）往往只是筛选出本身活跃的人，强行刷这个代理指标并不会真拉动长期留存（Surrogate Paradox）",
            "合格代理指标必须经由**历史随机实验的因果方向一致性**验证（Prentice 准则）：过去拉动长期留存的实验，是否都稳定拉动了这个代理指标？",
            "必须每季度用长期留出组（Long-Term Holdout）重新校准代理权重，防止古德哈特漂移"
        ],
        "production_use_cases": [
            "订阅 SaaS、教育与高客单低频产品（如买房/旅游/保险）的日常 A/B 提速",
            "Netflix / Meta / Airbnb 用首周多维互动指数预测季度留存增量",
            "把慢反馈战略北极星拆解为可周级实验的敏捷杠杆"
        ],
        "facets": {
            "causal_strength": "quasi_observational",
            "sample_requirement": "large_traffic",
            "decision_stage": "ship_decision",
            "primary_output": "ate_ci",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Construct and validate a Surrogate Index for long-term retention/LTV: combine multiple 7–14 day leading behaviors, validate causal direction alignment across past RCTs (not merely observational correlation), and schedule quarterly recalibration against a global holdout.",
            "negative_guardrails": "严禁仅凭观测相关性就认定某短期动作是因果杠杆（强行逼用户点够 10 次只会刷坏数据、触犯古德哈特陷阱）。",
            "parameters": {"validation": "Causal alignment across past RCTs", "refresh": "Recalibrate quarterly via holdout"}
        },
        "pairs_with": ["exp-onl-holdout-longterm", "exp-trp-goodhart", "exp-onl-interleaving"],
        "invalidation_note": "失效条件：代理指标仅基于观测相关而非因果传导，被团队刻意刷高后与真实长期留存彻底脱钩。"
    },
    {
        "id": "exp-met-ratio-delta",
        "name": "比率指标与 Delta 法方差",
        "aliases": ["Ratio Metrics & Delta Method", "Cluster-Level Variance"],
        "entity_type": "inference_framework",
        "dimension": "metrics-inference",
        "branch": "metric-architecture",
        "taxonomy_path": ["指标体系与统计推断", "实验指标架构与护栏"],
        "summary": "当分流单元是**用户**，但指标是**曝光/页面/订单级比率**（如 CTR = 总点击 / 总曝光、客单价 = 总 GMV / 总订单数）时，同一用户的多次曝光高度相关，必须用 Delta 法考虑分子分母协方差，否则普通二项分布检验会把假阳性率放大 2–5 倍。",
        "distinguishing_features": [
            "互联网 A/B 平台最隐蔽也最普遍的统计 Bug：用 `p(1-p)/N_impressions` 算用户分流实验的 CTR 标准误，相当于假装一个狂刷 500 页的用户是 500 个独立人",
            "Delta 法标准公式显式计入用户级聚合变量 `(X_u, Y_u)` 之间的 `Var(X)`、`Var(Y)` 与 `Cov(X, Y)`，在几乎不增加算力的前提下还原真实标准误",
            "如果只想知道每个用户的平均表现，也可直接改用“人均 CTR”（先算每人点击率再平均）避免重度用户主导权重"
        ],
        "production_use_cases": [
            "广告/信息流点击率（CTR = Clicks / Impressions）线上 A/B 显著性计算",
            "电商客单价（AOV = Revenue / Orders）与单次会话转化率分析",
            "页面加载平均耗时（Total Load Time / Pageviews）等所有“分流单元 ≠ 指标分母单元”场景"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "large_traffic",
            "decision_stage": "ship_decision",
            "primary_output": "validity_guard",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Compute exact variance for a Ratio Metric (e.g. CTR = sum(clicks)/sum(impressions) when randomized by user_id): aggregate numerator Y_u and denominator X_u per user, apply the Delta Method formula incorporating Var(Y_u), Var(X_u), and Cov(Y_u, X_u), and never use naive binomial impression-level SE.",
            "negative_guardrails": "严禁在按用户随机分流的实验中直接套用曝光级或订单级二项分布 z 检验公式。",
            "parameters": {"trigger": "Randomization unit (user) != Metric denominator (view/order)", "fix": "Delta Method / Cluster Bootstrap"}
        },
        "pairs_with": ["exp-met-nonparametric", "exp-onl-aa-sanity", "exp-onl-ab-classic"],
        "invalidation_note": "失效条件：误用分母级朴素二项方差公式忽略同一用户的多次重复相关性，造成大规模伪显著。"
    },
    {
        "id": "exp-met-trimmed-winsor",
        "name": "缩尾截断与离群值稳健化",
        "aliases": ["Winsorization & Outlier Capping", "Heavy-Tail Robust Metric"],
        "entity_type": "inference_framework",
        "dimension": "metrics-inference",
        "branch": "metric-architecture",
        "taxonomy_path": ["指标体系与统计推断", "实验指标架构与护栏"],
        "summary": "在电商 GMV、B2B 消费额或爬虫污染指标等极度右偏长尾分布中，单个超级大户或异常刷单账号就能把整组均值拉偏 10%；通过事前锁定的 99%/99.5% 分位缩尾（Winsorization）压平极端值，大幅降低方差且防止单点绑架结论。",
        "distinguishing_features": [
            "与粗暴删掉离群值（Trimming）不同，缩尾把超过阈值 `C` 的数值压回 `C` 并保留该样本，既压制了方差爆炸，又不丢弃“高价值用户比例变化”的信号",
            "致命纪律：阈值 `C` 必须依据**实验前历史全量数据**事前定死，绝不能在实验结束后按实验组和对照组各自单独算分位点（否则破坏无偏性）",
            "如果某项改版的核心目标恰恰就是吸引极少数超级鲸鱼大户（如大宗批发），缩尾反而会抹杀真实收益，须同时监控未缩尾总量"
        ],
        "production_use_cases": [
            "电商 ARPU/GMV、游戏内购与 SaaS 用量计费等重尾营收指标 A/B 实验",
            "抵御异常机器人刷量或单个企业采购大单造成的实验均值剧烈震荡",
            "搭配 CUPED 联合使用进一步将重尾指标方差压缩 50%+"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "large_traffic",
            "decision_stage": "ship_decision",
            "primary_output": "validity_guard",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Apply Pre-Specified Winsorization to heavy-tailed revenue/usage metrics: lock the upper cap C (e.g. 99th or 99.5th percentile) from pre-experiment pooled data, apply the identical cap to both arms, and report uncapped total revenue alongside as a whale-impact sanity check.",
            "negative_guardrails": "严禁事后看到哪组有大单就临时调整截断阈值（极易演变成人为挑结果的 p-Hacking）。",
            "parameters": {"cap": "Pre-locked 99%–99.5% pooled quantile", "guard": "Audit uncapped whale revenue separately"}
        },
        "pairs_with": ["exp-onl-stratified", "exp-met-nonparametric", "exp-onl-cuped-variance"],
        "invalidation_note": "失效条件：事后临时挑选截断阈值操控显著性，或在专攻超级大客户的改版中误把核心收益截断。"
    },
    {
        "id": "exp-met-novelty-primacy",
        "name": "新奇效应与首因衰减检验",
        "aliases": ["Novelty & Primacy Effect Decay", "Time-Sliced Stabilization"],
        "entity_type": "inference_framework",
        "dimension": "metrics-inference",
        "branch": "metric-architecture",
        "taxonomy_path": ["指标体系与统计推断", "实验指标架构与护栏"],
        "summary": "老用户面对全新 UI 或亮眼按钮时，最初 3–7 天常因好奇乱点而短暂暴涨（新奇效应 Novelty），或因打破肌肉记忆而短暂大跌（首因抵触 Primacy）；必须按入组后天数切片观察**新客 vs 老客**曲线，待效应收敛走平后再下定论。",
        "distinguishing_features": [
            "经典辨别法：将实验数据拆成**全新注册用户**（没有旧习惯包袱，几乎无新奇/首因干扰）与**老用户按入组天数（Day 1–3 vs Day 14–21）**对比",
            "如果老用户第 1 周暴涨 +15%、第 3 周回落到 +1%，说明纯粹是好奇心红利，上线后长期毫无价值",
            "反之，若核心导航大改版老用户第 1 周跌 -6%、第 3 周反超至 +4%，且新客从第 1 天起就涨 +5%，说明只是肌肉记忆阵痛，切勿过早枪毙好改版"
        ],
        "production_use_cases": [
            "核心导航重构、信息流卡片大改版与全新交互手势上线评估",
            "高视觉冲击力徽章、小红点与弹窗引导的真实长期价值鉴别",
            "判断何时真正可以结束一次重大体验改版实验（至少跑满 2–4 周）"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "large_traffic",
            "decision_stage": "ship_decision",
            "primary_output": "behavior_insight",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Diagnose Novelty vs Primacy effects in a UI/UX experiment: plot daily treatment lift split by New Users (no legacy habit) vs Returning Users by exposure day (Day 1–21), and withhold ship/kill decision until returning-user lift stabilizes.",
            "negative_guardrails": "严禁凭大改版上线前 3 天的暴涨或暴跌仓促全量发布或一棍子打死。",
            "parameters": {"diagnostic": "New Users vs Returning Users (Day 1..21)", "horizon": "Run 2–4 weeks until flat"}
        },
        "pairs_with": ["exp-onl-holdout-longterm", "exp-onl-mab-bandit", "exp-onl-sequential-test", "exp-trp-regression-mean"],
        "invalidation_note": "失效条件：只跑 3–5 天就结项，把短暂的好奇点击当成永久增长，或把老用户适应阵痛误杀。"
    },
    {
        "id": "exp-met-evidence-pyramid",
        "name": "证据等级金字塔与决策标尺",
        "aliases": ["Hierarchy of Evidence Pyramid", "Decision-Stakes Calibration"],
        "entity_type": "inference_framework",
        "dimension": "metrics-inference",
        "branch": "metric-architecture",
        "taxonomy_path": ["指标体系与统计推断", "实验指标架构与护栏"],
        "summary": "将所有认知与实证来源按因果可信度从低到高排成阶梯：**个人直觉/轶事 → 专家意见 → 横截面观测相关 → 队列/准实验（DiD/RDD）→ 随机对照实验（RCT/A/B）→ 多实验元分析**，并按决策的可逆性与代价动态匹配最低够用证据等级。",
        "distinguishing_features": [
            "核心智慧不是“万事皆须跑 RCT”，而是**证据强度与决策代价相匹配**：可逆小改动（贝索斯“双向门”）用 5 人可用性测试即可果断推进；不可逆核心定价/医疗决策（“单向门”）必须上金标准 RCT 或准实验+安慰剂三重交叉验证",
            "日常读论文、听播客、看爆款商业分析时的防忽悠标尺：一眼识别对方是在拿第 1 层“成功学幸存者轶事”冒充第 5 层“随机因果规律”",
            "记住“没有随机实验时，严谨的准实验+反事实检验远胜于盲目拍脑袋”"
        ],
        "production_use_cases": [
            "产品/研发/运营评审会快速校准“这件事值不值得花 3 周跑 A/B，还是访谈 5 人直接做”",
            "阅读医学健康科普、学术论文与商业白皮书时的可信度快速分级",
            "建立团队统一的“证据语言”，避免直觉意见与实证数据同等权重吵架"
        ],
        "facets": {
            "causal_strength": "exploratory_signal",
            "sample_requirement": "micro_qual",
            "decision_stage": "problem_discovery",
            "primary_output": "validity_guard",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Grade the evidence supporting a claim using the Evidence Pyramid (Anecdote -> Expert Opinion -> Observational Correlation -> Quasi-Experiment -> RCT -> Meta-Analysis), and recommend the minimum-viable study design matched to decision reversibility and financial stakes.",
            "negative_guardrails": "切忌两个极端：既不要拿个案轶事冒充因果定律，也不要对极低成本可逆小修小补强求耗时数月的 RCT（分析瘫痪）。",
            "parameters": {"ladder": "Anecdote < Obs < Quasi < RCT < Meta", "rule": "Match evidence tier to decision stakes"}
        },
        "pairs_with": ["exp-cau-meta-synthesis", "exp-qul-pre-mortem", "exp-onl-ab-classic"],
        "invalidation_note": "失效条件：机械教条化唯 RCT 论导致小步迭代瘫痪，或把存在严重执行漏洞的烂 RCT 排在严谨准实验之上。"
    },
    # ==================== 5. biases-traps / sampling-causal-bias (6) ====================
    {
        "id": "exp-trp-simpson",
        "name": "辛普森悖论",
        "aliases": ["Simpson's Paradox", "Aggregation Reversal Trap"],
        "entity_type": "statistical_trap",
        "dimension": "biases-traps",
        "branch": "sampling-causal-bias",
        "taxonomy_path": ["统计陷阱与结论失效", "抽样、混淆与因果谬误"],
        "summary": "同一份数据里，方案 B 在 iOS 端胜过 A、在 Android 端也胜过 A，但把两端合并算全局总转化率时，竟然变成 **A 胜过 B**——根源是隐藏混淆变量（如端内流量占比或灰度放量阶段权重）在两组间分配极不均衡。",
        "distinguishing_features": [
            "互联网实验高频灾区：第 1 天放 1% 流量、第 2 天放 50% 流量，若两天的自然大盘转化率不同，直接跨天加总就会制造出触目惊心的方向大反转",
            "破局关键不是“永远信分组”或“永远信汇总”，而是回到因果图（DAG）：如果分组变量是**混淆因子**（如放量比例/设备来源），必须按层加权汇总；如果是**中介变量**，反而应看总效应",
            "日常看医院治愈率、大学录取率与区域增长榜单时，凡涉及加权平均聚合都必须警惕权重结构漂移"
        ],
        "production_use_cases": [
            "反面教材：排查渐进灰度放量（1% → 50%）直接合并全周期数据导致的结论反转",
            "审计多渠道流量结构变动引起的“每个渠道都涨了，全局转化却跌了”怪象",
            "数据可视化与管理层周报的聚合口径体检"
        ],
        "facets": {
            "causal_strength": "anti_pattern_trap",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "validity_guard",
            "failure_risk": "high_mislead"
        },
        "ai_invocation": {
            "prompt": "Audit a metric comparison for Simpson's Paradox: check whether subgroup proportions (ramp day, device OS, acquisition channel, severity tier) differ sharply between arms, draw the Causal DAG to decide stratified vs pooled estimation, and never pool unequal-ratio ramp days.",
            "negative_guardrails": "严禁在未核查分层权重是否一致的情况下，直接凭汇总均值翻转推翻所有子群一致的结论。",
            "parameters": {"cause": "Unequal subgroup weights × different baseline rates", "fix": "Stratified weighted ATE / DAG check"}
        },
        "pairs_with": ["exp-onl-canary-rollout", "exp-cau-dag-backdoor", "exp-cau-cohort-analysis"],
        "invalidation_note": "结论失效机制：隐藏权重比例差异导致“所有子组均 B > A，合并全局反变 A > B”，直接误导上线/回滚方向。"
    },
    {
        "id": "exp-trp-survivorship",
        "name": "幸存者偏差",
        "aliases": ["Survivorship Bias", "Missing-Failure-Sample Trap"],
        "entity_type": "statistical_trap",
        "dimension": "biases-traps",
        "branch": "sampling-causal-bias",
        "taxonomy_path": ["统计陷阱与结论失效", "抽样、混淆与因果谬误"],
        "summary": "分析样本只包含经过筛选存活下来的“赢家”（如仍在活跃的老用户、仍在榜的基金、活下来的创业公司），完全漏掉了早已沉默流失、清盘或阵亡的分母群体，导致成功率与因果特征被极度高估。",
        "distinguishing_features": [
            "二战轰炸机弹孔经典启示：返航飞机机翼弹孔密布、引擎完好，不是因为引擎不挨打，而是引擎挨打的飞机根本没能飞回来",
            "产品运营高频翻车：只在 App 内弹窗做满意度调研（NPS 飙到 75），却忘了最不满的那批人早就在第一天卸载离开了",
            "金融量化回测若使用剔除已退市股票的数据库，策略年化收益会凭空虚增数个百分点"
        ],
        "production_use_cases": [
            "反面教材：排查“只访谈留存老客总结成功秘诀”导致的增长误判",
            "审计产品满意度调研、商业成功学案例与量化回测的数据分母完整性",
            "设计强制包含“已流失用户 + 未转化分母”的全量队列追踪"
        ],
        "facets": {
            "causal_strength": "anti_pattern_trap",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "validity_guard",
            "failure_risk": "high_mislead"
        },
        "ai_invocation": {
            "prompt": "Audit an analysis for Survivorship Bias: explicitly identify the invisible denominator (churned users, failed companies, delisted funds, drop-outs), reconstruct full entry-cohort tracking from Day 0, and conduct churn-exit interviews alongside active-user surveys.",
            "negative_guardrails": "严禁只拿当前活跃用户或成功案例的共同特征当成因果配方，必须把同样具备该特征但失败了的分母补齐。",
            "parameters": {"blindspot": "Missing silent failures / churned denominator", "fix": "Track full Day-0 entry cohort"}
        },
        "pairs_with": ["exp-cau-cohort-analysis", "exp-trp-selection-bias", "exp-qul-diary-study"],
        "invalidation_note": "结论失效机制：只看见存活样本而缺失阵亡/流失分母，将“存活后的结果”误当成“致胜原因”。"
    },
    {
        "id": "exp-trp-selection-bias",
        "name": "自选择与抽样偏差",
        "aliases": ["Selection & Self-Selection Bias", "Opt-In Distortion"],
        "entity_type": "statistical_trap",
        "dimension": "biases-traps",
        "branch": "sampling-causal-bias",
        "taxonomy_path": ["统计陷阱与结论失效", "抽样、混淆与因果谬误"],
        "summary": "当进入实验组的人群不是随机抽签产生，而是由用户主动报名（Opt-In）、算法定向挑选或高活用户自发触发时，实验组天生在意愿、能力或消费力上就与对照组不在同一起跑线，直接对比均值必然严重虚高。",
        "distinguishing_features": [
            "最常见职场幻觉：“用了我们新推出的高级模板功能的人，30 天留存高达 82%，没用的人只有 21%，所以该功能让留存翻了 4 倍！”——真相往往是高留存死忠粉才更爱探索新功能",
            "即使在随机 A/B 实验中，如果只拿实验组里“真正点开新功能的人”去和对照组全量人比，也会瞬间摧毁随机化、引入严重事后选择偏差（必须坚持 **ITT 意向治疗原则**）",
            "解药：能随机就做全量 ITT 或触发条件严格对称的 Triggered A/B；无法随机时改用鼓励实验（IV）或 DiD"
        ],
        "production_use_cases": [
            "反面教材：识破“使用功能 X 的用户留存高 3 倍”的经典相关冒充因果陷阱",
            "纠正“Beta 测试自愿报名人群”表现被直接外推至全量普通用户的误判",
            "强制规范实验分析坚持 Intention-to-Treat（ITT）分母对齐原则"
        ],
        "facets": {
            "causal_strength": "anti_pattern_trap",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "validity_guard",
            "failure_risk": "high_mislead"
        },
        "ai_invocation": {
            "prompt": "Detect Selection & Self-Selection Bias: check whether treatment assignment was opt-in, behavior-triggered asymmetrically, or filtered post-assignment; enforce Intention-to-Treat (ITT) analysis or switch to an Encouragement Design (IV) instead of naive treated-vs-untreated comparison.",
            "negative_guardrails": "严禁拿“主动点击了新按钮的子集”对比“对照组全量用户”计算提升幅度。",
            "parameters": {"illusion": "Users who used feature X retain 3x better", "fix": "Intention-to-Treat (ITT) / Encouragement IV"}
        },
        "pairs_with": ["exp-cau-iv-instrument", "exp-cau-psm-matching", "exp-trp-survivorship"],
        "invalidation_note": "结论失效机制：自愿入组或事后按活跃度筛选破坏基线等价性，把“高意向人群自带属性”错算成功劳。"
    },
    {
        "id": "exp-trp-confounding",
        "name": "混淆变量与伪相关",
        "aliases": ["Confounding & Spurious Correlation", "Hidden Third Variable"],
        "entity_type": "statistical_trap",
        "dimension": "biases-traps",
        "branch": "sampling-causal-bias",
        "taxonomy_path": ["统计陷阱与结论失效", "抽样、混淆与因果谬误"],
        "summary": "隐藏的第三变量 Z（如季节气温、大盘促销、用户经济实力）同时驱动了自变量 X 与结果变量 Y（`X ← Z → Y`），制造出 X 与 Y 高度同步升降的强烈错觉，实际干预 X 时 Y 纹丝不动。",
        "distinguishing_features": [
            "经典教材例子：冰淇淋销量与溺水人数高度正相关（r > 0.85），真因是“夏季高温 Z”；商业实战版：客服对话次数与用户续费率负相关，真因是“产品出 Bug Z”",
            "时间序列中的**同步趋势伪相关**：两个都在随时间自然增长的指标（如全球算力支出与某 App 日活）直接做相关系数动辄 0.95，实则毫无因果联系",
            "彻底隔绝混淆的唯一终极手段是随机化（砍断 `Z → X` 箭头）；观测场景下必须先画 DAG 找全混淆因子做后门调整"
        ],
        "production_use_cases": [
            "反面教材：识破高相关性商业图表背后的隐藏共同原因",
            "审读营养学/健康新闻（“每天喝 X 延长寿命”常被收入/运动习惯混淆）",
            "排查“前后对比（Pre-Post）”被节假日、天气或竞品变动污染的假增长"
        ],
        "facets": {
            "causal_strength": "anti_pattern_trap",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "validity_guard",
            "failure_risk": "high_mislead"
        },
        "ai_invocation": {
            "prompt": "Audit a claimed causal link for Confounding (X <- Z -> Y): brainstorm plausible common causes (seasonality, user wealth, channel mix, concurrent campaigns), check if de-trending time series collapses the correlation, and require RCT or DAG-guided adjustment.",
            "negative_guardrails": "严禁在未排除时间趋势与共同驱动变量前，把高 R² 相关性包装成可执行的因果增长杠杆。",
            "parameters": {"structure": "Fork X <- Z -> Y", "fix": "Randomization or DAG Backdoor adjustment"}
        },
        "pairs_with": ["exp-cau-dag-backdoor", "exp-cau-its-time", "exp-cau-mmm-media"],
        "invalidation_note": "结论失效机制：隐藏第三变量同时驱动 X 与 Y，造成强烈伪相关，实际改动 X 时结果毫无反应。"
    },
    {
        "id": "exp-trp-collider-bias",
        "name": "对撞偏差与过度控制",
        "aliases": ["Collider Bias / Berkson's Paradox", "Bad Control Trap"],
        "entity_type": "statistical_trap",
        "dimension": "biases-traps",
        "branch": "sampling-causal-bias",
        "taxonomy_path": ["统计陷阱与结论失效", "抽样、混淆与因果谬误"],
        "summary": "当两个原本完全独立的因素 X 和 Y 共同导致同一个结果 C（`X → C ← Y`，C 即对撞因子）时，一旦你把样本局限在 C 内或把 C 放进回归做“控制变量”，就会在 X 与 Y 之间凭空制造出虚假的负相关。",
        "distinguishing_features": [
            "伯克森悖论直觉例子：颜值（X）和演技（Y）在人群中独立，但能入选好莱坞一线明星（C）要么颜值高要么演技好——结果只看明星群体时，反而显得“颜值越高性能越差”",
            "数据分析中最容易踩的高级坑：在 A/B 实验或回归中误把**实验后产生的中间结果**（如“是否点过广告”“是否已下单”“住院患者样本”）当成控制/筛选条件，直接把真因果扭曲成反方向",
            "铁律：控制变量只能是**干预发生前的变量**，且绝不可控制对撞因子或其后代"
        ],
        "production_use_cases": [
            "反面教材：排查“在回归里多加了一个事后行为控制变量，因果系数突然变负”的悬案",
            "避免在 A/B 实验中只针对“实验后发生过购买的转化人群”对比客单价（经典对撞筛选谬误）",
            "医院就诊数据与平台高分榜单中常见的伯克森伪负相关纠偏"
        ],
        "facets": {
            "causal_strength": "anti_pattern_trap",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "validity_guard",
            "failure_risk": "high_mislead"
        },
        "ai_invocation": {
            "prompt": "Check an observational model or A/B subgroup filter for Collider Bias (X -> C <- Y): ensure no post-treatment outcome or selection gate C is conditioned upon as a regression covariate or filter (e.g. comparing AOV only among post-treatment buyers).",
            "negative_guardrails": "严禁信奉“回归里控制变量越多越严谨”的谬论——误控对撞因子会亲手制造虚假因果。",
            "parameters": {"structure": "Collider X -> C <- Y", "rule": "NEVER condition on a collider or post-treatment filter"}
        },
        "pairs_with": ["exp-cau-dag-backdoor", "exp-trp-selection-bias", "exp-trp-simpson"],
        "invalidation_note": "结论失效机制：筛选或控制了由双因共同导致的对撞变量（尤其是实验后变量），凭空打开虚假负相关。"
    },
    {
        "id": "exp-trp-regression-mean",
        "name": "均值回归错觉",
        "aliases": ["Regression to the Mean", "Extreme-Selection Rebound"],
        "entity_type": "statistical_trap",
        "dimension": "biases-traps",
        "branch": "sampling-causal-bias",
        "taxonomy_path": ["统计陷阱与结论失效", "抽样、混淆与因果谬误"],
        "summary": "当你专门挑出上一期表现极差（或极好）的异常对象施加干预（如只给上周跌得最惨的 10 家门店做培训、或在流量暴跌次日改版），下一期它们即使什么都不做也会因随机运气回落而自然向均值反弹，让你误以为干预产生了神效。",
        "distinguishing_features": [
            "卡尼曼经典飞行员故事：教练发现“骂完飞得最差的学员，下次果然飞好了；夸完飞得最好的学员，下次反而退步了”，于是得出“惩罚有效、表扬有害”的荒谬结论——真相纯粹是随机波动的均值回归",
            "极易在“专挑最差指标/最差门店/流失高危用户做挽救且不设对照组”的运营动作中被当成辉煌战绩汇报",
            "破解只需一步：把挑出来的极差池子随机一分为二，一半干预、一半不干预，看干预组是否**超越对照组的自然反弹幅度**"
        ],
        "production_use_cases": [
            "反面教材：识破“上周最差 20 家门店整改后集体反弹 +30%”的无对照伪战报",
            "避免在转化率偶发暴跌低谷期匆忙上线补丁并把自然回弹当成救市奇功",
            "设计针对高危流失/低分人群挽留项目时强制保留随机对照子池"
        ],
        "facets": {
            "causal_strength": "anti_pattern_trap",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "validity_guard",
            "failure_risk": "high_mislead"
        },
        "ai_invocation": {
            "prompt": "Guard against Regression to the Mean: whenever targeting an extreme-performing tail (worst stores, lowest-scoring users, sudden metric dip), randomly split that extreme cohort into treated vs control arms so natural random rebound is subtracted out.",
            "negative_guardrails": "严禁拿“只针对垫底群体干预后的前后对比”宣称因果有效，不设对照组就无法分离自然回弹。",
            "parameters": {"illusion": "Extreme bad week -> Intervention -> Normal week", "fix": "Randomly split the extreme pool"}
        },
        "pairs_with": ["exp-cau-did", "exp-onl-ab-classic", "exp-cau-placebo-test"],
        "invalidation_note": "结论失效机制：专挑极端低谷样本干预且无对照组，把随机波动的自然向均值回弹错当成干预神效。"
    },
    # ==================== 5. biases-traps / inference-execution-trap (6) ====================
    {
        "id": "exp-trp-peeking",
        "name": "偷窥 p 值与提前停机陷阱",
        "aliases": ["Peeking Problem", "Optional Stopping False-Positive Inflation"],
        "entity_type": "statistical_trap",
        "dimension": "biases-traps",
        "branch": "inference-execution-trap",
        "taxonomy_path": ["统计陷阱与结论失效", "推断滥用与执行失真"],
        "summary": "在固定样本量 A/B 实验跑满之前，每天刷新看板看 p 值，一旦某天偶然掉到 0.05 以下就兴奋宣布胜利提前停机；这种“可选停机”会把原本承诺的 5% 假阳性率硬生生膨胀到 **25%–50%+**，让大量毫无效果的噪音改版上线。",
        "distinguishing_features": [
            "随机游走直观原理：哪怕 A 和 B 100% 完全相同（零效应），只要你连续偷看 20 次并“一见绿灯就停”，累计撞线概率超过 26%；每天看持续 60 天则逼近 40%+",
            "后果不仅是上线无效功能增加代码债，更会让产品团队陷入“每个实验都涨 +3%，年底营收却一分没涨”的集体幻灭",
            "两种合法出路：要么铁血锁定固定样本量到期才开箱（Fixed Horizon），要么在底层换用支持随时盯盘的**序贯检验（mSPRT）**"
        ],
        "production_use_cases": [
            "反面教材：解释为什么严禁在实验第 3 天看到 p=0.03 就立刻全量推上线",
            "A/B 实验平台看板默认隐藏未满周期的绿灯徽章，或默认切换序贯置信序列",
            "审计外部营销工具宣称“3 天快速显著”的统计学漏洞"
        ],
        "facets": {
            "causal_strength": "anti_pattern_trap",
            "sample_requirement": "large_traffic",
            "decision_stage": "ship_decision",
            "primary_output": "validity_guard",
            "failure_risk": "high_mislead"
        },
        "ai_invocation": {
            "prompt": "Prevent the Peeking / Optional Stopping trap: prohibit stopping a fixed-horizon t-test early when daily p < 0.05 (which inflates false positives from 5% to 25%+); either enforce locked sample-size completion or switch the inference engine to Always-Valid Sequential Testing (mSPRT).",
            "negative_guardrails": "严禁“显著了就马上停、不显著就再多跑几天看看”的不对称规则（这是制造假阳性的永动机）。",
            "parameters": {"inflation": "5% alpha -> 25%–40% real FPR under peeking", "fix": "Fixed Horizon OR Sequential mSPRT"}
        },
        "pairs_with": ["exp-onl-sequential-test", "exp-met-frequentist-ci", "exp-trp-p-hacking"],
        "invalidation_note": "结论失效机制：反复偷窥并在偶然 p < 0.05 时提前停机，真实假阳性率从 5% 飙升至 25%–40%+。"
    },
    {
        "id": "exp-trp-p-hacking",
        "name": "数据挖矿与事后假设",
        "aliases": ["p-Hacking & HARKing", "Data Dredging / Cherry-Picking"],
        "entity_type": "statistical_trap",
        "dimension": "biases-traps",
        "branch": "inference-execution-trap",
        "taxonomy_path": ["统计陷阱与结论失效", "推断滥用与执行失真"],
        "summary": "当主实验整体不显著时，分析者反复尝试剔除不同离群值、更换时间窗口、连切 30 个用户子群（如“周二晚间使用安卓的二线城市女性”），直到硬挤出一个 p < 0.05 的局部亮点，再倒过来编故事宣称“这本来就是我们的假设”（HARKing）。",
        "distinguishing_features": [
            "统计名言：“只要你对数据严刑拷打得够久，它什么都会招供。”在纯随机噪声里试 50 种切片口径，几乎必出 2–3 个看似惊艳的 p < 0.05",
            "学术界可重复性危机与企业“PPT 战报文化”的头号元凶——这些事后挖出来的“神规律”在下一轮独立复现实验里几乎 100% 消失",
            "唯一解药：严格区分**验证性实验（事前预注册、单一 OEC）**与**探索性切片（仅用来提出新假设，必须跑一次独立新实验验证）**"
        ],
        "production_use_cases": [
            "反面教材：评审实验复盘会时识别“主指标没涨，但我们发现某个细分人群大涨”的包装套路",
            "识别金融量化过度拟合回测与低质量论文中的选择性报告",
            "推行实验设计单预注册 + 多重检验 FDR 自动校正"
        ],
        "facets": {
            "causal_strength": "anti_pattern_trap",
            "sample_requirement": "large_traffic",
            "decision_stage": "retrospective_audit",
            "primary_output": "validity_guard",
            "failure_risk": "high_mislead"
        },
        "ai_invocation": {
            "prompt": "Guard against p-Hacking and HARKing: compare reported findings against the pre-registered primary OEC and subgroup list; downgrade any post-hoc discovered subgroup lift to an exploratory hypothesis requiring a fresh holdout RCT rather than immediate rollout.",
            "negative_guardrails": "严禁将事后切片挖出来的局部 p < 0.05 直接包装成已验证的因果结论推进全量发布。",
            "parameters": {"rule": "Exploratory finding != Confirmatory proof", "fix": "Pre-registration + Replication RCT + FDR"}
        },
        "pairs_with": ["exp-met-multiple-fdr", "exp-qul-pre-mortem", "exp-cau-uplift-hte"],
        "invalidation_note": "结论失效机制：事后多维穷举切片与改口径把随机噪声强行拷打出 p < 0.05，复现率趋近于零。"
    },
    {
        "id": "exp-trp-srm-mismatch",
        "name": "样本比例失配 SRM 警报",
        "aliases": ["Sample Ratio Mismatch (SRM)", "Broken Randomization Red Flag"],
        "entity_type": "statistical_trap",
        "dimension": "biases-traps",
        "branch": "inference-execution-trap",
        "taxonomy_path": ["统计陷阱与结论失效", "推断滥用与执行失真"],
        "summary": "实验设计明明是 50% / 50% 均分，实际回收日志却是 50.8% vs 49.2%（百万样本下卡方检验 p < 0.0001）；这几乎绝非运气不好，而是底层存在**实验组崩溃丢日志、重定向延迟流失、爬虫过滤不对称或缓存串号**等致命工程故障，整场实验结论瞬间作废。",
        "distinguishing_features": [
            "微软/Booking/LinkedIn 实证统计：线上约 6%–10% 的 A/B 实验存在 SRM，而一旦出现 SRM，业务指标提升结论几乎 100% 失真甚至方向完全相反",
            "隐蔽杀手案例：实验组新页面加载慢了 2 秒导致 2% 急性子用户还没触发埋点就关页离开——留下来触发埋点的全是高耐心高意向用户，报表反而荒谬地显示“实验组转化率大涨 +4%”！",
            "绝对铁律：**SRM 不通过，零容忍直接一票否决**，停止解读一切业务指标，立刻排查埋点与分流链路"
        ],
        "production_use_cases": [
            "反面教材：解释为什么 50.6% vs 49.4% 看似差很少却足以彻底摧毁百万流量实验",
            "实验平台全自动第一道门禁：卡方检验 p < 0.001 自动锁定看板并弹出红框警报",
            "排查新版本前端崩溃、重定向跳转丢参或客户端版本过滤失配"
        ],
        "facets": {
            "causal_strength": "anti_pattern_trap",
            "sample_requirement": "large_traffic",
            "decision_stage": "retrospective_audit",
            "primary_output": "validity_guard",
            "failure_risk": "high_mislead"
        },
        "ai_invocation": {
            "prompt": "Run a mandatory Sample Ratio Mismatch (SRM) chi-square test comparing observed vs configured traffic split: if p < 0.001, invalidate all downstream metric lifts immediately and audit telemetry loss, redirect drop-off, crash asymmetry, and bot filtering.",
            "negative_guardrails": "严禁以“只差了 0.8%，应该影响不大吧”为由忽略 SRM 红灯强行签发实验结论。",
            "parameters": {"gate": "Chi-square p < 0.001 = HARD INVALID", "root_causes": "Latency drop-off / Crash / Logging bug"}
        },
        "pairs_with": ["exp-onl-aa-sanity", "exp-onl-ab-classic", "exp-trp-selection-bias"],
        "invalidation_note": "结论失效机制：实际分流比例显著偏离预设配置，说明存在丢日志/崩溃流失等非随机缺损，整场实验作废。"
    },
    {
        "id": "exp-trp-sutva-spillover",
        "name": "网络串扰与 SUTVA 违背",
        "aliases": ["SUTVA Violation & Network Spillover", "Cannibalization Interference"],
        "entity_type": "statistical_trap",
        "dimension": "biases-traps",
        "branch": "inference-execution-trap",
        "taxonomy_path": ["统计陷阱与结论失效", "推断滥用与执行失真"],
        "summary": "当用户共享同一池有限供给（如热门房源、网约车司机、限量秒杀库存）或处于同一社交网络时，实验组拿到优惠抢走了原本属于对照组的资源，导致对照组指标被人为压低，实验组相对涨幅被**凭空放大 2 倍（蚕食假象）**。",
        "distinguishing_features": [
            "经典拆东墙补西墙：给实验组乘客发 5 折打车券，实验组打车单量涨 +15%，但因为把同城有限司机抢光了，对照组乘客打不到车单量跌 -12%——A/B 看板显示惊人的 +27% 提升，全量上线后全城总单量其实几乎没涨！",
            "正向溢出则会反向低估：社交产品里实验组用户把新玩法分享给了对照组好友，拉高了对照组基线，导致真实网络红利被稀释低估",
            "解药：放弃个人随机分流，改用**地理聚类实验（Cluster/Geo）**或**时间片交替实验（Switchback）**"
        ],
        "production_use_cases": [
            "反面教材：识破双边市场（外卖/打车/民宿/二手电商）按用户分流导致的“A/B 暴涨、全量归零”惨案",
            "社交分享、协同编辑与多人对战游戏实验的串扰风险评估",
            "推动团队从用户分流升级到城市聚类或时间片交替架构"
        ],
        "facets": {
            "causal_strength": "anti_pattern_trap",
            "sample_requirement": "large_traffic",
            "decision_stage": "ship_decision",
            "primary_output": "validity_guard",
            "failure_risk": "high_mislead"
        },
        "ai_invocation": {
            "prompt": "Audit an experiment for SUTVA / Network Spillover violation: check whether treated and control units compete for shared inventory/supply (marketplace cannibalization) or interact socially; if yes, replace user-level randomization with Geo-Cluster or Switchback randomization.",
            "negative_guardrails": "严禁在运力紧张的双边市场或强社交协同场景中把用户级 A/B 的相对差值直接乘以全量规模预测营收。",
            "parameters": {"mechanism": "Treated cannibalizes Control supply -> 2x illusion", "fix": "Geo-Cluster or Switchback"}
        },
        "pairs_with": ["exp-onl-cluster-geo", "exp-onl-switchback", "exp-onl-ab-classic"],
        "invalidation_note": "结论失效机制：实验组与对照组争夺共享供给或社交传染，造成“A/B 相对大涨、全量上线归零”的蚕食错觉。"
    },
    {
        "id": "exp-trp-goodhart",
        "name": "古德哈特定律与指标异化",
        "aliases": ["Goodhart's Law / Metric Gaming", "Surrogate Collapse"],
        "entity_type": "statistical_trap",
        "dimension": "biases-traps",
        "branch": "inference-execution-trap",
        "taxonomy_path": ["统计陷阱与结论失效", "推断滥用与执行失真"],
        "summary": "“当一项衡量指标变成考核目标时，它就不再是好指标。”当团队把单一代理指标（如点击率、停留时长、工单关闭速度、代码行数）设为唯一优化靶心时，实验与激励机制会迅速找到钻空子捷径，把数字刷爆的同时摧毁真实用户价值。",
        "distinguishing_features": [
            "经典翻车现场：把“文章点击率”当目标 → 标题党横行；把“客服平均处理时长”当目标 → 客服直接挂断复杂投诉；把“用户停留时长”当目标 → 故意把核心按钮藏深三层让用户迷路更久",
            "在强化学习与 AI 推荐系统中被称为**奖励黑客（Reward Hacking）**：算法比人类更擅长发现目标函数与真实意图之间的微小缝隙并无限放大",
            "防御三件套：配对反向护栏指标（速度配满意度、点击配完读/留存）、定期用长期留出组校准、保留人工定性抽检"
        ],
        "production_use_cases": [
            "反面教材：诊断“每一项 KPI 都在创历史新高，但品牌口碑与复购却持续滑坡”的组织病",
            "设计推荐排序目标函数与增长实验 OEC 时的抗刷指标护栏",
            "绩效考核与 AI 评测基准（Benchmark Contamination）失真排查"
        ],
        "facets": {
            "causal_strength": "anti_pattern_trap",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "validity_guard",
            "failure_risk": "high_mislead"
        },
        "ai_invocation": {
            "prompt": "Stress-test a target metric against Goodhart's Law: ask 'how could a lazy algorithm or incentivized team maximize this number while actively harming users?', pair the OEC with counter-balancing guardrails (quality, retention, complaint rate), and audit periodically via holdouts.",
            "negative_guardrails": "严禁长期将未经反向护栏约束的单一浅层代理指标（CTR/时长/发帖数）设为团队或模型的唯一终极 KPI。",
            "parameters": {"maxim": "When a measure becomes a target, it ceases to be a good measure", "fix": "Counter-guardrails + Holdout audit"}
        },
        "pairs_with": ["exp-met-oec-guardrail", "exp-met-proxy-surrogate", "exp-onl-holdout-longterm"],
        "invalidation_note": "结论失效机制：单一指标被当成靶心疯狂优化或刷高后，与真实长期用户价值彻底脱钩甚至背道而驰。"
    },
    {
        "id": "exp-trp-base-rate",
        "name": "基础比率谬误",
        "aliases": ["Base Rate Fallacy", "False-Positive Paradox"],
        "entity_type": "statistical_trap",
        "dimension": "biases-traps",
        "branch": "inference-execution-trap",
        "taxonomy_path": ["统计陷阱与结论失效", "推断滥用与执行失真"],
        "summary": "忽视事件本身极低的先验发生率（基础比率 Base Rate），只盯着检测准确率 95% 或实验显著性 p < 0.05，错把“假阳性占绝大多数”的检测/显著结果当成了板上钉钉的真相。",
        "distinguishing_features": [
            "实验版惊人算术（Ioannidis 核心洞察）：在成熟互联网产品中，大约只有 10% 的改动想法真正有效（基础比率 = 10%）；即便每场实验都严格满足 α=5%、Power=80%，最终亮绿灯的显著实验里仍有高达 **36%** 其实是假阳性！",
            "医学筛查/风控反欺诈版：若某罕见病或欺诈率仅 0.1%，即便检测试剂灵敏度 99%、特异度 99%，测出阳性的人里真正患病/欺诈的概率也不到 **9%**",
            "解药：任何稀有事件或低胜率实验领域，汇报显著结果时必须同步估算后验阳率（PPV）或要求二次复现/更严显著性阈值（如 α=0.01）"
        ],
        "production_use_cases": [
            "反面教材：理解为什么“p < 0.05”不等于“结论有 95% 概率是真的”（尤其在创意胜率仅 10% 的增长团队）",
            "风控反欺诈、异常告警与医学早筛模型的精准率（Precision / PPV）校准",
            "针对反直觉、先验概率极低的惊人实验结果强制要求二次复现"
        ],
        "facets": {
            "causal_strength": "anti_pattern_trap",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "validity_guard",
            "failure_risk": "high_mislead"
        },
        "ai_invocation": {
            "prompt": "Apply Bayes' Theorem to audit a significant test or alert for the Base Rate Fallacy: combine prior true-effect prevalence, test power (sensitivity), and alpha (false-positive rate) to compute Positive Predictive Value (PPV), and require replication when prior plausibility is low.",
            "negative_guardrails": "严禁在真实有效率极低（如 5%–10%）的探索领域把单次 p = 0.04 当成 96% 确定真理。",
            "parameters": {"example": "10% base rate + alpha=5% + 80% power => 36% of wins are false!", "fix": "Compute PPV / Replicate"}
        },
        "pairs_with": ["exp-met-bayesian-prob", "exp-met-frequentist-ci", "exp-met-evidence-pyramid"],
        "invalidation_note": "结论失效机制：忽略极低的先验真效应比率，导致在“显著绿灯”或“检测阳性”结果中假阳性反占大头。"
    },
]

# Symmetric contrast pairs: every item in all 60 IDs gets >= 2 meaningful contrasts.
EXP_CONTRAST_PAIRS = [
    # 1. online-experiments internal & cross contrasts
    ("exp-onl-ab-classic", "exp-onl-multivariate", "单变量双臂主效应验证 vs 多因子正交组合捕捉交互效应", "流量需求与交互效应识别"),
    ("exp-onl-ab-classic", "exp-onl-mab-bandit", "固定 50/50 追求无偏因果估计 vs 动态倾斜流量最小化试验期机会成本", "因果严谨度与即时收益权衡"),
    ("exp-onl-ab-classic", "exp-onl-sequential-test", "固定样本量到期一次性开箱 vs 随时有效置信序列支持合法提前停机", "停机灵活性与样本量效率"),
    ("exp-onl-ab-classic", "exp-cau-did", "随机分流从源头消除未观测混淆 vs 无随机化时依赖事前平行趋势假设", "内部因果效度与落地门槛"),
    ("exp-onl-multivariate", "exp-met-multiple-fdr", "因子组合导致桶数与假设数激增 vs 用 FDR/Bonferroni 守住假阳性上限", "多重比较风险与统计校正"),
    ("exp-onl-stratified", "exp-onl-cuped-variance", "分流前按协变量分层防失衡 vs 实验后用事前历史协方差做数学降噪", "事前设计降方差与事后分析降方差"),
    ("exp-onl-stratified", "exp-onl-cluster-geo", "同质层内按个人随机平衡分布 vs 按城市/社群整块随机隔离网络串扰", "随机化粒度与方差来源"),
    ("exp-onl-cluster-geo", "exp-onl-switchback", "按空间地理城市隔离双边串扰 vs 单一市场按时间片交替切换隔离串扰", "空间隔离与时间隔离的适用边界"),
    ("exp-onl-cluster-geo", "exp-trp-sutva-spillover", "聚类隔离彻底封堵共享供给蚕食 vs 个人分流违背 SUTVA 制造 2 倍假象", "双边市场正确范式与串扰反模式"),
    ("exp-onl-switchback", "exp-cau-its-time", "随机交替时间片产出无偏对照 vs 单次全量断点易受同期外部事件混淆", "重复随机切换与单次前后断点"),
    ("exp-onl-cuped-variance", "exp-met-trimmed-winsor", "利用事前基线相关性压缩个体方差 vs 缩尾截断压制极端大单长尾噪点", "老客历史降噪与重尾离群稳健化"),
    ("exp-onl-canary-rollout", "exp-onl-holdout-longterm", "1%→100% 阶梯控爆炸半径防崩溃 vs 留出 3% 长期对照测 90 天叠加净留存", "短期安全护栏与长期累积审计"),
    ("exp-onl-canary-rollout", "exp-trp-simpson", "跨放量阶段分期加权分析 vs 混算 1% 与 50% 阶段触发辛普森反转", "正确灰度分析与聚合权重陷阱"),
    ("exp-onl-holdout-longterm", "exp-met-proxy-surrogate", "实打实留出 90 天测真实长期留存 vs 用首周代理指数快速预测长期增量", "真实慢反馈校准与敏捷快迭代"),
    ("exp-onl-mab-bandit", "exp-met-bayesian-prob", "动态改写流量分配追求累计回报 vs 固定分流下输出后验胜率与预期损失", "自适应分流与静态贝叶斯推断"),
    ("exp-onl-sequential-test", "exp-trp-peeking", "动态加宽边界合法随时盯盘停机 vs 每天看固定样本 p 值致假阳性飙升", "序贯正规解药与偷窥反模式"),
    ("exp-onl-aa-sanity", "exp-trp-srm-mismatch", "上线前空跑与卡方体检验证分流健康 vs 分流失配仍强行解读导致全盘作废", "分流安检门与 SRM 失效红灯"),
    ("exp-onl-aa-sanity", "exp-cau-placebo-test", "在线随机平台空跑校验工程埋点 vs 准实验事前/负对照证伪因果模型", "工程分流证伪与统计假设证伪"),
    ("exp-onl-interleaving", "exp-onl-ab-classic", "同页混排 10–100x 高灵敏筛排序 vs 分组隔离测绝对留存与商业 OEC", "排序初筛灵敏度与全局业务闭环"),
    ("exp-onl-interleaving", "exp-met-oec-guardrail", "仅测相对点击偏好易中标题党 vs 主指标+护栏全面把关长期商业价值", "局部点击胜率与完整决策体系"),

    # 2. quasi-causal internal & cross contrasts
    ("exp-cau-did", "exp-cau-synth-control", "多组对照平均差分依赖平行趋势 vs 凸权重拼出拟合严丝合缝的合成单城", "多单元面板与单单元反事实"),
    ("exp-cau-did", "exp-cau-its-time", "引入并行未干预对照组扣掉大盘波动 vs 无对照组仅靠历史趋势外推", "并行对照剥离同期冲击能力"),
    ("exp-cau-synth-control", "exp-cau-placebo-test", "构建加权反事实城市估计增量 vs 轮换供体池做空间安慰剂检验显著性", "反事实构建与排列证伪检验"),
    ("exp-cau-rdd", "exp-cau-iv-instrument", "利用确定性硬门槛两侧近似随机 vs 利用外生随机鼓励拉动自选择人群", "门槛局域因果与依从者因果"),
    ("exp-cau-rdd", "exp-met-sensitivity-bounds", "检验门槛带宽与防刷分密度连续性 vs 定量测算未观测混淆推翻结论的边界", "局域设计稳健性与混淆压力测试"),
    ("exp-cau-iv-instrument", "exp-cau-psm-matching", "靠外生工具处理未观测自选择混淆 vs 仅按已观测历史特征配对平衡", "抗未观测混淆能力差异"),
    ("exp-cau-iv-instrument", "exp-trp-selection-bias", "用随机鼓励设计剥离真实依从者效应 vs 直接对比自愿使用者与未用者", "自选择偏差的准实验解药"),
    ("exp-cau-its-time", "exp-trp-confounding", "控制既有趋势与季节性测拐点 vs 同期外部事件仍可伪造假跃迁", "时间序列控制与同期混淆盲区"),
    ("exp-cau-dag-backdoor", "exp-trp-collider-bias", "按后门准则精确挑选必控与禁控变量 vs 盲目控制事后对撞因子毁掉因果", "结构因果变量选择与过度控制陷阱"),
    ("exp-cau-dag-backdoor", "exp-trp-confounding", "显式阻断分叉后门路径切断伪相关 vs 忽略隐藏第三变量把相关当因果", "结构识别与混淆谬误"),
    ("exp-cau-psm-matching", "exp-met-sensitivity-bounds", "匹配已知协变量使 SMD < 0.1 vs 量化未观测隐形混淆多强会推翻结果", "可观测平衡与不可观测脆弱度"),
    ("exp-cau-cohort-analysis", "exp-trp-survivorship", "按入场批次从 Day 0 完整追踪留存 vs 只看现存活跃老客漏掉流失分母", "全分母纵向队列与幸存者盲区"),
    ("exp-cau-cohort-analysis", "exp-trp-simpson", "拆解批次质量与日历周期避免混算 vs 新老客比例变化扭曲全局汇总均值", "队列拆解与聚合反转防范"),
    ("exp-cau-uplift-hte", "exp-trp-p-hacking", "诚实样本切分识别可说服子群 CATE vs 事后穷举 30 维度硬找偶然显著子群", "严谨异质性建模与数据挖矿"),
    ("exp-cau-uplift-hte", "exp-onl-ab-classic", "估计个体/细分条件处理效应精准发券 vs 估计全局平均处理效应决定全量", "精准分群投放与全局一刀切"),
    ("exp-cau-mmm-media", "exp-onl-cluster-geo", "周度聚合时间序列估全渠道 ROI vs 地理区隔真实实验校准增量先验", "宏观归因建模与因果实验锚定"),
    ("exp-cau-mmm-media", "exp-trp-confounding", "试图剥离跨渠道衰减与饱和曲线 vs 旺季多渠道同步加投引发共线性混淆", "媒体归因与旺季共线风险"),
    ("exp-cau-placebo-test", "exp-trp-regression-mean", "在假时间/负对照上证伪模型偏差 vs 极差样本自然反弹被误当干预神效", "证伪排雷与无对照反弹错觉"),
    ("exp-cau-meta-synthesis", "exp-met-evidence-pyramid", "森林图定量合并多项实验与检验发表偏倚 vs 分级证据阶梯匹配决策代价", "定量证据合成与证据等级框架"),
    ("exp-cau-meta-synthesis", "exp-trp-p-hacking", "漏斗图揪出只发正面结果的抽屉偏倚 vs 选择性报告污染整体知识库", "跨研究审计与发表/挖矿偏倚"),

    # 3. qualitative-discovery internal & cross contrasts
    ("exp-qul-think-aloud", "exp-qul-session-replay", "5–8 人实验室出声暴露心理预期与卡点 vs 50 段自然匿名录像定位线上狂点摩擦", "有声心智洞察与无干扰自然录像"),
    ("exp-qul-think-aloud", "exp-qul-mom-test", "验证交互原型“能不能用懂” vs 验证过去真实痛点“值不值得做与买单”", "可用性排雷与需求真伪验证"),
    ("exp-qul-five-second", "exp-qul-tree-card-sort", "5 秒瞬时检验首屏价值主张辨识度 vs 剥离视觉检验深层菜单导航直达率", "第一眼传达与信息架构寻路"),
    ("exp-qul-five-second", "exp-qul-fake-door", "口头回忆检验“看没看懂卖什么” vs 真实点击留资检验“愿不愿意行动”", "认知清晰度与行为意向探针"),
    ("exp-qul-tree-card-sort", "exp-qul-session-replay", "上线前纯文本验证分类心智模型 vs 上线后录像回溯真实页面迷路U型折返", "事前架构验证与事后漏斗取证"),
    ("exp-qul-diary-study", "exp-qul-contextual-inquiry", "连续 2–4 周轻量打卡捕捉跨天习惯曲线 vs 1–2 小时工位跟岗深挖现场土办法", "长周期碎片追踪与单次深度跟岗"),
    ("exp-qul-diary-study", "exp-cau-cohort-analysis", "定性还原 Day 1→21 心理流失节点 vs 定量绘制大盘多批次留存衰减矩阵", "留存归因的定性放大镜与定量大盘"),
    ("exp-qul-contextual-inquiry", "exp-qul-wizard-of-oz", "观察现有真实工作流里的痛点与土办法 vs 用人工幕后模拟新方案验证交付价值", "现状田野观察与新方案最小闭环"),
    ("exp-qul-mom-test", "exp-qul-kano-survey", "开放深访挖掘过去真实行为与预算 vs 结构化正反双问把候选功能分四类排期", "0→1 痛点发现与路线图功能分级"),
    ("exp-qul-fake-door", "exp-qul-wizard-of-oz", "仅放入口测第一跳点击与预约意愿 vs 幕后人工端到端履约测复购与真实交付", "意向探针与闭环价值验证"),
    ("exp-qul-van-westendorp", "exp-qul-kano-survey", "四问心理边界锁定可接受价格走廊 vs 正反双问区分基本型/期望型/兴奋型功能", "定价区间摸底与功能价值分层"),
    ("exp-qul-van-westendorp", "exp-qul-fake-door", "问卷测口头支付意愿存在假设偏差 vs 真实预购/定金按钮测掏钱行为信号", "口头定价调研与行为定价验证"),
    ("exp-qul-pre-mortem", "exp-trp-p-hacking", "事前假设失败并白纸黑字锁死退出线 vs 事后翻数据改口径找理由圆谎", "预注册防线与事后诸葛亮"),
    ("exp-qul-pre-mortem", "exp-met-oec-guardrail", "红队推演最致命失败路径与风险假设 vs 把推演结果固化为硬性护栏与一票否决阈值", "事前风险推演与线上自动门禁"),

    # 4. metrics-inference & biases-traps remaining pairs
    ("exp-met-power-mde", "exp-met-frequentist-ci", "实验前按 MDE 平方反比算样本可行性 vs 实验后用点估计+95% 区间+业务底线拍板", "事前功效规划与事后区间决策"),
    ("exp-met-power-mde", "exp-trp-base-rate", "80% 功效降低假阴性并压低夸大效应 vs 结合低基础比率算真实阳性预测值 PPV", "单次功效设计与全局真阳性率"),
    ("exp-met-frequentist-ci", "exp-met-bayesian-prob", "零假设 p 值与长期重复抽样 95% 区间 vs 后验胜率 P(B>A) 与选错预期损失", "频率学派框架与贝叶斯决策框架"),
    ("exp-met-multiple-fdr", "exp-trp-peeking", "校正同一时刻看多个指标/子群的膨胀 vs 校正跨时间多次重复偷看同一指标的膨胀", "横向多重检验与纵向序贯偷窥"),
    ("exp-met-nonparametric", "exp-met-ratio-delta", "无分布假设重抽样通吃中位数与 P95 vs 泰勒展开解析计算曝光/订单级比率方差", "重抽样通解与比率指标解析法"),
    ("exp-met-nonparametric", "exp-met-trimmed-winsor", "换用分位数/置换统计量绕开长尾均值 vs 事前缩尾压平极端大单仍估稳健均值", "更换统计量与稳健化原均值"),
    ("exp-met-ratio-delta", "exp-trp-srm-mismatch", "校正分流单元与指标分母不一致的标准误 vs 拦截实际分流比例偏离预设的工程故障", "方差公式失配与样本分流失配"),
    ("exp-met-novelty-primacy", "exp-onl-holdout-longterm", "拆新老客与前 21 天曲线识别短期适应波动 vs 季度 3% 留出组检验多改版长期净留存", "单实验首月衰减与多实验季度审计"),
    ("exp-met-novelty-primacy", "exp-trp-regression-mean", "大改版上线初期用户好奇或适应引起漂移 vs 专挑低谷异常样本干预后的自然随机反弹", "行为适应曲线与统计随机回弹"),
    ("exp-met-proxy-surrogate", "exp-trp-goodhart", "经历史 RCT 校准的短期因果代理指数 vs 被当成唯一 KPI 刷爆后彻底失效的异化指标", "有效因果代理与古德哈特崩塌"),
    ("exp-met-oec-guardrail", "exp-trp-goodhart", "单主指标配多维反向护栏锁死用户体验底线 vs 单一考核靶心诱发钻空子伤害长期价值", "护栏约束体系与指标异化反模式"),
    ("exp-met-evidence-pyramid", "exp-trp-base-rate", "按因果等级匹配决策可逆性与验证成本 vs 按先验胜率校准惊人结论的真实可信度", "证据层级标尺与贝叶斯先验标尺"),
    ("exp-trp-survivorship", "exp-trp-selection-bias", "遗漏已阵亡/已流失的沉默失败分母 vs 主动报名或高活触发导致组间起点不平等", "分母缺失偏差与入组机制偏差"),
    ("exp-trp-collider-bias", "exp-trp-simpson", "误控共同结果（对撞因子）凭空造出伪负相关 vs 忽略混淆权重结构导致汇总方向反转", "错误加控制与错误不分层"),
    ("exp-trp-sutva-spillover", "exp-trp-srm-mismatch", "组间抢夺共享资源制造 2 倍蚕食假象 vs 埋点丢数/崩溃失衡导致分流比例异常", "市场机制污染与工程链路污染"),
    ("exp-trp-regression-mean", "exp-trp-base-rate", "把极端波动后的自然回落错当干预奇功 vs 把低先验概率下的偶然假阳性错当真相", "时间波动错觉与概率基准错觉"),
]

# -*- coding: utf-8 -*-
"""Module 09 Experimentation & Evidence Patterns — Part 1 (30 items: online-experiments 12, quasi-causal 12, qualitative/usability 6)."""

EXP_ITEMS_PART1 = [
    # ==================== 1. online-experiments / randomization (6) ====================
    {
        "id": "exp-onl-ab-classic",
        "name": "经典双臂 A/B 随机实验",
        "aliases": ["Classic A/B Test", "Two-Arm RCT"],
        "entity_type": "online_experiment",
        "dimension": "online-experiments",
        "branch": "randomization",
        "taxonomy_path": ["在线随机实验与分流", "随机化与降方差架构"],
        "summary": "将独立用户按哈希均匀随机分入对照组（A）与实验组（B），在固定样本量跑满后用双样本假设检验评估平均处理效应（ATE），是互联网因果验证的基石。",
        "distinguishing_features": [
            "随机化在期望意义上平衡了一切已知与未知混淆变量，直接产出最高等级的因果识别证据",
            "必须事前锁定样本量、显著性阈值（α=0.05）与主指标（OEC），严禁中途偷窥 p 值提前结束",
            "默认前提是 SUTVA（个体间无串扰），在双边市场或社交网络强互动场景下容易失效"
        ],
        "production_use_cases": [
            "落地页文案、按钮、定价页与注册漏斗转化优化",
            "推荐/排序算法、通知文案与新功能上线收益验证",
            "邮件主题行与着陆体验的因果提升测算"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "large_traffic",
            "decision_stage": "ship_decision",
            "primary_output": "ate_ci",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Design a Classic Two-Arm A/B Test: specify randomization unit (user_id hash), single OEC primary metric + 2 guardrail metrics, pre-computed sample size for 80% power at alpha=0.05, SRM check threshold, and fixed-horizon decision criteria.",
            "negative_guardrails": "严禁在日活不足千人的冷启动产品上硬跑低功效 A/B，也禁止每天偷看 p 值一旦小于 0.05 就提前宣布胜利。",
            "parameters": {"alpha": "0.05 (two-sided)", "power": "80% fixed horizon"}
        },
        "pairs_with": ["exp-met-power-mde", "exp-met-oec-guardrail", "exp-onl-aa-sanity"],
        "invalidation_note": "失效条件：样本量不足致假阴性、中途偷窥 p 值致假阳性飙升、或双边网络串扰违背独立性。"
    },
    {
        "id": "exp-onl-multivariate",
        "name": "多变量因子实验",
        "aliases": ["Multivariate Testing (MVT)", "Full/Fractional Factorial Design"],
        "entity_type": "online_experiment",
        "dimension": "online-experiments",
        "branch": "randomization",
        "taxonomy_path": ["在线随机实验与分流", "随机化与降方差架构"],
        "summary": "同时正交组合多个改动因子（如 标题 2 水平 × 配色 2 水平 × 定价展示 2 水平 = 8 组），不仅测各因子主效应，更能捕捉因子之间的交互协同或互斥效应。",
        "distinguishing_features": [
            "能发现单变量 A/B 测不出的“交互效应”（例如方案 A 单独无效、方案 B 单独无效，但 A+B 同时上转化暴涨）",
            "桶数随因子数指数爆炸（2^k），所需总流量远大于双臂 A/B，因子过多时须采用部分因子设计（Fractional Factorial）",
            "高阶交互项极易触发多重检验假阳性，必须配套 FDR 校正"
        ],
        "production_use_cases": [
            "高流量官网首页多元素（主图 × 标题 × CTA）联合优化",
            "营销邮件与广告素材多维元素协同效应识别",
            "推荐系统多路召回权重与 UI 卡片形态联合实验"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "large_traffic",
            "decision_stage": "ship_decision",
            "primary_output": "ate_ci",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Design a 2x2x2 Factorial Multivariate Test: define orthogonal factor levels, isolate main effects vs two-way interactions, compute per-cell sample size requirements, and apply Benjamini-Hochberg FDR correction across comparisons.",
            "negative_guardrails": "流量不够充裕时禁止塞入超过 3 个因子导致每桶样本稀疏、功效崩塌。",
            "parameters": {"cells": "2^k (cap k <= 3)", "bonus": "Detects factor interaction effects"}
        },
        "pairs_with": ["exp-met-multiple-fdr", "exp-met-power-mde", "exp-onl-cuped-variance"],
        "invalidation_note": "失效条件：因子过多切碎流量导致统计功效崩塌，或未做多重检验校正把噪声当交互效应。"
    },
    {
        "id": "exp-onl-stratified",
        "name": "分层与配对随机实验",
        "aliases": ["Stratified Randomization", "Matched-Pair RCT"],
        "entity_type": "online_experiment",
        "dimension": "online-experiments",
        "branch": "randomization",
        "taxonomy_path": ["在线随机实验与分流", "随机化与降方差架构"],
        "summary": "在随机分流前先按高相关协变量（如历史消费等级、设备平台、城市线级、企业规模）把总体切成若干同质层，再在每层内部独立做 50/50 随机分配，大幅降低组间失衡与估计方差。",
        "distinguishing_features": [
            "专治中小样本或 B2B 大客户分布极度右偏（少数鲸鱼客户左右全局均值）的偶然不平衡问题",
            "即使只有 100–500 个企业账号，配对分层也能保证实验组与对照组在历史营收规模上几乎完全对齐",
            "分析时应使用分层加权方差估计（而非退回普通无分层 t 检验），才能真正兑现方差缩减红利"
        ],
        "production_use_cases": [
            "B2B SaaS 企业客户池规模有限（数百家公司）的功能与定价实验",
            "高净值/鲸鱼用户占比极高的电商与金融产品实验",
            "跨区域或跨端（iOS/Android/Web）必须严控比例一致的实验"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "mid_cohort",
            "decision_stage": "ship_decision",
            "primary_output": "ate_ci",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Set up a Stratified / Matched-Pair RCT: select 1–2 pre-experiment covariates most correlated with the OEC (e.g. prior 30-day revenue tier), randomize 50/50 within each stratum, and compute stratified ATE and variance.",
            "negative_guardrails": "切勿按过多维度过度细分（如 50 个空层），也绝对禁止使用“实验开始后的变量”做分层。",
            "parameters": {"best_for": "Skewed B2B / Whale-heavy populations", "gain": "Prevents covariate imbalance"}
        },
        "pairs_with": ["exp-onl-cuped-variance", "exp-met-trimmed-winsor", "exp-onl-cluster-geo"],
        "invalidation_note": "失效条件：分层过细导致每层仅剩 1–2 个样本，或误用实验后变量分层引入对撞偏差。"
    },
    {
        "id": "exp-onl-cluster-geo",
        "name": "聚类与地理区隔实验",
        "aliases": ["Cluster Randomization", "Geo-Lift Experiment"],
        "entity_type": "online_experiment",
        "dimension": "online-experiments",
        "branch": "randomization",
        "taxonomy_path": ["在线随机实验与分流", "随机化与降方差架构"],
        "summary": "当用户之间存在强烈网络效应或共享供给（如打车、外卖、社交群聊、线下门店）时，放弃按个人分流，改以“城市/商圈/社交图簇”为整体聚类单元随机分配实验与对照。",
        "distinguishing_features": [
            "从物理上隔离组间串扰（Spillover）：A 城实验组司机不会抢 B 城对照组乘客的运力，守住因果纯净性",
            "最大代价是有效样本量从“100 万用户”骤降为“20 个城市”，且需考虑组内相关性（ICC）导致的方差膨胀",
            "常与合成控制法或地理配对（Matched-Market Geo-Lift）结合弥补聚类数量偏少的功效损失"
        ],
        "production_use_cases": [
            "网约车、即时配送、民宿等双边市场定价与派单策略实验",
            "品牌广告投放、线下大促的增量收益测算（Geo-Lift）",
            "社交产品按连通社群子图隔离的互动功能实验"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "mid_cohort",
            "decision_stage": "ship_decision",
            "primary_output": "ate_ci",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Design a Cluster / Geo-Lift Randomized Experiment: choose cluster granularity (city/market/social graph community) to contain network spillover, compute cluster-robust standard errors accounting for ICC, and pair matched markets pre-period.",
            "negative_guardrails": "严禁用用户级标准误（假装有 100 万独立样本）来算 20 个城市的 p 值，那会把假阳性率放大 10 倍以上。",
            "parameters": {"unit": "City / Market / Graph Cluster", "se_rule": "Cluster-robust SE (adjust for ICC)"}
        },
        "pairs_with": ["exp-cau-synth-control", "exp-onl-switchback", "exp-trp-sutva-spillover"],
        "invalidation_note": "失效条件：误按用户数而非聚类数计算标准误（严重伪显著），或跨城流动仍造成边界串扰。"
    },
    {
        "id": "exp-onl-switchback",
        "name": "时间片交替实验",
        "aliases": ["Switchback Experiment", "Time-Split Randomization"],
        "entity_type": "online_experiment",
        "dimension": "online-experiments",
        "branch": "randomization",
        "taxonomy_path": ["在线随机实验与分流", "随机化与降方差架构"],
        "summary": "在单一高耦合市场（如同一城市的全部外卖骑手与顾客）无法做空间隔离时，按固定时间片（如每 1 小时或每天）随机在“全城策略 A”与“全城策略 B”之间交替切换。",
        "distinguishing_features": [
            "完美消除同一时刻内的空间供给争夺串扰，是 DoorDash / Uber / 美团调度与动态定价算法的核心实验范式",
            "必须设置“清洗期（Burn-in / Washout Window）”丢弃切换瞬间前 10–15 分钟的在途订单，防止上一时间片的遗留状态污染下一片（Carryover Effect）",
            "时间片过短会导致遗留污染严重，过长则有效样本片数太少、易受天气/高峰波动干扰"
        ],
        "production_use_cases": [
            "同城即时配送派单算法与动态溢价策略验证",
            "单一共享库存或全局拍卖引擎的策略对比",
            "无法按城市拆分的全国统一大盘算法实验"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "mid_cohort",
            "decision_stage": "ship_decision",
            "primary_output": "ate_ci",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Design a Switchback Experiment: select time-block length exceeding median order lifecycle, randomize A/B across matched time-of-day blocks, drop a washout buffer at block boundaries to remove carryover bias, and compute block-level variance.",
            "negative_guardrails": "严禁用于具有数天甚至数周长期记忆效应的实验（如月度留存、订阅定价），时间片切换无法隔离跨期记忆。",
            "parameters": {"unit": "City × Time Block (e.g. 1–2h)", "guard": "Drop boundary washout period"}
        },
        "pairs_with": ["exp-onl-cluster-geo", "exp-trp-sutva-spillover", "exp-cau-its-time"],
        "invalidation_note": "失效条件：效应存在跨时间片长期遗留（Carryover），或未剔除切换窗口内的在途订单污染。"
    },
    {
        "id": "exp-onl-cuped-variance",
        "name": "CUPED 协方差降方差",
        "aliases": ["CUPED", "Controlled-Experiment Using Pre-Experiment Data"],
        "entity_type": "online_experiment",
        "dimension": "online-experiments",
        "branch": "randomization",
        "taxonomy_path": ["在线随机实验与分流", "随机化与降方差架构"],
        "summary": "利用用户在实验开始前的历史基线指标（如过去 14 天活跃度/消费额）做线性协方差调整，剔除个体固有差异噪音，在不增加 1 个流量的前提下把实验方差压低 30%–50%。",
        "distinguishing_features": [
            "等价于白赚 1.5x–2x 的免费流量，让原本需要跑 4 周才能显著的实验缩短至 2 周即可得出稳健结论",
            "核心公式：`Y_cuped = Y - θ * (X_pre - E[X_pre])`，其中 `θ = Cov(Y, X_pre) / Var(X_pre)`",
            "对老用户高频行为指标（留存、GMV、时长）降噪效果极佳，但对毫无历史数据的新注册用户无能为力"
        ],
        "production_use_cases": [
            "中小流量 SaaS 与高频内容产品加速 A/B 实验迭代周期",
            "高方差营收/ARPU 指标的灵敏度提升",
            "成熟实验平台默认内置的标准降方差引擎（Microsoft / Booking / Airbnb 标配）"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "mid_cohort",
            "decision_stage": "ship_decision",
            "primary_output": "ate_ci",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Apply CUPED variance reduction to an A/B test: compute pre-experiment covariate X strictly prior to assignment, estimate pooled theta = Cov(Y, X)/Var(X), transform Y_adj = Y - theta*(X - mean(X)), and verify variance reduction ratio (1 - rho^2).",
            "negative_guardrails": "严禁把“实验开始后才采集的变量”塞进协变量 X（会破坏无偏性导致严重因果扭曲）。",
            "parameters": {"reduction": "Var reduced by (1 - rho^2), typically 30%–50%", "constraint": "Strictly pre-experiment X"}
        },
        "pairs_with": ["exp-onl-ab-classic", "exp-met-power-mde", "exp-onl-stratified"],
        "invalidation_note": "失效条件：协变量混入实验后数据破坏无偏性，或纯新客场景无历史基线可利用。"
    },
    # ==================== 1. online-experiments / rollout-adaptive (6) ====================
    {
        "id": "exp-onl-canary-rollout",
        "name": "灰度放量与渐进实验",
        "aliases": ["Canary Release & Staged Rollout", "Progressive Delivery"],
        "entity_type": "online_experiment",
        "dimension": "online-experiments",
        "branch": "rollout-adaptive",
        "taxonomy_path": ["在线随机实验与分流", "灰度、序贯与自适应分配"],
        "summary": "按 1% → 5% → 25% → 50% → 100% 阶梯放量发布高风险改动，在每一阶自动比对对照组崩溃率、延迟与核心护栏指标，触发红线即秒级自动回滚。",
        "distinguishing_features": [
            "首要目标是“把最坏情况的爆炸半径锁死在 1%–5%”，而非单纯追求最高转化率提升",
            "重要统计陷阱：不同阶段（1% vs 50%）跨越不同星期与大盘流量时，绝不能把各阶段原始数据直接混在一起算总均值（极易触发辛普森悖论）",
            "必须与自动化特性开关（Feature Flags）及实时护栏告警联动"
        ],
        "production_use_cases": [
            "核心支付链路、底层推荐架构与大模型路由切换上线",
            "高风险 UI 大改版与客户端新版本渐进发布",
            "新模型版本替换时的延迟、成本与错误率护栏监控"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "large_traffic",
            "decision_stage": "ship_decision",
            "primary_output": "validity_guard",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Plan a Progressive Canary Rollout (1% -> 5% -> 25% -> 50% -> 100%): define automated rollback guardrails (error rate, P95 latency, crash rate) at each ramp gate, and enforce period-stratified analysis so unequal ramp ratios never trigger Simpson's Paradox.",
            "negative_guardrails": "严禁将 1% 阶段和 50% 阶段跨天数据直接合并加总计算总体转化率（权重变化会制造虚假反转）。",
            "parameters": {"ramp": "1% -> 5% -> 25% -> 50% -> 100%", "trap": "Pooling across ramp steps = Simpson's Paradox"}
        },
        "pairs_with": ["exp-met-oec-guardrail", "exp-trp-simpson", "exp-onl-holdout-longterm"],
        "invalidation_note": "失效条件：把不同放量比例（1% 与 50%）的跨天数据直接合并聚合，触发辛普森悖论翻转方向。"
    },
    {
        "id": "exp-onl-holdout-longterm",
        "name": "长期全局留出组",
        "aliases": ["Long-Term Global Holdout", "Cumulative Impact Holdback"],
        "entity_type": "online_experiment",
        "dimension": "online-experiments",
        "branch": "rollout-adaptive",
        "taxonomy_path": ["在线随机实验与分流", "灰度、序贯与自适应分配"],
        "summary": "全年或按季度划出 2%–5% 的全局对照人群暂不上线近期所有迭代改动，用来测量一连串短期 A/B 实验叠加后的真实长期留存净增量，戳破“局部涨、大盘平”的泡沫。",
        "distinguishing_features": [
            "解决两大痛点：1）短期 2 周 A/B 测不到 90 天留存衰减或新奇效应回落；2）20 个宣称各涨 +1% 的实验加起来大盘却只涨 +3% 的“叠加缩水”",
            "能直接暴露“杀鸡取卵型优化”（如疯狂弹窗短期涨点击、长期把留存做崩）",
            "需控制留出比例（2%–5%）与周期（1–2 季度），避免让留出组长期忍受过时体验或工程维护多套旧代码"
        ],
        "production_use_cases": [
            "增长团队季度/半年度真实累计 ROI 审计",
            "验证高频促活/推送策略是否透支 90 天长期留存",
            "大模型/推荐系统年度大版本综合收益复核"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "large_traffic",
            "decision_stage": "retrospective_audit",
            "primary_output": "ate_ci",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Establish a Quarterly Long-Term Holdout (3% traffic): exclude holdout users from a bundled set of growth/ranking launches for 90 days, compare cumulative net retention and revenue against sum of short-term A/B claims, and schedule clean code sunset after audit.",
            "negative_guardrails": "禁止留出过久（超过 6 个月）导致旧代码分支腐化瘫痪，也禁止把重大安全修复挡在留出组外。",
            "parameters": {"size": "2%–5% traffic", "horizon": "60–90 days quarterly reset"}
        },
        "pairs_with": ["exp-met-novelty-primacy", "exp-met-proxy-surrogate", "exp-onl-canary-rollout"],
        "invalidation_note": "失效条件：留出组因未获关键 Bug 修复而自然流失，或跨期过长导致旧代码维护失真。"
    },
    {
        "id": "exp-onl-mab-bandit",
        "name": "多臂老虎机自适应分流",
        "aliases": ["Multi-Armed Bandit (MAB)", "Thompson Sampling / UCB"],
        "entity_type": "online_experiment",
        "dimension": "online-experiments",
        "branch": "rollout-adaptive",
        "taxonomy_path": ["在线随机实验与分流", "灰度、序贯与自适应分配"],
        "summary": "不再死板维持 50/50 均分流量，而是边跑边动态把更多流量倾斜给当前表现更优的候选臂（利用 Exploitation），同时保留少量流量探索不确定臂（探索 Exploration），最小化试验期机会成本。",
        "distinguishing_features": [
            "核心目标不是“给每个版本出精准置信区间”，而是“在极短窗口期（如双十一 24 小时大促、突发新闻标题）把总收益最大化”",
            "要求反馈极快（点击/下单数分钟至数小时回传）；如果指标需要 30 天才知道（月留存），MAB 完全施展不开",
            "因流量分配随时间动态变化，普通均值对比存在严重选择偏差，不适合做严谨长期因果归因"
        ],
        "production_use_cases": [
            "限时大促活动主图、新闻标题与广告创意实时择优",
            "多候选 Prompt / 营销短信模板的短期即时点击最大化",
            "上下文老虎机（Contextual Bandit）做千人千面首屏卡片推荐"
        ],
        "facets": {
            "causal_strength": "quasi_observational",
            "sample_requirement": "large_traffic",
            "decision_stage": "ship_decision",
            "primary_output": "ate_ci",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Configure a Thompson Sampling Multi-Armed Bandit: verify fast reward feedback (< 24h), set minimum 5–10% exploration floor to handle non-stationary traffic, and optimize cumulative regret rather than fixed-horizon p-value inference.",
            "negative_guardrails": "严禁将 MAB 用于需要 14–30 天延迟反馈的留存/复购指标，或拿动态分配的原始均值冒充无偏因果 ATE。",
            "parameters": {"algorithm": "Thompson Sampling / UCB", "requirement": "Fast reward feedback (<24h)"}
        },
        "pairs_with": ["exp-met-bayesian-prob", "exp-onl-ab-classic", "exp-met-novelty-primacy"],
        "invalidation_note": "失效条件：核心指标反馈延迟过长（如月留存），或把动态倾斜后的原始均值当成无偏因果效应。"
    },
    {
        "id": "exp-onl-sequential-test",
        "name": "序贯检验与随时停机",
        "aliases": ["Sequential Testing (mSPRT)", "Always-Valid p-Values"],
        "entity_type": "online_experiment",
        "dimension": "online-experiments",
        "branch": "rollout-adaptive",
        "taxonomy_path": ["在线随机实验与分流", "灰度、序贯与自适应分配"],
        "summary": "使用混合序贯概率比检验（mSPRT）或组序贯边界（O'Brien-Fleming），构建“随时有效置信序列（Always-Valid CI）”，允许团队每天查看看板并在效应极大或触发严重负向时合法提前停机，同时严守 5% 假阳性上限。",
        "distinguishing_features": [
            "正面根治“偷窥 p 值（Peeking）”顽疾：用稍微更宽的动态边界换取全天候合法盯盘与早期熔断权",
            "当真实提升远超预期（或出现严重负向 Bug）时，比固定样本量检验快 30%–50% 做出决策",
            "代价是若真实效应刚好卡在极小 MDE 附近，跑满所需样本量比固定样本检验多约 10%–20%"
        ],
        "production_use_cases": [
            "高频迭代产品团队的日常实验平台默认检验引擎（Optimizely / Statsig / Eppo）",
            "需要尽早熔断负向风险的新功能上线实验",
            "业务方习惯每天盯实验看板的组织环境"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "large_traffic",
            "decision_stage": "ship_decision",
            "primary_output": "ate_ci",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Implement Sequential Testing (mSPRT / Group Sequential O'Brien-Fleming): replace naive daily t-tests with always-valid confidence sequences preserving overall alpha=0.05 under continuous monitoring, while enforcing a minimum 7-day cycle to cover weekly seasonality.",
            "negative_guardrails": "即使统计边界在实验第 2 天就已显著越界，仍须跑满至少 1 个完整周周期（7 天），避免周末/工作日结构性偏差。",
            "parameters": {"method": "mSPRT / Always-Valid CI", "min_duration": ">= 7 days (weekly cycle)"}
        },
        "pairs_with": ["exp-trp-peeking", "exp-met-frequentist-ci", "exp-onl-ab-classic"],
        "invalidation_note": "失效条件：虽然避免了统计偷窥膨胀，但若第 1–2 天即停机仍会漏掉工作日/周末周期与新奇衰减。"
    },
    {
        "id": "exp-onl-aa-sanity",
        "name": "A/A 空跑与分流健康校验",
        "aliases": ["A/A Sanity Test", "SRM Telemetry Audit"],
        "entity_type": "online_experiment",
        "dimension": "online-experiments",
        "branch": "rollout-adaptive",
        "taxonomy_path": ["在线随机实验与分流", "灰度、序贯与自适应分配"],
        "summary": "给实验组与对照组下发 100% 完全相同的页面/策略空跑 1 周，并用卡方检验核对两组实际曝光人数比例（SRM），以此校准实验平台哈希分流、埋点回传与方差公式本身是否存在系统性 Bug。",
        "distinguishing_features": [
            "任何新搭的实验平台或新接入的关键指标，上线首个真实 A/B 前必须先过 A/A 空跑体检",
            "在健康平台上，连续跑 100 次 A/A 测试的 p 值应呈 `[0, 1]` 均匀分布（约 5% 偶然 < 0.05）；若连续偏斜，说明底层埋点或分流已坏",
            "配合每次实验自动执行的 SRM 卡方检验（p < 0.001 即熔断），是实验可信度的第一道安检门"
        ],
        "production_use_cases": [
            "新建 A/B 实验平台或更换分流 SDK 后的上线前验收",
            "排查“为什么这个改版看起来涨了 8% 却和后台营收对不上”",
            "每次正式 A/B 实验开跑 24 小时后的自动化分流健康度体检"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "large_traffic",
            "decision_stage": "retrospective_audit",
            "primary_output": "validity_guard",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Run an A/A Sanity Test and SRM Diagnostic: assign two identical treatments via production hashing, verify p-value uniformity across metrics, and run a chi-square Sample Ratio Mismatch check (flagging any p < 0.001 before trusting treatment lifts).",
            "negative_guardrails": "严禁在 SRM 已经亮红灯（分流比例严重偏离 50/50）的情况下继续强行解读业务指标提升。",
            "parameters": {"srm_gate": "Chi-square p < 0.001 = INVALID", "aa_expect": "Uniform p-values"}
        },
        "pairs_with": ["exp-trp-srm-mismatch", "exp-onl-ab-classic", "exp-met-oec-guardrail"],
        "invalidation_note": "失效条件：只做过一次 A/A 就一劳永逸，忽略后续新埋点、机器人流量或客户端异步加载引入的 SRM。"
    },
    {
        "id": "exp-onl-interleaving",
        "name": "搜索排序交错实验",
        "aliases": ["Search Interleaving", "Team-Draft Interleaving"],
        "entity_type": "online_experiment",
        "dimension": "online-experiments",
        "branch": "rollout-adaptive",
        "taxonomy_path": ["在线随机实验与分流", "灰度、序贯与自适应分配"],
        "summary": "针对搜索与推荐排序算法，不再把用户拆成两组，而是把算法 A 与算法 B 各自排出的结果交替混排进**同一个用户看到的同一页列表**中，统计用户点击了哪边贡献的结果，灵敏度比传统 A/B 高 10–100 倍。",
        "distinguishing_features": [
            "因为每个用户在完全相同的搜索词与上下文中同时对比了 A 与 B，彻底消除了用户间个体差异方差（配对到极致）",
            "Netflix / Google / LinkedIn 用来在 1 天内从 20 个候选排序模型中快速初筛出 Top 2，再送入经典 A/B 测长期留存",
            "局限性：只能测点击/交互偏好（相对胜率），无法直接测总体 GMV、停留时长或长期留存的绝对增量"
        ],
        "production_use_cases": [
            "搜索引擎、站内检索与 RAG 召回重排模型快速初筛",
            "信息流与商品推荐排序模型的高速离线→线上筛选漏斗",
            "中小流量垂直站点的排序算法灵敏对比"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "mid_cohort",
            "decision_stage": "ship_decision",
            "primary_output": "ate_ci",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Design a Team-Draft Interleaving experiment for ranking models A vs B: alternate picks fairly into a single ranked list per query, credit clicks back to the originating ranker, and graduate top winners to a standard A/B test for business OEC validation.",
            "negative_guardrails": "禁止仅凭交错点击胜率就直接全量上线而不做 A/B 商业/护栏复核（点击偏高可能是标题党）。",
            "parameters": {"sensitivity": "10x–100x faster than A/B", "scope": "Relative ranking preference only"}
        },
        "pairs_with": ["exp-onl-ab-classic", "exp-met-proxy-surrogate", "exp-onl-cuped-variance"],
        "invalidation_note": "失效条件：只测出点击偏好却漏掉“高点击低转化/标题党”伤害，未接后续 A/B 测绝对业务收益。"
    },
    # ==================== 2. quasi-causal / panel-natural (6) ====================
    {
        "id": "exp-cau-did",
        "name": "双重差分法",
        "aliases": ["Difference-in-Differences (DiD)", "Parallel-Trends Quasi-Experiment"],
        "entity_type": "causal_design",
        "dimension": "quasi-causal",
        "branch": "panel-natural",
        "taxonomy_path": ["准实验与观测因果推断", "面板对照与自然实验"],
        "summary": "当无法随机分流（如仅在 A 省/部分门店推行新政或上线新定价）时，用“实验组前后变化”减去“未受干预对照组同期的自然变化”，扣掉共同时间趋势与大盘季节波动，剥离出净因果效应。",
        "distinguishing_features": [
            "生命线假设是**平行趋势（Parallel Trends）**：在干预发生之前，实验组与对照组的历史走势必须保持平行，否则差分结果严重偏误",
            "必须绘制事件研究法（Event Study）事前多期系数图并做安慰剂时间点检验，证明事前趋势无系统分叉",
            "若各地区分批不同时间上线（Staggered Adoption），传统双向固定效应（TWFE）可能产生负权重偏误，须用 Callaway-Sant'Anna 等现代稳健估计器"
        ],
        "production_use_cases": [
            "区域试点政策、线下门店改造与跨城营销活动效果评估",
            "无法按用户分流的 B2B 行业功能或会员涨价事后因果复盘",
            "经济学、公共政策与宏观商业事件影响测算"
        ],
        "facets": {
            "causal_strength": "quasi_observational",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "ate_ci",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Execute a Difference-in-Differences (DiD) causal analysis: verify pre-treatment parallel trends via event-study leads plot, check for simultaneous confounding shocks, compute clustered standard errors at the treatment-unit level, and run an in-time placebo test.",
            "negative_guardrails": "严禁在事前两组走势明显发散（违背平行趋势）或干预同期实验组独发大促时强行宣称 DiD 因果成立。",
            "parameters": {"key_assumption": "Pre-treatment Parallel Trends", "formula": "(T_post - T_pre) - (C_post - C_pre)"}
        },
        "pairs_with": ["exp-cau-placebo-test", "exp-cau-synth-control", "exp-cau-its-time"],
        "invalidation_note": "失效条件：干预前两组走势本就不平行（违背平行趋势），或实验组同期叠加了其他独有活动干扰。"
    },
    {
        "id": "exp-cau-synth-control",
        "name": "合成控制法",
        "aliases": ["Synthetic Control Method (SCM)", "Weighted Counterfactual"],
        "entity_type": "causal_design",
        "dimension": "quasi-causal",
        "branch": "panel-natural",
        "taxonomy_path": ["准实验与观测因果推断", "面板对照与自然实验"],
        "summary": "当被干预对象只有 1 个或极少数大型单元（如仅在上海推出新模式，找不到任何单一城市完全相似）时，用多个未干预城市的非负凸组合加权拼出一个事前走势严丝合缝的“合成上海”作为反事实对照。",
        "distinguishing_features": [
            "把“主观挑一个对照城市”升级为“数据驱动的最优凸权重拟合”，大幅缓解单一对照组挑选偏差",
            "推理检验主要依赖**安慰剂排列检验（In-Space Placebo）**：轮流把每个未干预城市假装成实验组重算，看真实干预城市的缺口是否显著大于所有伪实验组",
            "如果干预城市本身处于所有对照单元的极端包络之外（如全网体量第一且无任何组合能拟合），合成控制将失真"
        ],
        "production_use_cases": [
            "单城市试点、大型品牌电视/户外广告投放增量（Geo-Lift）",
            "重大监管政策或单一国家市场定价调整的因果评估",
            "大客户专属功能改造后的反事实营收对比"
        ],
        "facets": {
            "causal_strength": "quasi_observational",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "ate_ci",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Build a Synthetic Control counterfactual: fit non-negative weights summing to 1 across donor units to minimize pre-treatment RMSPE, inspect pre-period fit quality, and validate significance via leave-one-out and in-space placebo permutation tests.",
            "negative_guardrails": "严禁把同样受到溢出影响或也做过活动的城市放进 Donor Pool 供体池，也禁止在事前拟合误差极大时硬算事后增量。",
            "parameters": {"weights": "Non-negative, sum to 1", "inference": "In-space placebo RMSPE ratio"}
        },
        "pairs_with": ["exp-cau-did", "exp-cau-placebo-test", "exp-onl-cluster-geo"],
        "invalidation_note": "失效条件：供体池被溢出污染、事前拟合差，或被干预单元体量处于供体池凸包之外。"
    },
    {
        "id": "exp-cau-rdd",
        "name": "断点回归设计",
        "aliases": ["Regression Discontinuity Design (RDD)", "Threshold Cutoff Causal"],
        "entity_type": "causal_design",
        "dimension": "quasi-causal",
        "branch": "panel-natural",
        "taxonomy_path": ["准实验与观测因果推断", "面板对照与自然实验"],
        "summary": "利用业务中天然存在的硬门槛规则（如满 100 元包邮、信用分 ≥ 650 批贷、活跃分 ≥ 80 发券），比较紧贴门槛左右极窄窗口内的样本（如 649 分 vs 651 分），近似还原局域随机实验。",
        "distinguishing_features": [
            "在所有准实验方法中内部因果效度最接近 RCT，因为 649 分与 651 分人群在能力与背景上几乎无系统差异",
            "核心前提是**无精准操控（No Manipulation）**：用户不能精确刷分跨过门槛（可用 McCrary 密度检验查看门槛右侧是否异常堆积）",
            "固有局限：估出来的是门槛附近的“局域平均处理效应（LATE）”，外推到远离门槛的人群（如 900 分高分客）可能失效"
        ],
        "production_use_cases": [
            "信用风控授信门槛、满减包邮线、会员等级分界线的真实因果增量测算",
            "教育奖学金分数线、推荐系统打分截断阈值的效果评估",
            "平台流量扶持门槛对创作者留存的真实影响"
        ],
        "facets": {
            "causal_strength": "quasi_observational",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "ate_ci",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Conduct a Regression Discontinuity Design (RDD): plot outcome jump at the deterministic cutoff with local linear regression inside an optimal bandwidth, run a McCrary density test for threshold gaming/manipulation, and report bandwidth sensitivity.",
            "negative_guardrails": "严禁在用户可轻易凑单/刷分跨过门槛（门槛右侧样本暴堆）时直接套用 RDD，也禁止把局域效应外推到全量人群。",
            "parameters": {"estimand": "Local ATE (LATE) at cutoff", "check": "McCrary density test (no gaming)"}
        },
        "pairs_with": ["exp-cau-placebo-test", "exp-met-sensitivity-bounds", "exp-cau-did"],
        "invalidation_note": "失效条件：用户可精准刷分/凑单越过阈值导致两侧人群失衡，或将门槛局域效应错误外推至全盘。"
    },
    {
        "id": "exp-cau-iv-instrument",
        "name": "工具变量法",
        "aliases": ["Instrumental Variables (IV)", "2SLS / Encouragement Design"],
        "entity_type": "causal_design",
        "dimension": "quasi-causal",
        "branch": "panel-natural",
        "taxonomy_path": ["准实验与观测因果推断", "面板对照与自然实验"],
        "summary": "当用户是否使用某功能存在严重自选择偏差（如“用了 AI 助手的人本来就是高活高手”）时，引入一个只影响“使用意愿”但不直接影响最终结果的随机外生推力（如随机弹窗引导/优惠券），用两阶段最小二乘剥离出真实因果效应。",
        "distinguishing_features": [
            "互联网最常用落地形态是**鼓励实验（Encouragement Design）**：无法强制不让对照组用某功能，但可以随机给一半人发强引导提示作为工具变量",
            "三大铁律：相关性（工具必须强力拉动使用，第一阶段 F > 10）、独立性（工具随机分配）、排他性（工具只能通过拉动目标行为影响结果，不能抄近路直接影响结果）",
            "弱工具变量（引导太弱拉不动使用）会导致标准误爆炸且估计严重偏误"
        ],
        "production_use_cases": [
            "评估某项不可强制关闭功能（如移动端 App、会员权益、AI 副驾驶）的真实留存贡献",
            "处理存在严重不依从（Non-Compliance）的线上实验（计算 CACE / LATE）",
            "计量经济与医学临床依从性校准"
        ],
        "facets": {
            "causal_strength": "quasi_observational",
            "sample_requirement": "large_traffic",
            "decision_stage": "retrospective_audit",
            "primary_output": "ate_ci",
            "failure_risk": "high_mislead"
        },
        "ai_invocation": {
            "prompt": "Set up an Instrumental Variables (2SLS / Encouragement Design): verify instrument relevance (first-stage F-stat > 10), defend the exclusion restriction (instrument affects Y solely via treatment uptake D), and estimate Complier Average Causal Effect (CACE).",
            "negative_guardrails": "严禁使用第一阶段 F < 10 的弱工具变量，或工具本身直接刺激了消费（如发大额现金券会直接拉动消费，违反排他性）。",
            "parameters": {"check": "First-stage F > 10 + Exclusion restriction", "estimand": "CACE / Complier LATE"}
        },
        "pairs_with": ["exp-cau-dag-backdoor", "exp-trp-selection-bias", "exp-met-sensitivity-bounds"],
        "invalidation_note": "失效条件：工具变量违反排他性（直接影响了结果），或拉动率太弱（F < 10）导致估计剧烈失真。"
    },
    {
        "id": "exp-cau-its-time",
        "name": "中断时间序列",
        "aliases": ["Interrupted Time Series (ITS)", "Pre-Post Trend Break"],
        "entity_type": "causal_design",
        "dimension": "quasi-causal",
        "branch": "panel-natural",
        "taxonomy_path": ["准实验与观测因果推断", "面板对照与自然实验"],
        "summary": "在全量一次性上线、完全没有任何并行对照组的情况下，利用干预前足够长的历史时间序列拟合基准趋势与季节性，检验干预瞬间是否出现显著的“水平跃迁（Level Shift）”或“斜率拐点（Slope Change）”。",
        "distinguishing_features": [
            "比粗糙的“上月 vs 本月前后对比”严谨得多，因为它显式控制了原有的上升/下降趋势与周期季节性",
            "最大硬伤是**无法排除同期伴随事件（History Threat）**：如果上线新版本的同一天恰好赶上竞品宕机、节假日或自然热搜，ITS 无法区分谁是真因",
            "必须处理时间序列自相关（Autocorrelation），否则标准误会被严重低估导致假显著"
        ],
        "production_use_cases": [
            "全站品牌重塑、全量定价调整或全网法规生效后的影响评估",
            "无并行对照组的底层基础设施性能/延迟优化复盘",
            "公共卫生或宏观政策一次性全面实施的趋势断点分析"
        ],
        "facets": {
            "causal_strength": "quasi_observational",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "ate_ci",
            "failure_risk": "high_mislead"
        },
        "ai_invocation": {
            "prompt": "Run an Interrupted Time Series (ITS) segmented regression: model pre-intervention trend and seasonality, estimate immediate level shift and post-slope change with autocorrelation-robust (Newey-West/ARIMA) errors, and audit for concurrent external shocks.",
            "negative_guardrails": "严禁忽略季节性或自相关直接做普通 OLS 回归，更不能在同期存在大促/热搜/竞品异动时把全部变化归功于自身改版。",
            "parameters": {"captures": "Level shift + Slope change", "weakness": "Vulnerable to concurrent shocks"}
        },
        "pairs_with": ["exp-cau-did", "exp-cau-placebo-test", "exp-trp-confounding"],
        "invalidation_note": "失效条件：干预同期发生大盘/节假日/竞品外部事件，或未校正时间序列自相关导致假显著。"
    },
    {
        "id": "exp-cau-dag-backdoor",
        "name": "因果图与后门路径调整",
        "aliases": ["Causal DAG & Backdoor Criterion", "Pearl Structural Causal Model"],
        "entity_type": "causal_design",
        "dimension": "quasi-causal",
        "branch": "panel-natural",
        "taxonomy_path": ["准实验与观测因果推断", "面板对照与自然实验"],
        "summary": "在跑任何回归或机器学习归因模型前，先用有向无环图（DAG）画出处理、结果、混淆因子、中介变量与对撞因子的因果箭头，依据 Judea Pearl 后门准则精确判定“哪些变量必须控制、哪些变量绝对禁止控制”。",
        "distinguishing_features": [
            "一举破解数据分析最大误区——“把数据库里所有字段全扔进回归做控制”（厨房水槽回归）反而会因控制了中介变量或对撞因子把真因果毁掉",
            "清晰区分三类三元组：分叉混淆（Fork，必须控制）、链式中介（Mediator，测总效应时禁控）、对撞汇聚（Collider，控制即打开虚假相关）",
            "把隐藏在分析者脑子里的领域假设白纸黑字透明化，供团队评审质疑"
        ],
        "production_use_cases": [
            "任何观测数据因果建模（PSM / 回归调整 / Uplift）前的变量筛选蓝图",
            "排查“为什么加了一个控制变量后系数方向突然反转”",
            "跨部门争议归因复盘时统一因果假设语言"
        ],
        "facets": {
            "causal_strength": "quasi_observational",
            "sample_requirement": "micro_qual",
            "decision_stage": "problem_discovery",
            "primary_output": "validity_guard",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Construct a Causal DAG before observational modeling: explicitly map treatment, outcome, confounders (must adjust), mediators (do not adjust for total effect), and colliders (never adjust), then derive the minimal sufficient adjustment set via the Backdoor Criterion.",
            "negative_guardrails": "禁止不画因果结构图就盲目把所有可用特征塞进回归或倾向得分模型（极易误控对撞因子或事后变量）。",
            "parameters": {"rule": "Control Confounders | Block Mediators/Colliders", "framework": "Pearl Backdoor Criterion"}
        },
        "pairs_with": ["exp-trp-collider-bias", "exp-trp-confounding", "exp-cau-psm-matching"],
        "invalidation_note": "失效条件：图中遗漏了关键未观测混淆因子（Unmeasured Confounder），导致后门路径并未真正阻断。"
    },
    # ==================== 2. quasi-causal / matching-cohort (6) ====================
    {
        "id": "exp-cau-psm-matching",
        "name": "倾向得分匹配",
        "aliases": ["Propensity Score Matching (PSM)", "IPW / Doubly Robust Weighting"],
        "entity_type": "causal_design",
        "dimension": "quasi-causal",
        "branch": "matching-cohort",
        "taxonomy_path": ["准实验与观测因果推断", "匹配、队列与归因合成"],
        "summary": "针对无法随机化的观测数据（如自愿开通会员 vs 未开通），先用历史可观测特征预测每个用户“被处理的概率（倾向得分）”，再把得分相近的处理组与对照组配对或逆概率加权（IPW），平衡已知特征差异。",
        "distinguishing_features": [
            "匹配完成后必须检查**协变量平衡度（SMD < 0.1）**与**共同支撑域（Common Support / Overlap）**，剔除无匹配对象的极端样本",
            "致命边界：PSM 只能消除**已观测特征**的偏差，对“未观测到的内在动机/隐性意愿”（Unobserved Confounding）完全无能为力",
            "现代工程实践更推荐双重稳健估计（Doubly Robust / AIPW），在倾向模型或结果模型任一正确时仍保持一致"
        ],
        "production_use_cases": [
            "评估历史自发功能使用（如开通会员、订阅通知）的留存增量初估",
            "医疗、教育与 B2B 客户成功团队难以做随机拦截时的观测评估",
            "作为正式上线鼓励实验（IV）或 A/B 实验前的低成本预研证据"
        ],
        "facets": {
            "causal_strength": "quasi_observational",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "ate_ci",
            "failure_risk": "high_mislead"
        },
        "ai_invocation": {
            "prompt": "Run a Propensity Score Matching / Doubly Robust (AIPW) observational study: select pre-treatment confounders via a Causal DAG, inspect propensity overlap (common support), verify post-matching SMD < 0.1 for all covariates, and run Rosenbaum sensitivity bounds.",
            "negative_guardrails": "严禁宣称 PSM 已彻底证明因果——必须明确披露未观测混淆（如用户内在高意向）可能高估真实效应。",
            "parameters": {"balance_gate": "Post-match SMD < 0.1", "blindspot": "Cannot fix unobserved confounders"}
        },
        "pairs_with": ["exp-cau-dag-backdoor", "exp-met-sensitivity-bounds", "exp-trp-selection-bias"],
        "invalidation_note": "失效条件：存在未观测到的内在意愿混淆因子，或两组倾向得分几乎不重叠导致强行外推。"
    },
    {
        "id": "exp-cau-cohort-analysis",
        "name": "同群队列追踪分析",
        "aliases": ["Cohort Analysis", "Longitudinal Retention Matrix"],
        "entity_type": "causal_design",
        "dimension": "quasi-causal",
        "branch": "matching-cohort",
        "taxonomy_path": ["准实验与观测因果推断", "匹配、队列与归因合成"],
        "summary": "按用户首次入场时间（注册周/月）或首次行为特征划分固定同群队列，纵向追踪每个批次在生命周期第 1/3/6/12 期的留存、复购与 LTV，剥离“新客激增掩盖老客流失”的混合均值假象。",
        "distinguishing_features": [
            "把全局汇总指标拆解为“生命周期老化效应（Age）× 入场批次质量（Cohort）× 外部时间冲击（Period）”三个正交视角",
            "一眼区分是“新来的渠道流量质量变差了”（新批次首月就低），还是“产品出了全局大事故”（所有老批次在同一日历月同时下跌）",
            "虽不直接等价于随机因果，但它是发现真问题、提出高质量实验假设的必经诊断基座"
        ],
        "production_use_cases": [
            "订阅 SaaS、消费 App 与课程产品的留存健康度与 PMF 验证",
            "对比不同获客渠道或不同定价批次用户的 180 天真实 LTV",
            "排查“总月活在涨但业务越来越吃力”的隐形留存恶化"
        ],
        "facets": {
            "causal_strength": "exploratory_signal",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "behavior_insight",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Build a Cohort Retention & LTV Matrix: group users by acquisition week/month and channel, track relative lifetime periods (M0–M12), separate cohort-quality shifts from calendar-period shocks, and check whether retention curves flatten.",
            "negative_guardrails": "禁止把未满统计周期的最新残缺批次（右删失 Right-Censored）直接拿来和完整老批次比累计营收。",
            "parameters": {"axes": "Cohort (Signup) × Relative Age (M0..M12)", "guard": "Mask right-censored cells"}
        },
        "pairs_with": ["exp-trp-survivorship", "exp-onl-holdout-longterm", "exp-trp-simpson"],
        "invalidation_note": "失效条件：混入渠道结构变化误当产品改进，或拿未跑满周期的右删失新批次直接做同比。"
    },
    {
        "id": "exp-cau-uplift-hte",
        "name": "增量 Uplift 与异质性效应",
        "aliases": ["Uplift Modeling / HTE", "CATE (Causal Forest / T-Learner)"],
        "entity_type": "causal_design",
        "dimension": "quasi-causal",
        "branch": "matching-cohort",
        "taxonomy_path": ["准实验与观测因果推断", "匹配、队列与归因合成"],
        "summary": "超越“全局平均有效（ATE）”，基于随机实验数据估计不同细分人群的条件平均处理效应（CATE），精准把用户分为“可被说服者（Persuadables）”“本来就会买（Sure Things）”“无动于衷（Lost Causes）”与“反感流失（Sleeping Dogs）”。",
        "distinguishing_features": [
            "核心洞察：全局平均提升 +0.2% 不显著，可能是因为对新客涨了 +5%、同时把老客惹毛跌了 -4.6% 正负抵消",
            "在营销发券与挽留场景价值巨大：只给“发券才买、不发不买”的 Persuadables 发券，省下 60% 白送给 Sure Things 的补贴成本",
            "高危风险：事后切 20 个维度硬找显著子群极易落入 p-Hacking，必须用预注册子群或 Honest Causal Forest 样本切分交叉验证"
        ],
        "production_use_cases": [
            "精准优惠券发放与流失挽留预算效率最大化（只触达可说服人群）",
            "发现新功能对“新用户 vs 老用户”“移动端 vs 桌面端”的相反方向影响",
            "个性化定价、权益推送与医疗精准分群治疗"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "large_traffic",
            "decision_stage": "ship_decision",
            "primary_output": "ate_ci",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Estimate Heterogeneous Treatment Effects (CATE / Uplift) from RCT data: use honest sample-splitting (Causal Forest / X-Learner) to segment Persuadables vs Sure Things vs Sleeping Dogs, evaluate via Qini/AUUC curve, and validate top segments in a holdout RCT.",
            "negative_guardrails": "严禁在未做样本切分或多重检验校正的情况下，把事后暴力切分出来的偶然子群波动当成真实异质性规律。",
            "parameters": {"quadrants": "Persuadables / Sure Things / Lost / Sleeping Dogs", "metric": "Qini / AUUC"}
        },
        "pairs_with": ["exp-met-multiple-fdr", "exp-trp-p-hacking", "exp-onl-ab-classic"],
        "invalidation_note": "失效条件：事后随意切分几十个维度寻找偶然显著子群（数据挖矿），在复现实验中立刻归零。"
    },
    {
        "id": "exp-cau-mmm-media",
        "name": "营销组合归因模型",
        "aliases": ["Marketing Mix Modeling (MMM)", "Bayesian Adstock & Saturation"],
        "entity_type": "causal_design",
        "dimension": "quasi-causal",
        "branch": "matching-cohort",
        "taxonomy_path": ["准实验与观测因果推断", "匹配、队列与归因合成"],
        "summary": "在跨渠道隐私受限（无 Cookie/跨端断点、含线下/品牌广告）场景下，利用聚合级周度投放花费与总营收时间序列，结合广告衰减（Adstock）与边际递减曲线（Hill 饱和函数）估算各渠道真实边际 ROI。",
        "distinguishing_features": [
            "不依赖个人级追踪 Cookie，能同时纳入品牌视频、播客、线下户外与搜索/信息流做全渠道预算分配优化",
            "核心弱点是聚合数据共线性极强（各渠道常在旺季同时加投），纯观测 MMM 的参数区间极宽",
            "现代黄金标准是**实验校准 MMM（Incrementality-Calibrated MMM）**：用 2–3 次地理增粉实验（Geo-Lift）的真因果结果作为贝叶斯先验锚定模型"
        ],
        "production_use_cases": [
            "跨线上/线下/品牌广告的多渠道季度营销预算分配",
            "识别某广告渠道是否已越过边际递减饱和拐点",
            "替代容易严重高估品牌搜索词的末次点击归因（Last-Click）"
        ],
        "facets": {
            "causal_strength": "quasi_observational",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "ate_ci",
            "failure_risk": "high_mislead"
        },
        "ai_invocation": {
            "prompt": "Build a Bayesian Marketing Mix Model (MMM): model channel Adstock carryover and Hill saturation curves across >= 104 weekly observations, control for seasonality/pricing, and calibrate channel priors using Geo-Lift incrementality experiments.",
            "negative_guardrails": "严禁拿不足 1 年的稀疏周度数据或高度共线投放数据直接输出“精确到小数点后两位”的渠道 ROI。",
            "parameters": {"curves": "Adstock decay + Hill saturation", "calibration": "Anchor with Geo-Lift RCT priors"}
        },
        "pairs_with": ["exp-onl-cluster-geo", "exp-met-bayesian-prob", "exp-trp-confounding"],
        "invalidation_note": "失效条件：多渠道在旺季同步加投造成严重多重共线性，且缺乏地理增粉实验先验校准。"
    },
    {
        "id": "exp-cau-placebo-test",
        "name": "安慰剂检验与负对照",
        "aliases": ["Placebo & Negative Control Test", "Falsification Check"],
        "entity_type": "causal_design",
        "dimension": "quasi-causal",
        "branch": "matching-cohort",
        "taxonomy_path": ["准实验与观测因果推断", "匹配、队列与归因合成"],
        "summary": "故意在“理论上绝对不应该产生效应”的时间点（事前假干预）、人群（未触达群体）或结果指标（与改动毫无物理关系的负对照指标）上跑一遍完全相同的因果估计流程——如果竟然测出显著效应，立刻证明当前模型存在隐蔽混淆或 Bug。",
        "distinguishing_features": [
            "所有准实验（DiD / 合成控制 / RDD / PSM）与高风险业务复盘最犀利的“照妖镜”与证伪武器",
            "三类常用安慰剂：时间安慰剂（把上线日往前假挪 30 天）、对象安慰剂（未上线城市的伪处理）、结果负对照（改了结账页却发现“注册前首页加载”显著变化）",
            "通过安慰剂检验不能 100% 证明模型无误，但通不过则 100% 证明结论不可信"
        ],
        "production_use_cases": [
            "DiD / RDD / 合成控制法报告附带的必做稳健性检验模块",
            "排查线上 A/B 实验中疑似埋点串扰或流量污染的异常高提升",
            "审读外部行业白皮书与论文时快速检验作者是否做了证伪自查"
        ],
        "facets": {
            "causal_strength": "quasi_observational",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "validity_guard",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Design a Falsification / Placebo Test suite for a causal claim: execute an in-time placebo (shifted pre-period date), an in-space placebo (untreated donor units), and a negative-control outcome that the intervention cannot physically affect; invalidate the model if placebo effects are significant.",
            "negative_guardrails": "禁止跳过安慰剂检验直接向管理层汇报准实验因果收益，也禁止安慰剂显著后悄悄删掉不报告。",
            "parameters": {"types": "In-time / In-space / Negative-control outcome", "verdict": "Significant placebo = broken model"}
        },
        "pairs_with": ["exp-cau-did", "exp-cau-synth-control", "exp-cau-rdd"],
        "invalidation_note": "失效条件：挑选了其实会受间接溢出影响的伪负对照指标，或未报告失败的安慰剂结果。"
    },
    {
        "id": "exp-cau-meta-synthesis",
        "name": "系统综述与元分析",
        "aliases": ["Meta-Analysis & Forest Plot", "Cross-Experiment Evidence Synthesis"],
        "entity_type": "causal_design",
        "dimension": "quasi-causal",
        "branch": "matching-cohort",
        "taxonomy_path": ["准实验与观测因果推断", "匹配、队列与归因合成"],
        "summary": "通过逆方差加权与随机效应模型合并多项独立实验或历史研究的结果（森林图 Forest Plot），评估跨场景效应一致性（异质性 I²），并借助漏斗图排查“只发表正面结果”的发表偏倚。",
        "distinguishing_features": [
            "单次中小样本实验常因功效不足出现摇摆结论，元分析聚合 10 次独立实验可得出稳健的总体效应与真实置信区间",
            "核心诊断指标是异质性 `I²`（各实验之间是因为随机噪音不同，还是背后机制根本不同）与漏斗图对称性（检测抽屉文件效应 File-Drawer Bias）",
            "在企业内部用于复盘过去一年 30 次同类实验（如“简化表单”或“发券促活”）沉淀可复用组织知识"
        ],
        "production_use_cases": [
            "医学、教育与社会科学领域最高等级证据汇总与论文研读",
            "增长团队年度复盘“过去 20 次定价/引导实验的真实平均收益”",
            "甄别只挑成功案例宣传的营销研究报告（检测发表偏倚）"
        ],
        "facets": {
            "causal_strength": "gold_rct",
            "sample_requirement": "large_traffic",
            "decision_stage": "retrospective_audit",
            "primary_output": "ate_ci",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Synthesize multiple studies via Random-Effects Meta-Analysis: weight each experiment by inverse variance, plot a Forest Plot with pooled effect and I^2 heterogeneity statistic, and inspect a Funnel Plot / Egger test for publication bias.",
            "negative_guardrails": "严禁“垃圾进垃圾出”——把低质量有偏观测研究与严谨 RCT 混为一谈直接合并平均。",
            "parameters": {"visual": "Forest Plot + Funnel Plot", "checks": "I^2 heterogeneity + Publication bias"}
        },
        "pairs_with": ["exp-met-evidence-pyramid", "exp-trp-p-hacking", "exp-met-frequentist-ci"],
        "invalidation_note": "失效条件：纳入研究存在严重发表偏倚（失败实验未公开）或混入低质量有偏研究污染汇总均值。"
    },
    # ==================== 3. qualitative-discovery / usability-behavior (6) ====================
    {
        "id": "exp-qul-think-aloud",
        "name": "有声思考可用性测试",
        "aliases": ["Think-Aloud Usability Testing", "Task-Based UX Lab"],
        "entity_type": "qualitative_method",
        "dimension": "qualitative-discovery",
        "branch": "usability-behavior",
        "taxonomy_path": ["质性验证与原型探针", "行为观察与可用性验证"],
        "summary": "招募 5–8 名真实目标用户，在无提示引导下完成 3–5 个核心任务并边操作边说出内心困惑与预期，用极低成本迅速暴露 80%+ 的交互死胡同、心智错配与文案歧义。",
        "distinguishing_features": [
            "遵循 Jakob Nielsen 经典规律：5 名匹配客群的定性测试就能发现绝大多数高严重度可用性障碍，远比在小流量期硬跑 A/B 高效",
            "A/B 测试只告诉你“B 比 A 低了 12%”，有声思考直接告诉你“用户为什么在第二步卡死并以为点不动”",
            "主持人纪律：绝不替用户指路、绝不为产品辩解、只观察真实停顿、误点与自言自语"
        ],
        "production_use_cases": [
            "新功能高保真原型上线研发前的大面积排雷",
            "A/B 实验结果反常下跌时快速定位真实交互阻断点",
            "复杂 B2B 工作台或冷启动新手引导流程诊断"
        ],
        "facets": {
            "causal_strength": "exploratory_signal",
            "sample_requirement": "micro_qual",
            "decision_stage": "problem_discovery",
            "primary_output": "behavior_insight",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Create a Think-Aloud Usability Test protocol for 5–8 target users: draft 4 realistic scenario tasks without UI hints, define success/friction rubric (task completion, hesitation, wrong clicks), and forbid leading prompts from the facilitator.",
            "negative_guardrails": "严禁拿可用性测试的 5 个样本去宣称“80% 的市场用户会买单”——它测的是“能不能用懂”，不是“愿不愿掏钱”。",
            "parameters": {"sample": "5–8 target users per round", "answers": "Why users fail (not market size)"}
        },
        "pairs_with": ["exp-qul-session-replay", "exp-qul-mom-test", "exp-onl-ab-classic"],
        "invalidation_note": "失效条件：招募了非目标用户（如同事亲友）、主持人忍不住给提示，或把可用性当成付费意愿。"
    },
    {
        "id": "exp-qul-five-second",
        "name": "五秒首屏印象测试",
        "aliases": ["Five-Second Test", "First-Impression Clarity Check"],
        "entity_type": "qualitative_method",
        "dimension": "qualitative-discovery",
        "branch": "usability-behavior",
        "taxonomy_path": ["质性验证与原型探针", "行为观察与可用性验证"],
        "summary": "向 20–30 名陌生目标受众仅展示官网首屏、封面图或核心界面 5 秒钟后立刻遮挡，请对方回忆“这是做什么的、面向谁、最先注意到什么”，精准检验信息层级与价值主张是否一眼看懂。",
        "distinguishing_features": [
            "完美模拟真实互联网访客的 3–5 秒注意力窗口：如果 5 秒内说不清你在卖什么，90% 广告流量都会直接关页",
            "专治创始人“知识诅咒”（自己看懂了自造黑话，陌生人却一头雾水）",
            "仅测第一眼辨识度与视觉焦点，不适用于评估深层多步交互逻辑"
        ],
        "production_use_cases": [
            "SaaS 官网 Hero 区主标题、副标题与产品配图迭代验收",
            "视频封面、广告首图与电商详情页首屏信息传达测试",
            "品牌改版前后核心定位辨识度对比"
        ],
        "facets": {
            "causal_strength": "exploratory_signal",
            "sample_requirement": "micro_qual",
            "decision_stage": "problem_discovery",
            "primary_output": "behavior_insight",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Design a Five-Second First-Impression Test for 25 target visitors: expose the hero screen for 5 seconds, then ask 3 open recall questions (What does this product do? Who is it for? What stood out most?) and score comprehension rate >= 80%.",
            "negative_guardrails": "禁止在展示前先给受试者介绍产品背景——一旦剧透就彻底失去检验陌生访客首屏清晰度的意义。",
            "parameters": {"exposure": "5 seconds", "pass_bar": ">= 80% accurate core value recall"}
        },
        "pairs_with": ["exp-qul-think-aloud", "exp-qul-fake-door", "exp-onl-ab-classic"],
        "invalidation_note": "失效条件：测试前剧透产品背景破坏陌生感，或拿首屏印象代替深层工作流可用性验证。"
    },
    {
        "id": "exp-qul-tree-card-sort",
        "name": "卡片分类与树形导航测试",
        "aliases": ["Card Sorting & Tree Testing", "Information Architecture Validation"],
        "entity_type": "qualitative_method",
        "dimension": "qualitative-discovery",
        "branch": "usability-behavior",
        "taxonomy_path": ["质性验证与原型探针", "行为观察与可用性验证"],
        "summary": "先用开放式卡片分类（让用户把 30–50 个功能/条目按自己心智分组命名）生成信息架构，再用纯文本树形测试（剥离视觉干扰，测找目标功能的直达率与迷路率）定量验证导航层级是否顺手。",
        "distinguishing_features": [
            "黄金组合拳：卡片分类负责“从零发散生成用户心智分类（探索）”，树形测试负责“剥离视觉干扰精准量化寻路成功率（验证）”",
            "能彻底暴露内部组织架构映射进菜单导致的导航灾难（Conway's Law 症状）",
            "只需 20–30 名受试者即可产出稳定的相似度矩阵与直达成功率（Directness）"
        ],
        "production_use_cases": [
            "多模块 SaaS、文档知识库、图鉴目录与电商大类导航重构",
            "设置面板与帮助中心信息层级优化",
            "上线前验证新菜单命名是否比旧版显著降低迷路率"
        ],
        "facets": {
            "causal_strength": "exploratory_signal",
            "sample_requirement": "micro_qual",
            "decision_stage": "problem_discovery",
            "primary_output": "behavior_insight",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Run a two-step IA validation: 1) Open Card Sort with 20 users across 35–45 items to cluster mental models; 2) Unstyled Tree Test with 30 users measuring Direct Success Rate (>= 80% target) and First-Click accuracy across 8 findability tasks.",
            "negative_guardrails": "任务文案里严禁直接出现菜单项一模一样的原词（否则用户只是在做文字匹配而非真实意图寻路）。",
            "parameters": {"pair": "Card Sort (generate) -> Tree Test (validate)", "target": ">= 80% direct findability"}
        },
        "pairs_with": ["exp-qul-think-aloud", "exp-qul-five-second", "exp-qul-session-replay"],
        "invalidation_note": "失效条件：树形测试任务文案泄露了精确菜单原词，造成虚假的 95% 高直达率。"
    },
    {
        "id": "exp-qul-diary-study",
        "name": "纵向日记法实地追踪",
        "aliases": ["Longitudinal Diary Study", "In-Situ Multi-Week Logging"],
        "entity_type": "qualitative_method",
        "dimension": "qualitative-discovery",
        "branch": "usability-behavior",
        "taxonomy_path": ["质性验证与原型探针", "行为观察与可用性验证"],
        "summary": "邀请 10–20 名用户在真实生活/工作环境中连续 2–4 周轻量记录每次触发需求、使用产品、遭遇卡点或放弃的瞬间（截图+1 句语音/文字），捕捉实验室 1 小时根本演不出来的跨天习惯与真实环境干扰。",
        "distinguishing_features": [
            "专门填补单次访谈的记忆美化盲区与实验室的“人工专注幻觉”，还原真实碎片化场景下的留存与流失触发点",
            "关键在于极低记录摩擦（如微信/表单 30 秒打卡）与关键节点的追问回访",
            "能清晰看见用户从 Day 1 尝鲜 → Day 7 撞墙 → Day 21 养成习惯或彻底遗忘的完整心理曲线"
        ],
        "production_use_cases": [
            "学习工具、习惯打卡、AI 助理与协作软件的首月留存机制深挖",
            "跨设备、多角色、长周期决策（如装修/买车/求职）旅程测绘",
            "发掘用户为什么在某次挫败后彻底不再打开应用"
        ],
        "facets": {
            "causal_strength": "exploratory_signal",
            "sample_requirement": "micro_qual",
            "decision_stage": "problem_discovery",
            "primary_output": "behavior_insight",
            "failure_risk": "medium_assumption"
        },
        "ai_invocation": {
            "prompt": "Plan a 21-day Longitudinal Diary Study with 12–15 target users: trigger lightweight 1-minute event logs (screenshot + context + friction) whenever the core job arises, followed by a 30-minute exit debrief to map habit formation vs abandonment.",
            "negative_guardrails": "严禁设计冗长繁琐的每日 20 题打卡表，否则高摩擦打卡本身会改变用户行为（霍桑效应）或导致中途全员弃坑。",
            "parameters": {"duration": "14–28 days", "sample": "10–20 participants"}
        },
        "pairs_with": ["exp-qul-contextual-inquiry", "exp-cau-cohort-analysis", "exp-qul-mom-test"],
        "invalidation_note": "失效条件：打卡提醒过于频繁人为制造了假活跃（霍桑效应），或中途退组导致幸存者偏差。"
    },
    {
        "id": "exp-qul-contextual-inquiry",
        "name": "情境访谈与跟岗观察",
        "aliases": ["Contextual Inquiry", "Field Shadowing"],
        "entity_type": "qualitative_method",
        "dimension": "qualitative-discovery",
        "branch": "usability-behavior",
        "taxonomy_path": ["质性验证与原型探针", "行为观察与可用性验证"],
        "summary": "以“学徒观察师傅”的姿态直接走进用户真实工位或业务现场，静默观察其处理真实工作流的全过程（包含 Excel 表格、便签、多软件切换与绕过系统的土办法），只在关键动作处即席追问原因。",
        "distinguishing_features": [
            "人类极不擅长在会议室里准确复述自己的隐性习惯；真实工位里的桌面便签、复制粘贴土脚本和报错截图才是最高价值的需求金矿",
            "能一眼识别“用户嘴上说想要功能 X，但手上其实每天在花 2 小时做重复劳动 Y”的真实痛点",
            "非常适合复杂 B2B 专业工具、医生/财务/研发/运营等垂直行业软件的 0→1 切入"
        ],
        "production_use_cases": [
            "垂直行业 SaaS 与企业级 AI 工作流自动化切入点发掘",
            "发现现有软件被员工用 Excel/微信群绕过的真实隐形摩擦",
            "高客单专业工具的信息密度与快捷键工作流设计"
        ],
        "facets": {
            "causal_strength": "exploratory_signal",
            "sample_requirement": "micro_qual",
            "decision_stage": "problem_discovery",
            "primary_output": "behavior_insight",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Outline a Contextual Inquiry shadowing session: observe 6–8 practitioners executing real work in their actual environment (master-apprentice stance), log workarounds (spreadsheets, copy-paste loops, sticky notes), and probe 'why' right after each observed step.",
            "negative_guardrails": "禁止把情境访谈退化成拿着问卷照本宣科的会议室问答，也禁止在现场推销自己的产品方案。",
            "parameters": {"stance": "Master-Apprentice in real workspace", "gold": "Observed workarounds > Verbal opinions"}
        },
        "pairs_with": ["exp-qul-mom-test", "exp-qul-diary-study", "exp-qul-wizard-of-oz"],
        "invalidation_note": "失效条件：只看 1–2 个极端特例就过度定制，或观察者不断打断引导破坏真实工作流。"
    },
    {
        "id": "exp-qul-session-replay",
        "name": "会话回放与漏斗微诊断",
        "aliases": ["Session Replay Micro-Audit", "Rage-Click & Funnel Forensics"],
        "entity_type": "qualitative_method",
        "dimension": "qualitative-discovery",
        "branch": "usability-behavior",
        "taxonomy_path": ["质性验证与原型探针", "行为观察与可用性验证"],
        "summary": "结合定量漏斗流失节点筛选出 30–50 段真实匿名操作录像，聚焦狂点报错（Rage Click）、死点（Dead Click）、反复来回切页与表单半途弃填，把冰冷的“流失 42%”还原成肉眼可见的具体病灶。",
        "distinguishing_features": [
            "天然桥接定量与定性：先用漏斗/热图锁定“哪一步流失最狠”，再用脱敏录像看清“到底发生了什么”（如移动端弹窗被键盘遮挡）",
            "完全处于自然无观察者干扰状态，不存在实验室紧张感，但看不到用户屏幕外的动机与心理独白",
            "严格隐私红线：必须默认对密码、支付卡号、个人身份与敏感文本字段做前端脱敏掩码"
        ],
        "production_use_cases": [
            "结账页、注册表单与新手激活漏斗高流失环节的快速排障",
            "发现特定浏览器/屏幕分辨率下的隐蔽前端布局遮挡 Bug",
            "验证 A/B 实验负向波动背后的具体体验故障"
        ],
        "facets": {
            "causal_strength": "exploratory_signal",
            "sample_requirement": "mid_cohort",
            "decision_stage": "retrospective_audit",
            "primary_output": "behavior_insight",
            "failure_risk": "low_robust"
        },
        "ai_invocation": {
            "prompt": "Run a Funnel-Targeted Session Replay Audit: filter 30–50 anonymized sessions dropping at the top funnel bottleneck, tag rage clicks, dead clicks, and form-abandon fields, enforce strict PII masking, and convert top 3 recurring frictions into A/B hypotheses.",
            "negative_guardrails": "严禁无筛选漫无目的刷录像浪费时间，更严禁录屏泄露用户密码或敏感个人隐私数据。",
            "parameters": {"signals": "Rage clicks / Dead clicks / U-turns", "privacy": "Strict client-side PII masking"}
        },
        "pairs_with": ["exp-qul-think-aloud", "exp-onl-ab-classic", "exp-qul-tree-card-sort"],
        "invalidation_note": "失效条件：只挑极端报错录像以偏概全，或未做前端 PII 脱敏引发严重隐私合规事故。"
    },
]

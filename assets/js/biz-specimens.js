(function () {
  'use strict';

  function esc(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function pct(base, lev, min = 1, max = 99) {
    return Math.max(min, Math.min(max, Math.round(base * lev)));
  }

  function num(base, lev, digits = 1) {
    return (base * lev).toFixed(digits);
  }

  function wrap(title, badge, badgeCls, bodyHtml, opts = {}) {
    const isTrap = Boolean(opts.isTrap);
    const isSvg = Boolean(opts.isSvg);
    const riskNote = opts.riskNote || '';
    return `
      <div class="biz-stage">
        <div class="biz-frame ${isTrap ? 'is-trap' : ''}">
          <div class="biz-head">
            <span class="biz-head-title">${esc(title)}</span>
            <span class="biz-lev-tag ${badgeCls || ''}">${esc(badge)}</span>
          </div>
          <div class="biz-body ${isSvg ? 'is-svg' : ''}">
            ${bodyHtml}
          </div>
          ${riskNote ? `<div class="biz-risk-note">${esc(riskNote)}</div>` : ''}
        </div>
      </div>
    `;
  }

  let svgUid = 0;

  function flywheelSvg(nodes, centerTop, centerSub, accent = '#1D4ED8', soft = '#DBEAFE') {
    const uid = ++svgUid;
    const mid = `biz-arr-${uid}`;
    const pos = [
      [160, 26],
      [256, 76],
      [160, 126],
      [64, 76],
    ];
    return `
      <svg class="biz-svg" viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="${mid}" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,1 L7,4 L0,7 Z" fill="${accent}"/>
          </marker>
        </defs>
        <ellipse cx="160" cy="76" rx="92" ry="46" fill="none" stroke="${soft}" stroke-width="8"/>
        <path d="M202,34 A92,46 0 0,1 248,62" fill="none" stroke="${accent}" stroke-width="2" marker-end="url(#${mid})"/>
        <path d="M244,94 A92,46 0 0,1 200,118" fill="none" stroke="${accent}" stroke-width="2" marker-end="url(#${mid})"/>
        <path d="M118,118 A92,46 0 0,1 72,90" fill="none" stroke="${accent}" stroke-width="2" marker-end="url(#${mid})"/>
        <path d="M76,58 A92,46 0 0,1 120,34" fill="none" stroke="${accent}" stroke-width="2" marker-end="url(#${mid})"/>
        <rect x="118" y="56" width="84" height="40" rx="6" fill="${soft}" stroke="${accent}" stroke-width="1"/>
        <text x="160" y="73" text-anchor="middle" font-size="10.5" font-weight="800" fill="${accent}">${esc(centerTop)}</text>
        <text x="160" y="87" text-anchor="middle" font-size="8" font-weight="600" fill="#334155">${esc(centerSub)}</text>
        ${nodes
          .map((label, i) => {
            const [x, y] = pos[i];
            return `
              <rect x="${x - 52}" y="${y - 13}" width="104" height="26" rx="5" fill="#FFFFFF" stroke="${accent}" stroke-width="1.2"/>
              <text x="${x}" y="${y + 3}" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0F172A">${esc(label)}</text>
            `;
          })
          .join('')}
      </svg>
    `;
  }

  function flowChainSvg(steps, subLabel, accent = '#1D4ED8', soft = '#DBEAFE') {
    const uid = ++svgUid;
    const mid = `biz-ch-${uid}`;
    const n = steps.length;
    const w = n === 3 ? 86 : 66;
    const gap = n === 3 ? 16 : 10;
    const total = n * w + (n - 1) * gap;
    const startX = (320 - total) / 2;
    return `
      <svg class="biz-svg" viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="${mid}" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,1 L7,4 L0,7 Z" fill="${accent}"/>
          </marker>
        </defs>
        ${steps
          .map((st, idx) => {
            const x = startX + idx * (w + gap);
            const isLast = idx === n - 1;
            return `
              <rect x="${x}" y="30" width="${w}" height="64" rx="6" fill="${st.hi ? soft : '#F8FAFC'}" stroke="${st.hi ? accent : '#CBD5E1'}" stroke-width="${st.hi ? 1.6 : 1}"/>
              <text x="${x + w / 2}" y="52" text-anchor="middle" font-size="8.5" font-weight="800" fill="${st.hi ? accent : '#0F172A'}">${esc(st.t)}</text>
              <text x="${x + w / 2}" y="68" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">${esc(st.v)}</text>
              <text x="${x + w / 2}" y="83" text-anchor="middle" font-size="7.2" fill="#64748B">${esc(st.s || '')}</text>
              ${
                !isLast
                  ? `<line x1="${x + w + 2}" y1="62" x2="${x + w + gap - 3}" y2="62" stroke="${accent}" stroke-width="1.6" marker-end="url(#${mid})"/>`
                  : ''
              }
            `;
          })
          .join('')}
        <rect x="16" y="110" width="288" height="24" rx="4" fill="#F1F5F9" stroke="#E2E8F0"/>
        <text x="160" y="125" text-anchor="middle" font-size="8.2" font-weight="700" fill="#334155">${esc(subLabel)}</text>
      </svg>
    `;
  }

  const RENDERERS = {
    /* ==================== 1. PRICING (12) ==================== */
    'specimen-biz-prc-three-tier-anchor': (lev, rn) => {
      const proMix = pct(62, lev, 45, 78);
      const arpu = Math.round(49 * (0.85 + 0.15 * lev));
      return wrap(
        'GOOD · BETTER · BEST 三阶锚定',
        `Pro 占比 ${proMix}%`,
        'is-green',
        `
          <div class="biz-tiers">
            <div class="biz-tier">
              <div class="biz-tier-name">Basic</div>
              <div class="biz-tier-price">$19<small>/mo</small></div>
              <ul class="biz-tier-list"><li>✓ 单人基础</li><li>✗ 团队协作</li></ul>
              <div class="biz-tier-foot" style="color:#64748B;">${Math.max(10, 85 - proMix)}%</div>
            </div>
            <div class="biz-tier is-hero">
              <span class="biz-tier-badge">主推</span>
              <div class="biz-tier-name" style="color:#1D4ED8;">Pro</div>
              <div class="biz-tier-price">$${arpu}<small>/mo</small></div>
              <ul class="biz-tier-list"><li>✓ 全功能</li><li>✓ 协作+API</li></ul>
              <div class="biz-tier-foot">${proMix}% 汇流</div>
            </div>
            <div class="biz-tier">
              <div class="biz-tier-name">Enterprise</div>
              <div class="biz-tier-price">$299<small>/mo</small></div>
              <ul class="biz-tier-list"><li>✓ SSO/审计</li><li>✓ 心理锚点</li></ul>
              <div class="biz-tier-foot" style="color:#64748B;">15%</div>
            </div>
          </div>
        `,
        { riskNote: rn }
      );
    },

    'specimen-biz-prc-decoy-pricing': (lev, rn) => {
      const bundlePct = pct(68, lev, 48, 88);
      return wrap(
        '非对称诱饵支配（Asymmetric Dominance）',
        `高毛利合订 ${bundlePct}%`,
        'is-amber',
        `
          <div class="biz-tiers">
            <div class="biz-tier">
              <div class="biz-tier-name">纯数字版</div>
              <div class="biz-tier-price">$59</div>
              <ul class="biz-tier-list"><li>✓ Web 全文</li><li>✗ 纸质归档</li></ul>
              <div class="biz-tier-foot" style="color:#64748B;">${100 - bundlePct}%</div>
            </div>
            <div class="biz-tier is-decoy">
              <span class="biz-tier-badge is-amber">诱饵</span>
              <div class="biz-tier-name" style="color:#B45309;">纯纸质版</div>
              <div class="biz-tier-price">$125</div>
              <ul class="biz-tier-list"><li>✗ 无数字版</li><li>✓ 仅纸质</li></ul>
              <div class="biz-tier-foot" style="color:#B45309;">0%（衬托）</div>
            </div>
            <div class="biz-tier is-hero">
              <span class="biz-tier-badge is-green">最优解</span>
              <div class="biz-tier-name" style="color:#1D4ED8;">数字+纸质</div>
              <div class="biz-tier-price">$125</div>
              <ul class="biz-tier-list"><li>✓ Web 全文</li><li>✓ 纸质归档</li></ul>
              <div class="biz-tier-foot">${bundlePct}% 选择</div>
            </div>
          </div>
        `,
        { riskNote: rn }
      );
    },

    'specimen-biz-prc-freemium': (lev, rn) => {
      const conv = num(3.8, lev, 1);
      const paid = Math.round(10000 * (3.8 * lev / 100));
      return wrap(
        'FREEMIUM 免费漏斗 → 价值拐点转化',
        `转化 ${conv}%`,
        '',
        flowChainSvg(
          [
            { t: '永久免费池', v: '10,000', s: '边际成本≈0' },
            { t: '拐点触发墙', v: '团队/额度', s: '自然撞墙', hi: true },
            { t: '付费 MRR', v: `${paid} 户`, s: `${conv}% 转化`, hi: true },
          ],
          `10,000 免费用户 × ${conv}% = ${paid} 付费客户（需极低单人 COGS）`
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-prc-reverse-trial': (lev, rn) => {
      const conv = num(14.5, lev, 1);
      return wrap(
        '反向免费试用（14 天满血 Pro → 平滑降级）',
        `试用转化 ${conv}%`,
        'is-green',
        flowChainSvg(
          [
            { t: 'Day 0 注册', v: '满血 Pro', s: '零绑卡即享', hi: true },
            { t: 'Day 14 降级', v: '只读保留', s: '损失厌恶触发' },
            { t: '付费升级', v: `${conv}%`, s: '远高于静默免费', hi: true },
          ],
          '先建立 Pro 工作流禀赋效应，到期降级不删数据保留复访池',
          '#047857',
          '#D1FAE5'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-prc-paywall-metered': (lev, rn) => {
      const hit = pct(28, lev, 15, 45);
      const sub = num(9.2, lev, 1);
      return wrap(
        '动态计量付费墙（每月 3 次免费额度）',
        `撞墙转化 ${sub}%`,
        '',
        `
          <div class="biz-kpi-row">
            <div class="biz-kpi-box"><div class="biz-kpi-lbl">本月已用</div><div class="biz-kpi-val">3 / 3</div></div>
            <div class="biz-kpi-box is-warn"><div class="biz-kpi-lbl">撞墙率</div><div class="biz-kpi-val">${hit}%</div></div>
            <div class="biz-kpi-box is-good"><div class="biz-kpi-lbl">撞墙订阅</div><div class="biz-kpi-val">${sub}%</div></div>
          </div>
          <div style="margin-top:4px;">
            <div style="display:flex;justify-content:space-between;font-size:7.5px;margin-bottom:2px;"><span>免费额度进度</span><strong style="color:#DC2626;">已归零 · 弹出订阅墙</strong></div>
            <div class="biz-bar-track"><div class="biz-bar-fill is-crimson" style="width:100%;"></div></div>
          </div>
          <div class="biz-foot-strip"><span>轻度访客自由贡献 SEO</span><strong>重度高频精准拦截</strong></div>
        `,
        { riskNote: rn }
      );
    },

    'specimen-biz-prc-lifetime-ltd': (lev, rn) => {
      const cash = Math.round(300 * 79 * lev / 1000);
      return wrap(
        '早鸟买断制（限量 300 席 → 切换 MRR）',
        `回笼 $${cash}k`,
        'is-amber',
        flowChainSvg(
          [
            { t: 'Day 1 买断', v: `$${cash}k`, s: '无稀释启动金', hi: true },
            { t: '严格封顶', v: '300 席', s: 'BYOK 防算力血崩' },
            { t: '正式切换', v: 'MRR 订阅', s: '硬退场日期' },
          ],
          '仅限低变动成本或自带 API Key；严禁承诺永久无限 AI 推理',
          '#B45309',
          '#FEF3C7'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-prc-per-seat': (lev, rn) => {
      const seats = Math.round(25 * lev);
      const mrr = seats * 20;
      return wrap(
        '按席位订阅（Paid Editor + Free Viewer）',
        `$${mrr}/mo`,
        '',
        `
          <div class="biz-tiers is-2">
            <div class="biz-tier is-hero">
              <div class="biz-tier-name" style="color:#1D4ED8;">付费编辑席位</div>
              <div class="biz-tier-price">$20<small>/人/月</small></div>
              <div class="biz-tier-foot">${seats} 席 = $${mrr}/月</div>
            </div>
            <div class="biz-tier">
              <div class="biz-tier-name">免费只读观察者</div>
              <div class="biz-tier-price">$0<small>/无限</small></div>
              <div class="biz-tier-foot" style="color:#047857;">缓解分享惩罚</div>
            </div>
          </div>
          <div class="biz-foot-strip"><span>预算预测性极强</span><strong>警惕 AI 减员压缩席位</strong></div>
        `,
        { riskNote: rn }
      );
    },

    'specimen-biz-prc-usage-based': (lev, rn) => {
      const calls = Math.round(120 * lev);
      const nrr = pct(118, 0.88 + 0.12 * lev, 102, 145);
      return wrap(
        '按用量计费（实时计量 + 预算硬封顶）',
        `NRR ${nrr}%`,
        'is-green',
        `
          <div class="biz-kpi-row">
            <div class="biz-kpi-box"><div class="biz-kpi-lbl">本月调用</div><div class="biz-kpi-val">${calls}k</div></div>
            <div class="biz-kpi-box is-good"><div class="biz-kpi-lbl">自然扩增</div><div class="biz-kpi-val">${nrr}%</div></div>
            <div class="biz-kpi-box is-warn"><div class="biz-kpi-lbl">账单封顶</div><div class="biz-kpi-val">$500</div></div>
          </div>
          <div style="margin-top:4px;">
            <div style="display:flex;justify-content:space-between;font-size:7.5px;margin-bottom:2px;"><span>用量计价条（防 Bill Shock）</span><strong>${Math.min(96, Math.round(calls / 1.8))}% 封顶线</strong></div>
            <div class="biz-bar-track"><div class="biz-bar-fill is-green" style="width:${Math.min(96, Math.round(calls / 1.8))}%;"></div></div>
          </div>
          <div class="biz-foot-strip"><span>零门槛起步</span><strong>必须配实时告警与硬上限</strong></div>
        `,
        { riskNote: rn }
      );
    },

    'specimen-biz-prc-hybrid-credit': (lev, rn) => {
      const overage = Math.round(18 * lev);
      const gm = pct(74, 0.92 + 0.08 * lev, 62, 82);
      return wrap(
        'AI 混合制：固定平台月费 + 超额额度包',
        `毛利 ${gm}%`,
        'is-green',
        `
          <div class="biz-tiers is-2">
            <div class="biz-tier is-hero">
              <div class="biz-tier-name" style="color:#1D4ED8;">固定平台底薪</div>
              <div class="biz-tier-price">$29<small>/mo</small></div>
              <div class="biz-tier-foot">含 1,000 Credits</div>
            </div>
            <div class="biz-tier" style="border-color:#047857;background:#ECFDF5;">
              <div class="biz-tier-name" style="color:#047857;">超额加购包</div>
              <div class="biz-tier-price">+$${overage}<small>/pack</small></div>
              <div class="biz-tier-foot" style="color:#047857;">兜底 P95 算力毛利</div>
            </div>
          </div>
          <div class="biz-foot-strip"><span>稳住基础 MRR</span><strong>毛利率安全线 ${gm}%</strong></div>
        `,
        { riskNote: rn }
      );
    },

    'specimen-biz-prc-outcome-based': (lev, rn) => {
      const resolved = Math.round(1400 * lev);
      const rev = Math.round(resolved * 0.99);
      return wrap(
        '按可验证结果计费（$0.99 / 解决工单）',
        `月收 $${rev}`,
        'is-violet',
        flowChainSvg(
          [
            { t: 'AI 独立处理', v: `${resolved} 单`, s: '48h 无重开' },
            { t: '人工成本锚', v: '$4.50', s: '客户原成本' },
            { t: '按果结算', v: `$${rev}`, s: '$0.99/单 (22%)', hi: true },
          ],
          '客户零采购风险，前提是结果归因 100% 自动化可审计',
          '#6D28D9',
          '#EDE9FE'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-prc-take-rate': (lev, rn) => {
      const rate = num(12, 0.85 + 0.15 * lev, 1);
      return wrap(
        '双边交易平台抽佣（Take-Rate & 防跳单）',
        `抽佣 ${rate}%`,
        'is-amber',
        flowChainSvg(
          [
            { t: '买家支付', v: '$100', s: '资金担保托管' },
            { t: '平台抽佣', v: `$${rate}`, s: '信任+获客+保险', hi: true },
            { t: '卖家结算', v: `$${(100 - Number(rate)).toFixed(1)}`, s: '复购阶梯降佣' },
          ],
          '平台提供价值 > 绕单省下的佣金，才能根治私下跳单',
          '#B45309',
          '#FEF3C7'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-prc-open-core': (lev, rn) => {
      const stars = num(18.5, lev, 1);
      const acv = Math.round(45 * lev);
      return wrap(
        'OPEN-CORE：开源引擎免费 + 企业治理收费',
        `ACV $${acv}k`,
        '',
        `
          <div class="biz-tiers is-2">
            <div class="biz-tier">
              <div class="biz-tier-name">开源社区版 (MIT)</div>
              <div class="biz-tier-price">$0</div>
              <ul class="biz-tier-list"><li>✓ ${stars}k Stars 自下而上</li><li>✓ 单机全核心能力</li></ul>
            </div>
            <div class="biz-tier is-hero">
              <span class="biz-tier-badge">企业买单</span>
              <div class="biz-tier-name" style="color:#1D4ED8;">Enterprise / Cloud</div>
              <div class="biz-tier-price">$${acv}k<small>/yr</small></div>
              <ul class="biz-tier-list"><li>✓ SSO / RBAC / 审计</li><li>✓ 多活托管云 SLA</li></ul>
            </div>
          </div>
        `,
        { riskNote: rn }
      );
    },

    /* ==================== 2. ACQUISITION (12) ==================== */
    'specimen-biz-acq-pseo-loop': (lev, rn) => {
      const pages = Math.round(2400 * lev);
      return wrap(
        '程序化 SEO 飞轮（结构化数据 × 长尾查询）',
        `${pages} 落地页`,
        'is-green',
        flywheelSvg(
          ['结构化数据库', `${pages} 长尾实用页`, '免费精准搜索流', '工具转化+权重涨'],
          'pSEO 复利',
          `CAC ≈ $${Math.max(2, Math.round(6 / lev))}`,
          '#047857',
          '#D1FAE5'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-acq-ugc-content': (lev, rn) => {
      const creators = num(3.2, lev, 1);
      return wrap(
        'UGC 内容沉淀循环（1% 创作驱动 99% 发现）',
        `创作者 ${creators}%`,
        '',
        flywheelSvg(
          ['用户公开创作', 'SEO / 社交索引', '长尾新访客发现', '注册并继续沉淀'],
          'UGC 飞轮',
          `${creators}% 活跃创作者`
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-acq-sidecar-tool': (lev, rn) => {
      const bridge = num(11.5, lev, 1);
      return wrap(
        '免费微工具引流（Engineering as Marketing）',
        `导流 ${bridge}%`,
        'is-green',
        flowChainSvg(
          [
            { t: '零登录微工具', v: '即时算完', s: '自然外链截流', hi: true },
            { t: '情境桥接', v: '保存/批量', s: '顺滑引导主站' },
            { t: '主产品注册', v: `${bridge}%`, s: '极低常青 CAC', hi: true },
          ],
          '不登录即给完整结果，严禁做成强留手机号的假工具陷阱',
          '#047857',
          '#D1FAE5'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-acq-build-in-public': (lev, rn) => {
      const seeds = Math.round(320 * lev);
      return wrap(
        '公开构建社区获客（Build in Public）',
        `种子 ${seeds} 户`,
        'is-violet',
        flowChainSvg(
          [
            { t: '每周进展实录', v: '痛点 Demo', s: '触达真买家圈' },
            { t: '人格信任累积', v: '透明复盘', s: '零广告冷启动' },
            { t: '内测种子池', v: `${seeds} 户`, s: '高容错铁粉', hi: true },
          ],
          '警惕只在开发者同行圈自嗨；内容必须直击真实付费行业痛点',
          '#6D28D9',
          '#EDE9FE'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-acq-template-gallery': (lev, rn) => {
      const clone = pct(42, lev, 25, 68);
      return wrap(
        '模板生态分发循环（SEO 发现 + 一键克隆）',
        `克隆率 ${clone}%`,
        'is-green',
        flywheelSvg(
          ['创作者发模板', '场景词 SEO 收录', '一键克隆进工作区', '零空白画布激活'],
          '模板飞轮',
          `克隆激活 ${clone}%`,
          '#047857',
          '#D1FAE5'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-acq-plg-watermark': (lev, rn) => {
      const k = num(0.32, lev, 2);
      return wrap(
        '产物水印自传播（Powered-by Viral Loop）',
        `病毒系数 K=${k}`,
        '',
        flywheelSvg(
          ['用户生成交付物', '对外发送表单/链接', '边缘克制品牌入口', '接收方注册新户'],
          `K = ${k}`,
          '付费解锁去水印'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-acq-double-sided-referral': (lev, rn) => {
      const k = num(0.45, lev, 2);
      return wrap(
        '双边激励裂变（Give X, Get X 产品权益）',
        `K = ${k}`,
        'is-amber',
        flowChainSvg(
          [
            { t: '老客推荐', v: '送友额度', s: '消除杀熟尴尬' },
            { t: '新客真激活', v: '防作弊门槛', s: '完成首单/核心态', hi: true },
            { t: '双边到账', v: '各得权益', s: '低 COGS 算力/空间', hi: true },
          ],
          '首选低边际成本产品内权益，严禁无激活门槛直接发可套现现金',
          '#B45309',
          '#FEF3C7'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-acq-collab-invite': (lev, rn) => {
      const seats = num(4.2, lev, 1);
      return wrap(
        '协作天然拉新（Multiplayer Org Penetration）',
        `1 带 ${seats} 人`,
        'is-green',
        flowChainSvg(
          [
            { t: '单兵分享链接', v: '零墙直看', s: '免注册看内容', hi: true },
            { t: '评论/协同', v: '一键加入', s: '同域自动归组' },
            { t: '团队渗透', v: `1 → ${seats}`, s: '自然升级团队版', hi: true },
          ],
          '受邀方免登录即可看正文/画板，在交互瞬间顺滑触发登录',
          '#047857',
          '#D1FAE5'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-acq-cold-start-supply': (lev, rn) => {
      const liq = pct(66, lev, 40, 92);
      return wrap(
        '双边供给先冷启动（Atomic Network）',
        `匹配流动性 ${liq}%`,
        'is-amber',
        flowChainSvg(
          [
            { t: '极窄切口', v: '1 街区/品类', s: '绝不全国撒网' },
            { t: '工具套供给', v: '先满卖家', s: '单边实用 SaaS', hi: true },
            { t: '引爆需求', v: `${liq}% 成交`, s: '流动性达标再扩', hi: true },
          ],
          '冷启唯一北极星：搜索有结果率与匹配流动性 > 盲目注册数',
          '#B45309',
          '#FEF3C7'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-acq-abm-enterprise': (lev, rn) => {
      const acv = Math.round(48 * lev);
      return wrap(
        '大客户精准攻坚（ABM 倒置漏斗）',
        `ACV $${acv}k`,
        'is-violet',
        flowChainSvg(
          [
            { t: '锁定名单', v: 'Top 100', s: '精选高价值大鱼' },
            { t: '决策链穿透', v: '定制 POC', s: '使用/采购/安全' },
            { t: '年度大单', v: `$${acv}k`, s: '覆盖销售 CAC', hi: true },
          ],
          '配合 PLG 线索识别已自发使用的大公司，升级为 Product-Led Sales',
          '#6D28D9',
          '#EDE9FE'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-acq-partner-channel': (lev, rn) => {
      const share = pct(28, lev, 18, 42);
      return wrap(
        '生态渠道与联盟分销（租用存量信任）',
        `渠道占比 ${share}%`,
        '',
        flowChainSvg(
          [
            { t: '生态商店/KOL', v: '存量信任', s: 'Shopify/顾问' },
            { t: '持续分佣', v: '20%–30%', s: '首年绑定留存', hi: true },
            { t: '增量营收', v: `${share}% MRR`, s: '同步沉淀直达池' },
          ],
          '持续分佣比一次性买断更能激励伙伴推荐高留存真客户'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-acq-waitlist-scarcity': (lev, rn) => {
      const admit = pct(62, lev, 38, 86);
      return wrap(
        '稀缺候补与排队蓄水（Velvet Rope）',
        `放号激活 ${admit}%`,
        'is-violet',
        `
          <div class="biz-kpi-row">
            <div class="biz-kpi-box"><div class="biz-kpi-lbl">排队蓄水</div><div class="biz-kpi-val">#482</div></div>
            <div class="biz-kpi-box is-good"><div class="biz-kpi-lbl">ICP 筛选</div><div class="biz-kpi-val">2 问</div></div>
            <div class="biz-kpi-box is-good"><div class="biz-kpi-lbl">放号激活</div><div class="biz-kpi-val">${admit}%</div></div>
          </div>
          <div style="margin-top:4px;">
            <div style="display:flex;justify-content:space-between;font-size:7.5px;margin-bottom:2px;"><span>分批放号节奏（防等待 > 4 周冷掉）</span><strong>每周释放 1 批</strong></div>
            <div class="biz-bar-track"><div class="biz-bar-fill" style="width:${admit}%;background:#6D28D9;"></div></div>
          </div>
          <div class="biz-foot-strip"><span>附 30s 实机预览</span><strong>进场体验必须超预期</strong></div>
        `,
        { riskNote: rn }
      );
    },

    /* ==================== 3. ACTIVATION & RETENTION (12) ==================== */
    'specimen-biz-act-aha-moment': (lev, rn) => {
      const sec = Math.max(18, Math.round(45 / lev));
      const d7 = pct(38, lev, 22, 58);
      return wrap(
        '首屏顿悟时刻压缩（Time-to-Aha < 60s）',
        `${sec}s 达 Aha`,
        'is-green',
        flowChainSvg(
          [
            { t: '砍掉前置墙', v: '0 问卷', s: '延后绑卡验证' },
            { t: '一键示例', v: `${sec} 秒`, s: '直达核心成品', hi: true },
            { t: '7 日留存', v: `${d7}%`, s: '显著跃升', hi: true },
          ],
          '把一切非必要注册字段推迟到用户发出“哇这真有用”之后',
          '#047857',
          '#D1FAE5'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-act-progressive-onboarding': (lev, rn) => {
      const comp = pct(74, lev, 52, 94);
      return wrap(
        '渐进式信息采集（Just-in-Time Disclosure）',
        `完成率 ${comp}%`,
        '',
        flowChainSvg(
          [
            { t: '首屏 1 问', v: '选角色', s: '裁剪工作区噪音', hi: true },
            { t: '用时再问', v: '按需授权', s: '相机/集成延迟问' },
            { t: '档案完备', v: `${comp}%`, s: '低认知负荷' },
          ],
          '先给价值后索信息，拒绝注册页一次糊 12 个表单字段'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-act-empty-state-seed': (lev, rn) => {
      const act = pct(58, lev, 38, 82);
      return wrap(
        '预置样本冷启动工作区（消灭空白画布）',
        `首日激活 ${act}%`,
        'is-green',
        `
          <div class="biz-tiers is-2">
            <div class="biz-tier" style="border-style:dashed;opacity:0.75;">
              <div class="biz-tier-name">传统空白页</div>
              <div class="biz-tier-price" style="font-size:10px;color:#64748B;">暂无数据</div>
              <div class="biz-tier-foot" style="color:#DC2626;">新手茫然流失</div>
            </div>
            <div class="biz-tier is-hero" style="border-color:#047857;background:#ECFDF5;">
              <span class="biz-tier-badge is-green">高保真示例</span>
              <div class="biz-tier-name" style="color:#047857;">预置可点看板</div>
              <div class="biz-tier-price" style="font-size:11px;">激活 ${act}%</div>
              <div class="biz-tier-foot" style="color:#047857;">✓ 一键清空导入</div>
            </div>
          </div>
        `,
        { riskNote: rn }
      );
    },

    'specimen-biz-act-interactive-sandbox': (lev, rn) => {
      const saveConv = pct(31, lev, 18, 48);
      return wrap(
        '免注册交互体验沙盒（Try-Before-Signup）',
        `保存转化 ${saveConv}%`,
        'is-green',
        flowChainSvg(
          [
            { t: '首页真沙盒', v: '匿名即玩', s: '跑通核心能力', hi: true },
            { t: '投入心血', v: '半成品', s: '沉没成本生效' },
            { t: '点保存/导出', v: `${saveConv}%`, s: '无损带入新号', hi: true },
          ],
          '注册后 100% 保留沙盒作品，杜绝高意向用户成果丢失',
          '#047857',
          '#D1FAE5'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-act-checklist-milestone': (lev, rn) => {
      const done = pct(64, lev, 42, 88);
      return wrap(
        '激活清单与里程碑（首项预勾选 + 进度条）',
        `闭环率 ${done}%`,
        '',
        `
          <div style="display:flex;flex-direction:column;gap:3px;font-size:8px;">
            <div style="display:flex;justify-content:space-between;"><span>☑ 1. 创建空间（已赋予初始进度 25%）</span><strong style="color:#047857;">完成</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>☑ 2. 导入首个项目数据</span><strong style="color:#047857;">完成</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>☐ 3. 连接 1 个核心集成（Slack/GitHub）</span><span style="color:#1D4ED8;">去配置 →</span></div>
            <div style="display:flex;justify-content:space-between;"><span>☐ 4. 邀请 1 位协作队友</span><span style="color:#64748B;">可随时折叠</span></div>
          </div>
          <div class="biz-bar-track" style="margin-top:4px;"><div class="biz-bar-fill" style="width:${done}%;"></div></div>
        `,
        { riskNote: rn }
      );
    },

    'specimen-biz-act-concierge-setup': (lev, rn) => {
      const nps = Math.min(98, Math.round(78 * (0.85 + 0.15 * lev)));
      return wrap(
        '高客单白手套导入（14 天人工迁移陪跑）',
        `首月留存 ${nps}%`,
        'is-violet',
        flowChainSvg(
          [
            { t: 'D1 迁移', v: '官方代劳', s: '洗净旧竞品数据' },
            { t: 'D7 培训', v: '团队实战', s: '定制工作流模板' },
            { t: 'D14 复盘', v: `${nps}% 留存`, s: '沉淀为自动导入器', hi: true },
          ],
          '适用于 0→1 种子学习或 $15k+ ACV 企业单，彻底消灭切换阻力',
          '#6D28D9',
          '#EDE9FE'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-act-data-lockin': (lev, rn) => {
      const m12 = pct(68, lev, 45, 90);
      return wrap(
        '数据资产沉淀护城河（正向复利 + 开放导出）',
        `M12 留存 ${m12}%`,
        'is-green',
        `
          <svg class="biz-svg" viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg">
            <line x1="28" y1="118" x2="300" y2="118" stroke="#CBD5E1" stroke-width="1"/>
            <line x1="28" y1="20" x2="28" y2="118" stroke="#CBD5E1" stroke-width="1"/>
            <path d="M28,108 Q120,96 200,66 T296,${Math.max(24, 118 - m12)}" fill="none" stroke="#047857" stroke-width="2.5"/>
            <circle cx="296" cy="${Math.max(24, 118 - m12)}" r="4" fill="#047857"/>
            <text x="292" y="${Math.max(16, 108 - m12)}" text-anchor="end" font-size="8.5" font-weight="800" fill="#047857">历史反哺价值 ↑ (M12 ${m12}%)</text>
            <text x="36" y="34" font-size="8" fill="#64748B">知识双链 / 账本预测 / AI 长期记忆</text>
            <rect x="34" y="124" width="256" height="18" rx="3" fill="#ECFDF5"/>
            <text x="162" y="136" text-anchor="middle" font-size="7.8" font-weight="700" fill="#047857">支持自由导出 Markdown/CSV：靠越用越值钱留人，而非绑架数据</text>
          </svg>
        `,
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-act-workflow-habit': (lev, rn) => {
      const wau = pct(56, lev, 36, 82);
      return wrap(
        '高频习惯触发环（Hook 四步良性节律）',
        `周活跃 ${wau}%`,
        '',
        flywheelSvg(
          ['情境触发/晨报', '10 秒核心行动', '可感知进展酬赏', '微小投入更顺手'],
          `WAU ${wau}%`,
          '契合自然周期'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-act-team-embedding': (lev, rn) => {
      const churn = Math.max(1.8, (5.2 / lev)).toFixed(1);
      return wrap(
        '组织流程深度嵌入（System of Record 中枢）',
        `年流失 ${churn}%`,
        'is-green',
        `
          <svg class="biz-svg" viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg">
            <line x1="160" y1="70" x2="58" y2="34" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 2"/>
            <line x1="160" y1="70" x2="262" y2="34" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 2"/>
            <line x1="160" y1="70" x2="58" y2="106" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 2"/>
            <line x1="160" y1="70" x2="262" y2="106" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 2"/>
            <rect x="108" y="48" width="104" height="44" rx="7" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/>
            <text x="160" y="67" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1D4ED8">唯一事实来源</text>
            <text x="160" y="81" text-anchor="middle" font-size="7.8" font-weight="700" fill="#0F172A">年流失压至 ${churn}%</text>
            ${[
              [24, 20, 'Slack / 飞书'],
              [224, 20, 'GitHub / Jira'],
              [24, 94, 'SSO / 审计'],
              [224, 94, 'Webhook / ERP'],
            ]
              .map(
                ([x, y, lbl]) => `
                <rect x="${x}" y="${y}" width="72" height="24" rx="4" fill="#FFFFFF" stroke="#CBD5E1"/>
                <text x="${x + 36}" y="${y + 15}" text-anchor="middle" font-size="7.8" font-weight="700" fill="#334155">${lbl}</text>`
              )
              .join('')}
            <text x="160" y="138" text-anchor="middle" font-size="7.8" font-weight="700" fill="#047857">接通 ≥ 2 个上下游核心集成 → 续费率跃升</text>
          </svg>
        `,
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-act-annual-lock': (lev, rn) => {
      const share = pct(54, lev, 32, 78);
      return wrap(
        '年付折扣锁存（12 次流失决策 → 1 次）',
        `年付占比 ${share}%`,
        'is-green',
        `
          <div class="biz-kpi-row">
            <div class="biz-kpi-box"><div class="biz-kpi-lbl">年付优惠</div><div class="biz-kpi-val">省 20%</div></div>
            <div class="biz-kpi-box is-good"><div class="biz-kpi-lbl">年流失节点</div><div class="biz-kpi-val">12 → 1</div></div>
            <div class="biz-kpi-box is-good"><div class="biz-kpi-lbl">年付占比</div><div class="biz-kpi-val">${share}%</div></div>
          </div>
          <div style="margin-top:4px;">
            <div style="display:flex;justify-content:space-between;font-size:7.5px;margin-bottom:2px;"><span>M2–M3 活跃月付用户切年付引导</span><strong>Day 1 回笼全年现金</strong></div>
            <div class="biz-bar-track"><div class="biz-bar-fill is-green" style="width:${share}%;"></div></div>
          </div>
          <div class="biz-foot-strip"><span>续费前 7 天透明价值账单</span><strong>严禁静默偷扣</strong></div>
        `,
        { riskNote: rn }
      );
    },

    'specimen-biz-act-churn-save-flow': (lev, rn) => {
      const saved = pct(22, lev, 12, 34);
      return wrap(
        '体面退订挽留（≤ 2 步可退 + 暂停/降级分流）',
        `体面挽回 ${saved}%`,
        'is-green',
        flowChainSvg(
          [
            { t: '点取消订阅', v: '1 屏诊断', s: '淡季 vs 预算' },
            { t: '对症分流', v: '暂停 1-3 月', s: '保数据不扣费', hi: true },
            { t: '确认取消', v: '始终可见', s: `挽回 ${saved}% 非永流` },
          ],
          '2 次点击内必能完成退订，用 Pause 保口碑而非暗黑强留',
          '#047857',
          '#D1FAE5'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-act-nrr-expansion': (lev, rn) => {
      const nrr = Math.round(100 + 24 * lev);
      return wrap(
        'LAND & EXPAND 存量净留存扩增',
        `NRR ${nrr}%`,
        'is-green',
        flowChainSvg(
          [
            { t: '1. 切入', v: '$100', s: '单团队轻量入场' },
            { t: '2. 流失', v: '-$8', s: '低年流失护城河' },
            { t: '3. 扩增', v: `+$${nrr - 92}`, s: '席位+用量+模块', hi: true },
            { t: '4. 净留存', v: `${nrr}%`, s: '零拉新仍增长', hi: true },
          ],
          `存量客户年净留存 ${nrr}%：靠真实价值深度扩增，而非硬涨价`,
          '#047857',
          '#D1FAE5'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    /* ==================== 4. BUSINESS MODEL (12) ==================== */
    'specimen-biz-mod-saas-compound': (lev, rn) => {
      const attach = pct(45, lev, 28, 68);
      return wrap(
        '复合多模块 SaaS（共享底层主数据图谱）',
        `跨模块 ${attach}%`,
        '',
        `
          <svg class="biz-svg" viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="92" width="280" height="32" rx="6" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.6"/>
            <text x="160" y="112" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1D4ED8">共享主数据实体底座（Zero-CAC Cross-Sell）</text>
            ${[
              [22, '楔子模块 #1', '站稳 PMF', true],
              [118, '相邻模块 #2', `增购 ${attach}%`, false],
              [214, '高阶模块 #3', '打包高黏性', false],
            ]
              .map(
                ([x, t, s, hi]) => `
                <rect x="${x}" y="22" width="84" height="46" rx="5" fill="${hi ? '#EFF6FF' : '#F8FAFC'}" stroke="${hi ? '#1D4ED8' : '#CBD5E1'}" stroke-width="${hi ? 1.5 : 1}"/>
                <text x="${x + 42}" y="41" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0F172A">${t}</text>
                <text x="${x + 42}" y="56" text-anchor="middle" font-size="7.5" fill="#64748B">${s}</text>
                <line x1="${x + 42}" y1="68" x2="${x + 42}" y2="92" stroke="#1D4ED8" stroke-width="1.4"/>`
              )
              .join('')}
            <text x="160" y="139" text-anchor="middle" font-size="7.6" fill="#475569">先打穿 1 个楔子产品，再沿共享数据图谱横向扩增</text>
          </svg>
        `,
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-mod-two-sided-market': (lev, rn) => {
      const rate = num(11, 0.9 + 0.1 * lev, 1);
      return wrap(
        '轻资产双边撮合市场（交叉网络效应）',
        `抽佣 ${rate}%`,
        'is-amber',
        `
          <svg class="biz-svg" viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg">
            <rect x="16" y="36" width="84" height="58" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="1.4"/>
            <text x="58" y="60" text-anchor="middle" font-size="9" font-weight="800" fill="#92400E">分散供给侧</text>
            <text x="58" y="76" text-anchor="middle" font-size="7.5" fill="#78350F">不持库存/人力</text>
            <rect x="220" y="36" width="84" height="58" rx="6" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.4"/>
            <text x="262" y="60" text-anchor="middle" font-size="9" font-weight="800" fill="#1E40AF">海量需求侧</text>
            <text x="262" y="76" text-anchor="middle" font-size="7.5" fill="#1E3A8A">搜索与评价信任</text>
            <path d="M104,52 Q160,26 216,52" fill="none" stroke="#047857" stroke-width="1.8"/>
            <path d="M216,78 Q160,104 104,78" fill="none" stroke="#1D4ED8" stroke-width="1.8"/>
            <rect x="122" y="54" width="76" height="22" rx="11" fill="#0F172A"/>
            <text x="160" y="68" text-anchor="middle" font-size="8" font-weight="800" fill="#FFFFFF">抽佣 ${rate}%</text>
            <text x="160" y="132" text-anchor="middle" font-size="7.8" font-weight="700" fill="#B45309">胜负手：匹配流动性 + 资金托管防跳单</text>
          </svg>
        `,
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-mod-managed-market': (lev, rn) => {
      const rate = pct(25, 0.9 + 0.1 * lev, 18, 35);
      return wrap(
        '重履约托管平台（介入质检/定价/兜底）',
        `抽佣 ${rate}%`,
        'is-green',
        flowChainSvg(
          [
            { t: '非标供给', v: '准入筛选', s: '标准化培训' },
            { t: '平台托管', v: '质检+SLA', s: '彻底根治跳单', hi: true },
            { t: '买家复购', v: `高佣 ${rate}%`, s: '为确定性溢价', hi: true },
          ],
          '以更重履约换取零跳单与高抽佣，需持续用自动化降单笔人工',
          '#047857',
          '#D1FAE5'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-mod-aggregator': (lev, rn) => {
      const share = pct(64, lev, 42, 85);
      return wrap(
        '需求侧流量聚合器（Ben Thompson 聚合理论）',
        `入口占比 ${share}%`,
        '',
        flowChainSvg(
          [
            { t: '模块化供给', v: '海量上游', s: '低议价权' },
            { t: '免费极佳 UX', v: '垄断入口', s: '零边际分发', hi: true },
            { t: '终端用户', v: `${share}% 心智`, s: '广告/交易变现' },
          ],
          '靠掌控用户入口与推荐权反制上游，切忌过度竞价透支公信力'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-mod-api-infra': (lev, rn) => {
      const nrr = Math.round(105 + 22 * lev);
      return wrap(
        'API 水电煤基础设施（写入生产代码护城河）',
        `NRR ${nrr}%`,
        'is-green',
        flowChainSvg(
          [
            { t: '3 分钟文档', v: '5 行 SDK', s: '开发者沙盒' },
            { t: '嵌入生产', v: '99.99% SLA', s: '极高替换风险', hi: true },
            { t: '随量抽水', v: `NRR ${nrr}%`, s: '行业涨我也涨', hi: true },
          ],
          '淘金热里卖水卖铲子：用透明用量计费与稳定性锁定长期复利',
          '#047857',
          '#D1FAE5'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-mod-app-store-ecosystem': (lev, rn) => {
      const plugins = Math.round(350 * lev);
      return wrap(
        '插件与扩展生态（核心极简 + 长尾外包生态）',
        `${plugins}+ 插件`,
        'is-violet',
        `
          <svg class="biz-svg" viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg">
            <rect x="104" y="42" width="112" height="50" rx="8" fill="#EDE9FE" stroke="#6D28D9" stroke-width="1.8"/>
            <text x="160" y="63" text-anchor="middle" font-size="9.5" font-weight="800" fill="#6D28D9">极简核心底座</text>
            <text x="160" y="79" text-anchor="middle" font-size="7.8" fill="#4C1D95">开放 SDK · ${plugins}+ 扩展</text>
            ${[
              [16, 22, '垂直插件 A'],
              [16, 86, '行业集成 B'],
              [232, 22, '社区主题 C'],
              [232, 86, 'AI 技能 D'],
            ]
              .map(
                ([x, y, t]) => `
                <rect x="${x}" y="${y}" width="72" height="24" rx="4" fill="#FFFFFF" stroke="#C4B5FD"/>
                <text x="${x + 36}" y="${y + 15}" text-anchor="middle" font-size="7.6" font-weight="700" fill="#4C1D95">${t}</text>`
              )
              .join('')}
            <text x="160" y="136" text-anchor="middle" font-size="7.8" font-weight="700" fill="#4C1D95">早期 80%–100% 分成给开发者，用户规模够大再建市场</text>
          </svg>
        `,
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-mod-razor-blade': (lev, rn) => {
      const pb = Math.max(2.5, (5.5 / lev)).toFixed(1);
      return wrap(
        '刀架 + 刀片耗材复利模型',
        `${pb} 月回本`,
        '',
        `
          <div class="biz-tiers is-2">
            <div class="biz-tier">
              <div class="biz-tier-name">入口载体（刀架）</div>
              <div class="biz-tier-price">微利/平价</div>
              <div class="biz-tier-foot" style="color:#64748B;">最大化装机基数</div>
            </div>
            <div class="biz-tier is-hero" style="border-color:#047857;background:#ECFDF5;">
              <span class="biz-tier-badge is-green">高毛利复购</span>
              <div class="biz-tier-name" style="color:#047857;">专用耗材/AI 云（刀片）</div>
              <div class="biz-tier-price">75% 毛利</div>
              <div class="biz-tier-foot" style="color:#047857;">${pb} 个月收回入口成本</div>
            </div>
          </div>
          <div class="biz-foot-strip"><span>依赖专有云/体验壁垒</span><strong>忌被廉价兼容品截胡</strong></div>
        `,
        { riskNote: rn }
      );
    },

    'specimen-biz-mod-productized-service': (lev, rn) => {
      const clients = Math.max(2, Math.round(5 * lev));
      const mrr = clients * 3;
      return wrap(
        '产品化订阅服务（明码标价 + 异步单队列）',
        `$${mrr}k MRR`,
        'is-green',
        `
          <div class="biz-kpi-row">
            <div class="biz-kpi-box is-good"><div class="biz-kpi-lbl">订阅价</div><div class="biz-kpi-val">$3k/月</div></div>
            <div class="biz-kpi-box"><div class="biz-kpi-lbl">活跃客户</div><div class="biz-kpi-val">${clients} 家</div></div>
            <div class="biz-kpi-box is-good"><div class="biz-kpi-lbl">毛利率</div><div class="biz-kpi-val">72%</div></div>
          </div>
          <div style="margin-top:4px;font-size:7.8px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:4px;padding:4px 6px;">
            <strong>交付护栏：</strong>一次仅 1 个活跃任务 · 48h 异步交付 · 随时一键暂停
          </div>
          <div class="biz-foot-strip"><span>零漫长售前扯皮</span><strong>AI 流水线放大一人公司杠杆</strong></div>
        `,
        { riskNote: rn }
      );
    },

    'specimen-biz-mod-media-membership': (lev, rn) => {
      const fans = Math.round(1000 * lev);
      const arr = Math.round(fans * 0.5);
      return wrap(
        '付费专栏与会员（1,000 铁杆粉丝经济学）',
        `¥${arr}k ARR`,
        'is-violet',
        flowChainSvg(
          [
            { t: '免费旗舰文', v: '20,000 读者', s: '建立信任漏斗' },
            { t: '年费转化', v: `${fans} 铁粉`, s: '5% 付费率', hi: true },
            { t: '零边际毛利', v: `¥${arr}k/年`, s: '92% 高毛利', hi: true },
          ],
          '靠持续筛选信噪比与结构化知识库续费，拒绝日更注水透支',
          '#6D28D9',
          '#EDE9FE'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-mod-cohort-course': (lev, rn) => {
      const comp = pct(78, 0.9 + 0.1 * lev, 65, 94);
      return wrap(
        '训练营与高客单陪跑（完课率 5% → 80%+）',
        `完课率 ${comp}%`,
        'is-amber',
        `
          <div style="display:flex;flex-direction:column;gap:5px;">
            <div>
              <div style="display:flex;justify-content:space-between;font-size:7.8px;margin-bottom:2px;"><span>传统录播课（买完吃灰）</span><strong>5%</strong></div>
              <div class="biz-bar-track"><div class="biz-bar-fill" style="width:6%;background:#94A3B8;"></div></div>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:7.8px;margin-bottom:2px;"><span style="font-weight:700;color:#B45309;">4 周实战训练营（DDL + 点评 + 作品集）</span><strong>${comp}%</strong></div>
              <div class="biz-bar-track"><div class="biz-bar-fill is-amber" style="width:${comp}%;"></div></div>
            </div>
          </div>
          <div class="biz-foot-strip"><span>客单价放大 5–10x</span><strong>预售零库存脉冲现金流</strong></div>
        `,
        { riskNote: rn }
      );
    },

    'specimen-biz-mod-data-network': (lev, rn) => {
      const acc = pct(86, 0.92 + 0.08 * lev, 76, 97);
      return wrap(
        '数据飞轮增强模型（N+1 用户让所有人更准）',
        `准确率 ${acc}%`,
        '',
        flywheelSvg(
          ['更多活跃使用', '脱敏行为/纠偏', '路由与基准升级', `体验准度 ${acc}%`],
          '跨用户飞轮',
          '支持企业 Opt-out'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-mod-franchise-micro': (lev, rn) => {
      const agencies = Math.round(18 * lev);
      return wrap(
        '轻量授权与白标分销（B2B2C 一单抵百单）',
        `${agencies} 代理商`,
        '',
        flowChainSvg(
          [
            { t: '核心引擎', v: '可配置白标', s: '域名/Logo/主题' },
            { t: '机构代理商', v: `${agencies} 家`, s: '平台费+子席位', hi: true },
            { t: '终端客户', v: `${agencies * 35} 户`, s: '零直客投放费' },
          ],
          '严禁为单个代理商拉专属代码分支，保持遥测直连防失明'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    /* ==================== 5. UNIT ECONOMICS & ANTI-PATTERNS (12) ==================== */
    'specimen-biz-eco-ltv-cac': (lev, rn) => {
      const ratio = num(3.4, lev, 1);
      const pb = Math.max(4, Math.round(10 / lev));
      const good = Number(ratio) >= 3;
      return wrap(
        'LTV / CAC 黄金比与回本周期（毛利校准）',
        `${ratio}x · ${pb}m`,
        good ? 'is-green' : 'is-amber',
        `
          <div class="biz-kpi-row">
            <div class="biz-kpi-box ${good ? 'is-good' : 'is-warn'}"><div class="biz-kpi-lbl">LTV : CAC</div><div class="biz-kpi-val">${ratio}x</div></div>
            <div class="biz-kpi-box ${pb <= 12 ? 'is-good' : 'is-bad'}"><div class="biz-kpi-lbl">回本周期</div><div class="biz-kpi-val">${pb} 月</div></div>
            <div class="biz-kpi-box"><div class="biz-kpi-lbl">毛利口径</div><div class="biz-kpi-val">75%</div></div>
          </div>
          <div style="margin-top:4px;">
            <div style="display:flex;justify-content:space-between;font-size:7.5px;margin-bottom:2px;"><span>健康门槛 ≥ 3.0x | 回本 ≤ 12 个月</span><strong>${good ? '健康可扩量' : '谨慎优化'}</strong></div>
            <div class="biz-bar-track"><div class="biz-bar-fill ${good ? 'is-green' : 'is-amber'}" style="width:${Math.min(100, Math.round(Number(ratio) * 20))}%;"></div></div>
          </div>
          <div class="biz-foot-strip"><span>LTV = ARPU × GM% / Churn</span><strong>绝不用总营收替代毛利</strong></div>
        `,
        { riskNote: rn }
      );
    },

    'specimen-biz-eco-negative-wc': (lev, rn) => {
      const cash = Math.round(1200 * lev);
      return wrap(
        '负营运资金现金流飞轮（Day 1 收全年）',
        `净现金 +$${cash}`,
        'is-green',
        flowChainSvg(
          [
            { t: 'Day 1 预收', v: `+$${cash}`, s: '年付/预付额度', hi: true },
            { t: '当月获客', v: '-$420', s: '预收款直覆 CAC' },
            { t: '12 月履约', v: '分期付 COGS', s: '递延收入守纪律', hi: true },
          ],
          '越卖账上现金越多的自造血引擎，严禁挪用递延收入储备',
          '#047857',
          '#D1FAE5'
        ),
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-eco-gross-margin-ai': (lev, rn) => {
      const gm = pct(71, 0.9 + 0.1 * lev, 52, 84);
      const p95 = Math.max(4, Math.round(11 / lev));
      return wrap(
        'AI 推理毛利护栏（P50 vs P95 尾部成本）',
        `毛利率 ${gm}%`,
        gm >= 68 ? 'is-green' : 'is-amber',
        `
          <div class="biz-kpi-row">
            <div class="biz-kpi-box is-good"><div class="biz-kpi-lbl">P50 成本</div><div class="biz-kpi-val">$1.8</div></div>
            <div class="biz-kpi-box is-warn"><div class="biz-kpi-lbl">P95 重度</div><div class="biz-kpi-val">$${p95}</div></div>
            <div class="biz-kpi-box ${gm >= 68 ? 'is-good' : 'is-bad'}"><div class="biz-kpi-lbl">综合毛利</div><div class="biz-kpi-val">${gm}%</div></div>
          </div>
          <div style="margin-top:4px;">
            <div style="display:flex;justify-content:space-between;font-size:7.5px;margin-bottom:2px;"><span>大小模型路由 + Prompt 缓存 + 额度封顶</span><strong>目标 ≥ 70%</strong></div>
            <div class="biz-bar-track"><div class="biz-bar-fill ${gm >= 68 ? 'is-green' : 'is-amber'}" style="width:${gm}%;"></div></div>
          </div>
          <div class="biz-foot-strip"><span>严禁 $19 无限 Agent 循环</span><strong>分档盯紧 P95 尾部</strong></div>
        `,
        { riskNote: rn }
      );
    },

    'specimen-biz-eco-magic-number': (lev, rn) => {
      const mn = num(0.82, lev, 2);
      const v = Number(mn);
      const cls = v >= 0.75 ? 'is-green' : v >= 0.5 ? 'is-amber' : 'is-crimson';
      const status = v >= 0.75 ? '绿灯：踩油门扩量' : v >= 0.5 ? '黄灯：精细调优' : '红灯：停投修漏斗';
      return wrap(
        'SAAS 获客效率魔数（净增 ARR / 上季 S&M）',
        `Magic ${mn}`,
        cls,
        `
          <div class="biz-kpi-row is-2">
            <div class="biz-kpi-box ${v >= 0.75 ? 'is-good' : v >= 0.5 ? 'is-warn' : 'is-bad'}">
              <div class="biz-kpi-lbl">当前魔数</div>
              <div class="biz-kpi-val">${mn}</div>
            </div>
            <div class="biz-kpi-box">
              <div class="biz-kpi-lbl">经营指令</div>
              <div class="biz-kpi-val" style="font-size:9.5px;margin-top:2px;">${status}</div>
            </div>
          </div>
          <div style="margin-top:4px;">
            <div class="biz-bar-track"><div class="biz-bar-fill ${cls}" style="width:${Math.min(100, Math.round(v * 80))}%;"></div></div>
          </div>
          <div class="biz-foot-strip"><span>&lt;0.5 刹车 · 0.75+ 扩编</span><strong>必须含销售全额薪酬</strong></div>
        `,
        { riskNote: rn }
      );
    },

    'specimen-biz-eco-cohort-smile': (lev, rn) => {
      const m12 = pct(108, 0.9 + 0.1 * lev, 88, 128);
      const yEnd = Math.max(24, Math.round(135 - m12 * 0.85));
      return wrap(
        '留存微笑曲线（分批次企稳 + 后期扩增上扬）',
        `M12 ${m12}%`,
        'is-green',
        `
          <svg class="biz-svg" viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg">
            <line x1="28" y1="118" x2="300" y2="118" stroke="#CBD5E1" stroke-width="1"/>
            <line x1="28" y1="50" x2="300" y2="50" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 3"/>
            <text x="34" y="46" font-size="7.2" fill="#64748B">100% 初始基线</text>
            <path d="M28,50 Q95,94 170,84 T294,${yEnd}" fill="none" stroke="#047857" stroke-width="2.6"/>
            <circle cx="294" cy="${yEnd}" r="4" fill="#047857"/>
            <text x="290" y="${Math.max(16, yEnd - 8)}" text-anchor="end" font-size="8.5" font-weight="800" fill="#047857">微笑上扬 ${m12}%</text>
            <path d="M28,50 Q120,98 294,115" fill="none" stroke="#FCA5A5" stroke-width="1.5" stroke-dasharray="4 3"/>
            <text x="290" y="112" text-anchor="end" font-size="7.2" fill="#DC2626">无 PMF 归零曲线</text>
            <text x="160" y="136" text-anchor="middle" font-size="7.8" font-weight="700" fill="#334155">M0 → M3 企稳 → M12 净金额扩增上扬（PMF 终极证明）</text>
          </svg>
        `,
        { isSvg: true, riskNote: rn }
      );
    },

    'specimen-biz-eco-rule-of-40': (lev, rn) => {
      const growth = Math.round(32 * lev);
      const fcf = Math.round(14 * (0.85 + 0.15 * lev));
      const sum = growth + fcf;
      const pass = sum >= 40;
      return wrap(
        '40 法则（营收增速 % + 自由现金流率 % ≥ 40%）',
        `合计 ${sum}%`,
        pass ? 'is-green' : 'is-amber',
        `
          <div class="biz-kpi-row">
            <div class="biz-kpi-box"><div class="biz-kpi-lbl">YoY 增速</div><div class="biz-kpi-val">+${growth}%</div></div>
            <div class="biz-kpi-box"><div class="biz-kpi-lbl">FCF 利润率</div><div class="biz-kpi-val">+${fcf}%</div></div>
            <div class="biz-kpi-box ${pass ? 'is-good' : 'is-warn'}"><div class="biz-kpi-lbl">综合得分</div><div class="biz-kpi-val">${sum}%</div></div>
          </div>
          <div style="margin-top:4px;">
            <div style="display:flex;justify-content:space-between;font-size:7.5px;margin-bottom:2px;"><span>健康线 40%</span><strong>${pass ? '达标 ✓' : '低于 40% 需调结构'}</strong></div>
            <div class="biz-bar-track"><div class="biz-bar-fill ${pass ? 'is-green' : 'is-amber'}" style="width:${Math.min(100, sum * 1.4)}%;"></div></div>
          </div>
          <div class="biz-foot-strip"><span>高增长允许战略微亏</span><strong>低增长必须交出扎实利润</strong></div>
        `,
        { riskNote: rn }
      );
    },

    'specimen-biz-eco-leaky-bucket': (lev, rn) => {
      const bleed = pct(76, 1.3 - 0.3 * lev, 55, 92);
      return wrap(
        '反模式：漏水桶增长陷阱（未达 PMF 狂买量）',
        `月流失 ${bleed}%`,
        'is-crimson',
        `
          <svg class="biz-svg" viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg">
            <rect x="94" y="24" width="132" height="68" rx="6" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.8"/>
            <text x="160" y="48" text-anchor="middle" font-size="9" font-weight="800" fill="#991B1B">广告买量狂灌水 ↓</text>
            <text x="160" y="66" text-anchor="middle" font-size="8.2" font-weight="700" fill="#DC2626">桶底留存大漏洞 (-${bleed}%)</text>
            <line x1="126" y1="92" x2="126" y2="116" stroke="#DC2626" stroke-width="2" stroke-dasharray="3 2"/>
            <line x1="160" y1="92" x2="160" y2="120" stroke="#DC2626" stroke-width="2" stroke-dasharray="3 2"/>
            <line x1="194" y1="92" x2="194" y2="116" stroke="#DC2626" stroke-width="2" stroke-dasharray="3 2"/>
            <text x="160" y="136" text-anchor="middle" font-size="8" font-weight="800" fill="#991B1B">解药：立刻停投买量 → 修复 Aha 与留存企稳线</text>
          </svg>
        `,
        { isSvg: true, isTrap: true, riskNote: rn }
      );
    },

    'specimen-biz-eco-subsidy-death': (lev, rn) => {
      const drop = pct(82, 1.2 - 0.2 * lev, 65, 95);
      return wrap(
        '反模式：补贴依赖死亡螺旋（一停补即崩盘）',
        `停补跌 -${drop}%`,
        'is-crimson',
        flywheelSvg(
          ['亏本发券免单', '涌入纯羊毛党', '资金吃紧缩补', `订单崩跌 -${drop}%`],
          '死亡螺旋',
          '无护城河兜底',
          '#DC2626',
          '#FEE2E2'
        ),
        { isSvg: true, isTrap: true, riskNote: rn }
      );
    },

    'specimen-biz-eco-dark-roach-motel': (lev, rn) => {
      const cb = num(4.8, 1.3 - 0.3 * lev, 1);
      return wrap(
        '反模式：易进难出暗黑退订（Roach Motel）',
        `拒付率 ${cb}%`,
        'is-crimson',
        `
          <div class="biz-tiers is-2">
            <div class="biz-tier" style="background:#ECFDF5;border-color:#A7F3D0;">
              <div class="biz-tier-name" style="color:#047857;">注册 &amp; 绑卡</div>
              <div class="biz-tier-price" style="font-size:11px;">1 次点击</div>
              <div class="biz-tier-foot" style="color:#047857;">极速丝滑</div>
            </div>
            <div class="biz-tier" style="background:#FEF2F2;border-color:#FCA5A5;">
              <span class="biz-tier-badge is-crimson">暗黑阻拦</span>
              <div class="biz-tier-name" style="color:#991B1B;">取消订阅</div>
              <div class="biz-tier-price" style="font-size:11px;color:#DC2626;">5 层+打电话</div>
              <div class="biz-tier-foot" style="color:#DC2626;">监管重罚 · 拒付 ${cb}%</div>
            </div>
          </div>
          <div class="biz-foot-strip"><span>正道：Click-to-Cancel 对称退订</span><strong style="color:#DC2626;">口碑永久破产</strong></div>
        `,
        { isTrap: true, riskNote: rn }
      );
    },

    'specimen-biz-eco-discount-addiction': (lev, rn) => {
      const fullPct = Math.max(8, Math.round(18 * lev));
      return wrap(
        '反模式：促销成瘾与价格锚点崩塌',
        `正价仅 ${fullPct}%`,
        'is-crimson',
        `
          <div class="biz-kpi-row">
            <div class="biz-kpi-box is-bad"><div class="biz-kpi-lbl">标牌正价</div><div class="biz-kpi-val">$99</div></div>
            <div class="biz-kpi-box is-warn"><div class="biz-kpi-lbl">月月大促</div><div class="biz-kpi-val">5 折</div></div>
            <div class="biz-kpi-box is-bad"><div class="biz-kpi-lbl">正价成交</div><div class="biz-kpi-val">${fullPct}%</div></div>
          </div>
          <div style="margin-top:4px;font-size:7.8px;color:#991B1B;background:#FEF2F2;border:1px solid #FECACA;border-radius:4px;padding:4px 6px;">
            客户被驯化为“绝不原价买，只等打折” + 背刺原价忠实老客
          </div>
          <div class="biz-foot-strip"><span>解药：全年≤1次大促</span><strong>用增值包替代直接砍价</strong></div>
        `,
        { isTrap: true, riskNote: rn }
      );
    },

    'specimen-biz-eco-vanity-metrics': (lev, rn) => {
      const active = pct(3, lev, 2, 8);
      return wrap(
        '反模式：虚荣指标幻觉（累计涨 vs 活跃平）',
        `真活跃 ${active}%`,
        'is-crimson',
        `
          <svg class="biz-svg" viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg">
            <line x1="28" y1="116" x2="298" y2="116" stroke="#CBD5E1" stroke-width="1"/>
            <path d="M28,110 Q140,76 294,24" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 3"/>
            <text x="292" y="20" text-anchor="end" font-size="8" font-weight="700" fill="#64748B">累计注册 1,000,000（永远单调涨）</text>
            <path d="M28,110 Q140,104 294,108" fill="none" stroke="#DC2626" stroke-width="2.6"/>
            <text x="292" y="102" text-anchor="end" font-size="8.5" font-weight="800" fill="#DC2626">真实付费月活仅 ${active}%（停滞）</text>
            <text x="160" y="136" text-anchor="middle" font-size="7.8" font-weight="800" fill="#991B1B">试金石：跌 20% 若不知如何行动，就是虚荣指标</text>
          </svg>
        `,
        { isSvg: true, isTrap: true, riskNote: rn }
      );
    },

    'specimen-biz-eco-feature-bloat-tax': (lev, rn) => {
      const tax = Math.round(150 / lev);
      return wrap(
        '反模式：低价值大客定制税（短利换长债）',
        `维护债 $${tax}k`,
        'is-crimson',
        flowChainSvg(
          [
            { t: '单一客单', v: '+$30k', s: '一次性定制费' },
            { t: '专属分支', v: '界面膨胀', s: '劝退 99% 新客', hi: true },
            { t: '3 年维护债', v: `-$${tax}k`, s: '研发全面减速', hi: true },
          ],
          '门槛过滤：是否惠及 ≥ 30% ICP？否则交由开放 API/插件隔离',
          '#DC2626',
          '#FEE2E2'
        ),
        { isSvg: true, isTrap: true, riskNote: rn }
      );
    },
  };

  window.BizSpecimens = {
    render(assetRef, opts = {}) {
      const lev = Number(opts.leverage) || 1.0;
      const riskNote = opts.riskNote || '';
      const fn = RENDERERS[assetRef];
      if (!fn) {
        return wrap(assetRef, 'MISSING', 'is-crimson', `<div style="font-size:9px;color:#DC2626;">Missing specimen renderer: ${esc(assetRef)}</div>`, { isTrap: true });
      }
      return fn(lev, riskNote);
    },
    keys() {
      return Object.keys(RENDERERS);
    },
  };
})();

(function () {
  'use strict';

  const RENDERERS = Object.create(null);

  function svgWrap(inner, bg = '#E8E4DA') {
    return `<svg class="specimen-svg dp-specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Layout specimen"><rect width="400" height="260" fill="${bg}"/>${inner}</svg>`;
  }

  function slideFrame(inner, overlay = '', bg = '#FFFFFF', dark = false) {
    const border = dark ? '#2A2A2A' : '#D5D0C5';
    return svgWrap(`
      <rect x="20" y="25" width="364" height="205" rx="4" fill="rgba(17,17,17,0.08)"/>
      <rect x="16" y="21" width="368" height="207" rx="3" fill="${bg}" stroke="${border}" stroke-width="1"/>
      <g>${inner}</g>
      <g class="dp-grid-overlay">${overlay}</g>
      <text x="382" y="246" text-anchor="end" font-family="ui-monospace,monospace" font-size="8" fill="#7A766E">16:9 SLIDE</text>
    `);
  }

  function a4Frame(inner, overlay = '', bg = '#FFFFFF', label = 'A4 PORTRAIT') {
    return svgWrap(`
      <rect x="115" y="13" width="176" height="238" rx="3" fill="rgba(17,17,17,0.09)"/>
      <rect x="111" y="9" width="178" height="240" rx="2" fill="${bg}" stroke="#D5D0C5" stroke-width="1"/>
      <g>${inner}</g>
      <g class="dp-grid-overlay">${overlay}</g>
      <text x="386" y="248" text-anchor="end" font-family="ui-monospace,monospace" font-size="8" fill="#7A766E">${label}</text>
    `);
  }

  function webFrame(inner, overlay = '', bg = '#FFFFFF', label = 'FLUID WEB') {
    return svgWrap(`
      <rect x="44" y="14" width="316" height="236" rx="5" fill="rgba(17,17,17,0.08)"/>
      <rect x="40" y="10" width="320" height="238" rx="4" fill="${bg}" stroke="#D5D0C5" stroke-width="1"/>
      <rect x="40" y="10" width="320" height="16" rx="4" fill="#F1EFE9"/>
      <line x1="40" y1="26" x2="360" y2="26" stroke="#DCD8CE" stroke-width="1"/>
      <circle cx="51" cy="18" r="2.5" fill="#E06C5A"/><circle cx="60" cy="18" r="2.5" fill="#E6B84C"/><circle cx="69" cy="18" r="2.5" fill="#52B778"/>
      <g>${inner}</g>
      <g class="dp-grid-overlay">${overlay}</g>
      <text x="386" y="255" text-anchor="end" font-family="ui-monospace,monospace" font-size="7.5" fill="#7A766E">${label}</text>
    `);
  }

  function lines(x, y, w, count, gap = 6, color = '#C8C3B8', h = 3) {
    let out = '';
    for (let i = 0; i < count; i++) {
      const lw = i === count - 1 ? w * 0.72 : w;
      out += `<rect x="${x}" y="${y + i * gap}" width="${lw}" height="${h}" rx="1" fill="${color}"/>`;
    }
    return out;
  }

  function gTag(x, y, txt) {
    return `<rect x="${x - 2}" y="${y - 9}" width="${txt.length * 5.2 + 8}" height="12" rx="2" fill="rgba(224,60,40,0.92)"/><text x="${x + 2}" y="${y}" font-family="ui-monospace,monospace" font-size="7.5" font-weight="700" fill="#FFFFFF">${txt}</text>`;
  }

  function gRect(x, y, w, h) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgba(224,60,40,0.06)" stroke="#E03C28" stroke-width="0.9" stroke-dasharray="3,2"/>`;
  }

  // ==================== 01. SLIDE LAYOUTS (12) ====================
  RENDERERS['specimen-dp-slide-hero-title'] = () => slideFrame(
    `
      <rect x="40" y="54" width="46" height="9" rx="2" fill="#E03C28"/>
      <text x="40" y="102" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="28" font-weight="800" fill="#111111" letter-spacing="-0.5">2026 产品战略</text>
      <text x="40" y="132" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="28" font-weight="800" fill="#111111" letter-spacing="-0.5">从工具到认知基座</text>
      <text x="40" y="156" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="10.5" fill="#66625B">面向下一代人机协同工作流的年度路线图与资源配置</text>
      <rect x="288" y="45" width="72" height="145" rx="2" fill="#F2EFE8"/>
      <circle cx="324" cy="116" r="28" fill="#111111"/>
      <circle cx="338" cy="104" r="10" fill="#E03C28"/>
      <line x1="40" y1="198" x2="360" y2="198" stroke="#E5E1D8" stroke-width="1"/>
      <text x="40" y="212" font-family="ui-monospace,monospace" font-size="8" fill="#7A766E">LINTHESIS STRATEGY · Q1 REVIEW</text>
      <text x="360" y="212" text-anchor="end" font-family="ui-monospace,monospace" font-size="8" fill="#7A766E">DEC 2026</text>
    `,
    `${gRect(40, 45, 232, 145)}${gRect(288, 45, 72, 145)}${gTag(44, 57, 'TITLE ZONE ≥55% SPACE')}${gTag(292, 57, 'ANCHOR')}`
  );

  RENDERERS['specimen-dp-slide-section-divider'] = () => slideFrame(
    `
      <text x="42" y="142" font-family="ui-monospace,monospace" font-size="78" font-weight="800" fill="#E03C28">02</text>
      <line x1="158" y1="68" x2="158" y2="176" stroke="#333333" stroke-width="1"/>
      <text x="178" y="106" font-family="ui-monospace,monospace" font-size="8.5" fill="#8C8982" letter-spacing="1.5">CHAPTER TWO</text>
      <text x="178" y="134" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="22" font-weight="700" fill="#FFFFFF">增长引擎与留存归因</text>
      <text x="178" y="156" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="9.5" fill="#A6A39B">核心问题：哪些渠道带来了真正的 90 日高留存用户？</text>
      <rect x="42" y="206" width="316" height="3" rx="1.5" fill="#2A2A2A"/>
      <rect x="42" y="206" width="128" height="3" rx="1.5" fill="#E03C28"/>
    `,
    `${gRect(38, 66, 110, 110)}${gRect(174, 88, 186, 84)}${gTag(42, 78, 'CHAPTER INDEX')}${gTag(178, 100, 'INVERTED CANVAS')}`,
    '#141518',
    true
  );

  RENDERERS['specimen-dp-slide-exec-summary'] = () => slideFrame(
    `
      <text x="34" y="45" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="12.5" font-weight="800" fill="#111111">自助转化率提升 38%，建议 Q2 将 70% 预算转向产品驱动增长</text>
      <rect x="34" y="54" width="332" height="24" rx="3" fill="#FCECE9" stroke="#E03C28" stroke-width="0.8"/>
      <text x="44" y="69" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="9" font-weight="700" fill="#8F1D11">核心建议：停投低效展示广告，扩编自助引导与模板生态团队（预计回收期 2.4 个月）</text>
      <line x1="34" y1="92" x2="366" y2="92" stroke="#111111" stroke-width="1"/>
      <text x="34" y="110" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="9.5" font-weight="700" fill="#111111">01 获客成本骤降</text>
      ${lines(138, 102, 224, 2, 7, '#6E6B64', 3.5)}
      <line x1="34" y1="126" x2="366" y2="126" stroke="#E5E1D8" stroke-width="1"/>
      <text x="34" y="144" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="9.5" font-weight="700" fill="#111111">02 留存曲线抬升</text>
      ${lines(138, 136, 224, 2, 7, '#6E6B64', 3.5)}
      <line x1="34" y1="160" x2="366" y2="160" stroke="#E5E1D8" stroke-width="1"/>
      <text x="34" y="178" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="9.5" font-weight="700" fill="#111111">03 组织人力可行</text>
      ${lines(138, 170, 224, 2, 7, '#6E6B64', 3.5)}
      <line x1="34" y1="194" x2="366" y2="194" stroke="#E5E1D8" stroke-width="1"/>
      <text x="34" y="214" font-family="ui-monospace,monospace" font-size="7.5" fill="#8A867E">SOURCE: Q1 GROWTH COHORT AUDIT (N=42,800)</text>
    `,
    `${gRect(34, 30, 332, 20)}${gRect(34, 54, 332, 24)}${gRect(34, 92, 98, 102)}${gRect(136, 92, 230, 102)}${gTag(260, 42, 'ACTION TITLE')}${gTag(140, 104, 'QUANTIFIED PROOF 75%')}`
  );

  RENDERERS['specimen-dp-slide-two-column-compare'] = () => slideFrame(
    `
      <text x="34" y="44" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="12" font-weight="800" fill="#111111">新架构将交付周期从 14 天压缩至 2 天，同时消除人工同步风险</text>
      <rect x="34" y="56" width="158" height="156" rx="4" fill="#F5F3EE" stroke="#DCD8CE"/>
      <text x="46" y="74" font-family="ui-monospace,monospace" font-size="8.5" font-weight="700" fill="#72706A">BEFORE · 现状痛点</text>
      <line x1="46" y1="82" x2="180" y2="82" stroke="#DCD8CE"/>
      ${lines(46, 92, 132, 2, 6, '#A39F96', 3.5)}
      ${lines(46, 118, 132, 2, 6, '#A39F96', 3.5)}
      ${lines(46, 144, 132, 2, 6, '#A39F96', 3.5)}
      ${lines(46, 170, 132, 2, 6, '#A39F96', 3.5)}
      <circle cx="200" cy="134" r="11" fill="#111111"/>
      <text x="200" y="137" text-anchor="middle" font-family="ui-monospace,monospace" font-size="8" font-weight="700" fill="#FFFFFF">VS</text>
      <rect x="208" y="56" width="158" height="156" rx="4" fill="#FFFFFF" stroke="#E03C28" stroke-width="1.3"/>
      <rect x="208" y="56" width="158" height="4" rx="2" fill="#E03C28"/>
      <text x="220" y="74" font-family="ui-monospace,monospace" font-size="8.5" font-weight="700" fill="#E03C28">AFTER · 推荐方案</text>
      <line x1="220" y1="82" x2="354" y2="82" stroke="#F5C6BF"/>
      ${lines(220, 92, 132, 2, 6, '#2E2D2A', 3.5)}
      ${lines(220, 118, 132, 2, 6, '#2E2D2A', 3.5)}
      ${lines(220, 144, 132, 2, 6, '#2E2D2A', 3.5)}
      ${lines(220, 170, 132, 2, 6, '#2E2D2A', 3.5)}
    `,
    `${gRect(34, 56, 158, 156)}${gRect(208, 56, 158, 156)}<line x1="34" y1="114" x2="366" y2="114" stroke="#E03C28" stroke-dasharray="2,2" stroke-width="0.8"/>${gTag(38, 67, '50% MUTED')}${gTag(212, 67, '50% ACCENTED')}`
  );

  RENDERERS['specimen-dp-slide-three-pillar'] = () => slideFrame(
    `
      <text x="34" y="44" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="12" font-weight="800" fill="#111111">三大核心支柱共同构筑长期竞争壁垒</text>
      ${[0, 1, 2].map((i) => {
        const x = 34 + i * 114;
        const titles = ['感知即时化', '辨别结构化', '调用生产化'];
        const kpis = ['< 3s 识别', '100% 对照', '1-Click AI'];
        return `
          <rect x="${x}" y="60" width="104" height="150" rx="4" fill="#FAF8F4" stroke="#DCD8CE"/>
          <text x="${x + 10}" y="80" font-family="ui-monospace,monospace" font-size="14" font-weight="800" fill="#E03C28">0${i + 1}</text>
          <text x="${x + 10}" y="102" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="11" font-weight="700" fill="#111111">${titles[i]}</text>
          ${lines(x + 10, 114, 84, 4, 8, '#8E8A82', 3)}
          <rect x="${x + 10}" y="182" width="84" height="18" rx="3" fill="#111111"/>
          <text x="${x + 52}" y="194" text-anchor="middle" font-family="ui-monospace,monospace" font-size="8" font-weight="700" fill="#FFFFFF">${kpis[i]}</text>
        `;
      }).join('')}
    `,
    `${gRect(34, 60, 104, 150)}${gRect(148, 60, 104, 150)}${gRect(262, 60, 104, 150)}${gTag(150, 72, '3 × 1FR EQUAL')}`
  );

  RENDERERS['specimen-dp-slide-2x2-matrix'] = () => slideFrame(
    `
      <text x="34" y="42" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="12" font-weight="800" fill="#111111">差异化定位：锁定「高生产复用 × 零工具门槛」右上黄金象限</text>
      <rect x="44" y="58" width="204" height="148" fill="#FAF8F4" stroke="#DCD8CE"/>
      <rect x="146" y="58" width="102" height="74" fill="#FCECE9"/>
      <line x1="146" y1="58" x2="146" y2="206" stroke="#111111" stroke-width="1"/>
      <line x1="44" y1="132" x2="248" y2="132" stroke="#111111" stroke-width="1"/>
      <text x="146" y="54" text-anchor="middle" font-family="ui-monospace,monospace" font-size="7.5" fill="#4A4945">高生产复用 ↑</text>
      <text x="246" y="128" text-anchor="end" font-family="ui-monospace,monospace" font-size="7.5" fill="#4A4945">低门槛 →</text>
      <circle cx="88" cy="172" r="6" fill="#9E9A90"/><circle cx="110" cy="96" r="6" fill="#9E9A90"/><circle cx="182" cy="164" r="6" fill="#9E9A90"/>
      <circle cx="208" cy="88" r="9" fill="#E03C28"/><text x="208" y="106" text-anchor="middle" font-family="Helvetica Neue,sans-serif" font-size="8" font-weight="700" fill="#E03C28">OUR TARGET</text>
      <rect x="260" y="58" width="106" height="148" rx="3" fill="#F5F3EE" stroke="#DCD8CE"/>
      <text x="270" y="75" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="9.5" font-weight="700" fill="#111111">战略启示</text>
      ${lines(270, 86, 86, 3, 8, '#66625B', 3)}
      ${lines(270, 122, 86, 3, 8, '#66625B', 3)}
      ${lines(270, 158, 86, 3, 8, '#66625B', 3)}
    `,
    `${gRect(44, 58, 204, 148)}${gRect(260, 58, 106, 148)}${gTag(48, 70, '65% MATRIX')}${gTag(264, 70, '35% INSIGHT')}`
  );

  RENDERERS['specimen-dp-slide-bento-grid'] = () => slideFrame(
    `
      <text x="34" y="42" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="11.5" font-weight="800" fill="#111111">V2 全景特性一图总览</text>
      <rect x="34" y="52" width="152" height="158" rx="6" fill="#141518"/>
      <text x="46" y="74" font-family="ui-monospace,monospace" font-size="8" fill="#E03C28">FLAGSHIP</text>
      <text x="46" y="100" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">8 大本体</text>
      <text x="46" y="120" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">136 实例</text>
      <circle cx="144" cy="170" r="24" fill="#E03C28" opacity="0.9"/>
      <rect x="194" y="52" width="82" height="75" rx="6" fill="#F5F3EE" stroke="#DCD8CE"/>
      <text x="204" y="88" font-family="ui-monospace,monospace" font-size="20" font-weight="800" fill="#111111">0ms</text>
      <text x="204" y="106" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="8" fill="#66625B">零后端延迟</text>
      <rect x="284" y="52" width="82" height="75" rx="6" fill="#FCECE9" stroke="#F0C4BC"/>
      <text x="294" y="88" font-family="ui-monospace,monospace" font-size="20" font-weight="800" fill="#E03C28">100%</text>
      <text x="294" y="106" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="8" fill="#8F1D11">对称易混对照</text>
      <rect x="194" y="135" width="172" height="75" rx="6" fill="#F5F3EE" stroke="#DCD8CE"/>
      <text x="206" y="156" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="10" font-weight="700" fill="#111111">跨维度方案组合器</text>
      ${lines(206, 166, 144, 3, 8, '#7A766E', 3)}
    `,
    `${gRect(34, 52, 152, 158)}${gRect(194, 52, 82, 75)}${gRect(284, 52, 82, 75)}${gRect(194, 135, 172, 75)}${gTag(38, 64, 'HERO 2×2')}${gTag(198, 147, 'WIDE 2×1')}`
  );

  RENDERERS['specimen-dp-slide-kpi-hero'] = () => slideFrame(
    `
      <text x="34" y="46" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="12" font-weight="800" fill="#111111">Q4 核心北极星指标全面突破预期目标</text>
      ${[
        { n: '4.8×', d: '+112% YoY', l: 'AI 交付复用率', x: 34 },
        { n: '92.4%', d: '+18.2 pt', l: '一次验收通过率', x: 148 },
        { n: '14min', d: '-64% Time', l: '单次成稿平均耗时', x: 262 },
      ].map((k) => `
        <line x1="${k.x}" y1="74" x2="${k.x + 100}" y2="74" stroke="#111111" stroke-width="2"/>
        <text x="${k.x}" y="124" font-family="ui-monospace,monospace" font-size="30" font-weight="800" fill="#111111">${k.n}</text>
        <rect x="${k.x}" y="134" width="60" height="15" rx="7" fill="#E6F4EC"/>
        <text x="${k.x + 30}" y="144" text-anchor="middle" font-family="ui-monospace,monospace" font-size="7.5" font-weight="700" fill="#1F6E43">${k.d}</text>
        <text x="${k.x}" y="168" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="10" font-weight="700" fill="#111111">${k.l}</text>
        ${lines(k.x, 176, 94, 2, 6, '#9E9A90', 3)}
      `).join('')}
    `,
    `${gRect(34, 72, 102, 120)}${gRect(148, 72, 102, 120)}${gRect(262, 72, 102, 120)}${gTag(38, 84, 'TABULAR KPI HERO')}`
  );

  RENDERERS['specimen-dp-slide-chart-insight'] = () => slideFrame(
    `
      <text x="34" y="42" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="11.5" font-weight="800" fill="#111111">引入结构化版式提示词后，第 3 周起返工率断崖式下降</text>
      <rect x="34" y="54" width="212" height="148" rx="3" fill="#FAF8F4" stroke="#DCD8CE"/>
      <line x1="54" y1="184" x2="232" y2="184" stroke="#8A867E"/>
      <line x1="54" y1="72" x2="54" y2="184" stroke="#8A867E"/>
      <rect x="68" y="96" width="22" height="88" fill="#CBC6BC"/>
      <rect x="102" y="102" width="22" height="82" fill="#CBC6BC"/>
      <rect x="136" y="136" width="22" height="48" fill="#E03C28"/>
      <rect x="170" y="152" width="22" height="32" fill="#E03C28"/>
      <rect x="204" y="160" width="22" height="24" fill="#E03C28"/>
      <text x="147" y="128" text-anchor="middle" font-family="ui-monospace,monospace" font-size="8" font-weight="700" fill="#E03C28">-41%</text>
      <rect x="256" y="54" width="110" height="148" rx="3" fill="#F5F3EE" stroke="#DCD8CE"/>
      <text x="266" y="72" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="9.5" font-weight="700" fill="#111111">核心洞见 (So What)</text>
      <text x="266" y="90" font-family="ui-monospace,monospace" font-size="7.5" font-weight="700" fill="#E03C28">01 现象</text>
      ${lines(266, 96, 90, 2, 6, '#66625B', 3)}
      <text x="266" y="122" font-family="ui-monospace,monospace" font-size="7.5" font-weight="700" fill="#E03C28">02 归因</text>
      ${lines(266, 128, 90, 2, 6, '#66625B', 3)}
      <text x="266" y="154" font-family="ui-monospace,monospace" font-size="7.5" font-weight="700" fill="#E03C28">03 行动</text>
      ${lines(266, 160, 90, 2, 6, '#66625B', 3)}
      <text x="34" y="216" font-family="ui-monospace,monospace" font-size="7.5" fill="#8A867E">SOURCE: INTERNAL QA LOGS W1–W5</text>
    `,
    `${gRect(34, 54, 212, 148)}${gRect(256, 54, 110, 148)}${gTag(38, 66, '65% CHART')}${gTag(260, 66, '35% SO-WHAT')}`
  );

  RENDERERS['specimen-dp-slide-timeline-roadmap'] = () => slideFrame(
    `
      <text x="34" y="44" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="12" font-weight="800" fill="#111111">2026 四季度产品演进路线图</text>
      <line x1="48" y1="98" x2="352" y2="98" stroke="#111111" stroke-width="2"/>
      ${[
        { q: 'Q1', st: 'done', x: 64, t: '基座建库' },
        { q: 'Q2', st: 'now', x: 152, t: '跨维组合' },
        { q: 'Q3', st: 'plan', x: 240, t: '光栅补全' },
        { q: 'Q4', st: 'plan', x: 328, t: '生态开放' },
      ].map((p) => `
        ${p.st === 'now' ? `<rect x="${p.x - 16}" y="66" width="32" height="13" rx="6" fill="#E03C28"/><text x="${p.x}" y="75" text-anchor="middle" font-family="ui-monospace,monospace" font-size="7.5" font-weight="700" fill="#FFFFFF">NOW</text>` : ''}
        <circle cx="${p.x}" cy="98" r="${p.st === 'now' ? 8 : 6}" fill="${p.st === 'done' ? '#111111' : p.st === 'now' ? '#E03C28' : '#FFFFFF'}" stroke="#111111" stroke-width="2"/>
        <text x="${p.x}" y="122" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9" font-weight="700" fill="#111111">${p.q}</text>
        <rect x="${p.x - 36}" y="130" width="72" height="72" rx="4" fill="${p.st === 'now' ? '#FCECE9' : '#F5F3EE'}" stroke="${p.st === 'now' ? '#E03C28' : '#DCD8CE'}"/>
        <text x="${p.x}" y="146" text-anchor="middle" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="9" font-weight="700" fill="#111111">${p.t}</text>
        ${lines(p.x - 28, 156, 56, 4, 8, '#7A766E', 3)}
      `).join('')}
    `,
    `<line x1="34" y1="98" x2="366" y2="98" stroke="#E03C28" stroke-dasharray="3,2" stroke-width="1.2"/>${gTag(40, 92, 'CHRONOLOGY SPINE (4 PHASES)')}`
  );

  RENDERERS['specimen-dp-slide-process-funnel'] = () => slideFrame(
    `
      <text x="34" y="44" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="12" font-weight="800" fill="#111111">核心转化漏斗：第 3 步“选型决策”为当前最大流失瓶颈</text>
      ${[
        { t: '01 发现', r: '100%', h: 112, c: '#262626', x: 34 },
        { t: '02 感知', r: '78%', h: 92, c: '#404040', x: 118 },
        { t: '03 辨别', r: '31%', h: 58, c: '#E03C28', x: 202 },
        { t: '04 调用', r: '26%', h: 48, c: '#1F6E43', x: 286 },
      ].map((s, i) => `
        <rect x="${s.x}" y="${132 - s.h / 2}" width="72" height="${s.h}" rx="4" fill="${s.c}"/>
        <text x="${s.x + 36}" y="${128 - s.h / 2 + 22}" text-anchor="middle" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF">${s.t}</text>
        <text x="${s.x + 36}" y="${128 - s.h / 2 + 40}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" font-weight="800" fill="#FFFFFF">${s.r}</text>
        ${i < 3 ? `<polygon points="${s.x + 75},126 ${s.x + 82},132 ${s.x + 75},138" fill="#8A867E"/>` : ''}
      `).join('')}
      <rect x="188" y="178" width="100" height="20" rx="3" fill="#FCECE9" stroke="#E03C28"/>
      <text x="238" y="191" text-anchor="middle" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="8" font-weight="700" fill="#8F1D11">▲ 瓶颈：增加并列对比</text>
    `,
    `${gRect(34, 74, 326, 116)}${gTag(194, 70, 'DIRECTIONAL FLOW + BOTTLENECK')}`
  );

  RENDERERS['specimen-dp-slide-quote-cta'] = () => slideFrame(
    `
      <rect x="44" y="58" width="4" height="72" fill="#E03C28"/>
      <text x="60" y="84" font-family="Georgia,Songti SC,serif" font-size="17" font-weight="700" fill="#111111">“好版式不是装饰文字，而是让听众</text>
      <text x="60" y="108" font-family="Georgia,Songti SC,serif" font-size="17" font-weight="700" fill="#111111">在 3 秒内看见逻辑的骨架。”</text>
      <text x="60" y="128" font-family="ui-monospace,monospace" font-size="8.5" fill="#72706A">— DESIGN SYSTEMS PRINCIPLE · CLOSING</text>
      <rect x="44" y="164" width="312" height="40" rx="4" fill="#111111"/>
      <text x="58" y="181" font-family="ui-monospace,monospace" font-size="8" fill="#E03C28">NEXT STEP · 行动确认</text>
      <text x="58" y="195" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="9.5" font-weight="600" fill="#FFFFFF">本周五前锁定 V2 试点团队，进入 Q&amp;A 讨论</text>
      <rect x="322" y="171" width="24" height="24" rx="2" fill="#FFFFFF"/>
      <rect x="326" y="175" width="7" height="7" fill="#111111"/><rect x="335" y="184" width="7" height="7" fill="#111111"/>
    `,
    `${gRect(44, 56, 312, 80)}${gRect(44, 164, 312, 40)}${gTag(48, 52, '≥60% Q&A WHITESPACE')}${gTag(256, 160, 'CONCRETE CTA BAR')}`
  );

  // ==================== 02. ONE-PAGERS & BRIEFS (6) ====================
  RENDERERS['specimen-dp-brief-exec-memo'] = () => a4Frame(
    `
      <text x="125" y="28" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="10.5" font-weight="800" fill="#111111">EXECUTIVE DECISION MEMO</text>
      <line x1="125" y1="33" x2="275" y2="33" stroke="#111111" stroke-width="1.6"/>
      <text x="125" y="44" font-family="ui-monospace,monospace" font-size="6.5" fill="#66625B">TO: Exec Committee   FROM: Strategy</text>
      <text x="125" y="53" font-family="ui-monospace,monospace" font-size="6.5" fill="#66625B">DATE: 2026-12-18     DECISION: Approve Q1</text>
      <rect x="125" y="60" width="150" height="32" rx="2" fill="#F2EFE8" stroke="#111111" stroke-width="0.6"/>
      <text x="131" y="71" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7" font-weight="800" fill="#E03C28">核心决策建议</text>
      ${lines(131, 76, 138, 2, 5.5, '#3A3834', 2.8)}
      <text x="125" y="106" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7.5" font-weight="700" fill="#111111">1. 背景与核心问题</text>
      ${lines(125, 111, 150, 5, 6, '#7A766E', 2.8)}
      <text x="125" y="152" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7.5" font-weight="700" fill="#111111">2. 备选方案与财务测算</text>
      ${lines(125, 157, 150, 5, 6, '#7A766E', 2.8)}
      <line x1="125" y1="196" x2="275" y2="196" stroke="#DCD8CE"/>
      <text x="125" y="207" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7" font-weight="700" fill="#111111">3. 风险与拍板事项</text>
      ${lines(125, 212, 150, 4, 6, '#7A766E', 2.8)}
    `,
    `${gRect(125, 36, 150, 20)}${gRect(125, 60, 150, 32)}${gRect(125, 98, 150, 138)}${gTag(128, 70, 'DECISION BOX')}`
  );

  RENDERERS['specimen-dp-brief-prd-onepager'] = () => a4Frame(
    `
      <rect x="121" y="19" width="158" height="22" rx="2" fill="#141518"/>
      <text x="127" y="32" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="8" font-weight="700" fill="#FFFFFF">PRD · 视觉组合器 v2</text>
      <rect x="236" y="24" width="38" height="11" rx="5" fill="#1F6E43"/>
      <text x="255" y="32" text-anchor="middle" font-family="ui-monospace,monospace" font-size="6" fill="#FFFFFF">APPROVED</text>
      <text x="121" y="54" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7" font-weight="800" fill="#111111">01 问题与目标</text>
      ${lines(121, 59, 98, 4, 5.5, '#7A766E', 2.6)}
      <text x="121" y="92" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7" font-weight="800" fill="#111111">02 核心方案</text>
      ${lines(121, 97, 98, 6, 5.5, '#7A766E', 2.6)}
      <rect x="121" y="138" width="98" height="44" rx="2" fill="#FCECE9" stroke="#E03C28" stroke-width="0.7"/>
      <text x="126" y="149" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="6.8" font-weight="800" fill="#8F1D11">明确不做 (NON-GOALS)</text>
      ${lines(126, 155, 88, 4, 5.5, '#8F1D11', 2.4)}
      <text x="121" y="196" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7" font-weight="800" fill="#111111">03 验收标准</text>
      ${lines(121, 201, 98, 5, 5.5, '#7A766E', 2.6)}
      <rect x="225" y="48" width="54" height="188" rx="2" fill="#F5F3EE" stroke="#DCD8CE"/>
      <text x="230" y="60" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#111111">METRICS</text>
      ${lines(230, 66, 44, 4, 6, '#7A766E', 2.5)}
      <text x="230" y="104" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#111111">OWNERS</text>
      ${lines(230, 110, 44, 4, 6, '#7A766E', 2.5)}
      <text x="230" y="148" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#111111">DATES</text>
      ${lines(230, 154, 44, 4, 6, '#7A766E', 2.5)}
    `,
    `${gRect(121, 48, 98, 188)}${gRect(225, 48, 54, 188)}${gTag(124, 58, '68% SPEC')}${gTag(226, 58, '32%')}`
  );

  RENDERERS['specimen-dp-brief-project-status'] = () => a4Frame(
    `
      <text x="121" y="27" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="9" font-weight="800" fill="#111111">WEEKLY STATUS · W50</text>
      ${[
        { l: '进度', c: '#1F6E43', x: 121 },
        { l: '范围', c: '#1F6E43', x: 161 },
        { l: '预算', c: '#D97706', x: 201 },
        { l: '风险', c: '#DC2626', x: 241 },
      ].map((r) => `
        <rect x="${r.x}" y="34" width="36" height="16" rx="3" fill="${r.c}"/>
        <text x="${r.x + 18}" y="45" text-anchor="middle" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7" font-weight="700" fill="#FFFFFF">${r.l}</text>
      `).join('')}
      <rect x="121" y="58" width="76" height="84" rx="2" fill="#F5F3EE" stroke="#DCD8CE"/>
      <text x="126" y="70" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7" font-weight="700" fill="#111111">本周已完成 (DONE)</text>
      ${lines(126, 77, 66, 8, 7, '#66625B', 2.6)}
      <rect x="202" y="58" width="76" height="84" rx="2" fill="#F5F3EE" stroke="#DCD8CE"/>
      <text x="207" y="70" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7" font-weight="700" fill="#111111">下周里程碑 (NEXT)</text>
      ${lines(207, 77, 66, 8, 7, '#66625B', 2.6)}
      <rect x="121" y="150" width="157" height="84" rx="2" fill="#FEF2F2" stroke="#DC2626" stroke-width="0.9"/>
      <text x="127" y="163" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7.5" font-weight="800" fill="#991B1B">阻塞与需升级事项 (BLOCKERS)</text>
      <line x1="127" y1="168" x2="272" y2="168" stroke="#F5B7B1"/>
      ${lines(127, 175, 145, 7, 7.5, '#991B1B', 2.6)}
    `,
    `${gRect(121, 34, 157, 16)}${gRect(121, 150, 157, 84)}${gTag(124, 45, 'RAG HEALTH BAR')}${gTag(124, 161, 'ESCALATION ZONE')}`
  );

  RENDERERS['specimen-dp-brief-product-datasheet'] = () => a4Frame(
    `
      <rect x="111" y="9" width="178" height="68" fill="#141518"/>
      <text x="122" y="28" font-family="ui-monospace,monospace" font-size="6.5" fill="#E03C28">DATASHEET · REV 2.4</text>
      <text x="122" y="44" font-family="Helvetica Neue,sans-serif" font-size="12" font-weight="800" fill="#FFFFFF">X-900 Sensor</text>
      ${lines(122, 51, 86, 3, 5.5, '#A6A39B', 2.4)}
      <rect x="220" y="21" width="58" height="44" rx="3" fill="#2A2C32" stroke="#4A4E58"/>
      <circle cx="249" cy="43" r="13" fill="none" stroke="#E03C28" stroke-width="1.5"/>
      <text x="121" y="92" font-family="ui-monospace,monospace" font-size="7" font-weight="700" fill="#111111">TECHNICAL SPECIFICATIONS</text>
      ${Array.from({ length: 12 }).map((_, i) => `
        <rect x="121" y="${98 + i * 11}" width="158" height="11" fill="${i % 2 === 0 ? '#F5F3EE' : '#FFFFFF'}"/>
        <rect x="125" y="${102 + i * 11}" width="54" height="3" fill="#66625B"/>
        <rect x="206" y="${102 + i * 11}" width="66" height="3" fill="#111111"/>
      `).join('')}
      <line x1="121" y1="234" x2="279" y2="234" stroke="#111111"/>
      <text x="121" y="243" font-family="ui-monospace,monospace" font-size="6" fill="#7A766E">CE · FCC · RoHS COMPLIANT</text>
    `,
    `${gRect(111, 9, 178, 68)}${gRect(121, 98, 158, 132)}${gTag(124, 70, '30% HERO')}${gTag(124, 108, '70% SPEC TABLE')}`
  );

  RENDERERS['specimen-dp-brief-cheatsheet-grid'] = () => a4Frame(
    `
      <rect x="117" y="15" width="166" height="14" rx="1" fill="#111111"/>
      <text x="122" y="24.5" font-family="ui-monospace,monospace" font-size="7" font-weight="700" fill="#FFFFFF">CLI &amp; SHORTCUT CHEAT SHEET</text>
      ${[0, 1, 2].map((col) => {
        const x = 117 + col * 56.5;
        return [0, 1, 2].map((row) => {
          const y = 34 + row * 68;
          const colors = ['#1E4E8C', '#1F6E43', '#B45309'];
          return `
            <rect x="${x}" y="${y}" width="53" height="63" rx="2" fill="#FAF8F4" stroke="#DCD8CE"/>
            <rect x="${x}" y="${y}" width="53" height="10" rx="1" fill="${colors[(col + row) % 3]}"/>
            ${Array.from({ length: 6 }).map((_, k) => `
              <rect x="${x + 3}" y="${y + 14 + k * 7.5}" width="16" height="4" rx="1" fill="#111111"/>
              <rect x="${x + 22}" y="${y + 14.5 + k * 7.5}" width="27" height="3" fill="#8A867E"/>
            `).join('')}
          `;
        }).join('');
      }).join('')}
    `,
    `${gRect(117, 34, 53, 200)}${gRect(173.5, 34, 53, 200)}${gRect(230, 34, 53, 200)}${gTag(122, 46, '3-COL DENSE')}`
  );

  RENDERERS['specimen-dp-brief-comparison-matrix'] = () => a4Frame(
    `
      <text x="121" y="27" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="9" font-weight="800" fill="#111111">方案选型评估矩阵</text>
      <rect x="210" y="34" width="34" height="168" fill="#E6F4EC"/>
      <rect x="210" y="34" width="34" height="12" fill="#1F6E43"/>
      <text x="227" y="42" text-anchor="middle" font-family="ui-monospace,monospace" font-size="5.5" font-weight="700" fill="#FFFFFF">BEST</text>
      <text x="124" y="54" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#66625B">CRITERIA</text>
      <text x="188" y="54" text-anchor="middle" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#66625B">OPT A</text>
      <text x="227" y="54" text-anchor="middle" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#1F6E43">OPT B</text>
      <text x="264" y="54" text-anchor="middle" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#66625B">OPT C</text>
      <line x1="121" y1="59" x2="279" y2="59" stroke="#111111"/>
      ${Array.from({ length: 8 }).map((_, i) => `
        <line x1="121" y1="${76 + i * 17}" x2="279" y2="${76 + i * 17}" stroke="#E5E1D8"/>
        <rect x="124" y="${66 + i * 17}" width="42" height="3.5" fill="#4A4945"/>
        <circle cx="188" cy="${68 + i * 17}" r="3.5" fill="${i % 2 === 0 ? '#9E9A90' : 'none'}" stroke="#9E9A90"/>
        <circle cx="227" cy="${68 + i * 17}" r="4" fill="#1F6E43"/>
        <circle cx="264" cy="${68 + i * 17}" r="3.5" fill="${i % 3 === 0 ? '#9E9A90' : 'none'}" stroke="#9E9A90"/>
      `).join('')}
      <rect x="121" y="210" width="158" height="26" rx="2" fill="#111111"/>
      <text x="127" y="222" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="6.8" font-weight="700" fill="#FFFFFF">推荐结论：选型 B 综合成本与扩展性最优</text>
      ${lines(127, 227, 130, 1, 5, '#A6A39B', 2.5)}
    `,
    `${gRect(210, 34, 34, 168)}${gTag(196, 46, 'RECOMMENDED COL')}`
  );

  // ==================== 03. LONG-FORM & RESEARCH REPORTS (6) ====================
  RENDERERS['specimen-dp-report-two-col-academic'] = () => a4Frame(
    `
      <text x="200" y="26" text-anchor="middle" font-family="Georgia,serif" font-size="9.5" font-weight="700" fill="#111111">Structured Layout Archetypes</text>
      <text x="200" y="36" text-anchor="middle" font-family="Georgia,serif" font-size="6.5" fill="#66625B">A. Author, B. Researcher · Institute of Design</text>
      <rect x="129" y="42" width="142" height="22" fill="#F7F5F0"/>
      ${lines(134, 47, 132, 3, 5, '#7A766E', 2)}
      <line x1="121" y1="70" x2="279" y2="70" stroke="#111111" stroke-width="0.6"/>
      <text x="121" y="81" font-family="Georgia,serif" font-size="7" font-weight="700" fill="#111111">I. INTRODUCTION</text>
      ${lines(121, 86, 74, 14, 5.2, '#66625B', 2.2)}
      <text x="121" y="168" font-family="Georgia,serif" font-size="7" font-weight="700" fill="#111111">II. METHODOLOGY</text>
      ${lines(121, 173, 74, 11, 5.2, '#66625B', 2.2)}
      <line x1="205" y1="80" x2="279" y2="80" stroke="#111111" stroke-width="1"/>
      <line x1="205" y1="89" x2="279" y2="89" stroke="#111111" stroke-width="0.5"/>
      ${lines(205, 93, 74, 5, 5.2, '#8A867E', 2.2)}
      <line x1="205" y1="121" x2="279" y2="121" stroke="#111111" stroke-width="1"/>
      <text x="205" y="134" font-family="Georgia,serif" font-size="7" font-weight="700" fill="#111111">III. RESULTS</text>
      ${lines(205, 139, 74, 17, 5.2, '#66625B', 2.2)}
    `,
    `${gRect(121, 74, 74, 160)}${gRect(205, 74, 74, 160)}${gTag(138, 86, '2-COL IEEE/ACM')}`
  );

  RENDERERS['specimen-dp-report-tufte-sidenote'] = () => webFrame(
    `
      <text x="64" y="48" font-family="Georgia,Songti SC,serif" font-size="14" font-weight="700" fill="#111111">视觉信息密度与认知带宽</text>
      <text x="64" y="60" font-family="Georgia,serif" font-style="italic" font-size="8" fill="#72706A">After Edward Tufte · Marginalia &amp; Sparklines</text>
      ${lines(64, 72, 168, 7, 7, '#3A3834', 3)}
      ${lines(64, 130, 168, 7, 7, '#3A3834', 3)}
      ${lines(64, 188, 168, 6, 7, '#3A3834', 3)}
      <text x="248" y="79" font-family="Georgia,serif" font-size="7" fill="#E03C28">1.</text>
      ${lines(256, 75, 84, 4, 5.5, '#8A867E', 2.2)}
      <polyline points="248,148 264,142 278,145 294,132 312,136 334,122" fill="none" stroke="#E03C28" stroke-width="1.4"/>
      <text x="248" y="160" font-family="ui-monospace,monospace" font-size="6.5" fill="#72706A">Fig 1. Margin sparkline</text>
      <text x="248" y="195" font-family="Georgia,serif" font-size="7" fill="#E03C28">2.</text>
      ${lines(256, 191, 84, 4, 5.5, '#8A867E', 2.2)}
    `,
    `${gRect(64, 68, 168, 164)}${gRect(246, 68, 96, 164)}${gTag(68, 79, '65% MAIN NARRATIVE')}${gTag(248, 79, '35% SIDENOTE')}`,
    '#FAF8F3',
    'TUFTE FLUID'
  );

  RENDERERS['specimen-dp-report-annual-editorial'] = () => a4Frame(
    `
      <text x="121" y="21" font-family="ui-monospace,monospace" font-size="6" fill="#7A766E">ANNUAL WHITEPAPER · CH 03</text>
      <text x="279" y="21" text-anchor="end" font-family="ui-monospace,monospace" font-size="6" fill="#7A766E">P. 14</text>
      <line x1="121" y1="25" x2="279" y2="25" stroke="#111111" stroke-width="1"/>
      <text x="121" y="44" font-family="Georgia,Songti SC,serif" font-size="13" font-weight="700" fill="#111111">结构化设计语言的回归</text>
      ${lines(121, 51, 154, 2, 5.5, '#4A4945', 3)}
      <rect x="121" y="68" width="16" height="18" fill="#E03C28"/>
      <text x="129" y="81" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#FFFFFF">在</text>
      ${lines(141, 70, 54, 3, 5.5, '#66625B', 2.5)}
      ${lines(121, 90, 74, 10, 5.8, '#66625B', 2.5)}
      <line x1="204" y1="70" x2="278" y2="70" stroke="#111111" stroke-width="1.2"/>
      <text x="204" y="84" font-family="Georgia,Songti SC,serif" font-style="italic" font-size="8.5" fill="#111111">“清晰度是高信任</text>
      <text x="204" y="96" font-family="Georgia,Songti SC,serif" font-style="italic" font-size="8.5" fill="#111111">报告的唯一捷径。”</text>
      <line x1="204" y1="104" x2="278" y2="104" stroke="#111111" stroke-width="1.2"/>
      ${lines(204, 113, 74, 7, 5.8, '#66625B', 2.5)}
      <rect x="121" y="162" width="158" height="66" rx="2" fill="#F2EFE8"/>
      <text x="131" y="184" font-family="ui-monospace,monospace" font-size="18" font-weight="800" fill="#E03C28">68%</text>
      ${lines(180, 174, 90, 4, 6, '#4A4945', 2.8)}
    `,
    `${gRect(121, 68, 74, 84)}${gRect(204, 68, 74, 84)}${gRect(121, 162, 158, 66)}${gTag(206, 78, 'PULL-QUOTE')}`
  );

  RENDERERS['specimen-dp-report-consulting-deckdoc'] = () => slideFrame(
    `
      <text x="30" y="40" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="10.5" font-weight="800" fill="#111111">供应链区域化重构使头部企业毛利提升 4.2pt（可独立自阅读报告页）</text>
      <line x1="30" y1="47" x2="370" y2="47" stroke="#111111" stroke-width="1.2"/>
      <rect x="30" y="54" width="140" height="154" fill="#FAF8F4" stroke="#E5E1D8"/>
      <text x="38" y="67" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="8" font-weight="800" fill="#111111">深度分析与核心论据</text>
      ${lines(38, 74, 124, 6, 5.5, '#55524C', 2.5)}
      <text x="38" y="116" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="8" font-weight="800" fill="#111111">关键驱动因子拆解</text>
      ${lines(38, 123, 124, 6, 5.5, '#55524C', 2.5)}
      <text x="38" y="165" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="8" font-weight="800" fill="#E03C28">执行建议</text>
      ${lines(38, 172, 124, 4, 5.5, '#55524C', 2.5)}
      <rect x="178" y="54" width="192" height="154" fill="#FFFFFF" stroke="#DCD8CE"/>
      <text x="188" y="68" font-family="ui-monospace,monospace" font-size="7.5" font-weight="700" fill="#111111">EXHIBIT 4: MARGIN BRIDGE (%)</text>
      <rect x="194" y="138" width="26" height="46" fill="#111111"/>
      <rect x="230" y="116" width="26" height="22" fill="#1F6E43"/>
      <rect x="266" y="96" width="26" height="20" fill="#1F6E43"/>
      <rect x="302" y="106" width="26" height="10" fill="#E03C28"/>
      <rect x="338" y="106" width="22" height="78" fill="#1E4E8C"/>
      <line x1="188" y1="184" x2="362" y2="184" stroke="#8A867E"/>
      <text x="30" y="220" font-family="ui-monospace,monospace" font-size="7" fill="#8A867E">SLIDEDOC FORMAT · STANDALONE SILENT READING</text>
    `,
    `${gRect(30, 54, 140, 154)}${gRect(178, 54, 192, 154)}${gTag(34, 66, '42% PROSE')}${gTag(182, 66, '58% EXHIBIT')}`
  );

  RENDERERS['specimen-dp-report-api-handbook'] = () => webFrame(
    `
      <rect x="40" y="26" width="64" height="222" fill="#F5F3EE"/>
      <line x1="104" y1="26" x2="104" y2="248" stroke="#DCD8CE"/>
      <text x="48" y="42" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#111111">DOCS NAV</text>
      ${lines(48, 49, 46, 8, 8, '#8A867E', 3)}
      <rect x="46" y="71" width="50" height="9" rx="2" fill="#FCECE9"/>
      <text x="116" y="45" font-family="Helvetica Neue,sans-serif" font-size="11" font-weight="800" fill="#111111">POST /v2/layouts</text>
      ${lines(116, 53, 176, 3, 6, '#66625B', 2.8)}
      <rect x="116" y="76" width="176" height="24" rx="2" fill="#E8F0FA" stroke="#1E4E8C" stroke-width="0.7"/>
      ${lines(123, 83, 156, 2, 6, '#1E4E8C', 2.5)}
      <rect x="116" y="108" width="176" height="58" rx="3" fill="#141518"/>
      <text x="124" y="122" font-family="ui-monospace,monospace" font-size="7" fill="#38BDF8">curl -X POST /v2/layouts</text>
      <text x="124" y="134" font-family="ui-monospace,monospace" font-size="7" fill="#A7F3D0">  -d '{"archetype":"tufte"}'</text>
      <text x="124" y="148" font-family="ui-monospace,monospace" font-size="7" fill="#FDE68A"># 200 OK · 14ms</text>
      <text x="116" y="180" font-family="ui-monospace,monospace" font-size="7" font-weight="700" fill="#111111">PARAMETERS</text>
      ${lines(116, 186, 176, 6, 7.5, '#7A766E', 2.8)}
      <line x1="304" y1="26" x2="304" y2="248" stroke="#ECE9E1"/>
      <text x="311" y="42" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#7A766E">ON PAGE</text>
      ${lines(311, 49, 40, 5, 7.5, '#B5B0A6', 2.5)}
    `,
    `${gRect(40, 26, 64, 222)}${gRect(108, 26, 192, 222)}${gRect(304, 26, 56, 222)}${gTag(42, 38, '20%')}${gTag(112, 38, '62% CONTENT')}${gTag(306, 38, '18%')}`,
    '#FFFFFF',
    '3-COL DOCS'
  );

  RENDERERS['specimen-dp-report-case-study'] = () => a4Frame(
    `
      <rect x="111" y="9" width="178" height="44" fill="#141518"/>
      <text x="121" y="25" font-family="ui-monospace,monospace" font-size="6.5" fill="#E03C28">CASE STUDY · ENTERPRISE</text>
      <text x="121" y="40" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">重构 400 人团队知识交付体系</text>
      ${[
        { v: '+52%', l: '交付效率', x: 121 },
        { v: '-68%', l: '排版返工', x: 175 },
        { v: '3 Weeks', l: '上线周期', x: 229 },
      ].map((m) => `
        <rect x="${m.x}" y="58" width="50" height="28" rx="2" fill="#F5F3EE" stroke="#DCD8CE"/>
        <text x="${m.x + 25}" y="72" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" font-weight="800" fill="#E03C28">${m.v}</text>
        <text x="${m.x + 25}" y="82" text-anchor="middle" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="6" fill="#66625B">${m.l}</text>
      `).join('')}
      <text x="121" y="102" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7.5" font-weight="800" fill="#111111">01 挑战 (CHALLENGE)</text>
      ${lines(121, 107, 98, 4, 5.5, '#66625B', 2.5)}
      <text x="121" y="140" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7.5" font-weight="800" fill="#111111">02 方案 (SOLUTION)</text>
      ${lines(121, 145, 98, 5, 5.5, '#66625B', 2.5)}
      <text x="121" y="184" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7.5" font-weight="800" fill="#111111">03 量化成果 (IMPACT)</text>
      ${lines(121, 189, 98, 5, 5.5, '#66625B', 2.5)}
      <rect x="225" y="94" width="54" height="142" rx="2" fill="#FAF8F4" stroke="#DCD8CE"/>
      <text x="230" y="108" font-family="Georgia,serif" font-size="14" fill="#E03C28">“</text>
      ${lines(230, 112, 44, 6, 5.5, '#4A4945', 2.4)}
      <line x1="230" y1="154" x2="274" y2="154" stroke="#DCD8CE"/>
      <text x="230" y="166" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#111111">PROFILE</text>
      ${lines(230, 172, 44, 5, 6, '#8A867E', 2.4)}
    `,
    `${gRect(121, 58, 158, 28)}${gRect(121, 94, 98, 142)}${gRect(225, 94, 54, 142)}${gTag(124, 69, '3-KPI TOP STRIP')}`
  );

  // ==================== 04. RESUMES & PORTFOLIOS (5) ====================
  RENDERERS['specimen-dp-profile-ats-single'] = () => a4Frame(
    `
      <text x="200" y="25" text-anchor="middle" font-family="Helvetica Neue,sans-serif" font-size="11.5" font-weight="800" fill="#111111">LIN CHEN</text>
      <text x="200" y="34" text-anchor="middle" font-family="ui-monospace,monospace" font-size="5.8" fill="#66625B">lin@example.com · github.com/linchen · Shanghai</text>
      <text x="122" y="48" font-family="ui-monospace,monospace" font-size="6.8" font-weight="700" fill="#111111">EXPERIENCE</text>
      <line x1="122" y1="51" x2="278" y2="51" stroke="#111111" stroke-width="1"/>
      <text x="122" y="61" font-family="Helvetica Neue,sans-serif" font-size="7" font-weight="700" fill="#111111">Staff Product Designer · Alpha Tech</text>
      <text x="278" y="61" text-anchor="end" font-family="ui-monospace,monospace" font-size="6" fill="#66625B">2023–Present</text>
      ${lines(126, 66, 150, 4, 5.5, '#66625B', 2.4)}
      <text x="122" y="96" font-family="Helvetica Neue,sans-serif" font-size="7" font-weight="700" fill="#111111">Senior UX Architect · Beta Labs</text>
      <text x="278" y="96" text-anchor="end" font-family="ui-monospace,monospace" font-size="6" fill="#66625B">2020–2023</text>
      ${lines(126, 101, 150, 4, 5.5, '#66625B', 2.4)}
      <text x="122" y="134" font-family="ui-monospace,monospace" font-size="6.8" font-weight="700" fill="#111111">SELECTED PROJECTS</text>
      <line x1="122" y1="137" x2="278" y2="137" stroke="#111111" stroke-width="1"/>
      ${lines(126, 143, 150, 5, 5.5, '#66625B', 2.4)}
      <text x="122" y="182" font-family="ui-monospace,monospace" font-size="6.8" font-weight="700" fill="#111111">EDUCATION &amp; SKILLS</text>
      <line x1="122" y1="185" x2="278" y2="185" stroke="#111111" stroke-width="1"/>
      ${lines(122, 192, 154, 6, 6, '#66625B', 2.5)}
    `,
    `${gRect(122, 42, 156, 194)}${gTag(126, 54, 'STRICT 1-COL ATS LINEAR')}`
  );

  RENDERERS['specimen-dp-profile-two-col-modern'] = () => a4Frame(
    `
      <rect x="111" y="9" width="54" height="240" fill="#F2EFE8"/>
      <circle cx="138" cy="34" r="14" fill="#111111"/>
      <text x="138" y="58" text-anchor="middle" font-family="Helvetica Neue,sans-serif" font-size="8" font-weight="800" fill="#111111">LIN CHEN</text>
      <text x="118" y="76" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#E03C28">CONTACT</text>
      ${lines(118, 82, 40, 3, 5.5, '#7A766E', 2.2)}
      <text x="118" y="112" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#E03C28">SKILLS</text>
      ${lines(118, 118, 40, 6, 6, '#4A4945', 3)}
      <text x="118" y="168" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#E03C28">EDUCATION</text>
      ${lines(118, 174, 40, 4, 5.5, '#7A766E', 2.2)}
      <text x="174" y="28" font-family="ui-monospace,monospace" font-size="6.8" font-weight="700" fill="#E03C28">PROFILE</text>
      ${lines(174, 34, 104, 3, 5.5, '#55524C', 2.5)}
      <text x="174" y="64" font-family="ui-monospace,monospace" font-size="6.8" font-weight="700" fill="#E03C28">EXPERIENCE</text>
      <line x1="174" y1="68" x2="278" y2="68" stroke="#DCD8CE"/>
      ${lines(174, 75, 104, 6, 6, '#55524C', 2.6)}
      ${lines(174, 122, 104, 6, 6, '#55524C', 2.6)}
      ${lines(174, 169, 104, 6, 6, '#55524C', 2.6)}
    `,
    `${gRect(111, 9, 54, 240)}${gRect(172, 16, 108, 224)}${gTag(114, 21, '30%')}${gTag(176, 28, '70% MAIN')}`
  );

  RENDERERS['specimen-dp-profile-academic-cv'] = () => a4Frame(
    `
      <text x="122" y="26" font-family="Georgia,serif" font-size="11" font-weight="700" fill="#111111">Dr. Lin Chen, Ph.D.</text>
      <text x="122" y="35" font-family="Georgia,serif" font-size="6.2" fill="#66625B">Curriculum Vitae · Department of Computer Science</text>
      <line x1="122" y1="40" x2="278" y2="40" stroke="#111111" stroke-width="1"/>
      ${[
        { sec: 'EDUCATION', y: 52, yrs: ['2018–2022', '2014–2018'] },
        { sec: 'PUBLICATIONS', y: 98, yrs: ['2026', '2025', '2024'] },
        { sec: 'GRANTS &amp; TEACHING', y: 168, yrs: ['2025', '2023'] },
      ].map((s) => `
        <text x="122" y="${s.y}" font-family="Georgia,serif" font-size="7" font-weight="700" fill="#111111">${s.sec}</text>
        ${s.yrs.map((yr, i) => `
          <text x="150" y="${s.y + 12 + i * 18}" text-anchor="end" font-family="ui-monospace,monospace" font-size="5.8" fill="#7A766E">${yr}</text>
          ${lines(156, s.y + 7 + i * 18, 120, 2, 5.5, '#55524C', 2.4)}
        `).join('')}
      `).join('')}
    `,
    `${gRect(121, 44, 31, 194)}${gRect(155, 44, 124, 194)}${gTag(122, 54, '18%')}${gTag(158, 54, '82% HANGING CV')}`
  );

  RENDERERS['specimen-dp-profile-visual-portfolio'] = () => slideFrame(
    `
      <text x="30" y="44" font-family="ui-monospace,monospace" font-size="10" font-weight="800" fill="#E03C28">01 / 06</text>
      <text x="30" y="68" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="14" font-weight="800" fill="#111111">Swiss Audio</text>
      <text x="30" y="84" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="14" font-weight="800" fill="#111111">Brand System</text>
      <line x1="30" y1="96" x2="122" y2="96" stroke="#DCD8CE"/>
      <text x="30" y="109" font-family="ui-monospace,monospace" font-size="7" fill="#7A766E">ROLE: Lead Designer</text>
      <text x="30" y="120" font-family="ui-monospace,monospace" font-size="7" fill="#7A766E">YEAR: 2026</text>
      <text x="30" y="131" font-family="ui-monospace,monospace" font-size="7" fill="#7A766E">IMPACT: +44% Recall</text>
      ${lines(30, 146, 94, 6, 7, '#66625B', 2.8)}
      <rect x="136" y="34" width="234" height="122" rx="3" fill="#141518"/>
      <circle cx="253" cy="95" r="34" fill="#E03C28"/>
      <rect x="236" y="78" width="34" height="34" fill="#FFFFFF" opacity="0.9"/>
      <rect x="136" y="162" width="114" height="52" rx="3" fill="#ECE9E1"/>
      <rect x="256" y="162" width="114" height="52" rx="3" fill="#DCD8CE"/>
    `,
    `${gRect(30, 34, 96, 180)}${gRect(136, 34, 234, 180)}${gTag(32, 46, '30% NOTE')}${gTag(140, 46, '70% VISUAL SHOWCASE')}`
  );

  RENDERERS['specimen-dp-profile-media-kit'] = () => a4Frame(
    `
      <rect x="111" y="9" width="178" height="56" fill="#FAF8F4"/>
      <circle cx="136" cy="37" r="16" fill="#141518"/>
      <text x="160" y="32" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="10.5" font-weight="800" fill="#111111">LINTHESIS STUDIO</text>
      ${lines(160, 38, 114, 2, 5.5, '#66625B', 2.5)}
      ${['85K 订阅', '54% 打开', '72% 决策者', '1.2M 月曝光'].map((m, i) => `
        <rect x="${118 + i * 41.5}" y="72" width="38" height="28" rx="2" fill="#141518"/>
        <text x="${137 + i * 41.5}" y="89" text-anchor="middle" font-family="ui-monospace,monospace" font-size="6.2" font-weight="700" fill="#FFFFFF">${m}</text>
      `).join('')}
      <rect x="118" y="108" width="78" height="128" rx="2" fill="#F5F3EE" stroke="#DCD8CE"/>
      <text x="124" y="121" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7" font-weight="800" fill="#111111">合作品牌背书</text>
      ${lines(124, 128, 66, 10, 8, '#7A766E', 3)}
      <rect x="202" y="108" width="80" height="128" rx="2" fill="#FFFFFF" stroke="#E03C28"/>
      <text x="208" y="121" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7" font-weight="800" fill="#E03C28">合作方案与报价</text>
      ${lines(208, 128, 68, 8, 8, '#4A4945', 3)}
      <rect x="208" y="210" width="68" height="18" rx="2" fill="#E03C28"/>
      <text x="242" y="221.5" text-anchor="middle" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#FFFFFF">CONTACT CTA</text>
    `,
    `${gRect(118, 72, 164, 28)}${gRect(118, 108, 78, 128)}${gRect(202, 108, 80, 128)}${gTag(120, 82, '4-KPI REACH BAR')}`
  );

  // ==================== 05. NEWSLETTERS & COLLATERAL (6) ====================
  RENDERERS['specimen-dp-news-editorial-digest'] = () => webFrame(
    `
      <rect x="96" y="34" width="208" height="206" fill="#FFFFFF" stroke="#E5E1D8"/>
      <text x="200" y="50" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="700" fill="#111111">THE WEEKLY SIGNAL</text>
      <text x="200" y="59" text-anchor="middle" font-family="ui-monospace,monospace" font-size="6" fill="#8A867E">ISSUE #48 · DEC 18, 2026</text>
      <line x1="108" y1="64" x2="292" y2="64" stroke="#111111" stroke-width="1.2"/>
      <rect x="108" y="72" width="184" height="54" rx="2" fill="#ECE9E1"/>
      <circle cx="200" cy="99" r="14" fill="#E03C28"/>
      <text x="108" y="140" font-family="Georgia,Songti SC,serif" font-size="9.5" font-weight="700" fill="#111111">为什么结构化图鉴正在取代收藏夹</text>
      ${lines(108, 146, 184, 4, 6, '#55524C', 2.6)}
      <line x1="108" y1="176" x2="292" y2="176" stroke="#DCD8CE"/>
      <text x="108" y="187" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#E03C28">QUICK SIGNALS</text>
      ${lines(108, 193, 184, 5, 7, '#7A766E', 2.5)}
    `,
    `${gRect(96, 34, 208, 206)}${gTag(100, 45, '640PX SAFE EMAIL COL')}`,
    '#F5F3EE',
    '640PX EMAIL'
  );

  RENDERERS['specimen-dp-news-curated-links'] = () => webFrame(
    `
      <rect x="96" y="34" width="208" height="206" fill="#FFFFFF" stroke="#E5E1D8"/>
      <text x="108" y="49" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="9" font-weight="800" fill="#111111">AI 工程周刊 · #112</text>
      <text x="292" y="49" text-anchor="end" font-family="ui-monospace,monospace" font-size="6.5" fill="#7A766E">3 MIN READ</text>
      <line x1="108" y1="54" x2="292" y2="54" stroke="#111111"/>
      ${[0, 1, 2, 3, 4].map((i) => {
        const y = 62 + i * 35;
        const tags = ['TOOL', 'PAPER', 'DESIGN', 'DATA', 'CODE'];
        return `
          <rect x="108" y="${y}" width="32" height="10" rx="2" fill="${i === 0 ? '#FCECE9' : '#F2EFE8'}"/>
          <text x="124" y="${y + 7.2}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="5.8" font-weight="700" fill="${i === 0 ? '#E03C28' : '#4A4945'}">${tags[i]}</text>
          <rect x="145" y="${y + 2}" width="132" height="4.5" rx="1" fill="#111111"/>
          ${lines(108, y + 14, 182, 2, 5.5, '#7A766E', 2.4)}
          <line x1="108" y1="${y + 30}" x2="292" y2="${y + 30}" stroke="#F0EDE6"/>
        `;
      }).join('')}
    `,
    `${gRect(96, 34, 208, 206)}${gTag(100, 45, 'TAG + TITLE + TAKEAWAY')}`,
    '#F5F3EE',
    'CURATED DIGEST'
  );

  RENDERERS['specimen-dp-news-mobile-longcard'] = () => svgWrap(`
    <rect x="139" y="12" width="126" height="238" rx="14" fill="rgba(17,17,17,0.1)"/>
    <rect x="135" y="8" width="128" height="242" rx="12" fill="#F5F3EE" stroke="#111111" stroke-width="1.6"/>
    <rect x="178" y="14" width="42" height="4" rx="2" fill="#111111"/>
    <rect x="143" y="24" width="112" height="38" rx="6" fill="#141518"/>
    <text x="151" y="40" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="9" font-weight="800" fill="#FFFFFF">5 条版式黄金法则</text>
    <text x="151" y="53" font-family="ui-monospace,monospace" font-size="6.2" fill="#E03C28">SWIPE / SAVE CARD</text>
    ${[0, 1, 2].map((i) => {
      const y = 68 + i * 52;
      return `
        <rect x="143" y="${y}" width="112" height="46" rx="6" fill="#FFFFFF" stroke="#DCD8CE"/>
        <text x="150" y="${y + 15}" font-family="ui-monospace,monospace" font-size="10" font-weight="800" fill="#E03C28">0${i + 1}</text>
        <rect x="168" y="${y + 9}" width="76" height="5" rx="1" fill="#111111"/>
        ${lines(150, y + 22, 98, 3, 6, '#66625B', 2.8)}
      `;
    }).join('')}
    <text x="199" y="238" text-anchor="middle" font-family="ui-monospace,monospace" font-size="6" fill="#7A766E">@LINTHESIS · 长图保存</text>
    <g class="dp-grid-overlay">${gRect(143, 24, 112, 200)}${gTag(146, 36, '390PX MOBILE')}</g>
    <text x="386" y="248" text-anchor="end" font-family="ui-monospace,monospace" font-size="8" fill="#7A766E">MOBILE 9:16+</text>
  `);

  RENDERERS['specimen-dp-news-changelog-release'] = () => webFrame(
    `
      <rect x="52" y="38" width="56" height="16" rx="8" fill="#111111"/>
      <text x="80" y="48.5" text-anchor="middle" font-family="ui-monospace,monospace" font-size="7" font-weight="700" fill="#FFFFFF">v2.0.0</text>
      <text x="54" y="66" font-family="ui-monospace,monospace" font-size="6.5" fill="#7A766E">2026-12-18</text>
      <line x1="118" y1="36" x2="118" y2="236" stroke="#DCD8CE"/>
      <text x="130" y="48" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="10.5" font-weight="800" fill="#111111">视觉美学 V2 与跨维组合器上线</text>
      <rect x="130" y="56" width="214" height="56" rx="3" fill="#F2EFE8" stroke="#DCD8CE"/>
      <rect x="142" y="68" width="76" height="32" rx="2" fill="#141518"/>
      <rect x="226" y="68" width="106" height="32" rx="2" fill="#FFFFFF" stroke="#DCD8CE"/>
      ${[
        { b: 'NEW', c: '#1F6E43', bg: '#E6F4EC', y: 124 },
        { b: 'NEW', c: '#1F6E43', bg: '#E6F4EC', y: 146 },
        { b: 'IMPROVED', c: '#1E4E8C', bg: '#E8F0FA', y: 168 },
        { b: 'FIXED', c: '#9A4D00', bg: '#FFF4E5', y: 190 },
      ].map((r) => `
        <rect x="130" y="${r.y}" width="44" height="12" rx="2" fill="${r.bg}"/>
        <text x="152" y="${r.y + 8.5}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="5.8" font-weight="700" fill="${r.c}">${r.b}</text>
        ${lines(180, r.y + 2, 162, 2, 5.5, '#55524C', 2.6)}
      `).join('')}
    `,
    `${gRect(48, 36, 66, 200)}${gRect(126, 36, 222, 200)}${gTag(50, 48, '22% VER')}${gTag(130, 48, '78% SEMANTIC NOTES')}`,
    '#FFFFFF',
    'CHANGELOG'
  );

  RENDERERS['specimen-dp-news-event-agenda'] = () => a4Frame(
    `
      <rect x="111" y="9" width="178" height="38" fill="#141518"/>
      <text x="121" y="25" font-family="ui-monospace,monospace" font-size="6.5" fill="#E03C28">SUMMIT AGENDA · DEC 2026</text>
      <text x="121" y="38" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="10" font-weight="700" fill="#FFFFFF">AI 时代人机协同设计峰会</text>
      ${[
        { t: '09:00', s: '签到与主旨开场', b: false },
        { t: '09:30', s: '主题演讲：领域图鉴方法论', b: false },
        { t: '10:30', s: '茶歇交流 · Coffee Break', b: true },
        { t: '11:00', s: '圆桌：视觉与版式生产闭环', b: false },
        { t: '12:15', s: '午间简餐 · Networking', b: true },
        { t: '14:00', s: '工作坊：实战 Prompt 编排', b: false },
        { t: '15:30', s: '案例拆解与 Q&A 收束', b: false },
      ].map((r, i) => {
        const y = 56 + i * 25;
        return `
          <rect x="118" y="${y}" width="164" height="22" rx="2" fill="${r.b ? '#F2EFE8' : '#FFFFFF'}" stroke="${r.b ? 'none' : '#ECE9E1'}"/>
          <text x="123" y="${y + 13}" font-family="ui-monospace,monospace" font-size="6.8" font-weight="700" fill="${r.b ? '#7A766E' : '#E03C28'}">${r.t}</text>
          <text x="154" y="${y + 13}" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7" font-weight="${r.b ? '500' : '700'}" fill="${r.b ? '#66625B' : '#111111'}">${r.s}</text>
        `;
      }).join('')}
    `,
    `${gRect(118, 56, 33, 174)}${gRect(153, 56, 129, 174)}${gTag(120, 68, '22% 24H')}${gTag(156, 68, 'SESSION + BREAK BANDS')}`
  );

  RENDERERS['specimen-dp-news-sop-checklist'] = () => a4Frame(
    `
      <rect x="118" y="16" width="164" height="28" rx="2" fill="#F5F3EE" stroke="#111111" stroke-width="0.8"/>
      <text x="124" y="27" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#111111">SOP-014 · RELEASE CHECKLIST</text>
      <text x="124" y="37" font-family="ui-monospace,monospace" font-size="5.8" fill="#66625B">OWNER: Release Eng · EST: 15m · v1.4</text>
      <text x="118" y="58" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7.5" font-weight="800" fill="#111111">PHASE 1 · 发布前校验</text>
      ${[0, 1, 2].map((i) => `
        <rect x="118" y="${64 + i * 16}" width="9" height="9" rx="1.5" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
        ${lines(132, 65 + i * 16, 148, 2, 4.5, '#55524C', 2.4)}
      `).join('')}
      <rect x="118" y="116" width="164" height="32" rx="2" fill="#FEF2F2" stroke="#DC2626" stroke-width="1"/>
      <text x="124" y="128" font-family="ui-monospace,monospace" font-size="6.5" font-weight="800" fill="#991B1B">! CRITICAL GATE CHECK</text>
      ${lines(124, 134, 152, 2, 5, '#991B1B', 2.4)}
      <text x="118" y="164" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7.5" font-weight="800" fill="#111111">PHASE 2 · 上线与回滚确认</text>
      ${[0, 1, 2, 3].map((i) => `
        <rect x="118" y="${170 + i * 16}" width="9" height="9" rx="1.5" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
        ${lines(132, 171 + i * 16, 148, 2, 4.5, '#55524C', 2.4)}
      `).join('')}
    `,
    `${gRect(118, 16, 164, 28)}${gRect(118, 116, 164, 32)}${gTag(122, 126, 'IRREVERSIBLE GATE')}`
  );

  window.DPSpecimens = {
    render(assetRef) {
      const fn = RENDERERS[assetRef];
      if (!fn) {
        return `<div class="empty-state" style="padding:18px;font-size:12px;">Missing layout specimen: ${assetRef}</div>`;
      }
      return fn();
    },
    has(assetRef) {
      return Boolean(RENDERERS[assetRef]);
    },
    listRefs() {
      return Object.keys(RENDERERS);
    },
  };
})();

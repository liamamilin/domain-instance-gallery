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

  // ==================== V2 ADDITIONS (+14) ====================
  function landscapePrintFrame(inner, overlay = '', bg = '#FFFFFF', label = 'LANDSCAPE PRINT') {
    return svgWrap(`
      <rect x="24" y="23" width="356" height="209" rx="3" fill="rgba(17,17,17,0.09)"/>
      <rect x="20" y="19" width="360" height="211" rx="2" fill="${bg}" stroke="#D5D0C5" stroke-width="1"/>
      <g>${inner}</g>
      <g class="dp-grid-overlay">${overlay}</g>
      <text x="382" y="248" text-anchor="end" font-family="ui-monospace,monospace" font-size="8" fill="#7A766E">${label}</text>
    `);
  }

  // --- Slides (+4) ---
  RENDERERS['specimen-dp-slide-agenda-toc'] = () => slideFrame(
    `
      <rect x="30" y="34" width="106" height="178" rx="3" fill="#141518"/>
      <text x="42" y="60" font-family="ui-monospace,monospace" font-size="8" fill="#E03C28" letter-spacing="1.2">AGENDA</text>
      <text x="42" y="84" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">汇报议程</text>
      ${lines(42, 96, 82, 3, 6.5, '#A6A39B', 2.6)}
      <rect x="42" y="182" width="66" height="16" rx="8" fill="#2A2C32"/>
      <text x="75" y="192.5" text-anchor="middle" font-family="ui-monospace,monospace" font-size="7" fill="#FFFFFF">TOTAL 35 MIN</text>
      ${[
        { n: '01', t: '核心结论与业务现状', m: '05m', active: true },
        { n: '02', t: '产品方案与技术架构', m: '10m', active: false },
        { n: '03', t: '增长实验与财务测算', m: '10m', active: false },
        { n: '04', t: '季度路线图与资源申请', m: '10m', active: false },
      ].map((r, i) => {
        const y = 42 + i * 42;
        return `
          <rect x="148" y="${y}" width="218" height="34" rx="3" fill="${r.active ? '#FCECE9' : '#FAF8F4'}" stroke="${r.active ? '#E03C28' : '#E5E1D8'}"/>
          <text x="158" y="${y + 21}" font-family="ui-monospace,monospace" font-size="13" font-weight="800" fill="${r.active ? '#E03C28' : '#7A766E'}">${r.n}</text>
          <text x="184" y="${y + 15}" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="9.5" font-weight="700" fill="#111111">${r.t}</text>
          ${lines(184, y + 21, 126, 1, 5, '#8A867E', 2.4)}
          <text x="356" y="${y + 20}" text-anchor="end" font-family="ui-monospace,monospace" font-size="7.5" fill="#66625B">${r.m}</text>
        `;
      }).join('')}
    `,
    `${gRect(30, 34, 106, 178)}${gRect(148, 34, 218, 178)}${gTag(34, 46, '32% INTRO')}${gTag(152, 46, '68% INDEXED AGENDA')}`
  );

  RENDERERS['specimen-dp-slide-layered-architecture'] = () => slideFrame(
    `
      <text x="30" y="40" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="11.5" font-weight="800" fill="#111111">四层解耦平台架构：通过标准协议实现引擎与场景独立演进</text>
      ${[
        { name: '体验层', fill: '#FCECE9', stroke: '#E03C28', labelBg: '#E03C28', pills: ['Web Portal', 'CLI', 'Studio'] },
        { name: '编排层', fill: '#F5F3EE', stroke: '#DCD8CE', labelBg: '#2E2D2A', pills: ['Router', 'Composer', 'Validator'] },
        { name: '引擎层', fill: '#EFECE5', stroke: '#D2CDC2', labelBg: '#4A4945', pills: ['SVG Core', 'Prompt Kit', 'Diff Engine'] },
        { name: '数据层', fill: '#E8E4DA', stroke: '#C8C3B8', labelBg: '#141518', pills: ['Contract JSON', 'Manifest', 'Bundles'] },
      ].map((layer, idx) => {
        const y = 52 + idx * 41;
        return `
          <rect x="30" y="${y}" width="286" height="35" rx="3" fill="${layer.fill}" stroke="${layer.stroke}"/>
          <rect x="30" y="${y}" width="58" height="35" rx="3" fill="${layer.labelBg}"/>
          <text x="59" y="${y + 20.5}" text-anchor="middle" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">${layer.name}</text>
          ${layer.pills.map((p, pi) => `
            <rect x="${96 + pi * 72}" y="${y + 8}" width="66" height="19" rx="3" fill="#FFFFFF" stroke="#DCD8CE"/>
            <text x="${129 + pi * 72}" y="${y + 20}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="7" font-weight="600" fill="#111111">${p}</text>
          `).join('')}
        `;
      }).join('')}
      <rect x="324" y="52" width="44" height="158" rx="3" fill="#141518"/>
      <text x="346" y="114" text-anchor="middle" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">安全</text>
      <text x="346" y="130" text-anchor="middle" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="8.5" font-weight="700" fill="#E03C28">治理</text>
      <text x="346" y="146" text-anchor="middle" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">观测</text>
    `,
    `${gRect(30, 52, 286, 158)}${gRect(324, 52, 44, 158)}${gTag(34, 64, '4 HORIZONTAL BANDS')}${gTag(310, 64, 'PILLAR')}`
  );

  RENDERERS['specimen-dp-slide-device-mockup'] = () => slideFrame(
    `
      <text x="30" y="41" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="11.5" font-weight="800" fill="#111111">交互演示：3 步完成从风格筛选到一键 AI 调用</text>
      <rect x="30" y="52" width="194" height="158" rx="5" fill="#141518"/>
      <rect x="36" y="58" width="182" height="10" rx="2" fill="#2A2C32"/>
      <circle cx="43" cy="63" r="2" fill="#E06C5A"/><circle cx="50" cy="63" r="2" fill="#E6B84C"/><circle cx="57" cy="63" r="2" fill="#52B778"/>
      <rect x="36" y="72" width="182" height="132" rx="2" fill="#FAF8F4"/>
      <rect x="42" y="78" width="44" height="120" rx="2" fill="#ECE9E1"/>
      <rect x="92" y="78" width="120" height="56" rx="2" fill="#FFFFFF" stroke="#DCD8CE"/>
      <rect x="92" y="140" width="120" height="58" rx="2" fill="#141518"/>
      <circle cx="64" cy="96" r="8" fill="#E03C28"/><text x="64" y="99" text-anchor="middle" font-family="ui-monospace,monospace" font-size="8" font-weight="800" fill="#FFFFFF">1</text>
      <circle cx="152" cy="106" r="8" fill="#E03C28"/><text x="152" y="109" text-anchor="middle" font-family="ui-monospace,monospace" font-size="8" font-weight="800" fill="#FFFFFF">2</text>
      <circle cx="152" cy="168" r="8" fill="#E03C28"/><text x="152" y="171" text-anchor="middle" font-family="ui-monospace,monospace" font-size="8" font-weight="800" fill="#FFFFFF">3</text>
      ${[
        { n: '1', t: '多维切面即时筛', y: 56 },
        { n: '2', t: '控制变量并列辨别', y: 110 },
        { n: '3', t: '结构化 Prompt 复制', y: 164 },
      ].map((c) => `
        <rect x="236" y="${c.y}" width="132" height="44" rx="3" fill="#FAF8F4" stroke="#DCD8CE"/>
        <circle cx="250" cy="${c.y + 14}" r="7" fill="#E03C28"/>
        <text x="250" y="${c.y + 17}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="7.5" font-weight="800" fill="#FFFFFF">${c.n}</text>
        <text x="262" y="${c.y + 17}" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="9" font-weight="700" fill="#111111">${c.t}</text>
        ${lines(244, c.y + 26, 114, 2, 5.5, '#7A766E', 2.4)}
      `).join('')}
    `,
    `${gRect(30, 52, 194, 158)}${gRect(236, 52, 132, 158)}${gTag(34, 64, '58% DEVICE MOCKUP')}${gTag(240, 64, '42% 3 CALLOUTS')}`
  );

  RENDERERS['specimen-dp-slide-team-grid'] = () => slideFrame(
    `
      <text x="30" y="42" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="11.5" font-weight="800" fill="#111111">核心创始团队：深耕设计系统与 AI 工程落地 10+ 年</text>
      ${[
        { n: 'Lin Chen', r: 'Founder · CEO', b: 'Ex-Design Lead' },
        { n: 'Mei Wu', r: 'Co-Founder · CTO', b: 'Ex-Staff Eng' },
        { n: 'Ken Zhou', r: 'Head of Research', b: 'Ph.D. HCI' },
        { n: 'Sora Lin', r: 'Product Lead', b: 'Ex-PM Systems' },
      ].map((m, i) => {
        const x = 30 + i * 86;
        return `
          <rect x="${x}" y="54" width="78" height="132" rx="4" fill="#FAF8F4" stroke="#DCD8CE"/>
          <rect x="${x + 11}" y="62" width="56" height="50" rx="3" fill="#2A2C32"/>
          <circle cx="${x + 39}" cy="81" r="10" fill="#8A867E"/>
          <path d="M${x + 23},108 C${x + 25},95 ${x + 53},95 ${x + 55},108 Z" fill="#66625B"/>
          <text x="${x + 39}" y="126" text-anchor="middle" font-family="Helvetica Neue,sans-serif" font-size="8.5" font-weight="800" fill="#111111">${m.n}</text>
          <text x="${x + 39}" y="137" text-anchor="middle" font-family="ui-monospace,monospace" font-size="6.2" font-weight="700" fill="#E03C28">${m.r}</text>
          ${lines(x + 9, 145, 60, 2, 6, '#7A766E', 2.4)}
          <rect x="${x + 9}" y="166" width="60" height="13" rx="2" fill="#ECE9E1"/>
          <text x="${x + 39}" y="175" text-anchor="middle" font-family="ui-monospace,monospace" font-size="5.8" fill="#4A4945">${m.b}</text>
        `;
      }).join('')}
      <rect x="30" y="194" width="336" height="20" rx="3" fill="#141518"/>
      <text x="198" y="207" text-anchor="middle" font-family="ui-monospace,monospace" font-size="7.5" fill="#FFFFFF">ADVISORY BOARD · 3 INDUSTRY FELLOWS · 14 PATENTS</text>
    `,
    `${gRect(30, 54, 78, 132)}${gRect(116, 54, 78, 132)}${gRect(202, 54, 78, 132)}${gRect(288, 54, 78, 132)}${gTag(34, 66, '4 UNIFORM BIO CARDS')}`
  );

  // --- Long-Form Academic & Learning (+3) ---
  RENDERERS['specimen-dp-report-academic-poster'] = () => landscapePrintFrame(
    `
      <rect x="20" y="19" width="360" height="38" fill="#141518"/>
      <text x="32" y="34" font-family="Helvetica Neue,sans-serif" font-size="10.5" font-weight="800" fill="#FFFFFF">Domain-Grounded Layout Synthesis for AI Workflows</text>
      <text x="32" y="47" font-family="ui-monospace,monospace" font-size="6.5" fill="#A6A39B">L. Chen, M. Wu · Visual Systems Lab · Conference 2026</text>
      <rect x="346" y="26" width="24" height="24" rx="2" fill="#FFFFFF"/>
      <rect x="350" y="30" width="7" height="7" fill="#111111"/><rect x="359" y="39" width="7" height="7" fill="#111111"/>
      <rect x="30" y="65" width="106" height="156" rx="2" fill="#FAF8F4" stroke="#DCD8CE"/>
      <rect x="30" y="65" width="106" height="14" fill="#1E4E8C"/>
      <text x="36" y="74.5" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#FFFFFF">1. PROBLEM &amp; METHOD</text>
      ${lines(36, 86, 94, 10, 6.5, '#66625B', 2.5)}
      <rect x="36" y="156" width="94" height="56" rx="2" fill="#ECE9E1"/>
      <rect x="147" y="65" width="106" height="156" rx="2" fill="#FFFFFF" stroke="#E03C28" stroke-width="1"/>
      <rect x="147" y="65" width="106" height="14" fill="#E03C28"/>
      <text x="153" y="74.5" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#FFFFFF">2. HERO RESULT FIGURE</text>
      <rect x="154" y="86" width="92" height="72" rx="2" fill="#FCECE9"/>
      <polyline points="162,146 184,132 206,118 228,98 240,94" fill="none" stroke="#E03C28" stroke-width="2"/>
      <rect x="154" y="166" width="92" height="46" rx="2" fill="#141518"/>
      <text x="200" y="188" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="800" fill="#FFFFFF">+48.2%</text>
      <text x="200" y="201" text-anchor="middle" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="6.5" fill="#E03C28">一次命中率提升</text>
      <rect x="264" y="65" width="106" height="156" rx="2" fill="#FAF8F4" stroke="#DCD8CE"/>
      <rect x="264" y="65" width="106" height="14" fill="#1F6E43"/>
      <text x="270" y="74.5" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#FFFFFF">3. RESULTS &amp; REFS</text>
      ${lines(270, 86, 94, 8, 6.5, '#66625B', 2.5)}
      <line x1="270" y1="146" x2="364" y2="146" stroke="#111111" stroke-width="0.8"/>
      ${lines(270, 152, 94, 9, 6.5, '#7A766E', 2.2)}
    `,
    `${gRect(30, 65, 106, 156)}${gRect(147, 65, 106, 156)}${gRect(264, 65, 106, 156)}${gTag(150, 77, 'A0 3-COL HERO CENTER')}`,
    '#FFFFFF',
    'A0 POSTER'
  );

  RENDERERS['specimen-dp-report-cornell-handout'] = () => a4Frame(
    `
      <rect x="118" y="16" width="164" height="22" rx="2" fill="#F5F3EE" stroke="#111111" stroke-width="0.8"/>
      <text x="124" y="26" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7.5" font-weight="800" fill="#111111">第 04 讲：信息层级与眼动路径</text>
      <text x="124" y="34" font-family="ui-monospace,monospace" font-size="5.6" fill="#66625B">CORNELL STUDY SHEET · GOAL: ACTIVE RECALL</text>
      <line x1="164" y1="42" x2="164" y2="196" stroke="#111111" stroke-width="1"/>
      <text x="120" y="52" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#E03C28">CUES / 提问</text>
      <text x="170" y="52" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#111111">STRUCTURED NOTES / 主笔记</text>
      ${[0, 1, 2].map((i) => {
        const y = 60 + i * 44;
        return `
          ${lines(120, y, 38, 3, 5.5, '#E03C28', 2.4)}
          ${lines(170, y, 110, 5, 6, '#55524C', 2.5)}
          <line x1="118" y1="${y + 38}" x2="282" y2="${y + 38}" stroke="#ECE9E1"/>
        `;
      }).join('')}
      <rect x="118" y="200" width="164" height="40" rx="2" fill="#FAF8F3" stroke="#111111" stroke-width="0.8"/>
      <text x="124" y="211" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#111111">SUMMARY &amp; SELF-CHECK (18%)</text>
      ${lines(124, 217, 152, 3, 6, '#66625B', 2.5)}
    `,
    `${gRect(118, 42, 46, 154)}${gRect(164, 42, 118, 154)}${gRect(118, 200, 164, 40)}${gTag(120, 52, '28%')}${gTag(168, 52, '72% NOTES')}${gTag(120, 210, '18% SUMMARY')}`
  );

  RENDERERS['specimen-dp-report-exam-worksheet'] = () => a4Frame(
    `
      <text x="120" y="24" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="8.5" font-weight="800" fill="#111111">版式设计原理 · 单元测评卷</text>
      <rect x="246" y="14" width="34" height="22" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
      <text x="263" y="23" text-anchor="middle" font-family="ui-monospace,monospace" font-size="5.5" fill="#66625B">SCORE</text>
      <text x="263" y="33" text-anchor="middle" font-family="ui-monospace,monospace" font-size="7" font-weight="700" fill="#111111">/100</text>
      <text x="120" y="34" font-family="ui-monospace,monospace" font-size="5.8" fill="#66625B">NAME: ____________  DATE: ________</text>
      <line x1="120" y1="40" x2="280" y2="40" stroke="#111111" stroke-width="1.2"/>
      <text x="120" y="53" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#111111">Q1. 下列哪项最适合 1.5 米外扫读？</text>
      <rect x="252" y="45" width="28" height="10" rx="2" fill="#F2EFE8"/>
      <text x="266" y="52" text-anchor="middle" font-family="ui-monospace,monospace" font-size="5.5" font-weight="700" fill="#111111">[10 pts]</text>
      ${['A. 双栏论文', 'B. A0 海报', 'C. 公函', 'D. 协议'].map((o, i) => `
        <rect x="${126 + (i % 2) * 76}" y="${60 + Math.floor(i / 2) * 14}" width="7" height="7" rx="1" fill="#FFFFFF" stroke="#111111"/>
        <text x="${137 + (i % 2) * 76}" y="${66 + Math.floor(i / 2) * 14}" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="6.5" fill="#4A4945">${o}</text>
      `).join('')}
      <text x="120" y="102" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#111111">Q2. 简述 ATS 单栏简历与双栏简历适用边界</text>
      <rect x="252" y="94" width="28" height="10" rx="2" fill="#F2EFE8"/>
      <text x="266" y="101" text-anchor="middle" font-family="ui-monospace,monospace" font-size="5.5" font-weight="700" fill="#111111">[20 pts]</text>
      ${Array.from({ length: 4 }).map((_, i) => `<line x1="124" y1="${118 + i * 15}" x2="278" y2="${118 + i * 15}" stroke="#C8C3B8" stroke-dasharray="2,1"/>`).join('')}
      <text x="120" y="182" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#111111">Q3. 绘制 65/35 塔夫特边注网格草图</text>
      <rect x="252" y="174" width="28" height="10" rx="2" fill="#F2EFE8"/>
      <text x="266" y="181" text-anchor="middle" font-family="ui-monospace,monospace" font-size="5.5" font-weight="700" fill="#111111">[30 pts]</text>
      <rect x="124" y="188" width="154" height="48" fill="#FAF8F4" stroke="#B5B0A6" stroke-dasharray="3,2"/>
    `,
    `${gRect(250, 44, 30, 140)}${gRect(124, 110, 154, 56)}${gTag(242, 42, 'POINTS')}${gTag(128, 122, 'WRITING SPACE')}`
  );

  // --- Profile & Proposal (+1) ---
  RENDERERS['specimen-dp-profile-proposal-cover'] = () => a4Frame(
    `
      <rect x="111" y="9" width="178" height="132" fill="#141518"/>
      <text x="124" y="30" font-family="ui-monospace,monospace" font-size="6" fill="#E03C28" letter-spacing="1">PREPARED FOR · ACME CORP</text>
      <text x="124" y="62" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">新一代知识系统</text>
      <text x="124" y="80" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">设计提案与范围书</text>
      <line x1="124" y1="96" x2="176" y2="96" stroke="#E03C28" stroke-width="2"/>
      <text x="124" y="114" font-family="ui-monospace,monospace" font-size="6" fill="#A6A39B">REF: PROP-2026-089</text>
      <text x="124" y="125" font-family="ui-monospace,monospace" font-size="6" fill="#A6A39B">VALID UNTIL: 2027-01-31</text>
      ${[
        { h: 'DELIVERABLES', v: '3 模块', x: 118 },
        { h: 'TIMELINE', v: '6 Weeks', x: 173 },
        { h: 'INVESTMENT', v: '¥180K', x: 228 },
      ].map((b) => `
        <rect x="${b.x}" y="152" width="51" height="58" rx="2" fill="#F5F3EE" stroke="#DCD8CE"/>
        <text x="${b.x + 6}" y="164" font-family="ui-monospace,monospace" font-size="5.2" font-weight="700" fill="#7A766E">${b.h}</text>
        <text x="${b.x + 6}" y="182" font-family="ui-monospace,monospace" font-size="9.5" font-weight="800" fill="#111111">${b.v}</text>
        ${lines(b.x + 6, 190, 38, 2, 5, '#8A867E', 2.2)}
      `).join('')}
      <line x1="118" y1="224" x2="282" y2="224" stroke="#DCD8CE"/>
      <text x="118" y="236" font-family="ui-monospace,monospace" font-size="6" fill="#7A766E">LINTHESIS STUDIO · CONFIDENTIAL PROPOSAL</text>
    `,
    `${gRect(111, 9, 178, 132)}${gRect(118, 152, 162, 58)}${gTag(122, 22, '55% CLIENT COVER')}${gTag(122, 162, '45% SCOPE BAND')}`
  );

  // --- Newsletters & Collateral (+2) ---
  RENDERERS['specimen-dp-news-social-carousel'] = () => svgWrap(`
    ${[
      { x: 22, bg: '#141518', idx: '01/05', dark: true, title: '为什么你的', title2: 'PPT 像 Word？', sub: 'SWIPE →' },
      { x: 146, bg: '#FFFFFF', idx: '02/05', dark: false, title: '单页只讲 1 件事', title2: '字数 ≤ 45 字', sub: 'KEEP READING →' },
      { x: 270, bg: '#FCECE9', idx: '05/05', dark: false, title: '收藏这份清单', title2: '下次汇报直接套', sub: 'SAVE · FOLLOW' },
    ].map((c, i) => `
      <rect x="${c.x + 3}" y="48" width="108" height="148" rx="8" fill="rgba(17,17,17,0.09)"/>
      <rect x="${c.x}" y="44" width="108" height="148" rx="7" fill="${c.bg}" stroke="${i === 2 ? '#E03C28' : '#D5D0C5'}"/>
      <text x="${c.x + 98}" y="58" text-anchor="end" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="${c.dark ? '#E03C28' : '#7A766E'}">${c.idx}</text>
      <text x="${c.x + 10}" y="94" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="10.5" font-weight="800" fill="${c.dark ? '#FFFFFF' : '#111111'}">${c.title}</text>
      <text x="${c.x + 10}" y="110" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="10.5" font-weight="800" fill="${i === 2 ? '#E03C28' : c.dark ? '#FFFFFF' : '#111111'}">${c.title2}</text>
      ${i === 1 ? lines(c.x + 10, 122, 86, 3, 6.5, '#66625B', 2.8) : `<rect x="${c.x + 10}" y="124" width="38" height="3" fill="#E03C28"/>`}
      <rect x="${c.x + 10}" y="168" width="88" height="15" rx="7.5" fill="${c.dark ? '#E03C28' : '#141518'}"/>
      <text x="${c.x + 54}" y="178" text-anchor="middle" font-family="ui-monospace,monospace" font-size="6.2" font-weight="700" fill="#FFFFFF">${c.sub}</text>
    `).join('')}
    <g class="dp-grid-overlay">${gRect(22, 44, 108, 148)}${gRect(146, 44, 108, 148)}${gRect(270, 44, 108, 148)}${gTag(26, 38, 'HOOK')}${gTag(150, 38, 'SINGLE IDEA')}${gTag(274, 38, 'SAVE CTA')}</g>
    <text x="382" y="248" text-anchor="end" font-family="ui-monospace,monospace" font-size="8" fill="#7A766E">1:1 / 4:5 CAROUSEL</text>
  `);

  RENDERERS['specimen-dp-news-trifold-brochure'] = () => landscapePrintFrame(
    `
      <rect x="20" y="19" width="120" height="211" fill="#FAF8F4"/>
      <rect x="140" y="19" width="120" height="211" fill="#FFFFFF"/>
      <rect x="260" y="19" width="120" height="211" fill="#F5F3EE"/>
      <line x1="140" y1="19" x2="140" y2="230" stroke="#8A867E" stroke-dasharray="4,3"/>
      <line x1="260" y1="19" x2="260" y2="230" stroke="#8A867E" stroke-dasharray="4,3"/>
      <text x="32" y="42" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#E03C28">PANEL 01 · STORY</text>
      <text x="32" y="58" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="10" font-weight="800" fill="#111111">核心价值主张</text>
      ${lines(32, 68, 96, 10, 7, '#66625B', 2.8)}
      <text x="152" y="42" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#111111">PANEL 02 · VISUAL</text>
      <rect x="152" y="50" width="96" height="72" rx="3" fill="#141518"/>
      <circle cx="200" cy="86" r="20" fill="#E03C28"/>
      ${lines(152, 132, 96, 9, 7, '#55524C', 2.8)}
      <text x="272" y="42" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#111111">PANEL 03 · SPECS &amp; QR</text>
      ${lines(272, 52, 96, 8, 7, '#55524C', 2.8)}
      <rect x="272" y="168" width="38" height="38" rx="2" fill="#FFFFFF" stroke="#111111"/>
      <rect x="278" y="174" width="10" height="10" fill="#111111"/><rect x="292" y="188" width="10" height="10" fill="#111111"/>
      ${lines(316, 174, 52, 4, 7, '#66625B', 2.4)}
    `,
    `${gRect(28, 28, 104, 194)}${gRect(148, 28, 104, 194)}${gRect(268, 28, 104, 194)}${gTag(122, 32, 'FOLD 1')}${gTag(242, 32, 'FOLD 2')}`,
    '#FFFFFF',
    'A4 TRI-FOLD'
  );

  // --- 06. Formal Business Documents (+4) ---
  RENDERERS['specimen-dp-formal-meeting-minutes'] = () => a4Frame(
    `
      <text x="121" y="25" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="9.5" font-weight="800" fill="#111111">会议纪要与行动追踪单</text>
      <line x1="121" y1="30" x2="279" y2="30" stroke="#111111" stroke-width="1.2"/>
      <text x="121" y="40" font-family="ui-monospace,monospace" font-size="5.8" fill="#66625B">DATE: 2026-12-18  CHAIR: Lin  ATTENDEES: 6</text>
      <rect x="121" y="47" width="158" height="36" rx="2" fill="#E6F4EC" stroke="#1F6E43" stroke-width="0.8"/>
      <text x="127" y="58" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7" font-weight="800" fill="#1F6E43">✓ 已拍板核心决议 (DECISIONS)</text>
      ${lines(127, 64, 146, 3, 5.5, '#1F6E43', 2.4)}
      <text x="121" y="96" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7" font-weight="700" fill="#111111">讨论要点摘要</text>
      ${lines(121, 102, 158, 6, 6, '#7A766E', 2.5)}
      <text x="121" y="150" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7.5" font-weight="800" fill="#E03C28">行动项追踪表 (ACTION ITEMS)</text>
      <rect x="121" y="155" width="158" height="12" fill="#141518"/>
      <text x="125" y="163.5" font-family="ui-monospace,monospace" font-size="5.5" font-weight="700" fill="#FFFFFF">TASK</text>
      <text x="206" y="163.5" font-family="ui-monospace,monospace" font-size="5.5" font-weight="700" fill="#FFFFFF">OWNER</text>
      <text x="246" y="163.5" font-family="ui-monospace,monospace" font-size="5.5" font-weight="700" fill="#FFFFFF">DUE</text>
      ${Array.from({ length: 5 }).map((_, i) => `
        <rect x="121" y="${167 + i * 14}" width="158" height="14" fill="${i % 2 === 0 ? '#FAF8F4' : '#FFFFFF'}" stroke="#ECE9E1"/>
        <rect x="125" y="${172 + i * 14}" width="72" height="3.2" fill="#4A4945"/>
        <rect x="206" y="${172 + i * 14}" width="26" height="3.2" fill="#111111"/>
        <rect x="246" y="${171 + i * 14}" width="26" height="5" rx="2" fill="${i === 0 ? '#FCECE9' : '#E6F4EC'}"/>
      `).join('')}
    `,
    `${gRect(121, 47, 158, 36)}${gRect(121, 155, 158, 82)}${gTag(124, 57, 'DECISIONS')}${gTag(124, 165, 'OWNER + DUE TABLE')}`
  );

  RENDERERS['specimen-dp-formal-business-letter'] = () => a4Frame(
    `
      <text x="128" y="28" font-family="Georgia,serif" font-size="10" font-weight="700" fill="#111111">LIN CHEN</text>
      <text x="272" y="28" text-anchor="end" font-family="ui-monospace,monospace" font-size="5.5" fill="#7A766E">lin@example.com · +86 138-0000</text>
      <line x1="128" y1="33" x2="272" y2="33" stroke="#111111" stroke-width="0.9"/>
      <text x="128" y="48" font-family="ui-monospace,monospace" font-size="6" fill="#66625B">December 18, 2026</text>
      ${lines(128, 56, 68, 3, 5.5, '#7A766E', 2.4)}
      <text x="128" y="82" font-family="Georgia,serif" font-size="7" font-weight="700" fill="#111111">Dear Hiring Committee,</text>
      ${lines(128, 90, 144, 5, 6.2, '#4A4945', 2.5)}
      ${lines(128, 128, 144, 6, 6.2, '#4A4945', 2.5)}
      ${lines(128, 172, 144, 4, 6.2, '#4A4945', 2.5)}
      <text x="128" y="206" font-family="Georgia,serif" font-size="7" fill="#111111">Sincerely,</text>
      <path d="M128,224 C138,214 148,228 158,218 C166,212 174,224 184,220" fill="none" stroke="#111111" stroke-width="1.1"/>
      <text x="128" y="236" font-family="Helvetica Neue,sans-serif" font-size="6.8" font-weight="700" fill="#111111">Lin Chen · Principal Systems Designer</text>
    `,
    `${gRect(128, 18, 144, 220)}${gTag(130, 44, '25MM GENEROUS MARGINS')}${gTag(188, 224, 'SIGN-OFF')}`
  );

  RENDERERS['specimen-dp-formal-invoice-quote'] = () => a4Frame(
    `
      <text x="121" y="28" font-family="Helvetica Neue,sans-serif" font-size="12" font-weight="800" fill="#111111">INVOICE</text>
      <text x="121" y="38" font-family="ui-monospace,monospace" font-size="6" fill="#66625B">LINTHESIS DESIGN STUDIO</text>
      <rect x="210" y="16" width="69" height="32" rx="2" fill="#141518"/>
      <text x="216" y="26" font-family="ui-monospace,monospace" font-size="5.5" fill="#A6A39B">AMOUNT DUE</text>
      <text x="273" y="40" text-anchor="end" font-family="ui-monospace,monospace" font-size="10.5" font-weight="800" fill="#FFFFFF">¥48,600</text>
      <text x="121" y="56" font-family="ui-monospace,monospace" font-size="5.8" fill="#66625B">BILL TO: Acme Corp   INV #2026-118   DUE: 2027-01-15</text>
      <line x1="121" y1="62" x2="279" y2="62" stroke="#111111" stroke-width="1"/>
      <text x="121" y="72" font-family="ui-monospace,monospace" font-size="5.8" font-weight="700" fill="#66625B">DESCRIPTION</text>
      <text x="224" y="72" text-anchor="end" font-family="ui-monospace,monospace" font-size="5.8" font-weight="700" fill="#66625B">QTY</text>
      <text x="279" y="72" text-anchor="end" font-family="ui-monospace,monospace" font-size="5.8" font-weight="700" fill="#66625B">AMOUNT</text>
      <line x1="121" y1="76" x2="279" y2="76" stroke="#DCD8CE"/>
      ${[
        { a: '¥24,000', q: '1' },
        { a: '¥16,000', q: '2' },
        { a: '¥5,000', q: '1' },
        { a: '¥3,600', q: '1' },
      ].map((r, i) => `
        <rect x="121" y="${84 + i * 18}" width="76" height="3.5" fill="#4A4945"/>
        <text x="224" y="${87 + i * 18}" text-anchor="end" font-family="ui-monospace,monospace" font-size="6.2" fill="#66625B">${r.q}</text>
        <text x="279" y="${87 + i * 18}" text-anchor="end" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#111111">${r.a}</text>
        <line x1="121" y1="${95 + i * 18}" x2="279" y2="${95 + i * 18}" stroke="#F0EDE6"/>
      `).join('')}
      <rect x="198" y="162" width="81" height="38" rx="2" fill="#F5F3EE"/>
      <text x="204" y="173" font-family="ui-monospace,monospace" font-size="5.8" fill="#66625B">SUBTOTAL</text>
      <text x="274" y="173" text-anchor="end" font-family="ui-monospace,monospace" font-size="6" fill="#111111">¥45,849</text>
      <text x="204" y="183" font-family="ui-monospace,monospace" font-size="5.8" fill="#66625B">TAX (6%)</text>
      <text x="274" y="183" text-anchor="end" font-family="ui-monospace,monospace" font-size="6" fill="#111111">¥2,751</text>
      <line x1="204" y1="187" x2="274" y2="187" stroke="#111111"/>
      <text x="204" y="196" font-family="ui-monospace,monospace" font-size="6.5" font-weight="800" fill="#E03C28">TOTAL</text>
      <text x="274" y="196" text-anchor="end" font-family="ui-monospace,monospace" font-size="7" font-weight="800" fill="#E03C28">¥48,600</text>
      <line x1="121" y1="212" x2="279" y2="212" stroke="#DCD8CE"/>
      <text x="121" y="222" font-family="ui-monospace,monospace" font-size="5.8" font-weight="700" fill="#111111">PAYMENT TERMS · BANK TRANSFER</text>
      ${lines(121, 227, 140, 2, 5.5, '#7A766E', 2.2)}
    `,
    `${gRect(236, 66, 44, 134)}${gTag(212, 60, 'RIGHT-ALIGNED NUMS')}`
  );

  RENDERERS['specimen-dp-formal-contract-clauses'] = () => a4Frame(
    `
      <text x="200" y="24" text-anchor="middle" font-family="Georgia,serif" font-size="9" font-weight="700" fill="#111111">MASTER SERVICES AGREEMENT</text>
      <text x="200" y="33" text-anchor="middle" font-family="ui-monospace,monospace" font-size="5.6" fill="#66625B">EFFECTIVE DATE: DEC 18, 2026 · REF MSA-2026-04</text>
      <line x1="121" y1="38" x2="279" y2="38" stroke="#111111" stroke-width="1"/>
      ${[
        { idx: '1.1', y: 48, title: 'Scope of Deliverables' },
        { idx: '1.2', y: 84, title: 'Intellectual Property Rights' },
        { idx: '2.1', y: 120, title: 'Confidentiality &amp; Data Security' },
        { idx: '3.1', y: 156, title: 'Termination &amp; Governing Law' },
      ].map((c) => `
        <text x="121" y="${c.y + 6}" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#111111">${c.idx}</text>
        <text x="139" y="${c.y + 6}" font-family="Georgia,serif" font-size="6.8" font-weight="700" fill="#111111">${c.title}</text>
        ${lines(139, c.y + 11, 138, 3, 5.5, '#55524C', 2.3)}
      `).join('')}
      <line x1="121" y1="194" x2="279" y2="194" stroke="#111111" stroke-width="0.9"/>
      <text x="121" y="205" font-family="ui-monospace,monospace" font-size="5.8" font-weight="700" fill="#111111">PARTY A (CLIENT)</text>
      <line x1="121" y1="224" x2="192" y2="224" stroke="#111111" stroke-width="0.8"/>
      <text x="121" y="232" font-family="ui-monospace,monospace" font-size="5.2" fill="#7A766E">Signature / Date</text>
      <text x="206" y="205" font-family="ui-monospace,monospace" font-size="5.8" font-weight="700" fill="#111111">PARTY B (PROVIDER)</text>
      <line x1="206" y1="224" x2="279" y2="224" stroke="#111111" stroke-width="0.8"/>
      <text x="206" y="232" font-family="ui-monospace,monospace" font-size="5.2" fill="#7A766E">Signature / Date</text>
      <text x="279" y="244" text-anchor="end" font-family="ui-monospace,monospace" font-size="5.5" fill="#7A766E">PAGE 4 OF 4</text>
    `,
    `${gRect(121, 44, 17, 144)}${gRect(121, 194, 158, 44)}${gTag(122, 54, '1.1')}${gTag(124, 204, '2-COL EXECUTION BLOCK')}`
  );

  // ==================== V3 ADDITIONS (+11 -> 60) ====================
  RENDERERS['specimen-dp-slide-pricing-tiers'] = () => slideFrame(
    `
      <text x="30" y="40" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="11.5" font-weight="800" fill="#111111">清晰的三档阶梯定价：以 Pro 推荐列锚定主力团队转化</text>
      ${[
        { name: 'STARTER', price: '$29', sub: '/月', hi: false, x: 34, y: 60, h: 152 },
        { name: 'PRO · 推荐', price: '$79', sub: '/月', hi: true, x: 146, y: 50, h: 164 },
        { name: 'ENTERPRISE', price: 'Custom', sub: '年付', hi: false, x: 258, y: 60, h: 152 },
      ].map((t) => `
        <rect x="${t.x}" y="${t.y}" width="104" height="${t.h}" rx="4" fill="${t.hi ? '#FFFFFF' : '#FAF8F4'}" stroke="${t.hi ? '#E03C28' : '#DCD8CE'}" stroke-width="${t.hi ? 1.6 : 1}"/>
        ${t.hi ? `<rect x="${t.x}" y="${t.y}" width="104" height="14" rx="2" fill="#E03C28"/><text x="${t.x + 52}" y="${t.y + 9.5}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="6.2" font-weight="700" fill="#FFFFFF">RECOMMENDED</text>` : ''}
        <text x="${t.x + 10}" y="${t.y + (t.hi ? 28 : 18)}" font-family="ui-monospace,monospace" font-size="7.2" font-weight="700" fill="${t.hi ? '#E03C28' : '#66625B'}">${t.name}</text>
        <text x="${t.x + 10}" y="${t.y + (t.hi ? 52 : 42)}" font-family="ui-monospace,monospace" font-size="17" font-weight="800" fill="#111111">${t.price}</text>
        <text x="${t.x + 92}" y="${t.y + (t.hi ? 52 : 42)}" text-anchor="end" font-family="ui-monospace,monospace" font-size="6.5" fill="#7A766E">${t.sub}</text>
        <line x1="${t.x + 10}" y1="${t.y + (t.hi ? 60 : 50)}" x2="${t.x + 94}" y2="${t.y + (t.hi ? 60 : 50)}" stroke="#E5E1D8"/>
        ${lines(t.x + 10, t.y + (t.hi ? 68 : 58), 84, 5, 11, t.hi ? '#2E2D2A' : '#7A766E', 3)}
        <rect x="${t.x + 10}" y="${t.y + t.h - 24}" width="84" height="16" rx="3" fill="${t.hi ? '#E03C28' : '#141518'}"/>
        <text x="${t.x + 52}" y="${t.y + t.h - 13.5}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#FFFFFF">${t.hi ? 'START PRO →' : 'SELECT'}</text>
      `).join('')}
    `,
    `${gRect(34, 60, 104, 152)}${gRect(146, 50, 104, 164)}${gRect(258, 60, 104, 152)}${gTag(150, 62, 'ANCHOR TIER')}`
  );

  RENDERERS['specimen-dp-slide-case-spotlight'] = () => slideFrame(
    `
      <rect x="30" y="34" width="154" height="178" rx="4" fill="#141518"/>
      <text x="42" y="54" font-family="ui-monospace,monospace" font-size="7" font-weight="700" fill="#E03C28">CUSTOMER SPOTLIGHT</text>
      <text x="42" y="84" font-family="Georgia,serif" font-size="22" fill="#E03C28">“</text>
      <text x="42" y="96" font-family="Georgia,Songti SC,serif" font-size="9.5" fill="#FFFFFF">上线 6 周后，跨团队</text>
      <text x="42" y="111" font-family="Georgia,Songti SC,serif" font-size="9.5" fill="#FFFFFF">文档交付周期缩短一半，</text>
      <text x="42" y="126" font-family="Georgia,Songti SC,serif" font-size="9.5" fill="#FFFFFF">评审返工率直降 64%。”</text>
      <line x1="42" y1="158" x2="170" y2="158" stroke="#333333"/>
      <text x="42" y="174" font-family="Helvetica Neue,sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">Elena Zhou</text>
      <text x="42" y="186" font-family="ui-monospace,monospace" font-size="6.5" fill="#A6A39B">VP of Product · FinCore</text>
      <text x="198" y="50" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="10.5" font-weight="800" fill="#111111">FinCore 全球产研团队落地成效</text>
      <text x="198" y="68" font-family="ui-monospace,monospace" font-size="7" font-weight="700" fill="#E03C28">CHALLENGE → SOLUTION</text>
      ${lines(198, 75, 168, 5, 7, '#55524C', 2.8)}
      ${[
        { v: '-64%', l: '返工率', x: 198 },
        { v: '2.3×', l: '周转速度', x: 256 },
        { v: '98%', l: '团队采用', x: 314 },
      ].map((m) => `
        <rect x="${m.x}" y="144" width="52" height="62" rx="4" fill="#FAF8F4" stroke="#DCD8CE"/>
        <text x="${m.x + 26}" y="172" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="800" fill="#E03C28">${m.v}</text>
        <text x="${m.x + 26}" y="190" text-anchor="middle" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="7" font-weight="700" fill="#111111">${m.l}</text>
      `).join('')}
    `,
    `${gRect(30, 34, 154, 178)}${gRect(196, 34, 172, 178)}${gTag(34, 46, '45% QUOTE')}${gTag(200, 140, '55% ROI STRIP')}`
  );

  RENDERERS['specimen-dp-brief-business-canvas'] = () => landscapePrintFrame(
    `
      <rect x="20" y="19" width="360" height="22" fill="#141518"/>
      <text x="30" y="33" font-family="ui-monospace,monospace" font-size="7.5" font-weight="700" fill="#FFFFFF">BUSINESS MODEL CANVAS · 9-BLOCK STRATEGIC GRID</text>
      <rect x="28" y="47" width="66" height="122" fill="#FAF8F4" stroke="#111111" stroke-width="0.8"/>
      <text x="32" y="57" font-family="ui-monospace,monospace" font-size="5.5" font-weight="700" fill="#111111">KEY PARTNERS</text>
      ${lines(32, 63, 56, 7, 7, '#7A766E', 2.4)}
      <rect x="94" y="47" width="68" height="61" fill="#FFFFFF" stroke="#111111" stroke-width="0.8"/>
      <text x="98" y="57" font-family="ui-monospace,monospace" font-size="5.5" font-weight="700" fill="#111111">ACTIVITIES</text>
      ${lines(98, 63, 58, 4, 6.5, '#7A766E', 2.4)}
      <rect x="94" y="108" width="68" height="61" fill="#FFFFFF" stroke="#111111" stroke-width="0.8"/>
      <text x="98" y="118" font-family="ui-monospace,monospace" font-size="5.5" font-weight="700" fill="#111111">RESOURCES</text>
      ${lines(98, 124, 58, 4, 6.5, '#7A766E', 2.4)}
      <rect x="162" y="47" width="76" height="122" fill="#FCECE9" stroke="#E03C28" stroke-width="1.2"/>
      <text x="166" y="57" font-family="ui-monospace,monospace" font-size="5.5" font-weight="800" fill="#E03C28">VALUE PROP</text>
      ${lines(166, 65, 66, 9, 7, '#8F1D11', 2.5)}
      <rect x="238" y="47" width="68" height="61" fill="#FFFFFF" stroke="#111111" stroke-width="0.8"/>
      <text x="242" y="57" font-family="ui-monospace,monospace" font-size="5.5" font-weight="700" fill="#111111">RELATIONS</text>
      ${lines(242, 63, 58, 4, 6.5, '#7A766E', 2.4)}
      <rect x="238" y="108" width="68" height="61" fill="#FFFFFF" stroke="#111111" stroke-width="0.8"/>
      <text x="242" y="118" font-family="ui-monospace,monospace" font-size="5.5" font-weight="700" fill="#111111">CHANNELS</text>
      ${lines(242, 124, 58, 4, 6.5, '#7A766E', 2.4)}
      <rect x="306" y="47" width="66" height="122" fill="#FAF8F4" stroke="#111111" stroke-width="0.8"/>
      <text x="310" y="57" font-family="ui-monospace,monospace" font-size="5.5" font-weight="700" fill="#111111">SEGMENTS</text>
      ${lines(310, 63, 56, 7, 7, '#7A766E', 2.4)}
      <rect x="28" y="169" width="172" height="52" fill="#F5F3EE" stroke="#111111" stroke-width="0.8"/>
      <text x="33" y="180" font-family="ui-monospace,monospace" font-size="5.8" font-weight="700" fill="#111111">COST STRUCTURE (50%)</text>
      ${lines(33, 186, 158, 3, 6.5, '#66625B', 2.5)}
      <rect x="200" y="169" width="172" height="52" fill="#E6F4EC" stroke="#1F6E43" stroke-width="0.9"/>
      <text x="205" y="180" font-family="ui-monospace,monospace" font-size="5.8" font-weight="700" fill="#1F6E43">REVENUE STREAMS (50%)</text>
      ${lines(205, 186, 158, 3, 6.5, '#1F6E43', 2.5)}
    `,
    `${gRect(162, 47, 76, 122)}${gRect(28, 169, 344, 52)}${gTag(166, 60, 'CORE VP')}${gTag(144, 180, 'COST / REVENUE BASE')}`,
    '#FFFFFF',
    'BMC 9-GRID'
  );

  RENDERERS['specimen-dp-brief-postmortem-rca'] = () => a4Frame(
    `
      <rect x="118" y="16" width="164" height="28" rx="2" fill="#141518"/>
      <text x="124" y="27" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#FFFFFF">INC-2026-042 · POSTMORTEM</text>
      <rect x="242" y="20" width="34" height="12" rx="2" fill="#DC2626"/>
      <text x="259" y="28.5" text-anchor="middle" font-family="ui-monospace,monospace" font-size="6" font-weight="800" fill="#FFFFFF">SEV-1</text>
      <text x="124" y="38" font-family="ui-monospace,monospace" font-size="5.5" fill="#A6A39B">MTTR: 42m · IMPACT: 12% API · BLAMELESS</text>
      <text x="118" y="56" font-family="ui-monospace,monospace" font-size="6.2" font-weight="700" fill="#111111">01 MINUTE TIMELINE</text>
      ${['14:02 告警触发', '14:11 定位连接池耗尽', '14:28 灰度回滚', '14:44 恢复正常'].map((t, i) => `
        <text x="120" y="${66 + i * 11}" font-family="ui-monospace,monospace" font-size="5.6" fill="#E03C28">${t.slice(0, 5)}</text>
        <text x="144" y="${66 + i * 11}" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="6" fill="#4A4945">${t.slice(6)}</text>
      `).join('')}
      <rect x="118" y="108" width="164" height="44" rx="2" fill="#FEF2F2" stroke="#DC2626" stroke-width="0.8"/>
      <text x="124" y="119" font-family="ui-monospace,monospace" font-size="6.2" font-weight="800" fill="#991B1B">02 ROOT CAUSE (5-WHYS)</text>
      ${lines(124, 125, 152, 4, 5.5, '#7F1D1D', 2.4)}
      <text x="118" y="166" font-family="ui-monospace,monospace" font-size="6.2" font-weight="700" fill="#111111">03 PREVENTIVE ACTIONS</text>
      <rect x="118" y="171" width="164" height="11" fill="#141518"/>
      <text x="122" y="179" font-family="ui-monospace,monospace" font-size="5.3" fill="#FFFFFF">ACTION ITEM</text>
      <text x="234" y="179" font-family="ui-monospace,monospace" font-size="5.3" fill="#FFFFFF">OWNER</text>
      <text x="264" y="179" font-family="ui-monospace,monospace" font-size="5.3" fill="#FFFFFF">DUE</text>
      ${Array.from({ length: 4 }).map((_, i) => `
        <rect x="118" y="${182 + i * 13}" width="164" height="13" fill="${i % 2 === 0 ? '#FAF8F4' : '#FFFFFF'}" stroke="#ECE9E1"/>
        <rect x="122" y="${187 + i * 13}" width="96" height="3" fill="#4A4945"/>
        <rect x="234" y="${187 + i * 13}" width="20" height="3" fill="#111111"/>
        <rect x="264" y="${186 + i * 13}" width="14" height="4.5" rx="1" fill="#E6F4EC"/>
      `).join('')}
    `,
    `${gRect(118, 48, 164, 54)}${gRect(118, 108, 164, 44)}${gRect(118, 171, 164, 64)}${gTag(122, 118, '5-WHYS RCA')}`
  );

  RENDERERS['specimen-dp-report-architecture-rfc'] = () => a4Frame(
    `
      <text x="118" y="24" font-family="ui-monospace,monospace" font-size="8.5" font-weight="800" fill="#111111">RFC-018: Event Bus v3</text>
      <rect x="238" y="15" width="44" height="11" rx="5" fill="#1E4E8C"/>
      <text x="260" y="23" text-anchor="middle" font-family="ui-monospace,monospace" font-size="5.5" font-weight="700" fill="#FFFFFF">IN REVIEW</text>
      <rect x="118" y="30" width="164" height="22" fill="#F5F3EE" stroke="#DCD8CE"/>
      <text x="123" y="39" font-family="ui-monospace,monospace" font-size="5.5" fill="#55524C">AUTHOR: M. Wu · REVIEWERS: Core Arch</text>
      <text x="123" y="48" font-family="ui-monospace,monospace" font-size="5.5" fill="#55524C">TARGET: Q2 · NON-GOALS: Legacy v1 Migration</text>
      <text x="118" y="64" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#111111">1. CONTEXT &amp; PROPOSED DESIGN</text>
      ${lines(118, 69, 164, 3, 5.5, '#66625B', 2.4)}
      <rect x="118" y="88" width="164" height="46" rx="2" fill="#FAF8F4" stroke="#111111" stroke-width="0.7"/>
      <rect x="126" y="102" width="38" height="18" rx="2" fill="#141518"/>
      <rect x="180" y="102" width="40" height="18" rx="2" fill="#E03C28"/>
      <rect x="236" y="102" width="38" height="18" rx="2" fill="#1E4E8C"/>
      <line x1="164" y1="111" x2="180" y2="111" stroke="#111111" stroke-width="1"/>
      <line x1="220" y1="111" x2="236" y2="111" stroke="#111111" stroke-width="1"/>
      <rect x="118" y="140" width="164" height="28" rx="2" fill="#141518"/>
      <text x="124" y="151" font-family="ui-monospace,monospace" font-size="5.8" fill="#38BDF8">interface EventEnvelope { id: string; ts: number; }</text>
      <text x="124" y="161" font-family="ui-monospace,monospace" font-size="5.8" fill="#A7F3D0">delivery: "at-least-once" | "idempotent"</text>
      <text x="118" y="180" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#111111">2. ALTERNATIVES &amp; ROLLBACK PLAN</text>
      ${lines(118, 186, 164, 8, 6, '#66625B', 2.4)}
    `,
    `${gRect(118, 30, 164, 22)}${gRect(118, 88, 164, 80)}${gTag(122, 42, 'RFC META')}${gTag(122, 98, 'ARCH + SCHEMA')}`
  );

  RENDERERS['specimen-dp-report-annual-financial'] = () => a4Frame(
    `
      <text x="118" y="23" font-family="Georgia,serif" font-size="9.5" font-weight="700" fill="#111111">FY2026 FINANCIAL HIGHLIGHTS</text>
      <text x="282" y="23" text-anchor="end" font-family="ui-monospace,monospace" font-size="5.5" fill="#7A766E">AUDITED · USD M</text>
      <line x1="118" y1="27" x2="282" y2="27" stroke="#111111" stroke-width="1.4"/>
      ${[
        { l: 'REVENUE', v: '$428M', d: '+24%', x: 118 },
        { l: 'OP MARGIN', v: '21.4%', d: '+2.8pt', x: 160 },
        { l: 'FCF', v: '$96M', d: '+31%', x: 202 },
        { l: 'NRR', v: '126%', d: '+4pt', x: 244 },
      ].map((k) => `
        <rect x="${k.x}" y="33" width="38" height="30" rx="2" fill="#FAF8F4" stroke="#DCD8CE"/>
        <text x="${k.x + 19}" y="42" text-anchor="middle" font-family="ui-monospace,monospace" font-size="4.8" fill="#66625B">${k.l}</text>
        <text x="${k.x + 19}" y="53" text-anchor="middle" font-family="ui-monospace,monospace" font-size="7.5" font-weight="800" fill="#111111">${k.v}</text>
        <text x="${k.x + 19}" y="60" text-anchor="middle" font-family="ui-monospace,monospace" font-size="5" font-weight="700" fill="#1F6E43">${k.d}</text>
      `).join('')}
      <text x="118" y="76" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#111111">CONSOLIDATED SUMMARY</text>
      <text x="220" y="76" text-anchor="end" font-family="ui-monospace,monospace" font-size="5.5" fill="#66625B">FY24</text>
      <text x="250" y="76" text-anchor="end" font-family="ui-monospace,monospace" font-size="5.5" fill="#66625B">FY25</text>
      <text x="280" y="76" text-anchor="end" font-family="ui-monospace,monospace" font-size="5.5" font-weight="700" fill="#111111">FY26</text>
      <line x1="118" y1="80" x2="282" y2="80" stroke="#111111" stroke-width="0.9"/>
      ${[
        ['Total Revenue', '274.2', '345.1', '428.0'],
        ['Gross Profit', '198.0', '258.8', '329.5'],
        ['R&D Expense', '(54.1)', '(68.4)', '(81.2)'],
        ['Operating Inc.', '42.8', '64.2', '91.6'],
      ].map((r, i) => `
        <text x="118" y="${92 + i * 14}" font-family="Helvetica Neue,sans-serif" font-size="6" fill="#3A3834">${r[0]}</text>
        <text x="220" y="${92 + i * 14}" text-anchor="end" font-family="ui-monospace,monospace" font-size="5.8" fill="#66625B">${r[1]}</text>
        <text x="250" y="${92 + i * 14}" text-anchor="end" font-family="ui-monospace,monospace" font-size="5.8" fill="#66625B">${r[2]}</text>
        <text x="280" y="${92 + i * 14}" text-anchor="end" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#111111">${r[3]}</text>
        <line x1="118" y1="${97 + i * 14}" x2="282" y2="${97 + i * 14}" stroke="#ECE9E1"/>
      `).join('')}
      <line x1="118" y1="142" x2="282" y2="142" stroke="#111111" stroke-width="0.8"/>
      <line x1="118" y1="144.5" x2="282" y2="144.5" stroke="#111111" stroke-width="0.8"/>
      <text x="118" y="160" font-family="Georgia,serif" font-size="7" font-weight="700" fill="#111111">Management Commentary</text>
      ${lines(118, 166, 164, 7, 6.2, '#55524C', 2.4)}
      <line x1="118" y1="226" x2="282" y2="226" stroke="#DCD8CE"/>
      <text x="118" y="236" font-family="ui-monospace,monospace" font-size="5.2" fill="#7A766E">Note: GAAP basis. Parentheses indicate outflows.</text>
    `,
    `${gRect(118, 33, 164, 30)}${gRect(198, 70, 84, 76)}${gTag(122, 43, '4-KPI BAND')}${gTag(196, 86, 'TABULAR FIN')}`
  );

  RENDERERS['specimen-dp-profile-exec-bio'] = () => a4Frame(
    `
      <rect x="111" y="9" width="60" height="240" fill="#141518"/>
      <rect x="120" y="22" width="42" height="52" rx="3" fill="#2A2C32" stroke="#4A4E58"/>
      <circle cx="141" cy="40" r="10" fill="#8A867E"/>
      <path d="M126,69 C128,55 154,55 156,69 Z" fill="#66625B"/>
      <text x="120" y="90" font-family="Georgia,serif" font-size="8.5" font-weight="700" fill="#FFFFFF">Dr. Lin Chen</text>
      <text x="120" y="100" font-family="ui-monospace,monospace" font-size="5.4" fill="#E03C28">CHIEF ARCHITECT</text>
      <line x1="120" y1="108" x2="162" y2="108" stroke="#333333"/>
      <text x="120" y="120" font-family="ui-monospace,monospace" font-size="5.4" fill="#A6A39B">CREDENTIALS</text>
      ${lines(120, 126, 42, 6, 7, '#8A867E', 2.4)}
      <text x="180" y="28" font-family="ui-monospace,monospace" font-size="6.2" font-weight="700" fill="#E03C28">EXECUTIVE BIOGRAPHY</text>
      <text x="180" y="42" font-family="Georgia,Songti SC,serif" font-size="9.5" font-weight="700" fill="#111111">人机协同系统与信息设计专家</text>
      ${lines(180, 50, 98, 7, 6.2, '#4A4945', 2.5)}
      ${lines(180, 102, 98, 6, 6.2, '#4A4945', 2.5)}
      <text x="180" y="152" font-family="ui-monospace,monospace" font-size="6.2" font-weight="700" fill="#111111">SIGNATURE SPEAKING TOPICS</text>
      ${[0, 1, 2].map((i) => `
        <rect x="180" y="${158 + i * 18}" width="98" height="14" rx="2" fill="#FAF8F4" stroke="#DCD8CE"/>
        <rect x="185" y="${163 + i * 18}" width="78" height="3.2" fill="#2E2D2A"/>
      `).join('')}
      <line x1="180" y1="220" x2="278" y2="220" stroke="#DCD8CE"/>
      <text x="180" y="232" font-family="ui-monospace,monospace" font-size="5.4" fill="#7A766E">MEDIA / BOOKING: press@lin.studio</text>
    `,
    `${gRect(111, 9, 60, 240)}${gRect(178, 18, 102, 222)}${gTag(114, 21, '34%')}${gTag(180, 30, '66% 3RD-PERSON BIO')}`
  );

  RENDERERS['specimen-dp-formal-press-release'] = () => a4Frame(
    `
      <text x="122" y="23" font-family="ui-monospace,monospace" font-size="6.5" font-weight="800" fill="#E03C28">FOR IMMEDIATE RELEASE</text>
      <text x="278" y="23" text-anchor="end" font-family="ui-monospace,monospace" font-size="5.5" fill="#66625B">MEDIA: press@acme.io</text>
      <line x1="122" y1="28" x2="278" y2="28" stroke="#111111" stroke-width="1.4"/>
      <text x="122" y="44" font-family="Georgia,Songti SC,serif" font-size="10.5" font-weight="700" fill="#111111">Domain Gallery v3.0 正式开源发布</text>
      <text x="122" y="55" font-family="Georgia,Songti SC,serif" font-style="italic" font-size="7" fill="#55524C">覆盖七大领域 500+ 规范实例，树立 AI 时代人机协同检索新标准</text>
      <text x="122" y="72" font-family="ui-monospace,monospace" font-size="6" font-weight="800" fill="#111111">SHANGHAI, Dec 19, 2026 —</text>
      ${lines(122, 78, 156, 5, 6, '#4A4945', 2.5)}
      <rect x="122" y="112" width="3" height="28" fill="#E03C28"/>
      ${lines(130, 114, 148, 4, 6, '#2E2D2A', 2.6)}
      ${lines(122, 148, 156, 5, 6, '#4A4945', 2.5)}
      <line x1="122" y1="184" x2="278" y2="184" stroke="#DCD8CE"/>
      <text x="122" y="195" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#111111">ABOUT THE ORGANIZATION (BOILERPLATE)</text>
      ${lines(122, 201, 156, 3, 5.8, '#7A766E', 2.3)}
      <text x="200" y="234" text-anchor="middle" font-family="ui-monospace,monospace" font-size="8" font-weight="800" fill="#111111"># # #</text>
    `,
    `${gRect(122, 15, 156, 14)}${gRect(122, 186, 156, 36)}${gTag(124, 68, 'DATELINE')}${gTag(124, 224, 'BOILERPLATE + ###')}`
  );

  RENDERERS['specimen-dp-formal-policy-memo'] = () => a4Frame(
    `
      <rect x="118" y="16" width="164" height="34" fill="#F5F3EE" stroke="#111111" stroke-width="0.9"/>
      <text x="124" y="27" font-family="ui-monospace,monospace" font-size="6.8" font-weight="800" fill="#111111">POL-SEC-012 · AI GOVERNANCE</text>
      <text x="124" y="37" font-family="ui-monospace,monospace" font-size="5.4" fill="#55524C">VER: 2.1 · EFFECTIVE: 2026-12-01 · OWNER: Legal</text>
      <text x="124" y="45" font-family="ui-monospace,monospace" font-size="5.4" fill="#55524C">SCOPE: All Full-Time &amp; Contractor Personnel</text>
      <text x="118" y="64" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#111111">1. PURPOSE &amp; APPLICABILITY</text>
      ${lines(118, 70, 164, 4, 5.8, '#55524C', 2.4)}
      <rect x="118" y="98" width="164" height="32" fill="#FEF2F2" stroke="#DC2626" stroke-width="0.8"/>
      <rect x="118" y="98" width="3.5" height="32" fill="#DC2626"/>
      <text x="126" y="109" font-family="ui-monospace,monospace" font-size="6" font-weight="800" fill="#991B1B">MANDATORY PROHIBITION</text>
      ${lines(126, 114, 150, 2, 5.5, '#7F1D1D', 2.4)}
      <text x="118" y="144" font-family="ui-monospace,monospace" font-size="6.5" font-weight="700" fill="#111111">2. DIRECTIVES &amp; ENFORCEMENT</text>
      ${lines(118, 150, 164, 6, 5.8, '#55524C', 2.4)}
      <text x="118" y="196" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#111111">REVISION HISTORY</text>
      <rect x="118" y="201" width="164" height="34" fill="#FAF8F4" stroke="#DCD8CE"/>
      ${lines(123, 207, 154, 4, 6.5, '#66625B', 2.4)}
    `,
    `${gRect(118, 16, 164, 34)}${gRect(118, 196, 164, 40)}${gTag(122, 26, 'DOC CONTROL')}${gTag(122, 208, 'AUDIT TRAIL')}`
  );

  RENDERERS['specimen-dp-formal-sow-deliverables'] = () => a4Frame(
    `
      <text x="118" y="24" font-family="Helvetica Neue,sans-serif" font-size="9.5" font-weight="800" fill="#111111">STATEMENT OF WORK (SOW)</text>
      <text x="118" y="33" font-family="ui-monospace,monospace" font-size="5.5" fill="#66625B">REF: MSA-2026-04 · CLIENT: Acme · PHASE 1–3</text>
      <line x1="118" y1="38" x2="282" y2="38" stroke="#111111" stroke-width="1.2"/>
      <text x="118" y="49" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#111111">1. DELIVERABLES &amp; ACCEPTANCE CRITERIA</text>
      <rect x="118" y="54" width="164" height="11" fill="#141518"/>
      <text x="122" y="61.5" font-family="ui-monospace,monospace" font-size="5.2" fill="#FFFFFF">DELIVERABLE</text>
      <text x="184" y="61.5" font-family="ui-monospace,monospace" font-size="5.2" fill="#FFFFFF">ACCEPTANCE</text>
      <text x="258" y="61.5" font-family="ui-monospace,monospace" font-size="5.2" fill="#FFFFFF">DATE</text>
      ${Array.from({ length: 4 }).map((_, i) => `
        <rect x="118" y="${65 + i * 14}" width="164" height="14" fill="${i % 2 === 0 ? '#FAF8F4' : '#FFFFFF'}" stroke="#ECE9E1"/>
        <rect x="122" y="${70 + i * 14}" width="54" height="3" fill="#111111"/>
        <rect x="184" y="${70 + i * 14}" width="66" height="3" fill="#66625B"/>
        <rect x="258" y="${70 + i * 14}" width="18" height="3" fill="#E03C28"/>
      `).join('')}
      <text x="118" y="134" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#111111">2. PAYMENT MILESTONES</text>
      ${[
        { m: 'M1 Kickoff (30%)', a: '¥54,000' },
        { m: 'M2 UAT Sign-off (40%)', a: '¥72,000' },
        { m: 'M3 Final Go-Live (30%)', a: '¥54,000' },
      ].map((r, i) => `
        <rect x="118" y="${139 + i * 13}" width="164" height="12" fill="#F5F3EE"/>
        <text x="122" y="${147 + i * 13}" font-family="Helvetica Neue,sans-serif" font-size="5.8" fill="#2E2D2A">${r.m}</text>
        <text x="278" y="${147 + i * 13}" text-anchor="end" font-family="ui-monospace,monospace" font-size="6" font-weight="700" fill="#111111">${r.a}</text>
      `).join('')}
      <rect x="118" y="182" width="164" height="22" rx="2" fill="#FCECE9" stroke="#E03C28" stroke-width="0.7"/>
      <text x="123" y="191" font-family="ui-monospace,monospace" font-size="5.4" font-weight="700" fill="#8F1D11">OUT OF SCOPE &amp; CHANGE ORDER REQUIRED</text>
      ${lines(123, 196, 150, 1, 5, '#8F1D11', 2.2)}
      <line x1="118" y1="226" x2="192" y2="226" stroke="#111111"/>
      <line x1="208" y1="226" x2="282" y2="226" stroke="#111111"/>
      <text x="118" y="235" font-family="ui-monospace,monospace" font-size="5.2" fill="#7A766E">Client Approval</text>
      <text x="208" y="235" font-family="ui-monospace,monospace" font-size="5.2" fill="#7A766E">Provider Approval</text>
    `,
    `${gRect(118, 54, 164, 68)}${gRect(118, 139, 164, 40)}${gTag(122, 64, 'ACCEPTANCE TABLE')}${gTag(122, 149, 'MILESTONES')}`
  );

  RENDERERS['specimen-dp-formal-certificate-award'] = () => landscapePrintFrame(
    `
      <rect x="28" y="27" width="344" height="195" fill="none" stroke="#141518" stroke-width="1.8"/>
      <rect x="33" y="32" width="334" height="185" fill="none" stroke="#C5A059" stroke-width="0.9"/>
      <circle cx="200" cy="54" r="9" fill="none" stroke="#C5A059" stroke-width="1.4"/>
      <circle cx="200" cy="54" r="4" fill="#141518"/>
      <text x="200" y="76" text-anchor="middle" font-family="ui-monospace,monospace" font-size="7" font-weight="700" fill="#7A766E" letter-spacing="2.2">CERTIFICATE OF ACHIEVEMENT</text>
      <text x="200" y="92" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="7.5" fill="#66625B">This credential is proudly presented to</text>
      <text x="200" y="120" text-anchor="middle" font-family="Georgia,Songti SC,serif" font-size="22" font-weight="700" fill="#111111">Lin Chen</text>
      <line x1="126" y1="128" x2="274" y2="128" stroke="#C5A059" stroke-width="1"/>
      <text x="200" y="144" text-anchor="middle" font-family="Helvetica Neue,PingFang SC,sans-serif" font-size="8" fill="#4A4945">for distinguished mastery in Structured Design Systems &amp; AI Architecture</text>
      <circle cx="200" cy="182" r="16" fill="#C5A059" opacity="0.2" stroke="#C5A059" stroke-width="1.4"/>
      <circle cx="200" cy="182" r="11" fill="none" stroke="#C5A059" stroke-dasharray="2,1.5"/>
      <text x="200" y="185" text-anchor="middle" font-family="ui-monospace,monospace" font-size="6" font-weight="800" fill="#8C6A22">SEAL</text>
      <line x1="66" y1="186" x2="148" y2="186" stroke="#111111" stroke-width="0.9"/>
      <text x="107" y="196" text-anchor="middle" font-family="ui-monospace,monospace" font-size="5.8" fill="#66625B">Program Director</text>
      <line x1="252" y1="186" x2="334" y2="186" stroke="#111111" stroke-width="0.9"/>
      <text x="293" y="196" text-anchor="middle" font-family="ui-monospace,monospace" font-size="5.8" fill="#66625B">Board Chair · Dec 2026</text>
      <text x="200" y="211" text-anchor="middle" font-family="ui-monospace,monospace" font-size="5.2" fill="#8A867E">CREDENTIAL ID: CERT-2026-8842-V3</text>
    `,
    `<line x1="200" y1="27" x2="200" y2="222" stroke="#E03C28" stroke-dasharray="3,2" stroke-width="0.9"/>${gRect(28, 27, 344, 195)}${gTag(206, 46, 'CENTER SYMMETRY')}`,
    '#FAF8F3',
    'CERTIFICATE'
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

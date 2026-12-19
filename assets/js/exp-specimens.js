(function () {
  'use strict';

  var svgUid = 0;
  function uid(prefix) {
    svgUid += 1;
    return prefix + '-' + svgUid;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function tierParams(tier) {
    if (tier === 'small') {
      return {
        key: 'small',
        label: 'n=200',
        n: 200,
        seScale: 2.35,
        mde: 8.6,
        power: 24,
        pVal: '0.28',
        pSig: false,
        ciHalf: 3.9,
        srmP: '0.41',
        srmBad: false,
        qualN: 4,
      };
    }
    if (tier === 'large') {
      return {
        key: 'large',
        label: 'n=50k',
        n: 50000,
        seScale: 0.42,
        mde: 0.55,
        power: 99,
        pVal: '0.0004',
        pSig: true,
        ciHalf: 0.42,
        srmP: '0.0001',
        srmBad: true,
        qualN: 28,
      };
    }
    return {
      key: 'medium',
      label: 'n=5k',
      n: 5000,
      seScale: 1.0,
      mde: 1.72,
      power: 81,
      pVal: '0.018',
      pSig: true,
      ciHalf: 1.15,
      srmP: '0.0008',
      srmBad: true,
      qualN: 12,
    };
  }

  function bellPath(cx, sigma, baseY, peakH, xMin, xMax) {
    var pts = [];
    var steps = 36;
    for (var i = 0; i <= steps; i++) {
      var x = xMin + ((xMax - xMin) * i) / steps;
      var z = (x - cx) / sigma;
      var y = baseY - peakH * Math.exp(-0.5 * z * z);
      pts.push((i === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1));
    }
    return pts.join(' ');
  }

  function bellArea(cx, sigma, baseY, peakH, xMin, xMax) {
    return (
      bellPath(cx, sigma, baseY, peakH, xMin, xMax) +
      ' L' +
      xMax.toFixed(1) +
      ' ' +
      baseY.toFixed(1) +
      ' L' +
      xMin.toFixed(1) +
      ' ' +
      baseY.toFixed(1) +
      ' Z'
    );
  }

  function wrapFrame(title, badge, badgeCls, bodyHtml, opts) {
    var o = opts || {};
    var riskHtml = o.invalidationNote
      ? '<div class="exp-risk-note">' + esc(o.invalidationNote) + '</div>'
      : '';
    return (
      '<div class="exp-stage">' +
      '<div class="exp-frame' +
      (o.isTrap ? ' is-trap' : '') +
      '">' +
      '<div class="exp-head">' +
      '<span class="exp-head-title">' +
      esc(title) +
      '</span>' +
      '<span class="exp-tag ' +
      (badgeCls || '') +
      '">' +
      esc(badge) +
      '</span>' +
      '</div>' +
      '<div class="exp-body' +
      (o.isSvg ? ' is-svg' : '') +
      '">' +
      bodyHtml +
      '</div>' +
      riskHtml +
      '</div>' +
      '</div>'
    );
  }

  function svgBox(inner, viewBox) {
    return (
      '<svg class="exp-svg" viewBox="' +
      (viewBox || '0 0 260 128') +
      '" preserveAspectRatio="xMidYMid meet">' +
      inner +
      '</svg>'
    );
  }

  function arrowDef(id, color) {
    return (
      '<defs><marker id="' +
      id +
      '" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">' +
      '<path d="M1,1 L7,4 L1,7 Z" fill="' +
      color +
      '"/></marker></defs>'
    );
  }

  var RENDERERS = {
    'specimen-exp-onl-ab-classic': function (t, o) {
      var sig = Math.max(9, Math.min(34, 17 * t.seScale));
      var h = Math.max(40, Math.min(72, 62 / Math.sqrt(t.seScale)));
      var cX = 112;
      var tX = 152;
      var svg = svgBox(
        '<line x1="16" y1="104" x2="246" y2="104" stroke="#CBD5E1" stroke-width="1"/>' +
          '<path d="' + bellArea(cX, sig, 104, h, 20, 242) + '" fill="#94A3B8" fill-opacity="0.22"/>' +
          '<path d="' + bellPath(cX, sig, 104, h, 20, 242) + '" fill="none" stroke="#64748B" stroke-width="1.6"/>' +
          '<path d="' + bellArea(tX, sig, 104, h, 20, 242) + '" fill="#0F766E" fill-opacity="0.24"/>' +
          '<path d="' + bellPath(tX, sig, 104, h, 20, 242) + '" fill="none" stroke="#0F766E" stroke-width="1.8"/>' +
          '<line x1="' + cX + '" y1="22" x2="' + cX + '" y2="104" stroke="#64748B" stroke-dasharray="2 2" stroke-width="1"/>' +
          '<line x1="' + tX + '" y1="22" x2="' + tX + '" y2="104" stroke="#0F766E" stroke-dasharray="2 2" stroke-width="1"/>' +
          '<line x1="' + cX + '" y1="24" x2="' + tX + '" y2="24" stroke="#0F172A" stroke-width="1.2"/>' +
          '<text x="132" y="19" text-anchor="middle" font-size="8" font-weight="700" fill="#0F172A">Δ=+2.4% · p=' + t.pVal + '</text>' +
          '<text x="48" y="118" font-size="7.5" fill="#64748B">Control A (50%)</text>' +
          '<text x="150" y="118" font-size="7.5" font-weight="700" fill="#0F766E">Treatment B (50%)</text>'
      );
      return wrapFrame('Classic A/B Distribution', t.label + (t.pSig ? ' · 显著' : ' · 功效不足'), t.pSig ? '' : 'is-amber', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-onl-multivariate': function (t, o) {
      var perCell = Math.round(t.n / 4);
      var cells = [
        { lbl: 'A1×B1', val: '4.1%', hi: false },
        { lbl: 'A1×B2', val: '4.3%', hi: false },
        { lbl: 'A2×B1', val: '4.2%', hi: false },
        { lbl: 'A2×B2 ★', val: '6.8%', hi: true },
      ];
      var rects = cells
        .map(function (c, i) {
          var x = 22 + (i % 2) * 108;
          var y = 16 + Math.floor(i / 2) * 44;
          return (
            '<rect x="' + x + '" y="' + y + '" width="100" height="36" rx="4" fill="' + (c.hi ? '#CCFBF1' : '#F1F5F9') + '" stroke="' + (c.hi ? '#0F766E' : '#CBD5E1') + '" stroke-width="' + (c.hi ? '1.6' : '1') + '"/>' +
            '<text x="' + (x + 8) + '" y="' + (y + 14) + '" font-size="7.5" font-weight="700" fill="' + (c.hi ? '#0F766E' : '#475569') + '">' + c.lbl + '</text>' +
            '<text x="' + (x + 92) + '" y="' + (y + 28) + '" text-anchor="end" font-size="11" font-weight="800" fill="#0F172A">' + c.val + '</text>' +
            '<text x="' + (x + 8) + '" y="' + (y + 28) + '" font-size="6.8" fill="#64748B">n=' + perCell + '/格</text>'
          );
        })
        .join('');
      var svg = svgBox(
        rects +
          '<text x="130" y="118" text-anchor="middle" font-size="7.5" fill="#0F766E" font-weight="700">交互效应 +2.4pp · 每格样本 ' + perCell + (perCell < 400 ? ' (过稀!)' : ' (充足)') + '</text>'
      );
      return wrapFrame('2×2 Factorial MVT Grid', '4 Cells · ' + t.label, perCell < 400 ? 'is-amber' : 'is-indigo', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-onl-stratified': function (t, o) {
      var strata = [
        { name: '鲸鱼层 (Top 5%)', y: 18, wC: 48, wT: 50 },
        { name: '中腰层 (35%)', y: 50, wC: 50, wT: 50 },
        { name: '长尾层 (60%)', y: 82, wC: 51, wT: 49 },
      ];
      var rows = strata
        .map(function (s) {
          return (
            '<text x="10" y="' + (s.y + 12) + '" font-size="7.5" font-weight="700" fill="#334155">' + s.name + '</text>' +
            '<rect x="96" y="' + s.y + '" width="' + (s.wC * 1.45) + '" height="16" rx="2" fill="#94A3B8"/>' +
            '<rect x="' + (96 + s.wC * 1.45 + 3) + '" y="' + s.y + '" width="' + (s.wT * 1.45) + '" height="16" rx="2" fill="#0F766E"/>' +
            '<text x="130" y="' + (s.y + 11) + '" text-anchor="middle" font-size="7" fill="#FFF" font-weight="700">A ' + s.wC + '%</text>' +
            '<text x="205" y="' + (s.y + 11) + '" text-anchor="middle" font-size="7" fill="#FFF" font-weight="700">B ' + s.wT + '%</text>'
          );
        })
        .join('');
      var seGain = t.key === 'small' ? '方差 -38% (防鲸鱼偏斜)' : '方差 -32% · SMD=0.01';
      var svg = svgBox(rows + '<text x="130" y="118" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0F766E">' + seGain + '</text>');
      return wrapFrame('Stratified 50/50 Balance', t.label + ' · 层内随机', '', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-onl-cluster-geo': function (t, o) {
      var clusters = [
        { cx: 52, cy: 42, r: 24, treat: true, lbl: '城A (T)' },
        { cx: 122, cy: 38, r: 22, treat: false, lbl: '城B (C)' },
        { cx: 196, cy: 44, r: 25, treat: true, lbl: '城C (T)' },
        { cx: 86, cy: 88, r: 22, treat: false, lbl: '城D (C)' },
        { cx: 162, cy: 88, r: 22, treat: true, lbl: '城E (T)' },
      ];
      var effK = t.key === 'small' ? 6 : t.key === 'medium' ? 16 : 40;
      var nodes = clusters
        .map(function (c) {
          return (
            '<circle cx="' + c.cx + '" cy="' + c.cy + '" r="' + c.r + '" fill="' + (c.treat ? '#CCFBF1' : '#E2E8F0') + '" stroke="' + (c.treat ? '#0F766E' : '#64748B') + '" stroke-width="1.5" stroke-dasharray="3 2"/>' +
            '<text x="' + c.cx + '" y="' + (c.cy + 3) + '" text-anchor="middle" font-size="7.5" font-weight="700" fill="' + (c.treat ? '#0F766E' : '#334155') + '">' + c.lbl + '</text>'
          );
        })
        .join('');
      var svg = svgBox(
        nodes +
          '<text x="130" y="122" text-anchor="middle" font-size="7.4" font-weight="700" fill="#0F172A">有效聚类数 K=' + effK + ' · 物理隔绝跨城串扰 (ICC校正)</text>'
      );
      return wrapFrame('Cluster / Geo-Lift Map', 'K=' + effK + ' 城 · ' + t.label, 'is-indigo', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-onl-switchback': function (t, o) {
      var blocks = ['A', 'B', 'B', 'A', 'B', 'A'];
      var nBlocks = t.key === 'small' ? 12 : t.key === 'medium' ? 48 : 168;
      var bars = blocks
        .map(function (b, i) {
          var x = 14 + i * 39;
          var isT = b === 'B';
          return (
            '<rect x="' + x + '" y="26" width="32" height="52" rx="3" fill="' + (isT ? '#0F766E' : '#94A3B8') + '" fill-opacity="0.85"/>' +
            '<rect x="' + x + '" y="26" width="7" height="52" fill="#F59E0B" fill-opacity="0.65"/>' +
            '<text x="' + (x + 19) + '" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#FFF">' + b + '</text>' +
            '<text x="' + (x + 16) + '" y="91" text-anchor="middle" font-size="6.8" fill="#64748B">T' + (i + 1) + '</text>'
          );
        })
        .join('');
      var svg = svgBox(
        '<text x="14" y="18" font-size="7.5" fill="#B45309" font-weight="700">■ 橙条=15min 清洗期 (Washout 剔除遗留单)</text>' +
          bars +
          '<text x="130" y="114" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0F172A">随机时间片数=' + nBlocks + ' · 同城免空间串扰</text>'
      );
      return wrapFrame('Switchback Time Blocks', nBlocks + ' 片 · ' + t.label, 'is-amber', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-onl-cuped-variance': function (t, o) {
      var rawW = Math.min(82, 42 * t.seScale);
      var cupedW = rawW * 0.62;
      var svg = svgBox(
        '<line x1="130" y1="14" x2="130" y2="104" stroke="#CBD5E1" stroke-dasharray="3 2"/>' +
          '<text x="16" y="34" font-size="7.5" fill="#64748B" font-weight="700">原始 A/B</text>' +
          '<line x1="' + (152 - rawW) + '" y1="44" x2="' + (152 + rawW) + '" y2="44" stroke="#94A3B8" stroke-width="3.5" stroke-linecap="round"/>' +
          '<circle cx="152" cy="44" r="3.5" fill="#475569"/>' +
          '<text x="16" y="72" font-size="7.5" fill="#0F766E" font-weight="700">CUPED 降噪</text>' +
          '<line x1="' + (152 - cupedW) + '" y1="82" x2="' + (152 + cupedW) + '" y2="82" stroke="#0F766E" stroke-width="4" stroke-linecap="round"/>' +
          '<circle cx="152" cy="82" r="4" fill="#0F766E"/>' +
          '<text x="130" y="116" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0F766E">Var 降 42% (ρ=0.65) · 等效白赚 1.7x 流量</text>'
      );
      return wrapFrame('CUPED CI Compression', t.label + ' · Var -42%', '', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-onl-canary-rollout': function (t, o) {
      var steps = [
        { x: 16, h: 16, lbl: '1%' },
        { x: 64, h: 28, lbl: '5%' },
        { x: 112, h: 48, lbl: '25%' },
        { x: 160, h: 68, lbl: '50%' },
        { x: 208, h: 82, lbl: '100%' },
      ];
      var bars = steps
        .map(function (s, idx) {
          var col = idx === 2 ? '#2563EB' : '#0F766E';
          return (
            '<rect x="' + s.x + '" y="' + (98 - s.h) + '" width="34" height="' + s.h + '" rx="3" fill="' + col + '" fill-opacity="' + (0.28 + idx * 0.16).toFixed(2) + '" stroke="' + col + '"/>' +
            '<text x="' + (s.x + 17) + '" y="111" text-anchor="middle" font-size="7.5" font-weight="700" fill="#334155">' + s.lbl + '</text>'
          );
        })
        .join('');
      var svg = svgBox(
        '<line x1="12" y1="24" x2="248" y2="24" stroke="#BE123C" stroke-dasharray="3 2" stroke-width="1.2"/>' +
          '<text x="16" y="19" font-size="7.2" font-weight="700" fill="#BE123C">护栏红线: Crash &gt; 0.3% 自动回滚</text>' +
          bars +
          '<text x="130" y="124" text-anchor="middle" font-size="7" fill="#64748B">严禁跨阶混算均值 · ' + t.label + '</text>'
      );
      return wrapFrame('Progressive Canary Ramp', '1%→100% · ' + t.label, 'is-indigo', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-onl-holdout-longterm': function (t, o) {
      var svg = svgBox(
        '<polyline points="20,94 72,70 124,52 176,36 236,24" fill="none" stroke="#94A3B8" stroke-dasharray="4 3" stroke-width="1.5"/>' +
          '<polyline points="20,94 72,78 124,68 176,62 236,58" fill="none" stroke="#0F766E" stroke-width="2.2"/>' +
          '<text x="236" y="20" text-anchor="end" font-size="7.2" fill="#64748B">短期A/B累计宣称 +14%</text>' +
          '<text x="236" y="52" text-anchor="end" font-size="7.5" font-weight="700" fill="#0F766E">90天3%留出实测 +5.2%</text>' +
          '<text x="20" y="114" font-size="7" fill="#64748B">D1</text>' +
          '<text x="124" y="114" text-anchor="middle" font-size="7" fill="#64748B">D45</text>' +
          '<text x="236" y="114" text-anchor="end" font-size="7" fill="#64748B">D90 (' + t.label + ')</text>'
      );
      return wrapFrame('90-Day Global Holdout', '3% 留出 · ' + t.label, '', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-onl-mab-bandit': function (t, o) {
      var shareB = t.key === 'small' ? 58 : t.key === 'medium' ? 78 : 89;
      var shareA = 100 - shareB;
      var svg = svgBox(
        '<path d="M18,98 L18,54 C76,52 136,36 242,24 L242,98 Z" fill="#0F766E" fill-opacity="0.25"/>' +
          '<path d="M18,54 C76,52 136,36 242,24" fill="none" stroke="#0F766E" stroke-width="2"/>' +
          '<path d="M18,54 C76,58 136,74 242,88" fill="none" stroke="#94A3B8" stroke-width="1.6"/>' +
          '<text x="238" y="42" text-anchor="end" font-size="8" font-weight="800" fill="#0F766E">胜出臂 B → ' + shareB + '% 流量</text>' +
          '<text x="238" y="83" text-anchor="end" font-size="7.2" fill="#64748B">弱臂 A → ' + shareA + '% (保留探索)</text>' +
          '<text x="130" y="116" text-anchor="middle" font-size="7.3" fill="#334155">Thompson Sampling 动态收敛 · ' + t.label + '</text>'
      );
      return wrapFrame('Multi-Armed Bandit Flow', 'B=' + shareB + '% · ' + t.label, 'is-violet', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-onl-sequential-test': function (t, o) {
      var crossX = t.key === 'small' ? 228 : t.key === 'medium' ? 168 : 112;
      var svg = svgBox(
        '<path d="M18,16 Q105,30 242,46" fill="none" stroke="#2563EB" stroke-width="1.6" stroke-dasharray="4 2"/>' +
          '<path d="M18,108 Q105,94 242,78" fill="none" stroke="#2563EB" stroke-width="1.6" stroke-dasharray="4 2"/>' +
          '<line x1="18" y1="62" x2="242" y2="62" stroke="#CBD5E1" stroke-width="1"/>' +
          '<polyline points="18,62 56,55 92,48 ' + crossX + ',34" fill="none" stroke="#0F766E" stroke-width="2.2"/>' +
          '<circle cx="' + crossX + '" cy="34" r="4" fill="#0F766E"/>' +
          '<text x="240" y="20" text-anchor="end" font-size="7.2" fill="#2563EB" font-weight="700">随时有效边界 (Always-Valid α=0.05)</text>' +
          '<text x="130" y="120" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0F766E">mSPRT 合法提前停机点 · ' + t.label + '</text>'
      );
      return wrapFrame('Sequential mSPRT Bounds', t.label + ' · 合法盯盘', 'is-indigo', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-onl-aa-sanity': function (t, o) {
      var bars = [19, 21, 18, 22, 20, 19, 21, 20];
      var rects = bars
        .map(function (v, i) {
          var x = 22 + i * 27;
          var h = v * 2.8;
          return '<rect x="' + x + '" y="' + (96 - h) + '" width="20" height="' + h + '" rx="2" fill="#0F766E" fill-opacity="0.72"/>';
        })
        .join('');
      var svg = svgBox(
        '<line x1="16" y1="40" x2="244" y2="40" stroke="#64748B" stroke-dasharray="3 2"/>' +
          rects +
          '<text x="130" y="20" text-anchor="middle" font-size="7.6" font-weight="700" fill="#0F766E">100 次 A/A 空跑 p 值呈 [0,1] 均匀分布 (SRM PASS)</text>' +
          '<text x="130" y="114" text-anchor="middle" font-size="7.2" fill="#64748B">0.0 ──────── p-value 分布 ──────── 1.0 · ' + t.label + '</text>'
      );
      return wrapFrame('A/A Uniformity Check', 'PASS · ' + t.label, '', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-onl-interleaving': function (t, o) {
      var rows = [
        { pos: '#1', src: 'Ranker B', col: '#0F766E', click: true },
        { pos: '#2', src: 'Ranker A', col: '#64748B', click: false },
        { pos: '#3', src: 'Ranker B', col: '#0F766E', click: true },
        { pos: '#4', src: 'Ranker A', col: '#64748B', click: false },
      ];
      var html = rows
        .map(function (r, i) {
          var y = 14 + i * 24;
          return (
            '<rect x="18" y="' + y + '" width="224" height="19" rx="3" fill="' + (r.click ? '#F0FDFA' : '#F8FAFC') + '" stroke="' + r.col + '" stroke-width="1"/>' +
            '<text x="26" y="' + (y + 12.5) + '" font-size="7.5" font-weight="800" fill="' + r.col + '">' + r.pos + ' ' + r.src + '</text>' +
            '<text x="234" y="' + (y + 12.5) + '" text-anchor="end" font-size="7.3" font-weight="700" fill="' + (r.click ? '#0F766E' : '#94A3B8') + '">' + (r.click ? '✓ 用户点击 (+1)' : '曝光未点') + '</text>'
          );
        })
        .join('');
      var svg = svgBox(html + '<text x="130" y="120" text-anchor="middle" font-size="7.4" font-weight="700" fill="#0F766E">同页混排灵敏度 10–100x · ' + t.label + '</text>');
      return wrapFrame('Team-Draft Interleaving', 'B 胜率 64% · ' + t.label, '', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-cau-did': function (t, o) {
      var band = Math.max(3, Math.min(11, 5 * t.seScale));
      var svg = svgBox(
        '<line x1="126" y1="14" x2="126" y2="104" stroke="#B45309" stroke-dasharray="3 2" stroke-width="1.3"/>' +
          '<text x="128" y="22" font-size="7.2" font-weight="700" fill="#B45309">政策/改版上线</text>' +
          '<polyline points="20,84 74,76 126,68 182,60 238,52" fill="none" stroke="#64748B" stroke-width="1.8"/>' +
          '<polyline points="126,50 182,42 238,34" fill="none" stroke="#0F766E" stroke-dasharray="3 3" stroke-width="1.3"/>' +
          '<polyline points="20,66 74,58 126,50 182,28 238,16" fill="none" stroke="#0F766E" stroke-width="2.2"/>' +
          '<line x1="238" y1="16" x2="238" y2="34" stroke="#BE123C" stroke-width="2"/>' +
          '<text x="234" y="28" text-anchor="end" font-size="7.5" font-weight="800" fill="#BE123C">DiD 净增量 ±' + band.toFixed(0) + '%</text>' +
          '<text x="22" y="114" font-size="7.2" fill="#64748B">事前平行趋势验证</text>' +
          '<text x="238" y="114" text-anchor="end" font-size="7.2" fill="#0F766E">反事实差分 · ' + t.label + '</text>'
      );
      return wrapFrame('Difference-in-Differences', '平行趋势 · ' + t.label, 'is-indigo', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-cau-synth-control': function (t, o) {
      var svg = svgBox(
        '<line x1="124" y1="16" x2="124" y2="102" stroke="#B45309" stroke-dasharray="3 2"/>' +
          '<polyline points="20,76 58,64 92,70 124,56 178,50 236,46" fill="none" stroke="#64748B" stroke-dasharray="4 2" stroke-width="1.8"/>' +
          '<polyline points="20,75 58,65 92,69 124,56 178,34 236,20" fill="none" stroke="#0F766E" stroke-width="2.2"/>' +
          '<text x="20" y="18" font-size="7.2" font-weight="700" fill="#334155">合成上海 = 0.45杭州 + 0.35深圳 + 0.20南京</text>' +
          '<text x="236" y="34" text-anchor="end" font-size="7.5" font-weight="700" fill="#0F766E">反事实缺口</text>' +
          '<text x="130" y="116" text-anchor="middle" font-size="7.2" fill="#64748B">事前 RMSPE 极小 + 空间安慰剂检验 · ' + t.label + '</text>'
      );
      return wrapFrame('Synthetic Control Fit', '凸权重合成 · ' + t.label, 'is-indigo', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-cau-rdd': function (t, o) {
      var bw = t.key === 'small' ? 38 : t.key === 'medium' ? 24 : 15;
      var svg = svgBox(
        '<rect x="' + (130 - bw) + '" y="16" width="' + (bw * 2) + '" height="86" fill="#DBEAFE" fill-opacity="0.45"/>' +
          '<line x1="130" y1="14" x2="130" y2="104" stroke="#BE123C" stroke-dasharray="3 2" stroke-width="1.4"/>' +
          '<line x1="22" y1="88" x2="130" y2="66" stroke="#64748B" stroke-width="2"/>' +
          '<line x1="130" y1="36" x2="238" y2="18" stroke="#0F766E" stroke-width="2.2"/>' +
          '<circle cx="130" cy="66" r="3" fill="#FFF" stroke="#64748B" stroke-width="1.5"/>' +
          '<circle cx="130" cy="36" r="3.5" fill="#0F766E"/>' +
          '<text x="136" y="54" font-size="7.8" font-weight="800" fill="#BE123C">↑ 门槛跃迁 LATE</text>' +
          '<text x="130" y="118" text-anchor="middle" font-size="7.2" fill="#334155">硬门槛 Cutoff (如 650 分) · 带宽 ±' + bw + ' · ' + t.label + '</text>'
      );
      return wrapFrame('Regression Discontinuity', 'LATE · ' + t.label, 'is-indigo', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-cau-iv-instrument': function (t, o) {
      var a1 = uid('iv-a');
      var fStat = t.key === 'small' ? 'F=6.2 (弱工具!)' : t.key === 'medium' ? 'F=24.8 (强)' : 'F=142 (极强)';
      var svg = svgBox(
        arrowDef(a1, '#0F766E') +
          '<rect x="14" y="42" width="54" height="30" rx="5" fill="#DBEAFE" stroke="#2563EB"/>' +
          '<text x="41" y="55" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1D4ED8">Z 随机鼓励</text>' +
          '<text x="41" y="66" text-anchor="middle" font-size="6.5" fill="#1D4ED8">(工具变量)</text>' +
          '<rect x="102" y="42" width="54" height="30" rx="5" fill="#CCFBF1" stroke="#0F766E"/>' +
          '<text x="129" y="55" text-anchor="middle" font-size="7.5" font-weight="800" fill="#0F766E">D 实际使用</text>' +
          '<text x="129" y="66" text-anchor="middle" font-size="6.5" fill="#0F766E">2SLS 阶段1</text>' +
          '<rect x="190" y="42" width="54" height="30" rx="5" fill="#F1F5F9" stroke="#334155"/>' +
          '<text x="217" y="55" text-anchor="middle" font-size="7.5" font-weight="800" fill="#0F172A">Y 长期留存</text>' +
          '<text x="217" y="66" text-anchor="middle" font-size="6.5" fill="#475569">CACE 估计</text>' +
          '<line x1="68" y1="57" x2="99" y2="57" stroke="#0F766E" stroke-width="1.6" marker-end="url(#' + a1 + ')"/>' +
          '<line x1="156" y1="57" x2="187" y2="57" stroke="#0F766E" stroke-width="1.6" marker-end="url(#' + a1 + ')"/>' +
          '<path d="M41,42 Q129,6 217,42" fill="none" stroke="#BE123C" stroke-dasharray="3 2" stroke-width="1.2"/>' +
          '<text x="129" y="18" text-anchor="middle" font-size="7" font-weight="700" fill="#BE123C">✗ 排他性: Z 不可直接影响 Y</text>' +
          '<text x="130" y="112" text-anchor="middle" font-size="7.5" font-weight="700" fill="' + (t.key === 'small' ? '#BE123C' : '#0F766E') + '">第一阶段 ' + fStat + ' · ' + t.label + '</text>'
      );
      return wrapFrame('Instrumental Variable 2SLS', fStat, t.key === 'small' ? 'is-crimson' : 'is-indigo', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-cau-its-time': function (t, o) {
      var svg = svgBox(
        '<line x1="126" y1="14" x2="126" y2="104" stroke="#B45309" stroke-dasharray="3 2" stroke-width="1.3"/>' +
          '<polyline points="18,86 52,82 88,78 126,74" fill="none" stroke="#64748B" stroke-width="2"/>' +
          '<polyline points="126,74 182,68 240,62" fill="none" stroke="#94A3B8" stroke-dasharray="3 3" stroke-width="1.4"/>' +
          '<polyline points="126,52 182,38 240,22" fill="none" stroke="#0F766E" stroke-width="2.2"/>' +
          '<text x="132" y="64" font-size="7.2" font-weight="700" fill="#0F766E">↑ 水平跃迁 + 斜率拐点</text>' +
          '<text x="238" y="76" text-anchor="end" font-size="6.8" fill="#64748B">无干预外推基线</text>' +
          '<text x="130" y="118" text-anchor="middle" font-size="7.2" fill="#B45309">无并行对照组 · 需核查同期外部冲击 · ' + t.label + '</text>'
      );
      return wrapFrame('Interrupted Time Series', 'Level + Slope · ' + t.label, 'is-amber', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-cau-dag-backdoor': function (t, o) {
      var a1 = uid('dag-a');
      var svg = svgBox(
        arrowDef(a1, '#334155') +
          '<circle cx="130" cy="24" r="14" fill="#FEF3C7" stroke="#B45309" stroke-width="1.5"/>' +
          '<text x="130" y="27" text-anchor="middle" font-size="7.5" font-weight="800" fill="#B45309">Z 混淆</text>' +
          '<circle cx="48" cy="80" r="15" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.5"/>' +
          '<text x="48" y="83" text-anchor="middle" font-size="8" font-weight="800" fill="#0F766E">X 处理</text>' +
          '<circle cx="212" cy="80" r="15" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.5"/>' +
          '<text x="212" y="83" text-anchor="middle" font-size="8" font-weight="800" fill="#1D4ED8">Y 结果</text>' +
          '<line x1="118" y1="33" x2="62" y2="68" stroke="#334155" stroke-width="1.4" marker-end="url(#' + a1 + ')"/>' +
          '<line x1="142" y1="33" x2="198" y2="68" stroke="#334155" stroke-width="1.4" marker-end="url(#' + a1 + ')"/>' +
          '<line x1="64" y1="80" x2="194" y2="80" stroke="#0F766E" stroke-width="2" marker-end="url(#' + a1 + ')"/>' +
          '<text x="130" y="114" text-anchor="middle" font-size="7.4" font-weight="700" fill="#0F172A">后门准则: 必控 Z · 禁控中介与对撞 · ' + t.label + '</text>'
      );
      return wrapFrame('Causal DAG Backdoor', 'Pearl SCM · ' + t.label, 'is-indigo', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-cau-psm-matching': function (t, o) {
      var smd = t.key === 'small' ? '0.16 (偏高)' : t.key === 'medium' ? '0.06 (达标)' : '0.02 (极佳)';
      var svg = svgBox(
        '<path d="' + bellArea(98, 28, 96, 56, 20, 240) + '" fill="#94A3B8" fill-opacity="0.28"/>' +
          '<path d="' + bellArea(156, 28, 96, 56, 20, 240) + '" fill="#0F766E" fill-opacity="0.28"/>' +
          '<rect x="86" y="24" width="84" height="72" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-dasharray="3 2"/>' +
          '<text x="128" y="36" text-anchor="middle" font-size="7.2" font-weight="700" fill="#1D4ED8">共同支撑区 Overlap</text>' +
          '<text x="130" y="114" text-anchor="middle" font-size="7.4" font-weight="700" fill="#0F172A">匹配后 SMD=' + smd + ' · 无法防未观测混淆</text>'
      );
      return wrapFrame('Propensity Score Overlap', 'SMD ' + smd, t.key === 'small' ? 'is-amber' : 'is-indigo', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-cau-cohort-analysis': function (t, o) {
      var grid = [
        [100, 48, 36, 33, 32],
        [100, 52, 41, 39, null],
        [100, 58, 47, null, null],
      ];
      var cells = '';
      for (var r = 0; r < grid.length; r++) {
        cells += '<text x="12" y="' + (34 + r * 24) + '" font-size="7.2" font-weight="700" fill="#475569">M' + (r + 1) + ' 批</text>';
        for (var c = 0; c < 5; c++) {
          var v = grid[r][c];
          var x = 48 + c * 40;
          var y = 20 + r * 24;
          var bg = v == null ? '#F1F5F9' : v >= 50 ? '#0F766E' : v >= 40 ? '#14B8A6' : '#99F6E4';
          var fg = v == null ? '#94A3B8' : v >= 45 ? '#FFF' : '#0F172A';
          cells +=
            '<rect x="' + x + '" y="' + y + '" width="36" height="20" rx="2" fill="' + bg + '"/>' +
            '<text x="' + (x + 18) + '" y="' + (y + 13) + '" text-anchor="middle" font-size="7.5" font-weight="700" fill="' + fg + '">' + (v == null ? '未满' : v + '%') + '</text>';
        }
      }
      var svg = svgBox(cells + '<text x="130" y="114" text-anchor="middle" font-size="7.2" fill="#0F766E" font-weight="700">剥离批次质量 vs 生命周期老化 · ' + t.label + '</text>');
      return wrapFrame('Cohort Retention Matrix', '右删失掩码 · ' + t.label, '', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-cau-uplift-hte': function (t, o) {
      var quads = [
        { x: 18, y: 16, lbl: '可说服者 (+8.4%)', sub: '精准发券靶心', bg: '#CCFBF1', st: '#0F766E' },
        { x: 134, y: 16, lbl: '本来就买 (+0.1%)', sub: '省下补贴', bg: '#F1F5F9', st: '#64748B' },
        { x: 18, y: 62, lbl: '无动于衷 (0.0%)', sub: '勿浪费预算', bg: '#F8FAFC', st: '#94A3B8' },
        { x: 134, y: 62, lbl: '反感流失 (-4.2%)', sub: '严禁打扰!', bg: '#FFE4E6', st: '#BE123C' },
      ];
      var qHtml = quads
        .map(function (q) {
          return (
            '<rect x="' + q.x + '" y="' + q.y + '" width="108" height="38" rx="4" fill="' + q.bg + '" stroke="' + q.st + '"/>' +
            '<text x="' + (q.x + 8) + '" y="' + (q.y + 16) + '" font-size="7.5" font-weight="800" fill="' + q.st + '">' + q.lbl + '</text>' +
            '<text x="' + (q.x + 8) + '" y="' + (q.y + 30) + '" font-size="6.8" fill="#475569">' + q.sub + '</text>'
          );
        })
        .join('');
      var svg = svgBox(qHtml + '<text x="130" y="118" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0F172A">CATE 四象限 · Honest Causal Forest · ' + t.label + '</text>');
      return wrapFrame('Uplift / HTE Quadrants', 'CATE · ' + t.label, 'is-violet', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-cau-mmm-media': function (t, o) {
      var svg = svgBox(
        '<line x1="22" y1="98" x2="242" y2="98" stroke="#CBD5E1"/>' +
          '<line x1="22" y1="16" x2="22" y2="98" stroke="#CBD5E1"/>' +
          '<path d="M22,96 Q74,34 238,24" fill="none" stroke="#0F766E" stroke-width="2.2"/>' +
          '<path d="M22,96 Q110,58 238,48" fill="none" stroke="#2563EB" stroke-width="1.8"/>' +
          '<circle cx="116" cy="42" r="3.5" fill="#B45309"/>' +
          '<text x="122" y="38" font-size="7.2" font-weight="700" fill="#B45309">饱和拐点 (边际ROI骤降)</text>' +
          '<text x="130" y="116" text-anchor="middle" font-size="7.2" fill="#334155">Hill 饱和曲线 + Geo-Lift 贝叶斯校准 · ' + t.label + '</text>'
      );
      return wrapFrame('Bayesian MMM Saturation', 'Adstock + Hill · ' + t.label, 'is-amber', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-cau-placebo-test': function (t, o) {
      var paths = [
        'M20,64 L78,58 L130,68 L184,56 L238,62',
        'M20,64 L78,70 L130,58 L184,72 L238,66',
        'M20,64 L78,61 L130,66 L184,60 L238,58',
      ];
      var svg = svgBox(
        '<line x1="126" y1="14" x2="126" y2="104" stroke="#CBD5E1" stroke-dasharray="3 2"/>' +
          paths.map(function (p) { return '<path d="' + p + '" fill="none" stroke="#94A3B8" stroke-width="1.2"/>'; }).join('') +
          '<path d="M20,64 L78,63 L126,64 L184,36 L238,22" fill="none" stroke="#0F766E" stroke-width="2.4"/>' +
          '<text x="236" y="18" text-anchor="end" font-size="7.5" font-weight="800" fill="#0F766E">真实干预 (显著突出)</text>' +
          '<text x="236" y="82" text-anchor="end" font-size="7" fill="#64748B">灰线 = 安慰剂排列 (均归零)</text>' +
          '<text x="130" y="118" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0F172A">证伪通过: 安慰剂无假效应 · ' + t.label + '</text>'
      );
      return wrapFrame('Placebo Falsification', '证伪通过 · ' + t.label, '', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-cau-meta-synthesis': function (t, o) {
      var studies = [
        { y: 22, x: 146, w: 28, lbl: 'Exp 1' },
        { y: 40, x: 162, w: 22, lbl: 'Exp 2' },
        { y: 58, x: 138, w: 32, lbl: 'Exp 3' },
        { y: 76, x: 158, w: 20, lbl: 'Exp 4' },
      ];
      var rows = studies
        .map(function (s) {
          return (
            '<text x="14" y="' + (s.y + 3) + '" font-size="7.2" fill="#475569">' + s.lbl + '</text>' +
            '<line x1="' + (s.x - s.w) + '" y1="' + s.y + '" x2="' + (s.x + s.w) + '" y2="' + s.y + '" stroke="#64748B" stroke-width="1.4"/>' +
            '<rect x="' + (s.x - 3) + '" y="' + (s.y - 3) + '" width="6" height="6" fill="#2563EB"/>'
          );
        })
        .join('');
      var svg = svgBox(
        '<line x1="110" y1="12" x2="110" y2="104" stroke="#CBD5E1" stroke-dasharray="3 2"/>' +
          rows +
          '<polygon points="140,96 154,90 168,96 154,102" fill="#0F766E"/>' +
          '<text x="14" y="99" font-size="7.4" font-weight="800" fill="#0F766E">汇总效应</text>' +
          '<text x="242" y="99" text-anchor="end" font-size="7.2" font-weight="700" fill="#0F766E">I²=18% · 漏斗对称</text>' +
          '<text x="130" y="120" text-anchor="middle" font-size="7" fill="#64748B">Forest Plot 逆方差加权 · ' + t.label + '</text>'
      );
      return wrapFrame('Meta-Analysis Forest Plot', 'I²=18% · ' + t.label, 'is-indigo', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-qul-think-aloud': function (t, o) {
      var n = t.key === 'small' ? 5 : t.key === 'medium' ? 8 : 15;
      var pct = Math.round((1 - Math.pow(0.69, n)) * 100);
      var svg = svgBox(
        '<line x1="22" y1="96" x2="240" y2="96" stroke="#CBD5E1"/>' +
          '<path d="M22,96 Q68,26 238,18" fill="none" stroke="#0F766E" stroke-width="2.2"/>' +
          '<circle cx="' + (22 + Math.min(180, n * 12)) + '" cy="' + (96 - pct * 0.78).toFixed(1) + '" r="4.5" fill="#BE123C"/>' +
          '<text x="236" y="34" text-anchor="end" font-size="8" font-weight="800" fill="#0F766E">发现 ' + pct + '% 可用性障碍</text>' +
          '<text x="236" y="48" text-anchor="end" font-size="7" fill="#64748B">Nielsen 曲线: 1-(1-0.31)^n</text>' +
          '<text x="130" y="114" text-anchor="middle" font-size="7.4" font-weight="700" fill="#0F172A">n=' + n + ' 名真实用户有声操作 · 5 人即获 85%</text>'
      );
      return wrapFrame('Think-Aloud Discovery Curve', 'n=' + n + ' → ' + pct + '%', '', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-qul-five-second': function (t, o) {
      var recall = t.key === 'small' ? 76 : t.key === 'medium' ? 84 : 86;
      var body =
        '<div class="exp-kpi-row">' +
        '<div class="exp-kpi-box is-good"><div class="exp-kpi-lbl">5秒曝光</div><div class="exp-kpi-val">5.0s</div></div>' +
        '<div class="exp-kpi-box"><div class="exp-kpi-lbl">核心回忆准确</div><div class="exp-kpi-val">' + recall + '%</div></div>' +
        '<div class="exp-kpi-box"><div class="exp-kpi-lbl">陌生受试</div><div class="exp-kpi-val">' + (t.qualN * 2) + '人</div></div>' +
        '</div>' +
        '<div class="exp-foot-strip"><span>及格线: <strong>≥ 80% 说清做什么</strong></span><span>防知识诅咒</span></div>';
      return wrapFrame('5-Second Clarity Check', recall + '% 懂 · ' + t.label, recall >= 80 ? '' : 'is-amber', body, { invalidationNote: o.invalidationNote });
    },

    'specimen-exp-qul-tree-card-sort': function (t, o) {
      var dir = t.key === 'small' ? 74 : t.key === 'medium' ? 83 : 86;
      var svg = svgBox(
        '<rect x="92" y="12" width="76" height="18" rx="3" fill="#DBEAFE" stroke="#2563EB"/>' +
          '<text x="130" y="24" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1D4ED8">首页导航 Root</text>' +
          '<line x1="130" y1="30" x2="54" y2="54" stroke="#64748B"/>' +
          '<line x1="130" y1="30" x2="130" y2="54" stroke="#0F766E" stroke-width="1.8"/>' +
          '<line x1="130" y1="30" x2="206" y2="54" stroke="#64748B"/>' +
          '<rect x="20" y="54" width="68" height="20" rx="3" fill="#F1F5F9" stroke="#CBD5E1"/>' +
          '<text x="54" y="67" text-anchor="middle" font-size="7" fill="#64748B">误入 11%</text>' +
          '<rect x="96" y="54" width="68" height="20" rx="3" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.4"/>' +
          '<text x="130" y="67" text-anchor="middle" font-size="7.5" font-weight="800" fill="#0F766E">直达 ' + dir + '%</text>' +
          '<rect x="172" y="54" width="68" height="20" rx="3" fill="#F1F5F9" stroke="#CBD5E1"/>' +
          '<text x="206" y="67" text-anchor="middle" font-size="7" fill="#64748B">折返 ' + (89 - dir) + '%</text>' +
          '<text x="130" y="108" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0F172A">Card Sort 生成 → Tree Test 量化寻路 (n=' + (t.qualN * 2) + ')</text>'
      );
      return wrapFrame('Card Sort → Tree Test', '直达 ' + dir + '%', '', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-qul-diary-study': function (t, o) {
      var svg = svgBox(
        '<polyline points="20,30 68,46 120,76 176,54 236,38" fill="none" stroke="#0F766E" stroke-width="2.2"/>' +
          '<circle cx="20" cy="30" r="3.5" fill="#2563EB"/>' +
          '<circle cx="120" cy="76" r="4" fill="#BE123C"/>' +
          '<circle cx="236" cy="38" r="3.5" fill="#0F766E"/>' +
          '<text x="22" y="22" font-size="7" font-weight="700" fill="#2563EB">D1 尝鲜</text>' +
          '<text x="120" y="92" text-anchor="middle" font-size="7.2" font-weight="700" fill="#BE123C">D7 撞墙流失谷</text>' +
          '<text x="236" y="28" text-anchor="end" font-size="7" font-weight="700" fill="#0F766E">D21 习惯养成</text>' +
          '<text x="130" y="116" text-anchor="middle" font-size="7.2" fill="#475569">连续 21 天自然场景日志 · n=' + t.qualN + ' 人</text>'
      );
      return wrapFrame('21-Day Diary Journey', 'n=' + t.qualN + ' 人追踪', 'is-indigo', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-qul-contextual-inquiry': function (t, o) {
      var body =
        '<div class="exp-kpi-row is-2">' +
        '<div class="exp-kpi-box"><div class="exp-kpi-lbl">会议室口述需求</div><div class="exp-kpi-val" style="font-size:10px;color:#64748B;">“想要炫酷仪表盘”</div></div>' +
        '<div class="exp-kpi-box is-good"><div class="exp-kpi-lbl">工位真实土办法</div><div class="exp-kpi-val" style="font-size:10px;color:#0F766E;">每天手动拷 3 张表</div></div>' +
        '</div>' +
        '<div class="exp-foot-strip"><span>观察场次: <strong>' + t.qualN + ' 位从业者</strong></span><span>师徒跟岗 > 问卷</span></div>';
      return wrapFrame('Contextual Field Shadowing', 'n=' + t.qualN + ' 场跟岗', '', body, { invalidationNote: o.invalidationNote });
    },

    'specimen-exp-qul-session-replay': function (t, o) {
      var svg = svgBox(
        '<rect x="16" y="14" width="228" height="76" rx="4" fill="#F8FAFC" stroke="#CBD5E1"/>' +
          '<rect x="28" y="26" width="90" height="14" rx="2" fill="#E2E8F0"/>' +
          '<rect x="28" y="48" width="66" height="22" rx="3" fill="#FFE4E6" stroke="#BE123C" stroke-width="1.4"/>' +
          '<circle cx="62" cy="59" r="14" fill="#BE123C" fill-opacity="0.18"/>' +
          '<circle cx="62" cy="59" r="6" fill="#BE123C" fill-opacity="0.45"/>' +
          '<text x="104" y="62" font-size="7.5" font-weight="800" fill="#BE123C">×7 狂点无响应 (键盘遮挡)</text>' +
          '<text x="130" y="112" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0F172A">定向抽检 ' + (t.qualN * 3) + ' 段脱敏录像 · PII 全掩码</text>'
      );
      return wrapFrame('Session Replay Forensics', 'Rage-Click 定位', 'is-amber', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-qul-mom-test': function (t, o) {
      var body =
        '<div class="exp-kpi-row is-2">' +
        '<div class="exp-kpi-box is-bad"><div class="exp-kpi-lbl">✗ 禁问未来假设</div><div class="exp-kpi-val" style="font-size:9.5px;color:#BE123C;">“上线你会买吗?”</div></div>' +
        '<div class="exp-kpi-box is-good"><div class="exp-kpi-lbl">✓ 只追问过去事实</div><div class="exp-kpi-val" style="font-size:9.5px;color:#0F766E;">“上次花多少钱解决?”</div></div>' +
        '</div>' +
        '<div class="exp-foot-strip"><span>访谈量: <strong>' + t.qualN + ' 位决策人</strong></span><span>真实承诺 > 客套赞美</span></div>';
      return wrapFrame('The Mom Test Filter', 'n=' + t.qualN + ' 深访', '', body, { invalidationNote: o.invalidationNote });
    },

    'specimen-exp-qul-fake-door': function (t, o) {
      var ctr = t.key === 'small' ? '6.5%' : t.key === 'medium' ? '7.8%' : '8.1%';
      var lead = t.key === 'small' ? '13 人留资' : t.key === 'medium' ? '390 人留资' : '4,050 人留资';
      var svg = svgBox(
        '<rect x="18" y="20" width="96" height="64" rx="4" fill="#F8FAFC" stroke="#CBD5E1"/>' +
          '<text x="66" y="40" text-anchor="middle" font-size="7.5" font-weight="700" fill="#334155">未开发功能入口</text>' +
          '<rect x="30" y="50" width="72" height="22" rx="3" fill="#2563EB"/>' +
          '<text x="66" y="64" text-anchor="middle" font-size="7.5" font-weight="700" fill="#FFF">立即预约 CTA</text>' +
          '<text x="130" y="54" text-anchor="middle" font-size="12" fill="#0F766E">→</text>' +
          '<rect x="146" y="20" width="96" height="64" rx="4" fill="#F0FDFA" stroke="#0F766E"/>' +
          '<text x="194" y="42" text-anchor="middle" font-size="8" font-weight="800" fill="#0F766E">点击率 ' + ctr + '</text>' +
          '<text x="194" y="58" text-anchor="middle" font-size="7.3" fill="#334155">' + lead + '</text>' +
          '<text x="194" y="74" text-anchor="middle" font-size="6.8" fill="#0F766E">坦诚告知 + 早鸟券</text>' +
          '<text x="130" y="112" text-anchor="middle" font-size="7.2" fill="#64748B">0 行后端代码验证真实点击意向 · ' + t.label + '</text>'
      );
      return wrapFrame('Painted-Door Probe', 'CTR ' + ctr + ' · ' + t.label, 'is-indigo', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-qul-wizard-of-oz': function (t, o) {
      var body =
        '<div class="exp-kpi-row is-2">' +
        '<div class="exp-kpi-box is-good"><div class="exp-kpi-lbl">前端极简壳</div><div class="exp-kpi-val" style="font-size:10px;color:#0F766E;">AI 自动交付界面</div></div>' +
        '<div class="exp-kpi-box is-warn"><div class="exp-kpi-lbl">幕后真实引擎</div><div class="exp-kpi-val" style="font-size:10px;color:#B45309;">人工 10min 履约</div></div>' +
        '</div>' +
        '<div class="exp-foot-strip"><span>首批种子: <strong>' + t.qualN + ' 位付费试用</strong></span><span>先验复购再写算法</span></div>';
      return wrapFrame('Wizard of Oz Prototype', 'n=' + t.qualN + ' 种子闭环', 'is-amber', body, { invalidationNote: o.invalidationNote });
    },

    'specimen-exp-qul-van-westendorp': function (t, o) {
      var svg = svgBox(
        '<rect x="96" y="16" width="68" height="82" fill="#CCFBF1" fill-opacity="0.42"/>' +
          '<path d="M22,22 Q110,48 236,92" fill="none" stroke="#64748B" stroke-width="1.5"/>' +
          '<path d="M22,92 Q110,48 236,22" fill="none" stroke="#BE123C" stroke-width="1.6"/>' +
          '<path d="M22,38 Q128,62 236,94" fill="none" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="3 2"/>' +
          '<path d="M22,94 Q128,62 236,38" fill="none" stroke="#2563EB" stroke-width="1.5" stroke-dasharray="3 2"/>' +
          '<circle cx="130" cy="57" r="4" fill="#0F766E"/>' +
          '<text x="130" y="28" text-anchor="middle" font-size="7.3" font-weight="800" fill="#0F766E">可接受定价走廊 ¥49–¥99</text>' +
          '<text x="130" y="114" text-anchor="middle" font-size="7.2" fill="#334155">OPP 最优点 ¥69 · 样本 ' + Math.min(300, t.n) + '</text>'
      );
      return wrapFrame('Van Westendorp WTP', 'OPP ¥69', 'is-indigo', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-qul-kano-survey': function (t, o) {
      var kN = t.key === 'small' ? 45 : t.key === 'medium' ? 180 : 520;
      var kStatus = t.key === 'small' ? '分类易摇摆' : t.key === 'medium' ? '分类稳健' : '支持分群切片';
      var svg = svgBox(
        '<line x1="20" y1="60" x2="240" y2="60" stroke="#CBD5E1"/>' +
          '<line x1="130" y1="14" x2="130" y2="104" stroke="#CBD5E1"/>' +
          '<path d="M26,56 Q130,54 228,18" fill="none" stroke="#0F766E" stroke-width="2"/>' +
          '<line x1="34" y1="92" x2="226" y2="26" stroke="#2563EB" stroke-width="1.8"/>' +
          '<path d="M32,100 Q130,66 230,62" fill="none" stroke="#BE123C" stroke-width="2"/>' +
          '<text x="232" y="18" text-anchor="end" font-size="7.2" font-weight="700" fill="#0F766E">兴奋型 Delighter</text>' +
          '<text x="232" y="34" text-anchor="end" font-size="7.2" font-weight="700" fill="#2563EB">期望型 Linear</text>' +
          '<text x="232" y="74" text-anchor="end" font-size="7.2" font-weight="700" fill="#BE123C">基本型 Must-Be</text>' +
          '<text x="130" y="116" text-anchor="middle" font-size="7" fill="#64748B">正反双问排期 · n=' + kN + ' (' + kStatus + ')</text>'
      );
      return wrapFrame('Kano Feature Matrix', 'n=' + kN + ' · ' + kStatus, t.key === 'small' ? 'is-amber' : 'is-violet', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-qul-pre-mortem': function (t, o) {
      var body =
        '<div class="exp-kpi-row">' +
        '<div class="exp-kpi-box is-good"><div class="exp-kpi-lbl">预注册 OEC</div><div class="exp-kpi-val" style="font-size:10px;">' + t.label + ' 锁死</div></div>' +
        '<div class="exp-kpi-box is-warn"><div class="exp-kpi-lbl">假想死因</div><div class="exp-kpi-val" style="font-size:10px;">Top 3 红队</div></div>' +
        '<div class="exp-kpi-box is-bad"><div class="exp-kpi-lbl">退出红线</div><div class="exp-kpi-val" style="font-size:10px;">±' + t.mde + '%</div></div>' +
        '</div>' +
        '<div class="exp-foot-strip"><span>防线: <strong>彻底堵死事后改口</strong></span><span>功效 ' + t.power + '% 预登记</span></div>';
      return wrapFrame('Pre-Mortem & Pre-Reg', '预锁 ' + t.label, '', body, { invalidationNote: o.invalidationNote });
    },

    'specimen-exp-met-power-mde': function (t, o) {
      var markerX = t.key === 'small' ? 54 : t.key === 'medium' ? 142 : 216;
      var markerY = t.key === 'small' ? 76 : t.key === 'medium' ? 36 : 22;
      var svg = svgBox(
        '<line x1="22" y1="96" x2="242" y2="96" stroke="#CBD5E1"/>' +
          '<line x1="22" y1="36" x2="242" y2="36" stroke="#0F766E" stroke-dasharray="3 2"/>' +
          '<text x="26" y="32" font-size="7" font-weight="700" fill="#0F766E">80% 功效达标线</text>' +
          '<path d="M22,94 Q100,82 142,36 T238,20" fill="none" stroke="#2563EB" stroke-width="2.2"/>' +
          '<circle cx="' + markerX + '" cy="' + markerY + '" r="4.5" fill="' + (t.power >= 80 ? '#0F766E' : '#BE123C') + '"/>' +
          '<text x="130" y="114" text-anchor="middle" font-size="7.4" font-weight="800" fill="' + (t.power >= 80 ? '#0F766E' : '#BE123C') + '">' + t.label + ' → Power=' + t.power + '% · MDE=±' + t.mde + '%</text>'
      );
      return wrapFrame('Power & MDE Curve', 'Power ' + t.power + '%', t.power >= 80 ? '' : 'is-crimson', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-met-frequentist-ci': function (t, o) {
      var halfPx = Math.min(72, Math.round(t.ciHalf * 22));
      var estX = 148;
      var zeroX = 104;
      var sig = estX - halfPx > zeroX;
      var svg = svgBox(
        '<line x1="' + zeroX + '" y1="16" x2="' + zeroX + '" y2="98" stroke="#BE123C" stroke-dasharray="3 2" stroke-width="1.3"/>' +
          '<text x="' + zeroX + '" y="13" text-anchor="middle" font-size="7" font-weight="700" fill="#BE123C">H0: 0%</text>' +
          '<line x1="' + (estX - halfPx) + '" y1="56" x2="' + (estX + halfPx) + '" y2="56" stroke="' + (sig ? '#0F766E' : '#B45309') + '" stroke-width="4" stroke-linecap="round"/>' +
          '<circle cx="' + estX + '" cy="56" r="4.5" fill="' + (sig ? '#0F766E' : '#B45309') + '"/>' +
          '<text x="' + estX + '" y="44" text-anchor="middle" font-size="8" font-weight="800" fill="#0F172A">+2.0% ± ' + t.ciHalf + '%</text>' +
          '<text x="130" y="114" text-anchor="middle" font-size="7.4" font-weight="700" fill="' + (sig ? '#0F766E' : '#B45309') + '">' + (sig ? '95% CI 不跨零 (p=' + t.pVal + ')' : '95% CI 跨越零点 (不显著)') + ' · ' + t.label + '</text>'
      );
      return wrapFrame('Frequentist 95% CI', 'p=' + t.pVal + ' · ' + t.label, sig ? '' : 'is-amber', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-met-bayesian-prob': function (t, o) {
      var prob = t.key === 'small' ? 74 : t.key === 'medium' ? 96 : 99.8;
      var loss = t.key === 'small' ? '0.62%' : t.key === 'medium' ? '0.04%' : '0.002%';
      var sig = Math.max(10, 18 * t.seScale);
      var svg = svgBox(
        '<line x1="108" y1="14" x2="108" y2="98" stroke="#94A3B8" stroke-dasharray="3 2"/>' +
          '<path d="' + bellArea(146, sig, 98, 66, 108, 240) + '" fill="#0F766E" fill-opacity="0.32"/>' +
          '<path d="' + bellArea(146, sig, 98, 66, 20, 108) + '" fill="#BE123C" fill-opacity="0.22"/>' +
          '<path d="' + bellPath(146, sig, 98, 66, 20, 240) + '" fill="none" stroke="#0F172A" stroke-width="1.6"/>' +
          '<text x="236" y="24" text-anchor="end" font-size="8" font-weight="800" fill="#0F766E">P(B&gt;A) = ' + prob + '%</text>' +
          '<text x="130" y="114" text-anchor="middle" font-size="7.3" font-weight="700" fill="#334155">选错预期损失 Expected Loss = ' + loss + ' · ' + t.label + '</text>'
      );
      return wrapFrame('Bayesian Posterior & Loss', 'P(B>A) ' + prob + '%', prob >= 95 ? '' : 'is-amber', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-met-multiple-fdr': function (t, o) {
      var bonf = (0.05 / 20).toFixed(4);
      var svg = svgBox(
        '<line x1="20" y1="96" x2="240" y2="96" stroke="#CBD5E1"/>' +
          '<line x1="20" y1="96" x2="236" y2="26" stroke="#2563EB" stroke-dasharray="3 2" stroke-width="1.5"/>' +
          '<line x1="20" y1="84" x2="240" y2="84" stroke="#BE123C" stroke-dasharray="2 2" stroke-width="1.2"/>' +
          '<circle cx="42" cy="91" r="3.5" fill="#0F766E"/><circle cx="68" cy="86" r="3.5" fill="#0F766E"/>' +
          '<circle cx="96" cy="76" r="3.5" fill="#0F766E"/><circle cx="132" cy="54" r="3.5" fill="#94A3B8"/>' +
          '<circle cx="176" cy="36" r="3.5" fill="#94A3B8"/><circle cx="216" cy="22" r="3.5" fill="#94A3B8"/>' +
          '<text x="236" y="18" text-anchor="end" font-size="7.2" font-weight="700" fill="#2563EB">BH-FDR 斜线 (q=0.05)</text>' +
          '<text x="236" y="80" text-anchor="end" font-size="6.8" font-weight="700" fill="#BE123C">Bonferroni ' + bonf + '</text>' +
          '<text x="130" y="114" text-anchor="middle" font-size="7.2" fill="#0F172A">20 项检验未校正假阳性 64% → BH-FDR 控 5% · ' + t.label + '</text>'
      );
      return wrapFrame('BH-FDR vs Bonferroni', 'm=20 校正 · ' + t.label, 'is-indigo', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-met-nonparametric': function (t, o) {
      var resamples = t.key === 'small' ? 'B=5,000 置换' : 'B=5,000 Cluster Bootstrap';
      var svg = svgBox(
        '<path d="M22,96 C40,94 52,22 74,24 C100,28 124,78 238,94 L238,96 Z" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="1.6"/>' +
          '<line x1="74" y1="24" x2="74" y2="96" stroke="#0F766E" stroke-width="1.8"/>' +
          '<line x1="158" y1="74" x2="158" y2="96" stroke="#BE123C" stroke-width="1.8"/>' +
          '<text x="78" y="34" font-size="7.3" font-weight="700" fill="#0F766E">中位数 P50</text>' +
          '<text x="162" y="72" font-size="7.3" font-weight="700" fill="#BE123C">P95 长尾</text>' +
          '<text x="130" y="114" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0F172A">非正态偏态免假设 · ' + resamples + ' · ' + t.label + '</text>'
      );
      return wrapFrame('Bootstrap & Permutation', '无正态假设 · ' + t.label, '', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-met-sensitivity-bounds': function (t, o) {
      var ev = t.key === 'small' ? '1.35 (脆弱)' : t.key === 'medium' ? '2.45 (中等)' : '3.80 (稳健)';
      var svg = svgBox(
        '<line x1="22" y1="92" x2="238" y2="92" stroke="#CBD5E1"/>' +
          '<path d="M26,28 L108,46 L184,72 L232,92" fill="none" stroke="#0F766E" stroke-width="2.2"/>' +
          '<line x1="22" y1="72" x2="238" y2="72" stroke="#BE123C" stroke-dasharray="3 2"/>' +
          '<circle cx="184" cy="72" r="4" fill="#BE123C"/>' +
          '<text x="184" y="62" text-anchor="middle" font-size="7.4" font-weight="800" fill="#BE123C">推翻临界点</text>' +
          '<text x="130" y="114" text-anchor="middle" font-size="7.3" font-weight="700" fill="#0F172A">稳健阈值 E-Value = ' + ev + ' · ' + t.label + '</text>'
      );
      return wrapFrame('Sensitivity E-Value Bounds', 'E=' + ev, t.key === 'small' ? 'is-amber' : 'is-indigo', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-met-oec-guardrail': function (t, o) {
      var body =
        '<div class="exp-kpi-row">' +
        '<div class="exp-kpi-box is-good"><div class="exp-kpi-lbl">唯一 OEC</div><div class="exp-kpi-val">+2.4% ✓</div></div>' +
        '<div class="exp-kpi-box is-good"><div class="exp-kpi-lbl">护栏 P95延迟</div><div class="exp-kpi-val">-4ms ✓</div></div>' +
        '<div class="exp-kpi-box is-bad"><div class="exp-kpi-lbl">护栏 退订率</div><div class="exp-kpi-val">+0.9% ✗</div></div>' +
        '</div>' +
        '<div class="exp-foot-strip"><span>门禁判定: <strong style="color:#BE123C;">护栏触线 → 自动一票否决</strong></span><span>' + t.label + '</span></div>';
      return wrapFrame('OEC + Hard Guardrail Gate', '护栏一票否决', 'is-crimson', body, { invalidationNote: o.invalidationNote });
    },

    'specimen-exp-met-proxy-surrogate': function (t, o) {
      var a1 = uid('sur-a');
      var svg = svgBox(
        arrowDef(a1, '#0F766E') +
          '<rect x="14" y="34" width="66" height="40" rx="4" fill="#DBEAFE" stroke="#2563EB"/>' +
          '<text x="47" y="51" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1D4ED8">7天代理指数</text>' +
          '<text x="47" y="64" text-anchor="middle" font-size="6.6" fill="#1D4ED8">灵敏快反馈</text>' +
          '<line x1="80" y1="54" x2="112" y2="54" stroke="#0F766E" stroke-width="1.8" marker-end="url(#' + a1 + ')"/>' +
          '<rect x="115" y="34" width="52" height="40" rx="4" fill="#F0FDFA" stroke="#0F766E"/>' +
          '<text x="141" y="51" text-anchor="middle" font-size="7.3" font-weight="800" fill="#0F766E">RCT校准</text>' +
          '<text x="141" y="64" text-anchor="middle" font-size="6.6" fill="#0F766E">方向一致</text>' +
          '<line x1="167" y1="54" x2="196" y2="54" stroke="#0F766E" stroke-width="1.8" marker-end="url(#' + a1 + ')"/>' +
          '<rect x="199" y="34" width="48" height="40" rx="4" fill="#F1F5F9" stroke="#334155"/>' +
          '<text x="223" y="51" text-anchor="middle" font-size="7.5" font-weight="800" fill="#0F172A">1年LTV</text>' +
          '<text x="223" y="64" text-anchor="middle" font-size="6.6" fill="#475569">留出复核</text>' +
          '<text x="130" y="106" text-anchor="middle" font-size="7.2" fill="#475569">经历史随机实验校准，非观测拍脑袋 · ' + t.label + '</text>'
      );
      return wrapFrame('Surrogate Index Bridge', '短→长映射 · ' + t.label, 'is-indigo', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-met-ratio-delta': function (t, o) {
      var naiveW = Math.round(18 * t.seScale);
      var deltaW = Math.round(38 * t.seScale);
      var svg = svgBox(
        '<line x1="120" y1="16" x2="120" y2="96" stroke="#CBD5E1" stroke-dasharray="3 2"/>' +
          '<text x="14" y="36" font-size="7.2" font-weight="700" fill="#BE123C">朴素曝光二项 (错!)</text>' +
          '<line x1="' + (152 - naiveW) + '" y1="46" x2="' + (152 + naiveW) + '" y2="46" stroke="#BE123C" stroke-width="3.5"/>' +
          '<circle cx="152" cy="46" r="3" fill="#BE123C"/>' +
          '<text x="14" y="72" font-size="7.2" font-weight="700" fill="#0F766E">用户级 Delta 法 (正)</text>' +
          '<line x1="' + (152 - deltaW) + '" y1="82" x2="' + (152 + deltaW) + '" y2="82" stroke="#0F766E" stroke-width="4"/>' +
          '<circle cx="152" cy="82" r="3.5" fill="#0F766E"/>' +
          '<text x="130" y="114" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0F172A">CTR=总点击/总曝光 · 计入 Cov(X,Y) 防伪显著 · ' + t.label + '</text>'
      );
      return wrapFrame('Ratio Metric Delta SE', '修正 SE ×2.1 · ' + t.label, 'is-amber', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-met-trimmed-winsor': function (t, o) {
      var svg = svgBox(
        '<line x1="18" y1="94" x2="244" y2="94" stroke="#CBD5E1"/>' +
          '<path d="M22,94 Q46,18 92,72 T180,90" fill="#0F766E" fill-opacity="0.22" stroke="#0F766E" stroke-width="1.8"/>' +
          '<line x1="176" y1="18" x2="176" y2="94" stroke="#B45309" stroke-dasharray="3 2" stroke-width="1.5"/>' +
          '<circle cx="232" cy="91" r="4" fill="#BE123C"/>' +
          '<path d="M226,86 Q204,70 182,84" fill="none" stroke="#B45309" stroke-width="1.4" stroke-dasharray="2 2"/>' +
          '<text x="176" y="14" text-anchor="middle" font-size="7.2" font-weight="800" fill="#B45309">事前 99.5% 缩尾线</text>' +
          '<text x="232" y="80" text-anchor="end" font-size="6.8" fill="#BE123C">单笔鲸鱼大单</text>' +
          '<text x="130" y="114" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0F766E">压平重尾方差 -48% · 保留高客比例信号 · ' + t.label + '</text>'
      );
      return wrapFrame('Pre-Locked Winsorization', '99.5% 缩尾 · ' + t.label, '', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-met-novelty-primacy': function (t, o) {
      var svg = svgBox(
        '<line x1="20" y1="78" x2="240" y2="78" stroke="#CBD5E1" stroke-dasharray="3 2"/>' +
          '<path d="M22,22 Q74,28 134,64 T238,76" fill="none" stroke="#BE123C" stroke-width="2"/>' +
          '<path d="M22,96 Q74,90 134,60 T238,44" fill="none" stroke="#0F766E" stroke-width="2"/>' +
          '<text x="26" y="18" font-size="7.2" font-weight="700" fill="#BE123C">新奇效应: D1暴涨 → D21归零</text>' +
          '<text x="236" y="38" text-anchor="end" font-size="7.2" font-weight="700" fill="#0F766E">首因阵痛: D1跌 → D21真涨</text>' +
          '<text x="130" y="114" text-anchor="middle" font-size="7.2" fill="#334155">拆新客 vs 老客跑满 21 天走平再拍板 · ' + t.label + '</text>'
      );
      return wrapFrame('Novelty vs Primacy Decay', '21 天收敛 · ' + t.label, 'is-amber', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-met-evidence-pyramid': function (t, o) {
      var levels = [
        { y: 12, w: 68, lbl: '元分析 / 系统综述', bg: '#0F766E', fg: '#FFF' },
        { y: 31, w: 108, lbl: '随机对照实验 (RCT / A/B)', bg: '#14B8A6', fg: '#FFF' },
        { y: 50, w: 148, lbl: '准实验 (DiD / RDD / IV)', bg: '#3B82F6', fg: '#FFF' },
        { y: 69, w: 188, lbl: '观测队列 / 相关性分析', bg: '#CBD5E1', fg: '#0F172A' },
        { y: 88, w: 224, lbl: '个人直觉 / 幸存者轶事', bg: '#FFE4E6', fg: '#9F1239' },
      ];
      var rows = levels
        .map(function (l) {
          var x = 130 - l.w / 2;
          return (
            '<rect x="' + x + '" y="' + l.y + '" width="' + l.w + '" height="16" rx="2" fill="' + l.bg + '"/>' +
            '<text x="130" y="' + (l.y + 11) + '" text-anchor="middle" font-size="7.2" font-weight="700" fill="' + l.fg + '">' + l.lbl + '</text>'
          );
        })
        .join('');
      var svg = svgBox(rows + '<text x="130" y="118" text-anchor="middle" font-size="7" fill="#475569">证据等级匹配决策可逆性与代价 · ' + t.label + '</text>');
      return wrapFrame('Hierarchy of Evidence', '5 阶因果标尺', '', svg, { isSvg: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-trp-simpson': function (t, o) {
      var svg = svgBox(
        '<line x1="24" y1="88" x2="108" y2="54" stroke="#0F766E" stroke-width="2.2"/>' +
          '<line x1="146" y1="62" x2="232" y2="28" stroke="#0F766E" stroke-width="2.2"/>' +
          '<line x1="36" y1="36" x2="224" y2="88" stroke="#BE123C" stroke-dasharray="4 2" stroke-width="2.2"/>' +
          '<text x="58" y="54" font-size="7.2" font-weight="700" fill="#0F766E">子组1: B&gt;A ↗</text>' +
          '<text x="190" y="24" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0F766E">子组2: B&gt;A ↗</text>' +
          '<text x="130" y="76" text-anchor="middle" font-size="7.8" font-weight="800" fill="#BE123C">合并全局反变 A&gt;B ↘!</text>' +
          '<text x="130" y="114" text-anchor="middle" font-size="7.2" fill="#9F1239">权重比例失衡触发方向大反转 · ' + t.label + '</text>'
      );
      return wrapFrame('Simpson’s Paradox Reversal', '高危反转 · ' + t.label, 'is-crimson', svg, { isSvg: true, isTrap: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-trp-survivorship': function (t, o) {
      var svg = svgBox(
        '<rect x="18" y="22" width="116" height="68" rx="4" fill="#F1F5F9" stroke="#94A3B8" stroke-dasharray="3 2"/>' +
          '<text x="76" y="48" text-anchor="middle" font-size="8" font-weight="700" fill="#64748B">已流失 / 阵亡分母</text>' +
          '<text x="76" y="64" text-anchor="middle" font-size="7.2" fill="#94A3B8">82% 沉默不可见</text>' +
          '<rect x="144" y="22" width="98" height="68" rx="4" fill="#FFE4E6" stroke="#BE123C" stroke-width="1.6"/>' +
          '<text x="193" y="48" text-anchor="middle" font-size="8" font-weight="800" fill="#BE123C">仅调研存活老客</text>' +
          '<text x="193" y="64" text-anchor="middle" font-size="7.5" font-weight="700" fill="#9F1239">虚高 NPS = 78</text>' +
          '<text x="130" y="112" text-anchor="middle" font-size="7.2" font-weight="700" fill="#9F1239">缺失失败分母 → 严重高估成功率 · ' + t.label + '</text>'
      );
      return wrapFrame('Survivorship Blindspot', '缺失分母 · ' + t.label, 'is-crimson', svg, { isSvg: true, isTrap: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-trp-selection-bias': function (t, o) {
      var svg = svgBox(
        '<rect x="20" y="22" width="96" height="58" rx="4" fill="#FFE4E6" stroke="#BE123C"/>' +
          '<text x="68" y="44" text-anchor="middle" font-size="7.8" font-weight="800" fill="#BE123C">自愿用新功能</text>' +
          '<text x="68" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#9F1239">留存 82%</text>' +
          '<rect x="144" y="22" width="96" height="58" rx="4" fill="#F1F5F9" stroke="#64748B"/>' +
          '<text x="192" y="44" text-anchor="middle" font-size="7.8" font-weight="700" fill="#475569">未用新功能</text>' +
          '<text x="192" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">留存 21%</text>' +
          '<text x="130" y="102" text-anchor="middle" font-size="7.3" font-weight="800" fill="#BE123C">✗ 幻觉: “功能让留存翻4倍” (实为高活自选择)</text>' +
          '<text x="130" y="117" text-anchor="middle" font-size="6.8" fill="#64748B">解药: 坚持 ITT 意向治疗或鼓励实验 · ' + t.label + '</text>'
      );
      return wrapFrame('Self-Selection Illusion', '违背 ITT · ' + t.label, 'is-crimson', svg, { isSvg: true, isTrap: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-trp-confounding': function (t, o) {
      var a1 = uid('cnf-a');
      var svg = svgBox(
        arrowDef(a1, '#BE123C') +
          '<rect x="88" y="10" width="84" height="24" rx="4" fill="#FFE4E6" stroke="#BE123C"/>' +
          '<text x="130" y="25" text-anchor="middle" font-size="7.6" font-weight="800" fill="#BE123C">隐藏混淆 Z (高温)</text>' +
          '<line x1="112" y1="34" x2="64" y2="68" stroke="#BE123C" stroke-width="1.6" marker-end="url(#' + a1 + ')"/>' +
          '<line x1="148" y1="34" x2="196" y2="68" stroke="#BE123C" stroke-width="1.6" marker-end="url(#' + a1 + ')"/>' +
          '<rect x="18" y="70" width="82" height="24" rx="4" fill="#F8FAFC" stroke="#64748B"/>' +
          '<text x="59" y="85" text-anchor="middle" font-size="7.4" font-weight="700" fill="#334155">X 冰淇淋销量</text>' +
          '<rect x="160" y="70" width="82" height="24" rx="4" fill="#F8FAFC" stroke="#64748B"/>' +
          '<text x="201" y="85" text-anchor="middle" font-size="7.4" font-weight="700" fill="#334155">Y 溺水人数</text>' +
          '<line x1="102" y1="82" x2="158" y2="82" stroke="#BE123C" stroke-dasharray="3 2" stroke-width="1.4"/>' +
          '<text x="130" y="78" text-anchor="middle" font-size="7" font-weight="800" fill="#BE123C">伪相关 r=0.89</text>' +
          '<text x="130" y="114" text-anchor="middle" font-size="7.1" fill="#9F1239">干预 X 毫无作用 · 须随机化或控制 Z · ' + t.label + '</text>'
      );
      return wrapFrame('Confounding Fork Trap', '伪相关 r=0.89', 'is-crimson', svg, { isSvg: true, isTrap: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-trp-collider-bias': function (t, o) {
      var a1 = uid('col-a');
      var svg = svgBox(
        arrowDef(a1, '#334155') +
          '<rect x="18" y="18" width="76" height="24" rx="4" fill="#F1F5F9" stroke="#64748B"/>' +
          '<text x="56" y="33" text-anchor="middle" font-size="7.5" font-weight="700" fill="#334155">X (原本独立)</text>' +
          '<rect x="166" y="18" width="76" height="24" rx="4" fill="#F1F5F9" stroke="#64748B"/>' +
          '<text x="204" y="33" text-anchor="middle" font-size="7.5" font-weight="700" fill="#334155">Y (原本独立)</text>' +
          '<line x1="66" y1="42" x2="112" y2="72" stroke="#334155" stroke-width="1.5" marker-end="url(#' + a1 + ')"/>' +
          '<line x1="194" y1="42" x2="148" y2="72" stroke="#334155" stroke-width="1.5" marker-end="url(#' + a1 + ')"/>' +
          '<rect x="86" y="74" width="88" height="24" rx="4" fill="#FFE4E6" stroke="#BE123C" stroke-width="1.6"/>' +
          '<text x="130" y="89" text-anchor="middle" font-size="7.5" font-weight="800" fill="#BE123C">错控对撞 C (事后)</text>' +
          '<line x1="96" y1="30" x2="164" y2="30" stroke="#BE123C" stroke-dasharray="3 2" stroke-width="1.6"/>' +
          '<text x="130" y="25" text-anchor="middle" font-size="7" font-weight="800" fill="#BE123C">凭空造出伪负相关!</text>' +
          '<text x="130" y="116" text-anchor="middle" font-size="7.1" fill="#9F1239">禁控实验后变量与对撞因子 · ' + t.label + '</text>'
      );
      return wrapFrame('Collider / Berkson Bias', '过度控制陷阱', 'is-crimson', svg, { isSvg: true, isTrap: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-trp-regression-mean': function (t, o) {
      var svg = svgBox(
        '<line x1="18" y1="54" x2="242" y2="54" stroke="#64748B" stroke-dasharray="3 2"/>' +
          '<text x="240" y="49" text-anchor="end" font-size="7" fill="#64748B">真实均值</text>' +
          '<polyline points="24,52 68,46 114,94 176,56 234,50" fill="none" stroke="#BE123C" stroke-width="2.2"/>' +
          '<circle cx="114" cy="94" r="4.5" fill="#BE123C"/>' +
          '<text x="114" y="108" text-anchor="middle" font-size="7.2" font-weight="800" fill="#BE123C">挑最低谷干预 → 自然回弹误当神效</text>' +
          '<text x="130" y="22" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0F766E">解药: 将极差池随机一分为二留对照 · ' + t.label + '</text>'
      );
      return wrapFrame('Regression to the Mean', '无对照回弹错觉', 'is-crimson', svg, { isSvg: true, isTrap: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-trp-peeking': function (t, o) {
      var fpr = t.key === 'small' ? '28%' : t.key === 'medium' ? '34%' : '41%';
      var svg = svgBox(
        '<line x1="18" y1="74" x2="242" y2="74" stroke="#BE123C" stroke-dasharray="3 2" stroke-width="1.3"/>' +
          '<text x="240" y="70" text-anchor="end" font-size="7" font-weight="700" fill="#BE123C">p = 0.05 线</text>' +
          '<polyline points="20,28 52,44 82,36 112,82 146,48 184,34 236,42" fill="none" stroke="#64748B" stroke-width="1.8"/>' +
          '<circle cx="112" cy="82" r="5" fill="#BE123C"/>' +
          '<text x="112" y="98" text-anchor="middle" font-size="7.4" font-weight="800" fill="#BE123C">D4 偶然跌破 → 偷窥停机!</text>' +
          '<text x="130" y="18" text-anchor="middle" font-size="7.6" font-weight="800" fill="#9F1239">零效应真假阳性率 5% → 飙升至 ' + fpr + ' (' + t.label + ')</text>'
      );
      return wrapFrame('Peeking False-Positive', 'FPR 飙升 ' + fpr, 'is-crimson', svg, { isSvg: true, isTrap: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-trp-p-hacking': function (t, o) {
      var dots = '';
      for (var i = 0; i < 20; i++) {
        var col = i === 13 ? '#BE123C' : '#CBD5E1';
        var x = 22 + (i % 10) * 23;
        var y = 26 + Math.floor(i / 10) * 28;
        dots += '<rect x="' + x + '" y="' + y + '" width="17" height="17" rx="3" fill="' + col + '"/>';
      }
      var svg = svgBox(
        dots +
          '<text x="130" y="88" text-anchor="middle" font-size="7.6" font-weight="800" fill="#BE123C">切 20 个子群仅 1 个偶然 p=0.04 → 挑出来写 PPT!</text>' +
          '<text x="130" y="108" text-anchor="middle" font-size="7" fill="#64748B">复现率 ≈ 0% · 须预注册 + FDR 校正 · ' + t.label + '</text>'
      );
      return wrapFrame('p-Hacking Cherry-Pick', '1/20 伪亮点', 'is-crimson', svg, { isSvg: true, isTrap: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-trp-srm-mismatch': function (t, o) {
      var splitA = '50.8%';
      var splitB = '49.2%';
      var svg = svgBox(
        '<text x="18" y="24" font-size="7.5" font-weight="700" fill="#64748B">配置目标: 50.0% vs 50.0%</text>' +
          '<rect x="18" y="34" width="114" height="22" rx="3" fill="#94A3B8"/>' +
          '<rect x="135" y="34" width="104" height="22" rx="3" fill="#BE123C"/>' +
          '<text x="75" y="48" text-anchor="middle" font-size="8" font-weight="800" fill="#FFF">Control ' + splitA + '</text>' +
          '<text x="187" y="48" text-anchor="middle" font-size="8" font-weight="800" fill="#FFF">Treat ' + splitB + '</text>' +
          '<text x="130" y="78" text-anchor="middle" font-size="8" font-weight="800" fill="' + (t.srmBad ? '#BE123C' : '#B45309') + '">卡方检验 p = ' + t.srmP + (t.srmBad ? ' → 熔断作废!' : ' (小样本难检出)') + '</text>' +
          '<text x="130" y="104" text-anchor="middle" font-size="7.1" fill="#64748B">常见元凶: 实验组崩溃/延迟丢埋点 · ' + t.label + '</text>'
      );
      return wrapFrame('Sample Ratio Mismatch', 'SRM p=' + t.srmP, 'is-crimson', svg, { isSvg: true, isTrap: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-trp-sutva-spillover': function (t, o) {
      var a1 = uid('sut-a');
      var svg = svgBox(
        arrowDef(a1, '#BE123C') +
          '<rect x="16" y="22" width="84" height="54" rx="4" fill="#CCFBF1" stroke="#0F766E"/>' +
          '<text x="58" y="42" text-anchor="middle" font-size="7.8" font-weight="800" fill="#0F766E">实验组 +15%</text>' +
          '<text x="58" y="58" text-anchor="middle" font-size="6.8" fill="#0F766E">发券抢光运力</text>' +
          '<rect x="160" y="22" width="84" height="54" rx="4" fill="#FFE4E6" stroke="#BE123C"/>' +
          '<text x="202" y="42" text-anchor="middle" font-size="7.8" font-weight="800" fill="#BE123C">对照组 -12%</text>' +
          '<text x="202" y="58" text-anchor="middle" font-size="6.8" fill="#9F1239">被迫打不到车</text>' +
          '<line x1="158" y1="49" x2="103" y2="49" stroke="#BE123C" stroke-width="2" marker-end="url(#' + a1 + ')"/>' +
          '<text x="130" y="96" text-anchor="middle" font-size="7.5" font-weight="800" fill="#BE123C">A/B 虚报 +27% · 全量上线净增 ≈ 0%!</text>' +
          '<text x="130" y="114" text-anchor="middle" font-size="6.9" fill="#64748B">解药: 改用城市聚类或时间片交替 · ' + t.label + '</text>'
      );
      return wrapFrame('SUTVA Cannibalization', '2× 蚕食假象', 'is-crimson', svg, { isSvg: true, isTrap: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-trp-goodhart': function (t, o) {
      var svg = svgBox(
        '<polyline points="20,86 76,66 130,44 186,26 238,16" fill="none" stroke="#2563EB" stroke-width="2.2"/>' +
          '<polyline points="20,56 76,58 130,66 186,80 238,94" fill="none" stroke="#BE123C" stroke-width="2.2"/>' +
          '<text x="236" y="14" text-anchor="end" font-size="7.4" font-weight="800" fill="#2563EB">考核代理 KPI (点击) ↑ 暴涨</text>' +
          '<text x="236" y="106" text-anchor="end" font-size="7.4" font-weight="800" fill="#BE123C">真实长期留存 ↓ 崩塌</text>' +
          '<text x="20" y="116" font-size="6.9" fill="#64748B">指标成靶心即异化 · ' + t.label + '</text>'
      );
      return wrapFrame('Goodhart Metric Collapse', '代理脱钩崩塌', 'is-crimson', svg, { isSvg: true, isTrap: true, invalidationNote: o.invalidationNote });
    },

    'specimen-exp-trp-base-rate': function (t, o) {
      var ppv = t.key === 'small' ? '35%' : t.key === 'medium' ? '64%' : '69%';
      var falseShare = 100 - parseInt(ppv, 10);
      var svg = svgBox(
        '<text x="18" y="22" font-size="7.4" font-weight="700" fill="#334155">先验有效率仅 10% · α=5% · Power=' + t.power + '%</text>' +
          '<rect x="18" y="34" width="' + (parseInt(ppv, 10) * 2.2) + '" height="24" rx="3" fill="#0F766E"/>' +
          '<rect x="' + (22 + parseInt(ppv, 10) * 2.2) + '" y="34" width="' + (falseShare * 2.2) + '" height="24" rx="3" fill="#BE123C"/>' +
          '<text x="24" y="49" font-size="7.5" font-weight="800" fill="#FFF">真有效 ' + ppv + '</text>' +
          '<text x="236" y="49" text-anchor="end" font-size="7.5" font-weight="800" fill="#FFF">假阳性 ' + falseShare + '%</text>' +
          '<text x="130" y="82" text-anchor="middle" font-size="7.6" font-weight="800" fill="#BE123C">所有 p&lt;0.05 喜报中，' + falseShare + '% 其实是假的!</text>' +
          '<text x="130" y="106" text-anchor="middle" font-size="7" fill="#64748B">忽略低基础比率 → 误把 p&lt;0.05 当 95% 真相 · ' + t.label + '</text>'
      );
      return wrapFrame('Base Rate Fallacy (PPV)', '假阳性占 ' + falseShare + '%', 'is-crimson', svg, { isSvg: true, isTrap: true, invalidationNote: o.invalidationNote });
    },
  };

  function render(assetRef, opts) {
    var o = opts || {};
    var t = tierParams(o.sampleTier || 'medium');
    var fn = RENDERERS[assetRef];
    if (!fn) {
      return wrapFrame('MISSING SPECIMEN', assetRef, 'is-crimson', '<div>Missing renderer: ' + esc(assetRef) + '</div>', { isTrap: true });
    }
    return fn(t, o);
  }

  window.ExpSpecimens = {
    render: render,
    RENDERERS: RENDERERS,
  };
})();

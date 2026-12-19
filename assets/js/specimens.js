/**
 * Visual Aesthetics Gallery V2 — Procedural Specimen Renderer Engine (Core + Dims 01-03)
 * - Supports 18 ready visual styles with BOTH bespoke signature specimens AND
 *   controlled-variable 3-subject rendering (portrait / object / scene).
 * - Supports 18 palettes (HEX + RGB + color roles + 60-30-10 strip + live mini-UI).
 * - Supports 14 typography & CJK/vertical/multi-column/dense/whitespace layouts.
 * - Supports honest pending_raster cards with automatic local assets/raster/ probing.
 */
(function (global) {
  'use strict';

  let uidCounter = 0;
  function nextUid(prefix) {
    uidCounter += 1;
    return `${prefix}-${uidCounter}`;
  }

  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return '';
    return `${parseInt(clean.slice(0, 2), 16)},${parseInt(clean.slice(2, 4), 16)},${parseInt(clean.slice(4, 6), 16)}`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ==================== STYLE-OVER-SUBJECT CONTROLLED ENGINE ==================== */
  // Allows all 18 ready visual styles to render the EXACT same controlled subject
  // (portrait | object | scene) translated into each style's authentic visual grammar.
  const STYLE_THEMES = {
    'specimen-va-style-swiss-international': {
      bg: '#F5F3EE', ink: '#111111', primary: '#E03C28', secondary: '#111111', accent: '#D6D3CB',
      stroke: '#111111', strokeW: 1.2, mode: 'grid', label: 'SWISS GRID',
    },
    'specimen-va-style-bauhaus-geometric': {
      bg: '#F4EFE6', ink: '#161616', primary: '#D93829', secondary: '#1E4E8C', accent: '#F2B705',
      stroke: '#161616', strokeW: 2, mode: 'bauhaus', label: 'BAUHAUS 1923',
    },
    'specimen-va-style-japanese-ma': {
      bg: '#F6F3EC', ink: '#2F2D2A', primary: '#7A8474', secondary: '#D8D2C5', accent: '#C44536',
      stroke: '#2F2D2A', strokeW: 0.9, mode: 'ma', label: '間 · MA',
    },
    'specimen-va-style-midcentury-modern': {
      bg: '#F6EFE2', ink: '#232B2B', primary: '#D15B3A', secondary: '#2E6F73', accent: '#D99B26',
      stroke: 'none', strokeW: 0, mode: 'mcm', label: 'MCM 1958',
    },
    'specimen-va-style-art-deco': {
      bg: '#0D1B1E', ink: '#F3E5AB', primary: '#D4AF37', secondary: '#163036', accent: '#F3E5AB',
      stroke: '#D4AF37', strokeW: 1.6, mode: 'deco', label: 'ART DECO',
    },
    'specimen-va-style-memphis-postmodern': {
      bg: '#FFFBF0', ink: '#141414', primary: '#FF4F8B', secondary: '#2CE0C2', accent: '#FFE033',
      stroke: '#141414', strokeW: 2.8, mode: 'memphis', label: 'MEMPHIS 84',
    },
    'specimen-va-style-neo-brutalism': {
      bg: '#FBF8F1', ink: '#000000', primary: '#FFE600', secondary: '#B8A1FF', accent: '#FF6B57',
      stroke: '#000000', strokeW: 3.5, mode: 'brutal', label: 'RAW BRUTAL',
    },
    'specimen-va-style-risograph-editorial': {
      bg: '#F4EFE4', ink: '#1D2B44', primary: '#FF48B0', secondary: '#0078BF', accent: '#FFB511',
      stroke: '#0078BF', strokeW: 1.2, mode: 'riso', label: 'RISO 3-INK',
    },
    'specimen-va-style-isometric-technical': {
      bg: '#F8FAFC', ink: '#0F172A', primary: '#2563EB', secondary: '#06B6D4', accent: '#CBD5E1',
      stroke: '#1E3A8A', strokeW: 1.3, mode: 'iso', label: 'ISO 30°',
    },
    'specimen-va-style-pixel-16bit': {
      bg: '#1B1638', ink: '#F8FAFC', primary: '#FFD166', secondary: '#2B7A78', accent: '#FF5964',
      stroke: 'none', strokeW: 0, mode: 'pixel', label: '16-BIT',
    },
    'specimen-va-style-op-art-kinetic': {
      bg: '#FAFAFA', ink: '#0A0A0A', primary: '#0A0A0A', secondary: '#FAFAFA', accent: '#0A0A0A',
      stroke: '#0A0A0A', strokeW: 1.4, mode: 'opart', label: 'OP ART',
    },
    'specimen-va-style-synthwave-grid': {
      bg: '#0B061E', ink: '#F8FAFC', primary: '#FF2A85', secondary: '#00F0FF', accent: '#FFE66D',
      stroke: '#00F0FF', strokeW: 1.5, mode: 'synth', label: 'SYNTHWAVE',
    },
    'specimen-va-style-pop-art': {
      bg: '#FFE01B', ink: '#111111', primary: '#E62429', secondary: '#00A8E8', accent: '#FFFFFF',
      stroke: '#111111', strokeW: 3.2, mode: 'pop', label: 'POP ART!',
    },
    'specimen-va-style-art-nouveau': {
      bg: '#F4ECDC', ink: '#3B2F26', primary: '#6F7F5B', secondary: '#C89B54', accent: '#C97B63',
      stroke: '#3B2F26', strokeW: 2.2, mode: 'nouveau', label: 'ART NOUVEAU',
    },
    'specimen-va-style-constructivism': {
      bg: '#EFE6D5', ink: '#141414', primary: '#D62828', secondary: '#141414', accent: '#EFE6D5',
      stroke: '#141414', strokeW: 2, mode: 'construct', label: 'CONSTRUCT',
    },
    'specimen-va-style-y2k-chrome': {
      bg: '#E8EEF5', ink: '#111827', primary: '#60A5FA', secondary: '#F472B6', accent: '#C8FF2E',
      stroke: '#1E293B', strokeW: 1.4, mode: 'y2k', label: 'Y2K CHROME',
    },
    'specimen-va-style-vaporwave': {
      bg: '#2A1B4E', ink: '#FFFFFF', primary: '#F9A8D4', secondary: '#67E8F9', accent: '#C4B5FD',
      stroke: '#FFFFFF', strokeW: 1.2, mode: 'vapor', label: 'ＡＥＳＴＨＥＴＩＣ',
    },
    'specimen-va-style-editorial-illustration': {
      bg: '#F8F5EE', ink: '#1E293B', primary: '#E06D4A', secondary: '#1E293B', accent: '#EAB308',
      stroke: 'none', strokeW: 0, mode: 'editorial', label: 'EDITORIAL',
    },
  };

  function renderStyleSubject(assetRef, subject) {
    const t = STYLE_THEMES[assetRef];
    if (!t) return '';
    const pid = nextUid('subj-pat');
    const gid = nextUid('subj-grad');
    const isPixel = t.mode === 'pixel';
    const isBrutal = t.mode === 'brutal' || t.mode === 'memphis';
    const isRiso = t.mode === 'riso';
    const isDark = ['#0D1B1E', '#1B1638', '#0B061E', '#2A1B4E'].includes(t.bg);

    // Background decoration layer per style
    let bgLayer = `<rect width="400" height="260" fill="${t.bg}"/>`;
    if (t.mode === 'grid') {
      bgLayer += `<g stroke="#D6D3CB" stroke-width="0.7"><line x1="80" y1="0" x2="80" y2="260"/><line x1="200" y1="0" x2="200" y2="260"/><line x1="320" y1="0" x2="320" y2="260"/><line x1="0" y1="52" x2="400" y2="52"/><line x1="0" y1="208" x2="400" y2="208"/></g>`;
    } else if (t.mode === 'pop') {
      bgLayer += `<defs><pattern id="${pid}" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2.2" fill="#E62429" opacity="0.32"/></pattern></defs><rect width="400" height="260" fill="url(#${pid})"/>`;
    } else if (t.mode === 'opart') {
      let s = '';
      for (let i = 0; i < 20; i++) {
        s += `<rect x="${i * 20}" y="0" width="10" height="260" fill="#0A0A0A" opacity="0.14"/>`;
      }
      bgLayer += s;
    } else if (t.mode === 'synth' || t.mode === 'vapor') {
      bgLayer += `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${t.mode === 'vapor' ? '#C4B5FD' : '#0B061E'}"/><stop offset="65%" stop-color="${t.mode === 'vapor' ? '#F9A8D4' : '#240B4C'}"/><stop offset="100%" stop-color="${t.mode === 'vapor' ? '#67E8F9' : '#4A1259'}"/></linearGradient></defs><rect width="400" height="260" fill="url(#${gid})"/>`;
      bgLayer += `<g stroke="${t.secondary}" stroke-width="0.8" opacity="0.55"><line x1="0" y1="185" x2="400" y2="185"/><line x1="0" y1="206" x2="400" y2="206"/><line x1="0" y1="232" x2="400" y2="232"/><line x1="200" y1="185" x2="40" y2="260"/><line x1="200" y1="185" x2="360" y2="260"/></g>`;
    } else if (t.mode === 'deco') {
      bgLayer += `<rect x="18" y="18" width="364" height="224" fill="none" stroke="#D4AF37" stroke-width="1.6"/><rect x="26" y="26" width="348" height="208" fill="none" stroke="#D4AF37" stroke-width="0.7" opacity="0.7"/>`;
    } else if (t.mode === 'nouveau') {
      bgLayer += `<path d="M40,242 L40,94 A160,82 0 0,1 360,94 L360,242" fill="none" stroke="#6F7F5B" stroke-width="2.5"/><circle cx="200" cy="112" r="76" fill="none" stroke="#C89B54" stroke-width="2" stroke-dasharray="4 3"/>`;
    } else if (t.mode === 'construct') {
      bgLayer += `<polygon points="0,260 220,0 320,0 110,260" fill="#D62828" opacity="0.22"/><line x1="20" y1="240" x2="380" y2="20" stroke="#141414" stroke-width="3"/>`;
    } else if (t.mode === 'y2k') {
      bgLayer += `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="45%" stop-color="#94A3B8"/><stop offset="70%" stop-color="#E2E8F0"/><stop offset="100%" stop-color="#475569"/></linearGradient></defs><ellipse cx="200" cy="130" rx="158" ry="44" transform="rotate(-14 200 130)" fill="none" stroke="#60A5FA" stroke-width="2.2"/><ellipse cx="200" cy="130" rx="132" ry="34" transform="rotate(12 200 130)" fill="none" stroke="#F472B6" stroke-width="1.6"/>`;
    }

    const offsetShadow = isBrutal ? 'transform="translate(6,6)"' : isRiso ? 'transform="translate(3,3)"' : '';
    const blendAttr = isRiso ? 'style="mix-blend-mode:multiply"' : '';
    const fill1 = t.mode === 'y2k' ? `url(#${gid})` : t.primary;
    const strokeAttr = t.stroke !== 'none' ? `stroke="${t.stroke}" stroke-width="${t.strokeW}"` : '';

    let subjectSvg = '';
    const subjectLabel = subject === 'portrait' ? 'SUBJECT: 人物' : subject === 'object' ? 'SUBJECT: 产品静物' : 'SUBJECT: 环境场景';

    if (subject === 'portrait') {
      if (isPixel) {
        subjectSvg = `
          <rect x="160" y="50" width="80" height="70" fill="${t.primary}"/>
          <rect x="150" y="60" width="100" height="50" fill="${t.primary}"/>
          <rect x="170" y="75" width="14" height="14" fill="#1B1638"/>
          <rect x="216" y="75" width="14" height="14" fill="#1B1638"/>
          <rect x="180" y="120" width="40" height="20" fill="${t.accent}"/>
          <rect x="120" y="140" width="160" height="80" fill="${t.secondary}"/>
          <rect x="250" y="150" width="30" height="30" fill="${t.accent}"/>`;
      } else {
        subjectSvg = `
          ${offsetShadow ? `<g fill="${isBrutal ? '#000' : t.accent}" opacity="${isBrutal ? '1' : '0.6'}" ${offsetShadow}><circle cx="200" cy="88" r="36"/><path d="M126,220 C126,158 158,136 200,136 C242,136 274,158 274,220 Z"/></g>` : ''}
          <circle cx="200" cy="88" r="36" fill="${fill1}" ${strokeAttr} ${blendAttr}/>
          <path d="M164,84 A36,36 0 0,1 236,84 C220,66 180,66 164,84 Z" fill="${t.ink}" opacity="0.88"/>
          <circle cx="187" cy="92" r="3.2" fill="${isDark ? t.bg : t.ink}"/>
          <circle cx="213" cy="92" r="3.2" fill="${isDark ? t.bg : t.ink}"/>
          <path d="M126,220 C126,158 158,136 200,136 C242,136 274,158 274,220 Z" fill="${t.secondary}" ${strokeAttr} ${blendAttr}/>
          <rect x="252" y="168" width="28" height="34" rx="4" fill="${t.accent}" ${strokeAttr}/>
          <path d="M280,176 A8,8 0 0,1 280,192" fill="none" stroke="${t.ink}" stroke-width="2.2"/>`;
      }
    } else if (subject === 'object') {
      if (isPixel) {
        subjectSvg = `
          <rect x="80" y="190" width="240" height="30" fill="${t.secondary}"/>
          <rect x="130" y="110" width="70" height="80" fill="${t.primary}"/>
          <rect x="145" y="80" width="40" height="30" fill="${t.primary}"/>
          <rect x="220" y="140" width="50" height="50" fill="${t.accent}"/>
          <rect x="235" y="155" width="20" height="20" fill="#1B1638"/>`;
      } else {
        subjectSvg = `
          ${offsetShadow ? `<g fill="${isBrutal ? '#000' : t.accent}" opacity="${isBrutal ? '1' : '0.6'}" ${offsetShadow}><rect x="76" y="186" width="248" height="34"/><path d="M132,186 C122,132 146,112 152,82 L182,82 C188,112 212,132 202,186 Z"/><circle cx="256" cy="154" r="32"/></g>` : ''}
          <rect x="76" y="186" width="248" height="34" fill="${t.secondary}" ${strokeAttr} ${blendAttr}/>
          <path d="M132,186 C122,132 146,112 152,82 L182,82 C188,112 212,132 202,186 Z" fill="${fill1}" ${strokeAttr} ${blendAttr}/>
          <path d="M167,82 C178,56 206,42 232,38" fill="none" stroke="${t.ink}" stroke-width="2.2" stroke-linecap="round"/>
          <ellipse cx="206" cy="52" rx="12" ry="5" transform="rotate(-24 206 52)" fill="${t.accent}" ${strokeAttr}/>
          <circle cx="256" cy="154" r="32" fill="${t.accent}" ${strokeAttr} ${blendAttr}/>
          <polygon points="256,132 262,154 256,176 250,154" fill="${t.ink}"/>`;
      }
    } else {
      // scene: architectural courtyard pavilion + terraced hills + sun/moon
      if (isPixel) {
        subjectSvg = `
          <rect x="270" y="40" width="40" height="40" fill="${t.primary}"/>
          <rect x="0" y="160" width="400" height="100" fill="${t.secondary}"/>
          <rect x="30" y="130" width="120" height="30" fill="#2B244D"/>
          <rect x="140" y="100" width="120" height="70" fill="${t.accent}"/>
          <rect x="170" y="120" width="60" height="50" fill="#1B1638"/>`;
      } else {
        subjectSvg = `
          <circle cx="294" cy="70" r="28" fill="${t.accent}" ${strokeAttr} ${blendAttr}/>
          <path d="M0,184 Q100,126 210,164 T400,148 L400,260 L0,260 Z" fill="${t.secondary}" opacity="0.88" ${strokeAttr} ${blendAttr}/>
          ${offsetShadow ? `<rect x="122" y="114" width="136" height="84" fill="${isBrutal ? '#000' : t.accent}" ${offsetShadow}/>` : ''}
          <rect x="122" y="114" width="136" height="84" fill="${fill1}" ${strokeAttr} ${blendAttr}/>
          <path d="M164,198 L164,152 A26,26 0 0,1 216,152 L216,198 Z" fill="${t.bg}" ${strokeAttr}/>
          <line x1="108" y1="114" x2="272" y2="114" stroke="${t.ink}" stroke-width="4"/>`;
      }
    }

    return `
      <svg class="specimen-svg" viewBox="0 0 400 260" ${isPixel ? 'shape-rendering="crispEdges"' : ''} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${t.label} - ${subjectLabel}">
        ${bgLayer}
        ${subjectSvg}
        <rect x="14" y="14" width="122" height="20" rx="3" fill="${isDark ? 'rgba(0,0,0,0.55)' : 'rgba(255,255,255,0.82)'}" stroke="${t.ink}" stroke-opacity="0.25"/>
        <text x="22" y="27" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="${t.ink}">${t.label}</text>
        <rect x="276" y="14" width="110" height="20" rx="3" fill="${isDark ? 'rgba(0,0,0,0.55)' : 'rgba(255,255,255,0.82)'}" stroke="${t.ink}" stroke-opacity="0.25"/>
        <text x="331" y="27" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="8" font-weight="700" fill="${t.ink}">${subjectLabel}</text>
      </svg>`;
  }

  /* ==================== PALETTE & TYPOGRAPHY LIVE RENDERERS ==================== */
  function renderPaletteLive(cfg, mode) {
    const isDetail = mode === 'detail';
    const swatchesHtml = cfg.swatches
      .map((s) => {
        const rgb = hexToRgb(s.hex);
        return `
        <button type="button" class="swatch-chip" data-copy-hex="${s.hex}" title="点击复制 ${s.hex} (RGB ${rgb})" style="flex:${s.weight};background:${s.hex};color:${s.textOn};">
          <span class="swatch-hex">${s.hex}</span>
          ${isDetail ? `<span class="swatch-role">${s.role} · ${s.weight}%</span><span class="swatch-rgb">rgb(${rgb})</span>` : ''}
        </button>`;
      })
      .join('');

    return `
      <div class="specimen-palette ${isDetail ? 'is-detail' : ''}" style="background:${cfg.bg};color:${cfg.ink};border-color:${cfg.line};">
        <div class="palette-mini-ui">
          <div class="palette-mini-top">
            <span class="palette-tag" style="background:${cfg.accent};color:${cfg.accentText};">${cfg.tag}</span>
            <span class="palette-wcag" style="color:${cfg.muted};">${cfg.wcag}</span>
          </div>
          <div class="palette-mini-card" style="background:${cfg.surface};border:1px solid ${cfg.line};">
            <div class="palette-mini-title" style="color:${cfg.ink};">${cfg.headline}</div>
            <div class="palette-mini-sub" style="color:${cfg.muted};">${cfg.subline}</div>
            <div class="palette-mini-bar">
              <span class="palette-pill" style="background:${cfg.accent};color:${cfg.accentText};">Primary CTA</span>
              <span class="palette-pill-ghost" style="border:1px solid ${cfg.line};color:${cfg.ink};">Secondary</span>
            </div>
          </div>
        </div>
        <div class="palette-ratio-strip" aria-label="配色比例条">
          ${swatchesHtml}
        </div>
      </div>
    `;
  }

  function renderTypographyLive(cfg, mode) {
    const isDetail = mode === 'detail';
    return `
      <div class="specimen-typo ${isDetail ? 'is-detail' : ''}" style="background:${cfg.bg};color:${cfg.ink};">
        <div class="typo-eyebrow" style="font-family:${cfg.metaFont};color:${cfg.accent};letter-spacing:${cfg.eyebrowTrack};">
          ${cfg.eyebrow}
        </div>
        <div class="typo-display" style="font-family:${cfg.displayFont};font-weight:${cfg.displayWeight};letter-spacing:${cfg.displayTrack};line-height:${cfg.displayLH};font-size:${isDetail ? cfg.detailSize : cfg.cardSize};${cfg.displayExtra || ''}">
          ${cfg.displayText}
        </div>
        <div class="typo-body" style="font-family:${cfg.bodyFont};line-height:${cfg.bodyLH};color:${cfg.muted};">
          ${cfg.bodyText}
        </div>
        <div class="typo-ruler" style="border-top:1px solid ${cfg.line};color:${cfg.muted};font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">
          <span>${cfg.specLeft}</span>
          <span>${cfg.specRight}</span>
        </div>
      </div>
    `;
  }

  /* ==================== HONEST PENDING RASTER CARD ==================== */
  function renderPending(item, mode = 'card', opts = {}) {
    const subject = opts.subject && opts.subject !== 'default' ? opts.subject : 'scene';
    const isStyle = item.dimension === 'style';
    const targetFile = isStyle
      ? `assets/raster/${item.id}-${subject}.png`
      : `assets/raster/${item.id}.png`;
    const probeSrc = `../${targetFile}`;
    const isDetail = mode === 'detail';
    const cues = (item.distinguishing_features || []).slice(0, isDetail ? 3 : 2);
    const subjName = subject === 'portrait' ? '人物' : subject === 'object' ? '产品/静物' : '环境/场景';

    return `
      <div class="specimen-pending ${isDetail ? 'is-detail' : ''}" data-pending-id="${escapeHtml(item.id)}">
        <img class="pending-probe-img" src="${probeSrc}" alt="${escapeHtml(item.name)}"
          onload="this.classList.add('is-loaded');this.parentElement.classList.add('has-raster');"
          onerror="this.remove();" />
        <div class="pending-fallback">
          <div class="pending-top-row">
            <span class="pending-badge">待补光栅资产 · PENDING RASTER</span>
            <span class="pending-res">${isStyle ? `题材: ${subjName}` : '1280×800'}</span>
          </div>
          <div class="pending-title">${escapeHtml(item.name)} <small>${escapeHtml(item.en_name || '')}</small></div>
          <ul class="pending-cues">
            ${cues.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
          </ul>
          <div class="pending-foot">
            <code>${escapeHtml(targetFile)}</code>
            <span>已附批量生成配方，不以低保真占位图冒充</span>
          </div>
        </div>
      </div>
    `;
  }

  /* ==================== RENDERER REGISTRY (DIMS 01–03) ==================== */
  const RENDERERS = {
    /* ==================== 18 READY VISUAL STYLES ==================== */
    'specimen-va-style-swiss-international': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-swiss-international', opts.subject);
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="瑞士国际主义风格样本">
        <rect width="400" height="260" fill="#F5F3EE"/>
        <g stroke="#D6D3CB" stroke-width="0.75">
          <line x1="24" y1="0" x2="24" y2="260"/><line x1="112" y1="0" x2="112" y2="260"/>
          <line x1="200" y1="0" x2="200" y2="260"/><line x1="288" y1="0" x2="288" y2="260"/><line x1="376" y1="0" x2="376" y2="260"/>
          <line x1="0" y1="36" x2="400" y2="36"/><line x1="0" y1="168" x2="400" y2="168"/><line x1="0" y1="226" x2="400" y2="226"/>
        </g>
        <text x="28" y="24" font-family="Helvetica Neue, Arial, sans-serif" font-size="9" font-weight="700" fill="#111111" letter-spacing="1.2">KUNSTHALLE ZÜRICH</text>
        <text x="204" y="24" font-family="Helvetica Neue, Arial, sans-serif" font-size="9" fill="#5C5B57">1958 / 2026</text>
        <text x="372" y="24" text-anchor="end" font-family="Helvetica Neue, Arial, sans-serif" font-size="9" font-weight="700" fill="#E03C28">NO. 01</text>
        <rect x="288" y="36" width="88" height="132" fill="#E03C28"/>
        <circle cx="332" cy="102" r="28" fill="#F5F3EE"/>
        <rect x="288" y="102" width="44" height="66" fill="#111111"/>
        <text x="24" y="102" font-family="Helvetica Neue, Arial, sans-serif" font-size="56" font-weight="800" fill="#111111" letter-spacing="-2.5">GRID</text>
        <text x="24" y="152" font-family="Helvetica Neue, Arial, sans-serif" font-size="56" font-weight="800" fill="#111111" letter-spacing="-2.5">ORDER</text>
        <rect x="24" y="176" width="60" height="4" fill="#111111"/>
        <text x="116" y="186" font-family="Helvetica Neue, Arial, sans-serif" font-size="8.5" font-weight="700" fill="#111111">ASYMMETRIC BALANCE</text>
        <text x="116" y="200" font-family="Helvetica Neue, Arial, sans-serif" font-size="7.5" fill="#5C5B57">12-column mathematical grid</text>
        <text x="116" y="212" font-family="Helvetica Neue, Arial, sans-serif" font-size="7.5" fill="#5C5B57">Flush-left grotesque system</text>
        <text x="292" y="186" font-family="Helvetica Neue, Arial, sans-serif" font-size="8.5" font-weight="700" fill="#E03C28">SIGNAL ACCENT</text>
        <text x="292" y="200" font-family="Helvetica Neue, Arial, sans-serif" font-size="7.5" fill="#5C5B57">#E03C28 · 6% Area</text>
        <line x1="24" y1="226" x2="376" y2="226" stroke="#111111" stroke-width="1.5"/>
        <text x="24" y="246" font-family="Helvetica Neue, Arial, sans-serif" font-size="8" font-weight="600" fill="#111111">INTERNATIONAL TYPOGRAPHIC STYLE</text>
        <text x="376" y="246" text-anchor="end" font-family="Helvetica Neue, Arial, sans-serif" font-size="8" fill="#5C5B57">OBJECTIVE CLARITY</text>
      </svg>`;
    },

    'specimen-va-style-bauhaus-geometric': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-bauhaus-geometric', opts.subject);
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="包豪斯几何构成样本">
        <rect width="400" height="260" fill="#F4EFE6"/>
        <circle cx="152" cy="134" r="76" fill="#D93829"/>
        <rect x="196" y="42" width="128" height="128" fill="#1E4E8C"/>
        <polygon points="82,226 196,112 196,226" fill="#F2B705"/>
        <path d="M196,74 A76,76 0 0,1 228,134 A76,76 0 0,1 196,194 Z" fill="#161616" opacity="0.88"/>
        <rect x="44" y="34" width="14" height="192" fill="#161616"/>
        <rect x="44" y="212" width="312" height="14" fill="#161616"/>
        <circle cx="324" cy="170" r="32" fill="#F2B705"/>
        <circle cx="324" cy="170" r="14" fill="#F4EFE6"/>
        <g transform="rotate(-35 235 125)">
          <rect x="148" y="114" width="188" height="22" fill="#161616"/>
          <text x="160" y="129" font-family="Futura, Helvetica Neue, Arial, sans-serif" font-size="12" font-weight="700" fill="#F4EFE6" letter-spacing="4">BAUHAUS 1923</text>
        </g>
        <text x="68" y="50" font-family="Futura, Helvetica Neue, Arial, sans-serif" font-size="10" font-weight="700" fill="#161616" letter-spacing="2">WEIMAR · DESSAU</text>
      </svg>`;
    },

    'specimen-va-style-japanese-ma': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-japanese-ma', opts.subject);
      const fid = nextUid('washi');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="日式留白极简样本">
        <defs><filter id="${fid}"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" result="noise"/><feColorMatrix type="saturate" values="0" in="noise" result="gray"/><feComponentTransfer in="gray" result="soft"><feFuncA type="linear" slope="0.06"/></feComponentTransfer><feBlend in="SourceGraphic" in2="soft" mode="multiply"/></filter></defs>
        <rect width="400" height="260" fill="#F6F3EC" filter="url(#${fid})"/>
        <line x1="56" y1="204" x2="344" y2="204" stroke="#D8D2C5" stroke-width="0.75"/>
        <ellipse cx="148" cy="166" rx="44" ry="26" fill="#7A8474" opacity="0.22"/>
        <path d="M108,166 C114,132 162,126 184,154 C192,165 186,178 164,180 C136,182 106,178 108,166 Z" fill="#2F2D2A" opacity="0.88"/>
        <circle cx="212" cy="146" r="6" fill="#7A8474" opacity="0.75"/>
        <text x="312" y="64" font-family="Songti SC, Noto Serif SC, Georgia, serif" font-size="22" fill="#2F2D2A" writing-mode="tb" letter-spacing="8">間</text>
        <text x="282" y="72" font-family="Songti SC, Noto Serif SC, Georgia, serif" font-size="11" fill="#7D786F" writing-mode="tb" letter-spacing="4">余白之美</text>
        <rect x="304" y="152" width="16" height="16" rx="1.5" fill="none" stroke="#C44536" stroke-width="1.4"/>
        <text x="312" y="164" text-anchor="middle" font-family="Songti SC, Georgia, serif" font-size="9" fill="#C44536">静</text>
        <text x="56" y="224" font-family="Georgia, serif" font-size="8.5" fill="#8C867B" letter-spacing="2">MA · NEGATIVE SPACE</text>
      </svg>`;
    },

    'specimen-va-style-midcentury-modern': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-midcentury-modern', opts.subject);
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中世纪现代插画样本">
        <rect width="400" height="260" fill="#F6EFE2"/>
        <path d="M44,218 A104,104 0 0,1 252,218 Z" fill="#232B2B" opacity="0.12" transform="translate(3,3)"/>
        <path d="M44,218 A104,104 0 0,1 252,218 Z" fill="#6B7B47"/>
        <path d="M188,68 C254,44 338,76 346,138 C352,184 310,218 262,218 C222,218 214,174 236,144 C252,122 228,96 188,94 Z" fill="#2E6F73"/>
        <circle cx="144" cy="108" r="46" fill="#D15B3A"/>
        <rect x="144" y="154" width="108" height="64" rx="32" fill="#D99B26" opacity="0.92"/>
        <g transform="translate(310,64)" stroke="#232B2B" stroke-width="1.8" stroke-linecap="round">
          <line x1="0" y1="-22" x2="0" y2="22"/><line x1="-22" y1="0" x2="22" y2="0"/>
          <line x1="-14" y1="-14" x2="14" y2="14"/><line x1="-14" y1="14" x2="14" y2="-14"/>
          <circle cx="0" cy="0" r="4.5" fill="#D99B26" stroke="none"/>
        </g>
        <line x1="168" y1="218" x2="156" y2="244" stroke="#232B2B" stroke-width="2.5"/>
        <line x1="226" y1="218" x2="238" y2="244" stroke="#232B2B" stroke-width="2.5"/>
        <text x="44" y="244" font-family="Futura, Helvetica Neue, sans-serif" font-size="9.5" font-weight="700" fill="#232B2B" letter-spacing="2.5">MID-CENTURY 1958</text>
      </svg>`;
    },

    'specimen-va-style-art-deco': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-art-deco', opts.subject);
      const gid = nextUid('decoGold');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="装饰艺术几何样本">
        <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F3E5AB"/><stop offset="50%" stop-color="#D4AF37"/><stop offset="100%" stop-color="#9A7820"/></linearGradient></defs>
        <rect width="400" height="260" fill="#0D1B1E"/>
        <g stroke="url(#${gid})" stroke-width="1" opacity="0.45">
          <line x1="200" y1="138" x2="200" y2="20"/><line x1="200" y1="138" x2="120" y2="20"/><line x1="200" y1="138" x2="280" y2="20"/>
          <line x1="200" y1="138" x2="40" y2="48"/><line x1="200" y1="138" x2="360" y2="48"/>
          <line x1="200" y1="138" x2="20" y2="110"/><line x1="200" y1="138" x2="380" y2="110"/>
        </g>
        <path d="M22,36 L36,36 L36,22 L364,22 L364,36 L378,36 L378,224 L364,224 L364,238 L36,238 L36,224 L22,224 Z" fill="none" stroke="url(#${gid})" stroke-width="2"/>
        <rect x="30" y="30" width="340" height="200" fill="none" stroke="url(#${gid})" stroke-width="0.8" opacity="0.7"/>
        <path d="M124,186 A76,76 0 0,1 276,186" fill="none" stroke="url(#${gid})" stroke-width="2"/>
        <path d="M144,186 A56,56 0 0,1 256,186" fill="none" stroke="url(#${gid})" stroke-width="1.3"/>
        <path d="M164,186 A36,36 0 0,1 236,186" fill="#0D1B1E" stroke="url(#${gid})" stroke-width="1.3"/>
        <polygon points="200,56 226,104 200,152 174,104" fill="#0D1B1E" stroke="url(#${gid})" stroke-width="2"/>
        <polygon points="200,70 216,104 200,138 184,104" fill="url(#${gid})" opacity="0.9"/>
        <rect x="116" y="180" width="168" height="30" fill="#0D1B1E" stroke="url(#${gid})" stroke-width="1.2"/>
        <text x="200" y="200" text-anchor="middle" font-family="Futura, Century Gothic, Arial, sans-serif" font-size="14" font-weight="600" fill="#F3E5AB" letter-spacing="6">ART DECO</text>
      </svg>`;
    },

    'specimen-va-style-memphis-postmodern': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-memphis-postmodern', opts.subject);
      const pid = nextUid('memphis-stripe');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="孟菲斯后现代样本">
        <defs><pattern id="${pid}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="8" fill="#141414"/><rect x="4" width="4" height="8" fill="#FFFBF0"/></pattern></defs>
        <rect width="400" height="260" fill="#FFFBF0"/>
        <g fill="#141414" opacity="0.8"><circle cx="42" cy="40" r="3"/><circle cx="60" cy="40" r="3"/><circle cx="78" cy="40" r="3"/><circle cx="42" cy="58" r="3"/><circle cx="60" cy="58" r="3"/><circle cx="78" cy="58" r="3"/><circle cx="322" cy="196" r="3"/><circle cx="340" cy="196" r="3"/><circle cx="358" cy="196" r="3"/></g>
        <rect x="230" y="42" width="124" height="44" rx="22" fill="#141414" transform="translate(7,7)"/>
        <rect x="230" y="42" width="124" height="44" rx="22" fill="url(#${pid})" stroke="#141414" stroke-width="3"/>
        <circle cx="144" cy="138" r="56" fill="#141414" transform="translate(8,8)"/>
        <circle cx="144" cy="138" r="56" fill="#FFE033" stroke="#141414" stroke-width="3"/>
        <polygon points="184,186 276,84 316,204" fill="#141414" transform="translate(7,7)"/>
        <polygon points="184,186 276,84 316,204" fill="#FF4F8B" stroke="#141414" stroke-width="3" stroke-linejoin="round"/>
        <path d="M52,216 A46,46 0 0,1 144,216 Z" fill="#3B5BFF" stroke="#141414" stroke-width="3"/>
        <polyline points="46,104 62,88 78,104 94,88 110,104 126,88" fill="none" stroke="#2CE0C2" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="46,104 62,88 78,104 94,88 110,104 126,88" fill="none" stroke="#141414" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    },

    'specimen-va-style-neo-brutalism': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-neo-brutalism', opts.subject);
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="新粗野主义样本">
        <rect width="400" height="260" fill="#FBF8F1"/>
        <rect x="34" y="34" width="222" height="148" fill="#000000" transform="translate(7,7)"/>
        <rect x="34" y="34" width="222" height="148" fill="#FFE600" stroke="#000000" stroke-width="3.5"/>
        <rect x="34" y="34" width="222" height="30" fill="#000000"/>
        <text x="46" y="54" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="700" fill="#FFE600">RAW_SYSTEM.EXE</text>
        <text x="48" y="102" font-family="Helvetica Neue, Arial, sans-serif" font-size="28" font-weight="900" fill="#000000">NO BLUR.</text>
        <text x="48" y="132" font-family="Helvetica Neue, Arial, sans-serif" font-size="28" font-weight="900" fill="#000000">JUST INK.</text>
        <text x="48" y="162" font-family="ui-monospace, Menlo, monospace" font-size="10" font-weight="700" fill="#000000">BORDER: 3.5PX / SHADOW: 7PX</text>
        <rect x="274" y="34" width="92" height="86" fill="#000000" transform="translate(6,6)"/>
        <rect x="274" y="34" width="92" height="86" fill="#B8A1FF" stroke="#000000" stroke-width="3.5"/>
        <text x="320" y="76" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-size="26" font-weight="900" fill="#000000">100%</text>
        <text x="320" y="100" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="9.5" font-weight="700" fill="#000000">BOLD UI</text>
        <rect x="274" y="138" width="92" height="44" fill="#000000" transform="translate(5,5)"/>
        <rect x="274" y="138" width="92" height="44" fill="#FF6B57" stroke="#000000" stroke-width="3.5"/>
        <text x="320" y="165" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-size="13" font-weight="900" fill="#000000">SHIP →</text>
        <rect x="34" y="202" width="332" height="32" fill="#000000" transform="translate(5,5)"/>
        <rect x="34" y="202" width="332" height="32" fill="#7BF1A8" stroke="#000000" stroke-width="3.5"/>
        <text x="48" y="222" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="700" fill="#000000">★ NEO-BRUTALISM ★ ZERO GRADIENT ★ HIGH CONTRAST</text>
      </svg>`;
    },

    'specimen-va-style-risograph-editorial': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-risograph-editorial', opts.subject);
      const fid = nextUid('riso-grain');
      const pid = nextUid('riso-dots');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="孔版印刷编辑风样本">
        <defs>
          <filter id="${fid}"><feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" result="n"/><feColorMatrix type="saturate" values="0" in="n" result="g"/><feComponentTransfer in="g" result="a"><feFuncA type="linear" slope="0.16"/></feComponentTransfer><feBlend in="SourceGraphic" in2="a" mode="multiply"/></filter>
          <pattern id="${pid}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="3" cy="3" r="1.4" fill="#0078BF" opacity="0.55"/></pattern>
        </defs>
        <rect width="400" height="260" fill="#F4EFE4"/>
        <g filter="url(#${fid})">
          <rect x="52" y="42" width="184" height="170" fill="#FFB511" opacity="0.88" style="mix-blend-mode:multiply"/>
          <circle cx="192" cy="134" r="78" fill="#FF48B0" opacity="0.84" style="mix-blend-mode:multiply"/>
          <path d="M188,214 L188,92 C188,58 228,46 276,46 L342,46 L342,214 Z" fill="#0078BF" opacity="0.84" style="mix-blend-mode:multiply"/>
          <circle cx="192" cy="134" r="78" fill="url(#${pid})" style="mix-blend-mode:multiply"/>
          <circle cx="196" cy="138" r="78" fill="none" stroke="#0078BF" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.65"/>
        </g>
        <text x="52" y="238" font-family="Georgia, serif" font-size="11" font-weight="700" fill="#0078BF" letter-spacing="1.5">RISOGRAPH · 3-INK OVERPRINT</text>
      </svg>`;
    },

    'specimen-va-style-isometric-technical': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-isometric-technical', opts.subject);
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="等距技术矢量样本">
        <rect width="400" height="260" fill="#F8FAFC"/>
        <g stroke="#CBD5E1" stroke-width="0.6" opacity="0.7"><line x1="20" y1="190" x2="220" y2="75"/><line x1="120" y1="248" x2="320" y2="133"/><line x1="380" y1="190" x2="180" y2="75"/><line x1="280" y1="248" x2="80" y2="133"/></g>
        <polygon points="200,146 300,198 200,246 100,198" fill="#E2E8F0" stroke="#475569" stroke-width="1.2"/>
        <polygon points="100,198 200,246 200,256 100,208" fill="#94A3B8" stroke="#475569" stroke-width="1.2"/>
        <polygon points="200,246 300,198 300,208 200,256" fill="#64748B" stroke="#475569" stroke-width="1.2"/>
        <polygon points="160,116 208,141 160,166 112,141" fill="#60A5FA" stroke="#1E3A8A" stroke-width="1.2"/>
        <polygon points="112,141 160,166 160,206 112,181" fill="#2563EB" stroke="#1E3A8A" stroke-width="1.2"/>
        <polygon points="160,166 208,141 208,181 160,206" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="1.2"/>
        <polygon points="244,126 286,148 244,170 202,148" fill="#67E8F9" stroke="#155E75" stroke-width="1.2"/>
        <polygon points="202,148 244,170 244,202 202,180" fill="#06B6D4" stroke="#155E75" stroke-width="1.2"/>
        <polygon points="244,170 286,148 286,180 244,202" fill="#0E7490" stroke="#155E75" stroke-width="1.2"/>
        <polygon points="200,44 252,71 200,98 148,71" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.4"/>
        <polygon points="148,71 200,98 200,124 148,97" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.4"/>
        <polygon points="200,98 252,71 252,97 200,124" fill="#94A3B8" stroke="#0F172A" stroke-width="1.4"/>
        <line x1="200" y1="124" x2="200" y2="144" stroke="#2563EB" stroke-width="1.5" stroke-dasharray="3 2"/>
        <text x="320" y="59" font-family="ui-monospace, Menlo, monospace" font-size="9" font-weight="700" fill="#0F172A">NODE_01</text>
      </svg>`;
    },

    'specimen-va-style-pixel-16bit': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-pixel-16bit', opts.subject);
      let dither = '';
      for (let x = 0; x < 40; x++) {
        for (let y = 7; y < 11; y++) if ((x + y) % 2 === 0) dither += `<rect x="${x * 10}" y="${y * 10}" width="10" height="10" fill="#3A2E6E"/>`;
        for (let y = 12; y < 15; y++) if ((x + y) % 2 === 0) dither += `<rect x="${x * 10}" y="${y * 10}" width="10" height="10" fill="#FF5964"/>`;
      }
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="16-bit 像素复古样本">
        <rect x="0" y="0" width="400" height="90" fill="#1B1638"/><rect x="0" y="90" width="400" height="40" fill="#3A2E6E"/>
        <rect x="0" y="130" width="400" height="40" fill="#C94A6A"/><rect x="0" y="170" width="400" height="30" fill="#FF9F68"/>
        ${dither}
        <rect x="40" y="30" width="10" height="10" fill="#FFD166"/><rect x="330" y="40" width="10" height="10" fill="#FFD166"/>
        <rect x="270" y="40" width="40" height="40" fill="#FFD166"/><rect x="260" y="50" width="60" height="20" fill="#FFD166"/><rect x="280" y="30" width="20" height="60" fill="#FFD166"/>
        <rect x="170" y="110" width="60" height="100" fill="#1B1638"/><rect x="160" y="100" width="20" height="20" fill="#1B1638"/>
        <rect x="190" y="100" width="20" height="20" fill="#1B1638"/><rect x="220" y="100" width="20" height="20" fill="#1B1638"/>
        <rect x="190" y="130" width="20" height="30" fill="#FFD166"/>
        <rect x="0" y="200" width="400" height="20" fill="#2B7A78"/><rect x="0" y="220" width="400" height="40" fill="#17494D"/>
        <rect x="180" y="210" width="40" height="10" fill="#FFD166"/>
      </svg>`;
    },

    'specimen-va-style-op-art-kinetic': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-op-art-kinetic', opts.subject);
      let stripes = '';
      for (let i = 0; i < 24; i++) {
        const x = (i / 24) * 400;
        const w = 400 / 48;
        const wave = Math.sin((i / 24) * Math.PI * 2) * 18;
        stripes += `<path d="M${x.toFixed(1)},0 C${(x + wave).toFixed(1)},85 ${(x - wave).toFixed(1)},175 ${x.toFixed(1)},260 L${(x + w).toFixed(1)},260 C${(x + w - wave).toFixed(1)},175 ${(x + w + wave).toFixed(1)},85 ${(x + w).toFixed(1)},0 Z" fill="#0A0A0A"/>`;
      }
      let rings = '';
      for (let r = 82; r >= 10; r -= 10) rings += `<circle cx="200" cy="130" r="${r}" fill="${(r / 10) % 2 === 0 ? '#0A0A0A' : '#FAFAFA'}"/>`;
      return `<svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="欧普视错觉几何样本"><rect width="400" height="260" fill="#FAFAFA"/>${stripes}<g>${rings}</g></svg>`;
    },

    'specimen-va-style-synthwave-grid': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-synthwave-grid', opts.subject);
      const sunId = nextUid('sw-sun');
      const skyId = nextUid('sw-sky');
      let gridLines = '';
      [154, 160, 168, 178, 191, 208, 229, 254].forEach((y) => {
        gridLines += `<line x1="0" y1="${y}" x2="400" y2="${y}" stroke="#00F0FF" stroke-width="1.2" opacity="0.85"/>`;
      });
      for (let i = -8; i <= 8; i++) gridLines += `<line x1="200" y1="148" x2="${200 + i * 54}" y2="260" stroke="#FF2A85" stroke-width="1.1" opacity="0.8"/>`;
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="合成波霓虹网格样本">
        <defs>
          <linearGradient id="${skyId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0B061E"/><stop offset="65%" stop-color="#240B4C"/><stop offset="100%" stop-color="#4A1259"/></linearGradient>
          <linearGradient id="${sunId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFE66D"/><stop offset="48%" stop-color="#FF7B54"/><stop offset="100%" stop-color="#FF2A85"/></linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#${skyId})"/><rect y="150" width="400" height="110" fill="#0B061E"/>
        <circle cx="200" cy="112" r="56" fill="url(#${sunId})"/>
        <g fill="#240B4C"><rect x="140" y="114" width="120" height="4"/><rect x="140" y="124" width="120" height="5.5"/><rect x="140" y="136" width="120" height="7"/><rect x="140" y="148" width="120" height="10"/></g>
        <polygon points="0,150 56,112 108,142 152,122 190,150" fill="#13072E" stroke="#FF2A85" stroke-width="1"/>
        <polygon points="210,150 258,118 302,140 348,106 400,150" fill="#13072E" stroke="#00F0FF" stroke-width="1"/>
        <line x1="0" y1="150" x2="400" y2="150" stroke="#00F0FF" stroke-width="2.5"/>
        <g>${gridLines}</g>
      </svg>`;
    },

    /* ---- 6 NEW V2 READY VISUAL STYLES ---- */
    'specimen-va-style-pop-art': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-pop-art', opts.subject);
      const pid = nextUid('benday');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="波普艺术网点漫画样本">
        <defs><pattern id="${pid}" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2.6" fill="#E62429"/></pattern></defs>
        <rect width="400" height="260" fill="#FFE01B"/>
        <rect x="0" y="0" width="200" height="130" fill="#00A8E8"/>
        <rect x="200" y="130" width="200" height="130" fill="#FFE01B"/>
        <rect x="0" y="0" width="400" height="260" fill="url(#${pid})" opacity="0.4"/>
        <!-- Comic starburst explosion -->
        <polygon points="200,22 232,74 298,44 276,104 352,126 280,158 310,218 238,192 200,242 162,192 90,218 120,158 48,126 124,104 102,44 168,74" fill="#FFFFFF" stroke="#111111" stroke-width="4" stroke-linejoin="miter"/>
        <polygon points="200,48 224,86 272,68 256,112 312,128 258,150 278,192 226,174 200,212 174,174 122,192 142,150 88,128 144,112 128,68 176,86" fill="#E62429" stroke="#111111" stroke-width="3"/>
        <text x="200" y="144" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="42" font-weight="900" fill="#FFE01B" stroke="#111111" stroke-width="2.5" letter-spacing="2">POP!</text>
      </svg>`;
    },

    'specimen-va-style-art-nouveau': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-art-nouveau', opts.subject);
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="新艺术运动曲线装饰样本">
        <rect width="400" height="260" fill="#F4ECDC"/>
        <!-- Ornate botanical arched frame -->
        <path d="M36,244 L36,92 C36,36 112,18 200,18 C288,18 364,36 364,92 L364,244 Z" fill="#EAE0C8" stroke="#3B2F26" stroke-width="3"/>
        <path d="M48,236 L48,96 C48,48 118,30 200,30 C282,30 352,48 352,96 L352,236" fill="none" stroke="#6F7F5B" stroke-width="2"/>
        <!-- Mucha circular mosaic halo -->
        <circle cx="200" cy="118" r="68" fill="#C89B54" opacity="0.28" stroke="#3B2F26" stroke-width="2.5"/>
        <circle cx="200" cy="118" r="56" fill="#F4ECDC" stroke="#C89B54" stroke-width="2" stroke-dasharray="6 4"/>
        <!-- Whiplash S-curves & botanical lilies -->
        <path d="M84,234 C66,170 128,154 114,96 C104,64 148,46 176,68" fill="none" stroke="#3B2F26" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M316,234 C334,170 272,154 286,96 C296,64 252,46 224,68" fill="none" stroke="#3B2F26" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M132,212 C164,168 236,168 268,212" fill="none" stroke="#6F7F5B" stroke-width="2.2"/>
        <!-- Central organic iris/floral medallion -->
        <path d="M200,72 C220,96 220,136 200,156 C180,136 180,96 200,72 Z" fill="#C97B63" stroke="#3B2F26" stroke-width="2.2"/>
        <path d="M200,156 C236,138 242,102 216,86 C210,112 204,132 200,156 Z" fill="#6F7F5B" stroke="#3B2F26" stroke-width="1.8"/>
        <path d="M200,156 C164,138 158,102 184,86 C190,112 196,132 200,156 Z" fill="#6F7F5B" stroke="#3B2F26" stroke-width="1.8"/>
        <rect x="116" y="198" width="168" height="26" rx="13" fill="#F4ECDC" stroke="#3B2F26" stroke-width="2"/>
        <text x="200" y="215" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-weight="700" fill="#3B2F26" letter-spacing="3">ART NOUVEAU</text>
      </svg>`;
    },

    'specimen-va-style-constructivism': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-constructivism', opts.subject);
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="构成主义先锋海报样本">
        <rect width="400" height="260" fill="#EFE6D5"/>
        <!-- Aggressive radiating megaphone beams -->
        <polygon points="74,174 378,24 378,104" fill="#D62828"/>
        <polygon points="74,174 378,136 378,184" fill="#141414"/>
        <!-- Sharp red wedge piercing black circle (Beat the Whites with the Red Wedge homage) -->
        <circle cx="118" cy="148" r="62" fill="#141414"/>
        <polygon points="104,156 260,54 218,162" fill="#D62828"/>
        <circle cx="100" cy="144" r="18" fill="#EFE6D5"/>
        <!-- Slanted bold propaganda bar -->
        <g transform="rotate(-19 250 118)">
          <rect x="150" y="88" width="224" height="32" fill="#141414"/>
          <text x="164" y="110" font-family="Impact, Helvetica Neue, sans-serif" font-size="19" font-weight="900" fill="#EFE6D5" letter-spacing="2.5">CONSTRUCTIVISM</text>
        </g>
        <rect x="24" y="216" width="352" height="22" fill="#141414"/>
        <text x="36" y="231" font-family="Helvetica Neue, Arial, sans-serif" font-size="10" font-weight="800" fill="#EFE6D5" letter-spacing="3">AVANT-GARDE · RED / BLACK / CREAM</text>
      </svg>`;
    },

    'specimen-va-style-y2k-chrome': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-y2k-chrome', opts.subject);
      const gid = nextUid('chrome');
      const bgid = nextUid('y2kbg');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Y2K 千禧金属未来样本">
        <defs>
          <linearGradient id="${bgid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E2ECFA"/><stop offset="50%" stop-color="#F5E6FA"/><stop offset="100%" stop-color="#DBEAFE"/></linearGradient>
          <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFFFFF"/><stop offset="32%" stop-color="#94A3B8"/><stop offset="52%" stop-color="#1E293B"/>
            <stop offset="68%" stop-color="#E0F2FE"/><stop offset="86%" stop-color="#F472B6"/><stop offset="100%" stop-color="#FFFFFF"/>
          </linearGradient>
        </defs>
        <rect width="400" height="260" fill="url(#${bgid})"/>
        <!-- Fine millennium grid -->
        <g stroke="#60A5FA" stroke-width="0.6" opacity="0.35"><line x1="0" y1="65" x2="400" y2="65"/><line x1="0" y1="130" x2="400" y2="130"/><line x1="0" y1="195" x2="400" y2="195"/><line x1="100" y1="0" x2="100" y2="260"/><line x1="200" y1="0" x2="200" y2="260"/><line x1="300" y1="0" x2="300" y2="260"/></g>
        <!-- Tilted Orbital Rings -->
        <ellipse cx="200" cy="130" rx="154" ry="44" transform="rotate(-16 200 130)" fill="none" stroke="#1E293B" stroke-width="2.5"/>
        <ellipse cx="200" cy="130" rx="142" ry="38" transform="rotate(14 200 130)" fill="none" stroke="#F472B6" stroke-width="2"/>
        <!-- Liquid Chrome Central Blob -->
        <path d="M138,130 C138,88 176,72 204,84 C236,70 268,94 264,132 C260,174 224,186 196,174 C162,188 138,166 138,130 Z" fill="url(#${gid})" stroke="#1E293B" stroke-width="1.8"/>
        <text x="200" y="142" text-anchor="middle" font-family="Arial Black, Helvetica Neue, sans-serif" font-size="34" font-weight="900" fill="#FFFFFF" stroke="#1E293B" stroke-width="2" letter-spacing="3">Y2K</text>
        <!-- 4-point chrome sparkles -->
        <path d="M74,64 L78,78 L92,82 L78,86 L74,100 L70,86 L56,82 L70,78 Z" fill="#1E293B"/>
        <path d="M328,166 L331,176 L341,179 L331,182 L328,192 L325,182 L315,179 L325,176 Z" fill="#60A5FA" stroke="#1E293B" stroke-width="1"/>
        <!-- Micro barcode -->
        <g fill="#1E293B" opacity="0.75"><rect x="26" y="226" width="2" height="14"/><rect x="31" y="226" width="4" height="14"/><rect x="38" y="226" width="1.5" height="14"/><rect x="42" y="226" width="3" height="14"/><rect x="48" y="226" width="2" height="14"/></g>
        <text x="374" y="237" text-anchor="end" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#1E293B">CYBER_CHROME // 2000</text>
      </svg>`;
    },

    'specimen-va-style-vaporwave': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-vaporwave', opts.subject);
      const gid = nextUid('vw-sky');
      const pid = nextUid('vw-check');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蒸汽波复古拼贴样本">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#C4B5FD"/><stop offset="52%" stop-color="#F9A8D4"/><stop offset="100%" stop-color="#67E8F9"/></linearGradient>
          <pattern id="${pid}" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#1E1B4B"/><rect x="12" y="12" width="12" height="12" fill="#1E1B4B"/><rect x="12" width="12" height="12" fill="#FFFFFF"/><rect y="12" width="12" height="12" fill="#FFFFFF"/></pattern>
        </defs>
        <rect width="400" height="176" fill="url(#${gid})"/>
        <rect y="176" width="400" height="84" fill="url(#${pid})" opacity="0.88"/>
        <!-- Pastel Sun -->
        <circle cx="110" cy="112" r="46" fill="#FEF08A" opacity="0.9"/>
        <!-- Win95 Dialog Window -->
        <rect x="206" y="42" width="166" height="114" fill="#D4D0C8" stroke="#1E1B4B" stroke-width="2"/>
        <rect x="208" y="44" width="162" height="20" fill="#1E3A8A"/>
        <text x="215" y="58" font-family="ui-monospace, monospace" font-size="9" font-weight="700" fill="#FFFFFF">AESTHETIC.EXE</text>
        <rect x="352" y="47" width="14" height="14" fill="#D4D0C8"/>
        <text x="359" y="57" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#111">×</text>
        <text x="289" y="98" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#1E1B4B" letter-spacing="2">ＶＡＰＯＲ</text>
        <rect x="256" y="116" width="66" height="22" fill="#D4D0C8" stroke="#1E1B4B" stroke-width="1.5"/>
        <text x="289" y="131" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9" fill="#111">O K</text>
        <!-- Classical Greek Bust Silhouette -->
        <circle cx="122" cy="116" r="26" fill="#F8FAFC" stroke="#1E1B4B" stroke-width="1.5"/>
        <path d="M88,208 C92,158 104,148 122,148 C140,148 152,158 156,208 Z" fill="#F8FAFC" stroke="#1E1B4B" stroke-width="1.5"/>
        <rect x="96" y="206" width="52" height="14" fill="#C4B5FD" stroke="#1E1B4B" stroke-width="1.5"/>
      </svg>`;
    },

    'specimen-va-style-editorial-illustration': (mode, opts) => {
      if (opts && opts.subject && opts.subject !== 'default') return renderStyleSubject('specimen-va-style-editorial-illustration', opts.subject);
      const fid = nextUid('ed-grain');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="现代编辑概念插画样本">
        <defs><filter id="${fid}"><feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="3" result="n"/><feColorMatrix type="saturate" values="0" in="n" result="g"/><feComponentTransfer in="g" result="a"><feFuncA type="linear" slope="0.12"/></feComponentTransfer><feBlend in="SourceGraphic" in2="a" mode="multiply"/></filter></defs>
        <rect width="400" height="260" fill="#F8F5EE"/>
        <g filter="url(#${fid})">
          <!-- Conceptual visual metaphor: open doorway to glowing horizon + ladder -->
          <rect x="132" y="34" width="136" height="192" rx="68" fill="#1E293B"/>
          <rect x="150" y="54" width="100" height="172" rx="50" fill="#E06D4A"/>
          <circle cx="200" cy="108" r="28" fill="#EAB308"/>
          <path d="M150,180 Q200,152 250,186 L250,226 L150,226 Z" fill="#1E293B"/>
          <!-- Stylized miniature ladder climbing into idea -->
          <line x1="214" y1="226" x2="226" y2="146" stroke="#F8F5EE" stroke-width="2.5"/>
          <line x1="230" y1="226" x2="242" y2="146" stroke="#F8F5EE" stroke-width="2.5"/>
          <line x1="218" y1="204" x2="233" y2="204" stroke="#F8F5EE" stroke-width="2"/>
          <line x1="221" y1="184" x2="236" y2="184" stroke="#F8F5EE" stroke-width="2"/>
          <line x1="224" y1="164" x2="239" y2="164" stroke="#F8F5EE" stroke-width="2"/>
        </g>
        <text x="200" y="248" text-anchor="middle" font-family="Georgia, serif" font-size="9.5" fill="#1E293B" letter-spacing="2">CONCEPTUAL METAPHOR · 4-COLOR GRAIN</text>
      </svg>`;
    },

    /* ==================== 18 COLOR SYSTEMS ==================== */
    'specimen-va-palette-editorial-paper': (mode) => renderPaletteLive({
      bg: '#F6F3EC', surface: '#EFEAE0', ink: '#1D1B18', muted: '#6E685F', line: '#DDD6C8',
      accent: '#9E472A', accentText: '#F6F3EC', tag: 'EDITORIAL PAPER', wcag: '14.8:1 AAA',
      headline: '典藏纸墨与沉静阅读', subline: '微暖纸调消解纯白眩光，古铜赤褐克制点睛',
      swatches: [
        { hex: '#F6F3EC', role: 'Canvas', weight: 65, textOn: '#1D1B18' },
        { hex: '#EFEAE0', role: 'Surface', weight: 15, textOn: '#1D1B18' },
        { hex: '#1D1B18', role: 'Ink', weight: 12, textOn: '#F6F3EC' },
        { hex: '#9E472A', role: 'Accent', weight: 8, textOn: '#F6F3EC' },
      ],
    }, mode),

    'specimen-va-palette-swiss-vermilion': (mode) => renderPaletteLive({
      bg: '#F5F3EE', surface: '#FFFFFF', ink: '#111111', muted: '#5C5B57', line: '#D6D3CB',
      accent: '#E03C28', accentText: '#FFFFFF', tag: 'SWISS SIGNAL', wcag: '17.1:1 AAA',
      headline: '骨白墨黑 · 单一朱红', subline: '极致黑白边界 + 唯一高饱和信号焦点',
      swatches: [
        { hex: '#F5F3EE', role: 'Bone', weight: 68, textOn: '#111111' },
        { hex: '#111111', role: 'Ink', weight: 18, textOn: '#FFFFFF' },
        { hex: '#5C5B57', role: 'Neutral', weight: 6, textOn: '#FFFFFF' },
        { hex: '#E03C28', role: 'Vermilion', weight: 8, textOn: '#FFFFFF' },
      ],
    }, mode),

    'specimen-va-palette-nordic-mist': (mode) => renderPaletteLive({
      bg: '#F4F7F9', surface: '#E8EEF2', ink: '#1E293B', muted: '#64748B', line: '#CBD5E1',
      accent: '#3B6B8C', accentText: '#FFFFFF', tag: 'NORDIC MIST', wcag: '13.4:1 AAA',
      headline: '理性冷雾与低噪界面', subline: '石板蓝灰阶梯分层，适合长时专注工具',
      swatches: [
        { hex: '#F4F7F9', role: 'Ice', weight: 62, textOn: '#1E293B' },
        { hex: '#E8EEF2', role: 'Mist', weight: 18, textOn: '#1E293B' },
        { hex: '#1E293B', role: 'Slate', weight: 12, textOn: '#FFFFFF' },
        { hex: '#3B6B8C', role: 'Fjord', weight: 8, textOn: '#FFFFFF' },
      ],
    }, mode),

    'specimen-va-palette-terracotta-earth': (mode) => renderPaletteLive({
      bg: '#F5EDE2', surface: '#EADCCB', ink: '#2D211B', muted: '#6E5A4F', line: '#D8C5AF',
      accent: '#C85A32', accentText: '#FFF8F2', tag: 'TERRACOTTA', wcag: '13.8:1 AAA',
      headline: '沙岩赤陶与大地温度', subline: '烘焙咖啡深棕替纯黑，温暖自然有手作感',
      swatches: [
        { hex: '#F5EDE2', role: 'Sand', weight: 58, textOn: '#2D211B' },
        { hex: '#2D211B', role: 'Espresso', weight: 15, textOn: '#F5EDE2' },
        { hex: '#C85A32', role: 'Clay', weight: 15, textOn: '#FFFFFF' },
        { hex: '#6E7752', role: 'Olive', weight: 12, textOn: '#FFFFFF' },
      ],
    }, mode),

    'specimen-va-palette-obsidian-amber': (mode) => renderPaletteLive({
      bg: '#0E0F12', surface: '#181A20', ink: '#EDEBE6', muted: '#949088', line: '#2B2E36',
      accent: '#E5A93C', accentText: '#0E0F12', tag: 'OBSIDIAN AMBER', wcag: '15.6:1 AAA',
      headline: '黑曜石底 · 精准琥珀金', subline: '柔象牙白防晕眩，单支暖金锁住专业焦点',
      swatches: [
        { hex: '#0E0F12', role: 'Obsidian', weight: 64, textOn: '#EDEBE6' },
        { hex: '#181A20', role: 'Surface', weight: 18, textOn: '#EDEBE6' },
        { hex: '#EDEBE6', role: 'Ivory', weight: 10, textOn: '#0E0F12' },
        { hex: '#E5A93C', role: 'Amber', weight: 8, textOn: '#0E0F12' },
      ],
    }, mode),

    'specimen-va-palette-cyber-acid': (mode) => renderPaletteLive({
      bg: '#090A10', surface: '#131624', ink: '#F0F4FF', muted: '#8B95B2', line: '#232842',
      accent: '#C8FF2E', accentText: '#090A10', tag: 'ACID NEON', wcag: '16.4:1 AAA',
      headline: '暗夜吸光 · 酸绿电光青', subline: '高能荧光严格限用于信号、数据线与关键触发',
      swatches: [
        { hex: '#090A10', role: 'Void', weight: 66, textOn: '#F0F4FF' },
        { hex: '#131624', role: 'Panel', weight: 18, textOn: '#F0F4FF' },
        { hex: '#C8FF2E', role: 'Acid', weight: 9, textOn: '#090A10' },
        { hex: '#00E5FF', role: 'Cyan', weight: 7, textOn: '#090A10' },
      ],
    }, mode),

    'specimen-va-palette-botanical-sage': (mode) => renderPaletteLive({
      bg: '#F5F7F2', surface: '#E7EFE6', ink: '#1F3327', muted: '#5A7061', line: '#CFDDD0',
      accent: '#4D7358', accentText: '#F5F7F2', tag: 'BOTANICAL SAGE', wcag: '13.1:1 AAA',
      headline: '奶油白与鼠尾草清绿', subline: '深松针绿替代纯黑，低压力护眼自然系',
      swatches: [
        { hex: '#F5F7F2', role: 'Cream', weight: 62, textOn: '#1F3327' },
        { hex: '#E7EFE6', role: 'Eucalyptus', weight: 16, textOn: '#1F3327' },
        { hex: '#7E9A84', role: 'Sage', weight: 12, textOn: '#FFFFFF' },
        { hex: '#1F3327', role: 'Pine', weight: 10, textOn: '#F5F7F2' },
      ],
    }, mode),

    'specimen-va-palette-bauhaus-primary': (mode) => renderPaletteLive({
      bg: '#F4EFE6', surface: '#FFFFFF', ink: '#161616', muted: '#57534E', line: '#161616',
      accent: '#D93829', accentText: '#FFFFFF', tag: 'TRIADIC PRIMARY', wcag: '15.9:1 AAA',
      headline: '红黄蓝三角色 · 非均分构成', subline: '大面积暖白与墨黑隔断，让三原色成熟不幼稚',
      swatches: [
        { hex: '#F4EFE6', role: 'Canvas', weight: 56, textOn: '#161616' },
        { hex: '#161616', role: 'Black', weight: 14, textOn: '#FFFFFF' },
        { hex: '#D93829', role: 'Red', weight: 12, textOn: '#FFFFFF' },
        { hex: '#F2B705', role: 'Yellow', weight: 10, textOn: '#161616' },
        { hex: '#1E4E8C', role: 'Blue', weight: 8, textOn: '#FFFFFF' },
      ],
    }, mode),

    /* ---- 10 NEW V2 COLOR SYSTEMS ---- */
    'specimen-va-palette-monochromatic': (mode) => renderPaletteLive({
      bg: '#F1F5FB', surface: '#DCE7F7', ink: '#0F1E38', muted: '#475569', line: '#BFD3F2',
      accent: '#2563EB', accentText: '#FFFFFF', tag: 'MONOCHROMATIC · H=218°', wcag: '14.2:1 AAA',
      headline: '单一色相 · 五阶明度分层', subline: '零色相冲突，纯靠亮度阶梯建立专业统一感',
      swatches: [
        { hex: '#F1F5FB', role: 'Ice', weight: 62, textOn: '#0F1E38' },
        { hex: '#DCE7F7', role: 'Tint', weight: 18, textOn: '#0F1E38' },
        { hex: '#0F1E38', role: 'Deep', weight: 12, textOn: '#FFFFFF' },
        { hex: '#2563EB', role: 'Cobalt', weight: 8, textOn: '#FFFFFF' },
      ],
    }, mode),

    'specimen-va-palette-analogous': (mode) => renderPaletteLive({
      bg: '#F2F8F7', surface: '#E4F1EF', ink: '#102A36', muted: '#4B6B78', line: '#C4DFDC',
      accent: '#0D7A7E', accentText: '#FFFFFF', tag: 'ANALOGOUS · 160°–215°', wcag: '13.5:1 AAA',
      headline: '邻近三色 · 自然山海过渡', subline: '钴蓝、孔雀青与翡翠绿相邻渐变，温和丰盈',
      swatches: [
        { hex: '#F2F8F7', role: 'Canvas', weight: 58, textOn: '#102A36' },
        { hex: '#102A36', role: 'Ink', weight: 14, textOn: '#FFFFFF' },
        { hex: '#0D7A7E', role: 'Teal', weight: 14, textOn: '#FFFFFF' },
        { hex: '#235FA4', role: 'Blue', weight: 7, textOn: '#FFFFFF' },
        { hex: '#2A9D7C', role: 'Emerald', weight: 7, textOn: '#FFFFFF' },
      ],
    }, mode),

    'specimen-va-palette-complementary': (mode) => renderPaletteLive({
      bg: '#F8F9FA', surface: '#FFFFFF', ink: '#111827', muted: '#4B5563', line: '#D1D5DB',
      accent: '#EA580C', accentText: '#FFFFFF', tag: 'COMPLEMENTARY · 180°', wcag: '16.5:1 AAA',
      headline: '180° 互补 · 钴蓝配炽橙', subline: '严格主次悬殊面积配比，拒绝 50:50 硬碰硬',
      swatches: [
        { hex: '#F8F9FA', role: 'Neutral', weight: 60, textOn: '#111827' },
        { hex: '#1D4ED8', role: 'Cobalt', weight: 24, textOn: '#FFFFFF' },
        { hex: '#111827', role: 'Ink', weight: 8, textOn: '#FFFFFF' },
        { hex: '#EA580C', role: 'Orange', weight: 8, textOn: '#FFFFFF' },
      ],
    }, mode),

    'specimen-va-palette-split-complementary': (mode) => renderPaletteLive({
      bg: '#FAF8F5', surface: '#FFFFFF', ink: '#1E3A5F', muted: '#526A85', line: '#E2DDD5',
      accent: '#D95D39', accentText: '#FFFFFF', tag: 'SPLIT-COMPLEMENT Y', wcag: '11.4:1 AAA',
      headline: 'Y 字分裂互补 · 高阶三色', subline: '深靛蓝配琥珀金与珊瑚红，张力强而不刺眼',
      swatches: [
        { hex: '#FAF8F5', role: 'Ivory', weight: 60, textOn: '#1E3A5F' },
        { hex: '#1E3A5F', role: 'Indigo', weight: 24, textOn: '#FFFFFF' },
        { hex: '#E09F3E', role: 'Amber', weight: 10, textOn: '#1E3A5F' },
        { hex: '#D95D39', role: 'Coral', weight: 6, textOn: '#FFFFFF' },
      ],
    }, mode),

    'specimen-va-palette-tetradic': (mode) => renderPaletteLive({
      bg: '#F9FAFB', surface: '#FFFFFF', ink: '#111827', muted: '#4B5563', line: '#E5E7EB',
      accent: '#0F766E', accentText: '#FFFFFF', tag: 'TETRADIC · 4-HUE', wcag: '16.8:1 AAA',
      headline: '双互补四色 · 多类目系统', subline: '深青、铁锈橙、靛紫、赭黄统一饱和基线',
      swatches: [
        { hex: '#F9FAFB', role: 'Base', weight: 56, textOn: '#111827' },
        { hex: '#0F766E', role: 'Teal', weight: 16, textOn: '#FFFFFF' },
        { hex: '#D95D39', role: 'Rust', weight: 10, textOn: '#FFFFFF' },
        { hex: '#5B4B8A', role: 'Violet', weight: 10, textOn: '#FFFFFF' },
        { hex: '#D4A017', role: 'Ochre', weight: 8, textOn: '#111827' },
      ],
    }, mode),

    'specimen-va-palette-warm-cool-contrast': (mode) => renderPaletteLive({
      bg: '#0C2330', surface: '#143546', ink: '#EDF5F7', muted: '#9CC0CE', line: '#225268',
      accent: '#F28C28', accentText: '#0C2330', tag: 'TEAL & ORANGE', wcag: '13.9:1 AAA',
      headline: '冷退暖进 · 电影双温对比', subline: '深海青退作背景纵深，暖琥珀瞬间点亮前景',
      swatches: [
        { hex: '#0C2330', role: 'Abyss', weight: 58, textOn: '#EDF5F7' },
        { hex: '#1A4B5C', role: 'Teal', weight: 20, textOn: '#EDF5F7' },
        { hex: '#EDF5F7', role: 'Mist', weight: 10, textOn: '#0C2330' },
        { hex: '#F28C28', role: 'Amber', weight: 12, textOn: '#0C2330' },
      ],
    }, mode),

    'specimen-va-palette-achromatic-mono': (mode) => renderPaletteLive({
      bg: '#FAFAFA', surface: '#EAEAEA', ink: '#111111', muted: '#6B6B6B', line: '#D4D4D4',
      accent: '#111111', accentText: '#FAFAFA', tag: 'ACHROMATIC · S=0%', wcag: '18.2:1 AAA',
      headline: '极致黑白灰 · 零色相干扰', subline: '彻底剥离色彩情绪，让构图与字体成为唯一主角',
      swatches: [
        { hex: '#FAFAFA', role: 'White', weight: 65, textOn: '#111111' },
        { hex: '#EAEAEA', role: 'Light', weight: 15, textOn: '#111111' },
        { hex: '#6B6B6B', role: 'Mid', weight: 8, textOn: '#FFFFFF' },
        { hex: '#111111', role: 'Black', weight: 12, textOn: '#FFFFFF' },
      ],
    }, mode),

    'specimen-va-palette-morandi-muted': (mode) => renderPaletteLive({
      bg: '#F0ECE6', surface: '#E6E0D7', ink: '#3D3835', muted: '#756D68', line: '#D4CCC2',
      accent: '#96A5B0', accentText: '#FFFFFF', tag: 'MORANDI GRAY', wcag: '10.1:1 AAA',
      headline: '莫兰迪灰调 · 全色掺灰', subline: '饱和度压至 12–25%，宁静内敛的静物高级灰',
      swatches: [
        { hex: '#F0ECE6', role: 'Oat', weight: 54, textOn: '#3D3835' },
        { hex: '#C7B1A8', role: 'Rose', weight: 16, textOn: '#3D3835' },
        { hex: '#96A5B0', role: 'Slate', weight: 14, textOn: '#FFFFFF' },
        { hex: '#9FA696', role: 'Sage', weight: 8, textOn: '#FFFFFF' },
        { hex: '#3D3835', role: 'Ink', weight: 8, textOn: '#F0ECE6' },
      ],
    }, mode),

    'specimen-va-palette-macaron-pastel': (mode) => renderPaletteLive({
      bg: '#FFFDF9', surface: '#FFF5F9', ink: '#2E294E', muted: '#6D648A', line: '#F3D8E6',
      accent: '#2E294E', accentText: '#FFFDF9', tag: 'MACARON PASTEL', wcag: '13.2:1 AAA',
      headline: '马卡龙粉彩 · 掺白高明度', subline: '樱花粉、薄荷绿、奶油黄配深莓紫字锚定清晰度',
      swatches: [
        { hex: '#FFFDF9', role: 'Milk', weight: 52, textOn: '#2E294E' },
        { hex: '#FBCFE8', role: 'Blossom', weight: 14, textOn: '#2E294E' },
        { hex: '#B8F2E6', role: 'Mint', weight: 12, textOn: '#2E294E' },
        { hex: '#FEF08A', role: 'Lemon', weight: 12, textOn: '#2E294E' },
        { hex: '#2E294E', role: 'Plum', weight: 10, textOn: '#FFFFFF' },
      ],
    }, mode),

    'specimen-va-palette-jewel-tones': (mode) => renderPaletteLive({
      bg: '#0D2B24', surface: '#133A31', ink: '#F6F1E7', muted: '#B4C7BE', line: '#26594D',
      accent: '#D4AF37', accentText: '#0D2B24', tag: 'RICH JEWEL TONES', wcag: '13.1:1 AAA',
      headline: '祖母绿蓝宝 · 鎏金典藏', subline: '低明度高醇度矿石深彩，浓郁华贵的礼序气场',
      swatches: [
        { hex: '#0D2B24', role: 'Emerald', weight: 54, textOn: '#F6F1E7' },
        { hex: '#1B3B6F', role: 'Sapphire', weight: 18, textOn: '#F6F1E7' },
        { hex: '#8B1E3F', role: 'Ruby', weight: 12, textOn: '#F6F1E7' },
        { hex: '#D4AF37', role: 'Gold', weight: 8, textOn: '#0D2B24' },
        { hex: '#F6F1E7', role: 'Ivory', weight: 8, textOn: '#0D2B24' },
      ],
    }, mode),

    /* ==================== 14 TYPOGRAPHY & LAYOUT ==================== */
    'specimen-va-type-editorial-serif': (mode) => renderTypographyLive({
      bg: '#F7F4EE', ink: '#1C1917', muted: '#57534E', line: '#DDD6CA', accent: '#9E472A',
      eyebrow: 'ISSUE 04 · ARCHITECTURAL MONOGRAPH', eyebrowTrack: '0.16em',
      metaFont: '-apple-system, Helvetica Neue, sans-serif', displayFont: 'Georgia, "Songti SC", serif',
      displayWeight: '500', displayTrack: '-0.02em', displayLH: '1.08', cardSize: '25px', detailSize: '36px',
      displayText: 'The Quiet Weight of <em>Printed</em> Form', bodyFont: 'Georgia, "Songti SC", serif', bodyLH: '1.68',
      bodyText: '高笔画反差衬线搭配宽字距全大写眉题，让数字页面拥有典藏杂志的仪式感与长文呼吸节奏。',
      specLeft: 'Serif · Ratio 1.333', specRight: 'LH 1.7 / Track -0.02em',
    }, mode),

    'specimen-va-type-grotesk-swiss': (mode) => renderTypographyLive({
      bg: '#F5F3EE', ink: '#111111', muted: '#525252', line: '#111111', accent: '#E03C28',
      eyebrow: '02 / SYSTEMATIC GRID', eyebrowTrack: '0.08em',
      metaFont: '"Helvetica Neue", Arial, sans-serif', displayFont: '"Helvetica Neue", "PingFang SC", Arial, sans-serif',
      displayWeight: '800', displayTrack: '-0.035em', displayLH: '0.98', cardSize: '26px', detailSize: '40px',
      displayText: 'Objective Clarity 2026', bodyFont: '"Helvetica Neue", "PingFang SC", sans-serif', bodyLH: '1.48',
      bodyText: '单一无衬线字族，严格左对齐与等宽数字，仅靠字号级差与字重建立刀刻般的信息层级。',
      specLeft: 'Neo-Grotesk · 4:1 Scale', specRight: 'Flush Left / tabular-nums',
    }, mode),

    'specimen-va-type-mono-technical': (mode) => renderTypographyLive({
      bg: '#0E1117', ink: '#E6EDF3', muted: '#8B949E', line: '#30363D', accent: '#58A6FF',
      eyebrow: '[SPEC::VA-TYPE-03] // CALIBRATED', eyebrowTrack: '0.06em',
      metaFont: 'ui-monospace, SFMono-Regular, Menlo, monospace', displayFont: 'ui-monospace, SFMono-Regular, Menlo, monospace',
      displayWeight: '700', displayTrack: '-0.02em', displayLH: '1.15', cardSize: '19px', detailSize: '27px',
      displayText: '01_GRID_MATRIX :: 1200px', bodyFont: 'ui-monospace, SFMono-Regular, Menlo, monospace', bodyLH: '1.6',
      bodyText: 'KEY: MONOSPACE | WIDTH: FIXED | 0/O & 1/l CLEAR — 专为参数表、编号索引与技术文档而生。',
      specLeft: 'Monospace · Fixed Pitch', specRight: 'LH 1.55 / [TAG] Aligned',
    }, mode),

    'specimen-va-type-humanist-warm': (mode) => renderTypographyLive({
      bg: '#FBF7F0', ink: '#2C2622', muted: '#6B6057', line: '#E6DDD0', accent: '#C85A32',
      eyebrow: 'Learning Guide · 阅读友好体系', eyebrowTrack: '0.04em',
      metaFont: '-apple-system, "PingFang SC", sans-serif', displayFont: '"Hiragino Sans", "PingFang SC", sans-serif',
      displayWeight: '600', displayTrack: '-0.01em', displayLH: '1.28', cardSize: '21px', detailSize: '30px',
      displayText: '让复杂概念像对话一样自然展开', bodyFont: '"PingFang SC", -apple-system, sans-serif', bodyLH: '1.78',
      bodyText: '温和的字号比例（2.2:1）、宽舒 1.75 行高与暖炭灰字色，消除阅读压迫感，适合教育与长文产品。',
      specLeft: 'Humanist · 2.2:1 Gentle', specRight: 'LH 1.75 / Warm Ink #2C2622',
    }, mode),

    'specimen-va-type-condensed-poster': (mode) => renderTypographyLive({
      bg: '#121212', ink: '#F8F7F4', muted: '#A3A3A3', line: '#333333', accent: '#FFE600',
      eyebrow: 'LIMITED EDITION · FILM & KEYNOTE TITLE', eyebrowTrack: '0.18em',
      metaFont: 'ui-monospace, Menlo, monospace', displayFont: '"Arial Narrow", "Impact", "DIN Condensed", sans-serif',
      displayWeight: '900', displayTrack: '-0.01em', displayLH: '0.88', cardSize: '32px', detailSize: '48px',
      displayExtra: 'text-transform:uppercase;transform:scaleY(1.1);transform-origin:left center;',
      displayText: 'MAXIMUM<br/>VISUAL IMPACT', bodyFont: '-apple-system, sans-serif', bodyLH: '1.45',
      bodyText: '纵向拉高、横向压缩的大字墙撑满画布 90% 宽度，配极小元信息制造 6:1 戏剧尺度反差。',
      specLeft: 'Condensed Display · 6:1+', specRight: 'LH 0.88 / ALL CAPS',
    }, mode),

    'specimen-va-type-serif-sans-pair': (mode) => renderTypographyLive({
      bg: '#FFFFFF', ink: '#18181B', muted: '#52525B', line: '#E4E4E7', accent: '#2563EB',
      eyebrow: 'SERIF DISPLAY + SANS INTERFACE · 中英混排', eyebrowTrack: '0.08em',
      metaFont: '-apple-system, Inter, sans-serif', displayFont: 'Georgia, "Songti SC", serif',
      displayWeight: '600', displayTrack: '-0.02em', displayLH: '1.15', cardSize: '23px', detailSize: '33px',
      displayText: '人文标题，Design System 界面', bodyFont: '-apple-system, "PingFang SC", sans-serif', bodyLH: '1.65',
      bodyText: '标题用衬线体定调文化质感，正文与交互控件采用干净无衬线体，中英之间留出呼吸间隙。',
      specLeft: '2-Family Strict Split', specRight: 'Serif H1 + Sans UI/Body',
    }, mode),

    /* ---- 8 NEW V2 TYPOGRAPHY & LAYOUT ---- */
    'specimen-va-type-script-handwritten': (mode) => renderTypographyLive({
      bg: '#FCF8F2', ink: '#2B221D', muted: '#6B5D54', line: '#E5DACB', accent: '#B4533C',
      eyebrow: 'PERSONAL NOTE · SCRIPT ACCENT', eyebrowTrack: '0.12em',
      metaFont: '-apple-system, sans-serif', displayFont: '"Snell Roundhand", "Bradley Hand", "Segoe Script", cursive',
      displayWeight: '500', displayTrack: '0.01em', displayLH: '1.18', cardSize: '28px', detailSize: '40px',
      displayText: 'Handcrafted with Warmth', bodyFont: '-apple-system, "PingFang SC", sans-serif', bodyLH: '1.65',
      bodyText: '手写连笔仅限短主标、签名与批注；正文严格回退清晰无衬线体，杜绝长段落全大写手写。',
      specLeft: 'Script Accent Only', specRight: 'Mixed Case / Clean Sans Body',
    }, mode),

    'specimen-va-type-cjk-songti': (mode) => renderTypographyLive({
      bg: '#F6F3EC', ink: '#1D1B18', muted: '#5B564F', line: '#DDD6C8', accent: '#9E472A',
      eyebrow: '中文典籍 · SONG TI / MING', eyebrowTrack: '0.14em',
      metaFont: '"Songti SC", "STSong", Georgia, serif', displayFont: '"Songti SC", "Noto Serif SC", "STSong", serif',
      displayWeight: '700', displayTrack: '0.04em', displayLH: '1.22', cardSize: '24px', detailSize: '34px',
      displayText: '横细竖粗，书卷典雅', bodyFont: '"Songti SC", "Noto Serif SC", "STSong", serif', bodyLH: '1.85',
      bodyText: '宋体承袭雕版印刷风骨，撇捺自带精致三角饰角；16px 以上配 1.85 行高，赋予中文长文静谧权威感。',
      specLeft: 'Songti SC · 1.85 LH', specRight: '35–42 CJK chars/line',
    }, mode),

    'specimen-va-type-cjk-heiti': (mode) => renderTypographyLive({
      bg: '#F8FAFC', ink: '#0F172A', muted: '#475569', line: '#CBD5E1', accent: '#2563EB',
      eyebrow: '现代屏显 · CJK HEITI GOTHIC', eyebrowTrack: '0.08em',
      metaFont: '"PingFang SC", "Noto Sans SC", sans-serif', displayFont: '"PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif',
      displayWeight: '800', displayTrack: '-0.02em', displayLH: '1.16', cardSize: '24px', detailSize: '34px',
      displayText: '等粗锐利，现代信息秩序', bodyFont: '"PingFang SC", "Noto Sans SC", sans-serif', bodyLH: '1.65',
      bodyText: '笔画粗细均匀无饰角，小至 11px 标签依然清晰不糊；依靠 800 / 600 / 400 字重梯队精准拉开层级。',
      specLeft: 'PingFang / Noto Sans SC', specRight: 'Weight 800 / 600 / 400',
    }, mode),

    'specimen-va-type-cjk-kaiti-calligraphy': (mode) => renderTypographyLive({
      bg: '#F7F2E7', ink: '#26201A', muted: '#6E6357', line: '#DED4C0', accent: '#B83B2B',
      eyebrow: '文人笔意 · KAITI CALLIGRAPHIC', eyebrowTrack: '0.16em',
      metaFont: '"Kaiti SC", "STKaiti", serif', displayFont: '"Kaiti SC", "STKaiti", "KaiTi", serif',
      displayWeight: '500', displayTrack: '0.12em', displayLH: '1.3', cardSize: '26px', detailSize: '36px',
      displayText: '山水清音，笔意温润', bodyFont: '"Songti SC", "STSong", serif', bodyLH: '1.8',
      bodyText: '保留毛笔起收提按与微斜笔势，专用于诗词、扉页题词与东方文化标题，宜配宽字距与充裕留白。',
      specLeft: 'Kaiti SC · Track +0.12em', specRight: 'Quotes & Cultural Titles',
    }, mode),

    'specimen-va-type-cjk-vertical': (mode) => {
      const isDetail = mode === 'detail';
      return `
      <div class="specimen-typo-vertical ${isDetail ? 'is-detail' : ''}">
        <div class="vtype-meta">VERTICAL-RL · 传统竖排</div>
        <div class="vtype-columns">
          <div class="vtype-title">山色空蒙雨亦奇</div>
          <div class="vtype-col">自上而下，自右向左。细竖界格线与舒展列距，为东亚诗文与海报注入静谧仪式感。</div>
          <div class="vtype-seal">雅</div>
        </div>
      </div>`;
    },

    'specimen-va-type-magazine-spread': (mode) => {
      const isDetail = mode === 'detail';
      return `
      <div class="specimen-typo-mag ${isDetail ? 'is-detail' : ''}">
        <div class="mag-header"><span>MONOCLE · ISSUE 18</span><span>PAGE 042</span></div>
        <div class="mag-headline">Architecture of Quiet Attention</div>
        <div class="mag-cols">
          <div class="mag-col"><span class="mag-dropcap">多</span>栏窄行宽加快阅读扫读节奏，首字下沉锁定视线起点，保持清晰纸媒韵律。</div>
          <div class="mag-col mag-quote">“好的版式不是装饰文字，而是为思考铺设节奏。”</div>
        </div>
      </div>`;
    },

    'specimen-va-type-dense-info': (mode) => {
      const isDetail = mode === 'detail';
      return `
      <div class="specimen-typo-dense ${isDetail ? 'is-detail' : ''}">
        <div class="dense-head"><span>SYS.SPEC // MATRIX</span><span class="dense-live">● LIVE</span></div>
        <table class="dense-table">
          <thead><tr><th>METRIC</th><th>STATUS</th><th style="text-align:right">VALUE</th></tr></thead>
          <tbody>
            <tr><td>LATENCY_P99</td><td><span class="dense-tag ok">OK</span></td><td class="num">14.2 ms</td></tr>
            <tr><td>THROUGHPUT</td><td><span class="dense-tag ok">OK</span></td><td class="num">48,920/s</td></tr>
            <tr><td>CACHE_HIT</td><td><span class="dense-tag warn">94%</span></td><td class="num">94.18 %</td></tr>
            <tr><td>GRID_UNIT</td><td><span class="dense-tag">SPEC</span></td><td class="num">4px / 1px</td></tr>
          </tbody>
        </table>
      </div>`;
    },

    'specimen-va-type-generous-whitespace': (mode) => {
      const isDetail = mode === 'detail';
      return `
      <div class="specimen-typo-white ${isDetail ? 'is-detail' : ''}">
        <div class="white-statement">Less noise.<br/>More weight.</div>
        <div class="white-rule"></div>
        <div class="white-foot">75% BREATHING MARGIN · SINGLE FOCAL STATEMENT</div>
      </div>`;
    },
  };

  global.VASpecimens = {
    register(map) {
      Object.assign(RENDERERS, map);
    },
    render(assetRef, mode = 'card', opts = {}) {
      if (opts && opts.item && opts.item.raster_file) {
        const alt = escapeHtml(opts.item.name || assetRef);
        const src = escapeHtml('../' + opts.item.raster_file);
        return `<div class="specimen-raster-wrap"><img class="specimen-raster-img" src="${src}" alt="${alt}" loading="lazy" /></div>`;
      }
      const fn = RENDERERS[assetRef];
      if (!fn) {
        if (opts && opts.item && opts.item.asset_status === 'pending_raster') {
          return renderPending(opts.item, mode, opts);
        }
        return `<div class="specimen-missing">Missing specimen renderer: ${escapeHtml(assetRef)}</div>`;
      }
      return fn(mode, opts);
    },
    renderPending,
    has(assetRef) {
      return Boolean(RENDERERS[assetRef]);
    },
    listRefs() {
      return Object.keys(RENDERERS);
    },
    nextUid,
  };
})(window);

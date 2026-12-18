/**
 * Visual Aesthetics Gallery — Procedural Specimen Renderer Engine
 * Every one of the 36 items maps 1:1 via asset_ref to a dedicated,
 * zero-dependency, immediately perceivable SVG / CSS live specimen.
 */
(function (global) {
  'use strict';

  let uidCounter = 0;
  function nextUid(prefix) {
    uidCounter += 1;
    return `${prefix}-${uidCounter}`;
  }

  function renderPaletteLive(cfg, mode) {
    const isDetail = mode === 'detail';
    const swatchesHtml = cfg.swatches
      .map(
        (s) => `
        <button type="button" class="swatch-chip" data-copy-hex="${s.hex}" title="点击复制 ${s.hex}" style="flex:${s.weight};background:${s.hex};color:${s.textOn};">
          <span class="swatch-hex">${s.hex}</span>
          ${isDetail ? `<span class="swatch-role">${s.role} · ${s.weight}%</span>` : ''}
        </button>`
      )
      .join('');

    return `
      <div class="specimen-palette ${isDetail ? 'is-detail' : ''}" style="background:${cfg.bg};color:${cfg.ink};border-color:${cfg.line};">
        <div class="palette-mini-ui">
          <div class="palette-mini-top">
            <span class="palette-tag" style="background:${cfg.accent};color:${cfg.accentText};">${cfg.tag}</span>
            <span class="palette-wcag" style="color:${cfg.muted};">WCAG ${cfg.wcag}</span>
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
        <div class="palette-ratio-strip" aria-label="60-30-10 配色比例条">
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

  const RENDERERS = {
    /* ==================== 12 VISUAL STYLES ==================== */
    'specimen-va-style-swiss-international': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="瑞士国际主义风格样本">
        <rect width="400" height="260" fill="#F5F3EE"/>
        <!-- Hairline Swiss Grid -->
        <g stroke="#D6D3CB" stroke-width="0.75">
          <line x1="24" y1="0" x2="24" y2="260"/>
          <line x1="112" y1="0" x2="112" y2="260"/>
          <line x1="200" y1="0" x2="200" y2="260"/>
          <line x1="288" y1="0" x2="288" y2="260"/>
          <line x1="376" y1="0" x2="376" y2="260"/>
          <line x1="0" y1="36" x2="400" y2="36"/>
          <line x1="0" y1="168" x2="400" y2="168"/>
          <line x1="0" y1="226" x2="400" y2="226"/>
        </g>
        <!-- Top meta row -->
        <text x="28" y="24" font-family="Helvetica Neue, Arial, sans-serif" font-size="9" font-weight="700" fill="#111111" letter-spacing="1.2">KUNSTHALLE ZÜRICH</text>
        <text x="204" y="24" font-family="Helvetica Neue, Arial, sans-serif" font-size="9" fill="#5C5B57">1958 / 2026</text>
        <text x="372" y="24" text-anchor="end" font-family="Helvetica Neue, Arial, sans-serif" font-size="9" font-weight="700" fill="#E03C28">NO. 01</text>
        <!-- Vermilion geometric anchor -->
        <rect x="288" y="36" width="88" height="132" fill="#E03C28"/>
        <circle cx="332" cy="102" r="28" fill="#F5F3EE"/>
        <rect x="288" y="102" width="44" height="66" fill="#111111"/>
        <!-- Bold flush-left grotesque typography -->
        <text x="24" y="102" font-family="Helvetica Neue, Arial, sans-serif" font-size="56" font-weight="800" fill="#111111" letter-spacing="-2.5">GRID</text>
        <text x="24" y="152" font-family="Helvetica Neue, Arial, sans-serif" font-size="56" font-weight="800" fill="#111111" letter-spacing="-2.5">ORDER</text>
        <!-- Asymmetric lower editorial columns -->
        <rect x="24" y="176" width="60" height="4" fill="#111111"/>
        <text x="116" y="186" font-family="Helvetica Neue, Arial, sans-serif" font-size="8.5" font-weight="700" fill="#111111">ASYMMETRIC BALANCE</text>
        <text x="116" y="200" font-family="Helvetica Neue, Arial, sans-serif" font-size="7.5" fill="#5C5B57">12-column mathematical grid</text>
        <text x="116" y="212" font-family="Helvetica Neue, Arial, sans-serif" font-size="7.5" fill="#5C5B57">Flush-left grotesque system</text>
        <text x="292" y="186" font-family="Helvetica Neue, Arial, sans-serif" font-size="8.5" font-weight="700" fill="#E03C28">SIGNAL ACCENT</text>
        <text x="292" y="200" font-family="Helvetica Neue, Arial, sans-serif" font-size="7.5" fill="#5C5B57">#E03C28 · 6% Area</text>
        <!-- Footer hairline -->
        <line x1="24" y1="226" x2="376" y2="226" stroke="#111111" stroke-width="1.5"/>
        <text x="24" y="246" font-family="Helvetica Neue, Arial, sans-serif" font-size="8" font-weight="600" fill="#111111">INTERNATIONAL TYPOGRAPHIC STYLE</text>
        <text x="376" y="246" text-anchor="end" font-family="Helvetica Neue, Arial, sans-serif" font-size="8" fill="#5C5B57">OBJECTIVE CLARITY</text>
      </svg>
    `,

    'specimen-va-style-bauhaus-geometric': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="包豪斯几何构成样本">
        <rect width="400" height="260" fill="#F4EFE6"/>
        <!-- Primary geometric construction -->
        <circle cx="152" cy="134" r="76" fill="#D93829"/>
        <rect x="196" y="42" width="128" height="128" fill="#1E4E8C"/>
        <polygon points="82,226 196,112 196,226" fill="#F2B705"/>
        <!-- Intersection darken effect -->
        <path d="M196,74 A76,76 0 0,1 228,134 A76,76 0 0,1 196,194 Z" fill="#161616" opacity="0.88"/>
        <!-- Structural black bars -->
        <rect x="44" y="34" width="14" height="192" fill="#161616"/>
        <rect x="44" y="212" width="312" height="14" fill="#161616"/>
        <circle cx="324" cy="170" r="32" fill="#F2B705"/>
        <circle cx="324" cy="170" r="14" fill="#F4EFE6"/>
        <!-- 45-degree Bauhaus diagonal bar -->
        <g transform="rotate(-35 235 125)">
          <rect x="148" y="114" width="188" height="22" fill="#161616"/>
          <text x="160" y="129" font-family="Futura, Helvetica Neue, Arial, sans-serif" font-size="12" font-weight="700" fill="#F4EFE6" letter-spacing="4">BAUHAUS 1923</text>
        </g>
        <text x="68" y="50" font-family="Futura, Helvetica Neue, Arial, sans-serif" font-size="10" font-weight="700" fill="#161616" letter-spacing="2">WEIMAR · DESSAU</text>
      </svg>
    `,

    'specimen-va-style-japanese-ma': () => {
      const fid = nextUid('washi');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="日式留白极简样本">
        <defs>
          <filter id="${fid}">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" result="noise"/>
            <feColorMatrix type="saturate" values="0" in="noise" result="gray"/>
            <feComponentTransfer in="gray" result="soft">
              <feFuncA type="linear" slope="0.06"/>
            </feComponentTransfer>
            <feBlend in="SourceGraphic" in2="soft" mode="multiply"/>
          </filter>
        </defs>
        <rect width="400" height="260" fill="#F6F3EC" filter="url(#${fid})"/>
        <!-- Generous Ma negative space: only 20% ink -->
        <line x1="56" y1="204" x2="344" y2="204" stroke="#D8D2C5" stroke-width="0.75"/>
        <!-- Quiet organic stone & horizon curve -->
        <ellipse cx="148" cy="166" rx="44" ry="26" fill="#7A8474" opacity="0.22"/>
        <path d="M108,166 C114,132 162,126 184,154 C192,165 186,178 164,180 C136,182 106,178 108,166 Z" fill="#2F2D2A" opacity="0.88"/>
        <circle cx="212" cy="146" r="6" fill="#7A8474" opacity="0.75"/>
        <!-- Vertical quiet typography -->
        <text x="312" y="64" font-family="Songti SC, Noto Serif SC, Georgia, serif" font-size="22" fill="#2F2D2A" writing-mode="tb" letter-spacing="8">間</text>
        <text x="282" y="72" font-family="Songti SC, Noto Serif SC, Georgia, serif" font-size="11" fill="#7D786F" writing-mode="tb" letter-spacing="4">余白之美</text>
        <!-- Tiny Vermilion Hanko Seal -->
        <rect x="304" y="152" width="16" height="16" rx="1.5" fill="none" stroke="#C44536" stroke-width="1.4"/>
        <text x="312" y="164" text-anchor="middle" font-family="Songti SC, Georgia, serif" font-size="9" fill="#C44536">静</text>
        <text x="56" y="224" font-family="Georgia, serif" font-size="8.5" fill="#8C867B" letter-spacing="2">MA · NEGATIVE SPACE</text>
      </svg>`;
    },

    'specimen-va-style-midcentury-modern': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中世纪现代插画样本">
        <rect width="400" height="260" fill="#F6EFE2"/>
        <!-- Subtle screenprint misregistration shadow -->
        <path d="M44,218 A104,104 0 0,1 252,218 Z" fill="#232B2B" opacity="0.12" transform="translate(3,3)"/>
        <!-- Olive arch -->
        <path d="M44,218 A104,104 0 0,1 252,218 Z" fill="#6B7B47"/>
        <!-- Teal organic boomerang -->
        <path d="M188,68 C254,44 338,76 346,138 C352,184 310,218 262,218 C222,218 214,174 236,144 C252,122 228,96 188,94 Z" fill="#2E6F73"/>
        <!-- Terracotta sun disc -->
        <circle cx="144" cy="108" r="46" fill="#D15B3A"/>
        <!-- Mustard geometric blocks -->
        <rect x="144" y="154" width="108" height="64" rx="32" fill="#D99B26" opacity="0.92"/>
        <!-- Atomic starburst motif -->
        <g transform="translate(310,64)" stroke="#232B2B" stroke-width="1.8" stroke-linecap="round">
          <line x1="0" y1="-22" x2="0" y2="22"/>
          <line x1="-22" y1="0" x2="22" y2="0"/>
          <line x1="-14" y1="-14" x2="14" y2="14"/>
          <line x1="-14" y1="14" x2="14" y2="-14"/>
          <circle cx="0" cy="0" r="4.5" fill="#D99B26" stroke="none"/>
        </g>
        <g transform="translate(76,72)" stroke="#D99B26" stroke-width="1.6" stroke-linecap="round">
          <line x1="0" y1="-12" x2="0" y2="12"/>
          <line x1="-12" y1="0" x2="12" y2="0"/>
          <line x1="-8" y1="-8" x2="8" y2="8"/>
          <line x1="-8" y1="8" x2="8" y2="-8"/>
        </g>
        <!-- Retro crisp legs -->
        <line x1="168" y1="218" x2="156" y2="244" stroke="#232B2B" stroke-width="2.5"/>
        <line x1="226" y1="218" x2="238" y2="244" stroke="#232B2B" stroke-width="2.5"/>
        <text x="44" y="244" font-family="Futura, Helvetica Neue, sans-serif" font-size="9.5" font-weight="700" fill="#232B2B" letter-spacing="2.5">MID-CENTURY 1958</text>
      </svg>
    `,

    'specimen-va-style-art-deco': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="装饰艺术几何样本">
        <defs>
          <linearGradient id="decoGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F3E5AB"/>
            <stop offset="50%" stop-color="#D4AF37"/>
            <stop offset="100%" stop-color="#9A7820"/>
          </linearGradient>
        </defs>
        <rect width="400" height="260" fill="#0D1B1E"/>
        <!-- Sunburst rays from center -->
        <g stroke="url(#decoGold)" stroke-width="1" opacity="0.45">
          <line x1="200" y1="138" x2="200" y2="20"/>
          <line x1="200" y1="138" x2="120" y2="20"/>
          <line x1="200" y1="138" x2="280" y2="20"/>
          <line x1="200" y1="138" x2="40" y2="48"/>
          <line x1="200" y1="138" x2="360" y2="48"/>
          <line x1="200" y1="138" x2="20" y2="110"/>
          <line x1="200" y1="138" x2="380" y2="110"/>
        </g>
        <!-- Stepped Ziggurat Outer Frame -->
        <path d="M22,36 L36,36 L36,22 L364,22 L364,36 L378,36 L378,224 L364,224 L364,238 L36,238 L36,224 L22,224 Z" fill="none" stroke="url(#decoGold)" stroke-width="2"/>
        <rect x="30" y="30" width="340" height="200" fill="none" stroke="url(#decoGold)" stroke-width="0.8" opacity="0.7"/>
        <!-- Symmetric Fan Arches -->
        <path d="M124,186 A76,76 0 0,1 276,186" fill="none" stroke="url(#decoGold)" stroke-width="2"/>
        <path d="M144,186 A56,56 0 0,1 256,186" fill="none" stroke="url(#decoGold)" stroke-width="1.3"/>
        <path d="M164,186 A36,36 0 0,1 236,186" fill="#0D1B1E" stroke="url(#decoGold)" stroke-width="1.3"/>
        <!-- Central Diamond Crest -->
        <polygon points="200,56 226,104 200,152 174,104" fill="#0D1B1E" stroke="url(#decoGold)" stroke-width="2"/>
        <polygon points="200,70 216,104 200,138 184,104" fill="url(#decoGold)" opacity="0.9"/>
        <!-- Axial Title -->
        <rect x="116" y="180" width="168" height="30" fill="#0D1B1E" stroke="url(#decoGold)" stroke-width="1.2"/>
        <text x="200" y="200" text-anchor="middle" font-family="Futura, Century Gothic, Arial, sans-serif" font-size="14" font-weight="600" fill="#F3E5AB" letter-spacing="6">ART DECO</text>
      </svg>
    `,

    'specimen-va-style-memphis-postmodern': () => {
      const pid = nextUid('memphis-stripe');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="孟菲斯后现代样本">
        <defs>
          <pattern id="${pid}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="4" height="8" fill="#141414"/>
            <rect x="4" width="4" height="8" fill="#FFFBF0"/>
          </pattern>
        </defs>
        <rect width="400" height="260" fill="#FFFBF0"/>
        <!-- Confetti dots -->
        <g fill="#141414" opacity="0.8">
          <circle cx="42" cy="40" r="3"/><circle cx="60" cy="40" r="3"/><circle cx="78" cy="40" r="3"/>
          <circle cx="42" cy="58" r="3"/><circle cx="60" cy="58" r="3"/><circle cx="78" cy="58" r="3"/>
          <circle cx="322" cy="196" r="3"/><circle cx="340" cy="196" r="3"/><circle cx="358" cy="196" r="3"/>
          <circle cx="322" cy="214" r="3"/><circle cx="340" cy="214" r="3"/><circle cx="358" cy="214" r="3"/>
        </g>
        <!-- Striped pill with hard offset shadow -->
        <rect x="230" y="42" width="124" height="44" rx="22" fill="#141414" transform="translate(7,7)"/>
        <rect x="230" y="42" width="124" height="44" rx="22" fill="url(#${pid})" stroke="#141414" stroke-width="3"/>
        <!-- Electric yellow circle -->
        <circle cx="144" cy="138" r="56" fill="#141414" transform="translate(8,8)"/>
        <circle cx="144" cy="138" r="56" fill="#FFE033" stroke="#141414" stroke-width="3"/>
        <!-- Hot pink tilted triangle -->
        <polygon points="184,186 276,84 316,204" fill="#141414" transform="translate(7,7)"/>
        <polygon points="184,186 276,84 316,204" fill="#FF4F8B" stroke="#141414" stroke-width="3" stroke-linejoin="round"/>
        <!-- Cobalt arch -->
        <path d="M52,216 A46,46 0 0,1 144,216 Z" fill="#3B5BFF" stroke="#141414" stroke-width="3"/>
        <!-- Mint squiggle zigzag -->
        <polyline points="46,104 62,88 78,104 94,88 110,104 126,88" fill="none" stroke="#2CE0C2" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="46,104 62,88 78,104 94,88 110,104 126,88" fill="none" stroke="#141414" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Floating cobalt zigzag -->
        <polyline points="298,128 312,114 326,128 340,114 354,128" fill="none" stroke="#3B5BFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    },

    'specimen-va-style-neo-brutalism': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="新粗野主义样本">
        <rect width="400" height="260" fill="#FBF8F1"/>
        <!-- Subtle dot bg -->
        <g fill="#000000" opacity="0.12">
          <circle cx="24" cy="24" r="1.5"/><circle cx="376" cy="24" r="1.5"/>
          <circle cx="24" cy="236" r="1.5"/><circle cx="376" cy="236" r="1.5"/>
        </g>
        <!-- Main Acid Yellow Card + Hard Offset Shadow -->
        <rect x="34" y="34" width="222" height="148" fill="#000000" transform="translate(7,7)"/>
        <rect x="34" y="34" width="222" height="148" fill="#FFE600" stroke="#000000" stroke-width="3.5"/>
        <rect x="34" y="34" width="222" height="30" fill="#000000"/>
        <text x="46" y="54" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="700" fill="#FFE600">RAW_SYSTEM.EXE</text>
        <text x="48" y="102" font-family="Helvetica Neue, Arial, sans-serif" font-size="28" font-weight="900" fill="#000000">NO BLUR.</text>
        <text x="48" y="132" font-family="Helvetica Neue, Arial, sans-serif" font-size="28" font-weight="900" fill="#000000">JUST INK.</text>
        <text x="48" y="162" font-family="ui-monospace, Menlo, monospace" font-size="10" font-weight="700" fill="#000000">BORDER: 3.5PX / SHADOW: 7PX</text>
        <!-- Lavender Side Badge -->
        <rect x="274" y="34" width="92" height="86" fill="#000000" transform="translate(6,6)"/>
        <rect x="274" y="34" width="92" height="86" fill="#B8A1FF" stroke="#000000" stroke-width="3.5"/>
        <text x="320" y="76" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-size="26" font-weight="900" fill="#000000">100%</text>
        <text x="320" y="100" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="9.5" font-weight="700" fill="#000000">BOLD UI</text>
        <!-- Coral CTA Button -->
        <rect x="274" y="138" width="92" height="44" fill="#000000" transform="translate(5,5)"/>
        <rect x="274" y="138" width="92" height="44" fill="#FF6B57" stroke="#000000" stroke-width="3.5"/>
        <text x="320" y="165" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-size="13" font-weight="900" fill="#000000">SHIP →</text>
        <!-- Bottom Mint Ticker -->
        <rect x="34" y="202" width="332" height="32" fill="#000000" transform="translate(5,5)"/>
        <rect x="34" y="202" width="332" height="32" fill="#7BF1A8" stroke="#000000" stroke-width="3.5"/>
        <text x="48" y="222" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="700" fill="#000000">★ NEO-BRUTALISM ★ ZERO GRADIENT ★ HIGH CONTRAST</text>
      </svg>
    `,

    'specimen-va-style-risograph-editorial': () => {
      const fid = nextUid('riso-grain');
      const pid = nextUid('riso-dots');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="孔版印刷编辑风样本">
        <defs>
          <filter id="${fid}">
            <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" result="n"/>
            <feColorMatrix type="saturate" values="0" in="n" result="g"/>
            <feComponentTransfer in="g" result="a">
              <feFuncA type="linear" slope="0.16"/>
            </feComponentTransfer>
            <feBlend in="SourceGraphic" in2="a" mode="multiply"/>
          </filter>
          <pattern id="${pid}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
            <circle cx="3" cy="3" r="1.4" fill="#0078BF" opacity="0.55"/>
          </pattern>
        </defs>
        <rect width="400" height="260" fill="#F4EFE4"/>
        <!-- Spot Ink Overprint Layers (Multiply) -->
        <g filter="url(#${fid})">
          <!-- Sunflower Yellow base layer (misregistered +3px) -->
          <rect x="52" y="42" width="184" height="170" fill="#FFB511" opacity="0.88" style="mix-blend-mode:multiply"/>
          <!-- Fluorescent Pink disc -->
          <circle cx="192" cy="134" r="78" fill="#FF48B0" opacity="0.84" style="mix-blend-mode:multiply"/>
          <!-- Cobalt Blue overlapping organic arch + halftone -->
          <path d="M188,214 L188,92 C188,58 228,46 276,46 L342,46 L342,214 Z" fill="#0078BF" opacity="0.84" style="mix-blend-mode:multiply"/>
          <circle cx="192" cy="134" r="78" fill="url(#${pid})" style="mix-blend-mode:multiply"/>
          <!-- Misregistered outline -->
          <circle cx="196" cy="138" r="78" fill="none" stroke="#0078BF" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.65"/>
        </g>
        <text x="52" y="238" font-family="Georgia, serif" font-size="11" font-weight="700" fill="#0078BF" letter-spacing="1.5">RISOGRAPH · 3-INK OVERPRINT</text>
        <text x="348" y="238" text-anchor="end" font-family="ui-monospace, monospace" font-size="9" fill="#FF48B0">PINK + BLUE + YELLOW</text>
      </svg>`;
    },

    'specimen-va-style-isometric-technical': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="等距技术矢量样本">
        <rect width="400" height="260" fill="#F8FAFC"/>
        <!-- Faint 30-degree isometric guide lines -->
        <g stroke="#CBD5E1" stroke-width="0.6" opacity="0.7">
          <line x1="20" y1="190" x2="220" y2="75"/>
          <line x1="120" y1="248" x2="320" y2="133"/>
          <line x1="380" y1="190" x2="180" y2="75"/>
          <line x1="280" y1="248" x2="80" y2="133"/>
        </g>
        <!-- Bottom Platform Slab (3-tone iso shading) -->
        <polygon points="200,146 300,198 200,246 100,198" fill="#E2E8F0" stroke="#475569" stroke-width="1.2"/>
        <polygon points="100,198 200,246 200,256 100,208" fill="#94A3B8" stroke="#475569" stroke-width="1.2"/>
        <polygon points="200,246 300,198 300,208 200,256" fill="#64748B" stroke="#475569" stroke-width="1.2"/>
        <!-- Left Blue Server Cube -->
        <polygon points="160,116 208,141 160,166 112,141" fill="#60A5FA" stroke="#1E3A8A" stroke-width="1.2"/>
        <polygon points="112,141 160,166 160,206 112,181" fill="#2563EB" stroke="#1E3A8A" stroke-width="1.2"/>
        <polygon points="160,166 208,141 208,181 160,206" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="1.2"/>
        <!-- Right Cyan Module Cube -->
        <polygon points="244,126 286,148 244,170 202,148" fill="#67E8F9" stroke="#155E75" stroke-width="1.2"/>
        <polygon points="202,148 244,170 244,202 202,180" fill="#06B6D4" stroke="#155E75" stroke-width="1.2"/>
        <polygon points="244,170 286,148 286,180 244,202" fill="#0E7490" stroke="#155E75" stroke-width="1.2"/>
        <!-- Floating Top Core Cube -->
        <polygon points="200,44 252,71 200,98 148,71" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.4"/>
        <polygon points="148,71 200,98 200,124 148,97" fill="#E2E8F0" stroke="#0F172A" stroke-width="1.4"/>
        <polygon points="200,98 252,71 252,97 200,124" fill="#94A3B8" stroke="#0F172A" stroke-width="1.4"/>
        <!-- Technical dashed callout connectors -->
        <line x1="200" y1="124" x2="200" y2="144" stroke="#2563EB" stroke-width="1.5" stroke-dasharray="3 2"/>
        <line x1="252" y1="71" x2="318" y2="56" stroke="#0F172A" stroke-width="1"/>
        <circle cx="318" cy="56" r="3" fill="#2563EB"/>
        <text x="326" y="59" font-family="ui-monospace, Menlo, monospace" font-size="9" font-weight="700" fill="#0F172A">NODE_01</text>
        <line x1="112" y1="160" x2="62" y2="146" stroke="#0F172A" stroke-width="1"/>
        <circle cx="62" cy="146" r="3" fill="#06B6D4"/>
        <text x="20" y="149" font-family="ui-monospace, Menlo, monospace" font-size="9" font-weight="700" fill="#0F172A">ISO 30°</text>
      </svg>
    `,

    'specimen-va-style-pixel-16bit': () => {
      // Build crisp pixel blocks + checkerboard dithering on 40x26 virtual grid (10px per pixel)
      let dither = '';
      for (let x = 0; x < 40; x++) {
        for (let y = 7; y < 11; y++) {
          if ((x + y) % 2 === 0) {
            dither += `<rect x="${x * 10}" y="${y * 10}" width="10" height="10" fill="#3A2E6E"/>`;
          }
        }
        for (let y = 12; y < 15; y++) {
          if ((x + y) % 2 === 0) {
            dither += `<rect x="${x * 10}" y="${y * 10}" width="10" height="10" fill="#FF5964"/>`;
          }
        }
      }
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="16-bit 像素复古样本">
        <!-- Sky bands -->
        <rect x="0" y="0" width="400" height="90" fill="#1B1638"/>
        <rect x="0" y="90" width="400" height="40" fill="#3A2E6E"/>
        <rect x="0" y="130" width="400" height="40" fill="#C94A6A"/>
        <rect x="0" y="170" width="400" height="30" fill="#FF9F68"/>
        ${dither}
        <!-- Pixel Stars -->
        <rect x="40" y="30" width="10" height="10" fill="#FFD166"/>
        <rect x="110" y="50" width="10" height="10" fill="#F8FAFC"/>
        <rect x="330" y="40" width="10" height="10" fill="#FFD166"/>
        <!-- Pixel Moon -->
        <rect x="270" y="40" width="40" height="40" fill="#FFD166"/>
        <rect x="260" y="50" width="60" height="20" fill="#FFD166"/>
        <rect x="280" y="30" width="20" height="60" fill="#FFD166"/>
        <rect x="290" y="40" width="10" height="10" fill="#FFF3B0"/>
        <!-- Stepped Pixel Mountain Silhouette -->
        <rect x="20" y="170" width="100" height="40" fill="#2B244D"/>
        <rect x="40" y="150" width="60" height="20" fill="#2B244D"/>
        <rect x="60" y="130" width="20" height="20" fill="#2B244D"/>
        <!-- Pixel Castle Tower -->
        <rect x="170" y="110" width="60" height="100" fill="#1B1638"/>
        <rect x="160" y="100" width="20" height="20" fill="#1B1638"/>
        <rect x="190" y="100" width="20" height="20" fill="#1B1638"/>
        <rect x="220" y="100" width="20" height="20" fill="#1B1638"/>
        <!-- Glowing Tower Window -->
        <rect x="190" y="130" width="20" height="30" fill="#FFD166"/>
        <rect x="190" y="130" width="10" height="10" fill="#FFF3B0"/>
        <!-- Pixel Ground & Teal Water -->
        <rect x="0" y="200" width="400" height="20" fill="#2B7A78"/>
        <rect x="0" y="220" width="400" height="40" fill="#17494D"/>
        <rect x="180" y="210" width="40" height="10" fill="#FFD166"/>
        <rect x="190" y="230" width="20" height="10" fill="#FF9F68"/>
      </svg>`;
    },

    'specimen-va-style-op-art-kinetic': () => {
      // Mathematically modulated Op Art vertical waves + central concentric bulge
      let stripes = '';
      const count = 24;
      for (let i = 0; i < count; i++) {
        const x = (i / count) * 400;
        const w = 400 / count / 2;
        const wave = Math.sin((i / count) * Math.PI * 2) * 18;
        stripes += `<path d="M${x.toFixed(1)},0 C${(x + wave).toFixed(1)},85 ${(x - wave).toFixed(1)},175 ${x.toFixed(1)},260 L${(x + w).toFixed(1)},260 C${(x + w - wave).toFixed(1)},175 ${(x + w + wave).toFixed(1)},85 ${(x + w).toFixed(1)},0 Z" fill="#0A0A0A"/>`;
      }
      let rings = '';
      for (let r = 82; r >= 10; r -= 10) {
        const fill = ((r / 10) % 2 === 0) ? '#0A0A0A' : '#FAFAFA';
        rings += `<circle cx="200" cy="130" r="${r}" fill="${fill}"/>`;
      }
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="欧普视错觉几何样本">
        <rect width="400" height="260" fill="#FAFAFA"/>
        ${stripes}
        <g>${rings}</g>
      </svg>`;
    },

    'specimen-va-style-synthwave-grid': () => {
      const sunId = nextUid('sw-sun');
      const skyId = nextUid('sw-sky');
      let gridLines = '';
      // Horizontal perspective lines accelerating toward viewer
      const ys = [154, 160, 168, 178, 191, 208, 229, 254];
      ys.forEach((y) => {
        gridLines += `<line x1="0" y1="${y}" x2="400" y2="${y}" stroke="#00F0FF" stroke-width="1.2" opacity="0.85"/>`;
      });
      // Vertical rays from vanishing point (200, 148)
      for (let i = -8; i <= 8; i++) {
        const xBottom = 200 + i * 54;
        gridLines += `<line x1="200" y1="148" x2="${xBottom}" y2="260" stroke="#FF2A85" stroke-width="1.1" opacity="0.8"/>`;
      }
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="合成波霓虹网格样本">
        <defs>
          <linearGradient id="${skyId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0B061E"/>
            <stop offset="65%" stop-color="#240B4C"/>
            <stop offset="100%" stop-color="#4A1259"/>
          </linearGradient>
          <linearGradient id="${sunId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFE66D"/>
            <stop offset="48%" stop-color="#FF7B54"/>
            <stop offset="100%" stop-color="#FF2A85"/>
          </linearGradient>
        </defs>
        <rect width="400" height="150" fill="url(#${skyId})"/>
        <rect y="150" width="400" height="110" fill="#0B061E"/>
        <!-- Sliced Outrun Sun -->
        <circle cx="200" cy="112" r="56" fill="url(#${sunId})"/>
        <g fill="#240B4C">
          <rect x="140" y="114" width="120" height="4"/>
          <rect x="140" y="124" width="120" height="5.5"/>
          <rect x="140" y="136" width="120" height="7"/>
          <rect x="140" y="148" width="120" height="10"/>
        </g>
        <!-- Low-poly mountain silhouette -->
        <polygon points="0,150 56,112 108,142 152,122 190,150" fill="#13072E" stroke="#FF2A85" stroke-width="1"/>
        <polygon points="210,150 258,118 302,140 348,106 400,150" fill="#13072E" stroke="#00F0FF" stroke-width="1"/>
        <!-- Horizon Glow -->
        <line x1="0" y1="150" x2="400" y2="150" stroke="#00F0FF" stroke-width="2.5"/>
        <!-- Perspective Laser Grid -->
        <g clip-path="inset(0)">${gridLines}</g>
      </svg>`;
    },

    /* ==================== 8 COLOR PALETTES ==================== */
    'specimen-va-palette-editorial-paper': (mode) =>
      renderPaletteLive(
        {
          bg: '#F6F3EC',
          surface: '#EFEAE0',
          ink: '#1D1B18',
          muted: '#6E685F',
          line: '#DDD6C8',
          accent: '#9E472A',
          accentText: '#F6F3EC',
          tag: 'EDITORIAL PAPER',
          wcag: '14.8:1 AAA',
          headline: '典藏纸墨与沉静阅读',
          subline: '微暖纸调消解纯白眩光，古铜赤褐克制点睛',
          swatches: [
            { hex: '#F6F3EC', role: 'Canvas', weight: 65, textOn: '#1D1B18' },
            { hex: '#EFEAE0', role: 'Surface', weight: 15, textOn: '#1D1B18' },
            { hex: '#1D1B18', role: 'Ink', weight: 12, textOn: '#F6F3EC' },
            { hex: '#9E472A', role: 'Accent', weight: 8, textOn: '#F6F3EC' },
          ],
        },
        mode
      ),

    'specimen-va-palette-swiss-vermilion': (mode) =>
      renderPaletteLive(
        {
          bg: '#F5F3EE',
          surface: '#FFFFFF',
          ink: '#111111',
          muted: '#5C5B57',
          line: '#D6D3CB',
          accent: '#E03C28',
          accentText: '#FFFFFF',
          tag: 'SWISS SIGNAL',
          wcag: '17.1:1 AAA',
          headline: '骨白墨黑 · 单一朱红',
          subline: '极致黑白边界 + 唯一高饱和信号焦点',
          swatches: [
            { hex: '#F5F3EE', role: 'Bone', weight: 68, textOn: '#111111' },
            { hex: '#111111', role: 'Ink', weight: 18, textOn: '#FFFFFF' },
            { hex: '#5C5B57', role: 'Neutral', weight: 6, textOn: '#FFFFFF' },
            { hex: '#E03C28', role: 'Vermilion', weight: 8, textOn: '#FFFFFF' },
          ],
        },
        mode
      ),

    'specimen-va-palette-nordic-mist': (mode) =>
      renderPaletteLive(
        {
          bg: '#F4F7F9',
          surface: '#E8EEF2',
          ink: '#1E293B',
          muted: '#64748B',
          line: '#CBD5E1',
          accent: '#3B6B8C',
          accentText: '#FFFFFF',
          tag: 'NORDIC MIST',
          wcag: '13.4:1 AAA',
          headline: '理性冷雾与低噪界面',
          subline: '石板蓝灰阶梯分层，适合长时专注工具',
          swatches: [
            { hex: '#F4F7F9', role: 'Ice', weight: 62, textOn: '#1E293B' },
            { hex: '#E8EEF2', role: 'Mist', weight: 18, textOn: '#1E293B' },
            { hex: '#1E293B', role: 'Slate', weight: 12, textOn: '#FFFFFF' },
            { hex: '#3B6B8C', role: 'Fjord', weight: 8, textOn: '#FFFFFF' },
          ],
        },
        mode
      ),

    'specimen-va-palette-terracotta-earth': (mode) =>
      renderPaletteLive(
        {
          bg: '#F5EDE2',
          surface: '#EADCCB',
          ink: '#2D211B',
          muted: '#6E5A4F',
          line: '#D8C5AF',
          accent: '#C85A32',
          accentText: '#FFF8F2',
          tag: 'TERRACOTTA',
          wcag: '13.8:1 AAA',
          headline: '沙岩赤陶与大地温度',
          subline: '烘焙咖啡深棕替纯黑，温暖自然有手作感',
          swatches: [
            { hex: '#F5EDE2', role: 'Sand', weight: 58, textOn: '#2D211B' },
            { hex: '#2D211B', role: 'Espresso', weight: 15, textOn: '#F5EDE2' },
            { hex: '#C85A32', role: 'Clay', weight: 15, textOn: '#FFFFFF' },
            { hex: '#6E7752', role: 'Olive', weight: 12, textOn: '#FFFFFF' },
          ],
        },
        mode
      ),

    'specimen-va-palette-obsidian-amber': (mode) =>
      renderPaletteLive(
        {
          bg: '#0E0F12',
          surface: '#181A20',
          ink: '#EDEBE6',
          muted: '#949088',
          line: '#2B2E36',
          accent: '#E5A93C',
          accentText: '#0E0F12',
          tag: 'OBSIDIAN AMBER',
          wcag: '15.6:1 AAA',
          headline: '黑曜石底 · 精准琥珀金',
          subline: '柔象牙白防晕眩，单支暖金锁住专业焦点',
          swatches: [
            { hex: '#0E0F12', role: 'Obsidian', weight: 64, textOn: '#EDEBE6' },
            { hex: '#181A20', role: 'Surface', weight: 18, textOn: '#EDEBE6' },
            { hex: '#EDEBE6', role: 'Ivory', weight: 10, textOn: '#0E0F12' },
            { hex: '#E5A93C', role: 'Amber', weight: 8, textOn: '#0E0F12' },
          ],
        },
        mode
      ),

    'specimen-va-palette-cyber-acid': (mode) =>
      renderPaletteLive(
        {
          bg: '#090A10',
          surface: '#131624',
          ink: '#F0F4FF',
          muted: '#8B95B2',
          line: '#232842',
          accent: '#C8FF2E',
          accentText: '#090A10',
          tag: 'ACID NEON',
          wcag: '16.4:1 AAA',
          headline: '暗夜吸光 · 酸绿电光青',
          subline: '高能荧光严格限用于信号、数据线与关键触发',
          swatches: [
            { hex: '#090A10', role: 'Void', weight: 66, textOn: '#F0F4FF' },
            { hex: '#131624', role: 'Panel', weight: 18, textOn: '#F0F4FF' },
            { hex: '#C8FF2E', role: 'Acid', weight: 9, textOn: '#090A10' },
            { hex: '#00E5FF', role: 'Cyan', weight: 7, textOn: '#090A10' },
          ],
        },
        mode
      ),

    'specimen-va-palette-botanical-sage': (mode) =>
      renderPaletteLive(
        {
          bg: '#F5F7F2',
          surface: '#E7EFE6',
          ink: '#1F3327',
          muted: '#5A7061',
          line: '#CFDDD0',
          accent: '#4D7358',
          accentText: '#F5F7F2',
          tag: 'BOTANICAL SAGE',
          wcag: '13.1:1 AAA',
          headline: '奶油白与鼠尾草清绿',
          subline: '深松针绿替代纯黑，低压力护眼自然系',
          swatches: [
            { hex: '#F5F7F2', role: 'Cream', weight: 62, textOn: '#1F3327' },
            { hex: '#E7EFE6', role: 'Eucalyptus', weight: 16, textOn: '#1F3327' },
            { hex: '#7E9A84', role: 'Sage', weight: 12, textOn: '#FFFFFF' },
            { hex: '#1F3327', role: 'Pine', weight: 10, textOn: '#F5F7F2' },
          ],
        },
        mode
      ),

    'specimen-va-palette-bauhaus-primary': (mode) =>
      renderPaletteLive(
        {
          bg: '#F4EFE6',
          surface: '#FFFFFF',
          ink: '#161616',
          muted: '#57534E',
          line: '#161616',
          accent: '#D93829',
          accentText: '#FFFFFF',
          tag: 'PRIMARY TRIAD',
          wcag: '15.9:1 AAA',
          headline: '红黄蓝三原 · 非均分构成',
          subline: '大面积暖白与墨黑隔断，让三原色成熟不幼稚',
          swatches: [
            { hex: '#F4EFE6', role: 'Canvas', weight: 56, textOn: '#161616' },
            { hex: '#161616', role: 'Black', weight: 14, textOn: '#FFFFFF' },
            { hex: '#D93829', role: 'Red', weight: 12, textOn: '#FFFFFF' },
            { hex: '#F2B705', role: 'Yellow', weight: 10, textOn: '#161616' },
            { hex: '#1E4E8C', role: 'Blue', weight: 8, textOn: '#FFFFFF' },
          ],
        },
        mode
      ),

    /* ==================== 6 TYPOGRAPHY SYSTEMS ==================== */
    'specimen-va-type-editorial-serif': (mode) =>
      renderTypographyLive(
        {
          bg: '#F7F4EE',
          ink: '#1C1917',
          muted: '#57534E',
          line: '#DDD6CA',
          accent: '#9E472A',
          eyebrow: 'ISSUE 04 · ARCHITECTURAL MONOGRAPH',
          eyebrowTrack: '0.16em',
          metaFont: '-apple-system, BlinkMacSystemFont, Helvetica Neue, sans-serif',
          displayFont: 'Georgia, "Songti SC", "Noto Serif SC", serif',
          displayWeight: '500',
          displayTrack: '-0.02em',
          displayLH: '1.08',
          cardSize: '26px',
          detailSize: '38px',
          displayText: 'The Quiet Weight of <em>Printed</em> Form',
          bodyFont: 'Georgia, "Songti SC", serif',
          bodyLH: '1.68',
          bodyText: '高笔画反差衬线搭配宽字距全大写眉题，让数字页面拥有典藏杂志的仪式感与长文呼吸节奏。',
          specLeft: 'Serif · Ratio 1.333',
          specRight: 'LH 1.7 / Track -0.02em',
        },
        mode
      ),

    'specimen-va-type-grotesk-swiss': (mode) =>
      renderTypographyLive(
        {
          bg: '#F5F3EE',
          ink: '#111111',
          muted: '#525252',
          line: '#111111',
          accent: '#E03C28',
          eyebrow: '02 / SYSTEMATIC GRID',
          eyebrowTrack: '0.08em',
          metaFont: '"Helvetica Neue", Arial, sans-serif',
          displayFont: '"Helvetica Neue", -apple-system, "PingFang SC", Arial, sans-serif',
          displayWeight: '800',
          displayTrack: '-0.035em',
          displayLH: '0.98',
          cardSize: '28px',
          detailSize: '42px',
          displayText: 'Objective Clarity 2026',
          bodyFont: '"Helvetica Neue", -apple-system, "PingFang SC", sans-serif',
          bodyLH: '1.48',
          bodyText: '单一无衬线字族，严格左对齐与等宽数字，仅靠字号级差与字重建立刀刻般的信息层级。',
          specLeft: 'Neo-Grotesk · 4:1 Scale',
          specRight: 'Flush Left / tabular-nums',
        },
        mode
      ),

    'specimen-va-type-mono-technical': (mode) =>
      renderTypographyLive(
        {
          bg: '#0E1117',
          ink: '#E6EDF3',
          muted: '#8B949E',
          line: '#30363D',
          accent: '#58A6FF',
          eyebrow: '[SPEC::VA-TYPE-03] // CALIBRATED',
          eyebrowTrack: '0.06em',
          metaFont: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          displayFont: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
          displayWeight: '700',
          displayTrack: '-0.02em',
          displayLH: '1.15',
          cardSize: '20px',
          detailSize: '28px',
          displayText: '01_GRID_MATRIX :: 1200px',
          bodyFont: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          bodyLH: '1.6',
          bodyText: 'KEY: MONOSPACE | WIDTH: FIXED | 0/O & 1/l CLEAR — 专为参数表、编号索引与技术文档而生。',
          specLeft: 'Monospace · Fixed Pitch',
          specRight: 'LH 1.55 / [TAG] Aligned',
        },
        mode
      ),

    'specimen-va-type-humanist-warm': (mode) =>
      renderTypographyLive(
        {
          bg: '#FBF7F0',
          ink: '#2C2622',
          muted: '#6B6057',
          line: '#E6DDD0',
          accent: '#C85A32',
          eyebrow: 'Learning Guide · 阅读友好体系',
          eyebrowTrack: '0.04em',
          metaFont: '-apple-system, "PingFang SC", sans-serif',
          displayFont: '"Hiragino Sans", "PingFang SC", -apple-system, sans-serif',
          displayWeight: '600',
          displayTrack: '-0.01em',
          displayLH: '1.28',
          cardSize: '22px',
          detailSize: '31px',
          displayText: '让复杂概念像对话一样自然展开',
          bodyFont: '"PingFang SC", -apple-system, sans-serif',
          bodyLH: '1.78',
          bodyText: '温和的字号比例（2.2:1）、宽舒 1.75 行高与暖炭灰字色，消除阅读压迫感，适合教育与长文产品。',
          specLeft: 'Humanist · 2.2:1 Gentle',
          specRight: 'LH 1.75 / Warm Ink #2C2622',
        },
        mode
      ),

    'specimen-va-type-condensed-poster': (mode) =>
      renderTypographyLive(
        {
          bg: '#121212',
          ink: '#F8F7F4',
          muted: '#A3A3A3',
          line: '#333333',
          accent: '#FFE600',
          eyebrow: 'LIMITED EDITION · FILM & KEYNOTE TITLE',
          eyebrowTrack: '0.18em',
          metaFont: 'ui-monospace, Menlo, monospace',
          displayFont: '"Arial Narrow", "Impact", "DIN Condensed", sans-serif',
          displayWeight: '900',
          displayTrack: '-0.01em',
          displayLH: '0.88',
          cardSize: '34px',
          detailSize: '52px',
          displayExtra: 'text-transform:uppercase;transform:scaleY(1.12);transform-origin:left center;',
          displayText: 'MAXIMUM<br/>VISUAL IMPACT',
          bodyFont: '-apple-system, sans-serif',
          bodyLH: '1.45',
          bodyText: '纵向拉高、横向压缩的大字墙撑满画布 90% 宽度，配极小元信息制造 6:1 戏剧尺度反差。',
          specLeft: 'Condensed Display · 6:1+',
          specRight: 'LH 0.88 / ALL CAPS',
        },
        mode
      ),

    'specimen-va-type-serif-sans-pair': (mode) =>
      renderTypographyLive(
        {
          bg: '#FFFFFF',
          ink: '#18181B',
          muted: '#52525B',
          line: '#E4E4E7',
          accent: '#2563EB',
          eyebrow: 'SERIF DISPLAY + SANS INTERFACE',
          eyebrowTrack: '0.1em',
          metaFont: '-apple-system, BlinkMacSystemFont, Inter, sans-serif',
          displayFont: 'Georgia, "Songti SC", serif',
          displayWeight: '600',
          displayTrack: '-0.02em',
          displayLH: '1.15',
          cardSize: '24px',
          detailSize: '34px',
          displayText: '人文标题，理性界面',
          bodyFont: '-apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif',
          bodyLH: '1.65',
          bodyText: '标题用衬线体定调文化质感，正文与交互控件全面采用干净无衬线体，是当代知识产品最稳妥的混排方案。',
          specLeft: '2-Family Strict Split',
          specRight: 'Serif H1 + Sans UI/Body',
        },
        mode
      ),

    /* ==================== 5 COMPOSITION RULES ==================== */
    'specimen-va-comp-rule-of-thirds': () => `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三分法视觉锚点构图样本">
        <rect width="400" height="260" fill="#F4EFE6"/>
        <!-- Abstract Landscape Scene -->
        <rect y="173" width="400" height="87" fill="#D8C5AF"/>
        <path d="M0,173 Q120,148 240,173 T400,164 L400,173 Z" fill="#8C7A6B" opacity="0.45"/>
        <!-- Primary Subject anchored at (267, 87) -->
        <circle cx="267" cy="87" r="34" fill="#C85A32"/>
        <rect x="255" y="121" width="24" height="52" fill="#2D211B"/>
        <!-- Copy Zone in Left 2/3 Lead Room -->
        <rect x="34" y="68" width="118" height="12" fill="#2D211B"/>
        <rect x="34" y="90" width="84" height="7" fill="#6E5A4F" opacity="0.7"/>
        <rect x="34" y="104" width="96" height="7" fill="#6E5A4F" opacity="0.5"/>
        <!-- Toggleable Rule of Thirds Overlay -->
        <g class="comp-guide-layer">
          <line x1="133.3" y1="0" x2="133.3" y2="260" stroke="#E03C28" stroke-width="1" stroke-dasharray="4 3"/>
          <line x1="266.7" y1="0" x2="266.7" y2="260" stroke="#E03C28" stroke-width="1" stroke-dasharray="4 3"/>
          <line x1="0" y1="86.7" x2="400" y2="86.7" stroke="#E03C28" stroke-width="1" stroke-dasharray="4 3"/>
          <line x1="0" y1="173.3" x2="400" y2="173.3" stroke="#E03C28" stroke-width="1" stroke-dasharray="4 3"/>
          <circle cx="266.7" cy="86.7" r="9" fill="none" stroke="#E03C28" stroke-width="2"/>
          <circle cx="133.3" cy="173.3" r="5" fill="#E03C28" opacity="0.55"/>
          <text x="280" y="78" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#E03C28">FOCAL (2/3, 1/3)</text>
        </g>
      </svg>
    `,

    'specimen-va-comp-swiss-modular-grid': () => {
      let cells = '';
      for (let c = 0; c < 6; c++) {
        for (let r = 0; r < 4; r++) {
          const x = 20 + c * 61;
          const y = 18 + r * 57;
          cells += `<rect x="${x}" y="${y}" width="53" height="49" fill="none" stroke="#E03C28" stroke-width="0.8" stroke-dasharray="3 2"/>`;
        }
      }
      return `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="瑞士模块化网格构图样本">
        <rect width="400" height="260" fill="#F5F3EE"/>
        <!-- Content Modules snapped strictly to 6x4 grid -->
        <!-- 4x2 Hero -->
        <rect x="20" y="18" width="236" height="106" fill="#111111"/>
        <text x="34" y="64" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="800" fill="#F5F3EE">4×2 HERO</text>
        <text x="34" y="88" font-family="ui-monospace, monospace" font-size="9" fill="#A3A3A3">PRIMARY VISUAL SPAN</text>
        <!-- 2x2 Signal Block -->
        <rect x="264" y="18" width="114" height="106" fill="#E03C28"/>
        <text x="276" y="48" font-family="Helvetica Neue, Arial, sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">2×2</text>
        <!-- 2x2 Left Note -->
        <rect x="20" y="132" width="114" height="106" fill="#E5E1D8"/>
        <rect x="30" y="146" width="64" height="6" fill="#111111"/>
        <rect x="30" y="160" width="84" height="4" fill="#5C5B57"/>
        <rect x="30" y="170" width="76" height="4" fill="#5C5B57"/>
        <!-- Deliberate 2x1 Empty Structural Whitespace at cols 2-3 row 2 -->
        <!-- 2x1 Bottom Mid -->
        <rect x="142" y="189" width="114" height="49" fill="#111111"/>
        <!-- 2x2 Right Meta -->
        <rect x="264" y="132" width="114" height="106" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
        <circle cx="321" cy="185" r="24" fill="#111111"/>
        <!-- Toggleable Modular Grid Overlay -->
        <g class="comp-guide-layer">
          ${cells}
          <text x="146" y="160" font-family="ui-monospace, monospace" font-size="8" font-weight="700" fill="#E03C28">WHITESPACE CELL</text>
        </g>
      </svg>`;
    },

    'specimen-va-comp-central-symmetry': () => `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中轴对称仪式感构图样本">
        <rect width="400" height="260" fill="#14181F"/>
        <!-- Symmetric Architectural Framing -->
        <rect x="36" y="24" width="328" height="212" fill="none" stroke="#D4AF37" stroke-width="1.2" opacity="0.6"/>
        <rect x="74" y="42" width="252" height="176" fill="#1E2430" stroke="#D4AF37" stroke-width="1"/>
        <!-- Mirrored Columns -->
        <rect x="92" y="60" width="28" height="140" fill="#2A3342"/>
        <rect x="280" y="60" width="28" height="140" fill="#2A3342"/>
        <!-- Dead-center Hero Emblem -->
        <circle cx="200" cy="122" r="42" fill="#D4AF37"/>
        <polygon points="200,90 226,122 200,154 174,122" fill="#14181F"/>
        <rect x="152" y="180" width="96" height="8" fill="#EDEBE6"/>
        <rect x="170" y="196" width="60" height="4" fill="#949088"/>
        <!-- Symmetry Axis Overlay -->
        <g class="comp-guide-layer">
          <line x1="200" y1="0" x2="200" y2="260" stroke="#00E5FF" stroke-width="1.4" stroke-dasharray="5 3"/>
          <line x1="128" y1="122" x2="272" y2="122" stroke="#00E5FF" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.7"/>
          <text x="208" y="20" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#00E5FF">50% AXIS (MIRROR)</text>
        </g>
      </svg>
    `,

    'specimen-va-comp-diagonal-tension': () => `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="对角线动势张力构图样本">
        <rect width="400" height="260" fill="#F4EFE6"/>
        <!-- Bold diagonal split color fields -->
        <polygon points="0,260 320,0 400,0 400,260" fill="#161616"/>
        <polygon points="150,260 400,56 400,260" fill="#D93829"/>
        <!-- Dynamic Ascending Elements -->
        <g transform="rotate(-38 200 130)">
          <rect x="44" y="106" width="310" height="28" fill="#F2B705"/>
          <text x="72" y="125" font-family="Helvetica Neue, Arial, sans-serif" font-size="14" font-weight="900" fill="#161616" letter-spacing="3">KINETIC MOMENTUM →</text>
        </g>
        <circle cx="110" cy="86" r="22" fill="#1E4E8C"/>
        <circle cx="316" cy="186" r="18" fill="#F4EFE6"/>
        <!-- Diagonal Vector Overlay -->
        <g class="comp-guide-layer">
          <line x1="18" y1="246" x2="382" y2="14" stroke="#00E5FF" stroke-width="1.8" stroke-dasharray="6 3"/>
          <line x1="164" y1="74" x2="242" y2="196" stroke="#00E5FF" stroke-width="1" stroke-dasharray="3 3" opacity="0.8"/>
          <text x="246" y="34" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#00E5FF">38° ASCENDING VECTOR</text>
        </g>
      </svg>
    `,

    'specimen-va-comp-negative-space': () => `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="大面积负空间聚焦构图样本">
        <rect width="400" height="260" fill="#F6F3EC"/>
        <!-- Single isolated crisp subject (~15% area) -->
        <circle cx="282" cy="158" r="24" fill="#1D1B18"/>
        <circle cx="292" cy="148" r="5" fill="#9E472A"/>
        <text x="282" y="202" text-anchor="middle" font-family="Georgia, serif" font-size="10" fill="#6E685F" letter-spacing="2">STILLNESS</text>
        <!-- Negative space bounding guide -->
        <g class="comp-guide-layer">
          <rect x="18" y="18" width="218" height="224" fill="none" stroke="#9E472A" stroke-width="1" stroke-dasharray="4 3"/>
          <text x="30" y="38" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#9E472A">~78% NEGATIVE SPACE</text>
          <circle cx="282" cy="158" r="36" fill="none" stroke="#9E472A" stroke-width="1.2"/>
          <text x="242" y="114" font-family="ui-monospace, monospace" font-size="8" font-weight="700" fill="#9E472A">ISOLATED FOCUS</text>
        </g>
      </svg>
    `,

    /* ==================== 5 SURFACE MATERIALS ==================== */
    'specimen-va-mat-archival-paper': () => {
      const fid = nextUid('paper-tex');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="粗纹典藏纸张材质样本">
        <defs>
          <filter id="${fid}" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" seed="12" result="noise"/>
            <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.6" result="lit">
              <feDistantLight azimuth="45" elevation="60"/>
            </feDiffuseLighting>
            <feBlend in="SourceGraphic" in2="lit" mode="multiply"/>
          </filter>
        </defs>
        <rect width="400" height="260" fill="#F2ECE0" filter="url(#${fid})"/>
        <!-- Subtle blind-debossed frame -->
        <rect x="34" y="34" width="332" height="192" fill="none" stroke="#D5CCB9" stroke-width="1.5"/>
        <rect x="35" y="35" width="330" height="190" fill="none" stroke="#FFFFFF" stroke-width="1" opacity="0.65"/>
        <!-- Ink-absorbed letterpress text -->
        <text x="200" y="122" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#2E2924" opacity="0.88" letter-spacing="4">COTTON 320GSM</text>
        <text x="200" y="148" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9.5" fill="#786F63" letter-spacing="2">UNCOATED MATTE ARCHIVAL FIBER</text>
      </svg>`;
    },

    'specimen-va-mat-risograph-halftone': () => {
      const pid1 = nextUid('ht-pink');
      const pid2 = nextUid('ht-blue');
      const fid = nextUid('ht-noise');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="孔版网点叠印肌理样本">
        <defs>
          <pattern id="${pid1}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(22)">
            <circle cx="4" cy="4" r="2.6" fill="#FF48B0"/>
          </pattern>
          <pattern id="${pid2}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-22)">
            <circle cx="4" cy="4" r="2.6" fill="#0078BF"/>
          </pattern>
          <filter id="${fid}">
            <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" result="n"/>
            <feColorMatrix type="saturate" values="0" in="n" result="g"/>
            <feComponentTransfer in="g" result="a"><feFuncA type="linear" slope="0.18"/></feComponentTransfer>
            <feBlend in="SourceGraphic" in2="a" mode="multiply"/>
          </filter>
        </defs>
        <rect width="400" height="260" fill="#F4EFE4"/>
        <g filter="url(#${fid})">
          <circle cx="156" cy="130" r="88" fill="url(#${pid1})" style="mix-blend-mode:multiply"/>
          <circle cx="244" cy="130" r="88" fill="url(#${pid2})" style="mix-blend-mode:multiply"/>
          <circle cx="156" cy="130" r="88" fill="#FF48B0" opacity="0.24" style="mix-blend-mode:multiply"/>
          <circle cx="244" cy="130" r="88" fill="#0078BF" opacity="0.24" style="mix-blend-mode:multiply"/>
        </g>
        <text x="200" y="242" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9" font-weight="700" fill="#2A2438" letter-spacing="1.5">HALFTONE SCREEN · MULTIPLY OVERPRINT</text>
      </svg>`;
    },

    'specimen-va-mat-frosted-glass': () => `
      <div class="specimen-glass-stage" role="img" aria-label="磨砂毛玻璃光学层样本">
        <div class="glass-orb glass-orb-1"></div>
        <div class="glass-orb glass-orb-2"></div>
        <div class="glass-orb glass-orb-3"></div>
        <div class="glass-pane">
          <div class="glass-pane-eyebrow">OPTICAL LAYER · BLUR 20PX</div>
          <div class="glass-pane-title">Frosted Acrylic</div>
          <div class="glass-pane-meta">backdrop-filter: blur(20px) saturate(160%)</div>
        </div>
      </div>
    `,

    'specimen-va-mat-brushed-metal': () => {
      const fid = nextUid('metal-brush');
      const gid = nextUid('metal-sheen');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="拉丝阳极氧化金属样本">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="0.35">
            <stop offset="0%" stop-color="#8C949E"/>
            <stop offset="22%" stop-color="#DCE1E7"/>
            <stop offset="46%" stop-color="#9BA3AE"/>
            <stop offset="72%" stop-color="#E6EBEF"/>
            <stop offset="100%" stop-color="#7B838E"/>
          </linearGradient>
          <filter id="${fid}">
            <feTurbulence type="fractalNoise" baseFrequency="0.015 0.85" numOctaves="3" result="brush"/>
            <feColorMatrix type="saturate" values="0" in="brush" result="gray"/>
            <feComponentTransfer in="gray" result="a"><feFuncA type="linear" slope="0.22"/></feComponentTransfer>
            <feBlend in="SourceGraphic" in2="a" mode="overlay"/>
          </filter>
        </defs>
        <rect width="400" height="260" fill="#23272D"/>
        <!-- Anodized Plate with Chamfered Bevel -->
        <rect x="26" y="26" width="348" height="208" rx="10" fill="url(#${gid})" filter="url(#${fid})"/>
        <rect x="26.5" y="26.5" width="347" height="207" rx="10" fill="none" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.2"/>
        <rect x="27" y="28" width="346" height="205" rx="9" fill="none" stroke="#1F242B" stroke-opacity="0.45" stroke-width="1"/>
        <!-- Precision Machined Corner Screws & Dial -->
        <circle cx="48" cy="48" r="5" fill="#6F7782" stroke="#E8EDF2" stroke-width="0.8"/>
        <circle cx="352" cy="48" r="5" fill="#6F7782" stroke="#E8EDF2" stroke-width="0.8"/>
        <circle cx="48" cy="212" r="5" fill="#6F7782" stroke="#E8EDF2" stroke-width="0.8"/>
        <circle cx="352" cy="212" r="5" fill="#6F7782" stroke="#E8EDF2" stroke-width="0.8"/>
        <circle cx="200" cy="126" r="40" fill="#323842" stroke="#E8EDF2" stroke-width="1.5"/>
        <circle cx="200" cy="126" r="30" fill="url(#${gid})" stroke="#23272D" stroke-width="1"/>
        <line x1="200" y1="126" x2="220" y2="106" stroke="#E03C28" stroke-width="2.5" stroke-linecap="round"/>
        <text x="200" y="196" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="9.5" font-weight="700" fill="#1F242B" letter-spacing="2.2">ANODIZED ALUMINUM · 6061-T6</text>
      </svg>`;
    },

    'specimen-va-mat-raw-concrete': () => {
      const fid1 = nextUid('conc-mottle');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="粗粝清水混凝土肌理样本">
        <defs>
          <filter id="${fid1}">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" seed="7" result="cloud"/>
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" seed="19" result="grit"/>
            <feBlend in="cloud" in2="grit" mode="overlay" result="mix"/>
            <feColorMatrix type="saturate" values="0" in="mix" result="gray"/>
            <feComponentTransfer in="gray" result="a"><feFuncA type="linear" slope="0.32"/></feComponentTransfer>
            <feBlend in="SourceGraphic" in2="a" mode="multiply"/>
          </filter>
        </defs>
        <rect width="400" height="260" fill="#A5A9AC" filter="url(#${fid1})"/>
        <!-- Architectural Formwork Panel Seams (Tadao Ando grid) -->
        <g stroke="#5F6366" stroke-width="1.2" opacity="0.7">
          <line x1="200" y1="0" x2="200" y2="260"/>
          <line x1="0" y1="130" x2="400" y2="130"/>
        </g>
        <g stroke="#D2D5D7" stroke-width="0.7" opacity="0.5">
          <line x1="201.2" y1="0" x2="201.2" y2="260"/>
          <line x1="0" y1="131.2" x2="400" y2="131.2"/>
        </g>
        <!-- Symmetrical Recessed Form Tie-Rod Holes -->
        <g fill="#5B5F62" stroke="#C8CCCE" stroke-width="0.9">
          <circle cx="52" cy="40" r="4.5"/><circle cx="148" cy="40" r="4.5"/>
          <circle cx="252" cy="40" r="4.5"/><circle cx="348" cy="40" r="4.5"/>
          <circle cx="52" cy="96" r="4.5"/><circle cx="148" cy="96" r="4.5"/>
          <circle cx="252" cy="96" r="4.5"/><circle cx="348" cy="96" r="4.5"/>
          <circle cx="52" cy="166" r="4.5"/><circle cx="148" cy="166" r="4.5"/>
          <circle cx="252" cy="166" r="4.5"/><circle cx="348" cy="166" r="4.5"/>
          <circle cx="52" cy="222" r="4.5"/><circle cx="148" cy="222" r="4.5"/>
          <circle cx="252" cy="222" r="4.5"/><circle cx="348" cy="222" r="4.5"/>
        </g>
        <text x="20" y="246" font-family="ui-monospace, Menlo, monospace" font-size="9" font-weight="700" fill="#2A2D30" letter-spacing="1.6">CAST-IN-PLACE CONCRETE · FORMWORK</text>
      </svg>`;
    },
  };

  global.VASpecimens = {
    render(assetRef, mode = 'card') {
      const fn = RENDERERS[assetRef];
      if (!fn) {
        return `<div class="specimen-missing">Missing specimen renderer: ${assetRef}</div>`;
      }
      return fn(mode);
    },
    has(assetRef) {
      return Boolean(RENDERERS[assetRef]);
    },
    listRefs() {
      return Object.keys(RENDERERS);
    },
  };
})(window);

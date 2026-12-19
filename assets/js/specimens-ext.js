/**
 * Visual Aesthetics Gallery V2 — Extended Specimen Renderers (Dims 04-08)
 * - 04. Composition & Space (14 ready, toggleable .comp-guide-layer)
 * - 05. Materials & Textures (13 ready, unified studio observation stage)
 * - 06. Lighting & Shadow (13 ready, controlled-variable studio sphere + plinth)
 * - 07. Forms & Lines (12 ready, pure monochrome high-contrast)
 * - 08. Image Rendering Techniques (6 ready, controlled-variable ceramic vase + arch)
 */
(function (global) {
  'use strict';

  const api = global.VASpecimens;
  if (!api) return;
  const nextUid = api.nextUid;

  /* ==================== CONTROLLED-VARIABLE STUDIO LIGHTING ENGINE ==================== */
  function renderLightingStudio(cfg) {
    const bgId = nextUid('lbg');
    const sphId = nextUid('lsph');
    const blurId = nextUid('lblur');
    const rimId = nextUid('lrim');
    const extra = cfg.extraSvg || '';
    return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${cfg.label}">
        <defs>
          <linearGradient id="${bgId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${cfg.wallTop}"/>
            <stop offset="100%" stop-color="${cfg.wallBottom}"/>
          </linearGradient>
          <radialGradient id="${sphId}" cx="${cfg.cx}" cy="${cfg.cy}" r="${cfg.r}" fx="${cfg.fx || cfg.cx}" fy="${cfg.fy || cfg.cy}">
            <stop offset="0%" stop-color="${cfg.hi}"/>
            <stop offset="52%" stop-color="${cfg.mid}"/>
            <stop offset="100%" stop-color="${cfg.shadow}"/>
          </radialGradient>
          <filter id="${blurId}"><feGaussianBlur stdDeviation="${cfg.shadowBlur}"/></filter>
          ${cfg.rimColor ? `<radialGradient id="${rimId}" cx="50%" cy="50%" r="50%"><stop offset="82%" stop-color="${cfg.rimColor}" stop-opacity="0"/><stop offset="96%" stop-color="${cfg.rimColor}" stop-opacity="0.92"/><stop offset="100%" stop-color="${cfg.rimColor}" stop-opacity="0"/></radialGradient>` : ''}
        </defs>
        <!-- Studio Cyclorama Wall & Floor -->
        <rect width="400" height="178" fill="url(#${bgId})"/>
        <rect y="178" width="400" height="82" fill="${cfg.floor}"/>
        <line x1="0" y1="178" x2="400" y2="178" stroke="${cfg.horizonLine || 'rgba(0,0,0,0.12)'}" stroke-width="1"/>
        <!-- Cast Floor Shadow -->
        <ellipse cx="${cfg.shX}" cy="${cfg.shY}" rx="${cfg.shRx}" ry="${cfg.shRy}" fill="${cfg.shColor}" opacity="${cfg.shOpacity}" filter="url(#${blurId})"/>
        <!-- Controlled-Variable Matte Studio Sphere -->
        <circle cx="200" cy="130" r="56" fill="url(#${sphId})"/>
        ${cfg.rimColor ? `<circle cx="200" cy="130" r="56.5" fill="url(#${rimId})"/>` : ''}
        ${extra}
        <!-- Light Source Direction Indicator -->
        <g opacity="0.88">
          <circle cx="${cfg.srcX}" cy="${cfg.srcY}" r="7" fill="${cfg.srcColor || '#FFE66D'}" stroke="${cfg.srcStroke || '#111'}" stroke-width="1.2"/>
          <line x1="${cfg.srcX}" y1="${cfg.srcY}" x2="${cfg.rayX}" y2="${cfg.rayY}" stroke="${cfg.srcColor || '#FFE66D'}" stroke-width="1.3" stroke-dasharray="3 2"/>
        </g>
        <!-- Studio Spec Badge -->
        <text x="16" y="244" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="${cfg.textColor}" letter-spacing="1.2">${cfg.code}</text>
        <text x="384" y="244" text-anchor="end" font-family="ui-monospace, Menlo, monospace" font-size="8.5" fill="${cfg.textColor}" opacity="0.75">${cfg.ratio}</text>
      </svg>`;
  }

  /* ==================== EXTENDED RENDERERS (DIMS 04–08) ==================== */
  const EXT = {
    /* ==================== 04. COMPOSITION & SPACE (14) ==================== */
    'specimen-va-comp-rule-of-thirds': () => `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三分法视觉锚点构图样本">
        <rect width="400" height="260" fill="#F4EFE6"/>
        <rect y="173" width="400" height="87" fill="#D8C5AF"/>
        <path d="M0,173 Q120,148 240,173 T400,164 L400,173 Z" fill="#8C7A6B" opacity="0.45"/>
        <circle cx="267" cy="87" r="34" fill="#C85A32"/>
        <rect x="255" y="121" width="24" height="52" fill="#2D211B"/>
        <rect x="34" y="68" width="118" height="12" fill="#2D211B"/>
        <rect x="34" y="90" width="84" height="7" fill="#6E5A4F" opacity="0.7"/>
        <rect x="34" y="104" width="96" height="7" fill="#6E5A4F" opacity="0.5"/>
        <g class="comp-guide-layer">
          <line x1="133.3" y1="0" x2="133.3" y2="260" stroke="#E03C28" stroke-width="1" stroke-dasharray="4 3"/>
          <line x1="266.7" y1="0" x2="266.7" y2="260" stroke="#E03C28" stroke-width="1" stroke-dasharray="4 3"/>
          <line x1="0" y1="86.7" x2="400" y2="86.7" stroke="#E03C28" stroke-width="1" stroke-dasharray="4 3"/>
          <line x1="0" y1="173.3" x2="400" y2="173.3" stroke="#E03C28" stroke-width="1" stroke-dasharray="4 3"/>
          <circle cx="266.7" cy="86.7" r="9" fill="none" stroke="#E03C28" stroke-width="2"/>
          <text x="280" y="78" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#E03C28">FOCAL (2/3, 1/3)</text>
        </g>
      </svg>`,

    'specimen-va-comp-swiss-modular-grid': () => {
      let cells = '';
      for (let c = 0; c < 6; c++) for (let r = 0; r < 4; r++) {
        cells += `<rect x="${20 + c * 61}" y="${18 + r * 57}" width="53" height="49" fill="none" stroke="#E03C28" stroke-width="0.8" stroke-dasharray="3 2"/>`;
      }
      return `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="瑞士模块化网格构图样本">
        <rect width="400" height="260" fill="#F5F3EE"/>
        <rect x="20" y="18" width="236" height="106" fill="#111111"/>
        <text x="34" y="64" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="800" fill="#F5F3EE">4×2 HERO</text>
        <rect x="264" y="18" width="114" height="106" fill="#E03C28"/>
        <rect x="20" y="132" width="114" height="106" fill="#E5E1D8"/>
        <rect x="142" y="189" width="114" height="49" fill="#111111"/>
        <rect x="264" y="132" width="114" height="106" fill="#FFFFFF" stroke="#111111" stroke-width="1"/>
        <circle cx="321" cy="185" r="24" fill="#111111"/>
        <g class="comp-guide-layer">${cells}<text x="146" y="160" font-family="ui-monospace, monospace" font-size="8" font-weight="700" fill="#E03C28">WHITESPACE CELL</text></g>
      </svg>`;
    },

    'specimen-va-comp-central-symmetry': () => `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中轴对称仪式感构图样本">
        <rect width="400" height="260" fill="#14181F"/>
        <rect x="36" y="24" width="328" height="212" fill="none" stroke="#D4AF37" stroke-width="1.2" opacity="0.6"/>
        <rect x="74" y="42" width="252" height="176" fill="#1E2430" stroke="#D4AF37" stroke-width="1"/>
        <rect x="92" y="60" width="28" height="140" fill="#2A3342"/>
        <rect x="280" y="60" width="28" height="140" fill="#2A3342"/>
        <circle cx="200" cy="122" r="42" fill="#D4AF37"/>
        <polygon points="200,90 226,122 200,154 174,122" fill="#14181F"/>
        <rect x="152" y="180" width="96" height="8" fill="#EDEBE6"/>
        <g class="comp-guide-layer">
          <line x1="200" y1="0" x2="200" y2="260" stroke="#00E5FF" stroke-width="1.4" stroke-dasharray="5 3"/>
          <text x="208" y="20" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#00E5FF">50% AXIS (MIRROR)</text>
        </g>
      </svg>`,

    'specimen-va-comp-diagonal-tension': () => `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="对角线动势张力构图样本">
        <rect width="400" height="260" fill="#F4EFE6"/>
        <polygon points="0,260 320,0 400,0 400,260" fill="#161616"/>
        <polygon points="150,260 400,56 400,260" fill="#D93829"/>
        <g transform="rotate(-38 200 130)"><rect x="44" y="106" width="310" height="28" fill="#F2B705"/><text x="72" y="125" font-family="Helvetica Neue, Arial, sans-serif" font-size="14" font-weight="900" fill="#161616" letter-spacing="3">KINETIC MOMENTUM →</text></g>
        <circle cx="110" cy="86" r="22" fill="#1E4E8C"/>
        <g class="comp-guide-layer">
          <line x1="18" y1="246" x2="382" y2="14" stroke="#00E5FF" stroke-width="1.8" stroke-dasharray="6 3"/>
          <text x="246" y="34" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#00E5FF">38° ASCENDING VECTOR</text>
        </g>
      </svg>`,

    'specimen-va-comp-negative-space': () => `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="大面积负空间聚焦构图样本">
        <rect width="400" height="260" fill="#F6F3EC"/>
        <circle cx="282" cy="158" r="24" fill="#1D1B18"/>
        <circle cx="292" cy="148" r="5" fill="#9E472A"/>
        <text x="282" y="202" text-anchor="middle" font-family="Georgia, serif" font-size="10" fill="#6E685F" letter-spacing="2">STILLNESS</text>
        <g class="comp-guide-layer">
          <rect x="18" y="18" width="218" height="224" fill="none" stroke="#9E472A" stroke-width="1" stroke-dasharray="4 3"/>
          <text x="30" y="38" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#9E472A">~78% NEGATIVE SPACE</text>
          <circle cx="282" cy="158" r="36" fill="none" stroke="#9E472A" stroke-width="1.2"/>
        </g>
      </svg>`,

    /* ---- 9 NEW V2 COMPOSITIONS (Unified Pavilion + Sun + Ground) ---- */
    'specimen-va-comp-golden-ratio': () => `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="黄金比例螺旋构图样本">
        <rect width="400" height="260" fill="#F4EFE6"/>
        <path d="M0,260 C24,110 132,36 254,36 C334,36 376,94 376,158 L400,260 Z" fill="#E6DDD0"/>
        <rect y="186" width="400" height="74" fill="#D5C4AE"/>
        <!-- Focal Sun & Monolith at Spiral Eye (282, 162) -->
        <circle cx="284" cy="154" r="24" fill="#C85A32"/>
        <rect x="275" y="178" width="18" height="44" fill="#2D211B"/>
        <g class="comp-guide-layer">
          <rect x="14" y="14" width="372" height="230" fill="none" stroke="#E03C28" stroke-width="1"/>
          <line x1="244" y1="14" x2="244" y2="244" stroke="#E03C28" stroke-width="1" stroke-dasharray="4 3"/>
          <line x1="244" y1="156" x2="386" y2="156" stroke="#E03C28" stroke-width="1" stroke-dasharray="4 3"/>
          <line x1="298" y1="156" x2="298" y2="244" stroke="#E03C28" stroke-width="0.9" stroke-dasharray="3 2"/>
          <path d="M14,244 A230,230 0 0,1 244,14 A142,142 0 0,1 386,156 A88,88 0 0,1 298,244 A54,54 0 0,1 244,190 A34,34 0 0,1 278,156 A20,20 0 0,1 298,176" fill="none" stroke="#E03C28" stroke-width="2"/>
          <circle cx="284" cy="166" r="5" fill="#E03C28"/>
          <text x="24" y="34" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#E03C28">PHI 1 : 1.618 SPIRAL</text>
        </g>
      </svg>`,

    'specimen-va-comp-asymmetric-balance': () => `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="非对称力学平衡构图样本">
        <rect width="400" height="260" fill="#F5F3EE"/>
        <!-- Large calm low-contrast mass on left -->
        <rect x="28" y="42" width="186" height="176" fill="#D8D4CA"/>
        <rect x="46" y="64" width="96" height="10" fill="#6E6B64"/>
        <rect x="46" y="84" width="132" height="6" fill="#9A968E"/>
        <rect x="46" y="98" width="112" height="6" fill="#9A968E"/>
        <!-- Small high-contrast high-chroma counterweight on right -->
        <circle cx="322" cy="112" r="34" fill="#E03C28"/>
        <rect x="296" y="164" width="52" height="54" fill="#111111"/>
        <g class="comp-guide-layer">
          <line x1="28" y1="232" x2="372" y2="232" stroke="#111111" stroke-width="1.2"/>
          <polygon points="222,232 214,244 230,244" fill="#E03C28"/>
          <line x1="121" y1="130" x2="322" y2="130" stroke="#E03C28" stroke-width="1.2" stroke-dasharray="4 3"/>
          <text x="40" y="28" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#E03C28">LARGE LOW-CONTRAST MASS  ⇄  SMALL HIGH-CHROMA ANCHOR</text>
        </g>
      </svg>`,

    'specimen-va-comp-triangular-pyramid': () => `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三角形稳定构图样本">
        <rect width="400" height="260" fill="#F4EFE6"/>
        <rect y="204" width="400" height="56" fill="#D5C4AE"/>
        <!-- Pyramid cluster of architectural forms -->
        <polygon points="82,204 200,48 318,204" fill="#E4D7C5"/>
        <rect x="116" y="148" width="46" height="56" fill="#6E5A4F"/>
        <rect x="238" y="148" width="46" height="56" fill="#6E5A4F"/>
        <rect x="172" y="96" width="56" height="108" fill="#2D211B"/>
        <circle cx="200" cy="70" r="20" fill="#C85A32"/>
        <g class="comp-guide-layer">
          <polygon points="74,208 200,34 326,208" fill="none" stroke="#E03C28" stroke-width="1.8" stroke-dasharray="5 3"/>
          <circle cx="200" cy="34" r="4.5" fill="#E03C28"/>
          <text x="212" y="42" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#E03C28">APEX STABILITY</text>
        </g>
      </svg>`,

    'specimen-va-comp-s-curve': () => `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="S 形流动构图样本">
        <rect width="400" height="260" fill="#F4EFE6"/>
        <path d="M0,130 Q120,108 220,124 T400,104 L400,260 L0,260 Z" fill="#E3D7C4"/>
        <!-- Winding S-curve river/path leading to focal sun & pavilion -->
        <path d="M46,260 C16,194 252,192 224,142 C202,104 278,94 316,80" fill="none" stroke="#2E6F73" stroke-width="26" stroke-linecap="round" opacity="0.82"/>
        <circle cx="322" cy="64" r="24" fill="#C85A32"/>
        <rect x="296" y="76" width="18" height="28" fill="#2D211B"/>
        <g class="comp-guide-layer">
          <path d="M46,254 C16,194 252,192 224,142 C202,104 278,94 322,64" fill="none" stroke="#E03C28" stroke-width="2.2" stroke-dasharray="6 3"/>
          <circle cx="322" cy="64" r="6" fill="none" stroke="#E03C28" stroke-width="2"/>
          <text x="20" y="30" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#E03C28">S-CURVE EYE FLOW →</text>
        </g>
      </svg>`,

    'specimen-va-comp-radial-burst': () => {
      let rays = '';
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        rays += `<line x1="200" y1="130" x2="${(200 + Math.cos(a) * 220).toFixed(1)}" y2="${(130 + Math.sin(a) * 220).toFixed(1)}" stroke="#2D211B" stroke-width="${i % 2 === 0 ? 12 : 4}" opacity="${i % 2 === 0 ? 0.14 : 0.08}"/>`;
      }
      return `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="放射式汇聚构图样本">
        <rect width="400" height="260" fill="#F4EFE6"/>
        <g>${rays}</g>
        <circle cx="200" cy="130" r="46" fill="#2D211B"/>
        <circle cx="200" cy="130" r="26" fill="#C85A32"/>
        <g class="comp-guide-layer">
          <circle cx="200" cy="130" r="68" fill="none" stroke="#E03C28" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="200" y1="130" x2="360" y2="40" stroke="#E03C28" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="200" y1="130" x2="40" y2="220" stroke="#E03C28" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="200" y1="130" x2="40" y2="40" stroke="#E03C28" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="200" y1="130" x2="360" y2="220" stroke="#E03C28" stroke-width="1.4" stroke-dasharray="4 3"/>
          <text x="16" y="24" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#E03C28">360° RADIAL HUB</text>
        </g>
      </svg>`;
    },

    'specimen-va-comp-leading-lines': () => `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="引导线纵深构图样本">
        <rect width="400" height="260" fill="#E8EEF2"/>
        <!-- Perspective corridor walls & floor converging at (200, 118) -->
        <polygon points="0,0 200,118 0,260" fill="#CBD5E1"/>
        <polygon points="400,0 200,118 400,260" fill="#B6C4D4"/>
        <polygon points="0,260 200,118 400,260" fill="#94A3B8"/>
        <line x1="60" y1="260" x2="200" y2="118" stroke="#1E293B" stroke-width="2"/>
        <line x1="340" y1="260" x2="200" y2="118" stroke="#1E293B" stroke-width="2"/>
        <!-- Focal Subject at Vanishing Point -->
        <circle cx="200" cy="112" r="20" fill="#E03C28"/>
        <rect x="192" y="132" width="16" height="26" fill="#0F172A"/>
        <g class="comp-guide-layer">
          <line x1="0" y1="260" x2="200" y2="118" stroke="#E03C28" stroke-width="1.6" stroke-dasharray="5 3"/>
          <line x1="400" y1="260" x2="200" y2="118" stroke="#E03C28" stroke-width="1.6" stroke-dasharray="5 3"/>
          <line x1="0" y1="0" x2="200" y2="118" stroke="#E03C28" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="400" y1="0" x2="200" y2="118" stroke="#E03C28" stroke-width="1.2" stroke-dasharray="4 3"/>
          <circle cx="200" cy="118" r="10" fill="none" stroke="#E03C28" stroke-width="2"/>
          <text x="16" y="24" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#E03C28">CONVERGING VANISHING POINT</text>
        </g>
      </svg>`,

    'specimen-va-comp-repetition-rhythm': () => {
      let arches = '';
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 6; col++) {
          const x = 32 + col * 58;
          const y = 34 + row * 68;
          const isBreak = row === 1 && col === 4;
          arches += `<rect x="${x}" y="${y}" width="38" height="48" rx="19" fill="${isBreak ? '#E03C28' : '#1E293B'}" ${isBreak ? 'transform="rotate(14 ' + (x + 19) + ' ' + (y + 24) + ')"' : ''}/>`;
        }
      }
      return `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重复与节奏构图样本">
        <rect width="400" height="260" fill="#F5F3EE"/>
        ${arches}
        <g class="comp-guide-layer">
          <rect x="256" y="94" width="54" height="64" fill="none" stroke="#E03C28" stroke-width="2" stroke-dasharray="4 2"/>
          <text x="20" y="22" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#E03C28">RHYTHMIC ARRAY + SINGLE PATTERN BREAK</text>
        </g>
      </svg>`;
    },

    'specimen-va-comp-framing': () => `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="框架式套景构图样本">
        <rect width="400" height="260" fill="#F4EFE6"/>
        <!-- Bright middle-ground scene -->
        <rect x="92" y="42" width="216" height="176" fill="#F8E7D2"/>
        <rect x="92" y="166" width="216" height="52" fill="#D5C4AE"/>
        <circle cx="212" cy="112" r="28" fill="#C85A32"/>
        <rect x="198" y="140" width="28" height="48" fill="#2D211B"/>
        <!-- Dark Foreground Archway Frame-within-a-Frame -->
        <path d="M0,0 L400,0 L400,260 L0,260 Z M112,226 L288,226 L288,118 A88,88 0 0,0 112,118 Z" fill="#1C1917" fill-rule="evenodd"/>
        <g class="comp-guide-layer">
          <path d="M112,226 L288,226 L288,118 A88,88 0 0,0 112,118 Z" fill="none" stroke="#00E5FF" stroke-width="2" stroke-dasharray="5 3"/>
          <text x="16" y="24" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#00E5FF">FOREGROUND NATURAL FRAME</text>
        </g>
      </svg>`,

    'specimen-va-comp-layering-perspective': () => `
      <svg class="specimen-svg specimen-comp-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="前中后景层叠与透视构图样本">
        <rect width="400" height="260" fill="#EBF2F7"/>
        <!-- Layer 3: Far hazy cool background -->
        <path d="M0,140 Q90,74 190,118 T400,90 L400,260 L0,260 Z" fill="#C4D7E6"/>
        <circle cx="290" cy="64" r="22" fill="#FFFFFF" opacity="0.85"/>
        <!-- Layer 2: Crisp Midground Focal Subject -->
        <path d="M0,180 Q130,132 250,168 T400,148 L400,260 L0,260 Z" fill="#6488A3"/>
        <rect x="170" y="102" width="54" height="72" fill="#E06D4A"/>
        <polygon points="162,102 197,74 232,102" fill="#1E293B"/>
        <!-- Layer 1: Dark Silhouette Foreground -->
        <path d="M0,214 Q110,180 210,224 T400,196 L400,260 L0,260 Z" fill="#0F172A"/>
        <rect x="26" y="150" width="28" height="110" fill="#0F172A"/>
        <g class="comp-guide-layer">
          <text x="14" y="244" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#00E5FF">L1 FOREGROUND (DARK)</text>
          <text x="158" y="66" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#E03C28">L2 MIDGROUND (HERO)</text>
          <text x="274" y="28" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="#2563EB">L3 FAR HAZE</text>
        </g>
      </svg>`,

    /* ==================== 05. MATERIALS & TEXTURES (13 READY) ==================== */
    'specimen-va-mat-archival-paper': () => {
      const fid = nextUid('paper-tex');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="粗纹典藏纸张材质样本">
        <defs><filter id="${fid}" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" seed="12" result="noise"/><feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.6" result="lit"><feDistantLight azimuth="45" elevation="60"/></feDiffuseLighting><feBlend in="SourceGraphic" in2="lit" mode="multiply"/></filter></defs>
        <rect width="400" height="260" fill="#F2ECE0" filter="url(#${fid})"/>
        <rect x="34" y="34" width="332" height="192" fill="none" stroke="#D5CCB9" stroke-width="1.5"/>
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
          <pattern id="${pid1}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(22)"><circle cx="4" cy="4" r="2.6" fill="#FF48B0"/></pattern>
          <pattern id="${pid2}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-22)"><circle cx="4" cy="4" r="2.6" fill="#0078BF"/></pattern>
          <filter id="${fid}"><feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" result="n"/><feColorMatrix type="saturate" values="0" in="n" result="g"/><feComponentTransfer in="g" result="a"><feFuncA type="linear" slope="0.18"/></feComponentTransfer><feBlend in="SourceGraphic" in2="a" mode="multiply"/></filter>
        </defs>
        <rect width="400" height="260" fill="#F4EFE4"/>
        <g filter="url(#${fid})">
          <circle cx="156" cy="130" r="84" fill="url(#${pid1})" style="mix-blend-mode:multiply"/>
          <circle cx="244" cy="130" r="84" fill="url(#${pid2})" style="mix-blend-mode:multiply"/>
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
      </div>`,

    'specimen-va-mat-brushed-metal': () => {
      const fid = nextUid('metal-brush');
      const gid = nextUid('metal-sheen');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="拉丝阳极氧化金属样本">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="0.35"><stop offset="0%" stop-color="#8C949E"/><stop offset="22%" stop-color="#DCE1E7"/><stop offset="46%" stop-color="#9BA3AE"/><stop offset="72%" stop-color="#E6EBEF"/><stop offset="100%" stop-color="#7B838E"/></linearGradient>
          <filter id="${fid}"><feTurbulence type="fractalNoise" baseFrequency="0.015 0.85" numOctaves="3" result="brush"/><feColorMatrix type="saturate" values="0" in="brush" result="gray"/><feComponentTransfer in="gray" result="a"><feFuncA type="linear" slope="0.22"/></feComponentTransfer><feBlend in="SourceGraphic" in2="a" mode="overlay"/></filter>
        </defs>
        <rect width="400" height="260" fill="#23272D"/>
        <rect x="26" y="26" width="348" height="208" rx="10" fill="url(#${gid})" filter="url(#${fid})"/>
        <rect x="26.5" y="26.5" width="347" height="207" rx="10" fill="none" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.2"/>
        <circle cx="200" cy="126" r="40" fill="#323842" stroke="#E8EDF2" stroke-width="1.5"/>
        <circle cx="200" cy="126" r="30" fill="url(#${gid})" stroke="#23272D" stroke-width="1"/>
        <line x1="200" y1="126" x2="220" y2="106" stroke="#E03C28" stroke-width="2.5" stroke-linecap="round"/>
        <text x="200" y="206" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="9.5" font-weight="700" fill="#1F242B" letter-spacing="2">ANODIZED ALUMINUM · 6061-T6</text>
      </svg>`;
    },

    'specimen-va-mat-raw-concrete': () => {
      const fid1 = nextUid('conc-mottle');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="粗粝清水混凝土肌理样本">
        <defs><filter id="${fid1}"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" seed="7" result="cloud"/><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" seed="19" result="grit"/><feBlend in="cloud" in2="grit" mode="overlay" result="mix"/><feColorMatrix type="saturate" values="0" in="mix" result="gray"/><feComponentTransfer in="gray" result="a"><feFuncA type="linear" slope="0.32"/></feComponentTransfer><feBlend in="SourceGraphic" in2="a" mode="multiply"/></filter></defs>
        <rect width="400" height="260" fill="#A5A9AC" filter="url(#${fid1})"/>
        <g stroke="#5F6366" stroke-width="1.2" opacity="0.7"><line x1="200" y1="0" x2="200" y2="260"/><line x1="0" y1="130" x2="400" y2="130"/></g>
        <g fill="#5B5F62" stroke="#C8CCCE" stroke-width="0.9">
          <circle cx="52" cy="40" r="4.5"/><circle cx="148" cy="40" r="4.5"/><circle cx="252" cy="40" r="4.5"/><circle cx="348" cy="40" r="4.5"/>
          <circle cx="52" cy="220" r="4.5"/><circle cx="148" cy="220" r="4.5"/><circle cx="252" cy="220" r="4.5"/><circle cx="348" cy="220" r="4.5"/>
        </g>
        <text x="20" y="246" font-family="ui-monospace, Menlo, monospace" font-size="9" font-weight="700" fill="#2A2D30" letter-spacing="1.6">CAST-IN-PLACE CONCRETE · FORMWORK</text>
      </svg>`;
    },

    /* ---- 8 NEW V2 READY MATERIALS ---- */
    'specimen-va-mat-natural-wood': () => {
      const fid = nextUid('wood-tex');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="原木纹理材质样本">
        <defs><filter id="${fid}"><feTurbulence type="fractalNoise" baseFrequency="0.015 0.14" numOctaves="4" seed="4" result="w"/><feColorMatrix type="matrix" values="0.35 0 0 0 0.42  0.22 0 0 0 0.25  0.10 0 0 0 0.12  0 0 0 1 0" in="w"/></filter></defs>
        <rect width="400" height="260" fill="#A6784E" filter="url(#${fid})"/>
        <!-- Subtle curved oak grain rings -->
        <g fill="none" stroke="#5A391E" stroke-width="1.2" opacity="0.35">
          <path d="M0,48 Q160,28 400,56"/><path d="M0,84 Q200,52 400,88"/>
          <path d="M0,126 Q180,152 400,118"/><path d="M0,174 Q220,148 400,180"/><path d="M0,214 Q160,236 400,206"/>
        </g>
        <rect x="24" y="218" width="236" height="24" rx="3" fill="rgba(45,28,15,0.68)"/>
        <text x="36" y="234" font-family="ui-monospace, Menlo, monospace" font-size="9" font-weight="700" fill="#F5E6D3" letter-spacing="1.5">OILED WHITE OAK · SATIN GRAIN</text>
      </svg>`;
    },

    'specimen-va-mat-veined-stone': () => {
      const fid = nextUid('marble-tex');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="大理石与天然石材样本">
        <defs><filter id="${fid}"><feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="4" seed="11" result="n"/><feColorMatrix type="saturate" values="0" in="n" result="g"/><feComponentTransfer in="g" result="a"><feFuncA type="linear" slope="0.12"/></feComponentTransfer><feBlend in="SourceGraphic" in2="a" mode="multiply"/></filter></defs>
        <rect width="400" height="260" fill="#ECEEEB" filter="url(#${fid})"/>
        <!-- Organic branching Carrara marble veins -->
        <g fill="none" stroke-linecap="round">
          <path d="M-10,196 C72,168 122,126 198,116 C268,106 312,56 410,34" stroke="#8C939A" stroke-width="3.2" opacity="0.45"/>
          <path d="M132,140 C168,152 214,174 274,162 C322,152 362,186 410,176" stroke="#7B828A" stroke-width="1.6" opacity="0.5"/>
          <path d="M22,74 C94,96 144,68 206,82 C256,92 292,134 364,124" stroke="#9AA1A8" stroke-width="2" opacity="0.35"/>
          <path d="M84,264 C138,214 196,216 258,188" stroke="#6E757C" stroke-width="1.2" opacity="0.45"/>
        </g>
        <text x="20" y="242" font-family="ui-monospace, Menlo, monospace" font-size="9" font-weight="700" fill="#475059" letter-spacing="1.8">HONED CARRARA MARBLE · VEINED</text>
      </svg>`;
    },

    'specimen-va-mat-woven-fabric': () => {
      const pid = nextUid('linen-weave');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="亚麻织物布料样本">
        <defs>
          <pattern id="${pid}" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#E6DEC8"/>
            <rect x="0" y="0" width="8" height="1.6" fill="#D2C7AC" opacity="0.75"/>
            <rect x="0" y="4" width="8" height="1.2" fill="#EFE8D6" opacity="0.8"/>
            <rect x="0" y="0" width="1.6" height="8" fill="#C9BD9F" opacity="0.65"/>
            <rect x="4" y="0" width="1.2" height="8" fill="#F2ECDC" opacity="0.7"/>
          </pattern>
        </defs>
        <rect width="400" height="260" fill="url(#${pid})"/>
        <!-- Stitched bookcloth border -->
        <rect x="28" y="28" width="344" height="204" fill="none" stroke="#8C7E65" stroke-width="1.2" stroke-dasharray="5 3"/>
        <text x="200" y="136" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="#4A4134" letter-spacing="4">RAW WOVEN LINEN</text>
        <text x="200" y="158" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9" fill="#786B56" letter-spacing="1.6">WARP &amp; WEFT · 0% GLOSS MATTE</text>
      </svg>`;
    },

    'specimen-va-mat-matte-clay': () => {
      const gid = nextUid('clay-sph');
      const fid = nextUid('clay-grain');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="素烧黏土与哑光陶瓷样本">
        <defs>
          <radialGradient id="${gid}" cx="36%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#EDE0D4"/><stop offset="56%" stop-color="#D3B9A4"/><stop offset="100%" stop-color="#9A7F6B"/>
          </radialGradient>
          <filter id="${fid}"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" result="n"/><feColorMatrix type="saturate" values="0" in="n" result="g"/><feComponentTransfer in="g" result="a"><feFuncA type="linear" slope="0.08"/></feComponentTransfer><feBlend in="SourceGraphic" in2="a" mode="multiply"/></filter>
        </defs>
        <rect width="400" height="260" fill="#ECE6DE" filter="url(#${fid})"/>
        <ellipse cx="212" cy="196" rx="74" ry="16" fill="#8C7B6E" opacity="0.28"/>
        <circle cx="200" cy="126" r="68" fill="url(#${gid})" filter="url(#${fid})"/>
        <text x="20" y="244" font-family="ui-monospace, Menlo, monospace" font-size="9" font-weight="700" fill="#5C4E44" letter-spacing="1.6">BISQUE CERAMIC CLAY · ROUGHNESS 0.92</text>
      </svg>`;
    },

    'specimen-va-mat-mirror-chrome': () => {
      const gid = nextUid('chrome-sph');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="镜面液态镀铬样本">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="0.15" y2="1">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="28%" stop-color="#DCE8F8"/>
            <stop offset="46%" stop-color="#0D1117"/>
            <stop offset="54%" stop-color="#1E293B"/>
            <stop offset="68%" stop-color="#CBD5E1"/>
            <stop offset="86%" stop-color="#FFFFFF"/>
            <stop offset="100%" stop-color="#64748B"/>
          </linearGradient>
        </defs>
        <rect width="400" height="260" fill="#0F131A"/>
        <ellipse cx="200" cy="202" rx="68" ry="12" fill="#000000" opacity="0.6"/>
        <circle cx="200" cy="124" r="68" fill="url(#${gid})" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="1"/>
        <!-- Razor specular star glint -->
        <path d="M174,78 L177,89 L188,92 L177,95 L174,106 L171,95 L160,92 L171,89 Z" fill="#FFFFFF"/>
        <text x="20" y="244" font-family="ui-monospace, Menlo, monospace" font-size="9" font-weight="700" fill="#CBD5E1" letter-spacing="1.6">MIRROR LIQUID CHROME · ROUGHNESS 0.02</text>
      </svg>`;
    },

    'specimen-va-mat-matte-plastic': () => {
      const gid = nextUid('poly-sph');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="哑光软触塑料样本">
        <defs>
          <radialGradient id="${gid}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#FFFFFF"/><stop offset="48%" stop-color="#E6E4DE"/><stop offset="100%" stop-color="#B8B5AE"/>
          </radialGradient>
        </defs>
        <rect width="400" height="260" fill="#F4F3EF"/>
        <!-- Braun / Teenage Engineering soft-touch hardware block -->
        <rect x="64" y="44" width="272" height="162" rx="22" fill="url(#${gid})" stroke="#D5D2CA" stroke-width="1.5"/>
        <circle cx="144" cy="125" r="38" fill="#ECEAE4" stroke="#CFCBC2" stroke-width="1.5"/>
        <circle cx="258" cy="125" r="24" fill="#EA580C"/>
        <circle cx="258" cy="125" r="10" fill="#FF8A4C" opacity="0.55"/>
        <text x="20" y="244" font-family="ui-monospace, Menlo, monospace" font-size="9" font-weight="700" fill="#57534E" letter-spacing="1.6">SOFT-TOUCH MATTE POLYMER · ROUGHNESS 0.52</text>
      </svg>`;
    },

    'specimen-va-mat-metallic-foil': () => {
      const gid = nextUid('foil-gold');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="烫金金属箔样本">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="0.7">
            <stop offset="0%" stop-color="#8A6A1C"/><stop offset="28%" stop-color="#D4AF37"/>
            <stop offset="48%" stop-color="#FFF2C6"/><stop offset="66%" stop-color="#C9A227"/><stop offset="100%" stop-color="#7A5B14"/>
          </linearGradient>
        </defs>
        <rect width="400" height="260" fill="#141917"/>
        <rect x="34" y="32" width="332" height="196" fill="none" stroke="url(#${gid})" stroke-width="2"/>
        <polygon points="200,56 232,118 200,180 168,118" fill="url(#${gid})"/>
        <circle cx="200" cy="118" r="46" fill="none" stroke="url(#${gid})" stroke-width="1.6"/>
        <text x="200" y="208" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="url(#${gid})" letter-spacing="4">HOT-STAMPED FOIL</text>
      </svg>`;
    },

    'specimen-va-mat-film-grain': () => {
      const fid = nextUid('film-emul');
      const gid = nextUid('film-tone');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="35mm 银盐胶片颗粒样本">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1E2022"/><stop offset="52%" stop-color="#6A6E73"/><stop offset="100%" stop-color="#D6D3CB"/></linearGradient>
          <filter id="${fid}"><feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="4" seed="31" result="n"/><feColorMatrix type="saturate" values="0" in="n" result="g"/><feComponentTransfer in="g" result="a"><feFuncA type="linear" slope="0.34"/></feComponentTransfer><feBlend in="SourceGraphic" in2="a" mode="overlay"/></filter>
        </defs>
        <rect width="400" height="260" fill="url(#${gid})" filter="url(#${fid})"/>
        <rect x="20" y="20" width="360" height="220" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1"/>
        <text x="32" y="226" font-family="ui-monospace, Menlo, monospace" font-size="9.5" font-weight="700" fill="#F5F3EE" letter-spacing="2">35MM SILVER HALIDE GRAIN · ISO 400</text>
      </svg>`;
    },

    /* ==================== 06. LIGHTING & SHADOW (13 CONTROLLED-VARIABLE) ==================== */
    'specimen-va-light-front-flat': () => renderLightingStudio({
      label: '正面顺光', code: '0° FRONT FLAT LIGHT', ratio: 'RATIO 1.5:1',
      wallTop: '#CBD5E1', wallBottom: '#B4C0CE', floor: '#94A3B8', textColor: '#1E293B',
      cx: '50%', cy: '48%', r: '62%', hi: '#FFFFFF', mid: '#E2E8F0', shadow: '#B0BAC6',
      shX: 200, shY: 188, shRx: 52, shRy: 9, shColor: '#475569', shOpacity: 0.3, shadowBlur: 6,
      srcX: 200, srcY: 32, rayX: 200, rayY: 70,
    }),

    'specimen-va-light-side-split': () => renderLightingStudio({
      label: '90度侧光分割光', code: '90° SIDE / SPLIT LIGHT', ratio: 'RATIO 8:1',
      wallTop: '#1E242B', wallBottom: '#14181E', floor: '#262D36', textColor: '#E2E8F0',
      cx: '16%', cy: '50%', r: '60%', hi: '#FFFFFF', mid: '#8A94A0', shadow: '#0E1116',
      shX: 268, shY: 188, shRx: 78, shRy: 12, shColor: '#000000', shOpacity: 0.72, shadowBlur: 3,
      srcX: 44, srcY: 130, rayX: 138, rayY: 130,
    }),

    'specimen-va-light-backlight-rim': () => renderLightingStudio({
      label: '逆光轮廓光', code: '180° BACKLIGHT RIM', ratio: 'SILHOUETTE + HALO',
      wallTop: '#0B111C', wallBottom: '#162336', floor: '#0E1520', textColor: '#E2E8F0',
      cx: '50%', cy: '50%', r: '55%', hi: '#2C3748', mid: '#171E28', shadow: '#090C12',
      rimColor: '#93C5FD',
      shX: 200, shY: 196, shRx: 64, shRy: 16, shColor: '#000000', shOpacity: 0.8, shadowBlur: 5,
      srcX: 200, srcY: 56, rayX: 200, rayY: 72, srcColor: '#93C5FD',
      extraSvg: '<circle cx="200" cy="130" r="64" fill="none" stroke="#93C5FD" stroke-width="2.5" opacity="0.32"/>',
    }),

    'specimen-va-light-top-overhead': () => renderLightingStudio({
      label: '顶光照明', code: '90° TOP OVERHEAD SPOT', ratio: 'VITRINE FOCUS',
      wallTop: '#12151B', wallBottom: '#1C2028', floor: '#252A33', textColor: '#E2E8F0',
      cx: '50%', cy: '14%', r: '62%', hi: '#FFFFFF', mid: '#8E95A0', shadow: '#12151B',
      shX: 200, shY: 190, shRx: 44, shRy: 10, shColor: '#000000', shOpacity: 0.85, shadowBlur: 3,
      srcX: 200, srcY: 20, rayX: 200, rayY: 70,
      extraSvg: '<polygon points="174,0 226,0 264,178 136,178" fill="#FFFFFF" opacity="0.06"/>',
    }),

    'specimen-va-light-under-uplight': () => renderLightingStudio({
      label: '底光戏剧照明', code: '-80° UNDERLIGHTING', ratio: 'INVERTED DRAMA',
      wallTop: '#0C0F14', wallBottom: '#1E242E', floor: '#171B22', textColor: '#FDE68A',
      cx: '50%', cy: '86%', r: '62%', hi: '#FDE68A', mid: '#8C6D46', shadow: '#0B0D12',
      shX: 200, shY: 72, shRx: 46, shRy: 28, shColor: '#000000', shOpacity: 0.65, shadowBlur: 8,
      srcX: 200, srcY: 214, rayX: 200, rayY: 186, srcColor: '#F59E0B',
    }),

    'specimen-va-light-hard-harsh': () => renderLightingStudio({
      label: '硬光锐利阴影', code: 'HARD DIRECT POINT LIGHT', ratio: 'RAZOR SHADOW EDGE',
      wallTop: '#EAE4D7', wallBottom: '#DDD5C4', floor: '#CFC5B2', textColor: '#292524',
      cx: '26%', cy: '28%', r: '56%', hi: '#FFFDF7', mid: '#C8BFB0', shadow: '#26221E',
      shX: 266, shY: 192, shRx: 66, shRy: 13, shColor: '#1C1917', shOpacity: 0.85, shadowBlur: 0.4,
      srcX: 78, srcY: 34, rayX: 158, rayY: 94, srcColor: '#F59E0B',
    }),

    'specimen-va-light-soft-diffused': () => renderLightingStudio({
      label: '柔光漫射照明', code: 'SOFT DIFFUSED OCTABOX', ratio: 'FEATHERED WRAP',
      wallTop: '#EDEAE4', wallBottom: '#E3DFD7', floor: '#D8D3C9', textColor: '#44403C',
      cx: '34%', cy: '32%', r: '78%', hi: '#FFFFFF', mid: '#DCD8D0', shadow: '#9E9990',
      shX: 224, shY: 190, shRx: 68, shRy: 15, shColor: '#57534E', shOpacity: 0.32, shadowBlur: 12,
      srcX: 74, srcY: 42, rayX: 146, rayY: 94, srcColor: '#FFFBEB',
    }),

    'specimen-va-light-volumetric-godrays': () => renderLightingStudio({
      label: '体积光丁达尔光束', code: 'VOLUMETRIC GOD RAYS', ratio: 'TYNDALL SHAFTS',
      wallTop: '#0E131B', wallBottom: '#1B2430', floor: '#131A24', textColor: '#FDE68A',
      cx: '28%', cy: '28%', r: '62%', hi: '#FEF3C7', mid: '#788496', shadow: '#11161F',
      shX: 256, shY: 192, shRx: 64, shRy: 12, shColor: '#000000', shOpacity: 0.72, shadowBlur: 5,
      srcX: 66, srcY: 22, rayX: 162, rayY: 98, srcColor: '#FDE68A',
      extraSvg: '<polygon points="10,0 96,0 320,260 176,260" fill="#FEF3C7" opacity="0.14"/><polygon points="74,0 124,0 364,260 278,260" fill="#FEF3C7" opacity="0.09"/>',
    }),

    'specimen-va-light-high-key': () => renderLightingStudio({
      label: '高调明亮布光', code: 'HIGH-KEY LIGHTING', ratio: '85% BRIGHT TONES',
      wallTop: '#FFFFFF', wallBottom: '#F8FAFC', floor: '#F1F5F9', textColor: '#475569',
      horizonLine: 'rgba(148,163,184,0.35)',
      cx: '44%', cy: '34%', r: '82%', hi: '#FFFFFF', mid: '#F1F5F9', shadow: '#CBD5E1',
      shX: 208, shY: 190, shRx: 56, shRy: 11, shColor: '#94A3B8', shOpacity: 0.28, shadowBlur: 10,
      srcX: 130, srcY: 32, rayX: 176, rayY: 82, srcColor: '#FDE047',
    }),

    'specimen-va-light-low-key-chiaroscuro': () => renderLightingStudio({
      label: '低调明暗对照法', code: 'LOW-KEY CHIAROSCURO', ratio: 'RATIO 12:1 · 80% DARK',
      wallTop: '#060709', wallBottom: '#0B0D12', floor: '#0A0B0F', textColor: '#E5A93C',
      horizonLine: 'rgba(255,255,255,0.06)',
      cx: '24%', cy: '28%', r: '54%', hi: '#FDE68A', mid: '#594A32', shadow: '#050608',
      shX: 256, shY: 192, shRx: 72, shRy: 12, shColor: '#000000', shOpacity: 0.92, shadowBlur: 4,
      srcX: 74, srcY: 40, rayX: 156, rayY: 94, srcColor: '#E5A93C',
    }),

    'specimen-va-light-rembrandt': () => renderLightingStudio({
      label: '伦勃朗三角光', code: '45° REMBRANDT TRIANGLE', ratio: 'CHEEK CATCHLIGHT',
      wallTop: '#161412', wallBottom: '#211D19', floor: '#1B1815', textColor: '#F3D7A5',
      cx: '26%', cy: '32%', r: '58%', hi: '#FDE8C8', mid: '#8A745C', shadow: '#181411',
      shX: 252, shY: 190, shRx: 66, shRy: 12, shColor: '#000000', shOpacity: 0.8, shadowBlur: 5,
      srcX: 82, srcY: 46, rayX: 154, rayY: 94, srcColor: '#F5B971',
      extraSvg: '<polygon points="214,124 234,126 222,146" fill="#FDE8C8" opacity="0.72"/>',
    }),

    'specimen-va-light-butterfly-paramount': () => renderLightingStudio({
      label: '蝴蝶光派拉蒙光', code: '0° HIGH BUTTERFLY LIGHT', ratio: 'SYMMETRIC BEAUTY',
      wallTop: '#242228', wallBottom: '#35313B', floor: '#2B2830', textColor: '#F5E6D3',
      cx: '50%', cy: '28%', r: '66%', hi: '#FFF8F0', mid: '#C4B5A5', shadow: '#3D3532',
      shX: 200, shY: 190, shRx: 44, shRy: 8, shColor: '#000000', shOpacity: 0.55, shadowBlur: 6,
      srcX: 200, srcY: 22, rayX: 200, rayY: 70, srcColor: '#FFF3D6',
      extraSvg: '<path d="M188,144 Q200,152 212,144 Q200,158 188,144 Z" fill="#2A2220" opacity="0.65"/>',
    }),

    'specimen-va-light-dual-multicolor': () => {
      const lg1 = nextUid('gel-l');
      const lg2 = nextUid('gel-r');
      return renderLightingStudio({
        label: '双色凝胶光', code: 'DUAL-GEL CYAN × MAGENTA', ratio: 'SPLIT CHROMA',
        wallTop: '#0B0B18', wallBottom: '#16132B', floor: '#0F0E1F', textColor: '#67E8F9',
        cx: '50%', cy: '50%', r: '60%', hi: '#2B254A', mid: '#1A1633', shadow: '#0A0917',
        shX: 200, shY: 192, shRx: 68, shRy: 11, shColor: '#000000', shOpacity: 0.78, shadowBlur: 6,
        srcX: 48, srcY: 116, rayX: 138, rayY: 124, srcColor: '#00E5FF',
        extraSvg: `
          <defs>
            <radialGradient id="${lg1}" cx="12%" cy="48%" r="60%"><stop offset="0%" stop-color="#00E5FF" stop-opacity="0.95"/><stop offset="65%" stop-color="#00E5FF" stop-opacity="0"/></radialGradient>
            <radialGradient id="${lg2}" cx="88%" cy="48%" r="60%"><stop offset="0%" stop-color="#FF2A85" stop-opacity="0.95"/><stop offset="65%" stop-color="#FF2A85" stop-opacity="0"/></radialGradient>
          </defs>
          <circle cx="200" cy="130" r="56" fill="url(#${lg1})"/>
          <circle cx="200" cy="130" r="56" fill="url(#${lg2})"/>
          <circle cx="352" cy="116" r="7" fill="#FF2A85" stroke="#111" stroke-width="1.2"/>
          <line x1="352" y1="116" x2="262" y2="124" stroke="#FF2A85" stroke-width="1.3" stroke-dasharray="3 2"/>`,
      });
    },

    /* ==================== 07. FORMS & LINES (12 PURE MONOCHROME) ==================== */
    'specimen-va-form-geometric-pure': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="纯粹几何形态样本">
        <rect width="400" height="260" fill="#F7F7F5"/>
        <circle cx="112" cy="126" r="52" fill="#111111"/>
        <rect x="178" y="74" width="104" height="104" fill="none" stroke="#111111" stroke-width="4"/>
        <polygon points="300,178 346,78 378,178" fill="#111111"/>
        <circle cx="230" cy="126" r="24" fill="#111111"/>
        <text x="20" y="242" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#111111" letter-spacing="1.6">EUCLIDEAN PRIMITIVES · PURE GEOMETRY</text>
      </svg>`,

    'specimen-va-form-organic-biomorphic': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="有机生物形态样本">
        <rect width="400" height="260" fill="#F7F7F5"/>
        <path d="M84,158 C64,104 114,54 176,66 C236,78 242,138 214,174 C186,210 104,212 84,158 Z" fill="#111111"/>
        <path d="M242,134 C256,86 318,76 334,116 C350,156 308,198 266,184 C236,174 232,158 242,134 Z" fill="none" stroke="#111111" stroke-width="3.5"/>
        <circle cx="148" cy="124" r="18" fill="#F7F7F5"/>
        <text x="20" y="242" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#111111" letter-spacing="1.6">BIOMORPHIC ORGANIC · ZERO 90° CORNERS</text>
      </svg>`,

    'specimen-va-form-fluid-metaball': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="流体粘连形态样本">
        <rect width="400" height="260" fill="#F7F7F5"/>
        <!-- Merging metaball silhouette with surface-tension liquid bridges -->
        <path d="M126,74 C156,74 174,104 198,104 C222,104 236,68 274,68 C312,68 334,98 334,132 C334,166 308,194 272,194 C234,194 222,154 196,154 C170,154 156,186 122,186 C86,186 64,162 64,130 C64,98 92,74 126,74 Z" fill="#111111"/>
        <circle cx="348" cy="74" r="12" fill="#111111"/>
        <text x="20" y="242" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#111111" letter-spacing="1.6">FLUID METABALL · LIQUID BRIDGE</text>
      </svg>`,

    'specimen-va-form-parametric-wave': () => {
      let paths = '';
      for (let i = 0; i < 24; i++) {
        const t = i / 23;
        const y0 = 42 + i * 7.2;
        const amp = 48 * Math.sin(t * Math.PI);
        paths += `<path d="M26,${y0.toFixed(1)} C130,${(y0 - amp).toFixed(1)} 270,${(y0 + amp).toFixed(1)} 374,${(212 - i * 5.2).toFixed(1)}" fill="none" stroke="#111111" stroke-width="1.15" opacity="${(0.28 + t * 0.72).toFixed(2)}"/>`;
      }
      return `<svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="参数化渐变形体样本"><rect width="400" height="260" fill="#F7F7F5"/>${paths}<text x="20" y="242" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#111111" letter-spacing="1.6">PARAMETRIC PHASE INTERPOLATION · 24 RIBBONS</text></svg>`;
    },

    'specimen-va-form-fractal-recursive': () => {
      let segs = '';
      function branch(x, y, len, angle, depth) {
        if (depth === 0) return;
        const x2 = x + Math.cos(angle) * len;
        const y2 = y + Math.sin(angle) * len;
        segs += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#111111" stroke-width="${(depth * 0.75).toFixed(1)}" stroke-linecap="round"/>`;
        branch(x2, y2, len * 0.68, angle - 0.48, depth - 1);
        branch(x2, y2, len * 0.68, angle + 0.48, depth - 1);
      }
      branch(200, 218, 58, -Math.PI / 2, 6);
      return `<svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="分形递归形态样本"><rect width="400" height="260" fill="#F7F7F5"/>${segs}<text x="20" y="242" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#111111" letter-spacing="1.6">L-SYSTEM RECURSIVE FRACTAL · DEPTH 6</text></svg>`;
    },

    'specimen-va-form-origami-lowpoly': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="折纸低多边形形态样本">
        <rect width="400" height="260" fill="#F7F7F5"/>
        <!-- Sharp flat-shaded low-poly faceted mountain / crystal -->
        <polygon points="84,202 172,56 192,158" fill="#111111"/>
        <polygon points="172,56 248,136 192,158" fill="#525252"/>
        <polygon points="172,56 266,78 248,136" fill="#A3A3A3"/>
        <polygon points="266,78 326,202 248,136" fill="#262626"/>
        <polygon points="84,202 192,158 248,202" fill="#737373"/>
        <polygon points="192,158 248,136 248,202" fill="#D4D4D4"/>
        <polygon points="248,136 326,202 248,202" fill="#404040"/>
        <text x="20" y="242" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#111111" letter-spacing="1.6">ORIGAMI LOW-POLY · FLAT FACET SHADING</text>
      </svg>`,

    'specimen-va-form-straight-orthogonal': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="直线正交折线样本">
        <rect width="400" height="260" fill="#F7F7F5"/>
        <g fill="none" stroke="#111111" stroke-width="2">
          <polyline points="36,64 140,64 140,124 260,124 260,64 364,64"/>
          <polyline points="36,192 100,192 164,128 164,192 310,192 364,138"/>
          <polyline points="84,64 84,152 220,152 220,192"/>
        </g>
        <g fill="#111111"><circle cx="36" cy="64" r="4"/><circle cx="364" cy="64" r="4"/><circle cx="140" cy="124" r="4"/><circle cx="260" cy="124" r="4"/><circle cx="36" cy="192" r="4"/><circle cx="364" cy="138" r="4"/></g>
        <text x="20" y="242" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#111111" letter-spacing="1.6">ORTHOGONAL ROUTING · 0° / 90° / 45°</text>
      </svg>`,

    'specimen-va-form-curve-wave': () => {
      let waves = '';
      for (let i = 0; i < 6; i++) {
        const y = 66 + i * 24;
        waves += `<path d="M24,${y} C94,${y - 26} 146,${y + 26} 200,${y} C254,${y - 26} 306,${y + 26} 376,${y}" fill="none" stroke="#111111" stroke-width="${i === 2 ? 3 : 1.6}" opacity="${i === 2 ? 1 : 0.72}"/>`;
      }
      return `<svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="柔和曲线波浪线样本"><rect width="400" height="260" fill="#F7F7F5"/>${waves}<text x="20" y="242" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#111111" letter-spacing="1.6">SINUSOIDAL FLOW · SMOOTH WAVE GRAMMAR</text></svg>`;
    },

    'specimen-va-form-continuous-monoline': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="一笔连续线描样本">
        <rect width="400" height="260" fill="#F7F7F5"/>
        <!-- Single unbroken continuous monoline profile & botanical loop -->
        <path d="M62,196 C110,196 144,174 152,130 C158,92 178,56 212,58 C246,60 258,88 248,112 C238,134 218,134 216,120 C214,106 238,98 258,118 C274,134 252,162 222,160 C192,158 188,196 244,196 L338,196" fill="none" stroke="#111111" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="62" cy="196" r="3.5" fill="#111111"/><circle cx="338" cy="196" r="3.5" fill="#111111"/>
        <text x="20" y="242" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#111111" letter-spacing="1.6">CONTINUOUS SINGLE MONOLINE · UNBROKEN PATH</text>
      </svg>`,

    'specimen-va-form-variable-calligraphic': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="粗细变化动态线条样本">
        <rect width="400" height="260" fill="#F7F7F5"/>
        <!-- Expressive tapered calligraphic swells (5:1 width ratio) -->
        <path d="M46,164 C96,64 172,54 206,126 C234,186 298,194 356,88 C306,174 246,162 222,110 C184,30 92,48 46,164 Z" fill="#111111"/>
        <path d="M74,196 C144,166 254,198 338,144 C252,216 146,182 74,196 Z" fill="#111111"/>
        <text x="20" y="242" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#111111" letter-spacing="1.6">VARIABLE-WIDTH CALLIGRAPHIC TAPER · 5:1+</text>
      </svg>`,

    'specimen-va-form-repeating-motif': () => {
      const pid = nextUid('seigaiha');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="周期重复纹样样本">
        <defs>
          <pattern id="${pid}" width="48" height="32" patternUnits="userSpaceOnUse">
            <rect width="48" height="32" fill="#F7F7F5"/>
            <circle cx="24" cy="24" r="16" fill="none" stroke="#111111" stroke-width="1.6"/>
            <circle cx="24" cy="24" r="10" fill="none" stroke="#111111" stroke-width="1.2"/>
            <circle cx="24" cy="24" r="4" fill="#111111"/>
          </pattern>
        </defs>
        <rect x="20" y="18" width="360" height="196" fill="url(#${pid})" stroke="#111111" stroke-width="1"/>
        <text x="20" y="242" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#111111" letter-spacing="1.6">REPEATING MOTIF · BREATHING GROUND GAPS</text>
      </svg>`;
    },

    'specimen-va-form-tessellation': () => {
      const pid = nextUid('iso-tess');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="无缝镶嵌密铺样本">
        <defs>
          <pattern id="${pid}" width="52" height="60" patternUnits="userSpaceOnUse">
            <polygon points="26,0 52,15 26,30 0,15" fill="#F7F7F5" stroke="#111111" stroke-width="1"/>
            <polygon points="0,15 26,30 26,60 0,45" fill="#737373" stroke="#111111" stroke-width="1"/>
            <polygon points="26,30 52,15 52,45 26,60" fill="#111111" stroke="#111111" stroke-width="1"/>
          </pattern>
        </defs>
        <rect x="20" y="18" width="360" height="196" fill="url(#${pid})" stroke="#111111" stroke-width="1.2"/>
        <text x="20" y="242" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#111111" letter-spacing="1.6">100% INTERLOCKING TESSELLATION · ZERO GAPS</text>
      </svg>`;
    },

    /* ==================== 08. IMAGE RENDERING TECHNIQUES (6 READY) ==================== */
    'specimen-va-tech-fine-line-ink': () => {
      const pid1 = nextUid('xh1');
      const pid2 = nextUid('xh2');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="精细线描钢笔排线技法样本">
        <defs>
          <pattern id="${pid1}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="5" stroke="#111" stroke-width="0.9"/></pattern>
          <pattern id="${pid2}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><line x1="0" y1="0" x2="0" y2="5" stroke="#111" stroke-width="0.9"/></pattern>
        </defs>
        <rect width="400" height="260" fill="#F8F5EE"/>
        <!-- Controlled-variable vase + arch rendered via pure pen cross-hatching -->
        <path d="M236,214 L236,96 A54,54 0 0,1 344,96 L344,214" fill="url(#${pid1})" stroke="#111" stroke-width="1.2"/>
        <path d="M120,214 C106,154 134,126 142,88 L178,88 C186,126 214,154 200,214 Z" fill="#F8F5EE" stroke="#111" stroke-width="1.6"/>
        <path d="M160,88 L178,88 C186,126 214,154 200,214 L160,214 Z" fill="url(#${pid1})"/>
        <path d="M174,108 C188,136 206,162 198,214 L172,214 Z" fill="url(#${pid2})"/>
        <path d="M160,88 C174,56 202,42 228,36" fill="none" stroke="#111" stroke-width="1.3"/>
        <line x1="40" y1="214" x2="360" y2="214" stroke="#111" stroke-width="1.2"/>
        <text x="20" y="244" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#111" letter-spacing="1.4">PEN &amp; INK CROSS-HATCHING · ZERO GRAY WASH</text>
      </svg>`;
    },

    'specimen-va-tech-woodcut-linocut': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="木刻麻胶版画技法样本">
        <rect width="400" height="260" fill="#141311"/>
        <!-- Bold white chisel gouge marks carved out of solid black relief block -->
        <g stroke="#F4EFE2" stroke-width="3.2" stroke-linecap="round">
          <line x1="28" y1="42" x2="110" y2="34"/><line x1="22" y1="62" x2="96" y2="56"/><line x1="34" y1="84" x2="108" y2="80"/>
          <line x1="274" y1="36" x2="372" y2="48"/><line x1="288" y1="58" x2="368" y2="68"/><line x1="294" y1="82" x2="376" y2="90"/>
        </g>
        <!-- Carved white vase silhouette with bold black interior cuts -->
        <path d="M122,216 C106,154 134,126 142,88 L178,88 C186,126 214,154 200,216 Z" fill="#F4EFE2"/>
        <path d="M164,96 C176,128 194,158 184,208 L166,208 Z" fill="#141311"/>
        <line x1="136" y1="142" x2="152" y2="146" stroke="#141311" stroke-width="4" stroke-linecap="round"/>
        <line x1="132" y1="162" x2="154" y2="168" stroke="#141311" stroke-width="4" stroke-linecap="round"/>
        <!-- Carved arch & olive sprig -->
        <path d="M242,216 L242,102 A48,48 0 0,1 338,102 L338,216" fill="none" stroke="#F4EFE2" stroke-width="6"/>
        <path d="M160,84 C178,52 206,42 232,38" fill="none" stroke="#F4EFE2" stroke-width="4.5" stroke-linecap="round"/>
        <text x="20" y="244" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#F4EFE2" letter-spacing="1.4">WOODCUT / LINOCUT RELIEF · CHISEL GOUGES</text>
      </svg>`,

    'specimen-va-tech-screenprint': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="丝网分色印刷技法样本">
        <rect width="400" height="260" fill="#F5EFE2"/>
        <!-- 3 flat spot-ink layers with deliberate 2.5px manual registration offset -->
        <path d="M236,214 L236,96 A54,54 0 0,1 344,96 L344,214 Z" fill="#E09F3E" opacity="0.9" style="mix-blend-mode:multiply"/>
        <path d="M122,214 C108,154 136,126 144,88 L180,88 C188,126 216,154 202,214 Z" fill="#D95D39" opacity="0.9" style="mix-blend-mode:multiply"/>
        <path d="M125,217 C111,157 139,129 147,91 L183,91 C191,129 219,157 205,217 Z" fill="none" stroke="#0F766E" stroke-width="2.4" opacity="0.85"/>
        <rect x="76" y="196" width="268" height="22" fill="#0F766E" opacity="0.88" style="mix-blend-mode:multiply"/>
        <path d="M162,88 C178,56 206,42 232,38" fill="none" stroke="#0F766E" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="204" cy="52" rx="14" ry="6" transform="rotate(-24 204 52)" fill="#0F766E"/>
        <text x="20" y="244" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#1E293B" letter-spacing="1.4">SILKSCREEN 3-SPOT OVERPRINT · 2PX OFFSET</text>
      </svg>`,

    'specimen-va-tech-stippling-pointillism': () => {
      // Deterministic stippling dot field forming the controlled vase & sphere shading
      let dots = '';
      for (let i = 0; i < 420; i++) {
        const a = (i * 137.508) * (Math.PI / 180);
        const rad = Math.sqrt(i / 420) * 68;
        const x = 166 + Math.cos(a) * rad * 0.72;
        const y = 148 + Math.sin(a) * rad;
        // Denser on right shadow side
        if (x > 132 || i % 3 === 0) {
          const r = x > 170 ? 1.55 : 0.95;
          dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="#141414"/>`;
        }
      }
      for (let i = 0; i < 180; i++) {
        const x = 248 + ((i * 37) % 86);
        const y = 78 + ((i * 53) % 136);
        dots += `<circle cx="${x}" cy="${y}" r="1.1" fill="#141414" opacity="0.72"/>`;
      }
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="点彩针管点画技法样本">
        <rect width="400" height="260" fill="#F8F5EE"/>
        ${dots}
        <text x="20" y="244" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#141414" letter-spacing="1.4">STIPPLING DOTWORK · DENSITY-ONLY SHADING</text>
      </svg>`;
    },

    'specimen-va-tech-mixed-collage': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="剪贴拼贴技法样本">
        <rect width="400" height="260" fill="#EFEAE0"/>
        <!-- Torn kraft paper strip with crisp paper drop shadow -->
        <polygon points="34,54 366,46 358,118 28,128 38,94" fill="rgba(0,0,0,0.14)" transform="translate(4,5)"/>
        <polygon points="34,54 366,46 358,118 28,128 38,94" fill="#D5B994"/>
        <!-- Cutout blue arch card -->
        <path d="M236,214 L236,96 A54,54 0 0,1 344,96 L344,214 Z" fill="rgba(0,0,0,0.18)" transform="translate(5,5)"/>
        <path d="M236,214 L236,96 A54,54 0 0,1 344,96 L344,214 Z" fill="#1E3A5F"/>
        <!-- Hand-cut red paper vase with slight tilt -->
        <g transform="rotate(-4 160 150)">
          <polygon points="122,214 114,148 140,86 182,84 206,150 198,214" fill="rgba(0,0,0,0.2)" transform="translate(5,5)"/>
          <polygon points="122,214 114,148 140,86 182,84 206,150 198,214" fill="#D63F2E"/>
        </g>
        <!-- Typewriter cutout label strip -->
        <rect x="206" y="168" width="136" height="24" fill="#111111" transform="rotate(2 274 180)"/>
        <text x="274" y="184" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#F5EFE2" transform="rotate(2 274 180)">CUT &amp; PASTE · 08</text>
        <text x="20" y="244" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#292524" letter-spacing="1.4">PAPER COLLAGE · TORN EDGES &amp; DROP SHADOW</text>
      </svg>`,

    'specimen-va-tech-flat-vector': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="扁平矢量插画技法样本">
        <rect width="400" height="260" fill="#F8FAFC"/>
        <!-- Razor-sharp mathematical Bézier flat vector vase + arch -->
        <path d="M236,212 L236,96 A54,54 0 0,1 344,96 L344,212 Z" fill="#E2E8F0"/>
        <path d="M262,212 L262,126 A28,28 0 0,1 318,126 L318,212 Z" fill="#94A3B8"/>
        <path d="M120,212 C106,154 134,126 142,88 L178,88 C186,126 214,154 200,212 Z" fill="#2563EB"/>
        <path d="M160,88 L178,88 C186,126 214,154 200,212 L160,212 Z" fill="#1D4ED8"/>
        <path d="M160,88 C176,56 204,42 232,38" fill="none" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round"/>
        <ellipse cx="204" cy="52" rx="14" ry="6" transform="rotate(-24 204 52)" fill="#10B981"/>
        <rect x="64" y="212" width="272" height="6" rx="3" fill="#0F172A"/>
        <text x="20" y="244" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#0F172A" letter-spacing="1.4">FLAT BÉZIER VECTOR · INFINITE SVG CLARITY</text>
      </svg>`,

    /* ==================== V3.0 ADDITIONS (8 NEW NATIVE SPECIMENS) ==================== */
    'specimen-va-light-golden-hour': () => renderLightingStudio({
      label: '黄金时刻暖斜阳', code: '12° GOLDEN HOUR · 3200K', ratio: 'LONG AMBER SHADOW',
      wallTop: '#2D1A12', wallBottom: '#6B341A', floor: '#4A2514', textColor: '#FDE68A',
      horizonLine: 'rgba(253,186,116,0.35)',
      cx: '14%', cy: '54%', r: '68%', hi: '#FFF3C4', mid: '#E88B38', shadow: '#3D1D14',
      rimColor: '#FDBA74',
      shX: 288, shY: 190, shRx: 94, shRy: 11, shColor: '#1F0D07', shOpacity: 0.78, shadowBlur: 6,
      srcX: 36, srcY: 148, rayX: 140, rayY: 136, srcColor: '#FBBF24',
      extraSvg: '<rect width="400" height="178" fill="#F59E0B" opacity="0.1"/>',
    }),

    'specimen-va-light-blue-hour': () => renderLightingStudio({
      label: '蓝调时刻冷暮光', code: 'TWILIGHT BLUE HOUR · 9500K', ratio: 'COBALT AMBIENT WRAP',
      wallTop: '#0B1633', wallBottom: '#1C3566', floor: '#132447', textColor: '#BFDBFE',
      horizonLine: 'rgba(147,197,253,0.28)',
      cx: '50%', cy: '28%', r: '78%', hi: '#93C5FD', mid: '#3B65A8', shadow: '#0E1C3D',
      shX: 200, shY: 190, shRx: 66, shRy: 12, shColor: '#060D21', shOpacity: 0.55, shadowBlur: 12,
      srcX: 200, srcY: 26, rayX: 200, rayY: 70, srcColor: '#60A5FA',
      extraSvg: '<circle cx="332" cy="144" r="4" fill="#FBBF24"/><circle cx="332" cy="144" r="14" fill="#F59E0B" opacity="0.22"/>',
    }),

    'specimen-va-style-studio-product-macro': () => {
      const bgId = nextUid('spm-bg');
      const cylId = nextUid('spm-cyl');
      const capId = nextUid('spm-cap');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="极简商业棚拍静物风格样本">
        <defs>
          <linearGradient id="${bgId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ECEAE4"/><stop offset="72%" stop-color="#DFDCD3"/><stop offset="100%" stop-color="#D2CEC3"/></linearGradient>
          <linearGradient id="${cylId}" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#D6D3CB"/><stop offset="28%" stop-color="#FFFFFF"/><stop offset="68%" stop-color="#E7E4DC"/><stop offset="100%" stop-color="#B8B3A8"/></linearGradient>
          <linearGradient id="${capId}" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#8C5327"/><stop offset="32%" stop-color="#F2B880"/><stop offset="66%" stop-color="#C4783E"/><stop offset="100%" stop-color="#6B3B18"/></linearGradient>
        </defs>
        <rect width="400" height="260" fill="url(#${bgId})"/>
        <ellipse cx="210" cy="212" rx="116" ry="18" fill="#A8A295" opacity="0.35"/>
        <rect x="98" y="176" width="204" height="36" rx="4" fill="#E6E3DA" stroke="#CFCBC0" stroke-width="1"/>
        <ellipse cx="216" cy="176" rx="42" ry="8" fill="#8C867A" opacity="0.32"/>
        <rect x="166" y="88" width="68" height="88" rx="8" fill="url(#${cylId})" stroke="#CBC7BC" stroke-width="0.9"/>
        <rect x="180" y="96" width="8" height="72" rx="4" fill="#FFFFFF" opacity="0.88"/>
        <rect x="184" y="64" width="32" height="24" rx="3" fill="url(#${capId})"/>
        <rect x="176" y="122" width="48" height="26" fill="#1C1917"/>
        <text x="200" y="138" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#F5F3EE" letter-spacing="1.6">NO. 04</text>
        <text x="18" y="244" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#57534E" letter-spacing="1.5">STUDIO PRODUCT MACRO · CYCLORAMA</text>
      </svg>`;
    },

    'specimen-va-style-aerial-topdown': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="高空航拍几何俯视风格样本">
        <rect width="400" height="260" fill="#0F4C5C"/>
        <path d="M0,0 L218,0 C206,68 232,124 188,186 C168,216 184,242 174,260 L0,260 Z" fill="#E3D2B4"/>
        <path d="M218,0 C206,68 232,124 188,186 C168,216 184,242 174,260 L198,260 C208,240 192,216 212,186 C252,126 228,68 242,0 Z" fill="#F8FAFC" opacity="0.85"/>
        <path d="M242,0 C228,68 252,126 212,186 C192,216 208,240 198,260 L254,260 C266,220 260,174 274,124 C286,78 272,34 282,0 Z" fill="#1D788A"/>
        <g stroke="#F5EFE6" stroke-width="2">
          <rect x="20" y="20" width="66" height="58" fill="#D9A077"/>
          <rect x="92" y="20" width="72" height="58" fill="#C97B63"/>
          <rect x="20" y="84" width="66" height="68" fill="#E5C19B"/>
          <rect x="92" y="84" width="72" height="68" fill="#B56557"/>
        </g>
        <rect x="172" y="132" width="144" height="10" fill="#F8FAFC"/>
        <circle cx="118" cy="198" r="7" fill="#E03C28"/><ellipse cx="128" cy="202" rx="8" ry="3.5" fill="#7C6348" opacity="0.5"/>
        <circle cx="144" cy="216" r="7" fill="#1E4E8C"/><ellipse cx="154" cy="220" rx="8" ry="3.5" fill="#7C6348" opacity="0.5"/>
        <text x="18" y="246" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#1C1917" letter-spacing="1.5">90° ZENITHAL AERIAL TOP-DOWN</text>
      </svg>`,

    'specimen-va-mat-holographic-foil': () => {
      const gid = nextUid('holo-grad');
      const sheen = nextUid('holo-sheen');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="全息镭射彩虹箔材质样本">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#D8F3FF"/>
            <stop offset="18%" stop-color="#FF8CE0"/>
            <stop offset="36%" stop-color="#7DF9FF"/>
            <stop offset="54%" stop-color="#C4F87D"/>
            <stop offset="72%" stop-color="#B98BFF"/>
            <stop offset="88%" stop-color="#FFE082"/>
            <stop offset="100%" stop-color="#A5F3FC"/>
          </linearGradient>
          <linearGradient id="${sheen}" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
            <stop offset="44%" stop-color="#FFFFFF" stop-opacity="0.65"/>
            <stop offset="52%" stop-color="#FFFFFF" stop-opacity="0.1"/>
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <rect width="400" height="260" fill="#11131A"/>
        <rect x="26" y="24" width="348" height="202" rx="14" fill="url(#${gid})"/>
        <rect x="26" y="24" width="348" height="202" rx="14" fill="url(#${sheen})"/>
        <polygon points="200,56 238,124 200,192 162,124" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.9"/>
        <circle cx="200" cy="124" r="24" fill="rgba(255,255,255,0.38)" stroke="#FFFFFF" stroke-width="1.5"/>
        <text x="200" y="246" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="9" font-weight="700" fill="#E2E8F0" letter-spacing="1.8">HOLOGRAPHIC IRIDESCENT FOIL · PRISM</text>
      </svg>`;
    },

    'specimen-va-mat-crt-chromatic': () => {
      const pid = nextUid('crt-scan');
      return `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CRT 扫描线与光学色散肌理样本">
        <defs>
          <pattern id="${pid}" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect width="4" height="2" fill="rgba(0,0,0,0.48)"/>
            <rect y="2" width="4" height="2" fill="rgba(255,255,255,0.03)"/>
          </pattern>
        </defs>
        <rect width="400" height="260" fill="#090B10"/>
        <g font-family="ui-monospace, Menlo, monospace" font-size="38" font-weight="900" text-anchor="middle" letter-spacing="4">
          <text x="196" y="134" fill="#FF2A55" opacity="0.85">SIGNAL</text>
          <text x="204" y="134" fill="#00E5FF" opacity="0.85">SIGNAL</text>
          <text x="200" y="134" fill="#FFFFFF">SIGNAL</text>
        </g>
        <rect x="74" y="156" width="252" height="6" fill="#FF2A55" opacity="0.7" transform="translate(-3,0)"/>
        <rect x="74" y="156" width="252" height="6" fill="#00E5FF" opacity="0.7" transform="translate(3,0)"/>
        <rect x="74" y="156" width="252" height="6" fill="#FFFFFF"/>
        <rect width="400" height="260" fill="url(#${pid})"/>
        <rect x="14" y="14" width="372" height="232" rx="18" fill="none" stroke="#1E293B" stroke-width="6"/>
        <text x="26" y="236" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#67E8F9" letter-spacing="1.6">CRT SCANLINES · RGB CHROMATIC SHIFT</text>
      </svg>`;
    },

    'specimen-va-tech-cel-shaded-anime': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="赛璐璐日式平涂技法样本">
        <rect width="400" height="260" fill="#EAF4FF"/>
        <path d="M0,134 Q68,118 118,132 Q168,112 224,132 Q286,118 338,130 Q374,122 400,132 L400,260 L0,260 Z" fill="#FFFFFF"/>
        <rect y="186" width="400" height="74" fill="#DCE6F2"/>
        <path d="M236,210 L236,96 A54,54 0 0,1 344,96 L344,210 Z" fill="#FDE6D2" stroke="#1E2433" stroke-width="2.2"/>
        <path d="M294,43 A54,54 0 0,1 344,96 L344,210 L306,210 L306,96 A38,38 0 0,0 294,43 Z" fill="#E6B89C"/>
        <path d="M120,210 C106,154 134,126 142,88 L178,88 C186,126 214,154 200,210 Z" fill="#FF6B57" stroke="#1E2433" stroke-width="2.2"/>
        <path d="M164,88 L178,88 C186,126 214,154 200,210 L168,210 C180,164 172,126 164,88 Z" fill="#C93B3B"/>
        <ellipse cx="142" cy="142" rx="6" ry="18" fill="#FFFFFF" opacity="0.9"/>
        <path d="M160,88 C176,56 204,42 232,38" fill="none" stroke="#1E2433" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="204" cy="52" rx="14" ry="6" transform="rotate(-24 204 52)" fill="#34D399" stroke="#1E2433" stroke-width="1.8"/>
        <text x="20" y="244" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#1E2433" letter-spacing="1.4">CEL-SHADED ANIME · 2-TONE HARD SHADOW</text>
      </svg>`,

    'specimen-va-tech-isometric-diorama': () => `
      <svg class="specimen-svg" viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微缩立体等距盒景渲染技法样本">
        <rect width="400" height="260" fill="#EEF2F6"/>
        <polygon points="200,74 328,138 200,202 72,138" fill="#F7F4EC" stroke="#CBD5E1" stroke-width="1"/>
        <polygon points="72,138 200,202 200,224 72,160" fill="#CBD5E1"/>
        <polygon points="200,202 328,138 328,160 200,224" fill="#94A3B8"/>
        <polygon points="200,74 72,138 72,72 200,18" fill="#E2E8F0"/>
        <polygon points="200,74 328,138 328,72 200,18" fill="#D5DEE8"/>
        <polygon points="184,142 216,158 184,174 152,158" fill="#FFFFFF"/>
        <polygon points="152,158 184,174 184,188 152,172" fill="#E2E8F0"/>
        <polygon points="184,174 216,158 216,172 184,188" fill="#94A3B8"/>
        <ellipse cx="184" cy="154" rx="16" ry="22" fill="#3B82F6"/>
        <ellipse cx="178" cy="146" rx="5" ry="9" fill="#93C5FD" opacity="0.75"/>
        <path d="M236,112 L236,78 Q256,64 276,88 L276,132 Z" fill="#F59E0B"/>
        <text x="20" y="246" font-family="ui-monospace, Menlo, monospace" font-size="8.5" font-weight="700" fill="#334155" letter-spacing="1.4">30° ISOMETRIC DIORAMA · CUTAWAY MINIATURE</text>
      </svg>`,
  };

  api.register(EXT);
})(window);

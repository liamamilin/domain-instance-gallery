/* Information Visualization Gallery — 65 Live Palette-Reactive Vector SVG Specimens (v3.0) */
(function () {
  'use strict';

  function svgStage(body, encTag, guides) {
    return `<div class="viz-canvas">
      <span class="viz-enc-tag">${encTag}</span>
      <svg viewBox="0 0 280 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${encTag}">
        ${body}
        ${guides ? `<g class="viz-guide-layer">${guides}</g>` : ''}
      </svg>
    </div>`;
  }

  const RENDERERS = {
    // ==================== 01. COMPARISON & TREND (10) ====================
    'specimen-viz-cmp-grouped-bar': () =>
      svgStage(
        `<line x1="28" y1="130" x2="262" y2="130" stroke="var(--v-axis)" stroke-width="1"/>
         <line x1="28" y1="84" x2="262" y2="84" stroke="var(--v-grid)" stroke-dasharray="2,2"/>
         <line x1="28" y1="38" x2="262" y2="38" stroke="var(--v-grid)" stroke-dasharray="2,2"/>
         <text x="22" y="133" font-size="8" fill="var(--v-muted)" text-anchor="end">0</text>
         <text x="22" y="41" font-size="8" fill="var(--v-muted)" text-anchor="end">100</text>
         <rect x="44" y="66" width="16" height="64" rx="2" fill="var(--v-c1)"/>
         <rect x="63" y="84" width="16" height="46" rx="2" fill="var(--v-c2)"/>
         <rect x="112" y="44" width="16" height="86" rx="2" fill="var(--v-c1)"/>
         <rect x="131" y="62" width="16" height="68" rx="2" fill="var(--v-c2)"/>
         <rect x="180" y="34" width="16" height="96" rx="2" fill="var(--v-c1)"/>
         <rect x="199" y="52" width="16" height="78" rx="2" fill="var(--v-c2)"/>
         <text x="61" y="144" font-size="8.5" fill="var(--v-muted)" text-anchor="middle">Q1</text>
         <text x="129" y="144" font-size="8.5" fill="var(--v-muted)" text-anchor="middle">Q2</text>
         <text x="197" y="144" font-size="8.5" fill="var(--v-muted)" text-anchor="middle">Q3</text>
         <rect x="176" y="12" width="8" height="8" rx="1.5" fill="var(--v-c1)"/><text x="187" y="19" font-size="8" fill="var(--v-ink)">2026</text>
         <rect x="216" y="12" width="8" height="8" rx="1.5" fill="var(--v-c2)"/><text x="227" y="19" font-size="8" fill="var(--v-ink)">2025</text>`,
        'ZERO BASELINE · LENGTH',
        `<line x1="26" y1="130" x2="264" y2="130" stroke="#F59E0B" stroke-width="2" stroke-dasharray="4,2"/>`
      ),

    'specimen-viz-cmp-horizontal-bar': () =>
      svgStage(
        `<line x1="78" y1="20" x2="78" y2="138" stroke="var(--v-axis)" stroke-width="1"/>
         <text x="72" y="37" font-size="8.5" font-weight="700" fill="var(--v-ink)" text-anchor="end">AI Copilot</text>
         <rect x="78" y="26" width="156" height="16" rx="3" fill="var(--v-c1)"/>
         <text x="240" y="37" font-size="8.5" font-weight="700" fill="var(--v-c1)">84.2</text>
         <text x="72" y="65" font-size="8.5" fill="var(--v-muted)" text-anchor="end">Workflow</text>
         <rect x="78" y="54" width="122" height="16" rx="3" fill="var(--v-c6)"/>
         <text x="206" y="65" font-size="8.5" fill="var(--v-muted)">65.8</text>
         <text x="72" y="93" font-size="8.5" fill="var(--v-muted)" text-anchor="end">Analytics</text>
         <rect x="78" y="82" width="96" height="16" rx="3" fill="var(--v-c6)"/>
         <text x="180" y="93" font-size="8.5" fill="var(--v-muted)">51.4</text>
         <text x="72" y="121" font-size="8.5" fill="var(--v-muted)" text-anchor="end">Legacy API</text>
         <rect x="78" y="110" width="54" height="16" rx="3" fill="var(--v-c6)"/>
         <text x="138" y="121" font-size="8.5" fill="var(--v-muted)">29.0</text>`,
        'DESCENDING · FOCUS HUE',
        `<rect x="76" y="24" width="160" height="20" rx="4" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-cmp-stacked-bar': () =>
      svgStage(
        `<line x1="28" y1="130" x2="256" y2="130" stroke="var(--v-axis)"/>
         <rect x="52" y="82" width="32" height="48" fill="var(--v-c1)"/>
         <rect x="52" y="54" width="32" height="28" fill="var(--v-c2)"/>
         <rect x="52" y="38" width="32" height="16" rx="2" fill="var(--v-c3)"/>
         <rect x="116" y="70" width="32" height="60" fill="var(--v-c1)"/>
         <rect x="116" y="42" width="32" height="28" fill="var(--v-c2)"/>
         <rect x="116" y="26" width="32" height="16" rx="2" fill="var(--v-c3)"/>
         <rect x="180" y="56" width="32" height="74" fill="var(--v-c1)"/>
         <rect x="180" y="32" width="32" height="24" fill="var(--v-c2)"/>
         <rect x="180" y="18" width="32" height="14" rx="2" fill="var(--v-c3)"/>
         <text x="68" y="144" font-size="8.5" fill="var(--v-muted)" text-anchor="middle">2024</text>
         <text x="132" y="144" font-size="8.5" fill="var(--v-muted)" text-anchor="middle">2025</text>
         <text x="196" y="144" font-size="8.5" fill="var(--v-muted)" text-anchor="middle">2026</text>
         <text x="68" y="32" font-size="8" font-weight="700" fill="var(--v-ink)" text-anchor="middle">92</text>
         <text x="132" y="20" font-size="8" font-weight="700" fill="var(--v-ink)" text-anchor="middle">104</text>
         <text x="196" y="13" font-size="8" font-weight="700" fill="var(--v-ink)" text-anchor="middle">112</text>`,
        'BASE ANCHOR + TOTALS',
        `<rect x="48" y="56" width="168" height="75" fill="none" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-cmp-lollipop': () =>
      svgStage(
        `<line x1="68" y1="20" x2="68" y2="140" stroke="var(--v-axis)"/>
         <line x1="158" y1="20" x2="158" y2="140" stroke="var(--v-grid)" stroke-dasharray="3,2"/>
         <text x="158" y="15" font-size="7.5" fill="var(--v-muted)" text-anchor="middle">Avg</text>
         ${[
           ['Tokyo', 236, 'var(--v-c1)'],
           ['Zurich', 214, 'var(--v-c1)'],
           ['NYC', 192, 'var(--v-c2)'],
           ['London', 166, 'var(--v-c2)'],
           ['Berlin', 132, 'var(--v-muted)'],
           ['Austin', 110, 'var(--v-muted)'],
         ]
           .map(
             ([lbl, x, col], i) => `
           <text x="62" y="${33 + i * 20}" font-size="8" fill="var(--v-ink)" text-anchor="end">${lbl}</text>
           <line x1="68" y1="${30 + i * 20}" x2="${x}" y2="${30 + i * 20}" stroke="${col}" stroke-width="1.8"/>
           <circle cx="${x}" cy="${30 + i * 20}" r="4.5" fill="${col}"/>
         `
           )
           .join('')}`,
        'HIGH DATA-INK RATIO',
        `<circle cx="236" cy="30" r="8" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="2,2"/>`
      ),

    'specimen-viz-cmp-bullet': () =>
      svgStage(
        `${[
          ['Revenue', 24, 152, 168],
          ['Margin', 68, 134, 122],
          ['NPS', 112, 118, 148],
        ]
          .map(
            ([lbl, y, actual, target]) => `
          <text x="58" y="${y + 15}" font-size="8.5" font-weight="700" fill="var(--v-ink)" text-anchor="end">${lbl}</text>
          <rect x="64" y="${y}" width="186" height="22" rx="3" fill="#E2E8F0"/>
          <rect x="64" y="${y}" width="136" height="22" rx="3" fill="#CBD5E1"/>
          <rect x="64" y="${y}" width="78" height="22" rx="3" fill="#94A3B8" opacity="0.5"/>
          <rect x="64" y="${y + 7}" width="${actual}" height="8" rx="2" fill="var(--v-c1)"/>
          <line x1="${64 + target}" y1="${y + 2}" x2="${64 + target}" y2="${y + 20}" stroke="var(--v-c4)" stroke-width="2.5"/>
        `
          )
          .join('')}`,
        'BANDS + ACTUAL + TARGET',
        `<line x1="232" y1="22" x2="232" y2="50" stroke="#F59E0B" stroke-width="2" stroke-dasharray="2,2"/>`
      ),

    'specimen-viz-cmp-multi-line': () =>
      svgStage(
        `<line x1="28" y1="130" x2="220" y2="130" stroke="var(--v-axis)"/>
         <line x1="28" y1="84" x2="220" y2="84" stroke="var(--v-grid)" stroke-dasharray="2,2"/>
         <line x1="28" y1="38" x2="220" y2="38" stroke="var(--v-grid)" stroke-dasharray="2,2"/>
         <polyline points="32,112 78,96 124,78 170,48 216,28" fill="none" stroke="var(--v-c1)" stroke-width="2.4" stroke-linecap="round"/>
         <polyline points="32,96 78,92 124,84 170,76 216,66" fill="none" stroke="var(--v-c2)" stroke-width="2" stroke-linecap="round"/>
         <polyline points="32,118 78,114 124,110 170,104 216,98" fill="none" stroke="var(--v-c6)" stroke-width="1.6" stroke-linecap="round"/>
         <text x="224" y="31" font-size="8.5" font-weight="700" fill="var(--v-c1)">AI Pro</text>
         <text x="224" y="69" font-size="8.5" fill="var(--v-c2)">Core</text>
         <text x="224" y="101" font-size="8" fill="var(--v-muted)">Peers</text>
         <text x="32" y="144" font-size="8" fill="var(--v-muted)">Jan</text>
         <text x="124" y="144" font-size="8" fill="var(--v-muted)" text-anchor="middle">Jun</text>
         <text x="216" y="144" font-size="8" fill="var(--v-muted)" text-anchor="end">Dec</text>`,
        'DIRECT END LABELS',
        `<rect x="221" y="20" width="44" height="86" rx="4" fill="none" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-cmp-area-stacked': () =>
      svgStage(
        `<line x1="26" y1="130" x2="254" y2="130" stroke="var(--v-axis)"/>
         <polygon points="30,130 30,98 104,90 178,76 250,62 250,130" fill="var(--v-c1)" opacity="0.78"/>
         <polygon points="30,98 104,90 178,76 250,62 250,36 178,52 104,68 30,78" fill="var(--v-c2)" opacity="0.72"/>
         <polygon points="30,78 104,68 178,52 250,36 250,20 178,36 104,54 30,66" fill="var(--v-c3)" opacity="0.65"/>
         <text x="246" y="102" font-size="8" font-weight="700" fill="#FFF" text-anchor="end">Enterprise</text>
         <text x="246" y="54" font-size="8" font-weight="700" fill="#FFF" text-anchor="end">Pro</text>
         <text x="30" y="144" font-size="8" fill="var(--v-muted)">2023</text>
         <text x="140" y="144" font-size="8" fill="var(--v-muted)" text-anchor="middle">2025</text>
         <text x="250" y="144" font-size="8" fill="var(--v-muted)" text-anchor="end">2027</text>`,
        'ADDITIVE CUMULATIVE',
        `<line x1="30" y1="62" x2="250" y2="62" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-cmp-slope': () =>
      svgStage(
        `<line x1="84" y1="24" x2="84" y2="138" stroke="var(--v-grid)" stroke-width="1.5"/>
         <line x1="196" y1="24" x2="196" y2="138" stroke="var(--v-grid)" stroke-width="1.5"/>
         <text x="84" y="16" font-size="8.5" font-weight="700" fill="var(--v-muted)" text-anchor="middle">2023</text>
         <text x="196" y="16" font-size="8.5" font-weight="700" fill="var(--v-ink)" text-anchor="middle">2026</text>
         <line x1="84" y1="96" x2="196" y2="34" stroke="var(--v-c1)" stroke-width="2.5"/>
         <circle cx="84" cy="96" r="3.5" fill="var(--v-c1)"/><circle cx="196" cy="34" r="3.5" fill="var(--v-c1)"/>
         <text x="76" y="99" font-size="8" font-weight="700" fill="var(--v-c1)" text-anchor="end">AI 18%</text>
         <text x="204" y="37" font-size="8" font-weight="700" fill="var(--v-c1)">64% AI</text>
         <line x1="84" y1="48" x2="196" y2="76" stroke="var(--v-c4)" stroke-width="2"/>
         <circle cx="84" cy="48" r="3" fill="var(--v-c4)"/><circle cx="196" cy="76" r="3" fill="var(--v-c4)"/>
         <text x="76" y="51" font-size="8" fill="var(--v-c4)" text-anchor="end">Web 48%</text>
         <text x="204" y="79" font-size="8" fill="var(--v-c4)">32%</text>
         <line x1="84" y1="118" x2="196" y2="112" stroke="var(--v-c6)" stroke-width="1.6"/>
         <text x="76" y="121" font-size="8" fill="var(--v-muted)" text-anchor="end">Other</text>`,
        '2-POINT RANK SHIFT',
        `<circle cx="132" cy="60" r="10" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="2,2"/>`
      ),

    'specimen-viz-cmp-waterfall': () =>
      svgStage(
        `<line x1="22" y1="130" x2="258" y2="130" stroke="var(--v-axis)"/>
         <rect x="34" y="62" width="30" height="68" rx="2" fill="var(--v-ink)"/>
         <line x1="64" y1="62" x2="80" y2="62" stroke="var(--v-muted)" stroke-dasharray="2,2"/>
         <rect x="80" y="34" width="30" height="28" rx="2" fill="var(--v-c2)"/>
         <line x1="110" y1="34" x2="126" y2="34" stroke="var(--v-muted)" stroke-dasharray="2,2"/>
         <rect x="126" y="20" width="30" height="14" rx="2" fill="var(--v-c2)"/>
         <line x1="156" y1="20" x2="172" y2="20" stroke="var(--v-muted)" stroke-dasharray="2,2"/>
         <rect x="172" y="20" width="30" height="24" rx="2" fill="var(--v-c4)"/>
         <line x1="202" y1="44" x2="218" y2="44" stroke="var(--v-muted)" stroke-dasharray="2,2"/>
         <rect x="218" y="44" width="30" height="86" rx="2" fill="var(--v-c1)"/>
         <text x="49" y="143" font-size="7.5" fill="var(--v-muted)" text-anchor="middle">Start</text>
         <text x="95" y="29" font-size="8" font-weight="700" fill="var(--v-c2)" text-anchor="middle">+28</text>
         <text x="141" y="15" font-size="8" font-weight="700" fill="var(--v-c2)" text-anchor="middle">+14</text>
         <text x="187" y="55" font-size="8" font-weight="700" fill="var(--v-c4)" text-anchor="middle">-24</text>
         <text x="233" y="143" font-size="7.5" font-weight="700" fill="var(--v-c1)" text-anchor="middle">End</text>`,
        'FLOATING BRIDGE Δ',
        `<line x1="64" y1="62" x2="80" y2="62" stroke="#F59E0B" stroke-width="2"/><line x1="202" y1="44" x2="218" y2="44" stroke="#F59E0B" stroke-width="2"/>`
      ),

    'specimen-viz-cmp-small-multiples': () =>
      svgStage(
        `${[
          ['North', '8,46 28,38 48,26 68,18', 16, 16],
          ['South', '8,42 28,40 48,36 68,32', 102, 16],
          ['East', '8,48 28,32 48,22 68,14', 188, 16],
          ['West', '8,30 28,36 48,42 68,38', 16, 84],
          ['EU', '8,44 28,38 48,30 68,24', 102, 84],
          ['APAC', '8,50 28,36 48,20 68,12', 188, 84],
        ]
          .map(
            ([t, pts, x, y]) => `
          <g transform="translate(${x},${y})">
            <rect width="76" height="58" rx="4" fill="var(--v-surface)" stroke="var(--v-grid)"/>
            <text x="6" y="11" font-size="7.5" font-weight="700" fill="var(--v-ink)">${t}</text>
            <polyline points="8,44 28,36 48,30 68,24" fill="none" stroke="var(--v-c6)" stroke-width="1"/>
            <polyline points="${pts}" fill="none" stroke="var(--v-c1)" stroke-width="2"/>
          </g>
        `
          )
          .join('')}`,
        'LOCKED SAME Y-SCALE',
        `<rect x="14" y="14" width="252" height="130" rx="5" fill="none" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="4,2"/>`
      ),

    // ==================== 02. DISTRIBUTION & CORRELATION (10) ====================
    'specimen-viz-dist-histogram': () =>
      svgStage(
        `<line x1="24" y1="130" x2="256" y2="130" stroke="var(--v-axis)"/>
         ${[14, 34, 68, 94, 82, 54, 32, 18, 10, 6]
           .map(
             (h, i) => `<rect x="${32 + i * 21}" y="${130 - h}" width="20" height="${h}" fill="var(--v-c1)" opacity="0.82"/>`
           )
           .join('')}
         <line x1="116" y1="22" x2="116" y2="130" stroke="var(--v-c4)" stroke-width="1.8" stroke-dasharray="3,2"/>
         <text x="120" y="30" font-size="8" font-weight="700" fill="var(--v-c4)">Median</text>
         <text x="32" y="144" font-size="8" fill="var(--v-muted)">0ms</text>
         <text x="240" y="144" font-size="8" fill="var(--v-muted)" text-anchor="end">500ms</text>`,
        'TOUCHING CONTINUOUS BINS',
        `<line x1="116" y1="20" x2="116" y2="132" stroke="#F59E0B" stroke-width="2"/>`
      ),

    'specimen-viz-dist-boxplot': () =>
      svgStage(
        `<line x1="26" y1="134" x2="256" y2="134" stroke="var(--v-axis)"/>
         ${[
           ['A', 68, 36, 56, 74, 98, 118, [22]],
           ['B', 140, 26, 44, 64, 88, 112, []],
           ['C', 212, 48, 68, 86, 106, 124, [26, 34]],
         ]
           .map(
             ([lbl, x, min, q3, med, q1, max, outs]) => `
           <line x1="${x}" y1="${min}" x2="${x}" y2="${max}" stroke="var(--v-ink)" stroke-width="1.4"/>
           <line x1="${x - 10}" y1="${min}" x2="${x + 10}" y2="${min}" stroke="var(--v-ink)" stroke-width="1.4"/>
           <line x1="${x - 10}" y1="${max}" x2="${x + 10}" y2="${max}" stroke="var(--v-ink)" stroke-width="1.4"/>
           <rect x="${x - 16}" y="${q3}" width="32" height="${q1 - q3}" rx="2" fill="var(--v-c1)" opacity="0.25" stroke="var(--v-c1)" stroke-width="1.6"/>
           <line x1="${x - 16}" y1="${med}" x2="${x + 16}" y2="${med}" stroke="var(--v-c1)" stroke-width="2.6"/>
           ${outs.map((oy) => `<circle cx="${x}" cy="${oy}" r="3" fill="var(--v-c4)"/>`).join('')}
           <text x="${x}" y="147" font-size="8.5" fill="var(--v-muted)" text-anchor="middle">Group ${lbl}</text>
         `
           )
           .join('')}`,
        'IQR + MEDIAN + OUTLIERS',
        `<circle cx="68" cy="22" r="7" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="2,2"/>`
      ),

    'specimen-viz-dist-violin': () =>
      svgStage(
        `<line x1="26" y1="134" x2="256" y2="134" stroke="var(--v-axis)"/>
         <path d="M74,24 C86,36 96,46 84,64 C98,84 94,104 74,122 C54,104 50,84 64,64 C52,46 62,36 74,24 Z" fill="var(--v-c1)" opacity="0.32" stroke="var(--v-c1)" stroke-width="1.5"/>
         <rect x="71" y="54" width="6" height="44" rx="2" fill="var(--v-ink)"/><circle cx="74" cy="76" r="2.2" fill="#FFF"/>
         <path d="M150,28 C172,48 176,78 164,102 C158,112 154,118 150,122 C146,118 142,112 136,102 C124,78 128,48 150,28 Z" fill="var(--v-c2)" opacity="0.32" stroke="var(--v-c2)" stroke-width="1.5"/>
         <rect x="147" y="56" width="6" height="40" rx="2" fill="var(--v-ink)"/><circle cx="150" cy="72" r="2.2" fill="#FFF"/>
         <path d="M220,38 C236,52 242,74 234,98 C228,112 224,118 220,124 C216,118 212,112 206,98 C198,74 204,52 220,38 Z" fill="var(--v-c5)" opacity="0.32" stroke="var(--v-c5)" stroke-width="1.5"/>
         <rect x="217" y="64" width="6" height="36" rx="2" fill="var(--v-ink)"/><circle cx="220" cy="82" r="2.2" fill="#FFF"/>
         <text x="74" y="147" font-size="8" fill="var(--v-muted)" text-anchor="middle">Bimodal</text>
         <text x="150" y="147" font-size="8" fill="var(--v-muted)" text-anchor="middle">Normal</text>
         <text x="220" y="147" font-size="8" fill="var(--v-muted)" text-anchor="middle">Skewed</text>`,
        'MIRRORED KDE + BIMODAL',
        `<rect x="48" y="22" width="52" height="104" rx="5" fill="none" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-dist-ridgeline': () =>
      svgStage(
        `${[
          ['Oct', 42, 'M44,54 Q88,16 124,42 T248,54 Z', 'var(--v-c5)'],
          ['Nov', 68, 'M44,80 Q112,38 152,66 T248,80 Z', 'var(--v-c1)'],
          ['Dec', 94, 'M44,106 Q136,58 176,90 T248,106 Z', 'var(--v-c2)'],
          ['Jan', 120, 'M44,132 Q162,82 204,116 T248,132 Z', 'var(--v-c3)'],
        ]
          .map(
            ([lbl, y, d, col]) => `
          <text x="36" y="${y + 10}" font-size="8" fill="var(--v-muted)" text-anchor="end">${lbl}</text>
          <path d="${d}" fill="${col}" opacity="0.65" stroke="#FFF" stroke-width="1.6"/>
        `
          )
          .join('')}`,
        'OVERLAPPING PEAK DRIFT',
        `<line x1="94" y1="30" x2="178" y2="104" stroke="#F59E0B" stroke-width="1.8" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-dist-dot-strip': () =>
      svgStage(
        `<line x1="28" y1="132" x2="256" y2="132" stroke="var(--v-axis)"/>
         ${[
           [72, [42, 54, 58, 62, 66, 70, 74, 82, 96], 66, 'var(--v-c1)'],
           [146, [34, 48, 52, 56, 60, 64, 72, 78, 88], 58, 'var(--v-c2)'],
           [216, [58, 72, 78, 82, 86, 92, 98, 108, 114], 84, 'var(--v-c5)'],
         ]
           .map(([cx, ys, med, col], gi) => {
             const dots = ys
               .map((y, idx) => `<circle cx="${cx + ((idx % 3) - 1) * 7}" cy="${y}" r="3.4" fill="${col}" opacity="0.82"/>`)
               .join('');
             return `${dots}<line x1="${cx - 18}" y1="${med}" x2="${cx + 18}" y2="${med}" stroke="var(--v-ink)" stroke-width="2.2"/><text x="${cx}" y="146" font-size="8" fill="var(--v-muted)" text-anchor="middle">Cohort ${gi + 1}</text>`;
           })
           .join('')}`,
        'RAW INDIVIDUAL POINTS',
        `<line x1="54" y1="66" x2="90" y2="66" stroke="#F59E0B" stroke-width="2.5"/>`
      ),

    'specimen-viz-dist-scatter-quadrant': () =>
      svgStage(
        `<rect x="142" y="16" width="114" height="60" fill="var(--v-c1)" opacity="0.08"/>
         <line x1="30" y1="134" x2="256" y2="134" stroke="var(--v-axis)"/>
         <line x1="30" y1="16" x2="30" y2="134" stroke="var(--v-axis)"/>
         <line x1="142" y1="16" x2="142" y2="134" stroke="var(--v-muted)" stroke-dasharray="3,2"/>
         <line x1="30" y1="76" x2="256" y2="76" stroke="var(--v-muted)" stroke-dasharray="3,2"/>
         <line x1="42" y1="122" x2="242" y2="28" stroke="var(--v-c1)" stroke-width="1.3" stroke-dasharray="4,2" opacity="0.6"/>
         ${[
           [54, 112], [72, 104], [88, 92], [108, 98], [122, 82], [156, 66], [174, 54], [192, 48], [218, 34], [234, 28], [164, 96], [96, 58],
         ]
           .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4" fill="${x > 142 && y < 76 ? 'var(--v-c1)' : 'var(--v-muted)'}" opacity="0.82"/>`)
           .join('')}
         <text x="250" y="28" font-size="7.5" font-weight="700" fill="var(--v-c1)" text-anchor="end">Optimal Zone</text>`,
        '2D POSITION + QUADRANT',
        `<rect x="142" y="16" width="114" height="60" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-dist-bubble': () =>
      svgStage(
        `<line x1="28" y1="134" x2="256" y2="134" stroke="var(--v-axis)"/>
         <line x1="28" y1="18" x2="28" y2="134" stroke="var(--v-axis)"/>
         <circle cx="78" cy="96" r="14" fill="var(--v-c2)" opacity="0.72" stroke="#FFF" stroke-width="1.4"/>
         <circle cx="132" cy="78" r="24" fill="var(--v-c1)" opacity="0.72" stroke="#FFF" stroke-width="1.4"/>
         <circle cx="196" cy="48" r="19" fill="var(--v-c3)" opacity="0.78" stroke="#FFF" stroke-width="1.4"/>
         <circle cx="164" cy="108" r="9" fill="var(--v-c5)" opacity="0.78" stroke="#FFF" stroke-width="1.4"/>
         <circle cx="226" cy="84" r="11" fill="var(--v-c4)" opacity="0.72" stroke="#FFF" stroke-width="1.4"/>
         <text x="132" y="81" font-size="8" font-weight="700" fill="#FFF" text-anchor="middle">Core</text>
         <text x="196" y="51" font-size="8" font-weight="700" fill="#FFF" text-anchor="middle">AI</text>`,
        '4D: X · Y · AREA(√r) · HUE',
        `<circle cx="132" cy="78" r="26" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-dist-heatmap': () =>
      svgStage(
        `${[
          [1.0, 0.72, 0.45, 0.22],
          [0.72, 1.0, 0.64, 0.35],
          [0.45, 0.64, 1.0, 0.81],
          [0.22, 0.35, 0.81, 1.0],
        ]
          .map((row, r) =>
            row
              .map((v, c) => {
                const x = 56 + c * 46;
                const y = 20 + r * 28;
                return `<rect x="${x}" y="${y}" width="43" height="25" rx="3" fill="var(--v-c1)" opacity="${(0.15 + v * 0.85).toFixed(2)}"/>
                  <text x="${x + 21.5}" y="${y + 15.5}" font-size="8.5" font-weight="700" fill="${v > 0.6 ? '#FFF' : 'var(--v-ink)'}" text-anchor="middle">${v.toFixed(2)}</text>`;
              })
              .join('')
          )
          .join('')}
         <text x="48" y="36" font-size="8" fill="var(--v-muted)" text-anchor="end">M1</text>
         <text x="48" y="64" font-size="8" fill="var(--v-muted)" text-anchor="end">M2</text>
         <text x="48" y="92" font-size="8" fill="var(--v-muted)" text-anchor="end">M3</text>
         <text x="48" y="120" font-size="8" fill="var(--v-muted)" text-anchor="end">M4</text>`,
        'UNIFORM RAMP + CELL VALS',
        `<rect x="148" y="76" width="89" height="53" rx="4" fill="none" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-dist-radar': () =>
      svgStage(
        `<g transform="translate(140,80)">
          ${[56, 38, 20]
            .map(
              (r) =>
                `<polygon points="0,${-r} ${(r * 0.866).toFixed(1)},${(-r * 0.5).toFixed(1)} ${(r * 0.866).toFixed(1)},${(r * 0.5).toFixed(1)} 0,${r} ${(-r * 0.866).toFixed(1)},${(r * 0.5).toFixed(1)} ${(-r * 0.866).toFixed(1)},${(-r * 0.5).toFixed(1)}" fill="none" stroke="var(--v-grid)" stroke-width="1"/>`
            )
            .join('')}
          <polygon points="0,-50 42,-20 34,26 0,38 -36,18 -40,-24" fill="var(--v-c1)" opacity="0.22" stroke="var(--v-c1)" stroke-width="2"/>
          <polygon points="0,-32 28,-18 46,24 0,48 -24,14 -28,-16" fill="var(--v-c2)" opacity="0.18" stroke="var(--v-c2)" stroke-width="1.8" stroke-dasharray="3,2"/>
          <text x="0" y="-62" font-size="7.5" font-weight="700" fill="var(--v-ink)" text-anchor="middle">Reasoning</text>
          <text x="58" y="-26" font-size="7.5" fill="var(--v-muted)">Code</text>
          <text x="58" y="34" font-size="7.5" fill="var(--v-muted)">Speed</text>
          <text x="0" y="68" font-size="7.5" fill="var(--v-muted)" text-anchor="middle">Cost</text>
          <text x="-58" y="34" font-size="7.5" fill="var(--v-muted)" text-anchor="end">Safety</text>
          <text x="-58" y="-26" font-size="7.5" fill="var(--v-muted)" text-anchor="end">Context</text>
        </g>`,
        '5–7 AXES · ≤3 PROFILES',
        `<circle cx="140" cy="80" r="58" fill="none" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-dist-parallel-coords': () =>
      svgStage(
        `${[36, 104, 172, 240]
          .map(
            (x, i) => `<line x1="${x}" y1="24" x2="${x}" y2="132" stroke="var(--v-axis)" stroke-width="1.4"/>
            <text x="${x}" y="145" font-size="8" fill="var(--v-muted)" text-anchor="middle">${['Speed', 'Cost', 'Memory', 'Score'][i]}</text>`
          )
          .join('')}
         <polyline points="36,108 104,92 172,110 240,98" fill="none" stroke="var(--v-c6)" stroke-width="1.4"/>
         <polyline points="36,88 104,114 172,78 240,84" fill="none" stroke="var(--v-c6)" stroke-width="1.4"/>
         <polyline points="36,42 104,54 172,44 240,32" fill="none" stroke="var(--v-c1)" stroke-width="2.2"/>
         <polyline points="36,54 104,64 172,52 240,40" fill="none" stroke="var(--v-c1)" stroke-width="1.8" opacity="0.7"/>
         <polyline points="36,36 104,112 172,38 240,46" fill="none" stroke="var(--v-c3)" stroke-width="1.8"/>`,
        'MULTI-SCALE AXES',
        `<rect x="30" y="28" width="216" height="40" rx="4" fill="none" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="3,2"/>`
      ),

    // ==================== 03. HIERARCHY, COMPOSITION & FLOW (10) ====================
    'specimen-viz-hier-donut': () =>
      svgStage(
        `<g transform="translate(110,79)">
          <circle r="48" fill="none" stroke="var(--v-c1)" stroke-width="18" stroke-dasharray="136 302" transform="rotate(-90)"/>
          <circle r="48" fill="none" stroke="var(--v-c2)" stroke-width="18" stroke-dasharray="84 302" stroke-dashoffset="-138" transform="rotate(-90)"/>
          <circle r="48" fill="none" stroke="var(--v-c3)" stroke-width="18" stroke-dasharray="52 302" stroke-dashoffset="-224" transform="rotate(-90)"/>
          <circle r="48" fill="none" stroke="var(--v-c6)" stroke-width="18" stroke-dasharray="24 302" stroke-dashoffset="-278" transform="rotate(-90)"/>
          <text y="-2" font-size="13" font-weight="800" fill="var(--v-ink)" text-anchor="middle">$12.8M</text>
          <text y="12" font-size="7.5" fill="var(--v-muted)" text-anchor="middle">TOTAL ARR</text>
        </g>
         <g transform="translate(184,48)" font-size="8.5" fill="var(--v-ink)">
           <rect width="8" height="8" rx="2" fill="var(--v-c1)"/><text x="12" y="7">Cloud 45%</text>
           <rect y="18" width="8" height="8" rx="2" fill="var(--v-c2)"/><text x="12" y="25">API 28%</text>
           <rect y="36" width="8" height="8" rx="2" fill="var(--v-c3)"/><text x="12" y="43">Seats 18%</text>
           <rect y="54" width="8" height="8" rx="2" fill="var(--v-c6)"/><text x="12" y="61">Other 9%</text>
         </g>`,
        '≤5 SLICES + CENTER KPI',
        `<circle cx="110" cy="79" r="34" fill="none" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-hier-treemap': () =>
      svgStage(
        `<rect x="18" y="16" width="132" height="126" rx="4" fill="var(--v-c1)"/>
         <text x="26" y="34" font-size="10" font-weight="700" fill="#FFF">Cloud Infra</text>
         <text x="26" y="48" font-size="9" fill="#E0F2FE">48% · +18%</text>
         <rect x="154" y="16" width="108" height="72" rx="4" fill="var(--v-c2)"/>
         <text x="162" y="34" font-size="9.5" font-weight="700" fill="#FFF">AI Agents</text>
         <text x="162" y="48" font-size="8.5" fill="#CCFBF1">27%</text>
         <rect x="154" y="92" width="64" height="50" rx="4" fill="var(--v-c3)"/>
         <text x="161" y="110" font-size="8.5" font-weight="700" fill="#FFF">Data 15%</text>
         <rect x="222" y="92" width="40" height="50" rx="4" fill="var(--v-c5)"/>
         <text x="228" y="110" font-size="8" font-weight="700" fill="#FFF">10%</text>`,
        'SQUARIFIED AREA = WEIGHT',
        `<rect x="16" y="14" width="248" height="130" rx="5" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-hier-sunburst': () =>
      svgStage(
        `<g transform="translate(140,79)">
          <circle r="24" fill="none" stroke="var(--v-c1)" stroke-width="16" stroke-dasharray="78 151" transform="rotate(-90)"/>
          <circle r="24" fill="none" stroke="var(--v-c2)" stroke-width="16" stroke-dasharray="45 151" stroke-dashoffset="-80" transform="rotate(-90)"/>
          <circle r="24" fill="none" stroke="var(--v-c3)" stroke-width="16" stroke-dasharray="24 151" stroke-dashoffset="-127" transform="rotate(-90)"/>
          <circle r="44" fill="none" stroke="var(--v-c1)" opacity="0.65" stroke-width="16" stroke-dasharray="72 276" transform="rotate(-90)"/>
          <circle r="44" fill="none" stroke="var(--v-c1)" opacity="0.38" stroke-width="16" stroke-dasharray="68 276" stroke-dashoffset="-74" transform="rotate(-90)"/>
          <circle r="44" fill="none" stroke="var(--v-c2)" opacity="0.6" stroke-width="16" stroke-dasharray="80 276" stroke-dashoffset="-146" transform="rotate(-90)"/>
          <circle r="44" fill="none" stroke="var(--v-c3)" opacity="0.6" stroke-width="16" stroke-dasharray="44 276" stroke-dashoffset="-230" transform="rotate(-90)"/>
          <text y="3" font-size="8" font-weight="700" fill="var(--v-ink)" text-anchor="middle">ROOT</text>
        </g>`,
        'CONCENTRIC LINEAGE RINGS',
        `<circle cx="140" cy="79" r="54" fill="none" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-hier-waffle': () =>
      svgStage(
        `${Array.from({ length: 100 }, (_, i) => {
          const r = Math.floor(i / 10);
          const c = i % 10;
          const col = i < 38 ? 'var(--v-c1)' : i < 62 ? 'var(--v-c2)' : 'var(--v-c6)';
          return `<rect x="${26 + c * 12}" y="${20 + r * 12}" width="9.5" height="9.5" rx="2" fill="${col}"/>`;
        }).join('')}
         <text x="164" y="58" font-size="24" font-weight="800" fill="var(--v-c1)">38%</text>
         <text x="164" y="74" font-size="8.5" fill="var(--v-ink)" font-weight="600">AI-Assisted Tasks</text>
         <text x="164" y="96" font-size="14" font-weight="700" fill="var(--v-c2)">24%</text>
         <text x="164" y="110" font-size="8" fill="var(--v-muted)">Automated Flow</text>`,
        '10×10 = 1% UNIT CELLS',
        `<rect x="24" y="18" width="122" height="122" rx="4" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-hier-marimekko': () =>
      svgStage(
        `<rect x="24" y="28" width="106" height="62" fill="var(--v-c1)" stroke="#FFF" stroke-width="1.5"/>
         <rect x="24" y="90" width="106" height="44" fill="var(--v-c2)" stroke="#FFF" stroke-width="1.5"/>
         <rect x="130" y="28" width="74" height="42" fill="var(--v-c1)" stroke="#FFF" stroke-width="1.5"/>
         <rect x="130" y="70" width="74" height="64" fill="var(--v-c2)" stroke="#FFF" stroke-width="1.5"/>
         <rect x="204" y="28" width="52" height="82" fill="var(--v-c1)" stroke="#FFF" stroke-width="1.5"/>
         <rect x="204" y="110" width="52" height="24" fill="var(--v-c2)" stroke="#FFF" stroke-width="1.5"/>
         <text x="77" y="22" font-size="8" font-weight="700" fill="var(--v-ink)" text-anchor="middle">NA (46%)</text>
         <text x="167" y="22" font-size="8" font-weight="700" fill="var(--v-ink)" text-anchor="middle">EU (32%)</text>
         <text x="230" y="22" font-size="8" font-weight="700" fill="var(--v-ink)" text-anchor="middle">APAC</text>
         <text x="77" y="64" font-size="9" font-weight="700" fill="#FFF" text-anchor="middle">Brand A</text>`,
        'WIDTH=VOL × HEIGHT=%',
        `<line x1="24" y1="142" x2="130" y2="142" stroke="#F59E0B" stroke-width="2.2"/>`
      ),

    'specimen-viz-hier-sankey': () =>
      svgStage(
        `<rect x="24" y="20" width="12" height="68" rx="2" fill="var(--v-c1)"/>
         <rect x="24" y="96" width="12" height="40" rx="2" fill="var(--v-c2)"/>
         <rect x="134" y="24" width="12" height="72" rx="2" fill="var(--v-c1)"/>
         <rect x="134" y="104" width="12" height="32" rx="2" fill="var(--v-c4)"/>
         <rect x="244" y="24" width="12" height="50" rx="2" fill="var(--v-c2)"/>
         <rect x="244" y="82" width="12" height="24" rx="2" fill="var(--v-c3)"/>
         <path d="M36,46 C85,46 85,50 134,50" fill="none" stroke="var(--v-c1)" stroke-width="34" opacity="0.28"/>
         <path d="M36,112 C85,112 85,84 134,84" fill="none" stroke="var(--v-c2)" stroke-width="24" opacity="0.28"/>
         <path d="M36,128 C85,128 85,120 134,120" fill="none" stroke="var(--v-c4)" stroke-width="14" opacity="0.25"/>
         <path d="M146,49 C195,49 195,49 244,49" fill="none" stroke="var(--v-c2)" stroke-width="46" opacity="0.32"/>
         <path d="M146,84 C195,84 195,94 244,94" fill="none" stroke="var(--v-c3)" stroke-width="22" opacity="0.32"/>
         <text x="140" y="16" font-size="8" font-weight="700" fill="var(--v-ink)" text-anchor="middle">Gross Rev</text>
         <text x="250" y="16" font-size="8" font-weight="700" fill="var(--v-c2)" text-anchor="middle">Net</text>`,
        'CONSERVED RIBBON WIDTH',
        `<rect x="132" y="22" width="16" height="76" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="2,2"/>`
      ),

    'specimen-viz-hier-funnel': () =>
      svgStage(
        `${[
          ['Visit', 196, '100%', 'var(--v-c1)'],
          ['Signup', 132, '67%', 'var(--v-c1)'],
          ['Active', 78, '39%', 'var(--v-c2)'],
          ['Paid', 38, '19%', 'var(--v-c3)'],
        ]
          .map(
            ([lbl, w, pct, col], i) => `
          <rect x="${118 - w / 2}" y="${20 + i * 31}" width="${w}" height="22" rx="4" fill="${col}" opacity="${(0.95 - i * 0.1).toFixed(2)}"/>
          <text x="118" y="${34 + i * 31}" font-size="8.5" font-weight="700" fill="#FFF" text-anchor="middle">${lbl}</text>
          <text x="234" y="${34 + i * 31}" font-size="8.5" font-weight="700" fill="var(--v-ink)">${pct}</text>
        `
          )
          .join('')}`,
        'LINEAR DROP-OFF STAGES',
        `<rect x="76" y="80" width="184" height="26" rx="4" fill="none" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-hier-chord': () =>
      svgStage(
        `<g transform="translate(140,79)">
          <circle r="54" fill="none" stroke="var(--v-c1)" stroke-width="9" stroke-dasharray="78 340" transform="rotate(-100)"/>
          <circle r="54" fill="none" stroke="var(--v-c2)" stroke-width="9" stroke-dasharray="72 340" stroke-dashoffset="-86" transform="rotate(-100)"/>
          <circle r="54" fill="none" stroke="var(--v-c3)" stroke-width="9" stroke-dasharray="68 340" stroke-dashoffset="-166" transform="rotate(-100)"/>
          <circle r="54" fill="none" stroke="var(--v-c5)" stroke-width="9" stroke-dasharray="74 340" stroke-dashoffset="-244" transform="rotate(-100)"/>
          <path d="M-24,-42 Q0,0 44,-14" fill="none" stroke="var(--v-c1)" stroke-width="12" opacity="0.32"/>
          <path d="M26,-40 Q0,8 28,40" fill="none" stroke="var(--v-c2)" stroke-width="10" opacity="0.32"/>
          <path d="M-46,16 Q0,0 40,26" fill="none" stroke="var(--v-c5)" stroke-width="9" opacity="0.3"/>
          <path d="M-42,-18 Q0,4 -16,46" fill="none" stroke="var(--v-c3)" stroke-width="7" opacity="0.3"/>
        </g>`,
        'BILATERAL CIRCULAR FLOW',
        `<circle cx="140" cy="79" r="60" fill="none" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-hier-alluvial': () =>
      svgStage(
        `<rect x="34" y="22" width="14" height="54" rx="2" fill="var(--v-c1)"/>
         <rect x="34" y="82" width="14" height="54" rx="2" fill="var(--v-c6)"/>
         <rect x="133" y="22" width="14" height="72" rx="2" fill="var(--v-c1)"/>
         <rect x="133" y="100" width="14" height="36" rx="2" fill="var(--v-c6)"/>
         <rect x="232" y="22" width="14" height="84" rx="2" fill="var(--v-c2)"/>
         <rect x="232" y="112" width="14" height="24" rx="2" fill="var(--v-c6)"/>
         <path d="M48,48 C90,48 90,48 133,48" fill="none" stroke="var(--v-c1)" stroke-width="46" opacity="0.26"/>
         <path d="M48,96 C90,96 90,82 133,82" fill="none" stroke="var(--v-c2)" stroke-width="20" opacity="0.35"/>
         <path d="M147,58 C190,58 190,62 232,62" fill="none" stroke="var(--v-c2)" stroke-width="64" opacity="0.28"/>
         <text x="41" y="15" font-size="8" fill="var(--v-muted)" text-anchor="middle">Q1</text>
         <text x="140" y="15" font-size="8" fill="var(--v-muted)" text-anchor="middle">Q2</text>
         <text x="239" y="15" font-size="8" font-weight="700" fill="var(--v-c2)" text-anchor="middle">Q3</text>`,
        'COHORT STATE MIGRATION',
        `<path d="M48,96 C90,96 90,82 133,82" fill="none" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-hier-icicle': () =>
      svgStage(
        `<rect x="20" y="110" width="240" height="24" rx="2" fill="var(--v-c1)" stroke="#FFF"/>
         <text x="140" y="125" font-size="8.5" font-weight="700" fill="#FFF" text-anchor="middle">main() · 100%</text>
         <rect x="20" y="84" width="152" height="24" rx="2" fill="var(--v-c2)" stroke="#FFF"/>
         <text x="96" y="99" font-size="8" font-weight="700" fill="#FFF" text-anchor="middle">llm_infer() · 63%</text>
         <rect x="172" y="84" width="88" height="24" rx="2" fill="var(--v-c5)" stroke="#FFF"/>
         <text x="216" y="99" font-size="8" fill="#FFF" text-anchor="middle">render() · 37%</text>
         <rect x="20" y="58" width="96" height="24" rx="2" fill="var(--v-c3)" stroke="#FFF"/>
         <text x="68" y="73" font-size="7.5" font-weight="700" fill="#FFF" text-anchor="middle">attention()</text>
         <rect x="116" y="58" width="56" height="24" rx="2" fill="var(--v-c4)" stroke="#FFF"/>
         <text x="144" y="73" font-size="7.5" fill="#FFF" text-anchor="middle">decode</text>
         <rect x="20" y="32" width="64" height="24" rx="2" fill="var(--v-c4)" stroke="#FFF"/>`,
        'STACK DEPTH × SPAN %',
        `<rect x="20" y="30" width="96" height="54" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>`
      ),

    // ==================== 04. NETWORK & KNOWLEDGE GRAPHS (10) ====================
    'specimen-viz-net-force-graph': () =>
      svgStage(
        `<g stroke="var(--v-axis)" stroke-width="1.2" opacity="0.65">
          <line x1="88" y1="74" x2="48" y2="48"/><line x1="88" y1="74" x2="54" y2="108"/><line x1="88" y1="74" x2="112" y2="42"/>
          <line x1="88" y1="74" x2="188" y2="82"/><line x1="188" y1="82" x2="228" y2="46"/><line x1="188" y1="82" x2="234" y2="108"/>
          <line x1="188" y1="82" x2="156" y2="122"/><line x1="112" y1="42" x2="162" y2="34"/>
        </g>
         <circle cx="88" cy="74" r="14" fill="var(--v-c1)" stroke="#FFF" stroke-width="2"/>
         <circle cx="48" cy="48" r="6" fill="var(--v-c1)"/><circle cx="54" cy="108" r="7" fill="var(--v-c1)"/><circle cx="112" cy="42" r="6" fill="var(--v-c1)"/>
         <circle cx="188" cy="82" r="13" fill="var(--v-c2)" stroke="#FFF" stroke-width="2"/>
         <circle cx="228" cy="46" r="7" fill="var(--v-c2)"/><circle cx="234" cy="108" r="6" fill="var(--v-c2)"/><circle cx="156" cy="122" r="6" fill="var(--v-c2)"/>
         <circle cx="162" cy="34" r="6" fill="var(--v-c3)"/>`,
        'CLUSTERS + HUB CENTRALITY',
        `<circle cx="88" cy="74" r="19" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-net-knowledge-graph': () =>
      svgStage(
        `<line x1="68" y1="79" x2="188" y2="44" stroke="var(--v-axis)" stroke-width="1.5"/>
         <line x1="68" y1="79" x2="188" y2="116" stroke="var(--v-axis)" stroke-width="1.5"/>
         <line x1="196" y1="48" x2="196" y2="110" stroke="var(--v-axis)" stroke-width="1.5" stroke-dasharray="3,2"/>
         <rect x="104" y="49" width="44" height="14" rx="7" fill="var(--v-surface)" stroke="var(--v-grid)"/>
         <text x="126" y="59" font-size="7" font-weight="700" fill="var(--v-ink)" text-anchor="middle">enables</text>
         <rect x="104" y="95" width="44" height="14" rx="7" fill="var(--v-surface)" stroke="var(--v-grid)"/>
         <text x="126" y="105" font-size="7" font-weight="700" fill="var(--v-ink)" text-anchor="middle">grounds</text>
         <rect x="20" y="65" width="66" height="28" rx="14" fill="var(--v-c1)"/>
         <text x="53" y="82" font-size="8.5" font-weight="700" fill="#FFF" text-anchor="middle">GraphRAG</text>
         <rect x="166" y="28" width="84" height="26" rx="6" fill="var(--v-c2)"/>
         <text x="208" y="44" font-size="8.5" font-weight="700" fill="#FFF" text-anchor="middle">Reasoning</text>
         <rect x="166" y="106" width="84" height="26" rx="6" fill="var(--v-c5)"/>
         <text x="208" y="122" font-size="8.5" font-weight="700" fill="#FFF" text-anchor="middle">Citations</text>`,
        'TYPED ENTITY + PREDICATE',
        `<rect x="102" y="47" width="48" height="18" rx="9" fill="none" stroke="#F59E0B" stroke-width="1.4"/>`
      ),

    'specimen-viz-net-mindmap': () =>
      svgStage(
        `<path d="M108,79 C84,79 84,42 54,42" fill="none" stroke="var(--v-c2)" stroke-width="2.2"/>
         <path d="M108,79 C84,79 84,116 54,116" fill="none" stroke="var(--v-c3)" stroke-width="2.2"/>
         <path d="M172,79 C196,79 196,42 226,42" fill="none" stroke="var(--v-c1)" stroke-width="2.2"/>
         <path d="M172,79 C196,79 196,116 226,116" fill="none" stroke="var(--v-c5)" stroke-width="2.2"/>
         <rect x="104" y="64" width="72" height="30" rx="15" fill="var(--v-ink)"/>
         <text x="140" y="82" font-size="8.5" font-weight="700" fill="#FFF" text-anchor="middle">Core Idea</text>
         <text x="48" y="45" font-size="8" font-weight="700" fill="var(--v-c2)" text-anchor="end">Users</text>
         <text x="48" y="119" font-size="8" font-weight="700" fill="var(--v-c3)" text-anchor="end">Risks</text>
         <text x="232" y="45" font-size="8" font-weight="700" fill="var(--v-c1)">Vision</text>
         <text x="232" y="119" font-size="8" font-weight="700" fill="var(--v-c5)">Specs</text>`,
        'RADIAL KEYWORD BRANCHES',
        `<rect x="102" y="62" width="76" height="34" rx="17" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-net-org-tree': () =>
      svgStage(
        `<path d="M140,42 V60 M68,60 H212 M68,60 V76 M140,60 V76 M212,60 V76 M68,100 V116 M42,116 H94 M42,116 V124 M94,116 V124" fill="none" stroke="var(--v-axis)" stroke-width="1.5"/>
         <rect x="106" y="18" width="68" height="24" rx="5" fill="var(--v-c1)"/>
         <text x="140" y="33" font-size="8.5" font-weight="700" fill="#FFF" text-anchor="middle">VP Product</text>
         <rect x="38" y="76" width="60" height="24" rx="5" fill="var(--v-surface)" stroke="var(--v-c1)" stroke-width="1.4"/>
         <text x="68" y="91" font-size="8" font-weight="700" fill="var(--v-ink)" text-anchor="middle">Design</text>
         <rect x="110" y="76" width="60" height="24" rx="5" fill="var(--v-surface)" stroke="var(--v-axis)"/>
         <text x="140" y="91" font-size="8" fill="var(--v-ink)" text-anchor="middle">Eng</text>
         <rect x="182" y="76" width="60" height="24" rx="5" fill="var(--v-surface)" stroke="var(--v-axis)"/>
         <text x="212" y="91" font-size="8" fill="var(--v-ink)" text-anchor="middle">Data</text>
         <rect x="24" y="124" width="36" height="18" rx="4" fill="var(--v-c6)"/>
         <rect x="76" y="124" width="36" height="18" rx="4" fill="var(--v-c6)"/>`,
        '90° ORTHOGONAL TREE',
        `<line x1="68" y1="60" x2="212" y2="60" stroke="#F59E0B" stroke-width="2"/>`
      ),

    'specimen-viz-net-arc-diagram': () =>
      svgStage(
        `<line x1="24" y1="122" x2="256" y2="122" stroke="var(--v-grid)" stroke-width="1.5"/>
         <path d="M40,122 A40,40 0 0,1 120,122" fill="none" stroke="var(--v-c1)" stroke-width="2.2" opacity="0.65"/>
         <path d="M80,122 A40,40 0 0,1 160,122" fill="none" stroke="var(--v-c2)" stroke-width="1.8" opacity="0.6"/>
         <path d="M40,122 A100,82 0 0,1 240,122" fill="none" stroke="var(--v-c4)" stroke-width="2.2" opacity="0.72"/>
         <path d="M160,122 A40,40 0 0,1 240,122" fill="none" stroke="var(--v-c5)" stroke-width="1.8" opacity="0.6"/>
         ${[40, 80, 120, 160, 200, 240]
           .map((x, i) => `<circle cx="${x}" cy="122" r="5" fill="${i < 3 ? 'var(--v-c1)' : 'var(--v-c2)'}"/><text x="${x}" y="138" font-size="7.5" fill="var(--v-muted)" text-anchor="middle">Ch.${i + 1}</text>`)
           .join('')}`,
        'ORDERED 1D + LONG ARCS',
        `<path d="M40,122 A100,82 0 0,1 240,122" fill="none" stroke="#F59E0B" stroke-width="2.2" stroke-dasharray="4,2"/>`
      ),

    'specimen-viz-net-flowchart': () =>
      svgStage(
        `<rect x="16" y="16" width="248" height="62" fill="var(--v-surface)" stroke="var(--v-grid)"/>
         <rect x="16" y="78" width="248" height="62" fill="var(--v-bg)" stroke="var(--v-grid)"/>
         <text x="22" y="29" font-size="7.5" font-weight="700" fill="var(--v-muted)">USER</text>
         <text x="22" y="91" font-size="7.5" font-weight="700" fill="var(--v-muted)">SYSTEM</text>
         <rect x="44" y="36" width="48" height="22" rx="11" fill="var(--v-c1)"/>
         <text x="68" y="50" font-size="8" font-weight="700" fill="#FFF" text-anchor="middle">Submit</text>
         <line x1="92" y1="47" x2="122" y2="47" stroke="var(--v-ink)" stroke-width="1.4"/>
         <polygon points="144,30 166,47 144,64 122,47" fill="var(--v-c3)" opacity="0.88"/>
         <text x="144" y="50" font-size="7.5" font-weight="700" fill="#FFF" text-anchor="middle">Valid?</text>
         <line x1="144" y1="64" x2="144" y2="96" stroke="var(--v-ink)" stroke-width="1.4"/>
         <text x="150" y="86" font-size="7" font-weight="700" fill="var(--v-c2)">Yes</text>
         <rect x="112" y="96" width="64" height="24" rx="4" fill="var(--v-c2)"/>
         <text x="144" y="111" font-size="8" font-weight="700" fill="#FFF" text-anchor="middle">Process</text>
         <line x1="166" y1="47" x2="206" y2="47" stroke="var(--v-c4)" stroke-width="1.4" stroke-dasharray="3,2"/>
         <text x="184" y="42" font-size="7" fill="var(--v-c4)" text-anchor="middle">No</text>
         <rect x="206" y="36" width="46" height="22" rx="4" fill="var(--v-c4)" opacity="0.85"/>
         <text x="229" y="50" font-size="7.5" font-weight="700" fill="#FFF" text-anchor="middle">Retry</text>`,
        'SWIMLANES + DECISION',
        `<polygon points="144,28 168,47 144,66 120,47" fill="none" stroke="#F59E0B" stroke-width="1.6"/>`
      ),

    'specimen-viz-net-system-arch': () =>
      svgStage(
        `<rect x="18" y="14" width="244" height="36" rx="5" fill="var(--v-surface)" stroke="var(--v-grid)" stroke-dasharray="3,2"/>
         <text x="26" y="25" font-size="7" font-weight="700" fill="var(--v-muted)">EDGE / CLIENT</text>
         <rect x="88" y="20" width="104" height="22" rx="4" fill="var(--v-c1)"/>
         <text x="140" y="34" font-size="8" font-weight="700" fill="#FFF" text-anchor="middle">Web UI + Gateway</text>
         <line x1="140" y1="42" x2="140" y2="64" stroke="var(--v-ink)" stroke-width="1.4"/>
         <rect x="18" y="58" width="244" height="38" rx="5" fill="var(--v-surface)" stroke="var(--v-grid)" stroke-dasharray="3,2"/>
         <rect x="34" y="66" width="90" height="22" rx="4" fill="var(--v-c2)"/>
         <text x="79" y="80" font-size="8" font-weight="700" fill="#FFF" text-anchor="middle">Agent Router</text>
         <rect x="156" y="66" width="90" height="22" rx="4" fill="var(--v-c5)"/>
         <text x="201" y="80" font-size="8" font-weight="700" fill="#FFF" text-anchor="middle">LLM Engine</text>
         <line x1="124" y1="77" x2="156" y2="77" stroke="var(--v-ink)" stroke-width="1.4"/>
         <line x1="79" y1="88" x2="79" y2="112" stroke="var(--v-ink)" stroke-width="1.4"/>
         <rect x="18" y="106" width="244" height="36" rx="5" fill="var(--v-surface)" stroke="var(--v-grid)" stroke-dasharray="3,2"/>
         <rect x="34" y="114" width="90" height="20" rx="4" fill="var(--v-ink)"/>
         <text x="79" y="127" font-size="7.5" font-weight="700" fill="#FFF" text-anchor="middle">Vector + SQL DB</text>`,
        'C4 TIERS + DATA FLOW',
        `<rect x="18" y="58" width="244" height="38" rx="5" fill="none" stroke="#F59E0B" stroke-width="1.5"/>`
      ),

    'specimen-viz-net-sequence': () =>
      svgStage(
        `${[
          ['Client', 48],
          ['API', 140],
          ['LLM', 232],
        ]
          .map(
            ([t, x]) => `
          <rect x="${x - 26}" y="14" width="52" height="20" rx="4" fill="var(--v-ink)"/>
          <text x="${x}" y="27" font-size="8" font-weight="700" fill="#FFF" text-anchor="middle">${t}</text>
          <line x1="${x}" y1="34" x2="${x}" y2="144" stroke="var(--v-axis)" stroke-dasharray="3,2"/>
        `
          )
          .join('')}
         <line x1="48" y1="56" x2="136" y2="56" stroke="var(--v-c1)" stroke-width="1.8"/>
         <text x="92" y="51" font-size="7.5" font-weight="700" fill="var(--v-c1)" text-anchor="middle">1. POST /chat</text>
         <line x1="140" y1="80" x2="228" y2="80" stroke="var(--v-c2)" stroke-width="1.8"/>
         <text x="184" y="75" font-size="7.5" font-weight="700" fill="var(--v-c2)" text-anchor="middle">2. stream()</text>
         <line x1="228" y1="106" x2="144" y2="106" stroke="var(--v-c2)" stroke-width="1.6" stroke-dasharray="3,2"/>
         <text x="184" y="101" font-size="7.5" fill="var(--v-muted)" text-anchor="middle">3. tokens</text>
         <line x1="136" y1="128" x2="52" y2="128" stroke="var(--v-c1)" stroke-width="1.6" stroke-dasharray="3,2"/>
         <text x="92" y="123" font-size="7.5" fill="var(--v-muted)" text-anchor="middle">4. SSE UI</text>`,
        'ACTORS × STRICT TIME',
        `<line x1="26" y1="50" x2="26" y2="134" stroke="#F59E0B" stroke-width="2" stroke-dasharray="2,2"/>`
      ),

    'specimen-viz-net-state-machine': () =>
      svgStage(
        `<circle cx="24" cy="79" r="5" fill="var(--v-ink)"/>
         <line x1="29" y1="79" x2="50" y2="79" stroke="var(--v-ink)" stroke-width="1.4"/>
         <rect x="50" y="65" width="54" height="28" rx="14" fill="var(--v-surface)" stroke="var(--v-c1)" stroke-width="1.8"/>
         <text x="77" y="82" font-size="8" font-weight="700" fill="var(--v-ink)" text-anchor="middle">Queued</text>
         <line x1="104" y1="79" x2="134" y2="79" stroke="var(--v-c1)" stroke-width="1.5"/>
         <text x="119" y="73" font-size="6.8" fill="var(--v-muted)" text-anchor="middle">start</text>
         <rect x="134" y="65" width="56" height="28" rx="14" fill="var(--v-c1)"/>
         <text x="162" y="82" font-size="8" font-weight="700" fill="#FFF" text-anchor="middle">Running</text>
         <path d="M190,72 Q212,48 228,48" fill="none" stroke="var(--v-c2)" stroke-width="1.5"/>
         <rect x="224" y="34" width="42" height="24" rx="12" fill="var(--v-c2)"/>
         <text x="245" y="49" font-size="7.5" font-weight="700" fill="#FFF" text-anchor="middle">Done</text>
         <path d="M190,86 Q212,110 228,110" fill="none" stroke="var(--v-c4)" stroke-width="1.5"/>
         <rect x="224" y="98" width="42" height="24" rx="12" fill="var(--v-c4)"/>
         <text x="245" y="113" font-size="7.5" font-weight="700" fill="#FFF" text-anchor="middle">Failed</text>`,
        'STATE NODES + EVENT EDGES',
        `<rect x="132" y="63" width="60" height="32" rx="16" fill="none" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-net-er-schema': () =>
      svgStage(
        `<rect x="20" y="30" width="88" height="94" rx="5" fill="var(--v-surface)" stroke="var(--v-c1)" stroke-width="1.5"/>
         <rect x="20" y="30" width="88" height="22" rx="4" fill="var(--v-c1)"/>
         <text x="64" y="44" font-size="8.5" font-weight="700" fill="#FFF" text-anchor="middle">USERS</text>
         <text x="28" y="68" font-size="7.5" font-family="monospace" fill="var(--v-ink)">PK id: uuid</text>
         <text x="28" y="84" font-size="7.5" font-family="monospace" fill="var(--v-muted)">   email: text</text>
         <text x="28" y="100" font-size="7.5" font-family="monospace" fill="var(--v-muted)">   plan: enum</text>
         <line x1="108" y1="76" x2="172" y2="76" stroke="var(--v-ink)" stroke-width="1.5"/>
         <line x1="115" y1="70" x2="115" y2="82" stroke="var(--v-ink)" stroke-width="1.5"/>
         <path d="M172,70 L162,76 L172,82" fill="none" stroke="var(--v-ink)" stroke-width="1.5"/>
         <text x="140" y="69" font-size="7.5" font-weight="700" fill="var(--v-c1)" text-anchor="middle">1 : N</text>
         <rect x="172" y="30" width="88" height="94" rx="5" fill="var(--v-surface)" stroke="var(--v-c2)" stroke-width="1.5"/>
         <rect x="172" y="30" width="88" height="22" rx="4" fill="var(--v-c2)"/>
         <text x="216" y="44" font-size="8.5" font-weight="700" fill="#FFF" text-anchor="middle">PROJECTS</text>
         <text x="180" y="68" font-size="7.5" font-family="monospace" fill="var(--v-ink)">PK id: uuid</text>
         <text x="180" y="84" font-size="7.5" font-family="monospace" fill="var(--v-c2)">FK user_id</text>
         <text x="180" y="100" font-size="7.5" font-family="monospace" fill="var(--v-muted)">   title: text</text>`,
        'PK/FK + CROW’S FOOT 1:N',
        `<rect x="110" y="62" width="60" height="26" rx="4" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="2,2"/>`
      ),

    // ==================== 05. SPATIAL, TEMPORAL & INFOGRAPHICS (10) ====================
    'specimen-viz-spa-choropleth': () =>
      svgStage(
        `<g stroke="#FFF" stroke-width="1.5">
          <polygon points="34,42 96,26 112,68 48,84" fill="var(--v-c1)" opacity="0.35"/>
          <polygon points="96,26 172,22 184,72 112,68" fill="var(--v-c1)" opacity="0.88"/>
          <polygon points="172,22 242,40 232,88 184,72" fill="var(--v-c1)" opacity="0.62"/>
          <polygon points="48,84 112,68 128,116 62,122" fill="var(--v-c1)" opacity="0.22"/>
          <polygon points="112,68 184,72 194,124 128,116" fill="var(--v-c1)" opacity="0.96"/>
          <polygon points="184,72 232,88 218,128 194,124" fill="var(--v-c1)" opacity="0.48"/>
        </g>
         <g transform="translate(86,136)">
           <rect x="0" width="22" height="7" fill="var(--v-c1)" opacity="0.22"/>
           <rect x="22" width="22" height="7" fill="var(--v-c1)" opacity="0.45"/>
           <rect x="44" width="22" height="7" fill="var(--v-c1)" opacity="0.68"/>
           <rect x="66" width="22" height="7" fill="var(--v-c1)" opacity="0.95"/>
           <text x="-4" y="6" font-size="7" fill="var(--v-muted)" text-anchor="end">Low</text>
           <text x="92" y="6" font-size="7" fill="var(--v-muted)">High %</text>
         </g>`,
        'NORMALIZED RATE ONLY',
        `<rect x="82" y="132" width="96" height="14" rx="3" fill="none" stroke="#F59E0B" stroke-width="1.4"/>`
      ),

    'specimen-viz-spa-cartogram-hex': () =>
      svgStage(
        `${[
          ['WA', 58, 38, 0.72], ['MT', 92, 38, 0.3], ['MN', 126, 38, 0.55], ['NY', 194, 38, 0.95], ['MA', 228, 38, 0.88],
          ['CA', 75, 68, 0.92], ['CO', 109, 68, 0.65], ['IL', 143, 68, 0.78], ['PA', 177, 68, 0.52], ['NJ', 211, 68, 0.82],
          ['AZ', 92, 98, 0.48], ['TX', 126, 98, 0.85], ['GA', 160, 98, 0.62], ['FL', 194, 98, 0.74],
        ]
          .map(
            ([code, cx, cy, op]) => `
          <polygon points="${cx},${cy - 16} ${cx + 14},${cy - 8} ${cx + 14},${cy + 8} ${cx},${cy + 16} ${cx - 14},${cy + 8} ${cx - 14},${cy - 8}" fill="var(--v-c1)" opacity="${op}" stroke="#FFF" stroke-width="1.5"/>
          <text x="${cx}" y="${cy + 3}" font-size="7.5" font-weight="700" fill="#FFF" text-anchor="middle">${code}</text>
        `
          )
          .join('')}`,
        'EQUAL-AREA HEX TILES',
        `<circle cx="194" cy="38" r="18" fill="none" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-spa-gantt': () =>
      svgStage(
        `<line x1="68" y1="22" x2="258" y2="22" stroke="var(--v-grid)"/>
         <text x="92" y="16" font-size="7.5" fill="var(--v-muted)">W1</text>
         <text x="148" y="16" font-size="7.5" fill="var(--v-muted)">W2</text>
         <text x="204" y="16" font-size="7.5" fill="var(--v-muted)">W3</text>
         <text x="62" y="45" font-size="8" fill="var(--v-ink)" text-anchor="end">Research</text>
         <rect x="74" y="34" width="76" height="16" rx="4" fill="var(--v-c1)"/>
         <text x="62" y="75" font-size="8" fill="var(--v-ink)" text-anchor="end">Design</text>
         <rect x="118" y="64" width="84" height="16" rx="4" fill="var(--v-c2)" opacity="0.35"/>
         <rect x="118" y="64" width="52" height="16" rx="4" fill="var(--v-c2)"/>
         <text x="62" y="105" font-size="8" fill="var(--v-ink)" text-anchor="end">Build</text>
         <rect x="166" y="94" width="76" height="16" rx="4" fill="var(--v-c5)" opacity="0.5"/>
         <text x="62" y="133" font-size="8" font-weight="700" fill="var(--v-c3)" text-anchor="end">Launch</text>
         <polygon points="242,120 250,128 242,136 234,128" fill="var(--v-c3)"/>
         <line x1="170" y1="22" x2="170" y2="142" stroke="var(--v-c4)" stroke-width="1.6" stroke-dasharray="3,2"/>
         <text x="170" y="152" font-size="7" font-weight="700" fill="var(--v-c4)" text-anchor="middle">TODAY</text>`,
        'BARS + ◆ MILESTONE + TODAY',
        `<line x1="170" y1="20" x2="170" y2="144" stroke="#F59E0B" stroke-width="2.2"/>`
      ),

    'specimen-viz-spa-calendar-heatmap': () =>
      svgStage(
        `${Array.from({ length: 14 }, (_, w) =>
          Array.from({ length: 7 }, (_, d) => {
            const v = (w * 7 + d * 3 + (d === 0 || d === 6 ? 0 : 2)) % 5;
            const op = v === 0 ? 0.14 : 0.25 + v * 0.18;
            return `<rect x="${34 + w * 15}" y="${28 + d * 15}" width="12" height="12" rx="2.5" fill="${v === 0 ? 'var(--v-c6)' : 'var(--v-c2)'}" opacity="${op.toFixed(2)}"/>`;
          }).join('')
        ).join('')}
         <text x="28" y="38" font-size="7" fill="var(--v-muted)" text-anchor="end">Mon</text>
         <text x="28" y="83" font-size="7" fill="var(--v-muted)" text-anchor="end">Thu</text>
         <text x="28" y="128" font-size="7" fill="var(--v-muted)" text-anchor="end">Sun</text>
         <text x="34" y="20" font-size="7.5" fill="var(--v-muted)">Sep</text>
         <text x="110" y="20" font-size="7.5" fill="var(--v-muted)">Oct</text>
         <text x="186" y="20" font-size="7.5" fill="var(--v-muted)">Nov</text>`,
        '7×N DAILY RHYTHM',
        `<rect x="32" y="26" width="212" height="106" rx="4" fill="none" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-spa-od-flow-map': () =>
      svgStage(
        `<rect x="14" y="14" width="252" height="130" rx="6" fill="#0F172A"/>
         <path d="M36,72 Q70,40 120,66 T242,68" fill="none" stroke="#1E293B" stroke-width="24" stroke-linecap="round"/>
         <path d="M56,96 Q130,22 224,58" fill="none" stroke="var(--v-c1)" stroke-width="3.2" opacity="0.9"/>
         <path d="M56,96 Q142,48 212,106" fill="none" stroke="var(--v-c2)" stroke-width="2.2" opacity="0.8"/>
         <path d="M138,54 Q184,30 224,58" fill="none" stroke="var(--v-c3)" stroke-width="2" opacity="0.85"/>
         <circle cx="56" cy="96" r="5" fill="var(--v-c1)" stroke="#FFF" stroke-width="1.2"/><text x="56" y="112" font-size="7.5" fill="#CBD5E1" text-anchor="middle">SFO</text>
         <circle cx="138" cy="54" r="4" fill="var(--v-c3)" stroke="#FFF" stroke-width="1.2"/><text x="138" y="45" font-size="7.5" fill="#CBD5E1" text-anchor="middle">LON</text>
         <circle cx="224" cy="58" r="5.5" fill="var(--v-c2)" stroke="#FFF" stroke-width="1.2"/><text x="224" y="74" font-size="7.5" fill="#CBD5E1" text-anchor="middle">TYO</text>
         <circle cx="212" cy="106" r="4" fill="var(--v-c2)" stroke="#FFF" stroke-width="1.2"/><text x="212" y="120" font-size="7.5" fill="#CBD5E1" text-anchor="middle">SIN</text>`,
        'TOP-N CORRIDOR ARCS',
        `<path d="M56,96 Q130,22 224,58" fill="none" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-spa-exploded-callout': () =>
      svgStage(
        `<polygon points="140,26 184,42 140,58 96,42" fill="var(--v-c1)" opacity="0.85"/>
         <polygon points="140,62 184,78 140,94 96,78" fill="var(--v-c2)" opacity="0.85"/>
         <polygon points="140,98 184,114 140,130 96,114" fill="var(--v-ink)" opacity="0.82"/>
         <polyline points="174,42 204,34 218,34" fill="none" stroke="var(--v-ink)" stroke-width="1.2"/>
         <circle cx="174" cy="42" r="2.5" fill="var(--v-ink)"/>
         <text x="222" y="37" font-size="8" font-weight="700" fill="var(--v-ink)">01 UI</text>
         <polyline points="106,78 76,78 62,78" fill="none" stroke="var(--v-ink)" stroke-width="1.2"/>
         <circle cx="106" cy="78" r="2.5" fill="var(--v-ink)"/>
         <text x="58" y="81" font-size="8" font-weight="700" fill="var(--v-ink)" text-anchor="end">02 Logic</text>
         <polyline points="174,114 204,122 218,122" fill="none" stroke="var(--v-ink)" stroke-width="1.2"/>
         <circle cx="174" cy="114" r="2.5" fill="var(--v-ink)"/>
         <text x="222" y="125" font-size="8" font-weight="700" fill="var(--v-ink)">03 Core</text>`,
        'EXPLODED + LEADER LINES',
        `<line x1="140" y1="18" x2="140" y2="140" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-spa-venn-euler': () =>
      svgStage(
        `<circle cx="114" cy="74" r="44" fill="var(--v-c1)" opacity="0.32" stroke="var(--v-c1)" stroke-width="1.5"/>
         <circle cx="166" cy="74" r="44" fill="var(--v-c2)" opacity="0.32" stroke="var(--v-c2)" stroke-width="1.5"/>
         <circle cx="140" cy="108" r="38" fill="var(--v-c3)" opacity="0.32" stroke="var(--v-c3)" stroke-width="1.5"/>
         <text x="86" y="64" font-size="8" font-weight="700" fill="var(--v-c1)" text-anchor="middle">User</text>
         <text x="194" y="64" font-size="8" font-weight="700" fill="var(--v-c2)" text-anchor="middle">Tech</text>
         <text x="140" y="132" font-size="8" font-weight="700" fill="var(--v-c3)" text-anchor="middle">Biz</text>
         <text x="140" y="86" font-size="8" font-weight="800" fill="var(--v-ink)" text-anchor="middle">★ Fit</text>`,
        '≤3 SETS · SWEET SPOT',
        `<circle cx="140" cy="84" r="14" fill="none" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="2,2"/>`
      ),

    'specimen-viz-spa-matrix-2x2': () =>
      svgStage(
        `<rect x="142" y="20" width="110" height="58" fill="var(--v-c1)" opacity="0.12"/>
         <line x1="32" y1="78" x2="252" y2="78" stroke="var(--v-ink)" stroke-width="1.4"/>
         <line x1="142" y1="20" x2="142" y2="136" stroke="var(--v-ink)" stroke-width="1.4"/>
         <text x="142" y="13" font-size="7.5" font-weight="700" fill="var(--v-ink)" text-anchor="middle">HIGH IMPACT ↑</text>
         <text x="254" y="74" font-size="7" font-weight="700" fill="var(--v-muted)" text-anchor="end">LOW EFFORT →</text>
         <text x="197" y="34" font-size="8" font-weight="800" fill="var(--v-c1)" text-anchor="middle">QUICK WINS</text>
         <rect x="166" y="44" width="62" height="16" rx="8" fill="var(--v-c1)"/>
         <text x="197" y="55" font-size="7.5" font-weight="700" fill="#FFF" text-anchor="middle">Auto Sync</text>
         <text x="86" y="34" font-size="7.5" font-weight="700" fill="var(--v-muted)" text-anchor="middle">BIG BETS</text>
         <text x="86" y="128" font-size="7.5" fill="var(--v-muted)" text-anchor="middle">DEFER</text>
         <text x="197" y="128" font-size="7.5" fill="var(--v-muted)" text-anchor="middle">FILL-INS</text>`,
        '2 TENSION AXES · 4 ZONES',
        `<rect x="142" y="20" width="110" height="58" fill="none" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-spa-pyramid-layers': () =>
      svgStage(
        `<polygon points="104,22 128,50 80,50" fill="var(--v-c1)"/>
         <polygon points="78,54 130,54 146,82 62,82" fill="var(--v-c1)" opacity="0.78"/>
         <polygon points="60,86 148,86 164,114 44,114" fill="var(--v-c1)" opacity="0.54"/>
         <polygon points="42,118 166,118 182,144 26,144" fill="var(--v-c1)" opacity="0.32"/>
         <text x="192" y="42" font-size="8" font-weight="700" fill="var(--v-c1)">04 Wisdom</text>
         <text x="192" y="72" font-size="8" font-weight="600" fill="var(--v-ink)">03 Knowledge</text>
         <text x="192" y="103" font-size="8" fill="var(--v-muted)">02 Information</text>
         <text x="192" y="134" font-size="8" fill="var(--v-muted)">01 Raw Data</text>`,
        'CONCEPTUAL HIERARCHY',
        `<line x1="186" y1="24" x2="186" y2="142" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-spa-annotated-story': () =>
      svgStage(
        `<rect x="14" y="12" width="252" height="134" rx="6" fill="var(--v-surface)" stroke="var(--v-grid)"/>
         <text x="24" y="29" font-size="9.5" font-weight="800" fill="var(--v-ink)">AI workflow cuts cycle time by 62%</text>
         <text x="24" y="41" font-size="7.5" fill="var(--v-muted)">Median delivery hours per release, 2025–2026</text>
         <polyline points="28,72 82,70 132,68 158,104 206,114 248,116" fill="none" stroke="var(--v-c1)" stroke-width="2.4"/>
         <circle cx="132" cy="68" r="3.5" fill="var(--v-c4)"/>
         <line x1="132" y1="68" x2="162" y2="56" stroke="var(--v-c4)" stroke-width="1.2"/>
         <text x="166" y="59" font-size="7.5" font-weight="700" fill="var(--v-c4)">v2 Launch (-62%)</text>
         <text x="24" y="138" font-size="6.8" fill="var(--v-muted)">Source: Internal Telemetry · N = 1,420 releases</text>`,
        'TAKEAWAY + CALLOUT + SOURCE',
        `<rect x="20" y="18" width="204" height="16" rx="3" fill="none" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="2,2"/>`
      ),

    // ==================== v2.0 ADDITIONS (+10 SPECIMENS) ====================
    'specimen-viz-cmp-dumbbell': () =>
      svgStage(
        `<line x1="74" y1="20" x2="74" y2="136" stroke="var(--v-grid)"/>
         <line x1="162" y1="20" x2="162" y2="136" stroke="var(--v-grid)" stroke-dasharray="2,2"/>
         <line x1="244" y1="20" x2="244" y2="136" stroke="var(--v-grid)" stroke-dasharray="2,2"/>
         ${[
           ['Checkout', 98, 224, '+38%', 'var(--v-c1)'],
           ['Onboard', 112, 206, '+29%', 'var(--v-c1)'],
           ['Search', 132, 188, '+16%', 'var(--v-c2)'],
           ['Billing', 184, 146, '-11%', 'var(--v-c4)'],
         ]
           .map(
             ([lbl, x1, x2, delta, col], i) => `
           <text x="68" y="${39 + i * 28}" font-size="8.5" font-weight="600" fill="var(--v-ink)" text-anchor="end">${lbl}</text>
           <line x1="${x1}" y1="${36 + i * 28}" x2="${x2}" y2="${36 + i * 28}" stroke="${col}" stroke-width="2.6"/>
           <circle cx="${x1}" cy="${36 + i * 28}" r="4.5" fill="var(--v-surface)" stroke="var(--v-muted)" stroke-width="1.8"/>
           <circle cx="${x2}" cy="${36 + i * 28}" r="5" fill="${col}"/>
           <text x="${Math.max(x1, x2) + 8}" y="${39 + i * 28}" font-size="7.5" font-weight="700" fill="${col}">${delta}</text>
         `
           )
           .join('')}
         <circle cx="178" cy="146" r="3.5" fill="var(--v-surface)" stroke="var(--v-muted)" stroke-width="1.5"/><text x="185" y="149" font-size="7.5" fill="var(--v-muted)">Before</text>
         <circle cx="224" cy="146" r="3.5" fill="var(--v-c1)"/><text x="231" y="149" font-size="7.5" fill="var(--v-ink)">After</text>`,
        'HORIZONTAL Δ GAP · 2 DOTS',
        `<rect x="94" y="28" width="136" height="16" rx="8" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-cmp-forecast-band': () =>
      svgStage(
        `<line x1="24" y1="132" x2="260" y2="132" stroke="var(--v-axis)"/>
         <polygon points="144,74 198,38 256,18 256,82 198,80 144,74" fill="var(--v-c1)" opacity="0.14"/>
         <polygon points="144,74 198,50 256,34 256,66 198,68 144,74" fill="var(--v-c1)" opacity="0.24"/>
         <polyline points="28,114 66,102 104,88 144,74" fill="none" stroke="var(--v-c1)" stroke-width="2.5"/>
         <polyline points="144,74 198,59 256,50" fill="none" stroke="var(--v-c1)" stroke-width="2.2" stroke-dasharray="5,3"/>
         <line x1="144" y1="18" x2="144" y2="132" stroke="var(--v-muted)" stroke-width="1.2" stroke-dasharray="3,2"/>
         <circle cx="144" cy="74" r="3.5" fill="var(--v-c1)"/>
         <text x="144" y="13" font-size="7.5" font-weight="700" fill="var(--v-ink)" text-anchor="middle">NOW</text>
         <text x="254" y="28" font-size="7" font-weight="700" fill="var(--v-c1)" text-anchor="end">95% CI</text>
         <text x="82" y="145" font-size="7.5" fill="var(--v-muted)" text-anchor="middle">Actuals (Solid)</text>
         <text x="202" y="145" font-size="7.5" font-weight="700" fill="var(--v-c1)" text-anchor="middle">Forecast (Dashed)</text>`,
        'ACTUAL | FORECAST + 95% CI',
        `<polygon points="144,74 256,18 256,82" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-dist-diverging-bar': () =>
      svgStage(
        `<line x1="146" y1="18" x2="146" y2="136" stroke="var(--v-ink)" stroke-width="1.5"/>
         ${[
           ['UX Speed', 22, 86],
           ['AI Quality', 32, 74],
           ['Pricing', 68, 34],
           ['Docs', 48, 56],
         ]
           .map(
             ([lbl, neg, pos], i) => `
           <text x="58" y="${38 + i * 28}" font-size="8" fill="var(--v-ink)" text-anchor="end">${lbl}</text>
           <rect x="${146 - neg}" y="${28 + i * 28}" width="${neg}" height="15" rx="2" fill="var(--v-c4)" opacity="0.82"/>
           <rect x="146" y="${28 + i * 28}" width="${pos}" height="15" rx="2" fill="var(--v-c1)" opacity="0.88"/>
         `
           )
           .join('')}
         <text x="102" y="149" font-size="7.5" font-weight="700" fill="var(--v-c4)" text-anchor="middle">← Disagree</text>
         <text x="196" y="149" font-size="7.5" font-weight="700" fill="var(--v-c1)" text-anchor="middle">Agree →</text>`,
        'CENTER 0 · BIPOLAR LIKERT',
        `<line x1="146" y1="16" x2="146" y2="138" stroke="#F59E0B" stroke-width="2.2"/>`
      ),

    'specimen-viz-dist-forest-plot': () =>
      svgStage(
        `<line x1="128" y1="18" x2="128" y2="136" stroke="var(--v-c4)" stroke-width="1.4" stroke-dasharray="3,2"/>
         <text x="128" y="13" font-size="7.5" font-weight="700" fill="var(--v-c4)" text-anchor="middle">No Effect (0%)</text>
         ${[
           ['Model v3', 152, 186, 220, true],
           ['Prompt A', 142, 170, 198, true],
           ['Cache', 108, 134, 160, false],
           ['Rerank', 164, 196, 228, true],
         ]
           .map(
             ([lbl, lo, est, hi, sig], i) => `
           <text x="64" y="${39 + i * 28}" font-size="8" fill="var(--v-ink)" text-anchor="end">${lbl}</text>
           <line x1="${lo}" y1="${36 + i * 28}" x2="${hi}" y2="${36 + i * 28}" stroke="${sig ? 'var(--v-c1)' : 'var(--v-muted)'}" stroke-width="2"/>
           <line x1="${lo}" y1="${32 + i * 28}" x2="${lo}" y2="${40 + i * 28}" stroke="${sig ? 'var(--v-c1)' : 'var(--v-muted)'}" stroke-width="1.4"/>
           <line x1="${hi}" y1="${32 + i * 28}" x2="${hi}" y2="${40 + i * 28}" stroke="${sig ? 'var(--v-c1)' : 'var(--v-muted)'}" stroke-width="1.4"/>
           <circle cx="${est}" cy="${36 + i * 28}" r="4.2" fill="${sig ? 'var(--v-c1)' : 'var(--v-muted)'}"/>
         `
           )
           .join('')}
         <text x="254" y="148" font-size="7" fill="var(--v-c1)" text-anchor="end">Blue = Significant (p&lt;0.05)</text>`,
        '95% CI WHISKER vs 0 LINE',
        `<rect x="104" y="84" width="60" height="16" rx="4" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="2,2"/>`
      ),

    'specimen-viz-hier-upset': () =>
      svgStage(
        `<line x1="62" y1="74" x2="254" y2="74" stroke="var(--v-axis)"/>
         ${[54, 42, 32, 24, 14]
           .map((h, i) => `<rect x="${76 + i * 34}" y="${74 - h}" width="18" height="${h}" rx="2" fill="${i === 0 ? 'var(--v-c1)' : 'var(--v-c2)'}"/>`)
           .join('')}
         ${['Web', 'iOS', 'API', 'CLI']
           .map((lbl, r) => `<text x="54" y="${92 + r * 15}" font-size="7.5" font-weight="600" fill="var(--v-ink)" text-anchor="end">${lbl}</text>`)
           .join('')}
         ${[
           [0, 1],
           [0, 1, 2],
           [0, 2],
           [1, 3],
           [0, 1, 2, 3],
         ]
           .map((active, c) => {
             const cx = 85 + c * 34;
             const minY = 89 + Math.min(...active) * 15;
             const maxY = 89 + Math.max(...active) * 15;
             const dots = [0, 1, 2, 3]
               .map((r) => `<circle cx="${cx}" cy="${89 + r * 15}" r="4" fill="${active.includes(r) ? 'var(--v-ink)' : 'var(--v-grid)'}"/>`)
               .join('');
             return `<line x1="${cx}" y1="${minY}" x2="${cx}" y2="${maxY}" stroke="var(--v-ink)" stroke-width="1.8"/>${dots}`;
           })
           .join('')}`,
        '≥4 SETS · MATRIX + BARS',
        `<rect x="70" y="82" width="172" height="58" rx="4" fill="none" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-hier-cohort-retention': () =>
      svgStage(
        `${['M0', 'M1', 'M2', 'M3', 'M4']
          .map((m, c) => `<text x="${84 + c * 36}" y="22" font-size="7.5" font-weight="700" fill="var(--v-muted)" text-anchor="middle">${m}</text>`)
          .join('')}
         ${[
           ['Jan', [100, 64, 52, 46, 44]],
           ['Feb', [100, 68, 56, 51]],
           ['Mar', [100, 72, 62]],
           ['Apr', [100, 76]],
         ]
           .map(([lbl, vals], r) => {
             const y = 28 + r * 28;
             const cells = vals
               .map((v, c) => {
                 const x = 66 + c * 36;
                 const op = (0.2 + (v / 100) * 0.8).toFixed(2);
                 return `<rect x="${x}" y="${y}" width="33" height="24" rx="3" fill="var(--v-c1)" opacity="${op}"/>
                   <text x="${x + 16.5}" y="${y + 15}" font-size="8" font-weight="700" fill="${v >= 60 ? '#FFF' : 'var(--v-ink)'}" text-anchor="middle">${v}%</text>`;
               })
               .join('');
             return `<text x="58" y="${y + 15}" font-size="8" font-weight="600" fill="var(--v-ink)" text-anchor="end">${lbl}</text>${cells}`;
           })
           .join('')}`,
        'TRIANGULAR COHORT DECAY',
        `<polygon points="66,28 244,28 244,54 136,138 66,138" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-net-dag-lineage': () =>
      svgStage(
        `<path d="M74,42 C100,42 98,58 116,58" fill="none" stroke="var(--v-c1)" stroke-width="2"/>
         <path d="M74,104 C100,104 98,66 116,66" fill="none" stroke="var(--v-axis)" stroke-width="1.5"/>
         <path d="M74,104 C100,104 98,108 116,108" fill="none" stroke="var(--v-axis)" stroke-width="1.5"/>
         <path d="M174,62 C196,62 196,46 212,46" fill="none" stroke="var(--v-c1)" stroke-width="2.2"/>
         <path d="M174,62 C196,62 196,106 212,106" fill="none" stroke="var(--v-c2)" stroke-width="1.6"/>
         <path d="M174,108 C196,108 196,112 212,112" fill="none" stroke="var(--v-axis)" stroke-width="1.4"/>
         <rect x="18" y="30" width="56" height="24" rx="5" fill="var(--v-c1)"/><text x="46" y="45" font-size="7.5" font-weight="700" fill="#FFF" text-anchor="middle">raw_events</text>
         <rect x="18" y="92" width="56" height="24" rx="5" fill="var(--v-surface)" stroke="var(--v-axis)"/><text x="46" y="107" font-size="7.5" fill="var(--v-ink)" text-anchor="middle">raw_users</text>
         <rect x="116" y="50" width="58" height="24" rx="5" fill="var(--v-c1)"/><text x="145" y="65" font-size="7.5" font-weight="700" fill="#FFF" text-anchor="middle">stg_orders</text>
         <rect x="116" y="96" width="58" height="24" rx="5" fill="var(--v-surface)" stroke="var(--v-axis)"/><text x="145" y="111" font-size="7.5" fill="var(--v-ink)" text-anchor="middle">dim_acct</text>
         <rect x="212" y="34" width="52" height="24" rx="5" fill="var(--v-c2)"/><text x="238" y="49" font-size="7.5" font-weight="700" fill="#FFF" text-anchor="middle">mart_rev</text>
         <rect x="212" y="96" width="52" height="24" rx="5" fill="var(--v-surface)" stroke="var(--v-c2)"/><text x="238" y="111" font-size="7.5" fill="var(--v-ink)" text-anchor="middle">bi_kpi</text>`,
        'ACYCLIC UPSTREAM → IMPACT',
        `<rect x="114" y="48" width="62" height="28" rx="6" fill="none" stroke="#F59E0B" stroke-width="1.6" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-net-fishbone': () =>
      svgStage(
        `<line x1="20" y1="79" x2="206" y2="79" stroke="var(--v-ink)" stroke-width="2.2"/>
         <polygon points="206,58 262,79 206,100" fill="var(--v-c4)"/>
         <text x="226" y="82" font-size="8" font-weight="700" fill="#FFF" text-anchor="middle">Delay</text>
         <line x1="54" y1="28" x2="86" y2="79" stroke="var(--v-c1)" stroke-width="1.8"/>
         <line x1="124" y1="28" x2="156" y2="79" stroke="var(--v-c2)" stroke-width="1.8"/>
         <line x1="54" y1="130" x2="86" y2="79" stroke="var(--v-c3)" stroke-width="1.8"/>
         <line x1="124" y1="130" x2="156" y2="79" stroke="var(--v-c5)" stroke-width="1.8"/>
         <line x1="46" y1="50" x2="68" y2="50" stroke="var(--v-muted)" stroke-width="1.2"/>
         <line x1="116" y1="50" x2="138" y2="50" stroke="var(--v-c4)" stroke-width="1.6"/>
         <text x="54" y="22" font-size="8" font-weight="700" fill="var(--v-c1)" text-anchor="middle">People</text>
         <text x="124" y="22" font-size="8" font-weight="700" fill="var(--v-c2)" text-anchor="middle">System</text>
         <text x="54" y="142" font-size="8" font-weight="700" fill="var(--v-c3)" text-anchor="middle">Process</text>
         <text x="124" y="142" font-size="8" font-weight="700" fill="var(--v-c5)" text-anchor="middle">Data</text>`,
        'MECE RIBS → ROOT CAUSE',
        `<rect x="202" y="54" width="64" height="50" rx="5" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-spa-symbol-map': () =>
      svgStage(
        `<path d="M28,48 L92,30 L176,28 L244,46 L236,108 L178,124 L94,116 L36,96 Z" fill="var(--v-surface)" stroke="var(--v-grid)" stroke-width="1.5"/>
         <circle cx="74" cy="68" r="20" fill="var(--v-c1)" opacity="0.52" stroke="var(--v-c1)" stroke-width="1.5"/>
         <circle cx="144" cy="60" r="13" fill="var(--v-c1)" opacity="0.52" stroke="var(--v-c1)" stroke-width="1.5"/>
         <circle cx="206" cy="74" r="25" fill="var(--v-c1)" opacity="0.58" stroke="var(--v-c1)" stroke-width="1.6"/>
         <circle cx="124" cy="98" r="9" fill="var(--v-c2)" opacity="0.65" stroke="var(--v-c2)" stroke-width="1.4"/>
         <text x="74" y="71" font-size="7.5" font-weight="700" fill="#FFF" text-anchor="middle">West</text>
         <text x="206" y="77" font-size="8" font-weight="700" fill="#FFF" text-anchor="middle">East</text>
         <g transform="translate(34,132)">
           <circle cx="8" cy="0" r="7" fill="none" stroke="var(--v-muted)" stroke-width="1"/>
           <circle cx="8" cy="3" r="4" fill="none" stroke="var(--v-muted)" stroke-width="1"/>
           <text x="20" y="3" font-size="7" fill="var(--v-muted)">Area ∝ Raw Total</text>
         </g>`,
        'RAW TOTALS · AREA(√r) MAP',
        `<circle cx="206" cy="74" r="28" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-spa-timeline': () =>
      svgStage(
        `<line x1="24" y1="79" x2="192" y2="79" stroke="var(--v-c1)" stroke-width="2.4"/>
         <line x1="192" y1="79" x2="256" y2="79" stroke="var(--v-axis)" stroke-width="2" stroke-dasharray="4,3"/>
         ${[
           [44, '2024', 'Seed', -1, 'done'],
           [96, '2025', 'v1 Launch', 1, 'done'],
           [148, '2026 Q1', '100K Users', -1, 'done'],
           [192, 'NOW', 'v2.0 Pro', 1, 'now'],
           [242, '2027', 'Global', -1, 'next'],
         ]
           .map(([x, yr, title, dir, st]) => {
             const yText = dir < 0 ? 40 : 122;
             const yYr = dir < 0 ? 52 : 110;
             const yLineEnd = dir < 0 ? 58 : 100;
             const fill = st === 'now' ? 'var(--v-c3)' : st === 'done' ? 'var(--v-c1)' : 'var(--v-surface)';
             const stroke = st === 'next' ? 'var(--v-axis)' : fill;
             return `
               <line x1="${x}" y1="79" x2="${x}" y2="${yLineEnd}" stroke="var(--v-grid)" stroke-width="1.2"/>
               <circle cx="${x}" cy="79" r="${st === 'now' ? 6 : 4.5}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
               <text x="${x}" y="${yYr}" font-size="7" font-weight="700" fill="${st === 'now' ? 'var(--v-c3)' : 'var(--v-muted)'}" text-anchor="middle">${yr}</text>
               <text x="${x}" y="${yText}" font-size="8" font-weight="700" fill="var(--v-ink)" text-anchor="middle">${title}</text>
             `;
           })
           .join('')}`,
        'ALTERNATING MILESTONES',
        `<circle cx="192" cy="79" r="10" fill="none" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="2,2"/>`
      ),

    // ==================== v3.0 ADDITIONS (+5 SPECIMENS) ====================
    'specimen-viz-cmp-bump-chart': () =>
      svgStage(
        `${['Q1', 'Q2', 'Q3', 'Q4']
          .map((q, i) => `<line x1="${48 + i * 56}" y1="24" x2="${48 + i * 56}" y2="132" stroke="var(--v-grid)" stroke-dasharray="2,2"/><text x="${48 + i * 56}" y="146" font-size="7.5" fill="var(--v-muted)" text-anchor="middle">${q}</text>`)
          .join('')}
         ${['#1', '#2', '#3', '#4']
          .map((r, i) => `<text x="28" y="${37 + i * 30}" font-size="8" font-weight="700" fill="var(--v-muted)" text-anchor="end">${r}</text>`)
          .join('')}
         <path d="M48,124 C76,124 76,94 104,94 C132,94 132,64 160,64 C188,64 188,34 216,34" fill="none" stroke="var(--v-c1)" stroke-width="2.8" stroke-linecap="round"/>
         <path d="M48,34 C76,34 76,34 104,34 C132,34 132,64 160,94 C188,94 188,64 216,64" fill="none" stroke="var(--v-c4)" stroke-width="2.2" stroke-linecap="round"/>
         <path d="M48,64 C76,64 76,64 104,64 C132,64 132,34 160,34 C188,34 188,94 216,94" fill="none" stroke="var(--v-c6)" stroke-width="1.8" stroke-linecap="round"/>
         <path d="M48,94 C76,94 76,124 104,124 C132,124 132,124 160,124 C188,124 188,124 216,124" fill="none" stroke="var(--v-c6)" stroke-width="1.6" stroke-linecap="round"/>
         ${[
           [48, 124, 'var(--v-c1)'], [104, 94, 'var(--v-c1)'], [160, 64, 'var(--v-c1)'], [216, 34, 'var(--v-c1)'],
           [48, 34, 'var(--v-c4)'], [104, 34, 'var(--v-c4)'], [160, 94, 'var(--v-c4)'], [216, 64, 'var(--v-c4)'],
         ]
          .map(([x, y, col]) => `<circle cx="${x}" cy="${y}" r="4" fill="${col}" stroke="var(--v-surface)" stroke-width="1.4"/>`)
          .join('')}
         <text x="224" y="37" font-size="8" font-weight="700" fill="var(--v-c1)">Model A</text>
         <text x="224" y="67" font-size="8" fill="var(--v-c4)">Model B</text>
         <text x="224" y="97" font-size="7.5" fill="var(--v-muted)">Model C</text>
         <text x="224" y="127" font-size="7.5" fill="var(--v-muted)">Model D</text>`,
        'ORDINAL RANK · #1 TOP',
        `<circle cx="216" cy="34" r="9" fill="none" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="2,2"/>`
      ),

    'specimen-viz-dist-ecdf': () =>
      svgStage(
        `<line x1="34" y1="132" x2="258" y2="132" stroke="var(--v-axis)"/>
         <line x1="34" y1="20" x2="34" y2="132" stroke="var(--v-axis)"/>
         <line x1="34" y1="76" x2="258" y2="76" stroke="var(--v-grid)" stroke-dasharray="2,2"/>
         <line x1="34" y1="26" x2="258" y2="26" stroke="var(--v-c4)" stroke-dasharray="3,2"/>
         <text x="29" y="134" font-size="7.5" fill="var(--v-muted)" text-anchor="end">0%</text>
         <text x="29" y="79" font-size="7.5" fill="var(--v-muted)" text-anchor="end">P50</text>
         <text x="29" y="29" font-size="7.5" font-weight="700" fill="var(--v-c4)" text-anchor="end">P95</text>
         <path d="M34,132 C84,131 118,118 150,76 C178,40 208,28 256,22" fill="none" stroke="var(--v-c6)" stroke-width="2" stroke-dasharray="4,2"/>
         <path d="M34,132 C62,130 82,114 102,76 C122,40 142,27 256,21" fill="none" stroke="var(--v-c1)" stroke-width="2.6"/>
         <line x1="146" y1="26" x2="146" y2="132" stroke="var(--v-c1)" stroke-width="1.2" stroke-dasharray="2,2"/>
         <circle cx="146" cy="26" r="4" fill="var(--v-c1)"/>
         <text x="152" y="38" font-size="7.5" font-weight="700" fill="var(--v-c1)">v2 P95: 140ms</text>
         <text x="254" y="64" font-size="7.5" fill="var(--v-muted)" text-anchor="end">v1 Baseline</text>
         <text x="146" y="145" font-size="7.5" font-weight="700" fill="var(--v-c1)" text-anchor="middle">140ms</text>
         <text x="256" y="145" font-size="7.5" fill="var(--v-muted)" text-anchor="end">500ms</text>`,
        '0–100% ECDF · P50/P95/P99',
        `<line x1="34" y1="26" x2="146" y2="26" stroke="#F59E0B" stroke-width="2"/><line x1="146" y1="26" x2="146" y2="132" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-hier-circle-packing': () =>
      svgStage(
        `<circle cx="98" cy="80" r="56" fill="var(--v-c1)" opacity="0.12" stroke="var(--v-c1)" stroke-width="1.6"/>
         <circle cx="80" cy="72" r="24" fill="var(--v-c1)" opacity="0.85"/>
         <text x="80" y="75" font-size="8" font-weight="700" fill="#FFF" text-anchor="middle">Core AI</text>
         <circle cx="124" cy="68" r="16" fill="var(--v-c1)" opacity="0.62"/>
         <text x="124" y="71" font-size="7" font-weight="700" fill="#FFF" text-anchor="middle">RAG</text>
         <circle cx="106" cy="106" r="17" fill="var(--v-c1)" opacity="0.48"/>
         <text x="106" y="109" font-size="7" font-weight="700" fill="var(--v-ink)" text-anchor="middle">Eval</text>
         <circle cx="206" cy="74" r="42" fill="var(--v-c2)" opacity="0.14" stroke="var(--v-c2)" stroke-width="1.6"/>
         <circle cx="196" cy="68" r="19" fill="var(--v-c2)" opacity="0.84"/>
         <text x="196" y="71" font-size="7.5" font-weight="700" fill="#FFF" text-anchor="middle">Data</text>
         <circle cx="226" cy="84" r="12" fill="var(--v-c2)" opacity="0.55"/>
         <circle cx="198" cy="98" r="9" fill="var(--v-c2)" opacity="0.45"/>
         <circle cx="230" cy="126" r="18" fill="var(--v-c3)" opacity="0.18" stroke="var(--v-c3)" stroke-width="1.4"/>
         <circle cx="230" cy="126" r="10" fill="var(--v-c3)" opacity="0.85"/>`,
        'NESTED CONTAINMENT · √r',
        `<circle cx="98" cy="80" r="58" fill="none" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="3,2"/>`
      ),

    'specimen-viz-net-service-blueprint': () =>
      svgStage(
        `<text x="14" y="28" font-size="7" font-weight="700" fill="var(--v-muted)">USER</text>
         <text x="14" y="62" font-size="7" font-weight="700" fill="var(--v-c1)">FRONT</text>
         <text x="14" y="104" font-size="7" font-weight="700" fill="var(--v-c2)">BACK</text>
         <text x="14" y="136" font-size="7" font-weight="700" fill="var(--v-muted)">INFRA</text>
         <line x1="46" y1="79" x2="264" y2="79" stroke="var(--v-c4)" stroke-width="1.6" stroke-dasharray="4,2"/>
         <text x="262" y="75" font-size="6.6" font-weight="700" fill="var(--v-c4)" text-anchor="end">LINE OF VISIBILITY</text>
         ${[
           [54, 'Discover', 'Landing', 'CDN', 'Analytics'],
           [128, 'Try Demo', 'Chat UI', 'Agent API', 'LLM Pool'],
           [202, 'Checkout', 'Pay Card', 'Billing', 'Ledger DB'],
         ]
          .map(
            ([x, u, f, b, s]) => `
           <rect x="${x}" y="16" width="58" height="18" rx="4" fill="var(--v-surface)" stroke="var(--v-grid)"/><text x="${x + 29}" y="28" font-size="7.2" font-weight="600" fill="var(--v-ink)" text-anchor="middle">${u}</text>
           <rect x="${x}" y="48" width="58" height="18" rx="4" fill="var(--v-c1)"/><text x="${x + 29}" y="60" font-size="7.2" font-weight="700" fill="#FFF" text-anchor="middle">${f}</text>
           <rect x="${x}" y="90" width="58" height="18" rx="4" fill="var(--v-c2)"/><text x="${x + 29}" y="102" font-size="7.2" font-weight="700" fill="#FFF" text-anchor="middle">${b}</text>
           <rect x="${x}" y="122" width="58" height="18" rx="4" fill="var(--v-c6)"/><text x="${x + 29}" y="134" font-size="7" fill="var(--v-ink)" text-anchor="middle">${s}</text>
           <line x1="${x + 29}" y1="34" x2="${x + 29}" y2="48" stroke="var(--v-axis)" stroke-width="1.2"/>
           <line x1="${x + 29}" y1="66" x2="${x + 29}" y2="90" stroke="var(--v-axis)" stroke-width="1.2"/>
         `
          )
          .join('')}`,
        'FRONTSTAGE | BACKSTAGE',
        `<line x1="44" y1="79" x2="266" y2="79" stroke="#F59E0B" stroke-width="2.4"/>`
      ),

    'specimen-viz-spa-decision-tree': () =>
      svgStage(
        `<path d="M140,36 V52 H74 V66 M140,52 H206 V66 M74,90 V106 H46 V118 M74,106 H104 V118 M206,90 V118" fill="none" stroke="var(--v-axis)" stroke-width="1.5"/>
         <rect x="92" y="14" width="96" height="22" rx="6" fill="var(--v-ink)"/>
         <text x="140" y="28" font-size="7.8" font-weight="700" fill="#FFF" text-anchor="middle">Need Live Data?</text>
         <text x="102" y="48" font-size="7" font-weight="700" fill="var(--v-c1)" text-anchor="middle">Yes</text>
         <text x="178" y="48" font-size="7" font-weight="700" fill="var(--v-c4)" text-anchor="middle">No</text>
         <rect x="38" y="66" width="72" height="24" rx="5" fill="var(--v-surface)" stroke="var(--v-c1)" stroke-width="1.5"/>
         <text x="74" y="81" font-size="7.5" font-weight="700" fill="var(--v-ink)" text-anchor="middle">Need Style?</text>
         <rect x="170" y="66" width="72" height="24" rx="5" fill="var(--v-surface)" stroke="var(--v-c2)" stroke-width="1.5"/>
         <text x="206" y="81" font-size="7.5" font-weight="700" fill="var(--v-ink)" text-anchor="middle">Static Fact</text>
         <rect x="18" y="118" width="56" height="22" rx="11" fill="var(--v-c1)"/>
         <text x="46" y="132" font-size="7.5" font-weight="700" fill="#FFF" text-anchor="middle">RAG + FT</text>
         <rect x="80" y="118" width="50" height="22" rx="11" fill="var(--v-c2)"/>
         <text x="105" y="132" font-size="7.5" font-weight="700" fill="#FFF" text-anchor="middle">RAG</text>
         <rect x="170" y="118" width="72" height="22" rx="11" fill="var(--v-c3)"/>
         <text x="206" y="132" font-size="7.5" font-weight="700" fill="#FFF" text-anchor="middle">Prompting</text>`,
        'ACYCLIC MECE → ACTION',
        `<rect x="16" y="115" width="228" height="28" rx="6" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>`
      ),
  };

  window.VIZSpecimens = {
    render(assetRef) {
      const fn = RENDERERS[assetRef];
      if (!fn) {
        return `<div style="padding:16px;font-size:12px;color:#64748B;">Missing VIZ specimen: ${assetRef}</div>`;
      }
      return fn();
    },
    keys() {
      return Object.keys(RENDERERS);
    },
  };
})();

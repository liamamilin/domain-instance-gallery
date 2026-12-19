/* Video & Animation Gallery — 60 Live Animated 16:9 Viewfinder Specimens (v3.0) */
(function () {
  'use strict';

  function frame(content, badge, guideOverlay, bg) {
    const fill = bg || '#13161C';
    return `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${badge}">
      <rect width="320" height="180" fill="${fill}"/>
      ${content}
      <g class="vid-guide-overlay">
        <rect x="16" y="12" width="288" height="156" fill="none" stroke="#F59E0B" stroke-width="0.8" stroke-dasharray="4 3" opacity="0.7"/>
        <line x1="106.7" y1="12" x2="106.7" y2="168" stroke="#F59E0B" stroke-width="0.6" opacity="0.45"/>
        <line x1="213.3" y1="12" x2="213.3" y2="168" stroke="#F59E0B" stroke-width="0.6" opacity="0.45"/>
        <line x1="16" y1="64" x2="304" y2="64" stroke="#F59E0B" stroke-width="0.6" opacity="0.45"/>
        <line x1="16" y1="116" x2="304" y2="116" stroke="#F59E0B" stroke-width="0.6" opacity="0.45"/>
        ${guideOverlay || ''}
      </g>
      <g opacity="0.82">
        <path d="M10 18 L10 10 L18 10 M302 10 L310 10 L310 18 M10 162 L10 170 L18 170 M302 170 L310 170 L310 162" fill="none" stroke="#94A3B8" stroke-width="1.1"/>
        <circle cx="22" cy="21" r="2.6" fill="#EF4444"/>
        <text x="29" y="24" fill="#E2E8F0" font-size="8.5" font-family="ui-monospace,monospace" font-weight="700">${badge}</text>
      </g>
    </svg>`;
  }

  function studioFigure(cx, cy, scale, extraClass) {
    return `<g transform="translate(${cx},${cy}) scale(${scale})" class="${extraClass || ''}">
      <circle cx="0" cy="-26" r="10.5" fill="#F1F5F9"/>
      <path d="M-16,12 C-16,-6 -10,-12 0,-12 C10,-12 16,-6 16,12 L13,44 L-13,44 Z" fill="#CBD5E1"/>
      <rect x="-10" y="44" width="8" height="24" rx="3" fill="#94A3B8"/>
      <rect x="2" y="44" width="8" height="24" rx="3" fill="#94A3B8"/>
    </g>`;
  }

  function studioHorizon(y) {
    return `<rect x="0" y="${y}" width="320" height="${180 - y}" fill="#1E2430"/>
      <line x1="0" y1="${y}" x2="320" y2="${y}" stroke="#334155" stroke-width="1"/>
      <rect x="28" y="${y - 46}" width="32" height="46" fill="#1C222D" stroke="#2D3748" stroke-width="0.8"/>
      <rect x="248" y="${y - 62}" width="44" height="62" fill="#1C222D" stroke="#2D3748" stroke-width="0.8"/>`;
  }

  function cutTimeline(labelA, labelB, splitX, audioOffset) {
    const ax = audioOffset ? splitX + audioOffset : splitX;
    return `<g transform="translate(30,136)">
      <rect x="0" y="0" width="260" height="26" rx="3" fill="#0B0D11" stroke="#334155" stroke-width="0.8"/>
      <rect x="2" y="3" width="${splitX - 3}" height="10" rx="1.5" fill="#3B82F6" opacity="0.85"/>
      <rect x="${splitX + 1}" y="3" width="${257 - splitX}" height="10" rx="1.5" fill="#F59E0B" opacity="0.85"/>
      <text x="8" y="10.5" fill="#FFF" font-size="6.5" font-family="ui-monospace,monospace">${labelA}</text>
      <text x="${splitX + 6}" y="10.5" fill="#111" font-size="6.5" font-family="ui-monospace,monospace" font-weight="700">${labelB}</text>
      <rect x="2" y="16" width="${ax - 3}" height="6" rx="1" fill="#10B981" opacity="0.7"/>
      <rect x="${ax + 1}" y="16" width="${257 - ax}" height="6" rx="1" fill="#34D399" opacity="0.9"/>
      <line x1="0" y1="-3" x2="0" y2="29" stroke="#EF4444" stroke-width="1.5" class="va-playhead"/>
    </g>`;
  }

  function physicsStage(badge, curvePath, animClass, curveLabel, extraContent) {
    return frame(
      `<line x1="48" y1="120" x2="272" y2="120" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
      <circle cx="64" cy="120" r="3" fill="#64748B"/>
      <circle cx="234" cy="120" r="3" fill="#64748B"/>
      <rect x="52" y="108" width="24" height="24" rx="6" fill="#F59E0B" class="${animClass}"/>
      ${extraContent || ''}
      <g transform="translate(216,24)">
        <rect x="0" y="0" width="76" height="54" rx="4" fill="#0B0D11" stroke="#334155" stroke-width="0.9"/>
        <line x1="10" y1="44" x2="66" y2="44" stroke="#334155" stroke-width="0.8"/>
        <line x1="10" y1="44" x2="10" y2="10" stroke="#334155" stroke-width="0.8"/>
        <path d="${curvePath}" fill="none" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/>
        <text x="10" y="51" fill="#94A3B8" font-size="6.5" font-family="ui-monospace,monospace">${curveLabel}</text>
      </g>`,
      badge,
      `<text x="48" y="148" fill="#F59E0B" font-size="8.5" font-family="ui-monospace,monospace">TRAVEL: 170px · ${curveLabel}</text>`
    );
  }

  const RENDERERS = {
    // ==================== 01. SHOT SIZES & ANGLES (10) ====================
    'specimen-vid-shot-ews': () =>
      frame(
        `${studioHorizon(128)}
        <path d="M0,128 L52,82 L104,110 L178,66 L244,104 L320,76 L320,128 Z" fill="#1B2230"/>
        ${studioFigure(160, 114, 0.22, 'va-breathe')}`,
        'EWS · 18mm · <15% SUBJECT',
        `<rect x="148" y="103" width="24" height="26" fill="none" stroke="#38BDF8" stroke-width="1"/>
        <text x="176" y="114" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">13% H</text>`
      ),

    'specimen-vid-shot-ws': () =>
      frame(
        `${studioHorizon(134)}
        ${studioFigure(160, 90, 0.88, 'va-breathe')}`,
        'WS · 28mm · FULL BODY',
        `<line x1="110" y1="58" x2="210" y2="58" stroke="#38BDF8" stroke-width="0.9" stroke-dasharray="3 2"/>
        <line x1="110" y1="150" x2="210" y2="150" stroke="#38BDF8" stroke-width="0.9" stroke-dasharray="3 2"/>
        <text x="215" y="106" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">HEAD→TOE</text>`
      ),

    'specimen-vid-shot-ms': () =>
      frame(
        `${studioHorizon(144)}
        ${studioFigure(160, 122, 1.55, 'va-breathe')}`,
        'MS · 50mm · WAIST-UP',
        `<line x1="90" y1="168" x2="230" y2="168" stroke="#38BDF8" stroke-width="1.4"/>
        <text x="216" y="88" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">WAIST CUT</text>`
      ),

    'specimen-vid-shot-mcu': () =>
      frame(
        `${studioHorizon(154)}
        ${studioFigure(160, 146, 2.25, 'va-breathe')}`,
        'MCU · 65mm · TALKING HEAD',
        `<line x1="16" y1="64" x2="304" y2="64" stroke="#38BDF8" stroke-width="1.1"/>
        <text x="218" y="59" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">EYELINE 33%</text>`
      ),

    'specimen-vid-shot-cu': () =>
      frame(
        `<g class="va-breathe">
          <circle cx="160" cy="96" r="54" fill="#E2E8F0"/>
          <circle cx="141" cy="84" r="5" fill="#1E293B"/>
          <circle cx="179" cy="84" r="5" fill="#1E293B"/>
          <path d="M148,112 Q160,118 172,112" fill="none" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M98,180 C106,144 214,144 222,180 Z" fill="#94A3B8"/>
        </g>`,
        'CU · 85mm · f/2.0',
        `<circle cx="160" cy="94" r="62" fill="none" stroke="#38BDF8" stroke-width="1" stroke-dasharray="4 3"/>
        <text x="228" y="96" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">70% FILL</text>`
      ),

    'specimen-vid-shot-ecu': () =>
      frame(
        `<g class="va-ecu-blink">
          <path d="M40,90 Q160,18 280,90 Q160,162 40,90 Z" fill="#E2E8F0"/>
          <circle cx="160" cy="90" r="34" fill="#334155"/>
          <circle cx="160" cy="90" r="15" fill="#0F172A"/>
          <circle cx="170" cy="80" r="6" fill="#F8FAFC"/>
        </g>`,
        'ECU · 100mm MACRO',
        `<circle cx="160" cy="90" r="38" fill="none" stroke="#38BDF8" stroke-width="1"/>
        <text x="206" y="42" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">MACRO DOF</text>`
      ),

    'specimen-vid-shot-low-angle': () =>
      frame(
        `<rect x="0" y="148" width="320" height="32" fill="#1E2430"/>
        <polygon points="34,148 86,20 112,20 82,148" fill="#1C2331"/>
        <polygon points="286,148 234,20 208,20 238,148" fill="#1C2331"/>
        <g class="va-breathe" transform="translate(160,82) scale(1.25)">
          <circle cx="0" cy="-34" r="11" fill="#F8FAFC"/>
          <polygon points="-24,48 -14,-18 14,-18 24,48" fill="#CBD5E1"/>
        </g>`,
        'LOW ANGLE · +25° HERO',
        `<line x1="34" y1="148" x2="100" y2="12" stroke="#38BDF8" stroke-width="1" stroke-dasharray="3 2"/>
        <line x1="286" y1="148" x2="220" y2="12" stroke="#38BDF8" stroke-width="1" stroke-dasharray="3 2"/>
        <text x="20" y="144" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">LOW HORIZON</text>`
      ),

    'specimen-vid-shot-birds-eye': () =>
      frame(
        `<rect x="28" y="22" width="264" height="136" rx="4" fill="#1C222D" stroke="#334155" stroke-width="1.2"/>
        <rect x="48" y="40" width="94" height="100" rx="3" fill="#E2E8F0"/>
        <line x1="60" y1="58" x2="130" y2="58" stroke="#94A3B8" stroke-width="3"/>
        <line x1="60" y1="72" x2="120" y2="72" stroke="#CBD5E1" stroke-width="2"/>
        <line x1="60" y1="84" x2="126" y2="84" stroke="#CBD5E1" stroke-width="2"/>
        <circle cx="218" cy="64" r="22" fill="#38BDF8" opacity="0.85" class="va-breathe"/>
        <rect x="172" y="102" width="92" height="36" rx="3" fill="#F59E0B" opacity="0.85"/>`,
        'BIRD’S-EYE · 90° TOP-DOWN',
        `<line x1="160" y1="16" x2="160" y2="164" stroke="#38BDF8" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="166" y="34" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">90° PLANAR</text>`
      ),

    'specimen-vid-shot-ots': () =>
      frame(
        `${studioHorizon(144)}
        ${studioFigure(212, 126, 1.55, 'va-breathe')}
        <g opacity="0.92">
          <circle cx="58" cy="84" r="34" fill="#0B0E14"/>
          <path d="M-10,180 C10,118 92,118 116,180 Z" fill="#0B0E14"/>
        </g>`,
        'OTS · 180° EYELINE',
        `<line x1="88" y1="84" x2="196" y2="84" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="4 3"/>
        <text x="116" y="79" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">EYELINE →</text>`
      ),

    'specimen-vid-shot-dutch': () =>
      frame(
        `<g transform="rotate(-17 160 90)">
          <rect x="-40" y="116" width="400" height="120" fill="#1E2430"/>
          <line x1="-40" y1="116" x2="360" y2="116" stroke="#EF4444" stroke-width="1.5"/>
          <rect x="44" y="42" width="38" height="74" fill="#1C222D" stroke="#334155"/>
          <rect x="236" y="32" width="46" height="84" fill="#1C222D" stroke="#334155"/>
          ${studioFigure(160, 88, 1.0, 'va-breathe')}
        </g>`,
        'DUTCH ANGLE · -17° ROLL',
        `<line x1="20" y1="142" x2="300" y2="56" stroke="#EF4444" stroke-width="1.2" stroke-dasharray="4 2"/>
        <text x="206" y="156" fill="#EF4444" font-size="8.5" font-family="ui-monospace,monospace">TILT 17°</text>`
      ),

    // ==================== 02. CAMERA MOVEMENTS (10) ====================
    'specimen-vid-cam-static': () =>
      frame(
        `${studioHorizon(126)}
        <rect x="64" y="54" width="192" height="72" fill="none" stroke="#334155" stroke-width="1.4"/>
        <g class="va-cam-static-dot">${studioFigure(160, 94, 0.72)}</g>`,
        'STATIC · LOCKED TRIPOD',
        `<text x="108" y="42" fill="#38BDF8" font-size="8.5" font-family="ui-monospace,monospace">CAMERA: 0px · INTERNAL MOTION</text>`
      ),

    'specimen-vid-cam-push-in': () =>
      frame(
        `<g class="va-cam-push">
          ${studioHorizon(130)}
          ${studioFigure(160, 102, 1.0)}
        </g>`,
        'DOLLY PUSH-IN · +Z',
        `<path d="M56,36 L86,54 M264,36 L234,54 M56,144 L86,126 M264,144 L234,126" stroke="#38BDF8" stroke-width="1.4"/>
        <text x="122" y="158" fill="#38BDF8" font-size="8.5" font-family="ui-monospace,monospace">→ PUSH IN (+Z)</text>`
      ),

    'specimen-vid-cam-pull-out': () =>
      frame(
        `<g class="va-cam-pull">
          ${studioHorizon(130)}
          ${studioFigure(160, 102, 1.0)}
        </g>`,
        'DOLLY PULL-OUT · -Z',
        `<path d="M86,54 L56,36 M234,54 L264,36 M86,126 L56,144 M234,126 L264,144" stroke="#38BDF8" stroke-width="1.4"/>
        <text x="116" y="158" fill="#38BDF8" font-size="8.5" font-family="ui-monospace,monospace">← PULL OUT (-Z)</text>`
      ),

    'specimen-vid-cam-pan': () =>
      frame(
        `<g class="va-cam-pan">
          <rect x="-80" y="128" width="480" height="52" fill="#1E2430"/>
          <rect x="64" y="64" width="38" height="64" fill="#3B82F6" opacity="0.8"/>
          ${studioFigure(160, 96, 0.78)}
          <rect x="224" y="52" width="42" height="76" fill="#F59E0B" opacity="0.8"/>
        </g>`,
        'HORIZONTAL PAN · YAW',
        `<path d="M78,154 L242,154 M234,149 L242,154 L234,159" fill="none" stroke="#38BDF8" stroke-width="1.4"/>
        <text x="122" y="148" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">PAN L ↔ R</text>`
      ),

    'specimen-vid-cam-tilt': () =>
      frame(
        `<g class="va-cam-tilt">
          <rect x="116" y="-20" width="88" height="220" fill="#1E293B" stroke="#475569" stroke-width="1.2"/>
          <rect x="132" y="8" width="56" height="14" fill="#38BDF8" opacity="0.7"/>
          <rect x="132" y="42" width="56" height="14" fill="#94A3B8" opacity="0.5"/>
          <rect x="132" y="76" width="56" height="14" fill="#94A3B8" opacity="0.5"/>
          <rect x="132" y="110" width="56" height="14" fill="#94A3B8" opacity="0.5"/>
          <rect x="132" y="144" width="56" height="24" fill="#F59E0B" opacity="0.8"/>
        </g>`,
        'VERTICAL TILT · PITCH',
        `<path d="M260,144 L260,36 M255,44 L260,36 L265,44" fill="none" stroke="#38BDF8" stroke-width="1.4"/>
        <text x="222" y="156" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">TILT ↑↓</text>`
      ),

    'specimen-vid-cam-truck': () =>
      frame(
        `<g class="va-truck-bg">
          <rect x="-40" y="128" width="400" height="52" fill="#19202B"/>
          <rect x="30" y="64" width="44" height="64" fill="#232D3F"/>
          <rect x="150" y="54" width="58" height="74" fill="#232D3F"/>
          <rect x="250" y="68" width="48" height="60" fill="#232D3F"/>
        </g>
        <g class="va-truck-mg">${studioFigure(160, 96, 0.85)}</g>
        <g class="va-truck-fg">
          <rect x="52" y="18" width="16" height="162" fill="#0B0E14" opacity="0.85"/>
          <rect x="246" y="18" width="18" height="162" fill="#0B0E14" opacity="0.85"/>
        </g>`,
        'LATERAL TRUCK · PARALLAX',
        `<text x="68" y="158" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">FG 2.5x · MG 1.0x · BG 0.35x</text>`
      ),

    'specimen-vid-cam-orbit': () =>
      frame(
        `<g class="va-orbit-bg">
          <rect x="0" y="126" width="640" height="54" fill="#1B222E"/>
          <rect x="30" y="52" width="26" height="74" fill="#263042"/>
          <rect x="110" y="42" width="32" height="84" fill="#263042"/>
          <rect x="190" y="52" width="26" height="74" fill="#263042"/>
          <rect x="270" y="42" width="32" height="84" fill="#263042"/>
          <rect x="350" y="52" width="26" height="74" fill="#263042"/>
          <rect x="430" y="42" width="32" height="84" fill="#263042"/>
        </g>
        <rect x="132" y="52" width="56" height="86" rx="8" fill="#E2E8F0"/>
        <rect x="148" y="52" width="12" height="86" fill="#FFFFFF" class="va-orbit-shine"/>`,
        '360° ARC ORBIT',
        `<ellipse cx="160" cy="144" rx="76" ry="14" fill="none" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="4 3"/>
        <text x="122" y="166" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">CENTER LOCKED</text>`
      ),

    'specimen-vid-cam-crane': () =>
      frame(
        `<g class="va-crane-scene">
          ${studioHorizon(126)}
          <rect x="76" y="96" width="168" height="30" fill="#253042"/>
          ${studioFigure(160, 94, 0.78)}
        </g>`,
        'CRANE / JIB RISE',
        `<path d="M274,148 Q274,80 232,38" fill="none" stroke="#38BDF8" stroke-width="1.5"/>
        <text x="206" y="34" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">+Y ASCENT</text>`
      ),

    'specimen-vid-cam-dolly-zoom': () =>
      frame(
        `<g class="va-dolly-bg">
          <rect x="-40" y="-20" width="400" height="220" fill="#171D28"/>
          <rect x="36" y="26" width="248" height="128" fill="none" stroke="#38BDF8" stroke-width="1.5" opacity="0.6"/>
          <rect x="68" y="44" width="184" height="92" fill="none" stroke="#38BDF8" stroke-width="1.2" opacity="0.45"/>
          <line x1="0" y1="0" x2="160" y2="90" stroke="#334155" stroke-width="1"/>
          <line x1="320" y1="0" x2="160" y2="90" stroke="#334155" stroke-width="1"/>
          <line x1="0" y1="180" x2="160" y2="90" stroke="#334155" stroke-width="1"/>
          <line x1="320" y1="180" x2="160" y2="90" stroke="#334155" stroke-width="1"/>
        </g>
        ${studioFigure(160, 100, 0.92)}`,
        'DOLLY ZOOM · VERTIGO',
        `<text x="72" y="160" fill="#EF4444" font-size="8" font-family="ui-monospace,monospace">FG CONSTANT · BG WARP</text>`
      ),

    'specimen-vid-cam-handheld': () =>
      frame(
        `<g class="va-handheld">
          ${studioHorizon(130)}
          ${studioFigure(160, 102, 1.05)}
        </g>`,
        'HANDHELD · VERITÉ DRIFT',
        `<path d="M148,148 C154,142 166,154 172,148 C166,142 154,154 148,148 Z" fill="none" stroke="#38BDF8" stroke-width="1.1"/>
        <text x="108" y="164" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">ORGANIC DRIFT</text>`
      ),

    // ==================== 03. EDITING CUTS & TRANSITIONS (9) ====================
    'specimen-vid-edit-hard-cut': () =>
      frame(
        `<g class="va-hard-a">
          <rect x="30" y="30" width="260" height="96" rx="4" fill="#1E3A5F"/>
          ${studioFigure(160, 92, 0.68)}
          <text x="42" y="48" fill="#93C5FD" font-size="10" font-family="ui-monospace,monospace" font-weight="700">SHOT A · WS</text>
        </g>
        <g class="va-hard-b">
          <rect x="30" y="30" width="260" height="96" rx="4" fill="#422006"/>
          <circle cx="160" cy="78" r="28" fill="#FDE68A"/>
          <text x="42" y="48" fill="#FCD34D" font-size="10" font-family="ui-monospace,monospace" font-weight="700">SHOT B · CU</text>
        </g>
        ${cutTimeline('SHOT A', 'SHOT B', 130, 0)}`,
        'HARD CUT · 0 FRAMES',
        `<line x1="160" y1="30" x2="160" y2="164" stroke="#EF4444" stroke-width="1" stroke-dasharray="3 2"/>`
      ),

    'specimen-vid-edit-jl-cut': () =>
      frame(
        `<g>
          <rect x="30" y="30" width="260" height="96" rx="4" fill="#1E3A5F"/>
          <text x="42" y="48" fill="#93C5FD" font-size="9.5" font-family="ui-monospace,monospace" font-weight="700">VIDEO A (SPEAKER)</text>
          <circle cx="110" cy="84" r="20" fill="#CBD5E1"/>
        </g>
        <g class="va-jl-vid-b">
          <rect x="30" y="30" width="260" height="96" rx="4" fill="#3B250B"/>
          <text x="42" y="48" fill="#FCD34D" font-size="9.5" font-family="ui-monospace,monospace" font-weight="700">VIDEO B (B-ROLL CUT)</text>
          <rect x="174" y="62" width="76" height="44" rx="4" fill="#F59E0B"/>
        </g>
        <g class="va-jl-aud-b">
          <rect x="194" y="38" width="84" height="16" rx="8" fill="#10B981"/>
          <text x="204" y="49" fill="#052E16" font-size="7.5" font-family="ui-monospace,monospace" font-weight="700">AUDIO B EARLY</text>
        </g>
        ${cutTimeline('VID A', 'VID B', 143, -52)}`,
        'J-CUT · AUDIO BRIDGE',
        `<text x="86" y="130" fill="#34D399" font-size="8" font-family="ui-monospace,monospace">AUDIO LEADS VIDEO (-0.8s)</text>`
      ),

    'specimen-vid-edit-match-cut': () =>
      frame(
        `<g class="va-match-a">
          <rect x="30" y="30" width="260" height="96" rx="4" fill="#1C2434"/>
          <circle cx="160" cy="78" r="28" fill="#F59E0B"/>
          <circle cx="160" cy="78" r="22" fill="#78350F"/>
          <text x="42" y="48" fill="#FCD34D" font-size="9" font-family="ui-monospace,monospace">SHOT A · COFFEE CUP</text>
        </g>
        <g class="va-match-b">
          <rect x="30" y="30" width="260" height="96" rx="4" fill="#0F172A"/>
          <circle cx="160" cy="78" r="28" fill="#38BDF8"/>
          <circle cx="160" cy="78" r="14" fill="#0284C7"/>
          <text x="42" y="48" fill="#7DD3FC" font-size="9" font-family="ui-monospace,monospace">SHOT B · CAMERA LENS</text>
        </g>
        ${cutTimeline('CIRCLE A', 'CIRCLE B', 130, 0)}`,
        'GRAPHIC MATCH CUT',
        `<circle cx="160" cy="78" r="30" fill="none" stroke="#EF4444" stroke-width="1.2" stroke-dasharray="3 2"/>`
      ),

    'specimen-vid-edit-jump-cut': () =>
      frame(
        `<rect x="30" y="30" width="260" height="96" rx="4" fill="#1B202C"/>
        <g class="va-jump-subj">${studioFigure(160, 94, 0.72)}</g>
        <g transform="translate(30,136)">
          <rect x="0" y="0" width="260" height="24" rx="3" fill="#0B0D11" stroke="#334155" stroke-width="0.8"/>
          <rect x="4" y="4" width="56" height="16" rx="2" fill="#38BDF8"/>
          <rect x="64" y="4" width="56" height="16" rx="2" fill="#38BDF8"/>
          <rect x="124" y="4" width="60" height="16" rx="2" fill="#38BDF8"/>
          <rect x="188" y="4" width="68" height="16" rx="2" fill="#38BDF8"/>
          <line x1="0" y1="-3" x2="0" y2="27" stroke="#EF4444" stroke-width="1.5" class="va-playhead"/>
        </g>`,
        'RHYTHMIC JUMP CUT',
        `<text x="92" y="131" fill="#F59E0B" font-size="8" font-family="ui-monospace,monospace">DEAD AIR REMOVED · SAME AXIS</text>`
      ),

    'specimen-vid-edit-smash-cut': () =>
      frame(
        `<g class="va-smash-a">
          <rect x="30" y="30" width="260" height="96" rx="4" fill="#090B0E"/>
          <circle cx="160" cy="78" r="8" fill="#475569"/>
          <text x="42" y="48" fill="#64748B" font-size="9" font-family="ui-monospace,monospace">SILENCE · DARK</text>
        </g>
        <g class="va-smash-b">
          <rect x="30" y="30" width="260" height="96" rx="4" fill="#FEF08A"/>
          <polygon points="160,38 176,72 212,78 176,84 160,118 144,84 108,78 144,72" fill="#DC2626"/>
          <text x="42" y="48" fill="#991B1B" font-size="9" font-family="ui-monospace,monospace" font-weight="800">IMPACT · BRIGHT!</text>
        </g>
        ${cutTimeline('QUIET', 'SMASH!', 156, 0)}`,
        'SMASH CUT · CONTRAST',
        `<text x="116" y="131" fill="#EF4444" font-size="8" font-family="ui-monospace,monospace">EXTREME POLARITY FLIP</text>`
      ),

    'specimen-vid-edit-dissolve': () =>
      frame(
        `<rect x="30" y="30" width="260" height="96" rx="4" fill="#1E3A5F"/>
        <circle cx="112" cy="78" r="24" fill="#93C5FD"/>
        <g class="va-dissolve-b">
          <rect x="30" y="30" width="260" height="96" rx="4" fill="#581C87"/>
          <rect x="176" y="54" width="52" height="48" rx="6" fill="#F0ABFC"/>
        </g>
        ${cutTimeline('SHOT A', 'CROSS DISSOLVE', 110, 40)}`,
        'CROSS DISSOLVE · 1.2s',
        `<text x="98" y="131" fill="#C084FC" font-size="8" font-family="ui-monospace,monospace">OPACITY OVERLAP 36F</text>`
      ),

    'specimen-vid-edit-dip-black': () =>
      frame(
        `<rect x="30" y="30" width="260" height="96" rx="4" fill="#000000"/>
        <g class="va-dip-a">
          <rect x="30" y="30" width="260" height="96" rx="4" fill="#1E293B"/>
          <text x="118" y="82" fill="#E2E8F0" font-size="11" font-family="ui-monospace,monospace" font-weight="700">CHAPTER 01</text>
        </g>
        <g class="va-dip-b">
          <rect x="30" y="30" width="260" height="96" rx="4" fill="#14532D"/>
          <text x="118" y="82" fill="#BBF7D0" font-size="11" font-family="ui-monospace,monospace" font-weight="700">CHAPTER 02</text>
        </g>
        ${cutTimeline('CH 01', 'BLACK → CH 02', 130, 0)}`,
        'DIP TO BLACK · BREATHER',
        `<text x="114" y="131" fill="#94A3B8" font-size="8" font-family="ui-monospace,monospace">0.4s SILENT HOLD</text>`
      ),

    'specimen-vid-edit-whip-wipe': () =>
      frame(
        `<clipPath id="whipClip"><rect x="30" y="30" width="260" height="96" rx="4"/></clipPath>
        <rect x="30" y="30" width="260" height="96" rx="4" fill="#0F172A"/>
        <g clip-path="url(#whipClip)">
          <g class="va-whip-a">
            <rect x="30" y="30" width="260" height="96" fill="#0284C7"/>
            <text x="116" y="83" fill="#FFF" font-size="12" font-family="ui-monospace,monospace" font-weight="800">SCENE A →</text>
          </g>
          <g class="va-whip-b">
            <rect x="30" y="30" width="260" height="96" fill="#EA580C"/>
            <text x="116" y="83" fill="#FFF" font-size="12" font-family="ui-monospace,monospace" font-weight="800">→ SCENE B</text>
          </g>
        </g>
        ${cutTimeline('WHIP OUT', 'SNAP IN', 130, 0)}`,
        'WHIP-PAN WIPE · 8F',
        `<path d="M90,78 L230,78 M220,72 L230,78 L220,84" fill="none" stroke="#FFF" stroke-width="1.5"/>`
      ),

    'specimen-vid-edit-speed-ramp': () =>
      frame(
        `<path d="M40,118 C85,118 115,44 160,44 C205,44 235,118 280,118" fill="none" stroke="#38BDF8" stroke-width="2.2"/>
        <text x="42" y="132" fill="#94A3B8" font-size="7.5" font-family="ui-monospace,monospace">0.4x SLOW</text>
        <text x="136" y="38" fill="#F59E0B" font-size="8" font-family="ui-monospace,monospace" font-weight="700">800% SURGE</text>
        <text x="234" y="132" fill="#94A3B8" font-size="7.5" font-family="ui-monospace,monospace">0.5x LAND</text>
        <line x1="40" y1="148" x2="280" y2="148" stroke="#334155" stroke-width="2"/>
        <circle cx="54" cy="148" r="7" fill="#F59E0B" class="va-speed-ramp-bar"/>`,
        'SPEED RAMP · TIME REMAP',
        `<line x1="160" y1="44" x2="160" y2="148" stroke="#F59E0B" stroke-width="0.9" stroke-dasharray="3 2"/>`
      ),

    // ==================== 04. MOTION PHYSICS & EASING (7) ====================
    'specimen-vid-phys-linear': () =>
      physicsStage('LINEAR · CONSTANT', 'M10,44 L66,10', 'va-phys-linear', 'linear (0,0,1,1)'),

    'specimen-vid-phys-ease-out': () =>
      physicsStage('EXPO EASE-OUT', 'M10,44 C18,10 28,10 66,10', 'va-phys-ease-out', 'bezier(.16,1,.3,1)'),

    'specimen-vid-phys-ease-in-out': () =>
      physicsStage('S-CURVE EASE-IN-OUT', 'M10,44 C42,44 34,10 66,10', 'va-phys-ease-in-out', 'bezier(.65,0,.35,1)'),

    'specimen-vid-phys-spring': () =>
      physicsStage('SPRING OVERSHOOT', 'M10,44 C26,6 42,2 50,14 C56,11 60,10 66,10', 'va-phys-spring', 'spring 260/20'),

    'specimen-vid-phys-anticipation': () =>
      physicsStage(
        'ANTICIPATION + FOLLOW',
        'M10,44 C18,52 24,48 36,16 C48,6 56,10 66,10',
        'va-phys-anticipation',
        'recoil + lag',
        `<circle cx="64" cy="96" r="6" fill="#38BDF8" class="va-phys-follow"/>`
      ),

    'specimen-vid-phys-squash-stretch': () =>
      frame(
        `<line x1="48" y1="146" x2="272" y2="146" stroke="#334155" stroke-width="2"/>
        <circle cx="160" cy="130" r="18" fill="#F59E0B" class="va-phys-squash"/>`,
        'SQUASH & STRETCH',
        `<text x="86" y="42" fill="#38BDF8" font-size="8.5" font-family="ui-monospace,monospace">VOLUME CONSERVED: W × H ≈ 1</text>`
      ),

    'specimen-vid-phys-stepped-12fps': () =>
      physicsStage(
        'STEPPED · 12FPS ON-TWOS',
        'M10,44 L22,44 L22,33 L36,33 L36,22 L50,22 L50,10 L66,10',
        'va-phys-stepped',
        'steps(9, end)'
      ),

    // ==================== 05. ANIMATION & KINETIC STYLES (8) ====================
    'specimen-vid-style-swiss-editorial': () =>
      frame(
        `<rect x="0" y="0" width="320" height="180" fill="#F5F2EB"/>
        <line x1="24" y1="46" x2="296" y2="46" stroke="#18181B" stroke-width="1.2" class="va-swiss-line"/>
        <line x1="24" y1="142" x2="296" y2="142" stroke="#18181B" stroke-width="0.8" class="va-swiss-line"/>
        <clipPath id="swClip"><rect x="24" y="54" width="272" height="78"/></clipPath>
        <g clip-path="url(#swClip)" class="va-swiss-text">
          <text x="26" y="76" fill="#C83E2B" font-size="9" font-family="ui-monospace,monospace" font-weight="700">01 / ARCHIVAL GRID</text>
          <text x="26" y="106" fill="#141414" font-size="24" font-family="-apple-system,sans-serif" font-weight="800">SWISS MOTION</text>
          <text x="26" y="124" fill="#57534E" font-size="9.5" font-family="-apple-system,sans-serif">1px rules · clip-mask reveal · zero bounce</text>
        </g>`,
        'SWISS EDITORIAL',
        `<rect x="24" y="46" width="272" height="96" fill="none" stroke="#C83E2B" stroke-width="0.9" stroke-dasharray="3 2"/>`,
        '#F5F2EB'
      ),

    'specimen-vid-style-kinetic-type': () =>
      frame(
        `<g class="va-kin-1">
          <rect x="0" y="0" width="320" height="180" fill="#111111"/>
          <text x="160" y="104" text-anchor="middle" fill="#FFFFFF" font-size="38" font-family="-apple-system,sans-serif" font-weight="900">FASTER.</text>
        </g>
        <g class="va-kin-2">
          <rect x="0" y="0" width="320" height="180" fill="#F59E0B"/>
          <text x="160" y="104" text-anchor="middle" fill="#111111" font-size="38" font-family="-apple-system,sans-serif" font-weight="900">SHARPER.</text>
        </g>
        <g class="va-kin-3">
          <rect x="0" y="0" width="320" height="180" fill="#FFFFFF"/>
          <text x="160" y="104" text-anchor="middle" fill="#111111" font-size="38" font-family="-apple-system,sans-serif" font-weight="900">NOW.</text>
        </g>`,
        'KINETIC TYPE · BEAT LOCK',
        `<text x="100" y="156" fill="#EF4444" font-size="8.5" font-family="ui-monospace,monospace">AUDIO-SYNC INVERT</text>`
      ),

    'specimen-vid-style-line-infographic': () =>
      frame(
        `<line x1="42" y1="142" x2="282" y2="142" stroke="#475569" stroke-width="1.2"/>
        <line x1="42" y1="142" x2="42" y2="38" stroke="#475569" stroke-width="1.2"/>
        <path d="M46,126 L102,112 L152,120 L214,68 L272,48" fill="none" stroke="#38BDF8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="va-line-draw"/>
        <circle cx="214" cy="68" r="4.5" fill="#F59E0B"/>
        <circle cx="272" cy="48" r="5" fill="#38BDF8"/>
        <text x="224" y="64" fill="#FCD34D" font-size="9" font-family="ui-monospace,monospace" font-weight="700">+142%</text>`,
        'LINE-DRAW INFOGRAPHIC',
        `<text x="56" y="54" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">STROKE-DASHOFFSET SEQ</text>`
      ),

    'specimen-vid-style-isometric-explode': () =>
      frame(
        `<g transform="translate(160,94)">
          <g class="va-iso-bot">
            <polygon points="0,12 64,-18 0,-48 -64,-18" fill="#1E293B" stroke="#475569" stroke-width="1.2" transform="translate(0,26)"/>
          </g>
          <polygon points="0,12 64,-18 0,-48 -64,-18" fill="#0369A1" stroke="#38BDF8" stroke-width="1.3" transform="translate(0,14)"/>
          <g class="va-iso-top">
            <polygon points="0,12 64,-18 0,-48 -64,-18" fill="#F59E0B" stroke="#FEF08A" stroke-width="1.3" transform="translate(0,2)"/>
          </g>
        </g>`,
        'ISOMETRIC 30° EXPLODE',
        `<line x1="160" y1="24" x2="160" y2="158" stroke="#38BDF8" stroke-width="1" stroke-dasharray="3 2"/>
        <text x="168" y="34" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">Z-AXIS STACK</text>`
      ),

    'specimen-vid-style-parallax-25d': () =>
      frame(
        `<g class="va-truck-bg">
          <path d="M-20,140 L70,62 L150,104 L238,52 L340,120 L340,180 L-20,180 Z" fill="#1E293B"/>
        </g>
        <g class="va-truck-mg">
          <circle cx="160" cy="86" r="24" fill="#F59E0B" opacity="0.9"/>
          <path d="M-20,152 L90,106 L190,136 L340,98 L340,180 L-20,180 Z" fill="#334155"/>
        </g>
        <g class="va-truck-fg">
          <path d="M-20,168 L110,136 L220,156 L340,132 L340,180 L-20,180 Z" fill="#0F172A"/>
        </g>`,
        '2.5D MULTI-PLANE PARALLAX',
        `<text x="64" y="42" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">3 CUTOUT PLANES · DIFFERENTIAL SPEED</text>`
      ),

    'specimen-vid-style-cel-frame': () =>
      frame(
        `<rect x="0" y="0" width="320" height="180" fill="#FBF7EE"/>
        <g class="va-cel-boil">
          <path d="M116,128 C112,84 128,48 162,48 C198,48 210,86 204,128 Z" fill="#FBBF24" stroke="#1C1917" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="148" cy="86" r="4" fill="#1C1917"/>
          <circle cx="174" cy="86" r="4" fill="#1C1917"/>
          <path d="M150,102 Q161,112 172,102" fill="none" stroke="#1C1917" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M72,130 Q160,125 248,131" fill="none" stroke="#1C1917" stroke-width="2.4" stroke-linecap="round"/>
        </g>`,
        'CEL · 12FPS LINE BOIL',
        `<text x="86" y="158" fill="#B45309" font-size="8.5" font-family="ui-monospace,monospace">3-FRAME ORGANIC BOIL</text>`,
        '#FBF7EE'
      ),

    'specimen-vid-style-liquid-morph': () =>
      frame(
        `<defs>
          <filter id="goo"><feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"/></filter>
        </defs>
        <g filter="url(#goo)">
          <circle cx="160" cy="90" r="28" fill="#38BDF8" class="va-liquid-a"/>
          <circle cx="160" cy="90" r="24" fill="#818CF8" class="va-liquid-b"/>
        </g>`,
        'LIQUID / METABALL MORPH',
        `<text x="84" y="156" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">SURFACE-TENSION COHESION</text>`
      ),

    'specimen-vid-style-glitch-analog': () =>
      frame(
        `<g opacity="0.18">
          <line x1="0" y1="30" x2="320" y2="30" stroke="#94A3B8" stroke-width="1"/>
          <line x1="0" y1="60" x2="320" y2="60" stroke="#94A3B8" stroke-width="1"/>
          <line x1="0" y1="90" x2="320" y2="90" stroke="#94A3B8" stroke-width="1"/>
          <line x1="0" y1="120" x2="320" y2="120" stroke="#94A3B8" stroke-width="1"/>
          <line x1="0" y1="150" x2="320" y2="150" stroke="#94A3B8" stroke-width="1"/>
        </g>
        <text x="160" y="102" text-anchor="middle" fill="#EF4444" font-size="34" font-family="ui-monospace,monospace" font-weight="900" class="va-glitch-r">SIGNAL</text>
        <text x="160" y="102" text-anchor="middle" fill="#22D3EE" font-size="34" font-family="ui-monospace,monospace" font-weight="900" class="va-glitch-c">SIGNAL</text>
        <text x="160" y="102" text-anchor="middle" fill="#F8FAFC" font-size="34" font-family="ui-monospace,monospace" font-weight="900">SIGNAL</text>`,
        'VHS / RGB GLITCH',
        `<text x="86" y="156" fill="#22D3EE" font-size="8" font-family="ui-monospace,monospace">RGB SPLIT + CRT SCAN</text>`
      ),

    // ==================== v2.0 NEW LIVE SPECIMENS (10) ====================
    'specimen-vid-shot-pov': () =>
      frame(
        `${studioHorizon(108)}
        <rect x="114" y="54" width="92" height="58" rx="6" fill="#1E293B" stroke="#38BDF8" stroke-width="1.4"/>
        <rect x="124" y="64" width="72" height="32" rx="3" fill="#0F172A"/>
        <g class="va-breathe">
          <path d="M24,180 L76,126 C84,118 96,122 98,134 L82,180 Z" fill="#CBD5E1"/>
          <path d="M296,180 L244,126 C236,118 224,122 222,134 L238,180 Z" fill="#CBD5E1"/>
        </g>`,
        'FIRST-PERSON POV · 24mm',
        `<path d="M160,90 L88,136 M160,90 L232,136" stroke="#38BDF8" stroke-width="1" stroke-dasharray="3 2"/>
        <text x="112" y="160" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">1ST-PERSON HANDS</text>`
      ),

    'specimen-vid-shot-high-angle': () =>
      frame(
        `<polygon points="24,164 68,54 252,54 296,164" fill="#1E293B" stroke="#334155" stroke-width="1.2"/>
        <polygon points="94,132 114,72 206,72 226,132" fill="#0F172A" stroke="#38BDF8" stroke-width="1.2" class="va-breathe"/>
        <rect x="122" y="84" width="76" height="34" rx="2" fill="#38BDF8" opacity="0.25"/>
        <circle cx="242" cy="116" r="14" fill="#F59E0B" opacity="0.85"/>`,
        'HIGH ANGLE · -38° DESK',
        `<line x1="68" y1="54" x2="24" y2="164" stroke="#38BDF8" stroke-width="1" stroke-dasharray="3 2"/>
        <line x1="252" y1="54" x2="296" y2="164" stroke="#38BDF8" stroke-width="1" stroke-dasharray="3 2"/>
        <text x="114" y="42" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">-38° ANGLED 3D</text>`
      ),

    'specimen-vid-cam-rack-focus': () =>
      frame(
        `${studioHorizon(134)}
        <g class="va-rack-bg">
          ${studioFigure(216, 102, 0.92)}
        </g>
        <g class="va-rack-fg">
          <rect x="52" y="64" width="54" height="84" rx="8" fill="#F59E0B" stroke="#FEF08A" stroke-width="1.5"/>
          <circle cx="79" cy="96" r="10" fill="#78350F"/>
        </g>`,
        'RACK FOCUS · f/1.8 PULL',
        `<path d="M92,156 L216,156 M208,151 L216,156 L208,161" fill="none" stroke="#38BDF8" stroke-width="1.3"/>
        <text x="110" y="150" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">FG ↔ BG FOCUS</text>`
      ),

    'specimen-vid-cam-fpv': () =>
      frame(
        `<g class="va-fpv-tunnel">
          <rect x="16" y="10" width="288" height="160" fill="none" stroke="#334155" stroke-width="2"/>
          <rect x="56" y="34" width="208" height="112" fill="none" stroke="#38BDF8" stroke-width="1.8" opacity="0.75"/>
          <rect x="96" y="56" width="128" height="68" fill="none" stroke="#F59E0B" stroke-width="1.8" opacity="0.9"/>
          <line x1="0" y1="0" x2="160" y2="90" stroke="#475569" stroke-width="1"/>
          <line x1="320" y1="0" x2="160" y2="90" stroke="#475569" stroke-width="1"/>
          <line x1="0" y1="180" x2="160" y2="90" stroke="#475569" stroke-width="1"/>
          <line x1="320" y1="180" x2="160" y2="90" stroke="#475569" stroke-width="1"/>
        </g>`,
        'FPV FLY-THROUGH · 16mm',
        `<text x="98" y="160" fill="#F59E0B" font-size="8" font-family="ui-monospace,monospace">DIVE + BANK ROLL</text>`
      ),

    'specimen-vid-edit-cross-cut': () =>
      frame(
        `<g class="va-cross-a">
          <rect x="30" y="30" width="260" height="96" rx="4" fill="#1E3A5F"/>
          <circle cx="110" cy="78" r="22" fill="#38BDF8"/>
          <text x="146" y="83" fill="#E0F2FE" font-size="11" font-family="ui-monospace,monospace" font-weight="800">LINE A · STAGE</text>
        </g>
        <g class="va-cross-b">
          <rect x="30" y="30" width="260" height="96" rx="4" fill="#7C2D12"/>
          <rect x="88" y="58" width="42" height="40" rx="5" fill="#F59E0B"/>
          <text x="146" y="83" fill="#FEF3C7" font-size="11" font-family="ui-monospace,monospace" font-weight="800">LINE B · BACKSTAGE</text>
        </g>
        <g transform="translate(30,136)">
          <rect x="0" y="0" width="260" height="24" rx="3" fill="#0B0D11" stroke="#334155" stroke-width="0.8"/>
          <rect x="3" y="4" width="70" height="16" fill="#3B82F6"/>
          <rect x="75" y="4" width="66" height="16" fill="#F59E0B"/>
          <rect x="143" y="4" width="42" height="16" fill="#3B82F6"/>
          <rect x="187" y="4" width="34" height="16" fill="#F59E0B"/>
          <rect x="223" y="4" width="18" height="16" fill="#3B82F6"/>
          <rect x="243" y="4" width="14" height="16" fill="#F59E0B"/>
          <line x1="0" y1="-3" x2="0" y2="27" stroke="#EF4444" stroke-width="1.5" class="va-playhead"/>
        </g>`,
        'CROSS-CUT · PARALLEL',
        `<text x="86" y="131" fill="#F59E0B" font-size="8" font-family="ui-monospace,monospace">A ↔ B ACCELERATING CUTS</text>`
      ),

    'specimen-vid-edit-split-screen': () =>
      frame(
        `<rect x="24" y="30" width="134" height="122" rx="3" fill="#1E293B"/>
        <rect x="162" y="30" width="134" height="122" rx="3" fill="#0F172A"/>
        <line x1="160" y1="26" x2="160" y2="156" stroke="#F8FAFC" stroke-width="2"/>
        <text x="34" y="46" fill="#94A3B8" font-size="8.5" font-family="ui-monospace,monospace" font-weight="700">BEFORE</text>
        <text x="172" y="46" fill="#38BDF8" font-size="8.5" font-family="ui-monospace,monospace" font-weight="700">AFTER (AI)</text>
        <rect x="44" y="76" width="94" height="44" rx="4" fill="#475569" class="va-breathe"/>
        <rect x="182" y="64" width="94" height="68" rx="4" fill="#0284C7" class="va-breathe"/>`,
        'SPLIT-SCREEN · 50/50 SYNC',
        `<text x="114" y="166" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">FRAME-LOCKED SYNC</text>`
      ),

    'specimen-vid-phys-ease-in': () =>
      physicsStage('EXPO EASE-IN · EXIT', 'M10,44 C46,44 58,44 66,10', 'va-phys-ease-in', 'bezier(.7,0,.84,0)'),

    'specimen-vid-phys-stagger': () =>
      frame(
        `<rect x="54" y="44" width="212" height="18" rx="4" fill="#38BDF8" class="va-stagger-1"/>
        <rect x="54" y="70" width="184" height="18" rx="4" fill="#818CF8" class="va-stagger-2"/>
        <rect x="54" y="96" width="198" height="18" rx="4" fill="#F59E0B" class="va-stagger-3"/>
        <rect x="54" y="122" width="160" height="18" rx="4" fill="#10B981" class="va-stagger-4"/>`,
        'STAGGER · +55ms CASCADE',
        `<text x="54" y="156" fill="#F59E0B" font-size="8" font-family="ui-monospace,monospace">0ms → 55ms → 110ms → 165ms</text>`
      ),

    'specimen-vid-style-stop-motion': () =>
      frame(
        `<rect x="0" y="0" width="320" height="180" fill="#EAE3D2"/>
        <g class="va-stop-cutout">
          <polygon points="122,126 142,58 198,66 184,132" fill="#000000" opacity="0.16" transform="translate(5,6)"/>
          <polygon points="118,128 138,54 202,62 186,134" fill="#FFFFFF"/>
          <polygon points="124,122 142,60 194,68 180,128" fill="#E11D48"/>
          <circle cx="160" cy="92" r="14" fill="#FDE047"/>
        </g>`,
        'STOP-MOTION · CUTOUT 10FPS',
        `<text x="82" y="158" fill="#9F1239" font-size="8.5" font-family="ui-monospace,monospace">PAPER EDGE + STEPPED HOP</text>`,
        '#EAE3D2'
      ),

    'specimen-vid-style-ui-motion': () =>
      frame(
        `<rect x="44" y="28" width="232" height="124" rx="8" fill="#0F172A" stroke="#334155" stroke-width="1.2"/>
        <rect x="58" y="42" width="104" height="22" rx="4" fill="#2563EB"/>
        <text x="72" y="56" fill="#FFF" font-size="8.5" font-family="-apple-system,sans-serif" font-weight="700">Generate Report</text>
        <g class="va-ui-panel">
          <rect x="58" y="74" width="204" height="64" rx="5" fill="#1E293B" stroke="#38BDF8" stroke-width="1"/>
          <rect x="70" y="86" width="84" height="10" rx="2" fill="#38BDF8"/>
          <rect x="70" y="104" width="150" height="8" rx="2" fill="#64748B"/>
          <rect x="70" y="118" width="118" height="8" rx="2" fill="#475569"/>
        </g>
        <g class="va-ui-cursor" transform="translate(180,82)">
          <polygon points="0,0 0,16 5,12 9,19 12,17 8,10 14,10" fill="#FFFFFF" stroke="#0F172A" stroke-width="1"/>
        </g>`,
        'UI / SAAS PRODUCT MOTION',
        `<text x="64" y="166" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">CURSOR → CLICK → CARD REVEAL</text>`
      ),

    // ==================== v3.0 NEW LIVE SPECIMENS (6) ====================
    'specimen-vid-shot-two-shot': () =>
      frame(
        `${studioHorizon(144)}
        ${studioFigure(104, 126, 1.38, 'va-breathe')}
        ${studioFigure(216, 126, 1.38, 'va-breathe')}
        <path d="M126,76 Q160,64 194,76" fill="none" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.7"/>`,
        'TWO-SHOT · 40mm DIALOGUE',
        `<line x1="104" y1="24" x2="104" y2="164" stroke="#38BDF8" stroke-width="1" stroke-dasharray="3 2"/>
        <line x1="216" y1="24" x2="216" y2="164" stroke="#38BDF8" stroke-width="1" stroke-dasharray="3 2"/>
        <text x="122" y="48" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">EQUAL THIRDS</text>`
      ),

    'specimen-vid-cam-whip-pan': () =>
      frame(
        `<clipPath id="whipPanClip"><rect x="20" y="26" width="280" height="118" rx="4"/></clipPath>
        <rect x="20" y="26" width="280" height="118" rx="4" fill="#0B0E14" stroke="#334155" stroke-width="1"/>
        <g clip-path="url(#whipPanClip)">
          <g class="va-whip-pan-strip">
            <rect x="20" y="26" width="280" height="118" fill="#1E3A5F"/>
            ${studioFigure(160, 100, 0.78)}
            <text x="34" y="46" fill="#93C5FD" font-size="9.5" font-family="ui-monospace,monospace" font-weight="700">BEAT A</text>
            <line x1="300" y1="56" x2="340" y2="56" stroke="#E2E8F0" stroke-width="3" opacity="0.7"/>
            <line x1="300" y1="86" x2="340" y2="86" stroke="#F59E0B" stroke-width="4" opacity="0.85"/>
            <line x1="300" y1="116" x2="340" y2="116" stroke="#38BDF8" stroke-width="3" opacity="0.7"/>
            <rect x="340" y="26" width="280" height="118" fill="#451A03"/>
            <rect x="446" y="58" width="68" height="58" rx="8" fill="#F59E0B"/>
            <text x="354" y="46" fill="#FCD34D" font-size="9.5" font-family="ui-monospace,monospace" font-weight="700">BEAT B (LOCK)</text>
          </g>
        </g>`,
        'WHIP PAN · 6F BLUR',
        `<path d="M76,158 L244,158 M234,152 L244,158 L234,164" fill="none" stroke="#F59E0B" stroke-width="1.5"/>
        <text x="108" y="154" fill="#F59E0B" font-size="8" font-family="ui-monospace,monospace">120–220ms SWISH</text>`
      ),

    'specimen-vid-edit-invisible-cut': () =>
      frame(
        `<clipPath id="invisClip"><rect x="30" y="30" width="260" height="96" rx="4"/></clipPath>
        <g clip-path="url(#invisClip)">
          <rect x="30" y="30" width="260" height="96" fill="#1E3A5F"/>
          <circle cx="116" cy="78" r="22" fill="#93C5FD"/>
          <text x="42" y="48" fill="#93C5FD" font-size="9" font-family="ui-monospace,monospace" font-weight="700">CLIP A · CORRIDOR</text>
          <g class="va-invis-b">
            <rect x="30" y="30" width="260" height="96" fill="#064E3B"/>
            <rect x="184" y="56" width="54" height="44" rx="6" fill="#34D399"/>
            <text x="42" y="48" fill="#A7F3D0" font-size="9" font-family="ui-monospace,monospace" font-weight="700">CLIP B · STUDIO</text>
          </g>
          <rect x="0" y="26" width="76" height="104" fill="#090B0F" class="va-invis-pillar"/>
        </g>
        ${cutTimeline('CLIP A', 'HIDDEN CUT → B', 130, 0)}`,
        'INVISIBLE CUT · ONER',
        `<text x="82" y="131" fill="#34D399" font-size="8" font-family="ui-monospace,monospace">FG PILLAR MASKS SEAM</text>`
      ),

    'specimen-vid-phys-bounce': () =>
      frame(
        `<line x1="40" y1="146" x2="280" y2="146" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
        <circle cx="124" cy="132" r="14" fill="#F59E0B" class="va-phys-bounce-ball"/>
        <g transform="translate(212,26)">
          <rect x="0" y="0" width="80" height="56" rx="4" fill="#0B0D11" stroke="#334155" stroke-width="0.9"/>
          <line x1="10" y1="44" x2="70" y2="44" stroke="#334155" stroke-width="0.8"/>
          <line x1="10" y1="44" x2="10" y2="10" stroke="#334155" stroke-width="0.8"/>
          <path d="M10,12 Q24,12 30,44 Q38,24 46,44 Q52,34 58,44 Q62,40 66,44" fill="none" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/>
          <text x="10" y="52" fill="#94A3B8" font-size="6.5" font-family="ui-monospace,monospace">gravity decay</text>
        </g>`,
        'GRAVITY BOUNCE · DECAY',
        `<text x="40" y="164" fill="#F59E0B" font-size="8" font-family="ui-monospace,monospace">100% → 42% → 16% → 0% FLOOR CUSP</text>`
      ),

    'specimen-vid-style-data-story-motion': () =>
      frame(
        `<line x1="44" y1="138" x2="278" y2="138" stroke="#475569" stroke-width="1.2"/>
        <line x1="44" y1="104" x2="278" y2="104" stroke="#1E293B" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="44" y1="70" x2="278" y2="70" stroke="#1E293B" stroke-width="1" stroke-dasharray="3 3"/>
        <rect x="216" y="34" width="54" height="104" rx="3" fill="#F59E0B" opacity="0.12"/>
        <rect x="58" y="108" width="28" height="30" rx="2" fill="#475569" class="va-bar-grow-1"/>
        <rect x="100" y="96" width="28" height="42" rx="2" fill="#475569" class="va-bar-grow-2"/>
        <rect x="142" y="88" width="28" height="50" rx="2" fill="#64748B" class="va-bar-grow-3"/>
        <rect x="184" y="76" width="28" height="62" rx="2" fill="#38BDF8" class="va-bar-grow-4"/>
        <rect x="228" y="46" width="30" height="92" rx="2" fill="#F59E0B" class="va-bar-grow-5"/>
        <text x="222" y="42" fill="#FCD34D" font-size="9.5" font-family="ui-monospace,monospace" font-weight="800">+184%</text>
        <text x="60" y="150" fill="#94A3B8" font-size="7" font-family="ui-monospace,monospace">22   23   24   25   26</text>`,
        'DATA STORY · VOX MOTION',
        `<text x="46" y="46" fill="#38BDF8" font-size="8" font-family="ui-monospace,monospace">STAGGERED BARS + CALLOUT</text>`
      ),

    'specimen-vid-style-3d-clay-product': () =>
      frame(
        `<defs>
          <radialGradient id="claySphere" cx="34%" cy="28%" r="68%">
            <stop offset="0%" stop-color="#FFF7ED"/>
            <stop offset="55%" stop-color="#FB923C"/>
            <stop offset="100%" stop-color="#C2410C"/>
          </radialGradient>
          <radialGradient id="clayPill" cx="30%" cy="25%" r="72%">
            <stop offset="0%" stop-color="#F0F9FF"/>
            <stop offset="58%" stop-color="#7DD3FC"/>
            <stop offset="100%" stop-color="#0284C7"/>
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="320" height="180" fill="#EDE9E3"/>
        <ellipse cx="160" cy="146" rx="64" ry="11" fill="#1C1917" class="va-clay-shadow"/>
        <g class="va-clay-float-b">
          <rect x="156" y="52" width="76" height="46" rx="23" fill="url(#clayPill)"/>
        </g>
        <g class="va-clay-float-a">
          <circle cx="136" cy="96" r="36" fill="url(#claySphere)"/>
          <circle cx="124" cy="82" r="9" fill="#FFFFFF" opacity="0.38"/>
        </g>`,
        '3D CLAY · SOFT GI 60FPS',
        `<text x="78" y="164" fill="#9A3412" font-size="8" font-family="ui-monospace,monospace">MATTE GI + SOFT AO SHADOW</text>`,
        '#EDE9E3'
      ),
  };

  window.VIDSpecimens = {
    render(assetRef) {
      const fn = RENDERERS[assetRef];
      if (!fn) {
        return `<div style="color:#94A3B8;font-size:12px;padding:16px;">Missing specimen: ${assetRef}</div>`;
      }
      return fn();
    },
    keys() {
      return Object.keys(RENDERERS);
    },
  };
})();

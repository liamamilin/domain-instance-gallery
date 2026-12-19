(function () {
  'use strict';

  let svgUid = 0;
  function uid(prefix) {
    svgUid += 1;
    return `${prefix}_${svgUid}`;
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function scaleInfo(roomScale) {
    if (roomScale === 'compact') {
      return {
        key: 'compact',
        area: '9㎡',
        dims: '3×3m',
        pad: 22,
        gap: 14,
        throwR: 34,
        camDist: 28,
        bgDist: 16,
        aisle: '0.65m',
        bgLabel: '0.8m 景深',
        cap: '1–2人',
        hallCap: '18人',
        rt60: '0.46s',
        tagCls: 'is-amber',
      };
    }
    if (roomScale === 'spacious') {
      return {
        key: 'spacious',
        area: '45㎡+',
        dims: '8×6m',
        pad: 6,
        gap: 32,
        throwR: 56,
        camDist: 46,
        bgDist: 38,
        aisle: '1.65m',
        bgLabel: '3.2m 景深',
        cap: '8–16人',
        hallCap: '120人',
        rt60: '0.52s',
        tagCls: 'is-teal',
      };
    }
    return {
      key: 'standard',
      area: '20㎡',
      dims: '5×4m',
      pad: 13,
      gap: 22,
      throwR: 45,
      camDist: 37,
      bgDist: 26,
      aisle: '1.10m',
      bgLabel: '1.8m 景深',
      cap: '2–6人',
      hallCap: '48人',
      rt60: '0.35s',
      tagCls: '',
    };
  }

  // Architectural SVG primitives
  function markerDef(id, color) {
    return `<marker id="${id}" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1 L7 4 L1 7 Z" fill="${color}"/></marker>`;
  }

  function roomBox(x, y, w, h, label, stroke = '#334155', fill = 'rgba(248,250,252,0.75)') {
    return `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      ${label ? `<text x="${x + w - 4}" y="${y + 10}" text-anchor="end" font-size="7.5" font-weight="700" fill="#64748B">${esc(label)}</text>` : ''}
    `;
  }

  function desk(x, y, w, h, label = '', fill = '#E2E8F0', stroke = '#475569') {
    return `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>
      ${label ? `<text x="${x + w / 2}" y="${y + h / 2 + 2.5}" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1E293B">${esc(label)}</text>` : ''}
    `;
  }

  function person(cx, cy, label = '', color = '#0284C7') {
    return `
      <ellipse cx="${cx}" cy="${cy}" rx="9" ry="5.5" fill="${color}" fill-opacity="0.22" stroke="${color}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="3.6" fill="${color}"/>
      ${label ? `<text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0F172A">${esc(label)}</text>` : ''}
    `;
  }

  function windowSeg(x1, y1, x2, y2, label = '') {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    return `
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#FFFFFF" stroke-width="1.3"/>
      ${label ? `<text x="${mx}" y="${my - 4}" text-anchor="middle" font-size="7" font-weight="700" fill="#0284C7">${esc(label)}</text>` : ''}
    `;
  }

  function lightBeam(lx, ly, tx, ty, spread, color, label = '') {
    const dx = tx - lx;
    const dy = ty - ly;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * spread;
    const ny = (dx / len) * spread;
    const p1x = (tx + nx).toFixed(1);
    const p1y = (ty + ny).toFixed(1);
    const p2x = (tx - nx).toFixed(1);
    const p2y = (ty - ny).toFixed(1);
    return `
      <polygon points="${lx},${ly} ${p1x},${p1y} ${p2x},${p2y}" fill="${color}" fill-opacity="0.20" stroke="${color}" stroke-width="0.8" stroke-dasharray="2.5 2"/>
      <circle cx="${lx}" cy="${ly}" r="5" fill="${color}" stroke="#FFFFFF" stroke-width="1.2"/>
      ${label ? `<text x="${lx}" y="${ly - 7}" text-anchor="middle" font-size="7.2" font-weight="800" fill="${color}">${esc(label)}</text>` : ''}
    `;
  }

  function camGlyph(cx, cy, tx, ty, label = 'CAM') {
    const dx = tx - cx;
    const dy = ty - cy;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const fovLen = Math.min(len * 0.72, 42);
    const fx = cx + ux * fovLen;
    const fy = cy + uy * fovLen;
    const nx = -uy * 13;
    const ny = ux * 13;
    return `
      <line x1="${cx}" y1="${cy}" x2="${(fx + nx).toFixed(1)}" y2="${(fy + ny).toFixed(1)}" stroke="#0F172A" stroke-width="0.9" stroke-dasharray="2.5 2" opacity="0.55"/>
      <line x1="${cx}" y1="${cy}" x2="${(fx - nx).toFixed(1)}" y2="${(fy - ny).toFixed(1)}" stroke="#0F172A" stroke-width="0.9" stroke-dasharray="2.5 2" opacity="0.55"/>
      <rect x="${cx - 6}" y="${cy - 4.5}" width="12" height="9" rx="2" fill="#0F172A"/>
      <circle cx="${(cx + ux * 5).toFixed(1)}" cy="${(cy + uy * 5).toFixed(1)}" r="2.3" fill="#38BDF8"/>
      ${label ? `<text x="${cx}" y="${cy + 13}" text-anchor="middle" font-size="7" font-weight="800" fill="#0F172A">${esc(label)}</text>` : ''}
    `;
  }

  function dimLine(x1, y1, x2, y2, label, color = '#0F766E') {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    return `
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1" stroke-dasharray="2 1.5"/>
      <circle cx="${x1}" cy="${y1}" r="1.6" fill="${color}"/>
      <circle cx="${x2}" cy="${y2}" r="1.6" fill="${color}"/>
      <rect x="${mx - 20}" y="${my - 5.5}" width="40" height="10" rx="2" fill="#FFFFFF" fill-opacity="0.9"/>
      <text x="${mx}" y="${my + 2}" text-anchor="middle" font-size="7" font-weight="700" fill="${color}">${esc(label)}</text>
    `;
  }

  function hazardBox(x, y, w, h, label) {
    return `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#FFE4E6" fill-opacity="0.72" stroke="#E11D48" stroke-width="1.3" stroke-dasharray="3 2"/>
      ${label ? `<text x="${x + w / 2}" y="${y + h / 2 + 2.5}" text-anchor="middle" font-size="7.3" font-weight="800" fill="#BE123C">${esc(label)}</text>` : ''}
    `;
  }

  function wrap(title, badge, tagCls, svgBody, opts = {}) {
    const isTrap = Boolean(opts.isTrap);
    const note = opts.clearanceNote || '开启透视层可查看关键净距、视线与隐患核查点。';
    return `
      <div class="spa-stage">
        <div class="spa-frame${isTrap ? ' is-trap' : ''}">
          <div class="spa-head">
            <span class="spa-head-title">${esc(title)}</span>
            <span class="spa-tag ${tagCls}">${esc(badge)}</span>
          </div>
          <div class="spa-body">
            <svg class="spa-svg" viewBox="0 0 260 132" xmlns="http://www.w3.org/2000/svg">${svgBody}</svg>
          </div>
          <div class="spa-risk-note">${esc(note)}</div>
        </div>
      </div>
    `;
  }

  // =========================================================
  // 60 Custom 2D Architectural Top-Down Renderers
  // =========================================================
  const RENDERERS = {
    // --- DIM 1: desk-ergonomics (12) ---
    'spa-dsk-deep-work-single': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Deep Work Single Desk', `${s.area} · 净距 ${s.aisle}`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        ${windowSeg(rx, 34, rx, 92, '')}
        <text x="${rx + 5}" y="66" font-size="7" font-weight="700" fill="#0284C7">侧窗</text>
        ${desk(86, 20, 88, 28, '140×70 书桌')}
        <rect x="114" y="24" width="32" height="6" rx="1.5" fill="#0F172A"/>
        ${person(130, 62, '专注位')}
        ${dimLine(130, 72, 130, 116, `退椅 ${s.aisle}`)}
        <rect x="${rx + rw - 24}" y="94" width="16" height="22" rx="2" fill="#CBD5E1" stroke="#64748B"/>
        <text x="${rx + rw - 16}" y="108" text-anchor="middle" font-size="6.5" fill="#334155">门</text>
      `, opts);
    },

    'spa-dsk-dual-coder-cockpit': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      const spread = s.key === 'compact' ? 20 : s.key === 'spacious' ? 30 : 25;
      return wrap('Dual-Monitor Coder Cockpit', `${s.area} · 视距 65cm`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        ${desk(74, 18, 112, 34, '160×80 深桌')}
        <rect x="${130 - spread - 12}" y="22" width="28" height="6" rx="1.5" fill="#0F172A" transform="rotate(-14 ${130 - spread} 25)"/>
        <rect x="${130 + spread - 16}" y="22" width="28" height="6" rx="1.5" fill="#0284C7" transform="rotate(14 ${130 + spread} 25)"/>
        <line x1="130" y1="68" x2="${130 - spread}" y2="28" stroke="#0284C7" stroke-width="0.9" stroke-dasharray="2 2"/>
        <line x1="130" y1="68" x2="${130 + spread}" y2="28" stroke="#0284C7" stroke-width="0.9" stroke-dasharray="2 2"/>
        ${person(130, 68, '双屏主位')}
        ${dimLine(130, 82, 130, 118, `通道 ${s.aisle}`)}
      `, opts);
    },

    'spa-dsk-l-shape-dual-zone': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      const arm = s.key === 'compact' ? 62 : s.key === 'spacious' ? 84 : 74;
      const mid = uid('lrot');
      return wrap('L-Shape Dual-Zone Desk', `${s.area} · 90° 切换`, s.tagCls, `
        <defs>${markerDef(mid, '#0284C7')}</defs>
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <path d="M ${rx + 14} 18 H ${rx + 14 + arm + 32} V 42 H ${rx + 42} V ${18 + arm} H ${rx + 14} Z" fill="#E2E8F0" stroke="#475569" stroke-width="1.4"/>
        <text x="${rx + 66}" y="33" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0F172A">数字屏区</text>
        <text x="${rx + 28}" y="${24 + arm * 0.68}" text-anchor="middle" font-size="7" font-weight="700" fill="#0F766E">手写区</text>
        ${person(rx + 68, 66, '转椅枢轴')}
        <path d="M ${rx + 56} 58 A 18 18 0 0 1 ${rx + 78} 48" fill="none" stroke="#0284C7" stroke-width="1.4" marker-end="url(#${mid})"/>
        ${dimLine(rx + 98, 96, rx + rw - 10, 96, `余量 ${s.aisle}`)}
      `, opts);
    },

    'spa-dsk-standing-sit-switch': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      const matW = s.key === 'compact' ? 38 : s.key === 'spacious' ? 58 : 48;
      return wrap('Sit-Stand Active Zone', `${s.area} · 升降双态`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        ${desk(76, 18, 108, 30, '电动升降桌 (72↔112cm)')}
        <rect x="${130 - matW / 2}" y="58" width="${matW}" height="24" rx="4" fill="#CCFBF1" stroke="#0F766E" stroke-dasharray="3 2"/>
        <text x="130" y="73" text-anchor="middle" font-size="7" font-weight="700" fill="#0F766E">抗疲劳垫</text>
        ${person(130, 62, '')}
        <circle cx="${rx + rw - 28}" cy="84" r="10" fill="#E2E8F0" stroke="#64748B" stroke-dasharray="2 2"/>
        <text x="${rx + rw - 28}" y="87" text-anchor="middle" font-size="6.8" fill="#475569">椅停靠</text>
        ${dimLine(130, 86, 130, 118, `走线余量 ${s.aisle}`)}
      `, opts);
    },

    'spa-dsk-window-perpendicular': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Perpendicular Window Desk', `${s.area} · 90° 侧采光`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        ${windowSeg(rx, 24, rx, 106, '')}
        <polygon points="${rx},28 ${rx + 84},44 ${rx + 84},88 ${rx},102" fill="#38BDF8" fill-opacity="0.14"/>
        <text x="${rx + 28}" y="68" font-size="7.2" font-weight="700" fill="#0284C7">90° 柔和侧光</text>
        ${desk(rx + 66, 22, 86, 28, '垂直靠窗书桌')}
        <rect x="${rx + 95}" y="26" width="28" height="5" rx="1" fill="#0F172A"/>
        ${person(rx + 109, 64, '无眩光位')}
        ${dimLine(rx + 154, 48, rx + rw - 8, 48, `余宽 ${s.aisle}`)}
      `, opts);
    },

    'spa-dsk-command-studio-desk': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Creator Command Desk', `${s.area} · 居中指挥位`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        ${desk(80, 50, 100, 30, '居中指挥桌')}
        ${person(130, 92, '背靠实墙')}
        ${camGlyph(130, 44, 130, 92, 'A-CAM')}
        ${lightBeam(74, 34, 130, 92, 16, '#F59E0B', 'KEY')}
        ${dimLine(130, 102, 130, 120, `背墙 ${s.bgLabel}`)}
        <rect x="${rx + 10}" y="14" width="38" height="10" rx="2" fill="#CBD5E1"/>
        <text x="${rx + 29}" y="21.5" text-anchor="middle" font-size="6.5" fill="#334155">设备架</text>
      `, opts);
    },

    'spa-dsk-micro-alcove-niche': (s, opts) => {
      const alcoveW = s.key === 'compact' ? 86 : s.key === 'spacious' ? 114 : 98;
      const ax = 130 - alcoveW / 2;
      return wrap('Micro Alcove Niche', `${s.area} · 凹龛 ${s.key === 'compact' ? '1.1m' : '1.4m'}`, s.tagCls, `
        ${roomBox(18, 8, 224, 116, s.dims)}
        <path d="M ${ax} 12 V 56 M ${ax + alcoveW} 12 V 56" stroke="#334155" stroke-width="3"/>
        ${desk(ax + 4, 16, alcoveW - 8, 28, '嵌入式桌面')}
        <rect x="${ax + 12}" y="11" width="${alcoveW - 24}" height="4" rx="1" fill="#F59E0B"/>
        <text x="130" y="54" text-anchor="middle" font-size="6.8" font-weight="700" fill="#B45309">上方隔板灯带</text>
        ${person(130, 74, '窄深工位')}
        ${dimLine(130, 86, 130, 118, `退椅 ${s.aisle}`)}
      `, opts);
    },

    'spa-dsk-reading-lounge-corner': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Reading Lounge Corner', `${s.area} · 2700K 慢区`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <rect x="${rx + 10}" y="14" width="16" height="96" rx="2" fill="#CBD5E1" stroke="#64748B"/>
        <text x="${rx + 18}" y="66" text-anchor="middle" font-size="6.8" fill="#334155" transform="rotate(-90 ${rx + 18} 66)">书架墙</text>
        <rect x="${rx + 56}" y="40" width="42" height="42" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="1.3"/>
        ${person(rx + 77, 61, '单人沙发', '#D97706')}
        ${lightBeam(rx + 46, 30, rx + 77, 61, 18, '#F59E0B', '落地灯')}
        <circle cx="${rx + 112}" cy="64" r="10" fill="#E2E8F0" stroke="#64748B"/>
        <text x="${rx + 112}" y="66.5" text-anchor="middle" font-size="6.5" fill="#334155">边几</text>
        ${dimLine(rx + 126, 64, rx + rw - 8, 64, `留白 ${s.aisle}`)}
      `, opts);
    },

    'spa-dsk-dual-partner-home': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      const gap = s.key === 'compact' ? 14 : s.key === 'spacious' ? 38 : 26;
      return wrap('Dual Partner Back-to-Back', `${s.area} · 声学背向`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        ${desk(rx + 10, 22, 34, 86, '工位 A')}
        ${desk(rx + rw - 44, 22, 34, 86, '工位 B')}
        ${person(rx + 58, 65, 'A')}
        ${person(rx + rw - 58, 65, 'B', '#0F766E')}
        ${dimLine(rx + 72, 65, rx + rw - 72, 65, `背距 ${s.aisle}`)}
        <text x="130" y="20" text-anchor="middle" font-size="7" font-weight="700" fill="#64748B">双人互不入镜 · 间距 ${gap}px</text>
      `, opts);
    },

    'spa-dsk-topdown-overhead-rig': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Overhead Top-Down Rig', `${s.area} · 龙门俯拍`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        ${desk(72, 34, 116, 62, '')}
        <line x1="64" y1="65" x2="196" y2="65" stroke="#0F172A" stroke-width="3"/>
        <circle cx="64" cy="65" r="4" fill="#0F172A"/>
        <circle cx="196" cy="65" r="4" fill="#0F172A"/>
        <rect x="120" y="57" width="20" height="16" rx="2.5" fill="#0284C7" stroke="#FFFFFF" stroke-width="1.2"/>
        <text x="130" y="67.5" text-anchor="middle" font-size="6.8" font-weight="800" fill="#FFFFFF">90°</text>
        ${lightBeam(56, 26, 130, 65, 22, '#F59E0B', '45° 柔光')}
        ${lightBeam(204, 26, 130, 65, 22, '#38BDF8', '45° 补光')}
        ${dimLine(72, 108, 188, 108, `防遮挡净距 ${s.aisle}`)}
      `, opts);
    },

    'spa-dsk-podcast-face-to-face': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      const dx = s.key === 'compact' ? 32 : s.key === 'spacious' ? 50 : 40;
      return wrap('Podcast Face-to-Face Table', `${s.area} · 180° 轴线`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        ${desk(130 - dx + 12, 42, (dx - 12) * 2, 48, '播客对谈桌')}
        ${person(130 - dx - 8, 66, '主播')}
        ${person(130 + dx + 8, 66, '嘉宾', '#0F766E')}
        <line x1="${130 - dx}" y1="66" x2="${130 + dx}" y2="66" stroke="#94A3B8" stroke-dasharray="3 2"/>
        ${camGlyph(104, 20, 130 + dx + 8, 66, 'CAM B')}
        ${camGlyph(156, 20, 130 - dx - 8, 66, 'CAM A')}
        ${dimLine(130 - dx, 104, 130 + dx, 104, `拾音距 ${s.aisle}`)}
      `, opts);
    },

    'spa-dsk-whiteboard-war-room': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Whiteboard War Room', `${s.area} · ${s.cap}`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <rect x="64" y="10" width="132" height="6" rx="1.5" fill="#0284C7"/>
        <text x="130" y="25" text-anchor="middle" font-size="7.2" font-weight="800" fill="#0284C7">整墙磁吸白板</text>
        ${desk(86, 62, 88, 34, '协作岛台')}
        ${person(108, 46, '书写站位', '#0F766E')}
        ${person(152, 46, '讨论位')}
        ${person(130, 108, '旁听/记录')}
        ${dimLine(66, 46, 94, 46, `书写区 ${s.aisle}`)}
      `, opts);
    },

    // --- DIM 2: studio-lighting (12) ---
    'spa-lgt-three-point': (s, opts) => {
      const r = s.throwR;
      return wrap('Three-Point Studio Lighting', `${s.area} · 1:2 光比`, s.tagCls, `
        ${roomBox(s.pad, 8, 260 - s.pad * 2, 116, s.dims)}
        ${lightBeam(130 - r, 98, 130, 56, 18, '#F59E0B', 'KEY 45°')}
        ${lightBeam(130 + r, 96, 130, 56, 16, '#38BDF8', 'FILL')}
        ${lightBeam(130 + r * 0.65, 22, 130, 56, 12, '#8B5CF6', 'RIM 轮廓')}
        ${person(130, 56, '主体')}
        ${camGlyph(130, 108, 130, 56, 'CAM')}
        ${dimLine(130, 14, 130, 44, s.bgLabel)}
      `, opts);
    },

    'spa-lgt-rembrandt-45': (s, opts) => {
      const r = s.throwR;
      return wrap('Rembrandt 45° Key + Neg Fill', `${s.area} · 4:1 立体`, s.tagCls, `
        ${roomBox(s.pad, 8, 260 - s.pad * 2, 116, s.dims)}
        ${lightBeam(130 - r, 92, 130, 56, 17, '#F59E0B', '高45°主光')}
        <rect x="${130 + r * 0.65}" y="38" width="6" height="36" rx="1.5" fill="#0F172A"/>
        <text x="${130 + r * 0.65 + 16}" y="58" font-size="7" font-weight="700" fill="#0F172A">黑旗吸光</text>
        ${person(130, 56, '暗面三角光')}
        ${camGlyph(130, 108, 130, 56, 'CAM')}
        ${dimLine(130 - r, 56, 116, 56, `灯距 ${s.aisle}`)}
      `, opts);
    },

    'spa-lgt-butterfly-clamshell': (s, opts) => {
      const r = s.throwR * 0.72;
      return wrap('Butterfly Clamshell Lighting', `${s.area} · 正轴双夹`, s.tagCls, `
        ${roomBox(s.pad, 8, 260 - s.pad * 2, 116, s.dims)}
        ${lightBeam(130, 56 + r, 130, 50, 22, '#F59E0B', '高正轴主光')}
        <path d="M 110 74 Q 130 82 150 74" fill="none" stroke="#38BDF8" stroke-width="3"/>
        <text x="176" y="78" font-size="7" font-weight="700" fill="#0284C7">弧形反光板</text>
        ${person(130, 46, '人像美妆')}
        ${camGlyph(130, 112, 130, 46, 'CAM')}
        ${dimLine(130, 14, 130, 36, s.bgLabel)}
      `, opts);
    },

    'spa-lgt-split-chiaroscuro': (s, opts) => {
      const r = s.throwR;
      return wrap('Split 90° Chiaroscuro', `${s.area} · 8:1 极戏剧`, s.tagCls, `
        ${roomBox(s.pad, 8, 260 - s.pad * 2, 116, s.dims)}
        ${lightBeam(130 - r, 56, 130, 56, 14, '#F59E0B', '90° 硬侧光')}
        <rect x="130" y="20" width="90" height="72" fill="#0F172A" fill-opacity="0.10"/>
        <text x="178" y="58" text-anchor="middle" font-size="7.2" font-weight="700" fill="#334155">纯暗半脸区</text>
        ${person(130, 56, '明暗中线')}
        ${camGlyph(130, 108, 130, 56, 'CAM')}
        ${dimLine(130 - r, 86, 130, 86, `灯距 ${s.aisle}`)}
      `, opts);
    },

    'spa-lgt-book-light': (s, opts) => {
      const span = s.key === 'compact' ? 36 : s.key === 'spacious' ? 62 : 48;
      return wrap('Book Light Double-Bounce', `${s.area} · 需 ≥20㎡`, s.key === 'compact' ? 'is-crimson' : s.tagCls, `
        ${roomBox(s.pad, 8, 260 - s.pad * 2, 116, s.dims)}
        <line x1="${130 - span - 18}" y1="36" x2="${130 - span + 6}" y2="76" stroke="#475569" stroke-width="3"/>
        <line x1="${130 - span + 6}" y1="76" x2="${130 - span + 26}" y2="38" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="3 2"/>
        ${lightBeam(130 - span - 4, 88, 130 - span - 6, 56, 12, '#F59E0B', '灯反打')}
        <polygon points="${130 - span + 16},56 130,40 130,74" fill="#F59E0B" fill-opacity="0.16"/>
        <text x="${130 - span + 4}" y="28" text-anchor="middle" font-size="7" font-weight="700" fill="#0284C7">反射板+柔光布</text>
        ${person(138, 58, '丝绒柔光')}
        ${camGlyph(138, 108, 138, 58, 'CAM')}
      `, opts);
    },

    'spa-lgt-motivated-practical': (s, opts) => {
      const r = s.throwR * 0.85;
      return wrap('Motivated Practical Key', `${s.area} · 同轴顺光`, s.tagCls, `
        ${roomBox(s.pad, 8, 260 - s.pad * 2, 116, s.dims)}
        <circle cx="${130 - r * 0.5}" cy="28" r="8" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
        <text x="${130 - r * 0.5}" y="20" text-anchor="middle" font-size="7" font-weight="700" fill="#B45309">入镜台灯</text>
        ${lightBeam(130 - r, 58, 130, 58, 18, '#F59E0B', '画外主光(同向)')}
        ${person(130, 58, '自然合理')}
        ${camGlyph(130, 108, 130, 58, 'CAM')}
        ${dimLine(130 - r * 0.5, 36, 130, 54, `顺向 ${s.aisle}`)}
      `, opts);
    },

    'spa-lgt-two-cam-interview': (s, opts) => {
      const dx = s.key === 'compact' ? 34 : s.key === 'spacious' ? 54 : 44;
      return wrap('Cross-Key Two-Cam Interview', `${s.area} · 交叉主轮廓`, s.tagCls, `
        ${roomBox(s.pad, 8, 260 - s.pad * 2, 116, s.dims)}
        ${person(130 - dx, 56, '嘉宾 A')}
        ${person(130 + dx, 56, '主持 B', '#0F766E')}
        ${lightBeam(130 - dx - 18, 24, 130 + dx, 56, 14, '#F59E0B', '交叉光1')}
        ${lightBeam(130 + dx + 18, 24, 130 - dx, 56, 14, '#38BDF8', '交叉光2')}
        ${camGlyph(112, 108, 130 + dx, 56, 'CAM A')}
        ${camGlyph(148, 108, 130 - dx, 56, 'CAM B')}
      `, opts);
    },

    'spa-lgt-negative-fill-moody': (s, opts) => {
      const r = s.throwR * 0.85;
      return wrap('Negative Fill Moody Setup', `${s.area} · 暗面吸光`, s.tagCls, `
        ${roomBox(s.pad, 8, 260 - s.pad * 2, 116, s.dims)}
        ${lightBeam(130 - r, 86, 130, 56, 16, '#F59E0B', '单柔光主灯')}
        <rect x="${130 + r * 0.55}" y="30" width="8" height="54" rx="2" fill="#0F172A"/>
        <text x="${130 + r * 0.55 + 24}" y="58" text-anchor="middle" font-size="7.2" font-weight="800" fill="#0F172A">黑旗/黑绒</text>
        ${person(130, 56, '高级暗调')}
        ${camGlyph(130, 108, 130, 56, 'CAM')}
        ${dimLine(136, 56, 130 + r * 0.55, 56, `吸光距 ${s.aisle}`)}
      `, opts);
    },

    'spa-lgt-green-screen-even': (s, opts) => {
      const sep = s.bgDist;
      return wrap('Green Screen Even Separation', `${s.area} · 背景距 ${s.bgLabel}`, s.key === 'compact' ? 'is-crimson' : s.tagCls, `
        ${roomBox(s.pad, 8, 260 - s.pad * 2, 116, s.dims)}
        <rect x="54" y="14" width="152" height="7" rx="2" fill="#10B981"/>
        <text x="130" y="13" text-anchor="middle" font-size="6.8" font-weight="800" fill="#047857">无皱绿幕</text>
        ${lightBeam(66, 38, 104, 18, 14, '#10B981', '幕光L')}
        ${lightBeam(194, 38, 156, 18, 14, '#10B981', '幕光R')}
        ${dimLine(130, 22, 130, 34 + sep, `隔离 ${s.bgLabel}`)}
        ${person(130, 44 + sep, '主体(防溢色)')}
        ${camGlyph(130, 112, 130, 44 + sep, 'CAM')}
      `, opts);
    },

    'spa-lgt-topdown-product-tent': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Top-Down Product Diffusion', `${s.area} · 无影柔光`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <rect x="86" y="34" width="88" height="62" rx="6" fill="#F8FAFC" stroke="#0284C7" stroke-width="1.5" stroke-dasharray="4 2"/>
        <rect x="116" y="54" width="28" height="22" rx="3" fill="#CBD5E1" stroke="#334155"/>
        <text x="130" y="68" text-anchor="middle" font-size="7" font-weight="700" fill="#0F172A">器物</text>
        ${lightBeam(46, 65, 92, 65, 22, '#F59E0B', '左柔箱')}
        ${lightBeam(214, 65, 168, 65, 22, '#38BDF8', '右柔箱')}
        ${dimLine(86, 108, 174, 108, `桌面净距 ${s.aisle}`)}
      `, opts);
    },

    'spa-lgt-practical-bg-depth': (s, opts) => {
      const sep = s.bgDist;
      return wrap('Practical Background Depth', `${s.area} · ${s.bgLabel}`, s.tagCls, `
        ${roomBox(s.pad, 8, 260 - s.pad * 2, 116, s.dims)}
        <rect x="52" y="14" width="156" height="10" rx="2" fill="#E2E8F0" stroke="#64748B"/>
        <circle cx="72" cy="19" r="4" fill="#F59E0B"/>
        <circle cx="188" cy="19" r="4" fill="#38BDF8"/>
        <text x="130" y="21.5" text-anchor="middle" font-size="6.8" font-weight="700" fill="#334155">冷暖背景实景光</text>
        ${dimLine(130, 26, 130, 38 + sep, s.bgLabel)}
        ${person(130, 48 + sep, '浅景深虚化')}
        ${camGlyph(130, 112, 130, 48 + sep, 'f/2.0')}
      `, opts);
    },

    'spa-lgt-compact-talking-head': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Compact Talking-Head Studio', `${s.area} · 桌夹省地`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        ${desk(76, 56, 108, 26, '桌面夹具一体化')}
        ${lightBeam(82, 56, 130, 92, 16, '#F59E0B', '桌夹主灯')}
        ${camGlyph(130, 56, 130, 92, '桌夹CAM')}
        ${person(130, 92, '口播位')}
        <line x1="${rx + 8}" y1="108" x2="${rx + rw - 8}" y2="108" stroke="#94A3B8" stroke-dasharray="3 2"/>
        ${dimLine(130, 16, 130, 52, `前部留空 ${s.aisle}`)}
      `, opts);
    },

    // --- DIM 3: exhibition-flow (12) ---
    'spa-flw-single-loop': (s, opts) => {
      const mid = uid('loop');
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Single-Loop Circulation', `${s.area} · ${s.hallCap}`, s.tagCls, `
        <defs>${markerDef(mid, '#0284C7')}</defs>
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <rect x="86" y="42" width="88" height="48" rx="4" fill="#E2E8F0" stroke="#64748B"/>
        <text x="130" y="68" text-anchor="middle" font-size="7.5" font-weight="700" fill="#334155">中央展核</text>
        <path d="M ${rx + 18} 114 V 26 H ${rx + rw - 18} V 106 H ${rx + 42}" fill="none" stroke="#0284C7" stroke-width="2" marker-end="url(#${mid})"/>
        <text x="${rx + 20}" y="121" font-size="6.8" font-weight="700" fill="#0F766E">入口→单向闭环</text>
        <text x="${rx + rw - 18}" y="22" text-anchor="end" font-size="6.8" font-weight="700" fill="#0284C7">通道 ${s.aisle}</text>
      `, opts);
    },

    'spa-flw-hub-and-spoke': (s, opts) => {
      const mid = uid('hub');
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Hub-and-Spoke Radial Flow', `${s.area} · ${s.hallCap}`, s.tagCls, `
        <defs>${markerDef(mid, '#0F766E')}</defs>
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <circle cx="130" cy="66" r="18" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.6"/>
        <text x="130" y="68.5" text-anchor="middle" font-size="7.2" font-weight="800" fill="#0F766E">中枢</text>
        <rect x="${rx + 12}" y="18" width="38" height="22" rx="3" fill="#E2E8F0" stroke="#64748B"/>
        <rect x="${rx + rw - 50}" y="18" width="38" height="22" rx="3" fill="#E2E8F0" stroke="#64748B"/>
        <rect x="${rx + 12}" y="92" width="38" height="22" rx="3" fill="#E2E8F0" stroke="#64748B"/>
        <rect x="${rx + rw - 50}" y="92" width="38" height="22" rx="3" fill="#E2E8F0" stroke="#64748B"/>
        <line x1="115" y1="54" x2="${rx + 52}" y2="34" stroke="#0F766E" stroke-width="1.4" marker-end="url(#${mid})"/>
        <line x1="145" y1="54" x2="${rx + rw - 52}" y2="34" stroke="#0F766E" stroke-width="1.4" marker-end="url(#${mid})"/>
        <line x1="115" y1="78" x2="${rx + 52}" y2="96" stroke="#0F766E" stroke-width="1.4" marker-end="url(#${mid})"/>
        <line x1="145" y1="78" x2="${rx + rw - 52}" y2="96" stroke="#0F766E" stroke-width="1.4" marker-end="url(#${mid})"/>
      `, opts);
    },

    'spa-flw-linear-gallery': (s, opts) => {
      const mid = uid('lin');
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Linear Spine Gallery', `${s.area} · 强叙事轴`, s.tagCls, `
        <defs>${markerDef(mid, '#0284C7')}</defs>
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <rect x="${rx + 16}" y="18" width="${(rw - 44) / 3}" height="24" rx="2" fill="#E2E8F0" stroke="#64748B"/>
        <rect x="${rx + 22 + (rw - 44) / 3}" y="18" width="${(rw - 44) / 3}" height="24" rx="2" fill="#E2E8F0" stroke="#64748B"/>
        <rect x="${rx + 28 + ((rw - 44) / 3) * 2}" y="18" width="${(rw - 44) / 3}" height="24" rx="2" fill="#E2E8F0" stroke="#64748B"/>
        <rect x="${rx + 16}" y="90" width="${(rw - 44) / 3}" height="24" rx="2" fill="#E2E8F0" stroke="#64748B"/>
        <rect x="${rx + 22 + (rw - 44) / 3}" y="90" width="${(rw - 44) / 3}" height="24" rx="2" fill="#E2E8F0" stroke="#64748B"/>
        <rect x="${rx + 28 + ((rw - 44) / 3) * 2}" y="90" width="${(rw - 44) / 3}" height="24" rx="2" fill="#E2E8F0" stroke="#64748B"/>
        <line x1="${rx + 10}" y1="66" x2="${rx + rw - 14}" y2="66" stroke="#0284C7" stroke-width="2.2" marker-end="url(#${mid})"/>
        <text x="130" y="60" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0284C7">起 → 承 → 转 → 合（通廊 ${s.aisle}）</text>
      `, opts);
    },

    'spa-flw-free-island-grid': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      const cols = s.key === 'compact' ? 2 : 3;
      const boxW = (rw - 24 - (cols - 1) * 14) / cols;
      let boxes = '';
      for (let c = 0; c < cols; c += 1) {
        const bx = rx + 12 + c * (boxW + 14);
        boxes += `<rect x="${bx.toFixed(1)}" y="24" width="${boxW.toFixed(1)}" height="32" rx="4" fill="#E0F2FE" stroke="#0284C7"/>`;
        boxes += `<rect x="${bx.toFixed(1)}" y="76" width="${boxW.toFixed(1)}" height="32" rx="4" fill="#E0F2FE" stroke="#0284C7"/>`;
      }
      return wrap('Free-Flow Island Grid', `${s.area} · ${cols * 2} 展岛`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        ${boxes}
        <path d="M ${rx + 6} 66 C 90 56, 170 76, ${rx + rw - 6} 66" fill="none" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="3 2"/>
        <text x="130" y="69" text-anchor="middle" font-size="7" font-weight="700" fill="#0F766E">自由漫游岛屿 · 岛距 ${s.aisle}</text>
      `, opts);
    },

    'spa-flw-decompression-zone': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      const dzW = s.key === 'compact' ? 46 : s.key === 'spacious' ? 76 : 60;
      const mid = uid('dec');
      return wrap('Entry Decompression Zone', `${s.area} · 缓冲 ${s.aisle}`, s.tagCls, `
        <defs>${markerDef(mid, '#0F766E')}</defs>
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <rect x="${rx + 2}" y="12" width="${dzW}" height="108" fill="#CCFBF1" fill-opacity="0.6" stroke="#0F766E" stroke-dasharray="3 2"/>
        <text x="${rx + 2 + dzW / 2}" y="62" text-anchor="middle" font-size="7.2" font-weight="800" fill="#0F766E">3m 减压留白</text>
        <text x="${rx + 2 + dzW / 2}" y="73" text-anchor="middle" font-size="6.5" fill="#0F766E">不放核心展品</text>
        <rect x="${rx + dzW + 18}" y="26" width="${rw - dzW - 30}" height="80" rx="4" fill="#E2E8F0" stroke="#475569"/>
        <text x="${rx + dzW + 18 + (rw - dzW - 30) / 2}" y="68" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1E293B">核心陈列/签到区</text>
        <line x1="${rx - 2}" y1="66" x2="${rx + dzW + 12}" y2="66" stroke="#0F766E" stroke-width="2" marker-end="url(#${mid})"/>
      `, opts);
    },

    'spa-flw-retail-speedbump': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      const mid = uid('spd');
      return wrap('Retail Speedbump Table', `${s.area} · 降速锚点`, s.tagCls, `
        <defs>${markerDef(mid, '#D97706')}</defs>
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <ellipse cx="118" cy="66" rx="22" ry="16" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/>
        <text x="118" y="68.5" text-anchor="middle" font-size="7.2" font-weight="800" fill="#B45309">降速圆桌</text>
        <path d="M ${rx + 6} 66 Q 76 66 94 42 Q 118 22 152 42 T ${rx + rw - 12} 66" fill="none" stroke="#D97706" stroke-width="1.8" marker-end="url(#${mid})"/>
        <path d="M ${rx + 6} 66 Q 76 66 94 90 Q 118 110 152 90 T ${rx + rw - 12} 66" fill="none" stroke="#0284C7" stroke-width="1.3" stroke-dasharray="3 2"/>
        <text x="188" y="114" text-anchor="middle" font-size="6.8" font-weight="700" fill="#475569">绕行净宽 ${s.aisle}</text>
      `, opts);
    },

    'spa-flw-cafe-third-place': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      const w1 = (rw - 12) * 0.34;
      const w2 = (rw - 12) * 0.33;
      const w3 = (rw - 12) * 0.33;
      return wrap('Cafe Third-Place Gradient', `${s.area} · 喧→静三阶`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <rect x="${rx + 4}" y="18" width="${w1}" height="96" rx="3" fill="#FEF3C7" stroke="#F59E0B"/>
        <text x="${rx + 4 + w1 / 2}" y="68" text-anchor="middle" font-size="7.2" font-weight="700" fill="#B45309">吧台快消区</text>
        <rect x="${rx + 6 + w1}" y="18" width="${w2}" height="96" rx="3" fill="#E0F2FE" stroke="#0284C7"/>
        <text x="${rx + 6 + w1 + w2 / 2}" y="68" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0369A1">社交长桌</text>
        <rect x="${rx + 8 + w1 + w2}" y="18" width="${w3}" height="96" rx="3" fill="#CCFBF1" stroke="#0F766E"/>
        <text x="${rx + 8 + w1 + w2 + w3 / 2}" y="68" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0F766E">深静独处</text>
        <text x="130" y="121" text-anchor="middle" font-size="6.8" font-weight="700" fill="#64748B">动线梯度 · 容客 ${s.hallCap}</text>
      `, opts);
    },

    'spa-flw-salon-stage-mingle': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Salon Stage + Rear Mingle', `${s.area} · ${s.hallCap}`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <rect x="${rx + 10}" y="22" width="24" height="88" rx="3" fill="#0284C7"/>
        <text x="${rx + 22}" y="68" text-anchor="middle" font-size="7" font-weight="800" fill="#FFFFFF" transform="rotate(-90 ${rx + 22} 68)">讲台</text>
        <rect x="${rx + 46}" y="26" width="${rw * 0.42}" height="80" rx="3" fill="#E2E8F0" stroke="#64748B"/>
        <text x="${rx + 46 + rw * 0.21}" y="68" text-anchor="middle" font-size="7.2" font-weight="700" fill="#1E293B">座席区 (${s.hallCap})</text>
        <rect x="${rx + rw - 46}" y="22" width="38" height="88" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-dasharray="3 2"/>
        <text x="${rx + rw - 27}" y="68" text-anchor="middle" font-size="7" font-weight="700" fill="#B45309">后区茶歇</text>
      `, opts);
    },

    'spa-flw-popup-queue-serpentine': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      const mid = uid('serp');
      return wrap('Serpentine Queue Buffer', `${s.area} · 折返防外溢`, s.tagCls, `
        <defs>${markerDef(mid, '#0284C7')}</defs>
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <path d="M ${rx + 14} 106 H ${rx + rw * 0.56} V 80 H ${rx + 18} V 54 H ${rx + rw * 0.56} V 28 H ${rx + rw - 38}" fill="none" stroke="#0284C7" stroke-width="2" marker-end="url(#${mid})"/>
        <rect x="${rx + rw - 34}" y="18" width="24" height="96" rx="3" fill="#CCFBF1" stroke="#0F766E"/>
        <text x="${rx + rw - 22}" y="68" text-anchor="middle" font-size="7" font-weight="800" fill="#0F766E" transform="rotate(-90 ${rx + rw - 22} 68)">核销柜台</text>
        <text x="${rx + 56}" y="118" font-size="6.8" font-weight="700" fill="#475569">单列宽 ${s.aisle}</text>
      `, opts);
    },

    'spa-flw-back-of-house-split': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      const mid1 = uid('foh');
      const mid2 = uid('boh');
      return wrap('FOH / BOH Flow Separation', `${s.area} · 零交叉动线`, s.tagCls, `
        <defs>${markerDef(mid1, '#0284C7')}${markerDef(mid2, '#D97706')}</defs>
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <rect x="${rx + 4}" y="14" width="${rw - 8}" height="58" rx="2" fill="#E0F2FE" fill-opacity="0.45"/>
        <rect x="${rx + 4}" y="78" width="${rw - 8}" height="40" rx="2" fill="#FEF3C7" fill-opacity="0.55"/>
        <line x1="${rx + 4}" y1="75" x2="${rx + rw - 4}" y2="75" stroke="#334155" stroke-width="2" stroke-dasharray="4 2"/>
        <line x1="${rx + 14}" y1="42" x2="${rx + rw - 16}" y2="42" stroke="#0284C7" stroke-width="2" marker-end="url(#${mid1})"/>
        <text x="130" y="34" text-anchor="middle" font-size="7.2" font-weight="800" fill="#0369A1">前台观众流线 FOH (${s.hallCap})</text>
        <line x1="${rx + rw - 14}" y1="98" x2="${rx + 16}" y2="98" stroke="#D97706" stroke-width="2" marker-end="url(#${mid2})"/>
        <text x="130" y="112" text-anchor="middle" font-size="7" font-weight="800" fill="#B45309">后台补给/设备流线 BOH</text>
      `, opts);
    },

    'spa-flw-museum-vista-axis': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Museum Vista Focal Axis', `${s.area} · 对景穿堂`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <line x1="${rx + rw * 0.36}" y1="10" x2="${rx + rw * 0.36}" y2="46" stroke="#334155" stroke-width="2.5"/>
        <line x1="${rx + rw * 0.36}" y1="86" x2="${rx + rw * 0.36}" y2="122" stroke="#334155" stroke-width="2.5"/>
        <line x1="${rx + rw * 0.68}" y1="10" x2="${rx + rw * 0.68}" y2="46" stroke="#334155" stroke-width="2.5"/>
        <line x1="${rx + rw * 0.68}" y1="86" x2="${rx + rw * 0.68}" y2="122" stroke="#334155" stroke-width="2.5"/>
        <line x1="${rx + 12}" y1="66" x2="${rx + rw - 24}" y2="66" stroke="#8B5CF6" stroke-width="1.5" stroke-dasharray="4 2"/>
        <circle cx="${rx + rw - 16}" cy="66" r="9" fill="#EDE9FE" stroke="#6D28D9" stroke-width="1.6"/>
        <text x="${rx + rw - 16}" y="68.5" text-anchor="middle" font-size="6.5" font-weight="800" fill="#6D28D9">主展品</text>
        <text x="130" y="22" text-anchor="middle" font-size="7" font-weight="700" fill="#6D28D9">门洞对景轴线 · 门宽 ${s.aisle}</text>
      `, opts);
    },

    'spa-flw-workshop-breakout': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      const pods = s.key === 'compact' ? 2 : s.key === 'spacious' ? 4 : 3;
      const pw = (rw - 22 - (pods - 1) * 8) / pods;
      let podSvg = '';
      for (let i = 0; i < pods; i += 1) {
        const px = rx + 11 + i * (pw + 8);
        podSvg += `<rect x="${px.toFixed(1)}" y="68" width="${pw.toFixed(1)}" height="44" rx="5" fill="#CCFBF1" stroke="#0F766E"/>`;
        podSvg += `<text x="${(px + pw / 2).toFixed(1)}" y="93" text-anchor="middle" font-size="7" font-weight="700" fill="#0F766E">小组 ${i + 1}</text>`;
      }
      return wrap('Workshop Plenary + Breakout', `${s.area} · ${pods} 分组岛`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <rect x="${rx + 14}" y="18" width="${rw - 28}" height="34" rx="4" fill="#E0F2FE" stroke="#0284C7"/>
        <text x="130" y="38" text-anchor="middle" font-size="7.5" font-weight="800" fill="#0369A1">主分享区（全体同步）</text>
        ${podSvg}
      `, opts);
    },

    // --- DIM 4: acoustic-staging (12) ---
    'spa-stg-first-reflection': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('First Reflection Acoustic Trap', `${s.area} · RT60 ${s.rt60}`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <rect x="${rx + 1}" y="44" width="5" height="36" fill="#0F766E"/>
        <rect x="${rx + rw - 6}" y="44" width="5" height="36" fill="#0F766E"/>
        <rect x="108" y="10" width="44" height="5" fill="#0F766E"/>
        <polygon points="${rx + 2},10 ${rx + 16},10 ${rx + 2},24" fill="#334155"/>
        <polygon points="${rx + rw - 2},10 ${rx + rw - 16},10 ${rx + rw - 2},24" fill="#334155"/>
        ${person(130, 74, '监听/录音声场')}
        <polyline points="104,26 ${rx + 6},62 130,74" fill="none" stroke="#F59E0B" stroke-width="1.1" stroke-dasharray="2.5 2"/>
        <polyline points="156,26 ${rx + rw - 6},62 130,74" fill="none" stroke="#F59E0B" stroke-width="1.1" stroke-dasharray="2.5 2"/>
        <text x="130" y="114" text-anchor="middle" font-size="7" font-weight="700" fill="#0F766E">左右一次反射点吸音板 + 低频陷阱</text>
      `, opts);
    },

    'spa-stg-camera-depth-rule': (s, opts) => {
      const sep = s.bgDist;
      return wrap('Camera-Subject-BG 2-3m Rule', `${s.area} · ${s.bgLabel}`, s.key === 'compact' ? 'is-amber' : s.tagCls, `
        ${roomBox(s.pad, 8, 260 - s.pad * 2, 116, s.dims)}
        <line x1="56" y1="18" x2="204" y2="18" stroke="#64748B" stroke-width="3"/>
        <text x="130" y="15" text-anchor="middle" font-size="6.8" font-weight="700" fill="#475569">背景墙（留出虚化纵深）</text>
        ${dimLine(130, 22, 130, 32 + sep, s.bgLabel)}
        ${person(130, 42 + sep, '主体')}
        ${camGlyph(130, 110, 130, 42 + sep, '50mm')}
      `, opts);
    },

    'spa-stg-eye-level-teleprompter': (s, opts) => {
      const dist = s.camDist;
      return wrap('Eye-Level Teleprompter Axis', `${s.area} · 视线 0° 偏差`, s.tagCls, `
        ${roomBox(s.pad, 8, 260 - s.pad * 2, 116, s.dims)}
        ${person(130, 38, '主讲人')}
        <line x1="130" y1="45" x2="130" y2="${45 + dist}" stroke="#0284C7" stroke-width="1.6" stroke-dasharray="3 2"/>
        <rect x="116" y="${45 + dist - 8}" width="28" height="10" rx="2" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.3"/>
        <text x="130" y="${45 + dist - 1}" text-anchor="middle" font-size="6.5" font-weight="800" fill="#0369A1">分光镜</text>
        ${camGlyph(130, 56 + dist, 130, 38, 'CAM')}
        ${dimLine(168, 38, 168, 45 + dist, `读稿距 ${s.aisle}`)}
      `, opts);
    },

    'spa-stg-overhead-boom-zone': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Overhead Boom Mic Zone', `${s.area} · 45° 顶吊`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        ${person(130, 62, '胸口指向')}
        <line x1="76" y1="26" x2="122" y2="54" stroke="#0F172A" stroke-width="2.2"/>
        <rect x="118" y="50" width="12" height="5" rx="1.5" fill="#0F766E" transform="rotate(32 124 52)"/>
        <circle cx="130" cy="62" r="22" fill="none" stroke="#0F766E" stroke-width="1.1" stroke-dasharray="3 2"/>
        <text x="80" y="21" font-size="7" font-weight="700" fill="#0F766E">C-Stand 吊杆(画框外)</text>
        ${camGlyph(130, 110, 130, 62, 'CAM')}
        ${dimLine(158, 62, rx + rw - 8, 62, `避灯距 ${s.aisle}`)}
      `, opts);
    },

    'spa-stg-multi-angle-triangle': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      const r = s.throwR * 0.9;
      return wrap('180° Multi-Angle Triangle', `${s.area} · 三机位不越轴`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <line x1="${rx + 10}" y1="42" x2="${rx + rw - 10}" y2="42" stroke="#E11D48" stroke-width="1.2" stroke-dasharray="4 2"/>
        <text x="${rx + rw - 12}" y="37" text-anchor="end" font-size="6.8" font-weight="700" fill="#BE123C">180° 轴线（禁跨越）</text>
        ${person(130, 42, '主体')}
        ${camGlyph(130, 108, 130, 42, 'A 主机')}
        ${camGlyph(130 - r, 96, 130, 42, 'B 45°')}
        ${camGlyph(130 + r, 96, 130, 42, 'C 45°')}
      `, opts);
    },

    'spa-stg-soft-furnishing-rt60': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Soft Furnishing RT60 Control', `${s.area} · RT60 ${s.rt60}`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <rect x="${rx + 28}" y="34" width="${rw - 56}" height="64" rx="8" fill="#FEF3C7" fill-opacity="0.7" stroke="#D97706" stroke-dasharray="3 2"/>
        <text x="130" y="68" text-anchor="middle" font-size="7.2" font-weight="700" fill="#B45309">厚地毯吸音区</text>
        <path d="M ${rx + 4} 20 Q ${rx + 9} 30 ${rx + 4} 40 Q ${rx + 9} 50 ${rx + 4} 60 Q ${rx + 9} 70 ${rx + 4} 80 Q ${rx + 9} 90 ${rx + 4} 100" fill="none" stroke="#0F766E" stroke-width="3"/>
        <text x="${rx + 16}" y="22" font-size="6.8" font-weight="700" fill="#0F766E">厚窗帘</text>
        <rect x="${rx + rw - 18}" y="22" width="12" height="88" rx="2" fill="#CBD5E1" stroke="#475569"/>
        <text x="${rx + rw - 12}" y="66" text-anchor="middle" font-size="6.5" fill="#1E293B" transform="rotate(-90 ${rx + rw - 12} 66)">满书架扩散</text>
      `, opts);
    },

    'spa-stg-u-shape-seminar': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('U-Shape Seminar Layout', `${s.area} · ${s.cap}`, s.key === 'compact' ? 'is-crimson' : s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <rect x="82" y="12" width="96" height="6" rx="1.5" fill="#0284C7"/>
        <path d="M ${rx + 24} 34 V 96 H ${rx + rw - 24} V 34" fill="none" stroke="#475569" stroke-width="12" stroke-linejoin="round"/>
        <path d="M ${rx + 24} 34 V 96 H ${rx + rw - 24} V 34" fill="none" stroke="#E2E8F0" stroke-width="9" stroke-linejoin="round"/>
        ${person(130, 58, '主持走动区', '#0F766E')}
        <text x="130" y="118" text-anchor="middle" font-size="6.8" font-weight="700" fill="#475569">全员互视 · 后背通道 ${s.aisle}</text>
      `, opts);
    },

    'spa-stg-fishbowl-circle': (s, opts) => {
      const rIn = s.key === 'compact' ? 16 : s.key === 'spacious' ? 24 : 20;
      const rOut = rIn + 18;
      return wrap('Fishbowl Concentric Circle', `${s.area} · 内核+外环`, s.key === 'compact' ? 'is-crimson' : s.tagCls, `
        ${roomBox(s.pad, 8, 260 - s.pad * 2, 116, s.dims)}
        <circle cx="130" cy="66" r="${rOut}" fill="#F1F5F9" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4 2"/>
        <circle cx="130" cy="66" r="${rIn}" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.6"/>
        <circle cx="122" cy="60" r="3" fill="#0F766E"/>
        <circle cx="138" cy="60" r="3" fill="#0F766E"/>
        <circle cx="122" cy="72" r="3" fill="#0F766E"/>
        <circle cx="138" cy="72" r="3" fill="#FFFFFF" stroke="#0F766E" stroke-dasharray="1.5 1"/>
        <text x="130" y="22" text-anchor="middle" font-size="7" font-weight="700" fill="#0F766E">内圈留 1 空椅 · 外环聆听 (${s.cap})</text>
      `, opts);
    },

    'spa-stg-open-office-buffer': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Open Office Acoustic Buffer', `${s.area} · 声学隔离带`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <rect x="${rx + 8}" y="20" width="${rw * 0.34}" height="92" rx="3" fill="#CCFBF1" stroke="#0F766E"/>
        <text x="${rx + 8 + rw * 0.17}" y="68" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0F766E">专注静区</text>
        <rect x="${rx + 14 + rw * 0.34}" y="20" width="${rw * 0.22}" height="92" rx="3" fill="#E2E8F0" stroke="#475569" stroke-dasharray="3 2"/>
        <text x="${rx + 14 + rw * 0.45}" y="64" text-anchor="middle" font-size="6.8" font-weight="800" fill="#334155">电话亭</text>
        <text x="${rx + 14 + rw * 0.45}" y="75" text-anchor="middle" font-size="6.5" fill="#475569">缓冲带</text>
        <rect x="${rx + 20 + rw * 0.56}" y="20" width="${rw * 0.34}" height="92" rx="3" fill="#FEF3C7" stroke="#D97706"/>
        <text x="${rx + 20 + rw * 0.73}" y="68" text-anchor="middle" font-size="7.2" font-weight="700" fill="#B45309">协作动区</text>
      `, opts);
    },

    'spa-stg-studio-storage-wall': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Studio Hidden Storage Wall', `${s.area} · 景外收纳墙`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <rect x="${rx + 8}" y="16" width="24" height="100" rx="2" fill="#CBD5E1" stroke="#475569"/>
        <text x="${rx + 20}" y="68" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1E293B" transform="rotate(-90 ${rx + 20} 68)">画外整墙收纳</text>
        <rect x="${rx + 42}" y="22" width="${rw - 54}" height="88" rx="4" fill="#F8FAFC" stroke="#0284C7" stroke-dasharray="3 2"/>
        ${person(144, 66, '纯净入镜区')}
        ${dimLine(rx + 34, 102, 118, 102, `取物通道 ${s.aisle}`)}
      `, opts);
    },

    'spa-stg-day-night-convertible': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Day/Night Convertible Studio', `${s.area} · 3分钟切换`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        ${desk(78, 36, 104, 30, '常驻桌(滑轮灯架)')}
        ${person(130, 82, '办公↔拍摄')}
        <circle cx="76" cy="22" r="5" fill="#F59E0B"/>
        <circle cx="184" cy="22" r="5" fill="#8B5CF6"/>
        <line x1="76" y1="22" x2="184" y2="22" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 2"/>
        <text x="130" y="19" text-anchor="middle" font-size="6.8" font-weight="700" fill="#6D28D9">顶轨/预埋灯位</text>
        ${dimLine(78, 106, 182, 106, `收纳余量 ${s.aisle}`)}
      `, opts);
    },

    'spa-stg-hybrid-meeting-cam': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('Hybrid Meeting Camera Arc', `${s.area} · ${s.cap}`, s.tagCls, `
        ${roomBox(rx, 8, rw, 116, s.dims)}
        <rect x="86" y="12" width="88" height="6" rx="1.5" fill="#0F172A"/>
        ${camGlyph(130, 24, 130, 74, '广角中置')}
        <path d="M 80 78 Q 130 98 180 78" fill="none" stroke="#475569" stroke-width="10" stroke-linecap="round"/>
        <path d="M 80 78 Q 130 98 180 78" fill="none" stroke="#E2E8F0" stroke-width="7" stroke-linecap="round"/>
        ${person(92, 92, '', '#0284C7')}
        ${person(130, 100, '', '#0F766E')}
        ${person(168, 92, '', '#0284C7')}
        <text x="130" y="120" text-anchor="middle" font-size="6.8" font-weight="700" fill="#0369A1">弧形桌让全员正对远端镜头</text>
      `, opts);
    },

    // --- DIM 5: spatial-antipatterns (12) — ALL marked isTrap: true ---
    'spa-trp-backlit-window': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('ANTI-PATTERN: Backlit Window', `反模式 · ${s.area}`, 'is-crimson', `
        ${roomBox(rx, 8, rw, 116, s.dims, '#E11D48', '#FFF1F2')}
        ${windowSeg(66, 10, 194, 10, '强光大窗')}
        <polygon points="74,14 186,14 166,76 94,76" fill="#F59E0B" fill-opacity="0.28"/>
        ${person(130, 54, '人脸死黑', '#E11D48')}
        ${camGlyph(130, 106, 130, 16, '逆光过曝')}
        ${hazardBox(102, 24, 56, 16, '高反差死白')}
      `, { ...opts, isTrap: true });
    },

    'spa-trp-flat-wall-hugging': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('ANTI-PATTERN: Flat Wall Hugging', `反模式 · ${s.area}`, 'is-crimson', `
        ${roomBox(rx, 8, rw, 116, s.dims, '#E11D48', '#FFF1F2')}
        <line x1="56" y1="18" x2="204" y2="18" stroke="#BE123C" stroke-width="3.5"/>
        ${person(130, 29, '紧贴白墙', '#E11D48')}
        ${hazardBox(94, 19, 72, 13, '浓重硬投影')}
        ${lightBeam(130, 96, 130, 29, 20, '#E11D48', '正面直打')}
        ${camGlyph(130, 110, 130, 29, '扁平无景深')}
      `, { ...opts, isTrap: true });
    },

    'spa-trp-overhead-raccoon': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('ANTI-PATTERN: Overhead Downlight', `反模式 · ${s.area}`, 'is-crimson', `
        ${roomBox(rx, 8, rw, 116, s.dims, '#E11D48', '#FFF1F2')}
        <circle cx="130" cy="60" r="24" fill="#F59E0B" fill-opacity="0.22" stroke="#E11D48" stroke-dasharray="3 2"/>
        <circle cx="130" cy="60" r="7" fill="#E11D48"/>
        ${person(130, 60, '头顶正下方', '#BE123C')}
        ${hazardBox(78, 92, 104, 20, '眼窝黑影（熊猫眼）')}
      `, { ...opts, isTrap: true });
    },

    'spa-trp-mixed-kelvin-clash': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('ANTI-PATTERN: Mixed Kelvin Clash', `反模式 · ${s.area}`, 'is-crimson', `
        ${roomBox(rx, 8, rw, 116, s.dims, '#E11D48', '#FFF1F2')}
        ${lightBeam(rx + 18, 44, 130, 64, 20, '#F59E0B', '2700K 暖黄')}
        ${lightBeam(rx + rw - 18, 44, 130, 64, 20, '#0284C7', '6500K 冷蓝')}
        ${person(130, 64, '阴阳色偏', '#E11D48')}
        ${hazardBox(86, 94, 88, 18, '白平衡无法校准')}
      `, { ...opts, isTrap: true });
    },

    'spa-trp-glasses-glare': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('ANTI-PATTERN: Glasses Direct Glare', `反模式 · ${s.area}`, 'is-crimson', `
        ${roomBox(rx, 8, rw, 116, s.dims, '#E11D48', '#FFF1F2')}
        ${person(130, 40, '戴眼镜主体', '#E11D48')}
        ${lightBeam(130, 92, 130, 44, 18, '#E11D48', '正轴环形灯')}
        <line x1="130" y1="46" x2="130" y2="104" stroke="#BE123C" stroke-width="2"/>
        ${camGlyph(130, 108, 130, 40, '镜片死白')}
        ${hazardBox(152, 54, 72, 22, '入射=反射角')}
      `, { ...opts, isTrap: true });
    },

    'spa-trp-flutter-echo-box': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('ANTI-PATTERN: Flutter Echo Box', `反模式 · RT60 >1.2s`, 'is-crimson', `
        ${roomBox(rx, 8, rw, 116, s.dims, '#E11D48', '#FFF1F2')}
        <polyline points="${rx + 8},36 ${rx + rw - 8},50 ${rx + 8},64 ${rx + rw - 8},78 ${rx + 8},92 ${rx + rw - 8},106" fill="none" stroke="#E11D48" stroke-width="1.5"/>
        ${person(130, 66, '空房硬墙', '#BE123C')}
        ${hazardBox(82, 14, 96, 18, '平行墙金属颤动回声')}
      `, { ...opts, isTrap: true });
    },

    'spa-trp-dead-end-bottleneck': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      const mid = uid('dead');
      return wrap('ANTI-PATTERN: Dead-End Bottleneck', `反模式 · ${s.area}`, 'is-crimson', `
        <defs>${markerDef(mid, '#E11D48')}</defs>
        ${roomBox(rx, 8, rw, 116, s.dims, '#E11D48', '#FFF1F2')}
        <rect x="${rx + 46}" y="22" width="${rw - 56}" height="28" fill="#CBD5E1" stroke="#64748B"/>
        <rect x="${rx + 46}" y="82" width="${rw - 56}" height="28" fill="#CBD5E1" stroke="#64748B"/>
        <line x1="${rx + 14}" y1="62" x2="${rx + rw - 24}" y2="62" stroke="#E11D48" stroke-width="1.8" marker-end="url(#${mid})"/>
        <line x1="${rx + rw - 24}" y1="70" x2="${rx + 14}" y2="70" stroke="#BE123C" stroke-width="1.8" marker-end="url(#${mid})"/>
        ${hazardBox(rx + rw - 52, 52, 42, 26, '死胡同')}
      `, { ...opts, isTrap: true });
    },

    'spa-trp-entry-congestion': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('ANTI-PATTERN: Entry Congestion', `反模式 · ${s.area}`, 'is-crimson', `
        ${roomBox(rx, 8, rw, 116, s.dims, '#E11D48', '#FFF1F2')}
        ${desk(rx + 18, 44, 34, 44, '紧贴门签到')}
        <circle cx="${rx + 8}" cy="58" r="4" fill="#E11D48"/>
        <circle cx="${rx + 12}" cy="68" r="4" fill="#E11D48"/>
        <circle cx="${rx + 6}" cy="76" r="4" fill="#E11D48"/>
        ${hazardBox(rx + 60, 44, 96, 44, '入口堵死 · 队列外溢')}
      `, { ...opts, isTrap: true });
    },

    'spa-trp-screen-window-glare': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('ANTI-PATTERN: Screen Window Glare', `反模式 · ${s.area}`, 'is-crimson', `
        ${roomBox(rx, 8, rw, 116, s.dims, '#E11D48', '#FFF1F2')}
        ${desk(86, 20, 88, 26, '背窗显示器')}
        <rect x="114" y="25" width="32" height="6" rx="1" fill="#0F172A"/>
        ${person(130, 62, '视线受眩', '#E11D48')}
        ${windowSeg(76, 122, 184, 122, '')}
        <polygon points="88,120 172,120 148,31 112,31" fill="#F59E0B" fill-opacity="0.24"/>
        ${hazardBox(84, 82, 92, 18, '窗光直射镜面屏')}
      `, { ...opts, isTrap: true });
    },

    'spa-trp-chair-door-collision': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('ANTI-PATTERN: Chair-Door Collision', `反模式 · ${s.area}`, 'is-crimson', `
        ${roomBox(rx, 8, rw, 116, s.dims, '#E11D48', '#FFF1F2')}
        ${desk(rx + 16, 20, 76, 26, '门后书桌')}
        ${person(rx + 54, 64, '椅背', '#E11D48')}
        <path d="M ${rx + 12} 124 L ${rx + 12} 70 A 54 54 0 0 1 ${rx + 66} 124 Z" fill="#FFE4E6" fill-opacity="0.8" stroke="#E11D48" stroke-width="1.5" stroke-dasharray="3 2"/>
        ${hazardBox(rx + 78, 72, 92, 24, '开门扇撞击椅背')}
      `, { ...opts, isTrap: true });
    },

    'spa-trp-cables-trip-hazard': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('ANTI-PATTERN: Cable Trip Hazard', `反模式 · ${s.area}`, 'is-crimson', `
        ${roomBox(rx, 8, rw, 116, s.dims, '#E11D48', '#FFF1F2')}
        <path d="M ${rx + 10} 26 Q 90 78 140 52 T ${rx + rw - 12} 102" fill="none" stroke="#E11D48" stroke-width="2.2"/>
        <path d="M ${rx + 10} 96 Q 110 40 160 88 T ${rx + rw - 12} 28" fill="none" stroke="#B45309" stroke-width="2"/>
        ${hazardBox(86, 52, 88, 26, '通道拉飞线绊倒风险')}
      `, { ...opts, isTrap: true });
    },

    'spa-trp-stage-pillar-blindspot': (s, opts) => {
      const rx = s.pad;
      const rw = 260 - s.pad * 2;
      return wrap('ANTI-PATTERN: Pillar Sightline Blindspot', `反模式 · ${s.area}`, 'is-crimson', `
        ${roomBox(rx, 8, rw, 116, s.dims, '#E11D48', '#FFF1F2')}
        <rect x="${rx + 10}" y="26" width="18" height="80" rx="2" fill="#0284C7"/>
        <rect x="116" y="54" width="18" height="24" rx="2" fill="#334155"/>
        <text x="125" y="69" text-anchor="middle" font-size="7" font-weight="800" fill="#FFFFFF">柱</text>
        <polygon points="134,54 ${rx + rw - 8},24 ${rx + rw - 8},108 134,78" fill="#E11D48" fill-opacity="0.22" stroke="#E11D48" stroke-dasharray="3 2"/>
        <text x="${rx + rw - 42}" y="68" text-anchor="middle" font-size="7.2" font-weight="800" fill="#BE123C">视线死角盲区</text>
      `, { ...opts, isTrap: true });
    },
  };

  function render(assetRef, opts = {}) {
    const id = String(assetRef || '').replace(/^specimen-/, '');
    const fn = RENDERERS[id];
    const s = scaleInfo(opts.roomScale || 'standard');
    if (!fn) {
      return wrap('Missing Specimen', id, 'is-crimson', `<text x="130" y="68" text-anchor="middle" font-size="9" fill="#BE123C">MISSING: ${esc(id)}</text>`, {
        clearanceNote: opts.clearanceNote || '未找到对应样本渲染器',
        isTrap: true,
      });
    }
    return fn(s, opts);
  }

  window.SpaSpecimens = { render, RENDERERS };
})();

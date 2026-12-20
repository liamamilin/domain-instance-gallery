/* UI & Interaction Gallery — 160 Live Interactive Micro-UI Specimens */
(function () {
  'use strict';

  function stage(inner, specTag, extraClass) {
    return `<div class="ui-mini ${extraClass || ''}">
      <span class="ui-spec-tag">${specTag}</span>
      ${inner}
    </div>`;
  }

  const RENDERERS = {
    // ==================== 01. UI VISUAL STYLES (10) ====================
    'specimen-ui-style-minimal-saas': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:10px;gap:8px;">
          <div class="um-row" style="justify-content:space-between;border-bottom:1px solid var(--u-border);padding-bottom:6px;">
            <span style="font-size:10px;font-weight:700;">Linear / Issues</span>
            <span class="um-btn ui-hot" style="padding:2px 7px;font-size:8.5px;">+ New</span>
          </div>
          <div class="um-row" style="justify-content:space-between;font-size:9px;padding:4px 6px;border:1px solid var(--u-border);border-radius:6px;">
            <span>● ENG-412 Sync engine</span>
            <span class="um-kbd">In Progress</span>
          </div>
          <div class="um-row" style="justify-content:space-between;font-size:9px;padding:4px 6px;border:1px solid var(--u-border);border-radius:6px;opacity:.75;">
            <span>○ ENG-415 Keyboard nav</span>
            <span class="um-kbd">Todo</span>
          </div>
        </div>`,
        '1px BORDER · 6px RADIUS'
      ),

    'specimen-ui-style-swiss-editorial': () =>
      stage(
        `<div style="width:100%;height:146px;background:#F6F3EC;color:#141414;border:1px solid #141414;display:grid;grid-template-columns:1fr 1fr;">
          <div style="padding:10px;border-right:1px solid #141414;display:flex;flex-direction:column;justify-content:space-between;">
            <span style="font-family:monospace;font-size:8.5px;color:#C83E2B;font-weight:700;">01 / ARCHIVE</span>
            <div style="font-size:17px;font-weight:900;line-height:1.05;letter-spacing:-0.03em;">SWISS<br/>GRID UI</div>
          </div>
          <div style="padding:10px;display:flex;flex-direction:column;justify-content:space-between;">
            <div style="font-size:8.5px;line-height:1.4;color:#44403C;">0px corners · explicit 1px rules · high typographic contrast</div>
            <div class="ui-hot" style="border-top:1px solid #141414;padding-top:5px;font-family:monospace;font-size:8.5px;font-weight:700;">INDEX → 050</div>
          </div>
        </div>`,
        '0px SHARP · 1px GRID',
        'ui-lock-theme'
      ),

    'specimen-ui-style-bento-modular': () =>
      stage(
        `<div style="width:100%;height:146px;display:grid;grid-template-columns:1.3fr 1fr;grid-template-rows:1fr 1fr;gap:7px;">
          <div class="ui-hot" style="grid-row:1/3;background:var(--u-surface);border:1px solid var(--u-border);border-radius:14px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;">
            <span style="font-size:8.5px;color:var(--u-muted);font-weight:600;">NEURAL ENGINE</span>
            <div style="font-size:20px;font-weight:800;letter-spacing:-0.03em;">16×</div>
            <span style="font-size:8.5px;color:var(--u-muted);">Faster local inference</span>
          </div>
          <div style="background:linear-gradient(135deg,#2563EB,#4F46E5);color:#FFF;border-radius:14px;padding:8px;display:flex;flex-direction:column;justify-content:center;">
            <span style="font-size:8px;opacity:.8;">BATTERY</span>
            <strong style="font-size:13px;">22 hrs</strong>
          </div>
          <div style="background:var(--u-surface);border:1px solid var(--u-border);border-radius:14px;padding:8px;display:flex;align-items:center;justify-content:space-between;">
            <span style="font-size:9px;font-weight:700;">ProMotion</span>
            <span class="um-pill is-on">120Hz</span>
          </div>
        </div>`,
        '16px BENTO TILES'
      ),

    'specimen-ui-style-dense-pro': () =>
      stage(
        `<div style="width:100%;height:146px;background:#11141B;color:#E2E8F0;border:1px solid #2A3241;border-radius:4px;font-family:monospace;font-size:8.5px;display:flex;flex-direction:column;">
          <div style="display:flex;justify-content:space-between;padding:4px 7px;background:#1A202C;border-bottom:1px solid #2A3241;">
            <span>● PROD-US-EAST</span><span style="color:#10B981;">99.98% OK</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1px;background:#2A3241;flex:1;">
            <div style="background:#11141B;padding:5px;"><div style="color:#64748B;">P99 LAT</div><div style="font-size:12px;color:#38BDF8;font-weight:700;">18.4ms</div></div>
            <div style="background:#11141B;padding:5px;"><div style="color:#64748B;">QPS</div><div style="font-size:12px;color:#F8FAFC;font-weight:700;">42,910</div></div>
            <div style="background:#11141B;padding:5px;"><div style="color:#64748B;">ERR</div><div style="font-size:12px;color:#F59E0B;font-weight:700;">0.02%</div></div>
          </div>
          <div class="ui-hot" style="padding:4px 7px;border-top:1px solid #2A3241;display:flex;justify-content:space-between;color:#94A3B8;">
            <span>X:240 Y:128 W:960</span><span>24px COMPACT</span>
          </div>
        </div>`,
        '24px COMPACT PRO',
        'ui-lock-theme'
      ),

    'specimen-ui-style-editorial-commerce': () =>
      stage(
        `<div style="width:100%;height:146px;background:#FAF8F5;color:#1C1917;border:1px solid #E7E5E4;border-radius:4px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;text-align:center;">
          <span style="font-size:7.5px;letter-spacing:0.2em;color:#78716C;">ATELIER COLLECTION · NO. 04</span>
          <div style="font-family:Georgia,serif;font-size:20px;font-weight:400;letter-spacing:-0.01em;">Quiet Objects</div>
          <span class="ui-hot" style="font-size:8.5px;border-bottom:1px solid #1C1917;padding-bottom:2px;letter-spacing:0.08em;">EXPLORE EDITION</span>
        </div>`,
        '50%+ NEGATIVE SPACE',
        'ui-lock-theme'
      ),

    'specimen-ui-style-glassmorphism': () =>
      stage(
        `<div style="width:100%;height:146px;border-radius:10px;position:relative;overflow:hidden;background:linear-gradient(135deg,#0EA5E9 0%,#6366F1 52%,#EC4899 100%);display:flex;align-items:center;justify-content:center;">
          <div style="position:absolute;width:72px;height:72px;border-radius:50%;background:#FDE047;top:-14px;left:18px;opacity:.8;"></div>
          <div class="ui-hot" style="position:relative;width:78%;padding:12px;border-radius:12px;background:rgba(255,255,255,0.2);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,0.42);color:#FFF;box-shadow:0 8px 20px rgba(0,0,0,0.16);">
            <div style="font-size:10px;font-weight:700;">Spatial Control</div>
            <div style="font-size:8.5px;opacity:.9;margin-top:3px;">backdrop-filter: blur(20px)</div>
          </div>
        </div>`,
        'FROSTED GLASS + RIM',
        'ui-lock-theme'
      ),

    'specimen-ui-style-neobrutalism': () =>
      stage(
        `<div style="width:100%;height:146px;background:#FEF9C3;border:2px solid #111;padding:12px;display:flex;flex-direction:column;justify-content:space-between;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="background:#F472B6;border:2px solid #111;padding:2px 6px;font-size:8.5px;font-weight:900;color:#111;">NEW DROP</span>
            <span style="font-weight:900;font-size:12px;color:#111;">$29</span>
          </div>
          <div style="font-size:13px;font-weight:900;color:#111;">Creator Asset Kit</div>
          <div class="ui-hot" style="align-self:flex-start;background:#34D399;color:#111;border:2px solid #111;box-shadow:3px 3px 0 #111;padding:4px 10px;font-size:9px;font-weight:900;">BUY NOW →</div>
        </div>`,
        '2px INK · 4px HARD SHADOW',
        'ui-lock-theme'
      ),

    'specimen-ui-style-soft-tactile': () =>
      stage(
        `<div style="width:100%;height:146px;background:#EAECEF;border-radius:12px;display:flex;align-items:center;justify-content:center;gap:14px;">
          <div class="ui-hot" style="width:48px;height:48px;border-radius:14px;background:#EAECEF;box-shadow:-5px -5px 10px #FFFFFF, 5px 5px 10px #CBD2DC;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;color:#334155;">▶</div>
          <div style="width:48px;height:48px;border-radius:14px;background:#EAECEF;box-shadow:inset 4px 4px 8px #CBD2DC, inset -4px -4px 8px #FFFFFF;display:flex;align-items:center;justify-content:center;">
            <span style="width:10px;height:10px;border-radius:50%;background:#F97316;box-shadow:0 0 6px #F97316;"></span>
          </div>
          <div style="width:52px;height:24px;border-radius:999px;background:#EAECEF;box-shadow:inset 3px 3px 6px #CBD2DC, inset -3px -3px 6px #FFFFFF;padding:3px;display:flex;align-items:center;justify-content:flex-end;">
            <span style="width:18px;height:18px;border-radius:50%;background:#FFFFFF;box-shadow:0 2px 4px rgba(0,0,0,0.15);"></span>
          </div>
        </div>`,
        'SOFT RELIEF · HARDWARE',
        'ui-lock-theme'
      ),

    'specimen-ui-style-dark-ambient': () =>
      stage(
        `<div style="width:100%;height:146px;background:radial-gradient(circle at 50% 0%, rgba(99,102,241,0.28), #0B0D12 68%);border-radius:10px;border:1px solid rgba(255,255,255,0.1);padding:12px;display:flex;flex-direction:column;justify-content:space-between;color:#F8FAFC;">
          <div style="display:flex;justify-content:space-between;font-size:8.5px;color:#94A3B8;">
            <span>✦ AI WORKSPACE</span><span>⌘K</span>
          </div>
          <div class="ui-hot" style="background:#141824;border-top:1px solid rgba(165,180,252,0.45);border-radius:8px;padding:9px;font-size:9.5px;">
            <div style="font-weight:700;">Synthesize architecture</div>
            <div style="font-size:8px;color:#94A3B8;margin-top:2px;">#0B0D12 → #141824 + 1px top rim</div>
          </div>
        </div>`,
        'OBSIDIAN + 1px TOP RIM',
        'ui-lock-theme'
      ),

    'specimen-ui-style-warm-paper': () =>
      stage(
        `<div style="width:100%;height:146px;background:#FAF6EE;color:#292524;border:1px solid #E7E0D2;border-radius:8px;padding:12px 14px;display:flex;flex-direction:column;justify-content:center;gap:6px;font-family:Georgia,serif;">
          <div style="font-size:11.5px;font-weight:700;">On Clarity of Interfaces</div>
          <div style="font-size:9.5px;line-height:1.55;color:#44403C;">
            Good reading tools recede quietly so <span class="ui-hot" style="background:#FEF08A;padding:0 3px;border-radius:2px;">the reader stays inside the idea</span> without visual fatigue.
          </div>
        </div>`,
        'WARM PAPER · CALM CHROME',
        'ui-lock-theme'
      ),

    // ==================== 02. PAGE LAYOUTS & SHELLS (10) ====================
    'specimen-ui-layout-sidebar-main': () =>
      stage(
        `<div class="um-shell">
          <div class="ui-hot" style="width:30%;background:var(--u-surface-2);border-right:1px solid var(--u-border);padding:8px;display:flex;flex-direction:column;gap:5px;">
            <div class="um-line um-line-strong" style="width:70%;"></div>
            <div class="um-line" style="width:90%;background:var(--u-accent);opacity:.8;"></div>
            <div class="um-line" style="width:80%;"></div>
            <div class="um-line" style="width:65%;"></div>
          </div>
          <div style="flex:1;padding:10px;display:flex;flex-direction:column;gap:8px;">
            <div class="um-line um-line-strong" style="width:45%;height:8px;"></div>
            <div style="flex:1;border:1px dashed var(--u-border);border-radius:5px;background:var(--u-bg);"></div>
          </div>
        </div>`,
        '240px SIDEBAR + 1fr MAIN'
      ),

    'specimen-ui-layout-three-pane': () =>
      stage(
        `<div class="um-shell">
          <div style="width:20%;background:var(--u-surface-2);border-right:1px solid var(--u-border);padding:6px;display:flex;flex-direction:column;gap:5px;">
            <div class="um-line" style="background:var(--u-accent);"></div>
            <div class="um-line"></div><div class="um-line"></div>
          </div>
          <div class="ui-hot" style="width:32%;border-right:1px solid var(--u-border);padding:6px;display:flex;flex-direction:column;gap:5px;">
            <div style="padding:5px;border-radius:4px;background:var(--u-accent-soft);border:1px solid var(--u-accent);"><div class="um-line um-line-strong" style="width:80%;"></div></div>
            <div style="padding:5px;border-radius:4px;background:var(--u-surface-2);"><div class="um-line" style="width:70%;"></div></div>
            <div style="padding:5px;border-radius:4px;background:var(--u-surface-2);"><div class="um-line" style="width:60%;"></div></div>
          </div>
          <div style="flex:1;padding:8px;display:flex;flex-direction:column;gap:6px;">
            <div class="um-line um-line-strong" style="width:60%;height:8px;"></div>
            <div class="um-line" style="width:92%;"></div>
            <div class="um-line" style="width:78%;"></div>
          </div>
        </div>`,
        'NAV / LIST / DETAIL'
      ),

    'specimen-ui-layout-split-pane': () =>
      stage(
        `<div class="um-shell">
          <div style="flex:1;padding:8px;font-family:monospace;font-size:8px;color:var(--u-muted);display:flex;flex-direction:column;gap:4px;">
            <span style="color:var(--u-accent);font-weight:700;">EDITOR</span>
            <span># Title</span>
            <span>&lt;Card /&gt;</span>
          </div>
          <div class="ui-hot" style="width:6px;background:var(--u-surface-2);border-left:1px solid var(--u-border);border-right:1px solid var(--u-border);display:flex;align-items:center;justify-content:center;font-size:8px;color:var(--u-muted);">⋮</div>
          <div style="flex:1;padding:8px;background:var(--u-bg);display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:8px;font-weight:700;">LIVE PREVIEW</span>
            <div style="flex:1;background:var(--u-surface);border:1px solid var(--u-border);border-radius:5px;"></div>
          </div>
        </div>`,
        '50/50 RESIZABLE SPLIT'
      ),

    'specimen-ui-layout-canvas-inspector': () =>
      stage(
        `<div class="um-shell" style="position:relative;background-image:radial-gradient(var(--u-border) 1px, transparent 1px);background-size:10px 10px;">
          <div style="width:18%;background:var(--u-surface);border-right:1px solid var(--u-border);padding:5px;display:flex;flex-direction:column;gap:4px;">
            <div class="um-line"></div><div class="um-line" style="background:var(--u-accent);"></div><div class="um-line"></div>
          </div>
          <div style="flex:1;display:flex;align-items:center;justify-content:center;position:relative;">
            <div class="ui-hot" style="width:58px;height:44px;border:1.5px solid var(--u-accent);background:var(--u-accent-soft);border-radius:4px;"></div>
            <div style="position:absolute;bottom:6px;background:var(--u-surface);border:1px solid var(--u-border);border-radius:999px;padding:2px 10px;font-size:8px;box-shadow:0 2px 6px rgba(0,0,0,0.08);">↖ □ T ○</div>
          </div>
          <div style="width:24%;background:var(--u-surface);border-left:1px solid var(--u-border);padding:6px;display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:7.5px;font-weight:700;color:var(--u-muted);">INSPECT</span>
            <div class="um-line"></div><div class="um-line" style="width:70%;"></div>
          </div>
        </div>`,
        'INFINITE CANVAS + INSPECTOR'
      ),

    'specimen-ui-layout-holy-grail': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;">
          <div style="height:22px;border-bottom:1px solid var(--u-border);padding:0 8px;display:flex;align-items:center;justify-content:space-between;font-size:8px;font-weight:700;">
            <span>DOCS</span><span class="um-kbd">⌘K</span>
          </div>
          <div style="flex:1;display:flex;">
            <div style="width:22%;border-right:1px solid var(--u-border);padding:6px;display:flex;flex-direction:column;gap:4px;">
              <div class="um-line" style="background:var(--u-accent);"></div><div class="um-line"></div><div class="um-line"></div>
            </div>
            <div class="ui-hot" style="flex:1;padding:8px 12px;display:flex;flex-direction:column;gap:5px;">
              <div class="um-line um-line-strong" style="width:55%;height:7px;"></div>
              <div class="um-line"></div><div class="um-line" style="width:88%;"></div><div class="um-line" style="width:72%;"></div>
            </div>
            <div style="width:20%;border-left:1px solid var(--u-border);padding:6px;display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:7px;color:var(--u-muted);">TOC</span>
              <div class="um-line" style="background:var(--u-accent);width:85%;"></div>
              <div class="um-line" style="width:70%;"></div>
            </div>
          </div>
        </div>`,
        'NAV / 68ch PROSE / TOC'
      ),

    'specimen-ui-layout-bento-grid': () =>
      stage(
        `<div style="width:100%;height:146px;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(2,1fr);gap:6px;">
          <div class="ui-hot" style="grid-column:1/3;grid-row:1/3;background:var(--u-accent-soft);border:1px solid var(--u-accent);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;color:var(--u-accent);">2×2 HERO</div>
          <div style="grid-column:3/5;background:var(--u-surface);border:1px solid var(--u-border);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;">2×1 WIDE</div>
          <div style="background:var(--u-surface);border:1px solid var(--u-border);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:8.5px;font-weight:700;">1×1</div>
          <div style="background:var(--u-surface);border:1px solid var(--u-border);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:8.5px;font-weight:700;">1×1</div>
        </div>`,
        '4-COL SPAN MATRIX'
      ),

    'specimen-ui-layout-masonry-feed': () =>
      stage(
        `<div style="width:100%;height:146px;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
          <div style="display:flex;flex-direction:column;gap:6px;">
            <div class="ui-hot" style="height:78px;border-radius:6px;background:var(--u-accent-soft);border:1px solid var(--u-accent);"></div>
            <div style="flex:1;border-radius:6px;background:var(--u-surface);border:1px solid var(--u-border);"></div>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            <div style="height:44px;border-radius:6px;background:var(--u-surface);border:1px solid var(--u-border);"></div>
            <div style="flex:1;border-radius:6px;background:var(--u-surface-2);border:1px solid var(--u-border);"></div>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            <div style="height:64px;border-radius:6px;background:var(--u-surface-2);border:1px solid var(--u-border);"></div>
            <div style="flex:1;border-radius:6px;background:var(--u-surface);border:1px solid var(--u-border);"></div>
          </div>
        </div>`,
        'NATURAL ASPECT PACKING'
      ),

    'specimen-ui-layout-sticky-scrollytelling': () =>
      stage(
        `<div class="um-shell" style="padding:8px;gap:8px;">
          <div style="width:42%;display:flex;flex-direction:column;gap:6px;justify-content:center;">
            <div style="padding:5px;border-radius:5px;background:var(--u-accent-soft);border-left:2px solid var(--u-accent);font-size:8px;font-weight:700;">01. Active Beat</div>
            <div style="padding:5px;border-radius:5px;opacity:.45;font-size:8px;">02. Scroll Next ↓</div>
            <div style="padding:5px;border-radius:5px;opacity:.3;font-size:8px;">03. Reveal ↓</div>
          </div>
          <div class="ui-hot" style="flex:1;background:var(--u-surface-2);border:1px solid var(--u-border);border-radius:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;">
            <span class="um-pill is-on">STICKY STAGE</span>
            <span style="font-size:8px;color:var(--u-muted);">Syncs with scroll</span>
          </div>
        </div>`,
        'SCROLL BEATS + STICKY'
      ),

    'specimen-ui-layout-centered-reading': () =>
      stage(
        `<div class="um-shell" style="justify-content:center;background:var(--u-bg);">
          <div class="ui-hot" style="width:56%;background:var(--u-surface);border-left:1px dashed var(--u-border);border-right:1px dashed var(--u-border);padding:12px;display:flex;flex-direction:column;gap:6px;">
            <div class="um-line um-line-strong" style="width:72%;height:8px;"></div>
            <div class="um-line"></div>
            <div class="um-line" style="width:92%;"></div>
            <div class="um-line" style="width:84%;"></div>
            <div class="um-line" style="width:60%;margin-top:4px;"></div>
          </div>
        </div>`,
        '65ch CENTERED AXIS'
      ),

    'specimen-ui-layout-master-detail': () =>
      stage(
        `<div class="um-shell">
          <div style="flex:1;padding:7px;display:flex;flex-direction:column;gap:4px;">
            <div class="um-line" style="height:8px;width:100%;opacity:.4;"></div>
            <div style="height:22px;border-radius:4px;background:var(--u-accent-soft);border:1px solid var(--u-accent);padding:0 6px;display:flex;align-items:center;font-size:8px;font-weight:700;">▶ #1042 Selected Row</div>
            <div style="height:20px;border-radius:4px;background:var(--u-surface-2);"></div>
            <div style="height:20px;border-radius:4px;background:var(--u-surface-2);"></div>
          </div>
          <div class="ui-hot" style="width:42%;border-left:1px solid var(--u-border);background:var(--u-bg);padding:8px;display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:8.5px;font-weight:700;">Detail #1042</span>
            <div class="um-line"></div><div class="um-line" style="width:75%;"></div>
            <span class="um-btn" style="margin-top:auto;padding:2px 6px;font-size:8px;">Approve</span>
          </div>
        </div>`,
        'TABLE + CONTEXT DETAIL'
      ),

    // ==================== 03. NAVIGATION PATTERNS (10) ====================
    'specimen-ui-nav-command-palette': () =>
      stage(
        `<div class="um-shell" style="align-items:center;justify-content:center;background:rgba(15,23,42,0.22);padding:10px;">
          <div class="ui-hot" style="width:86%;background:var(--u-surface);border:1px solid var(--u-border);border-radius:9px;box-shadow:0 10px 24px rgba(0,0,0,0.18);overflow:hidden;">
            <div style="padding:7px 9px;border-bottom:1px solid var(--u-border);display:flex;justify-content:space-between;font-size:9px;">
              <span>🔍 Type a command...</span><span class="um-kbd">⌘K</span>
            </div>
            <div style="padding:5px;display:flex;flex-direction:column;gap:3px;font-size:8.5px;">
              <div style="padding:4px 6px;border-radius:4px;background:var(--u-accent-soft);color:var(--u-accent);display:flex;justify-content:space-between;font-weight:600;"><span>Create new project</span><span class="um-kbd">↵</span></div>
              <div style="padding:4px 6px;display:flex;justify-content:space-between;color:var(--u-muted);"><span>Switch to Dark Mode</span><span class="um-kbd">⌘D</span></div>
            </div>
          </div>
        </div>`,
        '⌘K FUZZY LAUNCHER'
      ),

    'specimen-ui-nav-collapsible-rail': () =>
      stage(
        `<div class="um-shell">
          <div class="ui-hot" style="width:38px;background:var(--u-surface-2);border-right:1px solid var(--u-border);display:flex;flex-direction:column;align-items:center;padding:8px 0;gap:9px;font-size:11px;">
            <span style="color:var(--u-accent);">⌂</span>
            <span style="opacity:.6;">☰</span>
            <span style="opacity:.6;">★</span>
            <span style="margin-top:auto;font-size:9px;opacity:.6;">»</span>
          </div>
          <div style="flex:1;padding:10px;position:relative;display:flex;align-items:flex-start;">
            <span style="background:#0F172A;color:#FFF;font-size:8px;padding:3px 7px;border-radius:4px;">Home (Hover Tooltip)</span>
          </div>
        </div>`,
        '58px RAIL + TOOLTIP'
      ),

    'specimen-ui-nav-top-mega-menu': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;">
          <div style="height:24px;border-bottom:1px solid var(--u-border);padding:0 10px;display:flex;align-items:center;gap:12px;font-size:8.5px;font-weight:700;">
            <span style="color:var(--u-accent);">Products ▾</span><span style="opacity:.6;">Solutions</span><span style="opacity:.6;">Docs</span>
          </div>
          <div class="ui-hot" style="margin:6px 10px;padding:8px;border:1px solid var(--u-border);border-radius:7px;background:var(--u-surface);box-shadow:0 6px 16px rgba(0,0,0,0.08);display:grid;grid-template-columns:1fr 1fr 0.9fr;gap:8px;font-size:8px;">
            <div><strong>Payments</strong><div style="color:var(--u-muted);">Global billing</div></div>
            <div><strong>Analytics</strong><div style="color:var(--u-muted);">Live funnels</div></div>
            <div style="background:var(--u-accent-soft);border-radius:5px;padding:5px;color:var(--u-accent);font-weight:700;">★ New v4</div>
          </div>
        </div>`,
        'MULTI-COL MEGA MENU'
      ),

    'specimen-ui-nav-bottom-tab-bar': () =>
      stage(
        `<div style="width:128px;height:146px;border:2px solid var(--u-border);border-radius:16px;background:var(--u-surface);display:flex;flex-direction:column;overflow:hidden;">
          <div style="flex:1;padding:10px;display:flex;flex-direction:column;gap:6px;">
            <div class="um-line um-line-strong" style="width:65%;"></div>
            <div style="flex:1;border-radius:6px;background:var(--u-surface-2);"></div>
          </div>
          <div class="ui-hot" style="height:34px;border-top:1px solid var(--u-border);display:grid;grid-template-columns:repeat(4,1fr);align-items:center;text-align:center;font-size:7.5px;">
            <span style="color:var(--u-accent);font-weight:800;">●<br/>Home</span>
            <span style="color:var(--u-muted);">○<br/>Find</span>
            <span style="color:var(--u-muted);">○<br/>Chat</span>
            <span style="color:var(--u-muted);">○<br/>Me</span>
          </div>
        </div>`,
        '4-TAB THUMB ZONE'
      ),

    'specimen-ui-nav-workspace-switcher': () =>
      stage(
        `<div class="um-shell" style="padding:10px;align-items:flex-start;">
          <div class="ui-hot" style="width:78%;border:1px solid var(--u-border);border-radius:8px;background:var(--u-surface);overflow:hidden;box-shadow:0 6px 16px rgba(0,0,0,0.08);">
            <div style="padding:6px 8px;background:var(--u-surface-2);border-bottom:1px solid var(--u-border);display:flex;justify-content:space-between;align-items:center;font-size:9px;font-weight:700;">
              <span>◆ Acme Prod</span><span style="color:var(--u-accent);">✓</span>
            </div>
            <div style="padding:6px 8px;display:flex;justify-content:space-between;font-size:8.5px;color:var(--u-muted);">
              <span>◇ Acme Staging</span><span>Dev</span>
            </div>
            <div style="padding:5px 8px;border-top:1px solid var(--u-border);font-size:8px;color:var(--u-accent);font-weight:600;">+ Create workspace</div>
          </div>
        </div>`,
        'GLOBAL TENANT SCOPE'
      ),

    'specimen-ui-nav-segmented-tabs': () =>
      stage(
        `<div style="width:92%;display:flex;flex-direction:column;align-items:center;gap:12px;">
          <div class="ui-hot" style="background:var(--u-surface-2);padding:3px;border-radius:8px;border:1px solid var(--u-border);display:grid;grid-template-columns:repeat(3,1fr);width:100%;text-align:center;font-size:9px;font-weight:600;">
            <span style="background:var(--u-surface);border-radius:6px;padding:4px 0;box-shadow:0 1px 3px rgba(0,0,0,0.1);">Board</span>
            <span style="padding:4px 0;color:var(--u-muted);">Table</span>
            <span style="padding:4px 0;color:var(--u-muted);">Timeline</span>
          </div>
          <div style="width:100%;display:flex;gap:14px;border-bottom:1px solid var(--u-border);font-size:9px;padding:0 6px;">
            <span style="border-bottom:2px solid var(--u-accent);padding-bottom:4px;font-weight:700;color:var(--u-accent);">Overview</span>
            <span style="color:var(--u-muted);padding-bottom:4px;">Metrics</span>
            <span style="color:var(--u-muted);padding-bottom:4px;">Logs</span>
          </div>
        </div>`,
        'MUTUALLY EXCLUSIVE'
      ),

    'specimen-ui-nav-breadcrumbs': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:12px;justify-content:center;gap:12px;">
          <div class="ui-hot" style="display:flex;align-items:center;gap:5px;font-size:9.5px;flex-wrap:wrap;">
            <span style="color:var(--u-muted);">Workspace</span>
            <span style="color:var(--u-muted);">/</span>
            <span class="um-kbd">...</span>
            <span style="color:var(--u-muted);">/</span>
            <span style="color:var(--u-muted);">Components</span>
            <span style="color:var(--u-muted);">/</span>
            <strong style="color:var(--u-ink);">Dialog</strong>
          </div>
          <div class="um-line" style="width:62%;"></div>
        </div>`,
        'PATH + ELLIPSIS >4'
      ),

    'specimen-ui-nav-stepper-wizard': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:12px;justify-content:space-between;">
          <div class="ui-hot" style="display:flex;align-items:center;justify-content:space-between;font-size:8.5px;font-weight:700;">
            <span style="color:#10B981;">✓ 1. Info</span>
            <span style="flex:1;height:1px;background:#10B981;margin:0 6px;"></span>
            <span style="color:var(--u-accent);">● 2. Config</span>
            <span style="flex:1;height:1px;background:var(--u-border);margin:0 6px;"></span>
            <span style="color:var(--u-muted);">3. Deploy</span>
          </div>
          <div class="um-line" style="width:80%;"></div>
          <div style="display:flex;justify-content:space-between;">
            <span class="um-btn um-btn-ghost" style="padding:3px 8px;font-size:8.5px;">Back</span>
            <span class="um-btn" style="padding:3px 8px;font-size:8.5px;">Continue →</span>
          </div>
        </div>`,
        'LINEAR 3-5 STEPS'
      ),

    'specimen-ui-nav-anchor-toc': () =>
      stage(
        `<div class="um-shell" style="padding:10px;gap:10px;">
          <div style="flex:1;display:flex;flex-direction:column;gap:6px;">
            <div class="um-line um-line-strong" style="width:60%;"></div>
            <div class="um-line"></div><div class="um-line" style="width:85%;"></div>
            <div class="um-line" style="width:70%;"></div>
          </div>
          <div class="ui-hot" style="width:42%;border-left:1px solid var(--u-border);padding-left:8px;display:flex;flex-direction:column;gap:5px;font-size:8.5px;">
            <span style="font-size:7.5px;color:var(--u-muted);font-weight:700;">ON THIS PAGE</span>
            <span style="color:var(--u-muted);">Overview</span>
            <span style="color:var(--u-accent);font-weight:700;border-left:2px solid var(--u-accent);margin-left:-9px;padding-left:7px;">API Props</span>
            <span style="color:var(--u-muted);padding-left:6px;font-size:8px;">Callbacks</span>
          </div>
        </div>`,
        'SCROLL-SPY TOC'
      ),

    'specimen-ui-nav-filter-chips': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:12px;justify-content:center;gap:10px;">
          <div class="ui-hot" style="display:flex;flex-wrap:wrap;gap:5px;">
            <span class="um-pill is-on">SaaS ×</span>
            <span class="um-pill is-on">Desktop ×</span>
            <span class="um-pill">Mobile</span>
            <span class="um-pill">AI Flow</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:8.5px;color:var(--u-muted);">
            <span>Showing <strong>14</strong> matches</span>
            <span style="color:var(--u-accent);font-weight:600;">Clear all</span>
          </div>
        </div>`,
        'INSTANT MULTI-FACET'
      ),

    // ==================== 04. CORE INTERACTIVE COMPONENTS (10) ====================
    'specimen-ui-comp-modal-dialog': () =>
      stage(
        `<div class="um-shell" style="background:rgba(15,23,42,0.38);align-items:center;justify-content:center;padding:12px;">
          <div class="ui-hot" style="width:84%;background:var(--u-surface);border:1px solid var(--u-border);border-radius:10px;padding:11px;box-shadow:0 12px 26px rgba(0,0,0,0.22);display:flex;flex-direction:column;gap:6px;">
            <strong style="font-size:10px;">Delete workspace?</strong>
            <span style="font-size:8.5px;color:var(--u-muted);">This permanently removes 12 projects.</span>
            <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:4px;">
              <span class="um-btn um-btn-ghost" style="padding:3px 8px;font-size:8.5px;">Cancel</span>
              <span class="um-btn" style="background:#DC2626;padding:3px 8px;font-size:8.5px;">Delete</span>
            </div>
          </div>
        </div>`,
        'FOCUS TRAP · ESC'
      ),

    'specimen-ui-comp-slide-drawer': () =>
      stage(
        `<div class="um-shell" style="background:rgba(15,23,42,0.14);justify-content:flex-end;">
          <div class="ui-hot" style="width:58%;height:100%;background:var(--u-surface);border-left:1px solid var(--u-border);box-shadow:-6px 0 18px rgba(0,0,0,0.12);display:flex;flex-direction:column;">
            <div style="padding:7px 9px;border-bottom:1px solid var(--u-border);display:flex;justify-content:space-between;font-size:9px;font-weight:700;">
              <span>Edit Record</span><span>×</span>
            </div>
            <div style="flex:1;padding:8px 9px;display:flex;flex-direction:column;gap:5px;">
              <div class="um-line" style="width:60%;"></div><div class="um-line"></div><div class="um-line" style="width:80%;"></div>
            </div>
            <div style="padding:6px 9px;border-top:1px solid var(--u-border);display:flex;justify-content:flex-end;">
              <span class="um-btn" style="padding:2px 8px;font-size:8px;">Save</span>
            </div>
          </div>
        </div>`,
        '100vh RIGHT DRAWER'
      ),

    'specimen-ui-comp-popover-menu': () =>
      stage(
        `<div class="um-shell" style="padding:10px;flex-direction:column;align-items:flex-end;gap:4px;">
          <span class="um-btn um-btn-ghost" style="padding:2px 7px;font-size:9px;">Actions ▾</span>
          <div class="ui-hot" style="width:58%;background:var(--u-surface);border:1px solid var(--u-border);border-radius:8px;box-shadow:0 8px 18px rgba(0,0,0,0.12);padding:4px;font-size:8.5px;display:flex;flex-direction:column;gap:2px;">
            <div style="padding:3px 6px;border-radius:4px;background:var(--u-surface-2);display:flex;justify-content:space-between;"><span>Duplicate</span><span class="um-kbd">⌘D</span></div>
            <div style="padding:3px 6px;">Export JSON</div>
            <div style="border-top:1px solid var(--u-border);margin:2px 0;"></div>
            <div style="padding:3px 6px;color:#DC2626;font-weight:600;">Delete</div>
          </div>
        </div>`,
        'ANCHORED · NO BACKDROP'
      ),

    'specimen-ui-comp-combobox-search': () =>
      stage(
        `<div class="um-shell" style="padding:10px;flex-direction:column;gap:5px;">
          <div style="border:1.5px solid var(--u-accent);border-radius:6px;padding:4px 7px;display:flex;align-items:center;gap:4px;font-size:8.5px;">
            <span class="um-pill is-on" style="font-size:8px;padding:1px 5px;">Gemini ×</span>
            <span>Cla<span class="ui-caret" style="height:9px;"></span></span>
          </div>
          <div class="ui-hot" style="border:1px solid var(--u-border);border-radius:6px;padding:4px;font-size:8.5px;display:flex;flex-direction:column;gap:2px;">
            <div style="padding:3px 6px;border-radius:4px;background:var(--u-accent-soft);"><strong>Cla</strong>ude 3.7 Sonnet ✓</div>
            <div style="padding:3px 6px;color:var(--u-muted);">GPT-4o Realtime</div>
          </div>
        </div>`,
        'FILTERABLE >8 ITEMS'
      ),

    'specimen-ui-comp-bottom-sheet': () =>
      stage(
        `<div style="width:136px;height:146px;border:2px solid var(--u-border);border-radius:16px;background:rgba(15,23,42,0.3);display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;">
          <div class="ui-hot" style="height:64%;background:var(--u-surface);border-radius:14px 14px 0 0;padding:7px 10px;display:flex;flex-direction:column;gap:6px;">
            <div style="width:28px;height:3.5px;border-radius:99px;background:var(--u-border);align-self:center;"></div>
            <strong style="font-size:9px;">Sort & Filter</strong>
            <div class="um-line"></div>
            <span class="um-btn" style="margin-top:auto;padding:3px;font-size:8px;">Apply</span>
          </div>
        </div>`,
        'GRAB HANDLE · SWIPE'
      ),

    'specimen-ui-comp-data-table': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;font-size:8px;">
          <div class="ui-hot" style="display:grid;grid-template-columns:16px 1.4fr 0.8fr 0.8fr;padding:5px 7px;background:var(--u-surface-2);border-bottom:1px solid var(--u-border);font-weight:700;color:var(--u-muted);">
            <span>☑</span><span>PROJECT</span><span>STATUS</span><span style="text-align:right;">MRR ↓</span>
          </div>
          <div style="display:grid;grid-template-columns:16px 1.4fr 0.8fr 0.8fr;padding:5px 7px;border-bottom:1px solid var(--u-border);background:var(--u-accent-soft);align-items:center;">
            <span>☑</span><strong>Alpha API</strong><span style="color:#10B981;">● Live</span><span style="text-align:right;font-family:monospace;">$48,200</span>
          </div>
          <div style="display:grid;grid-template-columns:16px 1.4fr 0.8fr 0.8fr;padding:5px 7px;border-bottom:1px solid var(--u-border);align-items:center;">
            <span>☐</span><span>Studio Cloud</span><span style="color:#F59E0B;">● Beta</span><span style="text-align:right;font-family:monospace;">$19,450</span>
          </div>
          <div style="display:grid;grid-template-columns:16px 1.4fr 0.8fr 0.8fr;padding:5px 7px;align-items:center;">
            <span>☐</span><span>Core SDK</span><span style="color:#10B981;">● Live</span><span style="text-align:right;font-family:monospace;">$9,120</span>
          </div>
        </div>`,
        'RIGHT TABULAR-NUMS'
      ),

    'specimen-ui-comp-kanban-board': () =>
      stage(
        `<div style="width:100%;height:146px;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
          <div style="background:var(--u-surface-2);border-radius:7px;padding:6px;display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:8px;font-weight:700;color:var(--u-muted);">● TODO (2)</span>
            <div style="background:var(--u-surface);border:1px solid var(--u-border);border-radius:5px;padding:5px;font-size:7.5px;">Auth flow</div>
            <div style="background:var(--u-surface);border:1px solid var(--u-border);border-radius:5px;padding:5px;font-size:7.5px;">Pricing UI</div>
          </div>
          <div class="ui-hot" style="background:var(--u-surface-2);border-radius:7px;padding:6px;display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:8px;font-weight:700;color:var(--u-accent);">● DOING (1)</span>
            <div style="background:var(--u-surface);border:1.5px solid var(--u-accent);border-radius:5px;padding:5px;font-size:7.5px;font-weight:700;">AI Stream</div>
            <div style="height:22px;border:1px dashed var(--u-accent);border-radius:5px;opacity:.6;"></div>
          </div>
          <div style="background:var(--u-surface-2);border-radius:7px;padding:6px;display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:8px;font-weight:700;color:#10B981;">● DONE (3)</span>
            <div style="background:var(--u-surface);border:1px solid var(--u-border);border-radius:5px;padding:5px;font-size:7.5px;opacity:.7;">Tokens</div>
          </div>
        </div>`,
        'STAGE SWIMLANES'
      ),

    'specimen-ui-comp-inline-edit': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:12px;justify-content:center;gap:10px;">
          <div style="font-size:8px;color:var(--u-muted);">CLICK TEXT TO EDIT IN PLACE</div>
          <div class="ui-hot" style="border:1.5px solid var(--u-accent);border-radius:5px;padding:5px 8px;font-size:11px;font-weight:700;display:flex;justify-content:space-between;align-items:center;">
            <span>Q4 Launch Plan<span class="ui-caret"></span></span>
            <span class="um-kbd">↵ Save</span>
          </div>
          <div style="font-size:8px;color:#10B981;">✓ Zero modal · 0px layout shift</div>
        </div>`,
        '0px SHIFT INLINE'
      ),

    'specimen-ui-comp-split-button': () =>
      stage(
        `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
          <div class="ui-hot" style="display:inline-flex;border-radius:7px;overflow:hidden;box-shadow:0 4px 12px rgba(37,99,235,0.24);">
            <span style="background:var(--u-accent);color:#FFF;padding:6px 12px;font-size:9.5px;font-weight:700;">Publish Now</span>
            <span style="background:var(--u-accent);color:#FFF;padding:6px 8px;font-size:9px;border-left:1px solid rgba(255,255,255,0.28);">▾</span>
          </div>
          <div style="background:var(--u-surface);border:1px solid var(--u-border);border-radius:6px;padding:4px 8px;font-size:8.5px;color:var(--u-muted);display:flex;flex-direction:column;gap:3px;">
            <span>Schedule for later...</span>
            <span>Save as draft</span>
          </div>
        </div>`,
        'PRIMARY | 1px | MENU'
      ),

    'specimen-ui-comp-kpi-stat-card': () =>
      stage(
        `<div class="ui-hot" style="width:86%;background:var(--u-surface);border:1px solid var(--u-border);border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:5px;box-shadow:0 2px 8px rgba(0,0,0,0.05);">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:8.5px;color:var(--u-muted);font-weight:600;">NET REVENUE</span>
            <span style="font-size:8px;font-weight:700;color:#059669;background:rgba(16,185,129,0.14);padding:1px 6px;border-radius:99px;">↑ 14.2%</span>
          </div>
          <div style="font-size:22px;font-weight:800;font-variant-numeric:tabular-nums;letter-spacing:-0.02em;">$128,490</div>
          <svg viewBox="0 0 180 28" style="width:100%;height:24px;">
            <path d="M2,24 L36,19 L72,21 L108,11 L144,13 L178,3" fill="none" stroke="#2563EB" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>`,
        'HERO + DELTA + SPARKLINE'
      ),

    // ==================== 05. INTERACTION & FEEDBACK PATTERNS (10) ====================
    'specimen-ui-inter-skeleton-shimmer': () =>
      stage(
        `<div class="um-shell ui-hot" style="flex-direction:column;padding:12px;gap:9px;justify-content:center;">
          <div style="display:flex;align-items:center;gap:8px;">
            <div class="ui-shimmer-bar" style="width:28px;height:28px;border-radius:50%;"></div>
            <div style="flex:1;display:flex;flex-direction:column;gap:5px;">
              <div class="ui-shimmer-bar" style="height:9px;width:58%;"></div>
              <div class="ui-shimmer-bar" style="height:7px;width:36%;"></div>
            </div>
          </div>
          <div class="ui-shimmer-bar" style="height:8px;width:96%;"></div>
          <div class="ui-shimmer-bar" style="height:8px;width:78%;"></div>
        </div>`,
        '1:1 SKELETON · CLS 0'
      ),

    'specimen-ui-inter-toast-undo': () =>
      stage(
        `<div class="um-shell" style="align-items:flex-end;justify-content:flex-end;padding:10px;background:var(--u-bg);">
          <div class="ui-hot" style="background:#111827;color:#F8FAFC;border-radius:8px;padding:7px 10px;display:flex;align-items:center;gap:10px;font-size:9px;box-shadow:0 8px 20px rgba(0,0,0,0.22);">
            <span style="color:#34D399;">✓</span>
            <span>Archived 3 items</span>
            <span style="color:#60A5FA;font-weight:700;border-left:1px solid #374151;padding-left:8px;">Undo</span>
          </div>
        </div>`,
        'NON-BLOCKING + UNDO'
      ),

    'specimen-ui-inter-optimistic-ui': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:12px;justify-content:center;gap:10px;">
          <div class="ui-hot" style="display:flex;align-items:center;justify-content:space-between;padding:7px 9px;border-radius:7px;background:rgba(16,185,129,0.12);border:1px solid #10B981;">
            <span style="font-size:9.5px;font-weight:700;color:#059669;">☑ Ship v1.0 UI Gallery</span>
            <span style="font-size:8px;font-family:monospace;color:#059669;">0ms UI</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;font-size:8px;color:var(--u-muted);">
            <span class="ui-live-dot"></span><span>Syncing in background · safe rollback ready</span>
          </div>
        </div>`,
        '0ms INSTANT + SYNC'
      ),

    'specimen-ui-inter-empty-state': () =>
      stage(
        `<div class="um-shell ui-hot" style="flex-direction:column;align-items:center;justify-content:center;padding:12px;gap:6px;text-align:center;">
          <div style="width:28px;height:28px;border-radius:8px;border:1px dashed var(--u-muted);display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--u-muted);">+</div>
          <strong style="font-size:9.5px;">No projects yet</strong>
          <span style="font-size:8px;color:var(--u-muted);">Start from scratch or pick a template.</span>
          <span class="um-btn" style="padding:3px 9px;font-size:8.5px;margin-top:2px;">Create Project</span>
        </div>`,
        'REASON + PRIMARY CTA'
      ),

    'specimen-ui-inter-inline-validation': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:10px 12px;justify-content:center;gap:7px;">
          <div>
            <div style="border:1.5px solid #10B981;border-radius:5px;padding:4px 7px;font-size:8.5px;display:flex;justify-content:space-between;">
              <span>alex@studio.io</span><span style="color:#10B981;">✓</span>
            </div>
          </div>
          <div class="ui-hot">
            <div style="border:1.5px solid #DC2626;border-radius:5px;padding:4px 7px;font-size:8.5px;display:flex;justify-content:space-between;">
              <span>••••</span><span style="color:#DC2626;">!</span>
            </div>
            <div style="font-size:7.5px;color:#DC2626;margin-top:2px;">Use ≥ 8 characters including a number.</div>
          </div>
        </div>`,
        'BLUR ERR · LIVE FIX'
      ),

    'specimen-ui-inter-drag-reorder': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:10px;justify-content:center;gap:6px;">
          <div style="padding:5px 8px;border:1px solid var(--u-border);border-radius:5px;font-size:8.5px;display:flex;gap:6px;"><span>⋮⋮</span><span>01. Research</span></div>
          <div class="ui-hot ui-drag-card" style="padding:5px 8px;border:1.5px solid var(--u-accent);background:var(--u-surface);border-radius:5px;font-size:8.5px;font-weight:700;display:flex;gap:6px;"><span>⋮⋮</span><span>02. Prototype (Dragging)</span></div>
          <div style="height:22px;border:1.5px dashed var(--u-accent);border-radius:5px;background:var(--u-accent-soft);"></div>
        </div>`,
        'GRIP + GHOST + DROP'
      ),

    'specimen-ui-inter-progressive-disclosure': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:10px 12px;justify-content:center;gap:6px;">
          <div style="display:flex;justify-content:space-between;font-size:9px;font-weight:600;"><span>Model</span><span class="um-pill">Gemini Pro</span></div>
          <div class="ui-hot" style="border-top:1px solid var(--u-border);padding-top:6px;">
            <div style="font-size:8.5px;color:var(--u-accent);font-weight:700;">▾ Advanced parameters (3)</div>
            <div style="margin-top:4px;padding:5px 7px;border-radius:5px;background:var(--u-surface-2);font-size:8px;color:var(--u-muted);display:flex;justify-content:space-between;">
              <span>Temperature: 0.3</span><span>Seed: Auto</span>
            </div>
          </div>
        </div>`,
        '80% CORE + REVEAL'
      ),

    'specimen-ui-inter-streaming-response': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:10px;justify-content:space-between;">
          <div style="font-size:8px;color:var(--u-muted);background:var(--u-surface-2);padding:3px 7px;border-radius:5px;">▸ Thought for 1.8s · 2 tools used</div>
          <div class="ui-hot" style="font-size:9px;line-height:1.45;">
            Generating responsive grid shell with accessible keyboard focus<span class="ui-caret"></span>
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <span style="font-size:8px;font-weight:700;padding:2px 8px;border-radius:99px;border:1px solid var(--u-border);background:var(--u-surface);">■ Stop</span>
          </div>
        </div>`,
        'THINK + STREAM + STOP'
      ),

    'specimen-ui-inter-keyboard-shortcuts': () =>
      stage(
        `<div class="um-shell ui-hot" style="flex-direction:column;padding:10px 12px;justify-content:center;gap:6px;font-size:8.5px;">
          <div style="display:flex;justify-content:space-between;"><span>Quick command</span><span><span class="um-kbd">⌘</span> <span class="um-kbd">K</span></span></div>
          <div style="display:flex;justify-content:space-between;"><span>Next / Prev item</span><span><span class="um-kbd">J</span> <span class="um-kbd">K</span></span></div>
          <div style="display:flex;justify-content:space-between;"><span>Shortcut cheatsheet</span><span class="um-kbd">?</span></div>
        </div>`,
        'KEYCAP DISCOVERABILITY'
      ),

    'specimen-ui-inter-hover-micro-reveal': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px;justify-content:center;gap:4px;">
          <div class="ui-hover-row">
            <span>Design Tokens v2</span>
            <div class="ui-hover-actions"><span class="um-kbd">Copy</span><span class="um-kbd">★</span></div>
          </div>
          <div class="ui-hover-row is-demo-hover ui-hot">
            <strong>Checkout Flow Spec</strong>
            <div class="ui-hover-actions"><span class="um-kbd">Copy</span><span class="um-kbd">Edit</span><span class="um-kbd">···</span></div>
          </div>
          <div class="ui-hover-row">
            <span>Q4 Release Notes</span>
            <div class="ui-hover-actions"><span class="um-kbd">Copy</span><span class="um-kbd">★</span></div>
          </div>
        </div>`,
        ':hover + :focus-within'
      ),

    // ==================== v2.0 ADDITIONS (+10) ====================
    'specimen-ui-style-terminal-mono': () =>
      stage(
        `<div style="width:100%;height:146px;background:#0A0D10;color:#E2E8F0;border:1px solid #262C36;border-radius:2px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:8.5px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;">
          <div style="display:flex;justify-content:space-between;border-bottom:1px solid #1F2630;padding-bottom:5px;color:#94A3B8;">
            <span>$ agent deploy --prod</span><span style="color:#22C55E;">● LIVE</span>
          </div>
          <div class="ui-hot" style="display:flex;flex-direction:column;gap:4px;line-height:1.4;">
            <div><span style="color:#22C55E;">[PASS]</span> 60/60 specimens compiled</div>
            <div><span style="color:#F59E0B;">[EDGE]</span> iad1 · 14ms cold-start</div>
            <div><span style="color:#38BDF8;">&gt;</span> Ready on :8080<span class="ui-caret" style="background:#22C55E;height:9px;"></span></div>
          </div>
          <div style="display:flex;justify-content:space-between;color:#64748B;font-size:7.5px;">
            <span>MONO · 0px RADIUS</span><span>UTF-8</span>
          </div>
        </div>`,
        'MONO · 1px · CLI STATUS',
        'ui-lock-theme'
      ),

    'specimen-ui-style-mobile-native': () =>
      stage(
        `<div style="width:142px;height:146px;background:#F2F2F7;color:#111827;border:1px solid #D1D5DB;border-radius:16px;padding:9px;display:flex;flex-direction:column;gap:6px;">
          <div style="font-size:13px;font-weight:800;letter-spacing:-0.02em;">Settings</div>
          <div class="ui-hot" style="background:#FFFFFF;border-radius:11px;overflow:hidden;font-size:8.5px;">
            <div style="padding:7px 9px;border-bottom:1px solid #E5E7EB;display:flex;justify-content:space-between;align-items:center;">
              <span>Notifications</span>
              <span style="width:24px;height:13px;border-radius:99px;background:#34C759;padding:1.5px;display:flex;justify-content:flex-end;"><span style="width:10px;height:10px;border-radius:50%;background:#FFF;"></span></span>
            </div>
            <div style="padding:7px 9px;border-bottom:1px solid #E5E7EB;display:flex;justify-content:space-between;">
              <span>Appearance</span><span style="color:#9CA3AF;">Auto ›</span>
            </div>
            <div style="padding:7px 9px;display:flex;justify-content:space-between;">
              <span>Privacy</span><span style="color:#9CA3AF;">›</span>
            </div>
          </div>
        </div>`,
        'HIG GROUPED · ≥44px',
        'ui-lock-theme'
      ),

    'specimen-ui-layout-chat-composer': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px;justify-content:space-between;background:var(--u-bg);">
          <div style="display:flex;flex-direction:column;gap:5px;">
            <div style="align-self:flex-end;background:var(--u-accent);color:#FFF;padding:4px 8px;border-radius:10px 10px 2px 10px;font-size:8px;">Compare Q3 vs Q4 retention</div>
            <div style="align-self:flex-start;background:var(--u-surface);border:1px solid var(--u-border);padding:5px 8px;border-radius:8px;font-size:8px;max-width:86%;">
              <strong>Q4 rose +6.4%</strong> driven by onboarding flow<span class="ui-caret" style="height:8px;"></span>
            </div>
          </div>
          <div class="ui-hot" style="background:var(--u-surface);border:1px solid var(--u-border);border-radius:10px;padding:5px 8px;display:flex;align-items:center;justify-content:space-between;font-size:8px;color:var(--u-muted);">
            <span>＋ Ask follow-up...</span>
            <span class="um-pill is-on" style="font-size:7.5px;padding:1px 6px;">↑ Send</span>
          </div>
        </div>`,
        '780px THREAD + COMPOSER'
      ),

    'specimen-ui-layout-hero-funnel': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px;justify-content:space-between;text-align:center;">
          <div class="ui-hot" style="display:flex;flex-direction:column;align-items:center;gap:4px;">
            <span style="font-size:7px;color:var(--u-accent);font-weight:700;letter-spacing:0.08em;">NEW RELEASE 2.0</span>
            <strong style="font-size:12px;line-height:1.15;">Ship faster with AI</strong>
            <div style="display:flex;gap:5px;margin-top:2px;">
              <span class="um-btn" style="padding:2px 8px;font-size:8px;">Start Free</span>
              <span class="um-btn um-btn-ghost" style="padding:2px 8px;font-size:8px;">Book Demo</span>
            </div>
          </div>
          <div style="display:flex;justify-content:center;gap:10px;font-size:7px;color:var(--u-muted);border-top:1px solid var(--u-border);border-bottom:1px solid var(--u-border);padding:3px 0;">
            <span>ACME</span><span>LINEAR</span><span>VERCEL</span><span>STRIPE</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;">
            <div style="height:22px;border-radius:4px;background:var(--u-surface-2);border:1px solid var(--u-border);"></div>
            <div style="height:22px;border-radius:4px;background:var(--u-accent-soft);border:1px solid var(--u-accent);"></div>
            <div style="height:22px;border-radius:4px;background:var(--u-surface-2);border:1px solid var(--u-border);"></div>
          </div>
        </div>`,
        'HERO → PROOF → PRICING'
      ),

    'specimen-ui-nav-mobile-drawer': () =>
      stage(
        `<div style="width:142px;height:146px;border:2px solid var(--u-border);border-radius:16px;background:rgba(15,23,42,0.34);display:flex;overflow:hidden;">
          <div class="ui-hot" style="width:76%;height:100%;background:var(--u-surface);border-right:1px solid var(--u-border);padding:8px;display:flex;flex-direction:column;gap:6px;font-size:8.5px;">
            <div style="display:flex;justify-content:space-between;font-weight:800;border-bottom:1px solid var(--u-border);padding-bottom:5px;">
              <span>☰ Menu</span><span style="color:var(--u-muted);">×</span>
            </div>
            <span style="color:var(--u-accent);font-weight:700;">● Dashboard</span>
            <span style="color:var(--u-muted);">○ Projects</span>
            <span style="color:var(--u-muted);">○ Analytics</span>
            <span style="color:var(--u-muted);">○ Billing</span>
            <span style="margin-top:auto;font-size:7.5px;color:var(--u-muted);border-top:1px solid var(--u-border);padding-top:4px;">⚙ Settings</span>
          </div>
        </div>`,
        '80% OFF-CANVAS DRAWER'
      ),

    'specimen-ui-nav-pagination-bar': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:10px;justify-content:center;gap:10px;">
          <div style="font-size:8px;color:var(--u-muted);display:flex;justify-content:space-between;">
            <span>Showing <strong>21–40</strong> of <strong>248</strong></span>
            <span class="um-kbd">20 / page ▾</span>
          </div>
          <div class="ui-hot" style="display:flex;align-items:center;justify-content:center;gap:4px;font-size:8.5px;font-variant-numeric:tabular-nums;">
            <span class="um-kbd">‹</span>
            <span class="um-kbd">1</span>
            <span style="color:var(--u-muted);">…</span>
            <span class="um-kbd">4</span>
            <span style="background:var(--u-accent);color:#FFF;padding:2px 6px;border-radius:4px;font-weight:700;">5</span>
            <span class="um-kbd">6</span>
            <span style="color:var(--u-muted);">…</span>
            <span class="um-kbd">13</span>
            <span class="um-kbd">›</span>
          </div>
        </div>`,
        'RANGE + ELLIPSIS + SIZE'
      ),

    'specimen-ui-comp-file-dropzone': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:9px;gap:6px;justify-content:center;">
          <div class="ui-hot" style="border:1.5px dashed var(--u-accent);background:var(--u-accent-soft);border-radius:7px;padding:8px;text-align:center;display:flex;flex-direction:column;gap:2px;">
            <strong style="font-size:9px;color:var(--u-accent);">↑ Drop files or browse</strong>
            <span style="font-size:7.5px;color:var(--u-muted);">PDF, PNG, CSV · Max 25MB</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:3px;font-size:8px;">
            <div style="display:flex;justify-content:space-between;"><span>q4-report.pdf (2.4MB)</span><span style="color:var(--u-accent);font-weight:700;">74%</span></div>
            <div style="height:4px;border-radius:99px;background:var(--u-surface-2);overflow:hidden;">
              <div style="width:74%;height:100%;background:var(--u-accent);"></div>
            </div>
          </div>
        </div>`,
        'DROPZONE + LIVE QUEUE'
      ),

    'specimen-ui-comp-activity-timeline': () =>
      stage(
        `<div class="um-shell" style="padding:10px 12px;display:flex;flex-direction:column;justify-content:center;gap:8px;font-size:8.5px;">
          <div style="display:flex;align-items:flex-start;gap:8px;position:relative;">
            <span style="width:8px;height:8px;border-radius:50%;background:#10B981;margin-top:2px;flex-shrink:0;"></span>
            <div style="flex:1;display:flex;justify-content:space-between;"><span>Query database</span><span style="color:var(--u-muted);font-family:monospace;">0.4s</span></div>
          </div>
          <div class="ui-hot" style="display:flex;align-items:flex-start;gap:8px;">
            <span class="ui-live-dot" style="background:var(--u-accent);width:8px;height:8px;margin-top:2px;flex-shrink:0;"></span>
            <div style="flex:1;">
              <div style="display:flex;justify-content:space-between;font-weight:700;"><span>Synthesizing summary</span><span style="color:var(--u-accent);font-family:monospace;">live</span></div>
              <div style="font-size:7.5px;color:var(--u-muted);margin-top:2px;">▸ 3 sources verified</div>
            </div>
          </div>
          <div style="display:flex;align-items:flex-start;gap:8px;opacity:.5;">
            <span style="width:8px;height:8px;border-radius:50%;border:1.5px solid var(--u-muted);margin-top:2px;flex-shrink:0;"></span>
            <span>Render final report</span>
          </div>
        </div>`,
        'VERTICAL TRACE RAIL'
      ),

    'specimen-ui-inter-swipe-actions': () =>
      stage(
        `<div style="width:152px;height:146px;border:2px solid var(--u-border);border-radius:16px;background:var(--u-bg);padding:8px;display:flex;flex-direction:column;justify-content:center;gap:6px;overflow:hidden;">
          <div style="padding:6px 8px;border-radius:7px;background:var(--u-surface);border:1px solid var(--u-border);font-size:8px;opacity:.6;">Weekly Digest</div>
          <div class="ui-hot" style="display:flex;border-radius:7px;overflow:hidden;border:1px solid var(--u-border);">
            <div style="flex:1;background:var(--u-surface);padding:6px 7px;font-size:8px;font-weight:700;white-space:nowrap;">← Invoice #84</div>
            <div style="background:#3B82F6;color:#FFF;padding:6px 6px;font-size:7.5px;font-weight:700;">Archive</div>
            <div style="background:#EF4444;color:#FFF;padding:6px 6px;font-size:7.5px;font-weight:700;">Del</div>
          </div>
          <div style="padding:6px 8px;border-radius:7px;background:var(--u-surface);border:1px solid var(--u-border);font-size:8px;opacity:.6;">Design Review</div>
        </div>`,
        'SWIPE LEFT · SNAP 120px'
      ),

    'specimen-ui-inter-destructive-confirm': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:9px 11px;justify-content:space-between;">
          <div style="background:rgba(220,38,38,0.1);border:1px solid rgba(220,38,38,0.35);color:#DC2626;border-radius:5px;padding:4px 7px;font-size:7.5px;font-weight:700;">
            ⚠ Permanently deletes 14 branches &amp; 3 keys
          </div>
          <div class="ui-hot" style="display:flex;flex-direction:column;gap:3px;">
            <span style="font-size:7.5px;color:var(--u-muted);">Type <strong>acme-prod</strong> to confirm:</span>
            <div style="border:1px solid var(--u-border);border-radius:4px;padding:3px 6px;font-size:8px;font-family:monospace;">acme-pro<span class="ui-caret" style="height:8px;"></span></div>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:5px;">
            <span class="um-btn um-btn-ghost" style="padding:2px 7px;font-size:7.5px;">Cancel</span>
            <span class="um-btn" style="background:#DC2626;opacity:.45;padding:2px 7px;font-size:7.5px;">Delete Repo</span>
          </div>
        </div>`,
        'TYPE-TO-UNLOCK DANGER'
      ),

    // ==================== v3.0 (+20 specimens) ====================
    'specimen-ui-style-m3-expressive': () =>
      stage(
        `<div class="um-shell ui-lock-theme" style="flex-direction:column;padding:9px 11px;background:#FEF7FF;color:#1D1B20;border:1px solid #E6DCF0;gap:7px;justify-content:space-between;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:10px;font-weight:800;letter-spacing:-0.02em;color:#381E72;">Expressive</span>
            <span style="background:#EADDFF;color:#21005D;font-size:7px;font-weight:700;padding:2px 7px;border-radius:999px;">Dynamic Color</span>
          </div>
          <div class="ui-hot" style="display:flex;gap:3px;">
            <span style="flex:1;text-align:center;background:#6750A4;color:#FFF;font-size:7.5px;font-weight:700;padding:5px 6px;border-radius:12px 4px 4px 12px;">Day</span>
            <span style="flex:1;text-align:center;background:#E8DEF8;color:#1D192B;font-size:7.5px;font-weight:700;padding:5px 6px;border-radius:4px;">Week</span>
            <span style="flex:1;text-align:center;background:#E8DEF8;color:#1D192B;font-size:7.5px;font-weight:700;padding:5px 6px;border-radius:4px 12px 12px 4px;">Month</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:7.5px;color:#49454F;">Spring shape morph</span>
            <span style="background:#6750A4;color:#FFF;padding:4px 10px;border-radius:11px;font-size:7.5px;font-weight:700;">+ Create</span>
          </div>
        </div>`,
        'M3 EXPRESSIVE · CONNECTED'
      ),

    'specimen-ui-style-high-contrast-a11y': () =>
      stage(
        `<div class="um-shell ui-lock-theme" style="flex-direction:column;padding:9px 11px;background:#FFFFFF;color:#000000;border:2px solid #000000;gap:7px;justify-content:space-between;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:9px;font-weight:800;color:#000;">WCAG AAA 12:1</span>
            <span style="border:2px solid #000;background:#FEF08A;color:#000;font-size:7px;font-weight:800;padding:1px 6px;border-radius:3px;">✓ Verified</span>
          </div>
          <div class="ui-hot" style="border:2px solid #000;outline:2px solid #1D4ED8;outline-offset:2px;border-radius:4px;padding:4px 7px;font-size:7.5px;font-weight:700;color:#000;">
            Email address (required)
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:7.5px;font-weight:700;">
            <span style="color:#B91C1C;">▲ Missing domain</span>
            <span style="background:#000;color:#FFF;padding:3px 9px;border-radius:4px;">Submit</span>
          </div>
        </div>`,
        'AAA >= 7:1 · FOCUS RING'
      ),

    'specimen-ui-style-liquid-glass': () =>
      stage(
        `<div class="um-shell ui-lock-theme" style="flex-direction:column;padding:0;background:linear-gradient(135deg,#DBEAFE 0%,#FCE7F3 50%,#FEF3C7 100%);overflow:hidden;position:relative;justify-content:space-between;">
          <div style="padding:7px 10px 10px;background:linear-gradient(180deg,rgba(255,255,255,0.78),rgba(255,255,255,0));backdrop-filter:blur(8px);display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:8.5px;font-weight:800;color:#0F172A;">Gallery</span>
            <span style="font-size:7px;color:#334155;background:rgba(255,255,255,0.65);border:1px solid rgba(255,255,255,0.9);padding:1px 6px;border-radius:999px;">Clear Layer</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;padding:0 10px;">
            <div style="height:34px;border-radius:6px;background:#FFFFFF;border:1px solid rgba(15,23,42,0.08);padding:4px 6px;font-size:7px;color:#0F172A;font-weight:700;">Opaque Card</div>
            <div style="height:34px;border-radius:6px;background:#FFFFFF;border:1px solid rgba(15,23,42,0.08);padding:4px 6px;font-size:7px;color:#0F172A;font-weight:700;">Crisp Content</div>
          </div>
          <div class="ui-hot" style="margin:6px auto 8px;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,0.58);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.92);box-shadow:0 4px 12px rgba(15,23,42,0.12);display:flex;gap:10px;font-size:7.5px;font-weight:700;color:#0F172A;">
            <span style="color:#2563EB;">Home</span><span>Search</span><span>Library</span>
          </div>
        </div>`,
        'CHROME-ONLY GLASS · BLUR'
      ),

    'specimen-ui-style-spatial-layered': () =>
      stage(
        `<div class="um-shell ui-lock-theme" style="flex-direction:column;padding:9px 11px;background:radial-gradient(circle at 25% 20%,#1E293B,#090D16);color:#F8FAFC;justify-content:space-between;align-items:center;">
          <div style="width:92%;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.24);box-shadow:0 10px 24px rgba(0,0,0,0.45);display:flex;flex-direction:column;gap:5px;">
            <div style="display:flex;justify-content:space-between;font-size:8px;font-weight:700;"><span>Spatial Window</span><span style="opacity:.65;">Z +1</span></div>
            <div style="display:flex;gap:5px;">
              <div style="flex:1;height:22px;border-radius:6px;background:rgba(255,255,255,0.12);"></div>
              <div style="flex:1;height:22px;border-radius:6px;background:rgba(56,189,248,0.22);border:1px solid rgba(56,189,248,0.5);"></div>
            </div>
          </div>
          <div class="ui-hot" style="padding:3px 12px;border-radius:999px;background:rgba(255,255,255,0.18);border:1px solid rgba(255,255,255,0.35);box-shadow:0 6px 14px rgba(0,0,0,0.5);display:flex;gap:8px;font-size:7px;font-weight:700;">
            <span>● Play</span><span style="opacity:.75;">Orbit</span><span style="opacity:.75;">Z +2</span>
          </div>
        </div>`,
        'Z-AXIS DEPTH · ORNAMENT'
      ),

    'specimen-ui-layout-mobile-app-shell': () =>
      stage(
        `<div class="um-shell" style="justify-content:center;align-items:center;padding:6px;background:var(--u-surface-2);">
          <div style="width:116px;height:132px;border-radius:14px;border:2px solid var(--u-border);background:var(--u-surface);display:flex;flex-direction:column;overflow:hidden;">
            <div style="height:14px;display:flex;justify-content:center;align-items:center;border-bottom:1px solid var(--u-border);background:var(--u-surface-2);">
              <span style="width:26px;height:4px;border-radius:999px;background:var(--u-ink);opacity:.7;"></span>
            </div>
            <div style="flex:1;padding:6px;display:flex;flex-direction:column;gap:4px;">
              <div style="font-size:8px;font-weight:800;">Today</div>
              <div style="height:18px;border-radius:5px;background:var(--u-surface-2);border:1px solid var(--u-border);"></div>
              <div style="height:18px;border-radius:5px;background:var(--u-accent-soft);border:1px solid var(--u-accent);"></div>
            </div>
            <div class="ui-hot" style="padding:4px 6px 6px;border-top:1px solid var(--u-border);background:var(--u-surface-2);display:flex;flex-direction:column;align-items:center;gap:3px;">
              <div style="width:100%;display:flex;justify-content:space-around;font-size:7px;font-weight:700;"><span style="color:var(--u-accent);">Home</span><span style="color:var(--u-muted);">Feed</span><span style="color:var(--u-muted);">Me</span></div>
              <span style="width:34px;height:2.5px;border-radius:999px;background:var(--u-muted);opacity:.6;"></span>
            </div>
          </div>
        </div>`,
        '100DVH · SAFE-AREA INSET'
      ),

    'specimen-ui-layout-settings-split': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;overflow:hidden;">
          <div style="flex:1;display:flex;min-height:0;">
            <div style="width:54px;border-right:1px solid var(--u-border);padding:7px 5px;display:flex;flex-direction:column;gap:4px;background:var(--u-surface-2);font-size:7px;">
              <span style="color:var(--u-accent);font-weight:700;">General</span>
              <span style="color:var(--u-muted);">Billing</span>
              <span style="color:var(--u-muted);">API Keys</span>
              <span style="color:#DC2626;">Danger</span>
            </div>
            <div style="flex:1;padding:7px 8px;display:flex;flex-direction:column;gap:5px;">
              <div style="border:1px solid var(--u-border);border-radius:5px;padding:4px 6px;font-size:7px;"><strong>Workspace Name</strong><div style="color:var(--u-muted);">Acme Studio</div></div>
              <div style="border:1px solid rgba(220,38,38,0.4);border-radius:5px;padding:3px 6px;font-size:6.5px;color:#DC2626;font-weight:700;">Danger Zone · Delete</div>
            </div>
          </div>
          <div class="ui-hot" style="padding:4px 8px;border-top:1px solid var(--u-border);background:var(--u-surface-2);display:flex;justify-content:space-between;align-items:center;font-size:7px;">
            <span style="font-weight:700;color:var(--u-accent);">● Unsaved changes</span>
            <div style="display:flex;gap:4px;"><span class="um-btn um-btn-ghost" style="padding:1px 5px;font-size:6.5px;">Discard</span><span class="um-btn" style="padding:1px 6px;font-size:6.5px;">Save</span></div>
          </div>
        </div>`,
        'SECTIONED · DIRTY SAVE BAR'
      ),

    'specimen-ui-layout-dashboard-grid': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:7px 8px;gap:5px;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:7px;">
            <span style="font-weight:800;">Overview</span>
            <span style="background:var(--u-surface-2);border:1px solid var(--u-border);padding:1px 6px;border-radius:4px;color:var(--u-muted);">Last 30d ▾</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;">
            <div style="border:1px solid var(--u-border);border-radius:4px;padding:3px 5px;background:var(--u-surface-2);"><div style="font-size:6px;color:var(--u-muted);">MRR</div><div style="font-size:8.5px;font-weight:800;">$84k</div></div>
            <div style="border:1px solid var(--u-border);border-radius:4px;padding:3px 5px;background:var(--u-surface-2);"><div style="font-size:6px;color:var(--u-muted);">Active</div><div style="font-size:8.5px;font-weight:800;">12.4k</div></div>
            <div style="border:1px solid var(--u-border);border-radius:4px;padding:3px 5px;background:var(--u-surface-2);"><div style="font-size:6px;color:var(--u-muted);">NRR</div><div style="font-size:8.5px;font-weight:800;color:#16A34A;">118%</div></div>
          </div>
          <div class="ui-hot" style="flex:1;display:grid;grid-template-columns:2fr 1fr;gap:4px;">
            <div style="border:1px solid var(--u-border);border-radius:4px;padding:4px;display:flex;align-items:flex-end;gap:3px;">
              <span style="flex:1;height:40%;background:var(--u-accent-soft);border-radius:2px;"></span>
              <span style="flex:1;height:62%;background:var(--u-accent-soft);border-radius:2px;"></span>
              <span style="flex:1;height:54%;background:var(--u-accent-soft);border-radius:2px;"></span>
              <span style="flex:1;height:86%;background:var(--u-accent);border-radius:2px;"></span>
            </div>
            <div style="border:1px solid var(--u-border);border-radius:4px;padding:4px;display:flex;flex-direction:column;justify-content:center;gap:3px;">
              <span style="height:5px;width:85%;background:var(--u-accent);border-radius:2px;"></span>
              <span style="height:5px;width:60%;background:var(--u-muted);opacity:.45;border-radius:2px;"></span>
              <span style="height:5px;width:35%;background:var(--u-muted);opacity:.3;border-radius:2px;"></span>
            </div>
          </div>
        </div>`,
        '12-COL · KPI → 8:4 CHART'
      ),

    'specimen-ui-layout-pricing-tiers': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:7px 8px;gap:5px;">
          <div style="display:flex;justify-content:center;align-items:center;gap:5px;font-size:7px;">
            <span style="color:var(--u-muted);">Monthly</span>
            <span style="background:var(--u-accent-soft);color:var(--u-accent);font-weight:700;padding:1px 6px;border-radius:999px;">Annual -20%</span>
          </div>
          <div style="flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:5px;align-items:stretch;">
            <div style="border:1px solid var(--u-border);border-radius:6px;padding:5px;display:flex;flex-direction:column;justify-content:space-between;background:var(--u-surface-2);">
              <div style="font-size:7px;font-weight:700;">Free</div><div style="font-size:10px;font-weight:800;">$0</div><div style="font-size:6px;color:var(--u-muted);">Start →</div>
            </div>
            <div class="ui-hot" style="border:1.5px solid var(--u-accent);border-radius:6px;padding:5px;display:flex;flex-direction:column;justify-content:space-between;background:var(--u-accent-soft);">
              <div style="font-size:6.5px;font-weight:800;color:var(--u-accent);">★ PRO</div><div style="font-size:10px;font-weight:800;">$24</div><div class="um-btn" style="padding:1px 4px;font-size:6px;text-align:center;">Upgrade</div>
            </div>
            <div style="border:1px solid var(--u-border);border-radius:6px;padding:5px;display:flex;flex-direction:column;justify-content:space-between;background:var(--u-surface-2);">
              <div style="font-size:7px;font-weight:700;">Team</div><div style="font-size:9px;font-weight:800;">Custom</div><div style="font-size:6px;color:var(--u-muted);">Contact</div>
            </div>
          </div>
        </div>`,
        '3-TIER · PRO ANCHOR'
      ),

    'specimen-ui-nav-fab-speed-dial': () =>
      stage(
        `<div class="um-shell" style="position:relative;padding:8px 10px;flex-direction:column;gap:5px;">
          <div style="height:16px;width:65%;border-radius:4px;background:var(--u-surface-2);border:1px solid var(--u-border);"></div>
          <div style="height:16px;width:55%;border-radius:4px;background:var(--u-surface-2);border:1px solid var(--u-border);"></div>
          <div class="ui-hot" style="position:absolute;right:9px;bottom:8px;display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
            <span style="background:var(--u-surface);border:1px solid var(--u-border);padding:2px 7px;border-radius:999px;font-size:7px;font-weight:700;box-shadow:0 2px 6px rgba(0,0,0,0.12);">New Note ✎</span>
            <span style="background:var(--u-surface);border:1px solid var(--u-border);padding:2px 7px;border-radius:999px;font-size:7px;font-weight:700;box-shadow:0 2px 6px rgba(0,0,0,0.12);">Scan Doc ⊞</span>
            <span style="width:24px;height:24px;border-radius:999px;background:var(--u-accent);color:#FFF;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;box-shadow:0 4px 10px rgba(37,99,235,0.35);">×</span>
          </div>
        </div>`,
        'FAB · SPEED DIAL MENU'
      ),

    'specimen-ui-nav-tree-explorer': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;gap:3px;font-size:7.5px;font-family:ui-monospace,monospace;">
          <div style="font-weight:700;">▾ src/</div>
          <div style="padding-left:10px;border-left:1px solid var(--u-border);margin-left:3px;display:flex;flex-direction:column;gap:3px;">
            <div style="font-weight:700;">▾ components/</div>
            <div class="ui-hot" style="padding-left:10px;border-left:1px solid var(--u-border);margin-left:3px;display:flex;flex-direction:column;gap:2px;">
              <div style="background:var(--u-accent-soft);color:var(--u-accent);font-weight:700;padding:1px 5px;border-radius:3px;">◇ PromptBar.tsx</div>
              <div style="color:var(--u-muted);padding:1px 5px;">◇ TreeNode.tsx</div>
            </div>
            <div style="color:var(--u-muted);">▸ hooks/</div>
          </div>
        </div>`,
        'TREE · 16PX INDENT GUIDES'
      ),

    'specimen-ui-nav-infinite-scroll': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:7px 10px;gap:4px;justify-content:space-between;">
          <div style="display:flex;justify-content:space-between;font-size:7px;color:var(--u-muted);"><span>Explore Feed</span><strong>40 / 180</strong></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;">
            <div style="height:22px;border-radius:4px;background:var(--u-surface-2);border:1px solid var(--u-border);"></div>
            <div style="height:22px;border-radius:4px;background:var(--u-surface-2);border:1px solid var(--u-border);"></div>
            <div style="height:18px;border-radius:4px;background:var(--u-surface-2);opacity:.65;"></div>
            <div style="height:18px;border-radius:4px;background:var(--u-surface-2);opacity:.65;"></div>
          </div>
          <div class="ui-hot" style="display:flex;justify-content:center;align-items:center;gap:6px;padding-top:2px;">
            <span style="font-size:7px;color:var(--u-accent);font-weight:700;">◌ Sentinel</span>
            <span class="um-btn um-btn-ghost" style="padding:2px 8px;font-size:7px;">Load More (20)</span>
          </div>
        </div>`,
        'HYBRID · LOAD-MORE CAP'
      ),

    'specimen-ui-nav-floating-dock': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px;justify-content:space-between;align-items:center;background:radial-gradient(var(--u-border) 1px, transparent 1px) 0 0 / 10px 10px;">
          <div style="width:76%;height:48px;border:1px dashed var(--u-border);border-radius:6px;background:var(--u-surface);display:flex;align-items:center;justify-content:center;font-size:7.5px;color:var(--u-muted);">Canvas Viewport</div>
          <div class="ui-hot" style="display:flex;align-items:center;gap:4px;padding:4px 8px;border-radius:999px;background:var(--u-surface);border:1px solid var(--u-border);box-shadow:0 4px 12px rgba(0,0,0,0.12);font-size:7.5px;font-weight:700;">
            <span style="background:var(--u-accent);color:#FFF;padding:2px 6px;border-radius:999px;">↖ V</span>
            <span style="padding:2px 5px;color:var(--u-muted);">▭ R</span>
            <span style="padding:2px 5px;color:var(--u-muted);">T</span>
            <span style="width:1px;height:10px;background:var(--u-border);"></span>
            <span style="padding:2px 5px;color:var(--u-accent);">✦ AI</span>
          </div>
        </div>`,
        'FLOATING PILL DOCK'
      ),

    'specimen-ui-comp-date-range-picker': () =>
      stage(
        `<div class="um-shell" style="padding:0;overflow:hidden;">
          <div style="width:52px;border-right:1px solid var(--u-border);background:var(--u-surface-2);padding:6px 5px;display:flex;flex-direction:column;gap:3px;font-size:6.5px;">
            <span style="color:var(--u-muted);">Today</span>
            <span style="background:var(--u-accent-soft);color:var(--u-accent);font-weight:700;padding:1px 4px;border-radius:3px;">Last 7d</span>
            <span style="color:var(--u-muted);">Last 30d</span>
            <span style="color:var(--u-muted);">Quarter</span>
          </div>
          <div class="ui-hot" style="flex:1;padding:6px 7px;display:flex;flex-direction:column;justify-content:space-between;">
            <div style="display:flex;justify-content:space-between;font-size:7px;font-weight:700;"><span>‹ Dec 2026 ›</span><span style="color:var(--u-accent);">7 days</span></div>
            <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center;font-size:6.5px;">
              <span style="color:var(--u-muted);">10</span><span style="color:var(--u-muted);">11</span>
              <span style="background:var(--u-accent);color:#FFF;border-radius:4px 0 0 4px;font-weight:700;">12</span>
              <span style="background:var(--u-accent-soft);color:var(--u-accent);">13</span>
              <span style="background:var(--u-accent-soft);color:var(--u-accent);">14</span>
              <span style="background:var(--u-accent-soft);color:var(--u-accent);">15</span>
              <span style="background:var(--u-accent);color:#FFF;border-radius:0 4px 4px 0;font-weight:700;">18</span>
            </div>
            <div style="display:flex;justify-content:flex-end;gap:4px;"><span class="um-btn" style="padding:1px 6px;font-size:6.5px;">Apply</span></div>
          </div>
        </div>`,
        'PRESETS + RANGE BAND'
      ),

    'specimen-ui-comp-token-tag-input': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:9px 10px;gap:6px;justify-content:center;">
          <div style="font-size:7px;font-weight:700;color:var(--u-muted);">Invite reviewers</div>
          <div class="ui-hot" style="border:1.5px solid var(--u-accent);border-radius:6px;padding:5px;display:flex;flex-wrap:wrap;gap:4px;align-items:center;background:var(--u-surface);">
            <span style="background:var(--u-accent-soft);color:var(--u-accent);font-size:7px;font-weight:700;padding:2px 6px;border-radius:999px;">alex@acme ×</span>
            <span style="background:var(--u-surface-2);border:1px solid var(--u-border);font-size:7px;font-weight:700;padding:2px 6px;border-radius:999px;">lin@acme ×</span>
            <span style="font-size:7.5px;color:var(--u-muted);">sam<span class="ui-caret" style="height:8px;"></span></span>
          </div>
          <div style="font-size:6.5px;color:var(--u-muted);">Enter / Comma to add · Backspace removes last</div>
        </div>`,
        'TOKEN PILLS · BACKSPACE'
      ),

    'specimen-ui-comp-bulk-action-bar': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:7px 9px;justify-content:space-between;position:relative;">
          <div style="display:flex;flex-direction:column;gap:4px;font-size:7px;">
            <div style="display:flex;gap:5px;align-items:center;padding:3px 5px;border-radius:4px;background:var(--u-accent-soft);"><strong style="color:var(--u-accent);">☑</strong><span>INV-2041 · Paid</span></div>
            <div style="display:flex;gap:5px;align-items:center;padding:3px 5px;border-radius:4px;background:var(--u-accent-soft);"><strong style="color:var(--u-accent);">☑</strong><span>INV-2042 · Draft</span></div>
          </div>
          <div class="ui-hot ui-lock-theme" style="margin:0 auto;padding:4px 9px;border-radius:999px;background:#0F172A;color:#F8FAFC;display:flex;align-items:center;gap:7px;font-size:7px;font-weight:700;box-shadow:0 4px 12px rgba(0,0,0,0.28);">
            <span style="background:#38BDF8;color:#0F172A;padding:1px 5px;border-radius:999px;">2 selected</span>
            <span>Tag</span><span>Export</span><span style="color:#F87171;">Delete</span>
          </div>
        </div>`,
        'BULK BAR · SELECTED >= 1'
      ),

    'specimen-ui-comp-ai-prompt-bar': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;gap:6px;justify-content:center;">
          <div class="ui-hot" style="border:1.5px solid var(--u-accent);border-radius:8px;padding:5px 7px;background:var(--u-surface);display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;justify-content:space-between;font-size:7.5px;">
              <span><strong style="color:var(--u-accent);">✦</strong> Ask AI about <span style="background:var(--u-accent-soft);color:var(--u-accent);padding:0 4px;border-radius:3px;font-weight:700;">@Q4_Table</span></span>
              <span style="background:var(--u-accent);color:#FFF;padding:1px 5px;border-radius:4px;font-size:6.5px;font-weight:700;">↵</span>
            </div>
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;font-size:6.5px;font-weight:700;">
            <span style="background:var(--u-surface-2);border:1px solid var(--u-border);padding:2px 6px;border-radius:999px;">Summarize</span>
            <span style="background:var(--u-surface-2);border:1px solid var(--u-border);padding:2px 6px;border-radius:999px;">Find outliers</span>
            <span style="background:var(--u-surface-2);border:1px solid var(--u-border);padding:2px 6px;border-radius:999px;">Draft memo</span>
          </div>
        </div>`,
        '@CONTEXT · ACTION CHIPS'
      ),

    'specimen-ui-inter-offline-sync-banner': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;overflow:hidden;">
          <div class="ui-hot" style="padding:5px 8px;background:rgba(245,158,11,0.16);border-bottom:1px solid rgba(245,158,11,0.45);display:flex;justify-content:space-between;align-items:center;font-size:7px;font-weight:700;color:#B45309;">
            <span>● Offline · 3 edits saved locally</span>
            <span style="border:1px solid currentColor;padding:1px 5px;border-radius:4px;font-size:6.5px;">Retry</span>
          </div>
          <div style="flex:1;padding:8px 10px;display:flex;flex-direction:column;gap:4px;justify-content:center;">
            <div style="font-size:8px;font-weight:700;">Q4 Roadmap Draft</div>
            <div style="height:6px;width:90%;border-radius:3px;background:var(--u-surface-2);"></div>
            <div style="height:6px;width:65%;border-radius:3px;background:var(--u-surface-2);"></div>
          </div>
        </div>`,
        'LOCAL-FIRST · RETRY QUEUE'
      ),

    'specimen-ui-inter-coachmark-tour': () =>
      stage(
        `<div class="um-shell ui-lock-theme" style="position:relative;padding:8px;background:rgba(15,23,42,0.72);color:#F8FAFC;justify-content:space-between;flex-direction:column;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="opacity:.4;font-size:7.5px;">Workspace</span>
            <span style="background:#FFFFFF;color:#2563EB;padding:2px 7px;border-radius:5px;font-size:7.5px;font-weight:800;box-shadow:0 0 0 3px rgba(56,189,248,0.65);">✦ Quick AI</span>
          </div>
          <div class="ui-hot" style="align-self:flex-end;width:78%;background:#FFFFFF;color:#0F172A;border-radius:7px;padding:6px 8px;box-shadow:0 8px 18px rgba(0,0,0,0.35);display:flex;flex-direction:column;gap:4px;">
            <div style="font-size:7.5px;font-weight:800;">Summarize any view in 1 click</div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:6.5px;">
              <span style="color:#64748B;">Step 2 / 3 · Skip</span>
              <span style="background:#2563EB;color:#FFF;padding:1px 7px;border-radius:4px;font-weight:700;">Next →</span>
            </div>
          </div>
        </div>`,
        'SPOTLIGHT · 2/3 + SKIP'
      ),

    'specimen-ui-inter-ai-citation-trust': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;gap:5px;">
          <div style="font-size:7.5px;line-height:1.45;">
            Revenue grew 18% YoY <span class="ui-hot" style="background:var(--u-accent);color:#FFF;padding:0 4px;border-radius:3px;font-weight:700;font-size:6.5px;">[1]</span> driven by annual plans.
          </div>
          <div style="border:1px solid var(--u-border);background:var(--u-surface-2);border-radius:5px;padding:4px 6px;font-size:6.5px;color:var(--u-muted);">
            <strong style="color:var(--u-ink);">[1] Q3_Finance.pdf · p.4</strong> — “Annual contracts +18.2% YoY”
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:6.5px;">
            <span style="color:var(--u-muted);">AI draft · verify figures</span>
            <span class="um-btn um-btn-ghost" style="padding:1px 6px;font-size:6.5px;">↶ Undo</span>
          </div>
        </div>`,
        'INLINE [1] · UNDO TRUST'
      ),

    'specimen-ui-inter-inline-ghost-diff': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;font-family:ui-monospace,monospace;font-size:7.5px;">
          <div style="display:flex;flex-direction:column;gap:3px;">
            <div>const retry = <span style="opacity:.45;font-style:italic;">backoff(3, 500ms)</span> <span style="border:1px solid var(--u-border);padding:0 3px;border-radius:3px;font-size:6px;">Tab</span></div>
            <div style="background:rgba(220,38,38,0.12);color:#DC2626;padding:1px 4px;border-radius:3px;text-decoration:line-through;">- timeout: 1000</div>
            <div style="background:rgba(22,163,74,0.14);color:#15803D;padding:1px 4px;border-radius:3px;">+ timeout: 5000, jitter: true</div>
          </div>
          <div class="ui-hot" style="display:flex;justify-content:flex-end;gap:4px;font-family:sans-serif;">
            <span class="um-btn um-btn-ghost" style="padding:1px 6px;font-size:6.5px;">Reject Esc</span>
            <span class="um-btn" style="padding:1px 6px;font-size:6.5px;">Accept ⌘↵</span>
          </div>
        </div>`,
        'GHOST TAB · INLINE DIFF'
      ),

    // ==================== v4.0 (+32 specimens: 06. Agentic & Collab + 07. Input, Media & A11y) ====================
    'specimen-ui-agt-reasoning-trace': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;gap:5px;justify-content:space-between;">
          <div class="ui-hot" style="display:flex;justify-content:space-between;align-items:center;padding:4px 7px;border-radius:6px;background:var(--u-surface-2);border:1px solid var(--u-border);font-size:7.5px;font-weight:700;">
            <span>▾ Thought 3.2s · 3 tools</span>
            <span style="color:var(--u-accent);">● Running</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:3px;padding-left:8px;border-left:1.5px solid var(--u-border);font-size:7px;font-family:ui-monospace,monospace;">
            <div style="display:flex;justify-content:space-between;"><span style="color:#10B981;">✓ search_docs("Q4")</span><span style="color:var(--u-muted);">0.4s</span></div>
            <div style="display:flex;justify-content:space-between;"><span style="color:#10B981;">✓ query_sql(rev)</span><span style="color:var(--u-muted);">0.9s</span></div>
            <div style="display:flex;justify-content:space-between;"><span style="color:var(--u-accent);font-weight:700;">◌ synthesize()</span><span style="color:var(--u-accent);">live</span></div>
          </div>
          <div style="font-size:7px;color:var(--u-muted);">Auto-collapses when final answer streams</div>
        </div>`,
        'COLLAPSIBLE TOOL TRACE'
      ),

    'specimen-ui-agt-approval-card': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;gap:5px;justify-content:space-between;border:1.5px solid rgba(245,158,11,0.55);">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:7.5px;font-weight:800;">
            <span>⚡ Send Email · External</span>
            <span style="background:rgba(245,158,11,0.16);color:#B45309;padding:1px 5px;border-radius:4px;font-size:6.5px;">Review</span>
          </div>
          <div style="background:var(--u-surface-2);border-radius:5px;padding:4px 6px;font-size:7px;display:flex;flex-direction:column;gap:2px;">
            <div><strong>To:</strong> board@acme.io (4 recipients)</div>
            <div><strong>Subj:</strong> Q4 Revenue Update Draft</div>
          </div>
          <div class="ui-hot" style="display:flex;justify-content:flex-end;gap:5px;">
            <span class="um-btn um-btn-ghost" style="padding:2px 7px;font-size:7px;">Reject</span>
            <span class="um-btn" style="padding:2px 8px;font-size:7px;">Approve &amp; Send</span>
          </div>
        </div>`,
        'HITL ACTION GATE'
      ),

    'specimen-ui-agt-artifact-canvas': () =>
      stage(
        `<div class="um-shell" style="overflow:hidden;">
          <div style="width:36%;border-right:1px solid var(--u-border);padding:6px;display:flex;flex-direction:column;justify-content:space-between;background:var(--u-bg);font-size:7px;">
            <div style="background:var(--u-accent-soft);color:var(--u-accent);padding:4px 5px;border-radius:5px;font-weight:600;">Make KPI row 3 cols</div>
            <div style="border:1px solid var(--u-border);border-radius:5px;padding:3px 5px;color:var(--u-muted);">Refine… ↵</div>
          </div>
          <div class="ui-hot" style="flex:1;display:flex;flex-direction:column;">
            <div style="padding:4px 7px;border-bottom:1px solid var(--u-border);background:var(--u-surface-2);display:flex;justify-content:space-between;align-items:center;font-size:7px;font-weight:700;">
              <span>Preview | Code</span>
              <span class="um-kbd">v3 ▾</span>
            </div>
            <div style="flex:1;padding:7px;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;align-items:center;">
              <div style="height:34px;border-radius:4px;background:var(--u-surface-2);border:1px solid var(--u-border);"></div>
              <div style="height:34px;border-radius:4px;background:var(--u-accent-soft);border:1px solid var(--u-accent);"></div>
              <div style="height:34px;border-radius:4px;background:var(--u-surface-2);border:1px solid var(--u-border);"></div>
            </div>
          </div>
        </div>`,
        'CHAT + LIVE ARTIFACT'
      ),

    'specimen-ui-agt-context-pills': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;gap:5px;justify-content:space-between;">
          <div class="ui-hot" style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;">
            <span style="background:var(--u-accent-soft);color:var(--u-accent);font-size:7px;font-weight:700;padding:2px 6px;border-radius:999px;">📄 Q4.pdf p.1-8 ×</span>
            <span style="background:var(--u-surface-2);border:1px solid var(--u-border);font-size:7px;font-weight:700;padding:2px 6px;border-radius:999px;">⌘ src/auth ×</span>
          </div>
          <div style="border:1px solid var(--u-border);border-radius:6px;padding:4px 7px;font-size:7.5px;display:flex;justify-content:space-between;">
            <span>Audit auth flow with <strong style="color:var(--u-accent);">@</strong></span>
            <span class="um-kbd">↵</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:6.5px;color:var(--u-muted);">
            <span>Context attached: 2 sources</span>
            <span style="font-family:monospace;">18k / 128k tok</span>
          </div>
        </div>`,
        '@CONTEXT + TOKEN METER'
      ),

    'specimen-ui-agt-prompt-drawer': () =>
      stage(
        `<div class="um-shell" style="justify-content:flex-end;background:var(--u-bg);">
          <div style="flex:1;padding:8px;font-size:7px;color:var(--u-muted);display:flex;align-items:flex-start;">
            <span style="border:1px solid var(--u-border);padding:2px 6px;border-radius:5px;background:var(--u-surface);">⚙ Params <strong style="color:var(--u-accent);">●</strong></span>
          </div>
          <div class="ui-hot" style="width:62%;height:100%;background:var(--u-surface);border-left:1px solid var(--u-border);padding:7px 8px;display:flex;flex-direction:column;gap:5px;font-size:7px;">
            <div style="font-weight:800;display:flex;justify-content:space-between;"><span>Model Config</span><span>×</span></div>
            <div style="border:1px solid var(--u-border);border-radius:4px;padding:2px 5px;display:flex;justify-content:space-between;"><span>Gemini Pro</span><span>▾</span></div>
            <div style="display:flex;flex-direction:column;gap:2px;">
              <div style="display:flex;justify-content:space-between;"><span>Temp</span><span style="font-family:monospace;">0.2</span></div>
              <div style="height:4px;border-radius:99px;background:var(--u-surface-2);"><div style="width:24%;height:100%;background:var(--u-accent);border-radius:99px;"></div></div>
            </div>
            <div style="display:flex;gap:3px;"><span class="um-pill is-on" style="font-size:6.5px;padding:1px 5px;">JSON</span><span class="um-pill" style="font-size:6.5px;padding:1px 5px;">Strict</span></div>
          </div>
        </div>`,
        'MODEL PARAMS DRAWER'
      ),

    'specimen-ui-agt-voice-multimodal': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;align-items:center;">
          <div style="width:100%;display:flex;justify-content:space-between;align-items:center;font-size:7px;">
            <span style="color:#EF4444;font-weight:700;">● Mic Live · 00:14</span>
            <span class="um-pill is-on" style="font-size:6.5px;padding:1px 5px;">Listening</span>
          </div>
          <div class="ui-hot" style="display:flex;align-items:center;gap:3px;height:30px;">
            <span style="width:3px;height:10px;border-radius:99px;background:var(--u-accent);opacity:.5;"></span>
            <span style="width:3px;height:22px;border-radius:99px;background:var(--u-accent);"></span>
            <span style="width:3px;height:28px;border-radius:99px;background:var(--u-accent);"></span>
            <span style="width:3px;height:16px;border-radius:99px;background:var(--u-accent);"></span>
            <span style="width:3px;height:26px;border-radius:99px;background:var(--u-accent);"></span>
            <span style="width:3px;height:12px;border-radius:99px;background:var(--u-accent);opacity:.6;"></span>
            <span style="width:3px;height:20px;border-radius:99px;background:var(--u-accent);"></span>
          </div>
          <div style="width:100%;display:flex;justify-content:space-between;align-items:center;font-size:7px;background:var(--u-surface-2);padding:3px 7px;border-radius:6px;">
            <span style="color:var(--u-muted);">“Summarize Q4 churn…”</span>
            <span style="color:var(--u-accent);font-weight:700;">■ Stop</span>
          </div>
        </div>`,
        'LIVE WAVEFORM + TRANSCRIPT'
      ),

    'specimen-ui-agt-background-queue': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 9px;justify-content:flex-end;gap:5px;background:var(--u-bg);">
          <div class="ui-hot" style="background:var(--u-surface);border:1px solid var(--u-border);border-radius:8px;padding:7px 8px;box-shadow:0 6px 16px rgba(0,0,0,0.1);display:flex;flex-direction:column;gap:5px;font-size:7px;">
            <div style="display:flex;justify-content:space-between;font-weight:800;">
              <span>Background Jobs (2)</span><span style="color:var(--u-accent);">68%</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:2px;">
              <div style="display:flex;justify-content:space-between;"><span>Export 120 slides PDF</span><span>68%</span></div>
              <div style="height:4px;border-radius:99px;background:var(--u-surface-2);"><div style="width:68%;height:100%;background:var(--u-accent);border-radius:99px;"></div></div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="color:#10B981;">✓ Deep Research Report</span>
              <span style="color:var(--u-accent);font-weight:700;">Open →</span>
            </div>
          </div>
        </div>`,
        'ASYNC JOB QUEUE TRAY'
      ),

    'specimen-ui-agt-handoff-fallback': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;gap:5px;">
          <div style="background:rgba(245,158,11,0.14);border:1px solid rgba(245,158,11,0.45);border-radius:6px;padding:5px 7px;font-size:7px;color:#92400E;">
            <strong>Low confidence · Missing tax ID</strong><br/>Your 4 filled fields are preserved below.
          </div>
          <div class="ui-hot" style="display:flex;gap:4px;flex-wrap:wrap;">
            <span class="um-btn" style="padding:2px 7px;font-size:7px;">Upload W-9</span>
            <span class="um-btn um-btn-ghost" style="padding:2px 7px;font-size:7px;">Manual Form</span>
            <span class="um-btn um-btn-ghost" style="padding:2px 7px;font-size:7px;">Ask Human</span>
          </div>
        </div>`,
        'GRACEFUL HANDOFF EXIT'
      ),

    'specimen-ui-col-live-presence': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;position:relative;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:7.5px;font-weight:700;">Q4 Spec</span>
            <div class="ui-hot" style="display:flex;align-items:center;">
              <span style="width:18px;height:18px;border-radius:50%;background:#2563EB;color:#FFF;font-size:7px;font-weight:800;display:flex;align-items:center;justify-content:center;border:1.5px solid var(--u-surface);">AL</span>
              <span style="width:18px;height:18px;border-radius:50%;background:#EC4899;color:#FFF;font-size:7px;font-weight:800;display:flex;align-items:center;justify-content:center;border:1.5px solid var(--u-surface);margin-left:-5px;">MK</span>
              <span style="width:18px;height:18px;border-radius:50%;background:#10B981;color:#FFF;font-size:7px;font-weight:800;display:flex;align-items:center;justify-content:center;border:1.5px solid var(--u-surface);margin-left:-5px;">+3</span>
            </div>
          </div>
          <div style="border:1.5px solid #EC4899;border-radius:5px;padding:6px 8px;font-size:7.5px;position:relative;background:rgba(236,72,153,0.06);">
            Pricing tier anchor copy…
            <span style="position:absolute;top:-9px;right:6px;background:#EC4899;color:#FFF;font-size:6.5px;font-weight:700;padding:1px 5px;border-radius:4px;">Maya</span>
          </div>
          <div style="font-size:6.5px;color:var(--u-muted);">Click avatar to follow Maya's viewport</div>
        </div>`,
        'AVATAR STACK + CURSORS'
      ),

    'specimen-ui-col-anchored-comments': () =>
      stage(
        `<div class="um-shell" style="padding:7px 8px;gap:7px;">
          <div style="flex:1;display:flex;flex-direction:column;gap:4px;font-size:7.5px;justify-content:center;">
            <div class="um-line" style="width:85%;"></div>
            <div style="background:rgba(250,204,21,0.35);padding:2px 4px;border-radius:3px;font-weight:600;">Target SLA 99.95%</div>
            <div class="um-line" style="width:72%;"></div>
          </div>
          <div class="ui-hot" style="width:52%;border:1px solid var(--u-accent);border-radius:6px;padding:6px;background:var(--u-surface);display:flex;flex-direction:column;gap:4px;font-size:7px;">
            <div style="display:flex;justify-content:space-between;font-weight:700;"><span>@lin · 2m</span><span style="color:#10B981;">✓ Resolve</span></div>
            <div style="color:var(--u-muted);">Confirm with SRE?</div>
            <div style="border-top:1px solid var(--u-border);padding-top:3px;color:var(--u-accent);font-weight:600;">Reply…</div>
          </div>
        </div>`,
        'ANCHORED THREAD + RESOLVE'
      ),

    'specimen-ui-col-diff-merge': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:7px 8px;justify-content:space-between;font-family:ui-monospace,monospace;font-size:7px;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-family:sans-serif;font-weight:700;">
            <span>Conflict 1/2</span>
            <span class="ui-hot" style="display:flex;gap:3px;">
              <span class="um-kbd" style="color:var(--u-accent);">Mine</span>
              <span class="um-kbd">Theirs</span>
              <span class="um-kbd">Both</span>
            </span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;">
            <div style="background:rgba(220,38,38,0.12);color:#DC2626;padding:4px;border-radius:4px;">- retry: 2<br/>- region: us</div>
            <div style="background:rgba(22,163,74,0.14);color:#15803D;padding:4px;border-radius:4px;">+ retry: 5<br/>+ region: global</div>
          </div>
          <div style="font-family:sans-serif;font-size:6.5px;color:var(--u-muted);">Split | Unified · + / - semantic markers</div>
        </div>`,
        'SPLIT DIFF · 3-WAY MERGE'
      ),

    'specimen-ui-col-share-permissions': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:7px 9px;justify-content:space-between;font-size:7.5px;">
          <div style="display:flex;gap:4px;">
            <div style="flex:1;border:1px solid var(--u-border);border-radius:4px;padding:2px 5px;color:var(--u-muted);">Add email…</div>
            <span class="um-btn" style="padding:2px 6px;font-size:7px;">Invite</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span>Alex Chen (Design)</span><span class="um-kbd">Can edit ▾</span>
          </div>
          <div class="ui-hot" style="border-top:1px solid var(--u-border);padding-top:5px;display:flex;justify-content:space-between;align-items:center;">
            <span>🔒 Restricted · Org only</span>
            <span class="um-btn um-btn-ghost" style="padding:2px 6px;font-size:7px;">Copy Link</span>
          </div>
        </div>`,
        'PEOPLE + GENERAL ACCESS'
      ),

    'specimen-ui-col-contextual-paywall': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;gap:4px;">
          <div style="display:flex;flex-direction:column;gap:2px;font-size:7px;">
            <div style="display:flex;justify-content:space-between;font-weight:700;"><span>Monthly PDF Exports</span><span style="color:#D97706;">5 / 5 used</span></div>
            <div style="height:4px;border-radius:99px;background:var(--u-surface-2);"><div style="width:100%;height:100%;background:#F59E0B;border-radius:99px;"></div></div>
          </div>
          <div style="font-size:7px;color:var(--u-muted);">Upgrade to Pro for unlimited HD exports &amp; batch API.</div>
          <div class="ui-hot" style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:7px;color:var(--u-muted);">Stay on Free</span>
            <span class="um-btn" style="padding:2px 8px;font-size:7px;">Upgrade $19/mo</span>
          </div>
        </div>`,
        'QUOTA GATE · NO SHAME'
      ),

    'specimen-ui-col-permission-preprompt': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:9px 11px;justify-content:space-between;align-items:center;text-align:center;">
          <div style="width:24px;height:24px;border-radius:8px;background:var(--u-accent-soft);color:var(--u-accent);display:flex;align-items:center;justify-content:center;font-size:12px;">🎙</div>
          <div style="font-size:8px;font-weight:800;">Enable Microphone for Voice Notes?</div>
          <div style="font-size:6.5px;color:var(--u-muted);">Audio stays private and only records while you hold Speak.</div>
          <div class="ui-hot" style="display:flex;gap:6px;">
            <span class="um-btn um-btn-ghost" style="padding:2px 8px;font-size:7px;">Not Now</span>
            <span class="um-btn" style="padding:2px 8px;font-size:7px;">Continue</span>
          </div>
        </div>`,
        'JIT PERMISSION PRIMING'
      ),

    'specimen-ui-col-audit-activity': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:7px 9px;justify-content:space-between;font-size:7px;">
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--u-border);padding-bottom:4px;font-weight:800;">
            <span>Audit &amp; Versions</span><span class="um-kbd">Export CSV</span>
          </div>
          <div class="ui-hot" style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;justify-content:space-between;"><span><strong>v2.4</strong> · Lin changed Role</span><span style="color:var(--u-accent);font-weight:700;">Restore</span></div>
            <div style="display:flex;justify-content:space-between;color:var(--u-muted);"><span>v2.3 · API key rotated</span><span style="font-family:monospace;">14:08</span></div>
            <div style="display:flex;justify-content:space-between;color:var(--u-muted);"><span>v2.2 · Exported report</span><span style="font-family:monospace;">11:20</span></div>
          </div>
        </div>`,
        'IMMUTABLE AUDIT + SNAPSHOT'
      ),

    'specimen-ui-col-readonly-banner': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;overflow:hidden;">
          <div class="ui-hot" style="padding:5px 8px;background:var(--u-accent-soft);border-bottom:1px solid var(--u-accent);display:flex;justify-content:space-between;align-items:center;font-size:7px;font-weight:700;color:var(--u-accent);">
            <span>👁 View only · Shared spec</span>
            <span style="background:var(--u-accent);color:#FFF;padding:1px 6px;border-radius:4px;font-size:6.5px;">Request Edit</span>
          </div>
          <div style="flex:1;padding:8px 10px;display:flex;flex-direction:column;gap:5px;justify-content:center;font-size:7.5px;">
            <div style="font-weight:700;">Design Architecture v1.0</div>
            <div style="color:var(--u-muted);user-select:text;">Text remains selectable &amp; copyable in read-only mode.</div>
          </div>
        </div>`,
        'VIEW-ONLY + REQUEST CTA'
      ),

    'specimen-ui-inp-filter-builder': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 9px;justify-content:space-between;gap:5px;">
          <div class="ui-hot" style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;font-size:7px;">
            <span style="border:1px solid var(--u-accent);border-radius:5px;overflow:hidden;display:inline-flex;">
              <span style="background:var(--u-surface-2);padding:2px 4px;font-weight:700;">Status</span>
              <span style="padding:2px 4px;color:var(--u-muted);">is not</span>
              <span style="background:var(--u-accent-soft);color:var(--u-accent);padding:2px 4px;font-weight:700;">Archived ×</span>
            </span>
            <span class="um-kbd">AND</span>
            <span class="um-pill">+ Filter</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:7px;color:var(--u-muted);">
            <span><strong>42</strong> matching records</span>
            <span style="color:var(--u-accent);font-weight:700;">Save View</span>
          </div>
        </div>`,
        'FIELD | OP | VALUE PILLS'
      ),

    'specimen-ui-inp-slash-editor': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;position:relative;">
          <div class="ui-lock-theme" style="align-self:center;background:#111827;color:#F8FAFC;border-radius:6px;padding:2px 7px;font-size:7px;display:flex;gap:7px;font-weight:700;">
            <span>B</span><span style="font-style:italic;">I</span><span>&lt;/&gt;</span><span style="color:#60A5FA;">✦ AI</span>
          </div>
          <div style="font-size:8px;display:flex;gap:5px;align-items:center;">
            <span style="color:var(--u-muted);">⋮⋮</span>
            <span>Type <strong style="color:var(--u-accent);">/cal</strong><span class="ui-caret" style="height:8px;"></span></span>
          </div>
          <div class="ui-hot" style="border:1px solid var(--u-border);border-radius:6px;padding:4px 6px;background:var(--u-surface-2);font-size:7px;display:flex;justify-content:space-between;">
            <strong>💡 Callout Block</strong><span class="um-kbd">↵</span>
          </div>
        </div>`,
        '/ BLOCK MENU + BUBBLE BAR'
      ),

    'specimen-ui-inp-otp-secret': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;gap:6px;">
          <div class="ui-hot" style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;font-family:ui-monospace,monospace;font-size:10px;font-weight:800;text-align:center;">
            <span style="border:1px solid var(--u-border);border-radius:5px;padding:4px 0;">4</span>
            <span style="border:1px solid var(--u-border);border-radius:5px;padding:4px 0;">8</span>
            <span style="border:1px solid var(--u-border);border-radius:5px;padding:4px 0;">2</span>
            <span style="border:1.5px solid var(--u-accent);background:var(--u-accent-soft);border-radius:5px;padding:4px 0;">9</span>
            <span style="border:1px solid var(--u-border);border-radius:5px;padding:4px 0;color:var(--u-muted);">·</span>
            <span style="border:1px solid var(--u-border);border-radius:5px;padding:4px 0;color:var(--u-muted);">·</span>
          </div>
          <div style="border:1px solid var(--u-border);border-radius:5px;padding:3px 6px;display:flex;justify-content:space-between;align-items:center;font-family:ui-monospace,monospace;font-size:7px;">
            <span>sk_live_••••••••4a9F</span>
            <span style="font-family:sans-serif;color:var(--u-accent);font-weight:700;">👁 Copy</span>
          </div>
        </div>`,
        '6-CELL OTP + SECRET MASK'
      ),

    'specimen-ui-inp-range-stepper': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;gap:5px;">
          <div style="display:flex;align-items:flex-end;gap:2px;height:20px;padding:0 6px;">
            <span style="flex:1;height:30%;background:var(--u-surface-2);border-radius:1px;"></span>
            <span style="flex:1;height:60%;background:var(--u-accent-soft);border-radius:1px;"></span>
            <span style="flex:1;height:100%;background:var(--u-accent-soft);border-radius:1px;"></span>
            <span style="flex:1;height:80%;background:var(--u-accent-soft);border-radius:1px;"></span>
            <span style="flex:1;height:40%;background:var(--u-surface-2);border-radius:1px;"></span>
          </div>
          <div class="ui-hot" style="position:relative;height:4px;background:var(--u-surface-2);border-radius:99px;">
            <div style="position:absolute;left:22%;right:24%;top:0;bottom:0;background:var(--u-accent);border-radius:99px;"></div>
            <span style="position:absolute;left:20%;top:-4px;width:12px;height:12px;border-radius:50%;background:var(--u-surface);border:2px solid var(--u-accent);"></span>
            <span style="position:absolute;right:22%;top:-4px;width:12px;height:12px;border-radius:50%;background:var(--u-surface);border:2px solid var(--u-accent);"></span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:7px;font-family:ui-monospace,monospace;">
            <span class="um-kbd">$200 – $850</span>
            <span style="display:inline-flex;border:1px solid var(--u-border);border-radius:4px;overflow:hidden;"><span style="padding:1px 5px;background:var(--u-surface-2);">−</span><span style="padding:1px 6px;font-weight:700;">4</span><span style="padding:1px 5px;background:var(--u-surface-2);">+</span></span>
          </div>
        </div>`,
        'DUAL RANGE + STEPPER'
      ),

    'specimen-ui-inp-color-swatch': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;gap:5px;">
          <div class="ui-hot" style="display:flex;gap:6px;align-items:center;">
            <span style="width:16px;height:16px;border-radius:50%;background:#111827;"></span>
            <span style="width:16px;height:16px;border-radius:50%;background:#2563EB;box-shadow:0 0 0 2px var(--u-surface),0 0 0 3.5px #2563EB;"></span>
            <span style="width:16px;height:16px;border-radius:50%;background:#10B981;"></span>
            <span style="width:16px;height:16px;border-radius:50%;background:#F59E0B;"></span>
            <span style="width:16px;height:16px;border-radius:50%;background:#EF4444;"></span>
          </div>
          <div style="height:24px;border-radius:5px;background:linear-gradient(90deg,#EFF6FF,#2563EB,#1E1B4B);"></div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:7px;font-family:ui-monospace,monospace;">
            <span class="um-kbd">#2563EB</span>
            <span style="color:#059669;font-weight:700;font-family:sans-serif;">AA 4.6:1 ✓</span>
          </div>
        </div>`,
        'SWATCH PRESETS + A11Y'
      ),

    'specimen-ui-inp-autosave-form': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;overflow:hidden;">
          <div class="ui-hot" style="padding:4px 8px;background:rgba(37,99,235,0.1);border-bottom:1px solid var(--u-accent);display:flex;justify-content:space-between;align-items:center;font-size:6.5px;">
            <span>Draft from 10m ago found</span>
            <span style="color:var(--u-accent);font-weight:800;">Restore · Discard</span>
          </div>
          <div style="flex:1;padding:7px 9px;display:flex;flex-direction:column;justify-content:space-between;">
            <div style="display:flex;justify-content:space-between;font-size:7px;">
              <strong>Annual Proposal</strong>
              <span style="color:#10B981;">✓ Saved 14:32</span>
            </div>
            <div class="um-line" style="width:82%;"></div>
            <div style="display:flex;justify-content:flex-end;">
              <span class="um-btn" style="padding:2px 8px;font-size:7px;">Publish</span>
            </div>
          </div>
        </div>`,
        'DEBOUNCED DRAFT ≠ PUBLISH'
      ),

    'specimen-ui-inp-cascading-select': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;overflow:hidden;font-size:7px;">
          <div style="padding:4px 7px;border-bottom:1px solid var(--u-border);background:var(--u-surface-2);font-weight:700;">East / Shanghai / <span style="color:var(--u-accent);">Jing'an</span></div>
          <div class="ui-hot" style="flex:1;display:grid;grid-template-columns:1fr 1fr 1fr;">
            <div style="border-right:1px solid var(--u-border);padding:4px;display:flex;flex-direction:column;gap:2px;">
              <span style="background:var(--u-accent-soft);color:var(--u-accent);padding:1px 3px;border-radius:3px;font-weight:700;">East ›</span>
              <span style="color:var(--u-muted);padding:1px 3px;">North ›</span>
            </div>
            <div style="border-right:1px solid var(--u-border);padding:4px;display:flex;flex-direction:column;gap:2px;">
              <span style="background:var(--u-accent-soft);color:var(--u-accent);padding:1px 3px;border-radius:3px;font-weight:700;">Shanghai ›</span>
              <span style="color:var(--u-muted);padding:1px 3px;">Hangzhou ›</span>
            </div>
            <div style="padding:4px;display:flex;flex-direction:column;gap:2px;">
              <span style="background:var(--u-accent);color:#FFF;padding:1px 3px;border-radius:3px;font-weight:700;">Jing'an ✓</span>
              <span style="color:var(--u-muted);padding:1px 3px;">Xuhui</span>
            </div>
          </div>
        </div>`,
        'MILLER 3-COL CASCADE'
      ),

    'specimen-ui-inp-mention-autocomplete': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:center;gap:5px;">
          <div style="font-size:8px;border:1px solid var(--u-border);border-radius:5px;padding:4px 7px;">
            Looping in <strong style="color:var(--u-accent);">@al</strong><span class="ui-caret" style="height:8px;"></span> on #412
          </div>
          <div class="ui-hot" style="width:74%;border:1px solid var(--u-border);border-radius:6px;padding:4px;background:var(--u-surface);box-shadow:0 6px 14px rgba(0,0,0,0.1);font-size:7px;display:flex;flex-direction:column;gap:2px;">
            <div style="padding:2px 5px;border-radius:4px;background:var(--u-accent-soft);color:var(--u-accent);font-weight:700;display:flex;justify-content:space-between;"><span>● Alex Chen</span><span>Design</span></div>
            <div style="padding:2px 5px;color:var(--u-muted);display:flex;justify-content:space-between;"><span>○ Alice Wu</span><span>Eng</span></div>
          </div>
        </div>`,
        'CARET-ANCHORED @ / #'
      ),

    'specimen-ui-med-lightbox-zoom': () =>
      stage(
        `<div class="um-shell ui-lock-theme" style="flex-direction:column;padding:7px 9px;background:#0B0F19;color:#F8FAFC;justify-content:space-between;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:7px;opacity:.85;">
            <span>3 / 12 · 200%</span>
            <span style="display:flex;gap:6px;"><span>−</span><span>+</span><span>↓</span><span>×</span></span>
          </div>
          <div class="ui-hot" style="flex:1;margin:4px 0;border-radius:6px;background:linear-gradient(135deg,#1E3A8A,#7C3AED);border:1px solid rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:space-between;padding:0 6px;font-size:10px;">
            <span>‹</span><span style="font-size:7.5px;font-weight:700;">Pan &amp; Zoom Stage</span><span>›</span>
          </div>
          <div style="display:flex;justify-content:center;gap:4px;">
            <span style="width:14px;height:9px;border-radius:2px;background:rgba(255,255,255,0.25);"></span>
            <span style="width:14px;height:9px;border-radius:2px;background:#38BDF8;border:1px solid #FFF;"></span>
            <span style="width:14px;height:9px;border-radius:2px;background:rgba(255,255,255,0.25);"></span>
          </div>
        </div>`,
        'DARK LIGHTBOX + FILMSTRIP'
      ),

    'specimen-ui-med-media-scrubber': () =>
      stage(
        `<div class="um-shell ui-lock-theme" style="flex-direction:column;padding:8px 10px;background:#111827;color:#F8FAFC;justify-content:space-between;">
          <div style="align-self:center;background:#1F2937;border:1px solid #374151;border-radius:5px;padding:4px 7px;text-align:center;font-size:6.5px;">
            <div style="font-weight:700;color:#60A5FA;">02:14 · Chapter 2: Demo</div>
          </div>
          <div class="ui-hot" style="display:flex;gap:2px;align-items:center;height:14px;">
            <div style="flex:1;height:4px;background:#3B82F6;border-radius:2px;"></div>
            <div style="flex:1.4;height:4px;background:linear-gradient(90deg,#3B82F6 55%,#6B7280 55%,#6B7280 85%,#374151 85%);border-radius:2px;position:relative;">
              <span style="position:absolute;left:53%;top:-3px;width:10px;height:10px;border-radius:50%;background:#FFF;"></span>
            </div>
            <div style="flex:1;height:4px;background:#374151;border-radius:2px;"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:7px;font-family:ui-monospace,monospace;">
            <span>▶ 02:14 / 06:40</span><span>1.5× · HD</span>
          </div>
        </div>`,
        'CHAPTER SCRUBBER + THUMB'
      ),

    'specimen-ui-med-before-after': () =>
      stage(
        `<div class="um-shell" style="position:relative;overflow:hidden;">
          <div style="width:50%;height:100%;background:#E2E8F0;color:#475569;padding:7px;font-size:7px;font-weight:800;">BEFORE</div>
          <div style="width:50%;height:100%;background:linear-gradient(135deg,#2563EB,#4F46E5);color:#FFF;padding:7px;font-size:7px;font-weight:800;text-align:right;">AFTER</div>
          <div class="ui-hot" style="position:absolute;top:0;bottom:0;left:50%;width:2px;background:#FFF;transform:translateX(-50%);display:flex;align-items:center;justify-content:center;">
            <span style="width:22px;height:22px;border-radius:50%;background:#FFF;color:#0F172A;border:1.5px solid #0F172A;display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:900;box-shadow:0 2px 8px rgba(0,0,0,0.25);">‹›</span>
          </div>
        </div>`,
        '1:1 CURTAIN SLIDER'
      ),

    'specimen-ui-med-pull-to-refresh': () =>
      stage(
        `<div style="width:136px;height:146px;border:2px solid var(--u-border);border-radius:16px;background:var(--u-bg);display:flex;flex-direction:column;overflow:hidden;">
          <div class="ui-hot" style="padding:7px;display:flex;flex-direction:column;align-items:center;gap:2px;background:var(--u-accent-soft);color:var(--u-accent);font-size:7px;font-weight:700;">
            <span>↻ Release to refresh</span>
          </div>
          <div style="flex:1;padding:7px;display:flex;flex-direction:column;gap:5px;background:var(--u-surface);border-radius:10px 10px 0 0;margin-top:-3px;">
            <div style="height:18px;border-radius:5px;background:var(--u-surface-2);"></div>
            <div style="height:18px;border-radius:5px;background:var(--u-surface-2);"></div>
            <div style="height:18px;border-radius:5px;background:var(--u-surface-2);"></div>
          </div>
        </div>`,
        'DAMPED PULL + SNAP'
      ),

    'specimen-ui-med-longpress-peek': () =>
      stage(
        `<div style="width:142px;height:146px;border:2px solid var(--u-border);border-radius:16px;background:rgba(15,23,42,0.5);padding:8px;display:flex;flex-direction:column;justify-content:center;gap:5px;">
          <div style="background:var(--u-surface);border-radius:8px;padding:6px 8px;font-size:7.5px;font-weight:700;box-shadow:0 6px 14px rgba(0,0,0,0.28);">✦ Selected Message</div>
          <div class="ui-hot" style="background:var(--u-surface);border-radius:8px;padding:4px 6px;font-size:7px;display:flex;flex-direction:column;gap:3px;box-shadow:0 8px 18px rgba(0,0,0,0.28);">
            <div style="display:flex;justify-content:space-between;"><span>Reply</span><span>↩</span></div>
            <div style="display:flex;justify-content:space-between;"><span>Bookmark</span><span>★</span></div>
            <div style="border-top:1px solid var(--u-border);padding-top:2px;color:#DC2626;font-weight:700;display:flex;justify-content:space-between;"><span>Delete</span><span>🗑</span></div>
          </div>
        </div>`,
        '400ms PEEK + ACTIONS'
      ),

    'specimen-ui-med-focus-skip-a11y': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;gap:5px;">
          <div class="ui-hot" style="display:flex;justify-content:space-between;align-items:center;">
            <span style="background:#1D4ED8;color:#FFF;padding:3px 7px;border-radius:4px;font-size:7px;font-weight:800;outline:2px solid #93C5FD;outline-offset:2px;">Skip to main content</span>
            <span class="um-kbd">Tab</span>
          </div>
          <div style="display:flex;gap:6px;align-items:center;font-size:7.5px;">
            <span style="border:1.5px solid var(--u-ink);outline:2px solid #2563EB;outline-offset:2px;padding:3px 8px;border-radius:5px;font-weight:700;">Focused CTA</span>
            <span style="color:var(--u-muted);">:focus-visible</span>
          </div>
          <div style="font-size:6.5px;font-family:ui-monospace,monospace;color:var(--u-muted);">aria-live="polite" · Focus Trap OK</div>
        </div>`,
        'SKIP LINK + FOCUS RING'
      ),

    'specimen-ui-med-reduced-motion': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;gap:5px;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:7.5px;font-weight:700;">
            <span>Reduce Motion</span>
            <span class="ui-hot" style="width:26px;height:14px;border-radius:99px;background:var(--u-accent);padding:2px;display:flex;justify-content:flex-end;"><span style="width:10px;height:10px;border-radius:50%;background:#FFF;"></span></span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;font-size:6.5px;">
            <div style="border:1px solid var(--u-border);border-radius:5px;padding:4px 5px;color:var(--u-muted);text-decoration:line-through;">Parallax / Bounce</div>
            <div style="border:1px solid var(--u-accent);background:var(--u-accent-soft);color:var(--u-accent);border-radius:5px;padding:4px 5px;font-weight:700;">150ms Cross-Fade</div>
          </div>
          <div style="font-size:6.5px;font-family:ui-monospace,monospace;color:var(--u-muted);">@media (prefers-reduced-motion)</div>
        </div>`,
        'CALM MOTION FALLBACK'
      ),

    'specimen-ui-med-responsive-table': () =>
      stage(
        `<div class="um-shell" style="padding:7px 8px;gap:7px;align-items:center;">
          <div style="flex:1;border:1px solid var(--u-border);border-radius:5px;padding:5px;font-size:6.5px;display:flex;flex-direction:column;gap:3px;">
            <div style="font-weight:700;color:var(--u-muted);">DESKTOP TABLE</div>
            <div style="display:grid;grid-template-columns:1.2fr 0.8fr 0.8fr;gap:2px;"><span>Order</span><span>State</span><span>Amt</span></div>
            <div style="display:grid;grid-template-columns:1.2fr 0.8fr 0.8fr;gap:2px;background:var(--u-surface-2);padding:2px;"><span>#204</span><span style="color:#10B981;">Paid</span><span>$420</span></div>
          </div>
          <span style="font-size:9px;color:var(--u-accent);font-weight:800;">→</span>
          <div class="ui-hot" style="width:42%;border:1.5px solid var(--u-accent);border-radius:6px;padding:5px;font-size:6.5px;display:flex;flex-direction:column;gap:2px;background:var(--u-surface);">
            <div style="display:flex;justify-content:space-between;font-weight:800;"><span>#204</span><span style="color:#10B981;">Paid</span></div>
            <div style="color:var(--u-muted);">Amt: <strong>$420</strong></div>
            <div style="color:var(--u-accent);font-weight:700;">View ›</div>
          </div>
        </div>`,
        'TABLE ↔ MOBILE CARD'
      ),


    // ==================== v5.0 (+32 specimens: 08. Resilience & Edge + 09. Growth & Lifecycle) ====================
    'specimen-ui-err-session-expired': () =>
      stage(
        `<div class="um-shell" style="position:relative;padding:8px;background:rgba(15,23,42,0.28);align-items:center;justify-content:center;">
          <div style="position:absolute;inset:6px;opacity:.25;display:flex;flex-direction:column;gap:4px;font-size:7px;">
            <div style="height:14px;border-radius:4px;background:var(--u-surface);border:1px solid var(--u-border);"></div>
            <div style="height:36px;border-radius:4px;background:var(--u-surface);border:1px solid var(--u-border);"></div>
          </div>
          <div class="ui-hot" style="position:relative;width:86%;background:var(--u-surface);border:1px solid var(--u-border);border-radius:8px;padding:8px 10px;box-shadow:0 8px 18px rgba(0,0,0,0.2);display:flex;flex-direction:column;gap:4px;font-size:7px;">
            <strong style="font-size:8px;">Session expired · Draft safe</strong>
            <div style="border:1px solid var(--u-border);border-radius:4px;padding:2px 6px;color:var(--u-muted);">alex@acme.io (locked)</div>
            <div style="display:flex;justify-content:flex-end;gap:4px;">
              <span class="um-btn" style="padding:2px 8px;font-size:7px;">Re-authenticate</span>
            </div>
          </div>
        </div>`,
        'IN-PLACE RE-AUTH · DRAFT KEPT'
      ),

    'specimen-ui-err-rate-limit': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:9px 10px;justify-content:space-between;gap:5px;">
          <div class="ui-hot" style="background:rgba(245,158,11,0.14);border:1px solid rgba(245,158,11,0.45);border-radius:6px;padding:6px 8px;display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;justify-content:space-between;font-size:7.5px;font-weight:700;color:#B45309;">
              <span>429 Rate Limit</span>
              <span style="font-family:ui-monospace,monospace;">Resuming 12s</span>
            </div>
            <div style="height:4px;border-radius:99px;background:rgba(180,83,9,0.18);overflow:hidden;">
              <div style="width:62%;height:100%;background:#D97706;"></div>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:7px;">
            <span style="color:var(--u-accent);font-weight:700;">Upgrade quota →</span>
            <span class="um-btn um-btn-ghost" style="padding:2px 7px;font-size:7px;opacity:.5;">Retry (12s)</span>
          </div>
        </div>`,
        '429 COOLDOWN · AUTO-RETRY'
      ),

    'specimen-ui-err-partial-failure': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 9px;justify-content:space-between;gap:4px;font-size:7px;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-weight:700;">
            <span style="color:#059669;">✓ 17 succeeded</span>
            <span style="color:#DC2626;">✕ 3 failed</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:3px;">
            <div style="display:flex;justify-content:space-between;background:rgba(220,38,38,0.08);border:1px solid rgba(220,38,38,0.3);border-radius:4px;padding:3px 6px;">
              <span>bad@email · invalid</span><span style="color:var(--u-accent);font-weight:700;">Retry</span>
            </div>
            <div style="display:flex;justify-content:space-between;background:rgba(220,38,38,0.08);border:1px solid rgba(220,38,38,0.3);border-radius:4px;padding:3px 6px;">
              <span>row-42 · duplicate</span><span style="color:var(--u-muted);">Skip</span>
            </div>
          </div>
          <div class="ui-hot" style="display:flex;justify-content:space-between;align-items:center;">
            <span style="color:var(--u-muted);">Export error CSV</span>
            <span class="um-btn" style="padding:2px 7px;font-size:6.5px;">Retry Failed (3)</span>
          </div>
        </div>`,
        'PARTIAL BATCH · ROW RETRY'
      ),

    'specimen-ui-err-conflict-409': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;overflow:hidden;">
          <div class="ui-hot" style="padding:5px 8px;background:rgba(220,38,38,0.12);border-bottom:1px solid rgba(220,38,38,0.45);display:flex;justify-content:space-between;align-items:center;font-size:7px;font-weight:700;color:#B91C1C;">
            <span>409 Conflict · Updated by Alex 2m ago</span>
          </div>
          <div style="flex:1;padding:7px 9px;display:flex;flex-direction:column;justify-content:space-between;font-size:7px;">
            <div style="color:var(--u-muted);">Overwrite blocked to protect concurrent changes.</div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">
              <span class="um-btn" style="padding:2px 7px;font-size:6.5px;">Compare Diff</span>
              <span class="um-btn um-btn-ghost" style="padding:2px 7px;font-size:6.5px;">Load Latest</span>
              <span class="um-btn um-btn-ghost" style="padding:2px 7px;font-size:6.5px;">Save Copy</span>
            </div>
          </div>
        </div>`,
        'ETAG 409 · SAFE EXITS'
      ),

    'specimen-ui-err-maintenance-banner': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;overflow:hidden;">
          <div class="ui-hot" style="padding:5px 8px;background:rgba(37,99,235,0.12);border-bottom:1px solid var(--u-accent);display:flex;justify-content:space-between;align-items:center;font-size:7px;font-weight:700;color:var(--u-accent);">
            <span>ℹ PDF export delayed ~10m · Editing OK</span>
            <span>Status →</span>
          </div>
          <div style="flex:1;padding:8px 10px;display:flex;flex-direction:column;gap:5px;justify-content:center;">
            <div class="um-line um-line-strong" style="width:58%;"></div>
            <div class="um-line" style="width:88%;"></div>
            <div class="um-line" style="width:72%;"></div>
          </div>
        </div>`,
        'INCIDENT STRIP · SCOPE CLEAR'
      ),

    'specimen-ui-err-404-recovery': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:9px 11px;justify-content:center;align-items:center;text-align:center;gap:6px;">
          <span style="font-family:ui-monospace,monospace;font-size:8px;color:var(--u-muted);font-weight:700;">404</span>
          <strong style="font-size:9px;">We couldn't find that page</strong>
          <div class="ui-hot" style="width:88%;border:1px solid var(--u-border);border-radius:5px;padding:3px 7px;font-size:7px;color:var(--u-muted);text-align:left;">🔍 Search docs &amp; projects…</div>
          <div style="display:flex;gap:5px;font-size:6.5px;">
            <span class="um-btn" style="padding:2px 8px;">Back Home</span>
            <span class="um-btn um-btn-ghost" style="padding:2px 7px;">Recent</span>
          </div>
        </div>`,
        '404 SEARCH + ESCAPE'
      ),

    'specimen-ui-err-403-access': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:9px 11px;justify-content:center;align-items:center;text-align:center;gap:5px;">
          <div style="font-size:8.5px;font-weight:800;">🔒 Access restricted (403)</div>
          <span style="background:var(--u-surface-2);border:1px solid var(--u-border);border-radius:99px;padding:1px 7px;font-size:6.5px;font-family:ui-monospace,monospace;">Signed in: alex@personal.com</span>
          <div class="ui-hot" style="display:flex;gap:5px;margin-top:2px;">
            <span class="um-btn" style="padding:2px 8px;font-size:7px;">Request Access</span>
            <span class="um-btn um-btn-ghost" style="padding:2px 7px;font-size:7px;">Switch</span>
          </div>
        </div>`,
        'ACCOUNT HINT + REQUEST'
      ),

    'specimen-ui-err-500-trace': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:9px 10px;justify-content:space-between;gap:5px;border:1px solid rgba(220,38,38,0.35);">
          <div style="font-size:8px;font-weight:800;">Widget failed to load (500)</div>
          <div class="ui-hot" style="display:flex;justify-content:space-between;align-items:center;background:var(--u-surface-2);border:1px solid var(--u-border);border-radius:4px;padding:3px 6px;font-family:ui-monospace,monospace;font-size:6.5px;">
            <span>trace: trc_8f4a21c</span>
            <span style="font-family:sans-serif;color:var(--u-accent);font-weight:700;">Copy</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:7px;">
            <span style="color:var(--u-muted);">▸ Tech details</span>
            <span class="um-btn" style="padding:2px 8px;font-size:7px;">Reload Widget</span>
          </div>
        </div>`,
        'SCOPED BOUNDARY + TRACE'
      ),

    'specimen-ui-edg-zero-vs-empty': () =>
      stage(
        `<div class="um-shell" style="padding:7px;display:grid;grid-template-columns:1fr 1fr;gap:6px;text-align:center;">
          <div style="border:1px dashed var(--u-border);border-radius:6px;padding:6px;display:flex;flex-direction:column;justify-content:center;gap:4px;">
            <strong style="font-size:7.5px;">No data yet</strong>
            <span style="font-size:6.5px;color:var(--u-muted);">First-use empty</span>
            <span class="um-btn" style="padding:2px 5px;font-size:6.5px;">+ Create</span>
          </div>
          <div class="ui-hot" style="border:1px solid var(--u-accent);background:var(--u-accent-soft);border-radius:6px;padding:6px;display:flex;flex-direction:column;justify-content:center;gap:4px;">
            <strong style="font-size:7.5px;">0 matches</strong>
            <span style="font-size:6.5px;color:var(--u-muted);">"zzz" filtered</span>
            <span class="um-btn um-btn-ghost" style="padding:2px 5px;font-size:6.5px;">Clear Filter</span>
          </div>
        </div>`,
        'FIRST-USE VS ZERO-MATCH'
      ),

    'specimen-ui-edg-text-truncation': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:9px 10px;justify-content:space-between;gap:5px;font-size:7.5px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;">
            <span class="um-kbd" style="flex-shrink:0;">FILE</span>
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:ui-monospace,monospace;">q4-finance-…-final.pdf</span>
          </div>
          <div class="ui-hot" style="border-top:1px solid var(--u-border);padding-top:5px;color:var(--u-muted);line-height:1.35;">
            Clamped summary paragraph truncates neatly at 3 lines without blowing out card height… <strong style="color:var(--u-accent);">Show more</strong>
          </div>
        </div>`,
        'ELLIPSIS · KEEP EXTENSION'
      ),

    'specimen-ui-edg-rtl-bidi': () =>
      stage(
        `<div class="um-shell" style="padding:7px;display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:7px;">
          <div style="border:1px solid var(--u-border);border-radius:5px;padding:6px;display:flex;flex-direction:column;gap:4px;">
            <span style="font-weight:700;color:var(--u-muted);">LTR</span>
            <div style="display:flex;justify-content:space-between;"><span>Docs</span><span>›</span></div>
            <div style="font-family:ui-monospace,monospace;font-size:6.5px;">v4.0 · $19</div>
          </div>
          <div class="ui-hot" dir="rtl" style="border:1px solid var(--u-accent);background:var(--u-accent-soft);border-radius:5px;padding:6px;display:flex;flex-direction:column;gap:4px;">
            <span style="font-weight:700;color:var(--u-accent);">RTL</span>
            <div style="display:flex;justify-content:space-between;"><span>المستندات</span><span>‹</span></div>
            <bdi dir="ltr" style="font-family:ui-monospace,monospace;font-size:6.5px;text-align:right;">v4.0 · $19</bdi>
          </div>
        </div>`,
        'LOGICAL CSS · <bdi> SAFE'
      ),

    'specimen-ui-edg-font-scale': () =>
      stage(
        `<div class="um-shell" style="padding:7px;display:grid;grid-template-columns:0.85fr 1.15fr;gap:6px;align-items:stretch;">
          <div style="border:1px solid var(--u-border);border-radius:5px;padding:5px;display:flex;flex-direction:column;justify-content:center;gap:3px;font-size:7px;">
            <span style="color:var(--u-muted);">100%</span>
            <strong>Save</strong>
            <span class="um-btn" style="padding:1px 4px;font-size:6.5px;">OK</span>
          </div>
          <div class="ui-hot" style="border:1px solid var(--u-accent);border-radius:5px;padding:5px;display:flex;flex-direction:column;justify-content:center;gap:4px;font-size:10px;">
            <span style="font-size:7px;color:var(--u-accent);font-weight:700;">180% FLUID</span>
            <strong>Save Changes</strong>
            <span class="um-btn" style="padding:2px 6px;font-size:8.5px;white-space:normal;text-align:center;">Confirm</span>
          </div>
        </div>`,
        'REM · MIN-HEIGHT · WRAP'
      ),

    'specimen-ui-edg-image-fallback': () =>
      stage(
        `<div class="um-shell" style="padding:8px 10px;flex-direction:column;justify-content:space-between;gap:6px;">
          <div class="ui-hot" style="height:46px;border-radius:6px;border:1px dashed var(--u-border);background:var(--u-surface-2);display:flex;align-items:center;justify-content:center;gap:6px;font-size:7px;color:var(--u-muted);">
            <span>Image unavailable</span>
            <span style="color:var(--u-accent);font-weight:700;">Retry</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;justify-content:center;">
            <span style="width:24px;height:24px;border-radius:50%;background:#2563EB;color:#FFF;font-size:8px;font-weight:800;display:flex;align-items:center;justify-content:center;">AL</span>
            <span style="font-size:8px;color:var(--u-muted);">→</span>
            <span style="width:24px;height:24px;border-radius:50%;background:#10B981;color:#FFF;font-size:8px;font-weight:800;display:flex;align-items:center;justify-content:center;">MK</span>
            <span style="font-size:8px;color:var(--u-muted);">→</span>
            <span style="width:24px;height:24px;border-radius:50%;background:var(--u-surface-2);border:1px solid var(--u-border);color:var(--u-muted);font-size:10px;display:flex;align-items:center;justify-content:center;">○</span>
          </div>
        </div>`,
        '3-TIER FALLBACK · CLS 0'
      ),

    'specimen-ui-edg-undo-history': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;gap:4px;">
          <div class="ui-hot" style="display:flex;justify-content:space-between;align-items:center;">
            <span style="display:flex;gap:4px;">
              <span class="um-kbd">↶ Undo</span>
              <span class="um-kbd" style="opacity:.45;">↷ Redo</span>
            </span>
            <span style="font-size:6.5px;font-family:ui-monospace,monospace;color:var(--u-muted);">⌘Z / ⌘⇧Z</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:2px;font-size:7px;">
            <div style="background:var(--u-accent-soft);color:var(--u-accent);font-weight:700;padding:2px 6px;border-radius:4px;">● 3. Resize hero card (Now)</div>
            <div style="color:var(--u-muted);padding:1px 6px;">2. Update accent token</div>
            <div style="color:var(--u-muted);padding:1px 6px;">1. Add pricing row</div>
          </div>
        </div>`,
        'MULTI-STEP HISTORY STACK'
      ),

    'specimen-ui-edg-copy-feedback': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:10px;justify-content:center;gap:8px;">
          <div style="border:1px solid var(--u-border);border-radius:6px;padding:5px 8px;display:flex;justify-content:space-between;align-items:center;font-family:ui-monospace,monospace;font-size:7px;">
            <span>npm i ui-kit</span>
            <span class="um-kbd" style="min-width:52px;text-align:center;">Copy</span>
          </div>
          <div class="ui-hot" style="border:1px solid #10B981;background:rgba(16,185,129,0.08);border-radius:6px;padding:5px 8px;display:flex;justify-content:space-between;align-items:center;font-family:ui-monospace,monospace;font-size:7px;">
            <span>npm i ui-kit</span>
            <span style="min-width:52px;text-align:center;color:#059669;font-weight:800;font-family:sans-serif;">✓ Copied</span>
          </div>
        </div>`,
        'IN-PLACE ✓ · ZERO SHIFT'
      ),

    'specimen-ui-edg-stale-data': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:9px 10px;justify-content:space-between;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:7.5px;font-weight:700;">Active Users</span>
            <span class="ui-hot" style="background:rgba(245,158,11,0.16);color:#B45309;border:1px solid rgba(245,158,11,0.45);border-radius:99px;padding:1px 6px;font-size:6.5px;font-weight:700;">↻ 18m ago</span>
          </div>
          <div style="font-size:18px;font-weight:800;font-variant-numeric:tabular-nums;">42,918</div>
          <div style="font-size:6.5px;color:var(--u-muted);">Revalidating in background · click pill to refresh</div>
        </div>`,
        'SWR FRESHNESS BADGE'
      ),

    'specimen-ui-grw-onboarding-checklist': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;font-size:7px;">
          <div style="display:flex;flex-direction:column;gap:3px;">
            <div style="display:flex;justify-content:space-between;font-weight:800;"><span>Get Started (2/4)</span><span style="color:var(--u-muted);">—</span></div>
            <div style="height:4px;border-radius:99px;background:var(--u-surface-2);"><div style="width:50%;height:100%;background:var(--u-accent);border-radius:99px;"></div></div>
          </div>
          <div class="ui-hot" style="display:flex;flex-direction:column;gap:3px;">
            <div style="color:#059669;text-decoration:line-through;">✓ Create workspace</div>
            <div style="color:#059669;text-decoration:line-through;">✓ Pick a template</div>
            <div style="font-weight:700;">○ Connect data source</div>
            <div style="color:var(--u-muted);">○ Invite 1 teammate</div>
          </div>
        </div>`,
        'ACTIVATION CHECKLIST 2/4'
      ),

    'specimen-ui-grw-template-gallery': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:7px 8px;gap:5px;">
          <div style="display:flex;gap:4px;font-size:6.5px;">
            <span class="um-pill is-on" style="padding:1px 5px;font-size:6.5px;">All</span>
            <span class="um-pill" style="padding:1px 5px;font-size:6.5px;">Product</span>
            <span class="um-pill" style="padding:1px 5px;font-size:6.5px;">Ops</span>
          </div>
          <div class="ui-hot" style="flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:5px;font-size:6.5px;text-align:center;">
            <div style="border:1px dashed var(--u-muted);border-radius:5px;display:flex;align-items:center;justify-content:center;font-weight:700;">+ Blank</div>
            <div style="border:1.5px solid var(--u-accent);background:var(--u-accent-soft);border-radius:5px;display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--u-accent);">Roadmap</div>
            <div style="border:1px solid var(--u-border);background:var(--u-surface-2);border-radius:5px;display:flex;align-items:center;justify-content:center;font-weight:700;">Sprint</div>
          </div>
        </div>`,
        'BLANK + STARTER TEMPLATES'
      ),

    'specimen-ui-grw-account-setup': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;gap:5px;">
          <div style="height:3px;border-radius:99px;background:var(--u-surface-2);"><div style="width:66%;height:100%;background:var(--u-accent);border-radius:99px;"></div></div>
          <strong style="font-size:8px;">What best describes your role?</strong>
          <div class="ui-hot" style="display:grid;grid-template-columns:1fr 1fr;gap:5px;font-size:7px;font-weight:700;text-align:center;">
            <div style="border:1.5px solid var(--u-accent);background:var(--u-accent-soft);color:var(--u-accent);border-radius:5px;padding:6px 4px;">✦ Designer</div>
            <div style="border:1px solid var(--u-border);border-radius:5px;padding:6px 4px;">⌘ Engineer</div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:6.5px;color:var(--u-muted);"><span>Skip for now</span><span style="color:var(--u-accent);font-weight:700;">Continue →</span></div>
        </div>`,
        '1-QUESTION WIZARD + SKIP'
      ),

    'specimen-ui-grw-import-mapper': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:7px 9px;justify-content:space-between;font-size:7px;">
          <div style="font-weight:800;display:flex;justify-content:space-between;"><span>Map CSV Columns</span><span style="color:#059669;">248 valid</span></div>
          <div class="ui-hot" style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:4px;align-items:center;">
              <span class="um-kbd">E-mail</span><span>→</span><span style="border:1px solid var(--u-accent);border-radius:4px;padding:1px 4px;color:var(--u-accent);font-weight:700;">email ✓</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:4px;align-items:center;">
              <span class="um-kbd">Full Name</span><span>→</span><span style="border:1px solid var(--u-border);border-radius:4px;padding:1px 4px;">name ▾</span>
            </div>
          </div>
          <div style="display:flex;justify-content:flex-end;"><span class="um-btn" style="padding:2px 8px;font-size:6.5px;">Import Rows</span></div>
        </div>`,
        'CSV AUTO-MAP + PREVIEW'
      ),

    'specimen-ui-grw-trial-banner': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;overflow:hidden;">
          <div class="ui-hot" style="padding:6px 9px;background:rgba(245,158,11,0.14);border-bottom:1px solid rgba(245,158,11,0.45);display:flex;justify-content:space-between;align-items:center;font-size:7px;">
            <strong style="color:#B45309;">3 days left in Pro trial</strong>
            <span class="um-btn" style="padding:1px 6px;font-size:6.5px;">Choose Plan</span>
          </div>
          <div style="flex:1;padding:8px 10px;display:flex;flex-direction:column;justify-content:center;gap:5px;">
            <div style="height:5px;border-radius:99px;background:var(--u-surface-2);overflow:hidden;"><div style="width:79%;height:100%;background:#F59E0B;"></div></div>
            <span style="font-size:6.5px;color:var(--u-muted);">Auto-reverts to Free · zero surprise charges.</span>
          </div>
        </div>`,
        'TRIAL BAR · NO SURPRISE'
      ),

    'specimen-ui-grw-invite-team': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 9px;justify-content:space-between;font-size:7px;">
          <div class="ui-hot" style="border:1px solid var(--u-accent);border-radius:5px;padding:4px 5px;display:flex;gap:3px;flex-wrap:wrap;align-items:center;">
            <span style="background:var(--u-accent-soft);color:var(--u-accent);padding:1px 5px;border-radius:99px;font-weight:700;">lin@acme ×</span>
            <span style="background:var(--u-surface-2);border:1px solid var(--u-border);padding:1px 5px;border-radius:99px;">sam@acme ×</span>
          </div>
          <div style="display:flex;justify-content:space-between;color:var(--u-muted);font-size:6.5px;">
            <span>Role: Member</span><span>Guests are free</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="color:var(--u-accent);font-weight:700;">Copy invite link</span>
            <span class="um-btn" style="padding:2px 7px;font-size:6.5px;">Send 2 Invites</span>
          </div>
        </div>`,
        'BULK INVITE + SEAT NOTE'
      ),

    'specimen-ui-grw-whats-new': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:7px 9px;justify-content:space-between;font-size:7px;">
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--u-border);padding-bottom:3px;font-weight:800;">
            <span>What's New <span style="color:#EF4444;">●</span></span><span style="color:var(--u-muted);font-weight:400;">Dec</span>
          </div>
          <div class="ui-hot" style="display:flex;flex-direction:column;gap:4px;">
            <div><span style="background:var(--u-accent-soft);color:var(--u-accent);padding:0 4px;border-radius:3px;font-size:6px;font-weight:800;">NEW</span> <strong>v5 Resilience States</strong></div>
            <div><span style="background:var(--u-surface-2);border:1px solid var(--u-border);padding:0 4px;border-radius:3px;font-size:6px;font-weight:700;">IMP</span> Faster offline sync</div>
          </div>
          <div style="color:var(--u-accent);font-weight:700;font-size:6.5px;">Full changelog →</div>
        </div>`,
        'CHANGELOG POPOVER + DOT'
      ),

    'specimen-ui-grw-nps-feedback': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:9px 10px;justify-content:center;gap:6px;background:var(--u-bg);">
          <div class="ui-hot" style="background:var(--u-surface);border:1px solid var(--u-border);border-radius:8px;padding:7px 8px;box-shadow:0 4px 12px rgba(0,0,0,0.08);display:flex;flex-direction:column;gap:5px;font-size:7px;">
            <div style="display:flex;justify-content:space-between;font-weight:700;"><span>How likely to recommend?</span><span style="color:var(--u-muted);">×</span></div>
            <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:3px;text-align:center;font-family:ui-monospace,monospace;">
              <span class="um-kbd">0</span><span class="um-kbd">2</span><span class="um-kbd">4</span><span class="um-kbd">6</span>
              <span class="um-kbd">8</span>
              <span style="background:var(--u-accent);color:#FFF;border-radius:4px;padding:2px 0;font-weight:800;">10</span>
            </div>
          </div>
        </div>`,
        'CORNER PULSE NPS BAR'
      ),

    'specimen-ui-bil-checkout-split': () =>
      stage(
        `<div class="um-shell" style="overflow:hidden;font-size:7px;">
          <div style="flex:1;padding:7px;display:flex;flex-direction:column;gap:4px;justify-content:center;">
            <strong>Payment</strong>
            <div style="border:1px solid var(--u-border);border-radius:4px;padding:3px 5px;color:var(--u-muted);">•••• 4242 · 08/29</div>
            <div style="border:1px solid var(--u-border);border-radius:4px;padding:3px 5px;color:var(--u-muted);">Promo code</div>
          </div>
          <div class="ui-hot" style="width:46%;background:var(--u-surface-2);border-left:1px solid var(--u-border);padding:7px;display:flex;flex-direction:column;justify-content:space-between;">
            <div style="display:flex;flex-direction:column;gap:2px;">
              <div style="display:flex;justify-content:space-between;"><span>Pro (yr)</span><span style="font-family:monospace;">$228</span></div>
              <div style="display:flex;justify-content:space-between;color:#059669;"><span>Tax</span><span style="font-family:monospace;">$0</span></div>
            </div>
            <span class="um-btn" style="padding:2px 5px;font-size:6.5px;text-align:center;">Pay $228.00</span>
          </div>
        </div>`,
        'SPLIT CHECKOUT · TOTAL CTA'
      ),

    'specimen-ui-bil-plan-matrix': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;overflow:hidden;font-size:6.5px;">
          <div class="ui-hot" style="display:grid;grid-template-columns:1.4fr 0.7fr 0.7fr 0.7fr;background:var(--u-surface-2);border-bottom:1px solid var(--u-border);padding:4px 6px;font-weight:800;">
            <span>Feature</span><span>Free</span><span style="color:var(--u-accent);">Pro</span><span>Team</span>
          </div>
          <div style="display:grid;grid-template-columns:1.4fr 0.7fr 0.7fr 0.7fr;padding:4px 6px;border-bottom:1px solid var(--u-border);">
            <span>SSO / SAML</span><span style="color:var(--u-muted);">—</span><span style="color:var(--u-muted);">—</span><span style="color:#059669;">✓</span>
          </div>
          <div style="display:grid;grid-template-columns:1.4fr 0.7fr 0.7fr 0.7fr;padding:4px 6px;border-bottom:1px solid var(--u-border);">
            <span>Exports</span><span>5/mo</span><strong style="color:var(--u-accent);">Unlim</strong><span>Unlim</span>
          </div>
          <div style="display:grid;grid-template-columns:1.4fr 0.7fr 0.7fr 0.7fr;padding:4px 6px;">
            <span>Diff view</span><span style="color:var(--u-muted);">—</span><span style="color:#059669;">✓</span><span style="color:#059669;">✓</span>
          </div>
        </div>`,
        'STICKY FEATURE MATRIX'
      ),

    'specimen-ui-bil-billing-cycle': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:9px;justify-content:center;align-items:center;gap:7px;">
          <div class="ui-hot" style="background:var(--u-surface-2);border:1px solid var(--u-border);border-radius:99px;padding:3px;display:inline-flex;align-items:center;gap:4px;font-size:7px;font-weight:700;">
            <span style="padding:2px 8px;color:var(--u-muted);">Monthly</span>
            <span style="padding:2px 8px;background:var(--u-surface);border-radius:99px;box-shadow:0 1px 3px rgba(0,0,0,0.12);">Annual <span style="color:#059669;">-20%</span></span>
          </div>
          <div style="font-size:15px;font-weight:800;font-variant-numeric:tabular-nums;">$19<span style="font-size:8px;color:var(--u-muted);font-weight:600;">/mo</span></div>
          <div style="font-size:6.5px;color:var(--u-muted);">Billed $228 annually · switch anytime</div>
        </div>`,
        'BILLING TOGGLE · DUAL PRICE'
      ),

    'specimen-ui-bil-invoice-history': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:7px 8px;justify-content:space-between;font-size:6.8px;">
          <div style="font-weight:800;border-bottom:1px solid var(--u-border);padding-bottom:3px;display:flex;justify-content:space-between;"><span>Invoices</span><span>2026</span></div>
          <div class="ui-hot" style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;justify-content:space-between;background:rgba(220,38,38,0.08);padding:2px 4px;border-radius:3px;"><span>Dec · #INV-104</span><span style="color:#DC2626;font-weight:700;">Retry</span></div>
            <div style="display:flex;justify-content:space-between;padding:1px 4px;"><span>Nov · $24.00</span><span style="color:var(--u-accent);font-weight:700;">PDF ↓</span></div>
            <div style="display:flex;justify-content:space-between;padding:1px 4px;"><span>Oct · $24.00</span><span style="color:var(--u-accent);font-weight:700;">PDF ↓</span></div>
          </div>
        </div>`,
        'INVOICE LEDGER + PDF'
      ),

    'specimen-ui-bil-payment-methods': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 9px;justify-content:space-between;gap:4px;font-size:7px;">
          <div class="ui-hot" style="border:1.5px solid var(--u-accent);background:var(--u-accent-soft);border-radius:6px;padding:5px 7px;display:flex;justify-content:space-between;align-items:center;">
            <span><strong>VISA •••• 4242</strong></span>
            <span style="background:var(--u-accent);color:#FFF;padding:1px 5px;border-radius:99px;font-size:6px;font-weight:700;">Default</span>
          </div>
          <div style="border:1px solid var(--u-border);border-radius:6px;padding:5px 7px;display:flex;justify-content:space-between;align-items:center;">
            <span>MC •••• 8810</span>
            <span style="color:#B45309;font-size:6px;font-weight:700;">Exp soon</span>
          </div>
          <div style="color:var(--u-accent);font-weight:700;font-size:6.5px;">+ Add payment method</div>
        </div>`,
        'DEFAULT + EXPIRY WARN'
      ),

    'specimen-ui-bil-usage-meter': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;font-size:6.8px;">
          <div style="display:flex;flex-direction:column;gap:2px;">
            <div style="display:flex;justify-content:space-between;"><span>API Calls</span><span style="font-family:monospace;">42k / 100k</span></div>
            <div style="height:4px;border-radius:99px;background:var(--u-surface-2);"><div style="width:42%;height:100%;background:var(--u-accent);border-radius:99px;"></div></div>
          </div>
          <div class="ui-hot" style="display:flex;flex-direction:column;gap:2px;">
            <div style="display:flex;justify-content:space-between;color:#B45309;font-weight:700;"><span>AI Tokens</span><span style="font-family:monospace;">86k / 100k</span></div>
            <div style="height:4px;border-radius:99px;background:var(--u-surface-2);"><div style="width:86%;height:100%;background:#F59E0B;border-radius:99px;"></div></div>
          </div>
          <div style="display:flex;justify-content:space-between;color:var(--u-muted);font-size:6.3px;"><span>Resets Jan 1</span><span style="color:var(--u-accent);font-weight:700;">Spending cap</span></div>
        </div>`,
        'METERED QUOTA + CAP'
      ),

    'specimen-ui-bil-cancel-retention': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;font-size:7px;">
          <strong style="font-size:7.8px;">Before you cancel…</strong>
          <div class="ui-hot" style="background:var(--u-accent-soft);border:1px solid var(--u-accent);border-radius:5px;padding:5px 7px;display:flex;justify-content:space-between;align-items:center;">
            <span>Pause 2 months instead?</span>
            <span style="color:var(--u-accent);font-weight:800;">Pause</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:6.5px;">
            <span style="color:var(--u-muted);">Active until Jan 15</span>
            <span style="color:#DC2626;font-weight:700;">Confirm Cancel</span>
          </div>
        </div>`,
        'ETHICAL PAUSE / CANCEL'
      ),

    'specimen-ui-bil-referral-modal': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:space-between;align-items:center;text-align:center;">
          <strong style="font-size:8.5px;">Give $20, Get $20</strong>
          <div class="ui-hot" style="width:94%;border:1px solid var(--u-border);border-radius:5px;padding:3px 5px;display:flex;justify-content:space-between;align-items:center;font-family:ui-monospace,monospace;font-size:6.5px;">
            <span>app.io/r/lin84</span>
            <span style="background:var(--u-accent);color:#FFF;padding:1px 5px;border-radius:3px;font-family:sans-serif;font-weight:700;">Copy</span>
          </div>
          <div style="font-size:6.5px;color:var(--u-muted);">3 friends joined · <strong style="color:#059669;">$60 earned</strong></div>
        </div>`,
        'GIVE/GET REFERRAL LOOP'
      ),


    // ==================== v6.0 (+16 specimens: 10. Motion & Choreography) ====================
    'specimen-ui-mot-spring-vs-bezier': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:9px 10px;justify-content:space-between;gap:6px;font-size:7px;">
          <div class="ui-hot" style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;justify-content:space-between;"><strong>Spring</strong><span style="font-family:monospace;color:var(--u-accent);">k=380 d=30</span></div>
            <svg viewBox="0 0 180 22" style="width:100%;height:20px;"><path d="M2,19 C32,19 42,2 68,2 C82,2 90,9 106,6 C120,4 140,6 178,6" fill="none" stroke="#2563EB" stroke-width="2"/></svg>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;justify-content:space-between;"><strong>Ease-Out</strong><span style="font-family:monospace;color:var(--u-muted);">(.22,1,.36,1)</span></div>
            <svg viewBox="0 0 180 22" style="width:100%;height:20px;"><path d="M2,19 C30,19 52,5 178,5" fill="none" stroke="#10B981" stroke-width="2"/></svg>
          </div>
        </div>`,
        'SPRING VS BEZIER CURVE'
      ),

    'specimen-ui-mot-exit-faster': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:10px;justify-content:center;gap:9px;font-size:7.2px;">
          <div style="display:flex;flex-direction:column;gap:3px;">
            <div style="display:flex;justify-content:space-between;"><strong>Enter (ease-out)</strong><span style="font-family:monospace;color:var(--u-accent);">240ms</span></div>
            <div style="height:8px;border-radius:99px;background:var(--u-surface-2);overflow:hidden;"><div style="width:82%;height:100%;background:var(--u-accent);border-radius:99px;"></div></div>
          </div>
          <div class="ui-hot" style="display:flex;flex-direction:column;gap:3px;">
            <div style="display:flex;justify-content:space-between;"><strong>Exit (ease-in)</strong><span style="font-family:monospace;color:#059669;">140ms (-42%)</span></div>
            <div style="height:8px;border-radius:99px;background:var(--u-surface-2);overflow:hidden;"><div style="width:48%;height:100%;background:#10B981;border-radius:99px;"></div></div>
          </div>
        </div>`,
        'ENTER 240ms · EXIT 140ms'
      ),

    'specimen-ui-mot-shared-element': () =>
      stage(
        `<div class="um-shell" style="padding:8px 10px;align-items:center;justify-content:space-between;gap:6px;">
          <div style="width:44px;height:44px;border-radius:8px;background:var(--u-accent-soft);border:1.5px solid var(--u-accent);display:flex;align-items:center;justify-content:center;font-size:7px;font-weight:700;color:var(--u-accent);">Card</div>
          <div style="display:flex;align-items:center;gap:2px;font-size:9px;color:var(--u-accent);font-weight:800;">⋯ ⟶</div>
          <div class="ui-hot" style="flex:1;height:86px;border-radius:12px;background:var(--u-accent-soft);border:1.5px solid var(--u-accent);padding:6px;display:flex;flex-direction:column;justify-content:space-between;font-size:7px;">
            <strong style="color:var(--u-accent);">Expanded Detail</strong>
            <div class="um-line" style="width:85%;"></div>
            <div class="um-line" style="width:65%;"></div>
          </div>
        </div>`,
        'SHARED layoutId MORPH'
      ),

    'specimen-ui-mot-tab-indicator': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:12px 10px;justify-content:center;gap:12px;">
          <div class="ui-hot" style="position:relative;display:grid;grid-template-columns:repeat(3,1fr);background:var(--u-surface-2);padding:3px;border-radius:8px;border:1px solid var(--u-border);text-align:center;font-size:7.5px;font-weight:700;">
            <span style="padding:4px 0;color:var(--u-muted);">Day</span>
            <span style="padding:4px 0;background:var(--u-surface);border-radius:6px;box-shadow:0 1px 4px rgba(0,0,0,0.12);color:var(--u-accent);">Week ⇄</span>
            <span style="padding:4px 0;color:var(--u-muted);">Month</span>
          </div>
          <div style="display:flex;gap:14px;border-bottom:1px solid var(--u-border);padding:0 6px;font-size:7.5px;font-weight:700;">
            <span style="color:var(--u-muted);padding-bottom:4px;">Info</span>
            <span style="color:var(--u-accent);border-bottom:2px solid var(--u-accent);padding-bottom:4px;">Motion</span>
            <span style="color:var(--u-muted);padding-bottom:4px;">Tokens</span>
          </div>
        </div>`,
        'SLIDING PILL INDICATOR'
      ),

    'specimen-ui-mot-accordion-height': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:center;gap:5px;font-size:7.2px;">
          <div style="border:1px solid var(--u-border);border-radius:5px;padding:5px 7px;display:flex;justify-content:space-between;color:var(--u-muted);">
            <span>01. Collapsed row (0fr)</span><span>▸</span>
          </div>
          <div class="ui-hot" style="border:1px solid var(--u-accent);background:var(--u-accent-soft);border-radius:5px;padding:5px 7px;display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;justify-content:space-between;font-weight:700;color:var(--u-accent);"><span>02. Smooth expand (1fr)</span><span>▾</span></div>
            <div style="font-size:6.6px;color:var(--u-ink);">Uses grid-template-rows 0fr → 1fr for exact height interpolation.</div>
          </div>
        </div>`,
        'GRID 0fr ↔ 1fr HEIGHT'
      ),

    'specimen-ui-mot-skeleton-crossfade': () =>
      stage(
        `<div class="um-shell" style="padding:8px;align-items:center;gap:6px;">
          <div style="flex:1;border:1px solid var(--u-border);border-radius:6px;padding:6px;display:flex;flex-direction:column;gap:5px;">
            <div class="ui-shimmer-bar" style="height:8px;width:70%;"></div>
            <div class="ui-shimmer-bar" style="height:7px;width:95%;"></div>
            <div class="ui-shimmer-bar" style="height:7px;width:55%;"></div>
          </div>
          <span style="font-size:9px;color:var(--u-accent);font-weight:800;">⇄</span>
          <div class="ui-hot" style="flex:1;border:1px solid var(--u-accent);border-radius:6px;padding:6px;display:flex;flex-direction:column;gap:4px;font-size:7px;">
            <strong>Revenue</strong>
            <span style="font-size:11px;font-weight:800;">$84,210</span>
            <span style="color:#059669;font-size:6.5px;">CLS = 0 · 220ms</span>
          </div>
        </div>`,
        '1:1 ZERO-CLS CROSSFADE'
      ),

    'specimen-ui-mot-view-transition': () =>
      stage(
        `<div class="um-shell" style="overflow:hidden;">
          <div style="width:24%;background:var(--u-surface-2);border-right:1px solid var(--u-border);padding:6px;font-size:6.5px;display:flex;flex-direction:column;gap:4px;font-weight:700;">
            <span style="color:var(--u-muted);">Static</span>
            <span style="color:var(--u-accent);">● View B</span>
            <span style="color:var(--u-muted);">○ View C</span>
          </div>
          <div class="ui-hot" style="flex:1;position:relative;padding:8px;display:flex;align-items:center;justify-content:center;">
            <div style="position:absolute;left:10px;top:16px;right:24px;bottom:16px;border:1px dashed var(--u-border);border-radius:6px;opacity:.45;font-size:6.5px;padding:4px;">Old A (out)</div>
            <div style="position:relative;width:78%;height:68%;background:var(--u-surface);border:1.5px solid var(--u-accent);border-radius:6px;padding:6px;font-size:7px;font-weight:700;box-shadow:0 4px 12px rgba(0,0,0,0.08);">New B (+8px in)</div>
          </div>
        </div>`,
        'STATIC CHROME · 8px SHIFT'
      ),

    'specimen-ui-mot-drawer-push-overlay': () =>
      stage(
        `<div class="um-shell" style="padding:7px;display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:6.5px;">
          <div style="border:1px solid var(--u-border);border-radius:5px;display:flex;overflow:hidden;position:relative;">
            <div style="flex:1;background:rgba(15,23,42,0.28);padding:4px;">Main</div>
            <div style="width:48%;background:var(--u-surface);border-left:1px solid var(--u-border);padding:4px;font-weight:700;box-shadow:-3px 0 8px rgba(0,0,0,0.12);">Overlay</div>
          </div>
          <div class="ui-hot" style="border:1px solid var(--u-accent);border-radius:5px;display:flex;overflow:hidden;">
            <div style="flex:1;padding:4px;font-weight:600;">Reflow</div>
            <div style="width:44%;background:var(--u-accent-soft);border-left:1px solid var(--u-accent);padding:4px;font-weight:700;color:var(--u-accent);">Push</div>
          </div>
        </div>`,
        'OVERLAY SCRIM VS PUSH'
      ),

    'specimen-ui-mot-stagger-list': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:8px 10px;justify-content:center;gap:5px;font-size:6.8px;">
          <div style="display:flex;justify-content:space-between;padding:4px 7px;border-radius:4px;background:var(--u-surface-2);border:1px solid var(--u-border);"><span>Card 01</span><span style="font-family:monospace;color:var(--u-accent);">0ms</span></div>
          <div style="display:flex;justify-content:space-between;padding:4px 7px;border-radius:4px;background:var(--u-surface-2);border:1px solid var(--u-border);margin-left:6px;opacity:.92;"><span>Card 02</span><span style="font-family:monospace;color:var(--u-accent);">+35ms</span></div>
          <div class="ui-hot" style="display:flex;justify-content:space-between;padding:4px 7px;border-radius:4px;background:var(--u-accent-soft);border:1px solid var(--u-accent);margin-left:12px;"><strong>Card 03</strong><span style="font-family:monospace;color:var(--u-accent);">+70ms</span></div>
          <div style="display:flex;justify-content:space-between;padding:4px 7px;border-radius:4px;background:var(--u-surface-2);border:1px solid var(--u-border);margin-left:18px;opacity:.75;"><span>Card 04</span><span style="font-family:monospace;color:var(--u-muted);">cap @8</span></div>
        </div>`,
        'STAGGER 35ms · CAP 8'
      ),

    'specimen-ui-mot-scroll-header': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;overflow:hidden;">
          <div class="ui-hot" style="height:28px;padding:0 9px;background:var(--u-surface-2);border-bottom:1px solid var(--u-border);display:flex;justify-content:space-between;align-items:center;font-size:7.5px;font-weight:800;">
            <span>Compact Title</span><span style="font-size:6.5px;color:var(--u-accent);">48px sticky</span>
          </div>
          <div style="flex:1;padding:7px 9px;display:flex;flex-direction:column;gap:4px;justify-content:center;">
            <span style="font-size:6.5px;color:var(--u-muted);">↓ scrolled past 40px (from 76px open header)</span>
            <div class="um-line" style="width:92%;"></div>
            <div class="um-line" style="width:78%;"></div>
          </div>
        </div>`,
        '76px → 48px COMPACT'
      ),

    'specimen-ui-mot-toast-stack': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:10px;justify-content:flex-end;align-items:center;background:var(--u-bg);position:relative;">
          <div style="width:72%;height:24px;border-radius:6px;background:var(--u-surface-2);border:1px solid var(--u-border);margin-bottom:-18px;opacity:.65;"></div>
          <div style="width:82%;height:26px;border-radius:6px;background:var(--u-surface-2);border:1px solid var(--u-border);margin-bottom:-18px;opacity:.85;"></div>
          <div class="ui-hot ui-lock-theme" style="width:92%;padding:6px 9px;border-radius:7px;background:#111827;color:#F8FAFC;display:flex;justify-content:space-between;align-items:center;font-size:7px;box-shadow:0 6px 14px rgba(0,0,0,0.25);">
            <span>✓ Saved 3 files</span><span style="color:#60A5FA;font-weight:700;">Hover to fan</span>
          </div>
        </div>`,
        'DEPTH STACK · MAX 3'
      ),

    'specimen-ui-mot-success-morph': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;padding:10px;justify-content:center;align-items:center;gap:6px;font-size:7.2px;">
          <div style="display:flex;align-items:center;gap:5px;">
            <span class="um-btn" style="min-width:60px;padding:3px 8px;text-align:center;font-size:7px;">Save</span>
            <span>→</span>
            <span class="um-btn" style="min-width:60px;padding:3px 8px;text-align:center;font-size:7px;opacity:.75;">◌ Saving</span>
            <span>→</span>
            <span class="ui-hot" style="min-width:60px;padding:3px 8px;border-radius:6px;background:#10B981;color:#FFF;font-weight:700;text-align:center;font-size:7px;">✓ Saved</span>
          </div>
          <span style="font-size:6.5px;color:var(--u-muted);">Locked pointer while loading · fixed min-width</span>
        </div>`,
        'IDLE → SPIN → CHECK'
      ),

    'specimen-ui-mot-backdrop-scrim': () =>
      stage(
        `<div class="um-shell" style="background:rgba(15,23,42,0.42);align-items:center;justify-content:center;padding:8px;position:relative;">
          <div style="position:absolute;inset:8px;transform:scale(0.95);border-radius:8px;background:var(--u-surface);opacity:.38;border:1px solid var(--u-border);"></div>
          <div class="ui-hot" style="position:relative;width:78%;background:var(--u-surface);border-radius:10px;padding:9px;text-align:center;box-shadow:0 12px 24px rgba(0,0,0,0.3);font-size:7.5px;">
            <strong>Focused Sheet</strong>
            <div style="font-size:6.5px;color:var(--u-muted);margin-top:2px;">Background scale(0.97) + scrim</div>
          </div>
        </div>`,
        'SCRIM + SCALE(0.97)'
      ),

    'specimen-ui-mot-sticky-progress': () =>
      stage(
        `<div class="um-shell" style="flex-direction:column;overflow:hidden;">
          <div style="height:22px;padding:0 9px;display:flex;justify-content:space-between;align-items:center;font-size:7px;font-weight:700;">
            <span>Article Header</span><span style="color:var(--u-accent);">64% read</span>
          </div>
          <div class="ui-hot" style="height:3px;width:100%;background:var(--u-surface-2);">
            <div style="height:100%;width:64%;background:var(--u-accent);"></div>
          </div>
          <div style="flex:1;padding:9px 10px;display:flex;flex-direction:column;gap:5px;justify-content:center;">
            <div class="um-line um-line-strong" style="width:62%;"></div>
            <div class="um-line" style="width:94%;"></div>
            <div class="um-line" style="width:82%;"></div>
          </div>
        </div>`,
        '2px GPU scaleX() LINE'
      ),

    'specimen-ui-mot-press-tactile': () =>
      stage(
        `<div class="um-shell" style="padding:10px;justify-content:center;align-items:center;gap:14px;font-size:7px;">
          <div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
            <span class="um-btn" style="padding:6px 14px;font-size:8px;">Rest (1.0)</span>
            <span style="color:var(--u-muted);">Default</span>
          </div>
          <span style="color:var(--u-accent);font-weight:800;">→</span>
          <div class="ui-hot" style="display:flex;flex-direction:column;align-items:center;gap:4px;">
            <span class="um-btn" style="padding:6px 14px;font-size:8px;transform:scale(0.93);box-shadow:inset 0 2px 4px rgba(0,0,0,0.22);">Press (0.97)</span>
            <span style="color:var(--u-accent);font-weight:700;">:active 80ms</span>
          </div>
        </div>`,
        'TACTILE :active 0.97'
      ),

    'specimen-ui-mot-swipe-velocity': () =>
      stage(
        `<div style="width:152px;height:146px;border:2px solid var(--u-border);border-radius:16px;background:var(--u-bg);padding:9px;display:flex;flex-direction:column;justify-content:center;gap:6px;">
          <div class="ui-hot" style="background:var(--u-surface);border:1.5px solid var(--u-accent);border-radius:8px;padding:7px 8px;display:flex;justify-content:space-between;align-items:center;font-size:7px;font-weight:700;transform:translateX(8px);">
            <span>Card Slide</span><span style="color:var(--u-accent);">v &gt; 0.5 →</span>
          </div>
          <div style="display:flex;justify-content:center;gap:4px;">
            <span style="width:14px;height:4px;border-radius:99px;background:var(--u-accent);"></span>
            <span style="width:5px;height:4px;border-radius:99px;background:var(--u-border);"></span>
            <span style="width:5px;height:4px;border-radius:99px;background:var(--u-border);"></span>
          </div>
          <div style="font-size:6.3px;text-align:center;color:var(--u-muted);">Dist &gt;40% OR velocity snap</div>
        </div>`,
        'DISTANCE + VELOCITY SNAP'
      ),

  };

  window.UISpecimens = {
    render(assetRef) {
      const fn = RENDERERS[assetRef];
      if (!fn) {
        return `<div style="padding:16px;font-size:12px;color:#64748B;">Missing UI specimen: ${assetRef}</div>`;
      }
      return fn();
    },
    keys() {
      return Object.keys(RENDERERS);
    },
  };
})();

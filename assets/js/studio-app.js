(function () {
  'use strict';

  const STORAGE_KEY = 'dig_cross_gallery_studio_v1';
  const MAX_PER_MODULE = 2;

  const MODULE_BUNDLES = [
    { id: 'visual-aesthetics', globalKey: '__VA_GALLERY_DATA__', entry: '../visual-aesthetics/index.html' },
    { id: 'document-and-presentation', globalKey: '__DP_GALLERY_DATA__', entry: '../document-and-presentation/index.html' },
    { id: 'language-and-style', globalKey: '__LS_GALLERY_DATA__', entry: '../language-and-style/index.html' },
    { id: 'video-and-animation', globalKey: '__VID_GALLERY_DATA__', entry: '../video-and-animation/index.html' },
    { id: 'ui-and-interaction', globalKey: '__UI_GALLERY_DATA__', entry: '../ui-and-interaction/index.html' },
    { id: 'information-visualization', globalKey: '__VIZ_GALLERY_DATA__', entry: '../information-visualization/index.html' },
    { id: 'digital-product-forms', globalKey: '__DPF_GALLERY_DATA__', entry: '../digital-product-forms/index.html' },
    { id: 'business-and-growth', globalKey: '__BIZ_GALLERY_DATA__', entry: '../business-and-growth/index.html' },
    { id: 'experimentation-and-evidence', globalKey: '__EXP_GALLERY_DATA__', entry: '../experimentation-and-evidence/index.html' },
    { id: 'spatial-and-lighting', globalKey: '__SPA_GALLERY_DATA__', entry: '../spatial-and-lighting/index.html' },
    { id: 'system-and-architecture', globalKey: '__SYS_GALLERY_DATA__', entry: '../system-and-architecture/index.html' },
    { id: 'collaboration-and-rituals', globalKey: '__COL_GALLERY_DATA__', entry: '../collaboration-and-rituals/index.html' },
  ];

  const STUDIO_PRESETS = {
    'ai-saas-launch': {
      label: 'AI SaaS 全栈产品启动包',
      desc: '瑞士极简 + SaaS 界面 + 产物工作台 + 混合额度定价 + OEC 护栏',
      projectTitle: 'AI SaaS 全栈产品 MVP 蓝图',
      ids: [
        'va-style-swiss-international',
        'dp-slide-kpi-hero',
        'ls-style-product-ux-microcopy',
        'vid-style-ui-motion',
        'ui-style-minimal-saas',
        'viz-cmp-bullet',
        'dpf-ai-chat-artifact',
        'biz-prc-hybrid-credit',
        'exp-met-oec-guardrail',
        'sys-ops-llm-gateway-router',
      ],
    },
    'exec-strategy-deck': {
      label: '高管季度战略汇报包',
      desc: '典藏纸墨 + 结论先行页 + 金字塔简报 + 瀑布拆解 + 静音六页纸',
      projectTitle: '季度经营复盘与战略汇报',
      ids: [
        'va-palette-editorial-paper',
        'dp-slide-exec-summary',
        'ls-style-mckinsey-brief',
        'vid-style-data-story-motion',
        'viz-cmp-waterfall',
        'dpf-ana-exec-dashboard',
        'col-mtg-silent-six-pager',
      ],
    },
    'explorable-essay': {
      label: '交互式硬核科普专栏',
      desc: '编辑衬线 + 好奇探索 + 暖纸阅读 + 可探索解释',
      projectTitle: '交互式深度科普与认知实验专栏',
      ids: [
        'va-type-editorial-serif',
        'ls-tone-curious-exploratory',
        'vid-style-swiss-editorial',
        'ui-style-warm-paper',
        'viz-cmp-small-multiples',
        'dpf-sim-explorable-explanation',
      ],
    },
    'creator-video-pack': {
      label: '极简瑞士口播与封面工坊',
      desc: '瑞士朱红 + 极简口播稿 + 黄金中近景 + 紧凑口播棚',
      projectTitle: '瑞士极简编辑风口播视频流水线',
      ids: [
        'va-palette-swiss-vermilion',
        'ls-style-spoken-script',
        'vid-shot-mcu',
        'vid-style-swiss-editorial',
        'viz-cmp-dumbbell',
        'dpf-cre-timeline-sequencer',
        'spa-lgt-compact-talking-head',
      ],
    },
    'data-growth-ops': {
      label: '数据增长与 AI FinOps 套件',
      desc: '模块化网格 + 高密工作台 + 成本治理 + AI 毛利护栏 + CUPED 降噪',
      projectTitle: 'AI 成本治理与灰度发布运维台',
      ids: [
        'va-comp-swiss-modular-grid',
        'ls-tone-candid-direct',
        'ui-style-dense-pro',
        'viz-cmp-forecast-band',
        'dpf-ana-cost-finops',
        'dpf-wfl-feature-flags',
        'biz-eco-gross-margin-ai',
        'exp-onl-cuped-variance',
        'sys-ops-finops-token-quota',
      ],
    },
    'personal-ai-learning': {
      label: '个人 AI 陪练与知识空间',
      desc: '日式留白 + 技术文档体 + 便当盒界面 + 记忆与陪练',
      projectTitle: '个人 AI 认知陪练与长期记忆工作台',
      ids: [
        'va-style-japanese-ma',
        'ls-style-tech-docs',
        'ui-style-bento-modular',
        'dpf-cre-outliner-graph',
        'dpf-sim-roleplay-coach',
        'dpf-ai-memory-graph',
      ],
    },
  };

  const state = {
    modules: [],
    moduleById: new Map(),
    allItems: [],
    itemById: new Map(),
    activeModule: 'all',
    activeDim: 'all',
    search: '',
    projectTitle: '',
    pickedIds: [],
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`已复制${label}`);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(`已复制${label}`);
    }
  }

  function downloadJson(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`已导出 ${filename}`);
  }

  function persistState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ projectTitle: state.projectTitle, pickedIds: state.pickedIds })
      );
    } catch (_) {}
  }

  function restoreState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (typeof parsed.projectTitle === 'string') state.projectTitle = parsed.projectTitle;
      if (Array.isArray(parsed.pickedIds)) {
        state.pickedIds = parsed.pickedIds.filter((id) => state.itemById.has(id));
      }
    } catch (_) {}
  }

  function hydrateData() {
    const catalogMods = (window.__CATALOG_DATA__ && window.__CATALOG_DATA__.modules) || [];
    const catById = new Map(catalogMods.map((m) => [m.id, m]));

    for (const cfg of MODULE_BUNDLES) {
      const bundle = window[cfg.globalKey];
      if (!bundle || !bundle.items || !bundle.contract) continue;
      const cat = catById.get(cfg.id) || {};
      const items = (bundle.items.items || []).map((it) => ({
        ...it,
        _moduleId: cfg.id,
        _moduleName: cat.name || bundle.contract.name || cfg.id,
        _moduleEntry: cfg.entry,
      }));
      const modInfo = {
        id: cfg.id,
        name: cat.name || bundle.contract.name || cfg.id,
        entry: cfg.entry,
        dimensions: bundle.contract.dimensions || [],
        itemCount: items.length,
      };
      state.modules.push(modInfo);
      state.moduleById.set(cfg.id, modInfo);
      for (const it of items) {
        state.allItems.push(it);
        state.itemById.set(it.id, it);
      }
    }
  }

  function analyzeCrossStack(pickedIds = state.pickedIds) {
    const warnings = [];
    const items = pickedIds.map((id) => state.itemById.get(id)).filter(Boolean);
    const idSet = new Set(items.map((x) => x.id));

    // 1. Cyber/Acid visual clash with formal executive/legal writing
    const hasCyberVisual = idSet.has('va-style-cyberpunk') || idSet.has('va-palette-cyber-acid');
    const hasFormalWriting =
      idSet.has('ls-style-legal-precise') ||
      idSet.has('ls-style-mckinsey-brief') ||
      idSet.has('ls-style-academic-paper');
    if (hasCyberVisual && hasFormalWriting) {
      warnings.push(
        '跨模块冲突：「赛博霓虹/荧光酸色」高刺激视觉与「法务/咨询简报/学术论文」正式克制文风严重割裂，建议视觉改为典藏纸墨或瑞士国际主义网格。'
      );
    }

    // 2. Calm minimalist aesthetics mixed with high-stimulation Neo-Brutalism / Cyber
    const hasCalm = idSet.has('va-style-japanese-ma') || idSet.has('ui-style-warm-paper');
    const hasHighStim =
      idSet.has('ui-style-neobrutalism') ||
      idSet.has('va-style-cyberpunk') ||
      idSet.has('va-palette-cyber-acid');
    if (hasCalm && hasHighStim) {
      warnings.push(
        '跨模块冲突：「日式留白 / 暖纸阅读」追求低噪音沉浸感，与「新粗野高对比 / 赛博霓虹」视觉张力互斥，建议统一明度与对比度层级。'
      );
    }

    // 3. Dense Pro Workbench UI paired with narrative/spoken storytelling register
    const hasDenseUi = idSet.has('ui-style-dense-pro');
    const hasNarrativeProse =
      idSet.has('ls-style-spoken-script') ||
      idSet.has('ls-style-newyorker-feature') ||
      idSet.has('ls-style-classic-chinese-modern');
    if (hasDenseUi && hasNarrativeProse) {
      warnings.push(
        '跨模块冲突：「高密度专业工作台 UI」要求极短扫描标签与精确状态词，搭配「长篇特稿/散文/口播口语体」会导致界面信息噪音飙升，建议改用「产品界面微文案体」或「坦诚直给」。'
      );
    }

    // 4. Ornate editorial/classical visual showcase paired with engineering ops/IDE tools
    const hasOrnate =
      idSet.has('ui-style-editorial-commerce') ||
      idSet.has('va-style-baroque') ||
      idSet.has('va-style-rococo');
    const hasEngOps =
      idSet.has('dpf-cre-code-ide') ||
      idSet.has('dpf-ana-realtime-ops') ||
      idSet.has('dpf-ana-cost-finops');
    if (hasOrnate && hasEngOps) {
      warnings.push(
        '跨模块冲突：「巴洛克/洛可可/杂志展示风」强调情绪氛围与留白装饰，与「IDE / 实时运维 / FinOps 成本治理」高密度工程工具定位冲突，建议界面切换为「极简工具型 SaaS」或「高密度专业工作台」。'
      );
    }

    // 5. Multiple engine-heavy product forms in one project brief
    const heavyProducts = items.filter(
      (it) => it._moduleId === 'digital-product-forms' && it.facets && it.facets.build_scope === 'engine_heavy'
    );
    if (heavyProducts.length >= 2) {
      warnings.push(
        `跨模块复杂度预警：当前同时选中了 ${heavyProducts.length} 个重引擎产品形态（${heavyProducts.map((x) => x.name).join(' / ')}），首期项目建议只保留 1 个核心重引擎。`
      );
    }

    // 6. Module 08 commercial anti-pattern red flag or LTD + AI compute clash
    const bizAnti = items.filter((it) => it._moduleId === 'business-and-growth' && it.branch === 'anti-patterns');
    if (bizAnti.length > 0) {
      warnings.push(
        `跨模块商业反模式红牌：项目栈中包含了商业排雷反模式（${bizAnti.map((x) => x.name).join(' / ')}），请移除后再生成正式项目 Brief。`
      );
    }
    const hasLtd = idSet.has('biz-prc-lifetime-ltd');
    const hasHeavyAi = items.some((it) => it._moduleId === 'digital-product-forms' && it.dimension === 'ai-agent');
    if (hasLtd && hasHeavyAi) {
      warnings.push(
        '跨模块毛利冲突：为 AI 智能体类高算力产品采用「早鸟买断制（LTD）」极易引发负毛利负债，建议改为「基础订阅 + 额度包混合制」或强制 BYOK。'
      );
    }

    // 7. Module 09 statistical trap red flag & two-sided marketplace spillover clash
    const expTraps = items.filter((it) => it._moduleId === 'experimentation-and-evidence' && it.dimension === 'biases-traps');
    if (expTraps.length > 0) {
      warnings.push(
        `跨模块统计陷阱红牌：项目栈中包含了统计排雷陷阱（${expTraps.map((x) => x.name).join(' / ')}），请移除后再生成正式项目 Brief。`
      );
    }
    const hasMarketplace = idSet.has('biz-mod-two-sided-market') || idSet.has('biz-mod-managed-market');
    if (hasMarketplace && idSet.has('exp-onl-ab-classic')) {
      warnings.push(
        '跨模块串扰冲突：为「双边撮合/托管平台」直接采用按用户分流的「经典随机 A/B 实验」会破坏 SUTVA 独立性假设并产生供需串扰，建议改用「时间切片反转实验（Switchback）」或「地理聚类分流」。'
      );
    }

    // 8. Module 10 spatial anti-pattern red flag & hall exhibition vs solo talking-head clash
    const spaTraps = items.filter((it) => it._moduleId === 'spatial-and-lighting' && it.dimension === 'spatial-antipatterns');
    if (spaTraps.length > 0) {
      warnings.push(
        `跨模块空间反模式红牌：项目栈中包含了空间/布光排雷反模式（${spaTraps.map((x) => x.name).join(' / ')}），请移除后再生成正式项目 Brief。`
      );
    }
    const hasHallFlow = idSet.has('spa-flw-single-loop') || idSet.has('spa-flw-free-island-grid') || idSet.has('spa-flw-popup-queue-serpentine');
    if (hasHallFlow && idSet.has('ls-style-spoken-script')) {
      warnings.push(
        '跨模块场景错配：为单人「极简口播视频稿」搭配大型线下展馆动线布局会产生空间尺度割裂，建议切换为「紧凑单人口播布光棚」或「居中指挥工作台」。'
      );
    }

    // 9. Module 11 architecture anti-pattern red flag & solo micro-SaaS vs microservices mesh clash
    const sysTraps = items.filter((it) => it._moduleId === 'system-and-architecture' && it.dimension === 'architecture-antipatterns');
    if (sysTraps.length > 0) {
      warnings.push(
        `跨模块架构反模式红牌：项目栈中包含了系统架构排雷反模式（${sysTraps.map((x) => x.name).join(' / ')}），请移除后再生成正式项目 Brief。`
      );
    }
    const hasHeavyMesh = idSet.has('sys-top-microservices-mesh') || idSet.has('sys-top-cell-based-arch');
    const hasLeanBiz = idSet.has('biz-mod-productized-service') || idSet.has('biz-mod-media-membership');
    if (hasHeavyMesh && hasLeanBiz) {
      warnings.push(
        '跨模块架构过载冲突：为「产品化服务 / 订阅内容会员」等轻量业务选用「微服务网格/单元化架构」会造成严重运维过载，建议架构层改用「模块化单体」或「无服务器事件函数」。'
      );
    }

    // 10. Module 12 collaboration anti-pattern red flag & enterprise RAPID vs solo business clash
    const colTraps = items.filter((it) => it._moduleId === 'collaboration-and-rituals' && it.dimension === 'collaboration-antipatterns');
    if (colTraps.length > 0) {
      warnings.push(
        `跨模块协作反模式红牌：项目栈中包含了协作排雷反模式（${colTraps.map((x) => x.name).join(' / ')}），请移除后再生成正式项目 Brief。`
      );
    }
    const hasHeavyGov = idSet.has('col-dec-rapids-bain') || idSet.has('col-mtg-quarterly-okr-alignment');
    if (hasHeavyGov && hasLeanBiz) {
      warnings.push(
        '跨模块组织过载冲突：为「产品化服务 / 订阅内容会员」等精益团队套用集团级「RAPID 决策权 / 跨部门季度 OKR 校准」会造成严重流程内耗，建议改用「单双向门分级 + DRI + 创造者无会日」。'
      );
    }

    // 11. Instruction dilution when stack exceeds 10 items
    if (items.length > 10) {
      warnings.push(
        `指令稀释提醒：当前跨模块已选 ${items.length} 条规范，单次喂给 AI 容易触发注意力分散，建议收敛至 5–8 条核心锚点。`
      );
    }

    return warnings;
  }

  function buildCrossMasterBrief(pickedIds = state.pickedIds, projectTitle = state.projectTitle) {
    const items = pickedIds.map((id) => state.itemById.get(id)).filter(Boolean);
    if (items.length === 0) {
      return '// 从左侧挑选任意模块的条目加入项目栈，或点击上方 6 套零冲突跨模块蓝图预设，即可一键合成可直接投喂 AI 的全栈项目总控指令（Master Brief）。';
    }

    const warnings = analyzeCrossStack(pickedIds);
    const titleLine = projectTitle.trim() ? projectTitle.trim() : 'Cross-Gallery Integrated Project';
    const byMod = new Map();
    for (const it of items) {
      if (!byMod.has(it._moduleId)) byMod.set(it._moduleId, []);
      byMod.get(it._moduleId).push(it);
    }

    const lines = [
      '=== CROSS-GALLERY MASTER PROJECT BRIEF ===',
      `Project: ${titleLine}`,
      `Modules Covered: ${byMod.size}/${state.modules.length} | Anchors: ${items.length}`,
      `Anchor IDs: ${items.map((x) => x.id).join(', ')}`,
      '',
    ];

    for (const mod of state.modules) {
      const list = byMod.get(mod.id);
      if (!list || list.length === 0) continue;
      lines.push(`[${mod.name} · ${mod.id}]`);
      for (const it of list) {
        lines.push(`- ${it.name} (${(it.aliases && it.aliases[0]) || it.id}) [${it.id}]`);
        lines.push(`  Prompt: ${it.ai_invocation.prompt}`);
        lines.push(`  Guardrail: ${it.ai_invocation.negative_guardrails}`);
      }
      lines.push('');
    }

    if (warnings.length > 0) {
      lines.push('[CROSS-MODULE CONFLICT NOTES]');
      warnings.forEach((w, idx) => lines.push(`${idx + 1}. ${w}`));
    }

    return lines.join('\n').trim();
  }

  function getFilteredItems() {
    const q = state.search.trim().toLowerCase();
    return state.allItems.filter((it) => {
      if (state.activeModule !== 'all' && it._moduleId !== state.activeModule) return false;
      if (state.activeDim !== 'all' && it.dimension !== state.activeDim) return false;
      if (q) {
        const hay = [
          it.id,
          it.name,
          it._moduleName,
          ...(it.aliases || []),
          ...(it.taxonomy_path || []),
          it.summary || '',
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function togglePick(itemId) {
    const item = state.itemById.get(itemId);
    if (!item) return;
    const idx = state.pickedIds.indexOf(itemId);
    if (idx >= 0) {
      state.pickedIds.splice(idx, 1);
      showToast(`已移除「${item.name}」`);
    } else {
      const sameMod = state.pickedIds.filter((id) => state.itemById.get(id)?._moduleId === item._moduleId);
      if (sameMod.length >= MAX_PER_MODULE) {
        showToast(`「${item._moduleName}」最多同时选 ${MAX_PER_MODULE} 项，请先移除旧项`);
        return;
      }
      state.pickedIds.push(itemId);
      showToast(`已加入项目栈：${item._moduleName} · ${item.name}`);
    }
    persistState();
    renderExplorer();
    renderStackPanel();
  }

  function renderModulePills() {
    const pills = [
      `<button type="button" class="studio-pill ${state.activeModule === 'all' ? 'is-active' : ''}" data-mod="all">全部 (${state.allItems.length})</button>`,
      ...state.modules.map(
        (m) =>
          `<button type="button" class="studio-pill ${state.activeModule === m.id ? 'is-active' : ''}" data-mod="${m.id}">${escapeHtml(m.name)} (${m.itemCount})</button>`
      ),
    ];
    document.getElementById('studio-module-pills').innerHTML = pills.join('');

    const dimRow = document.getElementById('studio-dim-row');
    if (state.activeModule === 'all') {
      dimRow.style.display = 'none';
      return;
    }
    const mod = state.moduleById.get(state.activeModule);
    if (!mod || !mod.dimensions.length) {
      dimRow.style.display = 'none';
      return;
    }
    dimRow.style.display = 'flex';
    const dimPills = [
      `<button type="button" class="studio-pill ${state.activeDim === 'all' ? 'is-active' : ''}" data-dim="all">全部维度</button>`,
      ...mod.dimensions.map(
        (d) =>
          `<button type="button" class="studio-pill ${state.activeDim === d.id ? 'is-active' : ''}" data-dim="${d.id}">${escapeHtml(d.name)}</button>`
      ),
    ];
    document.getElementById('studio-dim-pills').innerHTML = dimPills.join('');
  }

  function renderExplorer() {
    renderModulePills();
    const list = getFilteredItems();
    const shown = list.slice(0, 90);
    document.getElementById('studio-result-meta').innerHTML = `
      命中 <strong>${list.length}</strong> / ${state.allItems.length} 条跨模块实例${list.length > shown.length ? `（当前展示前 ${shown.length} 条，建议按模块或关键词缩小范围）` : ''}
    `;

    const container = document.getElementById('studio-item-list');
    if (shown.length === 0) {
      container.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">没有匹配当前关键词或模块的条目，试试清空筛选。</div>`;
      return;
    }

    const pickedSet = new Set(state.pickedIds);
    container.innerHTML = shown
      .map((it) => {
        const picked = pickedSet.has(it.id);
        return `
          <article class="studio-item-card ${picked ? 'is-picked' : ''}">
            <div class="studio-item-top">
              <span class="studio-mod-tag">${escapeHtml(it._moduleName)}</span>
              <span class="studio-path">${escapeHtml((it.taxonomy_path || []).join(' / '))}</span>
            </div>
            <h3 class="studio-item-title">${escapeHtml(it.name)}</h3>
            <div class="studio-item-alias">${escapeHtml((it.aliases && it.aliases[0]) || it.id)}</div>
            <p class="studio-item-summary">${escapeHtml(it.summary || '')}</p>
            <div class="studio-item-actions">
              <a class="studio-deep-link" href="${it._moduleEntry}#item=${encodeURIComponent(it.id)}" target="_blank" rel="noopener noreferrer">查看实时样本 ↗</a>
              <button type="button" class="card-btn ${picked ? 'is-in-scheme' : 'card-btn-primary'}" data-toggle-pick="${it.id}">
                ${picked ? '已在栈中 ✓' : '+ 加入项目栈'}
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderStackPanel() {
    const count = state.pickedIds.length;
    document.getElementById('studio-copy-top').textContent = `复制总控 Brief (${count})`;

    const titleInput = document.getElementById('studio-project-title');
    if (titleInput && titleInput.value !== state.projectTitle) {
      titleInput.value = state.projectTitle;
    }

    const presetsHtml = Object.entries(STUDIO_PRESETS)
      .map(
        ([key, p]) => `
          <button type="button" class="studio-preset-btn" data-studio-preset="${key}">
            ${escapeHtml(p.label)}
            <span>${escapeHtml(p.desc)}</span>
          </button>
        `
      )
      .join('');
    document.getElementById('studio-presets').innerHTML = presetsHtml;

    const slotsHtml = state.modules
      .map((mod) => {
        const picked = state.pickedIds
          .map((id) => state.itemById.get(id))
          .filter((it) => it && it._moduleId === mod.id);
        return `
          <div class="studio-slot-row ${picked.length ? 'has-items' : ''}">
            <div class="studio-slot-head">
              <span>${escapeHtml(mod.name)}</span>
              <span>${picked.length}/${MAX_PER_MODULE}</span>
            </div>
            ${
              picked.length
                ? `<div class="studio-slot-chips">${picked
                    .map(
                      (it) =>
                        `<button type="button" class="studio-picked-chip" data-toggle-pick="${it.id}">${escapeHtml(it.name)} ×</button>`
                    )
                    .join('')}</div>`
                : `<div class="studio-slot-empty">未选择（按项目需要留空即可）</div>`
            }
          </div>
        `;
      })
      .join('');
    document.getElementById('studio-stack-slots').innerHTML = slotsHtml;

    const warnings = analyzeCrossStack(state.pickedIds);
    const conflictEl = document.getElementById('studio-conflicts');
    if (count < 2) {
      conflictEl.className = 'composer-conflicts is-clean';
      conflictEl.innerHTML = `<strong>跨模块一致性检查：</strong>当前已选 ${count} 项。选择 2 项以上将自动审计视觉、文风、UI 与产品形态之间的跨领域冲突。`;
    } else if (warnings.length === 0) {
      conflictEl.className = 'composer-conflicts is-clean';
      conflictEl.innerHTML = `<strong>跨模块兼容性通过（0 冲突）：</strong>当前 ${count} 项跨领域锚点协调一致，可直接复制总控 Brief 投喂 AI。`;
    } else {
      conflictEl.className = 'composer-conflicts';
      conflictEl.innerHTML = `<strong>检测到 ${warnings.length} 项跨模块冲突提醒：</strong><ul>${warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul>`;
    }

    document.getElementById('studio-brief-preview').textContent = buildCrossMasterBrief(
      state.pickedIds,
      state.projectTitle
    );
  }

  function bindEvents() {
    const searchInput = document.getElementById('studio-search');
    const searchClear = document.getElementById('studio-search-clear');

    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      searchClear.classList.toggle('visible', state.search.length > 0);
      renderExplorer();
    });

    searchClear.addEventListener('click', () => {
      state.search = '';
      searchInput.value = '';
      searchClear.classList.remove('visible');
      renderExplorer();
    });

    document.getElementById('studio-project-title').addEventListener('input', (e) => {
      state.projectTitle = e.target.value;
      persistState();
      document.getElementById('studio-brief-preview').textContent = buildCrossMasterBrief(
        state.pickedIds,
        state.projectTitle
      );
    });

    document.getElementById('studio-reset-filters').addEventListener('click', () => {
      state.activeModule = 'all';
      state.activeDim = 'all';
      state.search = '';
      searchInput.value = '';
      searchClear.classList.remove('visible');
      renderExplorer();
    });

    document.getElementById('studio-clear-stack').addEventListener('click', () => {
      state.pickedIds = [];
      persistState();
      renderExplorer();
      renderStackPanel();
      showToast('已清空跨模块项目栈');
    });

    const copyHandler = () => {
      copyText(buildCrossMasterBrief(state.pickedIds, state.projectTitle), '跨模块 AI Master Brief');
    };
    document.getElementById('studio-copy-top').addEventListener('click', copyHandler);
    document.getElementById('studio-copy-brief').addEventListener('click', copyHandler);

    document.getElementById('studio-export-json').addEventListener('click', () => {
      const items = state.pickedIds.map((id) => state.itemById.get(id)).filter(Boolean);
      downloadJson(
        {
          schema: 'domain-instance-gallery/cross-gallery-brief/v1',
          generated_at: new Date().toISOString(),
          project_title: state.projectTitle.trim() || 'Cross-Gallery Integrated Project',
          anchor_count: items.length,
          anchors: items.map((it) => ({
            module_id: it._moduleId,
            module_name: it._moduleName,
            id: it.id,
            name: it.name,
            prompt: it.ai_invocation.prompt,
            negative_guardrails: it.ai_invocation.negative_guardrails,
            parameters: it.ai_invocation.parameters,
          })),
          warnings: analyzeCrossStack(state.pickedIds),
          master_brief: buildCrossMasterBrief(state.pickedIds, state.projectTitle),
        },
        'cross-gallery-master-brief.json'
      );
    });

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;

      if (btn.dataset.mod) {
        state.activeModule = btn.dataset.mod;
        state.activeDim = 'all';
        renderExplorer();
        return;
      }
      if (btn.dataset.dim) {
        state.activeDim = btn.dataset.dim;
        renderExplorer();
        return;
      }
      if (btn.dataset.togglePick) {
        togglePick(btn.dataset.togglePick);
        return;
      }
      if (btn.dataset.studioPreset) {
        const preset = STUDIO_PRESETS[btn.dataset.studioPreset];
        if (preset) {
          state.pickedIds = preset.ids.filter((id) => state.itemById.has(id));
          state.projectTitle = preset.projectTitle;
          persistState();
          renderExplorer();
          renderStackPanel();
          showToast(`已载入跨模块蓝图「${preset.label}」`);
        }
      }
    });
  }

  hydrateData();
  restoreState();

  window.__STUDIO_APP_API__ = {
    STUDIO_PRESETS,
    analyzeCrossStack,
    buildCrossMasterBrief,
    getState: () => state,
  };

  const badge = document.getElementById('studio-total-badge');
  if (badge) badge.textContent = `全站索引 · ${state.allItems.length} 实例`;

  renderExplorer();
  renderStackPanel();
  bindEvents();
})();

(function () {
  'use strict';

  const SLOT_ORDER = ['style', 'layout', 'navigation', 'component', 'interaction', 'agentic-collab', 'input-media-a11y', 'resilience-edge', 'growth-lifecycle', 'motion-choreography'];

  const UI_PRESETS = {
    'linear-saas': {
      label: '极简效率 SaaS',
      slots: {
        style: 'ui-style-minimal-saas',
        layout: 'ui-layout-sidebar-main',
        navigation: 'ui-nav-command-palette',
        component: 'ui-comp-kanban-board',
        interaction: 'ui-inter-optimistic-ui',
        'agentic-collab': 'ui-agt-background-queue',
        'input-media-a11y': 'ui-inp-mention-autocomplete',
        'resilience-edge': 'ui-edg-undo-history',
        'growth-lifecycle': 'ui-grw-onboarding-checklist',
        'motion-choreography': 'ui-mot-exit-faster',
      },
    },
    'ai-workspace': {
      label: 'AI 对话与工作流',
      slots: {
        style: 'ui-style-dark-ambient',
        layout: 'ui-layout-three-pane',
        navigation: 'ui-nav-collapsible-rail',
        component: 'ui-comp-slide-drawer',
        interaction: 'ui-inter-streaming-response',
        'agentic-collab': 'ui-agt-reasoning-trace',
        'input-media-a11y': 'ui-inp-mention-autocomplete',
        'resilience-edge': 'ui-err-rate-limit',
        'growth-lifecycle': 'ui-bil-usage-meter',
        'motion-choreography': 'ui-mot-tab-indicator',
      },
    },
    'docs-knowledge': {
      label: '技术文档与知识库',
      slots: {
        style: 'ui-style-swiss-editorial',
        layout: 'ui-layout-holy-grail',
        navigation: 'ui-nav-anchor-toc',
        component: 'ui-comp-inline-edit',
        interaction: 'ui-inter-keyboard-shortcuts',
        'agentic-collab': 'ui-col-anchored-comments',
        'input-media-a11y': 'ui-med-focus-skip-a11y',
        'resilience-edge': 'ui-err-404-recovery',
        'growth-lifecycle': 'ui-grw-template-gallery',
        'motion-choreography': 'ui-mot-sticky-progress',
      },
    },
    'editorial-launch': {
      label: '品牌发布与阅读',
      slots: {
        style: 'ui-style-editorial-commerce',
        layout: 'ui-layout-sticky-scrollytelling',
        navigation: 'ui-nav-top-mega-menu',
        component: 'ui-comp-kpi-stat-card',
        interaction: 'ui-inter-progressive-disclosure',
        'agentic-collab': 'ui-col-contextual-paywall',
        'input-media-a11y': 'ui-med-before-after',
        'resilience-edge': 'ui-edg-image-fallback',
        'growth-lifecycle': 'ui-grw-whats-new',
        'motion-choreography': 'ui-mot-scroll-header',
      },
    },
    'pro-console': {
      label: '高密数据管理后台',
      slots: {
        style: 'ui-style-dense-pro',
        layout: 'ui-layout-master-detail',
        navigation: 'ui-nav-filter-chips',
        component: 'ui-comp-data-table',
        interaction: 'ui-inter-toast-undo',
        'agentic-collab': 'ui-col-audit-activity',
        'input-media-a11y': 'ui-inp-filter-builder',
        'resilience-edge': 'ui-edg-stale-data',
        'growth-lifecycle': 'ui-bil-invoice-history',
        'motion-choreography': 'ui-mot-press-tactile',
      },
    },
    'mobile-consumer': {
      label: '移动端消费级应用',
      slots: {
        style: 'ui-style-mobile-native',
        layout: 'ui-layout-centered-reading',
        navigation: 'ui-nav-bottom-tab-bar',
        component: 'ui-comp-bottom-sheet',
        interaction: 'ui-inter-swipe-actions',
        'agentic-collab': 'ui-col-permission-preprompt',
        'input-media-a11y': 'ui-med-pull-to-refresh',
        'resilience-edge': 'ui-edg-image-fallback',
        'growth-lifecycle': 'ui-grw-account-setup',
        'motion-choreography': 'ui-mot-swipe-velocity',
      },
    },
    'dev-cli': {
      label: '开发者极客控制台',
      slots: {
        style: 'ui-style-terminal-mono',
        layout: 'ui-layout-chat-composer',
        navigation: 'ui-nav-command-palette',
        component: 'ui-comp-activity-timeline',
        interaction: 'ui-inter-keyboard-shortcuts',
        'agentic-collab': 'ui-agt-background-queue',
        'input-media-a11y': 'ui-inp-otp-secret',
        'resilience-edge': 'ui-err-500-trace',
        'growth-lifecycle': 'ui-bil-usage-meter',
        'motion-choreography': 'ui-mot-exit-faster',
      },
    },

    'ai-trust-copilot': {
      label: 'AI 可信副驾驶',
      slots: {
        style: 'ui-style-minimal-saas',
        layout: 'ui-layout-split-pane',
        navigation: 'ui-nav-command-palette',
        component: 'ui-comp-ai-prompt-bar',
        interaction: 'ui-inter-ai-citation-trust',
        'agentic-collab': 'ui-agt-approval-card',
        'input-media-a11y': 'ui-inp-mention-autocomplete',
        'resilience-edge': 'ui-err-rate-limit',
        'growth-lifecycle': 'ui-grw-nps-feedback',
        'motion-choreography': 'ui-mot-skeleton-crossfade',
      },
    },
    'enterprise-form-ops': {
      label: '企业表单与运维',
      slots: {
        style: 'ui-style-high-contrast-a11y',
        layout: 'ui-layout-settings-split',
        navigation: 'ui-nav-tree-explorer',
        component: 'ui-comp-date-range-picker',
        interaction: 'ui-inter-offline-sync-banner',
        'agentic-collab': 'ui-col-audit-activity',
        'input-media-a11y': 'ui-med-focus-skip-a11y',
        'resilience-edge': 'ui-err-session-expired',
        'growth-lifecycle': 'ui-bil-payment-methods',
        'motion-choreography': 'ui-mot-accordion-height',
      },
    },
    'agentic-studio': {
      label: 'Agentic 协同画布',
      slots: {
        style: 'ui-style-dark-ambient',
        layout: 'ui-layout-split-pane',
        navigation: 'ui-nav-command-palette',
        component: 'ui-comp-ai-prompt-bar',
        interaction: 'ui-inter-streaming-response',
        'agentic-collab': 'ui-agt-artifact-canvas',
        'input-media-a11y': 'ui-inp-mention-autocomplete',
        'resilience-edge': 'ui-edg-undo-history',
        'growth-lifecycle': 'ui-bil-usage-meter',
        'motion-choreography': 'ui-mot-view-transition',
      },
    },
    'multiplayer-docs': {
      label: '多人协作文档',
      slots: {
        style: 'ui-style-warm-paper',
        layout: 'ui-layout-centered-reading',
        navigation: 'ui-nav-anchor-toc',
        component: 'ui-comp-inline-edit',
        interaction: 'ui-inter-offline-sync-banner',
        'agentic-collab': 'ui-col-anchored-comments',
        'input-media-a11y': 'ui-inp-slash-editor',
        'resilience-edge': 'ui-err-conflict-409',
        'growth-lifecycle': 'ui-grw-invite-team',
        'motion-choreography': 'ui-mot-backdrop-scrim',
      },
    },
    'resilient-enterprise': {
      label: '高韧性企业后台',
      slots: {
        style: 'ui-style-dense-pro',
        layout: 'ui-layout-master-detail',
        navigation: 'ui-nav-tree-explorer',
        component: 'ui-comp-data-table',
        interaction: 'ui-inter-offline-sync-banner',
        'agentic-collab': 'ui-col-audit-activity',
        'input-media-a11y': 'ui-inp-filter-builder',
        'resilience-edge': 'ui-err-partial-failure',
        'growth-lifecycle': 'ui-bil-invoice-history',
        'motion-choreography': 'ui-mot-exit-faster',
      },
    },
    'saas-growth-funnel': {
      label: 'SaaS 商业转化闭环',
      slots: {
        style: 'ui-style-minimal-saas',
        layout: 'ui-layout-pricing-tiers',
        navigation: 'ui-nav-segmented-tabs',
        component: 'ui-comp-kpi-stat-card',
        interaction: 'ui-inter-progressive-disclosure',
        'agentic-collab': 'ui-col-contextual-paywall',
        'input-media-a11y': 'ui-med-focus-skip-a11y',
        'resilience-edge': 'ui-edg-zero-vs-empty',
        'growth-lifecycle': 'ui-bil-checkout-split',
        'motion-choreography': 'ui-mot-success-morph',
      },
    },
    'editorial-motion-showcase': {
      label: '叙事画报动效展示',
      slots: {
        style: 'ui-style-editorial-commerce',
        layout: 'ui-layout-sticky-scrollytelling',
        navigation: 'ui-nav-anchor-toc',
        component: 'ui-comp-kpi-stat-card',
        interaction: 'ui-inter-progressive-disclosure',
        'agentic-collab': 'ui-col-contextual-paywall',
        'input-media-a11y': 'ui-med-before-after',
        'resilience-edge': 'ui-edg-image-fallback',
        'growth-lifecycle': 'ui-bil-billing-cycle',
        'motion-choreography': 'ui-mot-scroll-header',
      },
    },
  };

  const state = {
    contract: null,
    items: [],
    itemById: new Map(),
    manifestByRef: new Map(),
    dimension: null,
    branch: null,
    search: '',
    facets: {},
    darkPreview: false,
    showSpecs: false,
    detailShowSpecs: true,
    compareIds: [],
    recipe: {
      style: null,
      layout: null,
      navigation: null,
      component: null,
      interaction: null,
      'agentic-collab': null,
      'input-media-a11y': null,
      'resilience-edge': null,
      'growth-lifecycle': null,
      'motion-choreography': null,
    },
    activeDetailId: null,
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

  async function loadData() {
    if (location.protocol !== 'file:') {
      try {
        const [cRes, iRes, mRes] = await Promise.all([
          fetch('../galleries/ui-and-interaction/contract.json', { cache: 'no-store' }),
          fetch('../galleries/ui-and-interaction/items.json', { cache: 'no-store' }),
          fetch('../galleries/ui-and-interaction/assets-manifest.json', { cache: 'no-store' }),
        ]);
        if (cRes.ok && iRes.ok && mRes.ok) {
          return {
            contract: await cRes.json(),
            items: await iRes.json(),
            manifest: await mRes.json(),
          };
        }
      } catch (_) {}
    }
    if (window.__UI_GALLERY_DATA__) {
      return window.__UI_GALLERY_DATA__;
    }
    throw new Error('无法加载界面与交互图鉴数据');
  }

  function applyPreviewSettings() {
    document.body.classList.toggle('ui-dark-preview', state.darkPreview);
    document.querySelectorAll('[data-preview-theme]').forEach((btn) => {
      const active = (btn.dataset.previewTheme === 'dark') === state.darkPreview;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.querySelectorAll('[data-specs-overlay]').forEach((btn) => {
      const active = (btn.dataset.specsOverlay === 'on') === state.showSpecs;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function matchesSearchAndFacets(item) {
    const q = state.search.trim().toLowerCase();
    if (q) {
      const hay = [
        item.id,
        item.name,
        ...(item.aliases || []),
        item.summary,
        ...(item.distinguishing_features || []),
        ...(item.production_use_cases || []),
        item.ai_invocation?.prompt || '',
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    for (const [k, v] of Object.entries(state.facets)) {
      if (v && item.facets[k] !== v) return false;
    }
    return true;
  }

  function getFilteredItems() {
    return state.items.filter((item) => {
      if (!matchesSearchAndFacets(item)) return false;
      if (state.dimension && item.dimension !== state.dimension) return false;
      if (state.branch && item.branch !== state.branch) return false;
      return true;
    });
  }

  function renderNavTree() {
    const baseMatches = state.items.filter(matchesSearchAndFacets);
    const allActive = !state.dimension && !state.branch;
    let html = `
      <button type="button" class="nav-item-btn ${allActive ? 'is-active' : ''}" data-nav-dim="" data-nav-branch=""${allActive ? ' aria-current="true"' : ''}>
        <span>全部十大界面本体</span>
        <span class="nav-count">${baseMatches.length}/${state.items.length}</span>
      </button>
    `;

    for (const dim of state.contract.dimensions) {
      const dimMatches = baseMatches.filter((x) => x.dimension === dim.id);
      const dimTotal = state.items.filter((x) => x.dimension === dim.id).length;
      const isDimActive = state.dimension === dim.id && !state.branch;
      const num = String(dim.order || '').padStart(2, '0');
      html += `
        <button type="button" class="nav-item-btn ${isDimActive ? 'is-active' : ''} ${dimMatches.length === 0 ? 'is-dimmed' : ''}" data-nav-dim="${dim.id}" data-nav-branch=""${isDimActive ? ' aria-current="true"' : ''}>
          <span>${num}. ${escapeHtml(dim.name)}</span>
          <span class="nav-count">${dimMatches.length}/${dimTotal}</span>
        </button>
        <div class="nav-branches">
          ${dim.branches
            .map((b) => {
              const bMatches = dimMatches.filter((x) => x.branch === b.id).length;
              const isBActive = state.dimension === dim.id && state.branch === b.id;
              return `
                <button type="button" class="nav-branch-btn ${isBActive ? 'is-active' : ''} ${bMatches === 0 ? 'is-dimmed' : ''}" data-nav-dim="${dim.id}" data-nav-branch="${b.id}"${isBActive ? ' aria-current="true"' : ''}>
                  <span>${escapeHtml(b.name)}</span>
                  <span class="nav-count">${bMatches}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    }
    document.getElementById('nav-tree').innerHTML = html;
  }

  function renderFacetFilters() {
    const facetsSpec = state.contract.facets;
    let html = '';
    for (const [fkey, fdef] of Object.entries(facetsSpec)) {
      const pills = Object.entries(fdef.values)
        .map(([val, label]) => {
          const active = state.facets[fkey] === val;
          return `<button type="button" class="facet-pill ${active ? 'is-active' : ''}" data-facet-key="${fkey}" data-facet-val="${val}" aria-pressed="${active ? 'true' : 'false'}">${escapeHtml(label)}</button>`;
        })
        .join('');
      html += `
        <div class="facet-group">
          <div class="facet-label">${escapeHtml(fdef.label)}</div>
          <div class="facet-pills">${pills}</div>
        </div>
      `;
    }
    document.getElementById('facet-filters').innerHTML = html;
  }

  function renderActiveChips(filteredCount) {
    const dimObj = state.contract.dimensions.find((d) => d.id === state.dimension);
    const branchObj = dimObj?.branches.find((b) => b.id === state.branch);
    const scopeLabel = branchObj
      ? `${dimObj.name} / ${branchObj.name}`
      : dimObj
      ? dimObj.name
      : '全部十大界面与交互本体';

    document.getElementById('result-meta').innerHTML = `
      当前视图：<strong>${escapeHtml(scopeLabel)}</strong> · 显示 <strong>${filteredCount}</strong> / ${state.items.length} 条实时微交互样本
    `;

    const chips = [];
    if (state.dimension) {
      chips.push(`<button type="button" class="active-chip" data-clear-dim="1">${escapeHtml(scopeLabel)} ×</button>`);
    }
    if (state.search.trim()) {
      chips.push(`<button type="button" class="active-chip" data-clear-search="1">搜索: ${escapeHtml(state.search.trim())} ×</button>`);
    }
    for (const [k, v] of Object.entries(state.facets)) {
      if (!v) continue;
      const fdef = state.contract.facets[k];
      chips.push(`<button type="button" class="active-chip" data-clear-facet="${k}">${escapeHtml(fdef.label)}: ${escapeHtml(fdef.values[v])} ×</button>`);
    }
    if (chips.length > 0) {
      chips.push(`<button type="button" class="sidebar-reset" data-clear-all="1">清空全部筛选</button>`);
    }
    document.getElementById('active-chips').innerHTML = chips.join('');
  }

  function renderGrid() {
    const items = getFilteredItems();
    renderNavTree();
    renderActiveChips(items.length);
    applyPreviewSettings();

    const grid = document.getElementById('item-grid');
    grid.classList.toggle('show-ui-specs', state.showSpecs);

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 10px;font-weight:700;color:var(--ink);">没有同时满足当前条件的界面或交互实例</p>
          <p style="margin:0 0 14px;font-size:13px;">可以放宽切面筛选或清空关键词，重新浏览全部 ${state.items.length} 条实时微交互样本。</p>
          <button type="button" class="btn-primary" data-clear-all="1">重置所有筛选</button>
        </div>
      `;
      return;
    }

    const entityLabels = state.contract.entity_types;
    const facetDefs = state.contract.facets;

    grid.innerHTML = items
      .map((item) => {
        const inCompare = state.compareIds.includes(item.id);
        const inRecipe = state.recipe[item.dimension] === item.id;
        const facetTags = ['density', 'platform', 'scenario_fit']
          .map((k) => `<span class="mini-facet">${escapeHtml(facetDefs[k].values[item.facets[k]])}</span>`)
          .join('');

        return `
          <article class="item-card" data-item-id="${item.id}">
            <div class="item-card-stage ui-stage-override" role="button" tabindex="0" aria-label="查看「${escapeHtml(item.name)}」详情与实时样本" data-open-detail="${item.id}">
              ${window.UISpecimens.render(item.asset_ref)}
            </div>
            <div class="item-card-body">
              <div class="item-card-meta">
                <span class="badge badge-entity">${escapeHtml(entityLabels[item.entity_type])}</span>
                <span class="item-card-path">${escapeHtml(item.taxonomy_path[1] || '')}</span>
              </div>
              <h2 class="item-card-title" data-open-detail="${item.id}">${escapeHtml(item.name)}</h2>
              <div class="item-card-alias">${escapeHtml(item.aliases[0] || item.id)}</div>
              <p class="item-card-summary">${escapeHtml(item.summary)}</p>
              <div class="item-card-facets">${facetTags}</div>
              <div class="item-card-actions">
                <button type="button" class="card-btn card-btn-primary" data-open-detail="${item.id}">详情与调用</button>
                <button type="button" class="card-btn ${inCompare ? 'is-selected' : ''}" data-toggle-compare="${item.id}" aria-pressed="${inCompare ? 'true' : 'false'}">
                  ${inCompare ? '对比中 ✓' : '+ 对比'}
                </button>
                <button type="button" class="card-btn card-btn-scheme ${inRecipe ? 'is-in-scheme' : ''}" data-toggle-recipe="${item.id}" aria-pressed="${inRecipe ? 'true' : 'false'}" title="加入十维界面系统配方">
                  ${inRecipe ? '配方中 ✓' : '+ 配方'}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  const modalTriggers = new WeakMap();

  function getOpenModal() {
    const openModals = document.querySelectorAll('.modal-backdrop.open');
    return openModals[openModals.length - 1];
  }

  function setModalState(backdropId, modalId, isOpen) {
    const backdrop = document.getElementById(backdropId);
    if (!backdrop) return;
    if (isOpen) {
      if (!backdrop.classList.contains('open')) {
        modalTriggers.set(backdrop, document.activeElement);
      }
      backdrop.classList.add('open');
      backdrop.setAttribute('aria-hidden', 'false');
      document.querySelector(`#${modalId} .detail-close`)?.focus();
    } else if (backdrop.classList.contains('open')) {
      backdrop.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
      modalTriggers.get(backdrop)?.focus();
      modalTriggers.delete(backdrop);
    }
  }

  /* ==================== Detail Modal ==================== */
  function openDetail(itemId, updateHash = true) {
    const item = state.itemById.get(itemId);
    if (!item) return;
    state.activeDetailId = itemId;
    if (updateHash) history.replaceState(null, '', `#item=${encodeURIComponent(itemId)}`);
    renderDetailModal(item);
    setModalState('detail-backdrop', 'detail-modal', true);
  }

  function closeDetail() {
    state.activeDetailId = null;
    setModalState('detail-backdrop', 'detail-modal', false);
    if (location.hash.startsWith('#item=')) {
      history.replaceState(null, '', location.pathname + location.search);
    }
  }

  function renderDetailModal(item) {
    const manifest = state.manifestByRef.get(item.asset_ref);
    const facetDefs = state.contract.facets;
    const entityLabel = state.contract.entity_types[item.entity_type];
    const inCompare = state.compareIds.includes(item.id);
    const inRecipe = state.recipe[item.dimension] === item.id;

    const facetsHtml = Object.entries(item.facets)
      .map(([k, v]) => `<span class="mini-facet"><strong>${escapeHtml(facetDefs[k].label)}</strong>: ${escapeHtml(facetDefs[k].values[v])}</span>`)
      .join('');

    const paramsRows = Object.entries(item.ai_invocation.parameters || {})
      .map(([k, v]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`)
      .join('');

    const contrastsHtml = (item.relations.contrasts_with || [])
      .map((c) => {
        const target = state.itemById.get(c.target_id);
        if (!target) return '';
        return `
          <div class="relation-card">
            <div class="relation-card-top">
              <span class="relation-target-name">⇄ ${escapeHtml(target.name)} <span style="font-weight:400;font-size:12px;color:var(--ink-muted);">(${escapeHtml(target.aliases[0] || '')})</span></span>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn-outline" style="padding:3px 8px;font-size:11.5px;" data-quick-compare="${item.id},${target.id}">并列对比</button>
                <button type="button" class="btn-outline" style="padding:3px 8px;font-size:11.5px;" data-open-detail="${target.id}">跳到该条目 →</button>
              </div>
            </div>
            <div class="relation-reason">易混原因：${escapeHtml(c.reason)}</div>
            <div class="relation-focus"><strong>辨别焦点：</strong>${escapeHtml(c.focus)}</div>
          </div>
        `;
      })
      .join('');

    const pairsHtml = (item.relations.pairs_with || [])
      .map((id) => {
        const t = state.itemById.get(id);
        return t
          ? `<button type="button" class="relation-pill" data-open-detail="${t.id}">${escapeHtml(state.contract.entity_types[t.entity_type])} · ${escapeHtml(t.name)}</button>`
          : '';
      })
      .join('');

    document.getElementById('detail-modal').innerHTML = `
      <div class="detail-header">
        <div>
          <div class="detail-title-row">
            <span class="badge badge-entity">${escapeHtml(entityLabel)}</span>
            <h2 class="detail-title">${escapeHtml(item.name)}</h2>
            <button type="button" class="detail-id-btn" data-copy-id="${item.id}" title="点击复制稳定 ID">${escapeHtml(item.id)} ⧉</button>
          </div>
          <div style="font-size:12.5px;color:var(--ink-muted);margin-top:4px;">
            ${escapeHtml(item.taxonomy_path.join(' / '))} · 别名：${escapeHtml((item.aliases || []).join(' / '))}
          </div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <button type="button" class="btn-outline" data-toggle-recipe="${item.id}">
            ${inRecipe ? '已在系统配方 ✓' : '+ 加入系统配方'}
          </button>
          <button type="button" class="btn-outline" data-toggle-compare="${item.id}">
            ${inCompare ? '已加入对比 ✓' : '+ 加入对比'}
          </button>
          <button type="button" class="detail-close" id="close-detail-btn" aria-label="关闭">×</button>
        </div>
      </div>

      <div class="detail-body">
        <div>
          <div class="detail-stage-card">
            <div id="detail-stage-frame" class="detail-stage-frame ui-detail-frame ${state.detailShowSpecs ? 'show-ui-specs' : ''}">
              ${window.UISpecimens.render(item.asset_ref)}
            </div>
            <div class="detail-stage-toolbar">
              <span>${escapeHtml(manifest?.focus_note || '原生 HTML/CSS 实时微交互样本')}</span>
              <button type="button" class="btn-outline" id="toggle-detail-specs" style="padding:4px 9px;font-size:11.5px;">
                ${state.detailShowSpecs ? '隐藏交互热区标注' : '显示交互热区标注'}
              </button>
            </div>
          </div>

          <div class="detail-section">
            <h3>核心可辨识特征</h3>
            <p style="margin:0 0 10px;font-size:13.5px;color:var(--ink-secondary);">${escapeHtml(item.summary)}</p>
            <ul class="feature-list">
              ${item.distinguishing_features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>
            <div class="item-card-facets" style="margin-top:12px;">${facetsHtml}</div>
          </div>

          <div class="detail-section">
            <h3>典型产品与前端落地场景</h3>
            <ul class="feature-list">
              ${item.production_use_cases.map((u) => `<li>${escapeHtml(u)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div>
          <div class="detail-section invocation-panel">
            <h3>
              <span>生产级 AI 前端/UI 调用面板</span>
              <button type="button" class="btn-accent" style="padding:5px 11px;font-size:12px;" data-copy-prompt="${item.id}">一键复制调用提示词</button>
            </h3>
            <div class="prompt-box">${escapeHtml(item.ai_invocation.prompt)}</div>
            <div class="guardrail-box">
              <strong>防跑偏约束：</strong>${escapeHtml(item.ai_invocation.negative_guardrails)}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">核心设计 Token 与交互参数</span>
              <button type="button" class="btn-outline" style="padding:3px 8px;font-size:11px;" data-copy-params="${item.id}">复制参数 JSON</button>
            </div>
            <table class="param-table"><tbody>${paramsRows}</tbody></table>
          </div>

          <div class="detail-section">
            <h3>双向易混项对照（${(item.relations.contrasts_with || []).length}）</h3>
            ${contrastsHtml}
          </div>

          ${
            pairsHtml
              ? `<div class="detail-section"><h3>推荐配套跨维度组合</h3><div class="relation-pills">${pairsHtml}</div></div>`
              : ''
          }
        </div>
      </div>
    `;
  }

  /* ==================== Comparison ==================== */
  function toggleCompare(itemId) {
    const idx = state.compareIds.indexOf(itemId);
    if (idx >= 0) {
      state.compareIds.splice(idx, 1);
    } else {
      if (state.compareIds.length >= 4) {
        showToast('最多同时并列对比 4 个界面或交互模式');
        return;
      }
      state.compareIds.push(itemId);
    }
    renderCompareDock();
    renderGrid();
    if (state.activeDetailId) {
      const it = state.itemById.get(state.activeDetailId);
      if (it) renderDetailModal(it);
    }
  }

  function renderCompareDock() {
    const dock = document.getElementById('compare-dock');
    document.getElementById('open-compare-top').textContent = `并列对比 (${state.compareIds.length})`;
    if (state.compareIds.length === 0) {
      dock.classList.remove('visible');
      return;
    }
    dock.classList.add('visible');
    document.getElementById('compare-dock-chips').innerHTML = state.compareIds
      .map((id) => {
        const it = state.itemById.get(id);
        return it ? `<button type="button" class="dock-chip" data-toggle-compare="${id}">${escapeHtml(it.name)} ×</button>` : '';
      })
      .join('');
  }

  function openCompareModal() {
    if (state.compareIds.length < 2) {
      showToast('请至少选择 2 个实例进行并列对比');
      return;
    }
    const items = state.compareIds.map((id) => state.itemById.get(id)).filter(Boolean);
    const facetDefs = state.contract.facets;

    const curatedNotes = [];
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i];
        const b = items[j];
        const match = (a.relations.contrasts_with || []).find((c) => c.target_id === b.id);
        if (match) {
          curatedNotes.push(`<div><strong>${escapeHtml(a.name)} ⇄ ${escapeHtml(b.name)}：</strong>${escapeHtml(match.focus)}</div>`);
        }
      }
    }

    const diffFacets = new Set();
    for (const fkey of Object.keys(facetDefs)) {
      if (new Set(items.map((it) => it.facets[fkey])).size > 1) diffFacets.add(fkey);
    }

    const colsHtml = items
      .map((item) => {
        const facets = Object.entries(item.facets)
          .map(([k, v]) => `<span class="mini-facet ${diffFacets.has(k) ? 'compare-facet-diff' : ''}">${escapeHtml(facetDefs[k].label)}: ${escapeHtml(facetDefs[k].values[v])}</span>`)
          .join('');
        const params = Object.entries(item.ai_invocation.parameters || {})
          .map(([k, v]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`)
          .join('');
        return `
          <div class="compare-col">
            <div class="compare-col-stage ui-compare-stage show-ui-specs">${window.UISpecimens.render(item.asset_ref)}</div>
            <div class="compare-col-body">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <strong>${escapeHtml(item.name)}</strong>
                <button type="button" class="btn-outline" style="padding:2px 7px;font-size:11px;" data-copy-prompt="${item.id}">复制 Prompt</button>
              </div>
              <div style="font-size:11.5px;color:var(--ink-muted);font-family:var(--font-mono);">${escapeHtml(item.id)}</div>
              <div class="item-card-facets">${facets}</div>
              <ul class="feature-list" style="font-size:12px;">
                ${item.distinguishing_features.slice(0, 3).map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
              </ul>
              <table class="param-table"><tbody>${params}</tbody></table>
            </div>
          </div>
        `;
      })
      .join('');

    document.getElementById('compare-modal').innerHTML = `
      <div class="detail-header">
        <div>
          <h2 class="detail-title" style="font-size:20px;">实时并列对比（${items.length} 项 · 黄色切面为差异项）</h2>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">自动开启交互热区与规格标注层，支持全局浅色/暗色预览同步切换</div>
        </div>
        <button type="button" class="detail-close" id="close-compare-btn" aria-label="关闭">×</button>
      </div>
      ${curatedNotes.length > 0 ? `<div class="compare-curated-note">${curatedNotes.join('')}</div>` : ''}
      <div class="compare-grid">${colsHtml}</div>
    `;
    setModalState('compare-backdrop', 'compare-modal', true);
  }

  function closeCompareModal() {
    setModalState('compare-backdrop', 'compare-modal', false);
  }

  /* ==================== 10-Slot UI System Recipe Composer ==================== */
  function countFilledSlots(recipeObj = state.recipe) {
    return SLOT_ORDER.filter((k) => Boolean(recipeObj[k])).length;
  }

  function updateRecipeButton() {
    const btn = document.getElementById('open-recipe-top');
    if (btn) btn.textContent = `十维界面配方 (${countFilledSlots()}/10)`;
  }

  function toggleRecipeSlot(itemId) {
    const item = state.itemById.get(itemId);
    if (!item) return;
    const dim = item.dimension;
    if (state.recipe[dim] === itemId) {
      state.recipe[dim] = null;
      showToast(`已从界面配方移除「${item.name}」`);
    } else {
      state.recipe[dim] = itemId;
      showToast(`已将「${item.name}」设为【${state.contract.entity_types[item.entity_type]}】槽位`);
    }
    updateRecipeButton();
    renderGrid();
    if (state.activeDetailId) {
      const it = state.itemById.get(state.activeDetailId);
      if (it) renderDetailModal(it);
    }
    if (document.getElementById('recipe-backdrop')?.classList.contains('open')) {
      renderRecipeModal();
    }
  }

  function analyzeRecipe(recipeObj = state.recipe) {
    const warnings = [];
    const { style, layout, navigation, component, interaction } = recipeObj;
    const agenticCollab = recipeObj['agentic-collab'];
    const inputMedia = recipeObj['input-media-a11y'];
    const desktopHeavyLayouts = new Set([
      'ui-layout-three-pane',
      'ui-layout-canvas-inspector',
      'ui-layout-master-detail',
      'ui-layout-holy-grail',
    ]);

    if (
      (navigation === 'ui-nav-bottom-tab-bar' || navigation === 'ui-nav-mobile-drawer' || component === 'ui-comp-bottom-sheet' || interaction === 'ui-inter-swipe-actions') &&
      desktopHeavyLayouts.has(layout)
    ) {
      warnings.push('移动端导航/抽屉/左滑手势与桌面多栏工作台布局存在平台适配冲突，建议移动端改用居中阅读流或响应式对话流，或桌面端改用侧栏/右侧抽屉。');
    }

    if (style === 'ui-style-dense-pro' && (layout === 'ui-layout-centered-reading' || layout === 'ui-layout-sticky-scrollytelling' || layout === 'ui-layout-hero-funnel')) {
      warnings.push('「高密专业工具风」面向紧凑数据操作，与宽留白的「居中阅读流/滚动画报/转化落地页」节奏冲突，建议改用主从分栏或三栏工作台。');
    }

    if (style === 'ui-style-terminal-mono' && (layout === 'ui-layout-hero-funnel' || layout === 'ui-layout-sticky-scrollytelling')) {
      warnings.push('「终端等宽极客风」偏冷峻开发者控制台，用于大众向「转化落地页/画报叙事」容易拉高认知门槛，建议面向大众品牌改用编辑画报或便当盒风。');
    }

    if (style === 'ui-style-editorial-commerce' && (component === 'ui-comp-data-table' || component === 'ui-comp-kanban-board')) {
      warnings.push('「编辑画报电商风」强调大幅留白与衬线气质，塞入「高密数据表格/看板」会割裂视觉调性，建议改用极简效率 SaaS 或高密专业工具风。');
    }

    if (style === 'ui-style-warm-paper' && component === 'ui-comp-data-table') {
      warnings.push('「暖纸沉浸阅读风」专为长文阅读与轻量笔记优化，与高密「企业级数据表格」存在密度冲突，建议改用行内编辑或卡片视图。');
    }

    if ((navigation === 'ui-nav-bottom-tab-bar' || navigation === 'ui-nav-mobile-drawer' || style === 'ui-style-mobile-native') && interaction === 'ui-inter-hover-micro-reveal') {
      warnings.push('移动端界面以触控屏为主，无鼠标悬停（Hover）状态，「悬停显隐次级操作」在触屏上不可达，建议改用「移动端左滑操作」或显性动作按钮。');
    }

    if (style === 'ui-style-neobrutalism' && layout === 'ui-layout-canvas-inspector') {
      warnings.push('「新粗野主义」的粗黑描边与强硬阴影在「画布+右侧属性检查器」的精细创作工具中容易造成视觉噪声，建议改用极简效率风或暗色微光风。');
    }

    if (
      layout === 'ui-layout-mobile-app-shell' &&
      (navigation === 'ui-nav-tree-explorer' || component === 'ui-comp-bulk-action-bar' || component === 'ui-comp-date-range-picker')
    ) {
      warnings.push('「移动端安全区应用壳层」面向单手窄屏操作，塞入桌面重型「树形目录 / 悬浮批量操作栏 / 双月历日期选择器」会导致触控拥挤，建议移动端改用底部抽屉筛选或单月列表选择。');
    }

    if (
      layout === 'ui-layout-pricing-tiers' &&
      (style === 'ui-style-dense-pro' || style === 'ui-style-terminal-mono' || component === 'ui-comp-data-table')
    ) {
      warnings.push('「多档对比定价页」旨在用清晰留白与单一视觉锚点促成转化，搭配「高密专业后台风 / 终端极客风 / 高密数据表」会削弱价格层级可读性，建议改用极简 SaaS 或品牌发布画报风。');
    }

    if (
      layout === 'ui-layout-mobile-app-shell' &&
      (agenticCollab === 'ui-agt-artifact-canvas' || agenticCollab === 'ui-col-diff-merge' || inputMedia === 'ui-inp-filter-builder')
    ) {
      warnings.push('「移动端安全区应用壳层」横向宽度受限，直接塞入桌面双栏产物画布 / 双栏 Diff / 多条件筛选构建器会严重拥挤，建议移动端折叠为顶部双标签或底部抽屉筛选。');
    }

    if (
      (inputMedia === 'ui-med-pull-to-refresh' || inputMedia === 'ui-med-longpress-peek') &&
      desktopHeavyLayouts.has(layout)
    ) {
      warnings.push('「下拉刷新 / 长按预览」属于移动端原生触控手势，与桌面多栏工作台交互习惯冲突，桌面端建议改用显式刷新按钮与右键/悬停菜单。');
    }

    if (
      inputMedia === 'ui-med-reduced-motion' &&
      layout === 'ui-layout-sticky-scrollytelling'
    ) {
      warnings.push('「动态减弱偏好适配」与强依赖视差位移的「滚动画报叙事」存在动效张力，请确保在 prefers-reduced-motion 下降级为静态分节淡入排版。');
    }

    const resilienceEdge = recipeObj['resilience-edge'];
    const growthLifecycle = recipeObj['growth-lifecycle'];

    if (
      layout === 'ui-layout-mobile-app-shell' &&
      (resilienceEdge === 'ui-err-partial-failure' || growthLifecycle === 'ui-bil-plan-matrix' || growthLifecycle === 'ui-grw-import-mapper')
    ) {
      warnings.push('「移动端安全区应用壳层」横向宽度受限，直接放置「批量部分失败面板 / 吸顶功能对比矩阵 / CSV 列映射向导」会造成拥挤，建议移动端转为分步抽屉或单档切换视图。');
    }

    if (
      style === 'ui-style-dense-pro' &&
      (growthLifecycle === 'ui-bil-referral-modal' || growthLifecycle === 'ui-grw-account-setup')
    ) {
      warnings.push('「高密专业工具风」面向紧凑数据监控，与需要舒朗留白和清晰情感锚点的「推荐有礼 / 角色偏好引导」存在调性张力，建议引导转化流改用极简效率 SaaS 风。');
    }

    if (
      style === 'ui-style-neobrutalism' &&
      (growthLifecycle === 'ui-bil-checkout-split' || resilienceEdge === 'ui-err-session-expired')
    ) {
      warnings.push('「新粗野主义」强对比粗黑边框在「订阅结算收银台 / 会话过期重登」等需高安全信任感的事务页可能引发焦虑，建议收银与鉴权态收敛为克制中性边框。');
    }

    const motionChoreo = recipeObj['motion-choreography'];
    if (
      inputMedia === 'ui-med-reduced-motion' &&
      (motionChoreo === 'ui-mot-shared-element' || motionChoreo === 'ui-mot-stagger-list' || motionChoreo === 'ui-mot-swipe-velocity')
    ) {
      warnings.push('「动态减弱偏好适配」与强位移类的「共享元素形变 / 列表交错 / 惯性滑动」存在动效张力，请确保在 prefers-reduced-motion 下自动降级为轻淡变或瞬切。');
    }
    if (
      style === 'ui-style-dense-pro' &&
      (motionChoreo === 'ui-mot-stagger-list' || motionChoreo === 'ui-mot-shared-element')
    ) {
      warnings.push('「高密专业工具风」追求高频操作的即时零延迟反馈，叠加「交错入场 / 跨页形变」易拖慢操作节奏，建议改用「进慢出快」或「按压微缩」。');
    }

    return warnings;
  }

  function buildMasterPrompt(recipeObj = state.recipe) {
    const filled = SLOT_ORDER.map((k) => ({ dim: k, item: recipeObj[k] ? state.itemById.get(recipeObj[k]) : null })).filter((x) => x.item);
    if (filled.length === 0) {
      return '// 请在左侧卡片点击「+ 配方」或选用顶部 14 套界面系统预设，系统将自动合成可直接投喂 AI 前端/设计生成器的十维总控规范指令。';
    }

    const warnings = analyzeRecipe(recipeObj);
    const lines = [
      '=== 10-DIMENSION UI & INTERACTION SYSTEM RECIPE ===',
      `Slots Filled: ${filled.length}/10`,
      `Recipe IDs: ${filled.map((x) => `${x.dim}=${x.item.id}`).join(' | ')}`,
      '',
      '[SPECIFICATION BY DIMENSION]',
    ];

    for (const { dim, item } of filled) {
      const dimLabel = state.contract.dimensions.find((d) => d.id === dim)?.name || dim;
      lines.push(`- ${dimLabel} — ${item.name} (${item.aliases[0] || item.id}):`);
      lines.push(`  Prompt: ${item.ai_invocation.prompt}`);
      lines.push(`  Guardrail: ${item.ai_invocation.negative_guardrails}`);
      const paramEntries = Object.entries(item.ai_invocation.parameters || {});
      if (paramEntries.length > 0) {
        lines.push(`  Params: ${paramEntries.map(([k, v]) => `${k}=${v}`).join('; ')}`);
      }
    }

    if (warnings.length > 0) {
      lines.push('');
      lines.push('[COMPATIBILITY NOTES]');
      warnings.forEach((w, i) => lines.push(`${i + 1}. ${w}`));
    }

    return lines.join('\n');
  }

  function renderRecipeModal() {
    const warnings = analyzeRecipe(state.recipe);
    const masterPrompt = buildMasterPrompt(state.recipe);
    const filledCount = countFilledSlots();

    const slotsHtml = SLOT_ORDER.map((dimId) => {
      const dimDef = state.contract.dimensions.find((d) => d.id === dimId);
      const itemId = state.recipe[dimId];
      const item = itemId ? state.itemById.get(itemId) : null;
      return `
        <div class="ui-slot-card ${item ? 'is-filled' : ''}">
          <div class="ui-slot-top">
            <span class="ui-slot-dim">${String(dimDef.order).padStart(2, '0')}. ${escapeHtml(dimDef.name)}</span>
            ${
              item
                ? `<div style="display:flex;gap:6px;">
                    <button type="button" class="flow-mini-btn" data-open-detail="${item.id}">查看</button>
                    <button type="button" class="flow-mini-btn" data-clear-slot="${dimId}">移除</button>
                  </div>`
                : `<button type="button" class="flow-mini-btn" data-jump-dim="${dimId}">去挑选 →</button>`
            }
          </div>
          ${
            item
              ? `<div class="ui-slot-name">${escapeHtml(item.name)}</div>
                 <div class="ui-slot-meta">${escapeHtml(item.id)} · ${escapeHtml(item.aliases[0] || '')}</div>`
              : `<div class="ui-slot-empty">未选择该维度槽位（留空则由 AI 自由决定）</div>`
          }
        </div>
      `;
    }).join('');

    const presetBtns = Object.entries(UI_PRESETS)
      .map(([key, p]) => `<button type="button" class="btn-outline" style="padding:4px 9px;font-size:11.5px;" data-ui-preset="${key}">${escapeHtml(p.label)}</button>`)
      .join('');

    const conflictHtml =
      filledCount < 2
        ? `<div class="composer-conflicts is-clean"><strong>兼容性检查：</strong>当前已选 ${filledCount}/10 个维度。选择 2 个以上维度将自动检测平台端型、信息密度、风格调性与交互模态的冲突。</div>`
        : warnings.length === 0
        ? `<div class="composer-conflicts is-clean"><strong>兼容性检查通过（0 冲突）：</strong>当前 ${filledCount}/10 维度搭配协调，可直接复制总控前端/UI 规范 Prompt 投入生产。</div>`
        : `<div class="composer-conflicts"><strong>检测到 ${warnings.length} 项搭配冲突提醒：</strong><ul>${warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul></div>`;

    document.getElementById('recipe-modal').innerHTML = `
      <div class="detail-header">
        <div>
          <h2 class="detail-title" style="font-size:20px;">十维界面系统配方组合器（${filledCount}/10）</h2>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">正交组合 10 大界面与交互本体（视觉 × 骨架 × 导航 × 组件 × 反馈 × 协同智能 × 输入与媒体 × 韧性与边界 × 增长与计费 × 动效与编排），自动排查端型与密度冲突</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" class="btn-outline" id="recipe-clear-all">清空配方</button>
          <button type="button" class="detail-close" id="close-recipe-btn" aria-label="关闭">×</button>
        </div>
      </div>
      <div style="padding:10px 20px 0;display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">快捷界面预设：</span>
        ${presetBtns}
      </div>
      <div class="composer-body">
        <div class="ui-slot-grid">${slotsHtml}</div>
        <div>
          ${conflictHtml}
          <div class="detail-section invocation-panel" style="margin-top:0;">
            <h3>
              <span>十维总控 AI 前端/UI 规范指令</span>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn-outline" id="recipe-export-json" style="padding:4px 9px;font-size:11.5px;">导出 JSON</button>
                <button type="button" class="btn-accent" id="recipe-copy-master" style="padding:4px 10px;font-size:11.5px;">一键复制</button>
              </div>
            </h3>
            <div class="prompt-box" style="max-height:380px;overflow-y:auto;">${escapeHtml(masterPrompt)}</div>
          </div>
        </div>
      </div>
    `;
  }

  function openRecipeModal() {
    renderRecipeModal();
    setModalState('recipe-backdrop', 'recipe-modal', true);
  }

  function closeRecipeModal() {
    setModalState('recipe-backdrop', 'recipe-modal', false);
  }

  /* ==================== Events ==================== */
  function bindEvents() {
    const searchInput = document.getElementById('search-input');
    const searchClear = document.getElementById('search-clear');

    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      searchClear.classList.toggle('visible', state.search.length > 0);
      renderGrid();
    });

    searchClear.addEventListener('click', () => {
      state.search = '';
      searchInput.value = '';
      searchClear.classList.remove('visible');
      renderGrid();
    });

    document.getElementById('reset-nav').addEventListener('click', () => {
      state.dimension = null;
      state.branch = null;
      renderGrid();
    });

    document.getElementById('reset-facets').addEventListener('click', () => {
      state.facets = {};
      renderFacetFilters();
      renderGrid();
    });

    document.getElementById('open-compare-top').addEventListener('click', openCompareModal);
    document.getElementById('open-recipe-top').addEventListener('click', openRecipeModal);
    document.getElementById('compare-launch').addEventListener('click', openCompareModal);
    document.getElementById('compare-clear').addEventListener('click', () => {
      state.compareIds = [];
      renderCompareDock();
      renderGrid();
    });

    document.addEventListener('click', (e) => {
      const target = e.target.closest('button, [data-open-detail]');
      if (!target) {
        if (e.target.id === 'detail-backdrop') closeDetail();
        if (e.target.id === 'compare-backdrop') closeCompareModal();
        if (e.target.id === 'recipe-backdrop') closeRecipeModal();
        return;
      }

      if (target.dataset.previewTheme) {
        state.darkPreview = target.dataset.previewTheme === 'dark';
        applyPreviewSettings();
        return;
      }
      if (target.dataset.specsOverlay) {
        state.showSpecs = target.dataset.specsOverlay === 'on';
        renderGrid();
        return;
      }
      if (target.dataset.uiPreset) {
        const preset = UI_PRESETS[target.dataset.uiPreset];
        if (preset) {
          const normalized = {};
          SLOT_ORDER.forEach((k) => {
            normalized[k] = preset.slots[k] || null;
          });
          state.recipe = normalized;
          updateRecipeButton();
          renderGrid();
          openRecipeModal();
        }
        return;
      }
      if (target.dataset.navDim !== undefined) {
        state.dimension = target.dataset.navDim || null;
        state.branch = target.dataset.navBranch || null;
        renderGrid();
        return;
      }
      if (target.dataset.facetKey) {
        const k = target.dataset.facetKey;
        const v = target.dataset.facetVal;
        state.facets[k] = state.facets[k] === v ? null : v;
        renderFacetFilters();
        renderGrid();
        return;
      }
      if (target.dataset.clearDim) {
        state.dimension = null;
        state.branch = null;
        renderGrid();
        return;
      }
      if (target.dataset.clearSearch) {
        state.search = '';
        searchInput.value = '';
        searchClear.classList.remove('visible');
        renderGrid();
        return;
      }
      if (target.dataset.clearFacet) {
        state.facets[target.dataset.clearFacet] = null;
        renderFacetFilters();
        renderGrid();
        return;
      }
      if (target.dataset.clearAll) {
        state.dimension = null;
        state.branch = null;
        state.search = '';
        state.facets = {};
        searchInput.value = '';
        searchClear.classList.remove('visible');
        renderFacetFilters();
        renderGrid();
        return;
      }
      if (target.dataset.toggleCompare) {
        e.stopPropagation();
        toggleCompare(target.dataset.toggleCompare);
        return;
      }
      if (target.dataset.toggleRecipe) {
        e.stopPropagation();
        toggleRecipeSlot(target.dataset.toggleRecipe);
        return;
      }
      if (target.dataset.clearSlot) {
        state.recipe[target.dataset.clearSlot] = null;
        updateRecipeButton();
        renderGrid();
        renderRecipeModal();
        return;
      }
      if (target.dataset.jumpDim) {
        state.dimension = target.dataset.jumpDim;
        state.branch = null;
        closeRecipeModal();
        renderGrid();
        return;
      }
      if (target.dataset.quickCompare) {
        const ids = target.dataset.quickCompare.split(',').filter(Boolean);
        state.compareIds = Array.from(new Set(ids)).slice(0, 4);
        renderCompareDock();
        closeDetail();
        openCompareModal();
        return;
      }
      if (target.dataset.copyId) {
        copyText(target.dataset.copyId, `稳定 ID (${target.dataset.copyId})`);
        return;
      }
      if (target.dataset.copyPrompt) {
        const it = state.itemById.get(target.dataset.copyPrompt);
        if (it) copyText(it.ai_invocation.prompt, `「${it.name}」AI 调用提示词`);
        return;
      }
      if (target.dataset.copyParams) {
        const it = state.itemById.get(target.dataset.copyParams);
        if (it) copyText(JSON.stringify(it.ai_invocation.parameters, null, 2), `「${it.name}」设计参数`);
        return;
      }
      if (target.id === 'toggle-detail-specs') {
        state.detailShowSpecs = !state.detailShowSpecs;
        const frame = document.getElementById('detail-stage-frame');
        if (frame) frame.classList.toggle('show-ui-specs', state.detailShowSpecs);
        target.textContent = state.detailShowSpecs ? '隐藏交互热区标注' : '显示交互热区标注';
        return;
      }
      if (target.id === 'recipe-clear-all') {
        SLOT_ORDER.forEach((k) => {
          state.recipe[k] = null;
        });
        updateRecipeButton();
        renderGrid();
        renderRecipeModal();
        showToast('已清空十维界面配方');
        return;
      }
      if (target.id === 'recipe-copy-master') {
        copyText(buildMasterPrompt(state.recipe), '十维界面系统总控 AI Prompt');
        return;
      }
      if (target.id === 'recipe-export-json') {
        const slots = {};
        SLOT_ORDER.forEach((k) => {
          const it = state.recipe[k] ? state.itemById.get(state.recipe[k]) : null;
          slots[k] = it
            ? {
                id: it.id,
                name: it.name,
                prompt: it.ai_invocation.prompt,
                parameters: it.ai_invocation.parameters,
              }
            : null;
        });
        downloadJson(
          {
            schema: 'domain-instance-gallery/ui-system-recipe/v1',
            generated_at: new Date().toISOString(),
            slots,
            warnings: analyzeRecipe(state.recipe),
            master_prompt: buildMasterPrompt(state.recipe),
          },
          'ui-system-recipe-v1.json'
        );
        return;
      }
      if (target.id === 'close-detail-btn') {
        closeDetail();
        return;
      }
      if (target.id === 'close-compare-btn') {
        closeCompareModal();
        return;
      }
      if (target.id === 'close-recipe-btn') {
        closeRecipeModal();
        return;
      }
      if (target.dataset.openDetail) {
        if (document.getElementById('recipe-backdrop')?.classList.contains('open')) closeRecipeModal();
        openDetail(target.dataset.openDetail);
      }
    });

    document.addEventListener('keydown', (e) => {
      const openModal = getOpenModal();
      if (e.key === 'Escape') {
        if (openModal?.id === 'recipe-backdrop') closeRecipeModal();
        if (openModal?.id === 'compare-backdrop') closeCompareModal();
        if (openModal?.id === 'detail-backdrop') closeDetail();
        return;
      }
      if (e.key === 'Tab' && openModal) {
        const focusable = Array.from(openModal.querySelectorAll('button, a[href], input, select, textarea, [tabindex]'))
          .filter((element) => element.tabIndex >= 0 && !element.matches(':disabled') && element.getClientRects().length);
        const edge = e.shiftKey ? focusable[0] : focusable[focusable.length - 1];
        if (!openModal.contains(document.activeElement) || document.activeElement === edge) {
          e.preventDefault();
          (e.shiftKey ? focusable[focusable.length - 1] : focusable[0])?.focus();
        }
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.getAttribute && e.target.getAttribute('role') === 'button' && e.target.dataset && e.target.dataset.openDetail) {
        e.preventDefault();
        openDetail(e.target.dataset.openDetail);
      }
    });

    window.addEventListener('hashchange', () => {
      if (location.hash.startsWith('#item=')) {
        const id = decodeURIComponent(location.hash.slice(6));
        if (state.itemById.has(id)) openDetail(id, false);
      }
    });
  }

  window.__UI_APP_API__ = {
    UI_PRESETS,
    analyzeRecipe,
    buildMasterPrompt,
    getState: () => state,
  };

  loadData()
    .then(({ contract, items, manifest }) => {
      state.contract = contract;
      state.items = items.items || [];
      state.items.forEach((it) => state.itemById.set(it.id, it));
      (manifest.assets || []).forEach((a) => state.manifestByRef.set(a.asset_ref, a));

      document.getElementById('delivery-badge').textContent = `完整交付 · ${state.items.length} 实时样本`;
      document.getElementById('footer-delivery').textContent = contract.delivery_note;
      document.getElementById('footer-boundary').textContent = contract.validation_boundary;

      applyPreviewSettings();
      renderFacetFilters();
      renderGrid();
      renderCompareDock();
      updateRecipeButton();
      bindEvents();

      if (location.hash.startsWith('#item=')) {
        const id = decodeURIComponent(location.hash.slice(6));
        if (state.itemById.has(id)) openDetail(id, false);
      }
    })
    .catch((err) => {
      document.getElementById('item-grid').innerHTML = `<div class="empty-state">${escapeHtml(err.message)}</div>`;
    });
})();

(function () {
  'use strict';

  const SLOT_ORDER = ['pricing', 'acquisition', 'activation', 'business-model', 'unit-economics'];

  const BIZ_PRESETS = {
    'ai-plg-saas': {
      label: 'AI 原生 PLG SaaS 增长栈',
      slots: {
        pricing: 'biz-prc-hybrid-credit',
        acquisition: 'biz-acq-template-gallery',
        activation: 'biz-act-aha-moment',
        'business-model': 'biz-mod-data-network',
        'unit-economics': 'biz-eco-gross-margin-ai',
      },
    },
    'indie-bootstrap': {
      label: '独立开发零融资自举栈',
      slots: {
        pricing: 'biz-prc-three-tier-anchor',
        acquisition: 'biz-acq-sidecar-tool',
        activation: 'biz-act-annual-lock',
        'business-model': 'biz-mod-saas-compound',
        'unit-economics': 'biz-eco-negative-wc',
      },
    },
    'dev-api-infra': {
      label: '开发者 API 水电煤基础设施',
      slots: {
        pricing: 'biz-prc-usage-based',
        acquisition: 'biz-acq-pseo-loop',
        activation: 'biz-act-interactive-sandbox',
        'business-model': 'biz-mod-api-infra',
        'unit-economics': 'biz-eco-ltv-cac',
      },
    },
    'enterprise-compound': {
      label: '企业级复合 SaaS 扩增栈',
      slots: {
        pricing: 'biz-prc-per-seat',
        acquisition: 'biz-acq-abm-enterprise',
        activation: 'biz-act-team-embedding',
        'business-model': 'biz-mod-saas-compound',
        'unit-economics': 'biz-eco-rule-of-40',
      },
    },
    'creator-knowledge': {
      label: '创作者付费专栏与会员栈',
      slots: {
        pricing: 'biz-prc-paywall-metered',
        acquisition: 'biz-acq-build-in-public',
        activation: 'biz-act-annual-lock',
        'business-model': 'biz-mod-media-membership',
        'unit-economics': 'biz-eco-cohort-smile',
      },
    },
    'productized-studio': {
      label: '一人公司产品化服务工坊',
      slots: {
        pricing: 'biz-prc-three-tier-anchor',
        acquisition: 'biz-acq-build-in-public',
        activation: 'biz-act-churn-save-flow',
        'business-model': 'biz-mod-productized-service',
        'unit-economics': 'biz-eco-negative-wc',
      },
    },
    'managed-marketplace': {
      label: '垂直重履约托管双边平台',
      slots: {
        pricing: 'biz-prc-take-rate',
        acquisition: 'biz-acq-cold-start-supply',
        activation: 'biz-act-concierge-setup',
        'business-model': 'biz-mod-managed-market',
        'unit-economics': 'biz-eco-ltv-cac',
      },
    },
    'open-core-cloud': {
      label: '开源核心 + 托管云商业化',
      slots: {
        pricing: 'biz-prc-open-core',
        acquisition: 'biz-acq-ugc-content',
        activation: 'biz-act-nrr-expansion',
        'business-model': 'biz-mod-app-store-ecosystem',
        'unit-economics': 'biz-eco-magic-number',
      },
    },
  };

  const LEVERAGE_LABELS = {
    0.7: '保守 0.7x（冷启/逆风）',
    1.0: '基准 1.0x（健康常态）',
    1.4: '高杠杆 1.4x（复利加速）',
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
    leverage: 1.0,
    showRisk: false,
    detailShowRisk: true,
    compareIds: [],
    recipe: {
      pricing: null,
      acquisition: null,
      activation: null,
      'business-model': null,
      'unit-economics': null,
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
          fetch('../galleries/business-and-growth/contract.json', { cache: 'no-store' }),
          fetch('../galleries/business-and-growth/items.json', { cache: 'no-store' }),
          fetch('../galleries/business-and-growth/assets-manifest.json', { cache: 'no-store' }),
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
    if (window.__BIZ_GALLERY_DATA__) {
      return window.__BIZ_GALLERY_DATA__;
    }
    throw new Error('无法加载商业模式与增长飞轮图鉴数据');
  }

  function applyToolbarState() {
    document.querySelectorAll('[data-leverage]').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.leverage) === state.leverage);
    });
    document.querySelectorAll('[data-risk-overlay]').forEach((btn) => {
      btn.classList.toggle('is-active', (btn.dataset.riskOverlay === 'on') === state.showRisk);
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
        item.risk_note || '',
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
      <button type="button" class="nav-item-btn ${allActive ? 'is-active' : ''}" data-nav-dim="" data-nav-branch="">
        <span>全部五大商业与增长本体</span>
        <span class="nav-count">${baseMatches.length}/${state.items.length}</span>
      </button>
    `;

    for (const dim of state.contract.dimensions) {
      const dimMatches = baseMatches.filter((x) => x.dimension === dim.id);
      const dimTotal = state.items.filter((x) => x.dimension === dim.id).length;
      const isDimActive = state.dimension === dim.id && !state.branch;
      const num = String(dim.order || '').padStart(2, '0');
      html += `
        <button type="button" class="nav-item-btn ${isDimActive ? 'is-active' : ''} ${dimMatches.length === 0 ? 'is-dimmed' : ''}" data-nav-dim="${dim.id}" data-nav-branch="">
          <span>${num}. ${escapeHtml(dim.name)}</span>
          <span class="nav-count">${dimMatches.length}/${dimTotal}</span>
        </button>
        <div class="nav-branches">
          ${dim.branches
            .map((b) => {
              const bMatches = dimMatches.filter((x) => x.branch === b.id).length;
              const isBActive = state.dimension === dim.id && state.branch === b.id;
              return `
                <button type="button" class="nav-branch-btn ${isBActive ? 'is-active' : ''} ${bMatches === 0 ? 'is-dimmed' : ''}" data-nav-dim="${dim.id}" data-nav-branch="${b.id}">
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
          return `<button type="button" class="facet-pill ${active ? 'is-active' : ''}" data-facet-key="${fkey}" data-facet-val="${val}">${escapeHtml(label)}</button>`;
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
      : '全部五大商业与增长本体';

    document.getElementById('result-meta').innerHTML = `
      当前视图：<strong>${escapeHtml(scopeLabel)}</strong> · 显示 <strong>${filteredCount}</strong> / ${state.items.length} 条机制样本 · 试算倍率：<strong>${escapeHtml(LEVERAGE_LABELS[state.leverage] || `${state.leverage}x`)}</strong>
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
    applyToolbarState();

    const grid = document.getElementById('item-grid');
    grid.classList.toggle('show-biz-risk', state.showRisk);

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 10px;font-weight:700;color:var(--ink);">没有同时满足当前条件的商业模式或增长机制</p>
          <p style="margin:0 0 14px;font-size:13px;">可以放宽切面筛选或清空关键词，重新浏览全部 ${state.items.length} 条实时机制样本。</p>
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
        const facetTags = ['stage_fit', 'cashflow_profile', 'risk_level']
          .map((k) => `<span class="mini-facet">${escapeHtml(facetDefs[k].values[item.facets[k]])}</span>`)
          .join('');

        return `
          <article class="item-card" data-item-id="${item.id}">
            <div class="item-card-stage biz-stage-override" data-open-detail="${item.id}">
              ${window.BizSpecimens.render(item.asset_ref, { leverage: state.leverage, riskNote: item.risk_note })}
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
                <button type="button" class="card-btn ${inCompare ? 'is-selected' : ''}" data-toggle-compare="${item.id}">
                  ${inCompare ? '对比中 ✓' : '+ 对比'}
                </button>
                <button type="button" class="card-btn card-btn-scheme ${inRecipe ? 'is-in-scheme' : ''}" data-toggle-recipe="${item.id}" title="加入五维商业配方">
                  ${inRecipe ? '配方中 ✓' : '+ 配方'}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ==================== Detail Modal ==================== */
  function openDetail(itemId, updateHash = true) {
    const item = state.itemById.get(itemId);
    if (!item) return;
    state.activeDetailId = itemId;
    if (updateHash) history.replaceState(null, '', `#item=${encodeURIComponent(itemId)}`);
    renderDetailModal(item);
    document.getElementById('detail-backdrop').classList.add('open');
  }

  function closeDetail() {
    state.activeDetailId = null;
    document.getElementById('detail-backdrop').classList.remove('open');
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
            ${inRecipe ? '已在配方中 ✓' : '+ 加入商业配方'}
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
            <div id="detail-stage-frame" class="detail-stage-frame biz-detail-frame ${state.detailShowRisk ? 'show-biz-risk' : ''}">
              ${window.BizSpecimens.render(item.asset_ref, { leverage: state.leverage, riskNote: item.risk_note })}
            </div>
            <div class="detail-stage-toolbar">
              <span>${escapeHtml(manifest?.focus_note || '动态杠杆实时商业机制样本')} · 当前倍率 ${state.leverage}x</span>
              <button type="button" class="btn-outline" id="toggle-detail-risk" style="padding:4px 9px;font-size:11.5px;">
                ${state.detailShowRisk ? '隐藏反模式预警层' : '显示反模式预警层'}
              </button>
            </div>
          </div>

          <div class="detail-section">
            <h3>核心商业机制与现金流/留存特征</h3>
            <p style="margin:0 0 10px;font-size:13.5px;color:var(--ink-secondary);">${escapeHtml(item.summary)}</p>
            <ul class="feature-list">
              ${item.distinguishing_features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>
            <div class="item-card-facets" style="margin-top:12px;">${facetsHtml}</div>
          </div>

          <div class="detail-section">
            <h3>典型商业落地场景</h3>
            <ul class="feature-list">
              ${item.production_use_cases.map((u) => `<li>${escapeHtml(u)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div>
          <div class="detail-section invocation-panel">
            <h3>
              <span>生产级 AI 商业与增长设计调用面板</span>
              <button type="button" class="btn-accent" style="padding:5px 11px;font-size:12px;" data-copy-prompt="${item.id}">一键复制商业设计 Prompt</button>
            </h3>
            <div class="prompt-box">${escapeHtml(item.ai_invocation.prompt)}</div>
            <div class="guardrail-box">
              <strong>防越界与反模式红线：</strong>${escapeHtml(item.ai_invocation.negative_guardrails)}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">核心经济参数与基准值</span>
              <button type="button" class="btn-outline" style="padding:3px 8px;font-size:11px;" data-copy-params="${item.id}">复制参数 JSON</button>
            </div>
            <table class="param-table"><tbody>${paramsRows}</tbody></table>
          </div>

          <div class="detail-section">
            <h3>双向易混机制对照（${(item.relations.contrasts_with || []).length}）</h3>
            ${contrastsHtml}
          </div>

          ${
            pairsHtml
              ? `<div class="detail-section"><h3>推荐配套商业增长模块</h3><div class="relation-pills">${pairsHtml}</div></div>`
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
        showToast('最多同时并列对比 4 种商业与增长机制');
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
      showToast('请至少选择 2 个商业与增长机制进行并列对比');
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
            <div class="compare-col-stage biz-compare-stage show-biz-risk">${window.BizSpecimens.render(item.asset_ref, { leverage: state.leverage, riskNote: item.risk_note })}</div>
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
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">自动开启反模式预警层，同步响应当前增长杠杆倍率（${state.leverage}x）</div>
        </div>
        <button type="button" class="detail-close" id="close-compare-btn" aria-label="关闭">×</button>
      </div>
      ${curatedNotes.length > 0 ? `<div class="compare-curated-note">${curatedNotes.join('')}</div>` : ''}
      <div class="compare-grid">${colsHtml}</div>
    `;
    document.getElementById('compare-backdrop').classList.add('open');
  }

  function closeCompareModal() {
    document.getElementById('compare-backdrop').classList.remove('open');
  }

  /* ==================== 5-Slot Commercial & Growth Recipe Composer ==================== */
  function countFilledSlots(recipeObj = state.recipe) {
    return SLOT_ORDER.filter((k) => Boolean(recipeObj[k])).length;
  }

  function updateRecipeButton() {
    const btn = document.getElementById('open-recipe-top');
    if (btn) btn.textContent = `五维商业配方 (${countFilledSlots()}/5)`;
  }

  function toggleRecipeSlot(itemId) {
    const item = state.itemById.get(itemId);
    if (!item) return;
    const dim = item.dimension;
    if (state.recipe[dim] === itemId) {
      state.recipe[dim] = null;
      showToast(`已从商业配方移除「${item.name}」`);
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
    const pricing = recipeObj.pricing;
    const acq = recipeObj.acquisition;
    const act = recipeObj.activation;
    const model = recipeObj['business-model'];
    const eco = recipeObj['unit-economics'];
    const filledItems = SLOT_ORDER.map((k) => (recipeObj[k] ? state.itemById.get(recipeObj[k]) : null)).filter(Boolean);

    // 1. Any anti-pattern item (branch === 'anti-patterns') included in a production recipe triggers immediate red flag
    const antiPatterns = filledItems.filter((it) => it.branch === 'anti-patterns');
    if (antiPatterns.length > 0) {
      warnings.push(
        `商业反模式红牌预警：当前配方包含了反面警示条目（${antiPatterns.map((x) => x.name).join(' / ')}），请仅将其用于诊断排雷，切勿直接写入生产商业方案。`
      );
    }

    // 2. Lifetime LTD paired with ongoing AI inference / API infra COGS
    if (
      pricing === 'biz-prc-lifetime-ltd' &&
      (eco === 'biz-eco-gross-margin-ai' || model === 'biz-mod-api-infra' || model === 'biz-mod-data-network')
    ) {
      warnings.push(
        '负毛利负债冲突：「早鸟买断制（LTD）」与高持续算力/云调用成本模型（AI 推理毛利 / API 基础设施）直接冲突，若无 BYOK 或严格月额度封顶，老用户将成为永久失血负债。'
      );
    }

    // 3. Heavy ABM enterprise sales paired with low-ticket Freemium / Metered Paywall / Media Membership
    if (
      acq === 'biz-acq-abm-enterprise' &&
      (pricing === 'biz-prc-freemium' || pricing === 'biz-prc-paywall-metered' || model === 'biz-mod-media-membership')
    ) {
      warnings.push(
        '客单价与获客成本倒挂：「大客户精准攻坚（ABM）」人力成本极高（需 $15k+ ACV 覆盖），切勿用于低客单价的免费增值、计量付费墙或个人付费专栏，应改用程序化 SEO / 公开构建 / 微工具获客。'
      );
    }

    // 4. Concierge white-glove human onboarding paired with low-margin Freemium / Metered Paywall
    if (act === 'biz-act-concierge-setup' && (pricing === 'biz-prc-freemium' || pricing === 'biz-prc-paywall-metered')) {
      warnings.push(
        '履约人力错配：「高客单白手套导入」依赖人工一对一迁移与培训，与自助式「永久免费增值 / 计量付费墙」不匹配，建议改用「免注册交互沙盒」或「预置样本冷启动工作区」。'
      );
    }

    // 5. Marketplace Take-Rate paired with single-player SaaS / Media / Productized Service
    if (
      pricing === 'biz-prc-take-rate' &&
      (model === 'biz-mod-saas-compound' || model === 'biz-mod-media-membership' || model === 'biz-mod-productized-service')
    ) {
      warnings.push(
        '计费结构错位：「双边交易平台抽佣（Take-Rate）」仅适用于撮合第三方买卖双方产生 GMV 的双边平台，与自有软件套件/专栏/产品化服务不兼容，建议改为三阶锚定、按席位或混合额度包。'
      );
    }

    // 6. Per-Seat pricing paired with pure AI automation / API infra (seat compression risk)
    if (pricing === 'biz-prc-per-seat' && (model === 'biz-mod-api-infra' || eco === 'biz-eco-gross-margin-ai')) {
      warnings.push(
        'AI 时代席位压缩风险：面向 API 基础设施或高算力 AI 提效业务采用纯「按席位订阅」，既无法对冲 P95 算力毛利穿仓，又会面临“自动化越强、客户人头越少”的收入缩水悖论，建议升级为「基础订阅 + 额度包混合制」或「按用量计费」。'
      );
    }

    // 7. Two-sided marketplace without supply-side cold start or anti-leakage anchor
    if (
      model === 'biz-mod-two-sided-market' &&
      (acq === 'biz-acq-build-in-public' || acq === 'biz-acq-pseo-loop') &&
      pricing !== 'biz-prc-take-rate'
    ) {
      warnings.push(
        '双边冷启动脆弱提醒：「轻资产双边撮合市场」在供给流动性未建立前仅靠单侧内容曝光极易空转，建议优先配合「双边市场供给先冷启动」与明确的「平台抽佣 + 防跳单托管机制」。'
      );
    }

    // 8. Freemium + High AI inference COGS warning
    if (pricing === 'biz-prc-freemium' && eco === 'biz-eco-gross-margin-ai') {
      warnings.push(
        '算力毛利预警：在 AI 高推理成本业务中开放「永久免费增值」极易被免费重度用户打穿毛利，建议改为「反向免费试用（14 天限时）」或「严格低额度基础订阅 + 额度包」。'
      );
    }

    return warnings;
  }

  function buildMasterPrompt(recipeObj = state.recipe) {
    const filled = SLOT_ORDER.map((k) => ({ dim: k, item: recipeObj[k] ? state.itemById.get(recipeObj[k]) : null })).filter((x) => x.item);
    if (filled.length === 0) {
      return '// 请在左侧卡片点击「+ 配方」或选用顶部 8 套商业配方预设，系统将自动合成可直接投喂 AI 的五维商业模式、定价与增长飞轮战略方案指令。';
    }

    const warnings = analyzeRecipe(recipeObj);
    const lines = [
      '=== 5-DIMENSION PRICING, MONETIZATION & GROWTH STRATEGY BRIEF ===',
      `Slots Filled: ${filled.length}/5`,
      `Simulation Leverage Multiplier: ${state.leverage}x (${LEVERAGE_LABELS[state.leverage] || state.leverage})`,
      `Mechanics IDs: ${filled.map((x) => `${x.dim}=${x.item.id}`).join(' | ')}`,
      '',
      '[COMMERCIAL & GROWTH MECHANICS BY DIMENSION]',
    ];

    for (const { dim, item } of filled) {
      const dimLabel = state.contract.dimensions.find((d) => d.id === dim)?.name || dim;
      lines.push(`- ${dimLabel} — ${item.name} (${item.aliases[0] || item.id}):`);
      lines.push(`  Prompt: ${item.ai_invocation.prompt}`);
      lines.push(`  Guardrail: ${item.ai_invocation.negative_guardrails}`);
    }

    if (warnings.length > 0) {
      lines.push('');
      lines.push('[COMMERCIAL CONFLICT & RISK AUDIT]');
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
      const isTrap = item && item.branch === 'anti-patterns';
      return `
        <div class="biz-slot-card ${item ? 'is-filled' : ''} ${isTrap ? 'is-trap-slot' : ''}">
          <div class="biz-slot-top">
            <span class="biz-slot-dim">${String(dimDef.order).padStart(2, '0')}. ${escapeHtml(dimDef.name)}</span>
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
              ? `<div class="biz-slot-name">${escapeHtml(item.name)}</div>
                 <div class="biz-slot-meta">${escapeHtml(item.id)} · ${escapeHtml(item.aliases[0] || '')}</div>`
              : `<div class="biz-slot-empty">未选择该维度槽位（按产品阶段选配关键增长杠杆）</div>`
          }
        </div>
      `;
    }).join('');

    const presetBtns = Object.entries(BIZ_PRESETS)
      .map(([key, p]) => `<button type="button" class="btn-outline" style="padding:4px 9px;font-size:11.5px;" data-biz-preset="${key}">${escapeHtml(p.label)}</button>`)
      .join('');

    const conflictHtml =
      filledCount < 2
        ? `<div class="composer-conflicts is-clean"><strong>商业兼容性与反模式审计：</strong>当前已选 ${filledCount}/5 个槽位。选择 2 个以上将自动排查客单价与获客成本倒挂、AI 算力毛利穿仓、双边冷启错位及暗黑/反模式陷阱。</div>`
        : warnings.length === 0
        ? `<div class="composer-conflicts is-clean"><strong>商业模型闭环通过（0 冲突）：</strong>当前 ${filledCount}/5 维度定价、获客、留存与单位经济高度自洽，可直接复制总控策略指令。</div>`
        : `<div class="composer-conflicts"><strong>检测到 ${warnings.length} 项商业结构冲突/风险预警：</strong><ul>${warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul></div>`;

    document.getElementById('recipe-modal').innerHTML = `
      <div class="detail-header">
        <div>
          <h2 class="detail-title" style="font-size:20px;">五维商业与增长配方组合器（${filledCount}/5）</h2>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">正交组合 定价结构 × 获客循环 × 激活留存 × 商业原型 × 单位经济，自动拦截负毛利与反模式陷阱</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" class="btn-outline" id="recipe-clear-all">清空配方</button>
          <button type="button" class="detail-close" id="close-recipe-btn" aria-label="关闭">×</button>
        </div>
      </div>
      <div style="padding:10px 20px 0;display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">快捷商业配方预设：</span>
        ${presetBtns}
      </div>
      <div class="composer-body">
        <div class="biz-slot-grid">${slotsHtml}</div>
        <div>
          ${conflictHtml}
          <div class="detail-section invocation-panel" style="margin-top:0;">
            <h3>
              <span>五维总控 AI 商业战略与定价指令</span>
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
    document.getElementById('recipe-backdrop').classList.add('open');
  }

  function closeRecipeModal() {
    document.getElementById('recipe-backdrop').classList.remove('open');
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

      if (target.dataset.leverage) {
        state.leverage = Number(target.dataset.leverage) || 1.0;
        renderGrid();
        if (state.activeDetailId) {
          const it = state.itemById.get(state.activeDetailId);
          if (it) renderDetailModal(it);
        }
        if (document.getElementById('compare-backdrop')?.classList.contains('open')) openCompareModal();
        if (document.getElementById('recipe-backdrop')?.classList.contains('open')) renderRecipeModal();
        return;
      }
      if (target.dataset.riskOverlay) {
        state.showRisk = target.dataset.riskOverlay === 'on';
        renderGrid();
        return;
      }
      if (target.dataset.bizPreset) {
        const preset = BIZ_PRESETS[target.dataset.bizPreset];
        if (preset) {
          state.recipe = { ...preset.slots };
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
        if (it) copyText(it.ai_invocation.prompt, `「${it.name}」商业设计 Prompt`);
        return;
      }
      if (target.dataset.copyParams) {
        const it = state.itemById.get(target.dataset.copyParams);
        if (it) copyText(JSON.stringify(it.ai_invocation.parameters, null, 2), `「${it.name}」经济参数`);
        return;
      }
      if (target.id === 'toggle-detail-risk') {
        state.detailShowRisk = !state.detailShowRisk;
        const frame = document.getElementById('detail-stage-frame');
        if (frame) frame.classList.toggle('show-biz-risk', state.detailShowRisk);
        target.textContent = state.detailShowRisk ? '隐藏反模式预警层' : '显示反模式预警层';
        return;
      }
      if (target.id === 'recipe-clear-all') {
        SLOT_ORDER.forEach((k) => {
          state.recipe[k] = null;
        });
        updateRecipeButton();
        renderGrid();
        renderRecipeModal();
        showToast('已清空五维商业配方');
        return;
      }
      if (target.id === 'recipe-copy-master') {
        copyText(buildMasterPrompt(state.recipe), '五维商业模式与增长总控指令');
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
            schema: 'domain-instance-gallery/biz-growth-recipe/v1',
            generated_at: new Date().toISOString(),
            leverage: state.leverage,
            slots,
            warnings: analyzeRecipe(state.recipe),
            master_prompt: buildMasterPrompt(state.recipe),
          },
          'biz-growth-recipe-v1.json'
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
      if (e.key === 'Escape') {
        closeRecipeModal();
        closeCompareModal();
        closeDetail();
      }
    });

    window.addEventListener('hashchange', () => {
      if (location.hash.startsWith('#item=')) {
        const id = decodeURIComponent(location.hash.slice(6));
        if (state.itemById.has(id)) openDetail(id, false);
      }
    });
  }

  window.__BIZ_APP_API__ = {
    BIZ_PRESETS,
    LEVERAGE_LABELS,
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

      document.getElementById('delivery-badge').textContent = `完整交付 · ${state.items.length} 商业机制`;
      document.getElementById('footer-delivery').textContent = contract.delivery_note;
      document.getElementById('footer-boundary').textContent = contract.validation_boundary;

      applyToolbarState();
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

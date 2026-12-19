(function () {
  'use strict';

  const SLOT_ORDER = ['creation', 'simulation', 'analytics', 'workflow', 'ai-agent'];

  const DPF_PRESETS = {
    'ai-dev-suite': {
      label: 'AI 研发协同套件',
      slots: {
        creation: 'dpf-cre-code-ide',
        simulation: 'dpf-sim-api-playground',
        analytics: 'dpf-ana-log-trace-viewer',
        workflow: 'dpf-wfl-diff-reviewer',
        'ai-agent': 'dpf-ai-inline-copilot',
      },
    },
    'edtech-lab': {
      label: '交互式认知学习平台',
      slots: {
        creation: 'dpf-cre-block-editor',
        simulation: 'dpf-sim-explorable-explanation',
        analytics: 'dpf-ana-faceted-directory',
        workflow: 'dpf-wfl-habit-tracker',
        'ai-agent': 'dpf-ai-source-notebook',
      },
    },
    'data-bi-platform': {
      label: '现代数据与 AI 分析平台',
      slots: {
        creation: 'dpf-cre-spreadsheet-app',
        simulation: 'dpf-sim-whatif-calculator',
        analytics: 'dpf-ana-bi-explorer',
        workflow: 'dpf-wfl-automation-rules',
        'ai-agent': 'dpf-ai-chat-artifact',
      },
    },
    'creator-studio': {
      label: '创作者多媒体工坊',
      slots: {
        creation: 'dpf-cre-vector-canvas',
        simulation: 'dpf-sim-ab-configurator',
        analytics: 'dpf-ana-comparison-matrix',
        workflow: 'dpf-wfl-converter-utility',
        'ai-agent': 'dpf-ai-batch-studio',
      },
    },
    'ops-command': {
      label: '企业级运营与智能体中枢',
      slots: {
        creation: 'dpf-cre-node-flow-editor',
        simulation: 'dpf-sim-branching-scenario',
        analytics: 'dpf-ana-exec-dashboard',
        workflow: 'dpf-wfl-project-tracker',
        'ai-agent': 'dpf-ai-human-in-loop',
      },
    },
    'research-knowledge': {
      label: '深度研究与决策库',
      slots: {
        creation: 'dpf-cre-markdown-split',
        simulation: 'dpf-sim-diagnostic-quiz',
        analytics: 'dpf-ana-semantic-search',
        workflow: 'dpf-wfl-bookmark-vault',
        'ai-agent': 'dpf-ai-autonomous-runner',
      },
    },
    'indie-saas-growth': {
      label: '独立 SaaS 与增长栈',
      slots: {
        creation: 'dpf-cre-page-builder',
        simulation: 'dpf-sim-scenario-planner',
        analytics: 'dpf-ana-product-analytics',
        workflow: 'dpf-wfl-service-desk',
        'ai-agent': 'dpf-ai-scheduled-agent',
      },
    },
    'ai-finops-release': {
      label: 'AI 成本治理与灰度发布',
      slots: {
        creation: 'dpf-cre-schema-designer',
        simulation: 'dpf-sim-api-playground',
        analytics: 'dpf-ana-cost-finops',
        workflow: 'dpf-wfl-feature-flags',
        'ai-agent': 'dpf-ai-eval-harness',
      },
    },
    'personal-ai-coach': {
      label: '个性化 AI 陪练与记忆空间',
      slots: {
        creation: 'dpf-cre-outliner-graph',
        simulation: 'dpf-sim-roleplay-coach',
        analytics: 'dpf-ana-curated-feed',
        workflow: 'dpf-wfl-habit-tracker',
        'ai-agent': 'dpf-ai-memory-graph',
      },
    },
  };

  const VIEW_LABELS = {
    window: '产品窗口',
    wireframe: '线框透视',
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
    viewMode: 'window',
    showArch: false,
    detailShowArch: true,
    compareIds: [],
    recipe: {
      creation: null,
      simulation: null,
      analytics: null,
      workflow: null,
      'ai-agent': null,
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
          fetch('../galleries/digital-product-forms/contract.json', { cache: 'no-store' }),
          fetch('../galleries/digital-product-forms/items.json', { cache: 'no-store' }),
          fetch('../galleries/digital-product-forms/assets-manifest.json', { cache: 'no-store' }),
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
    if (window.__DPF_GALLERY_DATA__) {
      return window.__DPF_GALLERY_DATA__;
    }
    throw new Error('无法加载数字产品形态图鉴数据');
  }

  function applyDpfSettings() {
    document.body.classList.toggle('dpf-wireframe-mode', state.viewMode === 'wireframe');
    document.querySelectorAll('[data-view-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.viewMode === state.viewMode);
    });
    document.querySelectorAll('[data-arch-overlay]').forEach((btn) => {
      btn.classList.toggle('is-active', (btn.dataset.archOverlay === 'on') === state.showArch);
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
      <button type="button" class="nav-item-btn ${allActive ? 'is-active' : ''}" data-nav-dim="" data-nav-branch="">
        <span>全部五大产品形态本体</span>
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
      : '全部五大数字产品形态本体';

    document.getElementById('result-meta').innerHTML = `
      当前视图：<strong>${escapeHtml(scopeLabel)}</strong> · 显示 <strong>${filteredCount}</strong> / ${state.items.length} 条实时原型样本 · 视角：<strong>${escapeHtml(VIEW_LABELS[state.viewMode])}</strong>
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
    applyDpfSettings();

    const grid = document.getElementById('item-grid');
    grid.classList.toggle('show-dpf-arch', state.showArch);

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 10px;font-weight:700;color:var(--ink);">没有同时满足当前条件的数字产品形态实例</p>
          <p style="margin:0 0 14px;font-size:13px;">可以放宽切面筛选或清空关键词，重新浏览全部 ${state.items.length} 条实时产品原型。</p>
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
        const facetTags = ['interaction_loop', 'state_complexity', 'build_scope']
          .map((k) => `<span class="mini-facet">${escapeHtml(facetDefs[k].values[item.facets[k]])}</span>`)
          .join('');

        return `
          <article class="item-card" data-item-id="${item.id}">
            <div class="item-card-stage dpf-stage-override" data-open-detail="${item.id}">
              ${window.DPFSpecimens.render(item.asset_ref)}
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
                <button type="button" class="card-btn card-btn-scheme ${inRecipe ? 'is-in-scheme' : ''}" data-toggle-recipe="${item.id}" title="加入五维产品能力栈">
                  ${inRecipe ? '能力栈 ✓' : '+ 能力栈'}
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
            ${inRecipe ? '已在能力栈 ✓' : '+ 加入能力栈'}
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
            <div id="detail-stage-frame" class="detail-stage-frame dpf-detail-frame ${state.detailShowArch ? 'show-dpf-arch' : ''}">
              ${window.DPFSpecimens.render(item.asset_ref)}
            </div>
            <div class="detail-stage-toolbar">
              <span>${escapeHtml(manifest?.focus_note || '原生 HTML/CSS 实时微缩产品原型')}</span>
              <button type="button" class="btn-outline" id="toggle-detail-arch" style="padding:4px 9px;font-size:11.5px;">
                ${state.detailShowArch ? '隐藏闭环与架构标注' : '显示闭环与架构标注'}
              </button>
            </div>
          </div>

          <div class="detail-section">
            <h3>核心交互闭环与可辨识结构</h3>
            <p style="margin:0 0 10px;font-size:13.5px;color:var(--ink-secondary);">${escapeHtml(item.summary)}</p>
            <ul class="feature-list">
              ${item.distinguishing_features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>
            <div class="item-card-facets" style="margin-top:12px;">${facetsHtml}</div>
          </div>

          <div class="detail-section">
            <h3>典型产品落地与商业场景</h3>
            <ul class="feature-list">
              ${item.production_use_cases.map((u) => `<li>${escapeHtml(u)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div>
          <div class="detail-section invocation-panel">
            <h3>
              <span>生产级 AI 产品形态与架构调用面板</span>
              <button type="button" class="btn-accent" style="padding:5px 11px;font-size:12px;" data-copy-prompt="${item.id}">一键复制 PRD/架构 Prompt</button>
            </h3>
            <div class="prompt-box">${escapeHtml(item.ai_invocation.prompt)}</div>
            <div class="guardrail-box">
              <strong>防越界与架构约束：</strong>${escapeHtml(item.ai_invocation.negative_guardrails)}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">核心状态模型与工程参数</span>
              <button type="button" class="btn-outline" style="padding:3px 8px;font-size:11px;" data-copy-params="${item.id}">复制参数 JSON</button>
            </div>
            <table class="param-table"><tbody>${paramsRows}</tbody></table>
          </div>

          <div class="detail-section">
            <h3>双向易混形态对照（${(item.relations.contrasts_with || []).length}）</h3>
            ${contrastsHtml}
          </div>

          ${
            pairsHtml
              ? `<div class="detail-section"><h3>推荐配套跨维度产品模块</h3><div class="relation-pills">${pairsHtml}</div></div>`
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
        showToast('最多同时并列对比 4 种数字产品形态');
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
      showToast('请至少选择 2 个产品形态实例进行并列对比');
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
            <div class="compare-col-stage dpf-compare-stage show-dpf-arch">${window.DPFSpecimens.render(item.asset_ref)}</div>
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
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">自动开启交互闭环与状态流标注层，同步响应全局「产品窗口 / 线框透视」视角</div>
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

  /* ==================== 5-Slot Product Capability Stack Composer ==================== */
  function countFilledSlots(recipeObj = state.recipe) {
    return SLOT_ORDER.filter((k) => Boolean(recipeObj[k])).length;
  }

  function updateRecipeButton() {
    const btn = document.getElementById('open-recipe-top');
    if (btn) btn.textContent = `五维能力栈 (${countFilledSlots()}/5)`;
  }

  function toggleRecipeSlot(itemId) {
    const item = state.itemById.get(itemId);
    if (!item) return;
    const dim = item.dimension;
    if (state.recipe[dim] === itemId) {
      state.recipe[dim] = null;
      showToast(`已从产品能力栈移除「${item.name}」`);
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
    const { creation, simulation, analytics, workflow } = recipeObj;
    const aiAgent = recipeObj['ai-agent'];
    const filledItems = SLOT_ORDER.map((k) => (recipeObj[k] ? state.itemById.get(recipeObj[k]) : null)).filter(Boolean);

    // 1. Engine-heavy bloat in a single MVP
    const heavyItems = filledItems.filter((it) => it.facets?.build_scope === 'engine_heavy');
    if (heavyItems.length >= 3) {
      warnings.push(
        `当前能力栈同时堆叠了 ${heavyItems.length} 个「核心引擎级」重型形态（${heavyItems.map((x) => x.name).join(' / ')}），首期 MVP 研发周期与维护复杂度极高，建议先只保留 1 个核心引擎作为主壁垒，其余槽位降级为轻量原型。`
      );
    }

    // 2. Stateless zero-login utility mixed with heavy enterprise ops/CRM suites
    if (
      workflow === 'dpf-wfl-converter-utility' &&
      (analytics === 'dpf-ana-realtime-ops' || analytics === 'dpf-ana-exec-dashboard' || aiAgent === 'dpf-ai-multi-agent-room')
    ) {
      warnings.push('「单功能格式转换工具」主打零登录、即用即走，与重型企业监控/多智能体协同平台混装在同一主入口会割裂用户心智，建议拆分为独立引流微工具（Sidecar Utility）。');
    }

    // 3. Voice hands-free multimodal agent paired with dense engineering IDE/log consoles
    if (
      aiAgent === 'dpf-ai-voice-multimodal' &&
      (creation === 'dpf-cre-code-ide' || analytics === 'dpf-ana-log-trace-viewer' || workflow === 'dpf-wfl-diff-reviewer')
    ) {
      warnings.push('「实时语音/多模态交互体」适合免手操作与移动/陪伴场景，而代码 IDE / 链路追踪 / Diff 评审属于高密度精确字符任务，建议改为「行内智能体 Copilot」或「对话+产物双栏」以匹配键盘高频工作流。');
    }

    // 4. Overlapping RAG search + Source Notebook redundancy
    if (analytics === 'dpf-ana-semantic-search' && aiAgent === 'dpf-ai-source-notebook') {
      warnings.push('「语义检索与问答库」与「资料溯源工作台」均以限定语料库的 RAG 检索与句级引用为核心，同产品内并存易导致入口重叠，建议统一为单一知识中枢（轻量搜索入口 + 深度研究视图）。');
    }

    // 5. Autonomous runner without approval gate on high-stakes ops/CRM
    if (
      aiAgent === 'dpf-ai-autonomous-runner' &&
      (workflow === 'dpf-wfl-crm-pipeline' || analytics === 'dpf-ana-realtime-ops')
    ) {
      warnings.push('在「CRM 商机漏斗」或「实时运维监控」等高外部影响场景下直接使用全自动「自主任务执行体」存在误操作风险，建议在写操作节点强制引入「人机审批流（Human-in-the-Loop）」门禁。');
    }

    // 6. Physics sandbox or timeline sequencer paired with lightweight quiz/flashcard without clear learning spine
    if (creation === 'dpf-cre-timeline-sequencer' && (simulation === 'dpf-sim-spaced-flashcard' || simulation === 'dpf-sim-diagnostic-quiz')) {
      warnings.push('「多轨时间轴剪辑器」属于重型创作工作台，与「间隔重复记忆卡片 / 诊断问卷」组合缺少自然工作流衔接，除非定位为剪辑教学实训平台，否则建议拆分产品线。');
    }

    // 7. Generative media canvas mixed with backend secret/config vault
    if (aiAgent === 'dpf-ai-media-canvas' && workflow === 'dpf-wfl-config-vault') {
      warnings.push('「AI 视觉生成与局部重绘画布」面向创意视觉生产，「多环境凭据与配置保险库」面向后端 DevOps 安全运维，两者目标受众与权限边界截然不同，建议拆分为独立应用。');
    }

    // 8. Stateful scheduled background agent mixed with zero-login stateless converter utility
    if (aiAgent === 'dpf-ai-scheduled-agent' && workflow === 'dpf-wfl-converter-utility') {
      warnings.push('「定时巡检后台智能体」依赖账号鉴权、持久化调度与通知通道，与主打零登录即用即走的「单任务格式转换工具」产品心智冲突，建议明确主定位或拆分入口。');
    }

    // 9. Autonomous runner toggling production feature flags without human approval gate
    if (workflow === 'dpf-wfl-feature-flags' && aiAgent === 'dpf-ai-autonomous-runner') {
      warnings.push('允许全自动「自主任务执行体」直接操作生产环境的「灰度发布与特性开关」存在全量误放量或误熔断风险，建议改为「人机审批流（Human-in-the-Loop）」或仅开放只读诊断权限。');
    }

    // 10. Enterprise FinOps governance mixed with personal interview/pitch roleplay coaching
    if (analytics === 'dpf-ana-cost-finops' && simulation === 'dpf-sim-roleplay-coach') {
      warnings.push('「云与 Token 成本治理看板」面向工程/FinOps 团队，「交互式模拟面试与角色陪练台」面向个人职场/沟通训练，两者目标用户与核心使用场景差异过大，建议拆分为独立产品。');
    }

    return warnings;
  }

  function buildMasterPrompt(recipeObj = state.recipe) {
    const filled = SLOT_ORDER.map((k) => ({ dim: k, item: recipeObj[k] ? state.itemById.get(recipeObj[k]) : null })).filter((x) => x.item);
    if (filled.length === 0) {
      return '// 请在左侧卡片点击「+ 能力栈」或选用顶部 9 套产品套件预设，系统将自动合成可直接投喂 AI 架构师/代码生成器的五维产品 PRD 与架构总控指令。';
    }

    const warnings = analyzeRecipe(recipeObj);
    const lines = [
      '=== 5-DIMENSION DIGITAL PRODUCT CAPABILITY STACK & PRD PROMPT ===',
      `Slots Filled: ${filled.length}/5`,
      `Preview Perspective: ${VIEW_LABELS[state.viewMode]}`,
      `Stack IDs: ${filled.map((x) => `${x.dim}=${x.item.id}`).join(' | ')}`,
      '',
      '[PRODUCT ARCHITECTURE SPECIFICATION BY DIMENSION]',
    ];

    for (const { dim, item } of filled) {
      const dimLabel = state.contract.dimensions.find((d) => d.id === dim)?.name || dim;
      lines.push(`- ${dimLabel} — ${item.name} (${item.aliases[0] || item.id}):`);
      lines.push(`  Prompt: ${item.ai_invocation.prompt}`);
      lines.push(`  Guardrail: ${item.ai_invocation.negative_guardrails}`);
    }

    if (warnings.length > 0) {
      lines.push('');
      lines.push('[SCOPE & ARCHITECTURE CONFLICT NOTES]');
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
        <div class="dpf-slot-card ${item ? 'is-filled' : ''}">
          <div class="dpf-slot-top">
            <span class="dpf-slot-dim">${String(dimDef.order).padStart(2, '0')}. ${escapeHtml(dimDef.name)}</span>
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
              ? `<div class="dpf-slot-name">${escapeHtml(item.name)}</div>
                 <div class="dpf-slot-meta">${escapeHtml(item.id)} · ${escapeHtml(item.aliases[0] || '')}</div>`
              : `<div class="dpf-slot-empty">未选择该维度槽位（按产品实际需求留空，避免功能膨胀）</div>`
          }
        </div>
      `;
    }).join('');

    const presetBtns = Object.entries(DPF_PRESETS)
      .map(([key, p]) => `<button type="button" class="btn-outline" style="padding:4px 9px;font-size:11.5px;" data-dpf-preset="${key}">${escapeHtml(p.label)}</button>`)
      .join('');

    const conflictHtml =
      filledCount < 2
        ? `<div class="composer-conflicts is-clean"><strong>架构与范围冲突检查：</strong>当前已选 ${filledCount}/5 个能力槽位。选择 2 个以上将自动检测引擎级过载、零登录工具与重型套件割裂、模态错配及缺少审批门禁。</div>`
        : warnings.length === 0
        ? `<div class="composer-conflicts is-clean"><strong>兼容性检查通过（0 冲突）：</strong>当前 ${filledCount}/5 维度交互闭环互补、工程复杂度可控，可直接复制总控 PRD/架构 Prompt 投入研发。</div>`
        : `<div class="composer-conflicts"><strong>检测到 ${warnings.length} 项产品架构冲突提醒：</strong><ul>${warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul></div>`;

    document.getElementById('recipe-modal').innerHTML = `
      <div class="detail-header">
        <div>
          <h2 class="detail-title" style="font-size:20px;">五维产品能力栈组合器（${filledCount}/5）</h2>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">正交组合 创作编辑 × 模拟推演 × 分析探索 × 流程工具 × AI 智能体，自动排查工程过载与体验割裂</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" class="btn-outline" id="recipe-clear-all">清空能力栈</button>
          <button type="button" class="detail-close" id="close-recipe-btn" aria-label="关闭">×</button>
        </div>
      </div>
      <div style="padding:10px 20px 0;display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">快捷产品套件预设：</span>
        ${presetBtns}
      </div>
      <div class="composer-body">
        <div class="dpf-slot-grid">${slotsHtml}</div>
        <div>
          ${conflictHtml}
          <div class="detail-section invocation-panel" style="margin-top:0;">
            <h3>
              <span>五维总控 AI PRD & 架构指令</span>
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

      if (target.dataset.viewMode) {
        state.viewMode = target.dataset.viewMode;
        applyDpfSettings();
        renderActiveChips(getFilteredItems().length);
        if (document.getElementById('recipe-backdrop')?.classList.contains('open')) {
          renderRecipeModal();
        }
        return;
      }
      if (target.dataset.archOverlay) {
        state.showArch = target.dataset.archOverlay === 'on';
        renderGrid();
        return;
      }
      if (target.dataset.dpfPreset) {
        const preset = DPF_PRESETS[target.dataset.dpfPreset];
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
        if (it) copyText(it.ai_invocation.prompt, `「${it.name}」AI 产品架构提示词`);
        return;
      }
      if (target.dataset.copyParams) {
        const it = state.itemById.get(target.dataset.copyParams);
        if (it) copyText(JSON.stringify(it.ai_invocation.parameters, null, 2), `「${it.name}」架构参数`);
        return;
      }
      if (target.id === 'toggle-detail-arch') {
        state.detailShowArch = !state.detailShowArch;
        const frame = document.getElementById('detail-stage-frame');
        if (frame) frame.classList.toggle('show-dpf-arch', state.detailShowArch);
        target.textContent = state.detailShowArch ? '隐藏闭环与架构标注' : '显示闭环与架构标注';
        return;
      }
      if (target.id === 'recipe-clear-all') {
        SLOT_ORDER.forEach((k) => {
          state.recipe[k] = null;
        });
        updateRecipeButton();
        renderGrid();
        renderRecipeModal();
        showToast('已清空五维产品能力栈');
        return;
      }
      if (target.id === 'recipe-copy-master') {
        copyText(buildMasterPrompt(state.recipe), '五维数字产品能力栈总控 PRD Prompt');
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
            schema: 'domain-instance-gallery/dpf-capability-stack/v1',
            generated_at: new Date().toISOString(),
            view_mode: state.viewMode,
            slots,
            warnings: analyzeRecipe(state.recipe),
            master_prompt: buildMasterPrompt(state.recipe),
          },
          'dpf-capability-stack-v1.json'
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

  window.__DPF_APP_API__ = {
    DPF_PRESETS,
    VIEW_LABELS,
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

      document.getElementById('delivery-badge').textContent = `完整交付 · ${state.items.length} 原型样本`;
      document.getElementById('footer-delivery').textContent = contract.delivery_note;
      document.getElementById('footer-boundary').textContent = contract.validation_boundary;

      applyDpfSettings();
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

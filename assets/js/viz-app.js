(function () {
  'use strict';

  const SLOT_ORDER = ['comparison', 'distribution', 'hierarchy', 'network', 'spatial'];

  const VIZ_PRESETS = {
    'exec-finance': {
      label: '高管财务与经营复盘',
      slots: {
        comparison: 'viz-cmp-waterfall',
        distribution: 'viz-dist-scatter-quadrant',
        hierarchy: 'viz-hier-sankey',
        network: 'viz-net-org-tree',
        spatial: 'viz-spa-annotated-story',
      },
    },
    'growth-funnel': {
      label: '产品增长与留存诊断',
      slots: {
        comparison: 'viz-cmp-multi-line',
        distribution: 'viz-dist-heatmap',
        hierarchy: 'viz-hier-funnel',
        network: 'viz-net-flowchart',
        spatial: 'viz-spa-calendar-heatmap',
      },
    },
    'ai-eval': {
      label: 'AI 模型评测与性能剖析',
      slots: {
        comparison: 'viz-cmp-grouped-bar',
        distribution: 'viz-dist-radar',
        hierarchy: 'viz-hier-icicle',
        network: 'viz-net-sequence',
        spatial: 'viz-spa-matrix-2x2',
      },
    },
    'system-design': {
      label: '工程架构与领域建模',
      slots: {
        comparison: 'viz-cmp-bullet',
        distribution: 'viz-dist-histogram',
        hierarchy: 'viz-hier-treemap',
        network: 'viz-net-system-arch',
        spatial: 'viz-spa-gantt',
      },
    },
    'research-insight': {
      label: '深度研究与分布探索',
      slots: {
        comparison: 'viz-cmp-small-multiples',
        distribution: 'viz-dist-violin',
        hierarchy: 'viz-hier-alluvial',
        network: 'viz-net-knowledge-graph',
        spatial: 'viz-spa-cartogram-hex',
      },
    },
    'strategy-pitch': {
      label: '战略汇报与市场格局',
      slots: {
        comparison: 'viz-cmp-slope',
        distribution: 'viz-dist-bubble',
        hierarchy: 'viz-hier-marimekko',
        network: 'viz-net-mindmap',
        spatial: 'viz-spa-venn-euler',
      },
    },
    'ab-experiment': {
      label: 'A/B 实验与留存归因',
      slots: {
        comparison: 'viz-cmp-forecast-band',
        distribution: 'viz-dist-forest-plot',
        hierarchy: 'viz-hier-cohort-retention',
        network: 'viz-net-dag-lineage',
        spatial: 'viz-spa-timeline',
      },
    },
    'platform-slo': {
      label: '榜单演进与 SLA 观测',
      slots: {
        comparison: 'viz-cmp-bump-chart',
        distribution: 'viz-dist-ecdf',
        hierarchy: 'viz-hier-icicle',
        network: 'viz-net-dag-lineage',
        spatial: 'viz-spa-annotated-story',
      },
    },
    'service-cx-design': {
      label: '服务体验与选型蓝图',
      slots: {
        comparison: 'viz-cmp-dumbbell',
        distribution: 'viz-dist-diverging-bar',
        hierarchy: 'viz-hier-circle-packing',
        network: 'viz-net-service-blueprint',
        spatial: 'viz-spa-decision-tree',
      },
    },
  };

  const PALETTE_LABELS = {
    default: '默认专业蓝',
    okabe: 'Okabe-Ito 色觉无障碍',
    mono: '黑白印刷友好',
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
    paletteMode: 'default',
    showGuides: false,
    detailShowGuides: true,
    compareIds: [],
    recipe: {
      comparison: null,
      distribution: null,
      hierarchy: null,
      network: null,
      spatial: null,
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
          fetch('../galleries/information-visualization/contract.json', { cache: 'no-store' }),
          fetch('../galleries/information-visualization/items.json', { cache: 'no-store' }),
          fetch('../galleries/information-visualization/assets-manifest.json', { cache: 'no-store' }),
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
    if (window.__VIZ_GALLERY_DATA__) {
      return window.__VIZ_GALLERY_DATA__;
    }
    throw new Error('无法加载信息可视化图鉴数据');
  }

  function applyVizSettings() {
    document.body.classList.toggle('viz-palette-okabe', state.paletteMode === 'okabe');
    document.body.classList.toggle('viz-palette-mono', state.paletteMode === 'mono');
    document.querySelectorAll('[data-palette-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.paletteMode === state.paletteMode);
    });
    document.querySelectorAll('[data-guides-overlay]').forEach((btn) => {
      btn.classList.toggle('is-active', (btn.dataset.guidesOverlay === 'on') === state.showGuides);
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
        <span>全部五大可视化本体</span>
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
      : '全部五大信息可视化本体';

    document.getElementById('result-meta').innerHTML = `
      当前视图：<strong>${escapeHtml(scopeLabel)}</strong> · 显示 <strong>${filteredCount}</strong> / ${state.items.length} 条实时矢量图表样本 · 色板：<strong>${escapeHtml(PALETTE_LABELS[state.paletteMode])}</strong>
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
    applyVizSettings();

    const grid = document.getElementById('item-grid');
    grid.classList.toggle('show-viz-guides', state.showGuides);

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 10px;font-weight:700;color:var(--ink);">没有同时满足当前条件的可视化图表或信息图实例</p>
          <p style="margin:0 0 14px;font-size:13px;">可以放宽切面筛选或清空关键词，重新浏览全部 ${state.items.length} 条实时矢量样本。</p>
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
        const facetTags = ['data_role', 'visual_encoding', 'audience_level']
          .map((k) => `<span class="mini-facet">${escapeHtml(facetDefs[k].values[item.facets[k]])}</span>`)
          .join('');

        return `
          <article class="item-card" data-item-id="${item.id}">
            <div class="item-card-stage viz-stage-override" data-open-detail="${item.id}">
              ${window.VIZSpecimens.render(item.asset_ref)}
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
                <button type="button" class="card-btn card-btn-scheme ${inRecipe ? 'is-in-scheme' : ''}" data-toggle-recipe="${item.id}" title="加入五维数据叙事配方">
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
            ${inRecipe ? '已在叙事配方 ✓' : '+ 加入叙事配方'}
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
            <div id="detail-stage-frame" class="detail-stage-frame viz-detail-frame ${state.detailShowGuides ? 'show-viz-guides' : ''}">
              ${window.VIZSpecimens.render(item.asset_ref)}
            </div>
            <div class="detail-stage-toolbar">
              <span>${escapeHtml(manifest?.focus_note || '响应式色板 SVG 实时矢量样本')}</span>
              <button type="button" class="btn-outline" id="toggle-detail-guides" style="padding:4px 9px;font-size:11.5px;">
                ${state.detailShowGuides ? '隐藏编码与防误区标注' : '显示编码与防误区标注'}
              </button>
            </div>
          </div>

          <div class="detail-section">
            <h3>核心视觉编码与可辨识特征</h3>
            <p style="margin:0 0 10px;font-size:13.5px;color:var(--ink-secondary);">${escapeHtml(item.summary)}</p>
            <ul class="feature-list">
              ${item.distinguishing_features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>
            <div class="item-card-facets" style="margin-top:12px;">${facetsHtml}</div>
          </div>

          <div class="detail-section">
            <h3>典型业务分析与图表落地场景</h3>
            <ul class="feature-list">
              ${item.production_use_cases.map((u) => `<li>${escapeHtml(u)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div>
          <div class="detail-section invocation-panel">
            <h3>
              <span>生产级 AI 可视化/图表调用面板</span>
              <button type="button" class="btn-accent" style="padding:5px 11px;font-size:12px;" data-copy-prompt="${item.id}">一键复制调用提示词</button>
            </h3>
            <div class="prompt-box">${escapeHtml(item.ai_invocation.prompt)}</div>
            <div class="guardrail-box">
              <strong>防误导与编码约束：</strong>${escapeHtml(item.ai_invocation.negative_guardrails)}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">核心视觉编码与工具参数</span>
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
        showToast('最多同时并列对比 4 种图表或信息图');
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
      showToast('请至少选择 2 个图表实例进行并列对比');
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
            <div class="compare-col-stage viz-compare-stage show-viz-guides">${window.VIZSpecimens.render(item.asset_ref)}</div>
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
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">自动开启编码与防误区标注层，同步响应全局 3 套色板（专业蓝 / Okabe-Ito 无障碍 / 黑白印刷）</div>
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

  /* ==================== 5-Slot Data Story Recipe Composer ==================== */
  function countFilledSlots(recipeObj = state.recipe) {
    return SLOT_ORDER.filter((k) => Boolean(recipeObj[k])).length;
  }

  function updateRecipeButton() {
    const btn = document.getElementById('open-recipe-top');
    if (btn) btn.textContent = `五维叙事配方 (${countFilledSlots()}/5)`;
  }

  function toggleRecipeSlot(itemId) {
    const item = state.itemById.get(itemId);
    if (!item) return;
    const dim = item.dimension;
    if (state.recipe[dim] === itemId) {
      state.recipe[dim] = null;
      showToast(`已从数据叙事配方移除「${item.name}」`);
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
    const { comparison, distribution, hierarchy, network, spatial } = recipeObj;
    const filledItems = SLOT_ORDER.map((k) => (recipeObj[k] ? state.itemById.get(recipeObj[k]) : null)).filter(Boolean);

    const highThresholdTech = new Set(['viz-dist-parallel-coords', 'viz-dist-violin', 'viz-hier-chord']);
    const lightConceptual = new Set(['viz-spa-pyramid-layers', 'viz-spa-venn-euler', 'viz-hier-donut']);
    if (
      (highThresholdTech.has(distribution) || highThresholdTech.has(hierarchy)) &&
      (lightConceptual.has(spatial) || lightConceptual.has(hierarchy))
    ) {
      warnings.push('高认知门槛统计/关系图（平行坐标/小提琴/弦图）与轻量定性高管框架图（金字塔/维恩/环形图）混排在同一套报告中容易导致受众断层，建议按“高管汇报版”或“研究分析版”统一读图门槛。');
    }

    if (network === 'viz-net-er-schema' && (spatial === 'viz-spa-venn-euler' || spatial === 'viz-spa-pyramid-layers' || spatial === 'viz-spa-annotated-story')) {
      warnings.push('「实体关系模型（ER 图）」属于数据库表级工程契约，与编辑级/定性概念信息图同页混排会割裂语境，建议拆分为“工程设计附录”与“业务叙事正文”。');
    }

    const areaCount = filledItems.filter((it) => it.facets?.visual_encoding === 'area_color').length;
    const posCount = filledItems.filter((it) => it.facets?.visual_encoding === 'position_length').length;
    if (areaCount >= 3 && posCount === 0) {
      warnings.push('当前组合堆叠了 3 张以上「面积/色阶编码」图表且缺少「位置/长度编码」精确锚点（柱/折/子弹/散点），定量读数精度偏低，建议至少引入 1 张共基线长度或坐标轴图表作为主数据锚。');
    }

    if (
      (comparison === 'viz-cmp-stacked-bar' || comparison === 'viz-cmp-area-stacked') &&
      (hierarchy === 'viz-hier-donut' || hierarchy === 'viz-hier-waffle' || hierarchy === 'viz-hier-marimekko')
    ) {
      warnings.push('对比趋势槽位（堆叠柱/堆叠面积）与层级构成槽位（环形/华夫/马赛克）都在重复表达“部分占整体份额”，建议将对比槽位改用纯折线、瀑布或水平条形图以拉开叙事层次。');
    }

    if (hierarchy === 'viz-hier-icicle' && spatial === 'viz-spa-gantt') {
      warnings.push('「冰柱/火焰图」横轴代表聚合占比宽度（非时间先后），与「甘特排期图」（横轴严格代表日历时间）同报告并置时极易引发误读，务必在标题与横轴显著注明“占比宽度 vs 绝对时间”。');
    }

    if (hierarchy === 'viz-hier-chord' && spatial === 'viz-spa-od-flow-map') {
      warnings.push('「双向弦图」与「OD 航线流向图」都在编码多主体之间的双边流量，建议二选一：需要真实地理空间方位留 OD 流向图，纯看品牌/部门互流留弦图。');
    }

    if (comparison === 'viz-cmp-bump-chart' && hierarchy === 'viz-hier-alluvial') {
      warnings.push('「凹凸排名变迁图」与「冲积演化图」都在横向展示多期交错丝带，极易造成视觉形态撞车与“名次 vs 体量”认知混淆，建议二选一或将对比槽位换为排序条形图/折线图。');
    }

    if (distribution === 'viz-dist-ecdf' && (spatial === 'viz-spa-pyramid-layers' || spatial === 'viz-spa-venn-euler')) {
      warnings.push('「经验累积分布（ECDF）」属于高精度工程分位数曲线，与轻量定性概念图（金字塔/维恩图）同页混排会造成受众门槛断层，建议按工程复盘版或业务概念版拆分。');
    }

    return warnings;
  }

  function buildMasterPrompt(recipeObj = state.recipe) {
    const filled = SLOT_ORDER.map((k) => ({ dim: k, item: recipeObj[k] ? state.itemById.get(recipeObj[k]) : null })).filter((x) => x.item);
    if (filled.length === 0) {
      return '// 请在左侧卡片点击「+ 配方」或选用顶部 9 套数据叙事预设，系统将自动合成可直接投喂 AI 图表/看板/白皮书生成器的五维可视化总控指令。';
    }

    const warnings = analyzeRecipe(recipeObj);
    const paletteNote =
      state.paletteMode === 'okabe'
        ? 'Colorblind-safe Okabe-Ito palette (#0072B2, #E69F00, #009E73, #D55E00, #CC79A7)'
        : state.paletteMode === 'mono'
        ? 'Print-friendly grayscale/monochrome palette with high luminance contrast & distinct dash/pattern cues'
        : 'Clean editorial blue-slate palette (#1D4ED8, #0D9488, #D97706, #DC2626, #7C3AED)';

    const lines = [
      '=== 5-DIMENSION INFORMATION VISUALIZATION & DATA STORY RECIPE ===',
      `Slots Filled: ${filled.length}/5`,
      `Palette Mode: ${PALETTE_LABELS[state.paletteMode]} — ${paletteNote}`,
      `Recipe IDs: ${filled.map((x) => `${x.dim}=${x.item.id}`).join(' | ')}`,
      '',
      '[VISUALIZATION SPECIFICATION BY DIMENSION]',
    ];

    for (const { dim, item } of filled) {
      const dimLabel = state.contract.dimensions.find((d) => d.id === dim)?.name || dim;
      lines.push(`- ${dimLabel} — ${item.name} (${item.aliases[0] || item.id}):`);
      lines.push(`  Prompt: ${item.ai_invocation.prompt}`);
      lines.push(`  Guardrail: ${item.ai_invocation.negative_guardrails}`);
    }

    if (warnings.length > 0) {
      lines.push('');
      lines.push('[COMPATIBILITY & ANTI-MISLEADING NOTES]');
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
        <div class="viz-slot-card ${item ? 'is-filled' : ''}">
          <div class="viz-slot-top">
            <span class="viz-slot-dim">${String(dimDef.order).padStart(2, '0')}. ${escapeHtml(dimDef.name)}</span>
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
              ? `<div class="viz-slot-name">${escapeHtml(item.name)}</div>
                 <div class="viz-slot-meta">${escapeHtml(item.id)} · ${escapeHtml(item.aliases[0] || '')}</div>`
              : `<div class="viz-slot-empty">未选择该维度槽位（留空则由 AI 按数据特征自动选型）</div>`
          }
        </div>
      `;
    }).join('');

    const presetBtns = Object.entries(VIZ_PRESETS)
      .map(([key, p]) => `<button type="button" class="btn-outline" style="padding:4px 9px;font-size:11.5px;" data-viz-preset="${key}">${escapeHtml(p.label)}</button>`)
      .join('');

    const conflictHtml =
      filledCount < 2
        ? `<div class="composer-conflicts is-clean"><strong>防误区与兼容性检查：</strong>当前已选 ${filledCount}/5 个维度。选择 2 个以上维度将自动检测受众门槛断层、面积编码过载、构成重复与时间轴歧义。</div>`
        : warnings.length === 0
        ? `<div class="composer-conflicts is-clean"><strong>兼容性检查通过（0 冲突）：</strong>当前 ${filledCount}/5 维度视觉编码互补、读图门槛一致，可直接复制总控可视化 Prompt 投入生产（当前色板：${escapeHtml(PALETTE_LABELS[state.paletteMode])}）。</div>`
        : `<div class="composer-conflicts"><strong>检测到 ${warnings.length} 项搭配冲突提醒：</strong><ul>${warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul></div>`;

    document.getElementById('recipe-modal').innerHTML = `
      <div class="detail-header">
        <div>
          <h2 class="detail-title" style="font-size:20px;">五维数据叙事配方组合器（${filledCount}/5）</h2>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">正交组合 对比趋势 × 分布相关 × 层级流向 × 网络结构 × 时空信息图，自动排查受众断层与视觉编码过载</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" class="btn-outline" id="recipe-clear-all">清空配方</button>
          <button type="button" class="detail-close" id="close-recipe-btn" aria-label="关闭">×</button>
        </div>
      </div>
      <div style="padding:10px 20px 0;display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">快捷数据叙事预设：</span>
        ${presetBtns}
      </div>
      <div class="composer-body">
        <div class="viz-slot-grid">${slotsHtml}</div>
        <div>
          ${conflictHtml}
          <div class="detail-section invocation-panel" style="margin-top:0;">
            <h3>
              <span>五维总控 AI 可视化规范指令</span>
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

      if (target.dataset.paletteMode) {
        state.paletteMode = target.dataset.paletteMode;
        applyVizSettings();
        renderActiveChips(getFilteredItems().length);
        if (document.getElementById('recipe-backdrop')?.classList.contains('open')) {
          renderRecipeModal();
        }
        return;
      }
      if (target.dataset.guidesOverlay) {
        state.showGuides = target.dataset.guidesOverlay === 'on';
        renderGrid();
        return;
      }
      if (target.dataset.vizPreset) {
        const preset = VIZ_PRESETS[target.dataset.vizPreset];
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
        if (it) copyText(it.ai_invocation.prompt, `「${it.name}」AI 调用提示词`);
        return;
      }
      if (target.dataset.copyParams) {
        const it = state.itemById.get(target.dataset.copyParams);
        if (it) copyText(JSON.stringify(it.ai_invocation.parameters, null, 2), `「${it.name}」编码参数`);
        return;
      }
      if (target.id === 'toggle-detail-guides') {
        state.detailShowGuides = !state.detailShowGuides;
        const frame = document.getElementById('detail-stage-frame');
        if (frame) frame.classList.toggle('show-viz-guides', state.detailShowGuides);
        target.textContent = state.detailShowGuides ? '隐藏编码与防误区标注' : '显示编码与防误区标注';
        return;
      }
      if (target.id === 'recipe-clear-all') {
        SLOT_ORDER.forEach((k) => {
          state.recipe[k] = null;
        });
        updateRecipeButton();
        renderGrid();
        renderRecipeModal();
        showToast('已清空五维数据叙事配方');
        return;
      }
      if (target.id === 'recipe-copy-master') {
        copyText(buildMasterPrompt(state.recipe), '五维信息可视化总控 AI Prompt');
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
            schema: 'domain-instance-gallery/viz-story-recipe/v1',
            generated_at: new Date().toISOString(),
            palette_mode: state.paletteMode,
            slots,
            warnings: analyzeRecipe(state.recipe),
            master_prompt: buildMasterPrompt(state.recipe),
          },
          'viz-story-recipe-v1.json'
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

  window.__VIZ_APP_API__ = {
    VIZ_PRESETS,
    PALETTE_LABELS,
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

      document.getElementById('delivery-badge').textContent = `完整交付 · ${state.items.length} 矢量样本`;
      document.getElementById('footer-delivery').textContent = contract.delivery_note;
      document.getElementById('footer-boundary').textContent = contract.validation_boundary;

      applyVizSettings();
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

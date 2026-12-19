(function () {
  'use strict';

  const FLOW_PRESETS = {
    'strategy-deck': [
      'dp-slide-hero-title',
      'dp-slide-exec-summary',
      'dp-slide-kpi-hero',
      'dp-slide-chart-insight',
      'dp-slide-timeline-roadmap',
      'dp-slide-quote-cta',
    ],
    'pitch-deck': [
      'dp-slide-hero-title',
      'dp-slide-agenda-toc',
      'dp-slide-exec-summary',
      'dp-slide-device-mockup',
      'dp-slide-case-spotlight',
      'dp-slide-kpi-hero',
      'dp-slide-pricing-tiers',
      'dp-slide-layered-architecture',
      'dp-slide-team-grid',
      'dp-slide-quote-cta',
    ],
    'tech-review': [
      'dp-slide-hero-title',
      'dp-slide-agenda-toc',
      'dp-slide-layered-architecture',
      'dp-slide-two-column-compare',
      'dp-slide-chart-insight',
      'dp-slide-timeline-roadmap',
      'dp-slide-quote-cta',
    ],
    'product-launch': [
      'dp-brief-exec-memo',
      'dp-brief-prd-onepager',
      'dp-report-architecture-rfc',
      'dp-brief-project-status',
    ],
    'commercial-proposal': [
      'dp-profile-proposal-cover',
      'dp-formal-sow-deliverables',
      'dp-formal-invoice-quote',
      'dp-formal-contract-clauses',
    ],
    'academic-course': [
      'dp-report-two-col-academic',
      'dp-report-cornell-handout',
      'dp-report-exam-worksheet',
      'dp-profile-academic-cv',
    ],
    'incident-ops': [
      'dp-brief-postmortem-rca',
      'dp-formal-meeting-minutes',
      'dp-formal-policy-memo',
      'dp-news-sop-checklist',
    ],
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
    showGridOverlay: false,
    detailShowGrid: true,
    compareIds: [],
    flowIds: [], // ordered array of item IDs (allows building multi-page sequence)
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
          fetch('../galleries/document-and-presentation/contract.json', { cache: 'no-store' }),
          fetch('../galleries/document-and-presentation/items.json', { cache: 'no-store' }),
          fetch('../galleries/document-and-presentation/assets-manifest.json', { cache: 'no-store' }),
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
    if (window.__DP_GALLERY_DATA__) {
      return window.__DP_GALLERY_DATA__;
    }
    throw new Error('无法加载文档与演示版式图鉴数据');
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
        <span>全部六大本体</span>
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
      : '全部六大文档与演示本体';

    document.getElementById('result-meta').innerHTML = `
      当前视图：<strong>${escapeHtml(scopeLabel)}</strong> · 显示 <strong>${filteredCount}</strong> / ${state.items.length} 条本地实时版式原型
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

    document.querySelectorAll('[data-grid-overlay]').forEach((btn) => {
      btn.classList.toggle('is-active', (btn.dataset.gridOverlay === 'on') === state.showGridOverlay);
    });

    const grid = document.getElementById('item-grid');
    grid.classList.toggle('show-dp-grid', state.showGridOverlay);

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 10px;font-weight:700;color:var(--ink);">没有同时满足当前条件的版式原型</p>
          <p style="margin:0 0 14px;font-size:13px;">可以放宽切面组合或清空关键词，重新探索全部 ${state.items.length} 条版式实例。</p>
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
        const flowCount = state.flowIds.filter((id) => id === item.id).length;
        const facetTags = ['aspect', 'density', 'reading_mode']
          .map((k) => `<span class="mini-facet">${escapeHtml(facetDefs[k].values[item.facets[k]])}</span>`)
          .join('');

        return `
          <article class="item-card" data-item-id="${item.id}">
            <div class="item-card-stage" data-open-detail="${item.id}">
              ${window.DPSpecimens.render(item.asset_ref)}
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
                <button type="button" class="card-btn card-btn-scheme ${flowCount > 0 ? 'is-in-scheme' : ''}" data-add-flow="${item.id}" title="加入多页演示/文档流">
                  ${flowCount > 0 ? `流 +${flowCount}` : '+ 加入流'}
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
          <button type="button" class="btn-outline" data-add-flow="${item.id}">+ 加入多页流</button>
          <button type="button" class="btn-outline" data-toggle-compare="${item.id}">
            ${inCompare ? '已加入对比 ✓' : '+ 加入对比'}
          </button>
          <button type="button" class="detail-close" id="close-detail-btn" aria-label="关闭">×</button>
        </div>
      </div>

      <div class="detail-body">
        <div>
          <div class="detail-stage-card">
            <div id="detail-stage-frame" class="detail-stage-frame ${state.detailShowGrid ? 'show-dp-grid' : ''}">
              ${window.DPSpecimens.render(item.asset_ref)}
            </div>
            <div class="detail-stage-toolbar">
              <span>${escapeHtml(manifest?.focus_note || '原生实时版式原型')}</span>
              <button type="button" class="btn-outline" id="toggle-detail-grid" style="padding:4px 9px;font-size:11.5px;">
                ${state.detailShowGrid ? '隐藏栏格标注层' : '显示栏格标注层'}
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
            <h3>典型 AI 生产场景</h3>
            <ul class="feature-list">
              ${item.production_use_cases.map((u) => `<li>${escapeHtml(u)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div>
          <div class="detail-section invocation-panel">
            <h3>
              <span>生产级 AI 调用面板</span>
              <button type="button" class="btn-accent" style="padding:5px 11px;font-size:12px;" data-copy-prompt="${item.id}">一键复制调用提示词</button>
            </h3>
            <div class="prompt-box">${escapeHtml(item.ai_invocation.prompt)}</div>
            <div class="guardrail-box">
              <strong>防跑偏约束：</strong>${escapeHtml(item.ai_invocation.negative_guardrails)}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">核心版式规格与参数</span>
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
              ? `<div class="detail-section"><h3>推荐配套版式组合</h3><div class="relation-pills">${pairsHtml}</div></div>`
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
        showToast('最多同时并列对比 4 个版式');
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
      showToast('请至少选择 2 个版式进行并列对比');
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
            <div class="compare-col-stage show-dp-grid">${window.DPSpecimens.render(item.asset_ref)}</div>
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
          <h2 class="detail-title" style="font-size:20px;">版式并列对比（${items.length} 项 · 黄色切面为差异项）</h2>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">自动开启栏格透视，直观对比画幅比例、空间结构与阅读方式差异</div>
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

  /* ==================== Multi-Page Deck / Document Flow Composer ==================== */
  function updateFlowButton() {
    const btn = document.getElementById('open-flow-top');
    if (btn) btn.textContent = `多页流编排 (${state.flowIds.length})`;
  }

  function addToFlow(itemId) {
    if (!state.itemById.has(itemId)) return;
    if (state.flowIds.length >= 16) {
      showToast('单次最多编排 16 页');
      return;
    }
    state.flowIds.push(itemId);
    updateFlowButton();
    renderGrid();
    showToast(`已加入第 ${state.flowIds.length} 页：${state.itemById.get(itemId).name}`);
    if (document.getElementById('flow-backdrop')?.classList.contains('open')) renderFlowModal();
  }

  function analyzeFlow(flowItems) {
    const warnings = [];
    if (flowItems.length < 2) return warnings;
    const aspects = new Set(flowItems.map((it) => it.facets.aspect));
    if (aspects.size > 1) {
      const labels = Array.from(aspects).map((a) => state.contract.facets.aspect.values[a]);
      warnings.push(`当前序列混用了不同画幅（${labels.join(' + ')}）。若用于同一份 PPT/PDF 交付，建议统一画幅；若作为多件套配套文档包（如 PPT + 一页纸），可忽略此提示。`);
    }
    const allSlides = flowItems.every((it) => it.dimension === 'slide');
    if (allSlides && flowItems.length >= 4) {
      if (flowItems[0].id !== 'dp-slide-hero-title') {
        warnings.push('当前全幻灯片序列未以「宣言式封面页」开头，建议在首页放置定调封面。');
      }
      if (flowItems[flowItems.length - 1].id !== 'dp-slide-quote-cta') {
        warnings.push('当前全幻灯片序列未以「金句引述与行动收束页」结尾，建议增加明确 Next Step 收束页。');
      }
    }
    // 连续重复页型检测
    const dupPages = [];
    for (let i = 1; i < flowItems.length; i++) {
      if (flowItems[i].id === flowItems[i - 1].id) {
        dupPages.push(`P${i}-P${i + 1}（${flowItems[i].name}）`);
      }
    }
    if (dupPages.length > 0) {
      warnings.push(`相邻页面连续重复同一版式（${dupPages.join('、')}），容易造成视觉疲劳，建议插入过渡页或切换版式节奏。`);
    }
    // 幻灯片高密度连续疲劳检测
    if (allSlides && flowItems.length >= 3) {
      let denseStreak = 0;
      let maxDenseStreak = 0;
      for (const it of flowItems) {
        if (it.facets.density === 'dense') { denseStreak++; maxDenseStreak = Math.max(maxDenseStreak, denseStreak); }
        else denseStreak = 0;
      }
      if (maxDenseStreak >= 3) {
        warnings.push(`连续出现 ${maxDenseStreak} 页高信息密度幻灯片，现场演讲易导致观众认知过载，建议穿插留白过渡页或大数字 KPI 页缓和节奏。`);
      }
    }
    return warnings;
  }

  function buildFlowMasterPrompt(flowItems) {
    if (flowItems.length === 0) {
      return '// 请先点击卡片上的「+ 加入流」或使用顶部快捷预设，系统将自动生成逐页结构化 AI 版式大纲。';
    }
    const lines = [
      '=== MULTI-PAGE DOCUMENT / DECK LAYOUT SPECIFICATION ===',
      `Total Pages: ${flowItems.length}`,
      `Sequence: ${flowItems.map((it, idx) => `P${idx + 1}:${it.id}`).join(' -> ')}`,
      '',
      '[PAGE-BY-PAGE LAYOUT BLUEPRINT]',
    ];
    flowItems.forEach((it, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      lines.push(`Page ${num} — ${it.name} (${it.aliases[0] || it.id}):`);
      lines.push(`  Prompt: ${it.ai_invocation.prompt}`);
      lines.push(`  Guardrail: ${it.ai_invocation.negative_guardrails}`);
    });
    return lines.join('\n');
  }

  function renderFlowModal() {
    const flowItems = state.flowIds.map((id) => state.itemById.get(id)).filter(Boolean);
    const warnings = analyzeFlow(flowItems);
    const masterPrompt = buildFlowMasterPrompt(flowItems);

    const listHtml =
      flowItems.length === 0
        ? `<div class="empty-state" style="padding:36px 20px;">
            <p style="margin:0 0 10px;font-weight:700;color:var(--ink);">尚未添加任何页面</p>
            <p style="margin:0 0 14px;font-size:12.5px;">可以直接载入下方经典骨架，或在主列表中点击「+ 加入流」自由拼接。</p>
            <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn-primary" data-flow-preset="strategy-deck">6 页战略汇报流</button>
              <button type="button" class="btn-outline" data-flow-preset="pitch-deck">10 页融资路演流</button>
              <button type="button" class="btn-outline" data-flow-preset="tech-review">7 页技术评审流</button>
              <button type="button" class="btn-outline" data-flow-preset="product-launch">产品研发 4 件套</button>
              <button type="button" class="btn-outline" data-flow-preset="commercial-proposal">商务签约 4 件套</button>
              <button type="button" class="btn-outline" data-flow-preset="academic-course">学术教学 4 件套</button>
              <button type="button" class="btn-outline" data-flow-preset="incident-ops">运维复盘 4 件套</button>
            </div>
          </div>`
        : `<div class="flow-sequence-list">${flowItems
            .map(
              (item, idx) => `
              <div class="flow-step-card">
                <div class="flow-step-num">P${String(idx + 1).padStart(2, '0')}</div>
                <div class="flow-step-thumb">${window.DPSpecimens.render(item.asset_ref)}</div>
                <div class="flow-step-info">
                  <div style="font-weight:700;font-size:13.5px;">${escapeHtml(item.name)}</div>
                  <div style="font-family:var(--font-mono);font-size:10.5px;color:var(--ink-muted);">${escapeHtml(item.id)} · ${escapeHtml(state.contract.facets.aspect.values[item.facets.aspect])}</div>
                </div>
                <div class="flow-step-actions">
                  <button type="button" class="flow-mini-btn" data-flow-up="${idx}" ${idx === 0 ? 'disabled' : ''}>↑</button>
                  <button type="button" class="flow-mini-btn" data-flow-down="${idx}" ${idx === flowItems.length - 1 ? 'disabled' : ''}>↓</button>
                  <button type="button" class="flow-mini-btn" data-flow-remove="${idx}">移除</button>
                </div>
              </div>
            `
            )
            .join('')}</div>`;

    const warnHtml =
      flowItems.length < 2
        ? `<div class="composer-conflicts is-clean"><strong>序列结构检查：</strong>已编排 ${flowItems.length} 页。添加 2 页以上将自动检查画幅一致性与开篇/收束完整度。</div>`
        : warnings.length === 0
        ? `<div class="composer-conflicts is-clean"><strong>序列结构检查通过（0 警告）：</strong>当前 ${flowItems.length} 页画幅统一、结构完整，可直接复制总控版式指令投喂 AI。</div>`
        : `<div class="composer-conflicts"><strong>结构提醒（${warnings.length}）：</strong><ul>${warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul></div>`;

    document.getElementById('flow-modal').innerHTML = `
      <div class="detail-header">
        <div>
          <h2 class="detail-title" style="font-size:20px;">多页演示与文档流编排面板（${flowItems.length} 页）</h2>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">按顺序拼接多页 PPT 骨架或配套文档包，自动校验画幅与结构完整性并生成逐页 AI 规范</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" class="btn-outline" id="flow-clear-all">清空序列</button>
          <button type="button" class="detail-close" id="close-flow-btn" aria-label="关闭">×</button>
        </div>
      </div>
      <div class="composer-body">
        <div>${listHtml}</div>
        <div>
          ${warnHtml}
          <div class="detail-section invocation-panel" style="margin-top:0;">
            <h3>
              <span>逐页版式总控 AI Prompt</span>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn-outline" id="flow-export-json" style="padding:4px 9px;font-size:11.5px;">导出 JSON</button>
                <button type="button" class="btn-accent" id="flow-copy-master" style="padding:4px 10px;font-size:11.5px;">一键复制</button>
              </div>
            </h3>
            <div class="prompt-box" style="max-height:380px;overflow-y:auto;">${escapeHtml(masterPrompt)}</div>
          </div>
        </div>
      </div>
    `;
  }

  function openFlowModal() {
    renderFlowModal();
    document.getElementById('flow-backdrop').classList.add('open');
  }

  function closeFlowModal() {
    document.getElementById('flow-backdrop').classList.remove('open');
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
    document.getElementById('open-flow-top').addEventListener('click', openFlowModal);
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
        if (e.target.id === 'flow-backdrop') closeFlowModal();
        return;
      }

      if (target.dataset.gridOverlay) {
        state.showGridOverlay = target.dataset.gridOverlay === 'on';
        renderGrid();
        return;
      }
      if (target.dataset.flowPreset) {
        const preset = FLOW_PRESETS[target.dataset.flowPreset];
        if (preset) {
          state.flowIds = [...preset];
          updateFlowButton();
          renderGrid();
          openFlowModal();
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
      if (target.dataset.addFlow) {
        e.stopPropagation();
        addToFlow(target.dataset.addFlow);
        return;
      }
      if (target.dataset.flowUp !== undefined) {
        const idx = Number(target.dataset.flowUp);
        if (idx > 0) {
          [state.flowIds[idx - 1], state.flowIds[idx]] = [state.flowIds[idx], state.flowIds[idx - 1]];
          renderFlowModal();
        }
        return;
      }
      if (target.dataset.flowDown !== undefined) {
        const idx = Number(target.dataset.flowDown);
        if (idx < state.flowIds.length - 1) {
          [state.flowIds[idx + 1], state.flowIds[idx]] = [state.flowIds[idx], state.flowIds[idx + 1]];
          renderFlowModal();
        }
        return;
      }
      if (target.dataset.flowRemove !== undefined) {
        state.flowIds.splice(Number(target.dataset.flowRemove), 1);
        updateFlowButton();
        renderGrid();
        renderFlowModal();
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
        if (it) copyText(JSON.stringify(it.ai_invocation.parameters, null, 2), `「${it.name}」版式规格参数`);
        return;
      }
      if (target.id === 'toggle-detail-grid') {
        state.detailShowGrid = !state.detailShowGrid;
        const frame = document.getElementById('detail-stage-frame');
        if (frame) frame.classList.toggle('show-dp-grid', state.detailShowGrid);
        target.textContent = state.detailShowGrid ? '隐藏栏格标注层' : '显示栏格标注层';
        return;
      }
      if (target.id === 'flow-clear-all') {
        state.flowIds = [];
        updateFlowButton();
        renderGrid();
        renderFlowModal();
        showToast('已清空多页流');
        return;
      }
      if (target.id === 'flow-copy-master') {
        const flowItems = state.flowIds.map((id) => state.itemById.get(id)).filter(Boolean);
        copyText(buildFlowMasterPrompt(flowItems), '多页版式总控 AI Prompt');
        return;
      }
      if (target.id === 'flow-export-json') {
        const flowItems = state.flowIds.map((id) => state.itemById.get(id)).filter(Boolean);
        downloadJson(
          {
            schema: 'domain-instance-gallery/layout-flow/v1',
            generated_at: new Date().toISOString(),
            pages: flowItems.map((it, idx) => ({
              page: idx + 1,
              id: it.id,
              name: it.name,
              aspect: it.facets.aspect,
              prompt: it.ai_invocation.prompt,
              parameters: it.ai_invocation.parameters,
            })),
            warnings: analyzeFlow(flowItems),
            master_prompt: buildFlowMasterPrompt(flowItems),
          },
          'layout-flow-v1.json'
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
      if (target.id === 'close-flow-btn') {
        closeFlowModal();
        return;
      }
      if (target.dataset.openDetail) {
        if (document.getElementById('flow-backdrop')?.classList.contains('open')) closeFlowModal();
        openDetail(target.dataset.openDetail);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeFlowModal();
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

  window.__DP_APP_API__ = {
    FLOW_PRESETS,
    analyzeFlow,
    buildFlowMasterPrompt,
    getState: () => state,
  };

  loadData()
    .then(({ contract, items, manifest }) => {
      state.contract = contract;
      state.items = items.items || [];
      state.items.forEach((it) => state.itemById.set(it.id, it));
      (manifest.assets || []).forEach((a) => state.manifestByRef.set(a.asset_ref, a));

      document.getElementById('delivery-badge').textContent = `完整交付 · ${state.items.length} 版式`;
      document.getElementById('footer-delivery').textContent = contract.delivery_note;
      document.getElementById('footer-boundary').textContent = contract.validation_boundary;

      renderFacetFilters();
      renderGrid();
      renderCompareDock();
      updateFlowButton();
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

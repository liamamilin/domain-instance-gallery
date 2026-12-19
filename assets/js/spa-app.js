(function () {
  'use strict';

  const SLOT_ORDER = [
    'desk-ergonomics',
    'studio-lighting',
    'exhibition-flow',
    'acoustic-staging',
    'spatial-antipatterns',
  ];

  const SPA_PRESETS = {
    'solo-youtube-studio': {
      label: '一人居家口播棚',
      slots: {
        'desk-ergonomics': 'spa-dsk-command-studio-desk',
        'studio-lighting': 'spa-lgt-rembrandt-45',
        'exhibition-flow': null,
        'acoustic-staging': 'spa-stg-camera-depth-rule',
        'spatial-antipatterns': null,
      },
    },
    'deep-work-study': {
      label: '极简深度工作书房',
      slots: {
        'desk-ergonomics': 'spa-dsk-window-perpendicular',
        'studio-lighting': 'spa-lgt-motivated-practical',
        'exhibition-flow': null,
        'acoustic-staging': 'spa-stg-soft-furnishing-rt60',
        'spatial-antipatterns': null,
      },
    },
    'dual-podcast-room': {
      label: '双人对谈播客室',
      slots: {
        'desk-ergonomics': 'spa-dsk-podcast-face-to-face',
        'studio-lighting': 'spa-lgt-two-cam-interview',
        'exhibition-flow': null,
        'acoustic-staging': 'spa-stg-first-reflection',
        'spatial-antipatterns': null,
      },
    },
    'product-topdown-lab': {
      label: '静物/开箱俯拍工坊',
      slots: {
        'desk-ergonomics': 'spa-dsk-topdown-overhead-rig',
        'studio-lighting': 'spa-lgt-topdown-product-tent',
        'exhibition-flow': null,
        'acoustic-staging': 'spa-stg-multi-angle-triangle',
        'spatial-antipatterns': null,
      },
    },
    'indie-exhibition': {
      label: '独立策展单向展厅',
      slots: {
        'desk-ergonomics': null,
        'studio-lighting': 'spa-lgt-practical-bg-depth',
        'exhibition-flow': 'spa-flw-single-loop',
        'acoustic-staging': 'spa-stg-studio-storage-wall',
        'spatial-antipatterns': null,
      },
    },
    'offline-tech-salon': {
      label: '50人线下技术沙龙',
      slots: {
        'desk-ergonomics': 'spa-dsk-whiteboard-war-room',
        'studio-lighting': 'spa-lgt-three-point',
        'exhibition-flow': 'spa-flw-salon-stage-mingle',
        'acoustic-staging': 'spa-stg-u-shape-seminar',
        'spatial-antipatterns': null,
      },
    },
    'third-place-cafe': {
      label: '动静梯度第三空间',
      slots: {
        'desk-ergonomics': 'spa-dsk-reading-lounge-corner',
        'studio-lighting': 'spa-lgt-motivated-practical',
        'exhibition-flow': 'spa-flw-cafe-third-place',
        'acoustic-staging': 'spa-stg-open-office-buffer',
        'spatial-antipatterns': null,
      },
    },
    'hybrid-war-room': {
      label: '混合会议作战室',
      slots: {
        'desk-ergonomics': 'spa-dsk-whiteboard-war-room',
        'studio-lighting': 'spa-lgt-three-point',
        'exhibition-flow': 'spa-flw-workshop-breakout',
        'acoustic-staging': 'spa-stg-hybrid-meeting-cam',
        'spatial-antipatterns': null,
      },
    },
  };

  const ROOM_SCALE_LABELS = {
    compact: '紧凑 9㎡（3×3m · 极限净距）',
    standard: '标准 20㎡（5×4m · 舒适书房/影棚）',
    spacious: '宽敞 45㎡+（8×6m · 展厅/沙龙/大棚）',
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
    roomScale: 'standard',
    showRisk: false,
    detailShowRisk: true,
    compareIds: [],
    recipe: {
      'desk-ergonomics': null,
      'studio-lighting': null,
      'exhibition-flow': null,
      'acoustic-staging': null,
      'spatial-antipatterns': null,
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
          fetch('../galleries/spatial-and-lighting/contract.json', { cache: 'no-store' }),
          fetch('../galleries/spatial-and-lighting/items.json', { cache: 'no-store' }),
          fetch('../galleries/spatial-and-lighting/assets-manifest.json', { cache: 'no-store' }),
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
    if (window.__SPA_GALLERY_DATA__) {
      return window.__SPA_GALLERY_DATA__;
    }
    throw new Error('无法加载空间、布光与动线布局图鉴数据');
  }

  function applyToolbarState() {
    document.querySelectorAll('[data-room-scale]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.roomScale === state.roomScale);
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
        item.clearance_note || '',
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
        <span>全部五大空间与布光本体</span>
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
      : '全部五大空间与布光本体';

    document.getElementById('result-meta').innerHTML = `
      当前视图：<strong>${escapeHtml(scopeLabel)}</strong> · 显示 <strong>${filteredCount}</strong> / ${state.items.length} 张俯视平面图 · 尺度试算：<strong>${escapeHtml(ROOM_SCALE_LABELS[state.roomScale] || state.roomScale)}</strong>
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
    grid.classList.toggle('show-spa-risk', state.showRisk);

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 10px;font-weight:700;color:var(--ink);">没有同时满足当前条件的空间、布光或动线布局</p>
          <p style="margin:0 0 14px;font-size:13px;">可以放宽切面筛选或清空关键词，重新浏览全部 ${state.items.length} 张 2D 俯视平面图。</p>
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
        const facetTags = ['footprint_scale', 'light_control', 'risk_profile']
          .map((k) => `<span class="mini-facet">${escapeHtml(facetDefs[k].values[item.facets[k]])}</span>`)
          .join('');

        return `
          <article class="item-card" data-item-id="${item.id}">
            <div class="item-card-stage spa-stage-override" data-open-detail="${item.id}">
              ${window.SpaSpecimens.render(item.asset_ref, {
                roomScale: state.roomScale,
                clearanceNote: item.clearance_note,
              })}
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
                <button type="button" class="card-btn card-btn-scheme ${inRecipe ? 'is-in-scheme' : ''}" data-toggle-recipe="${item.id}" title="加入五维空间方案">
                  ${inRecipe ? '方案中 ✓' : '+ 方案'}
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
            ${inRecipe ? '已在方案中 ✓' : '+ 加入空间方案'}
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
            <div id="detail-stage-frame" class="detail-stage-frame spa-detail-frame ${state.detailShowRisk ? 'show-spa-risk' : ''}">
              ${window.SpaSpecimens.render(item.asset_ref, {
                roomScale: state.roomScale,
                clearanceNote: item.clearance_note,
              })}
            </div>
            <div class="detail-stage-toolbar">
              <span>${escapeHtml(manifest?.focus_note || '2D 俯视平面几何样本')} · ${escapeHtml(ROOM_SCALE_LABELS[state.roomScale] || state.roomScale)}</span>
              <button type="button" class="btn-outline" id="toggle-detail-risk" style="padding:4px 9px;font-size:11.5px;">
                ${state.detailShowRisk ? '隐藏净距/隐患透视层' : '显示净距/隐患透视层'}
              </button>
            </div>
          </div>

          <div class="detail-section">
            <h3>2D 几何结构与净距/光路特征</h3>
            <p style="margin:0 0 10px;font-size:13.5px;color:var(--ink-secondary);">${escapeHtml(item.summary)}</p>
            <ul class="feature-list">
              ${item.distinguishing_features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>
            <div class="item-card-facets" style="margin-top:12px;">${facetsHtml}</div>
          </div>

          <div class="detail-section">
            <h3>典型空间与拍摄落地场景</h3>
            <ul class="feature-list">
              ${item.production_use_cases.map((u) => `<li>${escapeHtml(u)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div>
          <div class="detail-section invocation-panel">
            <h3>
              <span>生产级 AI 空间/布光与动线规划面板</span>
              <button type="button" class="btn-accent" style="padding:5px 11px;font-size:12px;" data-copy-prompt="${item.id}">一键复制规划 Prompt</button>
            </h3>
            <div class="prompt-box">${escapeHtml(item.ai_invocation.prompt)}</div>
            <div class="guardrail-box">
              <strong>净距红线与避坑约束：</strong>${escapeHtml(item.ai_invocation.negative_guardrails)}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">核心尺寸、角度与光声参数</span>
              <button type="button" class="btn-outline" style="padding:3px 8px;font-size:11px;" data-copy-params="${item.id}">复制参数 JSON</button>
            </div>
            <table class="param-table"><tbody>${paramsRows}</tbody></table>
          </div>

          <div class="detail-section">
            <h3>双向易混空间/光位对照（${(item.relations.contrasts_with || []).length}）</h3>
            ${contrastsHtml}
          </div>

          ${
            pairsHtml
              ? `<div class="detail-section"><h3>推荐配套空间与声光模块</h3><div class="relation-pills">${pairsHtml}</div></div>`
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
        showToast('最多同时并列对比 4 张空间与布光平面图');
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
      showToast('请至少选择 2 张空间/布光平面图进行并列对比');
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
            <div class="compare-col-stage spa-compare-stage show-spa-risk">${window.SpaSpecimens.render(item.asset_ref, {
              roomScale: state.roomScale,
              clearanceNote: item.clearance_note,
            })}</div>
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
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">自动开启净距/隐患透视层，同步响应当前房间尺度（${escapeHtml(ROOM_SCALE_LABELS[state.roomScale] || state.roomScale)}）</div>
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

  /* ==================== 5-Slot Spatial Plan Composer ==================== */
  function countFilledSlots(recipeObj = state.recipe) {
    return SLOT_ORDER.filter((k) => Boolean(recipeObj[k])).length;
  }

  function updateRecipeButton() {
    const btn = document.getElementById('open-recipe-top');
    if (btn) btn.textContent = `五维空间方案 (${countFilledSlots()}/5)`;
  }

  function toggleRecipeSlot(itemId) {
    const item = state.itemById.get(itemId);
    if (!item) return;
    const dim = item.dimension;
    if (state.recipe[dim] === itemId) {
      state.recipe[dim] = null;
      showToast(`已从空间方案移除「${item.name}」`);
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

  function analyzeRecipe(recipeObj = state.recipe, roomScale = state.roomScale) {
    const warnings = [];
    const desk = recipeObj['desk-ergonomics'];
    const light = recipeObj['studio-lighting'];
    const flow = recipeObj['exhibition-flow'];
    const stage = recipeObj['acoustic-staging'];
    const trap = recipeObj['spatial-antipatterns'];

    // 1. Spatial anti-pattern red flag
    if (trap) {
      const trapItem = state.itemById.get(trap);
      warnings.push(
        `空间/布光反模式红牌预警：当前方案放入了排雷反面案例「${trapItem ? trapItem.name : trap}」，该维度仅用于自检排雷，切勿直接按此施工或布景。`
      );
    }

    // 2. Large-footprint lighting plots (Book Light / Green Screen) inside a compact 9 sqm room
    if (roomScale === 'compact' && (light === 'spa-lgt-book-light' || light === 'spa-lgt-green-screen-even')) {
      warnings.push(
        '紧凑 9㎡ 空间超限预警：「书本双层柔光阵」或「绿幕前后分离均光阵」需要 ≥4.5–5m 进深与 2m 灯阵占地，在 3×3m 紧凑小房中无法展开且会触发严重绿溢色，建议改用「小房间 2.5m 对角口播布光」或「暗调黑旗负补光」。'
      );
    }

    // 3. Hall-scale circulation or seminar layouts forced into a compact 9 sqm room
    if (
      roomScale === 'compact' &&
      (flow === 'spa-flw-hub-and-spoke' ||
        flow === 'spa-flw-single-loop' ||
        stage === 'spa-stg-u-shape-seminar' ||
        stage === 'spa-stg-fishbowl-circle')
    ) {
      warnings.push(
        '面积门槛不匹配：当前试算尺度为 9㎡ 紧凑单间，无法容纳大型展厅动线或 16+ 人 U 型/鱼缸研讨阵，请切换至 45㎡+ 场馆尺度或改选单人/双人书房布局。'
      );
    }

    // 4. Dual-monitor coder cockpit paired with Butterfly/Clamshell 0-degree front beauty plot
    if (desk === 'spa-dsk-dual-coder-cockpit' && light === 'spa-lgt-butterfly-clamshell') {
      warnings.push(
        '屏幕溢光与中轴遮挡冲突：「双屏横竖工程驾驶舱」的大面积高亮显示器会占据 0° 正面轴线并向人脸投射冷白屏幕光，与「蝴蝶/贝壳正面柔光阵」及胸前下反光板位置打架，建议改用「口播剪辑一体桌 + 45° 侧主灯」。'
      );
    }

    // 5. Overhead flatlay top-down rig paired with Rembrandt / Split side portrait lighting
    if (
      desk === 'spa-dsk-topdown-overhead-rig' &&
      (light === 'spa-lgt-rembrandt-45' || light === 'spa-lgt-split-chiaroscuro')
    ) {
      warnings.push(
        '俯拍光路错配：「俯拍开箱/手绘垂直机位」需要大面积对面 45° 或顶部柔光以避免手部浓重硬影，搭配高反差「伦勃朗/90° 分裂侧光」会导致桌面产品半边死黑，建议改用「静物顶柔光双轮廓阵」。'
      );
    }

    // 6. Two-person face-to-face podcast desk paired with solo eye-level teleprompter axis
    if (desk === 'spa-dsk-podcast-face-to-face' && stage === 'spa-stg-eye-level-teleprompter') {
      warnings.push(
        '视轴逻辑冲突：「双人对谈播客桌」要求两位嘉宾彼此自然眼神交流，而「单人提词器零偏视轴线」强制直视镜头读稿；双人访谈应改用「双人 180° 轴线交叉布光 + 声学第一反射点治理」。'
      );
    }

    // 7. Motivated natural window lighting paired with Green-Screen even studio lighting
    if (light === 'spa-lgt-green-screen-even' && desk === 'spa-dsk-window-perpendicular') {
      warnings.push(
        '自然光波动污染绿幕：「绿幕前后分离均光阵」要求全幕亮度差严控在 ±0.5 EV 内且色温绝对恒定，与「垂窗自然采光工位」随云层变化的太阳光冲突，抠像录制时必须拉死全遮光帘。'
      );
    }

    // 8. 1.2m Micro alcove niche paired with 1:2 camera depth separation rule
    if (desk === 'spa-dsk-micro-alcove-niche' && stage === 'spa-stg-camera-depth-rule') {
      warnings.push(
        '纵深几何冲突：「1.2m 嵌入式壁龛微书房」三面贴墙封闭，无法在常规朝向下拉开「机位—人物—背景 1:2 景深分离」，若需拍摄口播请改用「小房间对角线布光」或将椅子转向房间开阔内侧。'
      );
    }

    return warnings;
  }

  function buildMasterPrompt(recipeObj = state.recipe, roomScale = state.roomScale) {
    const filled = SLOT_ORDER.map((k) => ({
      dim: k,
      item: recipeObj[k] ? state.itemById.get(recipeObj[k]) : null,
    })).filter((x) => x.item);

    if (filled.length === 0) {
      return '// 请在左侧卡片点击「+ 方案」或选用顶部 8 套空间预设，系统将自动合成可直接投喂 AI 的五维空间、布光与动线 2D 平面蓝图指令。';
    }

    const warnings = analyzeRecipe(recipeObj, roomScale);
    const lines = [
      '=== 5-DIMENSION SPATIAL, STUDIO LIGHTING & FLOW PLAN ===',
      `Slots Filled: ${filled.length}/5`,
      `Target Room Scale: ${roomScale} (${ROOM_SCALE_LABELS[roomScale] || roomScale})`,
      `Layout IDs: ${filled.map((x) => `${x.dim}=${x.item.id}`).join(' | ')}`,
      '',
      '[2D FLOOR PLAN, LIGHTING PLOT & CLEARANCE SPECS]',
    ];

    for (const { dim, item } of filled) {
      const dimLabel = state.contract.dimensions.find((d) => d.id === dim)?.name || dim;
      lines.push(`- ${dimLabel} — ${item.name} (${item.aliases[0] || item.id}):`);
      lines.push(`  Prompt: ${item.ai_invocation.prompt}`);
      lines.push(`  Clearance Guardrail: ${item.ai_invocation.negative_guardrails}`);
    }

    if (warnings.length > 0) {
      lines.push('');
      lines.push('[SPATIAL & LIGHTING CONFLICT AUDIT]');
      warnings.forEach((w, i) => lines.push(`${i + 1}. ${w}`));
    }

    return lines.join('\n');
  }

  function renderRecipeModal() {
    const warnings = analyzeRecipe(state.recipe, state.roomScale);
    const masterPrompt = buildMasterPrompt(state.recipe, state.roomScale);
    const filledCount = countFilledSlots();

    const slotsHtml = SLOT_ORDER.map((dimId) => {
      const dimDef = state.contract.dimensions.find((d) => d.id === dimId);
      const itemId = state.recipe[dimId];
      const item = itemId ? state.itemById.get(itemId) : null;
      const isTrap = dimId === 'spatial-antipatterns' && Boolean(item);
      return `
        <div class="spa-slot-card ${item ? 'is-filled' : ''} ${isTrap ? 'is-trap-slot' : ''}">
          <div class="spa-slot-top">
            <span class="spa-slot-dim">${String(dimDef.order).padStart(2, '0')}. ${escapeHtml(dimDef.name)}</span>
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
              ? `<div class="spa-slot-name">${escapeHtml(item.name)}</div>
                 <div class="spa-slot-meta">${escapeHtml(item.id)} · ${escapeHtml(item.aliases[0] || '')}</div>`
              : `<div class="spa-slot-empty">${
                  dimId === 'spatial-antipatterns'
                    ? '排雷警戒槽（正常空间方案应保持为空，仅隐患演示时选入）'
                    : '未选择该维度槽位（按空间用途选配桌面/光位/动线/声学）'
                }</div>`
          }
        </div>
      `;
    }).join('');

    const presetBtns = Object.entries(SPA_PRESETS)
      .map(([key, p]) => `<button type="button" class="btn-outline" style="padding:4px 9px;font-size:11.5px;" data-spa-preset="${key}">${escapeHtml(p.label)}</button>`)
      .join('');

    const conflictHtml =
      filledCount < 2 && !state.recipe['spatial-antipatterns']
        ? `<div class="composer-conflicts is-clean"><strong>几何净距与光声兼容性审计：</strong>当前已选 ${filledCount}/5 个槽位。选择 2 个以上将自动排查小房间超限、俯拍光路错配、自然光污染绿幕、壁龛景深不足及反模式红牌。</div>`
        : warnings.length === 0
        ? `<div class="composer-conflicts is-clean"><strong>空间几何闭环通过（0 冲突）：</strong>当前 ${filledCount}/5 维度布局在 ${escapeHtml(ROOM_SCALE_LABELS[state.roomScale] || state.roomScale)} 下净距、光路与声学高度自洽。</div>`
        : `<div class="composer-conflicts"><strong>检测到 ${warnings.length} 项空间/布光冲突预警：</strong><ul>${warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul></div>`;

    document.getElementById('recipe-modal').innerHTML = `
      <div class="detail-header">
        <div>
          <h2 class="detail-title" style="font-size:20px;">五维空间与布光方案组合器（${filledCount}/5）</h2>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">正交组合 书房桌面 × 布光机位 × 展陈动线 × 声学景深，自动拦截净距碰撞与布光陷阱</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" class="btn-outline" id="recipe-clear-all">清空方案</button>
          <button type="button" class="detail-close" id="close-recipe-btn" aria-label="关闭">×</button>
        </div>
      </div>
      <div style="padding:10px 20px 0;display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">快捷空间方案预设：</span>
        ${presetBtns}
      </div>
      <div class="composer-body">
        <div class="spa-slot-grid">${slotsHtml}</div>
        <div>
          ${conflictHtml}
          <div class="detail-section invocation-panel" style="margin-top:0;">
            <h3>
              <span>五维总控 AI 空间平面与布光规划指令</span>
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

      if (target.dataset.roomScale) {
        state.roomScale = target.dataset.roomScale;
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
      if (target.dataset.spaPreset) {
        const preset = SPA_PRESETS[target.dataset.spaPreset];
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
        if (it) copyText(it.ai_invocation.prompt, `「${it.name}」空间规划 Prompt`);
        return;
      }
      if (target.dataset.copyParams) {
        const it = state.itemById.get(target.dataset.copyParams);
        if (it) copyText(JSON.stringify(it.ai_invocation.parameters, null, 2), `「${it.name}」尺寸与光声参数`);
        return;
      }
      if (target.id === 'toggle-detail-risk') {
        state.detailShowRisk = !state.detailShowRisk;
        const frame = document.getElementById('detail-stage-frame');
        if (frame) frame.classList.toggle('show-spa-risk', state.detailShowRisk);
        target.textContent = state.detailShowRisk ? '隐藏净距/隐患透视层' : '显示净距/隐患透视层';
        return;
      }
      if (target.id === 'recipe-clear-all') {
        SLOT_ORDER.forEach((k) => {
          state.recipe[k] = null;
        });
        updateRecipeButton();
        renderGrid();
        renderRecipeModal();
        showToast('已清空五维空间方案');
        return;
      }
      if (target.id === 'recipe-copy-master') {
        copyText(buildMasterPrompt(state.recipe, state.roomScale), '五维空间与布光总控指令');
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
            schema: 'domain-instance-gallery/spatial-lighting-plan/v1',
            generated_at: new Date().toISOString(),
            room_scale: state.roomScale,
            slots,
            warnings: analyzeRecipe(state.recipe, state.roomScale),
            master_prompt: buildMasterPrompt(state.recipe, state.roomScale),
          },
          'spatial-lighting-plan-v1.json'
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

  window.__SPA_APP_API__ = {
    SPA_PRESETS,
    ROOM_SCALE_LABELS,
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

      document.getElementById('delivery-badge').textContent = `完整交付 · ${state.items.length} 空间平面`;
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

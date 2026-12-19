(function () {
  'use strict';

  const ORG_LABELS = {
    lineage_tree: '谱系树',
    orthogonal_matrix: '正交矩阵',
    functional_groups: '功能分组',
  };

  const SUBJECT_LABELS = {
    default: '默认样本',
    portrait: '人物',
    object: '产品/静物',
    scene: '环境/场景',
  };

  const VA_PRESETS = {
    'swiss-editorial': {
      label: '瑞士编辑海报',
      slots: {
        style: 'va-style-swiss-international',
        palette: 'va-palette-swiss-vermilion',
        typography: 'va-type-grotesk-swiss',
        composition: 'va-comp-swiss-modular-grid',
        material: 'va-mat-archival-paper',
        lighting: 'va-light-front-flat',
        form: 'va-form-geometric-pure',
        technique: 'va-tech-flat-vector',
      },
    },
    'wabi-sabi-zen': {
      label: '日式侘寂留白',
      slots: {
        style: 'va-style-japanese-ma',
        palette: 'va-palette-morandi-muted',
        typography: 'va-type-editorial-serif',
        composition: 'va-comp-negative-space',
        material: 'va-mat-woven-fabric',
        lighting: 'va-light-soft-diffused',
        form: 'va-form-organic-biomorphic',
        technique: 'va-tech-ink-wash',
      },
    },
    'cyber-neon-night': {
      label: '赛博霓虹暗夜',
      slots: {
        style: 'va-style-cyberpunk',
        palette: 'va-palette-cyber-acid',
        typography: 'va-type-mono-technical',
        composition: 'va-comp-leading-lines',
        material: 'va-mat-crt-chromatic',
        lighting: 'va-light-dual-multicolor',
        form: 'va-form-straight-orthogonal',
        technique: 'va-tech-photographic-capture',
      },
    },
    'luxury-studio-macro': {
      label: '高定商业棚拍',
      slots: {
        style: 'va-style-studio-product-macro',
        palette: 'va-palette-obsidian-amber',
        typography: 'va-type-editorial-serif',
        composition: 'va-comp-central-symmetry',
        material: 'va-mat-brushed-metal',
        lighting: 'va-light-rembrandt',
        form: 'va-form-geometric-pure',
        technique: 'va-tech-photographic-capture',
      },
    },
    'risograph-zine': {
      label: '孔版独立画册',
      slots: {
        style: 'va-style-risograph-editorial',
        palette: 'va-palette-bauhaus-primary',
        typography: 'va-type-condensed-poster',
        composition: 'va-comp-asymmetric-balance',
        material: 'va-mat-risograph-halftone',
        lighting: 'va-light-soft-diffused',
        form: 'va-form-organic-biomorphic',
        technique: 'va-tech-screenprint',
      },
    },
    'isometric-diorama': {
      label: '微缩等距盒景',
      slots: {
        style: 'va-style-isometric-technical',
        palette: 'va-palette-macaron-pastel',
        typography: 'va-type-humanist-warm',
        composition: 'va-comp-rule-of-thirds',
        material: 'va-mat-matte-clay',
        lighting: 'va-light-soft-diffused',
        form: 'va-form-geometric-pure',
        technique: 'va-tech-isometric-diorama',
      },
    },
    'golden-film-cinema': {
      label: '黄金时刻胶片',
      slots: {
        style: 'va-style-film-analog',
        palette: 'va-palette-terracotta-earth',
        typography: 'va-type-editorial-serif',
        composition: 'va-comp-golden-ratio',
        material: 'va-mat-film-grain',
        lighting: 'va-light-golden-hour',
        form: 'va-form-curve-wave',
        technique: 'va-tech-photographic-capture',
      },
    },
  };

  const state = {
    contract: null,
    items: [],
    itemById: new Map(),
    manifestByRef: new Map(),
    recipesByItemId: new Map(),
    dimension: null,
    branch: null,
    search: '',
    facets: {},
    assetFilter: 'all', // 'all' | 'ready' | 'pending_raster'
    globalSubject: 'default', // 'default' | 'portrait' | 'object' | 'scene'
    detailSubject: 'default',
    compareIds: [],
    composerSlots: {}, // { [dimId]: itemId }
    activeDetailId: null,
    showCompGuides: true,
  };

  /* ==================== Utilities ==================== */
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

  function getItemAssetStatus(item) {
    const m = state.manifestByRef.get(item.asset_ref);
    return m?.status || 'ready';
  }

  /* ==================== Data Loading ==================== */
  async function loadData() {
    if (location.protocol !== 'file:') {
      try {
        const [cRes, iRes, mRes, rRes] = await Promise.all([
          fetch('../galleries/visual-aesthetics/contract.json', { cache: 'no-store' }),
          fetch('../galleries/visual-aesthetics/items.json', { cache: 'no-store' }),
          fetch('../galleries/visual-aesthetics/assets-manifest.json', { cache: 'no-store' }),
          fetch('../galleries/visual-aesthetics/batch-raster-recipes.json', { cache: 'no-store' }),
        ]);
        if (cRes.ok && iRes.ok && mRes.ok) {
          return {
            contract: await cRes.json(),
            items: await iRes.json(),
            manifest: await mRes.json(),
            recipes: rRes.ok ? await rRes.json() : { recipes: [] },
          };
        }
      } catch (_) {}
    }
    if (window.__VA_GALLERY_DATA__) {
      return window.__VA_GALLERY_DATA__;
    }
    throw new Error('无法加载视觉美学图鉴数据文件');
  }

  /* ==================== Filtering ==================== */
  function matchesSearchFacetsAndAsset(item) {
    if (state.assetFilter !== 'all') {
      if (getItemAssetStatus(item) !== state.assetFilter) return false;
    }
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
      if (!matchesSearchFacetsAndAsset(item)) return false;
      if (state.dimension && item.dimension !== state.dimension) return false;
      if (state.branch && item.branch !== state.branch) return false;
      return true;
    });
  }

  /* ==================== Sidebar Navigation ==================== */
  function renderNavTree() {
    const baseMatches = state.items.filter(matchesSearchFacetsAndAsset);
    const totalCount = baseMatches.length;

    const allActive = !state.dimension && !state.branch;
    let html = `
      <button type="button" class="nav-item-btn ${allActive ? 'is-active' : ''}" data-nav-dim="" data-nav-branch="">
        <span>全部八大维度</span>
        <span class="nav-count">${totalCount}/${state.items.length}</span>
      </button>
    `;

    for (const dim of state.contract.dimensions) {
      const dimMatches = baseMatches.filter((x) => x.dimension === dim.id);
      const dimTotal = state.items.filter((x) => x.dimension === dim.id).length;
      const isDimActive = state.dimension === dim.id && !state.branch;
      const isDimDimmed = dimMatches.length === 0;
      const num = String(dim.order || '').padStart(2, '0');

      html += `
        <button type="button" class="nav-item-btn ${isDimActive ? 'is-active' : ''} ${isDimDimmed ? 'is-dimmed' : ''}" data-nav-dim="${dim.id}" data-nav-branch="">
          <span>${num ? num + '. ' : ''}${escapeHtml(dim.name)}<span class="nav-org-tag">${ORG_LABELS[dim.organization] || ''}</span></span>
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

  function syncToolbarPills() {
    document.querySelectorAll('[data-asset-filter]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.assetFilter === state.assetFilter);
    });
    document.querySelectorAll('[data-global-subject]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.globalSubject === state.globalSubject);
    });
  }

  /* ==================== Active Chips & Grid ==================== */
  function renderActiveChips(filteredItems) {
    const dimObj = state.contract.dimensions.find((d) => d.id === state.dimension);
    const branchObj = dimObj?.branches.find((b) => b.id === state.branch);
    const scopeLabel = branchObj
      ? `${dimObj.name} / ${branchObj.name}`
      : dimObj
      ? dimObj.name
      : '全部八大视觉美学维度';

    const readyInView = filteredItems.filter((it) => getItemAssetStatus(it) === 'ready').length;
    const pendingInView = filteredItems.length - readyInView;

    document.getElementById('result-meta').innerHTML = `
      当前视图：<strong>${escapeHtml(scopeLabel)}</strong> · 显示 <strong>${filteredItems.length}</strong> / ${state.items.length} 条（实时 ${readyInView} · 待补光栅 ${pendingInView}）
    `;

    const chips = [];
    if (state.dimension) {
      chips.push(
        `<button type="button" class="active-chip" data-clear-dim="1">${escapeHtml(scopeLabel)} ×</button>`
      );
    }
    if (state.assetFilter !== 'all') {
      chips.push(
        `<button type="button" class="active-chip" data-asset-filter="all">资产: ${state.assetFilter === 'ready' ? '本地实时' : '待补光栅'} ×</button>`
      );
    }
    if (state.globalSubject !== 'default') {
      chips.push(
        `<button type="button" class="active-chip" data-global-subject="default">风格题材: ${escapeHtml(SUBJECT_LABELS[state.globalSubject])} ×</button>`
      );
    }
    if (state.search.trim()) {
      chips.push(
        `<button type="button" class="active-chip" data-clear-search="1">搜索: ${escapeHtml(state.search.trim())} ×</button>`
      );
    }
    for (const [k, v] of Object.entries(state.facets)) {
      if (!v) continue;
      const fdef = state.contract.facets[k];
      chips.push(
        `<button type="button" class="active-chip" data-clear-facet="${k}">${escapeHtml(fdef.label)}: ${escapeHtml(fdef.values[v])} ×</button>`
      );
    }
    if (chips.length > 0) {
      chips.push(`<button type="button" class="sidebar-reset" data-clear-all="1">清空全部筛选</button>`);
    }
    document.getElementById('active-chips').innerHTML = chips.join('');
  }

  function renderGrid() {
    const items = getFilteredItems();
    renderNavTree();
    syncToolbarPills();
    renderActiveChips(items);

    const grid = document.getElementById('item-grid');
    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 10px;font-weight:700;color:var(--ink);">没有同时满足当前条件的实例</p>
          <p style="margin:0 0 14px;font-size:13px;">可以放宽切面组合、切换资产状态或清空关键词，重新探索全部 ${state.items.length} 条视觉美学实例。</p>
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
        const inScheme = state.composerSlots[item.dimension] === item.id;
        const assetStatus = getItemAssetStatus(item);
        const subject = item.dimension === 'style' ? state.globalSubject : 'default';
        const facetTags = ['contrast', 'temperature', 'finish']
          .map((k) => `<span class="mini-facet">${escapeHtml(facetDefs[k].values[item.facets[k]])}</span>`)
          .join('');

        return `
          <article class="item-card" data-item-id="${item.id}">
            <div class="item-card-stage" data-open-detail="${item.id}">
              ${window.VASpecimens.render(item.asset_ref, 'card', { subject, item })}
            </div>
            <div class="item-card-body">
              <div class="item-card-meta">
                <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;">
                  <span class="badge badge-entity">${escapeHtml(entityLabels[item.entity_type])}</span>
                  ${assetStatus === 'pending_raster' ? '<span class="badge badge-pending">待补光栅</span>' : ''}
                </div>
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
                <button type="button" class="card-btn card-btn-scheme ${inScheme ? 'is-in-scheme' : ''}" data-toggle-scheme="${item.id}" title="选入跨维度视觉方案">
                  ${inScheme ? '方案 ✓' : '+ 方案'}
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
    state.detailSubject = item.dimension === 'style' ? state.globalSubject : 'default';
    if (updateHash) {
      history.replaceState(null, '', `#item=${encodeURIComponent(itemId)}`);
    }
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
    const recipe = state.recipesByItemId.get(item.id);
    const facetDefs = state.contract.facets;
    const entityLabel = state.contract.entity_types[item.entity_type];
    const basisLabels = state.contract.taxonomy_basis_labels || {};
    const basisLabel = basisLabels[item.taxonomy_basis] || '';
    const inCompare = state.compareIds.includes(item.id);
    const inScheme = state.composerSlots[item.dimension] === item.id;
    const isComp = item.dimension === 'composition';
    const isStyle = item.dimension === 'style';
    const isPending = (manifest?.status || 'ready') === 'pending_raster';

    const facetsHtml = Object.entries(item.facets)
      .map(
        ([k, v]) =>
          `<span class="mini-facet"><strong>${escapeHtml(facetDefs[k].label)}</strong>: ${escapeHtml(facetDefs[k].values[v])}</span>`
      )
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

    const evolves = item.relations.evolves_from || [];
    const influences = item.relations.influences || [];
    let lineageSection = '';
    if (item.entity_type === 'visual_style' && (evolves.length > 0 || influences.length > 0)) {
      const evPills = evolves
        .map((id) => {
          const t = state.itemById.get(id);
          return t ? `<button type="button" class="relation-pill" data-open-detail="${t.id}">← 演进自：${escapeHtml(t.name)}</button>` : '';
        })
        .join('');
      const infPills = influences
        .map((id) => {
          const t = state.itemById.get(id);
          return t ? `<button type="button" class="relation-pill" data-open-detail="${t.id}">影响后继：${escapeHtml(t.name)} →</button>` : '';
        })
        .join('');
      lineageSection = `
        <div class="detail-section">
          <h3>流派演进与影响脉络（有向）</h3>
          <div class="relation-pills">${evPills}${infPills}</div>
        </div>
      `;
    }

    const pairsHtml = (item.relations.pairs_with || [])
      .map((id) => {
        const t = state.itemById.get(id);
        return t
          ? `<button type="button" class="relation-pill" data-open-detail="${t.id}">${escapeHtml(state.contract.entity_types[t.entity_type])} · ${escapeHtml(t.name)}</button>`
          : '';
      })
      .join('');

    const subjectToolbar = isStyle
      ? `
        <div class="pill-seg-group">
          ${['default', 'portrait', 'object', 'scene']
            .map(
              (s) =>
                `<button type="button" class="pill-seg ${state.detailSubject === s ? 'is-active' : ''}" data-detail-subject="${s}">${escapeHtml(SUBJECT_LABELS[s])}</button>`
            )
            .join('')}
        </div>
      `
      : isComp
      ? `<button type="button" class="btn-outline" id="toggle-comp-guides" style="padding:4px 9px;font-size:11.5px;">${state.showCompGuides ? '隐藏构图辅助线' : '显示构图辅助线'}</button>`
      : item.dimension === 'palette'
      ? `<span style="font-family:var(--font-mono);font-size:11px;">点击下方色块可复制 HEX</span>`
      : `<span style="font-family:var(--font-mono);font-size:11px;">${escapeHtml(manifest?.license || 'CC0-1.0')}</span>`;

    const recipePanel =
      isPending && recipe
        ? `
          <div class="recipe-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <strong>待补光栅资产生成配方（${escapeHtml(recipe.recipe_id)}）</strong>
              <button type="button" class="btn-outline" style="padding:3px 8px;font-size:11px;" data-copy-recipe="${item.id}">复制当前题材生成配方</button>
            </div>
            <div>该视觉形态依赖真实笔触/摄影/3D 光栅渲染，本版本未用低保真矢量冒充。将生成图片按 <code>assets/raster/${escapeHtml(item.id)}${isStyle ? '-(portrait|object|scene)' : ''}.png</code> 放入仓库即可自动替换为真实画面。</div>
          </div>
        `
        : '';

    document.getElementById('detail-modal').innerHTML = `
      <div class="detail-header">
        <div>
          <div class="detail-title-row">
            <span class="badge badge-entity">${escapeHtml(entityLabel)}</span>
            ${basisLabel ? `<span class="badge badge-basis">分类口径：${escapeHtml(basisLabel)}</span>` : ''}
            ${isPending ? '<span class="badge badge-pending">待补光栅 pending_raster</span>' : ''}
            <h2 class="detail-title">${escapeHtml(item.name)}</h2>
            <button type="button" class="detail-id-btn" data-copy-id="${item.id}" title="点击复制稳定 ID">${escapeHtml(item.id)} ⧉</button>
          </div>
          <div style="font-size:12.5px;color:var(--ink-muted);margin-top:4px;">
            ${escapeHtml(item.taxonomy_path.join(' / '))} · 别名：${escapeHtml((item.aliases || []).join(' / '))}
          </div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <button type="button" class="btn-outline" data-toggle-scheme="${item.id}">
            ${inScheme ? '已选入视觉方案 ✓' : '+ 选入视觉方案'}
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
            <div id="detail-stage-frame" class="detail-stage-frame ${isComp && !state.showCompGuides ? 'comp-guide-hidden' : ''}">
              ${window.VASpecimens.render(item.asset_ref, 'detail', { subject: state.detailSubject, item })}
            </div>
            <div class="detail-stage-toolbar">
              <span>${escapeHtml(manifest?.focus_note || '原生实时可感知样本')}</span>
              ${subjectToolbar}
            </div>
          </div>
          ${recipePanel}

          <div class="detail-section">
            <h3>核心可辨识特征</h3>
            <p style="margin:0 0 10px;font-size:13.5px;color:var(--ink-secondary);">${escapeHtml(item.summary)}</p>
            <ul class="feature-list">
              ${item.distinguishing_features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>
            ${
              item.taxonomy_note
                ? `<div class="taxonomy-note-box"><strong>分类边界说明：</strong>${escapeHtml(item.taxonomy_note)}</div>`
                : ''
            }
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
              <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">核心实现参数与规格</span>
              <button type="button" class="btn-outline" style="padding:3px 8px;font-size:11px;" data-copy-params="${item.id}">复制参数 JSON</button>
            </div>
            <table class="param-table">
              <tbody>${paramsRows}</tbody>
            </table>
          </div>

          <div class="detail-section">
            <h3>双向易混项对照（${(item.relations.contrasts_with || []).length}）</h3>
            ${contrastsHtml}
          </div>

          ${lineageSection}

          ${
            pairsHtml
              ? `<div class="detail-section"><h3>推荐跨维度组合搭配</h3><div class="relation-pills">${pairsHtml}</div></div>`
              : ''
          }
        </div>
      </div>
    `;
  }

  /* ==================== Comparison Dock & Side-by-Side Modal ==================== */
  function toggleCompare(itemId) {
    const idx = state.compareIds.indexOf(itemId);
    if (idx >= 0) {
      state.compareIds.splice(idx, 1);
    } else {
      if (state.compareIds.length >= 4) {
        showToast('最多同时并列对比 4 个实例');
        return;
      }
      state.compareIds.push(itemId);
    }
    renderCompareDock();
    renderGrid();
    if (state.activeDetailId) {
      const item = state.itemById.get(state.activeDetailId);
      if (item) renderDetailModal(item);
    }
  }

  function renderCompareDock() {
    const dock = document.getElementById('compare-dock');
    const topBtn = document.getElementById('open-compare-top');
    topBtn.textContent = `并列对比 (${state.compareIds.length})`;

    if (state.compareIds.length === 0) {
      dock.classList.remove('visible');
      return;
    }
    dock.classList.add('visible');
    document.getElementById('compare-dock-chips').innerHTML = state.compareIds
      .map((id) => {
        const item = state.itemById.get(id);
        return item
          ? `<button type="button" class="dock-chip" data-toggle-compare="${id}">${escapeHtml(item.name)} ×</button>`
          : '';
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
          curatedNotes.push(
            `<div><strong>${escapeHtml(a.name)} ⇄ ${escapeHtml(b.name)}：</strong>${escapeHtml(match.focus)}</div>`
          );
        }
      }
    }

    const diffFacets = new Set();
    for (const fkey of Object.keys(facetDefs)) {
      const vals = new Set(items.map((it) => it.facets[fkey]));
      if (vals.size > 1) diffFacets.add(fkey);
    }

    const colsHtml = items
      .map((item) => {
        const subject = item.dimension === 'style' ? state.globalSubject : 'default';
        const facets = Object.entries(item.facets)
          .map(([k, v]) => {
            const diffClass = diffFacets.has(k) ? 'compare-facet-diff' : '';
            return `<span class="mini-facet ${diffClass}">${escapeHtml(facetDefs[k].label)}: ${escapeHtml(facetDefs[k].values[v])}</span>`;
          })
          .join('');
        const params = Object.entries(item.ai_invocation.parameters || {})
          .map(([k, v]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`)
          .join('');

        return `
          <div class="compare-col">
            <div class="compare-col-stage">
              ${window.VASpecimens.render(item.asset_ref, 'card', { subject, item })}
            </div>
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
          <h2 class="detail-title" style="font-size:20px;">并列对比（${items.length} 项 · 黄色切面为差异项）</h2>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">当前风格题材：${escapeHtml(SUBJECT_LABELS[state.globalSubject])} · 同屏直觉对比视觉样本、感知切面差异与 AI 实现参数</div>
        </div>
        <button type="button" class="detail-close" id="close-compare-btn" aria-label="关闭">×</button>
      </div>
      ${
        curatedNotes.length > 0
          ? `<div class="compare-curated-note">${curatedNotes.join('')}</div>`
          : ''
      }
      <div class="compare-grid">${colsHtml}</div>
    `;

    document.getElementById('compare-backdrop').classList.add('open');
  }

  function closeCompareModal() {
    document.getElementById('compare-backdrop').classList.remove('open');
  }

  /* ==================== Cross-Dimension Visual Scheme Composer ==================== */
  function updateComposerButton() {
    const count = Object.values(state.composerSlots).filter(Boolean).length;
    const btn = document.getElementById('open-composer-top');
    if (btn) btn.textContent = `视觉方案组合 (${count}/8)`;
  }

  function toggleSchemeItem(itemId) {
    const item = state.itemById.get(itemId);
    if (!item) return;
    if (state.composerSlots[item.dimension] === itemId) {
      delete state.composerSlots[item.dimension];
      showToast(`已从视觉方案移出「${item.name}」`);
    } else {
      state.composerSlots[item.dimension] = itemId;
      showToast(`已将「${item.name}」选入【${state.contract.entity_types[item.entity_type]}】槽位`);
    }
    updateComposerButton();
    renderGrid();
    if (state.activeDetailId) {
      const cur = state.itemById.get(state.activeDetailId);
      if (cur) renderDetailModal(cur);
    }
    if (document.getElementById('composer-backdrop')?.classList.contains('open')) {
      renderComposerModal();
    }
  }

  function detectSchemeConflicts(selectedItems) {
    const conflicts = [];
    const byDim = {};
    selectedItems.forEach((it) => {
      byDim[it.dimension] = it;
    });

    const style = byDim.style;
    const palette = byDim.palette;
    const typo = byDim.typography;
    const comp = byDim.composition;
    const mat = byDim.material;
    const light = byDim.lighting;
    const form = byDim.form;
    const tech = byDim.technique;

    // 1. High-key vs Dark/Low-key
    const darkPalettes = new Set(['va-palette-obsidian-amber', 'va-palette-cyber-acid']);
    const darkStyles = new Set(['va-style-baroque', 'va-style-cyberpunk', 'va-style-synthwave-grid']);
    if (light?.id === 'va-light-high-key' && (darkPalettes.has(palette?.id) || darkStyles.has(style?.id))) {
      conflicts.push('高调亮白布光（High-Key）与所选暗夜配色/深暗流派存在明度冲突，建议改用低调明暗或双色凝胶光。');
    }
    if (light?.id === 'va-light-low-key-chiaroscuro' && (palette?.id === 'va-palette-macaron-pastel' || style?.id === 'va-style-rococo' || style?.id === 'va-style-japanese-ma')) {
      conflicts.push('低调强明暗光影（Low-Key）会破坏粉彩/洛可可/日式留白的轻盈高调氛围，建议改用柔光漫射。');
    }

    // 2. Dense vs Sparse
    if (typo?.id === 'va-type-dense-info' && (comp?.id === 'va-comp-negative-space' || style?.id === 'va-style-japanese-ma')) {
      conflicts.push('高密度信息排版与「极简负空间 / 日式间」的留白克制原则相冲突，建议改用「模块化网格」或「大留白宣言版式」。');
    }

    // 3. Flat graphic vs 3D/Optical photorealism
    if (style && style.facets.finish === 'flat' && (tech?.id === 'va-tech-3d-clay-pbr' || tech?.id === 'va-tech-photographic-capture')) {
      conflicts.push(`所选扁平风格「${style.name}」与「${tech.name}」的三维/光学写实渲染维度存在媒介张力，建议明确主次或改用扁平矢量/丝网印刷技法。`);
    }

    // 4. Monochrome palette vs high-chroma styles
    const chromaStyles = new Set(['va-style-pop-art', 'va-style-memphis-postmodern', 'va-style-synthwave-grid', 'va-style-vaporwave']);
    if (palette?.id === 'va-palette-achromatic-mono' && chromaStyles.has(style?.id)) {
      conflicts.push(`「黑白灰无彩色」会消解「${style.name}」依赖高饱和撞色的核心辨识特征，建议更换为对应高饱和或荧光配色。`);
    }

    // 5. Warm vs Cool extreme temperature mismatch
    if (palette && light && palette.facets.temperature !== 'neutral' && light.facets.temperature !== 'neutral' && palette.facets.temperature !== light.facets.temperature) {
      if (light.id !== 'va-light-dual-multicolor') {
        conflicts.push(`配色系统「${palette.name}」（${palette.facets.temperature === 'warm' ? '暖调' : '冷调'}）与光影「${light.name}」（${light.facets.temperature === 'warm' ? '暖调' : '冷调'}）色温相反，如非刻意制造冷暖反差，建议统一色温。`);
      }
    }

    // 6. Strict geometric form vs organic style
    if (form?.id === 'va-form-straight-orthogonal' && (style?.id === 'va-style-art-nouveau' || style?.id === 'va-style-rococo')) {
      conflicts.push(`「纯粹直线折线」与「${style.name}」的有机蜿蜒曲线语法相反，建议切换为「曲线波浪」或「有机生物形态」。`);
    }

    // 7. Flat Neo-Brutalism vs Frosted Glass blur
    if (style?.id === 'va-style-neo-brutalism' && mat?.id === 'va-mat-frosted-glass') {
      conflicts.push('新粗野主义强调零模糊硬黑边，与磨砂玻璃的高斯模糊半透明质感直接冲突。');
    }

    return conflicts;
  }

  function buildMasterPrompt(selectedItems) {
    if (selectedItems.length === 0) {
      return '// 请先从上方 8 个维度中至少选择 1 个实例，系统将自动合成结构化总控 AI Prompt。';
    }
    const dimOrder = state.contract.dimensions.map((d) => d.id);
    const ordered = [...selectedItems].sort((a, b) => dimOrder.indexOf(a.dimension) - dimOrder.indexOf(b.dimension));

    const lines = [
      '=== VISUAL AESTHETICS MASTER SPECIFICATION (Domain Instance Gallery V2) ===',
      `Selected Dimensions (${ordered.length}/8): ${ordered.map((x) => `${x.id} [${x.name}]`).join(' + ')}`,
      '',
      '[CORE VISUAL PROMPT]',
    ];
    for (const it of ordered) {
      const label = state.contract.entity_types[it.entity_type] || it.dimension;
      lines.push(`- ${label} (${it.aliases[0] || it.name}): ${it.ai_invocation.prompt}`);
    }
    lines.push('', '[CONSOLIDATED NEGATIVE GUARDRAILS]');
    for (const it of ordered) {
      lines.push(`- [${it.name}] ${it.ai_invocation.negative_guardrails}`);
    }
    return lines.join('\n');
  }

  function getRecommendedForSlot(dimId, selectedItems) {
    const pairedIds = new Set();
    selectedItems.forEach((it) => {
      (it.relations?.pairs_with || []).forEach((pid) => {
        const target = state.itemById.get(pid);
        if (target && target.dimension === dimId) pairedIds.add(pid);
      });
    });
    const paired = Array.from(pairedIds).map((id) => ({ item: state.itemById.get(id), isPaired: true }));
    if (paired.length >= 3) return paired.slice(0, 4);

    const fallbacks = state.items
      .filter((it) => it.dimension === dimId && !pairedIds.has(it.id) && getItemAssetStatus(it) === 'ready')
      .slice(0, 4 - paired.length)
      .map((item) => ({ item, isPaired: false }));
    return [...paired, ...fallbacks];
  }

  function renderComposerModal() {
    const selectedItems = Object.values(state.composerSlots)
      .map((id) => state.itemById.get(id))
      .filter(Boolean);
    const conflicts = detectSchemeConflicts(selectedItems);
    const masterPrompt = buildMasterPrompt(selectedItems);

    const slotsHtml = state.contract.dimensions
      .map((dim) => {
        const itemId = state.composerSlots[dim.id];
        const item = itemId ? state.itemById.get(itemId) : null;
        const num = String(dim.order || '').padStart(2, '0');

        if (item) {
          return `
            <div class="composer-slot is-filled">
              <div class="composer-slot-head">
                <span>${num}. ${escapeHtml(dim.name)}</span>
                <div style="display:flex;gap:6px;">
                  <button type="button" class="sidebar-reset" data-open-detail="${item.id}" style="color:var(--ink-secondary);">详情</button>
                  <button type="button" class="sidebar-reset" data-toggle-scheme="${item.id}">移除</button>
                </div>
              </div>
              <div class="composer-slot-preview">
                <div class="composer-thumb">
                  ${window.VASpecimens.render(item.asset_ref, 'card', { subject: item.dimension === 'style' ? state.globalSubject : 'default', item })}
                </div>
                <div style="min-width:0;">
                  <div style="font-weight:700;font-size:13.5px;">${escapeHtml(item.name)}</div>
                  <div style="font-family:var(--font-mono);font-size:10.5px;color:var(--ink-muted);">${escapeHtml(item.id)}</div>
                </div>
              </div>
            </div>
          `;
        }

        const recs = getRecommendedForSlot(dim.id, selectedItems);
        return `
          <div class="composer-slot">
            <div class="composer-slot-head">
              <span>${num}. ${escapeHtml(dim.name)}</span>
              <span style="font-weight:500;">未选</span>
            </div>
            <div class="composer-slot-empty">快速选入${recs.some((r) => r.isPaired) ? '（绿标为推荐搭配）' : ''}：</div>
            <div class="composer-rec-chips">
              ${recs
                .map(
                  (r) =>
                    `<button type="button" class="composer-rec-chip ${r.isPaired ? 'is-paired' : ''}" data-toggle-scheme="${r.item.id}">+ ${escapeHtml(r.item.name)}</button>`
                )
                .join('')}
            </div>
          </div>
        `;
      })
      .join('');

    const conflictHtml =
      selectedItems.length < 2
        ? `<div class="composer-conflicts is-clean"><strong>组合一致性检测：</strong>已选 ${selectedItems.length} 项。选入 2 个及以上维度后将自动检测明度、密度、色温与媒介约束冲突。</div>`
        : conflicts.length === 0
        ? `<div class="composer-conflicts is-clean"><strong>组合一致性检测通过（0 冲突）：</strong>当前 ${selectedItems.length} 个维度的视觉约束无明显矛盾，可直接复制总控 Prompt 投入生产。</div>`
        : `<div class="composer-conflicts"><strong>检测到 ${conflicts.length} 项视觉约束冲突（建议微调）：</strong><ul>${conflicts.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul></div>`;

    document.getElementById('composer-modal').innerHTML = `
      <div class="detail-header">
        <div>
          <h2 class="detail-title" style="font-size:20px;">跨维度视觉方案组合面板（${selectedItems.length}/8）</h2>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">每个视觉维度选定 1 个核心实例，自动推荐跨维搭配、检测约束冲突并合成结构化 AI 总控 Prompt</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" class="btn-outline" id="composer-clear-all">清空方案</button>
          <button type="button" class="detail-close" id="close-composer-btn" aria-label="关闭">×</button>
        </div>
      </div>
      <div class="composer-body">
        <div class="composer-slots-grid">${slotsHtml}</div>
        <div>
          ${conflictHtml}
          <div class="detail-section invocation-panel" style="margin-top:0;">
            <h3>
              <span>合成总控 AI Prompt</span>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn-outline" id="composer-export-json" style="padding:4px 9px;font-size:11.5px;">导出 JSON</button>
                <button type="button" class="btn-accent" id="composer-copy-master" style="padding:4px 10px;font-size:11.5px;">一键复制</button>
              </div>
            </h3>
            <div class="prompt-box" style="max-height:380px;overflow-y:auto;">${escapeHtml(masterPrompt)}</div>
          </div>
        </div>
      </div>
    `;
  }

  function openComposerModal() {
    renderComposerModal();
    document.getElementById('composer-backdrop').classList.add('open');
  }

  function closeComposerModal() {
    document.getElementById('composer-backdrop').classList.remove('open');
  }

  /* ==================== Event Wiring ==================== */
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
    document.getElementById('open-composer-top').addEventListener('click', openComposerModal);
    document.getElementById('compare-launch').addEventListener('click', openCompareModal);
    document.getElementById('compare-clear').addEventListener('click', () => {
      state.compareIds = [];
      renderCompareDock();
      renderGrid();
    });

    document.addEventListener('click', (e) => {
      const target = e.target.closest('button, [data-open-detail], [data-copy-hex]');
      if (!target) {
        if (e.target.id === 'detail-backdrop') closeDetail();
        if (e.target.id === 'compare-backdrop') closeCompareModal();
        if (e.target.id === 'composer-backdrop') closeComposerModal();
        return;
      }

      if (target.dataset.copyHex) {
        e.stopPropagation();
        copyText(target.dataset.copyHex, `色值 ${target.dataset.copyHex}`);
        return;
      }
      if (target.dataset.assetFilter) {
        state.assetFilter = target.dataset.assetFilter;
        renderGrid();
        return;
      }
      if (target.dataset.globalSubject) {
        state.globalSubject = target.dataset.globalSubject;
        renderGrid();
        return;
      }
      if (target.dataset.detailSubject) {
        state.detailSubject = target.dataset.detailSubject;
        const item = state.itemById.get(state.activeDetailId);
        if (item) renderDetailModal(item);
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
        state.assetFilter = 'all';
        state.globalSubject = 'default';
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
      if (target.dataset.toggleScheme) {
        e.stopPropagation();
        toggleSchemeItem(target.dataset.toggleScheme);
        return;
      }
      if (target.dataset.vaPreset) {
        const preset = VA_PRESETS[target.dataset.vaPreset];
        if (preset) {
          state.composerSlots = { ...preset.slots };
          updateComposerButton();
          renderGrid();
          openComposerModal();
          showToast(`已加载预设方案「${preset.label}」(8/8)`);
        }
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
        if (it) copyText(JSON.stringify(it.ai_invocation.parameters, null, 2), `「${it.name}」实现参数`);
        return;
      }
      if (target.dataset.copyRecipe) {
        const recipe = state.recipesByItemId.get(target.dataset.copyRecipe);
        if (recipe) {
          const subjKey =
            state.detailSubject !== 'default' && recipe.prompts[state.detailSubject]
              ? state.detailSubject
              : Object.keys(recipe.prompts)[0];
          const p = recipe.prompts[subjKey];
          copyText(
            `Target: ${p.target_file}\nPrompt: ${p.prompt}\nNegative: ${p.negative_prompt}`,
            `「${recipe.name}」光栅生成配方`
          );
        }
        return;
      }
      if (target.id === 'toggle-comp-guides') {
        state.showCompGuides = !state.showCompGuides;
        const frame = document.getElementById('detail-stage-frame');
        if (frame) frame.classList.toggle('comp-guide-hidden', !state.showCompGuides);
        target.textContent = state.showCompGuides ? '隐藏构图辅助线' : '显示构图辅助线';
        return;
      }
      if (target.id === 'composer-clear-all') {
        state.composerSlots = {};
        updateComposerButton();
        renderComposerModal();
        renderGrid();
        showToast('已清空视觉方案');
        return;
      }
      if (target.id === 'composer-copy-master') {
        const selected = Object.values(state.composerSlots).map((id) => state.itemById.get(id)).filter(Boolean);
        copyText(buildMasterPrompt(selected), '跨维度总控 AI Prompt');
        return;
      }
      if (target.id === 'composer-export-json') {
        const selected = Object.values(state.composerSlots).map((id) => state.itemById.get(id)).filter(Boolean);
        const payload = {
          schema: 'domain-instance-gallery/visual-scheme/v2',
          generated_at: new Date().toISOString(),
          slots: Object.fromEntries(
            selected.map((it) => [
              it.dimension,
              {
                id: it.id,
                name: it.name,
                en_name: it.aliases[0] || '',
                prompt: it.ai_invocation.prompt,
                negative_guardrails: it.ai_invocation.negative_guardrails,
                parameters: it.ai_invocation.parameters,
              },
            ])
          ),
          conflicts: detectSchemeConflicts(selected),
          master_prompt: buildMasterPrompt(selected),
        };
        downloadJson(payload, 'visual-scheme-v2.json');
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
      if (target.id === 'close-composer-btn') {
        closeComposerModal();
        return;
      }
      if (target.dataset.openDetail) {
        if (document.getElementById('composer-backdrop')?.classList.contains('open')) {
          closeComposerModal();
        }
        openDetail(target.dataset.openDetail);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeComposerModal();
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

  /* ==================== Expose Helpers for Verification ==================== */
  window.__VA_APP_API__ = {
    VA_PRESETS,
    detectSchemeConflicts,
    buildMasterPrompt,
    getState: () => state,
  };

  /* ==================== Init ==================== */
  loadData()
    .then(({ contract, items, manifest, recipes }) => {
      state.contract = contract;
      state.items = items.items || [];
      state.items.forEach((it) => state.itemById.set(it.id, it));
      (manifest.assets || []).forEach((a) => state.manifestByRef.set(a.asset_ref, a));
      ((recipes && recipes.recipes) || []).forEach((r) => state.recipesByItemId.set(r.item_id, r));

      const readyCount = state.items.filter((it) => getItemAssetStatus(it) === 'ready').length;
      const pendingCount = state.items.length - readyCount;
      const badgeEl = document.getElementById('delivery-badge');
      if (pendingCount === 0) {
        badgeEl.className = 'badge badge-active';
        badgeEl.textContent = `完整交付 · ${state.items.length} 实例`;
      } else {
        badgeEl.className = 'badge badge-partial';
        badgeEl.textContent = `部分交付 · ${readyCount}/${state.items.length} 实时（${pendingCount} 待补光栅）`;
      }

      document.getElementById('footer-delivery').textContent = contract.delivery_note;
      document.getElementById('footer-boundary').textContent = contract.validation_boundary;

      renderFacetFilters();
      renderGrid();
      renderCompareDock();
      updateComposerButton();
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

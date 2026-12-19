(function () {
  'use strict';

  const SLOT_ORDER = [
    'online-experiments',
    'quasi-causal',
    'qualitative-discovery',
    'metrics-inference',
    'biases-traps',
  ];

  const EXP_PRESETS = {
    'saas-ab-ship': {
      label: '高流量改版上线',
      slots: {
        'online-experiments': 'exp-onl-ab-classic',
        'quasi-causal': 'exp-cau-cohort-analysis',
        'qualitative-discovery': 'exp-qul-session-replay',
        'metrics-inference': 'exp-met-oec-guardrail',
        'biases-traps': null,
      },
    },
    'zero-to-one-probe': {
      label: '0→1 需求冷启',
      slots: {
        'online-experiments': 'exp-onl-canary-rollout',
        'quasi-causal': 'exp-cau-dag-backdoor',
        'qualitative-discovery': 'exp-qul-mom-test',
        'metrics-inference': 'exp-met-bayesian-prob',
        'biases-traps': null,
      },
    },
    'marketplace-dispatch': {
      label: '双边市场抗串扰',
      slots: {
        'online-experiments': 'exp-onl-switchback',
        'quasi-causal': 'exp-cau-did',
        'qualitative-discovery': 'exp-qul-contextual-inquiry',
        'metrics-inference': 'exp-met-ratio-delta',
        'biases-traps': null,
      },
    },
    'pricing-launch': {
      label: '定价变更因果',
      slots: {
        'online-experiments': 'exp-onl-cluster-geo',
        'quasi-causal': 'exp-cau-synth-control',
        'qualitative-discovery': 'exp-qul-van-westendorp',
        'metrics-inference': 'exp-met-trimmed-winsor',
        'biases-traps': null,
      },
    },
    'ranking-algo-loop': {
      label: '搜索/推荐排序',
      slots: {
        'online-experiments': 'exp-onl-interleaving',
        'quasi-causal': 'exp-cau-uplift-hte',
        'qualitative-discovery': 'exp-qul-think-aloud',
        'metrics-inference': 'exp-met-oec-guardrail',
        'biases-traps': null,
      },
    },
    'policy-retro-audit': {
      label: '事后因果复盘',
      slots: {
        'online-experiments': null,
        'quasi-causal': 'exp-cau-did',
        'qualitative-discovery': 'exp-qul-pre-mortem',
        'metrics-inference': 'exp-met-sensitivity-bounds',
        'biases-traps': null,
      },
    },
    'b2b-low-traffic': {
      label: 'B2B 小流量降噪',
      slots: {
        'online-experiments': 'exp-onl-cuped-variance',
        'quasi-causal': 'exp-cau-cohort-analysis',
        'qualitative-discovery': 'exp-qul-diary-study',
        'metrics-inference': 'exp-met-nonparametric',
        'biases-traps': null,
      },
    },
    'retention-holdout': {
      label: '长期留存防刷数',
      slots: {
        'online-experiments': 'exp-onl-holdout-longterm',
        'quasi-causal': 'exp-cau-cohort-analysis',
        'qualitative-discovery': 'exp-qul-diary-study',
        'metrics-inference': 'exp-met-novelty-primacy',
        'biases-traps': null,
      },
    },
  };

  const SAMPLE_TIER_LABELS = {
    small: '小样本 n=200（宽置信区间 / 易欠功效）',
    medium: '标准 n=5k（常规产品实验）',
    large: '大样本 n=50k（窄置信区间 / 高灵敏度）',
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
    sampleTier: 'medium',
    showRisk: false,
    detailShowRisk: true,
    compareIds: [],
    recipe: {
      'online-experiments': null,
      'quasi-causal': null,
      'qualitative-discovery': null,
      'metrics-inference': null,
      'biases-traps': null,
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
          fetch('../galleries/experimentation-and-evidence/contract.json', { cache: 'no-store' }),
          fetch('../galleries/experimentation-and-evidence/items.json', { cache: 'no-store' }),
          fetch('../galleries/experimentation-and-evidence/assets-manifest.json', { cache: 'no-store' }),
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
    if (window.__EXP_GALLERY_DATA__) {
      return window.__EXP_GALLERY_DATA__;
    }
    throw new Error('无法加载实验设计与因果证据图鉴数据');
  }

  function applyToolbarState() {
    document.querySelectorAll('[data-sample-tier]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.sampleTier === state.sampleTier);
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
        item.invalidation_note || '',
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
        <span>全部五大实验与证据本体</span>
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
      : '全部五大实验与证据本体';

    document.getElementById('result-meta').innerHTML = `
      当前视图：<strong>${escapeHtml(scopeLabel)}</strong> · 显示 <strong>${filteredCount}</strong> / ${state.items.length} 条验证样本 · 功效试算：<strong>${escapeHtml(SAMPLE_TIER_LABELS[state.sampleTier] || state.sampleTier)}</strong>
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
    grid.classList.toggle('show-exp-risk', state.showRisk);

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 10px;font-weight:700;color:var(--ink);">没有同时满足当前条件的实验方法或因果证据范式</p>
          <p style="margin:0 0 14px;font-size:13px;">可以放宽切面筛选或清空关键词，重新浏览全部 ${state.items.length} 条实时分布样本。</p>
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
        const facetTags = ['causal_strength', 'sample_requirement', 'failure_risk']
          .map((k) => `<span class="mini-facet">${escapeHtml(facetDefs[k].values[item.facets[k]])}</span>`)
          .join('');

        return `
          <article class="item-card" data-item-id="${item.id}">
            <div class="item-card-stage exp-stage-override" data-open-detail="${item.id}">
              ${window.ExpSpecimens.render(item.asset_ref, {
                sampleTier: state.sampleTier,
                invalidationNote: item.invalidation_note,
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
                <button type="button" class="card-btn card-btn-scheme ${inRecipe ? 'is-in-scheme' : ''}" data-toggle-recipe="${item.id}" title="加入五维验证方案">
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
            ${inRecipe ? '已在方案中 ✓' : '+ 加入验证方案'}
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
            <div id="detail-stage-frame" class="detail-stage-frame exp-detail-frame ${state.detailShowRisk ? 'show-exp-risk' : ''}">
              ${window.ExpSpecimens.render(item.asset_ref, {
                sampleTier: state.sampleTier,
                invalidationNote: item.invalidation_note,
              })}
            </div>
            <div class="detail-stage-toolbar">
              <span>${escapeHtml(manifest?.focus_note || '实验组 vs 对照组实时分布样本')} · ${escapeHtml(SAMPLE_TIER_LABELS[state.sampleTier] || state.sampleTier)}</span>
              <button type="button" class="btn-outline" id="toggle-detail-risk" style="padding:4px 9px;font-size:11.5px;">
                ${state.detailShowRisk ? '隐藏失效条件透视层' : '显示失效条件透视层'}
              </button>
            </div>
          </div>

          <div class="detail-section">
            <h3>核心验证机制与统计识别条件</h3>
            <p style="margin:0 0 10px;font-size:13.5px;color:var(--ink-secondary);">${escapeHtml(item.summary)}</p>
            <ul class="feature-list">
              ${item.distinguishing_features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>
            <div class="item-card-facets" style="margin-top:12px;">${facetsHtml}</div>
          </div>

          <div class="detail-section">
            <h3>典型产品与研究落地场景</h3>
            <ul class="feature-list">
              ${item.production_use_cases.map((u) => `<li>${escapeHtml(u)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div>
          <div class="detail-section invocation-panel">
            <h3>
              <span>生产级 AI 实验设计与审计调用面板</span>
              <button type="button" class="btn-accent" style="padding:5px 11px;font-size:12px;" data-copy-prompt="${item.id}">一键复制实验设计 Prompt</button>
            </h3>
            <div class="prompt-box">${escapeHtml(item.ai_invocation.prompt)}</div>
            <div class="guardrail-box">
              <strong>失效边界与统计防线：</strong>${escapeHtml(item.ai_invocation.negative_guardrails)}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">核心统计参数与检验基准</span>
              <button type="button" class="btn-outline" style="padding:3px 8px;font-size:11px;" data-copy-params="${item.id}">复制参数 JSON</button>
            </div>
            <table class="param-table"><tbody>${paramsRows}</tbody></table>
          </div>

          <div class="detail-section">
            <h3>双向易混方法对照（${(item.relations.contrasts_with || []).length}）</h3>
            ${contrastsHtml}
          </div>

          ${
            pairsHtml
              ? `<div class="detail-section"><h3>推荐配套验证方法</h3><div class="relation-pills">${pairsHtml}</div></div>`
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
        showToast('最多同时并列对比 4 种实验与因果证据范式');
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
      showToast('请至少选择 2 个实验或证据范式进行并列对比');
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
            <div class="compare-col-stage exp-compare-stage show-exp-risk">${window.ExpSpecimens.render(item.asset_ref, {
              sampleTier: state.sampleTier,
              invalidationNote: item.invalidation_note,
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
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">自动开启结论失效条件透视层，同步响应当前样本量功效档位（${escapeHtml(SAMPLE_TIER_LABELS[state.sampleTier] || state.sampleTier)}）</div>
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

  /* ==================== 5-Slot Evidence Playbook Composer ==================== */
  function countFilledSlots(recipeObj = state.recipe) {
    return SLOT_ORDER.filter((k) => Boolean(recipeObj[k])).length;
  }

  function updateRecipeButton() {
    const btn = document.getElementById('open-recipe-top');
    if (btn) btn.textContent = `五维验证方案 (${countFilledSlots()}/5)`;
  }

  function toggleRecipeSlot(itemId) {
    const item = state.itemById.get(itemId);
    if (!item) return;
    const dim = item.dimension;
    if (state.recipe[dim] === itemId) {
      state.recipe[dim] = null;
      showToast(`已从验证方案移除「${item.name}」`);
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

  function analyzeRecipe(recipeObj = state.recipe, sampleTier = state.sampleTier) {
    const warnings = [];
    const online = recipeObj['online-experiments'];
    const quasi = recipeObj['quasi-causal'];
    const qual = recipeObj['qualitative-discovery'];
    const metrics = recipeObj['metrics-inference'];
    const trap = recipeObj['biases-traps'];

    // 1. Any statistical trap / bias item placed in a production playbook triggers immediate red flag
    if (trap) {
      const trapItem = state.itemById.get(trap);
      warnings.push(
        `统计陷阱红牌预警：当前验证方案槽位放入了反面警示条目「${trapItem ? trapItem.name : trap}」，该维度仅用于审阅排雷与失效自检，切勿直接作为生产验证流程执行。`
      );
    }

    // 2. Multi-Armed Bandit paired with long-term retention / cohort / surrogate proxy feedback
    if (
      online === 'exp-onl-mab-bandit' &&
      (quasi === 'exp-cau-cohort-analysis' ||
        metrics === 'exp-met-novelty-primacy' ||
        metrics === 'exp-met-proxy-surrogate')
    ) {
      warnings.push(
        '反馈延迟冲突：「多臂老虎机（MAB）」依赖快速即时反馈动态调权，与「队列留存 / 新奇效应 / 长期代理指标」存在严重反馈滞后冲突，长期留存评估应改用固定分流 A/B 或长期留出组（Holdout）。'
      );
    }

    // 3. Classic A/B or Multivariate under small sample tier (n=200) -> severe underpowering
    if ((online === 'exp-onl-ab-classic' || online === 'exp-onl-multivariate') && sampleTier === 'small') {
      warnings.push(
        '小样本欠功效预警：当前试算档位为小样本（n=200），直接运行「经典 A/B 或多变量全因子实验」的最小可检测效应（MDE）极宽、极易出现假阴性或幅度夸大，建议叠加「CUPED 方差缩减」「贝叶斯后验概率」或先做定性验证。'
      );
    }

    // 4. Multivariate factorial design without multiple-testing correction (FDR / Bayesian shrinkage)
    if (
      online === 'exp-onl-multivariate' &&
      metrics &&
      metrics !== 'exp-met-multiple-fdr' &&
      metrics !== 'exp-met-bayesian-prob'
    ) {
      warnings.push(
        '多重检验伪显著风险：「多变量全因子实验」同时检验多个因子与交互项，若不搭配「多重检验校正（BH-FDR）」或贝叶斯分层收缩，整体假阳性率将随组合数指数膨胀。'
      );
    }

    // 5. Interleaving without OEC + Guardrail metrics
    if (online === 'exp-onl-interleaving' && metrics && metrics !== 'exp-met-oec-guardrail') {
      warnings.push(
        '单指标盲区预警：「交错排序实验（Interleaving）」仅对点击/相对偏好极度灵敏，无法捕捉商业变现、时延或生态负外部性，建议务必配套「综合评估指标（OEC）与护栏指标」。'
      );
    }

    // 6. Propensity Score Matching (PSM) without unobserved-confounder sensitivity bounds
    if (quasi === 'exp-cau-psm-matching' && metrics && metrics !== 'exp-met-sensitivity-bounds') {
      warnings.push(
        '不可观测混杂风险：「倾向得分匹配（PSM）」仅能平衡已观测协变量，无法消除隐藏混杂因子；建议将推断槽位配套为「灵敏度分析与 E-value 边界」以量化结论稳健性。'
      );
    }

    // 7. Sequential always-valid testing paired with naive fixed-horizon Frequentist CI
    if (online === 'exp-onl-sequential-test' && metrics === 'exp-met-frequentist-ci') {
      warnings.push(
        '推断口径冲突：「序贯检验（随时可停）」依赖随时有效置信序列（Always-Valid CI），切勿与「固定样本量频率派 p 值 / 95% 置信区间」混用，否则将重新引入偷窥膨胀风险。'
      );
    }

    // 8. Early smoke-test prototypes (Fake Door / Wizard of Oz) paired with long-term holdout or ratio-delta precision
    if (
      (qual === 'exp-qul-fake-door' || qual === 'exp-qul-wizard-of-oz') &&
      (online === 'exp-onl-holdout-longterm' || metrics === 'exp-met-ratio-delta')
    ) {
      warnings.push(
        '验证阶段错配：「假门测试 / 绿野仙踪原型」属于 0→1 低成本意向探针，无法支撑「长期留出组」或「比率指标 Delta 法」的长期精密统计归因，建议先用探针验证需求后再转入正式灰度与 A/B。'
      );
    }

    return warnings;
  }

  function buildMasterPrompt(recipeObj = state.recipe, sampleTier = state.sampleTier) {
    const filled = SLOT_ORDER.map((k) => ({
      dim: k,
      item: recipeObj[k] ? state.itemById.get(recipeObj[k]) : null,
    })).filter((x) => x.item);

    if (filled.length === 0) {
      return '// 请在左侧卡片点击「+ 方案」或选用顶部 8 套验证方案预设，系统将自动合成可直接投喂 AI 的五维实验设计与因果证据审阅指令。';
    }

    const warnings = analyzeRecipe(recipeObj, sampleTier);
    const lines = [
      '=== 5-DIMENSION EXPERIMENTATION & CAUSAL EVIDENCE PLAYBOOK ===',
      `Slots Filled: ${filled.length}/5`,
      `Sample Size Power Tier: ${sampleTier} (${SAMPLE_TIER_LABELS[sampleTier] || sampleTier})`,
      `Method IDs: ${filled.map((x) => `${x.dim}=${x.item.id}`).join(' | ')}`,
      '',
      '[VALIDATION METHODS & EVIDENCE STANDARDS BY DIMENSION]',
    ];

    for (const { dim, item } of filled) {
      const dimLabel = state.contract.dimensions.find((d) => d.id === dim)?.name || dim;
      lines.push(`- ${dimLabel} — ${item.name} (${item.aliases[0] || item.id}):`);
      lines.push(`  Prompt: ${item.ai_invocation.prompt}`);
      lines.push(`  Invalidation Guardrail: ${item.ai_invocation.negative_guardrails}`);
    }

    if (warnings.length > 0) {
      lines.push('');
      lines.push('[STATISTICAL VALIDITY & CONFLICT AUDIT]');
      warnings.forEach((w, i) => lines.push(`${i + 1}. ${w}`));
    }

    return lines.join('\n');
  }

  function renderRecipeModal() {
    const warnings = analyzeRecipe(state.recipe, state.sampleTier);
    const masterPrompt = buildMasterPrompt(state.recipe, state.sampleTier);
    const filledCount = countFilledSlots();

    const slotsHtml = SLOT_ORDER.map((dimId) => {
      const dimDef = state.contract.dimensions.find((d) => d.id === dimId);
      const itemId = state.recipe[dimId];
      const item = itemId ? state.itemById.get(itemId) : null;
      const isTrap = dimId === 'biases-traps' && Boolean(item);
      return `
        <div class="exp-slot-card ${item ? 'is-filled' : ''} ${isTrap ? 'is-trap-slot' : ''}">
          <div class="exp-slot-top">
            <span class="exp-slot-dim">${String(dimDef.order).padStart(2, '0')}. ${escapeHtml(dimDef.name)}</span>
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
              ? `<div class="exp-slot-name">${escapeHtml(item.name)}</div>
                 <div class="exp-slot-meta">${escapeHtml(item.id)} · ${escapeHtml(item.aliases[0] || '')}</div>`
              : `<div class="exp-slot-empty">${
                  dimId === 'biases-traps'
                    ? '排雷警戒槽（正常生产方案应保持为空，仅排雷演示时选入）'
                    : '未选择该维度槽位（按决策阶段选配对应证据层级）'
                }</div>`
          }
        </div>
      `;
    }).join('');

    const presetBtns = Object.entries(EXP_PRESETS)
      .map(([key, p]) => `<button type="button" class="btn-outline" style="padding:4px 9px;font-size:11.5px;" data-exp-preset="${key}">${escapeHtml(p.label)}</button>`)
      .join('');

    const conflictHtml =
      filledCount < 2 && !state.recipe['biases-traps']
        ? `<div class="composer-conflicts is-clean"><strong>统计有效性与失效审计：</strong>当前已选 ${filledCount}/5 个槽位。选择 2 个以上将自动排查小样本欠功效、多重检验伪显著、反馈延迟冲突、不可观测混杂及统计陷阱红牌。</div>`
        : warnings.length === 0
        ? `<div class="composer-conflicts is-clean"><strong>因果验证闭环通过（0 冲突）：</strong>当前 ${filledCount}/5 维度实验设计、准因果归因、定性探针与统计推断在 ${escapeHtml(SAMPLE_TIER_LABELS[state.sampleTier] || state.sampleTier)} 下高度自洽。</div>`
        : `<div class="composer-conflicts"><strong>检测到 ${warnings.length} 项统计有效性冲突/预警：</strong><ul>${warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul></div>`;

    document.getElementById('recipe-modal').innerHTML = `
      <div class="detail-header">
        <div>
          <h2 class="detail-title" style="font-size:20px;">五维实验与证据验证方案组合器（${filledCount}/5）</h2>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">正交组合 在线实验 × 准因果推断 × 定性发现 × 指标与统计推断，自动拦截欠功效与统计陷阱</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" class="btn-outline" id="recipe-clear-all">清空方案</button>
          <button type="button" class="detail-close" id="close-recipe-btn" aria-label="关闭">×</button>
        </div>
      </div>
      <div style="padding:10px 20px 0;display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">快捷验证方案预设：</span>
        ${presetBtns}
      </div>
      <div class="composer-body">
        <div class="exp-slot-grid">${slotsHtml}</div>
        <div>
          ${conflictHtml}
          <div class="detail-section invocation-panel" style="margin-top:0;">
            <h3>
              <span>五维总控 AI 实验设计与因果审计指令</span>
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

      if (target.dataset.sampleTier) {
        state.sampleTier = target.dataset.sampleTier;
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
      if (target.dataset.expPreset) {
        const preset = EXP_PRESETS[target.dataset.expPreset];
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
        if (it) copyText(it.ai_invocation.prompt, `「${it.name}」实验设计 Prompt`);
        return;
      }
      if (target.dataset.copyParams) {
        const it = state.itemById.get(target.dataset.copyParams);
        if (it) copyText(JSON.stringify(it.ai_invocation.parameters, null, 2), `「${it.name}」统计参数`);
        return;
      }
      if (target.id === 'toggle-detail-risk') {
        state.detailShowRisk = !state.detailShowRisk;
        const frame = document.getElementById('detail-stage-frame');
        if (frame) frame.classList.toggle('show-exp-risk', state.detailShowRisk);
        target.textContent = state.detailShowRisk ? '隐藏失效条件透视层' : '显示失效条件透视层';
        return;
      }
      if (target.id === 'recipe-clear-all') {
        SLOT_ORDER.forEach((k) => {
          state.recipe[k] = null;
        });
        updateRecipeButton();
        renderGrid();
        renderRecipeModal();
        showToast('已清空五维验证方案');
        return;
      }
      if (target.id === 'recipe-copy-master') {
        copyText(buildMasterPrompt(state.recipe, state.sampleTier), '五维实验设计与因果审计总控指令');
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
            schema: 'domain-instance-gallery/exp-evidence-playbook/v1',
            generated_at: new Date().toISOString(),
            sample_tier: state.sampleTier,
            slots,
            warnings: analyzeRecipe(state.recipe, state.sampleTier),
            master_prompt: buildMasterPrompt(state.recipe, state.sampleTier),
          },
          'exp-evidence-playbook-v1.json'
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

  window.__EXP_APP_API__ = {
    EXP_PRESETS,
    SAMPLE_TIER_LABELS,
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

      document.getElementById('delivery-badge').textContent = `完整交付 · ${state.items.length} 验证范式`;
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

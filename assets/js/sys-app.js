(function () {
  'use strict';

  const STORAGE_KEY = 'dig_sys_gallery_v3_state';
  const SLOT_ORDER = [
    'topology-boundaries',
    'data-storage-flow',
    'resilience-traffic',
    'ai-observability-ops',
    'architecture-antipatterns',
  ];

  const TRAFFIC_SCALE_LABELS = {
    low: '100 QPS 常规（MVP / 内部系统）',
    medium: '10k QPS 成长（高并发核心服务）',
    peak: '100k+ QPS 洪峰（大促 / 全球级流量）',
  };

  const SYS_PRESETS = {
    'lean-mvp': {
      label: '精益创业 MVP 底座',
      slots: {
        'topology-boundaries': 'sys-top-modular-monolith',
        'data-storage-flow': 'sys-dat-cache-aside',
        'resilience-traffic': 'sys-res-token-bucket-rate-limit',
        'ai-observability-ops': 'sys-ops-red-golden-signals',
        'architecture-antipatterns': null,
      },
    },
    'high-qps-commerce': {
      label: '高并发电商交易核心',
      slots: {
        'topology-boundaries': 'sys-top-bff-gateway',
        'data-storage-flow': 'sys-dat-transactional-outbox',
        'resilience-traffic': 'sys-res-circuit-breaker',
        'ai-observability-ops': 'sys-ops-distributed-tracing',
        'architecture-antipatterns': null,
      },
    },
    'ai-agent-platform': {
      label: 'AI 智能体生产平台',
      slots: {
        'topology-boundaries': 'sys-top-plugin-microkernel',
        'data-storage-flow': 'sys-dat-vector-hybrid-rag',
        'resilience-traffic': 'sys-res-token-bucket-rate-limit',
        'ai-observability-ops': 'sys-ops-llm-gateway-router',
        'architecture-antipatterns': null,
      },
    },
    'realtime-stream-ops': {
      label: '实时流处理分析台',
      slots: {
        'topology-boundaries': 'sys-top-serverless-faas',
        'data-storage-flow': 'sys-dat-lambda-kappa-stream',
        'resilience-traffic': 'sys-res-dead-letter-queue',
        'ai-observability-ops': 'sys-ops-structured-log-pipeline',
        'architecture-antipatterns': null,
      },
    },
    'local-first-collab': {
      label: '本地优先协作应用',
      slots: {
        'topology-boundaries': 'sys-top-local-first-sync',
        'data-storage-flow': 'sys-dat-event-sourcing',
        'resilience-traffic': 'sys-res-idempotency-key',
        'ai-observability-ops': 'sys-ops-feature-flag-killswitch',
        'architecture-antipatterns': null,
      },
    },
    'global-active-active': {
      label: '全球多活金融底座',
      slots: {
        'topology-boundaries': 'sys-top-cell-based-arch',
        'data-storage-flow': 'sys-dat-sharding-consistent-hash',
        'resilience-traffic': 'sys-res-active-active-multi-region',
        'ai-observability-ops': 'sys-ops-chaos-fault-injection',
        'architecture-antipatterns': null,
      },
    },
    'legacy-strangler': {
      label: '遗留单体平滑演进',
      slots: {
        'topology-boundaries': 'sys-top-strangler-fig',
        'data-storage-flow': 'sys-dat-transactional-outbox',
        'resilience-traffic': 'sys-res-blue-green-canary',
        'ai-observability-ops': 'sys-ops-feature-flag-killswitch',
        'architecture-antipatterns': null,
      },
    },
    'edge-content-accel': {
      label: '全球边缘极速加速',
      slots: {
        'topology-boundaries': 'sys-top-edge-cdn-compute',
        'data-storage-flow': 'sys-dat-cache-aside',
        'resilience-traffic': 'sys-res-graceful-degradation',
        'ai-observability-ops': 'sys-ops-red-golden-signals',
        'architecture-antipatterns': null,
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
    trafficScale: 'medium',
    showFault: false,
    detailShowFault: true,
    compareIds: [],
    recipe: {
      'topology-boundaries': null,
      'data-storage-flow': null,
      'resilience-traffic': null,
      'ai-observability-ops': null,
      'architecture-antipatterns': null,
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

  function persist() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          trafficScale: state.trafficScale,
          showFault: state.showFault,
          compareIds: state.compareIds,
          recipe: state.recipe,
        })
      );
    } catch (_) {}
  }

  function restore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (d.trafficScale && TRAFFIC_SCALE_LABELS[d.trafficScale]) state.trafficScale = d.trafficScale;
      if (typeof d.showFault === 'boolean') state.showFault = d.showFault;
      if (Array.isArray(d.compareIds)) {
        state.compareIds = d.compareIds.filter((id) => state.itemById.has(id)).slice(0, 4);
      }
      const savedSlots = d.recipe || d.schemeSlots;
      if (savedSlots && typeof savedSlots === 'object') {
        SLOT_ORDER.forEach((k) => {
          const v = savedSlots[k];
          state.recipe[k] = v && state.itemById.has(v) ? v : null;
        });
      }
    } catch (_) {}
  }

  async function loadData() {
    if (location.protocol !== 'file:') {
      try {
        const [cRes, iRes, mRes] = await Promise.all([
          fetch('../galleries/system-and-architecture/contract.json', { cache: 'no-store' }),
          fetch('../galleries/system-and-architecture/items.json', { cache: 'no-store' }),
          fetch('../galleries/system-and-architecture/assets-manifest.json', { cache: 'no-store' }),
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
    if (window.__SYS_GALLERY_DATA__) {
      return window.__SYS_GALLERY_DATA__;
    }
    throw new Error('无法加载系统架构与工程模式图鉴数据');
  }

  function applyToolbarState() {
    document.querySelectorAll('[data-traffic-scale]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.trafficScale === state.trafficScale);
    });
    document.querySelectorAll('[data-fault-overlay]').forEach((btn) => {
      btn.classList.toggle('is-active', (btn.dataset.faultOverlay === 'on') === state.showFault);
    });
  }

  function matchesSearchAndFacets(item) {
    const q = state.search.trim().toLowerCase();
    if (q) {
      const hay = [
        item.id,
        item.name,
        ...(item.aliases || []),
        ...(item.taxonomy_path || []),
        item.summary,
        item.failure_note || '',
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
        <span>全部五大系统架构本体</span>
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
      : '全部五大系统架构本体';

    document.getElementById('result-meta').innerHTML = `
      当前视图：<strong>${escapeHtml(scopeLabel)}</strong> · 显示 <strong>${filteredCount}</strong> / ${state.items.length} 条架构拓扑 · 并发档位：<strong>${escapeHtml(TRAFFIC_SCALE_LABELS[state.trafficScale] || state.trafficScale)}</strong>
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
    grid.classList.toggle('show-sys-fault', state.showFault);

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 10px;font-weight:700;color:var(--ink);">没有同时满足当前条件的系统架构或工程模式</p>
          <p style="margin:0 0 14px;font-size:13px;">可以放宽切面筛选或清空关键词，重新浏览全部 ${state.items.length} 条动态数据流拓扑。</p>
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
        const facetTags = ['scale_tier', 'consistency_model', 'ops_complexity']
          .map((k) => `<span class="mini-facet">${escapeHtml(facetDefs[k].values[item.facets[k]])}</span>`)
          .join('');

        return `
          <article class="item-card" data-item-id="${item.id}">
            <div class="item-card-stage sys-stage-override" data-open-detail="${item.id}">
              ${window.SysSpecimens.render(item.asset_ref, {
                trafficScale: state.trafficScale,
                failureNote: item.failure_note,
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
                <button type="button" class="card-btn card-btn-scheme ${inRecipe ? 'is-in-scheme' : ''}" data-toggle-recipe="${item.id}" title="加入五维架构配方">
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
            ${inRecipe ? '已在配方中 ✓' : '+ 加入架构配方'}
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
            <div id="detail-stage-frame" class="detail-stage-frame sys-detail-frame ${state.detailShowFault ? 'show-sys-fault' : ''}">
              ${window.SysSpecimens.render(item.asset_ref, {
                trafficScale: state.trafficScale,
                failureNote: item.failure_note,
              })}
            </div>
            <div class="detail-stage-toolbar">
              <span>${escapeHtml(manifest?.focus_note || '16:9 动态数据流拓扑样本')} · ${escapeHtml(TRAFFIC_SCALE_LABELS[state.trafficScale] || state.trafficScale)}</span>
              <button type="button" class="btn-outline" id="toggle-detail-fault" style="padding:4px 9px;font-size:11.5px;">
                ${state.detailShowFault ? '隐藏故障注入透视层' : '显示故障注入透视层'}
              </button>
            </div>
          </div>

          <div class="detail-section">
            <h3>拓扑结构与工程边界特征</h3>
            <p style="margin:0 0 10px;font-size:13.5px;color:var(--ink-secondary);">${escapeHtml(item.summary)}</p>
            <ul class="feature-list">
              ${item.distinguishing_features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>
            <div class="item-card-facets" style="margin-top:12px;">${facetsHtml}</div>
          </div>

          ${
            Array.isArray(item.production_use_cases) && item.production_use_cases.length > 0
              ? `<div class="detail-section">
            <h3>典型生产落地场景</h3>
            <ul class="feature-list">
              ${item.production_use_cases.map((u) => `<li>${escapeHtml(u)}</li>`).join('')}
            </ul>
          </div>`
              : ''
          }
        </div>

        <div>
          <div class="detail-section invocation-panel">
            <h3>
              <span>生产级 AI 系统架构设计指令面板</span>
              <button type="button" class="btn-accent" style="padding:5px 11px;font-size:12px;" data-copy-prompt="${item.id}">一键复制架构 Prompt</button>
            </h3>
            <div class="prompt-box">${escapeHtml(item.ai_invocation.prompt)}</div>
            <div class="guardrail-box">
              <strong>防误用与故障红线护栏：</strong>${escapeHtml(item.ai_invocation.negative_guardrails)}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">核心容量、延迟与 SLA 参数</span>
              <button type="button" class="btn-outline" style="padding:3px 8px;font-size:11px;" data-copy-params="${item.id}">复制参数 JSON</button>
            </div>
            <table class="param-table"><tbody>${paramsRows}</tbody></table>
          </div>

          <div class="detail-section">
            <h3>双向易混架构模式对照（${(item.relations.contrasts_with || []).length}）</h3>
            ${contrastsHtml}
          </div>

          ${
            pairsHtml
              ? `<div class="detail-section"><h3>推荐黄金搭配工程组件</h3><div class="relation-pills">${pairsHtml}</div></div>`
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
        showToast('最多同时并列对比 4 条系统架构模式');
        return;
      }
      state.compareIds.push(itemId);
    }
    persist();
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
      showToast('请至少选择 2 条系统架构模式进行并列对比');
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
            <div class="compare-col-stage sys-compare-stage show-sys-fault">${window.SysSpecimens.render(item.asset_ref, {
              trafficScale: state.trafficScale,
              failureNote: item.failure_note,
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
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">自动开启故障注入透视层，同步响应当前并发档位（${escapeHtml(TRAFFIC_SCALE_LABELS[state.trafficScale] || state.trafficScale)}）</div>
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

  /* ==================== 5-Slot Architecture Composer ==================== */
  function countFilledSlots(recipeObj = state.recipe) {
    return SLOT_ORDER.filter((k) => Boolean(recipeObj[k])).length;
  }

  function updateRecipeButton() {
    const btn = document.getElementById('open-recipe-top');
    if (btn) btn.textContent = `五维架构配方 (${countFilledSlots()}/5)`;
  }

  function toggleRecipeSlot(itemId) {
    const item = state.itemById.get(itemId);
    if (!item) return;
    const dim = item.dimension;
    if (state.recipe[dim] === itemId) {
      state.recipe[dim] = null;
      showToast(`已从架构配方移除「${item.name}」`);
    } else {
      state.recipe[dim] = itemId;
      showToast(`已将「${item.name}」设为【${state.contract.entity_types[item.entity_type]}】槽位`);
    }
    persist();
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

  function analyzeRecipe(slots = state.recipe, trafficScale = state.trafficScale) {
    const warnings = [];
    const top = slots['topology-boundaries'];
    const dat = slots['data-storage-flow'];
    const res = slots['resilience-traffic'];
    const ops = slots['ai-observability-ops'];
    const trp = slots['architecture-antipatterns'];

    // R1: Anti-pattern red flag
    if (trp && state.itemById.has(trp)) {
      warnings.push(
        `架构反模式红牌：配方中包含了排雷反模式「${state.itemById.get(trp).name}」，该维度仅用于自检排雷，请移除后改用其推荐替代方案。`
      );
    }

    // R2: Peak 100k+ QPS + Modular Monolith without cache or queue/load-shedding protection
    if (
      trafficScale === 'peak' &&
      top === 'sys-top-modular-monolith' &&
      dat !== 'sys-dat-cache-aside' &&
      res !== 'sys-res-queue-load-leveling' &&
      res !== 'sys-res-load-shedding-priority'
    ) {
      warnings.push(
        '洪峰容量冲突：在 100k+ QPS 峰值负载下运行「模块化单体」且缺少旁路缓存或削峰/过载丢弃保护，单进程极易打满连接池，建议补充削峰缓冲或切换为单元化/边缘加速架构。'
      );
    }

    // R3: Low 100 QPS MVP scale + Microservices Mesh / Cell-Based over-engineering
    if (trafficScale === 'low' && (top === 'sys-top-microservices-mesh' || top === 'sys-top-cell-based-arch')) {
      warnings.push(
        '过早复杂化预警：在 100 QPS 常规 MVP 阶段引入「微服务网格 / 单元化架构」会带来极高的平台运维税，建议先采用「模块化单体 + 六边形端口」快速验证业务。'
      );
    }

    // R4: Local-First CRDT + Centralized 2PC lock clash
    if (top === 'sys-top-local-first-sync' && dat === 'sys-dat-two-phase-commit') {
      warnings.push(
        '一致性模型互斥：「本地优先 CRDT 同步」追求离线 0ms 可写与最终一致，与中心强锁的「两阶段提交（2PC）」根本冲突，建议数据层改用「事件溯源」或将强一致账本剥离为独立后端接口。'
      );
    }

    // R5: Serverless FaaS + 2PC distributed lock clash
    if (top === 'sys-top-serverless-faas' && dat === 'sys-dat-two-phase-commit') {
      warnings.push(
        '无服务器锁持有风险：将「无服务器函数（FaaS）」直接参与「2PC 分布式强锁提交」极易因冷启动与函数超时导致跨节点死锁，建议改用「事务性发件箱（Outbox）」或「Saga 异步编排」。'
      );
    }

    // R6: LLM Gateway / Agent Sandbox + Synchronous 2PC lock clash
    if (
      (ops === 'sys-ops-llm-gateway-router' || ops === 'sys-ops-agent-tool-sandbox') &&
      dat === 'sys-dat-two-phase-commit'
    ) {
      warnings.push(
        '长尾阻塞冲突：大模型推理或智能体工具调用耗时数秒至数十秒，绝不可在「2PC 强一致数据库事务锁」内等待 LLM 返回，建议改用「混合 RAG + 幂等键/异步 Outbox」。'
      );
    }

    // R7: Edge CDN Compute + Synchronous 2PC commit clash
    if (top === 'sys-top-edge-cdn-compute' && dat === 'sys-dat-two-phase-commit') {
      warnings.push(
        '跨洋 RTT 冲突：「边缘计算节点」追求 20–50ms 就近响应，若在边缘同步发起跨区域「2PC 提交」会引入 100ms+ 多次光速往返，建议边缘层仅搭配「旁路缓存」或「异步队列」。'
      );
    }

    // R8: Chaos Fault Injection at Low 100 QPS on Modular Monolith
    if (trafficScale === 'low' && top === 'sys-top-modular-monolith' && ops === 'sys-ops-chaos-fault-injection') {
      warnings.push(
        '演练 ROI 错配：100 QPS 单体初期直接建设「混沌工程故障注入」投入产出比过低，建议优先落地「黄金四信号 SLO」与「自动化集成测试」。'
      );
    }

    return warnings;
  }

  function buildMasterPrompt(slots = state.recipe, trafficScale = state.trafficScale) {
    const filled = SLOT_ORDER.map((k) => ({
      dim: k,
      item: slots[k] ? state.itemById.get(slots[k]) : null,
    })).filter((x) => x.item);

    if (filled.length === 0) {
      return '// 请在卡片上点击「+ 配方」或选用顶部 8 套零冲突架构蓝图，系统将自动合成可直接投喂 AI 的五维系统架构总控指令（Master Architecture Brief）。';
    }

    const warnings = analyzeRecipe(slots, trafficScale);
    const lines = [
      '=== 5-DIMENSION SYSTEM ARCHITECTURE & ENGINEERING MASTER BRIEF ===',
      `Slots Filled: ${filled.length}/5`,
      `Target Traffic Scale: ${trafficScale} (${TRAFFIC_SCALE_LABELS[trafficScale] || trafficScale})`,
      `Pattern IDs: ${filled.map((x) => `${x.dim}=${x.item.id}`).join(' | ')}`,
      '',
      '[TOPOLOGY, DATA FLOW, RESILIENCE & OBSERVABILITY SPECS]',
    ];

    for (const { dim, item } of filled) {
      const dimLabel = state.contract.dimensions.find((d) => d.id === dim)?.name || dim;
      lines.push(`- ${dimLabel} — ${item.name} (${item.aliases[0] || item.id}):`);
      lines.push(`  Prompt: ${item.ai_invocation.prompt}`);
      lines.push(`  Guardrail: ${item.ai_invocation.negative_guardrails}`);
      lines.push(`  Failure Check: ${item.failure_note}`);
    }

    if (warnings.length > 0) {
      lines.push('');
      lines.push('[ARCHITECTURE CONFLICT AUDIT]');
      warnings.forEach((w, i) => lines.push(`${i + 1}. ${w}`));
    }

    return lines.join('\n');
  }

  function renderRecipeModal() {
    const warnings = analyzeRecipe(state.recipe, state.trafficScale);
    const masterPrompt = buildMasterPrompt(state.recipe, state.trafficScale);
    const filledCount = countFilledSlots();

    const slotsHtml = SLOT_ORDER.map((dimId) => {
      const dimDef = state.contract.dimensions.find((d) => d.id === dimId);
      const itemId = state.recipe[dimId];
      const item = itemId ? state.itemById.get(itemId) : null;
      const isTrap = dimId === 'architecture-antipatterns' && Boolean(item);
      return `
        <div class="sys-slot-card ${item ? 'is-filled' : ''} ${isTrap ? 'is-trap-slot' : ''}">
          <div class="sys-slot-top">
            <span class="sys-slot-dim">${String(dimDef.order).padStart(2, '0')}. ${escapeHtml(dimDef.name)}</span>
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
              ? `<div class="sys-slot-name">${escapeHtml(item.name)}</div>
                 <div class="sys-slot-meta">${escapeHtml(item.id)} · ${escapeHtml(item.aliases[0] || '')}</div>`
              : `<div class="sys-slot-empty">${
                  dimId === 'architecture-antipatterns'
                    ? '排雷警戒槽（生产架构配方应保持为空，仅故障复盘时选入）'
                    : '未选择该维度槽位（按系统目标选配拓扑/数据/韧性/AI观测）'
                }</div>`
          }
        </div>
      `;
    }).join('');

    const presetBtns = Object.entries(SYS_PRESETS)
      .map(([key, p]) => `<button type="button" class="btn-outline" style="padding:4px 9px;font-size:11.5px;" data-sys-preset="${key}">${escapeHtml(p.label)}</button>`)
      .join('');

    const conflictHtml =
      filledCount < 2 && !state.recipe['architecture-antipatterns']
        ? `<div class="composer-conflicts is-clean"><strong>架构一致性与并发容量审计：</strong>当前已选 ${filledCount}/5 个槽位。选择 2 个以上将自动排查洪峰超载、MVP 过度设计、2PC 与本地优先/FaaS/LLM/边缘节点互斥及反模式红牌。</div>`
        : warnings.length === 0
        ? `<div class="composer-conflicts is-clean"><strong>架构兼容性闭环通过（0 冲突）：</strong>当前 ${filledCount}/5 维度模式在 ${escapeHtml(TRAFFIC_SCALE_LABELS[state.trafficScale] || state.trafficScale)} 下高度协调一致。</div>`
        : `<div class="composer-conflicts"><strong>检测到 ${warnings.length} 项架构风险冲突预警：</strong><ul>${warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul></div>`;

    document.getElementById('recipe-modal').innerHTML = `
      <div class="detail-header">
        <div>
          <h2 class="detail-title" style="font-size:20px;">五维系统架构配方组合器（${filledCount}/5）</h2>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">正交组合 拓扑边界 × 数据流存储 × 韧性限流 × AI 可观测，自动拦截一致性与并发冲突</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" class="btn-outline" id="recipe-clear-all">清空配方</button>
          <button type="button" class="detail-close" id="close-recipe-btn" aria-label="关闭">×</button>
        </div>
      </div>
      <div style="padding:10px 20px 0;display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">快捷零冲突架构蓝图：</span>
        ${presetBtns}
      </div>
      <div class="composer-body">
        <div class="sys-slot-grid">${slotsHtml}</div>
        <div>
          ${conflictHtml}
          <div class="detail-section invocation-panel" style="margin-top:0;">
            <h3>
              <span>五维总控 AI 系统架构设计指令（Master Brief）</span>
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
      persist();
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

      if (target.dataset.trafficScale) {
        state.trafficScale = target.dataset.trafficScale;
        persist();
        renderGrid();
        if (state.activeDetailId) {
          const it = state.itemById.get(state.activeDetailId);
          if (it) renderDetailModal(it);
        }
        if (document.getElementById('compare-backdrop')?.classList.contains('open')) openCompareModal();
        if (document.getElementById('recipe-backdrop')?.classList.contains('open')) renderRecipeModal();
        return;
      }
      if (target.dataset.faultOverlay) {
        state.showFault = target.dataset.faultOverlay === 'on';
        persist();
        renderGrid();
        return;
      }
      if (target.dataset.sysPreset) {
        const preset = SYS_PRESETS[target.dataset.sysPreset];
        if (preset) {
          state.recipe = { ...preset.slots };
          persist();
          updateRecipeButton();
          renderGrid();
          openRecipeModal();
          showToast(`已载入架构蓝图「${preset.label}」`);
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
        persist();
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
        persist();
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
        if (it) copyText(it.ai_invocation.prompt, `「${it.name}」架构设计 Prompt`);
        return;
      }
      if (target.dataset.copyParams) {
        const it = state.itemById.get(target.dataset.copyParams);
        if (it) copyText(JSON.stringify(it.ai_invocation.parameters, null, 2), `「${it.name}」容量与 SLA 参数`);
        return;
      }
      if (target.id === 'toggle-detail-fault') {
        state.detailShowFault = !state.detailShowFault;
        const frame = document.getElementById('detail-stage-frame');
        if (frame) frame.classList.toggle('show-sys-fault', state.detailShowFault);
        target.textContent = state.detailShowFault ? '隐藏故障注入透视层' : '显示故障注入透视层';
        return;
      }
      if (target.id === 'recipe-clear-all') {
        SLOT_ORDER.forEach((k) => {
          state.recipe[k] = null;
        });
        persist();
        updateRecipeButton();
        renderGrid();
        renderRecipeModal();
        showToast('已清空五维架构配方');
        return;
      }
      if (target.id === 'recipe-copy-master') {
        copyText(buildMasterPrompt(state.recipe, state.trafficScale), '五维系统架构 Master Brief');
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
            schema: 'domain-instance-gallery/system-architecture-recipe/v3',
            generated_at: new Date().toISOString(),
            traffic_scale: state.trafficScale,
            slots,
            warnings: analyzeRecipe(state.recipe, state.trafficScale),
            master_prompt: buildMasterPrompt(state.recipe, state.trafficScale),
          },
          'system-architecture-recipe-v3.json'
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

  window.__SYS_APP_API__ = {
    SYS_PRESETS,
    TRAFFIC_SCALE_LABELS,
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

      restore();

      document.getElementById('delivery-badge').textContent = `完整交付 · ${state.items.length} 架构模式`;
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

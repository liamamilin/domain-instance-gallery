(function () {
  'use strict';

  const STORAGE_KEY = 'dig_col_gallery_v3_state';
  const SLOT_ORDER = [
    'decision-governance',
    'meeting-rituals',
    'async-documentation',
    'feedback-alignment',
    'collaboration-antipatterns',
  ];

  const TEAM_SIZE_LABELS = {
    small: '小团队 5–10 人（高信任轻仪式）',
    medium: '成长期 15–50 人（跨职能协作）',
    large: '规模化 100+ 人（跨时区/多部门治理）',
  };

  const COL_PRESETS = {
    'startup-fast-loop': {
      label: '早期创业极速闭环',
      slots: {
        'decision-governance': 'col-dec-one-way-two-way-door',
        'meeting-rituals': 'col-mtg-daily-standup-board',
        'async-documentation': 'col-asy-maker-schedule-blocks',
        'feedback-alignment': 'col-fbk-pyramid-bluf',
        'collaboration-antipatterns': null,
      },
    },
    'remote-async-first': {
      label: '全球远程异步优先',
      slots: {
        'decision-governance': 'col-dec-rfc-comment-window',
        'meeting-rituals': 'col-mtg-demo-day-show-tell',
        'async-documentation': 'col-asy-handbook-first',
        'feedback-alignment': 'col-fbk-two-tier-feedback-level',
        'collaboration-antipatterns': null,
      },
    },
    'product-engineering-triad': {
      label: '产研设铁三角节律',
      slots: {
        'decision-governance': 'col-dec-dri-single-owner',
        'meeting-rituals': 'col-mtg-sprint-retro-4ls',
        'async-documentation': 'col-asy-pr-stacked-review',
        'feedback-alignment': 'col-fbk-retro-action-accountability',
        'collaboration-antipatterns': null,
      },
    },
    'high-stakes-launch': {
      label: '重大发布风控作战',
      slots: {
        'decision-governance': 'col-dec-red-team-premortem',
        'meeting-rituals': 'col-mtg-silent-six-pager',
        'async-documentation': 'col-asy-working-backwards-prfaq',
        'feedback-alignment': 'col-fbk-stakeholder-map-sync',
        'collaboration-antipatterns': null,
      },
    },
    'scaleup-cross-team': {
      label: '百人跨部门治理',
      slots: {
        'decision-governance': 'col-dec-daci-driver',
        'meeting-rituals': 'col-mtg-quarterly-okr-alignment',
        'async-documentation': 'col-asy-decision-digest-log',
        'feedback-alignment': 'col-fbk-skip-level-listening',
        'collaboration-antipatterns': null,
      },
    },
    'design-studio-critique': {
      label: '设计创意评审流',
      slots: {
        'decision-governance': 'col-dec-consent-vs-consensus',
        'meeting-rituals': 'col-mtg-design-critique-framed',
        'async-documentation': 'col-asy-loom-video-brief',
        'feedback-alignment': 'col-fbk-two-tier-feedback-level',
        'collaboration-antipatterns': null,
      },
    },
    'incident-recovery-ops': {
      label: '事故复盘改进闭环',
      slots: {
        'decision-governance': 'col-dec-adr-arch-decision',
        'meeting-rituals': 'col-mtg-blameless-postmortem',
        'async-documentation': 'col-asy-meeting-notes-action-owner',
        'feedback-alignment': 'col-fbk-retro-action-accountability',
        'collaboration-antipatterns': null,
      },
    },
    'coaching-feedback-culture': {
      label: '高坦诚辅导文化',
      slots: {
        'decision-governance': 'col-dec-disagree-and-commit',
        'meeting-rituals': 'col-mtg-one-on-one-coaching',
        'async-documentation': 'col-asy-readme-user-manual',
        'feedback-alignment': 'col-fbk-sbi-model',
        'collaboration-antipatterns': null,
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
    teamSize: 'medium',
    showFriction: false,
    detailShowFriction: true,
    compareIds: [],
    recipe: {
      'decision-governance': null,
      'meeting-rituals': null,
      'async-documentation': null,
      'feedback-alignment': null,
      'collaboration-antipatterns': null,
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
          teamSize: state.teamSize,
          showFriction: state.showFriction,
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
      if (d.teamSize && TEAM_SIZE_LABELS[d.teamSize]) state.teamSize = d.teamSize;
      if (typeof d.showFriction === 'boolean') state.showFriction = d.showFriction;
      if (Array.isArray(d.compareIds)) {
        state.compareIds = d.compareIds.filter((id) => state.itemById.has(id)).slice(0, 4);
      }
      if (d.recipe && typeof d.recipe === 'object') {
        SLOT_ORDER.forEach((k) => {
          const v = d.recipe[k];
          state.recipe[k] = v && state.itemById.has(v) ? v : null;
        });
      }
    } catch (_) {}
  }

  async function loadData() {
    if (location.protocol !== 'file:') {
      try {
        const [cRes, iRes, mRes] = await Promise.all([
          fetch('../galleries/collaboration-and-rituals/contract.json', { cache: 'no-store' }),
          fetch('../galleries/collaboration-and-rituals/items.json', { cache: 'no-store' }),
          fetch('../galleries/collaboration-and-rituals/assets-manifest.json', { cache: 'no-store' }),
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
    if (window.__COL_GALLERY_DATA__) {
      return window.__COL_GALLERY_DATA__;
    }
    throw new Error('无法加载协作、沟通与会议仪式图鉴数据');
  }

  function applyToolbarState() {
    document.querySelectorAll('[data-team-size]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.teamSize === state.teamSize);
    });
    document.querySelectorAll('[data-friction-overlay]').forEach((btn) => {
      btn.classList.toggle('is-active', (btn.dataset.frictionOverlay === 'on') === state.showFriction);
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
        item.friction_note || '',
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
        <span>全部五大协作与仪式本体</span>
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
      : '全部五大协作与仪式本体';

    document.getElementById('result-meta').innerHTML = `
      当前视图：<strong>${escapeHtml(scopeLabel)}</strong> · 显示 <strong>${filteredCount}</strong> / ${state.items.length} 条协作仪式 · 规模试算：<strong>${escapeHtml(TEAM_SIZE_LABELS[state.teamSize] || state.teamSize)}</strong>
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
    grid.classList.toggle('show-col-friction', state.showFriction);

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 10px;font-weight:700;color:var(--ink);">没有同时满足当前条件的协作机制或会议仪式</p>
          <p style="margin:0 0 14px;font-size:13px;">可以放宽切面筛选或清空关键词，重新浏览全部 ${state.items.length} 条协作流程与仪式图谱。</p>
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
        const facetTags = ['sync_mode', 'team_scale', 'cadence']
          .map((k) => `<span class="mini-facet">${escapeHtml(facetDefs[k].values[item.facets[k]])}</span>`)
          .join('');

        return `
          <article class="item-card" data-item-id="${item.id}">
            <div class="item-card-stage col-stage-override" data-open-detail="${item.id}">
              ${window.ColSpecimens.render(item.asset_ref, {
                teamSize: state.teamSize,
                frictionNote: item.friction_note,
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
                <button type="button" class="card-btn card-btn-primary" data-open-detail="${item.id}">详情与模板</button>
                <button type="button" class="card-btn ${inCompare ? 'is-selected' : ''}" data-toggle-compare="${item.id}">
                  ${inCompare ? '对比中 ✓' : '+ 对比'}
                </button>
                <button type="button" class="card-btn card-btn-scheme ${inRecipe ? 'is-in-scheme' : ''}" data-toggle-recipe="${item.id}" title="加入五维团队 OS">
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
            ${inRecipe ? '已在团队 OS ✓' : '+ 加入团队 OS'}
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
            <div id="detail-stage-frame" class="detail-stage-frame col-detail-frame ${state.detailShowFriction ? 'show-col-friction' : ''}">
              ${window.ColSpecimens.render(item.asset_ref, {
                teamSize: state.teamSize,
                frictionNote: item.friction_note,
              })}
            </div>
            <div class="detail-stage-toolbar">
              <span>${escapeHtml(manifest?.focus_note || '16:9 协作流程与仪式图谱')} · ${escapeHtml(TEAM_SIZE_LABELS[state.teamSize] || state.teamSize)}</span>
              <button type="button" class="btn-outline" id="toggle-detail-friction" style="padding:4px 9px;font-size:11.5px;">
                ${state.detailShowFriction ? '隐藏内耗/失效透视层' : '显示内耗/失效透视层'}
              </button>
            </div>
          </div>

          <div class="detail-section">
            <h3>机制结构与推行辨别特征</h3>
            <p style="margin:0 0 10px;font-size:13.5px;color:var(--ink-secondary);">${escapeHtml(item.summary)}</p>
            <ul class="feature-list">
              ${item.distinguishing_features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>
            <div class="item-card-facets" style="margin-top:12px;">${facetsHtml}</div>
          </div>

          <div class="detail-section">
            <h3>典型团队落地场景</h3>
            <ul class="feature-list">
              ${item.production_use_cases.map((u) => `<li>${escapeHtml(u)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div>
          <div class="detail-section invocation-panel">
            <h3>
              <span>生产级 AI 会议议程 / 协作模板生成指令</span>
              <button type="button" class="btn-accent" style="padding:5px 11px;font-size:12px;" data-copy-prompt="${item.id}">一键复制指令 Prompt</button>
            </h3>
            <div class="prompt-box">${escapeHtml(item.ai_invocation.prompt)}</div>
            <div class="guardrail-box">
              <strong>内耗红线与防变味护栏：</strong>${escapeHtml(item.ai_invocation.negative_guardrails)}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">核心时间盒、角色与 SLA 参数</span>
              <button type="button" class="btn-outline" style="padding:3px 8px;font-size:11px;" data-copy-params="${item.id}">复制参数 JSON</button>
            </div>
            <table class="param-table"><tbody>${paramsRows}</tbody></table>
          </div>

          <div class="detail-section">
            <h3>双向易混机制与仪式对照（${(item.relations.contrasts_with || []).length}）</h3>
            ${contrastsHtml}
          </div>

          ${
            pairsHtml
              ? `<div class="detail-section"><h3>推荐配套协作协议</h3><div class="relation-pills">${pairsHtml}</div></div>`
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
        showToast('最多同时并列对比 4 条协作机制或会议仪式');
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
      showToast('请至少选择 2 条协作机制或仪式进行并列对比');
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
            <div class="compare-col-stage col-compare-stage show-col-friction">${window.ColSpecimens.render(item.asset_ref, {
              teamSize: state.teamSize,
              frictionNote: item.friction_note,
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
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">自动开启内耗/失效透视层，同步响应当前团队规模（${escapeHtml(TEAM_SIZE_LABELS[state.teamSize] || state.teamSize)}）</div>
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

  /* ==================== 5-Slot Team OS Composer ==================== */
  function countFilledSlots(recipeObj = state.recipe) {
    return SLOT_ORDER.filter((k) => Boolean(recipeObj[k])).length;
  }

  function updateRecipeButton() {
    const btn = document.getElementById('open-recipe-top');
    if (btn) btn.textContent = `五维团队 OS (${countFilledSlots()}/5)`;
  }

  function toggleRecipeSlot(itemId) {
    const item = state.itemById.get(itemId);
    if (!item) return;
    const dim = item.dimension;
    if (state.recipe[dim] === itemId) {
      state.recipe[dim] = null;
      showToast(`已从团队 OS 移除「${item.name}」`);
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

  function analyzeRecipe(slots = state.recipe, teamSize = state.teamSize) {
    const warnings = [];
    const dec = slots['decision-governance'];
    const mtg = slots['meeting-rituals'];
    const asy = slots['async-documentation'];
    const fbk = slots['feedback-alignment'];
    const trp = slots['collaboration-antipatterns'];

    // R1: Anti-pattern red flag
    if (trp && state.itemById.has(trp)) {
      warnings.push(
        `协作反模式红牌：当前团队 OS 包含了组织排雷反模式「${state.itemById.get(trp).name}」，该维度仅用于自检排雷，请移除并切换至推荐替代协议。`
      );
    }

    // R2: Small 5-10 person team over-engineered with heavy enterprise governance
    if (
      teamSize === 'small' &&
      (dec === 'col-dec-rapids-bain' || mtg === 'col-mtg-quarterly-okr-alignment' || asy === 'col-asy-follow-the-sun-handoff')
    ) {
      warnings.push(
        '小团队过度官僚化预警：5–10 人敏捷小队引入「RAPID 集团权责 / 跨部门季度 OKR 校准 / 跨时区日不落交接」流程税过重，建议精简为「单双向门分级 + DRI + 创造者时间块」。'
      );
    }

    // R3: Large 100+ org relying on daily live standup without async SSOT/digest
    if (
      teamSize === 'large' &&
      mtg === 'col-mtg-daily-standup-board' &&
      asy !== 'col-asy-handbook-first' &&
      asy !== 'col-asy-decision-digest-log' &&
      asy !== 'col-asy-public-channel-default'
    ) {
      warnings.push(
        '百人规模信息衰减预警：100+ 人组织若只靠小队「每日同步站会」而缺乏「手册优先 SSOT / 周度决策摘要 / 公开频道默认透明」，跨部门很快会出现严重信息孤岛。'
      );
    }

    // R4: Follow-the-Sun cross-timezone handoff + synchronous daily standup clash
    if (asy === 'col-asy-follow-the-sun-handoff' && mtg === 'col-mtg-daily-standup-board') {
      warnings.push(
        '跨时区同步冲突：「日不落跨时区交接」团队若强行要求全员参加「每日同步走板站会」，会迫使部分时区长期熬夜；建议站会改用「异步文字状态同步（Async Check-In）」。'
      );
    }

    // R5: Silent 6-Pager + 5-min Loom Video Brief double-artifact overhead
    if (mtg === 'col-mtg-silent-six-pager' && asy === 'col-asy-loom-video-brief') {
      warnings.push(
        '评审载体冗余冲突：同一提案同时要求撰写「六页纸完整叙事文档」与录制「异步视频讲解」会造成双倍准备负担；战略决策留六页纸，视觉/原型走查留 5 分钟录屏。'
      );
    }

    // R6: Long-window async RFC + 45-min Lightning Decision Jam rhythm clash
    if (dec === 'col-dec-rfc-comment-window' && mtg === 'col-mtg-lightning-decision-jam') {
      warnings.push(
        '收敛节奏错配：「RFC 48–72h 异步书面征询」面向深思熟虑的复杂不可逆方案，而「45 分钟闪电决策工作坊（LDJ）」面向快速静音锁定轻量实验，不宜混用于同一议题。'
      );
    }

    // R7: Blameless Postmortem + RACI accountability matrix blame-drift warning
    if (mtg === 'col-mtg-blameless-postmortem' && dec === 'col-dec-raci-matrix') {
      warnings.push(
        '心理安全感摩擦风险：「无指责故障复盘」强调剖析系统缺陷而非追责个人，若同时套用静态「RACI 矩阵」易滑向追查谁是 A/R 的问责氛围，建议改配「DRI 改进负责 + 复盘行动闭环」。'
      );
    }

    // R8: Open Space Unconference at large org without Decision Digest / Notes closure
    if (
      mtg === 'col-mtg-open-space-unconference' &&
      dec === 'col-dec-dri-single-owner' &&
      asy !== 'col-asy-decision-digest-log' &&
      asy !== 'col-asy-meeting-notes-action-owner'
    ) {
      warnings.push(
        '发散会议落地断层：「开放空间共创」属于高发散自组织研讨，搭配「DRI 单点推进」时务必配套「周度决策摘要」或「纪要行动项闭环」，防止会场热烈但会后失忆。'
      );
    }

    return warnings;
  }

  function buildMasterPrompt(slots = state.recipe, teamSize = state.teamSize) {
    const filled = SLOT_ORDER.map((k) => ({
      dim: k,
      item: slots[k] ? state.itemById.get(slots[k]) : null,
    })).filter((x) => x.item);

    if (filled.length === 0) {
      return '// 请在卡片上点击「+ 配方」或选用顶部 8 套零冲突团队 OS 预设，系统将自动合成可直接落地的五维团队协作操作系统总控指南（Master Team OS Brief）。';
    }

    const warnings = analyzeRecipe(slots, teamSize);
    const lines = [
      '=== 5-DIMENSION TEAM COLLABORATION & RITUALS OPERATING SYSTEM ===',
      `Slots Filled: ${filled.length}/5`,
      `Target Team Scale: ${teamSize} (${TEAM_SIZE_LABELS[teamSize] || teamSize})`,
      `Ritual IDs: ${filled.map((x) => `${x.dim}=${x.item.id}`).join(' | ')}`,
      '',
      '[DECISION, MEETING CADENCE, ASYNC & FEEDBACK PROTOCOLS]',
    ];

    for (const { dim, item } of filled) {
      const dimLabel = state.contract.dimensions.find((d) => d.id === dim)?.name || dim;
      lines.push(`- ${dimLabel} — ${item.name} (${item.aliases[0] || item.id}):`);
      lines.push(`  Prompt: ${item.ai_invocation.prompt}`);
      lines.push(`  Guardrail: ${item.ai_invocation.negative_guardrails}`);
      lines.push(`  Friction Check: ${item.friction_note}`);
    }

    if (warnings.length > 0) {
      lines.push('');
      lines.push('[COLLABORATION CONFLICT AUDIT]');
      warnings.forEach((w, i) => lines.push(`${i + 1}. ${w}`));
    }

    return lines.join('\n');
  }

  function renderRecipeModal() {
    const warnings = analyzeRecipe(state.recipe, state.teamSize);
    const masterPrompt = buildMasterPrompt(state.recipe, state.teamSize);
    const filledCount = countFilledSlots();

    const slotsHtml = SLOT_ORDER.map((dimId) => {
      const dimDef = state.contract.dimensions.find((d) => d.id === dimId);
      const itemId = state.recipe[dimId];
      const item = itemId ? state.itemById.get(itemId) : null;
      const isTrap = dimId === 'collaboration-antipatterns' && Boolean(item);
      return `
        <div class="col-slot-card ${item ? 'is-filled' : ''} ${isTrap ? 'is-trap-slot' : ''}">
          <div class="col-slot-top">
            <span class="col-slot-dim">${String(dimDef.order).padStart(2, '0')}. ${escapeHtml(dimDef.name)}</span>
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
              ? `<div class="col-slot-name">${escapeHtml(item.name)}</div>
                 <div class="col-slot-meta">${escapeHtml(item.id)} · ${escapeHtml(item.aliases[0] || '')}</div>`
              : `<div class="col-slot-empty">${
                  dimId === 'collaboration-antipatterns'
                    ? '排雷警戒槽（健康团队 OS 应保持为空，仅诊断组织内耗时选入）'
                    : '未选择该维度槽位（按团队阶段选配决策/会议/异步/反馈协议）'
                }</div>`
          }
        </div>
      `;
    }).join('');

    const presetBtns = Object.entries(COL_PRESETS)
      .map(([key, p]) => `<button type="button" class="btn-outline" style="padding:4px 9px;font-size:11.5px;" data-col-preset="${key}">${escapeHtml(p.label)}</button>`)
      .join('');

    const conflictHtml =
      filledCount < 2 && !state.recipe['collaboration-antipatterns']
        ? `<div class="composer-conflicts is-clean"><strong>协作节律与组织规模审计：</strong>当前已选 ${filledCount}/5 个槽位。选择 2 个以上将自动排查小团队过度官僚化、跨时区站会冲突、载体冗余、无指责复盘追责摩擦及反模式红牌。</div>`
        : warnings.length === 0
        ? `<div class="composer-conflicts is-clean"><strong>团队协作 OS 闭环通过（0 冲突）：</strong>当前 ${filledCount}/5 维度协议在 ${escapeHtml(TEAM_SIZE_LABELS[state.teamSize] || state.teamSize)} 下节律轻重得当、高度自洽。</div>`
        : `<div class="composer-conflicts"><strong>检测到 ${warnings.length} 项协作摩擦与冲突预警：</strong><ul>${warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul></div>`;

    document.getElementById('recipe-modal').innerHTML = `
      <div class="detail-header">
        <div>
          <h2 class="detail-title" style="font-size:20px;">五维团队 OS 协作配方组合器（${filledCount}/5）</h2>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">正交组合 决策权责 × 同步仪式 × 异步流转 × 反馈对齐，自动拦截过度流程税与协作内耗</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" class="btn-outline" id="recipe-clear-all">清空配方</button>
          <button type="button" class="detail-close" id="close-recipe-btn" aria-label="关闭">×</button>
        </div>
      </div>
      <div style="padding:10px 20px 0;display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">快捷零冲突团队 OS 预设：</span>
        ${presetBtns}
      </div>
      <div class="composer-body">
        <div class="col-slot-grid">${slotsHtml}</div>
        <div>
          ${conflictHtml}
          <div class="detail-section invocation-panel" style="margin-top:0;">
            <h3>
              <span>五维总控团队协作章程指令（Master Team OS Brief）</span>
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

      if (target.dataset.teamSize) {
        state.teamSize = target.dataset.teamSize;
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
      if (target.dataset.frictionOverlay) {
        state.showFriction = target.dataset.frictionOverlay === 'on';
        persist();
        renderGrid();
        return;
      }
      if (target.dataset.colPreset) {
        const preset = COL_PRESETS[target.dataset.colPreset];
        if (preset) {
          state.recipe = { ...preset.slots };
          persist();
          updateRecipeButton();
          renderGrid();
          openRecipeModal();
          showToast(`已载入团队 OS 预设「${preset.label}」`);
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
        if (it) copyText(it.ai_invocation.prompt, `「${it.name}」协作与仪式 Prompt`);
        return;
      }
      if (target.dataset.copyParams) {
        const it = state.itemById.get(target.dataset.copyParams);
        if (it) copyText(JSON.stringify(it.ai_invocation.parameters, null, 2), `「${it.name}」时间盒与角色参数`);
        return;
      }
      if (target.id === 'toggle-detail-friction') {
        state.detailShowFriction = !state.detailShowFriction;
        const frame = document.getElementById('detail-stage-frame');
        if (frame) frame.classList.toggle('show-col-friction', state.detailShowFriction);
        target.textContent = state.detailShowFriction ? '隐藏内耗/失效透视层' : '显示内耗/失效透视层';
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
        showToast('已清空五维团队 OS 配方');
        return;
      }
      if (target.id === 'recipe-copy-master') {
        copyText(buildMasterPrompt(state.recipe, state.teamSize), '五维团队 OS 总控指南');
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
            schema: 'domain-instance-gallery/team-collaboration-os/v3',
            generated_at: new Date().toISOString(),
            team_size: state.teamSize,
            slots,
            warnings: analyzeRecipe(state.recipe, state.teamSize),
            master_prompt: buildMasterPrompt(state.recipe, state.teamSize),
          },
          'team-collaboration-os-v3.json'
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

  window.__COL_APP_API__ = {
    COL_PRESETS,
    TEAM_SIZE_LABELS,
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

      document.getElementById('delivery-badge').textContent = `完整交付 · ${state.items.length} 协作仪式`;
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

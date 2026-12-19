(function () {
  'use strict';

  const VOICE_PRESETS = {
    'exec-memo': {
      label: '高管决策备忘录',
      slots: {
        register: 'ls-style-mckinsey-brief',
        tone: 'ls-tone-decisive-executive',
        narrative: 'ls-narr-prep-pyramid',
        rhetoric: 'ls-rhet-data-humanize',
        rhythm: 'ls-rhythm-modular-scannable',
      },
    },
    columnist: {
      label: '深度商业锐评专栏',
      slots: {
        register: 'ls-style-economist-essay',
        tone: 'ls-tone-witty-dry',
        narrative: 'ls-narr-zoom-in-out',
        rhetoric: 'ls-rhet-understatement-punch',
        rhythm: 'ls-rhythm-long-short-wave',
      },
    },
    'product-launch': {
      label: '新品发布宣言文案',
      slots: {
        register: 'ls-style-apple-launch',
        tone: 'ls-tone-manifesto-bold',
        narrative: 'ls-narr-before-after-bridge',
        rhetoric: 'ls-rhet-contrast-antithesis',
        rhythm: 'ls-rhythm-parallel-cadence',
      },
    },
    'spoken-script': {
      label: '高留存知识口播稿',
      slots: {
        register: 'ls-style-spoken-script',
        tone: 'ls-tone-warm-peer',
        narrative: 'ls-narr-scqa',
        rhetoric: 'ls-rhet-concrete-analogy',
        rhythm: 'ls-rhythm-dialogue-qa',
      },
    },
    'diplomatic-pushback': {
      label: '高情商委婉推进/拒绝',
      slots: {
        register: 'ls-style-mckinsey-brief',
        tone: 'ls-tone-diplomatic-tactful',
        narrative: 'ls-narr-scqa',
        rhetoric: 'ls-rhet-steelman-reframe',
        rhythm: 'ls-rhythm-modular-scannable',
      },
    },
    'incident-apology': {
      label: '事故担责与复盘公告',
      slots: {
        register: 'ls-style-ap-newswire',
        tone: 'ls-tone-accountable-apology',
        narrative: 'ls-narr-star-postmortem',
        rhetoric: 'ls-rhet-data-humanize',
        rhythm: 'ls-rhythm-modular-scannable',
      },
    },
    'founder-letter': {
      label: '创始人致用户公开信',
      slots: {
        register: 'ls-style-founder-letter',
        tone: 'ls-tone-candid-direct',
        narrative: 'ls-narr-chronicle-milestone',
        rhetoric: 'ls-rhet-concession-pivot',
        rhythm: 'ls-rhythm-airy-whitespace',
      },
    },
    'tech-rfc': {
      label: '技术架构权衡 RFC',
      slots: {
        register: 'ls-style-tech-docs',
        tone: 'ls-tone-skeptical-analytical',
        narrative: 'ls-narr-tradeoff-matrix',
        rhetoric: 'ls-rhet-concession-pivot',
        rhythm: 'ls-rhythm-modular-scannable',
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
    activeTopic: 'workplace',
    showMarks: false,
    detailShowMarks: true,
    compareIds: [],
    recipe: {
      register: null,
      tone: null,
      narrative: null,
      rhetoric: null,
      rhythm: null,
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
          fetch('../galleries/language-and-style/contract.json', { cache: 'no-store' }),
          fetch('../galleries/language-and-style/items.json', { cache: 'no-store' }),
          fetch('../galleries/language-and-style/assets-manifest.json', { cache: 'no-store' }),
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
    if (window.__LS_GALLERY_DATA__) {
      return window.__LS_GALLERY_DATA__;
    }
    throw new Error('无法加载语言与文风图鉴数据');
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
        item.specimens?.workplace || '',
        item.specimens?.product || '',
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

  function getRecipeCount() {
    return Object.values(state.recipe).filter(Boolean).length;
  }

  function updateRecipeButton() {
    const btn = document.getElementById('open-recipe-top');
    if (btn) btn.textContent = `五维文风配方 (${getRecipeCount()}/5)`;
  }

  function renderTopicBanner() {
    const el = document.getElementById('topic-banner');
    if (!el || !state.contract?.anchor_topics) return;
    const topic = state.contract.anchor_topics[state.activeTopic];
    if (!topic) return;
    el.innerHTML = `
      <div>
        <strong>当前控制变量母题：</strong>${escapeHtml(topic.label)} —「${escapeHtml(topic.brief)}」
      </div>
      <span style="font-size:11.5px;color:var(--ink-muted);">所有 ${state.items.length} 条样本均在同一事实前提下改写，便于直接分辨语感、结构与节奏差异</span>
    `;
  }

  function renderNavTree() {
    const baseMatches = state.items.filter(matchesSearchAndFacets);
    const allActive = !state.dimension && !state.branch;
    let html = `
      <button type="button" class="nav-item-btn ${allActive ? 'is-active' : ''}" data-nav-dim="" data-nav-branch="">
        <span>全部五大语言本体</span>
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
      : '全部五大语言与文风本体';

    document.getElementById('result-meta').innerHTML = `
      当前视图：<strong>${escapeHtml(scopeLabel)}</strong> · 显示 <strong>${filteredCount}</strong> / ${state.items.length} 条控制变量文本原型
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
    renderTopicBanner();
    renderNavTree();
    renderActiveChips(items.length);

    document.querySelectorAll('[data-anchor-topic]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.anchorTopic === state.activeTopic);
    });
    document.querySelectorAll('[data-marks-overlay]').forEach((btn) => {
      btn.classList.toggle('is-active', (btn.dataset.marksOverlay === 'on') === state.showMarks);
    });

    const grid = document.getElementById('item-grid');
    grid.classList.toggle('show-ls-marks', state.showMarks);

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 10px;font-weight:700;color:var(--ink);">没有同时满足当前条件的语言与文风原型</p>
          <p style="margin:0 0 14px;font-size:13px;">可以放宽切面组合或清空关键词，重新探索全部 ${state.items.length} 条规范实例。</p>
          <button type="button" class="btn-primary" data-clear-all="1">重置所有筛选</button>
        </div>
      `;
      return;
    }

    const entityLabels = state.contract.entity_types;
    const facetDefs = state.contract.facets;
    const topicLabel = state.contract.anchor_topics[state.activeTopic]?.label;

    grid.innerHTML = items
      .map((item) => {
        const inCompare = state.compareIds.includes(item.id);
        const inRecipe = state.recipe[item.dimension] === item.id;
        const facetTags = ['formality', 'temperature', 'medium_fit']
          .map((k) => `<span class="mini-facet">${escapeHtml(facetDefs[k].values[item.facets[k]])}</span>`)
          .join('');

        return `
          <article class="item-card" data-item-id="${item.id}">
            <div class="item-card-stage ls-stage-override" data-open-detail="${item.id}">
              ${window.LSSpecimens.render(item, state.activeTopic, { topicLabel })}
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
                <button type="button" class="card-btn card-btn-scheme ${inRecipe ? 'is-in-scheme' : ''}" data-toggle-recipe="${item.id}" title="填入五维文风配方对应槽位">
                  ${inRecipe ? '配方中 ✓' : '+ 选入配方'}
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
    const topicObj = state.contract.anchor_topics[state.activeTopic];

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
            ${inRecipe ? '已选入配方 ✓' : '+ 选入五维配方'}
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
            <div id="detail-stage-frame" class="detail-stage-frame ls-detail-frame ${state.detailShowMarks ? 'show-ls-marks' : ''}">
              ${window.LSSpecimens.render(item, state.activeTopic, { topicLabel: topicObj?.label, isDetail: true })}
            </div>
            <div class="detail-stage-toolbar" style="flex-wrap:wrap;gap:8px;">
              <div class="pill-seg-group">
                <button type="button" class="pill-seg ${state.activeTopic === 'workplace' ? 'is-active' : ''}" data-anchor-topic="workplace">母题 A · 职场决策</button>
                <button type="button" class="pill-seg ${state.activeTopic === 'product' ? 'is-active' : ''}" data-anchor-topic="product">母题 B · 产品发布</button>
              </div>
              <div style="display:flex;gap:6px;align-items:center;">
                <button type="button" class="btn-outline" id="toggle-detail-marks" style="padding:4px 9px;font-size:11.5px;">
                  ${state.detailShowMarks ? '隐藏技法标注' : '透视技法标注'}
                </button>
                <button type="button" class="btn-outline" data-copy-specimen="${item.id}" style="padding:4px 9px;font-size:11.5px;">复制纯文本样本</button>
              </div>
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
            <h3>典型 AI 写作与表达场景</h3>
            <ul class="feature-list">
              ${item.production_use_cases.map((u) => `<li>${escapeHtml(u)}</li>`).join('')}
            </ul>
            <div style="margin-top:10px;font-size:11.5px;color:var(--ink-muted);">焦点拆解：${escapeHtml(manifest?.focus_note || '')}</div>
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
              <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">核心文风控制参数</span>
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
              ? `<div class="detail-section"><h3>推荐跨维度黄金搭档</h3><div class="relation-pills">${pairsHtml}</div></div>`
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
        showToast('最多同时并列对比 4 个语言原型');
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
      showToast('请至少选择 2 个条目进行同母题并列对比');
      return;
    }
    const items = state.compareIds.map((id) => state.itemById.get(id)).filter(Boolean);
    const facetDefs = state.contract.facets;
    const topicObj = state.contract.anchor_topics[state.activeTopic];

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
            <div class="compare-col-stage ls-compare-stage show-ls-marks">${window.LSSpecimens.render(item, state.activeTopic, { topicLabel: topicObj?.label })}</div>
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
          <h2 class="detail-title" style="font-size:20px;">同母题并列对比（${items.length} 项 · 黄色切面为差异项）</h2>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">自动开启内联技法高亮，对照同一事实在不同表达下的句长、温度与说服路径</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <div class="pill-seg-group">
            <button type="button" class="pill-seg ${state.activeTopic === 'workplace' ? 'is-active' : ''}" data-anchor-topic="workplace">母题 A · 职场</button>
            <button type="button" class="pill-seg ${state.activeTopic === 'product' ? 'is-active' : ''}" data-anchor-topic="product">母题 B · 产品</button>
          </div>
          <button type="button" class="detail-close" id="close-compare-btn" aria-label="关闭">×</button>
        </div>
      </div>
      ${curatedNotes.length > 0 ? `<div class="compare-curated-note">${curatedNotes.join('')}</div>` : ''}
      <div class="compare-grid">${colsHtml}</div>
    `;
    document.getElementById('compare-backdrop').classList.add('open');
  }

  function closeCompareModal() {
    document.getElementById('compare-backdrop').classList.remove('open');
  }

  /* ==================== 5-Slot Cross-Dimension Voice & Style Recipe Composer ==================== */
  function toggleRecipeSlot(itemId) {
    const item = state.itemById.get(itemId);
    if (!item) return;
    if (state.recipe[item.dimension] === itemId) {
      state.recipe[item.dimension] = null;
      showToast(`已从配方移除：${item.name}`);
    } else {
      state.recipe[item.dimension] = itemId;
      showToast(`已选入「${item.taxonomy_path[0]}」槽位：${item.name}`);
    }
    updateRecipeButton();
    renderGrid();
    if (state.activeDetailId) {
      const it = state.itemById.get(state.activeDetailId);
      if (it) renderDetailModal(it);
    }
    if (document.getElementById('recipe-backdrop')?.classList.contains('open')) renderRecipeModal();
  }

  function analyzeRecipe(recipeObj) {
    const warnings = [];
    const get = (dim) => (recipeObj[dim] ? state.itemById.get(recipeObj[dim]) : null);
    const reg = get('register');
    const tone = get('tone');
    const narr = get('narrative');
    const rhet = get('rhetoric');
    const rhy = get('rhythm');

    if (reg && tone) {
      if (reg.facets.formality === 'formal' && tone.facets.formality === 'casual') {
        warnings.push(`语域正式度冲突：「${reg.name}」（正式庄重）搭配「${tone.name}」（口语松弛）易造成前半句像公文、后半句像聊天的割裂感。`);
      }
      if (reg.id === 'ls-style-legal-precise' && tone.facets.temperature === 'warm_sharp') {
        warnings.push(`法务精确体冲突：「${reg.name}」要求零情绪与唯一权责解释，搭配高情绪温度的「${tone.name}」会破坏契约严肃性。`);
      }
      if (reg.id === 'ls-style-internet-sharp' && tone.id === 'ls-tone-clinical-objective') {
        warnings.push(`张力抵消：「${reg.name}」依赖锋利钩子与立场，搭配「${tone.name}」会削弱传播记忆点。`);
      }
    }

    if (reg && rhy) {
      if (reg.id === 'ls-style-spoken-script' && rhy.id === 'ls-rhythm-flowing-periodic') {
        warnings.push(`载体不兼容：「${reg.name}」要求一口气 12–20 字短意群，与「${rhy.name}」（35–65 字绵密复合句）直接冲突，念出来会严重卡壳。`);
      }
      if (reg.id === 'ls-style-hemingway-iceberg' && rhy.id === 'ls-rhythm-flowing-periodic') {
        warnings.push(`句长冲突：「${reg.name}」依赖极简短白描，与「${rhy.name}」的多重从句长句相悖。`);
      }
      if ((reg.id === 'ls-style-academic-paper' || reg.id === 'ls-style-legal-precise') && rhy.id === 'ls-rhythm-staccato-punch') {
        warnings.push(`节奏违和：「${reg.name}」需要完整限定条件与严谨因果，搭配「${rhy.name}」电报式断句易显得草率武断。`);
      }
    }

    if (tone && narr) {
      if (tone.id === 'ls-tone-clinical-objective' && narr.id === 'ls-narr-pas-copy') {
        warnings.push(`说服机制冲突：「${narr.name}」需要“放大焦虑与痛点”，与「${tone.name}」的零情绪中立原则矛盾。`);
      }
    }

    if (reg && narr) {
      if ((reg.id === 'ls-style-academic-paper' || reg.id === 'ls-style-legal-precise') && narr.id === 'ls-narr-pas-copy') {
        warnings.push(`体裁错配：「${narr.name}」属于营销转化弧线，不宜直接用于「${reg.name}」。`);
      }
    }

    if (rhet && tone) {
      if (rhet.id === 'ls-rhet-understatement-punch' && (tone.id === 'ls-tone-urgent-action' || tone.id === 'ls-tone-manifesto-bold')) {
        warnings.push(`音量冲突：「${rhet.name}」靠高潮处压低音量取胜，与「${tone.name}」的高亢动员能量容易互相抵消。`);
      }
    }

    if (tone && tone.id === 'ls-tone-accountable-apology' && reg && (reg.id === 'ls-style-internet-sharp' || reg.id === 'ls-style-apple-launch')) {
      warnings.push(`场景冲突：「${tone.name}」要求零修饰诚恳认错，搭配「${reg.name}」的锋利/营销感容易被误读为不真诚公关。`);
    }

    if (reg && reg.id === 'ls-style-ap-newswire' && tone && (tone.id === 'ls-tone-witty-dry' || tone.id === 'ls-tone-provocative-contrarian' || tone.id === 'ls-tone-candid-direct')) {
      warnings.push(`视角冲突：「${reg.name}」要求第三人称客观播报，与「${tone.name}」的强主观或第一人称直言相悖。`);
    }

    if (reg && reg.id === 'ls-style-product-ux-microcopy' && rhy && (rhy.id === 'ls-rhythm-flowing-periodic' || rhy.id === 'ls-rhythm-parallel-cadence')) {
      warnings.push(`界面载体冲突：「${reg.name}」要求像素级极简与一步动作指引，搭配「${rhy.name}」的长复句或演讲排比会严重撑爆界面空间。`);
    }

    return warnings;
  }

  function buildVoiceMasterPrompt(recipeObj) {
    const dimOrder = ['register', 'tone', 'narrative', 'rhetoric', 'rhythm'];
    const selected = dimOrder
      .map((dim) => ({ dim, item: recipeObj[dim] ? state.itemById.get(recipeObj[dim]) : null }))
      .filter((x) => x.item);

    if (selected.length === 0) {
      return '// 请先在主列表中点击「+ 选入配方」，或直接载入顶部 8 套黄金写作配方预设，系统将自动组装完整的跨维度 AI System Prompt。';
    }

    const lines = [
      '=== CROSS-DIMENSION VOICE & STYLE SYSTEM PROMPT ===',
      `Active Dimensions (${selected.length}/5): ${selected.map((s) => `${s.dim}=${s.item.id}`).join(' | ')}`,
      '',
      '[WRITING DIRECTIVES]',
    ];

    for (const { item } of selected) {
      const dimLabel = state.contract.entity_types[item.entity_type];
      lines.push(`- ${dimLabel} · ${item.name} (${item.aliases[0] || item.id}):`);
      lines.push(`  ${item.ai_invocation.prompt}`);
    }

    lines.push('', '[NEGATIVE GUARDRAILS]');
    for (const { item } of selected) {
      lines.push(`- [${item.name}] ${item.ai_invocation.negative_guardrails}`);
    }

    return lines.join('\n');
  }

  function renderRecipeModal() {
    const warnings = analyzeRecipe(state.recipe);
    const masterPrompt = buildVoiceMasterPrompt(state.recipe);
    const filledCount = getRecipeCount();

    const slotsHtml = state.contract.dimensions
      .map((dim) => {
        const itemId = state.recipe[dim.id];
        const item = itemId ? state.itemById.get(itemId) : null;
        const num = String(dim.order).padStart(2, '0');
        if (!item) {
          return `
            <div class="ls-slot-card">
              <div class="ls-slot-top">
                <span class="ls-slot-dim">${num}. ${escapeHtml(dim.name)}</span>
                <span class="badge" style="font-size:10.5px;">未选择</span>
              </div>
              <div class="ls-slot-empty">在主列表筛选「${escapeHtml(dim.name)}」并点击「+ 选入配方」</div>
            </div>
          `;
        }
        return `
          <div class="ls-slot-card is-filled">
            <div class="ls-slot-top">
              <span class="ls-slot-dim">${num}. ${escapeHtml(dim.name)}</span>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn-outline" style="padding:2px 7px;font-size:11px;" data-open-detail="${item.id}">详情</button>
                <button type="button" class="btn-outline" style="padding:2px 7px;font-size:11px;" data-clear-slot="${dim.id}">清空</button>
              </div>
            </div>
            <div class="ls-slot-name">${escapeHtml(item.name)}</div>
            <div class="ls-slot-meta">${escapeHtml(item.id)} · ${escapeHtml(state.contract.facets.formality.values[item.facets.formality])} / ${escapeHtml(state.contract.facets.temperature.values[item.facets.temperature])}</div>
          </div>
        `;
      })
      .join('');

    const warnHtml =
      filledCount < 2
        ? `<div class="composer-conflicts is-clean"><strong>语感相容性检查：</strong>已选 ${filledCount}/5 维度。选择 2 个以上维度后，将自动检测语域正式度、载体节奏与情绪张力冲突。</div>`
        : warnings.length === 0
        ? `<div class="composer-conflicts is-clean"><strong>语感相容性检查通过（0 冲突）：</strong>当前 ${filledCount} 个维度彼此协同，可直接复制总控 System Prompt 投喂 AI。</div>`
        : `<div class="composer-conflicts"><strong>语感冲突提醒（${warnings.length}）：</strong><ul>${warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul></div>`;

    document.getElementById('recipe-modal').innerHTML = `
      <div class="detail-header">
        <div>
          <h2 class="detail-title" style="font-size:20px;">五维语言与文风配方组合器（${filledCount}/5）</h2>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">从 5 个正交语言维度各取 1 项，自动检测语感冲突并一键生成完整 AI 写作 System Prompt</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" class="btn-outline" id="recipe-clear-all">清空配方</button>
          <button type="button" class="detail-close" id="close-recipe-btn" aria-label="关闭">×</button>
        </div>
      </div>
      <div style="padding:10px 22px 0;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <span style="font-size:11.5px;font-weight:700;color:var(--ink-muted);">快捷载入黄金配方：</span>
        ${Object.entries(VOICE_PRESETS)
          .map(([k, p]) => `<button type="button" class="btn-outline" style="padding:4px 9px;font-size:11.5px;" data-voice-preset="${k}">${escapeHtml(p.label)}</button>`)
          .join('')}
      </div>
      <div class="composer-body">
        <div class="ls-slot-grid">${slotsHtml}</div>
        <div>
          ${warnHtml}
          <div class="detail-section invocation-panel" style="margin-top:0;">
            <h3>
              <span>五维总控 AI System Prompt</span>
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

      if (target.dataset.anchorTopic) {
        state.activeTopic = target.dataset.anchorTopic === 'product' ? 'product' : 'workplace';
        renderGrid();
        if (state.activeDetailId) {
          const it = state.itemById.get(state.activeDetailId);
          if (it) renderDetailModal(it);
        }
        if (document.getElementById('compare-backdrop')?.classList.contains('open')) {
          openCompareModal();
        }
        return;
      }
      if (target.dataset.marksOverlay) {
        state.showMarks = target.dataset.marksOverlay === 'on';
        renderGrid();
        return;
      }
      if (target.dataset.voicePreset) {
        const preset = VOICE_PRESETS[target.dataset.voicePreset];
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
        if (it) copyText(JSON.stringify(it.ai_invocation.parameters, null, 2), `「${it.name}」文风参数`);
        return;
      }
      if (target.dataset.copySpecimen) {
        const it = state.itemById.get(target.dataset.copySpecimen);
        if (it) {
          const plain = window.LSSpecimens.stripAnnotations(it.specimens[state.activeTopic]);
          copyText(plain, `「${it.name}」纯文本样本`);
        }
        return;
      }
      if (target.id === 'toggle-detail-marks') {
        state.detailShowMarks = !state.detailShowMarks;
        const frame = document.getElementById('detail-stage-frame');
        if (frame) frame.classList.toggle('show-ls-marks', state.detailShowMarks);
        target.textContent = state.detailShowMarks ? '隐藏技法标注' : '透视技法标注';
        return;
      }
      if (target.id === 'recipe-clear-all') {
        state.recipe = { register: null, tone: null, narrative: null, rhetoric: null, rhythm: null };
        updateRecipeButton();
        renderGrid();
        renderRecipeModal();
        showToast('已清空五维配方');
        return;
      }
      if (target.id === 'recipe-copy-master') {
        copyText(buildVoiceMasterPrompt(state.recipe), '五维文风总控 System Prompt');
        return;
      }
      if (target.id === 'recipe-export-json') {
        const slots = {};
        for (const [k, id] of Object.entries(state.recipe)) {
          if (!id) continue;
          const it = state.itemById.get(id);
          if (it) {
            slots[k] = {
              id: it.id,
              name: it.name,
              prompt: it.ai_invocation.prompt,
              parameters: it.ai_invocation.parameters,
            };
          }
        }
        downloadJson(
          {
            schema: 'domain-instance-gallery/voice-recipe/v1',
            generated_at: new Date().toISOString(),
            slots,
            warnings: analyzeRecipe(state.recipe),
            master_prompt: buildVoiceMasterPrompt(state.recipe),
          },
          'voice-style-recipe-v1.json'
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

  window.__LS_APP_API__ = {
    VOICE_PRESETS,
    analyzeRecipe,
    buildVoiceMasterPrompt,
    getState: () => state,
  };

  loadData()
    .then(({ contract, items, manifest }) => {
      state.contract = contract;
      state.items = items.items || [];
      state.items.forEach((it) => state.itemById.set(it.id, it));
      (manifest.assets || []).forEach((a) => state.manifestByRef.set(a.asset_ref, a));

      document.getElementById('delivery-badge').textContent = `完整交付 · ${state.items.length} 原型`;
      document.getElementById('footer-delivery').textContent = contract.delivery_note;
      document.getElementById('footer-boundary').textContent = contract.validation_boundary;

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

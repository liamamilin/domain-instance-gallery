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
    low: '100 QPS 常规',
    medium: '10k QPS 成长',
    peak: '100k+ QPS 洪峰',
  };

  const SYS_PRESETS = {
    'lean-mvp': {
      label: '精益创业 MVP 底座',
      slots: {
        'topology-boundaries': 'sys-top-modular-monolith',
        'data-storage-flow': 'sys-dat-cache-aside',
        'resilience-traffic': 'sys-res-token-bucket-rate-limit',
        'ai-observability-ops': 'sys-ops-red-golden-signals',
      },
    },
    'high-qps-commerce': {
      label: '高并发电商交易核心',
      slots: {
        'topology-boundaries': 'sys-top-bff-gateway',
        'data-storage-flow': 'sys-dat-transactional-outbox',
        'resilience-traffic': 'sys-res-circuit-breaker',
        'ai-observability-ops': 'sys-ops-distributed-tracing',
      },
    },
    'ai-agent-platform': {
      label: 'AI 智能体生产平台',
      slots: {
        'topology-boundaries': 'sys-top-plugin-microkernel',
        'data-storage-flow': 'sys-dat-vector-hybrid-rag',
        'resilience-traffic': 'sys-res-token-bucket-rate-limit',
        'ai-observability-ops': 'sys-ops-llm-gateway-router',
      },
    },
    'realtime-stream-ops': {
      label: '实时流处理分析台',
      slots: {
        'topology-boundaries': 'sys-top-serverless-faas',
        'data-storage-flow': 'sys-dat-lambda-kappa-stream',
        'resilience-traffic': 'sys-res-dead-letter-queue',
        'ai-observability-ops': 'sys-ops-structured-log-pipeline',
      },
    },
    'local-first-collab': {
      label: '本地优先协作应用',
      slots: {
        'topology-boundaries': 'sys-top-local-first-sync',
        'data-storage-flow': 'sys-dat-event-sourcing',
        'resilience-traffic': 'sys-res-idempotency-key',
        'ai-observability-ops': 'sys-ops-feature-flag-killswitch',
      },
    },
    'global-active-active': {
      label: '全球多活金融底座',
      slots: {
        'topology-boundaries': 'sys-top-cell-based-arch',
        'data-storage-flow': 'sys-dat-sharding-consistent-hash',
        'resilience-traffic': 'sys-res-active-active-multi-region',
        'ai-observability-ops': 'sys-ops-chaos-fault-injection',
      },
    },
    'legacy-strangler': {
      label: '遗留单体平滑演进',
      slots: {
        'topology-boundaries': 'sys-top-strangler-fig',
        'data-storage-flow': 'sys-dat-transactional-outbox',
        'resilience-traffic': 'sys-res-blue-green-canary',
        'ai-observability-ops': 'sys-ops-feature-flag-killswitch',
      },
    },
    'edge-content-accel': {
      label: '全球边缘极速加速',
      slots: {
        'topology-boundaries': 'sys-top-edge-cdn-compute',
        'data-storage-flow': 'sys-dat-cache-aside',
        'resilience-traffic': 'sys-res-graceful-degradation',
        'ai-observability-ops': 'sys-ops-red-golden-signals',
      },
    },
  };

  const bundle = window.__SYS_GALLERY_DATA__ || { contract: { dimensions: [], facets: {} }, items: { items: [] } };
  const contract = bundle.contract;
  const items = bundle.items.items || [];
  const itemById = new Map(items.map((it) => [it.id, it]));
  const dimById = new Map((contract.dimensions || []).map((d) => [d.id, d]));

  const state = {
    activeDim: 'all',
    search: '',
    facets: {},
    trafficScale: 'medium',
    showFault: false,
    compareIds: [],
    schemeSlots: {},
  };

  function esc(str) {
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
          schemeSlots: state.schemeSlots,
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
      if (Array.isArray(d.compareIds)) state.compareIds = d.compareIds.filter((id) => itemById.has(id)).slice(0, 4);
      if (d.schemeSlots && typeof d.schemeSlots === 'object') {
        for (const [k, v] of Object.entries(d.schemeSlots)) {
          if (SLOT_ORDER.includes(k) && itemById.has(v)) state.schemeSlots[k] = v;
        }
      }
    } catch (_) {}
  }

  function analyzeRecipe(slots = state.schemeSlots, trafficScale = state.trafficScale) {
    const warnings = [];
    const top = slots['topology-boundaries'];
    const dat = slots['data-storage-flow'];
    const res = slots['resilience-traffic'];
    const ops = slots['ai-observability-ops'];
    const trp = slots['architecture-antipatterns'];

    // R1: Anti-pattern red flag
    if (trp && itemById.has(trp)) {
      warnings.push(
        `架构反模式红牌：配方中包含了排雷反模式「${itemById.get(trp).name}」，请移除后改用其推荐替代方案。`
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
        '演练ROI错配：100 QPS 单体初期直接建设「混沌工程故障注入」投入产出比过低，建议优先落地「黄金四信号 SLO」与「自动化集成测试」。'
      );
    }

    return warnings;
  }

  function buildMasterPrompt(slots = state.schemeSlots, trafficScale = state.trafficScale) {
    const filled = SLOT_ORDER.map((dim) => [dim, slots[dim] ? itemById.get(slots[dim]) : null]).filter(([, it]) => it);
    if (filled.length === 0) {
      return '// 从左侧挑选任意维度的架构模式加入配方台，或点击左侧「8 套零冲突架构蓝图」，即可生成可直接投喂 AI 的系统架构总控指令（Master Architecture Brief）。';
    }
    const warnings = analyzeRecipe(slots, trafficScale);
    const lines = [
      '=== SYSTEM ARCHITECTURE & ENGINEERING MASTER BRIEF ===',
      `Target Traffic Scale: ${TRAFFIC_SCALE_LABELS[trafficScale]} (${trafficScale})`,
      `Selected Patterns (${filled.length}/5): ${filled.map(([, it]) => it.id).join(', ')}`,
      '',
    ];
    for (const [dim, it] of filled) {
      const dimName = (dimById.get(dim) && dimById.get(dim).name) || dim;
      lines.push(`[${dimName}] ${it.name} (${(it.aliases && it.aliases[0]) || it.id})`);
      lines.push(`- Architecture Spec: ${it.ai_invocation.prompt}`);
      lines.push(`- Guardrails: ${it.ai_invocation.negative_guardrails}`);
      lines.push(`- Failure Injection Check: ${it.failure_note}`);
      lines.push('');
    }
    if (warnings.length > 0) {
      lines.push('[CONFLICT AUDIT WARNINGS]');
      warnings.forEach((w, i) => lines.push(`${i + 1}. ${w}`));
    }
    return lines.join('\n').trim();
  }

  function getFilteredItems() {
    const q = state.search.trim().toLowerCase();
    return items.filter((it) => {
      if (state.activeDim !== 'all' && it.dimension !== state.activeDim) return false;
      for (const [fk, fv] of Object.entries(state.facets)) {
        if (fv && it.facets[fk] !== fv) return false;
      }
      if (q) {
        const hay = [
          it.id,
          it.name,
          ...(it.aliases || []),
          ...(it.taxonomy_path || []),
          it.summary || '',
          it.failure_note || '',
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderDimTabs() {
    const tabs = [
      `<button type="button" class="dim-tab ${state.activeDim === 'all' ? 'is-active' : ''}" data-dim="all">全部 (${items.length})</button>`,
      ...(contract.dimensions || []).map((d) => {
        const cnt = items.filter((it) => it.dimension === d.id).length;
        return `<button type="button" class="dim-tab ${state.activeDim === d.id ? 'is-active' : ''}" data-dim="${d.id}">${esc(d.name)} (${cnt})</button>`;
      }),
    ];
    document.getElementById('sys-dim-tabs').innerHTML = tabs.join('');
  }

  function renderFacetFilters() {
    const html = Object.entries(contract.facets || {})
      .map(([fkey, fdef]) => {
        const cur = state.facets[fkey] || '';
        const pills = [
          `<button type="button" class="facet-pill ${cur === '' ? 'is-active' : ''}" data-facet-key="${fkey}" data-facet-val="">全部</button>`,
          ...Object.entries(fdef.values || {}).map(
            ([vk, vl]) =>
              `<button type="button" class="facet-pill ${cur === vk ? 'is-active' : ''}" data-facet-key="${fkey}" data-facet-val="${vk}">${esc(vl)}</button>`
          ),
        ].join('');
        return `<div class="facet-group"><div class="facet-label">${esc(fdef.label)}</div><div class="facet-pills">${pills}</div></div>`;
      })
      .join('');
    document.getElementById('sys-facet-filters').innerHTML = html;
  }

  function renderGrid() {
    document.body.classList.toggle('show-sys-fault', state.showFault);
    const faultBtn = document.getElementById('sys-fault-toggle');
    if (faultBtn) {
      faultBtn.dataset.faultOverlay = state.showFault ? 'on' : 'off';
      faultBtn.classList.toggle('is-active', state.showFault);
      faultBtn.textContent = state.showFault ? '⚡ 已开启：故障注入与失效条件透视' : '⚡ 开启故障注入与失效条件透视';
    }

    document.querySelectorAll('[data-traffic-scale]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.trafficScale === state.trafficScale);
    });

    const filtered = getFilteredItems();
    document.getElementById('sys-result-meta').innerHTML = `
      展示 <strong>${filtered.length}</strong> / ${items.length} 条系统架构与工程模式 · 当前并发档位：<strong>${esc(TRAFFIC_SCALE_LABELS[state.trafficScale])}</strong>
    `;
    document.getElementById('sys-compare-count').textContent = state.compareIds.length;
    document.getElementById('sys-scheme-count').textContent = Object.keys(state.schemeSlots).length;

    const grid = document.getElementById('sys-grid');
    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">没有匹配当前筛选条件的架构模式，试试重置筛选。</div>`;
      return;
    }

    const cmpSet = new Set(state.compareIds);
    grid.innerHTML = filtered
      .map((it) => {
        const inCmp = cmpSet.has(it.id);
        const inScheme = state.schemeSlots[it.dimension] === it.id;
        const stageHtml = window.SysSpecimens.render(it.asset_ref, {
          trafficScale: state.trafficScale,
          failureNote: it.failure_note,
        });
        return `
          <article class="va-card" data-item-id="${it.id}">
            <div class="va-stage sys-stage-override" data-open-detail="${it.id}" style="cursor:pointer;">
              ${stageHtml}
            </div>
            <div class="va-card-body">
              <div class="va-card-meta">
                <span>${esc((it.taxonomy_path || []).join(' / '))}</span>
                <span class="va-id">${esc(it.id)}</span>
              </div>
              <h3 class="va-card-title" data-open-detail="${it.id}" style="cursor:pointer;">${esc(it.name)}</h3>
              <div class="va-card-alias">${esc((it.aliases && it.aliases[0]) || '')}</div>
              <p class="va-card-summary">${esc(it.summary)}</p>
              <div class="va-card-actions">
                <button type="button" class="card-btn ${inScheme ? 'is-in-scheme' : 'card-btn-primary'}" data-toggle-scheme="${it.id}">
                  ${inScheme ? '已在配方 ✓' : '+ 加入配方'}
                </button>
                <button type="button" class="card-btn ${inCmp ? 'is-comparing' : ''}" data-toggle-compare="${it.id}">
                  ${inCmp ? '已选对比 ✓' : '对比'}
                </button>
                <button type="button" class="card-btn" data-copy-prompt="${it.id}">复制 Prompt</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function openDetail(itemId) {
    const it = itemById.get(itemId);
    if (!it) return;
    document.getElementById('sys-detail-kicker').textContent = `${(it.taxonomy_path || []).join(' · ')} · ${it.id}`;
    document.getElementById('sys-detail-title').textContent = `${it.name}（${(it.aliases && it.aliases[0]) || ''}）`;

    const stageHtml = window.SysSpecimens.render(it.asset_ref, {
      trafficScale: state.trafficScale,
      failureNote: it.failure_note,
    });
    const contrasts = (it.relations.contrasts_with || [])
      .map((c) => {
        const peer = itemById.get(c.target_id);
        if (!peer) return '';
        return `
          <div class="rel-chip-card">
            <div class="rel-chip-head">
              <strong>${esc(peer.name)}</strong>
              <span class="rel-focus">${esc(c.focus)}</span>
            </div>
            <p>${esc(c.reason)}</p>
            <div style="display:flex;gap:6px;margin-top:6px;">
              <button type="button" class="card-btn" data-open-detail="${peer.id}">查看详情</button>
              <button type="button" class="card-btn card-btn-primary" data-quick-compare="${it.id}|${peer.id}">并列对照</button>
            </div>
          </div>
        `;
      })
      .join('');

    const pairs = (it.relations.pairs_with || [])
      .map((pid) => {
        const peer = itemById.get(pid);
        return peer ? `<button type="button" class="facet-pill" data-open-detail="${peer.id}">${esc(peer.name)}</button>` : '';
      })
      .join('');

    document.getElementById('sys-detail-body').innerHTML = `
      <div class="detail-grid">
        <div class="detail-visual">
          <div class="sys-detail-frame">${stageHtml}</div>
          <div class="detail-callout" style="margin-top:10px;padding:10px 12px;border-radius:8px;background:#FFFBEB;border:1px solid #FDE68A;color:#92400E;font-size:12.5px;line-height:1.5;">
            <strong>⚡ 故障注入与边界核查：</strong>${esc(it.failure_note)}
          </div>
        </div>
        <div class="detail-info">
          <p class="detail-summary">${esc(it.summary)}</p>
          <h4>核心辨别特征</h4>
          <ul class="detail-list">${(it.distinguishing_features || []).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
          <h4>AI 调用指令与防误用护栏</h4>
          <pre class="prompt-box">${esc(it.ai_invocation.prompt)}\n\nGuardrails: ${esc(it.ai_invocation.negative_guardrails)}</pre>
          <div style="display:flex;gap:8px;margin:8px 0 14px;">
            <button type="button" class="btn-accent" data-copy-prompt="${it.id}">复制完整 AI 调用 Prompt</button>
            <button type="button" class="btn-outline" data-toggle-scheme="${it.id}">加入五维配方台</button>
          </div>
          <h4>核心对照关系（Contrasts With）</h4>
          <div class="rel-chip-grid">${contrasts}</div>
          <h4 style="margin-top:12px;">高频黄金搭配（Pairs With）</h4>
          <div class="facet-pills">${pairs}</div>
        </div>
      </div>
    `;
    const modal = document.getElementById('sys-detail-modal');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    if (window.location.hash !== `#item=${it.id}`) {
      try {
        history.replaceState(null, '', `#item=${it.id}`);
      } catch (_) {}
    }
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
  }

  function openCompare() {
    const list = state.compareIds.map((id) => itemById.get(id)).filter(Boolean);
    const body = document.getElementById('sys-compare-body');
    if (list.length === 0) {
      body.innerHTML = `<div class="empty-state">尚未选择对比条目，请点击卡片上的「对比」按钮（最多 4 项）。</div>`;
    } else {
      body.innerHTML = `
        <div class="compare-grid" style="grid-template-columns:repeat(${Math.min(list.length, 4)}, minmax(220px, 1fr));">
          ${list
            .map(
              (it) => `
              <div class="compare-col">
                <div class="sys-compare-stage">${window.SysSpecimens.render(it.asset_ref, { trafficScale: state.trafficScale, failureNote: it.failure_note })}</div>
                <h3 style="margin:10px 0 4px;font-size:15px;">${esc(it.name)}</h3>
                <div style="font-size:12px;color:var(--ink-muted);margin-bottom:8px;">${esc((it.aliases && it.aliases[0]) || it.id)}</div>
                <p style="font-size:12.5px;line-height:1.5;margin-bottom:8px;">${esc(it.summary)}</p>
                <div style="font-size:12px;padding:7px 9px;border-radius:6px;background:#FEF2F2;color:#991B1B;margin-bottom:8px;">${esc(it.failure_note)}</div>
                <button type="button" class="card-btn" data-toggle-compare="${it.id}">移出对比</button>
              </div>
            `
            )
            .join('')}
        </div>
      `;
    }
    const modal = document.getElementById('sys-compare-modal');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function renderComposer() {
    const slotHtml = SLOT_ORDER.map((dim) => {
      const dimName = (dimById.get(dim) && dimById.get(dim).name) || dim;
      const it = state.schemeSlots[dim] ? itemById.get(state.schemeSlots[dim]) : null;
      const isTrapSlot = dim === 'architecture-antipatterns' && it;
      return `
        <div class="sys-slot-card ${it ? (isTrapSlot ? 'is-trap-slot' : 'is-filled') : ''}">
          <div class="sys-slot-top">
            <span class="sys-slot-dim">${esc(dimName)}</span>
            ${it ? `<button type="button" class="sidebar-reset" data-clear-slot="${dim}">移除</button>` : ''}
          </div>
          ${
            it
              ? `<div class="sys-slot-name">${esc(it.name)}</div><div class="sys-slot-meta">${esc(it.id)}</div>`
              : `<div class="sys-slot-empty">未选择（可留空）</div>`
          }
        </div>
      `;
    }).join('');
    document.getElementById('sys-slot-grid').innerHTML = slotHtml;

    const warnings = analyzeRecipe(state.schemeSlots, state.trafficScale);
    const conflictEl = document.getElementById('sys-conflicts');
    const filledCount = Object.keys(state.schemeSlots).length;
    if (filledCount === 0) {
      conflictEl.className = 'composer-conflicts is-clean';
      conflictEl.innerHTML = `<strong>架构一致性检查：</strong>尚未选入模式。点击左侧「8 套零冲突架构蓝图」或卡片按钮即可开始组合。`;
    } else if (warnings.length === 0) {
      conflictEl.className = 'composer-conflicts is-clean';
      conflictEl.innerHTML = `<strong>架构兼容性通过（0 冲突）：</strong>当前 ${filledCount} 项模式在「${esc(TRAFFIC_SCALE_LABELS[state.trafficScale])}」负载下协调一致。`;
    } else {
      conflictEl.className = 'composer-conflicts';
      conflictEl.innerHTML = `<strong>检测到 ${warnings.length} 项架构风险冲突：</strong><ul>${warnings.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>`;
    }

    document.getElementById('sys-master-prompt').textContent = buildMasterPrompt(state.schemeSlots, state.trafficScale);
  }

  function openComposer() {
    renderComposer();
    const modal = document.getElementById('sys-composer-modal');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function bindEvents() {
    const searchInput = document.getElementById('sys-search');
    const searchClear = document.getElementById('sys-search-clear');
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

    document.getElementById('sys-reset-filters').addEventListener('click', () => {
      state.activeDim = 'all';
      state.facets = {};
      state.search = '';
      searchInput.value = '';
      searchClear.classList.remove('visible');
      renderDimTabs();
      renderFacetFilters();
      renderGrid();
    });

    document.getElementById('sys-fault-toggle').addEventListener('click', () => {
      state.showFault = !state.showFault;
      persist();
      renderGrid();
    });

    document.getElementById('sys-open-compare').addEventListener('click', openCompare);
    document.getElementById('sys-open-composer').addEventListener('click', openComposer);
    document.getElementById('sys-detail-close').addEventListener('click', () => closeModal('sys-detail-modal'));
    document.getElementById('sys-compare-close').addEventListener('click', () => closeModal('sys-compare-modal'));
    document.getElementById('sys-composer-close').addEventListener('click', () => closeModal('sys-composer-modal'));

    document.getElementById('sys-compare-clear').addEventListener('click', () => {
      state.compareIds = [];
      persist();
      renderGrid();
      openCompare();
    });

    document.getElementById('sys-composer-clear').addEventListener('click', () => {
      state.schemeSlots = {};
      persist();
      renderGrid();
      renderComposer();
    });

    document.getElementById('sys-copy-master').addEventListener('click', () => {
      copyText(buildMasterPrompt(state.schemeSlots, state.trafficScale), '系统架构 Master Brief');
    });

    document.getElementById('sys-export-json').addEventListener('click', () => {
      downloadJson(
        {
          schema: 'domain-instance-gallery/system-architecture-recipe/v3',
          traffic_scale: state.trafficScale,
          slots: state.schemeSlots,
          warnings: analyzeRecipe(state.schemeSlots, state.trafficScale),
          master_prompt: buildMasterPrompt(state.schemeSlots, state.trafficScale),
        },
        'system-architecture-recipe.json'
      );
    });

    document.addEventListener('click', (e) => {
      const target = e.target;
      if (target.classList && target.classList.contains('modal-backdrop')) {
        closeModal(target.id);
        return;
      }
      const btn = target.closest('[data-dim],[data-facet-key],[data-traffic-scale],[data-sys-preset],[data-toggle-scheme],[data-toggle-compare],[data-copy-prompt],[data-open-detail],[data-quick-compare],[data-clear-slot]');
      if (!btn) return;

      if (btn.dataset.dim) {
        state.activeDim = btn.dataset.dim;
        renderDimTabs();
        renderGrid();
        return;
      }
      if (btn.dataset.facetKey) {
        state.facets[btn.dataset.facetKey] = btn.dataset.facetVal;
        renderFacetFilters();
        renderGrid();
        return;
      }
      if (btn.dataset.trafficScale) {
        state.trafficScale = btn.dataset.trafficScale;
        persist();
        renderGrid();
        renderComposer();
        return;
      }
      if (btn.dataset.sysPreset) {
        const p = SYS_PRESETS[btn.dataset.sysPreset];
        if (p) {
          state.schemeSlots = { ...p.slots };
          persist();
          renderGrid();
          openComposer();
          showToast(`已载入架构蓝图「${p.label}」`);
        }
        return;
      }
      if (btn.dataset.toggleScheme) {
        const it = itemById.get(btn.dataset.toggleScheme);
        if (!it) return;
        if (state.schemeSlots[it.dimension] === it.id) {
          delete state.schemeSlots[it.dimension];
          showToast(`已移出配方：${it.name}`);
        } else {
          state.schemeSlots[it.dimension] = it.id;
          showToast(`已加入配方：${it.name}`);
        }
        persist();
        renderGrid();
        renderComposer();
        return;
      }
      if (btn.dataset.clearSlot) {
        delete state.schemeSlots[btn.dataset.clearSlot];
        persist();
        renderGrid();
        renderComposer();
        return;
      }
      if (btn.dataset.toggleCompare) {
        const id = btn.dataset.toggleCompare;
        const idx = state.compareIds.indexOf(id);
        if (idx >= 0) {
          state.compareIds.splice(idx, 1);
        } else {
          if (state.compareIds.length >= 4) {
            showToast('最多同时对比 4 个架构模式');
            return;
          }
          state.compareIds.push(id);
        }
        persist();
        renderGrid();
        if (document.getElementById('sys-compare-modal').classList.contains('is-open')) openCompare();
        return;
      }
      if (btn.dataset.quickCompare) {
        state.compareIds = btn.dataset.quickCompare.split('|').filter((id) => itemById.has(id));
        persist();
        closeModal('sys-detail-modal');
        renderGrid();
        openCompare();
        return;
      }
      if (btn.dataset.copyPrompt) {
        const it = itemById.get(btn.dataset.copyPrompt);
        if (it) {
          copyText(`${it.ai_invocation.prompt}\nGuardrails: ${it.ai_invocation.negative_guardrails}`, `「${it.name}」AI Prompt`);
        }
        return;
      }
      if (btn.dataset.openDetail) {
        openDetail(btn.dataset.openDetail);
      }
    });
  }

  restore();
  renderDimTabs();
  renderFacetFilters();
  renderGrid();
  bindEvents();

  if (window.location.hash && window.location.hash.startsWith('#item=')) {
    const hashId = decodeURIComponent(window.location.hash.slice(6));
    if (itemById.has(hashId)) openDetail(hashId);
  }

  window.__SYS_APP_API__ = {
    SYS_PRESETS,
    TRAFFIC_SCALE_LABELS,
    analyzeRecipe,
    buildMasterPrompt,
    getState: () => state,
  };
})();

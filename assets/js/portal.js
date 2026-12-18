(function () {
  'use strict';

  async function loadCatalog() {
    if (location.protocol !== 'file:') {
      try {
        const res = await fetch('./galleries/catalog.json', { cache: 'no-store' });
        if (res.ok) return await res.json();
      } catch (_) {}
    }
    if (window.__CATALOG_DATA__) return window.__CATALOG_DATA__;
    throw new Error('无法加载 galleries/catalog.json');
  }

  function statusMeta(mod) {
    if (mod.status === 'active') {
      const label =
        mod.delivery_level === 'complete'
          ? `完整交付 · ${mod.item_count} 实例`
          : mod.delivery_level === 'partial_with_core_ready'
          ? `V2 部分交付 · ${mod.ready_count || 0}/${mod.item_count} 实时`
          : '建设中';
      return {
        badgeClass: 'badge-active',
        label,
        cta: '进入图鉴 →',
        href: mod.entry,
        external: false,
        clickable: true,
      };
    }
    if (mod.status === 'external-reference') {
      return {
        badgeClass: 'badge-ref',
        label: '独立范本 · 外链复用',
        cta: '访问在线音乐图鉴 ↗',
        href: mod.demo || mod.repository,
        external: true,
        clickable: true,
      };
    }
    return {
      badgeClass: 'badge-planned',
      label: '规划中 · 待建设',
      cta: '尚未建设',
      href: null,
      external: false,
      clickable: false,
    };
  }

  function render(catalog) {
    const modules = catalog.modules || [];
    const readyCount = modules.filter((m) => m.status === 'active' || m.status === 'external-reference').length;
    const localItems = modules.reduce((acc, m) => acc + (m.item_count || 0), 0);

    document.getElementById('portal-stats').innerHTML = `
      <div class="stat-box">
        <div class="stat-num">${readyCount} / ${modules.length}</div>
        <div class="stat-label">可访问模块</div>
      </div>
      <div class="stat-box">
        <div class="stat-num">${localItems}</div>
        <div class="stat-label">本仓真实实例</div>
      </div>
    `;

    document.getElementById('portal-version').textContent = `Catalog v${catalog.version || '0.1'}`;

    const grid = document.getElementById('module-grid');
    grid.innerHTML = modules
      .map((mod, idx) => {
        const meta = statusMeta(mod);
        const num = String(idx + 1).padStart(2, '0');
        const tags = (mod.examples || [])
          .map((e) => `<span class="module-tag">${e}</span>`)
          .join('');
        const summary =
          mod.summary ||
          `规划覆盖：${(mod.examples || []).join('、')}（介质：${(mod.media || []).join(' / ')}）。`;

        const inner = `
          <div class="module-card-top">
            <span class="module-index">MODULE ${num}</span>
            <span class="badge ${meta.badgeClass}">${meta.label}</span>
          </div>
          <h2 class="module-name">${mod.name}</h2>
          <p class="module-summary">${summary}</p>
          <div class="module-tags">${tags}</div>
          <div class="module-footer">
            <span style="color:var(--ink-muted);font-family:var(--font-mono);font-size:11px;">${mod.id}</span>
            <span class="module-cta">${meta.cta}</span>
          </div>
        `;

        if (meta.clickable && meta.href) {
          const attrs = meta.external ? ' target="_blank" rel="noopener noreferrer"' : '';
          return `<a class="module-card is-clickable ${mod.status === 'active' ? 'is-active' : ''}" href="${meta.href}"${attrs}>${inner}</a>`;
        }
        return `<article class="module-card is-planned" aria-disabled="true">${inner}</article>`;
      })
      .join('');
  }

  loadCatalog()
    .then(render)
    .catch((err) => {
      document.getElementById('module-grid').innerHTML = `<div class="empty-state">${err.message}</div>`;
    });
})();

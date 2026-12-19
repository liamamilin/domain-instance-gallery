(function () {
  'use strict';

  let svgUid = 0;
  function uid(prefix) {
    svgUid += 1;
    return `${prefix}_${svgUid}`;
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function loadInfo(trafficScale) {
    if (trafficScale === 'low') {
      return {
        key: 'low',
        qps: '100 QPS',
        pods: '×2',
        p99: '18ms',
        hit: '82%',
        lag: '0.2s',
        qDepth: '12',
        flowCls: 'sys-flow-anim',
        accent: '#38BDF8',
        tagCls: 'is-emerald',
        barW: 24,
      };
    }
    if (trafficScale === 'peak') {
      return {
        key: 'peak',
        qps: '100k+ QPS',
        pods: '×24',
        p99: '142ms',
        hit: '97%',
        lag: '2.8s',
        qDepth: '8.4k',
        flowCls: 'sys-flow-fast',
        accent: '#F59E0B',
        tagCls: 'is-amber',
        barW: 68,
      };
    }
    return {
      key: 'medium',
      qps: '10k QPS',
      pods: '×6',
      p99: '42ms',
      hit: '93%',
      lag: '0.6s',
      qDepth: '320',
      flowCls: 'sys-flow-anim',
      accent: '#38BDF8',
      tagCls: '',
      barW: 44,
    };
  }

  function markerDef(id, color) {
    return `<marker id="${id}" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1 L7 4 L1 7 Z" fill="${color}"/></marker>`;
  }

  function node(x, y, w, h, title, sub = '', stroke = '#38BDF8', fill = '#1E293B') {
    return `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>
      <text x="${x + w / 2}" y="${sub ? y + h / 2 - 2 : y + h / 2 + 2.5}" text-anchor="middle" font-size="7.4" font-weight="800" fill="#F8FAFC">${esc(title)}</text>
      ${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 8}" text-anchor="middle" font-size="6.4" font-weight="600" fill="#94A3B8">${esc(sub)}</text>` : ''}
    `;
  }

  function dbNode(x, y, w, h, title, sub = '', stroke = '#10B981') {
    return `
      <rect x="${x}" y="${y + 4}" width="${w}" height="${h - 4}" rx="4" fill="#0F2922" stroke="${stroke}" stroke-width="1.3"/>
      <ellipse cx="${x + w / 2}" cy="${y + 4}" rx="${w / 2}" ry="4" fill="#064E3B" stroke="${stroke}" stroke-width="1.2"/>
      <text x="${x + w / 2}" y="${y + h / 2 + 3}" text-anchor="middle" font-size="7.2" font-weight="800" fill="#D1FAE5">${esc(title)}</text>
      ${sub ? `<text x="${x + w / 2}" y="${y + h - 3}" text-anchor="middle" font-size="6.2" fill="#6EE7B7">${esc(sub)}</text>` : ''}
    `;
  }

  function edge(x1, y1, x2, y2, markerId, color = '#38BDF8', cls = 'sys-flow-anim', label = '') {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    return `
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.5" class="${cls}" marker-end="url(#${markerId})"/>
      ${label ? `<text x="${mx}" y="${my - 4}" text-anchor="middle" font-size="6.5" font-weight="700" fill="${color}">${esc(label)}</text>` : ''}
    `;
  }

  function alertPill(x, y, w, text) {
    return `
      <rect x="${x}" y="${y}" width="${w}" height="15" rx="3" fill="rgba(244,63,94,0.22)" stroke="#F43F5E" stroke-width="1"/>
      <text x="${x + w / 2}" y="${y + 10}" text-anchor="middle" font-size="6.8" font-weight="800" fill="#FDA4AF">${esc(text)}</text>
    `;
  }

  function meter(x, y, w, fillW, color, label) {
    return `
      <rect x="${x}" y="${y}" width="${w}" height="7" rx="3.5" fill="#1E293B" stroke="#334155" stroke-width="0.8"/>
      <rect x="${x}" y="${y}" width="${Math.min(w, fillW)}" height="7" rx="3.5" fill="${color}"/>
      <text x="${x + w + 5}" y="${y + 6}" font-size="6.6" font-weight="700" fill="#CBD5E1">${esc(label)}</text>
    `;
  }

  function wrap(title, badge, tagCls, svgBody, opts = {}) {
    const isTrap = Boolean(opts.isTrap);
    const note = opts.failureNote || '开启「故障注入透视」可查看该模式的单点风险与失效边界。';
    return `
      <div class="sys-stage">
        <div class="sys-frame${isTrap ? ' is-trap' : ''}">
          <div class="sys-head">
            <span class="sys-head-title">${esc(title)}</span>
            <span class="sys-tag ${tagCls}">${esc(badge)}</span>
          </div>
          <div class="sys-body">
            <svg class="sys-svg" viewBox="0 0 260 132" xmlns="http://www.w3.org/2000/svg">${svgBody}</svg>
          </div>
          <div class="sys-fault-note">${esc(note)}</div>
        </div>
      </div>
    `;
  }

  const RENDERERS = {
    // --- DIM 1: topology-boundaries (12) ---
    'sys-top-modular-monolith': (l, o) => {
      const m = uid('m');
      return wrap('Modular Monolith', `${l.qps} · ${l.pods} 进程`, l.tagCls, `
        <defs>${markerDef(m, '#38BDF8')}</defs>
        ${node(10, 44, 42, 42, 'Client', l.qps)}
        <rect x="68" y="14" width="118" height="104" rx="6" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="4 2"/>
        <text x="127" y="25" text-anchor="middle" font-size="6.8" font-weight="800" fill="#7DD3FC">Single Deploy Unit (${l.pods})</text>
        ${node(76, 32, 48, 36, 'Order', 'In-Proc', '#10B981')}
        ${node(130, 32, 48, 36, 'Billing', 'In-Proc', '#8B5CF6')}
        ${node(76, 74, 102, 36, 'Shared Kernel + Port', '0ms IPC', '#38BDF8')}
        ${dbNode(202, 36, 48, 56, 'SQL', '3 Schema')}
        ${edge(52, 65, 68, 65, m, '#38BDF8', l.flowCls)}
        ${edge(186, 65, 202, 65, m, '#10B981', l.flowCls)}
      `, o);
    },

    'sys-top-microservices-mesh': (l, o) => {
      const m = uid('m');
      return wrap('Microservices + Service Mesh', `${l.qps} · mTLS`, l.tagCls, `
        <defs>${markerDef(m, '#38BDF8')}</defs>
        ${node(8, 46, 38, 38, 'GW', l.qps)}
        ${node(64, 14, 58, 32, 'Svc A', `Envoy ${l.pods}`, '#38BDF8')}
        ${node(64, 52, 58, 32, 'Svc B', `Envoy ${l.pods}`, '#8B5CF6')}
        ${node(64, 90, 58, 32, 'Svc C', `Envoy ${l.pods}`, '#10B981')}
        ${dbNode(142, 14, 44, 30, 'DB-A', 'Private')}
        ${dbNode(142, 52, 44, 30, 'DB-B', 'Private', '#8B5CF6')}
        ${dbNode(142, 90, 44, 30, 'DB-C', 'Private', '#F59E0B')}
        ${node(202, 36, 50, 56, 'Control', 'Istio/OTel', '#F59E0B')}
        ${edge(46, 65, 64, 30, m, '#38BDF8', l.flowCls)}
        ${edge(46, 65, 64, 68, m, '#8B5CF6', l.flowCls)}
        ${edge(46, 65, 64, 106, m, '#10B981', l.flowCls)}
        ${edge(122, 30, 142, 30, m, '#10B981', l.flowCls)}
        ${edge(122, 68, 142, 68, m, '#8B5CF6', l.flowCls)}
      `, o);
    },

    'sys-top-bff-gateway': (l, o) => {
      const m = uid('m');
      return wrap('BFF & API Gateway', `${l.qps} · P99 ${l.p99}`, l.tagCls, `
        <defs>${markerDef(m, '#38BDF8')}</defs>
        ${node(10, 20, 46, 36, 'Web', 'Full JSON')}
        ${node(10, 74, 46, 36, 'Mobile', 'Slim JSON', '#10B981')}
        ${node(78, 20, 58, 36, 'Web BFF', l.pods, '#38BDF8')}
        ${node(78, 74, 58, 36, 'App BFF', l.pods, '#10B981')}
        ${node(166, 16, 82, 28, 'User Service', 'gRPC', '#8B5CF6')}
        ${node(166, 52, 82, 28, 'Catalog Svc', 'gRPC', '#F59E0B')}
        ${node(166, 88, 82, 28, 'Order Svc', 'gRPC', '#38BDF8')}
        ${edge(56, 38, 78, 38, m, '#38BDF8', l.flowCls)}
        ${edge(56, 92, 78, 92, m, '#10B981', l.flowCls)}
        ${edge(136, 38, 166, 30, m, '#8B5CF6', l.flowCls)}
        ${edge(136, 38, 166, 66, m, '#F59E0B', l.flowCls)}
        ${edge(136, 92, 166, 102, m, '#38BDF8', l.flowCls)}
      `, o);
    },

    'sys-top-hexagonal-ports': (l, o) => {
      const m = uid('m');
      return wrap('Hexagonal Ports & Adapters', `${l.qps} · 0 外依赖`, l.tagCls, `
        <defs>${markerDef(m, '#38BDF8')}</defs>
        ${node(10, 22, 54, 34, 'HTTP/CLI', 'Driver', '#38BDF8')}
        ${node(10, 74, 54, 34, 'Queue In', 'Driver', '#8B5CF6')}
        <polygon points="130,16 174,40 174,90 130,114 86,90 86,40" fill="#0F2922" stroke="#10B981" stroke-width="1.8"/>
        <text x="130" y="62" text-anchor="middle" font-size="8" font-weight="800" fill="#D1FAE5">DOMAIN CORE</text>
        <text x="130" y="75" text-anchor="middle" font-size="6.5" fill="#6EE7B7">Pure Logic (${l.p99})</text>
        ${node(196, 22, 54, 34, 'SQL Port', 'Adapter', '#F59E0B')}
        ${node(196, 74, 54, 34, 'LLM Port', 'Adapter', '#10B981')}
        ${edge(64, 39, 88, 52, m, '#38BDF8', l.flowCls)}
        ${edge(64, 91, 88, 78, m, '#8B5CF6', l.flowCls)}
        ${edge(172, 52, 196, 39, m, '#F59E0B', l.flowCls)}
        ${edge(172, 78, 196, 91, m, '#10B981', l.flowCls)}
      `, o);
    },

    'sys-top-strangler-fig': (l, o) => {
      const m = uid('m');
      const pct = l.key === 'low' ? '20%' : l.key === 'peak' ? '85%' : '55%';
      return wrap('Strangler Fig Migration', `新栈切流 ${pct} · ${l.qps}`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(10, 46, 46, 38, 'Traffic', l.qps)}
        ${node(74, 42, 56, 46, 'Facade', 'Route Proxy', '#F59E0B')}
        ${node(158, 16, 90, 40, 'New Service', `切流 ${pct}`, '#10B981')}
        ${node(158, 74, 90, 40, 'Legacy Mono', '逐步下线', '#64748B')}
        ${edge(56, 65, 74, 65, m, '#38BDF8', l.flowCls)}
        ${edge(130, 54, 158, 36, m, '#10B981', l.flowCls, pct)}
        ${edge(130, 76, 158, 94, m, '#94A3B8', 'sys-flow-anim', '旧路径')}
      `, o);
    },

    'sys-top-sidecar-ambassador': (l, o) => {
      const m = uid('m');
      return wrap('Sidecar & Ambassador Proxy', `${l.qps} · ${l.pods} Pod`, l.tagCls, `
        <defs>${markerDef(m, '#38BDF8')}</defs>
        <rect x="18" y="14" width="144" height="104" rx="6" fill="#0F172A" stroke="#8B5CF6" stroke-dasharray="4 2"/>
        <text x="90" y="26" text-anchor="middle" font-size="7" font-weight="800" fill="#C4B5FD">Kubernetes Pod (${l.pods})</text>
        ${node(28, 38, 56, 64, 'App', 'Go/Python', '#38BDF8')}
        ${node(98, 38, 54, 64, 'Sidecar', 'mTLS+Log', '#8B5CF6')}
        ${node(186, 22, 64, 34, 'Downstream', 'mTLS', '#10B981')}
        ${node(186, 74, 64, 34, 'OTel/Prom', 'Metrics', '#F59E0B')}
        ${edge(84, 70, 98, 70, m, '#38BDF8', l.flowCls, 'lo')}
        ${edge(152, 56, 186, 39, m, '#10B981', l.flowCls)}
        ${edge(152, 82, 186, 91, m, '#F59E0B', l.flowCls)}
      `, o);
    },

    'sys-top-serverless-faas': (l, o) => {
      const m = uid('m');
      const inst = l.key === 'low' ? '0→3 Fn' : l.key === 'peak' ? '0→400 Fn' : '0→40 Fn';
      return wrap('Serverless FaaS Pipeline', `${l.qps} · ${inst}`, l.tagCls, `
        <defs>${markerDef(m, '#F59E0B')}</defs>
        ${node(10, 44, 52, 42, 'Event', 'S3 / MQ', '#38BDF8')}
        ${node(84, 16, 68, 28, 'Fn Worker', inst, '#F59E0B')}
        ${node(84, 52, 68, 28, 'Fn Worker', 'Stateless', '#F59E0B')}
        ${node(84, 88, 68, 28, 'Fn Worker', 'Scale-to-0', '#F59E0B')}
        ${node(178, 42, 72, 46, 'DB Proxy', 'Conn Pool', '#10B981')}
        ${edge(62, 65, 84, 30, m, '#F59E0B', l.flowCls)}
        ${edge(62, 65, 84, 66, m, '#F59E0B', l.flowCls)}
        ${edge(62, 65, 84, 102, m, '#F59E0B', l.flowCls)}
        ${edge(152, 66, 178, 66, m, '#10B981', l.flowCls)}
      `, o);
    },

    'sys-top-edge-cdn-compute': (l, o) => {
      const m = uid('m');
      return wrap('Edge Compute & Origin Shield', `${l.qps} · 命中 ${l.hit}`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(8, 20, 48, 34, 'User US', '22ms')}
        ${node(8, 76, 48, 34, 'User AP', '28ms')}
        ${node(76, 20, 56, 34, 'Edge PoP', `Hit ${l.hit}`, '#10B981')}
        ${node(76, 76, 56, 34, 'Edge PoP', 'WAF+JWT', '#10B981')}
        ${node(152, 46, 44, 40, 'Shield', 'Collapse', '#F59E0B')}
        ${node(210, 46, 42, 40, 'Origin', l.pods, '#38BDF8')}
        ${edge(56, 37, 76, 37, m, '#10B981', l.flowCls)}
        ${edge(56, 93, 76, 93, m, '#10B981', l.flowCls)}
        ${edge(132, 37, 152, 58, m, '#F59E0B', l.flowCls)}
        ${edge(132, 93, 152, 74, m, '#F59E0B', l.flowCls)}
        ${edge(196, 66, 210, 66, m, '#38BDF8', 'sys-flow-anim')}
      `, o);
    },

    'sys-top-cell-based-arch': (l, o) => {
      const m = uid('m');
      return wrap('Cell-Based Isolation', `${l.qps} · 爆炸半径 1/3`, l.tagCls, `
        <defs>${markerDef(m, '#38BDF8')}</defs>
        ${node(8, 42, 52, 46, 'Cell Router', 'Hash(tid)', '#F59E0B')}
        ${node(86, 12, 164, 30, 'Cell 1 (App+Cache+DB)', `正常 · ${l.pods}`, '#10B981')}
        ${node(86, 50, 164, 30, 'Cell 2 (App+Cache+DB)', '故障隔离 1/3', '#F43F5E', '#2A0F19')}
        ${node(86, 88, 164, 30, 'Cell 3 (App+Cache+DB)', `正常 · ${l.pods}`, '#10B981')}
        ${edge(60, 56, 86, 27, m, '#10B981', l.flowCls)}
        ${edge(60, 65, 86, 65, m, '#F43F5E', 'sys-flow-anim')}
        ${edge(60, 74, 86, 103, m, '#10B981', l.flowCls)}
      `, o);
    },

    'sys-top-plugin-microkernel': (l, o) => {
      const m = uid('m');
      return wrap('Microkernel & Plugin Host', `${l.qps} · 热插拔`, l.tagCls, `
        <defs>${markerDef(m, '#8B5CF6')}</defs>
        ${node(84, 42, 92, 46, 'Microkernel Core', `Bus + Auth (${l.p99})`, '#38BDF8')}
        ${node(12, 14, 58, 30, 'Plugin A', 'v1.2', '#8B5CF6')}
        ${node(190, 14, 58, 30, 'Plugin B', 'v2.0', '#10B981')}
        ${node(12, 88, 58, 30, 'Plugin C', 'Sandbox', '#F59E0B')}
        ${node(190, 88, 58, 30, 'Plugin D', 'Skill API', '#38BDF8')}
        ${edge(70, 29, 88, 46, m, '#8B5CF6', l.flowCls)}
        ${edge(190, 29, 172, 46, m, '#10B981', l.flowCls)}
        ${edge(70, 103, 88, 84, m, '#F59E0B', l.flowCls)}
        ${edge(190, 103, 172, 84, m, '#38BDF8', l.flowCls)}
      `, o);
    },

    'sys-top-local-first-sync': (l, o) => {
      const m = uid('m');
      return wrap('Local-First & CRDT Sync', `本地 0ms · 同步 ${l.qps}`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(12, 18, 66, 38, 'Device A', 'SQLite 0ms', '#10B981')}
        ${node(12, 74, 66, 38, 'Device B', 'Offline OK', '#10B981')}
        ${node(108, 44, 66, 44, 'CRDT Engine', 'Delta Merge', '#8B5CF6')}
        ${dbNode(196, 40, 52, 52, 'Sync Relay', l.qps, '#38BDF8')}
        ${edge(78, 37, 108, 58, m, '#10B981', l.flowCls)}
        ${edge(78, 93, 108, 74, m, '#10B981', l.flowCls)}
        ${edge(174, 66, 196, 66, m, '#38BDF8', l.flowCls)}
      `, o);
    },

    'sys-top-multi-tenant-silo': (l, o) => {
      const m = uid('m');
      return wrap('Multi-Tenant Silo / Pool', `${l.qps} · RLS+孤岛`, l.tagCls, `
        <defs>${markerDef(m, '#38BDF8')}</defs>
        ${node(10, 44, 52, 44, 'Tenant GW', 'tenant_id', '#38BDF8')}
        ${dbNode(92, 14, 72, 44, 'Pool DB (RLS)', `SMB ${l.qps}`, '#10B981')}
        ${dbNode(92, 72, 72, 44, 'Silo DB', 'Enterprise', '#F59E0B')}
        ${node(186, 42, 64, 48, 'Quota Gate', l.pods, '#8B5CF6')}
        ${edge(62, 56, 92, 36, m, '#10B981', l.flowCls)}
        ${edge(62, 74, 92, 94, m, '#F59E0B', l.flowCls)}
        ${edge(164, 36, 186, 56, m, '#8B5CF6', l.flowCls)}
      `, o);
    },

    // --- DIM 2: data-storage-flow (12) ---
    'sys-dat-cache-aside': (l, o) => {
      const m = uid('m');
      return wrap('Cache-Aside (Lazy Load)', `命中 ${l.hit} · P99 ${l.p99}`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(12, 44, 54, 42, 'App Svc', l.qps)}
        ${node(96, 16, 68, 38, 'Redis Cache', `Hit ${l.hit}`, '#10B981')}
        ${dbNode(96, 74, 68, 44, 'Primary DB', 'Miss 回源', '#F59E0B')}
        ${node(188, 44, 62, 42, 'Write Path', 'DB→Del Key', '#8B5CF6')}
        ${edge(66, 56, 96, 35, m, '#10B981', l.flowCls, '1.查')}
        ${edge(66, 74, 96, 94, m, '#F59E0B', 'sys-flow-anim', '2.Miss')}
        ${edge(188, 65, 164, 90, m, '#8B5CF6', l.flowCls)}
      `, o);
    },

    'sys-dat-read-write-split': (l, o) => {
      const m = uid('m');
      return wrap('Read-Write Splitting', `${l.qps} · 复制延迟 ${l.lag}`, l.tagCls, `
        <defs>${markerDef(m, '#38BDF8')}</defs>
        ${node(10, 44, 52, 42, 'DB Router', l.qps)}
        ${dbNode(92, 16, 66, 40, 'Primary', '15% Write', '#F59E0B')}
        ${dbNode(184, 16, 64, 40, 'Replica 1', 'Read', '#10B981')}
        ${dbNode(184, 76, 64, 40, 'Replica 2', 'Read', '#10B981')}
        ${edge(62, 54, 92, 36, m, '#F59E0B', l.flowCls, 'W')}
        ${edge(62, 74, 184, 96, m, '#10B981', l.flowCls, '85% R')}
        ${edge(158, 36, 184, 36, m, '#38BDF8', l.flowCls, l.lag)}
        ${edge(144, 56, 184, 86, m, '#38BDF8', l.flowCls)}
      `, o);
    },

    'sys-dat-cqrs-projection': (l, o) => {
      const m = uid('m');
      return wrap('CQRS & Read Projection', `${l.qps} · 延迟 ${l.lag}`, l.tagCls, `
        <defs>${markerDef(m, '#8B5CF6')}</defs>
        ${node(10, 18, 58, 36, 'Command', 'Write API', '#F59E0B')}
        ${node(10, 76, 58, 36, 'Query API', l.qps, '#10B981')}
        ${dbNode(96, 16, 58, 40, 'Write DB', '3NF SQL', '#F59E0B')}
        ${node(180, 44, 68, 42, 'Event Bus', `Proj ${l.lag}`, '#8B5CF6')}
        ${dbNode(96, 74, 58, 42, 'Read View', '宽表/ES', '#10B981')}
        ${edge(68, 36, 96, 36, m, '#F59E0B', l.flowCls)}
        ${edge(154, 36, 180, 56, m, '#8B5CF6', l.flowCls)}
        ${edge(180, 74, 154, 94, m, '#8B5CF6', l.flowCls)}
        ${edge(68, 94, 96, 94, m, '#10B981', l.flowCls)}
      `, o);
    },

    'sys-dat-event-sourcing': (l, o) => {
      const m = uid('m');
      return wrap('Event Sourcing & Replay', `${l.qps} · 不可变日志`, l.tagCls, `
        <defs>${markerDef(m, '#38BDF8')}</defs>
        ${node(10, 46, 46, 38, 'Cmd', l.qps)}
        <rect x="74" y="22" width="110" height="32" rx="4" fill="#1E293B" stroke="#38BDF8"/>
        <text x="129" y="41" text-anchor="middle" font-size="7.2" font-weight="800" fill="#7DD3FC">[E1]→[E2]→[E3]→[E4+]</text>
        ${node(74, 76, 110, 34, 'Snapshot (每100事件)', `Replay ${l.p99}`, '#10B981')}
        ${node(202, 46, 48, 38, 'State', 'Fold()', '#8B5CF6')}
        ${edge(56, 56, 74, 38, m, '#38BDF8', l.flowCls)}
        ${edge(184, 38, 202, 58, m, '#8B5CF6', l.flowCls)}
        ${edge(184, 93, 202, 74, m, '#10B981', l.flowCls)}
      `, o);
    },

    'sys-dat-transactional-outbox': (l, o) => {
      const m = uid('m');
      return wrap('Transactional Outbox + CDC', `${l.qps} · 0 丢事件`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(8, 44, 44, 42, 'Svc', l.qps)}
        <rect x="66" y="16" width="76" height="98" rx="5" fill="#0F2922" stroke="#10B981" stroke-dasharray="3 2"/>
        <text x="104" y="28" text-anchor="middle" font-size="6.8" font-weight="800" fill="#6EE7B7">Single ACID Tx</text>
        ${node(74, 36, 60, 28, 'Orders', 'Domain', '#10B981')}
        ${node(74, 74, 60, 28, 'Outbox', 'Events', '#F59E0B')}
        ${node(160, 74, 40, 28, 'CDC', 'WAL', '#8B5CF6')}
        ${node(212, 44, 40, 42, 'Kafka', l.qDepth, '#38BDF8')}
        ${edge(52, 65, 66, 65, m, '#10B981', l.flowCls)}
        ${edge(134, 88, 160, 88, m, '#8B5CF6', l.flowCls)}
        ${edge(200, 88, 212, 74, m, '#38BDF8', l.flowCls)}
      `, o);
    },

    'sys-dat-saga-orchestration': (l, o) => {
      const m = uid('m');
      return wrap('Saga Orchestration', `${l.qps} · 逆向补偿`, l.tagCls, `
        <defs>${markerDef(m, '#38BDF8')}</defs>
        ${node(92, 12, 76, 28, 'Orchestrator', `State (${l.qps})`, '#8B5CF6')}
        ${node(12, 76, 68, 36, 'T1: 扣库存', 'Comp: 还库存', '#10B981')}
        ${node(96, 76, 68, 36, 'T2: 扣款', 'Comp: 退款', '#38BDF8')}
        ${node(180, 76, 68, 36, 'T3: 发货', 'Fail→回滚', '#F43F5E')}
        ${edge(106, 40, 46, 76, m, '#10B981', l.flowCls)}
        ${edge(130, 40, 130, 76, m, '#38BDF8', l.flowCls)}
        ${edge(154, 40, 214, 76, m, '#F43F5E', l.flowCls)}
      `, o);
    },

    'sys-dat-sharding-consistent-hash': (l, o) => {
      const m = uid('m');
      return wrap('Consistent Hash Sharding', `${l.qps} · 128 vNodes`, l.tagCls, `
        <defs>${markerDef(m, '#38BDF8')}</defs>
        ${node(10, 46, 48, 38, 'Router', l.qps)}
        <circle cx="116" cy="66" r="36" fill="none" stroke="#38BDF8" stroke-width="1.8" stroke-dasharray="6 3"/>
        <text x="116" y="69" text-anchor="middle" font-size="7" font-weight="800" fill="#7DD3FC">Hash Ring</text>
        <circle cx="116" cy="30" r="5" fill="#10B981"/>
        <circle cx="152" cy="66" r="5" fill="#F59E0B"/>
        <circle cx="116" cy="102" r="5" fill="#8B5CF6"/>
        ${dbNode(186, 14, 62, 30, 'Shard 1', 'vNodes', '#10B981')}
        ${dbNode(186, 51, 62, 30, 'Shard 2', 'vNodes', '#F59E0B')}
        ${dbNode(186, 88, 62, 30, 'Shard 3', 'vNodes', '#8B5CF6')}
        ${edge(58, 65, 80, 65, m, '#38BDF8', l.flowCls)}
        ${edge(152, 66, 186, 66, m, '#F59E0B', l.flowCls)}
      `, o);
    },

    'sys-dat-lsm-append-log': (l, o) => {
      const m = uid('m');
      return wrap('Append-Only WAL + LSM-Tree', `${l.qps} 顺序写`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(8, 44, 46, 42, 'Writes', l.qps, '#10B981')}
        ${node(72, 18, 66, 36, 'MemTable', 'RAM Sort', '#38BDF8')}
        ${node(72, 76, 66, 36, 'Seq WAL', '0 Seek', '#10B981')}
        ${node(164, 18, 84, 28, 'L0 SSTable', 'Immutable', '#F59E0B')}
        ${node(164, 54, 84, 28, 'L1 Compact', `Bloom ${l.hit}`, '#8B5CF6')}
        ${node(164, 90, 84, 28, 'L2 Cold', 'Sorted', '#64748B')}
        ${edge(54, 56, 72, 36, m, '#38BDF8', l.flowCls)}
        ${edge(54, 74, 72, 94, m, '#10B981', l.flowCls)}
        ${edge(138, 36, 164, 32, m, '#F59E0B', l.flowCls)}
      `, o);
    },

    'sys-dat-lambda-kappa-stream': (l, o) => {
      const m = uid('m');
      return wrap('Kappa Streaming Pipeline', `${l.qps} · 滞后 ${l.lag}`, l.tagCls, `
        <defs>${markerDef(m, '#8B5CF6')}</defs>
        ${node(8, 44, 52, 42, 'Kafka Log', `Lag ${l.lag}`, '#F59E0B')}
        ${node(82, 22, 76, 34, 'Flink v1', `Live ${l.pods}`, '#38BDF8')}
        ${node(82, 74, 76, 34, 'Flink v2', 'Replay Offsets', '#8B5CF6')}
        ${dbNode(184, 40, 66, 52, 'Serving DB', 'Atom Swap', '#10B981')}
        ${edge(60, 56, 82, 39, m, '#38BDF8', l.flowCls)}
        ${edge(60, 74, 82, 91, m, '#8B5CF6', l.flowCls)}
        ${edge(158, 39, 184, 58, m, '#10B981', l.flowCls)}
        ${edge(158, 91, 184, 74, m, '#8B5CF6', 'sys-flow-anim')}
      `, o);
    },

    'sys-dat-vector-hybrid-rag': (l, o) => {
      const m = uid('m');
      return wrap('Hybrid Vector + BM25 RAG', `${l.qps} · Top-8`, l.tagCls, `
        <defs>${markerDef(m, '#38BDF8')}</defs>
        ${node(8, 44, 42, 42, 'Query', 'ACL Pre', '#38BDF8')}
        ${node(68, 18, 60, 34, 'Vector DB', 'Dense', '#8B5CF6')}
        ${node(68, 76, 60, 34, 'BM25 FTS', 'Lexical', '#10B981')}
        ${node(148, 44, 48, 42, 'RRF +', 'Rerank', '#F59E0B')}
        ${node(210, 44, 42, 42, 'LLM', l.p99, '#38BDF8')}
        ${edge(50, 56, 68, 35, m, '#8B5CF6', l.flowCls)}
        ${edge(50, 74, 68, 93, m, '#10B981', l.flowCls)}
        ${edge(128, 35, 148, 56, m, '#F59E0B', l.flowCls)}
        ${edge(128, 93, 148, 74, m, '#F59E0B', l.flowCls)}
        ${edge(196, 65, 210, 65, m, '#38BDF8', l.flowCls)}
      `, o);
    },

    'sys-dat-materialized-view': (l, o) => {
      const m = uid('m');
      return wrap('Incremental Materialized View', `${l.qps} · O(1) 读`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${dbNode(12, 16, 56, 38, 'Orders', 'Base', '#38BDF8')}
        ${dbNode(12, 74, 56, 38, 'Items', 'Base', '#38BDF8')}
        ${node(96, 44, 64, 42, 'Delta Sync', `Lag ${l.lag}`, '#8B5CF6')}
        ${dbNode(184, 40, 64, 50, 'Mat View', `P99 ${l.p99}`, '#10B981')}
        ${edge(68, 35, 96, 56, m, '#8B5CF6', l.flowCls)}
        ${edge(68, 93, 96, 74, m, '#8B5CF6', l.flowCls)}
        ${edge(160, 65, 184, 65, m, '#10B981', l.flowCls)}
      `, o);
    },

    'sys-dat-two-phase-commit': (l, o) => {
      const m = uid('m');
      return wrap('Two-Phase Commit (2PC)', `${l.qps} · ACID 强锁`, l.tagCls, `
        <defs>${markerDef(m, '#F59E0B')}</defs>
        ${node(14, 44, 64, 42, 'Coordinator', 'Raft HA', '#F59E0B')}
        ${dbNode(118, 16, 62, 40, 'Node A', 'Lock+WAL', '#38BDF8')}
        ${dbNode(118, 76, 62, 40, 'Node B', 'Lock+WAL', '#38BDF8')}
        ${node(198, 44, 52, 42, 'Commit', `P99 ${l.p99}`, '#10B981')}
        ${edge(78, 56, 118, 36, m, '#F59E0B', l.flowCls, '1.Prep')}
        ${edge(78, 74, 118, 96, m, '#F59E0B', l.flowCls, '1.Prep')}
        ${edge(180, 36, 198, 56, m, '#10B981', l.flowCls)}
        ${edge(180, 96, 198, 74, m, '#10B981', l.flowCls)}
      `, o);
    },

    // --- DIM 3: resilience-traffic (12) ---
    'sys-res-circuit-breaker': (l, o) => {
      const m = uid('m');
      const st = l.key === 'peak' ? 'OPEN→兜底' : 'CLOSED 正常';
      const stCol = l.key === 'peak' ? '#F43F5E' : '#10B981';
      return wrap('Circuit Breaker (3-State)', `${l.qps} · ${st}`, l.key === 'peak' ? 'is-crimson' : l.tagCls, `
        <defs>${markerDef(m, stCol)}</defs>
        ${node(10, 44, 48, 42, 'Caller', l.qps)}
        ${node(80, 38, 74, 54, 'Breaker', st, stCol)}
        ${node(182, 16, 66, 36, 'Downstream', '5xx Probe', '#64748B')}
        ${node(182, 76, 66, 36, 'Fallback', 'Fast 2ms', '#10B981')}
        ${edge(58, 65, 80, 65, m, '#38BDF8', l.flowCls)}
        ${edge(154, 54, 182, 34, m, '#64748B', 'sys-flow-anim', 'Half')}
        ${edge(154, 76, 182, 94, m, stCol, l.flowCls, 'Fast')}
      `, o);
    },

    'sys-res-bulkhead-isolation': (l, o) => {
      const m = uid('m');
      return wrap('Bulkhead Pool Isolation', `${l.qps} · 水密分舱`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(8, 44, 48, 42, 'Ingress', l.qps)}
        ${node(82, 14, 84, 32, 'Pool A (P0)', `60% · 正常`, '#10B981')}
        ${node(82, 52, 84, 32, 'Pool B (P1)', `25% · 正常`, '#38BDF8')}
        ${node(82, 90, 84, 32, 'Pool C (Slow)', '15% · 满舱', '#F43F5E', '#2A0F19')}
        ${node(190, 44, 60, 42, 'Core OK', `P99 ${l.p99}`, '#10B981')}
        ${edge(56, 54, 82, 30, m, '#10B981', l.flowCls)}
        ${edge(56, 65, 82, 68, m, '#38BDF8', l.flowCls)}
        ${edge(56, 76, 82, 106, m, '#F43F5E', 'sys-flow-anim')}
        ${edge(166, 30, 190, 56, m, '#10B981', l.flowCls)}
      `, o);
    },

    'sys-res-token-bucket-rate-limit': (l, o) => {
      const m = uid('m');
      return wrap('Token Bucket Rate Limit', `${l.qps} · 429 保护`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(10, 44, 48, 42, 'Clients', l.qps)}
        <rect x="82" y="24" width="62" height="78" rx="6" fill="#0F172A" stroke="#F59E0B" stroke-width="1.6"/>
        <text x="113" y="38" text-anchor="middle" font-size="7" font-weight="800" fill="#FCD34D">Token Bucket</text>
        <rect x="90" y="${l.key === 'peak' ? 78 : l.key === 'low' ? 48 : 62}" width="46" height="${l.key === 'peak' ? 18 : l.key === 'low' ? 48 : 34}" rx="3" fill="#F59E0B" fill-opacity="0.45"/>
        ${node(176, 18, 72, 34, 'Backend', '200 OK', '#10B981')}
        ${node(176, 76, 72, 34, 'Reject 429', 'Retry-After', '#F43F5E')}
        ${edge(58, 65, 82, 65, m, '#38BDF8', l.flowCls)}
        ${edge(144, 52, 176, 35, m, '#10B981', l.flowCls)}
        ${edge(144, 78, 176, 93, m, '#F43F5E', l.flowCls)}
      `, o);
    },

    'sys-res-exponential-backoff-jitter': (l, o) => {
      const m = uid('m');
      return wrap('Exp Backoff + Full Jitter', `${l.qps} · 预算 ≤10%`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        <line x1="20" y1="98" x2="244" y2="98" stroke="#475569" stroke-width="1.2"/>
        <rect x="34" y="64" width="16" height="34" rx="2" fill="#38BDF8"/>
        <rect x="74" y="48" width="24" height="50" rx="2" fill="#8B5CF6"/>
        <rect x="128" y="34" width="38" height="64" rx="2" fill="#10B981"/>
        <rect x="192" y="24" width="44" height="74" rx="2" fill="#F59E0B" fill-opacity="0.7"/>
        <text x="42" y="112" text-anchor="middle" font-size="6.8" fill="#94A3B8">1s±r</text>
        <text x="86" y="112" text-anchor="middle" font-size="6.8" fill="#94A3B8">2s±r</text>
        <text x="147" y="112" text-anchor="middle" font-size="6.8" fill="#94A3B8">4s±r</text>
        <text x="214" y="112" text-anchor="middle" font-size="6.8" fill="#94A3B8">Stop (${l.qps})</text>
        <text x="130" y="18" text-anchor="middle" font-size="7.2" font-weight="800" fill="#6EE7B7">随机抖动打散同步波峰 · Max 3 次</text>
      `, o);
    },

    'sys-res-load-shedding-priority': (l, o) => {
      const m = uid('m');
      return wrap('Priority Load Shedding', `${l.qps} · 保 P0 丢 P2`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(10, 16, 56, 28, 'P0 支付', '100% Pass', '#10B981')}
        ${node(10, 52, 56, 28, 'P1 浏览', l.key === 'peak' ? '70% Pass' : '100%', '#38BDF8')}
        ${node(10, 88, 56, 28, 'P2 推荐', l.key === 'peak' ? '0% Shed' : '100%', '#F43F5E')}
        ${node(96, 44, 64, 44, 'CoDel Gate', `Q=${l.qDepth}`, '#F59E0B')}
        ${node(188, 28, 62, 34, 'Cluster', `P99 ${l.p99}`, '#10B981')}
        ${node(188, 76, 62, 34, '503 Shed', 'Fast Drop', '#F43F5E')}
        ${edge(66, 30, 96, 54, m, '#10B981', l.flowCls)}
        ${edge(66, 66, 96, 66, m, '#38BDF8', l.flowCls)}
        ${edge(66, 102, 96, 78, m, '#F43F5E', l.flowCls)}
        ${edge(160, 56, 188, 45, m, '#10B981', l.flowCls)}
        ${edge(160, 76, 188, 93, m, '#F43F5E', l.flowCls)}
      `, o);
    },

    'sys-res-queue-load-leveling': (l, o) => {
      const m = uid('m');
      return wrap('Queue-Based Load Leveling', `入峰 ${l.qps} · 积压 ${l.qDepth}`, l.tagCls, `
        <defs>${markerDef(m, '#38BDF8')}</defs>
        ${node(8, 44, 52, 42, 'Burst In', l.qps, '#F59E0B')}
        <rect x="82" y="42" width="76" height="46" rx="4" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5"/>
        <text x="120" y="58" text-anchor="middle" font-size="7.2" font-weight="800" fill="#7DD3FC">MQ Buffer</text>
        ${meter(90, 68, 60, l.barW * 0.85, '#38BDF8', '')}
        ${node(182, 44, 68, 42, 'Steady DB', '匀速消费', '#10B981')}
        ${edge(60, 65, 82, 65, m, '#F59E0B', l.flowCls, '202')}
        ${edge(158, 65, 182, 65, m, '#10B981', 'sys-flow-anim', 'Pull')}
      `, o);
    },

    'sys-res-idempotency-key': (l, o) => {
      const m = uid('m');
      return wrap('Idempotency Key Guard', `${l.qps} · 0 重复扣款`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(8, 22, 56, 32, 'Req #1', 'Key: k-9a', '#38BDF8')}
        ${node(8, 76, 56, 32, 'Retry #2', 'Key: k-9a', '#F59E0B')}
        ${node(90, 42, 68, 46, 'Idem Lock', `TTL 24h`, '#8B5CF6')}
        ${dbNode(184, 18, 66, 38, 'Execute 1x', 'Commit', '#10B981')}
        ${node(184, 74, 66, 38, 'Replay Res', `P99 ${l.p99}`, '#38BDF8')}
        ${edge(64, 38, 90, 56, m, '#38BDF8', l.flowCls)}
        ${edge(64, 92, 90, 74, m, '#F59E0B', l.flowCls)}
        ${edge(158, 54, 184, 37, m, '#10B981', l.flowCls)}
        ${edge(158, 76, 184, 93, m, '#38BDF8', l.flowCls)}
      `, o);
    },

    'sys-res-graceful-degradation': (l, o) => {
      const m = uid('m');
      return wrap('Graceful Degradation', `${l.qps} · 核心 100% 活`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(10, 44, 52, 42, 'Page BFF', l.qps)}
        ${node(88, 16, 72, 34, 'Core Checkout', '200 OK', '#10B981')}
        ${node(88, 76, 72, 34, 'Recs AI', 'Timeout', '#F43F5E', '#2A0F19')}
        ${node(184, 76, 66, 34, 'Static Cache', '兜底榜单', '#F59E0B')}
        ${edge(62, 54, 88, 33, m, '#10B981', l.flowCls)}
        ${edge(62, 74, 88, 93, m, '#F43F5E', 'sys-flow-anim')}
        ${edge(160, 93, 184, 93, m, '#F59E0B', l.flowCls)}
      `, o);
    },

    'sys-res-hedged-requests': (l, o) => {
      const m = uid('m');
      return wrap('Hedged Requests (P99)', `${l.qps} · 尾延腰斩`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(10, 44, 52, 42, 'Client', 'Budget ≤5%')}
        ${node(96, 18, 72, 34, 'Replica A', 'Slow 190ms', '#F59E0B')}
        ${node(96, 76, 72, 34, 'Replica B', `Fast ${l.p99}`, '#10B981')}
        ${node(192, 44, 58, 42, 'First Win', 'Cancel A', '#38BDF8')}
        ${edge(62, 54, 96, 35, m, '#F59E0B', 'sys-flow-anim', 't=0')}
        ${edge(62, 74, 96, 93, m, '#10B981', l.flowCls, 't=P95')}
        ${edge(168, 93, 192, 74, m, '#10B981', l.flowCls)}
      `, o);
    },

    'sys-res-dead-letter-queue': (l, o) => {
      const m = uid('m');
      return wrap('Dead-Letter Queue (DLQ)', `${l.qps} · 毒丸隔离`, l.tagCls, `
        <defs>${markerDef(m, '#38BDF8')}</defs>
        ${node(10, 44, 52, 42, 'Main MQ', l.qDepth, '#38BDF8')}
        ${node(86, 44, 62, 42, 'Worker', `Retry ≤5`, '#10B981')}
        ${node(176, 18, 74, 34, 'Processed', 'OK', '#10B981')}
        ${node(176, 76, 74, 34, 'DLQ + Alert', 'Redrive', '#F43F5E')}
        ${edge(62, 65, 86, 65, m, '#38BDF8', l.flowCls)}
        ${edge(148, 54, 176, 35, m, '#10B981', l.flowCls)}
        ${edge(148, 76, 176, 93, m, '#F43F5E', l.flowCls, 'Poison')}
      `, o);
    },

    'sys-res-blue-green-canary': (l, o) => {
      const m = uid('m');
      const pct = l.key === 'low' ? '5%' : l.key === 'peak' ? '25%' : '10%';
      return wrap('Blue-Green & Canary', `灰度 ${pct} · ${l.qps}`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(10, 44, 52, 42, 'Ingress', l.qps)}
        ${node(92, 18, 74, 36, 'Stable v1', 'Blue Pool', '#38BDF8')}
        ${node(92, 74, 74, 36, 'Canary v2', `放量 ${pct}`, '#10B981')}
        ${node(190, 44, 60, 42, 'SLO Gate', 'Auto Roll', '#F59E0B')}
        ${edge(62, 54, 92, 36, m, '#38BDF8', l.flowCls)}
        ${edge(62, 74, 92, 92, m, '#10B981', l.flowCls, pct)}
        ${edge(166, 92, 190, 74, m, '#F59E0B', l.flowCls)}
      `, o);
    },

    'sys-res-active-active-multi-region': (l, o) => {
      const m = uid('m');
      return wrap('Active-Active Multi-Region', `${l.qps} · RTO <30s`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(92, 10, 76, 26, 'GeoDNS / Anycast', l.qps, '#F59E0B')}
        ${node(12, 62, 102, 54, 'Region US-East', `Active ${l.pods}`, '#10B981')}
        ${node(146, 62, 102, 54, 'Region EU-West', `Active ${l.pods}`, '#38BDF8')}
        ${edge(112, 36, 64, 62, m, '#10B981', l.flowCls)}
        ${edge(148, 36, 196, 62, m, '#38BDF8', l.flowCls)}
        ${edge(114, 90, 146, 90, m, '#8B5CF6', 'sys-flow-anim', 'Sync')}
      `, o);
    },

    // --- DIM 4: ai-observability-ops (12) ---
    'sys-ops-llm-gateway-router': (l, o) => {
      const m = uid('m');
      return wrap('LLM Gateway & Router', `${l.qps} · 降本 60%`, l.tagCls, `
        <defs>${markerDef(m, '#8B5CF6')}</defs>
        ${node(8, 44, 46, 42, 'Apps', l.qps)}
        ${node(72, 36, 68, 58, 'AI Gateway', 'PII+Quota', '#8B5CF6')}
        ${node(168, 14, 82, 28, 'Fast Model', '80% 简单', '#10B981')}
        ${node(168, 52, 82, 28, 'Frontier', '20% 推理', '#38BDF8')}
        ${node(168, 90, 82, 28, 'Backup API', '429 灾备', '#F59E0B')}
        ${edge(54, 65, 72, 65, m, '#38BDF8', l.flowCls)}
        ${edge(140, 52, 168, 28, m, '#10B981', l.flowCls)}
        ${edge(140, 66, 168, 66, m, '#38BDF8', l.flowCls)}
        ${edge(140, 80, 168, 104, m, '#F59E0B', 'sys-flow-anim')}
      `, o);
    },

    'sys-ops-semantic-cache': (l, o) => {
      const m = uid('m');
      return wrap('Semantic Prompt Cache', `命中 ${l.hit} · cos≥0.96`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(8, 44, 48, 42, 'Prompt', l.qps)}
        ${node(76, 44, 62, 42, 'Embed+Vec', 'cos≥0.96', '#8B5CF6')}
        ${node(166, 18, 84, 34, 'Cache Hit', '50ms / $0', '#10B981')}
        ${node(166, 76, 84, 34, 'LLM Infer', 'Miss 回源', '#F59E0B')}
        ${edge(56, 65, 76, 65, m, '#8B5CF6', l.flowCls)}
        ${edge(138, 54, 166, 35, m, '#10B981', l.flowCls, l.hit)}
        ${edge(138, 76, 166, 93, m, '#F59E0B', 'sys-flow-anim')}
      `, o);
    },

    'sys-ops-agent-tool-sandbox': (l, o) => {
      const m = uid('m');
      return wrap('Agent Tool Sandbox', `${l.qps} · Max 15 步`, l.tagCls, `
        <defs>${markerDef(m, '#F59E0B')}</defs>
        ${node(8, 44, 52, 42, 'AI Agent', 'Plan/Act', '#8B5CF6')}
        <rect x="80" y="16" width="84" height="98" rx="6" fill="#0F172A" stroke="#F59E0B" stroke-dasharray="4 2"/>
        <text x="122" y="28" text-anchor="middle" font-size="6.8" font-weight="800" fill="#FCD34D">MicroVM Sandbox</text>
        ${node(88, 36, 68, 28, 'Code/Bash', 'No Secrets', '#38BDF8')}
        ${node(88, 74, 68, 28, 'Read Tools', 'Allowlist', '#10B981')}
        ${node(186, 44, 64, 42, 'Human Gate', 'Write 审批', '#F43F5E')}
        ${edge(60, 65, 80, 65, m, '#8B5CF6', l.flowCls)}
        ${edge(164, 65, 186, 65, m, '#F43F5E', l.flowCls)}
      `, o);
    },

    'sys-ops-async-eval-harness': (l, o) => {
      const m = uid('m');
      return wrap('LLM Eval & Shadow Run', `${l.qps} · CI 门禁`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(10, 18, 62, 34, 'Git Prompt', 'PR + CI', '#38BDF8')}
        ${node(10, 76, 62, 34, 'Prod Traffic', l.qps, '#8B5CF6')}
        ${node(98, 18, 68, 34, 'Golden Set', 'Pass ≥95%', '#10B981')}
        ${node(98, 76, 68, 34, 'Shadow Eval', 'Async Judge', '#F59E0B')}
        ${node(190, 44, 60, 42, 'Dataset+', 'BadCase回流', '#10B981')}
        ${edge(72, 35, 98, 35, m, '#10B981', l.flowCls)}
        ${edge(72, 93, 98, 93, m, '#F59E0B', l.flowCls)}
        ${edge(166, 93, 190, 74, m, '#10B981', l.flowCls)}
      `, o);
    },

    'sys-ops-streaming-sse-backpressure': (l, o) => {
      const m = uid('m');
      return wrap('Streaming SSE Backpressure', `TTFT <0.8s · ${l.qps}`, l.tagCls, `
        <defs>${markerDef(m, '#38BDF8')}</defs>
        ${node(10, 44, 54, 42, 'LLM Stream', 'tok/s', '#8B5CF6')}
        ${node(92, 44, 72, 42, 'SSE Proxy', 'No Buffer', '#38BDF8')}
        ${node(192, 18, 58, 34, 'Browser', '逐字渲染', '#10B981')}
        ${node(192, 76, 58, 34, 'AbortSig', '断连即停', '#F43F5E')}
        ${edge(64, 65, 92, 65, m, '#8B5CF6', l.flowCls, 'chunks')}
        ${edge(164, 54, 192, 35, m, '#10B981', l.flowCls)}
        ${edge(192, 93, 164, 76, m, '#F43F5E', 'sys-flow-anim', 'cancel')}
      `, o);
    },

    'sys-ops-distributed-tracing': (l, o) => {
      const m = uid('m');
      return wrap('OTel Distributed Tracing', `TraceID · P99 ${l.p99}`, l.tagCls, `
        <defs>${markerDef(m, '#38BDF8')}</defs>
        <text x="14" y="22" font-size="7" font-weight="800" fill="#7DD3FC">Span Waterfall (traceparent: 4bf92f...)</text>
        ${meter(14, 30, 170, 158, '#38BDF8', 'GW')}
        ${meter(34, 48, 150, 96, '#8B5CF6', 'Order')}
        ${meter(58, 66, 126, 48, '#10B981', 'Cache')}
        ${meter(94, 84, 90, l.barW, '#F59E0B', `SQL ${l.p99}`)}
        ${meter(122, 102, 62, 44, '#F43F5E', 'Tail 100%')}
      `, o);
    },

    'sys-ops-red-golden-signals': (l, o) => {
      const m = uid('m');
      return wrap('Golden Signals & SLO', `${l.qps} · P99 ${l.p99}`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(12, 16, 112, 42, 'Latency (P99)', l.p99, '#38BDF8')}
        ${node(136, 16, 112, 42, 'Traffic', l.qps, '#10B981')}
        ${node(12, 72, 112, 42, 'Error Budget', l.key === 'peak' ? 'Burn 6x Alert' : '99.95% OK', l.key === 'peak' ? '#F43F5E' : '#10B981')}
        ${node(136, 72, 112, 42, 'Saturation', `Pods ${l.pods}`, '#F59E0B')}
      `, o);
    },

    'sys-ops-structured-log-pipeline': (l, o) => {
      const m = uid('m');
      return wrap('Wide-Event Log Pipeline', `${l.qps} · PII 脱敏`, l.tagCls, `
        <defs>${markerDef(m, '#38BDF8')}</defs>
        ${node(8, 44, 62, 42, 'Wide JSON', '1 Event/Req', '#38BDF8')}
        ${node(96, 44, 66, 42, 'Collector', 'Scrub PII', '#F59E0B')}
        ${dbNode(188, 40, 62, 50, 'Log Store', l.qps, '#10B981')}
        ${edge(70, 65, 96, 65, m, '#38BDF8', l.flowCls)}
        ${edge(162, 65, 188, 65, m, '#10B981', l.flowCls)}
      `, o);
    },

    'sys-ops-feature-flag-killswitch': (l, o) => {
      const m = uid('m');
      return wrap('Feature Flag & Kill Switch', `${l.qps} · 1s 急停`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(10, 44, 54, 42, 'Local SDK', '0ms Eval', '#38BDF8')}
        ${node(92, 18, 72, 34, 'New Path', l.key === 'peak' ? 'OFF (止血)' : 'ON 20%', l.key === 'peak' ? '#F43F5E' : '#10B981')}
        ${node(92, 76, 72, 34, 'Safe Path', 'Default', '#10B981')}
        ${node(190, 44, 60, 42, 'Kill Switch', '1s Flip', '#F59E0B')}
        ${edge(64, 54, 92, 35, m, '#38BDF8', l.flowCls)}
        ${edge(64, 74, 92, 93, m, '#10B981', l.flowCls)}
        ${edge(190, 56, 164, 35, m, '#F59E0B', 'sys-flow-anim')}
      `, o);
    },

    'sys-ops-chaos-fault-injection': (l, o) => {
      const m = uid('m');
      return wrap('Chaos Engineering GameDay', `${l.qps} · 可控注错`, l.tagCls, `
        <defs>${markerDef(m, '#F59E0B')}</defs>
        ${node(10, 44, 56, 42, 'Steady SLO', 'Baseline', '#10B981')}
        ${node(92, 18, 74, 34, 'Inject Fault', '+300ms/Kill', '#F59E0B')}
        ${node(92, 76, 74, 34, 'Canary 1%', l.qps, '#38BDF8')}
        ${node(190, 44, 60, 42, 'Auto Stop', 'Abort Guard', '#F43F5E')}
        ${edge(66, 65, 92, 93, m, '#38BDF8', l.flowCls)}
        ${edge(129, 52, 129, 76, m, '#F59E0B', l.flowCls)}
        ${edge(166, 93, 190, 74, m, '#F43F5E', l.flowCls)}
      `, o);
    },

    'sys-ops-zero-trust-mtls': (l, o) => {
      const m = uid('m');
      return wrap('Zero-Trust & Mutual TLS', `${l.qps} · 24h 轮换`, l.tagCls, `
        <defs>${markerDef(m, '#10B981')}</defs>
        ${node(10, 44, 58, 42, 'Svc A', 'SPIFFE ID', '#38BDF8')}
        ${node(98, 44, 64, 42, 'mTLS Auth', 'Verify Both', '#10B981')}
        ${node(192, 44, 58, 42, 'Svc B', l.pods, '#8B5CF6')}
        ${node(98, 10, 64, 22, 'CA Rotate', '24h TTL', '#F59E0B')}
        ${edge(68, 65, 98, 65, m, '#10B981', l.flowCls)}
        ${edge(162, 65, 192, 65, m, '#10B981', l.flowCls)}
        ${edge(130, 32, 130, 44, m, '#F59E0B', 'sys-flow-anim')}
      `, o);
    },

    'sys-ops-finops-token-quota': (l, o) => {
      const m = uid('m');
      return wrap('Tenant Quota & FinOps', `${l.qps} · 实时封顶`, l.tagCls, `
        <defs>${markerDef(m, '#F59E0B')}</defs>
        ${node(8, 44, 48, 42, 'Tenant', l.qps)}
        ${node(76, 44, 66, 42, 'Reserve', 'Pre-Hold', '#F59E0B')}
        ${node(166, 18, 84, 34, 'LLM Call', 'Reconcile', '#10B981')}
        ${node(166, 76, 84, 34, 'Hard Cap', '超额熔断', '#F43F5E')}
        ${edge(56, 65, 76, 65, m, '#F59E0B', l.flowCls)}
        ${edge(142, 54, 166, 35, m, '#10B981', l.flowCls)}
        ${edge(142, 76, 166, 93, m, '#F43F5E', l.flowCls)}
      `, o);
    },

    // --- DIM 5: architecture-antipatterns (12) — ALL isTrap: true ---
    'sys-trp-distributed-monolith': (l, o) => {
      const m = uid('m');
      return wrap('ANTI-PATTERN: Distributed Monolith', `反模式 · ${l.qps}`, 'is-crimson', `
        <defs>${markerDef(m, '#F43F5E')}</defs>
        ${node(16, 20, 64, 34, 'Svc A', '锁步发版', '#F43F5E', '#2A0F19')}
        ${node(180, 20, 64, 34, 'Svc B', '锁步发版', '#F43F5E', '#2A0F19')}
        ${node(98, 72, 64, 34, 'Svc C', '循环依赖', '#F43F5E', '#2A0F19')}
        ${edge(80, 37, 180, 37, m, '#F43F5E', l.flowCls)}
        ${edge(180, 48, 152, 72, m, '#F43F5E', l.flowCls)}
        ${edge(108, 72, 68, 54, m, '#F43F5E', l.flowCls)}
        ${alertPill(68, 112, 124, '改 1 字段需全员同步上线')}
      `, { ...o, isTrap: true });
    },

    'sys-trp-shared-database-coupling': (l, o) => {
      const m = uid('m');
      return wrap('ANTI-PATTERN: Shared DB', `反模式 · ${l.qps}`, 'is-crimson', `
        <defs>${markerDef(m, '#F43F5E')}</defs>
        ${node(12, 14, 64, 28, 'Order Svc', '直写表', '#F43F5E', '#2A0F19')}
        ${node(12, 52, 64, 28, 'BI Report', '全表锁', '#F43F5E', '#2A0F19')}
        ${node(12, 90, 64, 28, 'Billing', '改列名', '#F43F5E', '#2A0F19')}
        ${dbNode(118, 34, 72, 56, 'ONE DB', '无主权耦合', '#F43F5E')}
        ${edge(76, 28, 118, 52, m, '#F43F5E', l.flowCls)}
        ${edge(76, 66, 118, 66, m, '#F43F5E', l.flowCls)}
        ${edge(76, 104, 118, 80, m, '#F43F5E', l.flowCls)}
        ${alertPill(196, 54, 56, '一崩全崩')}
      `, { ...o, isTrap: true });
    },

    'sys-trp-retry-storm': (l, o) => {
      const m = uid('m');
      const amp = l.key === 'low' ? '9× 放大' : l.key === 'peak' ? '81× 雪崩' : '27× 放大';
      return wrap('ANTI-PATTERN: Retry Storm', `反模式 · ${amp}`, 'is-crimson', `
        <defs>${markerDef(m, '#F43F5E')}</defs>
        ${node(10, 42, 52, 42, 'Clients', l.qps, '#F43F5E', '#2A0F19')}
        ${node(90, 42, 62, 42, 'No Jitter', `Retry ${amp}`, '#F43F5E', '#2A0F19')}
        ${node(182, 42, 68, 42, 'Backend', 'CPU 100%', '#F43F5E', '#2A0F19')}
        ${edge(62, 54, 90, 54, m, '#F43F5E', 'sys-flow-fast')}
        ${edge(62, 65, 90, 65, m, '#F43F5E', 'sys-flow-fast')}
        ${edge(62, 76, 90, 76, m, '#F43F5E', 'sys-flow-fast')}
        ${edge(152, 65, 182, 65, m, '#F43F5E', 'sys-flow-fast', amp)}
        ${alertPill(56, 104, 148, '惊群重试彻底压死恢复中节点')}
      `, { ...o, isTrap: true });
    },

    'sys-trp-cache-stampede': (l, o) => {
      const m = uid('m');
      return wrap('ANTI-PATTERN: Cache Stampede', `反模式 · ${l.qps}`, 'is-crimson', `
        <defs>${markerDef(m, '#F43F5E')}</defs>
        ${node(10, 42, 54, 42, 'Hot Key', l.qps, '#F43F5E', '#2A0F19')}
        ${node(92, 42, 64, 42, 'Cache TTL=0', '同时过期', '#F43F5E', '#2A0F19')}
        ${dbNode(184, 38, 66, 50, 'DB Down', '连接池爆', '#F43F5E')}
        ${edge(64, 56, 92, 56, m, '#F43F5E', 'sys-flow-fast')}
        ${edge(64, 72, 92, 72, m, '#F43F5E', 'sys-flow-fast')}
        ${edge(156, 56, 184, 56, m, '#F43F5E', 'sys-flow-fast')}
        ${edge(156, 72, 184, 72, m, '#F43F5E', 'sys-flow-fast')}
        ${alertPill(58, 104, 144, '千并发穿透打死数据库')}
      `, { ...o, isTrap: true });
    },

    'sys-trp-sync-chain-cascade': (l, o) => {
      const m = uid('m');
      return wrap('ANTI-PATTERN: Sync Call Chain', `反模式 · ${l.qps}`, 'is-crimson', `
        <defs>${markerDef(m, '#F43F5E')}</defs>
        ${node(6, 44, 38, 36, 'A', '99.9%', '#F59E0B')}
        ${node(58, 44, 38, 36, 'B', '99.9%', '#F59E0B')}
        ${node(110, 44, 38, 36, 'C', '99.9%', '#F59E0B')}
        ${node(162, 44, 38, 36, 'D', '99.9%', '#F43F5E')}
        ${node(214, 44, 40, 36, 'E', '504 崩', '#F43F5E', '#2A0F19')}
        ${edge(44, 62, 58, 62, m, '#F43F5E', l.flowCls)}
        ${edge(96, 62, 110, 62, m, '#F43F5E', l.flowCls)}
        ${edge(148, 62, 162, 62, m, '#F43F5E', l.flowCls)}
        ${edge(200, 62, 214, 62, m, '#F43F5E', l.flowCls)}
        ${alertPill(42, 100, 176, '可用性连乘崩塌 · 末端慢全站死')}
      `, { ...o, isTrap: true });
    },

    'sys-trp-dual-write-inconsistency': (l, o) => {
      const m = uid('m');
      return wrap('ANTI-PATTERN: Unsafe Dual-Write', `反模式 · ${l.qps}`, 'is-crimson', `
        <defs>${markerDef(m, '#F43F5E')}</defs>
        ${node(12, 44, 62, 42, 'App Code', '无事务保护', '#F43F5E', '#2A0F19')}
        ${dbNode(118, 16, 68, 38, '1. DB OK', '已提交', '#10B981')}
        ${node(118, 76, 68, 38, '2. MQ Crash', '进程崩丢消息', '#F43F5E', '#2A0F19')}
        ${edge(74, 54, 118, 35, m, '#10B981', l.flowCls)}
        ${edge(74, 74, 118, 95, m, '#F43F5E', 'sys-flow-fast', 'CRASH')}
        ${alertPill(194, 54, 58, '永久漂移')}
      `, { ...o, isTrap: true });
    },

    'sys-trp-hot-partition-skew': (l, o) => {
      const m = uid('m');
      return wrap('ANTI-PATTERN: Hot Partition', `反模式 · ${l.qps}`, 'is-crimson', `
        <defs>${markerDef(m, '#F43F5E')}</defs>
        <text x="14" y="22" font-size="7" font-weight="800" fill="#FDA4AF">Shard Saturation Skew (${l.qps})</text>
        ${meter(14, 32, 165, 162, '#F43F5E', 'Shard 0: 99% OOM')}
        ${meter(14, 54, 165, 14, '#38BDF8', 'Shard 1: 6%')}
        ${meter(14, 76, 165, 10, '#38BDF8', 'Shard 2: 4%')}
        ${alertPill(48, 102, 164, '加机器无效 · 热点键全砸单分片')}
      `, { ...o, isTrap: true });
    },

    'sys-trp-n-plus-one-query': (l, o) => {
      const m = uid('m');
      const loops = l.key === 'low' ? '51 SQL' : l.key === 'peak' ? '1001 SQL' : '201 SQL';
      return wrap('ANTI-PATTERN: N+1 Query', `反模式 · ${loops}`, 'is-crimson', `
        <defs>${markerDef(m, '#F43F5E')}</defs>
        ${node(12, 42, 68, 44, 'ORM Loop', `1 + N (${loops})`, '#F43F5E', '#2A0F19')}
        ${dbNode(174, 38, 72, 52, 'SQL DB', `P99 ${l.p99}`, '#F43F5E')}
        ${edge(80, 48, 174, 48, m, '#F43F5E', 'sys-flow-fast')}
        ${edge(80, 60, 174, 60, m, '#F43F5E', 'sys-flow-fast')}
        ${edge(80, 72, 174, 72, m, '#F43F5E', 'sys-flow-fast')}
        ${edge(80, 84, 174, 84, m, '#F43F5E', 'sys-flow-fast')}
        ${alertPill(56, 104, 148, '单次请求触发百倍往返延迟')}
      `, { ...o, isTrap: true });
    },

    'sys-trp-unbounded-queue-oom': (l, o) => {
      const m = uid('m');
      return wrap('ANTI-PATTERN: Unbounded Queue', `反模式 · 积压 ${l.qDepth}`, 'is-crimson', `
        <defs>${markerDef(m, '#F43F5E')}</defs>
        ${node(10, 42, 52, 42, 'Ingress', l.qps, '#F43F5E', '#2A0F19')}
        <rect x="82" y="34" width="94" height="58" rx="4" fill="#2A0F19" stroke="#F43F5E" stroke-width="1.6"/>
        <text x="129" y="50" text-anchor="middle" font-size="7.2" font-weight="800" fill="#FDA4AF">RAM Queue (∞)</text>
        ${meter(90, 60, 78, 76, '#F43F5E', '')}
        <text x="129" y="82" text-anchor="middle" font-size="6.8" font-weight="800" fill="#FCA5A5">OOM Killed!</text>
        ${node(196, 42, 54, 42, 'Slow DB', 'Blocked', '#64748B')}
        ${edge(62, 63, 82, 63, m, '#F43F5E', 'sys-flow-fast')}
        ${alertPill(52, 104, 156, '无背压撑爆堆内存 · 丢光在途任务')}
      `, { ...o, isTrap: true });
    },

    'sys-trp-premature-microservices': (l, o) => {
      const m = uid('m');
      return wrap('ANTI-PATTERN: Premature Micro', `反模式 · 5人管15服`, 'is-crimson', `
        <defs>${markerDef(m, '#F43F5E')}</defs>
        ${node(10, 42, 52, 42, '5人团队', l.qps, '#F59E0B')}
        ${node(86, 14, 44, 24, 'S1', '', '#F43F5E', '#2A0F19')}
        ${node(138, 14, 44, 24, 'S2', '', '#F43F5E', '#2A0F19')}
        ${node(190, 14, 56, 24, 'K8s+Mesh', '', '#F43F5E', '#2A0F19')}
        ${node(86, 48, 44, 24, 'S3', '', '#F43F5E', '#2A0F19')}
        ${node(138, 48, 44, 24, 'S4', '', '#F43F5E', '#2A0F19')}
        ${node(190, 48, 56, 24, '15 CI/CD', '', '#F43F5E', '#2A0F19')}
        ${edge(62, 63, 86, 42, m, '#F43F5E', l.flowCls)}
        ${alertPill(54, 96, 152, '80% 精力耗在联调与运维税')}
      `, { ...o, isTrap: true });
    },

    'sys-trp-missing-timeout-hang': (l, o) => {
      const m = uid('m');
      return wrap('ANTI-PATTERN: Missing Timeout', `反模式 · 线程池 0 空闲`, 'is-crimson', `
        <defs>${markerDef(m, '#F43F5E')}</defs>
        ${node(10, 42, 66, 44, 'Threads 200/200', l.qps, '#F43F5E', '#2A0F19')}
        ${node(108, 42, 62, 44, 'Timeout: ∞', '永不释放', '#F43F5E', '#2A0F19')}
        ${node(196, 42, 54, 44, 'Blackhole', 'TCP 假死', '#64748B')}
        ${edge(76, 64, 108, 64, m, '#F43F5E', 'sys-flow-anim')}
        ${edge(170, 64, 196, 64, m, '#64748B', 'sys-flow-anim')}
        ${alertPill(48, 104, 164, 'CPU=0% 却全站 504 假死')}
      `, { ...o, isTrap: true });
    },

    'sys-trp-silent-prompt-drift': (l, o) => {
      const m = uid('m');
      return wrap('ANTI-PATTERN: Silent Prompt Drift', `反模式 · ${l.qps}`, 'is-crimson', `
        <defs>${markerDef(m, '#F43F5E')}</defs>
        ${node(10, 42, 64, 42, 'Live Edit', '无评测直改', '#F43F5E', '#2A0F19')}
        ${node(98, 42, 64, 42, 'model:latest', '静默换权重', '#F43F5E', '#2A0F19')}
        ${node(186, 42, 64, 42, 'JSON 崩坏', '幻觉飙升', '#F43F5E', '#2A0F19')}
        ${edge(74, 63, 98, 63, m, '#F43F5E', l.flowCls)}
        ${edge(162, 63, 186, 63, m, '#F43F5E', l.flowCls)}
        ${alertPill(46, 104, 168, '无构建报错 · 质量悄然退化数周')}
      `, { ...o, isTrap: true });
    },
  };

  function render(assetRef, opts = {}) {
    const id = String(assetRef || '').replace(/^specimen-/, '');
    const fn = RENDERERS[id];
    const l = loadInfo(opts.trafficScale || 'medium');
    if (!fn) {
      return wrap('Missing Specimen', id, 'is-crimson', `<text x="130" y="68" text-anchor="middle" font-size="9" fill="#FDA4AF">MISSING: ${esc(id)}</text>`, {
        failureNote: opts.failureNote || '未找到对应拓扑渲染器',
        isTrap: true,
      });
    }
    return fn(l, opts);
  }

  window.SysSpecimens = { render, RENDERERS };
})();

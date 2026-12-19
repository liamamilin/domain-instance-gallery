/* Digital Product Forms Gallery — 65 Live Miniature HTML/CSS Interactive Product Prototypes (v3.0) */
(function () {
  'use strict';

  function win(title, pill, pillCls, loopTag, archNote, bodyHtml, opts) {
    const dark = opts && opts.dark ? ' is-dark' : '';
    const bodyCls = opts && opts.bodyCls ? ' ' + opts.bodyCls : '';
    return `
      <div class="dpf-stage">
        <div class="dpf-win${dark}">
          <div class="dpf-topbar">
            <span class="dpf-dots"><i></i><i></i><i></i></span>
            <span class="dpf-title">${title}</span>
            <span class="dpf-pill ${pillCls || ''}">${pill}</span>
          </div>
          <div class="dpf-body${bodyCls}">${bodyHtml}</div>
          <span class="dpf-arch-note">${archNote}</span>
        </div>
        <span class="dpf-loop-tag">${loopTag}</span>
      </div>
    `;
  }

  const SPECIMENS = {
    /* ==================== 01. CREATION (10) ==================== */
    'specimen-dpf-cre-block-editor': () =>
      win(
        'Workspace / Q3 Spec',
        'CRDT Sync',
        'is-teal',
        'SLASH → BLOCK TREE → DOC',
        '状态流：斜杠命令插入结构化块 → 树状 JSON 同步 → 实时协作渲染',
        `
        <div class="dpf-sidebar">
          <div class="dpf-sub" style="font-weight:700;">WORKSPACE</div>
          <div class="dpf-chip is-active">Q3 产品规划</div>
          <div class="dpf-chip">周会纪要</div>
          <div class="dpf-chip">设计规范</div>
        </div>
        <div class="dpf-main">
          <div style="font-weight:800;font-size:10.5px;">Q3 产品路线图</div>
          <div class="dpf-row"><span class="dpf-sub">⋮⋮</span><span class="dpf-card" style="flex:1;background:#EFF6FF;border-color:#BFDBFE;">💡 Callout：核心指标锁定留存率 +12%</span></div>
          <div class="dpf-row"><span class="dpf-sub">⋮⋮</span><span>☑ 完成交互原型评审</span></div>
          <div class="dpf-card" style="width:74%;box-shadow:0 3px 8px rgba(15,23,42,.12);border-color:#2563EB;">
            <div class="dpf-mono" style="color:#2563EB;font-weight:700;">/ 命令菜单</div>
            <div class="dpf-between"><span>☰ 切换列表</span><span class="dpf-sub">Toggle</span></div>
            <div class="dpf-between"><span>⊞ 内嵌数据库</span><span class="dpf-sub">Table</span></div>
          </div>
        </div>
        `
      ),

    'specimen-dpf-cre-infinite-whiteboard': () =>
      win(
        'Board / Brainstorm',
        'Zoom 100%',
        'is-amber',
        'PAN/ZOOM → SPATIAL CANVAS',
        '状态流：二维视口平移缩放 → 便签/连线空间聚类 → 多人实时光标',
        `
        <div class="dpf-rail">
          <span class="dpf-chip is-active">↖</span>
          <span class="dpf-chip">□</span>
          <span class="dpf-chip">✎</span>
          <span class="dpf-chip">↗</span>
        </div>
        <div class="dpf-main dpf-dot-grid" style="position:relative;">
          <div class="dpf-card" style="position:absolute;top:10px;left:10px;width:36%;background:#FEF3C7;border-color:#F59E0B;">
            <strong>用户痛点</strong><div class="dpf-sub">表单步骤过长</div>
          </div>
          <div class="dpf-card" style="position:absolute;top:14px;right:12px;width:38%;background:#DBEAFE;border-color:#3B82F6;">
            <strong>优化方案</strong><div class="dpf-sub">分步向导 + 自动保存</div>
          </div>
          <div class="dpf-card" style="position:absolute;bottom:14px;left:32%;width:38%;background:#DCFCE7;border-color:#10B981;">
            <strong>验证实验</strong><div class="dpf-sub">A/B 漏斗转化</div>
          </div>
          <svg viewBox="0 0 200 110" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;">
            <path d="M84,28 C100,28 100,32 114,32" fill="none" stroke="#2563EB" stroke-width="1.5" stroke-dasharray="3,2"/>
            <path d="M142,48 C142,68 118,68 106,74" fill="none" stroke="#10B981" stroke-width="1.5"/>
          </svg>
        </div>
        `
      ),

    'specimen-dpf-cre-node-flow-editor': () =>
      win(
        'Flow / ETL Pipeline',
        'DAG Valid',
        'is-violet',
        'PORT WIRE → GRAPH EXEC',
        '状态流：节点端口连线构建 DAG → 拓扑排序求值 → 实时数据流预览',
        `
        <div class="dpf-main dpf-dot-grid" style="position:relative;padding:8px;">
          <svg viewBox="0 0 260 115" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;">
            <path d="M74,34 C100,34 96,52 116,52" fill="none" stroke="#6366F1" stroke-width="1.8"/>
            <path d="M74,82 C100,82 96,62 116,62" fill="none" stroke="#0D9488" stroke-width="1.8"/>
            <path d="M178,57 C196,57 196,57 206,57" fill="none" stroke="#2563EB" stroke-width="1.8"/>
          </svg>
          <div class="dpf-node" style="position:absolute;top:18px;left:8px;border-color:#6366F1;">Webhook 输入 ●</div>
          <div class="dpf-node" style="position:absolute;top:66px;left:8px;border-color:#0D9488;">向量检索库 ●</div>
          <div class="dpf-node" style="position:absolute;top:42px;left:43%;border-color:#2563EB;">● LLM 节点 ●</div>
          <div class="dpf-node" style="position:absolute;top:42px;right:8px;border-color:#D97706;">● Slack 推送</div>
        </div>
        `
      ),

    'specimen-dpf-cre-markdown-split': () =>
      win(
        'RFC-042.md',
        'Split Sync',
        '',
        'MARKDOWN → AST → PREVIEW',
        '状态流：左侧纯文本语法编辑 → 增量 AST 解析 → 右侧同步排版滚动',
        `
        <div class="dpf-pane" style="background:#F8FAFC;">
          <div class="dpf-mono" style="color:#2563EB;font-weight:700;"># 架构设计 RFC</div>
          <div class="dpf-mono" style="color:#475569;">采用 **本地优先** 存储：</div>
          <div class="dpf-mono" style="color:#0D9488;">- [x] SQLite WAL</div>
          <div class="dpf-mono" style="color:#0D9488;">- [ ] 增量同步协议</div>
          <div class="dpf-mono" style="background:#E2E8F0;padding:2px 4px;border-radius:3px;">\`sync(delta)\`</div>
        </div>
        <div class="dpf-pane">
          <div style="font-weight:800;font-size:10.5px;border-bottom:1px solid #E2E8F0;padding-bottom:2px;">架构设计 RFC</div>
          <div>采用 <strong>本地优先</strong> 存储：</div>
          <div>☑ SQLite WAL</div>
          <div>☐ 增量同步协议</div>
          <div><code class="dpf-mono" style="background:#EFF6FF;color:#1D4ED8;padding:1px 3px;border-radius:2px;">sync(delta)</code></div>
        </div>
        `
      ),

    'specimen-dpf-cre-timeline-sequencer': () =>
      win(
        'CutPro · 00:01:14:08',
        '30fps',
        'is-rose',
        'CLIP TRACK → PLAYHEAD → RENDER',
        '状态流：多轨音视频切片排列 → 播放头帧同步采样 → 关键帧合成输出',
        `
        <div style="height:46%;display:flex;border-bottom:1px solid #334155;">
          <div style="flex:1;background:#020617;display:flex;align-items:center;justify-content:center;color:#94A3B8;font-size:8px;">
            [ 16:9 监视器预览 · 01:14 ]
          </div>
          <div style="width:32%;padding:5px;border-left:1px solid #334155;font-size:7.5px;">
            <div class="dpf-between"><span>不透明度</span><span style="color:#38BDF8;">100%</span></div>
            <div class="dpf-between"><span>缩放</span><span style="color:#38BDF8;">1.08x</span></div>
          </div>
        </div>
        <div style="flex:1;padding:5px;position:relative;display:flex;flex-direction:column;gap:4px;">
          <div style="position:absolute;top:0;bottom:0;left:56%;width:1.5px;background:#F43F5E;z-index:3;"></div>
          <div class="dpf-row"><span class="dpf-mono" style="width:18px;color:#94A3B8;">V1</span><div style="flex:1;height:12px;background:#1E293B;border-radius:2px;display:flex;gap:3px;padding:1px;"><div style="width:45%;background:#2563EB;border-radius:2px;"></div><div style="width:38%;background:#6366F1;border-radius:2px;"></div></div></div>
          <div class="dpf-row"><span class="dpf-mono" style="width:18px;color:#94A3B8;">A1</span><div style="flex:1;height:12px;background:#1E293B;border-radius:2px;padding:1px;"><div style="width:82%;height:100%;background:#0D9488;border-radius:2px;"></div></div></div>
          <div class="dpf-row"><span class="dpf-mono" style="width:18px;color:#94A3B8;">T1</span><div style="flex:1;height:10px;background:#1E293B;border-radius:2px;padding:1px;"><div style="margin-left:18%;width:42%;height:100%;background:#F59E0B;border-radius:2px;"></div></div></div>
        </div>
        `,
        { dark: true, bodyCls: 'is-col' }
      ),

    'specimen-dpf-cre-vector-canvas': () =>
      win(
        'Design / Hero.fig',
        'Auto Layout',
        'is-violet',
        'LAYER TREE → VECTOR STAGE → INSPECTOR',
        '状态流：左侧图层树选中 → 中央矢量画板锚点操控 → 右侧属性检查器双向绑定',
        `
        <div class="dpf-sidebar" style="width:24%;">
          <div class="dpf-sub" style="font-weight:700;">LAYERS</div>
          <div class="dpf-chip is-active">Frame 1</div>
          <div class="dpf-chip">↳ Vector</div>
          <div class="dpf-chip">↳ Title</div>
        </div>
        <div class="dpf-main dpf-dot-grid" style="align-items:center;justify-content:center;">
          <div style="width:74%;height:72%;background:#FFFFFF;border:1.5px solid #2563EB;position:relative;display:flex;align-items:center;justify-content:center;border-radius:3px;">
            <span style="width:5px;height:5px;background:#2563EB;position:absolute;top:-3px;left:-3px;"></span>
            <span style="width:5px;height:5px;background:#2563EB;position:absolute;top:-3px;right:-3px;"></span>
            <span style="width:5px;height:5px;background:#2563EB;position:absolute;bottom:-3px;left:-3px;"></span>
            <span style="width:5px;height:5px;background:#2563EB;position:absolute;bottom:-3px;right:-3px;"></span>
            <div style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#2563EB,#6366F1);"></div>
          </div>
        </div>
        <div class="dpf-sidebar" style="width:26%;border-right:none;border-left:1px solid #E2E8F0;">
          <div class="dpf-sub" style="font-weight:700;">DESIGN</div>
          <div class="dpf-between"><span>W</span><span class="dpf-mono">320</span></div>
          <div class="dpf-between"><span>H</span><span class="dpf-mono">180</span></div>
          <div class="dpf-between"><span>Fill</span><span style="width:10px;height:10px;background:#2563EB;border-radius:2px;display:inline-block;"></span></div>
        </div>
        `
      ),

    'specimen-dpf-cre-slide-deck-maker': () =>
      win(
        'Deck / Series A Pitch',
        'Slide 2/12',
        '',
        'FILMSTRIP → STAGE → PRESENT',
        '状态流：左侧幻灯片缩略序列 → 主舞台固定画幅排布 → 演讲模式分页播放',
        `
        <div class="dpf-sidebar" style="width:26%;">
          <div class="dpf-card" style="height:26px;font-size:7px;">1. 封面</div>
          <div class="dpf-card" style="height:26px;font-size:7px;border-color:#2563EB;background:#EFF6FF;font-weight:700;">2. 市场规模</div>
          <div class="dpf-card" style="height:26px;font-size:7px;">3. 产品路线</div>
        </div>
        <div class="dpf-main" style="background:#F1F5F9;align-items:center;justify-content:center;">
          <div style="width:92%;aspect-ratio:16/9;background:#FFFFFF;border:1px solid #CBD5E1;border-radius:4px;padding:7px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 2px 6px rgba(15,23,42,.08);">
            <div style="font-weight:800;font-size:9.5px;">核心增长曲线 · 2026</div>
            <div class="dpf-grid3">
              <div class="dpf-card"><div class="dpf-kpi">$4.2M</div><div class="dpf-sub">ARR</div></div>
              <div class="dpf-card"><div class="dpf-kpi">138%</div><div class="dpf-sub">NDR</div></div>
              <div class="dpf-card"><div class="dpf-kpi">4.8x</div><div class="dpf-sub">LTV/CAC</div></div>
            </div>
          </div>
        </div>
        `
      ),

    'specimen-dpf-cre-form-builder': () =>
      win(
        'Form / 用户调研',
        'Logic On',
        'is-teal',
        'SCHEMA BUILDER → LOGIC → COLLECT',
        '状态流：字段库拖入表单画布 → 绑定条件跳转规则 → 发布收集结构化答卷',
        `
        <div class="dpf-sidebar" style="width:28%;">
          <div class="dpf-sub" style="font-weight:700;">FIELDS</div>
          <div class="dpf-chip">T 单行文本</div>
          <div class="dpf-chip">◉ 单选题</div>
          <div class="dpf-chip">★ 评分量表</div>
        </div>
        <div class="dpf-main">
          <div class="dpf-card" style="border-color:#2563EB;">
            <div class="dpf-between"><strong>Q1. 您的团队规模？</strong><span class="dpf-pill is-teal">必填</span></div>
            <div class="dpf-row" style="margin-top:3px;"><span class="dpf-chip">1-10人</span><span class="dpf-chip is-active">10-50人</span><span class="dpf-chip">50+</span></div>
          </div>
          <div class="dpf-card" style="background:#FEF3C7;border-color:#F59E0B;">
            <span class="dpf-mono" style="color:#B45309;">IF Q1 == "50+" → 跳转至 Q4 企业部署</span>
          </div>
        </div>
        `
      ),

    'specimen-dpf-cre-spreadsheet-app': () =>
      win(
        'Model / Unit Economics',
        'fx Live',
        'is-teal',
        'CELL FORMULA → DAG RECALC → GRID',
        '状态流：单元格输入公式 → 依赖图增量重算 → 全表矩阵与汇总即时刷新',
        `
        <div class="dpf-row" style="padding:3px 6px;border-bottom:1px solid #E2E8F0;background:#F8FAFC;">
          <span class="dpf-chip">C4</span>
          <span class="dpf-mono" style="color:#0D9488;font-weight:700;">=SUM(C2:C3)*1.15</span>
        </div>
        <div style="flex:1;padding:4px 6px;overflow:hidden;">
          <table class="dpf-table">
            <thead><tr><th></th><th>A 指标</th><th>B Q1</th><th>C Q2</th></tr></thead>
            <tbody>
              <tr><th>2</th><td>订阅收入</td><td>120,000</td><td>148,000</td></tr>
              <tr><th>3</th><td>增值服务</td><td>32,000</td><td>44,000</td></tr>
              <tr style="background:#EFF6FF;font-weight:700;"><th>4</th><td>含增总计</td><td>174,800</td><td style="border:1.5px solid #2563EB;">220,800</td></tr>
            </tbody>
          </table>
        </div>
        `,
        { bodyCls: 'is-col' }
      ),

    'specimen-dpf-cre-code-ide': () =>
      win(
        'IDE · src/engine.ts',
        'TS 5.6',
        'is-violet',
        'EDIT → LSP/BUILD → TERMINAL',
        '状态流：多文件代码编辑 → LSP 实时类型诊断 → 集成终端编译测试反馈',
        `
        <div class="dpf-sidebar" style="width:26%;">
          <div class="dpf-mono" style="color:#94A3B8;">src/</div>
          <div class="dpf-mono" style="color:#38BDF8;font-weight:700;">↳ engine.ts</div>
          <div class="dpf-mono" style="color:#CBD5E1;">↳ store.ts</div>
          <div class="dpf-mono" style="color:#CBD5E1;">↳ test.spec</div>
        </div>
        <div class="dpf-main" style="padding:0;gap:0;">
          <div style="flex:1;padding:5px 7px;" class="dpf-mono">
            <div><span style="color:#C084FC;">export function</span> <span style="color:#38BDF8;">recalc</span>(n: Node) {</div>
            <div style="padding-left:10px;color:#94A3B8;">// 增量依赖传播</div>
            <div style="padding-left:10px;"><span style="color:#C084FC;">return</span> n.deps.<span style="color:#34D399;">reduce</span>(sum, 0);</div>
            <div>}</div>
          </div>
          <div style="height:34%;border-top:1px solid #334155;background:#020617;padding:4px 7px;" class="dpf-mono">
            <span style="color:#34D399;">✓</span> 14 tests passed (82ms)
          </div>
        </div>
        `,
        { dark: true }
      ),

    /* ==================== 02. SIMULATION (10) ==================== */
    'specimen-dpf-sim-whatif-calculator': () =>
      win(
        'SaaS ROI What-If',
        'Live Model',
        'is-teal',
        'SLIDERS → FORMULA → SENSITIVITY',
        '状态流：拖动参数滑块 → 即时重算财务方程 → 右侧盈亏与敏感度实时更新',
        `
        <div class="dpf-pane" style="background:#F8FAFC;">
          <div class="dpf-between"><span>月活增长率</span><strong class="dpf-mono">14%</strong></div>
          <div class="dpf-slider"><i style="left:62%;"></i></div>
          <div class="dpf-between"><span>客单价 ARPU</span><strong class="dpf-mono">$49</strong></div>
          <div class="dpf-slider"><i style="left:44%;"></i></div>
          <div class="dpf-between"><span>月流失率</span><strong class="dpf-mono">2.1%</strong></div>
          <div class="dpf-slider"><i style="left:24%;"></i></div>
        </div>
        <div class="dpf-pane" style="justify-content:space-between;">
          <div class="dpf-card" style="background:#EFF6FF;border-color:#BFDBFE;">
            <div class="dpf-sub">12 个月预测 ARR</div>
            <div class="dpf-kpi" style="color:#1D4ED8;font-size:13px;">$1,284,000</div>
          </div>
          <div class="dpf-row" style="align-items:flex-end;height:42px;gap:4px;">
            <div style="flex:1;height:26%;background:#93C5FD;border-radius:2px;"></div>
            <div style="flex:1;height:44%;background:#60A5FA;border-radius:2px;"></div>
            <div style="flex:1;height:68%;background:#3B82F6;border-radius:2px;"></div>
            <div style="flex:1;height:96%;background:#1D4ED8;border-radius:2px;"></div>
          </div>
        </div>
        `
      ),

    'specimen-dpf-sim-physics-sandbox': () =>
      win(
        'Orbital Physics Lab',
        '60 FPS',
        'is-violet',
        'ENV PARAMS → TICK LOOP → CANVAS',
        '状态流：设定重力/初速度 → 固定时间步物理积分 → 画布轨迹与碰撞实时演进',
        `
        <div class="dpf-main" style="background:#0F172A;color:#E2E8F0;position:relative;padding:6px;">
          <svg viewBox="0 0 220 110" style="width:100%;height:100%;">
            <path d="M18,92 Q95,10 198,84" fill="none" stroke="#38BDF8" stroke-width="1.8" stroke-dasharray="4,3"/>
            <circle cx="112" cy="48" r="9" fill="#F59E0B"/>
            <line x1="112" y1="48" x2="148" y2="38" stroke="#34D399" stroke-width="1.6"/>
            <line x1="112" y1="48" x2="112" y2="76" stroke="#F43F5E" stroke-width="1.6"/>
            <text x="150" y="40" fill="#34D399" font-size="8">vx</text>
            <text x="116" y="76" fill="#F43F5E" font-size="8">g=9.8</text>
          </svg>
        </div>
        <div class="dpf-sidebar" style="width:30%;background:#1E293B;color:#E2E8F0;border-left:1px solid #334155;border-right:none;">
          <div class="dpf-sub" style="color:#94A3B8;">PARAMS</div>
          <div class="dpf-between"><span>重力 g</span><span class="dpf-mono">9.8</span></div>
          <div class="dpf-between"><span>阻尼</span><span class="dpf-mono">0.05</span></div>
          <span class="dpf-btn" style="margin-top:auto;">▶ 运行</span>
        </div>
        `,
        { dark: true }
      ),

    'specimen-dpf-sim-api-playground': () =>
      win(
        'API Console · /v1/infer',
        '200 OK · 142ms',
        'is-teal',
        'REQUEST → LIVE CALL → JSON INSPECT',
        '状态流：填写请求头与 JSON 载荷 → 发送接口调用 → 校验状态码与响应体',
        `
        <div class="dpf-row" style="padding:4px 6px;border-bottom:1px solid #E2E8F0;background:#F8FAFC;">
          <span class="dpf-pill is-teal">POST</span>
          <span class="dpf-mono" style="flex:1;overflow:hidden;text-overflow:ellipsis;">/api/v1/infer?stream=false</span>
          <span class="dpf-btn">Send</span>
        </div>
        <div style="flex:1;display:flex;min-height:0;">
          <div class="dpf-pane dpf-mono" style="background:#FFFFFF;">
            <div class="dpf-sub">BODY</div>
            <div>{ "model": "pro",</div>
            <div>  "temp": 0.2 }</div>
          </div>
          <div class="dpf-pane dpf-mono" style="background:#0F172A;color:#34D399;">
            <div style="color:#94A3B8;">RESPONSE 200</div>
            <div>{ "ok": true,</div>
            <div>  "tokens": 128 }</div>
          </div>
        </div>
        `,
        { bodyCls: 'is-col' }
      ),

    'specimen-dpf-sim-ab-configurator': () =>
      win(
        'Studio / Product Config',
        '$2,499',
        'is-amber',
        'VARIANT PICK → CONSTRAINT → QUOTE',
        '状态流：选择规格/材质变体 → 实时校验互斥约束 → 视觉预览与报价联动更新',
        `
        <div class="dpf-pane" style="background:#F1F5F9;align-items:center;justify-content:center;">
          <div style="width:62px;height:44px;border-radius:6px;background:linear-gradient(135deg,#1E293B,#475569);border:2px solid #94A3B8;display:flex;align-items:center;justify-content:center;color:#F8FAFC;font-weight:800;">PRO 16"</div>
          <div class="dpf-sub" style="margin-top:4px;">深空灰 · 32GB · 1TB</div>
        </div>
        <div class="dpf-pane">
          <div class="dpf-sub" style="font-weight:700;">内存配置</div>
          <div class="dpf-row"><span class="dpf-chip">16GB</span><span class="dpf-chip is-active">32GB +$400</span></div>
          <div class="dpf-sub" style="font-weight:700;margin-top:3px;">机身配色</div>
          <div class="dpf-row">
            <span style="width:12px;height:12px;border-radius:50%;background:#1E293B;border:2px solid #2563EB;"></span>
            <span style="width:12px;height:12px;border-radius:50%;background:#CBD5E1;"></span>
            <span style="width:12px;height:12px;border-radius:50%;background:#D97706;"></span>
          </div>
          <div class="dpf-between" style="margin-top:auto;"><strong>总价 $2,499</strong><span class="dpf-btn">加入清单</span></div>
        </div>
        `
      ),

    'specimen-dpf-sim-algorithm-visualizer': () =>
      win(
        'AlgoViz · QuickSort',
        'Step 14/28',
        'is-violet',
        'STEP/PLAY → STATE SNAPSHOT → TRACE',
        '状态流：逐帧步进/回退算法状态 → 同步高亮伪代码行 → 可视化比较与交换',
        `
        <div class="dpf-pane" style="justify-content:flex-end;gap:3px;">
          <div class="dpf-row" style="align-items:flex-end;height:72px;gap:4px;">
            <div style="flex:1;height:42%;background:#94A3B8;border-radius:2px;"></div>
            <div style="flex:1;height:82%;background:#2563EB;border-radius:2px;"></div>
            <div style="flex:1;height:56%;background:#F59E0B;border-radius:2px;"></div>
            <div style="flex:1;height:30%;background:#10B981;border-radius:2px;"></div>
            <div style="flex:1;height:94%;background:#2563EB;border-radius:2px;"></div>
            <div style="flex:1;height:66%;background:#94A3B8;border-radius:2px;"></div>
          </div>
          <div class="dpf-between"><span class="dpf-chip">⏮</span><span class="dpf-btn">Step →</span><span class="dpf-mono">pivot=56</span></div>
        </div>
        <div class="dpf-pane dpf-mono" style="background:#0F172A;color:#CBD5E1;">
          <div style="color:#64748B;">1 partition(A, l, r)</div>
          <div style="background:#1E3A8A;color:#FDE047;padding:1px 3px;">2 if A[j] &lt;= pivot:</div>
          <div style="padding-left:8px;">3 swap(A[i], A[j])</div>
        </div>
        `
      ),

    'specimen-dpf-sim-explorable-explanation': () =>
      win(
        'Explorable · 贝叶斯直觉',
        'Interactive Essay',
        'is-amber',
        'INLINE SCRUB → LIVE FIGURE',
        '状态流：行内拖拽蓝色可调数值 → 文章段落与嵌入式图表实时联动重绘',
        `
        <div class="dpf-main" style="gap:5px;">
          <div style="font-size:8.5px;line-height:1.45;">
            当基础发病率为 <span style="background:#DBEAFE;color:#1D4ED8;padding:0 3px;border-bottom:1.5px dashed #2563EB;font-weight:700;">↔ 2.0%</span> 且检测敏感度为 <span style="background:#CCFBF1;color:#0F766E;padding:0 3px;border-bottom:1.5px dashed #0D9488;font-weight:700;">↔ 95%</span> 时，阳性预测值仅为 <strong>28%</strong>：
          </div>
          <div class="dpf-card" style="flex:1;display:flex;align-items:center;gap:8px;">
            <div style="display:grid;grid-template-columns:repeat(6,8px);gap:2px;">
              <i style="width:8px;height:8px;background:#2563EB;border-radius:2px;"></i>
              <i style="width:8px;height:8px;background:#2563EB;border-radius:2px;"></i>
              <i style="width:8px;height:8px;background:#F59E0B;border-radius:2px;"></i>
              <i style="width:8px;height:8px;background:#F59E0B;border-radius:2px;"></i>
              <i style="width:8px;height:8px;background:#F59E0B;border-radius:2px;"></i>
              <i style="width:8px;height:8px;background:#E2E8F0;border-radius:2px;"></i>
              <i style="width:8px;height:8px;background:#E2E8F0;border-radius:2px;"></i>
              <i style="width:8px;height:8px;background:#E2E8F0;border-radius:2px;"></i>
              <i style="width:8px;height:8px;background:#E2E8F0;border-radius:2px;"></i>
              <i style="width:8px;height:8px;background:#E2E8F0;border-radius:2px;"></i>
              <i style="width:8px;height:8px;background:#E2E8F0;border-radius:2px;"></i>
              <i style="width:8px;height:8px;background:#E2E8F0;border-radius:2px;"></i>
            </div>
            <div class="dpf-sub">蓝=真阳性 · 黄=假阳性<br/>拖动正文数值即时重绘</div>
          </div>
        </div>
        `
      ),

    'specimen-dpf-sim-interactive-tutorial': () =>
      win(
        'Learn SQL · Lesson 3/8',
        'Pass 2/3',
        'is-teal',
        'TASK → LIVE RUN → ASSERTION',
        '状态流：阅读分步任务提示 → 右侧沙箱实操运行 → 自动断言校验解锁下一关',
        `
        <div class="dpf-pane" style="background:#F8FAFC;">
          <div style="font-weight:800;">第 3 关：按部门分组聚合</div>
          <div class="dpf-sub">写出 GROUP BY 查询各部门平均薪资。</div>
          <div class="dpf-card" style="background:#DCFCE7;border-color:#86EFAC;color:#166534;">✓ 语法正确 · 结果集匹配</div>
        </div>
        <div class="dpf-pane" style="background:#0F172A;color:#E2E8F0;">
          <div class="dpf-mono" style="color:#38BDF8;">SELECT dept, AVG(pay)</div>
          <div class="dpf-mono">FROM staff GROUP BY dept;</div>
          <div class="dpf-between" style="margin-top:auto;">
            <span class="dpf-sub" style="color:#34D399;">3 rows returned</span>
            <span class="dpf-btn is-teal">下一关 →</span>
          </div>
        </div>
        `
      ),

    'specimen-dpf-sim-spaced-flashcard': () =>
      win(
        'FSRS Deck · Cognitive Bias',
        'Due 12',
        'is-violet',
        'RECALL → FLIP → FSRS SCHEDULE',
        '状态流：主动回忆正面线索 → 翻转核对答案 → 自评难易度驱动遗忘曲线排期',
        `
        <div class="dpf-main" style="align-items:center;justify-content:space-between;background:#F8FAFC;">
          <div class="dpf-bar"><div class="dpf-bar-fill" style="width:65%;background:#6366F1;"></div></div>
          <div class="dpf-card" style="width:92%;text-align:center;padding:8px;background:#FFFFFF;box-shadow:0 2px 6px rgba(15,23,42,.06);">
            <div class="dpf-sub">FRONT → BACK</div>
            <div style="font-weight:800;font-size:10px;margin:2px 0;">幸存者偏差 (Survivorship Bias)</div>
            <div class="dpf-sub">只观察通过筛选的样本而忽略沉默淘汰者</div>
          </div>
          <div class="dpf-grid3" style="width:100%;">
            <span class="dpf-btn is-rose">重来 10m</span>
            <span class="dpf-btn">良好 4d</span>
            <span class="dpf-btn is-teal">简单 11d</span>
          </div>
        </div>
        `
      ),

    'specimen-dpf-sim-branching-scenario': () =>
      win(
        'Crisis Sim · PR Incident',
        'Trust 72',
        'is-amber',
        'CHOICE → STATE DELTA → BRANCH',
        '状态流：阅读情境事件 → 做出分支决策 → 实时结算多维属性并进入后续节点',
        `
        <div class="dpf-main" style="justify-content:space-between;">
          <div class="dpf-between">
            <span class="dpf-chip">信任度 72</span>
            <span class="dpf-chip">预算 $80k</span>
            <span class="dpf-chip">第 2 幕</span>
          </div>
          <div class="dpf-card" style="background:#FFFBEB;border-color:#FDE68A;">
            <strong>突发：核心 API 延迟飙升至 4s</strong>
            <div class="dpf-sub">大客户群开始投诉，你如何回应？</div>
          </div>
          <div class="dpf-grid2">
            <span class="dpf-card" style="border-color:#2563EB;font-weight:700;">A. 公开状态页致歉</span>
            <span class="dpf-card">B. 先静默回滚版本</span>
          </div>
        </div>
        `
      ),

    'specimen-dpf-sim-diagnostic-quiz': () =>
      win(
        'Readiness Assessment',
        'Q4 / 5',
        '',
        'ANSWERS → SCORING → PROFILE',
        '状态流：分步采集诊断题项 → 多维权重评分计算 → 生成个性化处方报告',
        `
        <div class="dpf-pane">
          <div class="dpf-bar"><div class="dpf-bar-fill" style="width:80%;"></div></div>
          <div style="font-weight:800;margin-top:3px;">当前数据管道自动化程度？</div>
          <div class="dpf-card" style="border-color:#2563EB;background:#EFF6FF;">● 定时任务 + 部分告警</div>
          <div class="dpf-card">○ 全链路实时血缘监控</div>
        </div>
        <div class="dpf-pane" style="background:#F8FAFC;justify-content:center;">
          <div class="dpf-sub" style="font-weight:700;">实时成熟度画像</div>
          <div class="dpf-between"><span>治理</span><span class="dpf-mono">78</span></div>
          <div class="dpf-bar"><div class="dpf-bar-fill" style="width:78%;background:#0D9488;"></div></div>
          <div class="dpf-between"><span>自动化</span><span class="dpf-mono">54</span></div>
          <div class="dpf-bar"><div class="dpf-bar-fill" style="width:54%;background:#F59E0B;"></div></div>
        </div>
        `
      ),

    /* ==================== 03. ANALYTICS (10) ==================== */
    'specimen-dpf-ana-exec-dashboard': () =>
      win(
        'Executive KPI · Q4',
        'YoY +24%',
        'is-teal',
        'METRICS → ROLLUP → DECISION',
        '状态流：全局时间周期筛选 → 顶层北极星指标卡聚合 → 下钻趋势与区域拆解',
        `
        <div class="dpf-main">
          <div class="dpf-grid3">
            <div class="dpf-card"><div class="dpf-sub">GMV</div><div class="dpf-kpi">$8.4M</div><div style="color:#0D9488;font-size:7px;">▲ 18.2%</div></div>
            <div class="dpf-card"><div class="dpf-sub">毛利率</div><div class="dpf-kpi">68.5%</div><div style="color:#0D9488;font-size:7px;">▲ 2.1pp</div></div>
            <div class="dpf-card"><div class="dpf-sub">获客成本</div><div class="dpf-kpi">$142</div><div style="color:#E11D48;font-size:7px;">▼ 4.3%</div></div>
          </div>
          <div class="dpf-card" style="flex:1;display:flex;align-items:flex-end;gap:5px;padding-top:8px;">
            <div style="flex:1;height:38%;background:#BFDBFE;border-radius:2px;"></div>
            <div style="flex:1;height:52%;background:#93C5FD;border-radius:2px;"></div>
            <div style="flex:1;height:64%;background:#60A5FA;border-radius:2px;"></div>
            <div style="flex:1;height:78%;background:#3B82F6;border-radius:2px;"></div>
            <div style="flex:1;height:95%;background:#1D4ED8;border-radius:2px;"></div>
          </div>
        </div>
        `
      ),

    'specimen-dpf-ana-realtime-ops': () =>
      win(
        'NOC · Cluster US-East',
        '● LIVE',
        'is-rose',
        'STREAM → THRESHOLD → ALERT',
        '状态流：毫秒级遥测流推送 → 阈值异常检测闪烁 → 值班人员一键确认/熔断',
        `
        <div class="dpf-main">
          <div class="dpf-grid3">
            <div class="dpf-card"><div class="dpf-sub" style="color:#94A3B8;">QPS</div><div class="dpf-kpi" style="color:#38BDF8;">42.8k</div></div>
            <div class="dpf-card"><div class="dpf-sub" style="color:#94A3B8;">P99</div><div class="dpf-kpi" style="color:#FBBF24;">218ms</div></div>
            <div class="dpf-card" style="border-color:#F43F5E;"><div class="dpf-sub" style="color:#FDA4AF;">ERR</div><div class="dpf-kpi" style="color:#FB7185;">1.42%</div></div>
          </div>
          <div class="dpf-card" style="flex:1;display:flex;flex-direction:column;gap:3px;">
            <div class="dpf-between dpf-mono"><span style="color:#FB7185;">● [P1] auth-pod OOMKill</span><span style="color:#94A3B8;">2s ago</span></div>
            <div class="dpf-between dpf-mono"><span style="color:#FBBF24;">▲ [P2] redis latency &gt; 80ms</span><span style="color:#94A3B8;">19s ago</span></div>
            <div class="dpf-between dpf-mono"><span style="color:#34D399;">✓ [OK] worker-04 recovered</span><span style="color:#94A3B8;">1m ago</span></div>
          </div>
        </div>
        `,
        { dark: true }
      ),

    'specimen-dpf-ana-bi-explorer': () =>
      win(
        'BI Ad-hoc Explorer',
        'SQL Gen',
        'is-violet',
        'DRAG FIELDS → QUERY → PIVOT',
        '状态流：拖拽维度与度量胶囊 → 自动编译聚合 SQL → 动态切换透视表或图表',
        `
        <div class="dpf-sidebar" style="width:26%;">
          <div class="dpf-sub" style="font-weight:700;">SCHEMA</div>
          <div class="dpf-chip">◇ 渠道</div>
          <div class="dpf-chip">◇ 地区</div>
          <div class="dpf-chip is-active"># 订单额</div>
        </div>
        <div class="dpf-main">
          <div class="dpf-row"><span class="dpf-sub">行:</span><span class="dpf-chip is-active">渠道 ×</span><span class="dpf-sub">值:</span><span class="dpf-chip" style="background:#CCFBF1;">SUM(订单额)</span></div>
          <div class="dpf-card" style="flex:1;display:flex;flex-direction:column;gap:4px;justify-content:center;">
            <div class="dpf-row"><span style="width:28px;">自然</span><div class="dpf-bar"><div class="dpf-bar-fill" style="width:82%;"></div></div></div>
            <div class="dpf-row"><span style="width:28px;">投放</span><div class="dpf-bar"><div class="dpf-bar-fill" style="width:58%;background:#0D9488;"></div></div></div>
            <div class="dpf-row"><span style="width:28px;">推荐</span><div class="dpf-bar"><div class="dpf-bar-fill" style="width:36%;background:#6366F1;"></div></div></div>
          </div>
        </div>
        `
      ),

    'specimen-dpf-ana-notebook-lab': () =>
      win(
        'Notebook · churn.ipynb',
        'Kernel Idle',
        'is-amber',
        'CELL EXEC → KERNEL → OUTPUT',
        '状态流：混合文档与代码单元 → 持久化内核按序执行 → 单元下方内联图表输出',
        `
        <div class="dpf-main" style="background:#F8FAFC;gap:4px;">
          <div class="dpf-card" style="border-left:3px solid #2563EB;">
            <div class="dpf-between"><span class="dpf-mono" style="color:#64748B;">In [4]:</span><span class="dpf-pill is-teal">▶ 0.4s</span></div>
            <div class="dpf-mono">df.groupby('plan')['ret'].mean().plot()</div>
          </div>
          <div class="dpf-card" style="flex:1;border-left:3px solid #10B981;background:#FFFFFF;display:flex;align-items:center;justify-content:space-between;">
            <div class="dpf-mono" style="font-size:7.5px;">Out [4]:<br/>Pro  0.91<br/>Team 0.96</div>
            <svg viewBox="0 0 90 36" style="width:54%;height:34px;">
              <polyline points="4,30 28,22 54,15 84,6" fill="none" stroke="#2563EB" stroke-width="2"/>
              <circle cx="84" cy="6" r="2.5" fill="#2563EB"/>
            </svg>
          </div>
        </div>
        `
      ),

    'specimen-dpf-ana-log-trace-viewer': () =>
      win(
        'Trace #9f2a · 312ms',
        '18 Spans',
        'is-rose',
        'FILTER → WATERFALL → SPAN',
        '状态流：按 TraceID 检索链路 → 瀑布甘特展开子跨度耗时 → 点击定位慢查询栈',
        `
        <div class="dpf-main" style="gap:4px;">
          <div class="dpf-row dpf-mono"><span style="width:46px;color:#38BDF8;">gateway</span><div style="flex:1;height:10px;background:#1E293B;"><div style="width:96%;height:100%;background:#38BDF8;"></div></div></div>
          <div class="dpf-row dpf-mono"><span style="width:46px;color:#34D399;">auth.rpc</span><div style="flex:1;height:10px;background:#1E293B;"><div style="margin-left:6%;width:20%;height:100%;background:#34D399;"></div></div></div>
          <div class="dpf-row dpf-mono"><span style="width:46px;color:#FB7185;">pg.query</span><div style="flex:1;height:10px;background:#1E293B;"><div style="margin-left:28%;width:58%;height:100%;background:#F43F5E;"></div></div></div>
          <div class="dpf-row dpf-mono"><span style="width:46px;color:#FBBF24;">render</span><div style="flex:1;height:10px;background:#1E293B;"><div style="margin-left:86%;width:10%;height:100%;background:#FBBF24;"></div></div></div>
          <div class="dpf-card dpf-mono" style="font-size:7px;color:#FDA4AF;">SLOW SPAN: SELECT * FROM events (184ms)</div>
        </div>
        `,
        { dark: true }
      ),

    'specimen-dpf-ana-faceted-directory': () =>
      win(
        'Catalog · 128 Tools',
        'Faceted',
        '',
        'MULTI-FACET → FILTER → CARDS',
        '状态流：左侧多维切面叠加筛选 → 实时计算命中计数 → 右侧结构化卡片列表刷新',
        `
        <div class="dpf-sidebar" style="width:30%;">
          <div class="dpf-sub" style="font-weight:700;">切面筛选</div>
          <div>☑ 开源免费 (42)</div>
          <div>☑ 本地优先 (19)</div>
          <div class="dpf-sub">☐ 企业部署 (31)</div>
        </div>
        <div class="dpf-main">
          <div class="dpf-row"><span class="dpf-chip is-active">开源 ×</span><span class="dpf-chip is-active">本地 ×</span></div>
          <div class="dpf-grid2" style="flex:1;">
            <div class="dpf-card"><strong>Obsidian</strong><div class="dpf-sub">本地知识图谱</div></div>
            <div class="dpf-card"><strong>Logseq</strong><div class="dpf-sub">大纲双链笔记</div></div>
            <div class="dpf-card"><strong>DuckDB</strong><div class="dpf-sub">嵌入式分析库</div></div>
            <div class="dpf-card"><strong>SQLite</strong><div class="dpf-sub">零配置引擎</div></div>
          </div>
        </div>
        `
      ),

    'specimen-dpf-ana-comparison-matrix': () =>
      win(
        'Compare · 3 Cloud DBs',
        'Diff Only',
        'is-amber',
        'CANDIDATES → DIFF HIGHLIGHT',
        '状态流：锁定多候选对象列 → 纵向对齐评估维度 → 高亮差异项辅助拍板决策',
        `
        <div class="dpf-main">
          <table class="dpf-table">
            <thead><tr><th>维度</th><th>Plan A</th><th>Plan B</th><th>Plan C</th></tr></thead>
            <tbody>
              <tr><td>延迟</td><td>12ms</td><td style="background:#FEF3C7;font-weight:700;">3ms ★</td><td>24ms</td></tr>
              <tr><td>离线同步</td><td>✓</td><td>✓</td><td style="background:#FFE4E6;">✗</td></tr>
              <tr><td>月费</td><td style="background:#DCFCE7;font-weight:700;">$29</td><td>$99</td><td>$49</td></tr>
              <tr><td>SLA</td><td>99.9%</td><td style="background:#FEF3C7;font-weight:700;">99.99%</td><td>99.5%</td></tr>
            </tbody>
          </table>
        </div>
        `
      ),

    'specimen-dpf-ana-map-explorer': () =>
      win(
        'Map / 附近共享办公',
        '14 Pins',
        'is-teal',
        'VIEWPORT BOUNDS → PINS ↔ LIST',
        '状态流：缩放拖拽地图视口 → 按经纬度边界查询点位 → 列表悬停与图钉双向联动',
        `
        <div class="dpf-sidebar" style="width:38%;">
          <div class="dpf-card" style="border-color:#2563EB;background:#EFF6FF;"><strong>WeWork 静安</strong><div class="dpf-sub">¥120/天 · ★4.9</div></div>
          <div class="dpf-card"><strong>裸心社 淮海</strong><div class="dpf-sub">¥98/天 · ★4.7</div></div>
          <div class="dpf-card"><strong>方糖小镇</strong><div class="dpf-sub">¥85/天 · ★4.6</div></div>
        </div>
        <div class="dpf-main" style="background:#E0F2FE;position:relative;">
          <svg viewBox="0 0 160 110" style="position:absolute;inset:0;width:100%;height:100%;">
            <path d="M0,75 Q60,55 160,82" fill="none" stroke="#93C5FD" stroke-width="6"/>
            <path d="M40,0 L55,110 M110,0 L95,110" stroke="#FFFFFF" stroke-width="2.5"/>
          </svg>
          <span class="dpf-pill" style="position:absolute;top:24px;left:28%;background:#2563EB;color:#FFF;">¥120</span>
          <span class="dpf-pill" style="position:absolute;top:54px;left:58%;background:#FFFFFF;color:#0F172A;border:1px solid #94A3B8;">¥98</span>
          <span class="dpf-pill" style="position:absolute;bottom:16px;left:22%;background:#FFFFFF;color:#0F172A;border:1px solid #94A3B8;">¥85</span>
        </div>
        `
      ),

    'specimen-dpf-ana-semantic-search': () =>
      win(
        'Knowledge Search · RAG',
        'Hybrid',
        'is-violet',
        'QUERY → VECTOR+BM25 → CITATIONS',
        '状态流：自然语言提问 → 向量+关键词混合召回片段 → 合成直答并锚定原文出处',
        `
        <div class="dpf-main">
          <div class="dpf-card dpf-between" style="border-color:#6366F1;">
            <span>🔎 报销差旅标准上限是多少？</span><span class="dpf-pill is-violet">Top-3</span>
          </div>
          <div class="dpf-card" style="background:#EEF2FF;border-color:#C7D2FE;">
            一线城市住宿上限 <strong>¥800/晚</strong> <span class="dpf-pill is-violet">[1]</span>，机票需提前 3 天预订经济舱 <span class="dpf-pill is-violet">[2]</span>。
          </div>
          <div class="dpf-row">
            <span class="dpf-chip">[1] 2026 财务制度.pdf · p.14</span>
            <span class="dpf-chip">[2] 差旅 FAQ</span>
          </div>
        </div>
        `
      ),

    'specimen-dpf-ana-benchmark-leaderboard': () =>
      win(
        'LLM Arena Leaderboard',
        'Sorted ↓',
        'is-amber',
        'METRICS → WEIGHTED RANK → BOARD',
        '状态流：选择评测子集与排序指标 → 动态重排榜单名次 → 条形分数直观暴露梯队差',
        `
        <div class="dpf-main" style="gap:4px;">
          <div class="dpf-between dpf-sub" style="font-weight:700;"><span># 模型</span><span>Elo / 胜率</span></div>
          <div class="dpf-between"><span style="font-weight:700;">🥇 Model-Alpha</span><div style="width:48%;" class="dpf-bar"><div class="dpf-bar-fill" style="width:94%;background:#2563EB;"></div></div><span class="dpf-mono">1342</span></div>
          <div class="dpf-between"><span style="font-weight:700;">🥈 Model-Beta</span><div style="width:48%;" class="dpf-bar"><div class="dpf-bar-fill" style="width:88%;background:#0D9488;"></div></div><span class="dpf-mono">1318</span></div>
          <div class="dpf-between"><span>🥉 Model-Gamma</span><div style="width:48%;" class="dpf-bar"><div class="dpf-bar-fill" style="width:81%;background:#6366F1;"></div></div><span class="dpf-mono">1289</span></div>
          <div class="dpf-between"><span>4. Model-Delta</span><div style="width:48%;" class="dpf-bar"><div class="dpf-bar-fill" style="width:72%;background:#94A3B8;"></div></div><span class="dpf-mono">1245</span></div>
        </div>
        `
      ),

    /* ==================== 04. WORKFLOW (10) ==================== */
    'specimen-dpf-wfl-project-tracker': () =>
      win(
        'Sprint 18 · Issue Board',
        'WIP 4',
        '',
        'ISSUE → STATUS MOVE → SPRINT',
        '状态流：任务卡片跨列流转状态 → 绑定负责人与优先级 → 自动统计燃尽进度',
        `
        <div class="dpf-main">
          <div class="dpf-grid3" style="flex:1;">
            <div class="dpf-card" style="background:#F8FAFC;">
              <div class="dpf-sub" style="font-weight:700;">待办 (2)</div>
              <div class="dpf-card" style="margin-top:3px;background:#FFF;">ENG-142 缓存</div>
            </div>
            <div class="dpf-card" style="background:#EFF6FF;border-color:#BFDBFE;">
              <div class="dpf-sub" style="font-weight:700;color:#1D4ED8;">进行中 (2)</div>
              <div class="dpf-card" style="margin-top:3px;background:#FFF;border-left:2px solid #2563EB;">ENG-138 权限</div>
              <div class="dpf-card" style="margin-top:3px;background:#FFF;">ENG-139 导出</div>
            </div>
            <div class="dpf-card" style="background:#F0FDF4;border-color:#BBF7D0;">
              <div class="dpf-sub" style="font-weight:700;color:#15803D;">已完成 (5)</div>
              <div class="dpf-card" style="margin-top:3px;background:#FFF;">✓ ENG-131</div>
            </div>
          </div>
        </div>
        `
      ),

    'specimen-dpf-wfl-crm-pipeline': () =>
      win(
        'Sales Pipeline · Q4',
        '$480k Weighted',
        'is-teal',
        'LEAD → STAGE PROB → FORECAST',
        '状态流：商机跨漏斗阶段推进 → 乘以阶段赢单率 → 自动汇总加权营收预测',
        `
        <div class="dpf-main">
          <div class="dpf-grid3" style="flex:1;">
            <div class="dpf-card">
              <div class="dpf-between"><strong>线索</strong><span class="dpf-sub">20%</span></div>
              <div class="dpf-card" style="margin-top:3px;background:#FFF;">Acme · $60k</div>
            </div>
            <div class="dpf-card" style="border-color:#0D9488;background:#F0FDFA;">
              <div class="dpf-between"><strong>方案</strong><span class="dpf-sub">60%</span></div>
              <div class="dpf-card" style="margin-top:3px;background:#FFF;">Nova · $180k</div>
              <div class="dpf-card" style="margin-top:3px;background:#FFF;">Kite · $95k</div>
            </div>
            <div class="dpf-card" style="background:#FEF3C7;">
              <div class="dpf-between"><strong>签约</strong><span class="dpf-sub">90%</span></div>
              <div class="dpf-card" style="margin-top:3px;background:#FFF;">Volt · $220k</div>
            </div>
          </div>
        </div>
        `
      ),

    'specimen-dpf-wfl-calendar-scheduler': () =>
      win(
        'Book · 30min Intro',
        'UTC+8',
        'is-violet',
        'AVAILABILITY → SLOT LOCK → INVITE',
        '状态流：读取日历空闲规则 → 换算受邀人时区 → 锁定档期并下发会议邀请',
        `
        <div class="dpf-pane">
          <div style="font-weight:700;margin-bottom:2px;">12 月 2026</div>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:2px;text-align:center;font-size:7.5px;">
            <span class="dpf-chip">14</span><span class="dpf-chip">15</span><span class="dpf-chip is-active">16</span><span class="dpf-chip">17</span><span class="dpf-chip">18</span>
            <span class="dpf-chip">21</span><span class="dpf-chip">22</span><span class="dpf-chip">23</span><span class="dpf-chip">24</span><span class="dpf-chip">25</span>
          </div>
        </div>
        <div class="dpf-pane" style="background:#F8FAFC;">
          <div class="dpf-sub" style="font-weight:700;">周三可选时段</div>
          <span class="dpf-chip">10:00 - 10:30</span>
          <span class="dpf-chip is-active">14:30 - 15:00 ✓</span>
          <span class="dpf-chip">16:00 - 16:30</span>
        </div>
        `
      ),

    'specimen-dpf-wfl-inbox-triage': () =>
      win(
        'Inbox · Zero Queue',
        'E Archive · H Snooze',
        'is-amber',
        'QUEUE ITEM → KEYBOARD TRIAGE → ZERO',
        '状态流：聚焦当前待办消息 → 单键归档/延后/委派 → 队列自动推进至清空',
        `
        <div class="dpf-sidebar" style="width:42%;">
          <div class="dpf-card" style="border-color:#2563EB;background:#EFF6FF;"><strong>法务合同终审</strong><div class="dpf-sub">刚刚 · 需批复</div></div>
          <div class="dpf-card"><strong>设计稿评审</strong><div class="dpf-sub">12m 前</div></div>
          <div class="dpf-card"><strong>周报汇总</strong><div class="dpf-sub">1h 前</div></div>
        </div>
        <div class="dpf-main" style="justify-content:space-between;">
          <div>
            <strong>法务合同终审</strong>
            <div class="dpf-sub" style="margin-top:2px;">条款 4.2 已按意见修订，请确认签署。</div>
          </div>
          <div class="dpf-row">
            <span class="dpf-btn">R 回复</span>
            <span class="dpf-btn is-teal">E 归档</span>
            <span class="dpf-btn is-ghost">H 延后</span>
          </div>
        </div>
        `
      ),

    'specimen-dpf-wfl-habit-tracker': () =>
      win(
        'Daily Habits · 18d Streak',
        '🔥 18 天',
        'is-teal',
        'CHECK-IN → STREAK → HEATMAP',
        '状态流：每日轻量打卡勾消 → 累加连续天数激励 → 沉淀年度热力回溯矩阵',
        `
        <div class="dpf-main" style="justify-content:space-between;">
          <div class="dpf-between"><span class="dpf-chip is-active">✓ 晨跑 5km</span><span class="dpf-chip is-active">✓ 阅读 30m</span><span class="dpf-chip">○ 冥想</span></div>
          <div class="dpf-card" style="display:grid;grid-template-columns:repeat(14,1fr);gap:2px;padding:6px;">
            ${[3,2,3,1,3,3,2,0,3,3,2,3,3,3,2,3,3,3,1,3,3,2,3,3,3,2,3,3]
              .map((v) => {
                const c = ['#E2E8F0', '#99F6E4', '#2DD4BF', '#0D9488'][v];
                return `<span style="height:10px;border-radius:2px;background:${c};"></span>`;
              })
              .join('')}
          </div>
          <div class="dpf-between dpf-sub"><span>本月完成率 89%</span><span>最长连续 24 天</span></div>
        </div>
        `
      ),

    'specimen-dpf-wfl-converter-utility': () =>
      win(
        'SVG → PNG / WebP',
        'Local 0ms',
        'is-teal',
        'DROP INPUT → TRANSFORM → DOWNLOAD',
        '状态流：拖入源资产零登录解析 → 浏览器本地即时转码 → 单击下载即用即走',
        `
        <div class="dpf-main" style="justify-content:space-between;">
          <div style="border:1.5px dashed #2563EB;background:#EFF6FF;border-radius:5px;padding:10px;text-align:center;">
            <strong style="color:#1D4ED8;">拖入 SVG / JSON / PDF 文件</strong>
            <div class="dpf-sub">纯浏览器本地处理 · 零上传</div>
          </div>
          <div class="dpf-between">
            <span class="dpf-mono">logo.svg (14KB) → 2x PNG</span>
            <span class="dpf-btn is-teal">↓ 下载结果</span>
          </div>
        </div>
        `
      ),

    'specimen-dpf-wfl-diff-reviewer': () =>
      win(
        'PR #204 · Diff Review',
        '+12 −4',
        'is-teal',
        'DIFF HUNK → INLINE COMMENT → APPROVE',
        '状态流：红绿并排对照代码变更 → 行级锚定评审批注 → 通过检查门禁后合并',
        `
        <div class="dpf-main dpf-mono" style="gap:2px;">
          <div style="background:#FFE4E6;color:#9F1239;padding:2px 5px;">- const timeout = 3000;</div>
          <div style="background:#DCFCE7;color:#166534;padding:2px 5px;">+ const timeout = 10000;</div>
          <div style="background:#DCFCE7;color:#166534;padding:2px 5px;">+ const retries = 3;</div>
          <div class="dpf-card" style="margin-top:3px;border-color:#2563EB;">
            <strong>@lin：</strong>建议加指数退避。 <span class="dpf-pill is-teal">Resolved</span>
          </div>
          <div class="dpf-between" style="margin-top:auto;"><span class="dpf-sub">2/2 checks passed</span><span class="dpf-btn is-teal">Approve & Merge</span></div>
        </div>
        `
      ),

    'specimen-dpf-wfl-automation-rules': () =>
      win(
        'Rule / 新订单同步',
        'Active',
        'is-violet',
        'TRIGGER → CONDITION → ACTION',
        '状态流：监听外部事件触发器 → 评估条件分支过滤 → 自动执行下游动作链',
        `
        <div class="dpf-main" style="align-items:center;justify-content:center;gap:4px;">
          <div class="dpf-card dpf-between" style="width:92%;border-left:3px solid #6366F1;"><span>⚡ <strong>WHEN</strong> Stripe 支付成功</span><span class="dpf-sub">Trigger</span></div>
          <div class="dpf-sub">↓</div>
          <div class="dpf-card dpf-between" style="width:92%;border-left:3px solid #F59E0B;"><span>⑂ <strong>IF</strong> 金额 &gt; $500</span><span class="dpf-sub">Filter</span></div>
          <div class="dpf-sub">↓</div>
          <div class="dpf-card dpf-between" style="width:92%;border-left:3px solid #0D9488;"><span>✓ <strong>THEN</strong> 创建 VIP 工单并通知</span><span class="dpf-sub">Action</span></div>
        </div>
        `
      ),

    'specimen-dpf-wfl-checklist-runner': () =>
      win(
        'SOP · 生产发布核查单',
        '3/4 Done',
        'is-amber',
        'STEP GATE → VERIFY → AUDIT LOG',
        '状态流：按序逐项核对关键检查点 → 强制签核防遗漏 → 生成可审计执行记录',
        `
        <div class="dpf-main">
          <div class="dpf-bar"><div class="dpf-bar-fill" style="width:75%;background:#0D9488;"></div></div>
          <div class="dpf-card" style="background:#F0FDF4;border-color:#BBF7D0;">☑ 1. 数据库迁移脚本已备份</div>
          <div class="dpf-card" style="background:#F0FDF4;border-color:#BBF7D0;">☑ 2. 灰度流量 5% 零报错</div>
          <div class="dpf-card" style="border-color:#2563EB;background:#EFF6FF;"><strong>▶ 3. 切换全量流量并监控 10m</strong></div>
        </div>
        `
      ),

    'specimen-dpf-wfl-bookmark-vault': () =>
      win(
        'Vault · 稍后读与剪藏',
        '412 Clips',
        '',
        'CLIP → TAG/HIGHLIGHT → RECALL',
        '状态流：一键网页正文剪藏 → 高亮批注与标签归档 → 全文离线检索复用',
        `
        <div class="dpf-sidebar" style="width:28%;">
          <div class="dpf-chip is-active"># 全部 (412)</div>
          <div class="dpf-chip"># AI 架构</div>
          <div class="dpf-chip"># 设计系统</div>
        </div>
        <div class="dpf-main">
          <div class="dpf-card">
            <strong>Local-First Software</strong>
            <div class="dpf-sub" style="background:#FEF3C7;color:#92400E;padding:1px 3px;margin-top:2px;">“数据所有权应回归用户本地设备...”</div>
          </div>
          <div class="dpf-card">
            <strong>Swiss Grid Systems</strong>
            <div class="dpf-sub">3 条高亮 · 5 分钟阅读</div>
          </div>
        </div>
        `
      ),

    /* ==================== 05. AI-AGENT (10) ==================== */
    'specimen-dpf-ai-chat-artifact': () =>
      win(
        'AI Studio · Chat + Artifact',
        'v3 Live',
        'is-violet',
        'PROMPT → STREAM → LIVE ARTIFACT',
        '状态流：左侧自然语言多轮迭代 → 右侧独立沙箱渲染可运行产物并保留版本',
        `
        <div class="dpf-pane" style="background:#F8FAFC;">
          <div class="dpf-bubble is-user">生成复利计算器</div>
          <div class="dpf-bubble is-ai">已生成可交互组件 v3，已加入通胀率滑块。</div>
        </div>
        <div class="dpf-pane">
          <div class="dpf-between"><span class="dpf-chip is-active">预览</span><span class="dpf-chip">代码</span><span class="dpf-sub">v3</span></div>
          <div class="dpf-card" style="flex:1;background:#EFF6FF;border-color:#BFDBFE;">
            <div class="dpf-sub">10 年复利终值</div>
            <div class="dpf-kpi" style="color:#1D4ED8;">¥259,374</div>
            <div class="dpf-slider"><i style="left:65%;"></i></div>
          </div>
        </div>
        `
      ),

    'specimen-dpf-ai-inline-copilot': () =>
      win(
        'Doc · Inline Copilot',
        '⌘K Edit',
        'is-violet',
        'SELECTION → CMD+K → INLINE DIFF',
        '状态流：在原文档选区唤起行内指令 → 生成灰字补全或局部 Diff → 一键采纳/拒绝',
        `
        <div class="dpf-main">
          <div>本季度研发重点聚焦于离线同步引擎重构，</div>
          <div style="color:#94A3B8;font-style:italic;">将首屏加载延迟从 1.8s 压降至 320ms 以内。 [Tab 采纳]</div>
          <div class="dpf-card" style="margin-top:auto;border-color:#6366F1;background:#EEF2FF;">
            <div class="dpf-between"><strong style="color:#4338CA;">✦ ⌘K：改写为高管摘要口吻</strong><span class="dpf-btn" style="background:#6366F1;">Accept</span></div>
          </div>
        </div>
        `
      ),

    'specimen-dpf-ai-voice-multimodal': () =>
      win(
        'Live Voice & Vision',
        '● Listening',
        'is-rose',
        'AUDIO/CAM → REALTIME LLM → VOICE',
        '状态流：全双工语音与摄像头画面流式输入 → 低延迟打断响应 → 实时字幕沉淀',
        `
        <div class="dpf-main" style="align-items:center;justify-content:space-between;background:#0F172A;color:#F8FAFC;">
          <div class="dpf-sub" style="color:#94A3B8;">双向实时语音 · 支持随时打断</div>
          <div class="dpf-row" style="height:40px;gap:4px;">
            ${[14,28,40,22,36,44,26,38,18,30]
              .map((h) => `<span style="width:4px;height:${h}px;border-radius:99px;background:linear-gradient(180deg,#38BDF8,#818CF8);"></span>`)
              .join('')}
          </div>
          <div class="dpf-card" style="width:94%;text-align:center;color:#E2E8F0;">“我看到你屏幕上的报错是 CORS 预检失败...”</div>
        </div>
        `,
        { dark: true }
      ),

    'specimen-dpf-ai-generative-ui': () =>
      win(
        'GenUI · Dynamic Canvas',
        'UI Spec',
        'is-teal',
        'INTENT → COMPONENT TREE → ACTION',
        '状态流：解析用户意图 → 模型直接返回结构化组件树 → 动态拼装可操作交互卡片',
        `
        <div class="dpf-main">
          <div class="dpf-bubble is-user" style="align-self:flex-start;">帮我挑周五去东京的早班直飞</div>
          <div class="dpf-card" style="border-color:#0D9488;background:#F0FDFA;">
            <div class="dpf-between"><strong>NH920 · 08:35 → 12:30</strong><span class="dpf-kpi" style="color:#0F766E;">¥2,380</span></div>
            <div class="dpf-between" style="margin-top:4px;"><span class="dpf-sub">羽田直飞 · 含行李</span><span class="dpf-btn is-teal">锁定航班</span></div>
          </div>
        </div>
        `
      ),

    'specimen-dpf-ai-source-notebook': () =>
      win(
        'Source Notebook · 4 PDFs',
        'Grounded',
        'is-teal',
        'SOURCES → GROUNDED QA → BRIEF',
        '状态流：导入限定资料库 → 回答严格锚定句级引用标号 → 一键生成大纲/播客',
        `
        <div class="dpf-sidebar" style="width:32%;">
          <div class="dpf-sub" style="font-weight:700;">SOURCES (3)</div>
          <div>☑ 年报_2026.pdf</div>
          <div>☑ 访谈纪要.md</div>
          <div>☑ 竞品拆解.docx</div>
        </div>
        <div class="dpf-main">
          <div class="dpf-bubble is-ai">
            三份资料一致指向毛利改善来自自研推理芯片 <span class="dpf-pill is-teal">[1]</span>，预计 Q4 降本 18% <span class="dpf-pill is-teal">[2]</span>。
          </div>
          <div class="dpf-row" style="margin-top:auto;">
            <span class="dpf-chip">🎧 音频概览</span>
            <span class="dpf-chip">⊞ 对比表</span>
          </div>
        </div>
        `
      ),

    'specimen-dpf-ai-autonomous-runner': () =>
      win(
        'Agent Runner · Task #88',
        'Running 3/5',
        'is-violet',
        'GOAL → PLAN → TOOL LOOP → RESULT',
        '状态流：目标拆解为步骤清单 → 自主调用搜索/终端工具 → 失败自愈并交付成果',
        `
        <div class="dpf-main" style="gap:3px;">
          <div class="dpf-between"><span>✓ 1. 检索竞品定价页</span><span class="dpf-mono" style="color:#34D399;">browser</span></div>
          <div class="dpf-between"><span>✓ 2. 提取 12 项参数建表</span><span class="dpf-mono" style="color:#34D399;">python</span></div>
          <div class="dpf-card dpf-between" style="border-color:#818CF8;"><span>⟳ 3. 校验币种汇率换算</span><span class="dpf-pill is-violet">Active</span></div>
          <div class="dpf-between" style="color:#64748B;"><span>○ 4. 生成对比报告 PDF</span><span class="dpf-mono">pending</span></div>
        </div>
        `,
        { dark: true }
      ),

    'specimen-dpf-ai-human-in-loop': () =>
      win(
        'Approval Gate · 高危动作',
        'Needs Sign-off',
        'is-amber',
        'PROPOSE → HUMAN GATE → EXECUTE',
        '状态流：智能体拟定外部写操作 → 挂起弹出变更差异卡 → 人类批准后方可执行',
        `
        <div class="dpf-main" style="justify-content:space-between;">
          <div class="dpf-card" style="background:#FFFBEB;border-color:#F59E0B;">
            <strong style="color:#B45309;">⚠ 智能体请求执行外部发送</strong>
            <div class="dpf-sub">将向 14 位客户发送《续费报价单 v2》</div>
          </div>
          <div class="dpf-card dpf-mono">To: 14 recipients · Attach: quote_v2.pdf</div>
          <div class="dpf-between">
            <span class="dpf-btn is-rose">✕ 驳回修改</span>
            <span class="dpf-btn is-teal">✓ 批准执行</span>
          </div>
        </div>
        `
      ),

    'specimen-dpf-ai-multi-agent-room': () =>
      win(
        'Agent Room · 3 Roles',
        'Handoff',
        'is-violet',
        'ROLES → HANDOFF → CONSENSUS',
        '状态流：多角色智能体按分工发言交接 → 辩论与审校互查 → 汇总最终决策产物',
        `
        <div class="dpf-main" style="gap:4px;">
          <div class="dpf-row"><span class="dpf-pill">研究员</span><div class="dpf-bubble" style="flex:1;">已收集 5 份行业基准数据。</div></div>
          <div class="dpf-row"><span class="dpf-pill is-rose">挑刺者</span><div class="dpf-bubble" style="flex:1;">样本 3 口径不一致，需剔除。</div></div>
          <div class="dpf-row"><span class="dpf-pill is-teal">主编</span><div class="dpf-bubble is-ai" style="flex:1;">已修正口径，产出终稿摘要。</div></div>
        </div>
        `
      ),

    'specimen-dpf-ai-eval-harness': () =>
      win(
        'Eval Harness · 200 Cases',
        'Pass 94.5%',
        'is-teal',
        'DATASET → PROMPT RUN → SCORE MATRIX',
        '状态流：批量跑评测集对比多版本 Prompt → 裁判模型打分 → 暴露回归失败用例',
        `
        <div class="dpf-main">
          <table class="dpf-table">
            <thead><tr><th>Case</th><th>Prompt v1</th><th>Prompt v2</th><th>Delta</th></tr></thead>
            <tbody>
              <tr><td>#01 边界拒答</td><td>82%</td><td style="background:#DCFCE7;font-weight:700;">96%</td><td style="color:#0D9488;">+14%</td></tr>
              <tr><td>#02 JSON 格式</td><td>91%</td><td style="background:#DCFCE7;font-weight:700;">99%</td><td style="color:#0D9488;">+8%</td></tr>
              <tr><td>#03 长文幻觉</td><td>88%</td><td style="background:#FFE4E6;font-weight:700;">81%</td><td style="color:#E11D48;">-7%</td></tr>
            </tbody>
          </table>
        </div>
        `
      ),

    'specimen-dpf-ai-batch-studio': () =>
      win(
        'Batch AI Table · 500 Rows',
        'Concurrency 8',
        'is-amber',
        'CSV ROWS → PROMPT COL → EXPORT',
        '状态流：导入多行结构化数据 → 每列绑定提示词模板并发批处理 → 校验后批量导出',
        `
        <div class="dpf-main">
          <table class="dpf-table">
            <thead><tr><th>原始反馈</th><th>✦ 情感</th><th>✦ 归因标签</th><th>状态</th></tr></thead>
            <tbody>
              <tr><td>导出太慢</td><td>负面</td><td>性能瓶颈</td><td style="color:#0D9488;">✓</td></tr>
              <tr><td>模板好用</td><td>正面</td><td>内容资产</td><td style="color:#0D9488;">✓</td></tr>
              <tr><td>缺少暗色</td><td>中性</td><td>体验优化</td><td style="color:#2563EB;">⟳</td></tr>
            </tbody>
          </table>
          <div class="dpf-between" style="margin-top:auto;"><span class="dpf-sub">进度 342/500 · 预估 $0.42</span><span class="dpf-btn">导出 CSV</span></div>
        </div>
        `
      ),

    /* ==================== v2.0 EXTENSION (+10 -> 60) ==================== */
    'specimen-dpf-cre-outliner-graph': () =>
      win(
        'Graph / [[认知框架]]',
        '6 Backlinks',
        'is-violet',
        'BULLET → [[WIKI-LINK]] → BACKLINK GRAPH',
        '状态流：无限缩进节点书写 → 双链自动聚合反链 → 局部关系图谱实时显现',
        `
        <div class="dpf-pane">
          <div class="dpf-sub">Home &gt; 研究 &gt; <strong>认知框架</strong></div>
          <div>• 核心原则：先建 <span style="color:#6366F1;font-weight:700;">[[正交维度]]</span></div>
          <div style="padding-left:10px;">• 引用 <span style="color:#0D9488;">((卡片-14))</span> 防维度混淆</div>
          <div class="dpf-card" style="margin-top:auto;background:#F8FAFC;">
            <div class="dpf-sub">↳ 反向链接 (6)：周报 #12、产品复盘</div>
          </div>
        </div>
        <div class="dpf-pane" style="background:#F8FAFC;align-items:center;justify-content:center;max-width:34%;">
          <svg viewBox="0 0 80 80" style="width:100%;height:80px;">
            <line x1="40" y1="40" x2="18" y2="20" stroke="#94A3B8" stroke-width="1.2"/>
            <line x1="40" y1="40" x2="64" y2="24" stroke="#94A3B8" stroke-width="1.2"/>
            <line x1="40" y1="40" x2="22" y2="62" stroke="#94A3B8" stroke-width="1.2"/>
            <circle cx="40" cy="40" r="8" fill="#6366F1"/>
            <circle cx="18" cy="20" r="4.5" fill="#0D9488"/>
            <circle cx="64" cy="24" r="4.5" fill="#2563EB"/>
            <circle cx="22" cy="62" r="4.5" fill="#F59E0B"/>
          </svg>
        </div>
        `
      ),

    'specimen-dpf-cre-page-builder': () =>
      win(
        'Site / Launch Page',
        'Desktop | Mobile',
        'is-teal',
        'SECTION DRAG → BREAKPOINT → PUBLISH',
        '状态流：拖入语义落地页区块 → 切换桌面/移动断点校验折行 → 一键发布线上',
        `
        <div class="dpf-sidebar" style="width:26%;">
          <div class="dpf-sub" style="font-weight:700;">SECTIONS</div>
          <div class="dpf-chip is-active">Hero 首屏</div>
          <div class="dpf-chip">定价三栏</div>
          <div class="dpf-chip">FAQ 折叠</div>
        </div>
        <div class="dpf-main" style="background:#F1F5F9;align-items:center;">
          <div class="dpf-row"><span class="dpf-chip is-active">🖥 1440</span><span class="dpf-chip">📱 390</span><span class="dpf-btn is-teal">Publish</span></div>
          <div class="dpf-card" style="width:94%;flex:1;background:#FFFFFF;border-color:#2563EB;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:3px;">
            <strong style="font-size:10px;">Build Faster with AI</strong>
            <div class="dpf-sub">响应盒模型 · Flex Gap 16px</div>
            <span class="dpf-btn">立即免费试用</span>
          </div>
        </div>
        `
      ),

    'specimen-dpf-sim-scenario-planner': () =>
      win(
        'Runway · 3 Scenarios',
        'Base vs Upside',
        'is-amber',
        'BASE → OVERRIDES → MULTI-CURVE',
        '状态流：基于基准模型克隆情景分支 → 覆写关键招聘/增速假设 → 叠加对比跑道曲线',
        `
        <div class="dpf-pane" style="background:#F8FAFC;">
          <div class="dpf-row"><span class="dpf-chip">保守</span><span class="dpf-chip is-active">基准</span><span class="dpf-chip">激进</span></div>
          <div class="dpf-card"><div class="dpf-between"><span>研发招聘</span><strong class="dpf-mono">+4 人</strong></div></div>
          <div class="dpf-card" style="border-color:#D97706;background:#FFFBEB;"><div class="dpf-between"><span>月增覆写</span><strong class="dpf-mono" style="color:#B45309;">18% ▲</strong></div></div>
        </div>
        <div class="dpf-pane">
          <div class="dpf-sub">现金跑道叠加预测 (月)</div>
          <svg viewBox="0 0 120 68" style="width:100%;height:68px;">
            <polyline points="6,56 42,46 80,32 114,14" fill="none" stroke="#0D9488" stroke-width="2"/>
            <polyline points="6,56 42,50 80,44 114,36" fill="none" stroke="#2563EB" stroke-width="2"/>
            <polyline points="6,56 42,55 80,58 114,62" fill="none" stroke="#E11D48" stroke-width="1.8" stroke-dasharray="3,2"/>
          </svg>
        </div>
        `
      ),

    'specimen-dpf-sim-practice-drill': () =>
      win(
        'Drill · 英语/算法实战',
        '🔥 7 Combo',
        'is-teal',
        'SOLVE → AUTO-GRADE → RETRY QUEUE',
        '状态流：单题高频输出作答 → 毫秒级自动化用例判题 → 错题自动进入复练队列',
        `
        <div class="dpf-main" style="justify-content:space-between;">
          <div class="dpf-bar"><div class="dpf-bar-fill" style="width:72%;background:#0D9488;"></div></div>
          <div class="dpf-card">
            <strong>补全表达：</strong>We need to <span style="border-bottom:1.5px solid #2563EB;color:#1D4ED8;font-weight:700;">rule out</span> edge cases first.
          </div>
          <div class="dpf-card dpf-between" style="background:#DCFCE7;border-color:#86EFAC;color:#166534;">
            <span>✓ 判定通过 · 用例 4/4</span>
            <span class="dpf-btn is-teal">下一题 →</span>
          </div>
        </div>
        `
      ),

    'specimen-dpf-ana-product-analytics': () =>
      win(
        'Funnel + Session Replay',
        'Conv 18.4%',
        'is-violet',
        'EVENT FUNNEL → DROP-OFF → REPLAY',
        '状态流：事件步骤漏斗量化流失率 → 点击流失柱下钻用户会话录像 → 定位 UX 卡点',
        `
        <div class="dpf-pane">
          <div class="dpf-sub" style="font-weight:700;">注册转化漏斗</div>
          <div class="dpf-row"><span style="width:26px;">访问</span><div class="dpf-bar"><div class="dpf-bar-fill" style="width:100%;"></div></div><span class="dpf-mono">100%</span></div>
          <div class="dpf-row"><span style="width:26px;">注册</span><div class="dpf-bar"><div class="dpf-bar-fill" style="width:54%;background:#6366F1;"></div></div><span class="dpf-mono">54%</span></div>
          <div class="dpf-row"><span style="width:26px;">付费</span><div class="dpf-bar"><div class="dpf-bar-fill" style="width:18%;background:#E11D48;"></div></div><span class="dpf-mono">18%</span></div>
        </div>
        <div class="dpf-pane" style="background:#0F172A;color:#E2E8F0;">
          <div class="dpf-between"><span style="color:#FDA4AF;">● Rage Click</span><span class="dpf-mono">00:42</span></div>
          <div class="dpf-card" style="background:#1E293B;border-color:#334155;color:#CBD5E1;font-size:7.5px;">用户在「绑定银行卡」处连续点击 4 次无响应</div>
          <div class="dpf-bar"><div class="dpf-bar-fill" style="width:62%;background:#38BDF8;"></div></div>
        </div>
        `
      ),

    'specimen-dpf-ana-curated-feed': () =>
      win(
        'Signal Digest · 今日 12 条',
        'Deduplicated',
        'is-amber',
        'MULTI-RSS → CLUSTER → FINITE DIGEST',
        '状态流：聚合多权威信源去重聚类 → 生成一句话 AI 要点 → 读完有限终点线防刷屏',
        `
        <div class="dpf-sidebar" style="width:28%;">
          <div class="dpf-chip is-active">今日简报 (12)</div>
          <div class="dpf-chip">AI 论文 (4)</div>
          <div class="dpf-chip">竞品更新 (3)</div>
        </div>
        <div class="dpf-main">
          <div class="dpf-card">
            <div class="dpf-between"><strong>推理芯片能效提升 2.3x</strong><span class="dpf-pill is-amber">5 源合并</span></div>
            <div class="dpf-sub">AI 摘要：多篇报道确认 Q4 量产，推理单价降 40%。</div>
          </div>
          <div class="dpf-card dpf-between">
            <span>✓ 已读 9/12 · 距今日终点 3 条</span>
            <span class="dpf-chip">转存剪藏</span>
          </div>
        </div>
        `
      ),

    'specimen-dpf-wfl-service-desk': () =>
      win(
        'Ticket #4821 · 客户门户',
        'SLA 14m Left',
        'is-rose',
        'CLIENT TICKET → PUBLIC/INTERNAL → SLA',
        '状态流：外部客户提交工单 → 受 SLA 倒计时约束 → 严格隔离对外回复与黄色内部私密备注',
        `
        <div class="dpf-main" style="gap:4px;">
          <div class="dpf-card">
            <div class="dpf-between"><strong>[客户] 导出 CSV 中文乱码</strong><span class="dpf-pill is-rose">P1 · 14m</span></div>
          </div>
          <div class="dpf-card" style="background:#FEF3C7;border-color:#F59E0B;">
            <strong style="color:#B45309;">🔒 内部私密备注（客户不可见）：</strong>@研发 需补 UTF-8 BOM 头。
          </div>
          <div class="dpf-between" style="margin-top:auto;">
            <span class="dpf-chip">切换内部备注</span>
            <span class="dpf-btn">发送对外公开回复</span>
          </div>
        </div>
        `
      ),

    'specimen-dpf-wfl-config-vault': () =>
      win(
        'Secrets · Env Matrix',
        'Masked 🔒',
        'is-teal',
        'ENV MATRIX → MASK/REVEAL → AUDIT',
        '状态流：横向对齐 Dev/Staging/Prod 配置键 → 默认密文遮罩防泄露 → 轮换写审计日志',
        `
        <div class="dpf-main">
          <table class="dpf-table dpf-mono">
            <thead><tr><th>KEY</th><th>DEV</th><th>STG</th><th>PROD</th></tr></thead>
            <tbody>
              <tr><td>DB_URL</td><td>••••a1</td><td>••••b4</td><td>••••9f</td></tr>
              <tr><td>STRIPE_SK</td><td>••••test</td><td>••••test</td><td style="background:#FFE4E6;color:#9F1239;font-weight:700;">MISSING!</td></tr>
              <tr><td>LLM_KEY</td><td>••••3c</td><td>••••3c</td><td>••••8d</td></tr>
            </tbody>
          </table>
          <div class="dpf-between" style="margin-top:auto;"><span class="dpf-sub">最近审计：@lin 2m 前轮换</span><span class="dpf-btn is-teal">导出 .env</span></div>
        </div>
        `
      ),

    'specimen-dpf-ai-media-canvas': () =>
      win(
        'Media Studio · Inpaint',
        'Mask Brush',
        'is-violet',
        'MASK + REF → DIFFUSION → FILMSTRIP',
        '状态流：绑定参考图与种子 → 涂抹局部蒙版重绘选区 → 底部胶片带保留非破坏性变体',
        `
        <div class="dpf-sidebar" style="width:28%;">
          <div class="dpf-sub" style="font-weight:700;">CONTROLS</div>
          <div class="dpf-chip is-active">🖌 局部重绘</div>
          <div class="dpf-chip">⤢ 画幅外扩</div>
          <div class="dpf-sub">Ref 权重 0.75</div>
        </div>
        <div class="dpf-main" style="justify-content:space-between;">
          <div style="flex:1;background:linear-gradient(135deg,#1E293B,#334155);border-radius:4px;position:relative;display:flex;align-items:center;justify-content:center;">
            <div style="width:48%;height:56%;border:1.5px dashed #FDE047;background:rgba(250,204,21,0.22);border-radius:6px;display:flex;align-items:center;justify-content:center;color:#FEF08A;font-weight:700;">Inpaint Mask</div>
          </div>
          <div class="dpf-row" style="margin-top:3px;"><span class="dpf-chip is-active">v1</span><span class="dpf-chip">v2</span><span class="dpf-chip">v3</span><span class="dpf-btn" style="margin-left:auto;">生成</span></div>
        </div>
        `
      ),

    'specimen-dpf-ai-scheduled-agent': () =>
      win(
        'Agent Hub · 7×24 Cron',
        '3 Active',
        'is-teal',
        'CRON/EVENT → CONDITION GATE → NOTIFY',
        '状态流：定时或事件自动唤醒 → 自主研判触发门禁（无异常静默）→ 审计日志与预算护栏',
        `
        <div class="dpf-main" style="gap:4px;">
          <div class="dpf-card dpf-between">
            <div><strong>每日 08:30 竞品定价巡检</strong><div class="dpf-sub">条件：仅变动 &gt;5% 推送 · 上限 $2/周</div></div>
            <span class="dpf-pill is-teal">● ON</span>
          </div>
          <div class="dpf-card dpf-between">
            <div><strong>每小时异常账单哨兵</strong><div class="dpf-sub">最近 5 次：✓ 静默 静默 静默 ✓</div></div>
            <span class="dpf-pill is-amber">Gate</span>
          </div>
        </div>
        `
      ),

    /* ==================== v3.0 ADDITIONS (+5 -> 65) ==================== */
    'specimen-dpf-cre-schema-designer': () =>
      win(
        'Schema / app.prisma',
        'DDL Sync',
        'is-violet',
        'TABLES & FKs → ERD → LIVE DDL',
        '状态流：画布建表定义主键外键基数 → 校验关系完整性 → 右侧实时同步 SQL/Prisma 定义',
        `
        <div class="dpf-main dpf-dot-grid" style="position:relative;flex:1.25;">
          <svg viewBox="0 0 180 110" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;">
            <path d="M74,38 C92,38 92,62 106,62" fill="none" stroke="#6366F1" stroke-width="1.8"/>
            <text x="82" y="34" fill="#6366F1" font-size="8" font-weight="700">1:N</text>
          </svg>
          <div class="dpf-card" style="position:absolute;top:14px;left:6px;width:44%;border-color:#6366F1;background:#FFFFFF;">
            <div style="font-weight:800;color:#4338CA;">users</div>
            <div class="dpf-mono">🔑 id uuid</div>
            <div class="dpf-mono">email text</div>
          </div>
          <div class="dpf-card" style="position:absolute;bottom:14px;right:6px;width:44%;border-color:#0D9488;background:#FFFFFF;">
            <div style="font-weight:800;color:#0F766E;">orders</div>
            <div class="dpf-mono">🔑 id uuid</div>
            <div class="dpf-mono">🔗 user_id</div>
          </div>
        </div>
        <div class="dpf-sidebar dpf-mono" style="width:36%;border-right:none;border-left:1px solid #E2E8F0;background:#0F172A;color:#CBD5E1;">
          <div style="color:#38BDF8;font-weight:700;">SQL DDL</div>
          <div>CREATE TABLE</div>
          <div style="color:#34D399;">orders (</div>
          <div> user_id FK</div>
          <div style="color:#34D399;">);</div>
        </div>
        `
      ),

    'specimen-dpf-sim-roleplay-coach': () =>
      win(
        'Roleplay · 融资路演压力面',
        'Rubric 84/100',
        'is-amber',
        'PERSONA PROBE → REPLY → RUBRIC DEBRIEF',
        '状态流：对抗人设动态追问 → 用户自由作答 → 右侧量表逐条评分并高亮改写示范',
        `
        <div class="dpf-pane" style="background:#F8FAFC;">
          <div class="dpf-between"><span class="dpf-pill is-amber">挑剔 VC</span><span class="dpf-mono dpf-sub">02:14</span></div>
          <div class="dpf-bubble is-ai">你们 LTV/CAC 算上推理成本后还能成立吗？</div>
          <div class="dpf-bubble is-user">开启缓存后单次降本 42%，毛利维持 71%。</div>
        </div>
        <div class="dpf-pane">
          <div class="dpf-sub" style="font-weight:700;">RUBRIC 量表</div>
          <div class="dpf-between"><span>数据实证</span><strong style="color:#0D9488;">92</strong></div>
          <div class="dpf-bar"><div class="dpf-bar-fill" style="width:92%;background:#0D9488;"></div></div>
          <div class="dpf-between"><span>抗压结构</span><strong style="color:#D97706;">76</strong></div>
          <div class="dpf-bar"><div class="dpf-bar-fill" style="width:76%;background:#F59E0B;"></div></div>
          <div class="dpf-sub" style="margin-top:auto;">建议补充竞品对比基准</div>
        </div>
        `
      ),

    'specimen-dpf-ana-cost-finops': () =>
      win(
        'FinOps · Token & Cloud Spend',
        'Cache −38%',
        'is-teal',
        'ATTRIBUTION → BURN RATE → SAVINGS',
        '状态流：按模型与租户归因单位调用成本 → 预测月末燃尽 → 推荐缓存/路由降本',
        `
        <div class="dpf-main">
          <div class="dpf-between">
            <div><div class="dpf-sub">本月已消耗 / 预算</div><div class="dpf-kpi">$14,820 <span class="dpf-sub">/ $20k</span></div></div>
            <span class="dpf-pill is-teal">缓存省 $3.2k</span>
          </div>
          <div class="dpf-bar"><div class="dpf-bar-fill" style="width:74%;background:#2563EB;"></div></div>
          <table class="dpf-table dpf-mono">
            <thead><tr><th>Model/Route</th><th>$/1k</th><th>占比</th></tr></thead>
            <tbody>
              <tr><td>pro-reason</td><td>$4.20</td><td style="color:#E11D48;font-weight:700;">58%</td></tr>
              <tr><td>flash-chat</td><td>$0.35</td><td style="color:#0D9488;">24%</td></tr>
            </tbody>
          </table>
        </div>
        `
      ),

    'specimen-dpf-wfl-feature-flags': () =>
      win(
        'Flags · Prod Rollout',
        'Kill-Switch',
        'is-rose',
        'TARGETING → ROLLOUT % → KILL-SWITCH',
        '状态流：配置人群定向与放量比例 → 实时下发客户端 SDK → 异常一键熔断回退',
        `
        <div class="dpf-main" style="gap:4px;">
          <div class="dpf-card">
            <div class="dpf-between"><strong>ai_v3_router</strong><span class="dpf-pill is-teal">● ON · 25%</span></div>
            <div class="dpf-sub">规则：Beta 租户 + 25% 随机分桶</div>
            <div class="dpf-slider" style="margin-top:3px;"><i style="left:25%;"></i></div>
          </div>
          <div class="dpf-card dpf-between" style="background:#FFF1F2;border-color:#FDA4AF;">
            <div><strong style="color:#BE123C;">紧急熔断门禁</strong><div class="dpf-sub">审计：@lin 5m 前调至 25%</div></div>
            <span class="dpf-btn is-rose">Kill</span>
          </div>
        </div>
        `
      ),

    'specimen-dpf-ai-memory-graph': () =>
      win(
        'Memory Vault · Context',
        '3.2k / 128k',
        'is-violet',
        'EXTRACT → AUDIT/PIN → CONTEXT BUDGET',
        '状态流：透明审查长期记忆与来源 → 用户编辑/锁定或遗忘 → 实时管控注入 Token 预算',
        `
        <div class="dpf-main" style="gap:4px;">
          <div class="dpf-between dpf-sub"><span>上下文预算：System 1.1k · Memory 0.9k · RAG 1.2k</span></div>
          <div style="display:flex;height:6px;border-radius:99px;overflow:hidden;gap:1px;">
            <span style="width:30%;background:#6366F1;"></span>
            <span style="width:28%;background:#0D9488;"></span>
            <span style="width:42%;background:#F59E0B;"></span>
          </div>
          <div class="dpf-card dpf-between">
            <div><strong>偏好：中文直给、零客套</strong><div class="dpf-sub">来源：12-18 对话 · 全局生效</div></div>
            <span class="dpf-pill is-teal">📌 已锁定</span>
          </div>
          <div class="dpf-card dpf-between">
            <div><strong>项目：domain-instance-gallery</strong><div class="dpf-sub">7 模块 v3.0 · 可编辑</div></div>
            <span class="dpf-chip">遗忘</span>
          </div>
        </div>
        `
      ),
  };

  window.DPFSpecimens = {
    render(assetRef) {
      const fn = SPECIMENS[assetRef];
      if (!fn) {
        return `<div class="dpf-stage"><div class="dpf-win"><div class="dpf-main">Missing specimen: ${assetRef}</div></div></div>`;
      }
      return fn();
    },
    keys() {
      return Object.keys(SPECIMENS);
    },
  };
})();

(function () {
  'use strict';

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function svgShell(title, badge, badgeTone, innerSvg, frictionNote, isTrap) {
    const toneCls = badgeTone ? ` is-${badgeTone}` : '';
    const trapCls = isTrap ? ' is-trap' : '';
    const noteHtml = frictionNote
      ? `<div class="col-friction-note"><strong>${isTrap ? '排雷警示：' : '失效边界：'}</strong>${esc(frictionNote)}</div>`
      : '';
    return `
      <div class="col-stage">
        <div class="col-frame${trapCls}">
          <div class="col-head">
            <span class="col-head-title">${esc(title)}</span>
            <span class="col-tag${toneCls}">${esc(badge)}</span>
          </div>
          <div class="col-body">
            <svg class="col-svg" viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(title)}">
              ${innerSvg}
            </svg>
          </div>
          ${noteHtml}
        </div>
      </div>
    `;
  }

  function pill(x, y, w, h, label, fill, stroke, textColor, fs) {
    return `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.3" />
      <text x="${x + w / 2}" y="${y + h / 2 + (fs || 9) * 0.36}" text-anchor="middle" font-size="${fs || 9}" font-weight="700" fill="${textColor || '#1E293B'}">${esc(label)}</text>
    `;
  }

  function arrow(x1, y1, x2, y2, color, dashed) {
    const c = color || '#64748B';
    const d = dashed ? ' stroke-dasharray="4 3"' : '';
    return `
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.5"${d} />
      <circle cx="${x2}" cy="${y2}" r="2.6" fill="${c}" />
    `;
  }

  function barSeg(x, y, w, h, label, fill, textColor) {
    return `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}" />
      <text x="${x + w / 2}" y="${y + h / 2 + 3.2}" text-anchor="middle" font-size="8.5" font-weight="700" fill="${textColor || '#FFFFFF'}">${esc(label)}</text>
    `;
  }

  function footerBar(leftTxt, rightTxt, isTrap) {
    const bg = isTrap ? '#FFE4E6' : '#F1F5F9';
    const tc = isTrap ? '#9F1239' : '#475569';
    return `
      <rect x="6" y="124" width="308" height="20" rx="5" fill="${bg}" />
      <text x="14" y="137" font-size="8.5" font-weight="700" fill="${tc}">${esc(leftTxt)}</text>
      <text x="306" y="137" text-anchor="end" font-size="8.5" font-weight="700" fill="${tc}">${esc(rightTxt)}</text>
    `;
  }

  // Scale helper: returns tier-specific numbers so every single item differs across small/medium/large
  function tier(sz, s, m, l) {
    if (sz === 'small') return s;
    if (sz === 'large') return l;
    return m;
  }

  const RENDERERS = {
    // ==================== DIM 1: decision-governance (12) ====================
    'specimen-col-dec-daci-driver': (sz, note) => {
      const nContrib = tier(sz, '2 C', '4 C', '8 C');
      const sla = tier(sz, '24h 锁版', '48h 锁版', '72h 锁版');
      const inner = `
        ${pill(12, 16, 68, 34, 'Driver (1)', '#EEF2FF', '#4F46E5', '#3730A3')}
        ${arrow(80, 33, 122, 33, '#4F46E5')}
        ${pill(124, 16, 76, 34, 'Approver (1)', '#D1FAE5', '#059669', '#065F46')}
        ${arrow(200, 33, 236, 33, '#059669')}
        ${pill(238, 16, 70, 34, 'Informed', '#F1F5F9', '#94A3B8', '#334155')}
        ${pill(12, 72, 188, 30, `Contributors (${nContrib}) · 有发声无否决`, '#FEF3C7', '#D97706', '#92400E', 8.5)}
        ${arrow(106, 72, 162, 50, '#D97706', true)}
        ${pill(212, 72, 96, 30, `截止: ${sla}`, '#F8FAFC', '#64748B', '#1E293B', 8.5)}
        ${footerBar('唯一 Approver 拍板 · Driver 推收敛', `当前规模: ${tier(sz, '5–10人', '15–50人', '100+人')}`)}
      `;
      return svgShell('DACI DECISION FLOW', sla, '', inner, note, false);
    },

    'specimen-col-dec-raci-matrix': (sz, note) => {
      const cols = tier(sz, ['PM', 'Dev', 'QA'], ['PM', 'Eng', 'Sec', 'Ops'], ['BU', 'Eng', 'Legal', 'SRE']);
      const rows = ['规格交付', '安全合规', '灰度上线'];
      const cells = [
        ['A', 'R', 'C', 'I'],
        ['C', 'R', 'A', 'I'],
        ['I', 'C', 'R', 'A'],
      ];
      let grid = '';
      const cw = cols.length === 3 ? 62 : 52;
      cols.forEach((c, ci) => {
        const x = 92 + ci * (cw + 4);
        grid += `<text x="${x + cw / 2}" y="18" text-anchor="middle" font-size="8.5" font-weight="800" fill="#475569">${esc(c)}</text>`;
      });
      rows.forEach((r, ri) => {
        const y = 26 + ri * 29;
        grid += `<text x="12" y="${y + 16}" font-size="9" font-weight="700" fill="#1E293B">${esc(r)}</text>`;
        cols.forEach((_, ci) => {
          const val = cells[ri][ci];
          const x = 92 + ci * (cw + 4);
          const bg = val === 'A' ? '#4F46E5' : val === 'R' ? '#0D9488' : val === 'C' ? '#F59E0B' : '#E2E8F0';
          const tc = val === 'I' ? '#475569' : '#FFFFFF';
          grid += barSeg(x, y, cw, 22, val, bg, tc);
        });
      });
      const inner = `${grid}${footerBar('每行严格 1 个 A（最终兜底）', `角色列数: ${cols.length} 职能`)}`;
      return svgShell('RACI RESPONSIBILITY MATRIX', `${cols.length} ROLES`, 'teal', inner, note, false);
    },

    'specimen-col-dec-rapids-bain': (sz, note) => {
      const weight = tier(sz, '过重警告: 小队慎用', '跨 3 部门治理', '集团多 BU 标准');
      const inner = `
        ${pill(10, 18, 66, 34, 'Recommend', '#EEF2FF', '#4F46E5', '#3730A3', 8.5)}
        ${arrow(76, 35, 102, 35, '#4F46E5')}
        ${pill(104, 18, 72, 34, 'Agree (法务)', '#FFE4E6', '#E11D48', '#9F1239', 8.5)}
        ${arrow(176, 35, 202, 35, '#E11D48')}
        ${pill(204, 18, 104, 34, 'Decide (唯一高管)', '#D1FAE5', '#059669', '#065F46', 8.5)}
        ${pill(10, 74, 138, 28, `Input (${tier(sz, '2人', '6人', '14人')} 咨询)`, '#FEF3C7', '#D97706', '#92400E', 8.5)}
        ${arrow(79, 74, 43, 52, '#D97706', true)}
        ${arrow(256, 52, 256, 72, '#059669')}
        ${pill(168, 74, 140, 28, 'Perform (一线交付团队)', '#E0F2FE', '#0284C7', '#075985', 8.5)}
        ${footerBar('Agree 仅限法务/合规否决', weight, sz === 'small')}
      `;
      return svgShell('BAIN RAPID GOVERNANCE', tier(sz, 'OVERKILL', 'MID-ORG', 'ENTERPRISE'), sz === 'small' ? 'crimson' : '', inner, note, false);
    },

    'specimen-col-dec-one-way-two-way-door': (sz, note) => {
      const ratio = tier(sz, '90% 双向 / 10% 单向', '80% 双向 / 20% 单向', '75% 双向 / 25% 单向');
      const t2Sla = tier(sz, '<2h DRI 秒决', '<24h DRI 自决', '<24h 分队 DRI');
      const inner = `
        <rect x="10" y="12" width="144" height="100" rx="8" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="1.3" />
        <text x="82" y="29" text-anchor="middle" font-size="9.5" font-weight="800" fill="#BE123C">Type 1 · 单向门 (不可逆)</text>
        ${pill(22, 38, 120, 24, '公开 API / 定价 / 删库', '#FFFFFF', '#FB7185', '#881337', 8.2)}
        ${pill(22, 70, 120, 30, '慢思 + RFC + 红队验尸', '#FFE4E6', '#E11D48', '#9F1239', 8.2)}

        <rect x="166" y="12" width="144" height="100" rx="8" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="1.3" />
        <text x="238" y="29" text-anchor="middle" font-size="9.5" font-weight="800" fill="#047857">Type 2 · 双向门 (可回滚)</text>
        ${pill(178, 38, 120, 24, '灰度实验 / 文案 / 开关', '#FFFFFF', '#34D399', '#065F46', 8.2)}
        ${pill(178, 70, 120, 30, t2Sla, '#D1FAE5', '#059669', '#065F46', 8.5)}
        ${footerBar('按可逆性切分审批深度', ratio)}
      `;
      return svgShell('ONE-WAY VS TWO-WAY DOOR', t2Sla, 'emerald', inner, note, false);
    },

    'specimen-col-dec-disagree-and-commit': (sz, note) => {
      const checkDays = tier(sz, '14天数据复核', '30天数据复核', '60天季度复核');
      const inner = `
        ${pill(10, 18, 92, 42, '1. 充分辩论\n写下 Dissent', '#FEF3C7', '#D97706', '#92400E', 8.3)}
        ${arrow(102, 39, 122, 39, '#4F46E5')}
        ${pill(124, 18, 76, 42, '2. 限时拍板\n锁定路线', '#EEF2FF', '#4F46E5', '#3730A3', 8.3)}
        ${arrow(200, 39, 220, 39, '#059669')}
        ${pill(222, 18, 88, 42, '3. 全力执行\n零台下拆台', '#D1FAE5', '#059669', '#065F46', 8.3)}
        <line x1="16" y1="88" x2="304" y2="88" stroke="#CBD5E1" stroke-width="2" />
        <circle cx="56" cy="88" r="5" fill="#D97706" />
        <circle cx="162" cy="88" r="5" fill="#4F46E5" />
        <circle cx="268" cy="88" r="6" fill="#059669" />
        <text x="56" y="106" text-anchor="middle" font-size="8" font-weight="700" fill="#64748B">保留异议档案</text>
        <text x="162" y="106" text-anchor="middle" font-size="8" font-weight="700" fill="#4F46E5">统一执行口径</text>
        <text x="268" y="106" text-anchor="middle" font-size="8" font-weight="700" fill="#059669">${esc(checkDays)}</text>
        ${footerBar('辩论期说透 · 拍板后一致行动', checkDays)}
      `;
      return svgShell('DISAGREE & COMMIT LOOP', checkDays, '', inner, note, false);
    },

    'specimen-col-dec-dri-single-owner': (sz, note) => {
      const span = tier(sz, '1人管 1 完整需求', '1人统筹跨 3 职能', '1人总控多组发布');
      const inner = `
        ${pill(104, 14, 112, 36, '唯一自然人 DRI', '#4F46E5', '#3730A3', '#FFFFFF', 9.5)}
        ${arrow(130, 50, 56, 76, '#4F46E5')}
        ${arrow(160, 50, 160, 76, '#4F46E5')}
        ${arrow(190, 50, 264, 76, '#4F46E5')}
        ${pill(12, 78, 88, 28, '双向门拍板权', '#EEF2FF', '#6366F1', '#3730A3', 8.2)}
        ${pill(116, 78, 88, 28, '资源调度权', '#ECFDF5', '#10B981', '#065F46', 8.2)}
        ${pill(220, 78, 88, 28, '端到端结果兜底', '#FEF3C7', '#F59E0B', '#92400E', 8.2)}
        ${footerBar('禁止写「某小组」或「待定」', span)}
      `;
      return svgShell('SINGLE DRI ACCOUNTABILITY', tier(sz, 'SQUAD DRI', 'PROJECT DRI', 'LAUNCH DRI'), 'emerald', inner, note, false);
    },

    'specimen-col-dec-consent-vs-consensus': (sz, note) => {
      const pilot = tier(sz, '1周试运行', '2周试运行', '1个月试点');
      const inner = `
        <rect x="12" y="16" width="296" height="42" rx="7" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="22" y="32" font-size="8.5" font-weight="800" fill="#0F766E">Consent 容忍区间（无致命风险即通过）</text>
        ${barSeg(22, 38, 88, 14, '我的最爱', '#059669')}
        ${barSeg(112, 38, 124, 14, '安全可试 (Consent)', '#14B8A6')}
        ${barSeg(238, 38, 60, 14, '致命风险', '#E11D48')}
        ${pill(12, 72, 144, 34, `试行期: ${pilot}`, '#CCFBF1', '#0D9488', '#115E59', 8.8)}
        ${pill(164, 72, 144, 34, '反对须附具体风险与改法', '#FEF3C7', '#D97706', '#92400E', 8.2)}
        ${footerBar('Safe enough to try > 100% 偏好一致', pilot)}
      `;
      return svgShell('CONSENT TOLERANCE BAND', pilot, 'teal', inner, note, false);
    },

    'specimen-col-dec-rfc-comment-window': (sz, note) => {
      const win = tier(sz, '24h 评论窗', '48h 评论窗', '72h 跨区评论窗');
      const inner = `
        ${barSeg(12, 22, 62, 28, 'Draft', '#94A3B8')}
        ${arrow(74, 36, 90, 36, '#4F46E5')}
        ${barSeg(92, 22, 118, 28, `Open (${win})`, '#4F46E5')}
        ${arrow(210, 36, 226, 36, '#059669')}
        ${barSeg(228, 22, 80, 28, 'Locked ADR', '#059669')}
        ${pill(12, 68, 148, 36, '80% 争议在异步评论区消化', '#EEF2FF', '#6366F1', '#3730A3', 8.3)}
        ${pill(168, 68, 140, 36, '仅未收敛项开 20m 短会', '#FEF3C7', '#D97706', '#92400E', 8.3)}
        ${footerBar('限时锁版 · 沉默视为无异议', win)}
      `;
      return svgShell('RFC ASYNC COMMENT WINDOW', win, '', inner, note, false);
    },

    'specimen-col-dec-adr-arch-decision': (sz, note) => {
      const count = tier(sz, 'ADR-004 轻量库', 'ADR-028 部门库', 'ADR-142 集团库');
      const inner = `
        ${pill(12, 16, 86, 86, 'ADR-001\nSuperseded', '#F1F5F9', '#94A3B8', '#64748B', 8.5)}
        ${arrow(98, 59, 116, 59, '#64748B', true)}
        <rect x="118" y="14" width="190" height="94" rx="7" fill="#FFFFFF" stroke="#4F46E5" stroke-width="1.5" />
        <text x="128" y="30" font-size="9" font-weight="800" fill="#3730A3">${esc(count)} · Accepted</text>
        <text x="128" y="47" font-size="8.2" fill="#334155">1. Context: 背景与约束条件</text>
        <text x="128" y="63" font-size="8.2" fill="#334155">2. Decision: 选定方案（&lt;1页）</text>
        <text x="128" y="79" font-size="8.2" fill="#334155">3. Rejected: 放弃的 2 个备选</text>
        <text x="128" y="95" font-size="8.2" fill="#059669">4. Consequences: 已知代价</text>
        ${footerBar('Append-Only 只追加 · 不覆盖历史', count)}
      `;
      return svgShell('IMMUTABLE ADR LOG', count, 'emerald', inner, note, false);
    },

    'specimen-col-dec-escalation-ladder': (sz, note) => {
      const sla = tier(sz, '24h 僵局即升级', '48h 联合简报升级', '48h 跨 BU 仲裁');
      const inner = `
        ${pill(14, 78, 86, 30, 'Step 1: 双边对齐', '#F1F5F9', '#64748B', '#334155', 8.2)}
        ${arrow(100, 93, 116, 62, '#D97706')}
        ${pill(116, 46, 94, 30, 'Step 2: 联合简报', '#FEF3C7', '#D97706', '#92400E', 8.2)}
        ${arrow(210, 61, 224, 30, '#4F46E5')}
        ${pill(224, 14, 84, 30, 'Step 3: 上级裁决', '#EEF2FF', '#4F46E5', '#3730A3', 8.2)}
        <text x="16" y="32" font-size="8.5" font-weight="700" fill="#0F766E">硬规则：双方共同确认对方立场</text>
        <text x="16" y="48" font-size="8.2" fill="#64748B">严禁单方面背地越级告状</text>
        ${footerBar('升级去污名化 · 打破跨组死锁', sla)}
      `;
      return svgShell('CLEAN ESCALATION LADDER', sla, 'amber', inner, note, false);
    },

    'specimen-col-dec-red-team-premortem': (sz, note) => {
      const risks = tier(sz, 'Top 3 死因护栏', 'Top 5 死因护栏', 'Top 8 跨组红队');
      const inner = `
        ${pill(12, 16, 108, 34, '假设 6 个月后\n项目彻底失败', '#FFE4E6', '#E11D48', '#9F1239', 8.3)}
        ${arrow(120, 33, 140, 33, '#E11D48')}
        ${pill(142, 16, 166, 34, '10m 全员静音匿名写死因', '#FEF3C7', '#D97706', '#92400E', 8.5)}
        ${arrow(225, 50, 225, 68, '#059669')}
        ${pill(12, 70, 296, 36, `转化为 ${risks} + 早期熔断指标 + 单点 Owner`, '#ECFDF5', '#059669', '#065F46', 8.5)}
        ${footerBar('在 Type 1 锁版前强制压力测试', risks)}
      `;
      return svgShell('RED TEAM & PRE-MORTEM', risks, 'amber', inner, note, false);
    },

    'specimen-col-dec-dot-voting-nwg': (sz, note) => {
      const dots = tier(sz, '每人 3 票 · 6人', '每人 3 票 · 12人', '分组贴点 · 25人');
      const inner = `
        ${pill(12, 18, 86, 34, '1. 5m 静音写卡', '#F1F5F9', '#64748B', '#1E293B', 8.3)}
        ${arrow(98, 35, 114, 35, '#4F46E5')}
        ${pill(116, 18, 86, 34, '2. 5m 归类去重', '#EEF2FF', '#4F46E5', '#3730A3', 8.3)}
        ${arrow(202, 35, 218, 35, '#059669')}
        ${pill(220, 18, 88, 34, '3. 3m 同时贴点', '#D1FAE5', '#059669', '#065F46', 8.3)}
        <rect x="12" y="66" width="90" height="40" rx="6" fill="#FFFFFF" stroke="#4F46E5" stroke-width="1.4" />
        <text x="57" y="81" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1E293B">提案 A (Top 1)</text>
        <circle cx="32" cy="95" r="4" fill="#4F46E5" /><circle cx="44" cy="95" r="4" fill="#4F46E5" /><circle cx="56" cy="95" r="4" fill="#4F46E5" /><circle cx="68" cy="95" r="4" fill="#4F46E5" /><circle cx="80" cy="95" r="4" fill="#4F46E5" />
        <rect x="114" y="66" width="90" height="40" rx="6" fill="#FFFFFF" stroke="#94A3B8" />
        <text x="159" y="81" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">提案 B</text>
        <circle cx="147" cy="95" r="4" fill="#0D9488" /><circle cx="159" cy="95" r="4" fill="#0D9488" /><circle cx="171" cy="95" r="4" fill="#0D9488" />
        <rect x="216" y="66" width="92" height="40" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
        <text x="262" y="81" text-anchor="middle" font-size="8.2" font-weight="700" fill="#94A3B8">提案 C</text>
        <circle cx="262" cy="95" r="4" fill="#94A3B8" />
        ${footerBar('先独立发散再同步揭票 · 防 HiPPO', dots)}
      `;
      return svgShell('SILENT DOT VOTING (NWG)', dots, '', inner, note, false);
    },

    // ==================== DIM 2: meeting-rituals (12) ====================
    'specimen-col-mtg-silent-six-pager': (sz, note) => {
      const len = tier(sz, '2-Pager · 45m', '6-Pager · 60m', '6-Pager + 附录 · 75m');
      const inner = `
        <text x="12" y="20" font-size="8.5" font-weight="800" fill="#475569">会议时间盒分配（禁 PPT 朗读）</text>
        ${barSeg(12, 28, 96, 30, '18m 全员静音阅读', '#4F46E5')}
        ${barSeg(112, 28, 196, 30, '42m 直奔假设漏洞与决策分歧', '#0D9488')}
        ${pill(12, 72, 144, 34, '完整叙事备忘录（因果链）', '#EEF2FF', '#6366F1', '#3730A3', 8.3)}
        ${pill(164, 72, 144, 34, '全员同一信息起跑线', '#CCFBF1', '#0D9488', '#115E59', 8.3)}
        ${footerBar('把阅读时间显式放进会场前半段', len)}
      `;
      return svgShell('SILENT 6-PAGER REVIEW', len, '', inner, note, false);
    },

    'specimen-col-mtg-daily-standup-board': (sz, note) => {
      const noteCap = tier(sz, '6人 · 10m 走板', '9人 · 15m 走板', '拆分多小队 (禁百人站会)');
      const inner = `
        <text x="12" y="18" font-size="8.5" font-weight="800" fill="#0F766E">← 从右向左扫描看板（只解卡点）</text>
        ${pill(12, 26, 68, 72, 'Todo\n(跳过)', '#F8FAFC', '#CBD5E1', '#94A3B8', 8.2)}
        ${pill(88, 26, 68, 72, 'Doing\nWIP=3', '#EEF2FF', '#6366F1', '#3730A3', 8.2)}
        ${pill(164, 26, 68, 72, 'Review\n卡 3 天!', '#FEF3C7', '#D97706', '#92400E', 8.2)}
        ${pill(240, 26, 68, 72, 'Deploy\n优先推上线', '#D1FAE5', '#059669', '#065F46', 8.2)}
        ${arrow(240, 108, 96, 108, '#0D9488')}
        ${footerBar('深水问题记入 Parking Lot 会后聊', noteCap, sz === 'large')}
      `;
      return svgShell('WALK-THE-BOARD STANDUP', tier(sz, '10 MIN', '15 MIN', 'SPLIT SQUADS'), sz === 'large' ? 'amber' : 'teal', inner, note, false);
    },

    'specimen-col-mtg-weekly-mbr-metrics': (sz, note) => {
      const scope = tier(sz, '5 核心指标 · 30m', '12 指标 · 45m WBR', '多线仪表盘 · 60m');
      const inner = `
        ${pill(12, 16, 88, 42, '输入指标 A\n+4.2% (跳过)', '#ECFDF5', '#10B981', '#065F46', 8.2)}
        ${pill(110, 16, 98, 42, '输入指标 B\n-11.8% 深挖!', '#FFE4E6', '#E11D48', '#9F1239', 8.3)}
        ${pill(218, 16, 90, 42, '输出指标 C\n持平 (跳过)', '#F1F5F9', '#94A3B8', '#475569', 8.2)}
        ${arrow(159, 58, 159, 72, '#E11D48')}
        ${pill(12, 74, 296, 32, '80% 时间聚焦异常波动根因 + 单一 Owner 纠偏动作', '#FEF3C7', '#D97706', '#92400E', 8.3)}
        ${footerBar('同口径周度巡检 · 跳过绿灯项', scope)}
      `;
      return svgShell('WEEKLY BUSINESS REVIEW', scope, 'amber', inner, note, false);
    },

    'specimen-col-mtg-design-critique-framed': (sz, note) => {
      const cap = tier(sz, '3人 · 20m 评审', '6人 · 30m 评审', '跨组代表 · 40m');
      const inner = `
        ${barSeg(12, 18, 94, 24, '30% 概念骨架', '#4F46E5')}
        ${barSeg(112, 18, 94, 24, '60% 交互流', '#0D9488')}
        ${barSeg(212, 18, 96, 24, '90% 视觉细节', '#94A3B8')}
        ${pill(12, 54, 144, 52, '展示者先框定：\n阶段 + 用户目标\n+ 要/不要哪类反馈', '#EEF2FF', '#6366F1', '#3730A3', 8.2)}
        ${arrow(156, 80, 166, 80, '#0D9488')}
        ${pill(168, 54, 140, 52, '评审人规则：\n只诊断用户问题\n不抢鼠标指像素', '#ECFDF5', '#10B981', '#065F46', 8.2)}
        ${footerBar('30% 阶段严禁争论按钮圆角颜色', cap)}
      `;
      return svgShell('FRAMED DESIGN CRITIQUE', cap, 'teal', inner, note, false);
    },

    'specimen-col-mtg-blameless-postmortem': (sz, note) => {
      const sla = tier(sz, '24h 轻复盘', '48h 标准复盘', '72h 跨组 COE');
      const inner = `
        <line x1="18" y1="36" x2="302" y2="36" stroke="#4F46E5" stroke-width="2" />
        <circle cx="36" cy="36" r="5" fill="#E11D48" />
        <circle cx="122" cy="36" r="5" fill="#D97706" />
        <circle cx="206" cy="36" r="5" fill="#0D9488" />
        <circle cx="286" cy="36" r="5" fill="#059669" />
        <text x="36" y="22" text-anchor="middle" font-size="8" font-weight="700" fill="#BE123C">告警触发</text>
        <text x="122" y="22" text-anchor="middle" font-size="8" font-weight="700" fill="#B45309">定位止血</text>
        <text x="206" y="22" text-anchor="middle" font-size="8" font-weight="700" fill="#0F766E">服务恢复</text>
        <text x="286" y="22" text-anchor="middle" font-size="8" font-weight="700" fill="#047857">护栏落地</text>
        ${pill(12, 58, 140, 48, '追问系统缺失：\n为何允许单点误操作\n酿成全局故障？', '#EEF2FF', '#6366F1', '#3730A3', 8.2)}
        ${pill(164, 58, 144, 48, 'P0/P1 工程护栏：\n自动化校验 + 灰度\n(禁止写「下次小心」)', '#ECFDF5', '#059669', '#065F46', 8.2)}
        ${footerBar('假设善意 · 客观时间线还原', sla)}
      `;
      return svgShell('BLAMELESS POSTMORTEM', sla, 'emerald', inner, note, false);
    },

    'specimen-col-mtg-sprint-retro-4ls': (sz, note) => {
      const cad = tier(sz, '双周 30m', '双周 45m', '分小队 45m + 汇总');
      const inner = `
        ${pill(12, 14, 142, 34, 'Liked · 做得顺的', '#ECFDF5', '#10B981', '#065F46', 8.5)}
        ${pill(166, 14, 142, 34, 'Learned · 新认知', '#EEF2FF', '#6366F1', '#3730A3', 8.5)}
        ${pill(12, 54, 142, 34, 'Lacked · 缺失卡点', '#FEF3C7', '#D97706', '#92400E', 8.5)}
        ${pill(166, 54, 142, 34, 'Longed For · 期待', '#FCE7F3', '#DB2777', '#9D174D', 8.5)}
        ${barSeg(12, 96, 296, 20, '贴点收敛 -> 每期严控 1–2 个可执行流程小实验', '#4F46E5')}
        ${footerBar('开场先核对上期改进是否兑现', cad)}
      `;
      return svgShell('4Ls SPRINT RETROSPECTIVE', cad, '', inner, note, false);
    },

    'specimen-col-mtg-one-on-one-coaching': (sz, note) => {
      const cad = tier(sz, '每周 30m', '双周 30m', '双周 30m + 季度发展');
      const inner = `
        <text x="12" y="18" font-size="8.5" font-weight="800" fill="#4F46E5">下属主导议程 · 严禁变为进度催办会</text>
        ${barSeg(12, 26, 94, 28, '10m 情绪与卡点', '#0D9488')}
        ${barSeg(112, 26, 94, 28, '10m 双向 SBI', '#4F46E5')}
        ${barSeg(212, 26, 96, 28, '10m 成长与授权', '#7C3AED')}
        ${pill(12, 68, 296, 38, '项目进度一律留在异步看板 · 1:1 专供高信任辅导与排雷', '#F8FAFC', '#CBD5E1', '#334155', 8.3)}
        ${footerBar('共享常驻文档 · 提前 24h 填议题', cad)}
      `;
      return svgShell('STRUCTURED 1:1 COACHING', cad, 'teal', inner, note, false);
    },

    'specimen-col-mtg-demo-day-show-tell': (sz, note) => {
      const slots = tier(sz, '3 组 × 5m = 20m', '6 组 × 5m = 35m', '8 组 × 4m + 录屏广播');
      const inner = `
        ${barSeg(12, 18, 92, 34, 'Demo #1 (5m)', '#4F46E5')}
        ${barSeg(112, 18, 92, 34, 'Demo #2 (5m)', '#0D9488')}
        ${barSeg(212, 18, 96, 34, 'Demo #3 (5m)', '#059669')}
        ${pill(12, 64, 144, 42, '硬规则：No Slides!\n只演示真能跑的成品', '#ECFDF5', '#10B981', '#065F46', 8.5)}
        ${pill(164, 64, 144, 42, '全程录屏发公开频道\n点燃真实交付文化', '#EEF2FF', '#6366F1', '#3730A3', 8.3)}
        ${footerBar('严禁把演示日变成挑刺拷问会', slots)}
      `;
      return svgShell('WEEKLY DEMO DAY', slots, 'emerald', inner, note, false);
    },

    'specimen-col-mtg-lightning-decision-jam': (sz, note) => {
      const grp = tier(sz, '4–6人 · 45m', '6–8人 · 45m', '分小组并行 · 50m');
      const inner = `
        ${barSeg(10, 18, 56, 26, '7m 痛点', '#64748B')}
        ${barSeg(70, 18, 44, 26, '4m 票', '#4F46E5')}
        ${barSeg(118, 18, 56, 26, '7m 方案', '#0D9488')}
        ${barSeg(178, 18, 66, 26, '13m 矩阵', '#D97706')}
        ${barSeg(248, 18, 62, 26, '10m 实验', '#059669')}
        <rect x="12" y="56" width="138" height="52" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <line x1="81" y1="56" x2="81" y2="108" stroke="#CBD5E1" />
        <line x1="12" y1="82" x2="150" y2="82" stroke="#CBD5E1" />
        <text x="46" y="73" text-anchor="middle" font-size="8" font-weight="800" fill="#059669">高影响/低精力</text>
        <text x="116" y="73" text-anchor="middle" font-size="7.5" fill="#64748B">长期项目</text>
        <text x="46" y="98" text-anchor="middle" font-size="7.5" fill="#94A3B8">速填</text>
        <text x="116" y="98" text-anchor="middle" font-size="7.5" fill="#E11D48">果断放弃</text>
        ${pill(160, 56, 148, 52, 'Together Alone 静音计时\n90% 时间零无效争吵\n必出 2 周验证行动项', '#EEF2FF', '#6366F1', '#3730A3', 8.2)}
        ${footerBar('45 分钟静音冲刺替代 3h 脑暴', grp)}
      `;
      return svgShell('LIGHTNING DECISION JAM', grp, '', inner, note, false);
    },

    'specimen-col-mtg-open-space-unconference': (sz, note) => {
      const rooms = tier(sz, '2 分组 · 10人', '4 分组 · 35人', '8 分组市集 · 120人');
      const inner = `
        ${pill(12, 14, 296, 26, '现场共建议程市集墙（参与者自主贴题）', '#EEF2FF', '#4F46E5', '#3730A3', 8.5)}
        ${pill(12, 50, 92, 54, 'Room A\n架构演进', '#ECFDF5', '#10B981', '#065F46', 8.3)}
        ${pill(114, 50, 92, 54, 'Room B\nAI 工作流', '#FEF3C7', '#D97706', '#92400E', 8.3)}
        ${pill(216, 50, 92, 54, 'Room C\n体验痛点', '#FCE7F3', '#DB2777', '#9D174D', 8.3)}
        ${arrow(104, 77, 114, 77, '#64748B', true)}
        ${arrow(206, 77, 216, 77, '#64748B', true)}
        ${footerBar('双脚法则：无收获即礼貌换场', rooms)}
      `;
      return svgShell('OPEN SPACE UNCONFERENCE', rooms, 'amber', inner, note, false);
    },

    'specimen-col-mtg-kickoff-working-agreement': (sz, note) => {
      const dur = tier(sz, '30m 轻契约', '60m 专项启动会', '90m 跨部章程会');
      const inner = `
        ${pill(12, 16, 142, 40, 'Goals & 成功指标\n+ 明确 Non-Goals', '#ECFDF5', '#059669', '#065F46', 8.3)}
        ${pill(166, 16, 142, 40, 'DRI 角色归属\n+ 决策升级门槛', '#EEF2FF', '#4F46E5', '#3730A3', 8.3)}
        ${pill(12, 66, 142, 40, '公开频道 & 响应 SLA', '#FEF3C7', '#D97706', '#92400E', 8.3)}
        ${pill(166, 66, 142, 40, '置顶群公告 · Day 1 落盘', '#F1F5F9', '#64748B', '#1E293B', 8.3)}
        ${footerBar('把 80% 后期扯皮消灭在 Day 1', dur)}
      `;
      return svgShell('KICKOFF WORKING AGREEMENT', dur, 'teal', inner, note, false);
    },

    'specimen-col-mtg-quarterly-okr-alignment': (sz, note) => {
      const teams = tier(sz, '2 小组 · 轻对齐', '5 职能组 · 依赖对表', '12 部门 · 季度校准');
      const inner = `
        ${pill(94, 12, 132, 26, 'Company North Star', '#4F46E5', '#3730A3', '#FFFFFF', 8.5)}
        ${arrow(130, 38, 62, 54, '#4F46E5')}
        ${arrow(160, 38, 160, 54, '#4F46E5')}
        ${arrow(190, 38, 258, 54, '#4F46E5')}
        ${pill(12, 56, 94, 46, 'Team A OKR\n(<=3 O)', '#EEF2FF', '#6366F1', '#3730A3', 8.2)}
        ${pill(113, 56, 94, 46, 'Team B OKR\n依赖 A 接口', '#FEF3C7', '#D97706', '#92400E', 8.2)}
        ${pill(214, 56, 94, 46, 'Team C OKR\n依赖 B 数据', '#ECFDF5', '#10B981', '#065F46', 8.2)}
        ${arrow(106, 80, 113, 80, '#E11D48')}
        ${arrow(207, 80, 214, 80, '#E11D48')}
        ${footerBar('核心环节：横向暴露跨组未排期依赖', teams)}
      `;
      return svgShell('QUARTERLY OKR CALIBRATION', teams, '', inner, note, false);
    },

    // ==================== DIM 3: async-documentation (12) ====================
    'specimen-col-asy-loom-video-brief': (sz, note) => {
      const save = tier(sz, '省 2.5 人时/次', '省 8 人时/次', '省 25 人时/次');
      const inner = `
        <rect x="12" y="14" width="166" height="94" rx="7" fill="#0F172A" stroke="#334155" />
        <polygon points="84,46 84,74 108,60" fill="#38BDF8" />
        <text x="95" y="96" text-anchor="middle" font-size="8.5" font-weight="700" fill="#CBD5E1">4:12 · 1.5x 异步倍速观看</text>
        ${pill(188, 16, 120, 26, '3 句文字 BLUF 摘要', '#EEF2FF', '#4F46E5', '#3730A3', 8.2)}
        ${pill(188, 48, 120, 26, '2 个明确待拍板问题', '#FEF3C7', '#D97706', '#92400E', 8.2)}
        ${pill(188, 80, 120, 26, '时间轴评论区异步反馈', '#ECFDF5', '#059669', '#065F46', 8.2)}
        ${footerBar('替代 30 分钟纯单向宣讲同步会', save)}
      `;
      return svgShell('5-MIN ASYNC VIDEO BRIEF', save, 'teal', inner, note, false);
    },

    'specimen-col-asy-handbook-first': (sz, note) => {
      const freshness = tier(sz, '10 篇核心手册', '60 篇部门手册', '500+ 篇公司 SSOT');
      const inner = `
        ${pill(104, 14, 112, 40, 'Handbook SSOT\n(唯一可检索信源)', '#4F46E5', '#3730A3', '#FFFFFF', 8.5)}
        ${arrow(60, 82, 130, 54, '#0D9488')}
        ${arrow(160, 54, 160, 80, '#4F46E5')}
        ${arrow(260, 82, 190, 54, '#D97706')}
        ${pill(12, 82, 92, 28, '1. 先改手册', '#CCFBF1', '#0D9488', '#115E59', 8.3)}
        ${pill(114, 82, 92, 28, '2. 群内贴链接', '#EEF2FF', '#6366F1', '#3730A3', 8.3)}
        ${pill(216, 82, 92, 28, '90天过期巡检', '#FEF3C7', '#D97706', '#92400E', 8.3)}
        ${footerBar('禁止在群里口头维护第二份口径', freshness)}
      `;
      return svgShell('HANDBOOK-FIRST SSOT', freshness, '', inner, note, false);
    },

    'specimen-col-asy-working-backwards-prfaq': (sz, note) => {
      const gate = tier(sz, '创始团队 1页 PR', '立项评审 PR/FAQ', 'VP 级投资闸门');
      const inner = `
        ${pill(12, 16, 94, 88, 'Step 1\n1页未来新闻稿\n(客户秒懂价值)', '#EEF2FF', '#4F46E5', '#3730A3', 8.2)}
        ${arrow(106, 60, 122, 60, '#4F46E5')}
        ${pill(124, 16, 94, 88, 'Step 2\n客户 FAQ +\n尖锐内部 ROI 问', '#FEF3C7', '#D97706', '#92400E', 8.2)}
        ${arrow(218, 60, 234, 60, '#059669')}
        ${pill(236, 16, 72, 88, 'Step 3\n通过再写\n第一行代码', '#D1FAE5', '#059669', '#065F46', 8.2)}
        ${footerBar('在纸面阶段低成本淘汰伪需求', gate)}
      `;
      return svgShell('WORKING BACKWARDS PR/FAQ', gate, 'emerald', inner, note, false);
    },

    'specimen-col-asy-async-standup-bot': (sz, note) => {
      const sla = tier(sz, '每日 2m · 1h 解堵', '每日 2m · 2h 解堵', '跨时区异步 · 4h 解堵');
      const inner = `
        <rect x="12" y="14" width="296" height="94" rx="7" fill="#FFFFFF" stroke="#CBD5E1" />
        <text x="22" y="31" font-size="9" font-weight="800" fill="#4F46E5">#squad-checkin · 09:30 Auto Thread</text>
        ${barSeg(22, 39, 84, 20, 'Done + PR链接', '#10B981')}
        ${barSeg(112, 39, 84, 20, 'Next 今日聚焦', '#6366F1')}
        ${barSeg(202, 39, 96, 20, 'Blocker @解堵人', '#E11D48')}
        <text x="22" y="78" font-size="8.2" fill="#334155">→ Lead 在线程内及时解除 Blocker，不打断全队上午深度编码</text>
        <text x="22" y="95" font-size="8.2" font-weight="700" fill="#0F766E">→ 周五自动汇总透明周报，零额外写周报负担</text>
        ${footerBar('夺回完整上午心流块', sla)}
      `;
      return svgShell('ASYNC WRITTEN CHECK-IN', sla, 'teal', inner, note, false);
    },

    'specimen-col-asy-decision-digest-log': (sz, note) => {
      const reach = tier(sz, '全员 8人 · 1m 读', '全员 35人 · 2m 读', '全公司 150人 · 2m 读');
      const inner = `
        <rect x="12" y="14" width="296" height="94" rx="7" fill="#FFFFFF" stroke="#4F46E5" stroke-width="1.3" />
        <text x="22" y="30" font-size="9" font-weight="800" fill="#3730A3">Friday Decision Digest · 第 48 期</text>
        ${pill(22, 38, 276, 20, '[已定] 切换至按用量阶梯计费 · DRI: @Lin · ADR-042', '#ECFDF5', '#34D399', '#065F46', 8)}
        ${pill(22, 62, 276, 20, '[已定] 暂停旧版同步导出 API · DRI: @Chen · RFC-19', '#EEF2FF', '#818CF8', '#3730A3', 8)}
        ${pill(22, 86, 276, 16, '消灭「怕漏消息所以每个会都旁听」的 FOMO', '#F8FAFC', '#CBD5E1', '#64748B', 7.8)}
        ${footerBar('只播报真正决策 · 禁流水账周报', reach)}
      `;
      return svgShell('WEEKLY DECISION DIGEST', reach, '', inner, note, false);
    },

    'specimen-col-asy-public-channel-default': (sz, note) => {
      const ch = tier(sz, '5 公开频道', '18 主题频道', '标准化前缀频道体系');
      const inner = `
        ${pill(12, 16, 114, 38, '私聊小窗 (DM)\n仅限 HR / 隐私', '#FFE4E6', '#FB7185', '#9F1239', 8.2)}
        ${arrow(126, 35, 152, 35, '#059669')}
        ${pill(154, 16, 154, 38, '#proj-xxx 公开频道\n+ Thread 串回复留痕', '#ECFDF5', '#059669', '#065F46', 8.3)}
        ${pill(12, 68, 92, 34, '#proj- 项目', '#EEF2FF', '#6366F1', '#3730A3', 8.3)}
        ${pill(114, 68, 92, 34, '#help- 答疑', '#CCFBF1', '#0D9488', '#115E59', 8.3)}
        ${pill(216, 68, 92, 34, '#dec- 决策', '#FEF3C7', '#D97706', '#92400E', 8.3)}
        ${footerBar('Work Out Loud · 上下文天然可检索', ch)}
      `;
      return svgShell('PUBLIC-BY-DEFAULT CHANNELS', ch, 'emerald', inner, note, false);
    },

    'specimen-col-asy-maker-schedule-blocks': (sz, note) => {
      const noMtg = tier(sz, '每周 2 天无会日', '每周三全员无会日', '周三无会 + 下午会议窗');
      const inner = `
        <text x="12" y="18" font-size="8.5" font-weight="800" fill="#475569">09:00 ────────────── 14:00 ──────── 18:00</text>
        ${barSeg(12, 26, 174, 32, '3.5h 连续创造者深度心流块 (禁止插会)', '#4F46E5')}
        ${barSeg(192, 26, 116, 32, '集中同步会议窗', '#F59E0B')}
        ${barSeg(12, 68, 296, 34, `全员契约：${noMtg}（高管以身作则不破戒）`, '#059669')}
        ${footerBar('保护 3–4h 完整创造时间块', noMtg)}
      `;
      return svgShell('MAKER SCHEDULE & NO-MEETING', noMtg, '', inner, note, false);
    },

    'specimen-col-asy-follow-the-sun-handoff': (sz, note) => {
      const tz = tier(sz, '2 时区轻接力', '亚太 ↔ 欧洲接力', 'APAC → EU → US 24h');
      const inner = `
        ${pill(12, 20, 82, 42, 'APAC 18:00\n填 4 栏交接单', '#EEF2FF', '#4F46E5', '#3730A3', 8.2)}
        ${arrow(94, 41, 118, 41, '#0D9488')}
        ${pill(120, 20, 82, 42, 'EU 09:00\n无缝接棒推进', '#CCFBF1', '#0D9488', '#115E59', 8.2)}
        ${arrow(202, 41, 224, 41, '#059669')}
        ${pill(226, 20, 82, 42, 'US 09:00\n闭环验证发布', '#D1FAE5', '#059669', '#065F46', 8.2)}
        ${pill(12, 74, 296, 32, '交接四栏：已完成 | 精确下一棒入口 | 分支链接 | 风险雷区', '#F8FAFC', '#CBD5E1', '#334155', 8.1)}
        ${footerBar('0 跨洋熬夜会 · 变时差为接力优势', tz)}
      `;
      return svgShell('FOLLOW-THE-SUN HANDOFF', tz, 'teal', inner, note, false);
    },

    'specimen-col-asy-tiered-response-sla': (sz, note) => {
      const chatSla = tier(sz, 'IM <2h · RFC 24h', 'IM <4h · RFC 48h', 'IM <4h · RFC 72h');
      const inner = `
        ${barSeg(12, 16, 296, 22, 'Tier 0 · P0 告警 / 电话 — 15 分钟内响应', '#E11D48')}
        ${barSeg(12, 43, 296, 22, `Tier 1 · 公开聊天频道 — ${tier(sz, '2h', '4h', '4h')} 内异步回复 (No-Hello)`, '#D97706')}
        ${barSeg(12, 70, 296, 22, 'Tier 2 · PR / 设计稿评审 — 24 小时内反馈', '#4F46E5')}
        ${barSeg(12, 97, 296, 20, `Tier 3 · RFC / 邮件长文 — ${tier(sz, '24h', '48h', '72h')} 深度回应`, '#0D9488')}
        ${footerBar('允许专注时段关通知 · 消灭秒回焦虑', chatSla)}
      `;
      return svgShell('TIERED COMMS SLA', chatSla, 'amber', inner, note, false);
    },

    'specimen-col-asy-readme-user-manual': (sz, note) => {
      const use = tier(sz, '全员互读 · 8人', '新搭档 Day 1 互读', '跨组合作快速对齐');
      const inner = `
        <rect x="12" y="14" width="296" height="94" rx="7" fill="#FFFFFF" stroke="#6366F1" stroke-width="1.3" />
        <text x="22" y="30" font-size="9" font-weight="800" fill="#3730A3">README.md — Working With Me (1 Page)</text>
        ${pill(22, 38, 132, 28, '高效时段：09:00–12:00', '#EEF2FF', '#818CF8', '#3730A3', 8)}
        ${pill(164, 38, 134, 28, '首选通道：公开 Thread', '#CCFBF1', '#2DD4BF', '#115E59', 8)}
        ${pill(22, 72, 132, 28, '反馈偏好：直接 SBI', '#FEF3C7', '#FBBF24', '#92400E', 8)}
        ${pill(164, 72, 134, 28, '双向适配 · 非霸道声明', '#ECFDF5', '#34D399', '#065F46', 8)}
        ${footerBar('把数月暗中试探压缩为 5 分钟', use)}
      `;
      return svgShell('PERSONAL USER MANUAL', use, '', inner, note, false);
    },

    'specimen-col-asy-pr-stacked-review': (sz, note) => {
      const sla = tier(sz, '<200 LOC · 4h 合入', '<300 LOC · 24h 合入', '堆叠分支 · CI 自动门禁');
      const inner = `
        ${pill(12, 18, 86, 42, 'Batch 1\n+140 LOC\n自检+截图', '#D1FAE5', '#059669', '#065F46', 8.1)}
        ${arrow(98, 39, 114, 39, '#059669')}
        ${pill(116, 18, 86, 42, 'Batch 2\n+180 LOC\n15m 审完', '#EEF2FF', '#4F46E5', '#3730A3', 8.1)}
        ${arrow(202, 39, 218, 39, '#4F46E5')}
        ${pill(220, 18, 88, 42, 'Batch 3\n+120 LOC\n零冲突合入', '#CCFBF1', '#0D9488', '#115E59', 8.1)}
        ${pill(12, 74, 296, 32, '对比反例：3000 行巨型 PR 导致走马观花回「LGTM」漏进 Bug', '#FFF1F2', '#FDA4AF', '#9F1239', 8.1)}
        ${footerBar('原子小批次异步评审 · 杜绝橡皮图章', sla)}
      `;
      return svgShell('STACKED SMALL-BATCH REVIEW', sla, 'emerald', inner, note, false);
    },

    'specimen-col-asy-meeting-notes-action-owner': (sz, note) => {
      const pub = tier(sz, '散会 5m 内发出', '散会 10m 内发频道', '自动同步 Jira/Linear');
      const inner = `
        <rect x="12" y="14" width="296" height="94" rx="7" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.4" />
        <text x="22" y="30" font-size="9" font-weight="800" fill="#0F766E">最后 3 分钟现场共享核对 · 3 栏闭环纪要</text>
        ${barSeg(22, 38, 86, 24, '1. 锁定结论', '#4F46E5')}
        ${barSeg(114, 38, 116, 24, '2. Who(1)+What+Date', '#059669')}
        ${barSeg(236, 38, 62, 24, '3. 遗留池', '#D97706')}
        <text x="22" y="80" font-size="8.2" fill="#334155">✓ [Action] 补压测报告 — Owner: @Wang — Due: 周四 18:00</text>
        <text x="22" y="96" font-size="8.2" fill="#E11D48">✗ 拒绝无主词：「大家跟进一下」「研发侧尽快看」</text>
        ${footerBar('禁流水账逐字稿 · 行动项必进看板', pub)}
      `;
      return svgShell('CLOSED-LOOP MEETING NOTES', pub, 'teal', inner, note, false);
    },

    // ==================== DIM 4: feedback-alignment (12) ====================
    'specimen-col-fbk-sbi-model': (sz, note) => {
      const win = tier(sz, '24h 内 1:1 交付', '48h 内 1:1 交付', '跨组 48h 事实对齐');
      const inner = `
        ${pill(12, 18, 92, 46, 'S · Situation\n具体时间地点\n周二评审会上', '#EEF2FF', '#4F46E5', '#3730A3', 8.1)}
        ${arrow(104, 41, 114, 41, '#4F46E5')}
        ${pill(116, 18, 92, 46, 'B · Behavior\n可录像客观言行\n三次打断演示', '#CCFBF1', '#0D9488', '#115E59', 8.1)}
        ${arrow(208, 41, 218, 41, '#0D9488')}
        ${pill(220, 18, 88, 46, 'I · Impact\n具体业务影响\n导致方案未讲完', '#FEF3C7', '#D97706', '#92400E', 8.1)}
        ${pill(12, 76, 296, 30, '收尾开放问：「你当时是怎么想的？」（禁猜测动机与贴标签）', '#ECFDF5', '#10B981', '#065F46', 8.2)}
        ${footerBar('替代虚伪的「表扬-批评-表扬」三明治', win)}
      `;
      return svgShell('SBI FEEDBACK MODEL', win, 'teal', inner, note, false);
    },

    'specimen-col-fbk-radical-candor': (sz, note) => {
      const focus = tier(sz, '创始人率先求批', '管理者双轴校准', '全组织直率文化基线');
      const inner = `
        <rect x="20" y="14" width="136" height="44" rx="5" fill="#FEF3C7" stroke="#FBBF24" />
        <text x="88" y="33" text-anchor="middle" font-size="8.2" font-weight="700" fill="#92400E">毁灭性同理心</text>
        <text x="88" y="47" text-anchor="middle" font-size="7.5" fill="#B45309">只关怀不指出问题</text>

        <rect x="164" y="14" width="144" height="44" rx="5" fill="#D1FAE5" stroke="#059669" stroke-width="1.6" />
        <text x="236" y="33" text-anchor="middle" font-size="8.8" font-weight="800" fill="#065F46">★ 坦诚直接关怀</text>
        <text x="236" y="47" text-anchor="middle" font-size="7.5" fill="#047857">Care + Challenge</text>

        <rect x="20" y="64" width="136" height="44" rx="5" fill="#F1F5F9" stroke="#CBD5E1" />
        <text x="88" y="83" text-anchor="middle" font-size="8.2" font-weight="700" fill="#64748B">虚伪操控</text>
        <text x="88" y="97" text-anchor="middle" font-size="7.5" fill="#94A3B8">当面不说背地捅刀</text>

        <rect x="164" y="64" width="144" height="44" rx="5" fill="#FFE4E6" stroke="#FB7185" />
        <text x="236" y="83" text-anchor="middle" font-size="8.2" font-weight="700" fill="#9F1239">恶意攻击</text>
        <text x="236" y="97" text-anchor="middle" font-size="7.5" fill="#BE123C">无关怀的冷酷羞辱</text>
        ${footerBar('纵轴：真诚关怀 · 横轴：直接挑战', focus)}
      `;
      return svgShell('RADICAL CANDOR 2x2', focus, 'emerald', inner, note, false);
    },

    'specimen-col-fbk-nvc-four-step': (sz, note) => {
      const ctx = tier(sz, '1:1 摩擦降温', '跨职能冲突修复', '高压项目关系重建');
      const inner = `
        ${barSeg(12, 24, 68, 36, '1. 观察\n(无评判)', '#4F46E5')}
        ${arrow(80, 42, 90, 42, '#4F46E5')}
        ${barSeg(92, 24, 68, 36, '2. 感受\n(非指责)', '#0D9488')}
        ${arrow(160, 42, 170, 42, '#0D9488')}
        ${barSeg(172, 24, 64, 36, '3. 需要\n(透明)', '#D97706')}
        ${arrow(236, 42, 246, 42, '#059669')}
        ${barSeg(248, 24, 60, 36, '4. 请求\n(可协商)', '#059669')}
        ${pill(12, 74, 296, 32, '例：「需求上线前改了3次，我担心质量失控，需要提前冻结范围，明天起变更能否先过评审？」', '#F8FAFC', '#CBD5E1', '#334155', 7.8)}
        ${footerBar('把情绪对抗拉回具体可协商请求', ctx)}
      `;
      return svgShell('NVC FOUR-STEP REPAIR', ctx, 'teal', inner, note, false);
    },

    'specimen-col-fbk-pyramid-bluf': (sz, note) => {
      const save = tier(sz, '30s 读懂结论', '省 50% 汇报时间', '高管 1 页速览标准');
      const inner = `
        ${pill(76, 12, 168, 30, 'BLUF: 第一句亮结论与明确诉求', '#4F46E5', '#3730A3', '#FFFFFF', 8.5)}
        ${arrow(120, 42, 60, 58, '#4F46E5')}
        ${arrow(160, 42, 160, 58, '#4F46E5')}
        ${arrow(200, 42, 260, 58, '#4F46E5')}
        ${pill(12, 60, 92, 28, '论据 1 (MECE)', '#EEF2FF', '#6366F1', '#3730A3', 8.2)}
        ${pill(114, 60, 92, 28, '论据 2 (数据)', '#CCFBF1', '#0D9488', '#115E59', 8.2)}
        ${pill(216, 60, 92, 28, '论据 3 (风险)', '#FEF3C7', '#D97706', '#92400E', 8.2)}
        ${pill(12, 94, 296, 20, '附录数据与细节链接（按需展开，不占用正文首屏）', '#F8FAFC', '#CBD5E1', '#64748B', 8)}
        ${footerBar('淘汰「铺垫半小时最后才说诉求」', save)}
      `;
      return svgShell('BLUF PYRAMID PRINCIPLE', save, '', inner, note, false);
    },

    'specimen-col-fbk-steelmanning-debate': (sz, note) => {
      const ctx = tier(sz, '技术路线 2选1', '跨组方案深度辩论', '高管战略假设对撞');
      const inner = `
        ${pill(12, 16, 126, 40, 'A 方复述 B 方方案\n的最强版本', '#EEF2FF', '#4F46E5', '#3730A3', 8.2)}
        ${arrow(138, 36, 178, 36, '#059669')}
        ${pill(180, 16, 128, 40, 'B 方点头确认：\n「比我说得还清楚」', '#D1FAE5', '#059669', '#065F46', 8.2)}
        ${arrow(160, 56, 160, 72, '#D97706')}
        ${pill(12, 74, 296, 32, '闸门通过后才允许反驳 · 精准隔离真正分歧的 2 条核心假设', '#FEF3C7', '#D97706', '#92400E', 8.2)}
        ${footerBar('消灭稻草人曲解攻击 · 寻优而非输赢', ctx)}
      `;
      return svgShell('STEELMANNING DEBATE', ctx, 'amber', inner, note, false);
    },

    'specimen-col-fbk-feedforward-coaching': (sz, note) => {
      const pace = tier(sz, '3m 同行互助', '评审前排练前馈', '全员微技能加速');
      const inner = `
        ${pill(12, 20, 114, 48, '过去已无法改变\n(不翻旧账纠缠)', '#F1F5F9', '#CBD5E1', '#94A3B8', 8.2)}
        ${arrow(126, 44, 152, 44, '#059669')}
        ${pill(154, 20, 154, 48, '面向下一次场景：\n给出 2 条具体前瞻动作\n听众只说「谢谢」', '#ECFDF5', '#059669', '#065F46', 8.2)}
        ${pill(12, 80, 296, 26, '绕过自尊防御本能 · 与复盘事实的 SBI 形成完美互补', '#EEF2FF', '#6366F1', '#3730A3', 8.1)}
        ${footerBar('Future-Focused · 零翻旧账防御', pace)}
      `;
      return svgShell('FEEDFORWARD COACHING', pace, 'emerald', inner, note, false);
    },

    'specimen-col-fbk-skip-level-listening': (sz, note) => {
      const cad = tier(sz, '扁平无需跨级', '季度 30m 倾听', '多层级季度信号网');
      const inner = `
        ${pill(104, 12, 112, 26, '二级主管 (VP/Dir)', '#4F46E5', '#3730A3', '#FFFFFF', 8.5)}
        ${pill(12, 48, 96, 26, '直属经理 (事前知情)', '#F1F5F9', '#94A3B8', '#475569', 8)}
        ${pill(104, 82, 112, 26, '一线成员 (真实信号)', '#CCFBF1', '#0D9488', '#115E59', 8.3)}
        ${arrow(160, 38, 160, 82, '#0D9488', true)}
        ${pill(224, 44, 84, 46, '80% 倾听\n严禁越级\n直接派活', '#FEF3C7', '#D97706', '#92400E', 8)}
        ${footerBar('打破高层信息茧房 · 事后脱敏反馈趋势', cad, sz === 'small')}
      `;
      return svgShell('SKIP-LEVEL LISTENING', cad, sz === 'small' ? 'amber' : 'teal', inner, note, false);
    },

    'specimen-col-fbk-stakeholder-map-sync': (sz, note) => {
      const lead = tier(sz, '会前 24h 轻同步', '会前 48h 1:1 预对齐', '会前 72h 跨部排雷');
      const inner = `
        ${pill(12, 16, 128, 44, 'T-48h 前置 1:1\n逐个消化高影响\n干系人红线异议', '#EEF2FF', '#4F46E5', '#3730A3', 8.1)}
        ${arrow(140, 38, 164, 38, '#059669')}
        ${pill(166, 16, 142, 44, 'T-0 正式评审会\n无意外惊雷 (No Surprises)\n15m 快速锁版拍板', '#D1FAE5', '#059669', '#065F46', 8.1)}
        ${pill(12, 74, 296, 32, '铁律：优先找「高影响力反对者」提前聊，绝不只找支持者取暖', '#FEF3C7', '#D97706', '#92400E', 8.1)}
        ${footerBar('把硬伤消灭在大会之前', lead)}
      `;
      return svgShell('STAKEHOLDER PRE-WIRING', lead, '', inner, note, false);
    },

    'specimen-col-fbk-psychological-safety-check': (sz, note) => {
      const cad = tier(sz, '月度 5m 脉冲', '月度 10m 趋势图', '跨组月度健康热力图');
      const inner = `
        <rect x="12" y="14" width="296" height="94" rx="7" fill="#FFFFFF" stroke="#CBD5E1" />
        <text x="22" y="30" font-size="8.8" font-weight="800" fill="#1E293B">团队红黄绿健康体温计（匿名 · 含趋势）</text>
        ${barSeg(22, 39, 86, 24, '目标清晰 🟢 ↑', '#10B981')}
        ${barSeg(114, 39, 86, 24, '敢言安全 🟡 →', '#F59E0B')}
        ${barSeg(206, 39, 92, 24, '可持续负载 🔴 ↓', '#E11D48')}
        <text x="22" y="84" font-size="8.2" font-weight="700" fill="#BE123C">→ 发现红灯当月必须承诺 1 项减负动作 · 严禁追查匿名者</text>
        <text x="22" y="99" font-size="8" fill="#64748B">趁早捕获远程/高压团队的隐性倦怠与沉默信号</text>
        ${footerBar('Spotify Squad Health Check 脉搏', cad)}
      `;
      return svgShell('TEAM SAFETY PULSE CHECK', cad, 'amber', inner, note, false);
    },

    'specimen-col-fbk-crucial-conversation-pool': (sz, note) => {
      const scope = tier(sz, '合伙人深度对齐', '跨组僵局破冰', '高危变革危机沟通');
      const inner = `
        ${pill(12, 16, 136, 34, '安全失灵信号：\n沉默退缩 / 语言攻击', '#FFE4E6', '#E11D48', '#9F1239', 8.1)}
        ${arrow(148, 33, 166, 33, '#0D9488')}
        ${pill(168, 16, 140, 34, '暂停内容 · 修复安全：\n对比说明 + 共同目标', '#CCFBF1', '#0D9488', '#115E59', 8.1)}
        ${arrow(160, 50, 160, 68, '#4F46E5')}
        ${pill(12, 70, 296, 36, 'Pool of Shared Meaning（共享意义池）：先摆事实 → 轻说推论 → 邀对方证伪', '#EEF2FF', '#4F46E5', '#3730A3', 8)}
        ${footerBar('高风险 + 强情绪 + 观点对立专用协议', scope)}
      `;
      return svgShell('CRUCIAL CONVERSATION POOL', scope, '', inner, note, false);
    },

    'specimen-col-fbk-two-tier-feedback-level': (sz, note) => {
      const cut = tier(sz, '省 40% 返工往返', '省 50% PR 评论轮次', '全研设统一批注规范');
      const inner = `
        ${barSeg(12, 16, 296, 22, '[Blocker] 存在安全/逻辑漏洞，合入前必须修复', '#E11D48')}
        ${barSeg(12, 43, 296, 22, '[Question] 需澄清设计边界或背景假设', '#D97706')}
        ${barSeg(12, 70, 296, 22, '[Suggestion] 可选优化，作者权衡后自决', '#4F46E5')}
        ${barSeg(12, 97, 296, 20, '[Nit / Praise] 细微措辞/认可，绝不阻断合入', '#10B981')}
        ${footerBar('Conventional Comments · 消除轻重猜测成本', cut)}
      `;
      return svgShell('NIT VS BLOCKER TAGGING', cut, 'emerald', inner, note, false);
    },

    'specimen-col-fbk-retro-action-accountability': (sz, note) => {
      const cap = tier(sz, '10% 迭代容量 · 1项', '12% 迭代容量 · 2项', '15% 平台改进预算');
      const inner = `
        ${pill(12, 20, 88, 46, 'Retro / 事故\n选出 Top 2', '#EEF2FF', '#4F46E5', '#3730A3', 8.2)}
        ${arrow(100, 43, 114, 43, '#0D9488')}
        ${pill(116, 20, 92, 46, '进正式看板\n占迭代工时', '#CCFBF1', '#0D9488', '#115E59', 8.2)}
        ${arrow(208, 43, 222, 43, '#059669')}
        ${pill(224, 20, 84, 46, '下期开场\n5m 首项验收', '#D1FAE5', '#059669', '#065F46', 8.2)}
        ${pill(12, 78, 296, 28, '铁律：不进正式排期、全靠业余顺手做的改进项 90% 必烂尾', '#FEF3C7', '#D97706', '#92400E', 8.1)}
        ${footerBar('重塑「提了问题真会解决」的信任闭环', cap)}
      `;
      return svgShell('RETRO ACTION CLOSED-LOOP', cap, 'teal', inner, note, false);
    },

    // ==================== DIM 5: collaboration-antipatterns (12) ====================
    'specimen-col-trp-zombie-recurring-meeting': (sz, note) => {
      const burn = tier(sz, '年烧 250 人时', '年烧 1,200 人时', '年烧 5,000+ 人时');
      const inner = `
        ${barSeg(12, 18, 66, 28, 'Wk 1 立项', '#94A3B8')}
        ${barSeg(84, 18, 66, 28, 'Wk 12 结项', '#64748B')}
        ${barSeg(156, 18, 152, 28, 'Wk 13–52 无议程惯性僵尸续命!', '#E11D48')}
        ${pill(12, 58, 144, 48, '开场互问「今天聊啥？」\n一半人静音回消息', '#FFF1F2', '#FB7185', '#9F1239', 8.2)}
        ${pill(164, 58, 144, 48, '破解：90天自动过期 +\n会前 2h 无议程即取消', '#ECFDF5', '#10B981', '#065F46', 8.2)}
        ${footerBar('ANTI-PATTERN · 日历债务黑洞', burn, true)}
      `;
      return svgShell('TRAP: ZOMBIE RECURRING MTG', burn, 'crimson', inner, note, true);
    },

    'specimen-col-trp-hippo-highest-paid': (sz, note) => {
      const loss = tier(sz, '压制 6 名一线信号', '压制 20 人真实反馈', '全组织盲目附和');
      const inner = `
        ${pill(12, 16, 120, 42, '最高职级者首句：\n「我更喜欢方案 A」', '#E11D48', '#9F1239', '#FFFFFF', 8.2)}
        ${arrow(132, 37, 158, 37, '#E11D48')}
        ${pill(160, 16, 148, 42, '全场瞬间锚定附和\n一线真实风险被迫噤声', '#FFF1F2', '#FB7185', '#9F1239', 8.2)}
        ${pill(12, 72, 296, 34, '破解：领导者最后发言 + 静音贴点投票 + 匿名事前验尸', '#ECFDF5', '#059669', '#065F46', 8.3)}
        ${footerBar('ANTI-PATTERN · 权威锚定失真', loss, true)}
      `;
      return svgShell('TRAP: HIPPO EFFECT', loss, 'crimson', inner, note, true);
    },

    'specimen-col-trp-bikeshedding-trivial': (sz, note) => {
      const waste = tier(sz, '40m 吵按钮颜色', '12人吵命名 1 小时', '大会放行核心高危项');
      const inner = `
        <text x="12" y="18" font-size="8.5" font-weight="800" fill="#9F1239">讨论时长与议题价值彻底倒挂</text>
        ${barSeg(12, 26, 48, 32, '5m 核电站', '#475569')}
        ${barSeg(64, 26, 244, 32, '55m 激烈争论自行车棚油漆颜色!', '#E11D48')}
        ${pill(12, 70, 296, 36, '破解：框定 30/60/90% 阶段 + [Nit] 标签 + 双向门授权 DRI 秒决', '#ECFDF5', '#059669', '#065F46', 8.2)}
        ${footerBar('ANTI-PATTERN · 帕金森琐碎定律', waste, true)}
      `;
      return svgShell('TRAP: BIKESHEDDING', waste, 'crimson', inner, note, true);
    },

    'specimen-col-trp-meeting-after-meeting': (sz, note) => {
      const dmg = tier(sz, '2次返工内耗', '跨 3 组各做各版', '战略执行彻底走样');
      const inner = `
        ${pill(12, 16, 134, 42, '正式会议室：\n全员点头沉默\n「没意见，挺好的」', '#F1F5F9', '#94A3B8', '#475569', 8.1)}
        ${arrow(146, 37, 166, 37, '#E11D48')}
        ${pill(168, 16, 140, 42, '散会后 3 人小群：\n「刚才那方案不行」\n暗中推翻消极执行', '#FFE4E6', '#E11D48', '#9F1239', 8.1)}
        ${pill(12, 72, 296, 34, '破解：会前 RFC/Pre-Wiring + 显式征询异议 + Disagree & Commit', '#ECFDF5', '#059669', '#065F46', 8.2)}
        ${footerBar('ANTI-PATTERN · 虚伪共识与台下拆台', dmg, true)}
      `;
      return svgShell('TRAP: MEETING AFTER MTG', dmg, 'crimson', inner, note, true);
    },

    'specimen-col-trp-cc-everyone-cya': (sz, note) => {
      const cc = tier(sz, 'CC 8人 · 噪音', 'CC 25人 · 互相留证', 'CC 60人 · 邮箱瘫痪');
      const inner = `
        ${pill(12, 16, 296, 44, `To: 1人 | CC: ${cc}（顺便抄送双方总监施压）\n正文：只是为出事时证明「我早就发邮件提醒过你」`, '#FFE4E6', '#E11D48', '#9F1239', 8.1)}
        ${pill(12, 72, 296, 34, '破解：公开频道自助订阅 + 明确单点 DRI + 联合升级阶梯', '#ECFDF5', '#059669', '#065F46', 8.2)}
        ${footerBar('ANTI-PATTERN · 防御性全员抄送', cc, true)}
      `;
      return svgShell('TRAP: CC-EVERYONE CYA', cc, 'crimson', inner, note, true);
    },

    'specimen-col-trp-fake-urgency-ping': (sz, note) => {
      const tax = tier(sz, '每日打断 4 次', '每日打断 9 次', '全天零深度心流');
      const inner = `
        ${barSeg(12, 20, 68, 28, '专注 20m', '#4F46E5')}
        ${barSeg(82, 20, 44, 28, '「在吗?」', '#E11D48')}
        ${barSeg(128, 20, 74, 28, '恢复需 23m', '#F59E0B')}
        ${barSeg(204, 20, 44, 28, '「语音?」', '#E11D48')}
        ${barSeg(250, 20, 58, 28, '心流碎裂', '#9F1239')}
        ${pill(12, 62, 296, 44, '破解：推行 No-Hello 单条完整 BLUF 消息 + 通道分级 SLA\n非 P0 故障严禁语音突袭，允许 4h 异步回复', '#ECFDF5', '#059669', '#065F46', 8.2)}
        ${footerBar('ANTI-PATTERN · 即时打断注意力税', tax, true)}
      `;
      return svgShell('TRAP: FAKE URGENCY PING', tax, 'crimson', inner, note, true);
    },

    'specimen-col-trp-consensus-paralysis': (sz, note) => {
      const loops = tier(sz, '3 轮拉锯延误 2 周', '6 轮拉锯延误 1 月', '跨季冻结错过窗口');
      const inner = `
        ${pill(12, 18, 86, 40, '方案 v1\n1人微词', '#FEF3C7', '#D97706', '#92400E', 8.2)}
        ${arrow(98, 38, 114, 38, '#E11D48')}
        ${pill(116, 18, 86, 40, '方案 v4\n平庸妥协', '#FFE4E6', '#E11D48', '#9F1239', 8.2)}
        ${arrow(202, 38, 218, 38, '#E11D48')}
        ${pill(220, 18, 88, 40, '全票未齐\n无限冻结!', '#E11D48', '#9F1239', '#FFFFFF', 8.2)}
        ${pill(12, 72, 296, 34, '破解：DACI 唯一拍板人 + 无异议同意制（Safe enough to try）', '#ECFDF5', '#059669', '#065F46', 8.2)}
        ${footerBar('ANTI-PATTERN · 苛求 100% 满意瘫痪', loops, true)}
      `;
      return svgShell('TRAP: CONSENSUS PARALYSIS', loops, 'crimson', inner, note, true);
    },

    'specimen-col-trp-status-theater-standup': (sz, note) => {
      const dur = tier(sz, '25m 轮流报工', '45m 老板点名会', '60m 全员表演疲劳');
      const inner = `
        ${pill(12, 16, 138, 44, '每人只盯主管念：\n「昨天写了3个接口，\n今天继续写…」', '#FFE4E6', '#E11D48', '#9F1239', 8.1)}
        ${arrow(150, 38, 168, 38, '#E11D48')}
        ${pill(170, 16, 138, 44, '其余队友全程走神\n真实卡点无人敢提', '#FFF1F2', '#FB7185', '#9F1239', 8.1)}
        ${pill(12, 72, 296, 34, '破解：改用 15m「从右向左走看板」解堵，或直接异步 Check-In', '#ECFDF5', '#059669', '#065F46', 8.2)}
        ${footerBar('ANTI-PATTERN · 披着敏捷外衣的点名会', dur, true)}
      `;
      return svgShell('TRAP: STATUS THEATER', dur, 'crimson', inner, note, true);
    },

    'specimen-col-trp-drive-by-feedback': (sz, note) => {
      const rework = tier(sz, '上线前返工 2 天', '整迭代推翻重做', '跨 4 组延期 1 月');
      const inner = `
        ${barSeg(12, 20, 86, 26, '30% 缺席', '#CBD5E1', '#475569')}
        ${barSeg(102, 20, 86, 26, '60% 缺席', '#CBD5E1', '#475569')}
        ${barSeg(192, 20, 116, 26, '95% 突然空降大改!', '#E11D48')}
        ${pill(12, 60, 296, 46, '海鸥管理：飞进来大叫推翻方案 → 飞走不管落地\n破解：30% 阶段强制 Pre-Wiring + RFC 截止锁版 + 新想法进下期', '#ECFDF5', '#059669', '#065F46', 8.1)}
        ${footerBar('ANTI-PATTERN · 临门一脚突袭改需求', rework, true)}
      `;
      return svgShell('TRAP: SEAGULL MANAGEMENT', rework, 'crimson', inner, note, true);
    },

    'specimen-col-trp-orphan-action-items': (sz, note) => {
      const drop = tier(sz, '60% 行动项烂尾', '80% 重复上会扯皮', '跨组零落地黑洞');
      const inner = `
        ${pill(12, 16, 296, 44, '错误纪要：「大家一起跟进一下」「研发侧尽快评估」\nOwner: 暂无 | Due Date: ASAP → 心理学上等于「没人做」', '#FFE4E6', '#E11D48', '#9F1239', 8.1)}
        ${pill(12, 72, 296, 34, '破解：散会前 3m 逐条绑定「1 个自然人 DRI + 具体截止日 + 看板卡片」', '#ECFDF5', '#059669', '#065F46', 8.1)}
        ${footerBar('ANTI-PATTERN · 责任分散孤儿清单', drop, true)}
      `;
      return svgShell('TRAP: ORPHAN ACTION ITEMS', drop, 'crimson', inner, note, true);
    },

    'specimen-col-trp-siloed-dm-decisions': (sz, note) => {
      const gap = tier(sz, '1 次前后端错位', '下游测试全凭猜谜', '多部门版本撕裂');
      const inner = `
        ${pill(12, 16, 130, 44, '2 人私聊小窗：\n「口径改一下吧」\n（零公开同步）', '#FFE4E6', '#E11D48', '#9F1239', 8.1)}
        ${arrow(142, 38, 164, 38, '#E11D48', true)}
        ${pill(166, 16, 142, 44, '设计/QA/关联研发：\n上线前才惊呼\n「何时改的逻辑？」', '#FFF1F2', '#FB7185', '#9F1239', 8.1)}
        ${pill(12, 72, 296, 34, '铁律：不在公开频道或 ADR/手册里写出来，就等于从未发生', '#ECFDF5', '#059669', '#065F46', 8.2)}
        ${footerBar('ANTI-PATTERN · 私聊暗箱决策', gap, true)}
      `;
      return svgShell('TRAP: SILOED DM DECISIONS', gap, 'crimson', inner, note, true);
    },

    'specimen-col-trp-calendar-tetris-burnout': (sz, note) => {
      const frag = tier(sz, '最大连续块 45m', '最大连续块 30m', '全天碎片零心流');
      const inner = `
        <text x="12" y="18" font-size="8.5" font-weight="800" fill="#9F1239">瑞士奶酪日历：30m 短会均匀切碎全天</text>
        ${barSeg(12, 26, 38, 28, '会', '#E11D48')}
        ${barSeg(52, 26, 26, 28, '空', '#E2E8F0', '#64748B')}
        ${barSeg(80, 26, 38, 28, '会', '#E11D48')}
        ${barSeg(120, 26, 26, 28, '空', '#E2E8F0', '#64748B')}
        ${barSeg(148, 26, 38, 28, '会', '#E11D48')}
        ${barSeg(188, 26, 26, 28, '空', '#E2E8F0', '#64748B')}
        ${barSeg(216, 26, 38, 28, '会', '#E11D48')}
        ${barSeg(256, 26, 52, 28, '熬夜干活', '#9F1239')}
        ${pill(12, 66, 296, 40, '破解：合并所有会议至下午集中窗口 + 上午 3.5h 创造者块 + 无会日', '#ECFDF5', '#059669', '#065F46', 8.2)}
        ${footerBar('ANTI-PATTERN · 俄罗斯方块日程过载', frag, true)}
      `;
      return svgShell('TRAP: CALENDAR TETRIS', frag, 'crimson', inner, note, true);
    },
  };

  window.ColSpecimens = {
    render(assetRef, options) {
      const opts = options || {};
      const teamSize = opts.teamSize || 'medium';
      const note = opts.frictionNote || '';
      const fn = RENDERERS[assetRef];
      if (!fn) {
        return svgShell(assetRef, teamSize.toUpperCase(), 'amber', `<text x="160" y="76" text-anchor="middle" font-size="11" fill="#64748B">Missing specimen: ${esc(assetRef)}</text>`, note, false);
      }
      return fn(teamSize, note);
    },
    keys: Object.keys(RENDERERS),
  };
})();

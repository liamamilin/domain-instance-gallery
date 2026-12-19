/* Language & Style Gallery — Annotated Text Specimen Renderer & Telemetry */
(function () {
  'use strict';

  const TOPIC_LABELS = {
    workplace: '母题 A · 职场决策',
    product: '母题 B · 产品发布',
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripAnnotations(raw) {
    return String(raw ?? '').replace(/\[\[([^|\[\]]+)\|([^\[\]]+)\]\]/g, '$2');
  }

  function analyzeText(raw) {
    const rawStr = String(raw ?? '');
    const marks = [];
    const re = /\[\[([^|\[\]]+)\|([^\[\]]+)\]\]/g;
    let m;
    while ((m = re.exec(rawStr)) !== null) {
      marks.push(m[1]);
    }
    const plain = stripAnnotations(rawStr);
    const charCount = plain.replace(/\s+/g, '').length;
    const sentences = plain
      .split(/[。！？!?]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    const sentenceCount = Math.max(1, sentences.length);
    const avgChars = Math.round(charCount / sentenceCount);
    return {
      charCount,
      sentenceCount,
      avgChars,
      markCount: marks.length,
      tags: marks,
    };
  }

  function formatRichText(raw) {
    const escaped = escapeHtml(raw);
    const withMarks = escaped.replace(
      /\[\[([^|\[\]]+)\|([^\[\]]+)\]\]/g,
      '<mark class="ls-mark" data-tag="$1">$2</mark>'
    );
    const paragraphs = withMarks
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);
    return paragraphs
      .map((p) => `<p>${p.replace(/\n/g, '<br>')}</p>`)
      .join('');
  }

  function render(item, topicKey, options) {
    const opts = options || {};
    const key = topicKey === 'product' ? 'product' : 'workplace';
    const raw = (item && item.specimens && item.specimens[key]) || '';
    const metrics = analyzeText(raw);
    const bodyHtml = formatRichText(raw);
    const topicLabel = opts.topicLabel || TOPIC_LABELS[key] || key;
    const detailClass = opts.isDetail ? ' is-detail' : '';

    return `
      <div class="ls-specimen-paper${detailClass}" data-topic="${escapeHtml(key)}">
        <div class="ls-specimen-header">
          <span class="ls-topic-pill">${escapeHtml(topicLabel)}</span>
          <span class="ls-mark-count">${metrics.markCount} 处技法锚点</span>
        </div>
        <div class="ls-specimen-body">${bodyHtml}</div>
        <div class="ls-specimen-metrics">
          <span>字数 <strong>${metrics.charCount}</strong></span>
          <span>句数 <strong>${metrics.sentenceCount}</strong></span>
          <span>均句长 <strong>${metrics.avgChars} 字</strong></span>
        </div>
      </div>
    `;
  }

  window.LSSpecimens = {
    render,
    stripAnnotations,
    analyzeText,
    formatRichText,
  };
})();

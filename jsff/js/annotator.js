/* ============================================================
   计算方法 · 划重点与灵感摘抄本引擎 (annotator.js)
   特性：
   1. 完美兼容 KaTeX 数学公式（原子化边界对齐 + <annotation> 无损 LaTeX 还原）
   2. 5 款雨林自然色荧光笔，支持原文持久化高亮、批注、换色、擦除、一键显隐
   3. 划词摘抄 + 自由手写公式笔记（含实时 KaTeX 预览）+ 标签/章节/颜色多维筛选
   4. 原文 <-> 摘抄本双向关联与脉冲定位跳转 + 右侧目录本页重点清单
   5. 一键导出标准 Markdown（含原生 $LaTeX$ 公式）与 JSON 备份/恢复
   ============================================================ */

(function () {
  'use strict';

  const STORAGE_KEY = 'jsff_xjtu_annotations_v1';

  const COLORS = [
    { key: 'amber',   name: '晨光琥珀', desc: '核心重点',   hex: '#f5b82e' },
    { key: 'emerald', name: '雨林嫩叶', desc: '定义定理',   hex: '#34c38f' },
    { key: 'coral',   name: '珊瑚朱砂', desc: '易错预警',   hex: '#f07167' },
    { key: 'sky',     name: '溪涧蔚蓝', desc: '推导技巧',   hex: '#38bdf8' },
    { key: 'violet',  name: '幽兰雾紫', desc: '拓展延伸',   hex: '#a78bfa' }
  ];

  const PRESET_TAGS = [
    '核心公式', '推导思路', '易错提醒', '手算技巧', '真题规律', '定义定理'
  ];

  const defaultData = {
    highlights: [],
    excerpts: [],
    showHighlights: true,
    lastColor: 'amber'
  };

  let data = loadData();
  let ui = {
    tab: 'excerpts',   // 'excerpts' | 'highlights'
    filterColor: 'all',
    filterChapter: 'all',
    filterTag: 'all',
    searchQuery: ''
  };

  // 运行时上下文
  let activeRange = null;
  let activeSelectionPayload = null;
  let activeHighlightId = null;
  let pendingPulseHighlightId = null;

  // DOM 浮层引用
  let selBarEl = null;
  let hlPopEl = null;
  let modalOverlayEl = null;
  let toastContainerEl = null;

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultData));
      const parsed = JSON.parse(raw);
      return Object.assign(JSON.parse(JSON.stringify(defaultData)), parsed, {
        highlights: Array.isArray(parsed.highlights) ? parsed.highlights : [],
        excerpts: Array.isArray(parsed.excerpts) ? parsed.excerpts : []
      });
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultData));
    }
  }

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      showToast('本地存储空间不足，建议先导出 JSON 备份', 'warn');
    }
    syncBadges();
  }

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRichContentHtml(str) {
    // 将含 $...$ / $$...$$ 的纯文本安全渲染为 HTML（保留段落换行）
    const safe = escapeHtml(str || '');
    return safe
      .replace(/\n{3,}/g, '\n\n')
      .replace(/\n/g, '<br>');
  }

  function formatDateTime(ts) {
    const d = new Date(ts || Date.now());
    const pad = n => String(n).padStart(2, '0');
    return `${d.getMonth() + 1}月${d.getDate()}日 ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function colorMeta(key) {
    return COLORS.find(c => c.key === key) || COLORS[0];
  }

  function getAppContext() {
    if (window.JSFF_APP && typeof window.JSFF_APP.getContext === 'function') {
      return window.JSFF_APP.getContext();
    }
    return { route: 'home', pageKey: 'home', pageTitle: '学习总览', examIdx: null };
  }

  function renderMathSafe(el) {
    if (window.JSFF_APP && typeof window.JSFF_APP.renderMath === 'function') {
      window.JSFF_APP.renderMath(el);
    } else if (typeof renderMathInElement === 'function' && el) {
      renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false,
        strict: false
      });
    }
  }

  // ==================== KaTeX 原子化与选区定位引擎 ====================

  function getKatexRoot(node) {
    const el = node && node.nodeType === 1 ? node : (node && node.parentElement);
    if (!el || !el.closest) return null;
    return el.closest('.katex-display') || el.closest('.katex');
  }

  function getKatexTex(katexEl) {
    if (!katexEl) return '';
    const ann = katexEl.querySelector('annotation[encoding="application/x-tex"]');
    if (ann && ann.textContent) return ann.textContent.trim();
    return (katexEl.textContent || '').trim();
  }

  function snapRangeToKatex(range) {
    const r = range.cloneRange();
    const startK = getKatexRoot(r.startContainer);
    if (startK) {
      try { r.setStartBefore(startK); } catch (e) {}
    }
    const endK = getKatexRoot(r.endContainer);
    if (endK) {
      try { r.setEndAfter(endK); } catch (e) {}
    }
    return r;
  }

  function isSkippedElement(el) {
    if (!el || el.nodeType !== 1) return false;
    const tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'BUTTON' || tag === 'INPUT' ||
        tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'CANVAS' || tag === 'SVG') {
      return true;
    }
    if (el.classList.contains('demo-controls') ||
        el.classList.contains('example-actions') ||
        el.classList.contains('quiz-input-row') ||
        el.classList.contains('stepper-actions') ||
        el.classList.contains('exam-toolbar') ||
        el.classList.contains('exam-era-bar') ||
        el.classList.contains('exam-year-grid') ||
        el.classList.contains('ch-footer-nav') ||
        el.classList.contains('hl-ignore')) {
      return true;
    }
    return false;
  }

  // 将容器内的可标注内容收集为线性原子片列表（文本节点 + 完整 KaTeX 节点）
  function collectAnnotatableSegments(container) {
    const segments = [];
    let cursor = 0;

    function walk(node) {
      if (!node) return;
      if (node.nodeType === 3) { // TEXT_NODE
        const val = node.nodeValue || '';
        if (val.length > 0) {
          segments.push({
            type: 'text',
            node,
            text: val,
            start: cursor,
            end: cursor + val.length
          });
          cursor += val.length;
        }
        return;
      }
      if (node.nodeType !== 1) return;
      if (isSkippedElement(node)) return;

      // KaTeX 原子保护：绝不进入内部拆解
      if (node.classList.contains('katex-display') || node.classList.contains('katex')) {
        const tex = getKatexTex(node);
        const token = `⟦${tex}⟧`;
        segments.push({
          type: 'katex',
          node,
          isDisplay: node.classList.contains('katex-display'),
          tex,
          text: token,
          start: cursor,
          end: cursor + token.length
        });
        cursor += token.length;
        return;
      }

      const children = node.childNodes;
      for (let i = 0; i < children.length; i++) {
        walk(children[i]);
      }
    }

    walk(container);
    const fullText = segments.map(s => s.text).join('');
    return { segments, fullText };
  }

  // 查找 Range 所属的最佳锚点容器（带稳定 id 的卡片/章节/题目）
  function findAnchorContainer(range, pageRoot) {
    let el = range.commonAncestorContainer;
    if (el.nodeType !== 1) el = el.parentElement;
    while (el && el !== pageRoot) {
      if (el.id && (
        el.classList.contains('section-block') ||
        el.classList.contains('exam-q') ||
        el.classList.contains('card') ||
        el.classList.contains('ch-header') ||
        el.classList.contains('chapter-roadmap') ||
        el.classList.contains('hero-card')
      )) {
        return el;
      }
      el = el.parentElement;
    }
    return pageRoot;
  }

  // 提取当前容器的人类可读来源标题
  function getSourceLabel(containerEl, ctx) {
    let sub = '';
    if (containerEl && containerEl.id && containerEl.id !== 'page-root') {
      const h = containerEl.querySelector(':scope > .section-head h3, :scope > .exam-q-head strong, :scope > .card-title span:first-child, :scope > h2, :scope > h3, :scope > .roadmap-head h3');
      if (h && h.textContent) {
        sub = h.textContent.replace(/\s+/g, ' ').trim();
        if (sub.length > 32) sub = sub.slice(0, 32) + '…';
      }
    }
    if (sub && ctx.pageTitle && !sub.includes(ctx.pageTitle)) {
      return `${ctx.pageTitle} · ${sub}`;
    }
    return sub || ctx.pageTitle || '计算方法课程';
  }

  // 从对齐后的 Range 无损提取含原生 $LaTeX$ 的干净摘抄文本
  function extractCleanLatexFromRange(snappedRange) {
    const frag = snappedRange.cloneContents();
    const holder = document.createElement('div');
    holder.appendChild(frag);

    // 清除按钮等非正文交互元素
    holder.querySelectorAll('button, input, textarea, select, canvas, .example-actions, .quiz-input-row, .stepper-actions').forEach(n => n.remove());

    // 先替换块级公式 .katex-display
    holder.querySelectorAll('.katex-display').forEach(kd => {
      const tex = getKatexTex(kd);
      kd.replaceWith(document.createTextNode(`\n$$${tex}$$\n`));
    });
    // 再替换行内公式 .katex
    holder.querySelectorAll('.katex').forEach(k => {
      const tex = getKatexTex(k);
      k.replaceWith(document.createTextNode(`$${tex}$`));
    });

    // 保留合理的块级换行
    const blockTags = new Set(['P', 'DIV', 'LI', 'TR', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'BLOCKQUOTE']);
    const lines = [];
    let buf = '';

    function flush() {
      const trimmed = buf.replace(/[ \t]+/g, ' ').trim();
      if (trimmed) lines.push(trimmed);
      buf = '';
    }

    function walk(node) {
      if (node.nodeType === 3) {
        buf += node.nodeValue || '';
        return;
      }
      if (node.nodeType !== 1) return;
      if (node.tagName === 'BR') {
        flush();
        return;
      }
      const isBlock = blockTags.has(node.tagName);
      if (isBlock) flush();
      if (node.tagName === 'LI') buf += '• ';
      const kids = node.childNodes;
      for (let i = 0; i < kids.length; i++) {
        walk(kids[i]);
      }
      if (node.tagName === 'TD' || node.tagName === 'TH') {
        buf += '  |  ';
      }
      if (isBlock) flush();
    }

    walk(holder);
    flush();

    return lines
      .join('\n')
      .replace(/\s*\|\s*$/gm, '')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  // 计算选区在容器线性指纹中的 [startOffset, endOffset)
  function computeOffsetsInContainer(snappedRange, container) {
    const { segments, fullText } = collectAnnotatableSegments(container);
    let startOffset = -1;
    let endOffset = -1;

    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      try {
        if (!snappedRange.intersectsNode(seg.node)) continue;
      } catch (e) {
        continue;
      }

      if (seg.type === 'katex') {
        if (startOffset === -1) startOffset = seg.start;
        endOffset = seg.end;
      } else {
        let localStart = 0;
        let localEnd = seg.text.length;
        if (seg.node === snappedRange.startContainer) {
          localStart = Math.max(0, Math.min(snappedRange.startOffset, seg.text.length));
        }
        if (seg.node === snappedRange.endContainer) {
          localEnd = Math.max(0, Math.min(snappedRange.endOffset, seg.text.length));
        }
        if (localEnd > localStart) {
          if (startOffset === -1) startOffset = seg.start + localStart;
          endOffset = seg.start + localEnd;
        }
      }
    }

    if (startOffset === -1 || endOffset <= startOffset) return null;
    const exact = fullText.slice(startOffset, endOffset);
    const prefix = fullText.slice(Math.max(0, startOffset - 28), startOffset);
    const suffix = fullText.slice(endOffset, Math.min(fullText.length, endOffset + 28));
    return { startOffset, endOffset, exact, prefix, suffix };
  }

  // 根据指纹在容器内重新寻找最精确的偏移位置
  function findBestMatchOffset(fullText, exact, prefix, suffix) {
    if (!exact || !fullText) return -1;
    const candidates = [];
    let pos = fullText.indexOf(exact);
    while (pos !== -1) {
      candidates.push(pos);
      pos = fullText.indexOf(exact, pos + 1);
    }
    if (candidates.length === 0) return -1;
    if (candidates.length === 1) return candidates[0];

    let bestPos = candidates[0];
    let bestScore = -1;
    for (const c of candidates) {
      let score = 0;
      const pre = fullText.slice(Math.max(0, c - (prefix || '').length), c);
      const suf = fullText.slice(c + exact.length, c + exact.length + (suffix || '').length);
      if (prefix) {
        for (let k = 1; k <= Math.min(prefix.length, pre.length); k++) {
          if (prefix[prefix.length - k] === pre[pre.length - k]) score += 2;
          else break;
        }
      }
      if (suffix) {
        for (let k = 0; k < Math.min(suffix.length, suf.length); k++) {
          if (suffix[k] === suf[k]) score += 2;
          else break;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestPos = c;
      }
    }
    return bestPos;
  }

  // 把指定字符区间 [startOffset, endOffset) 的原子片安全包裹为 <mark>
  function applyMarkToOffsets(container, startOffset, endOffset, hl) {
    const { segments } = collectAnnotatableSegments(container);
    const targetSlices = [];

    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      if (seg.end <= startOffset || seg.start >= endOffset) continue;
      if (seg.type === 'katex') {
        targetSlices.push({ type: 'katex', node: seg.node, isDisplay: seg.isDisplay });
      } else {
        const s = Math.max(0, startOffset - seg.start);
        const e = Math.min(seg.text.length, endOffset - seg.start);
        if (e > s && seg.text.slice(s, e).trim().length > 0) {
          targetSlices.push({ type: 'text', node: seg.node, start: s, end: e });
        } else if (e > s && targetSlices.length > 0) {
          // 保留段间空白的视觉连贯性
          targetSlices.push({ type: 'text', node: seg.node, start: s, end: e });
        }
      }
    }

    if (!targetSlices.length) return [];
    const createdMarks = [];

    // 倒序包裹避免同父节点 splitText 影响前序索引
    for (let i = targetSlices.length - 1; i >= 0; i--) {
      const sl = targetSlices[i];
      const mark = document.createElement('mark');
      mark.className = `user-hl hl-${hl.color || 'amber'}`;
      mark.dataset.hlId = hl.id;
      if (hl.note) mark.title = `批注：${hl.note}`;

      if (sl.type === 'katex') {
        if (sl.isDisplay) mark.classList.add('hl-block');
        mark.classList.add('hl-katex');
        const parent = sl.node.parentNode;
        if (parent) {
          // 如果该公式已被同 id 包裹则跳过
          if (parent.matches && parent.matches(`mark.user-hl[data-hl-id="${hl.id}"]`)) continue;
          parent.insertBefore(mark, sl.node);
          mark.appendChild(sl.node);
          createdMarks.unshift(mark);
        }
      } else {
        const textNode = sl.node;
        if (!textNode.parentNode) continue;
        let midNode = textNode;
        if (sl.end < midNode.nodeValue.length) {
          midNode.splitText(sl.end);
        }
        if (sl.start > 0) {
          midNode = midNode.splitText(sl.start);
        }
        midNode.parentNode.insertBefore(mark, midNode);
        mark.appendChild(midNode);
        createdMarks.unshift(mark);
      }
    }

    // 合并同一父节点下紧邻的非块级同 ID 高亮标签，消除行内文字与公式之间的分段割裂感
    const mergedMarks = [];
    for (let i = 0; i < createdMarks.length; i++) {
      const cur = createdMarks[i];
      const prev = mergedMarks[mergedMarks.length - 1];
      if (prev && !prev.classList.contains('hl-block') && !cur.classList.contains('hl-block') &&
          prev.parentNode && prev.parentNode === cur.parentNode && prev.nextSibling === cur) {
        while (cur.firstChild) prev.appendChild(cur.firstChild);
        cur.remove();
        if (cur.classList.contains('hl-katex')) prev.classList.add('hl-katex');
      } else {
        mergedMarks.push(cur);
      }
    }

    syncHighlightMarkBadge(hl.id, mergedMarks);
    return mergedMarks;
  }

  function syncHighlightMarkBadge(hlId, marksOpt) {
    const hl = data.highlights.find(h => h.id === hlId);
    const marks = marksOpt || Array.from(document.querySelectorAll(`mark.user-hl[data-hl-id="${hlId}"]`));
    if (!marks.length) return;
    const hasMeta = !!(hl && (hl.note || hl.excerptId));
    const inlineMarks = marks.filter(m => !m.classList.contains('hl-block'));
    marks.forEach((m, idx) => {
      if (hl) {
        m.className = `user-hl hl-${hl.color || 'amber'}` +
          (m.classList.contains('hl-katex') ? ' hl-katex' : '') +
          (m.classList.contains('hl-block') ? ' hl-block' : '');
        m.title = hl.note ? `批注：${hl.note}` : (hl.excerptId ? '已收入摘抄本 · 点击管理' : '点击换色、批注或摘抄');
      }
      if (m.classList.contains('hl-block')) {
        delete m.dataset.hlEdge;
      } else {
        const ii = inlineMarks.indexOf(m);
        if (inlineMarks.length <= 1) m.dataset.hlEdge = 'both';
        else if (ii === 0) m.dataset.hlEdge = 'start';
        else if (ii === inlineMarks.length - 1) m.dataset.hlEdge = 'end';
        else m.dataset.hlEdge = 'mid';
      }
      if (hasMeta && idx === marks.length - 1) {
        m.dataset.hasMeta = hl.excerptId ? 'excerpt' : 'note';
      } else {
        delete m.dataset.hasMeta;
      }
    });
  }

  function unwrapHighlightInDOM(hlId) {
    const marks = Array.from(document.querySelectorAll(`mark.user-hl[data-hl-id="${hlId}"]`));
    const parents = new Set();
    marks.forEach(m => {
      const p = m.parentNode;
      if (!p) return;
      parents.add(p);
      while (m.firstChild) {
        p.insertBefore(m.firstChild, m);
      }
      p.removeChild(m);
    });
    parents.forEach(p => {
      try { p.normalize(); } catch (e) {}
    });
  }

  // 在当前页面还原所有持久化高亮
  function restoreHighlights(root) {
    const pageRoot = root || document.getElementById('page-root');
    if (!pageRoot) return;
    const ctx = getAppContext();
    document.body.classList.toggle('highlights-hidden', !data.showHighlights);

    const list = data.highlights.filter(h => h.pageKey === ctx.pageKey);
    list.forEach(hl => {
      // 避免重复包裹
      if (pageRoot.querySelector(`mark.user-hl[data-hl-id="${hl.id}"]`)) {
        syncHighlightMarkBadge(hl.id);
        return;
      }
      const container = (hl.containerId && hl.containerId !== 'page-root' && document.getElementById(hl.containerId)) || pageRoot;
      const { fullText } = collectAnnotatableSegments(container);
      const pos = findBestMatchOffset(fullText, hl.exact, hl.prefix, hl.suffix);
      if (pos !== -1) {
        applyMarkToOffsets(container, pos, pos + hl.exact.length, hl);
      }
    });

    renderTocHighlightsPanel();

    // 若是从笔记本/高亮总览跳转过来的定位请求，执行滚动脉冲动画
    if (pendingPulseHighlightId) {
      const targetId = pendingPulseHighlightId;
      pendingPulseHighlightId = null;
      setTimeout(() => scrollToHighlight(targetId), 120);
    }
  }

  function scrollToHighlight(hlId) {
    const marks = document.querySelectorAll(`mark.user-hl[data-hl-id="${hlId}"]`);
    if (!marks.length) return;
    // 如果高亮位于折叠的 <details> 或隐藏的 .example-sol 内，自动展开！
    const first = marks[0];
    let p = first.parentElement;
    while (p) {
      if (p.tagName === 'DETAILS' && !p.open) p.open = true;
      if (p.classList && p.classList.contains('example-sol') && !p.classList.contains('show')) {
        p.classList.add('show');
      }
      if (p.classList && p.classList.contains('stepper-step') && p.classList.contains('hidden')) {
        p.classList.remove('hidden');
      }
      p = p.parentElement;
    }

    // 如果用户关了高亮显隐，临时提示并打开
    if (!data.showHighlights) {
      data.showHighlights = true;
      document.body.classList.remove('highlights-hidden');
      syncBadges();
    }

    first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    marks.forEach(m => {
      m.classList.remove('hl-pulse');
      void m.offsetWidth;
      m.classList.add('hl-pulse');
    });
    setTimeout(() => {
      marks.forEach(m => m.classList.remove('hl-pulse'));
    }, 2200);
  }

  // ==================== 创建高亮 & 摘抄核心操作 ====================

  function createHighlightFromPayload(payload, color, noteText, linkedExcerptId) {
    const hl = {
      id: uid('hl'),
      pageKey: payload.pageKey,
      route: payload.route,
      examIdx: payload.examIdx,
      containerId: payload.containerId,
      sourceLabel: payload.sourceLabel,
      exact: payload.exact,
      prefix: payload.prefix,
      suffix: payload.suffix,
      richLatex: payload.richLatex,
      color: color || data.lastColor || 'amber',
      note: (noteText || '').trim(),
      excerptId: linkedExcerptId || null,
      createdAt: Date.now()
    };

    const container = (hl.containerId && hl.containerId !== 'page-root' && document.getElementById(hl.containerId))
      || document.getElementById('page-root');
    if (container) {
      const { fullText } = collectAnnotatableSegments(container);
      const pos = findBestMatchOffset(fullText, hl.exact, hl.prefix, hl.suffix);
      if (pos !== -1) {
        applyMarkToOffsets(container, pos, pos + hl.exact.length, hl);
      }
    }

    data.lastColor = hl.color;
    data.highlights.unshift(hl);
    saveData();
    renderTocHighlightsPanel();
    return hl;
  }

  function autoTitleFromContent(text) {
    const plain = String(text || '')
      .replace(/\$\$[\s\S]*?\$\$/g, ' [公式] ')
      .replace(/\$[^$]+\$/g, ' [公式] ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!plain) return '数学公式摘抄';
    const firstSentence = plain.split(/[。！？；\n]/)[0] || plain;
    return firstSentence.length > 26 ? firstSentence.slice(0, 26) + '…' : firstSentence;
  }

  function saveExcerptRecord(record, existingId) {
    if (existingId) {
      const idx = data.excerpts.findIndex(e => e.id === existingId);
      if (idx !== -1) {
        data.excerpts[idx] = Object.assign({}, data.excerpts[idx], record, { updatedAt: Date.now() });
        // 同步关联高亮颜色
        const ex = data.excerpts[idx];
        if (ex.highlightId) {
          const hl = data.highlights.find(h => h.id === ex.highlightId);
          if (hl) {
            hl.color = ex.color;
            if (ex.note && !hl.note) hl.note = ex.note;
            syncHighlightMarkBadge(hl.id);
          }
        }
        saveData();
        return data.excerpts[idx];
      }
    }
    const item = Object.assign({
      id: uid('ex'),
      title: autoTitleFromContent(record.content),
      content: '',
      note: '',
      color: data.lastColor || 'amber',
      tags: [],
      pinned: false,
      pageKey: '',
      route: 'home',
      examIdx: null,
      anchorId: '',
      highlightId: null,
      sourceLabel: '自由手写笔记',
      createdAt: Date.now(),
      updatedAt: Date.now()
    }, record);
    data.excerpts.unshift(item);
    data.lastColor = item.color;
    saveData();
    return item;
  }

  function deleteHighlight(hlId) {
    const idx = data.highlights.findIndex(h => h.id === hlId);
    if (idx === -1) return;
    const hl = data.highlights[idx];
    unwrapHighlightInDOM(hlId);
    data.highlights.splice(idx, 1);
    // 解除摘抄中的 highlightId 关联（保留摘抄卡片本身）
    if (hl.excerptId) {
      const ex = data.excerpts.find(e => e.id === hl.excerptId);
      if (ex && ex.highlightId === hlId) ex.highlightId = null;
    }
    saveData();
    renderTocHighlightsPanel();
  }

  function deleteExcerpt(exId) {
    const idx = data.excerpts.findIndex(e => e.id === exId);
    if (idx === -1) return;
    const ex = data.excerpts[idx];
    data.excerpts.splice(idx, 1);
    if (ex.highlightId) {
      const hl = data.highlights.find(h => h.id === ex.highlightId);
      if (hl && hl.excerptId === exId) {
        hl.excerptId = null;
        syncHighlightMarkBadge(hl.id);
      }
    }
    saveData();
  }

  // ==================== 浮层 1：划词浮动磨砂工具条 ====================

  function ensureOverlays() {
    if (!selBarEl) {
      selBarEl = document.createElement('div');
      selBarEl.id = 'annot-sel-bar';
      selBarEl.className = 'annot-sel-bar hidden';
      selBarEl.innerHTML = `
        <div class="annot-swatches" role="group" aria-label="荧光笔颜色">
          ${COLORS.map(c => `
            <button type="button" class="annot-swatch swatch-${c.key}" data-hl-color="${c.key}" title="荧光高亮：${c.name}（${c.desc}）">
              <span class="swatch-dot" style="background:${c.hex};"></span>
            </button>
          `).join('')}
        </div>
        <span class="annot-divider"></span>
        <button type="button" class="annot-action-btn annot-btn-excerpt" data-sel-act="excerpt" title="摘抄并添加批注与标签">
          <span>✍️ 摘抄</span>
        </button>
        <button type="button" class="annot-action-btn annot-btn-quick" data-sel-act="quick" title="一键静默摘抄并高亮">
          <span>⚡ 速摘</span>
        </button>
      `;
      document.body.appendChild(selBarEl);

      // 防止点击工具条时清空选区
      selBarEl.addEventListener('mousedown', e => e.preventDefault());
      selBarEl.addEventListener('click', e => {
        const colorBtn = e.target.closest('[data-hl-color]');
        if (colorBtn && activeSelectionPayload) {
          const color = colorBtn.dataset.hlColor;
          createHighlightFromPayload(activeSelectionPayload, color, '', null);
          clearBrowserSelection();
          hideSelectionBar();
          showToast(`已用「${colorMeta(color).name}」划出重点`, 'ok');
          return;
        }
        const actBtn = e.target.closest('[data-sel-act]');
        if (actBtn && activeSelectionPayload) {
          const act = actBtn.dataset.selAct;
          const payload = activeSelectionPayload;
          clearBrowserSelection();
          hideSelectionBar();
          if (act === 'quick') {
            const color = data.lastColor || 'amber';
            const exId = uid('ex');
            const hl = createHighlightFromPayload(payload, color, '', exId);
            saveExcerptRecord({
              id: exId,
              title: autoTitleFromContent(payload.richLatex),
              content: payload.richLatex,
              note: '',
              color,
              tags: [],
              pageKey: payload.pageKey,
              route: payload.route,
              examIdx: payload.examIdx,
              anchorId: payload.containerId,
              highlightId: hl.id,
              sourceLabel: payload.sourceLabel
            });
            showToast('已速摘到重点笔记本并高亮原文', 'ok', {
              label: '去笔记本查看',
              onClick: () => navigateToNotes()
            });
          } else {
            openExcerptModal({
              mode: 'create-from-selection',
              payload
            });
          }
        }
      });
    }

    if (!hlPopEl) {
      hlPopEl = document.createElement('div');
      hlPopEl.id = 'annot-hl-popover';
      hlPopEl.className = 'annot-hl-popover hidden';
      document.body.appendChild(hlPopEl);
    }

    if (!modalOverlayEl) {
      modalOverlayEl = document.createElement('div');
      modalOverlayEl.id = 'annot-modal-overlay';
      modalOverlayEl.className = 'annot-modal-overlay hidden';
      document.body.appendChild(modalOverlayEl);
      modalOverlayEl.addEventListener('click', e => {
        if (e.target === modalOverlayEl) closeExcerptModal();
      });
    }

    if (!toastContainerEl) {
      toastContainerEl = document.createElement('div');
      toastContainerEl.id = 'annot-toast-stack';
      toastContainerEl.className = 'annot-toast-stack';
      document.body.appendChild(toastContainerEl);
    }
  }

  function clearBrowserSelection() {
    try {
      const sel = window.getSelection();
      if (sel && sel.removeAllRanges) sel.removeAllRanges();
    } catch (e) {}
  }

  function hideSelectionBar() {
    if (selBarEl) selBarEl.classList.add('hidden');
    activeRange = null;
    activeSelectionPayload = null;
  }

  function hideHighlightPopover() {
    if (hlPopEl) hlPopEl.classList.add('hidden');
    activeHighlightId = null;
  }

  function showToast(msg, tone, actionOpt) {
    ensureOverlays();
    const el = document.createElement('div');
    el.className = `annot-toast toast-${tone || 'ok'}`;
    el.innerHTML = `
      <span class="toast-msg">${escapeHtml(msg)}</span>
      ${actionOpt ? `<button type="button" class="toast-act-btn">${escapeHtml(actionOpt.label)}</button>` : ''}
    `;
    toastContainerEl.appendChild(el);
    if (actionOpt && typeof actionOpt.onClick === 'function') {
      const btn = el.querySelector('.toast-act-btn');
      if (btn) btn.addEventListener('click', () => {
        actionOpt.onClick();
        el.remove();
      });
    }
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 260);
    }, actionOpt ? 4200 : 2500);
  }

  function positionFloatingBox(boxEl, rect, preferAbove) {
    boxEl.classList.remove('hidden');
    boxEl.style.visibility = 'hidden';
    const bw = boxEl.offsetWidth || 280;
    const bh = boxEl.offsetHeight || 46;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pad = 12;

    let left = rect.left + rect.width / 2 - bw / 2;
    left = Math.max(pad, Math.min(vw - bw - pad, left));

    let top;
    let placedBelow = false;
    if (preferAbove) {
      top = rect.top - bh - 12;
      if (top < 68) { // 避开 topbar
        top = rect.bottom + 12;
        placedBelow = true;
      }
    } else {
      top = rect.bottom + 10;
      placedBelow = true;
      if (top + bh > vh - pad) {
        top = Math.max(68, rect.top - bh - 10);
        placedBelow = false;
      }
    }

    boxEl.style.left = `${Math.round(left)}px`;
    boxEl.style.top = `${Math.round(top)}px`;
    boxEl.classList.toggle('placed-below', placedBelow);
    boxEl.style.visibility = 'visible';
  }

  function handleSelectionChangeEvent(e) {
    // 忽略浮层内操作
    if (e && e.target && (
      e.target.closest('#annot-sel-bar') ||
      e.target.closest('#annot-hl-popover') ||
      e.target.closest('#annot-modal-overlay')
    )) {
      return;
    }

    setTimeout(() => {
      const ctx = getAppContext();
      // 在摘抄本页面内不触发原文划词浮条
      if (ctx.route === 'notes') {
        hideSelectionBar();
        return;
      }

      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
        hideSelectionBar();
        return;
      }

      const pageRoot = document.getElementById('page-root');
      if (!pageRoot) return;

      const rawRange = sel.getRangeAt(0);
      if (!pageRoot.contains(rawRange.commonAncestorContainer)) {
        hideSelectionBar();
        return;
      }

      // 忽略输入框/按钮内的选择
      const ancEl = rawRange.commonAncestorContainer.nodeType === 1
        ? rawRange.commonAncestorContainer
        : rawRange.commonAncestorContainer.parentElement;
      if (ancEl && ancEl.closest('input, textarea, select, button, .demo-controls, .quiz-input-row, .exam-year-grid')) {
        hideSelectionBar();
        return;
      }

      const snapped = snapRangeToKatex(rawRange);
      const container = findAnchorContainer(snapped, pageRoot);
      const offsets = computeOffsetsInContainer(snapped, container);
      if (!offsets || offsets.exact.trim().length < 1) {
        hideSelectionBar();
        return;
      }

      const richLatex = extractCleanLatexFromRange(snapped);
      if (!richLatex) {
        hideSelectionBar();
        return;
      }

      const rect = snapped.getBoundingClientRect();
      if (!rect || (rect.width === 0 && rect.height === 0)) {
        hideSelectionBar();
        return;
      }

      activeRange = snapped;
      activeSelectionPayload = {
        pageKey: ctx.pageKey,
        route: ctx.route,
        examIdx: ctx.examIdx,
        containerId: container.id || 'page-root',
        sourceLabel: getSourceLabel(container, ctx),
        exact: offsets.exact,
        prefix: offsets.prefix,
        suffix: offsets.suffix,
        richLatex
      };

      hideHighlightPopover();
      ensureOverlays();
      positionFloatingBox(selBarEl, rect, true);
    }, 24);
  }

  // ==================== 浮层 2：点击高亮微雕气泡 ====================

  function openHighlightPopover(markEl) {
    const hlId = markEl.dataset.hlId;
    const hl = data.highlights.find(h => h.id === hlId);
    if (!hl) return;

    ensureOverlays();
    hideSelectionBar();
    activeHighlightId = hlId;

    const linkedExcerpt = hl.excerptId ? data.excerpts.find(e => e.id === hl.excerptId) : null;

    hlPopEl.innerHTML = `
      <div class="hl-pop-head">
        <div class="annot-swatches">
          ${COLORS.map(c => `
            <button type="button" class="annot-swatch swatch-${c.key} ${hl.color === c.key ? 'active' : ''}" data-pop-color="${c.key}" title="换色：${c.name}">
              <span class="swatch-dot" style="background:${c.hex};"></span>
            </button>
          `).join('')}
        </div>
        <button type="button" class="hl-pop-close" data-pop-act="close" title="关闭">✕</button>
      </div>
      ${hl.note ? `
        <div class="hl-pop-note-preview">
          <span class="hl-pop-note-ico">💡</span>
          <span>${escapeHtml(hl.note)}</span>
        </div>
      ` : ''}
      <div class="hl-pop-note-editor hidden">
        <textarea class="hl-pop-textarea" rows="2" placeholder="写一句批注或闭卷手算提醒...">${escapeHtml(hl.note || '')}</textarea>
        <div class="hl-pop-editor-btns">
          <button type="button" class="btn-xs btn-ghost" data-pop-act="cancel-note">取消</button>
          <button type="button" class="btn-xs btn-primary" data-pop-act="save-note">保存批注</button>
        </div>
      </div>
      <div class="hl-pop-actions">
        <button type="button" class="hl-pop-btn" data-pop-act="edit-note">💬 ${hl.note ? '改批注' : '加批注'}</button>
        ${linkedExcerpt
          ? `<button type="button" class="hl-pop-btn hl-pop-btn-accent" data-pop-act="open-excerpt">📓 查看摘抄</button>`
          : `<button type="button" class="hl-pop-btn hl-pop-btn-accent" data-pop-act="to-excerpt">✍️ 收入摘抄本</button>`
        }
        <button type="button" class="hl-pop-btn hl-pop-btn-danger" data-pop-act="delete">🗑️ 擦除</button>
      </div>
    `;

    // 绑定气泡内交互
    hlPopEl.querySelectorAll('[data-pop-color]').forEach(btn => {
      btn.addEventListener('click', () => {
        const newColor = btn.dataset.popColor;
        hl.color = newColor;
        data.lastColor = newColor;
        if (linkedExcerpt) linkedExcerpt.color = newColor;
        syncHighlightMarkBadge(hl.id);
        saveData();
        renderTocHighlightsPanel();
        openHighlightPopover(markEl);
      });
    });

    hlPopEl.querySelector('[data-pop-act="close"]').addEventListener('click', hideHighlightPopover);

    hlPopEl.querySelector('[data-pop-act="edit-note"]').addEventListener('click', () => {
      const ed = hlPopEl.querySelector('.hl-pop-note-editor');
      ed.classList.toggle('hidden');
      const ta = ed.querySelector('textarea');
      if (!ed.classList.contains('hidden') && ta) {
        ta.focus();
        ta.selectionStart = ta.value.length;
      }
    });

    hlPopEl.querySelector('[data-pop-act="cancel-note"]').addEventListener('click', () => {
      hlPopEl.querySelector('.hl-pop-note-editor').classList.add('hidden');
    });

    hlPopEl.querySelector('[data-pop-act="save-note"]').addEventListener('click', () => {
      const val = (hlPopEl.querySelector('.hl-pop-textarea').value || '').trim();
      hl.note = val;
      if (linkedExcerpt && val) linkedExcerpt.note = val;
      syncHighlightMarkBadge(hl.id);
      saveData();
      renderTocHighlightsPanel();
      showToast(val ? '批注已保存' : '已清除批注', 'ok');
      openHighlightPopover(markEl);
    });

    const toExBtn = hlPopEl.querySelector('[data-pop-act="to-excerpt"]');
    if (toExBtn) {
      toExBtn.addEventListener('click', () => {
        hideHighlightPopover();
        openExcerptModal({
          mode: 'from-highlight',
          highlight: hl
        });
      });
    }

    const openExBtn = hlPopEl.querySelector('[data-pop-act="open-excerpt"]');
    if (openExBtn) {
      openExBtn.addEventListener('click', () => {
        hideHighlightPopover();
        navigateToNotes(linkedExcerpt.id);
      });
    }

    hlPopEl.querySelector('[data-pop-act="delete"]').addEventListener('click', () => {
      deleteHighlight(hl.id);
      hideHighlightPopover();
      showToast('已擦除该处高亮', 'info');
    });

    const rect = markEl.getBoundingClientRect();
    positionFloatingBox(hlPopEl, rect, false);
  }

  // ==================== 浮层 3：摘抄与手写笔记弹窗（实时公式预览） ====================

  function openExcerptModal(opts) {
    ensureOverlays();
    const mode = opts.mode || 'new-free'; // 'create-from-selection' | 'from-highlight' | 'edit' | 'new-free'
    const isEdit = mode === 'edit';
    const existing = opts.excerpt || null;
    const payload = opts.payload || null;
    const fromHl = opts.highlight || null;

    let initTitle = '';
    let initContent = '';
    let initNote = '';
    let initColor = data.lastColor || 'amber';
    let initTags = [];
    let sourceLabel = '自由手写笔记';
    let showAlsoHighlight = false;

    if (mode === 'create-from-selection' && payload) {
      initContent = payload.richLatex;
      initTitle = autoTitleFromContent(payload.richLatex);
      sourceLabel = payload.sourceLabel;
      showAlsoHighlight = true;
    } else if (mode === 'from-highlight' && fromHl) {
      initContent = fromHl.richLatex || fromHl.exact;
      initTitle = autoTitleFromContent(initContent);
      initNote = fromHl.note || '';
      initColor = fromHl.color || initColor;
      sourceLabel = fromHl.sourceLabel;
    } else if (isEdit && existing) {
      initTitle = existing.title || '';
      initContent = existing.content || '';
      initNote = existing.note || '';
      initColor = existing.color || initColor;
      initTags = Array.isArray(existing.tags) ? existing.tags.slice() : [];
      sourceLabel = existing.sourceLabel || '自由手写笔记';
    }

    const modalTitle = isEdit ? '✏️ 编辑摘抄笔记'
      : (mode === 'new-free' ? '✨ 新建手写公式笔记' : '✍️ 收入重点摘抄本');

    modalOverlayEl.innerHTML = `
      <div class="annot-modal color-accent-${initColor}" role="dialog" aria-modal="true">
        <div class="annot-modal-head">
          <div>
            <h3>${modalTitle}</h3>
            <div class="annot-modal-source">📍 来源：${escapeHtml(sourceLabel)}</div>
          </div>
          <button type="button" class="icon-btn annot-modal-close" aria-label="关闭">✕</button>
        </div>

        <div class="annot-modal-body">
          <div class="annot-field-row">
            <label class="annot-label">卡片色标</label>
            <div class="annot-color-pills">
              ${COLORS.map(c => `
                <button type="button" class="annot-color-pill ${c.key === initColor ? 'active' : ''}" data-m-color="${c.key}">
                  <span class="swatch-dot" style="background:${c.hex};"></span>
                  <span>${c.name}</span>
                  <small>${c.desc}</small>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="annot-field-row">
            <label class="annot-label" for="annot-m-title">摘抄标题</label>
            <input id="annot-m-title" type="text" class="annot-input" value="${escapeHtml(initTitle)}" placeholder="一句话概括这条重点（留空将自动提取）..." />
          </div>

          <div class="annot-field-row">
            <div class="annot-label-row">
              <label class="annot-label" for="annot-m-content">摘抄正文（完整支持 <code>$行内公式$</code> 与 <code>$$独立公式$$</code>）</label>
            </div>
            <textarea id="annot-m-content" class="annot-textarea" rows="4" placeholder="输入或微调摘抄内容，例如：Gauss-Seidel 迭代收敛的充分条件是 $A$ 严格对角占优或对称正定...">${escapeHtml(initContent)}</textarea>
            <div class="annot-live-preview-wrap">
              <div class="annot-preview-label">✨ 实时公式与排版预览</div>
              <div id="annot-m-preview" class="annot-live-preview"></div>
            </div>
          </div>

          <div class="annot-field-row">
            <label class="annot-label" for="annot-m-note">💡 个人批注 / 闭卷手算口诀（选填）</label>
            <textarea id="annot-m-note" class="annot-textarea annot-textarea-note" rows="2" placeholder="记下容易算错的符号、推导切入点或考前必背口诀...">${escapeHtml(initNote)}</textarea>
          </div>

          <div class="annot-field-row">
            <label class="annot-label">分类标签（可多选）</label>
            <div class="annot-tag-selector">
              ${PRESET_TAGS.map(t => `
                <button type="button" class="annot-tag-chip ${initTags.includes(t) ? 'active' : ''}" data-m-tag="${escapeHtml(t)}"># ${escapeHtml(t)}</button>
              `).join('')}
            </div>
          </div>

          ${showAlsoHighlight ? `
            <label class="annot-check-row">
              <input type="checkbox" id="annot-m-also-hl" checked />
              <span>同时在原文用所选荧光色高亮标注，并与本条摘抄双向关联（点击可互跳）</span>
            </label>
          ` : ''}
        </div>

        <div class="annot-modal-foot">
          <button type="button" class="btn btn-ghost annot-modal-cancel">取消</button>
          <button type="button" class="btn btn-primary" id="annot-m-save">💾 保存到摘抄本</button>
        </div>
      </div>
    `;

    const modalCard = modalOverlayEl.querySelector('.annot-modal');
    const titleInput = modalOverlayEl.querySelector('#annot-m-title');
    const contentInput = modalOverlayEl.querySelector('#annot-m-content');
    const noteInput = modalOverlayEl.querySelector('#annot-m-note');
    const previewEl = modalOverlayEl.querySelector('#annot-m-preview');
    let selectedColor = initColor;
    const selectedTags = new Set(initTags);

    function refreshPreview() {
      const val = contentInput.value.trim();
      if (!val) {
        previewEl.innerHTML = '<span style="color:var(--text-3);font-style:italic;">上方输入文字或 $LaTeX$ 公式后，此处实时渲染预览…</span>';
        return;
      }
      previewEl.innerHTML = formatRichContentHtml(val);
      renderMathSafe(previewEl);
    }

    refreshPreview();
    contentInput.addEventListener('input', refreshPreview);

    modalOverlayEl.querySelectorAll('[data-m-color]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedColor = btn.dataset.mColor;
        modalOverlayEl.querySelectorAll('[data-m-color]').forEach(b => b.classList.toggle('active', b === btn));
        modalCard.className = `annot-modal color-accent-${selectedColor}`;
      });
    });

    modalOverlayEl.querySelectorAll('[data-m-tag]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tag = btn.dataset.mTag;
        if (selectedTags.has(tag)) selectedTags.delete(tag);
        else selectedTags.add(tag);
        btn.classList.toggle('active', selectedTags.has(tag));
      });
    });

    modalOverlayEl.querySelector('.annot-modal-close').addEventListener('click', closeExcerptModal);
    modalOverlayEl.querySelector('.annot-modal-cancel').addEventListener('click', closeExcerptModal);

    modalOverlayEl.querySelector('#annot-m-save').addEventListener('click', () => {
      const content = contentInput.value.trim();
      if (!content) {
        showToast('摘抄内容不能为空', 'warn');
        contentInput.focus();
        return;
      }
      const title = titleInput.value.trim() || autoTitleFromContent(content);
      const note = noteInput.value.trim();
      const tags = Array.from(selectedTags);

      if (isEdit && existing) {
        saveExcerptRecord({ title, content, note, color: selectedColor, tags }, existing.id);
        closeExcerptModal();
        showToast('摘抄笔记已更新', 'ok');
        if (getAppContext().route === 'notes') renderNotesPage();
      } else if (mode === 'create-from-selection' && payload) {
        const alsoHl = !!modalOverlayEl.querySelector('#annot-m-also-hl')?.checked;
        const exId = uid('ex');
        let hlId = null;
        if (alsoHl) {
          const hl = createHighlightFromPayload(payload, selectedColor, note, exId);
          hlId = hl.id;
        }
        saveExcerptRecord({
          id: exId,
          title,
          content,
          note,
          color: selectedColor,
          tags,
          pageKey: payload.pageKey,
          route: payload.route,
          examIdx: payload.examIdx,
          anchorId: payload.containerId,
          highlightId: hlId,
          sourceLabel: payload.sourceLabel
        });
        closeExcerptModal();
        showToast('已收入重点摘抄本', 'ok', {
          label: '去笔记本查看',
          onClick: () => navigateToNotes(exId)
        });
      } else if (mode === 'from-highlight' && fromHl) {
        const exId = uid('ex');
        fromHl.excerptId = exId;
        fromHl.color = selectedColor;
        if (note) fromHl.note = note;
        syncHighlightMarkBadge(fromHl.id);
        saveExcerptRecord({
          id: exId,
          title,
          content,
          note,
          color: selectedColor,
          tags,
          pageKey: fromHl.pageKey,
          route: fromHl.route,
          examIdx: fromHl.examIdx,
          anchorId: fromHl.containerId,
          highlightId: fromHl.id,
          sourceLabel: fromHl.sourceLabel
        });
        closeExcerptModal();
        showToast('已关联收入重点摘抄本', 'ok', {
          label: '去笔记本查看',
          onClick: () => navigateToNotes(exId)
        });
      } else {
        const ex = saveExcerptRecord({
          title,
          content,
          note,
          color: selectedColor,
          tags,
          pageKey: 'free',
          route: 'notes',
          sourceLabel: '自由手写笔记'
        });
        closeExcerptModal();
        showToast('新笔记已创建', 'ok');
        if (getAppContext().route === 'notes') renderNotesPage();
        else navigateToNotes(ex.id);
      }
    });

    modalOverlayEl.classList.remove('hidden');
    requestAnimationFrame(() => modalOverlayEl.classList.add('open'));
    setTimeout(() => {
      if (mode === 'new-free') titleInput.focus();
      else noteInput.focus();
    }, 80);
  }

  function closeExcerptModal() {
    if (!modalOverlayEl) return;
    modalOverlayEl.classList.remove('open');
    setTimeout(() => modalOverlayEl.classList.add('hidden'), 180);
  }

  // ==================== 右侧目录栏：本页重点清单 ====================

  function renderTocHighlightsPanel() {
    const tocPanel = document.getElementById('toc-panel');
    if (!tocPanel) return;
    let sec = document.getElementById('toc-highlights-sec');
    const ctx = getAppContext();

    if (ctx.route === 'notes') {
      if (sec) sec.remove();
      return;
    }

    const pageHls = data.highlights.filter(h => h.pageKey === ctx.pageKey);
    if (!sec) {
      sec = document.createElement('div');
      sec.id = 'toc-highlights-sec';
      sec.className = 'toc-hl-section';
      tocPanel.appendChild(sec);
    }

    if (!pageHls.length) {
      sec.innerHTML = `
        <div class="toc-hl-head">
          <span>🖍️ 本页重点</span>
          <span class="toc-hl-count">0</span>
        </div>
        <div class="toc-hl-empty">拖选任意文字或公式即可高亮或摘抄</div>
      `;
      return;
    }

    sec.innerHTML = `
      <div class="toc-hl-head">
        <span>🖍️ 本页重点</span>
        <span class="toc-hl-count">${pageHls.length}</span>
      </div>
      <div class="toc-hl-list">
        ${pageHls.map(hl => {
          const cm = colorMeta(hl.color);
          const snippet = (hl.richLatex || hl.exact || '')
            .replace(/\$\$[\s\S]*?\$\$/g, ' [公式] ')
            .replace(/\$[^$]+\$/g, ' [公式] ')
            .replace(/\s+/g, ' ')
            .trim();
          return `
            <button type="button" class="toc-hl-item" data-toc-hl="${hl.id}" title="${escapeHtml(hl.note ? '批注：' + hl.note : snippet)}">
              <span class="toc-hl-dot" style="background:${cm.hex};"></span>
              <span class="toc-hl-text">${escapeHtml(snippet.slice(0, 38))}${snippet.length > 38 ? '…' : ''}</span>
              ${hl.excerptId ? '<span class="toc-hl-tag" title="已收入摘抄本">✦</span>' : ''}
            </button>
          `;
        }).join('')}
      </div>
    `;

    sec.querySelectorAll('[data-toc-hl]').forEach(btn => {
      btn.addEventListener('click', () => scrollToHighlight(btn.dataset.tocHl));
    });
  }

  // ==================== 重点摘抄本专属页面（route === 'notes'） ====================

  function chapterBucketOf(item) {
    const pk = item.pageKey || item.route || '';
    const m = pk.match(/^ch-(\d+)$/);
    if (m) return `ch-${m[1]}`;
    if (pk.startsWith('exam') || item.route === 'exams' || item.route === 'mocks') return 'exams';
    if (pk === 'formulas' || item.route === 'formulas') return 'formulas';
    return 'other';
  }

  function chapterBucketLabel(key) {
    if (key === 'all') return '全部来源';
    const m = key.match(/^ch-(\d+)$/);
    if (m) {
      const ch = window.JSFF_COURSE && window.JSFF_COURSE.chapters && window.JSFF_COURSE.chapters[parseInt(m[1], 10)];
      return ch ? `第${m[1]}章 ${ch.title}` : `第${m[1]}章`;
    }
    if (key === 'exams') return '历年真题 / 模拟卷';
    if (key === 'formulas') return '必背公式卡';
    return '自由笔记 / 总览';
  }

  function jumpToOrigin(item) {
    if (!window.JSFF_APP || typeof window.JSFF_APP.navigate !== 'function') return;
    const hlId = item.highlightId || (item.id && item.id.startsWith('hl_') ? item.id : null);
    if (hlId) pendingPulseHighlightId = hlId;
    const route = item.route || 'home';
    const anchor = item.anchorId || item.containerId || '';
    const extra = typeof item.examIdx === 'number' ? { examIdx: item.examIdx } : null;
    window.JSFF_APP.navigate(route, anchor === 'page-root' ? '' : anchor, extra);
  }

  function navigateToNotes(focusExcerptId) {
    ui.tab = 'excerpts';
    if (window.JSFF_APP && typeof window.JSFF_APP.navigate === 'function') {
      window.JSFF_APP.navigate('notes', focusExcerptId ? `note-card-${focusExcerptId}` : '');
    }
  }

  function buildMarkdownForExcerpt(ex) {
    const cm = colorMeta(ex.color);
    const tagLine = (ex.tags && ex.tags.length) ? ex.tags.map(t => `\`#${t}\``).join(' ') : '';
    let md = `### ${ex.title}\n`;
    md += `> **来源**：${ex.sourceLabel || '自由笔记'} ｜ **色标**：${cm.name}（${cm.desc}）${tagLine ? ' ｜ ' + tagLine : ''}\n\n`;
    md += `${ex.content}\n`;
    if (ex.note) {
      md += `\n**💡 个人批注**：${ex.note}\n`;
    }
    return md;
  }

  function exportAllAsMarkdown() {
    const lines = [
      `# 《计算方法》个人重点摘抄与荧光笔记`,
      `> 导出时间：${new Date().toLocaleString('zh-CN')} ｜ 共 ${data.excerpts.length} 条摘抄，${data.highlights.length} 处原文高亮`,
      ''
    ];

    if (data.excerpts.length) {
      lines.push(`## 一、精选摘抄笔记（${data.excerpts.length} 条）`, '');
      const sorted = data.excerpts.slice().sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.createdAt - a.createdAt);
      sorted.forEach(ex => {
        lines.push(buildMarkdownForExcerpt(ex), '---', '');
      });
    }

    const standaloneHls = data.highlights.filter(h => !h.excerptId);
    if (standaloneHls.length) {
      lines.push(`## 二、其余原文划重点汇总（${standaloneHls.length} 处）`, '');
      standaloneHls.forEach(hl => {
        const cm = colorMeta(hl.color);
        lines.push(`- **[${hl.sourceLabel}]**（${cm.name}）：${hl.richLatex || hl.exact}${hl.note ? `  \n  *批注：${hl.note}*` : ''}`);
      });
      lines.push('');
    }

    downloadTextFile(
      `计算方法_重点摘抄笔记_${new Date().toISOString().slice(0, 10)}.md`,
      lines.join('\n'),
      'text/markdown;charset=utf-8'
    );
    showToast('已导出 Markdown 笔记（含原生 LaTeX 公式）', 'ok');
  }

  function exportJsonBackup() {
    const payload = {
      app: 'XJTU-JSFF-Annotations',
      version: 1,
      exportedAt: new Date().toISOString(),
      data
    };
    downloadTextFile(
      `计算方法_高亮与摘抄备份_${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(payload, null, 2),
      'application/json;charset=utf-8'
    );
    showToast('已导出 JSON 备份文件，可在其他设备导入同步', 'ok');
  }

  function triggerImportJson() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.addEventListener('change', () => {
      const file = input.files && input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || '{}'));
          const src = parsed.data || parsed;
          if (!Array.isArray(src.highlights) && !Array.isArray(src.excerpts)) {
            throw new Error('格式不匹配');
          }
          // 按 id 合并去重，不覆盖已有记录
          const existingHlIds = new Set(data.highlights.map(h => h.id));
          const existingExIds = new Set(data.excerpts.map(e => e.id));
          let addedH = 0, addedE = 0;
          (src.highlights || []).forEach(h => {
            if (h && h.id && !existingHlIds.has(h.id)) {
              data.highlights.push(h);
              addedH++;
            }
          });
          (src.excerpts || []).forEach(e => {
            if (e && e.id && !existingExIds.has(e.id)) {
              data.excerpts.push(e);
              addedE++;
            }
          });
          saveData();
          renderNotesPage();
          showToast(`导入成功：新增 ${addedE} 条摘抄、${addedH} 处高亮`, 'ok');
        } catch (err) {
          showToast('导入失败：请选择本课程导出的 JSON 备份文件', 'warn');
        }
      };
      reader.readAsText(file, 'utf-8');
    });
    input.click();
  }

  function downloadTextFile(filename, text, mime) {
    const blob = new Blob([text], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function renderNotesPage(rootOpt, tocListOpt) {
    const root = rootOpt || document.getElementById('page-root');
    const tocList = tocListOpt || document.getElementById('toc-list');
    if (!root) return;

    const totalEx = data.excerpts.length;
    const totalHl = data.highlights.length;
    const annotatedCount = data.excerpts.filter(e => e.note).length +
      data.highlights.filter(h => h.note && !h.excerptId).length;
    const coveredChapters = new Set([
      ...data.excerpts.map(chapterBucketOf),
      ...data.highlights.map(chapterBucketOf)
    ].filter(k => k.startsWith('ch-'))).size;

    // 收集出现过的章节桶
    const allBuckets = Array.from(new Set([
      ...data.excerpts.map(chapterBucketOf),
      ...data.highlights.map(chapterBucketOf)
    ])).sort();

    // 过滤摘抄列表
    const q = (ui.searchQuery || '').trim().toLowerCase();
    const filteredExcerpts = data.excerpts
      .filter(ex => {
        if (ui.filterColor !== 'all' && ex.color !== ui.filterColor) return false;
        if (ui.filterChapter !== 'all' && chapterBucketOf(ex) !== ui.filterChapter) return false;
        if (ui.filterTag !== 'all' && !(ex.tags || []).includes(ui.filterTag)) return false;
        if (q) {
          const hay = `${ex.title} ${ex.content} ${ex.note} ${ex.sourceLabel} ${(ex.tags || []).join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.updatedAt - a.updatedAt);

    // 过滤全书高亮列表
    const filteredHighlights = data.highlights.filter(hl => {
      if (ui.filterColor !== 'all' && hl.color !== ui.filterColor) return false;
      if (ui.filterChapter !== 'all' && chapterBucketOf(hl) !== ui.filterChapter) return false;
      if (q) {
        const hay = `${hl.richLatex || hl.exact} ${hl.note} ${hl.sourceLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    root.innerHTML = `
      <div class="notes-hero" id="notes-top">
        <div class="notes-hero-top">
          <div>
            <div class="ch-header-meta">
              <span class="tier-tag tier-ok">✨ 支持原生 LaTeX 公式无损摘抄</span>
              <span class="tier-tag tier-ppt">原文 ↔ 笔记双向定位</span>
              <span class="tier-tag tier-tip">支持 Markdown 导出与 JSON 跨设备同步</span>
            </div>
            <h2>✍️ 重点摘抄本 &amp; 荧光手账</h2>
            <p class="notes-hero-sub">在任意课程章节、公式卡或真题中<strong>鼠标拖选文字或数学公式</strong>，即可用 5 色荧光笔在原文划重点，或一键摘抄并写下闭卷手算心得。</p>
          </div>
          <div class="notes-hero-actions">
            <button type="button" class="btn btn-primary" id="btn-new-free-note">＋ 手写公式笔记</button>
            <button type="button" class="btn btn-outline" id="btn-export-md" ${totalEx + totalHl === 0 ? 'disabled' : ''}>📥 导出 Markdown</button>
            <button type="button" class="btn btn-ghost" id="btn-export-json" title="导出本地高亮与摘抄备份">💾 备份</button>
            <button type="button" class="btn btn-ghost" id="btn-import-json" title="从 JSON 文件合并导入">📂 导入</button>
          </div>
        </div>

        <div class="notes-stat-strip">
          <div class="notes-stat-box">
            <div class="notes-stat-val">${totalEx}</div>
            <div class="notes-stat-lbl">✍️ 摘抄卡片</div>
          </div>
          <div class="notes-stat-box">
            <div class="notes-stat-val">${totalHl}</div>
            <div class="notes-stat-lbl">🖍️ 原文高亮</div>
          </div>
          <div class="notes-stat-box">
            <div class="notes-stat-val">${annotatedCount}</div>
            <div class="notes-stat-lbl">💡 个人批注</div>
          </div>
          <div class="notes-stat-box">
            <div class="notes-stat-val">${coveredChapters} / 9</div>
            <div class="notes-stat-lbl">🌿 覆盖章节</div>
          </div>
        </div>
      </div>

      <div class="notes-control-bar">
        <div class="notes-tabs">
          <button type="button" class="notes-tab ${ui.tab === 'excerpts' ? 'active' : ''}" data-notes-tab="excerpts">
            ✍️ 摘抄卡片 <span class="notes-tab-num">${totalEx}</span>
          </button>
          <button type="button" class="notes-tab ${ui.tab === 'highlights' ? 'active' : ''}" data-notes-tab="highlights">
            🖍️ 全书高亮索引 <span class="notes-tab-num">${totalHl}</span>
          </button>
        </div>

        <div class="notes-filters">
          <div class="notes-search-wrap">
            <span>🔍</span>
            <input type="text" id="notes-search-input" value="${escapeHtml(ui.searchQuery)}" placeholder="筛选摘抄内容、公式或批注..." />
          </div>

          <select id="notes-chapter-select" class="notes-select" title="按来源章节筛选">
            <option value="all" ${ui.filterChapter === 'all' ? 'selected' : ''}>全部章节与试卷</option>
            ${allBuckets.map(b => `<option value="${b}" ${ui.filterChapter === b ? 'selected' : ''}>${escapeHtml(chapterBucketLabel(b))}</option>`).join('')}
          </select>

          <div class="notes-color-filter" title="按荧光颜色筛选">
            <button type="button" class="ncf-all ${ui.filterColor === 'all' ? 'active' : ''}" data-nf-color="all">全色</button>
            ${COLORS.map(c => `
              <button type="button" class="ncf-dot ${ui.filterColor === c.key ? 'active' : ''}" data-nf-color="${c.key}" title="${c.name}（${c.desc}）">
                <span style="background:${c.hex};"></span>
              </button>
            `).join('')}
          </div>
        </div>

        ${ui.tab === 'excerpts' ? `
          <div class="notes-tag-bar">
            <button type="button" class="annot-tag-chip ${ui.filterTag === 'all' ? 'active' : ''}" data-nf-tag="all">全部标签</button>
            ${PRESET_TAGS.map(t => `
              <button type="button" class="annot-tag-chip ${ui.filterTag === t ? 'active' : ''}" data-nf-tag="${escapeHtml(t)}"># ${escapeHtml(t)}</button>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <div id="notes-stage">
        ${ui.tab === 'excerpts' ? renderExcerptsGridHTML(filteredExcerpts, totalEx) : renderHighlightsIndexHTML(filteredHighlights, totalHl)}
      </div>
    `;

    // 绑定控制栏事件
    root.querySelector('#btn-new-free-note').addEventListener('click', () => openExcerptModal({ mode: 'new-free' }));
    root.querySelector('#btn-export-md').addEventListener('click', exportAllAsMarkdown);
    root.querySelector('#btn-export-json').addEventListener('click', exportJsonBackup);
    root.querySelector('#btn-import-json').addEventListener('click', triggerImportJson);

    root.querySelectorAll('[data-notes-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.tab = btn.dataset.notesTab;
        renderNotesPage(root, tocList);
      });
    });

    const searchInput = root.querySelector('#notes-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        ui.searchQuery = searchInput.value;
        const stage = root.querySelector('#notes-stage');
        if (!stage) return;
        // 局部刷新避免搜索框失焦
        const q2 = ui.searchQuery.trim().toLowerCase();
        if (ui.tab === 'excerpts') {
          const list = data.excerpts.filter(ex => {
            if (ui.filterColor !== 'all' && ex.color !== ui.filterColor) return false;
            if (ui.filterChapter !== 'all' && chapterBucketOf(ex) !== ui.filterChapter) return false;
            if (ui.filterTag !== 'all' && !(ex.tags || []).includes(ui.filterTag)) return false;
            if (q2) {
              const hay = `${ex.title} ${ex.content} ${ex.note} ${ex.sourceLabel} ${(ex.tags || []).join(' ')}`.toLowerCase();
              if (!hay.includes(q2)) return false;
            }
            return true;
          }).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.updatedAt - a.updatedAt);
          stage.innerHTML = renderExcerptsGridHTML(list, data.excerpts.length);
        } else {
          const list = data.highlights.filter(hl => {
            if (ui.filterColor !== 'all' && hl.color !== ui.filterColor) return false;
            if (ui.filterChapter !== 'all' && chapterBucketOf(hl) !== ui.filterChapter) return false;
            if (q2) {
              const hay = `${hl.richLatex || hl.exact} ${hl.note} ${hl.sourceLabel}`.toLowerCase();
              if (!hay.includes(q2)) return false;
            }
            return true;
          });
          stage.innerHTML = renderHighlightsIndexHTML(list, data.highlights.length);
        }
        bindNotesStageEvents(stage, root, tocList);
        renderMathSafe(stage);
      });
    }

    const chSel = root.querySelector('#notes-chapter-select');
    if (chSel) {
      chSel.addEventListener('change', () => {
        ui.filterChapter = chSel.value;
        renderNotesPage(root, tocList);
      });
    }

    root.querySelectorAll('[data-nf-color]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.filterColor = btn.dataset.nfColor;
        renderNotesPage(root, tocList);
      });
    });

    root.querySelectorAll('[data-nf-tag]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.filterTag = btn.dataset.nfTag;
        renderNotesPage(root, tocList);
      });
    });

    bindNotesStageEvents(root.querySelector('#notes-stage'), root, tocList);
    renderMathSafe(root);

    // 右侧 TOC
    if (tocList) {
      const tocItems = [{ id: 'notes-top', text: '✍️ 摘抄手账总览' }];
      if (ui.tab === 'excerpts') {
        filteredExcerpts.slice(0, 22).forEach(ex => {
          tocItems.push({
            id: `note-card-${ex.id}`,
            text: (ex.pinned ? '📌 ' : '• ') + (ex.title.length > 16 ? ex.title.slice(0, 16) + '…' : ex.title)
          });
        });
      } else {
        const groups = groupHighlightsByBucket(filteredHighlights);
        Object.keys(groups).forEach(bk => {
          tocItems.push({ id: `hl-group-${bk}`, text: `${chapterBucketLabel(bk)} (${groups[bk].length})` });
        });
      }
      tocList.innerHTML = tocItems.map(t => `<a class="toc-link" data-scroll="${t.id}">${escapeHtml(t.text)}</a>`).join('');
      tocList.querySelectorAll('.toc-link').forEach(link => {
        link.addEventListener('click', () => {
          const el = document.getElementById(link.dataset.scroll);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }
    const oldTocHl = document.getElementById('toc-highlights-sec');
    if (oldTocHl) oldTocHl.remove();
  }

  function renderExcerptsGridHTML(list, totalAll) {
    if (totalAll === 0) {
      return `
        <div class="notes-empty-card">
          <div class="notes-empty-art">🌿✍️</div>
          <h3>你的热带雨林摘抄手账还是空白的</h3>
          <p>在任意章节精讲、必背公式或历年真题中，用鼠标拖选一段推导或公式，顶部会丝滑弹出 <strong>5 色荧光笔与摘抄浮条</strong>；公式将按原生 LaTeX 无损保留，随时可跳回原文定位。</p>
          <div class="notes-empty-steps">
            <div class="empty-step-pill"><span>1</span> 进入任意章节拖选文字或公式</div>
            <div class="empty-step-pill"><span>2</span> 点击色点划重点，或点「✍️ 摘抄」写心得</div>
            <div class="empty-step-pill"><span>3</span> 考前在此一站式复盘或导出 Markdown</div>
          </div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:20px;">
            <button type="button" class="btn btn-primary" data-empty-act="go-ch1">去第 1 章试试划重点 →</button>
            <button type="button" class="btn btn-outline" data-empty-act="new-free">＋ 先手写一条公式笔记</button>
          </div>
        </div>
      `;
    }

    if (!list.length) {
      return `
        <div class="notes-empty-card compact">
          <p style="margin:0 0 12px;color:var(--text-2);">当前筛选条件下没有匹配的摘抄卡片</p>
          <button type="button" class="btn-sm btn-outline" data-empty-act="reset-filter">重置全部筛选</button>
        </div>
      `;
    }

    return `
      <div class="notes-masonry">
        ${list.map(ex => {
          const cm = colorMeta(ex.color);
          const hasOrigin = ex.route && ex.route !== 'notes';
          return `
            <article class="note-card tone-${ex.color || 'amber'} ${ex.pinned ? 'is-pinned' : ''}" id="note-card-${ex.id}">
              <div class="note-card-ribbon" style="background:${cm.hex};"></div>
              <div class="note-card-head">
                <div class="note-card-meta">
                  <span class="note-color-chip" style="--chip-hex:${cm.hex};">
                    <span class="swatch-dot" style="background:${cm.hex};"></span>
                    ${cm.name}
                  </span>
                  <span class="note-source-pill" title="${escapeHtml(ex.sourceLabel || '')}">📍 ${escapeHtml(ex.sourceLabel || '自由笔记')}</span>
                  ${ex.pinned ? '<span class="note-pin-badge">📌 置顶</span>' : ''}
                </div>
                <span class="note-time">${formatDateTime(ex.updatedAt || ex.createdAt)}</span>
              </div>

              <h3 class="note-card-title">${escapeHtml(ex.title)}</h3>

              <div class="note-quote-paper">
                <div class="note-quote-body">${formatRichContentHtml(ex.content)}</div>
              </div>

              ${ex.note ? `
                <div class="note-comment-strip">
                  <div class="note-comment-label">💡 个人批注</div>
                  <div class="note-comment-text">${formatRichContentHtml(ex.note)}</div>
                </div>
              ` : ''}

              ${(ex.tags && ex.tags.length) ? `
                <div class="note-card-tags">
                  ${ex.tags.map(t => `<span class="note-tag-item"># ${escapeHtml(t)}</span>`).join('')}
                </div>
              ` : ''}

              <div class="note-card-foot">
                <div class="note-foot-left">
                  ${hasOrigin ? `<button type="button" class="btn-xs btn-outline" data-ex-act="jump" data-ex-id="${ex.id}">↗ 定位原文</button>` : '<span></span>'}
                </div>
                <div class="note-foot-right">
                  <button type="button" class="btn-xs btn-ghost" data-ex-act="pin" data-ex-id="${ex.id}" title="${ex.pinned ? '取消置顶' : '置顶此卡'}">${ex.pinned ? '取消置顶' : '📌 置顶'}</button>
                  <button type="button" class="btn-xs btn-ghost" data-ex-act="copy" data-ex-id="${ex.id}" title="复制 Markdown 含公式">📋 复制</button>
                  <button type="button" class="btn-xs btn-ghost" data-ex-act="edit" data-ex-id="${ex.id}">✏️ 编辑</button>
                  <button type="button" class="btn-xs btn-ghost note-btn-del" data-ex-act="delete" data-ex-id="${ex.id}">删除</button>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  function groupHighlightsByBucket(list) {
    const groups = {};
    list.forEach(hl => {
      const bk = chapterBucketOf(hl);
      if (!groups[bk]) groups[bk] = [];
      groups[bk].push(hl);
    });
    return groups;
  }

  function renderHighlightsIndexHTML(list, totalAll) {
    if (totalAll === 0) {
      return `
        <div class="notes-empty-card">
          <div class="notes-empty-art">🖍️🌿</div>
          <h3>还没有在原文中划过重点</h3>
          <p>进入任意章节、必背公式或真题页面，用鼠标划选重点语句或公式，点击悬浮工具条上的 <strong>5 色雨林荧光笔</strong>，高亮会自动永久保留并汇总到这里。</p>
          <button type="button" class="btn btn-primary" style="margin-top:14px;" data-empty-act="go-ch1">去第 1 章开始划重点 →</button>
        </div>
      `;
    }

    if (!list.length) {
      return `
        <div class="notes-empty-card compact">
          <p style="margin:0 0 12px;color:var(--text-2);">当前筛选条件下没有匹配的高亮记录</p>
          <button type="button" class="btn-sm btn-outline" data-empty-act="reset-filter">重置全部筛选</button>
        </div>
      `;
    }

    const groups = groupHighlightsByBucket(list);
    return Object.keys(groups).sort().map(bk => `
      <div class="hl-group-card" id="hl-group-${bk}">
        <div class="hl-group-head">
          <h3>${escapeHtml(chapterBucketLabel(bk))}</h3>
          <span class="tier-tag tier-ppt">${groups[bk].length} 处高亮</span>
        </div>
        <div class="hl-group-list">
          ${groups[bk].map(hl => {
            const cm = colorMeta(hl.color);
            const hasEx = !!hl.excerptId;
            return `
              <div class="hl-index-row tone-${hl.color || 'amber'}">
                <div class="hl-index-bar" style="background:${cm.hex};"></div>
                <div class="hl-index-main">
                  <div class="hl-index-meta">
                    <span class="hl-index-source">${escapeHtml(hl.sourceLabel)}</span>
                    <span class="hl-index-color" style="color:${cm.hex};">● ${cm.name}</span>
                    ${hasEx ? '<span class="tier-tag tier-ok" style="font-size:10.5px;padding:1px 7px;">✦ 已入摘抄本</span>' : ''}
                    <span class="note-time">${formatDateTime(hl.createdAt)}</span>
                  </div>
                  <div class="hl-index-content">${formatRichContentHtml(hl.richLatex || hl.exact)}</div>
                  ${hl.note ? `<div class="hl-index-note">💡 ${escapeHtml(hl.note)}</div>` : ''}
                </div>
                <div class="hl-index-actions">
                  <button type="button" class="btn-xs btn-outline" data-hl-idx-act="jump" data-hl-id="${hl.id}">↗ 定位</button>
                  ${!hasEx ? `<button type="button" class="btn-xs btn-primary" data-hl-idx-act="to-ex" data-hl-id="${hl.id}">✍️ 摘抄</button>` : ''}
                  <button type="button" class="btn-xs btn-ghost note-btn-del" data-hl-idx-act="delete" data-hl-id="${hl.id}">擦除</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `).join('');
  }

  function bindNotesStageEvents(stage, root, tocList) {
    if (!stage) return;

    stage.querySelectorAll('[data-empty-act]').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.emptyAct;
        if (act === 'go-ch1' && window.JSFF_APP) window.JSFF_APP.navigate('ch-1');
        else if (act === 'new-free') openExcerptModal({ mode: 'new-free' });
        else if (act === 'reset-filter') {
          ui.filterColor = 'all';
          ui.filterChapter = 'all';
          ui.filterTag = 'all';
          ui.searchQuery = '';
          renderNotesPage(root, tocList);
        }
      });
    });

    stage.querySelectorAll('[data-ex-act]').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.exAct;
        const id = btn.dataset.exId;
        const ex = data.excerpts.find(e => e.id === id);
        if (!ex) return;

        if (act === 'jump') {
          jumpToOrigin(ex);
        } else if (act === 'pin') {
          ex.pinned = !ex.pinned;
          saveData();
          renderNotesPage(root, tocList);
        } else if (act === 'edit') {
          openExcerptModal({ mode: 'edit', excerpt: ex });
        } else if (act === 'copy') {
          const md = buildMarkdownForExcerpt(ex);
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(md).then(() => showToast('已复制 Markdown（含 LaTeX 公式）', 'ok'));
          } else {
            showToast('当前环境不支持自动剪贴板，可使用“导出 Markdown”', 'warn');
          }
        } else if (act === 'delete') {
          deleteExcerpt(id);
          renderNotesPage(root, tocList);
          showToast('已删除该条摘抄', 'info');
        }
      });
    });

    stage.querySelectorAll('[data-hl-idx-act]').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.hlIdxAct;
        const id = btn.dataset.hlId;
        const hl = data.highlights.find(h => h.id === id);
        if (!hl) return;

        if (act === 'jump') {
          jumpToOrigin(hl);
        } else if (act === 'to-ex') {
          openExcerptModal({ mode: 'from-highlight', highlight: hl });
        } else if (act === 'delete') {
          deleteHighlight(id);
          renderNotesPage(root, tocList);
          showToast('已擦除该处原文高亮', 'info');
        }
      });
    });
  }

  // ==================== 徽章同步与全局事件初始化 ====================

  function syncBadges() {
    const countEl = document.getElementById('notes-count');
    if (countEl) {
      const total = data.excerpts.length + data.highlights.length;
      countEl.textContent = total;
      countEl.className = 'nav-badge ' + (total > 0 ? 'badge-ok' : '');
    }
    const visBtn = document.getElementById('btn-toggle-hl-vis');
    if (visBtn) {
      const on = data.showHighlights !== false;
      visBtn.classList.toggle('hl-vis-off', !on);
      visBtn.textContent = on ? '🖍️' : '👁️';
      visBtn.title = on
        ? '原文高亮显示：已开启（点击隐藏荧光标记，适合自测）'
        : '原文高亮显示：已隐藏（点击恢复显示）';
    }
  }

  function toggleHighlightVisibility() {
    data.showHighlights = !data.showHighlights;
    document.body.classList.toggle('highlights-hidden', !data.showHighlights);
    saveData();
    showToast(data.showHighlights ? '已恢复显示原文荧光高亮' : '已临时隐藏原文高亮（适合考前自测）', 'info');
  }

  function init() {
    ensureOverlays();
    syncBadges();
    document.body.classList.toggle('highlights-hidden', !data.showHighlights);

    // 监听文字/公式划选
    document.addEventListener('mouseup', handleSelectionChangeEvent);
    document.addEventListener('touchend', handleSelectionChangeEvent);

    // 点击已有高亮弹出微雕气泡；点空白收起气泡
    document.addEventListener('click', e => {
      if (e.target.closest('#annot-hl-popover') || e.target.closest('#annot-sel-bar') || e.target.closest('#annot-modal-overlay')) {
        return;
      }
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed) return;

      const mark = e.target.closest('mark.user-hl');
      if (mark && document.getElementById('page-root')?.contains(mark)) {
        e.stopPropagation();
        openHighlightPopover(mark);
        return;
      }
      hideHighlightPopover();
    });

    // 滚动时收起浮条，避免位置漂移
    const scrollBox = document.getElementById('content-scroll');
    if (scrollBox) {
      scrollBox.addEventListener('scroll', () => {
        hideSelectionBar();
        hideHighlightPopover();
      }, { passive: true });
    }

    // Esc 快捷关闭所有浮层
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        hideSelectionBar();
        hideHighlightPopover();
        closeExcerptModal();
      }
    });

    // 顶部高亮显隐按钮
    const visBtn = document.getElementById('btn-toggle-hl-vis');
    if (visBtn) {
      visBtn.addEventListener('click', toggleHighlightVisibility);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.JSFF_ANNOTATOR = {
    restoreHighlights,
    renderNotesPage,
    syncBadges,
    openNewNoteModal: () => openExcerptModal({ mode: 'new-free' }),
    toggleHighlightVisibility,
    getStats: () => ({ excerpts: data.excerpts.length, highlights: data.highlights.length })
  };
})();

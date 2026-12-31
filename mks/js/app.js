/* ============================================================
   马克思主义与当代科技 · 考前极速背诵与公式化答题引擎 (app.js)
   特性：
   1. 聚焦老师 12.24 & 12.28 划定重中之重（4 大提纲 + 10 道公式化直接默写模板）
   2. 全局一键「🧠 挖空抽背模式」（支持单点翻开核对）
   3. 12 张 PPT 原版三行万能案例卡 + 28 张手机刷背闪卡 + 4 张高频对比表
   4. 一键「📱 手机版 / 🖥️ 桌面版」切换 + 底部毛玻璃 Dock + 600字考场练笔盒
   ============================================================ */

(function () {
  'use strict';

  const STORAGE_KEY = 'mks_xjtu_sprint_v2';

  const defaultState = {
    theme: 'dark',
    layoutMode: 'auto', // 'auto' | 'mobile' | 'desktop'
    motion: true,
    clozeGlobal: false,
    route: 'home',      // 'home' | 'outline-t1'..'outline-t4' | 'formulas' | 'cases' | 'flashcards' | 'notebook'
    formulaFilter: 'core', // 'core' | 'all' | '中国化科技观' | '科技社会影响' | '科技伦理治理'
    caseFilter: 'all',
    cardCat: 'all',
    cardOnlyUnmastered: false,
    cardIdx: 0,
    doneBlocks: {},     // { blockId: true }
    doneDays: {},       // { dayId: true }
    masteredCards: {},  // { cardId: true }
    notebook: {},       // { id: { id, kind, title, sub, body, jumpRoute, jumpAnchor } }
    drafts: {},         // { essayId: text }
    timerSeconds: 0
  };

  let state = loadState();
  let timerInterval = null;
  let searchIndex = [];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      return Object.assign(JSON.parse(JSON.stringify(defaultState)), JSON.parse(raw));
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripTags(html) {
    return String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function isMobileReaderActive() {
    if (state.layoutMode === 'mobile') return true;
    if (state.layoutMode === 'desktop') return false;
    return window.innerWidth <= 768;
  }

  function closeMobileOverlays() {
    const sb = document.getElementById('sidebar');
    const toc = document.getElementById('toc-panel');
    const bd = document.getElementById('mobile-backdrop');
    if (sb) sb.classList.remove('open-mobile');
    if (toc) toc.classList.remove('open-sheet');
    if (bd) bd.classList.add('hidden');
  }

  function syncMobileBackdrop() {
    const sb = document.getElementById('sidebar');
    const toc = document.getElementById('toc-panel');
    const bd = document.getElementById('mobile-backdrop');
    if (!bd) return;
    const anyOpen = (sb && sb.classList.contains('open-mobile')) || (toc && toc.classList.contains('open-sheet'));
    bd.classList.toggle('hidden', !anyOpen);
  }

  function getOutlineProgress(outline) {
    const blocks = outline.blocks || [];
    const done = blocks.filter(b => state.doneBlocks[b.id]).length;
    return { done, total: blocks.length, pct: blocks.length ? Math.round((done / blocks.length) * 100) : 0 };
  }

  function getOverallProgress() {
    const outlines = window.MKS_SPRINT.outlines || [];
    const cards = window.MKS_SPRINT.flashcards || [];
    let totalBlocks = 0, doneBlocks = 0;
    outlines.forEach(o => {
      const p = getOutlineProgress(o);
      totalBlocks += p.total;
      doneBlocks += p.done;
    });
    const doneCards = cards.filter(c => state.masteredCards[c.id]).length;
    const total = totalBlocks + cards.length;
    const done = doneBlocks + doneCards;
    return {
      done, total,
      pct: total ? Math.round((done / total) * 100) : 0,
      doneBlocks, totalBlocks,
      doneCards, totalCards: cards.length
    };
  }

  function buildSearchIndex() {
    searchIndex = [];
    (window.MKS_SPRINT.outlines || []).forEach(o => {
      searchIndex.push({
        title: o.title,
        sub: stripTags(o.mnemonicTitle + ' ' + o.subtitle).slice(0, 95),
        tag: '📋 提纲',
        route: `outline-${o.id}`,
        anchor: '',
        hay: stripTags(o.title + ' ' + o.mnemonicTitle + ' ' + o.mnemonicBody).toLowerCase()
      });
      (o.blocks || []).forEach(b => {
        const plain = stripTags((b.points || []).join(' '));
        searchIndex.push({
          title: b.title,
          sub: plain.slice(0, 95),
          tag: '🔥 要点',
          route: `outline-${o.id}`,
          anchor: b.id,
          hay: (b.title + ' ' + plain).toLowerCase()
        });
      });
    });

    (window.MKS_SPRINT.essays || []).forEach(es => {
      const body = stripTags((es.parts || []).map(p => p.text).join(' '));
      searchIndex.push({
        title: `${es.rank} · ${es.question}`,
        sub: es.skeleton.slice(0, 95),
        tag: '⚡ 模板',
        route: 'formulas',
        anchor: es.id,
        hay: (es.question + ' ' + es.matchTip + ' ' + es.skeleton + ' ' + body).toLowerCase()
      });
    });

    (window.MKS_SPRINT.cases || []).forEach(c => {
      searchIndex.push({
        title: `案例：${c.title}`,
        sub: stripTags(c.fact).slice(0, 95),
        tag: '📦 案例',
        route: 'cases',
        anchor: c.id,
        hay: stripTags(c.title + ' ' + c.tag + ' ' + c.fact + ' ' + c.theory).toLowerCase()
      });
    });

    (window.MKS_SPRINT.flashcards || []).forEach(fc => {
      searchIndex.push({
        title: `闪卡：${fc.q}`,
        sub: fc.a.slice(0, 95),
        tag: '🃏 闪卡',
        route: 'flashcards',
        anchor: '',
        hay: (fc.q + ' ' + fc.a + ' ' + fc.cat).toLowerCase()
      });
    });
  }

  function updateChrome() {
    // 主题
    document.documentElement.setAttribute('data-theme', state.theme);
    const themeBtn = document.getElementById('btn-theme');
    if (themeBtn) {
      themeBtn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
      themeBtn.title = state.theme === 'dark' ? '切换到晨曦天穹（浅色模式）' : '切换到深空星穹（暗色护眼）';
    }

    // 手机阅读排版切换
    const mobileOn = isMobileReaderActive();
    document.body.classList.toggle('mobile-reader-mode', mobileOn);
    document.documentElement.setAttribute('data-layout', mobileOn ? 'mobile' : 'desktop');
    const layoutBtn = document.getElementById('btn-layout-mode');
    if (layoutBtn) {
      layoutBtn.classList.toggle('active', mobileOn);
      layoutBtn.innerHTML = mobileOn
        ? '<span class="lt-ico">🖥️</span><span class="lt-text">桌面版</span>'
        : '<span class="lt-ico">📱</span><span class="lt-text">手机版</span>';
      layoutBtn.title = mobileOn ? '切回桌面三栏版' : '一键切换适合手机单手刷背的精简排版';
    }
    if (!mobileOn) closeMobileOverlays();

    // 星穹光影
    const motionOn = state.motion !== false;
    const motionBtn = document.getElementById('btn-motion');
    if (motionBtn) {
      motionBtn.classList.toggle('motion-off', !motionOn);
      motionBtn.textContent = motionOn ? '✨' : '🌑';
    }
    if (window.MKS_COSMOS) {
      if (typeof window.MKS_COSMOS.setRunning === 'function') window.MKS_COSMOS.setRunning(motionOn);
    }

    // 挖空抽背模式
    document.body.classList.toggle('cloze-active', !!state.clozeGlobal);
    const clozeBtn = document.getElementById('btn-cloze-global');
    if (clozeBtn) {
      clozeBtn.classList.toggle('active', !!state.clozeGlobal);
      clozeBtn.textContent = mobileOn
        ? (state.clozeGlobal ? '🧠 挖空开' : '🧠 挖空')
        : (state.clozeGlobal ? '🧠 挖空抽背：开' : '🧠 挖空抽背：关');
    }

    // 进度与收藏计数
    const ov = getOverallProgress();
    const ovText = document.getElementById('overall-progress-text');
    if (ovText) ovText.textContent = `${ov.pct}% (${ov.done}/${ov.total})`;

    const nbCount = Object.keys(state.notebook || {}).length;
    const nbEl = document.getElementById('notebook-count');
    if (nbEl) {
      nbEl.textContent = nbCount;
      nbEl.className = 'nav-badge ' + (nbCount > 0 ? 'badge-red' : '');
    }

    // 左侧全局高亮
    document.querySelectorAll('#nav-global .nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.route === state.route);
    });

    // 底部手机 Dock 高亮
    document.querySelectorAll('#mobile-dock .dock-btn[data-dock-route]').forEach(btn => {
      const r = btn.dataset.dockRoute;
      const isAct = state.route === r || (r.startsWith('outline-') && state.route.startsWith('outline-'));
      btn.classList.toggle('active', isAct);
    });

    // 左侧四大必考提纲
    const navOut = document.getElementById('nav-outlines');
    if (navOut) {
      const shortNames = {
        t1: '理解马克思主义科技观',
        t2: '中国化科技观 & 自立自强',
        t3: '科技的社会影响 & 双刃剑',
        t4: '科技伦理与科技治理'
      };
      navOut.innerHTML = (window.MKS_SPRINT.outlines || []).map((o, idx) => {
        const p = getOutlineProgress(o);
        const isAct = state.route === `outline-${o.id}`;
        const isDone = p.total > 0 && p.done === p.total;
        return `
          <button class="nav-item ${isAct ? 'active' : ''} ${isDone ? 'done' : ''}" data-route="outline-${o.id}">
            <span class="nav-ch-num">${isDone ? '✓' : (idx + 1)}</span>
            <span class="nav-title">${shortNames[o.id] || o.title}</span>
            <span class="nav-badge ${p.pct === 100 ? 'badge-ok' : ''}">${p.pct}%</span>
          </button>
        `;
      }).join('');
    }
  }

  function navigate(route, anchorId) {
    if (route === 'outlines') route = 'outline-t2';
    state.route = route;
    // 若跳转至备用拓展母题，自动切到 all 显示
    if (route === 'formulas' && anchorId && (anchorId === 'f-09' || anchorId === 'f-10')) {
      state.formulaFilter = 'all';
    }
    saveState();
    updateChrome();
    renderPage();

    const scrollBox = document.getElementById('content-scroll');
    if (anchorId) {
      setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else if (scrollBox) {
      scrollBox.scrollTo({ top: 0, behavior: 'auto' });
      requestAnimationFrame(() => { scrollBox.scrollTop = 0; });
    }
  }

  function renderPage() {
    const root = document.getElementById('page-root');
    const tocList = document.getElementById('toc-list');
    if (!root) return;

    if (state.route === 'home') {
      renderHome(root, tocList);
    } else if (state.route.startsWith('outline-')) {
      renderOutline(root, tocList, state.route.replace('outline-', ''));
    } else if (state.route === 'formulas') {
      renderFormulas(root, tocList);
    } else if (state.route === 'cases') {
      renderCases(root, tocList);
    } else if (state.route === 'flashcards') {
      renderFlashcards(root, tocList);
    } else if (state.route === 'notebook') {
      renderNotebook(root, tocList);
    } else {
      renderHome(root, tocList);
    }

    bindClozeClicks(root);
  }

  function bindClozeClicks(container) {
    container.querySelectorAll('.cloze').forEach(sp => {
      sp.addEventListener('click', () => {
        if (document.body.classList.contains('cloze-active')) {
          sp.classList.toggle('revealed');
        }
      });
    });
  }

  function bindTocLinks(tocList) {
    if (!tocList) return;
    tocList.querySelectorAll('.toc-link').forEach(link => {
      link.addEventListener('click', () => {
        const el = document.getElementById(link.dataset.scroll);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        tocList.querySelectorAll('.toc-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        closeMobileOverlays();
      });
    });
  }

  function renderUniversalFormulaBox() {
    const uf = window.MKS_SPRINT.universalFormula;
    if (!uf) return '';
    return `
      <div class="card formula-master-card" id="universal-formula">
        <h3 class="card-title">
          <span>${uf.title}</span>
          <span class="tier-tag tier-core">闭卷3道论述 · 80+ 保底神技</span>
        </h3>
        <p style="margin:0 0 14px;font-size:13.8px;color:var(--text-2);">${uf.subtitle}</p>
        <div class="formula-steps-grid">
          ${uf.steps.map(st => `
            <div class="f-step-card tone-${st.color}">
              <div class="f-step-top">
                <span class="f-step-num">STEP ${st.num}</span>
                <span class="f-step-role">${st.role}</span>
              </div>
              <div class="f-step-rule">🎯 写法：${st.rule}</div>
              <div class="f-step-tpl">${st.template}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // ==================== 1. 4天速通总览页 ====================
  function renderHome(root, tocList) {
    const ov = getOverallProgress();
    const outlines = window.MKS_SPRINT.outlines || [];
    const plan = window.MKS_SPRINT.plan || [];
    const doneDays = plan.filter(d => state.doneDays[d.id]).length;

    root.innerHTML = `
      <div class="hero-card" id="home-hero">
        <h2>马克思主义与当代科技 · 1月4日考前极速通关宝典</h2>
        <p>紧扣老师最新 7 份原版上课 PPT 与 12 月 24/28 日亲口划定的核心考点，去芜存菁，浓缩为 <strong>4 大一页纸背诵提纲 + 1 套四段万能作答公式 + 10 道直接默写模板 + 12 张三行案例卡 + 28 张手机刷背闪卡</strong>。闭卷 3 道论述题，按口诀套公式背完稳拿 <strong>85+</strong>！</p>
        <div class="hero-stats">
          <div class="hero-stat">
            <div class="hero-stat-val">闭卷 · 3 道论述</div>
            <div class="hero-stat-lbl">老师明确卷面普遍 80+</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">4 大提纲</div>
            <div class="hero-stat-lbl">已背熟 ${ov.doneBlocks} / ${ov.totalBlocks} 核心块</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">10 道公式模板</div>
            <div class="hero-stat-lbl">含截图原题 &amp; PPT 思考题</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">${ov.pct}%</div>
            <div class="hero-stat-lbl">闪卡已掌握 ${ov.doneCards}/${ov.totalCards}</div>
          </div>
        </div>
      </div>

      <div class="card sprint-exam-radar" id="home-radar">
        <h3 class="card-title">
          <span>🎯 老师划定绝对重中之重（点击直接背口诀与提纲）</span>
          <span class="tier-tag tier-core">12.24 &amp; 12.28 课堂重点直击</span>
        </h3>
        <div class="pillar-quick-grid">
          <div class="pillar-card" data-jump-route="outline-t2">
            <div class="pillar-top">
              <span class="tier-tag tier-core">🔥 截图点名原题</span>
              <span class="pillar-go">去背提纲 →</span>
            </div>
            <h4>中国化时代化的马克思主义科技观</h4>
            <p>五阶段演进（《天工开物》→延安→两弹一星→改开→新时代）+ <strong>新时代为什么要坚持高水平科技自立自强</strong> + 习近平“八个坚持”与新质生产力。</p>
          </div>
          <div class="pillar-card" data-jump-route="outline-t3">
            <div class="pillar-top">
              <span class="tier-tag tier-core">🔥 必考大题</span>
              <span class="pillar-go">去背提纲 →</span>
            </div>
            <h4>科技发展的社会影响与双刃剑应对</h4>
            <p>三改（生产方式/生活方式/数智治理）+ 三忧（就业分化/数字鸿沟/算法杀熟与骑手异化）+ 四维制度应对（法/伦/素/惠）。</p>
          </div>
          <div class="pillar-card" data-jump-route="outline-t4">
            <div class="pillar-top">
              <span class="tier-tag tier-core">🔥 张老师点名专题</span>
              <span class="pillar-go">去背提纲 →</span>
            </div>
            <h4>科技伦理与科技治理</h4>
            <p>五大原则口诀“<strong>福生公风透</strong>” + 科技异化四表现 + 中欧美 AI 治理对比 + 贺建奎三维治理与医学伦理四原则。</p>
          </div>
        </div>
        <div class="sprint-quick-links">
          <button type="button" class="btn btn-primary" data-jump-route="formulas" data-jump-anchor="f-01">🔥 直达截图必背原题：为何坚持科技自立自强？</button>
          <button type="button" class="btn btn-outline" data-jump-route="outline-t1">📘 10 分钟速通：理解马克思主义科技观</button>
          <button type="button" class="btn btn-outline" data-jump-route="flashcards">🃏 手机刷背 28 张采分闪卡</button>
        </div>
      </div>

      ${renderUniversalFormulaBox()}

      <div class="card" id="home-plan">
        <h3 class="card-title">
          <span>📅 考前 4 天极速背诵打卡计划（每天仅需 1–1.5 小时）</span>
          <span class="tier-tag tier-ok">已完成 ${doneDays} / ${plan.length} 天</span>
        </h3>
        <div class="plan-list">
          ${plan.map(d => {
            const ck = !!state.doneDays[d.id];
            return `
              <div class="plan-day ${ck ? 'checked' : ''}">
                <input type="checkbox" class="plan-checkbox" data-day-id="${d.id}" ${ck ? 'checked' : ''} />
                <span class="plan-day-badge">${d.day}</span>
                <div class="plan-day-main">
                  <div class="plan-day-title">${d.title}</div>
                  <div class="plan-day-desc">${d.tasks}</div>
                </div>
                <button type="button" class="btn-sm btn-outline" data-jump-route="${d.jumpRoute}" data-jump-anchor="${d.jumpAnchor || ''}">开始背 →</button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-jump-route]').forEach(el => {
      el.addEventListener('click', () => navigate(el.dataset.jumpRoute, el.dataset.jumpAnchor || ''));
    });

    root.querySelectorAll('.plan-checkbox').forEach(cb => {
      cb.addEventListener('change', () => {
        if (cb.checked) state.doneDays[cb.dataset.dayId] = true;
        else delete state.doneDays[cb.dataset.dayId];
        saveState();
        cb.closest('.plan-day').classList.toggle('checked', cb.checked);
      });
    });

    if (tocList) {
      tocList.innerHTML = [
        { id: 'home-hero', text: '🚀 考情总览' },
        { id: 'home-radar', text: '🎯 老师划定重中之重' },
        { id: 'universal-formula', text: '⚡ 四段万能得分公式' },
        { id: 'home-plan', text: '📅 4 天极速打卡计划' }
      ].map(t => `<a class="toc-link" data-scroll="${t.id}">${t.text}</a>`).join('');
      bindTocLinks(tocList);
    }
  }

  // ==================== 2. 四大必考背诵提纲页 ====================
  function renderOutline(root, tocList, outlineId) {
    const outlines = window.MKS_SPRINT.outlines || [];
    const idx = Math.max(0, outlines.findIndex(o => o.id === outlineId));
    const o = outlines[idx];
    if (!o) {
      renderHome(root, tocList);
      return;
    }
    const p = getOutlineProgress(o);
    const prevO = idx > 0 ? outlines[idx - 1] : null;
    const nextO = idx < outlines.length - 1 ? outlines[idx + 1] : null;

    root.innerHTML = `
      <div class="ch-header" id="o-top">
        <div class="ch-header-meta">
          <span class="tier-tag tier-core">${o.badge}</span>
          <span class="tier-tag tier-cyan">⏱️ ${o.readMinutes}</span>
          <span class="tier-tag tier-ok">背诵进度 ${p.done} / ${p.total} (${p.pct}%)</span>
        </div>
        <h2>${o.title}</h2>
        <p class="ch-header-summary">${o.subtitle}</p>
        <div class="outline-top-actions">
          <button type="button" class="btn-sm btn-primary" id="btn-outline-cloze">${state.clozeGlobal ? '👁️ 显示全部挖空答案' : '🧠 开启挖空抽背本页'}</button>
          <button type="button" class="btn-sm btn-outline" id="btn-outline-mark-all">✓ 标记本专题全部已背熟</button>
          <button type="button" class="btn-sm btn-outline" data-jump-route="formulas">⚡ 去套用公式化答题模板 →</button>
        </div>
      </div>

      <div class="mnemonic-gold-card" id="o-mnemonic">
        <div class="mnemonic-head">${o.mnemonicTitle}</div>
        <div class="mnemonic-body">${o.mnemonicBody}</div>
      </div>

      ${(o.blocks || []).map(b => {
        const done = !!state.doneBlocks[b.id];
        return `
          <section class="section-block sprint-block ${done ? 'is-done' : ''}" id="${b.id}">
            <div class="section-head">
              <div>
                <div style="margin-bottom:6px;"><span class="tier-tag tier-core">${b.tag}</span></div>
                <h3>${b.title}</h3>
              </div>
              <button type="button" class="btn-sm ${done ? 'btn-ok' : 'btn-outline'} btn-mark-block" data-block-id="${b.id}">
                ${done ? '✓ 已背熟' : '○ 标记背熟'}
              </button>
            </div>
            <ul class="sprint-point-list">
              ${(b.points || []).map(pt => `<li>${pt}</li>`).join('')}
            </ul>
          </section>
        `;
      }).join('')}

      ${(o.quotes && o.quotes.length) ? `
        <div class="card" id="o-quotes">
          <h3 class="card-title">💬 考场加分原话与硬核数据（直接写进卷面）</h3>
          <div class="sprint-quotes">
            ${o.quotes.map(q => `<div class="sprint-quote-item">“${q}”</div>`).join('')}
          </div>
        </div>
      ` : ''}

      <div class="ch-footer-nav">
        <div>
          ${prevO ? `<button type="button" class="btn btn-outline" data-jump-route="outline-${prevO.id}">← 上一提纲</button>` : `<button type="button" class="btn btn-outline" data-jump-route="home">← 返回总览</button>`}
        </div>
        <div>
          <button type="button" class="btn btn-ghost" data-jump-route="formulas">⚡ 去背对应公式化模板</button>
        </div>
        <div>
          ${nextO ? `<button type="button" class="btn btn-primary" data-jump-route="outline-${nextO.id}">下一提纲 →</button>` : `<button type="button" class="btn btn-primary" data-jump-route="formulas">进入 10 大公式化模板 →</button>`}
        </div>
      </div>
    `;

    root.querySelector('#btn-outline-cloze').addEventListener('click', () => {
      state.clozeGlobal = !state.clozeGlobal;
      saveState();
      updateChrome();
      renderOutline(root, tocList, outlineId);
      bindClozeClicks(root);
    });

    root.querySelector('#btn-outline-mark-all').addEventListener('click', () => {
      (o.blocks || []).forEach(b => { state.doneBlocks[b.id] = true; });
      saveState();
      updateChrome();
      renderOutline(root, tocList, outlineId);
      bindClozeClicks(root);
    });

    root.querySelectorAll('.btn-mark-block').forEach(btn => {
      btn.addEventListener('click', () => {
        const bid = btn.dataset.blockId;
        if (state.doneBlocks[bid]) delete state.doneBlocks[bid];
        else state.doneBlocks[bid] = true;
        saveState();
        updateChrome();
        const done = !!state.doneBlocks[bid];
        btn.className = `btn-sm ${done ? 'btn-ok' : 'btn-outline'} btn-mark-block`;
        btn.textContent = done ? '✓ 已背熟' : '○ 标记背熟';
        btn.closest('.sprint-block').classList.toggle('is-done', done);
      });
    });

    root.querySelectorAll('[data-jump-route]').forEach(el => {
      el.addEventListener('click', () => navigate(el.dataset.jumpRoute));
    });

    if (tocList) {
      const items = [
        { id: 'o-top', text: '提纲总览' },
        { id: 'o-mnemonic', text: '🧠 速记口诀卡' },
        ...(o.blocks || []).map(b => ({ id: b.id, text: b.title })),
        { id: 'o-quotes', text: '💬 考场原话与数据' }
      ];
      tocList.innerHTML = items.map(t => `<a class="toc-link" data-scroll="${t.id}">${escapeHtml(t.text)}</a>`).join('');
      bindTocLinks(tocList);
    }
  }

  // ==================== 3. 10 大公式化答题模板页 ====================
  function renderFormulas(root, tocList) {
    const all = window.MKS_SPRINT.essays || [];
    const filter = state.formulaFilter || 'core';
    const list = all.filter(es => {
      if (filter === 'all') return true;
      if (filter === 'core') return es.priority === 'core';
      return es.pillar === filter;
    });

    const coreCnt = all.filter(e => e.priority === 'core').length;
    const filters = [
      { key: 'core', label: `🔥 必背重中之重 (${coreCnt}题)` },
      { key: 'all', label: `全部模板 (${all.length}题)` },
      { key: '中国化科技观', label: '中国化科技观 / 自立自强' },
      { key: '科技社会影响', label: '科技社会影响 / 双刃剑' },
      { key: '科技伦理治理', label: '科技伦理与科技治理' }
    ];

    root.innerHTML = `
      <div class="ch-header" id="f-top">
        <div class="ch-header-meta">
          <span class="tier-tag tier-core">闭卷 3 道论述 · 直接套公式默写</span>
          <span class="tier-tag tier-ok">含 12.28 截图原题 + PPT 课后原版思考题</span>
        </div>
        <h2>⚡ 万能公式化答题模板（背熟前 8 题稳过 85+）</h2>
        <p class="ch-header-summary">每一道模板都严格按<strong>「①破题定调 → ②理论分点 → ③案例佐证 → ④升华落脚」</strong>四色块拆解。先背紫色骨架口诀，再开右上角「🧠 挖空抽背」刷 2 遍，考场直接按公式下笔！</p>
        <div class="filter-bar" style="margin-top:14px;margin-bottom:0;">
          ${filters.map(f => `
            <button type="button" class="chip-btn ${filter === f.key ? 'active' : ''}" data-ff="${f.key}">${f.label}</button>
          `).join('')}
        </div>
      </div>

      ${renderUniversalFormulaBox()}

      <div id="formula-list">
        ${list.map(es => {
          const saved = !!state.notebook[es.id];
          const draft = state.drafts[es.id] || '';
          const charCount = draft.replace(/\s+/g, '').length;
          return `
            <article class="essay-card sprint-essay-card" id="${es.id}">
              <div class="essay-head">
                <div class="essay-meta-row">
                  <span class="tier-tag ${es.priority === 'core' ? 'tier-core' : 'tier-cyan'}">${es.rank}</span>
                  <span class="tier-tag tier-ppt">${es.pillar}</span>
                  <span class="essay-src-txt">📌 ${escapeHtml(es.source)}</span>
                </div>
                <button type="button" class="btn-xs ${saved ? 'btn-ok' : 'btn-outline'} btn-fav-item"
                  data-fav-id="${es.id}" data-fav-kind="formula">
                  ${saved ? '★ 已入背诵夹' : '☆ 收藏背诵'}
                </button>
              </div>

              <h3 class="essay-question">${escapeHtml(es.question)}</h3>

              <div class="match-tip-bar">🎯 <strong>考场秒套信号：</strong>${escapeHtml(es.matchTip)}</div>
              <div class="skeleton-strip">🧠 <strong>15 秒背诵骨架：</strong>${escapeHtml(es.skeleton)}</div>

              <div class="formula-parts">
                ${(es.parts || []).map(pt => `
                  <div class="formula-part tone-${pt.tone}">
                    <div class="formula-part-lbl">${pt.label}</div>
                    <div class="formula-part-txt">${pt.text}</div>
                  </div>
                `).join('')}
              </div>

              <div class="essay-actions">
                <button type="button" class="btn-sm btn-outline btn-toggle-draft">✍️ 600字默写练笔（当前 ${charCount} 字）</button>
                <button type="button" class="btn-sm btn-ghost btn-copy-formula" data-copy-id="${es.id}">📋 复制纯文本答案</button>
              </div>

              <div class="essay-draft-box hidden">
                <div class="draft-top">
                  <span>闭卷计时默写演练（本地自动保存）</span>
                  <span class="draft-counter ${charCount >= 600 ? 'ok' : ''}">已写 <strong>${charCount}</strong> 字（目标 600+ 字）</span>
                </div>
                <textarea class="draft-textarea" data-draft-id="${es.id}" rows="6" placeholder="试着不看上面，按【①破题 → ②理论分点 → ③案例 → ④升华】默写一遍提纲与正文...">${escapeHtml(draft)}</textarea>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    root.querySelectorAll('[data-ff]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.formulaFilter = btn.dataset.ff;
        saveState();
        renderFormulas(root, tocList);
        bindClozeClicks(root);
      });
    });

    root.querySelectorAll('.btn-toggle-draft').forEach(btn => {
      btn.addEventListener('click', () => {
        const box = btn.closest('.sprint-essay-card').querySelector('.essay-draft-box');
        if (box) box.classList.toggle('hidden');
      });
    });

    root.querySelectorAll('.draft-textarea').forEach(ta => {
      ta.addEventListener('input', () => {
        const id = ta.dataset.draftId;
        state.drafts[id] = ta.value;
        saveState();
        const cnt = ta.value.replace(/\s+/g, '').length;
        const card = ta.closest('.sprint-essay-card');
        const cEl = card.querySelector('.draft-counter');
        if (cEl) {
          cEl.classList.toggle('ok', cnt >= 600);
          cEl.innerHTML = `已写 <strong>${cnt}</strong> 字（目标 600+ 字）`;
        }
        const tBtn = card.querySelector('.btn-toggle-draft');
        if (tBtn) tBtn.textContent = `✍️ 600字默写练笔（当前 ${cnt} 字）`;
      });
    });

    root.querySelectorAll('.btn-copy-formula').forEach(btn => {
      btn.addEventListener('click', () => {
        const es = all.find(e => e.id === btn.dataset.copyId);
        if (!es) return;
        const txt = `【题目】${es.question}\n\n` + es.parts.map(p => `${p.label}\n${stripTags(p.text)}`).join('\n\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(() => {
            btn.textContent = '✓ 已复制';
            setTimeout(() => { btn.textContent = '📋 复制纯文本答案'; }, 1600);
          });
        }
      });
    });

    bindFavButtons(root);

    if (tocList) {
      const toc = [
        { id: 'f-top', text: '⚡ 模板说明与筛选' },
        { id: 'universal-formula', text: '四段式万能公式' },
        ...list.map(es => ({ id: es.id, text: `${es.rank.split('·')[0].trim()} ${es.question.slice(0, 14)}…` }))
      ];
      tocList.innerHTML = toc.map(t => `<a class="toc-link" data-scroll="${t.id}">${escapeHtml(t.text)}</a>`).join('');
      bindTocLinks(tocList);
    }
  }

  // ==================== 4. PPT 三行万能案例卡 ====================
  function renderCases(root, tocList) {
    const all = window.MKS_SPRINT.cases || [];
    const cf = state.caseFilter || 'all';
    const list = cf === 'all' ? all : all.filter(c => c.pillar === cf);

    const cats = ['all', '中国化科技观', '科技社会影响', '科技伦理治理'];

    root.innerHTML = `
      <div class="ch-header" id="c-top">
        <div class="ch-header-meta">
          <span class="tier-tag tier-cyan">100% 源自老师 2025–2026 原版 PPT</span>
          <span class="tier-tag tier-ok">每张只背 3 行 · 考场直接当论据</span>
        </div>
        <h2>📦 老师 PPT 原版「三行万能案例卡」（共 ${all.length} 张）</h2>
        <p class="ch-header-summary">论述题想拿 85+ 必须有鲜活案例和硬核数据支撑！每张卡只留 3 行：<strong>事实数据 + 对应马哲理论 + 适用哪道大题</strong>，考前扫一遍就能信手拈来。</p>
        <div class="filter-bar" style="margin-top:14px;margin-bottom:0;">
          ${cats.map(k => `
            <button type="button" class="chip-btn ${cf === k ? 'active' : ''}" data-cf="${k}">${k === 'all' ? `全部案例 (${all.length})` : k}</button>
          `).join('')}
        </div>
      </div>

      <div class="case-grid sprint-case-grid">
        ${list.map(c => {
          const saved = !!state.notebook[c.id];
          return `
            <article class="case-card" id="${c.id}">
              <div class="case-head">
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                  <span class="tier-tag tier-cyan">${c.pillar}</span>
                  <span class="tier-tag tier-ppt">${c.tag}</span>
                </div>
                <button type="button" class="btn-xs ${saved ? 'btn-ok' : 'btn-outline'} btn-fav-item" data-fav-id="${c.id}" data-fav-kind="case">
                  ${saved ? '★ 已收藏' : '☆ 收藏'}
                </button>
              </div>
              <h3 class="case-title">${escapeHtml(c.title)}</h3>
              <div class="case-row"><strong>① 考场事实/数据：</strong>${c.fact}</div>
              <div class="case-row"><strong>② 扣题理论点：</strong>${c.theory}</div>
              <div class="case-app">${escapeHtml(c.applicable)}</div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    root.querySelectorAll('[data-cf]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.caseFilter = btn.dataset.cf;
        saveState();
        renderCases(root, tocList);
        bindClozeClicks(root);
      });
    });

    bindFavButtons(root);

    if (tocList) {
      tocList.innerHTML = [
        { id: 'c-top', text: '📦 案例卡总览' },
        ...list.map(c => ({ id: c.id, text: c.title }))
      ].map(t => `<a class="toc-link" data-scroll="${t.id}">${escapeHtml(t.text)}</a>`).join('');
      bindTocLinks(tocList);
    }
  }

  // ==================== 5. 28 张速背闪卡 & 4 张核心对比表 ====================
  function renderFlashcards(root, tocList) {
    const allCards = window.MKS_SPRINT.flashcards || [];
    const tables = window.MKS_SPRINT.tables || [];
    const cats = ['all', '理解科技观', '中国化科技观', '科技社会影响', '科技伦理治理'];

    const pool = allCards.filter(c => {
      if (state.cardCat !== 'all' && c.cat !== state.cardCat) return false;
      if (state.cardOnlyUnmastered && state.masteredCards[c.id]) return false;
      return true;
    });

    const masteredCnt = allCards.filter(c => state.masteredCards[c.id]).length;
    const curIdx = pool.length ? Math.min(Math.max(state.cardIdx || 0, 0), pool.length - 1) : 0;
    const card = pool[curIdx] || null;

    root.innerHTML = `
      <div class="ch-header" id="fc-top">
        <div class="ch-header-meta">
          <span class="tier-tag tier-amber">考前 1 小时手机狂刷神器</span>
          <span class="tier-tag tier-ok">已掌握 ${masteredCnt} / ${allCards.length} 张</span>
        </div>
        <h2>🃏 28 张高频采分点翻转闪卡 &amp; 核心对比速记表</h2>
        <p class="ch-header-summary">点击卡片翻转核对采分点；会了就点「✓ 已背熟」，考前勾选「仅看未掌握」精准清零薄弱项！</p>
      </div>

      <div class="card" id="fc-deck">
        <div class="filter-bar">
          ${cats.map(cat => `
            <button type="button" class="chip-btn ${state.cardCat === cat ? 'active' : ''}" data-fc-cat="${cat}">${cat === 'all' ? `全部 (${allCards.length})` : cat}</button>
          `).join('')}
          <button type="button" class="chip-btn ${state.cardOnlyUnmastered ? 'active' : ''}" id="btn-fc-unmastered">🎯 仅看未掌握</button>
        </div>

        ${card ? `
          <div class="flashcard-stage" id="flashcard-box" title="点击翻转查看采分答案">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="tier-tag tier-cyan">${card.cat}</span>
              <span style="font-size:12.5px;color:var(--text-3);">第 <strong>${curIdx + 1}</strong> / ${pool.length} 张 ${state.masteredCards[card.id] ? '· ✅ 已背熟' : ''}</span>
            </div>
            <div class="flashcard-front-q">${escapeHtml(card.q)}</div>
            <div class="flashcard-hint" id="fc-hint">👆 点击卡片任意位置翻开核心采分点</div>
            <div class="flashcard-back hidden" id="fc-back">
              <strong>✅ 采分点速记：</strong><br>${escapeHtml(card.a)}
            </div>
          </div>
          <div class="fc-controls">
            <button type="button" class="btn btn-outline" id="btn-fc-prev">← 上一张</button>
            <button type="button" class="btn ${state.masteredCards[card.id] ? 'btn-ok' : 'btn-primary'}" id="btn-fc-master">
              ${state.masteredCards[card.id] ? '✓ 已背熟（点击取消）' : '✓ 标记已背熟并下一张'}
            </button>
            <button type="button" class="btn btn-outline" id="btn-fc-next">下一张 →</button>
          </div>
        ` : `
          <div class="card" style="text-align:center;padding:34px 16px;margin:0;">
            <p style="font-size:17px;font-weight:700;margin:0 0 10px;">🎉 当前分类下的采分闪卡已全部背熟！</p>
            <button type="button" class="btn btn-outline" id="btn-fc-reset-filter">显示全部闪卡再刷一轮</button>
          </div>
        `}
      </div>

      <div id="fc-tables">
        ${tables.map((tb, ti) => `
          <div class="card" id="tb-${ti}">
            <h3 class="card-title">📊 ${escapeHtml(tb.title)}</h3>
            <table class="data-table">
              <thead>
                <tr>${tb.headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${tb.rows.map(r => `<tr>${r.map((cell, ci) => `<td>${ci === 0 ? `<strong>${escapeHtml(cell)}</strong>` : escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>
        `).join('')}
      </div>
    `;

    root.querySelectorAll('[data-fc-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.cardCat = btn.dataset.fcCat;
        state.cardIdx = 0;
        saveState();
        renderFlashcards(root, tocList);
      });
    });

    const unmBtn = root.querySelector('#btn-fc-unmastered');
    if (unmBtn) {
      unmBtn.addEventListener('click', () => {
        state.cardOnlyUnmastered = !state.cardOnlyUnmastered;
        state.cardIdx = 0;
        saveState();
        renderFlashcards(root, tocList);
      });
    }

    const resetBtn = root.querySelector('#btn-fc-reset-filter');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.cardOnlyUnmastered = false;
        state.cardCat = 'all';
        state.cardIdx = 0;
        saveState();
        renderFlashcards(root, tocList);
      });
    }

    const fcBox = root.querySelector('#flashcard-box');
    if (fcBox && card) {
      fcBox.addEventListener('click', () => {
        const back = root.querySelector('#fc-back');
        const hint = root.querySelector('#fc-hint');
        if (back) back.classList.toggle('hidden');
        if (hint && back) hint.textContent = back.classList.contains('hidden') ? '👆 点击卡片翻开答案' : '👆 再次点击收起答案';
      });
    }

    const prevBtn = root.querySelector('#btn-fc-prev');
    const nextBtn = root.querySelector('#btn-fc-next');
    const masterBtn = root.querySelector('#btn-fc-master');
    if (prevBtn && pool.length) {
      prevBtn.addEventListener('click', () => {
        state.cardIdx = (curIdx - 1 + pool.length) % pool.length;
        saveState();
        renderFlashcards(root, tocList);
      });
    }
    if (nextBtn && pool.length) {
      nextBtn.addEventListener('click', () => {
        state.cardIdx = (curIdx + 1) % pool.length;
        saveState();
        renderFlashcards(root, tocList);
      });
    }
    if (masterBtn && card) {
      masterBtn.addEventListener('click', () => {
        if (state.masteredCards[card.id]) {
          delete state.masteredCards[card.id];
        } else {
          state.masteredCards[card.id] = true;
          if (!state.cardOnlyUnmastered && pool.length > 1) {
            state.cardIdx = (curIdx + 1) % pool.length;
          }
        }
        saveState();
        updateChrome();
        renderFlashcards(root, tocList);
      });
    }

    if (tocList) {
      const toc = [
        { id: 'fc-top', text: '🃏 闪卡说明' },
        { id: 'fc-deck', text: '翻翻卡自测台' },
        ...tables.map((t, i) => ({ id: `tb-${i}`, text: t.title.slice(0, 18) + '…' }))
      ];
      tocList.innerHTML = toc.map(t => `<a class="toc-link" data-scroll="${t.id}">${escapeHtml(t.text)}</a>`).join('');
      bindTocLinks(tocList);
    }
  }

  // ==================== 6. 我的重点背诵夹 ====================
  function bindFavButtons(container) {
    container.querySelectorAll('.btn-fav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.favId;
        const kind = btn.dataset.favKind;
        if (state.notebook[id]) {
          delete state.notebook[id];
        } else if (kind === 'formula') {
          const es = (window.MKS_SPRINT.essays || []).find(e => e.id === id);
          if (es) {
            state.notebook[id] = {
              id,
              kind: '公式模板',
              title: `${es.rank} · ${es.question}`,
              sub: es.skeleton,
              jumpRoute: 'formulas',
              jumpAnchor: es.id
            };
          }
        } else if (kind === 'case') {
          const c = (window.MKS_SPRINT.cases || []).find(x => x.id === id);
          if (c) {
            state.notebook[id] = {
              id,
              kind: 'PPT案例卡',
              title: c.title,
              sub: stripTags(c.fact + ' ｜ ' + c.theory),
              jumpRoute: 'cases',
              jumpAnchor: c.id
            };
          }
        }
        saveState();
        updateChrome();
        const saved = !!state.notebook[id];
        btn.className = `btn-xs ${saved ? 'btn-ok' : 'btn-outline'} btn-fav-item`;
        btn.textContent = saved ? (kind === 'formula' ? '★ 已入背诵夹' : '★ 已收藏') : (kind === 'formula' ? '☆ 收藏背诵' : '☆ 收藏');
      });
    });
  }

  function renderNotebook(root, tocList) {
    const items = Object.values(state.notebook || {});
    root.innerHTML = `
      <div class="ch-header" id="nb-top">
        <div class="ch-header-meta"><span class="tier-tag tier-core">考前最后 30 分钟集中过一遍</span></div>
        <h2>⭐ 我的重点背诵夹（共 ${items.length} 条）</h2>
        <p class="ch-header-summary">在公式化答题模板或 PPT 案例卡上点击「☆ 收藏」，最怕忘的重点就会汇总在这里。</p>
      </div>
      ${items.length === 0 ? `
        <div class="card" style="text-align:center;padding:38px 20px;">
          <p style="font-size:16px;margin:0 0 12px;">背诵夹还是空的 ✨</p>
          <p style="color:var(--text-3);margin:0 0 18px;">推荐先把【TOP 1 科技自立自强】和【TOP 6/7 科技伦理与治理】加入背诵夹反复刷背。</p>
          <button type="button" class="btn btn-primary" data-jump-route="formulas">去挑选必背模板 →</button>
        </div>
      ` : items.map(it => `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
            <div>
              <span class="tier-tag tier-cyan" style="margin-right:6px;">${escapeHtml(it.kind)}</span>
              <strong style="font-size:15.5px;">${escapeHtml(it.title)}</strong>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn-xs btn-outline" data-jump-route="${it.jumpRoute}" data-jump-anchor="${it.jumpAnchor || ''}">去精背 →</button>
              <button type="button" class="btn-xs btn-ghost btn-rm-nb" data-rm-id="${it.id}">移除</button>
            </div>
          </div>
          <div style="font-size:13.5px;color:var(--text-2);line-height:1.7;">${escapeHtml(it.sub)}</div>
        </div>
      `).join('')}
    `;

    root.querySelectorAll('[data-jump-route]').forEach(el => {
      el.addEventListener('click', () => navigate(el.dataset.jumpRoute, el.dataset.jumpAnchor || ''));
    });
    root.querySelectorAll('.btn-rm-nb').forEach(btn => {
      btn.addEventListener('click', () => {
        delete state.notebook[btn.dataset.rmId];
        saveState();
        updateChrome();
        renderNotebook(root, tocList);
      });
    });

    if (tocList) tocList.innerHTML = `<a class="toc-link active">背诵夹 (${items.length})</a>`;
  }

  // ==================== 计时器 & 搜索 & 初始化 ====================
  function formatTime(sec) {
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  }

  function initTimer() {
    const disp = document.getElementById('timer-display');
    const toggle = document.getElementById('btn-timer-toggle');
    const reset = document.getElementById('btn-timer-reset');
    if (!disp || !toggle || !reset) return;
    disp.textContent = formatTime(state.timerSeconds || 0);
    toggle.addEventListener('click', () => {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        toggle.textContent = '继续';
        saveState();
      } else {
        toggle.textContent = '暂停';
        timerInterval = setInterval(() => {
          state.timerSeconds = (state.timerSeconds || 0) + 1;
          disp.textContent = formatTime(state.timerSeconds);
          if (state.timerSeconds % 15 === 0) saveState();
        }, 1000);
      }
    });
    reset.addEventListener('click', () => {
      if (timerInterval) { clearInterval(timerInterval); timerInterval = null; toggle.textContent = '开始'; }
      state.timerSeconds = 0;
      disp.textContent = '00:00:00';
      saveState();
    });
  }

  function initSearch() {
    const input = document.getElementById('global-search');
    const dropdown = document.getElementById('search-dropdown');
    if (!input || !dropdown) return;

    document.addEventListener('keydown', e => {
      if (e.key === '/' && document.activeElement !== input && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        input.focus();
      } else if (e.key === 'Escape') {
        dropdown.classList.add('hidden');
        input.blur();
      }
    });

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) { dropdown.classList.add('hidden'); return; }
      const hits = searchIndex.filter(it => it.hay.includes(q) || it.title.toLowerCase().includes(q)).slice(0, 12);
      if (!hits.length) {
        dropdown.innerHTML = `<div class="search-item"><div class="search-item-sub">未找到“${escapeHtml(q)}”</div></div>`;
      } else {
        dropdown.innerHTML = hits.map((h, i) => `
          <div class="search-item" data-hit="${i}">
            <div class="search-item-title"><span>${escapeHtml(h.title)}</span><span class="nav-badge">${h.tag}</span></div>
            <div class="search-item-sub">${escapeHtml(h.sub)}</div>
          </div>
        `).join('');
        dropdown.querySelectorAll('.search-item').forEach((el, i) => {
          el.addEventListener('click', () => {
            dropdown.classList.add('hidden');
            input.value = '';
            navigate(hits[i].route, hits[i].anchor);
          });
        });
      }
      dropdown.classList.remove('hidden');
    });

    document.addEventListener('click', e => {
      if (!e.target.closest('.topbar-center')) dropdown.classList.add('hidden');
    });
  }

  function boot() {
    buildSearchIndex();
    updateChrome();
    initTimer();
    initSearch();

    document.getElementById('sidebar').addEventListener('click', e => {
      const btn = e.target.closest('.nav-item[data-route]');
      if (btn) {
        navigate(btn.dataset.route);
        closeMobileOverlays();
      }
    });

    document.getElementById('brand-home').addEventListener('click', () => {
      navigate('home');
      closeMobileOverlays();
    });

    document.getElementById('btn-sidebar-toggle').addEventListener('click', () => {
      const sb = document.getElementById('sidebar');
      const toc = document.getElementById('toc-panel');
      if (isMobileReaderActive() || window.innerWidth <= 960) {
        if (toc) toc.classList.remove('open-sheet');
        sb.classList.toggle('open-mobile');
        syncMobileBackdrop();
      } else {
        sb.classList.toggle('collapsed');
      }
    });

    document.getElementById('btn-cloze-global').addEventListener('click', () => {
      state.clozeGlobal = !state.clozeGlobal;
      saveState();
      updateChrome();
    });

    document.getElementById('btn-layout-mode').addEventListener('click', () => {
      state.layoutMode = isMobileReaderActive() ? 'desktop' : 'mobile';
      saveState();
      updateChrome();
    });

    document.getElementById('btn-theme').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      updateChrome();
    });

    const motionBtn = document.getElementById('btn-motion');
    if (motionBtn) {
      motionBtn.addEventListener('click', () => {
        state.motion = state.motion === false ? true : false;
        saveState();
        updateChrome();
      });
    }

    const soundBtn = document.getElementById('btn-cosmos-sound');
    const soundVol = document.getElementById('cosmos-sound-vol');
    if (soundBtn && window.MKS_COSMOS) {
      soundBtn.addEventListener('click', () => {
        const on = window.MKS_COSMOS.toggleSound();
        soundBtn.textContent = on ? '🌌 深空白噪音：开' : '🌌 深空白噪音：关';
        soundBtn.className = `btn-xs ${on ? 'btn-ok' : 'btn-outline'}`;
      });
    }
    if (soundVol && window.MKS_COSMOS) {
      soundVol.addEventListener('input', () => window.MKS_COSMOS.setVolume(parseFloat(soundVol.value)));
    }

    // 手机阅读模式抽屉、遮罩与底部 Dock 联动
    const bd = document.getElementById('mobile-backdrop');
    if (bd) bd.addEventListener('click', closeMobileOverlays);
    const closeToc = document.getElementById('btn-close-toc-sheet');
    if (closeToc) closeToc.addEventListener('click', closeMobileOverlays);

    const dock = document.getElementById('mobile-dock');
    if (dock) {
      dock.addEventListener('click', e => {
        const btn = e.target.closest('.dock-btn');
        if (!btn) return;
        const route = btn.dataset.dockRoute;
        const act = btn.dataset.dockAct;
        if (route) {
          closeMobileOverlays();
          navigate(route);
        } else if (act === 'menu') {
          const sb = document.getElementById('sidebar');
          const toc = document.getElementById('toc-panel');
          if (toc) toc.classList.remove('open-sheet');
          if (sb) sb.classList.toggle('open-mobile');
          syncMobileBackdrop();
        }
      });
    }

    window.addEventListener('resize', () => {
      if (state.layoutMode === 'auto') updateChrome();
    });

    renderPage();
  }

  window.MKS_APP = { navigate };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

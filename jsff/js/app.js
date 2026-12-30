/* ============================================================
   计算方法 · 交互式高分备考课程 主应用引擎 (app.js)
   100% 本地离线运行，支持双击 file:// 打开
   ============================================================ */

(function () {
  'use strict';

  const STORAGE_KEY = 'jsff_xjtu_course_state_v1';

  const defaultState = {
    theme: 'light',
    layoutMode: 'auto', // 'auto' | 'mobile' | 'desktop'（一键切换手机阅读排版）
    motion: true,  // 森林动态背景（飘落叶影/夜间萤火虫）
    filter: 'all', // 'all' | 'core'
    route: 'home', // 'home' | 'ch-1'..'ch-9' | 'exams' | 'formulas' | 'notebook'
    planMode: 'standard24', // 'standard24' | 'sprint14'
    examIdx: 0,
    examEra: 'all',        // 'all' | '2020-2026' | '2017-2019' | '2010-2016' | '2000-2009' | 'official'
    examSort: 'asc',       // 'asc' (按年份从早到晚) | 'desc' (按年份从新到旧)
    completedSections: {}, // { sectionId: true }
    completedDays: {},     // { 'standard24-1': true }
    notebook: {},          // { itemId: { id, title, source, route, question, answer, solution, addedAt } }
    timerSeconds: 0
  };

  let state = loadState();
  let timerInterval = null;
  let searchIndex = [];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const parsed = JSON.parse(raw);
      return Object.assign(JSON.parse(JSON.stringify(defaultState)), parsed);
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore storage quota errors
    }
  }

  // 安全渲染 KaTeX 数学公式
  function renderMath(el) {
    if (!el || typeof renderMathInElement !== 'function') return;
    try {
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
    } catch (e) {
      console.warn('KaTeX render warning:', e);
    }
  }

  function tierBadgeHTML(tier) {
    if (tier === 'core') return '<span class="tier-tag tier-core">🔥 高频必考</span>';
    if (tier === 'ref') return '<span class="tier-tag tier-ref">📚 参考书补充</span>';
    return '<span class="tier-tag tier-ppt">📘 PPT 完整考点</span>';
  }

  function getOrderedChapters() {
    const chMap = window.JSFF_COURSE.chapters || {};
    return [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => chMap[i]).filter(Boolean);
  }

  function getChapterProgress(ch) {
    if (!ch || !ch.sections || !ch.sections.length) return { done: 0, total: 0, pct: 0 };
    const total = ch.sections.length;
    const done = ch.sections.filter(s => state.completedSections[s.id]).length;
    return { done, total, pct: Math.round((done / total) * 100) };
  }

  function getOverallProgress() {
    const chs = getOrderedChapters();
    let done = 0, total = 0;
    chs.forEach(c => {
      const p = getChapterProgress(c);
      done += p.done;
      total += p.total;
    });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  // 构建全局搜索索引
  function buildSearchIndex() {
    searchIndex = [];
    const chs = getOrderedChapters();
    chs.forEach(ch => {
      searchIndex.push({
        title: `第${ch.id}章 ${ch.title}`,
        sub: ch.summary,
        tag: ch.examWeight,
        route: `ch-${ch.id}`,
        anchor: ''
      });
      (ch.sections || []).forEach(sec => {
        const plain = (sec.content || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
        searchIndex.push({
          title: `${sec.title}`,
          sub: `第${ch.id}章 · ${plain.slice(0, 110)}`,
          tag: sec.tier === 'core' ? '🔥 必考' : '📘 PPT',
          route: `ch-${ch.id}`,
          anchor: sec.id,
          fullText: `${sec.title} ${plain} ${(sec.intuition || '')} ${(sec.refSupplement || '')}`.toLowerCase()
        });
        (sec.examples || []).forEach(ex => {
          const qPlain = (ex.question || '').replace(/<[^>]+>/g, ' ');
          searchIndex.push({
            title: `例题：${ex.title}`,
            sub: `第${ch.id}章 · ${qPlain.slice(0, 90)}`,
            tag: '典型例题',
            route: `ch-${ch.id}`,
            anchor: sec.id,
            fullText: `${ex.title} ${qPlain}`.toLowerCase()
          });
        });
      });
    });

    (window.JSFF_COURSE.exams || []).forEach((ex, idx) => {
      const allQ = [...(ex.fillQuestions || []), ...(ex.shortQuestions || [])];
      allQ.forEach(q => {
        const qp = (q.question || '').replace(/<[^>]+>/g, ' ');
        searchIndex.push({
          title: `${ex.title} · ${q.label}`,
          sub: qp.slice(0, 100),
          tag: '📝 真题',
          route: `exams`,
          examIdx: idx,
          anchor: q.id,
          fullText: `${ex.title} ${q.label} ${qp} ${(q.tags || []).join(' ')}`.toLowerCase()
        });
      });
    });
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

  // 更新侧边栏与顶部进度
  function updateChrome() {
    // 手机阅读排版模式同步
    const mobileOn = isMobileReaderActive();
    document.body.classList.toggle('mobile-reader-mode', mobileOn);
    document.documentElement.setAttribute('data-layout', mobileOn ? 'mobile' : 'desktop');
    const layoutBtn = document.getElementById('btn-layout-mode');
    if (layoutBtn) {
      layoutBtn.classList.toggle('active', mobileOn);
      layoutBtn.innerHTML = mobileOn
        ? '<span class="lt-ico">🖥️</span><span class="lt-text">桌面版</span>'
        : '<span class="lt-ico">📱</span><span class="lt-text">手机版</span>';
      layoutBtn.title = mobileOn
        ? '当前为手机阅读专注排版（点击切回完整桌面三栏版）'
        : '一键切换适合手机阅读的单栏专注排版';
    }
    if (!mobileOn) closeMobileOverlays();

    // 底部手机快捷栏激活态同步
    document.querySelectorAll('#mobile-dock .dock-btn[data-dock-route]').forEach(btn => {
      const r = btn.dataset.dockRoute;
      const active = state.route === r || (r === 'exams' && state.route === 'mocks');
      btn.classList.toggle('active', active);
    });

    // 主题（晨雾森林 / 萤火夜林）与森林动态背景同步
    document.documentElement.setAttribute('data-theme', state.theme);
    const themeBtn = document.getElementById('btn-theme');
    if (themeBtn) {
      themeBtn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
      themeBtn.title = state.theme === 'dark' ? '切换到晨光热带雨林（日间）' : '切换到月夜萤火雨林（夜间护眼）';
    }
    const motionBtn = document.getElementById('btn-motion');
    if (motionBtn) {
      const on = state.motion !== false;
      motionBtn.classList.toggle('motion-off', !on);
      motionBtn.textContent = on ? '🍃' : '🍂';
      motionBtn.title = on ? '热带雨林动态光影：已开启（点击关闭）' : '热带雨林动态光影：已静止（点击开启）';
    }
    if (window.JSFF_FOREST) {
      window.JSFF_FOREST.setTheme(state.theme);
      window.JSFF_FOREST.setMotion(state.motion !== false);
    }

    // 过滤模式
    document.body.classList.toggle('filter-core-only', state.filter === 'core');
    document.querySelectorAll('.filter-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === state.filter);
    });

    // 总体进度
    const ov = getOverallProgress();
    const ovText = document.getElementById('overall-progress-text');
    if (ovText) ovText.textContent = `${ov.pct}% (${ov.done}/${ov.total})`;

    // 错题本数量
    const nbCount = Object.keys(state.notebook || {}).length;
    const nbEl = document.getElementById('notebook-count');
    if (nbEl) {
      nbEl.textContent = nbCount;
      nbEl.className = 'nav-badge ' + (nbCount > 0 ? 'badge-red' : '');
    }

    // 同步划重点 & 摘抄本计数徽章
    if (window.JSFF_ANNOTATOR && typeof window.JSFF_ANNOTATOR.syncBadges === 'function') {
      window.JSFF_ANNOTATOR.syncBadges();
    }

    // 真题与模拟卷数量动态更新
    const examTitleEl = document.getElementById('nav-exams-title');
    const mockTitleEl = document.getElementById('nav-mocks-title');
    if (window.JSFF_COURSE.exams) {
      const realCnt = window.JSFF_COURSE.exams.filter(e => !e.isMock).length;
      const mockCnt = window.JSFF_COURSE.exams.filter(e => e.isMock).length;
      if (examTitleEl) examTitleEl.textContent = `历年真题实战 (${realCnt}套)`;
      if (mockTitleEl) mockTitleEl.textContent = `全真模拟考卷 (${mockCnt}套)`;
    }

    // 侧边栏全局项高亮
    document.querySelectorAll('#nav-global .nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.route === state.route);
    });

    // 渲染左侧章节列表
    const navCh = document.getElementById('nav-chapters');
    if (navCh) {
      const chs = getOrderedChapters();
      navCh.innerHTML = chs.map(ch => {
        const p = getChapterProgress(ch);
        const isActive = state.route === `ch-${ch.id}`;
        const isDone = p.total > 0 && p.done === p.total;
        return `
          <button class="nav-item ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}" data-route="ch-${ch.id}">
            <span class="nav-ch-num">${isDone ? '✓' : ch.id}</span>
            <span class="nav-title">${ch.title}</span>
            <span class="nav-badge ${p.pct === 100 ? 'badge-ok' : ''}">${p.pct}%</span>
          </button>
        `;
      }).join('');
    }
  }

  // 路由导航
  function navigate(route, anchorId, extra) {
    state.route = route;
    if (route === 'mocks') {
      state.examEra = 'mock';
    } else if (route === 'exams' && state.examEra === 'mock' && !(extra && typeof extra.examIdx === 'number')) {
      state.examEra = 'all';
    }
    if (extra && typeof extra.examIdx === 'number') {
      state.examIdx = extra.examIdx;
      const targetEx = (window.JSFF_COURSE.exams || [])[extra.examIdx];
      state.examEra = (targetEx && targetEx.isMock) ? 'mock' : 'all';
      if (targetEx && targetEx.isMock) state.route = 'mocks';
    }
    saveState();
    updateChrome();
    renderPage();

    const scrollBox = document.getElementById('content-scroll');
    if (anchorId) {
      setTimeout(() => {
        const target = document.getElementById(anchorId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else if (scrollBox) {
      scrollBox.scrollTo({ top: 0, behavior: 'auto' });
      requestAnimationFrame(() => { scrollBox.scrollTop = 0; });
    }
  }

  function getContext() {
    if (state.route === 'exams' || state.route === 'mocks') {
      const exams = window.JSFF_COURSE.exams || [];
      const idx = Math.min(Math.max(state.examIdx || 0, 0), Math.max(exams.length - 1, 0));
      const ex = exams[idx];
      const key = ex ? `exam-${ex.id || ex.yearBadge || ex.year || idx}` : `exam-${idx}`;
      return {
        route: state.route,
        pageKey: key,
        pageTitle: ex ? ex.title : '历年真题',
        examIdx: idx
      };
    }
    if (state.route && state.route.startsWith('ch-')) {
      const chId = parseInt(state.route.replace('ch-', ''), 10);
      const ch = (window.JSFF_COURSE.chapters || {})[chId];
      return {
        route: state.route,
        pageKey: state.route,
        pageTitle: ch ? `第${ch.id}章 ${ch.title}` : state.route,
        examIdx: null
      };
    }
    const map = {
      home: '学习总览',
      formulas: '必背公式与手算秘籍',
      notebook: '错题本与收藏夹',
      notes: '重点摘抄本'
    };
    return {
      route: state.route || 'home',
      pageKey: state.route || 'home',
      pageTitle: map[state.route] || '计算方法课程',
      examIdx: null
    };
  }

  function restorePageAnnotations(root) {
    if (window.JSFF_ANNOTATOR && typeof window.JSFF_ANNOTATOR.restoreHighlights === 'function' && state.route !== 'notes') {
      window.JSFF_ANNOTATOR.restoreHighlights(root);
    }
  }

  function renderPage() {
    const root = document.getElementById('page-root');
    const tocList = document.getElementById('toc-list');
    if (!root) return;

    if (state.route === 'home') {
      renderHome(root, tocList);
    } else if (state.route === 'exams' || state.route === 'mocks') {
      renderExams(root, tocList);
    } else if (state.route === 'formulas') {
      renderFormulas(root, tocList);
    } else if (state.route === 'notes') {
      if (window.JSFF_ANNOTATOR && typeof window.JSFF_ANNOTATOR.renderNotesPage === 'function') {
        window.JSFF_ANNOTATOR.renderNotesPage(root, tocList);
      }
      return;
    } else if (state.route === 'notebook') {
      renderNotebook(root, tocList);
    } else if (state.route.startsWith('ch-')) {
      const chId = parseInt(state.route.replace('ch-', ''), 10);
      renderChapter(root, tocList, chId);
    } else {
      renderHome(root, tocList);
    }

    renderMath(root);
    if (window.JSFF_DEMOS && typeof window.JSFF_DEMOS.mountAll === 'function') {
      window.JSFF_DEMOS.mountAll(root);
    }
    restorePageAnnotations(root);
  }

  // ==================== 1. 首页：总览 + 打卡计划 ====================
  function renderHome(root, tocList) {
    const meta = window.JSFF_COURSE.meta || {};
    const chs = getOrderedChapters();
    const exams = window.JSFF_COURSE.exams || [];
    const ov = getOverallProgress();
    const plans = (meta.plans && meta.plans[state.planMode]) || [];
    const doneDays = plans.filter((_, idx) => state.completedDays[`${state.planMode}-${idx}`]).length;

    root.innerHTML = `
      <div class="hero-card" id="home-hero">
        <h2>《计算方法》全考点交互式高分备考课程</h2>
        <p>面向<strong>零基础起步 · 闭卷无计算器 · 3–4周每天约2小时</strong>的系统化备考课程。完整覆盖西安交大 9 章课程 PPT（402 页）全部考点与核心例题，深度融合李乃成/梅立泉《数值分析》补充推导与 <strong>${exams.length} 套完整历年真题（2000–2026 按年份排列）</strong>。</p>
        <div class="hero-stats">
          <div class="hero-stat">
            <div class="hero-stat-val">9 章 · 402 页</div>
            <div class="hero-stat-lbl">纯图版 PPT 全量精读还原</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">10+ 交互动画</div>
            <div class="hero-stat-lbl">步进分解 / 蛛网图 / 稳定域</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">${exams.length} 套历年真题</div>
            <div class="hero-stat-lbl">2000–2026 按年份全解 + 官方答案</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">${ov.pct}%</div>
            <div class="hero-stat-lbl">当前知识模块通关进度</div>
          </div>
        </div>
      </div>

      <div class="card" id="home-strategy">
        <h3 class="card-title">🎯 考情解密与高分策略（先看这 3 点，少走一半弯路）</h3>
        <div class="callout core-box">
          <div class="callout-title">近五年试卷结构极度稳定：51 分概念/计算填空 + 49 分 7 道固定套路大题</div>
          <p style="margin:4px 0 0;">纵观 <strong>2000–2026 年共 ${exams.length} 套历年真题</strong>，西交大核心母题跨度 20 余年反复复现！掌握 9 章核心算法模板与闭卷手算检验法，重点吃透 <strong>2020–2026 近五年高频卷</strong>，辅以 2000–2019 经典卷强化，稳冲 <strong>90+</strong>！顶部可随时切换 <code>🔥 仅看必考</code> 用于考前冲刺。</p>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>题型</th>
              <th>分值构成</th>
              <th>高频覆盖章节与核心母题</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>一、填空题</strong></td>
              <td>17空 × 3分 = <strong>51分</strong></td>
              <td>有效数字(Ch1)、范数/条件数/$LDL^T$(Ch2)、迭代收敛条件(Ch3)、Lagrange恒等式/高阶差商秒杀/三次样条系数(Ch4)、最小二乘法方程(Ch5)、Simpson/高斯求积误差/数值微分(Ch6)、迭代收敛点与收敛阶(Ch7)、<strong>乘幂/反幂迭代1次(Ch8送分)</strong></td>
            </tr>
            <tr>
              <td><strong>二、简答计算题</strong></td>
              <td>7题 × 7分 = <strong>49分</strong></td>
              <td>① Ch2 $A=LU$ 分解求解(3×3~5×5)；② Ch3 Jacobi/GS格式与收敛性(含参$a$)；③ Ch4 Hermite带导数插值/Lagrange插值；④ Ch5 连续最优平方逼近；⑤ Ch6 待定系数求积/两点Gauss公式；⑥ Ch7 构造收敛迭代/牛顿法/松弛加速；⑦ Ch9 二阶ODE化一阶写Euler与RK4 / 待定系数多步法</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="card" id="home-chapters">
        <h3 class="card-title">
          <span>📚 课程章节地图（点击进入交互精讲）</span>
          <span class="tier-tag tier-ok">已完成 ${ov.done} / ${ov.total} 小节</span>
        </h3>
        <div class="chapter-grid">
          ${chs.map(ch => {
            const p = getChapterProgress(ch);
            return `
              <div class="ch-card" data-jump-route="ch-${ch.id}">
                <div class="ch-card-top">
                  <span class="ch-card-num">第 ${ch.id} 章</span>
                  <span class="ch-card-score">${ch.examWeight}</span>
                </div>
                <h3>${ch.title}</h3>
                <p class="ch-card-desc">${ch.summary}</p>
                <div class="ch-card-foot">
                  <span>PPT ${ch.pptPages}页 · 建议 ${ch.studyHours}</span>
                  <strong style="color:${p.pct===100?'var(--ok)':'var(--primary)'}">${p.pct}%</strong>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="card" id="home-plan">
        <h3 class="card-title">
          <span>📅 每日学习打卡计划（每天 ~2 小时）</span>
          <span class="tier-tag tier-ok">已打卡 ${doneDays} / ${plans.length} 天</span>
        </h3>
        <div class="plan-tabs">
          <button class="btn-sm ${state.planMode === 'standard24' ? 'btn-primary' : 'btn-outline'}" data-plan-mode="standard24">🌟 24天稳冲90+方案（3.5周 · 每天2h，推荐）</button>
          <button class="btn-sm ${state.planMode === 'sprint14' ? 'btn-primary' : 'btn-outline'}" data-plan-mode="sprint14">⚡ 14天紧凑冲刺方案（2周 · 每天2.5h）</button>
        </div>
        <div id="plan-list">
          ${plans.map((item, idx) => {
            const key = `${state.planMode}-${idx}`;
            const checked = !!state.completedDays[key];
            return `
              <div class="plan-day ${checked ? 'checked' : ''}">
                <input type="checkbox" class="plan-checkbox" data-plan-key="${key}" ${checked ? 'checked' : ''} />
                <span class="plan-day-badge">${item.day}</span>
                <div class="plan-day-main">
                  <div class="plan-day-title">${item.title}</div>
                  <div class="plan-day-desc">${item.tasks}</div>
                </div>
                ${item.route ? `<button class="btn-sm btn-outline" data-jump-route="${item.route}">去学习 →</button>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    // 绑定首页事件
    root.querySelectorAll('[data-jump-route]').forEach(el => {
      el.addEventListener('click', () => navigate(el.dataset.jumpRoute));
    });
    root.querySelectorAll('[data-plan-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.planMode = btn.dataset.planMode;
        saveState();
        renderHome(root, tocList);
        renderMath(root);
        restorePageAnnotations(root);
      });
    });
    root.querySelectorAll('.plan-checkbox').forEach(cb => {
      cb.addEventListener('change', () => {
        if (cb.checked) state.completedDays[cb.dataset.planKey] = true;
        else delete state.completedDays[cb.dataset.planKey];
        saveState();
        cb.closest('.plan-day').classList.toggle('checked', cb.checked);
      });
    });

    if (tocList) {
      tocList.innerHTML = [
        { id: 'home-hero', text: '课程总览' },
        { id: 'home-strategy', text: '考情解密与分值分布' },
        { id: 'home-chapters', text: '第1–9章章节地图' },
        { id: 'home-plan', text: '每日2小时打卡计划' }
      ].map(t => `<a class="toc-link" data-scroll="${t.id}">${t.text}</a>`).join('');
      bindTocLinks(tocList);
    }
  }

  // ==================== 2. 章节精讲页 ====================
  function renderChapter(root, tocList, chId) {
    const ch = (window.JSFF_COURSE.chapters || {})[chId];
    if (!ch) {
      root.innerHTML = `<div class="card"><h3>章节内容加载中或不存在</h3></div>`;
      return;
    }
    const p = getChapterProgress(ch);
    const prevCh = chId > 1 ? chId - 1 : null;
    const nextCh = chId < 9 ? chId + 1 : null;

    root.innerHTML = `
      <div class="ch-header" id="ch-top">
        <div class="ch-header-meta">
          <span class="tier-tag tier-ppt">第 ${ch.id} 章 · ${ch.subtitle || ''}</span>
          <span class="tier-tag tier-core">${ch.examWeight}</span>
          <span class="tier-tag tier-ok">本章节进度 ${p.done}/${p.total} (${p.pct}%)</span>
        </div>
        <h2>第 ${ch.id} 章：${ch.title}</h2>
        <p class="ch-header-summary">${ch.summary}</p>
        <div class="ch-radar-grid">
          <div class="radar-box">
            <div class="radar-label">📖 对应原始资料</div>
            <div class="radar-val">PPT 第${ch.id}章（${ch.pptPages}页）+ 教材对应章</div>
          </div>
          <div class="radar-box">
            <div class="radar-label">⏱️ 建议学习耗时</div>
            <div class="radar-val">${ch.studyHours}</div>
          </div>
          <div class="radar-box">
            <div class="radar-label">🧮 闭卷无计算器预警</div>
            <div class="radar-val">${ch.handCalcWarning}</div>
          </div>
        </div>
        ${ch.prereq ? `
          <details class="fold-box" style="margin-top:14px;">
            <summary>🧠 0基础前置数学 3 分钟唤醒包（开始本章前建议扫一眼）</summary>
            <div class="fold-body">${ch.prereq}</div>
          </details>
        ` : ''}
      </div>

      ${(ch.roadmap && ch.roadmap.length) ? `
        <div class="chapter-roadmap" id="ch-${ch.id}-roadmap">
          <div class="roadmap-head">
            <h3>🗺️ 本章方法演进路线图：每个算法为什么会被发明出来？</h3>
            <span class="tier-tag tier-ok">先看全局演进，再入分节推导</span>
          </div>
          <div class="roadmap-track">
            ${ch.roadmap.map((node, ni) => `
              <div class="roadmap-node">
                <div class="roadmap-step-tag">${node.step || `0${ni + 1}`}</div>
                <div class="roadmap-node-title">${node.title}</div>
                <div class="roadmap-node-desc">${node.desc}</div>
                ${node.pain ? `<div class="roadmap-node-pain">${node.pain}</div>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${(ch.sections || []).map((sec, sIdx) => {
        const isDone = !!state.completedSections[sec.id];
        return `
          <section class="section-block" id="${sec.id}" data-tier="${sec.tier || 'ppt'}">
            <div class="section-head">
              <div>
                <div style="margin-bottom:6px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                  ${tierBadgeHTML(sec.tier)}
                  ${sec.pptRange ? `<span class="tier-tag" style="background:var(--bg-soft);color:var(--text-3);">PPT ${sec.pptRange}</span>` : ''}
                </div>
                <h3>${sec.title}</h3>
              </div>
              <button class="btn-sm ${isDone ? 'btn-ok' : 'btn-outline'} btn-mark-sec" data-sec-id="${sec.id}">
                ${isDone ? '✓ 已掌握' : '○ 标记掌握'}
              </button>
            </div>

            ${sec.intuition ? `
              <div class="callout intuition">
                <div class="callout-title">💡 直觉理解：先懂思想再记公式</div>
                <div>${sec.intuition}</div>
              </div>
            ` : ''}

            <div class="section-body">${sec.content || ''}</div>

            ${(sec.derivation && sec.derivation.steps && sec.derivation.steps.length) ? `
              <div class="stepper-card" data-stepper-total="${sec.derivation.steps.length}" data-stepper-shown="1">
                <div class="stepper-head">
                  <span class="stepper-title">📝 ${sec.derivation.title}</span>
                  <div class="stepper-actions">
                    <span class="stepper-progress">第 <strong class="st-cur">1</strong> / ${sec.derivation.steps.length} 步</span>
                    <button class="btn-xs btn-primary btn-st-next">下一步推导 →</button>
                    <button class="btn-xs btn-outline btn-st-all">展开全部</button>
                    <button class="btn-xs btn-ghost btn-st-reset">重置</button>
                  </div>
                </div>
                <div class="stepper-body">
                  ${sec.derivation.steps.map((st, sti) => `
                    <div class="stepper-step ${sti === 0 ? '' : 'hidden'}" data-step-idx="${sti}">
                      <div class="stepper-step-label">${st.label}</div>
                      <div>${st.body}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            ${sec.demo ? `
              <div class="demo-box" data-demo-id="${sec.demo.id}">
                <div class="demo-header">
                  <span class="demo-title">🎛️ 交互实验室：${sec.demo.title}</span>
                  <span class="tier-tag tier-ppt">动手调参数/步进看过程</span>
                </div>
                <div class="demo-body" id="mount-${sec.demo.id}">
                  <p style="color:var(--text-3);font-size:13px;">交互组件加载中...</p>
                </div>
              </div>
            ` : ''}

            ${sec.refSupplement ? `
              <details class="fold-box ref-box" data-tier="ref">
                <summary>📚 参考书（李乃成/梅立泉《数值分析》）深度补充与推导</summary>
                <div class="fold-body">${sec.refSupplement}</div>
              </details>
            ` : ''}

            ${(sec.examples && sec.examples.length) ? `
              <div style="margin-top:16px;">
                <h4 style="margin:0 0 8px;font-size:15px;color:var(--text-2);">📌 本节经典例题 &amp; 典型母题（共 ${sec.examples.length} 题）</h4>
                ${sec.examples.map(ex => renderExampleCard(ex, `ch-${ch.id}`)).join('')}
              </div>
            ` : ''}
          </section>
        `;
      }).join('')}

      ${(ch.quiz && ch.quiz.length) ? `
        <section class="section-block" id="ch-${ch.id}-quiz" data-tier="core">
          <div class="section-head">
            <div>
              <div style="margin-bottom:6px;"><span class="tier-tag tier-core">🎯 本章通关自测（即时核对）</span></div>
              <h3>第 ${ch.id} 章 随堂巩固与自检</h3>
            </div>
          </div>
          ${ch.quiz.map((q, qi) => renderQuizItem(q, qi + 1, `第${ch.id}章自测`, `ch-${ch.id}`)).join('')}
        </section>
      ` : ''}

      <div class="ch-footer-nav">
        <div>
          ${prevCh ? `<button class="btn btn-outline" data-jump-route="ch-${prevCh}">← 上一章：第 ${prevCh} 章</button>` : `<button class="btn btn-outline" data-jump-route="home">← 返回总览</button>`}
        </div>
        <div>
          <button class="btn btn-ghost" id="btn-mark-all-ch">✓ 标记本章全部已掌握</button>
        </div>
        <div>
          ${nextCh ? `<button class="btn btn-primary" data-jump-route="ch-${nextCh}">下一章：第 ${nextCh} 章 →</button>` : `<button class="btn btn-primary" data-jump-route="exams">进入历年真题实战 (${(window.JSFF_COURSE.exams || []).length}套) →</button>`}
        </div>
      </div>
    `;

    bindInteractiveCards(root);

    root.querySelectorAll('.btn-mark-sec').forEach(btn => {
      btn.addEventListener('click', () => {
        const sid = btn.dataset.secId;
        if (state.completedSections[sid]) delete state.completedSections[sid];
        else state.completedSections[sid] = true;
        saveState();
        updateChrome();
        const done = !!state.completedSections[sid];
        btn.className = `btn-sm ${done ? 'btn-ok' : 'btn-outline'} btn-mark-sec`;
        btn.textContent = done ? '✓ 已掌握' : '○ 标记掌握';
      });
    });

    const markAllBtn = root.querySelector('#btn-mark-all-ch');
    if (markAllBtn) {
      markAllBtn.addEventListener('click', () => {
        (ch.sections || []).forEach(s => { state.completedSections[s.id] = true; });
        saveState();
        updateChrome();
        renderChapter(root, tocList, chId);
        renderMath(root);
        if (window.JSFF_DEMOS) window.JSFF_DEMOS.mountAll(root);
        restorePageAnnotations(root);
      });
    }

    root.querySelectorAll('[data-jump-route]').forEach(el => {
      el.addEventListener('click', () => navigate(el.dataset.jumpRoute));
    });

    // 右侧 TOC
    if (tocList) {
      const items = [{ id: 'ch-top', text: `第${ch.id}章 考情概览` }];
      if (ch.roadmap && ch.roadmap.length) {
        items.push({ id: `ch-${ch.id}-roadmap`, text: '🗺️ 方法演进路线图' });
      }
      (ch.sections || []).forEach(s => {
        items.push({ id: s.id, text: (s.tier === 'core' ? '🔥 ' : '') + s.title });
      });
      if (ch.quiz && ch.quiz.length) {
        items.push({ id: `ch-${ch.id}-quiz`, text: '🎯 本章随堂自测' });
      }
      tocList.innerHTML = items.map(t => `<a class="toc-link" data-scroll="${t.id}">${t.text}</a>`).join('');
      bindTocLinks(tocList);
    }
  }

  function renderExampleCard(ex, route) {
    const inNb = !!state.notebook[ex.id];
    return `
      <div class="example-card" data-tier="${ex.tier || 'ppt'}">
        <div class="example-head">
          <div class="example-title">
            <span>${ex.title}</span>
            ${ex.source ? `<span class="tier-tag" style="background:var(--bg-elev);color:var(--text-3);">${ex.source}</span>` : ''}
          </div>
          <button class="btn-xs btn-outline btn-fav" style="flex:none;"
            data-fav-id="${ex.id}"
            data-fav-title="${escapeAttr(ex.title)}"
            data-fav-source="${escapeAttr(ex.source || '典型例题')}"
            data-fav-route="${route}">
            ${inNb ? '★ 已收藏' : '☆ 收藏/错题'}
          </button>
        </div>
        <div class="example-body">
          <div class="ex-question-src">${ex.question}</div>
          <div class="example-actions">
            ${ex.hint ? `<button class="btn-sm btn-outline btn-toggle-hint">💡 思路提示</button>` : ''}
            <button class="btn-sm btn-primary btn-toggle-sol">📝 展开完整解答</button>
          </div>
          ${ex.hint ? `<div class="example-hint"><strong>💡 解题切入点：</strong>${ex.hint}</div>` : ''}
          <div class="example-sol ex-solution-src">${ex.solution}</div>
        </div>
      </div>
    `;
  }

  function renderQuizItem(q, num, sourceLabel, route) {
    const inNb = !!state.notebook[q.id];
    const isFill = q.type === 'fill';
    return `
      <div class="exam-q" id="${q.id}">
        <div class="exam-q-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong>${q.label || `第 ${num} 题`}</strong>
            ${q.score ? `<span class="tier-tag tier-core">${q.score}分</span>` : ''}
            ${(q.tags || []).map(t => `<span class="tier-tag tier-ppt">${t}</span>`).join('')}
          </div>
          <button class="btn-xs btn-outline btn-fav" style="flex:none;"
            data-fav-id="${q.id}"
            data-fav-title="${escapeAttr((q.label || `第${num}题`) + (q.tags ? ' · ' + q.tags.join('/') : ''))}"
            data-fav-source="${escapeAttr(sourceLabel)}"
            data-fav-route="${route}">
            ${inNb ? '★ 在错题本' : '☆ 加入错题本'}
          </button>
        </div>
        <div class="ex-question-src">${q.question}</div>

        ${isFill ? `
          <div class="quiz-input-row">
            <input type="text" class="quiz-input" placeholder="输入你的手算答案（如 3 或 1/2，多空用逗号隔开）..." />
            <button class="btn-sm btn-primary btn-check-fill" data-accept="${escapeAttr(JSON.stringify(q.accept || []))}" data-ans-show="${escapeAttr(q.answerDisplay || q.answer || '')}">核对答案</button>
            <button class="btn-sm btn-outline btn-toggle-sol">展开解析</button>
          </div>
          <div class="quiz-feedback"></div>
        ` : `
          <div class="example-actions">
            ${q.hint ? `<button class="btn-sm btn-outline btn-toggle-hint">💡 思路与公式提示</button>` : ''}
            <button class="btn-sm btn-primary btn-toggle-sol">📝 展开标准手算步骤与采分点</button>
          </div>
        `}

        ${q.hint ? `<div class="example-hint"><strong>💡 思路提示：</strong>${q.hint}</div>` : ''}
        <div class="example-sol ex-solution-src">
          ${q.answerDisplay ? `<div style="margin-bottom:8px;"><strong>✅ 标准答案：</strong>${q.answerDisplay}</div>` : ''}
          ${q.solution || ''}
          ${(q.rubric && q.rubric.length) ? `
            <div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--border);">
              <strong>🎯 阅卷采分点与闭卷防丢分提醒：</strong>
              <ul class="rubric-list">${q.rubric.map(r => `<li>${r}</li>`).join('')}</ul>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  // ==================== 3. 历年真题实战页（支持按年份排列与年代筛选） ====================
  function renderExams(root, tocList) {
    const allExams = window.JSFF_COURSE.exams || [];
    if (!allExams.length) {
      root.innerHTML = `<div class="card"><h3>真题数据加载中...</h3></div>`;
      return;
    }

    // 保留全局原始索引，按年代过滤并按年份升序/降序排列
    const era = state.examEra || 'all';
    const sortDir = state.examSort === 'desc' ? 'desc' : 'asc';
    const indexed = allExams.map((ex, origIdx) => ({ ex, origIdx }));
    const filtered = indexed.filter(({ ex }) => {
      if (era === 'all') return true;
      if (era === 'official') return !!ex.hasOfficialAns;
      return ex.era === era;
    });
    const ordered = filtered.slice().sort((a, b) => {
      const ka = a.ex.sortKey || a.ex.year || 0;
      const kb = b.ex.sortKey || b.ex.year || 0;
      return sortDir === 'asc' ? ka - kb : kb - ka;
    });

    // 确保当前选中试卷位于可见列表内
    let activeIdx = Math.min(Math.max(state.examIdx || 0, 0), allExams.length - 1);
    if (ordered.length && !ordered.some(item => item.origIdx === activeIdx)) {
      activeIdx = ordered[0].origIdx;
      state.examIdx = activeIdx;
    }
    const exam = allExams[activeIdx];
    const posInOrdered = ordered.findIndex(item => item.origIdx === activeIdx);
    const prevItem = posInOrdered > 0 ? ordered[posInOrdered - 1] : null;
    const nextItem = posInOrdered >= 0 && posInOrdered < ordered.length - 1 ? ordered[posInOrdered + 1] : null;

    const countByEra = (key) => {
      if (key === 'all') return allExams.length;
      if (key === 'official') return allExams.filter(e => e.hasOfficialAns).length;
      return allExams.filter(e => e.era === key).length;
    };

    const eraDefs = [
      { key: 'all', label: `全部试卷 (${countByEra('all')}套)` },
      { key: 'mock', label: `🎯 全真模拟卷 (${countByEra('mock')}套)` },
      { key: '2020-2026', label: `🔥 近五年高频 2020–2026 (${countByEra('2020-2026')})` },
      { key: '2017-2019', label: `2017–2019 (${countByEra('2017-2019')})` },
      { key: '2010-2016', label: `2010–2016 (${countByEra('2010-2016')})` },
      { key: '2000-2009', label: `2000–2009 经典 (${countByEra('2000-2009')})` },
      { key: 'official', label: `★ 含官方答案 (${countByEra('official')}套)` }
    ];

    root.innerHTML = `
      <div class="ch-header" id="exam-top">
        <div class="ch-header-meta">
          <span class="tier-tag tier-core">2000–2026 共 ${allExams.length} 套真题 · 按年份完整收录</span>
          <span class="tier-tag tier-ok">含 ${countByEra('official')} 套官方标准答案与评分标准</span>
          <span class="tier-tag tier-ppt">闭卷手算全验算 · 一键加入错题本</span>
        </div>
        <h2>📝 历年真题实战库（按年份排列）</h2>
        <p class="ch-header-summary">已将收集到的 <strong>2000–2026 年共 ${allExams.length} 套</strong>西交大《计算方法》历年真题（已合并去重 2022 年卷并同步官方采分点）严格按年份排列。考前冲刺建议优先刷 <strong>2020–2026 近五年高频卷</strong>，再按年份纵向溯源经典母题！</p>

        <div class="exam-era-bar">
          ${eraDefs.map(d => `
            <button class="era-chip ${era === d.key ? 'active' : ''}" data-era="${d.key}">${d.label}</button>
          `).join('')}
        </div>

        <div class="exam-toolbar">
          <div class="exam-toolbar-left">
            <button class="btn-sm btn-outline" id="btn-toggle-exam-sort" title="切换按年份升序或降序排列">
              ${sortDir === 'asc' ? '📅 按年份升序 ↑（2000 → 2026）' : '📅 按年份降序 ↓（2026 → 2000）'}
            </button>
            <span class="exam-pos-hint">当前第 <strong>${posInOrdered + 1}</strong> / ${ordered.length} 套</span>
          </div>
          <div class="exam-toolbar-right">
            <button class="btn-sm btn-outline" id="btn-exam-prev" ${prevItem ? `data-jump-exam="${prevItem.origIdx}"` : 'disabled'}>← 上一套</button>
            <button class="btn-sm btn-outline" id="btn-exam-next" ${nextItem ? `data-jump-exam="${nextItem.origIdx}"` : 'disabled'}>下一套 →</button>
            <button class="btn-sm btn-ghost" id="btn-expand-all-sol">展开/收起本卷全部解析</button>
          </div>
        </div>

        <div class="exam-year-grid">
          ${ordered.map(({ ex, origIdx }) => `
            <button class="year-pill ${origIdx === activeIdx ? 'active' : ''} ${ex.hasOfficialAns ? 'has-official' : ''}" data-select-exam="${origIdx}" title="${escapeAttr(ex.title)}">
              <span class="year-pill-txt">${ex.yearBadge || (ex.year + '年')}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="card exam-meta-banner" id="exam-info">
        <div class="exam-meta-row">
          <div>
            <h3 style="margin:0 0 4px;font-size:18px;">${exam.title}</h3>
            <div style="font-size:13px;color:var(--text-3);">${exam.subtitle || ''}</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            ${exam.examDate ? `<span class="tier-tag tier-ppt">🗓️ ${exam.examDate}</span>` : ''}
            ${exam.hasOfficialAns ? `<span class="tier-tag tier-ok">★ 含官方标准答案</span>` : `<span class="tier-tag" style="background:var(--bg-soft);color:var(--text-3);">✓ Python 精确验算全解</span>`}
          </div>
        </div>
        ${exam.isMock ? `
          <div class="callout ok" style="margin:12px 0 0;padding:10px 14px;font-size:13px;">
            <strong>🎯 全真模拟考说明：</strong>本卷严格按照 2022–2026 西交大《计算方法》闭卷考纲命制（<strong>17 空 × 3 分 = 51 分填空 + 7 道 × 7 分 = 49 分大题 = 100 分</strong>），推荐开启左侧栏计时器限时 <strong>120 分钟无计算器</strong>完整手算，完成后逐题核对采分点并收藏错题。
          </div>
        ` : ''}
        ${exam.hasLegacyTopic ? `
          <div class="callout warn" style="margin:12px 0 0;padding:10px 14px;font-size:13px;">
            <strong>💡 大纲变化提示：</strong>本卷属于早期年份，含 1–2 道<strong>一维搜索 / 最速下降法 / 约束优化</strong>题（已标 <code>旧大纲拓展</code> 标签）。现行 9 章课程 PPT 已不含优化章节，时间紧张时可直接跳过标注了 <code>旧大纲拓展</code> 的题目。
          </div>
        ` : ''}
      </div>

      ${(exam.fillQuestions && exam.fillQuestions.length) ? `
        <div class="card" id="exam-part1">
          <h3 class="card-title">
            <span>${exam.part1Title || `${exam.title} · 一、填空题`}</span>
            <span class="tier-tag tier-tip">共 ${exam.fillQuestions.length} 组小题</span>
          </h3>
          ${exam.fillQuestions.map((q, i) => renderQuizItem(q, i + 1, exam.title, 'exams')).join('')}
        </div>
      ` : ''}

      ${(exam.shortQuestions && exam.shortQuestions.length) ? `
        <div class="card" id="exam-part2">
          <h3 class="card-title">
            <span>${exam.part2Title || `${exam.title} · 二、简答与计算题`}</span>
            <span class="tier-tag tier-core">共 ${exam.shortQuestions.length} 道大题</span>
          </h3>
          ${exam.shortQuestions.map((q, i) => renderQuizItem(q, i + 1, exam.title, 'exams')).join('')}
        </div>
      ` : ''}

      <div class="ch-footer-nav">
        <div>
          ${prevItem ? `<button class="btn btn-outline" data-jump-exam="${prevItem.origIdx}">← 上一套：${prevItem.ex.yearBadge || prevItem.ex.year}</button>` : '<span></span>'}
        </div>
        <div>
          <button class="btn btn-ghost" onclick="document.getElementById('content-scroll').scrollTop=0">↑ 回到顶部选年份</button>
        </div>
        <div>
          ${nextItem ? `<button class="btn btn-primary" data-jump-exam="${nextItem.origIdx}">下一套：${nextItem.ex.yearBadge || nextItem.ex.year} →</button>` : '<span></span>'}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-era]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.examEra = btn.dataset.era;
        state.route = state.examEra === 'mock' ? 'mocks' : 'exams';
        saveState();
        updateChrome();
        renderExams(root, tocList);
        renderMath(root);
        restorePageAnnotations(root);
      });
    });

    const sortBtn = root.querySelector('#btn-toggle-exam-sort');
    if (sortBtn) {
      sortBtn.addEventListener('click', () => {
        state.examSort = sortDir === 'asc' ? 'desc' : 'asc';
        saveState();
        renderExams(root, tocList);
        renderMath(root);
        restorePageAnnotations(root);
      });
    }

    root.querySelectorAll('[data-select-exam], [data-jump-exam]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetIdx = parseInt(btn.dataset.selectExam ?? btn.dataset.jumpExam, 10);
        if (isNaN(targetIdx)) return;
        state.examIdx = targetIdx;
        saveState();
        renderExams(root, tocList);
        renderMath(root);
        restorePageAnnotations(root);
        const scrollBox = document.getElementById('content-scroll');
        if (scrollBox && btn.dataset.jumpExam !== undefined) scrollBox.scrollTop = 0;
      });
    });

    let allOpen = false;
    const expandAllBtn = root.querySelector('#btn-expand-all-sol');
    if (expandAllBtn) {
      expandAllBtn.addEventListener('click', () => {
        allOpen = !allOpen;
        root.querySelectorAll('.example-sol').forEach(el => el.classList.toggle('show', allOpen));
        root.querySelectorAll('.btn-toggle-sol').forEach(b => {
          b.textContent = allOpen ? '🔼 收起解答' : '📝 展开完整解答';
        });
      });
    }

    bindInteractiveCards(root);

    if (tocList) {
      const toc = [
        { id: 'exam-top', text: `年份时间轴 (${ordered.length}套)` },
        { id: 'exam-info', text: `${exam.yearBadge || exam.year} 试卷信息` }
      ];
      if (exam.fillQuestions && exam.fillQuestions.length) {
        toc.push({ id: 'exam-part1', text: '一、填空 / 小题' });
        exam.fillQuestions.forEach(q => toc.push({ id: q.id, text: '　' + q.label }));
      }
      if (exam.shortQuestions && exam.shortQuestions.length) {
        toc.push({ id: 'exam-part2', text: '二、简答与计算大题' });
        exam.shortQuestions.forEach(q => toc.push({ id: q.id, text: '　' + q.label }));
      }
      tocList.innerHTML = toc.map(t => `<a class="toc-link" data-scroll="${t.id}">${t.text}</a>`).join('');
      bindTocLinks(tocList);
    }
  }

  // ==================== 4. 必背公式 & 闭卷手算秘籍 ====================
  function renderFormulas(root, tocList) {
    const meta = window.JSFF_COURSE.meta || {};
    const cards = meta.formulaCards || [];
    const tips = meta.mentalMathTips || [];

    root.innerHTML = `
      <div class="ch-header" id="f-top">
        <div class="ch-header-meta">
          <span class="tier-tag tier-core">闭卷背诵专用</span>
          <span class="tier-tag tier-tip">支持 Ctrl+P 打印为考前速览手册</span>
        </div>
        <h2>🗂️ 全书必背公式卡 &amp; 闭卷无计算器手算秘籍</h2>
        <p class="ch-header-summary">把 9 章所有高频公式、定理编号、代数精度表、稳定域表，以及纯手算防错校验法浓缩在这一页。建议考前 3 天每天完整默写/过一遍！</p>
      </div>

      <div class="card" id="f-mental">
        <h3 class="card-title">🧮 闭卷无计算器：纯手算防翻车 6 大铁律</h3>
        <div class="formula-grid">
          ${tips.map(t => `
            <div class="callout warn" style="margin:0;">
              <div class="callout-title">${t.title}</div>
              <div style="font-size:13.5px;">${t.body}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div id="f-cards">
        ${cards.map((c, i) => `
          <div class="card" id="fc-${i}">
            <h3 class="card-title">
              <span>${c.title}</span>
              <button class="btn-sm btn-outline" data-jump-route="${c.route}">回本章精讲 →</button>
            </h3>
            <div>${c.content}</div>
          </div>
        `).join('')}
      </div>
    `;

    root.querySelectorAll('[data-jump-route]').forEach(el => {
      el.addEventListener('click', () => navigate(el.dataset.jumpRoute));
    });

    if (tocList) {
      const toc = [
        { id: 'f-top', text: '速查手册说明' },
        { id: 'f-mental', text: '🧮 纯手算6大铁律' },
        ...cards.map((c, i) => ({ id: `fc-${i}`, text: c.title }))
      ];
      tocList.innerHTML = toc.map(t => `<a class="toc-link" data-scroll="${t.id}">${t.text}</a>`).join('');
      bindTocLinks(tocList);
    }
  }

  // ==================== 5. 错题本 & 收藏夹 ====================
  function renderNotebook(root, tocList) {
    const entries = Object.values(state.notebook || {});
    root.innerHTML = `
      <div class="ch-header">
        <div class="ch-header-meta">
          <span class="tier-tag tier-core">本地自动持久化保存</span>
        </div>
        <h2>⭐ 我的错题本 &amp; 重点收藏夹（共 ${entries.length} 题）</h2>
        <p class="ch-header-summary">在各章例题、随堂测验或 ${(window.JSFF_COURSE.exams || []).length} 套历年真题中点击“☆ 加入错题本”，题目会自动汇总到这里，考前集中二刷清空！</p>
      </div>
      ${entries.length === 0 ? `
        <div class="card" style="text-align:center;padding:40px 20px;">
          <p style="font-size:16px;margin-bottom:12px;">还没有收藏错题 🎉</p>
          <p style="color:var(--text-3);margin-bottom:18px;">在学习章节例题或刷历年真题时，遇到算错、卡壳或容易忘的公式题，点一下右上角「☆ 加入错题本」就会出现在这里。</p>
          <button class="btn btn-primary" data-jump-route="exams">去做历年真题</button>
        </div>
      ` : entries.map(item => `
        <div class="example-card">
          <div class="example-head">
            <div class="example-title">
              <span>${item.title}</span>
              <span class="tier-tag tier-ppt">${item.source}</span>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn-xs btn-outline" data-jump-route="${item.route}">定位原章节</button>
              <button class="btn-xs btn-core btn-remove-nb" data-nb-id="${item.id}">移除</button>
            </div>
          </div>
          <div class="example-body">
            <div>${item.question}</div>
            <div class="example-actions">
              <button class="btn-sm btn-primary btn-toggle-sol">📝 展开解析</button>
            </div>
            <div class="example-sol">${item.solution}</div>
          </div>
        </div>
      `).join('')}
    `;

    bindInteractiveCards(root);
    root.querySelectorAll('.btn-remove-nb').forEach(btn => {
      btn.addEventListener('click', () => {
        delete state.notebook[btn.dataset.nbId];
        saveState();
        updateChrome();
        renderNotebook(root, tocList);
        renderMath(root);
      });
    });
    root.querySelectorAll('[data-jump-route]').forEach(el => {
      el.addEventListener('click', () => navigate(el.dataset.jumpRoute));
    });

    if (tocList) tocList.innerHTML = `<a class="toc-link active">错题汇总 (${entries.length})</a>`;
  }

  // 通用卡片交互绑定（思路提示、解答展开、填空判分、收藏错题）
  function bindInteractiveCards(container) {
    container.querySelectorAll('.btn-toggle-hint').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.example-body, .exam-q');
        const box = card && card.querySelector('.example-hint');
        if (box) box.classList.toggle('show');
      });
    });

    // 黑板逐行步进推导交互绑定
    container.querySelectorAll('.stepper-card').forEach(card => {
      const total = parseInt(card.dataset.stepperTotal || '1', 10);
      const steps = card.querySelectorAll('.stepper-step');
      const curEl = card.querySelector('.st-cur');
      const nextBtn = card.querySelector('.btn-st-next');
      const allBtn = card.querySelector('.btn-st-all');
      const resetBtn = card.querySelector('.btn-st-reset');

      const sync = (shown) => {
        const clamped = Math.max(1, Math.min(total, shown));
        card.dataset.stepperShown = String(clamped);
        steps.forEach((el, idx) => {
          const visible = idx < clamped;
          const wasHidden = el.classList.contains('hidden');
          el.classList.toggle('hidden', !visible);
          if (visible && wasHidden) renderMath(el);
        });
        if (curEl) curEl.textContent = String(clamped);
        if (nextBtn) {
          nextBtn.disabled = clamped >= total;
          nextBtn.textContent = clamped >= total ? '✓ 已推完' : '下一步推导 →';
        }
      };

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          sync(parseInt(card.dataset.stepperShown || '1', 10) + 1);
        });
      }
      if (allBtn) {
        allBtn.addEventListener('click', () => sync(total));
      }
      if (resetBtn) {
        resetBtn.addEventListener('click', () => sync(1));
      }
    });

    // 随堂思考/折叠盒展开时补渲数学公式
    container.querySelectorAll('details.pause-think, details.fold-box').forEach(det => {
      det.addEventListener('toggle', () => {
        if (det.open) renderMath(det);
      });
    });

    container.querySelectorAll('.btn-toggle-sol').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.example-body, .exam-q');
        const box = card && card.querySelector('.example-sol');
        if (box) {
          const shown = box.classList.toggle('show');
          btn.textContent = shown ? '🔼 收起解答' : '📝 展开完整解答';
          if (shown) renderMath(box);
        }
      });
    });

    container.querySelectorAll('.btn-check-fill').forEach(btn => {
      btn.addEventListener('click', () => {
        const qBox = btn.closest('.exam-q');
        const input = qBox.querySelector('.quiz-input');
        const fb = qBox.querySelector('.quiz-feedback');
        const userVal = normalizeAns(input.value);
        let accepts = [];
        try { accepts = JSON.parse(btn.dataset.accept || '[]'); } catch (e) {}
        const matched = userVal && accepts.some(a => normalizeAns(a) === userVal);
        if (matched) {
          fb.className = 'quiz-feedback ok';
          fb.innerHTML = `✅ <strong>回答正确！</strong> 标准答案：${btn.dataset.ansShow}`;
        } else {
          fb.className = 'quiz-feedback err';
          fb.innerHTML = `❌ <strong>与标准格式不完全一致。</strong> 参考答案：${btn.dataset.ansShow}（若写法等价请展开解析核对，做错建议点右上角加入错题本）`;
        }
        renderMath(fb);
      });
    });

    container.querySelectorAll('.btn-fav').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.favId;
        if (state.notebook[id]) {
          delete state.notebook[id];
          btn.textContent = '☆ 加入错题本';
        } else {
          const card = btn.closest('.example-card, .exam-q');
          const qEl = card && card.querySelector('.ex-question-src');
          const sEl = card && card.querySelector('.ex-solution-src');
          state.notebook[id] = {
            id,
            title: btn.dataset.favTitle,
            source: btn.dataset.favSource,
            route: btn.dataset.favRoute,
            question: qEl ? qEl.innerHTML : '',
            solution: sEl ? sEl.innerHTML : '',
            addedAt: Date.now()
          };
          btn.textContent = '★ 已收藏';
        }
        saveState();
        updateChrome();
      });
    });
  }

  function normalizeAns(str) {
    return String(str || '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/，/g, ',')
      .replace(/；/g, ',')
      .replace(/（/g, '(')
      .replace(/）/g, ')')
      .replace(/−/g, '-');
  }

  function escapeAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function bindTocLinks(tocList) {
    tocList.querySelectorAll('.toc-link').forEach(link => {
      link.addEventListener('click', () => {
        const id = link.dataset.scroll;
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        tocList.querySelectorAll('.toc-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      });
    });
  }

  // 专注计时器
  function formatTime(sec) {
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  }

  function initTimer() {
    const disp = document.getElementById('timer-display');
    const toggleBtn = document.getElementById('btn-timer-toggle');
    const resetBtn = document.getElementById('btn-timer-reset');
    if (!disp || !toggleBtn || !resetBtn) return;

    disp.textContent = formatTime(state.timerSeconds || 0);
    toggleBtn.addEventListener('click', () => {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        toggleBtn.textContent = '继续';
        saveState();
      } else {
        toggleBtn.textContent = '暂停';
        timerInterval = setInterval(() => {
          state.timerSeconds = (state.timerSeconds || 0) + 1;
          disp.textContent = formatTime(state.timerSeconds);
          if (state.timerSeconds % 15 === 0) saveState();
        }, 1000);
      }
    });

    resetBtn.addEventListener('click', () => {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        toggleBtn.textContent = '开始';
      }
      state.timerSeconds = 0;
      disp.textContent = '00:00:00';
      saveState();
    });
  }

  // 全局搜索绑定
  function initSearch() {
    const input = document.getElementById('global-search');
    const dropdown = document.getElementById('search-results');
    if (!input || !dropdown) return;

    document.addEventListener('keydown', e => {
      if (e.key === '/' && document.activeElement !== input && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        input.focus();
      } else if (e.key === 'Escape') {
        dropdown.classList.add('hidden');
        input.blur();
      }
    });

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        dropdown.classList.add('hidden');
        return;
      }
      const hits = searchIndex.filter(it =>
        it.title.toLowerCase().includes(q) ||
        (it.sub && it.sub.toLowerCase().includes(q)) ||
        (it.fullText && it.fullText.includes(q))
      ).slice(0, 14);

      if (!hits.length) {
        dropdown.innerHTML = `<div class="search-item"><div class="search-item-sub">未找到“${escapeAttr(q)}”相关内容</div></div>`;
      } else {
        dropdown.innerHTML = hits.map((h, i) => `
          <div class="search-item" data-hit="${i}">
            <div class="search-item-title">
              <span>${h.title}</span>
              <span class="nav-badge">${h.tag}</span>
            </div>
            <div class="search-item-sub">${h.sub}</div>
          </div>
        `).join('');
        dropdown.querySelectorAll('.search-item').forEach((el, i) => {
          el.addEventListener('click', () => {
            const h = hits[i];
            dropdown.classList.add('hidden');
            input.value = '';
            navigate(h.route, h.anchor, typeof h.examIdx === 'number' ? { examIdx: h.examIdx } : null);
          });
        });
      }
      dropdown.classList.remove('hidden');
    });

    document.addEventListener('click', e => {
      if (!e.target.closest('.search-box')) dropdown.classList.add('hidden');
    });
  }

  // 启动初始化
  function boot() {
    buildSearchIndex();
    updateChrome();
    initTimer();
    initSearch();

    // 侧边栏点击（事件委托）
    document.getElementById('sidebar').addEventListener('click', e => {
      const btn = e.target.closest('.nav-item[data-route]');
      if (btn) {
        navigate(btn.dataset.route);
        closeMobileOverlays();
      }
    });

    document.querySelector('.brand').addEventListener('click', () => {
      navigate('home');
      closeMobileOverlays();
    });

    document.getElementById('btn-toggle-sidebar').addEventListener('click', () => {
      const sb = document.getElementById('sidebar');
      const toc = document.getElementById('toc-panel');
      if (isMobileReaderActive() || window.innerWidth <= 920) {
        if (toc) toc.classList.remove('open-sheet');
        sb.classList.toggle('open-mobile');
        syncMobileBackdrop();
      } else {
        sb.classList.toggle('collapsed');
      }
    });

    // 一键切换手机阅读排版 / 桌面完整排版
    const layoutBtn = document.getElementById('btn-layout-mode');
    if (layoutBtn) {
      layoutBtn.addEventListener('click', () => {
        const nextMobile = !isMobileReaderActive();
        state.layoutMode = nextMobile ? 'mobile' : 'desktop';
        saveState();
        updateChrome();
        if (window.JSFF_DEMOS && typeof window.JSFF_DEMOS.mountAll === 'function') {
          setTimeout(() => window.JSFF_DEMOS.mountAll(document.getElementById('page-root')), 60);
        }
      });
    }

    // 手机阅读模式：底部快捷 Dock、本页目录上拉面板与遮罩联动
    const backdrop = document.getElementById('mobile-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', closeMobileOverlays);
    }

    const closeTocBtn = document.getElementById('btn-close-toc-sheet');
    if (closeTocBtn) {
      closeTocBtn.addEventListener('click', closeMobileOverlays);
    }

    const tocPanel = document.getElementById('toc-panel');
    if (tocPanel) {
      tocPanel.addEventListener('click', e => {
        if (e.target.closest('.toc-link, .toc-hl-item') && tocPanel.classList.contains('open-sheet')) {
          closeMobileOverlays();
        }
      });
    }

    const mobileDock = document.getElementById('mobile-dock');
    if (mobileDock) {
      mobileDock.addEventListener('click', e => {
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
        } else if (act === 'toc') {
          const sb = document.getElementById('sidebar');
          const toc = document.getElementById('toc-panel');
          if (sb) sb.classList.remove('open-mobile');
          if (toc) toc.classList.toggle('open-sheet');
          syncMobileBackdrop();
        }
      });
    }

    window.addEventListener('resize', () => {
      if (state.layoutMode === 'auto') updateChrome();
    });

    document.getElementById('btn-theme').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      updateChrome();
      if (window.JSFF_DEMOS) window.JSFF_DEMOS.mountAll(document.getElementById('page-root'));
    });

    const motionBtn = document.getElementById('btn-motion');
    if (motionBtn) {
      motionBtn.addEventListener('click', () => {
        state.motion = state.motion === false ? true : false;
        saveState();
        updateChrome();
      });
    }

    const soundBtn = document.getElementById('btn-forest-sound');
    const soundVol = document.getElementById('forest-sound-vol');
    if (soundBtn && window.JSFF_FOREST) {
      soundBtn.addEventListener('click', () => {
        const on = window.JSFF_FOREST.toggleSound();
        soundBtn.textContent = on ? '🌴 雨林白噪音：开' : '🌴 雨林白噪音：关';
        soundBtn.className = `btn-xs ${on ? 'btn-ok' : 'btn-outline'}`;
      });
    }
    if (soundVol && window.JSFF_FOREST) {
      soundVol.addEventListener('input', () => {
        window.JSFF_FOREST.setVolume(parseFloat(soundVol.value));
      });
    }

    document.querySelectorAll('.filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.filter;
        saveState();
        updateChrome();
      });
    });

    renderPage();
  }

  window.JSFF_APP = { navigate, renderMath, getContext };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

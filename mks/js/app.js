/* ============================================================
   马克思主义与当代科技 · 核心交互控制引擎 (js/app.js)
   纯离线 SPA：6章理论精讲 + 12道600字论述母题(含挖空抽背与字数演练)
   + 8大当代科技前沿案例 + 对比辨析与互动翻翻卡 + 全局搜索 + 重点背诵夹
   ============================================================ */
(function () {
  const STORAGE_KEY = 'mks_tech_course_state_v1';

  const defaultState = {
    theme: 'dark',           // 默认深空星穹模式
    motion: true,
    tierFilter: 'all',
    clozeMode: false,
    planMode: 'sprint7',
    completedSections: {},
    completedDays: {},
    masteredCards: {},
    notebook: {},            // { id: { id, title, source, route, excerpt } }
    drafts: {},              // { essayId: "..." }
    timerSeconds: 0,
    lastRoute: 'home'
  };

  let state = loadState();
  let currentRoute = 'home';
  let timerInterval = null;
  let timerRunning = false;
  let activeEssayCat = 'all';
  let activeCaseTag = 'all';
  let flashState = { filter: 'all', idx: 0, flipped: false, list: [] };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return Object.assign({}, defaultState);
      return Object.assign({}, defaultState, JSON.parse(raw));
    } catch (e) {
      return Object.assign({}, defaultState);
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function escapeHTML(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function escapeAttr(s) {
    return escapeHTML(s).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function stripTags(html) {
    return String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function countChars(str) {
    return String(str || '').replace(/\s+/g, '').length;
  }

  function getChapters() {
    return (window.MKS_COURSE.chapters || []).slice().sort((a, b) => a.id - b.id);
  }

  function getOverallProgress() {
    const chs = getChapters();
    let total = 0, done = 0;
    chs.forEach(c => {
      (c.sections || []).forEach(s => {
        total++;
        if (state.completedSections[s.id]) done++;
      });
    });
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { total, done, pct };
  }

  function tierBadgeHTML(tier) {
    if (tier === 'core') return '<span class="tier-tag tier-core">🔥 闭卷高频必考</span>';
    if (tier === 'frontier') return '<span class="tier-tag tier-cyan">🚀 当代科技拓展</span>';
    return '<span class="tier-tag tier-primary">📘 核心理论体系</span>';
  }

  /* ===== 主题 / 动效 / 抽背模式 ===== */
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme === 'light' ? 'light' : 'dark');
    const btn = document.getElementById('btn-theme');
    if (btn) {
      if (state.theme === 'light') {
        btn.textContent = '🌌';
        btn.title = '切换到深空星穹（深色科技模式）';
      } else {
        btn.textContent = '☀️';
        btn.title = '切换到晨曦天穹（日间浅色模式）';
      }
    }
  }

  function applyMotion() {
    if (window.MKS_COSMOS) window.MKS_COSMOS.setRunning(state.motion !== false);
    const btn = document.getElementById('btn-motion');
    if (btn) {
      btn.style.opacity = state.motion !== false ? '1' : '0.48';
      btn.title = state.motion !== false ? '星穹动态光影：已开启（点击关闭）' : '星穹动态光影：已关闭（点击开启）';
    }
  }

  function applyClozeMode() {
    document.body.classList.toggle('cloze-active', !!state.clozeMode);
    if (!state.clozeMode) {
      document.querySelectorAll('.cloze.revealed').forEach(el => el.classList.remove('revealed'));
    }
    const btn = document.getElementById('btn-cloze-global');
    if (btn) {
      btn.classList.toggle('active', !!state.clozeMode);
      btn.textContent = state.clozeMode ? '🧠 关键词抽背：开' : '🧠 关键词抽背：关';
    }
  }

  function applyTierFilter() {
    document.body.classList.toggle('only-core', state.tierFilter === 'core');
    document.querySelectorAll('.filter-pill').forEach(p => {
      p.classList.toggle('active', p.dataset.tier === state.tierFilter);
    });
  }

  /* ===== 左侧边栏与顶部进度刷新 ===== */
  function updateChrome() {
    const ov = getOverallProgress();
    const pText = document.getElementById('overall-progress-text');
    if (pText) pText.textContent = `${ov.pct}% (${ov.done}/${ov.total})`;

    const nbCount = document.getElementById('notebook-count');
    if (nbCount) nbCount.textContent = Object.keys(state.notebook || {}).length;

    const essaysBadge = document.getElementById('nav-essays-badge');
    if (essaysBadge) essaysBadge.textContent = `${(window.MKS_COURSE.essays || []).length}题`;

    // 章节导航
    const navCh = document.getElementById('nav-chapters');
    if (navCh) {
      navCh.innerHTML = getChapters().map(ch => {
        const secs = ch.sections || [];
        const d = secs.filter(s => state.completedSections[s.id]).length;
        const pct = secs.length ? Math.round((d / secs.length) * 100) : 0;
        const isDone = secs.length > 0 && d === secs.length;
        const route = `ch-${ch.id}`;
        const label = ch.id === 0 ? '绪' : String(ch.id);
        return `
          <button class="nav-item ${currentRoute === route ? 'active' : ''} ${isDone ? 'done' : ''}" data-route="${route}">
            <span class="nav-ch-num">${label}</span>
            <span class="nav-title">${escapeHTML(ch.shortTitle || ch.title)}</span>
            <span class="nav-badge ${isDone ? 'badge-ok' : ''}">${pct}%</span>
          </button>`;
      }).join('');

      navCh.querySelectorAll('.nav-item').forEach(btn => {
        btn.addEventListener('click', () => navigate(btn.dataset.route));
      });
    }

    document.querySelectorAll('#nav-global .nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.route === currentRoute);
    });
  }

  /* ===== 路由调度 ===== */
  function navigate(route, anchorId) {
    currentRoute = route || 'home';
    state.lastRoute = currentRoute;
    saveState();
    if (location.hash !== '#' + currentRoute) {
      history.replaceState(null, '', '#' + currentRoute);
    }

    const root = document.getElementById('page-root');
    const tocList = document.getElementById('toc-list');
    const scrollArea = document.getElementById('content-scroll');

    if (currentRoute === 'home') renderHome(root, tocList);
    else if (currentRoute === 'essays') renderEssays(root, tocList);
    else if (currentRoute === 'cases') renderCases(root, tocList);
    else if (currentRoute === 'memory') renderMemory(root, tocList);
    else if (currentRoute === 'notebook') renderNotebook(root, tocList);
    else if (currentRoute.startsWith('ch-')) {
      const id = Number(currentRoute.replace('ch-', ''));
      renderChapter(root, tocList, id);
    } else {
      renderHome(root, tocList);
    }

    updateChrome();
    applyClozeMode();
    applyTierFilter();

    // 移动端自动收起侧栏
    const sb = document.getElementById('sidebar');
    if (sb) sb.classList.remove('open-mobile');

    if (anchorId) {
      setTimeout(() => {
        const target = document.getElementById(anchorId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else if (scrollArea) {
      scrollArea.scrollTop = 0;
    }
  }

  /* ===== 1. 备考总览与冲刺计划 ===== */
  function renderHome(root, tocList) {
    const meta = window.MKS_COURSE.meta || {};
    const chs = getChapters();
    const essays = window.MKS_COURSE.essays || [];
    const cases = window.MKS_COURSE.cases || [];
    const ov = getOverallProgress();
    const plans = (meta.plans && meta.plans[state.planMode]) || [];
    const doneDays = plans.filter((_, idx) => state.completedDays[`${state.planMode}-${idx}`]).length;

    root.innerHTML = `
      <div class="hero-card" id="home-hero">
        <h2>《马克思主义与当代科技》闭卷论述高分复习系统</h2>
        <p>面向<strong>闭卷 2 小时 · 3 选 2 论述题（每题 600+ 字，先理论分析后案例说明）</strong>设计。完整整合原《自然辩证法概论》8 份核心资料（绪论 + 第 1–5 章），深度强化<strong>科技发展的社会影响、中国化时代化的马克思主义科技观、科技伦理与科技治理</strong>三大考纲核心，配套<strong>${essays.length} 道高频母题与一键关键词挖空抽背</strong>。</p>
        <div class="hero-stats">
          <div class="hero-stat">
            <div class="hero-stat-val">绪论 + 5 章</div>
            <div class="hero-stat-lbl">8份自然辩证法资料全融合</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">${essays.length} 道论述母题</div>
            <div class="hero-stat-lbl">四段骨架 + 700字范文 + 字数演练</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">${cases.length} 大前沿案例</div>
            <div class="hero-stat-lbl">AI/新质生产力/双碳/基因/量子/西迁</div>
          </div>
          <div class="hero-stat">
            <div class="hero-stat-val">${ov.pct}%</div>
            <div class="hero-stat-lbl">当前理论模块掌握进度</div>
          </div>
        </div>
      </div>

      ${(meta.examPillars && meta.examPillars.length) ? `
        <div class="card" id="home-pillars" style="border-color:var(--warn-border);">
          <div class="card-title">
            <span>🔥 考纲核心聚焦：三大高频重点板块直达</span>
            <button class="btn-sm btn-primary" data-jump-route="essays" data-jump-essay-cat="keyFocus">⭐ 直刷三大重点论述母题 →</button>
          </div>
          <div class="chapter-grid">
            ${meta.examPillars.map(pl => `
              <div class="ch-card" style="border-color:var(--primary-border);" data-jump-route="${pl.route}" data-jump-anchor="${pl.anchor || ''}">
                <div class="ch-card-top">
                  <span class="tier-tag tier-core">${escapeHTML(pl.badge)}</span>
                  <span class="tier-tag tier-warn">${escapeHTML(pl.essayIds)}</span>
                </div>
                <div class="ch-card-title">${escapeHTML(pl.title)}</div>
                <div class="ch-card-desc">${escapeHTML(pl.desc)}</div>
                <div style="font-size:12px;font-weight:700;color:var(--primary);margin-top:4px;">点击进入精讲章节 →</div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="card" id="home-strategy">
        <div class="card-title">
          <span>🎯 闭卷 600+ 字论述题高分心法（3 选 2 评分维度解析）</span>
          <button class="btn-sm btn-primary" data-jump-route="essays">直达 ${essays.length} 道高频母题 →</button>
        </div>
        <div class="callout core-box">
          <div class="callout-title">新旧课程衔接规律：理论底座 = 自然辩证法五大板块；案例落脚 = 当代前沿科技与国家战略</div>
          <p style="margin:4px 0 0;">闭卷论述最忌“只背干巴巴的几条定义凑不够字数”，或“全篇泛泛谈新闻没有马克思主义理论高度”。推荐牢记<strong>四段式高分结构（总—分—例—升）</strong>，配合顶部 <code>🧠 关键词抽背</code> 按钮把核心术语背熟，每题轻松写足 700–850 字！</p>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:18%;">段落结构</th>
              <th style="width:14%;">建议字数</th>
              <th>核心写作要求与采分要点</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>① 破题定义总论</strong></td>
              <td>约 100–120 字</td>
              <td>直接界定题目核心概念（如自然观、科技异化、科学精神、习近平科技创新观），一句话亮明马克思主义唯物辩证法总立场，切忌绕弯子。</td>
            </tr>
            <tr>
              <td><strong>② 理论分点展开</strong></td>
              <td>约 320–400 字</td>
              <td>按“第一、第二、第三”或“内在逻辑—辩证统一”分 3–4 条展开教材核心原理，每条采用<strong>「关键词小标题 + 机制阐释 + 马恩/经典原话支撑」</strong>。</td>
            </tr>
            <tr>
              <td><strong>③ 当代科技案例</strong></td>
              <td>约 180–220 字</td>
              <td>紧密对接题目调用 1–2 个当代热点案例（如生成式 AI、新质生产力/C919、双碳绿色科技、基因编辑伦理、FAST/量子计算），做到“以案证理、理案互嵌”。</td>
            </tr>
            <tr>
              <td><strong>④ 价值升华落脚</strong></td>
              <td>约 80–100 字</td>
              <td>升华到“人与自然和谐共生 / 科技向善与人类解放 / 高水平科技自立自强 / 青年科技工作者使命（可联系西迁精神与四个面向）”，收束有力。</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="card" id="home-plan">
        <div class="card-title">
          <span>📅 闭卷冲刺打卡计划（已完成 ${doneDays}/${plans.length} 天）</span>
          <div class="plan-tabs" style="margin:0;">
            <button class="chip-btn ${state.planMode === 'sprint7' ? 'active' : ''}" data-plan="sprint7">7天系统拿高分</button>
            <button class="chip-btn ${state.planMode === 'cram3' ? 'active' : ''}" data-plan="cram3">3天考前急救包</button>
          </div>
        </div>
        <div class="plan-list">
          ${plans.map((p, idx) => {
            const key = `${state.planMode}-${idx}`;
            const checked = !!state.completedDays[key];
            return `
              <div class="plan-row ${checked ? 'done' : ''}">
                <input type="checkbox" class="plan-check" data-day-key="${key}" ${checked ? 'checked' : ''} />
                <div class="plan-day">${escapeHTML(p.day)}</div>
                <div class="plan-main">
                  <div class="plan-title">${escapeHTML(p.title)}</div>
                  <div class="plan-tasks">${escapeHTML(p.tasks)}</div>
                </div>
                <button class="btn-xs btn-outline" style="flex:none;" data-jump-route="${p.route}">进入 →</button>
              </div>`;
          }).join('')}
        </div>
      </div>

      <div class="card" id="home-chapters">
        <div class="card-title">
          <span>📚 全课程 6 大理论板块速览</span>
          <span class="tier-tag tier-cyan">先搭理论骨架，再背论述模板</span>
        </div>
        <div class="chapter-grid">
          ${chs.map(ch => {
            const secs = ch.sections || [];
            const d = secs.filter(s => state.completedSections[s.id]).length;
            const pct = secs.length ? Math.round((d / secs.length) * 100) : 0;
            return `
              <div class="ch-card" data-jump-route="ch-${ch.id}">
                <div class="ch-card-top">
                  <span class="tier-tag ${ch.examWeight && ch.examWeight.includes('必考') ? 'tier-core' : 'tier-primary'}">${escapeHTML(ch.badge || ('第' + ch.id + '章'))}</span>
                  <span style="font-size:12px;font-weight:700;color:var(--text-3);">${pct}%</span>
                </div>
                <div class="ch-card-title">${escapeHTML(ch.title)}</div>
                <div class="ch-card-desc">${escapeHTML(ch.summary)}</div>
                <div class="ch-prog-bar"><div class="ch-prog-fill" style="width:${pct}%"></div></div>
              </div>`;
          }).join('')}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-jump-route]').forEach(el => {
      el.addEventListener('click', () => {
        if (el.dataset.jumpEssayCat) activeEssayCat = el.dataset.jumpEssayCat;
        navigate(el.dataset.jumpRoute, el.dataset.jumpAnchor || '');
      });
    });
    root.querySelectorAll('[data-plan]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.planMode = btn.dataset.plan;
        saveState();
        renderHome(root, tocList);
      });
    });
    root.querySelectorAll('.plan-check').forEach(chk => {
      chk.addEventListener('change', () => {
        if (chk.checked) state.completedDays[chk.dataset.dayKey] = true;
        else delete state.completedDays[chk.dataset.dayKey];
        saveState();
        renderHome(root, tocList);
      });
    });

    setTOC(tocList, [
      { id: 'home-hero', text: '课程定位与进度' },
      { id: 'home-pillars', text: '🔥 考纲三大重点直达' },
      { id: 'home-strategy', text: '🎯 600字论述高分心法' },
      { id: 'home-plan', text: '📅 冲刺背诵打卡计划' },
      { id: 'home-chapters', text: '📚 6大理论板块速览' }
    ]);
  }

  /* ===== 2. 理论章节精讲视图 ===== */
  function renderChapter(root, tocList, chId) {
    const chs = getChapters();
    const ch = chs.find(c => c.id === chId) || chs[0];
    if (!ch) return;

    const secs = ch.sections || [];
    const doneCnt = secs.filter(s => state.completedSections[s.id]).length;
    const pct = secs.length ? Math.round((doneCnt / secs.length) * 100) : 0;
    const idx = chs.findIndex(c => c.id === ch.id);
    const prevCh = idx > 0 ? chs[idx - 1] : null;
    const nextCh = idx < chs.length - 1 ? chs[idx + 1] : null;

    root.innerHTML = `
      <div class="ch-header-card" id="ch-top">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="tier-tag tier-primary">${escapeHTML(ch.badge || ('第' + ch.id + '章'))}</span>
          ${ch.examWeight ? `<span class="tier-tag tier-core">${escapeHTML(ch.examWeight)}</span>` : ''}
          <span class="tier-tag tier-ok">本章掌握 ${doneCnt}/${secs.length} (${pct}%)</span>
        </div>
        <h2>${escapeHTML(ch.title)}</h2>
        <p class="ch-sub">${escapeHTML(ch.summary)}</p>
        <div class="ch-radar-grid">
          <div class="radar-box">
            <div class="radar-lbl">📂 资料来源对应</div>
            <div class="radar-val">${escapeHTML(ch.sourceMap || '整合8份自然辩证法核心资料')}</div>
          </div>
          <div class="radar-box">
            <div class="radar-lbl">🔥 核心论述命题方向</div>
            <div class="radar-val">${escapeHTML(ch.essayFocus || '基本原理 + 当代科技案例分析')}</div>
          </div>
          <div class="radar-box">
            <div class="radar-lbl">🚀 推荐搭配当代科技案例</div>
            <div class="radar-val">${escapeHTML(ch.techLinks || 'AI伦理 / 新质生产力 / 生态科技')}</div>
          </div>
        </div>
      </div>

      ${(ch.roadmap && ch.roadmap.length) ? `
        <div class="chapter-roadmap" id="ch-${ch.id}-roadmap">
          <div class="roadmap-head">
            <h3>🗺️ 本章逻辑演进路线图：理论是如何一步步建构起来的？</h3>
            <span class="tier-tag tier-cyan">先立全局骨架，再填核心词条</span>
          </div>
          <div class="roadmap-track">
            ${ch.roadmap.map((n, i) => `
              <div class="roadmap-node">
                <div class="roadmap-step-tag">${escapeHTML(n.step || ('0' + (i + 1)))}</div>
                <div class="roadmap-node-title">${escapeHTML(n.title)}</div>
                <div class="roadmap-node-desc">${n.desc}</div>
                ${n.hook ? `<div class="roadmap-node-hook">${n.hook}</div>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${secs.map(sec => {
        const isDone = !!state.completedSections[sec.id];
        return `
          <section class="section-block" id="${sec.id}" data-tier="${sec.tier || 'core'}">
            <div class="section-head">
              <div>
                <div style="margin-bottom:6px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                  ${tierBadgeHTML(sec.tier)}
                  ${sec.tag ? `<span class="tier-tag tier-violet">${escapeHTML(sec.tag)}</span>` : ''}
                </div>
                <h3>${escapeHTML(sec.title)}</h3>
              </div>
              <button class="btn-sm ${isDone ? 'btn-ok' : 'btn-outline'} btn-mark-sec" data-sec-id="${sec.id}">
                ${isDone ? '✓ 已掌握' : '○ 标记掌握'}
              </button>
            </div>

            ${sec.intuition ? `
              <div class="callout intuition">
                <div class="callout-title">💡 核心脉络提要</div>
                <div>${sec.intuition}</div>
              </div>
            ` : ''}

            <div class="section-body">${sec.content || ''}</div>

            ${(sec.derivation && sec.derivation.steps && sec.derivation.steps.length) ? `
              <div class="stepper-card" data-stepper-total="${sec.derivation.steps.length}" data-stepper-shown="1">
                <div class="stepper-head">
                  <span class="stepper-title">🪜 ${escapeHTML(sec.derivation.title)}</span>
                  <div class="stepper-actions">
                    <span class="stepper-progress">第 <strong class="st-cur">1</strong> / ${sec.derivation.steps.length} 步</span>
                    <button class="btn-xs btn-primary btn-st-next">下一步论证 →</button>
                    <button class="btn-xs btn-outline btn-st-all">展开全部</button>
                    <button class="btn-xs btn-ghost btn-st-reset">重置</button>
                  </div>
                </div>
                <div class="stepper-body">
                  ${sec.derivation.steps.map((st, si) => `
                    <div class="stepper-step ${si === 0 ? '' : 'hidden'}" data-step-idx="${si}">
                      <div class="stepper-step-label">${escapeHTML(st.label)}</div>
                      <div>${st.body}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </section>
        `;
      }).join('')}

      <div class="ch-footer-nav">
        <div>
          ${prevCh ? `<button class="btn btn-outline" data-jump-route="ch-${prevCh.id}">← 上一章：${escapeHTML(prevCh.shortTitle || prevCh.title)}</button>` : `<button class="btn btn-outline" data-jump-route="home">← 返回总览</button>`}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-ghost" id="btn-mark-all-ch">✓ 标记本章全部已掌握</button>
          <button class="btn btn-warn" data-jump-route="essays">📝 练本章论述母题</button>
        </div>
        <div>
          ${nextCh ? `<button class="btn btn-primary" data-jump-route="ch-${nextCh.id}">下一章：${escapeHTML(nextCh.shortTitle || nextCh.title)} →</button>` : `<button class="btn btn-primary" data-jump-route="essays">进入 600 字论述母题特训 →</button>`}
        </div>
      </div>
    `;

    bindInteractive(root);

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

    const markAll = root.querySelector('#btn-mark-all-ch');
    if (markAll) {
      markAll.addEventListener('click', () => {
        secs.forEach(s => { state.completedSections[s.id] = true; });
        saveState();
        renderChapter(root, tocList, ch.id);
        updateChrome();
      });
    }

    root.querySelectorAll('[data-jump-route]').forEach(el => {
      el.addEventListener('click', () => {
        if (el.dataset.jumpEssayCat) activeEssayCat = el.dataset.jumpEssayCat;
        navigate(el.dataset.jumpRoute, el.dataset.jumpAnchor || '');
      });
    });

    const tocItems = [{ id: 'ch-top', text: '本章考情概览' }];
    if (ch.roadmap && ch.roadmap.length) tocItems.push({ id: `ch-${ch.id}-roadmap`, text: '🗺️ 逻辑演进路线图' });
    secs.forEach(s => tocItems.push({ id: s.id, text: (s.tier === 'core' ? '🔥 ' : '') + s.title }));
    setTOC(tocList, tocItems);
  }

  /* ===== 3. 600字高频论述母题特训视图 ===== */
  function renderEssays(root, tocList) {
    const allEssays = window.MKS_COURSE.essays || [];
    const keyCnt = allEssays.filter(e => e.keyFocus).length;
    const cats = ['all', 'keyFocus', '绪论与自然观', '科技观与异化', '科技方法论与科学精神', '科技社会论与伦理', '中国马克思主义科技观'];
    const filtered = activeEssayCat === 'all' ? allEssays
      : activeEssayCat === 'keyFocus' ? allEssays.filter(e => e.keyFocus)
      : allEssays.filter(e => e.category === activeEssayCat);

    root.innerHTML = `
      <div class="hero-card" id="essays-top">
        <h2>📝 600+ 字高频闭卷论述母题库（共 ${allEssays.length} 题）</h2>
        <p>全面覆盖原《自然辩证法》8 份真题/复习题，并重点加码<strong>科技发展的社会影响、中国化时代化的马克思主义科技观、科技伦理与科技治理</strong>三大考纲核心（标有 <code>⭐ 考纲核心重点</code> 共 ${keyCnt} 题）。每题配齐「四段式得分骨架 + 850–1030 字完整范文 + 600 字模拟默写与实时字数统计」。</p>
      </div>

      <div class="filter-bar" id="essay-cat-bar">
        ${cats.map(c => {
          const lbl = c === 'all' ? `全部母题 (${allEssays.length})`
            : c === 'keyFocus' ? `⭐ 考纲三大重点 (${keyCnt}题)`
            : escapeHTML(c);
          return `<button class="chip-btn ${activeEssayCat === c ? 'active' : ''}" data-cat="${escapeAttr(c)}">${lbl}</button>`;
        }).join('')}
      </div>

      ${filtered.map((es, idx) => {
        const inNb = !!state.notebook[es.id];
        const draftVal = (state.drafts && state.drafts[es.id]) || '';
        const draftLen = countChars(draftVal);
        const modelLen = countChars(stripTags(es.modelAnswer));
        const pct = Math.min(100, Math.round((draftLen / 600) * 100));
        return `
          <article class="essay-card" id="${es.id}" data-tier="${es.tier || 'core'}">
            <div class="essay-head">
              <div>
                <div class="essay-meta">
                  <span class="tier-tag tier-core">母题 ${String(idx + 1).padStart(2, '0')} · ${escapeHTML(es.freq || '极高频')}</span>
                  ${es.keyFocus ? `<span class="tier-tag tier-warn">⭐ 考纲核心重点</span>` : ''}
                  <span class="tier-tag tier-primary">${escapeHTML(es.category)}</span>
                  <span class="tier-tag tier-cyan">范文约 ${modelLen} 字</span>
                  ${es.source ? `<span class="tier-tag tier-violet">${escapeHTML(es.source)}</span>` : ''}
                </div>
                <div class="essay-title">${escapeHTML(es.title)}</div>
              </div>
              <button class="btn-xs btn-outline btn-fav" style="flex:none;"
                data-fav-id="${es.id}"
                data-fav-title="${escapeAttr(es.title)}"
                data-fav-source="${escapeAttr('论述母题 · ' + es.category)}"
                data-fav-route="essays"
                data-fav-anchor="${es.id}"
                data-fav-excerpt="${escapeAttr(stripTags(es.skeleton.map(s => s.title + '：' + s.points).join('；')).slice(0, 140))}">
                ${inNb ? '★ 已加入背诵夹' : '☆ 收藏背诵'}
              </button>
            </div>
            <div class="essay-body">
              <div style="font-size:13px;font-weight:700;color:var(--text-2);margin-bottom:6px;">🎯 闭卷四段式答题骨架（背下这 4 块就能自然展开 700+ 字）</div>
              <div class="skeleton-grid">
                ${(es.skeleton || []).map(sk => `
                  <div class="skeleton-box">
                    <div class="skeleton-step">${escapeHTML(sk.step)} · ${escapeHTML(sk.title)}</div>
                    <div>${sk.points}</div>
                  </div>
                `).join('')}
              </div>

              <div class="essay-actions">
                <button class="btn-sm btn-primary btn-toggle-model">📖 展开 700+ 字完整范文（含关键词挖空）</button>
                <button class="btn-sm btn-outline btn-toggle-draft">✍️ 打开 600 字模拟默写区 ${draftLen > 0 ? `(已写 ${draftLen} 字)` : ''}</button>
                <button class="btn-sm btn-ghost btn-reveal-essay-clozes">👁️ 全部显现本题关键词</button>
              </div>

              <div class="essay-panel">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;">
                  <strong style="color:var(--primary);font-size:14px;">📝 高分完整论述范文（约 ${modelLen} 字 · 先理论分析，后案例说明）</strong>
                  <span class="tier-tag tier-warn">开启顶部「🧠 关键词抽背」可点选遮罩自测</span>
                </div>
                <div class="essay-model-text">${es.modelAnswer}</div>
                ${es.rubric ? `
                  <div class="callout intuition" style="margin:14px 0 0;">
                    <div class="callout-title">✅ 阅卷采分点核对清单</div>
                    <div>${es.rubric}</div>
                  </div>
                ` : ''}
              </div>

              <div class="draft-box">
                <div style="font-size:13px;font-weight:700;color:var(--primary);margin-bottom:6px;">✍️ 闭卷模拟提纲 / 默写演练（自动保存在本地浏览器）</div>
                <textarea class="draft-textarea" data-draft-id="${es.id}" placeholder="尝试不看范文，按「①破题定义 → ②理论分点 → ③当代科技案例 → ④价值升华」默写提纲或完整论述，实时统计是否达到 600 字...">${escapeHTML(draftVal)}</textarea>
                <div class="draft-meter-row">
                  <span>有效字数：<strong class="draft-cnt">${draftLen}</strong> / 600 字 <span class="draft-status">${draftLen >= 600 ? '✅ 已达标！' : '（继续展开理论或补充案例）'}</span></span>
                  <div class="draft-bar"><div class="draft-bar-fill" style="width:${pct}%"></div></div>
                </div>
              </div>
            </div>
          </article>
        `;
      }).join('')}
    `;

    root.querySelectorAll('#essay-cat-bar .chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeEssayCat = btn.dataset.cat;
        renderEssays(root, tocList);
        applyClozeMode();
      });
    });

    root.querySelectorAll('.essay-card').forEach(card => {
      const mBtn = card.querySelector('.btn-toggle-model');
      const mPanel = card.querySelector('.essay-panel');
      if (mBtn && mPanel) {
        mBtn.addEventListener('click', () => {
          const open = mPanel.classList.toggle('show');
          mBtn.textContent = open ? '📖 收起完整范文' : '📖 展开 700+ 字完整范文（含关键词挖空）';
        });
      }
      const dBtn = card.querySelector('.btn-toggle-draft');
      const dBox = card.querySelector('.draft-box');
      if (dBtn && dBox) {
        dBtn.addEventListener('click', () => dBox.classList.toggle('show'));
      }
      const rBtn = card.querySelector('.btn-reveal-essay-clozes');
      if (rBtn) {
        rBtn.addEventListener('click', () => {
          card.querySelectorAll('.cloze').forEach(el => el.classList.add('revealed'));
        });
      }
      const ta = card.querySelector('.draft-textarea');
      if (ta) {
        ta.addEventListener('input', () => {
          const id = ta.dataset.draftId;
          state.drafts[id] = ta.value;
          saveState();
          const len = countChars(ta.value);
          const pct = Math.min(100, Math.round((len / 600) * 100));
          card.querySelector('.draft-cnt').textContent = len;
          card.querySelector('.draft-status').textContent = len >= 600 ? '✅ 已达标！' : '（继续展开理论或补充案例）';
          card.querySelector('.draft-bar-fill').style.width = pct + '%';
        });
      }
    });

    bindInteractive(root);

    setTOC(tocList, [
      { id: 'essays-top', text: '母题库总览' },
      ...filtered.map((e, i) => ({ id: e.id, text: `${String(i + 1).padStart(2, '0')}. ${e.shortTitle || e.title}` }))
    ]);
  }

  /* ===== 4. 当代科技前沿案例素材库 ===== */
  function renderCases(root, tocList) {
    const allCases = window.MKS_COURSE.cases || [];
    const tags = ['all', 'AI与算法', '新质生产力', '生态双碳', '生命伦理', '大科学实验', '科学家精神'];
    const filtered = activeCaseTag === 'all' ? allCases : allCases.filter(c => (c.tags || []).includes(activeCaseTag));

    root.innerHTML = `
      <div class="hero-card" id="cases-top">
        <h2>🚀 当代科技前沿案例素材库（万能嫁接 600+ 字论述题）</h2>
        <p>针对新课程《马克思主义与当代科技》的鲜明时代导向，精选 <strong>${allCases.length} 个高辨识度前沿科技专题</strong>。每个专题给出可直接默写的精炼事实描述、精准对应的马克思主义理论考点与考场衔接示范句，考场上按需组合即可大幅提升论述深度与字数。</p>
      </div>

      <div class="filter-bar" id="case-tag-bar">
        ${tags.map(t => `<button class="chip-btn ${activeCaseTag === t ? 'active' : ''}" data-tag="${escapeAttr(t)}">${t === 'all' ? '全部前沿专题 (' + allCases.length + ')' : escapeHTML(t)}</button>`).join('')}
      </div>

      <div class="case-grid">
        ${filtered.map(cs => {
          const inNb = !!state.notebook[cs.id];
          return `
            <article class="case-card" id="${cs.id}">
              <div class="case-card-head">
                <div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    ${(cs.tags || []).map(tg => `<span class="tier-tag tier-cyan">${escapeHTML(tg)}</span>`).join('')}
                  </div>
                  <h3 class="case-title">${escapeHTML(cs.title)}</h3>
                </div>
                <button class="btn-xs btn-outline btn-fav" style="flex:none;"
                  data-fav-id="${cs.id}"
                  data-fav-title="${escapeAttr(cs.title)}"
                  data-fav-source="当代科技前沿案例"
                  data-fav-route="cases"
                  data-fav-anchor="${cs.id}"
                  data-fav-excerpt="${escapeAttr(stripTags(cs.fact).slice(0, 140))}">
                  ${inNb ? '★ 已收藏' : '☆ 收藏'}
                </button>
              </div>
              <div class="case-fact"><strong>📌 可直接写入答卷的精炼事实：</strong>${cs.fact}</div>
              <div class="case-theory-links">
                <strong style="color:var(--primary);font-size:13px;">🔗 精准对接的马克思主义理论考点：</strong>
                ${(cs.theories || []).map(th => `<div>• <strong>${escapeHTML(th.name)}</strong>：${th.angle}</div>`).join('')}
              </div>
              <div class="case-usage">
                <strong style="color:var(--warn);">✍️ 考场“以案证理”衔接示范段：</strong><br/>${cs.demoParagraph}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    root.querySelectorAll('#case-tag-bar .chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCaseTag = btn.dataset.tag;
        renderCases(root, tocList);
        applyClozeMode();
      });
    });

    bindInteractive(root);

    setTOC(tocList, [
      { id: 'cases-top', text: '案例库总览' },
      ...filtered.map(c => ({ id: c.id, text: c.shortTitle || c.title }))
    ]);
  }

  /* ===== 5. 对比辨析与互动翻翻卡中心 ===== */
  function renderMemory(root, tocList) {
    const mem = window.MKS_COURSE.memory || {};
    const cards = mem.flashcards || [];
    const tables = mem.comparisons || [];
    const quotes = mem.quotes || [];

    const cats = ['all', '绪论与自然观', '科技观与流派', '方法论与科学精神', '科技社会论与伦理', '中国马克思主义科技观'];
    flashState.list = flashState.filter === 'all' ? cards : cards.filter(c => c.category === flashState.filter);
    if (flashState.idx >= flashState.list.length) flashState.idx = 0;

    const cur = flashState.list[flashState.idx];
    const masteredCnt = cards.filter(c => state.masteredCards[c.id]).length;

    root.innerHTML = `
      <div class="hero-card" id="mem-top">
        <h2>⚡ 闭卷速记、核心辨析与考场金句中心</h2>
        <p>专为考前高效巩固打造：先用<strong>互动翻翻卡（${cards.length} 张高频必背词条）</strong>循环刷背核心要点，再对照<strong>${tables.length} 张深度对比辨析表</strong>彻底理清易混概念与哲学流派，最后背熟 <strong>${quotes.length} 条经典原话金句</strong>，在 600 字论述题中轻松拔高理论站位。</p>
      </div>

      <section class="card" id="mem-flashcards">
        <div class="card-title">
          <span>🃏 高频必背互动翻翻卡（已背熟 ${masteredCnt} / ${cards.length} 张）</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn-xs btn-outline" id="fc-shuffle">🔀 随机打乱</button>
            <button class="btn-xs btn-ghost" id="fc-reset-master">重置背诵记录</button>
          </div>
        </div>
        <div class="filter-bar" id="fc-cat-bar">
          ${cats.map(c => `<button class="chip-btn ${flashState.filter === c ? 'active' : ''}" data-fcat="${escapeAttr(c)}">${c === 'all' ? '全部卡片' : escapeHTML(c)}</button>`).join('')}
        </div>

        ${cur ? `
          <div class="flashcard-controls">
            <span class="tier-tag tier-primary">${escapeHTML(cur.category)} · 第 ${flashState.idx + 1} / ${flashState.list.length} 张</span>
            <span class="tier-tag ${state.masteredCards[cur.id] ? 'tier-ok' : 'tier-warn'}">${state.masteredCards[cur.id] ? '✓ 已背熟' : '○ 待强化'}</span>
          </div>
          <div class="flashcard-stage">
            <div class="flashcard-inner" id="fc-card-box">
              <div class="flashcard-front-q">${escapeHTML(cur.q)}</div>
              <div class="flashcard-hint">${flashState.flipped ? '点击卡片收起答案' : '点击卡片任意位置翻转核对核心得分要点 ▾'}</div>
              <div class="flashcard-back ${flashState.flipped ? '' : 'hidden'}">${cur.a}</div>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <button class="btn-sm btn-outline" id="fc-prev">← 上一张</button>
            <div style="display:flex;gap:8px;">
              <button class="btn-sm ${state.masteredCards[cur.id] ? 'btn-ok' : 'btn-outline'}" id="fc-toggle-master">${state.masteredCards[cur.id] ? '✓ 已背熟（点击取消）' : '✓ 标记已背熟'}</button>
              <button class="btn-sm btn-primary" id="fc-next">下一张 →</button>
            </div>
          </div>
        ` : '<p style="color:var(--text-3);">当前分类暂无卡片。</p>'}
      </section>

      <section class="card" id="mem-tables">
        <div class="card-title">
          <span>⚖️ 闭卷核心对比辨析总表（共 ${tables.length} 组）</span>
          <span class="tier-tag tier-cyan">配合顶部「关键词抽背」可做表格默写</span>
        </div>
        ${tables.map(tb => `
          <div id="${tb.id}" style="margin-bottom:22px;">
            <h4 style="margin:0 0 6px;font-size:15.5px;color:var(--primary);">${escapeHTML(tb.title)}</h4>
            ${tb.note ? `<p style="margin:0 0 8px;font-size:13px;color:var(--text-3);">${escapeHTML(tb.note)}</p>` : ''}
            ${tb.html}
          </div>
        `).join('')}
      </section>

      <section class="card" id="mem-quotes">
        <div class="card-title">
          <span>✨ 考场高分理论金句库（马恩经典原话 + 新时代科技金句）</span>
          <span class="tier-tag tier-warn">每篇论述引用 1–2 句，理论高度立显</span>
        </div>
        <div class="quote-grid">
          ${quotes.map(q => `
            <div class="quote-card">
              <div class="quote-text">“${q.text}”</div>
              <div class="quote-use"><strong>来源：</strong>${escapeHTML(q.source)} ｜ <strong>适用题型：</strong>${escapeHTML(q.use)}</div>
            </div>
          `).join('')}
        </div>
      </section>
    `;

    root.querySelectorAll('#fc-cat-bar .chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        flashState.filter = btn.dataset.fcat;
        flashState.idx = 0;
        flashState.flipped = false;
        renderMemory(root, tocList);
        applyClozeMode();
      });
    });

    const box = root.querySelector('#fc-card-box');
    if (box) {
      box.addEventListener('click', () => {
        flashState.flipped = !flashState.flipped;
        renderMemory(root, tocList);
        applyClozeMode();
      });
    }
    const prev = root.querySelector('#fc-prev');
    if (prev) prev.addEventListener('click', () => {
      flashState.idx = (flashState.idx - 1 + flashState.list.length) % flashState.list.length;
      flashState.flipped = false;
      renderMemory(root, tocList);
      applyClozeMode();
    });
    const next = root.querySelector('#fc-next');
    if (next) next.addEventListener('click', () => {
      flashState.idx = (flashState.idx + 1) % flashState.list.length;
      flashState.flipped = false;
      renderMemory(root, tocList);
      applyClozeMode();
    });
    const shuf = root.querySelector('#fc-shuffle');
    if (shuf) shuf.addEventListener('click', () => {
      if (flashState.list.length > 1) {
        flashState.idx = Math.floor(Math.random() * flashState.list.length);
        flashState.flipped = false;
        renderMemory(root, tocList);
        applyClozeMode();
      }
    });
    const tm = root.querySelector('#fc-toggle-master');
    if (tm && cur) tm.addEventListener('click', () => {
      if (state.masteredCards[cur.id]) delete state.masteredCards[cur.id];
      else state.masteredCards[cur.id] = true;
      saveState();
      renderMemory(root, tocList);
      applyClozeMode();
    });
    const rm = root.querySelector('#fc-reset-master');
    if (rm) rm.addEventListener('click', () => {
      state.masteredCards = {};
      saveState();
      renderMemory(root, tocList);
      applyClozeMode();
    });

    bindInteractive(root);

    setTOC(tocList, [
      { id: 'mem-top', text: '速记中心概览' },
      { id: 'mem-flashcards', text: '🃏 互动翻翻卡抽背' },
      { id: 'mem-tables', text: '⚖️ 对比辨析总表' },
      ...tables.map(t => ({ id: t.id, text: '· ' + t.shortTitle })),
      { id: 'mem-quotes', text: '✨ 考场高分金句库' }
    ]);
  }

  /* ===== 6. 重点背诵夹 ===== */
  function renderNotebook(root, tocList) {
    const items = Object.values(state.notebook || {});
    root.innerHTML = `
      <div class="hero-card" id="nb-top">
        <h2>⭐ 个人重点背诵夹（已收藏 ${items.length} 项）</h2>
        <p>集中收纳考前需要反复背诵的高频论述母题与当代科技前沿案例，支持一键跳转原题演练或随时移除。</p>
      </div>
      ${items.length === 0 ? `
        <div class="card" style="text-align:center;padding:40px 20px;">
          <p style="font-size:15px;color:var(--text-2);margin:0 0 14px;">当前背诵夹为空。可在「600字高频论述母题」或「当代科技前沿案例库」点击 <code>☆ 收藏</code> 加入重点条目。</p>
          <button class="btn btn-primary" data-jump-route="essays">去挑选高频论述母题 →</button>
        </div>
      ` : items.map(it => `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
            <div>
              <span class="tier-tag tier-primary">${escapeHTML(it.source || '重点条目')}</span>
              <h3 style="margin:6px 0 6px;font-size:16px;">${escapeHTML(it.title)}</h3>
              <p style="margin:0;font-size:13.2px;color:var(--text-2);">${escapeHTML(it.excerpt || '')}</p>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;">
              <button class="btn-sm btn-primary btn-nb-jump" data-route="${escapeAttr(it.route)}" data-anchor="${escapeAttr(it.anchor || '')}">跳转复习</button>
              <button class="btn-sm btn-ghost btn-nb-del" data-id="${escapeAttr(it.id)}">移出</button>
            </div>
          </div>
        </div>
      `).join('')}
    `;

    root.querySelectorAll('[data-jump-route]').forEach(el => {
      el.addEventListener('click', () => {
        if (el.dataset.jumpEssayCat) activeEssayCat = el.dataset.jumpEssayCat;
        navigate(el.dataset.jumpRoute, el.dataset.jumpAnchor || '');
      });
    });
    root.querySelectorAll('.btn-nb-jump').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.route, btn.dataset.anchor));
    });
    root.querySelectorAll('.btn-nb-del').forEach(btn => {
      btn.addEventListener('click', () => {
        delete state.notebook[btn.dataset.id];
        saveState();
        updateChrome();
        renderNotebook(root, tocList);
      });
    });

    setTOC(tocList, [{ id: 'nb-top', text: `重点背诵夹 (${items.length})` }]);
  }

  /* ===== 公共交互绑定（步进器 / 挖空点击 / 收藏按钮） ===== */
  function bindInteractive(root) {
    // 步进论证器
    root.querySelectorAll('.stepper-card').forEach(card => {
      const steps = Array.from(card.querySelectorAll('.stepper-step'));
      const curEl = card.querySelector('.st-cur');
      let shown = 1;
      function sync() {
        steps.forEach((s, i) => s.classList.toggle('hidden', i >= shown));
        if (curEl) curEl.textContent = shown;
      }
      const nextBtn = card.querySelector('.btn-st-next');
      const allBtn = card.querySelector('.btn-st-all');
      const resetBtn = card.querySelector('.btn-st-reset');
      if (nextBtn) nextBtn.addEventListener('click', () => { if (shown < steps.length) { shown++; sync(); } });
      if (allBtn) allBtn.addEventListener('click', () => { shown = steps.length; sync(); });
      if (resetBtn) resetBtn.addEventListener('click', () => { shown = 1; sync(); });
    });

    // 挖空词点击单独揭晓/隐藏
    root.querySelectorAll('.cloze').forEach(el => {
      el.title = '抽背模式下点击显现/隐藏该关键词';
      el.addEventListener('click', e => {
        if (!document.body.classList.contains('cloze-active')) return;
        e.stopPropagation();
        el.classList.toggle('revealed');
      });
    });

    // 收藏按钮
    root.querySelectorAll('.btn-fav').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.favId;
        if (state.notebook[id]) {
          delete state.notebook[id];
          btn.textContent = btn.dataset.favSource.includes('母题') ? '☆ 收藏背诵' : '☆ 收藏';
        } else {
          state.notebook[id] = {
            id,
            title: btn.dataset.favTitle,
            source: btn.dataset.favSource,
            route: btn.dataset.favRoute,
            anchor: btn.dataset.favAnchor || '',
            excerpt: btn.dataset.favExcerpt || ''
          };
          btn.textContent = btn.dataset.favSource.includes('母题') ? '★ 已加入背诵夹' : '★ 已收藏';
        }
        saveState();
        updateChrome();
      });
    });
  }

  function setTOC(tocList, items) {
    if (!tocList) return;
    tocList.innerHTML = items.map((t, i) =>
      `<a class="toc-link ${i === 0 ? 'active' : ''}" data-scroll="${escapeAttr(t.id)}">${escapeHTML(t.text)}</a>`
    ).join('');
    tocList.querySelectorAll('.toc-link').forEach(a => {
      a.addEventListener('click', () => {
        tocList.querySelectorAll('.toc-link').forEach(x => x.classList.remove('active'));
        a.classList.add('active');
        const target = document.getElementById(a.dataset.scroll);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ===== 全局即时搜索 ===== */
  function buildSearchIndex() {
    const idx = [];
    getChapters().forEach(ch => {
      (ch.sections || []).forEach(sec => {
        idx.push({
          title: `${ch.badge || ('第' + ch.id + '章')} · ${sec.title}`,
          sub: stripTags(sec.intuition || sec.content).slice(0, 120),
          hay: `${ch.title} ${sec.title} ${stripTags(sec.intuition)} ${stripTags(sec.content)}`.toLowerCase(),
          route: `ch-${ch.id}`,
          anchor: sec.id,
          tag: '理论章节'
        });
      });
    });
    (window.MKS_COURSE.essays || []).forEach(es => {
      idx.push({
        title: es.title,
        sub: stripTags(es.modelAnswer).slice(0, 120),
        hay: `${es.title} ${es.category} ${stripTags(es.modelAnswer)} ${stripTags((es.skeleton || []).map(s => s.points).join(' '))}`.toLowerCase(),
        route: 'essays',
        anchor: es.id,
        tag: '600字母题'
      });
    });
    (window.MKS_COURSE.cases || []).forEach(cs => {
      idx.push({
        title: cs.title,
        sub: stripTags(cs.fact).slice(0, 120),
        hay: `${cs.title} ${(cs.tags || []).join(' ')} ${stripTags(cs.fact)} ${stripTags(cs.demoParagraph)}`.toLowerCase(),
        route: 'cases',
        anchor: cs.id,
        tag: '科技案例'
      });
    });
    ((window.MKS_COURSE.memory || {}).comparisons || []).forEach(tb => {
      idx.push({
        title: tb.title,
        sub: stripTags(tb.html).slice(0, 120),
        hay: `${tb.title} ${tb.note || ''} ${stripTags(tb.html)}`.toLowerCase(),
        route: 'memory',
        anchor: tb.id,
        tag: '对比辨析'
      });
    });
    return idx;
  }

  function initSearch() {
    const input = document.getElementById('global-search');
    const dd = document.getElementById('search-dropdown');
    if (!input || !dd) return;
    const index = buildSearchIndex();

    function run(q) {
      const kw = q.trim().toLowerCase();
      if (!kw) { dd.classList.add('hidden'); dd.innerHTML = ''; return; }
      const hits = index.filter(it => it.hay.includes(kw)).slice(0, 14);
      if (!hits.length) {
        dd.innerHTML = '<div style="padding:12px;font-size:13px;color:var(--text-3);">未找到匹配内容，可尝试搜索“异化”“库恩”“默顿”“生态”“AI”“新质生产力”。</div>';
      } else {
        dd.innerHTML = hits.map((h, i) => `
          <div class="search-item" data-hi="${i}">
            <div class="search-item-title"><span class="tier-tag tier-cyan">${escapeHTML(h.tag)}</span><span>${escapeHTML(h.title)}</span></div>
            <div class="search-item-sub">${escapeHTML(h.sub)}</div>
          </div>
        `).join('');
        dd.querySelectorAll('.search-item').forEach(el => {
          el.addEventListener('click', () => {
            const item = hits[Number(el.dataset.hi)];
            dd.classList.add('hidden');
            input.value = '';
            if (item.route === 'essays') activeEssayCat = 'all';
            if (item.route === 'cases') activeCaseTag = 'all';
            navigate(item.route, item.anchor);
          });
        });
      }
      dd.classList.remove('hidden');
    }

    input.addEventListener('input', () => run(input.value));
    input.addEventListener('focus', () => { if (input.value.trim()) run(input.value); });
    document.addEventListener('click', e => {
      if (!e.target.closest('.topbar-center')) dd.classList.add('hidden');
    });
    document.addEventListener('keydown', e => {
      if (e.key === '/' && document.activeElement !== input && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        input.focus();
      } else if (e.key === 'Escape') {
        dd.classList.add('hidden');
        input.blur();
      }
    });
  }

  /* ===== 专注计时器与深空氛围音 ===== */
  function fmtTime(sec) {
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  }

  function initTimerAndSound() {
    const disp = document.getElementById('timer-display');
    const btnT = document.getElementById('btn-timer-toggle');
    const btnR = document.getElementById('btn-timer-reset');
    if (disp) disp.textContent = fmtTime(state.timerSeconds || 0);

    if (btnT) {
      btnT.addEventListener('click', () => {
        if (timerRunning) {
          clearInterval(timerInterval);
          timerRunning = false;
          btnT.textContent = '继续';
        } else {
          timerRunning = true;
          btnT.textContent = '暂停';
          timerInterval = setInterval(() => {
            state.timerSeconds = (state.timerSeconds || 0) + 1;
            if (disp) disp.textContent = fmtTime(state.timerSeconds);
            if (state.timerSeconds % 5 === 0) saveState();
          }, 1000);
        }
      });
    }
    if (btnR) {
      btnR.addEventListener('click', () => {
        clearInterval(timerInterval);
        timerRunning = false;
        state.timerSeconds = 0;
        saveState();
        if (disp) disp.textContent = '00:00:00';
        if (btnT) btnT.textContent = '开始';
      });
    }

    const sBtn = document.getElementById('btn-cosmos-sound');
    const sVol = document.getElementById('cosmos-sound-vol');
    if (sBtn && window.MKS_COSMOS) {
      sBtn.addEventListener('click', () => {
        const on = window.MKS_COSMOS.toggleSound();
        sBtn.textContent = on ? '🌌 深空氛围音：开' : '🌌 深空氛围音：关';
        sBtn.classList.toggle('btn-primary', on);
        sBtn.classList.toggle('btn-outline', !on);
      });
    }
    if (sVol && window.MKS_COSMOS) {
      sVol.addEventListener('input', () => window.MKS_COSMOS.setVolume(sVol.value));
    }
  }

  /* ===== 初始化绑定 ===== */
  function init() {
    applyTheme();
    applyMotion();
    applyClozeMode();
    applyTierFilter();

    document.getElementById('brand-home')?.addEventListener('click', () => navigate('home'));

    document.getElementById('btn-sidebar-toggle')?.addEventListener('click', () => {
      const sb = document.getElementById('sidebar');
      if (!sb) return;
      if (window.innerWidth <= 960) sb.classList.toggle('open-mobile');
      else sb.classList.toggle('collapsed');
    });

    document.getElementById('btn-theme')?.addEventListener('click', () => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      saveState();
      applyTheme();
    });

    document.getElementById('btn-motion')?.addEventListener('click', () => {
      state.motion = state.motion === false ? true : false;
      saveState();
      applyMotion();
    });

    document.getElementById('btn-cloze-global')?.addEventListener('click', () => {
      state.clozeMode = !state.clozeMode;
      saveState();
      applyClozeMode();
    });

    document.querySelectorAll('.filter-pill').forEach(p => {
      p.addEventListener('click', () => {
        state.tierFilter = p.dataset.tier;
        saveState();
        applyTierFilter();
      });
    });

    document.querySelectorAll('#nav-global .nav-item').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.route));
    });

    initSearch();
    initTimerAndSound();

    const hashRoute = location.hash ? location.hash.slice(1) : '';
    navigate(hashRoute || state.lastRoute || 'home');

    window.addEventListener('hashchange', () => {
      const r = location.hash ? location.hash.slice(1) : 'home';
      if (r !== currentRoute) navigate(r);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

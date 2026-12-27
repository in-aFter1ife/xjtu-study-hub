/* ============================================================
   计算方法 · 交互动画与可视化引擎 (demos.js)
   覆盖第 1–9 章共 10 个核心交互实验室（零外部依赖，纯 Canvas/DOM）
   ============================================================ */

(function () {
  'use strict';

  function isDark() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function themeColors() {
    const dark = isDark();
    return {
      bg: dark ? '#0f172a' : '#ffffff',
      grid: dark ? '#1e293b' : '#e2e8f0',
      axis: dark ? '#64748b' : '#475569',
      text: dark ? '#e2e8f0' : '#0f172a',
      muted: dark ? '#94a3b8' : '#64748b',
      blue: dark ? '#60a5fa' : '#2563eb',
      red: dark ? '#f87171' : '#dc2626',
      green: dark ? '#34d399' : '#059669',
      amber: dark ? '#fbbf24' : '#d97706',
      purple: dark ? '#a78bfa' : '#7c3aed',
      fillBlue: dark ? 'rgba(96,165,250,0.20)' : 'rgba(37,99,235,0.14)',
      fillGreen: dark ? 'rgba(52,211,153,0.20)' : 'rgba(5,150,105,0.14)',
      fillRed: dark ? 'rgba(248,113,113,0.18)' : 'rgba(220,38,38,0.13)'
    };
  }

  function fmt(v, d = 4) {
    if (!Number.isFinite(v)) return '∞';
    if (Math.abs(v) < 1e-12) return '0';
    return Number(v.toFixed(d)).toString();
  }

  function fmtFrac(v) {
    if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v));
    for (let den = 2; den <= 24; den++) {
      const num = Math.round(v * den);
      if (Math.abs(v - num / den) < 1e-7) return `${num}/${den}`;
    }
    return fmt(v, 3);
  }

  // ==================== CH1: 浮点数系 + 相近数相减灾难 ====================
  function mountCh1Float(el) {
    el.innerHTML = `
      <div class="demo-controls">
        <label>进制 β: <select id="c1-beta"><option value="2" selected>2</option><option value="10">10</option></select></label>
        <label>尾数位 t: <input id="c1-t" type="number" min="2" max="5" value="3" style="width:58px;" /></label>
        <label>指数下界 L: <input id="c1-L" type="number" min="-3" max="0" value="-1" style="width:58px;" /></label>
        <label>指数上界 U: <input id="c1-U" type="number" min="1" max="4" value="2" style="width:58px;" /></label>
      </div>
      <div class="demo-canvas-wrap"><canvas id="c1-canvas" width="760" height="150"></canvas></div>
      <div class="demo-readout" id="c1-readout"></div>

      <div style="margin-top:16px;padding-top:14px;border-top:1px dashed var(--border);">
        <div style="font-weight:700;margin-bottom:8px;">⚠️ 真题原景重现：在 4 位有效数字浮点 $F(10,4,-10,10)$ 下求解 $x^2 - 16x + 1 = 0$ 的小根</div>
        <div class="demo-controls">
          <label>方程系数 $b$（求 $x^2 - bx + 1 = 0$ 小根）:
            <input id="c1-b" type="range" min="4" max="200" step="2" value="16" />
            <strong id="c1-b-val">16</strong>
          </label>
          <label>保留有效数字 $t$:
            <select id="c1-sig"><option value="3">3位</option><option value="4" selected>4位</option><option value="5">5位</option></select>
          </label>
        </div>
        <div class="demo-readout" id="c1-catastrophe"></div>
      </div>
    `;

    function roundSig(val, sig) {
      if (val === 0) return 0;
      return Number(val.toPrecision(sig));
    }

    function drawFloat() {
      const beta = parseInt(el.querySelector('#c1-beta').value, 10);
      const t = Math.min(5, Math.max(2, parseInt(el.querySelector('#c1-t').value, 10) || 3));
      const L = parseInt(el.querySelector('#c1-L').value, 10) || -1;
      const U = Math.max(L, parseInt(el.querySelector('#c1-U').value, 10) || 2);

      const count = 2 * (beta - 1) * Math.pow(beta, t - 1) * (U - L + 1) + 1;
      const flMin = Math.pow(beta, L - 1);
      const flMax = Math.pow(beta, U) * (1 - Math.pow(beta, -t));
      const epsMach = 0.5 * Math.pow(beta, -(t - 1));

      // 生成全部正浮点数（当数量不大时画数轴）
      const pts = [0];
      if (count <= 500) {
        const minM = Math.pow(beta, t - 1);
        const maxM = Math.pow(beta, t) - 1;
        for (let l = L; l <= U; l++) {
          for (let m = minM; m <= maxM; m++) {
            const val = (m / Math.pow(beta, t)) * Math.pow(beta, l);
            pts.push(val, -val);
          }
        }
      }

      const canvas = el.querySelector('#c1-canvas');
      const ctx = canvas.getContext('2d');
      const C = themeColors();
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = C.bg;
      ctx.fillRect(0, 0, W, H);

      const pad = 42, midY = 78;
      ctx.strokeStyle = C.axis;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(pad, midY);
      ctx.lineTo(W - pad, midY);
      ctx.stroke();

      const scale = (W - 2 * pad) / (2 * flMax * 1.08);
      const toX = v => W / 2 + v * scale;

      // 下溢空洞区标注
      const holeW = flMin * scale;
      ctx.fillStyle = C.fillRed;
      ctx.fillRect(W / 2 - holeW, midY - 22, 2 * holeW, 44);

      if (pts.length > 1) {
        pts.forEach(v => {
          const x = toX(v);
          ctx.strokeStyle = v === 0 ? C.red : C.blue;
          ctx.lineWidth = v === 0 ? 2.5 : 1.3;
          ctx.beginPath();
          ctx.moveTo(x, midY - (v === 0 ? 18 : 11));
          ctx.lineTo(x, midY + (v === 0 ? 18 : 11));
          ctx.stroke();
        });
      } else {
        ctx.fillStyle = C.muted;
        ctx.font = '13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`当前总数 ${count.toLocaleString()} 个（点数过多，改为示意：越靠近 0 越密集，越远离 0 越稀疏）`, W / 2, midY - 28);
      }

      ctx.fillStyle = C.text;
      ctx.font = '12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('0', W / 2, midY + 34);
      ctx.fillText(`-${fmt(flMax, 4)}`, toX(-flMax), midY + 34);
      ctx.fillText(`+${fmt(flMax, 4)}`, toX(flMax), midY + 34);
      ctx.fillStyle = C.red;
      ctx.font = '11.5px sans-serif';
      ctx.fillText(`下溢空洞 (-fl_min, +fl_min)`, W / 2, 24);
      ctx.fillStyle = C.muted;
      ctx.fillText(`规律：浮点数在数轴上非均匀分布——0 附近极密（但存在下溢空洞），大数区越来越稀疏`, W / 2, H - 10);

      el.querySelector('#c1-readout').innerHTML = `
        <strong>浮点数系 $F(${beta}, ${t}, ${L}, ${U})$ 关键指标：</strong>
        元素总数 $= 2(${beta}-1)\\cdot ${beta}^{${t - 1}}(${U}-(${L})+1)+1 = $ <strong style="color:var(--primary)">${count.toLocaleString()}</strong> 个；
        最小正数(下溢界) $fl_{\\min} = ${beta}^{${L - 1}} = $ <strong>${fmt(flMin, 6)}</strong>；
        最大正数(上溢界) $fl_{\\max} = ${beta}^{${U}}(1-${beta}^{-${t}}) = $ <strong>${fmt(flMax, 6)}</strong>；
        相对舍入精度 $\\frac{1}{2}${beta}^{1-${t}} = $ <strong>${fmt(epsMach, 6)}</strong>。
      `;
      if (window.JSFF_APP) window.JSFF_APP.renderMath(el.querySelector('#c1-readout'));
    }

    function drawCatastrophe() {
      const b = Number(el.querySelector('#c1-b').value);
      const sig = Number(el.querySelector('#c1-sig').value);
      el.querySelector('#c1-b-val').textContent = b;

      const exactX2 = (b - Math.sqrt(b * b - 4)) / 2;
      // 模拟 t 位浮点直接算 (b - sqrt(b^2 - 4)) / 2
      const b2 = roundSig(b * b, sig);
      const disc = roundSig(b2 - 4, sig);
      const sq = roundSig(Math.sqrt(disc), sig);
      const directX2 = roundSig(roundSig(b - sq, sig) / 2, sig);
      const directRel = Math.abs(directX2 - exactX2) / exactX2;

      // 改造：先算大根 x1 = (b + sq)/2，再用韦达定理 x2 = 1 / x1
      const x1 = roundSig(roundSig(b + sq, sig) / 2, sig);
      const smartX2 = roundSig(1 / x1, sig);
      const smartRel = Math.abs(smartX2 - exactX2) / exactX2;

      el.querySelector('#c1-catastrophe').innerHTML = `
        <div>真实小根 $x_2^* \\approx$ <code>${exactX2.toPrecision(7)}</code>（中间量 $\\sqrt{b^2-4}$ 在 ${sig} 位浮点下舍入为 <code>${sq}</code>）</div>
        <div style="margin-top:6px;">
          ❌ <strong>直接公式 $\\frac{b - \\sqrt{b^2-4}}{2}$</strong>：算得 <code>${directX2}</code>，相对误差 = <strong style="color:var(--core)">${(directRel * 100).toFixed(3)}%</strong> ${directX2 === 0 ? '（灾难！有效数字全部归零！）' : '（相近数相减损失大量有效数字）'}
        </div>
        <div style="margin-top:4px;">
          ✅ <strong>改写公式 $x_1 = \\frac{b + \\sqrt{b^2-4}}{2} = ${x1},\\; x_2 = \\frac{1}{x_1}$</strong>：算得 <code>${smartX2}</code>，相对误差仅 = <strong style="color:var(--ok)">${(smartRel * 100).toFixed(4)}%</strong>！
        </div>
      `;
      if (window.JSFF_APP) window.JSFF_APP.renderMath(el.querySelector('#c1-catastrophe'));
    }

    ['#c1-beta', '#c1-t', '#c1-L', '#c1-U'].forEach(s => el.querySelector(s).addEventListener('input', drawFloat));
    ['#c1-b', '#c1-sig'].forEach(s => el.querySelector(s).addEventListener('input', drawCatastrophe));
    drawFloat();
    drawCatastrophe();
  }

  // ==================== CH2: LU / LDL^T 三角分解步进演练器 ====================
  function mountCh2LU(el) {
    const presets = {
      exam1: {
        name: '往年真题卷一 (3×3 A=LU)',
        A: [[3, 4, 1], [6, 9, 4], [9, 10, 2]],
        b: [1, 5, 3]
      },
      exam2: {
        name: '往年真题卷二 (5×5 A=LU)',
        A: [[1, 2, 3, 4, 5], [2, 6, 9, 12, 15], [3, 10, 18, 24, 30], [0, 4, 12, 20, 25], [1, 4, 9, 16, 25]],
        b: [15, 44, 85, 61, 55]
      },
      exam3: {
        name: '往年真题卷三 (5×5 A=LU)',
        A: [[1, 2, 3, 4, 5], [2, 5, 8, 11, 14], [1, 2, 4, 6, 8], [1, 2, 3, 5, 7], [1, 3, 6, 10, 15]],
        b: [15, 40, 21, 18, 35]
      },
      spd: {
        name: '真题对称阵 (3×3，对照 LDLᵀ)',
        A: [[1, 2, 1], [2, 6, 2], [1, 2, 4]],
        b: [4, 10, 7]
      }
    };

    el.innerHTML = `
      <div class="demo-controls">
        <label>选择真题矩阵:
          <select id="c2-preset">
            ${Object.entries(presets).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('')}
          </select>
        </label>
        <button class="btn-sm btn-outline" id="c2-prev">← 上一步</button>
        <button class="btn-sm btn-primary" id="c2-next">下一步 →</button>
        <button class="btn-sm btn-ghost" id="c2-all">直达终态 &amp; 解方程</button>
        <span id="c2-step-info" style="font-weight:700;color:var(--primary);"></span>
      </div>
      <div class="mat-flex" id="c2-mats"></div>
      <div class="demo-readout" id="c2-log"></div>
    `;

    let steps = [];
    let cur = 0;

    function computeSteps(A, b) {
      const n = A.length;
      const L = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
      const U = Array.from({ length: n }, () => Array(n).fill(null));
      const snap = (desc, activeL, activeU) => ({
        L: L.map(r => r.slice()),
        U: U.map(r => r.slice()),
        desc,
        activeL,
        activeU
      });
      const list = [snap('初始状态：$L$ 主对角线全为 $1$，$U$ 待逐行求解。口诀：<strong>先算 $U$ 的第 $i$ 行，再算 $L$ 的第 $i$ 列</strong>。', null, null)];

      for (let i = 0; i < n; i++) {
        // 计算 U 的第 i 行
        for (let j = i; j < n; j++) {
          let sum = 0;
          const terms = [];
          for (let k = 0; k < i; k++) {
            sum += L[i][k] * U[k][j];
            terms.push(`(${fmtFrac(L[i][k])})(${fmtFrac(U[k][j])})`);
          }
          U[i][j] = A[i][j] - sum;
          const formula = i === 0
            ? `u_{1${j + 1}} = a_{1${j + 1}} = ${fmtFrac(U[i][j])}`
            : `u_{${i + 1},${j + 1}} = a_{${i + 1},${j + 1}} - \\sum l_{${i + 1},k}u_{k,${j + 1}} = ${fmtFrac(A[i][j])} - [${terms.join('+')}] = ${fmtFrac(U[i][j])}`;
          list.push(snap(`计算 $U$ 的第 ${i + 1} 行元素：$${formula}$`, null, [i, j]));
        }
        // 计算 L 的第 i 列
        for (let k = i + 1; k < n; k++) {
          let sum = 0;
          const terms = [];
          for (let t = 0; t < i; t++) {
            sum += L[k][t] * U[t][i];
            terms.push(`(${fmtFrac(L[k][t])})(${fmtFrac(U[t][i])})`);
          }
          L[k][i] = (A[k][i] - sum) / U[i][i];
          const formula = i === 0
            ? `l_{${k + 1},1} = \\frac{a_{${k + 1},1}}{u_{11}} = \\frac{${fmtFrac(A[k][i])}}{${fmtFrac(U[i][i])}} = ${fmtFrac(L[k][i])}`
            : `l_{${k + 1},${i + 1}} = \\frac{${fmtFrac(A[k][i])} - [${terms.join('+')}]}{${fmtFrac(U[i][i])}} = ${fmtFrac(L[k][i])}`;
          list.push(snap(`计算 $L$ 的第 ${i + 1} 列乘数：$${formula}$`, [k, i], null));
        }
      }

      // 前代 Ly = b & 回代 Ux = y
      const y = Array(n).fill(0);
      for (let i = 0; i < n; i++) {
        let s = b[i];
        for (let j = 0; j < i; j++) s -= L[i][j] * y[j];
        y[i] = s;
      }
      const x = Array(n).fill(0);
      for (let i = n - 1; i >= 0; i--) {
        let s = y[i];
        for (let j = i + 1; j < n; j++) s -= U[i][j] * x[j];
        x[i] = s / U[i][i];
      }
      const diagD = U.map((r, i) => fmtFrac(r[i])).join(',\\;');
      list.push(snap(
        `✅ <strong>分解完成！</strong><br/>` +
        `① 前代解 $Ly=b$ 得：$y = (${y.map(fmtFrac).join(',\\;')})^T$<br/>` +
        `② 回代解 $Ux=y$ 得：<strong>$x = (${x.map(fmtFrac).join(',\\;')})^T$</strong><br/>` +
        `③ 附送结论：$\\det(A)=\\prod u_{ii}=${fmtFrac(U.reduce((a, r, i) => a * r[i], 1))}$；若做 $LDU$ 分解则 $D=\\mathrm{diag}(${diagD})$。`,
        null, null
      ));
      return list;
    }

    function renderMat(title, M, n, active, isLower) {
      return `
        <div class="mat-panel">
          <div class="mat-panel-title">${title}</div>
          <div class="mat-grid" style="grid-template-columns:repeat(${n}, minmax(42px, auto));">
            ${M.map((row, i) => row.map((v, j) => {
              let cls = 'mat-cell';
              if (active && active[0] === i && active[1] === j) cls += ' hl-active';
              else if (v === null) cls += ' hl-zero';
              else if (isLower && j > i) cls += ' hl-zero';
              else if (!isLower && j < i) cls += ' hl-zero';
              else if (!isLower && i === j && v !== null) cls += ' hl-pivot';
              else if (v !== 0) cls += ' hl-done';
              const txt = v === null ? (j < i ? '0' : '·') : fmtFrac(v);
              return `<div class="${cls}">${txt}</div>`;
            }).join('')).join('')}
          </div>
        </div>
      `;
    }

    function render() {
      const p = presets[el.querySelector('#c2-preset').value];
      const s = steps[cur];
      const n = p.A.length;
      el.querySelector('#c2-step-info').textContent = `步骤 ${cur} / ${steps.length - 1}`;
      el.querySelector('#c2-mats').innerHTML =
        renderMat('原矩阵 A', p.A, n, null, false).replace(/hl-zero|hl-pivot|hl-done/g, '') +
        renderMat('单位下三角 L', s.L, n, s.activeL, true) +
        renderMat('上三角 U', s.U, n, s.activeU, false);
      el.querySelector('#c2-log').innerHTML = s.desc;
      if (window.JSFF_APP) window.JSFF_APP.renderMath(el.querySelector('#c2-log'));
    }

    function loadPreset() {
      const p = presets[el.querySelector('#c2-preset').value];
      steps = computeSteps(p.A, p.b);
      cur = 0;
      render();
    }

    el.querySelector('#c2-preset').addEventListener('change', loadPreset);
    el.querySelector('#c2-prev').addEventListener('click', () => { if (cur > 0) { cur--; render(); } });
    el.querySelector('#c2-next').addEventListener('click', () => { if (cur < steps.length - 1) { cur++; render(); } });
    el.querySelector('#c2-all').addEventListener('click', () => { cur = steps.length - 1; render(); });
    loadPreset();
  }

  // ==================== CH3: Jacobi vs GS vs SOR(ω) 收敛对比动画 ====================
  function mountCh3Iter(el) {
    el.innerHTML = `
      <div class="demo-controls">
        <label>松弛因子 $\\omega$:
          <input id="c3-w" type="range" min="0.2" max="2.1" step="0.05" value="1.15" />
          <strong id="c3-w-val">1.15</strong>
        </label>
        <label>展示步数 $k$:
          <input id="c3-k" type="range" min="1" max="20" step="1" value="12" />
          <strong id="c3-k-val">12</strong>
        </label>
        <span style="font-size:12px;color:var(--text-3);">方程：$4x_1 - x_2 = 3,\\; -x_1 + 4x_2 = 3$（真解 $x^*=(1,1)^T$，对称正定且严格对角占优）</span>
      </div>
      <div class="demo-canvas-wrap"><canvas id="c3-canvas" width="760" height="310"></canvas></div>
      <div class="demo-readout" id="c3-readout"></div>
    `;

    function draw() {
      const w = Number(el.querySelector('#c3-w').value);
      const maxK = Number(el.querySelector('#c3-k').value);
      el.querySelector('#c3-w-val').textContent = w.toFixed(2);
      el.querySelector('#c3-k-val').textContent = maxK;

      // 计算三条轨迹，初值 (0, 2)
      const jac = [[0, 2]], gs = [[0, 2]], sor = [[0, 2]];
      for (let k = 0; k < maxK; k++) {
        const [jx, jy] = jac[k];
        jac.push([(3 + jy) / 4, (3 + jx) / 4]);

        const [gx, gy] = gs[k];
        const gx1 = (3 + gy) / 4;
        const gy1 = (3 + gx1) / 4;
        gs.push([gx1, gy1]);

        const [sx, sy] = sor[k];
        const sx1 = (1 - w) * sx + w * (3 + sy) / 4;
        const sy1 = (1 - w) * sy + w * (3 + sx1) / 4;
        sor.push([Math.max(-5, Math.min(7, sx1)), Math.max(-5, Math.min(7, sy1))]);
      }

      const canvas = el.querySelector('#c3-canvas');
      const ctx = canvas.getContext('2d');
      const C = themeColors();
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = C.bg;
      ctx.fillRect(0, 0, W, H);

      // 左半图：二维平面轨迹 (x1, x2) ∈ [-0.5, 2.5]
      const Lx0 = 42, Lw = 310, Ly0 = 26, Lh = 248;
      const mapX = v => Lx0 + ((v + 0.4) / 2.8) * Lw;
      const mapY = v => Ly0 + Lh - ((v + 0.4) / 2.8) * Lh;

      ctx.strokeStyle = C.grid;
      ctx.lineWidth = 1;
      for (let g = 0; g <= 2; g += 0.5) {
        ctx.beginPath(); ctx.moveTo(mapX(g), Ly0); ctx.lineTo(mapX(g), Ly0 + Lh); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(Lx0, mapY(g)); ctx.lineTo(Lx0 + Lw, mapY(g)); ctx.stroke();
      }
      ctx.strokeStyle = C.axis;
      ctx.strokeRect(Lx0, Ly0, Lw, Lh);

      // 画两条直线 4x1-x2=3 和 -x1+4x2=3
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = C.muted;
      ctx.beginPath(); ctx.moveTo(mapX(0.65), mapY(-0.4)); ctx.lineTo(mapX(1.35), mapY(2.4)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(mapX(-0.4), mapY(0.65)); ctx.lineTo(mapX(2.4), mapY(1.35)); ctx.stroke();
      ctx.setLineDash([]);

      function drawPath(arr, color) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        arr.forEach((p, i) => {
          const px = Math.max(Lx0, Math.min(Lx0 + Lw, mapX(p[0])));
          const py = Math.max(Ly0, Math.min(Ly0 + Lh, mapY(p[1])));
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        });
        ctx.stroke();
        arr.forEach((p, i) => {
          if (i > 0 && i < arr.length - 1 && i % 2 !== 0) return;
          const px = mapX(p[0]), py = mapY(p[1]);
          if (px >= Lx0 && px <= Lx0 + Lw && py >= Ly0 && py <= Ly0 + Lh) {
            ctx.fillStyle = color;
            ctx.beginPath(); ctx.arc(px, py, 3.2, 0, Math.PI * 2); ctx.fill();
          }
        });
      }

      drawPath(jac, C.blue);
      drawPath(gs, C.green);
      drawPath(sor, C.red);

      // 精确解星标
      ctx.fillStyle = C.amber;
      ctx.beginPath(); ctx.arc(mapX(1), mapY(1), 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C.text;
      ctx.font = '12px sans-serif';
      ctx.fillText('x*=(1,1)', mapX(1) + 8, mapY(1) - 6);
      ctx.fillText('相平面轨迹 (x₁, x₂)', Lx0 + 90, 18);

      // 右半图：log10 误差下降曲线
      const Rx0 = 415, Rw = 315, Ry0 = 26, Rh = 248;
      ctx.strokeStyle = C.axis;
      ctx.strokeRect(Rx0, Ry0, Rw, Rh);
      ctx.fillStyle = C.text;
      ctx.fillText('log₁₀ 误差下降对比（越低越快）', Rx0 + 55, 18);

      const mapKx = k => Rx0 + (k / maxK) * Rw;
      const mapErrY = e => {
        const lg = Math.max(-10, Math.min(2, Math.log10(Math.max(e, 1e-12))));
        return Ry0 + ((2 - lg) / 12) * Rh;
      };

      [-8, -6, -4, -2, 0].forEach(lg => {
        const yy = Ry0 + ((2 - lg) / 12) * Rh;
        ctx.strokeStyle = C.grid;
        ctx.beginPath(); ctx.moveTo(Rx0, yy); ctx.lineTo(Rx0 + Rw, yy); ctx.stroke();
        ctx.fillStyle = C.muted;
        ctx.font = '11px monospace';
        ctx.fillText(`1e${lg}`, Rx0 - 34, yy + 4);
      });

      function drawErr(arr, color) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        arr.forEach((p, k) => {
          const e = Math.hypot(p[0] - 1, p[1] - 1);
          const px = mapKx(k), py = mapErrY(e);
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        });
        ctx.stroke();
      }
      drawErr(jac, C.blue);
      drawErr(gs, C.green);
      drawErr(sor, C.red);

      // 图例
      const legend = [['Jacobi (蓝)', C.blue], ['Gauss-Seidel (绿)', C.green], [`SOR ω=${w.toFixed(2)} (红)`, C.red]];
      legend.forEach(([txt, col], idx) => {
        ctx.fillStyle = col;
        ctx.fillRect(Rx0 + 10 + idx * 104, H - 18, 12, 8);
        ctx.fillStyle = C.text;
        ctx.font = '11.5px sans-serif';
        ctx.fillText(txt, Rx0 + 26 + idx * 104, H - 10);
      });

      const errJ = Math.hypot(jac[maxK][0] - 1, jac[maxK][1] - 1);
      const errG = Math.hypot(gs[maxK][0] - 1, gs[maxK][1] - 1);
      const errS = Math.hypot(sor[maxK][0] - 1, sor[maxK][1] - 1);
      const warn = w >= 2 ? ' <strong style="color:var(--core)">⚠️ 触发推论 3.3.1：ω ≥ 2 必然发散！</strong>' : (Math.abs(w - 1.07) < 0.1 ? ' <strong style="color:var(--ok)">✨ 接近最优松弛因子，收敛极速！</strong>' : '');
      el.querySelector('#c3-readout').innerHTML =
        `迭代 ${maxK} 步后残余误差 $\\|x^{(k)}-x^*\\|_2$：` +
        `Jacobi = <code>${errJ.toExponential(2)}</code> ｜ Gauss-Seidel = <code>${errG.toExponential(2)}</code> ｜ SOR($\\omega=${w.toFixed(2)}$) = <code>${errS.toExponential(2)}</code>。${warn}`;
      if (window.JSFF_APP) window.JSFF_APP.renderMath(el.querySelector('#c3-readout'));
    }

    el.querySelector('#c3-w').addEventListener('input', draw);
    el.querySelector('#c3-k').addEventListener('input', draw);
    draw();
  }

  // ==================== CH4A: 龙格现象 vs 分段线性 vs 自然三次样条 ====================
  function mountCh4Runge(el) {
    el.innerHTML = `
      <div class="demo-controls">
        <label>等距节点数 $n$（共 $n+1$ 个点）:
          <input id="c4-n" type="range" min="2" max="14" step="2" value="10" />
          <strong id="c4-n-val">10</strong>
        </label>
        <label><input type="checkbox" id="c4-show-lag" checked /> 高次 Lagrange 插值 (红)</label>
        <label><input type="checkbox" id="c4-show-lin" checked /> 分段线性插值 (绿)</label>
        <label><input type="checkbox" id="c4-show-spl" checked /> 自然三次样条 (蓝)</label>
      </div>
      <div class="demo-canvas-wrap"><canvas id="c4-canvas" width="760" height="310"></canvas></div>
      <div class="demo-readout" id="c4-readout"></div>
    `;

    const runge = x => 1 / (1 + 25 * x * x);

    function evalLagrange(xs, ys, x) {
      let sum = 0;
      const m = xs.length;
      for (let i = 0; i < m; i++) {
        let li = 1;
        for (let j = 0; j < m; j++) if (j !== i) li *= (x - xs[j]) / (xs[i] - xs[j]);
        sum += ys[i] * li;
      }
      return sum;
    }

    function evalPiecewiseLinear(xs, ys, x) {
      for (let i = 0; i < xs.length - 1; i++) {
        if (x >= xs[i] - 1e-12 && x <= xs[i + 1] + 1e-12) {
          const t = (x - xs[i]) / (xs[i + 1] - xs[i]);
          return ys[i] * (1 - t) + ys[i + 1] * t;
        }
      }
      return ys[ys.length - 1];
    }

    // 自然三次样条（大 M 法三对角追赶求解！）
    function buildNaturalSpline(xs, ys) {
      const n = xs.length - 1;
      const h = xs[1] - xs[0]; // 等距
      const M = Array(n + 1).fill(0);
      if (n >= 2) {
        const m = n - 1;
        const a = Array(m).fill(0.5), b = Array(m).fill(2), c = Array(m).fill(0.5), d = Array(m).fill(0);
        for (let i = 1; i <= m; i++) {
          d[i - 1] = (6 / (2 * h)) * ((ys[i + 1] - ys[i]) / h - (ys[i] - ys[i - 1]) / h);
        }
        // 追赶法
        const u = Array(m).fill(0), l = Array(m).fill(0), y = Array(m).fill(0);
        u[0] = b[0]; y[0] = d[0];
        for (let i = 1; i < m; i++) {
          l[i] = a[i] / u[i - 1];
          u[i] = b[i] - l[i] * c[i - 1];
          y[i] = d[i] - l[i] * y[i - 1];
        }
        const sol = Array(m).fill(0);
        sol[m - 1] = y[m - 1] / u[m - 1];
        for (let i = m - 2; i >= 0; i--) sol[i] = (y[i] - c[i] * sol[i + 1]) / u[i];
        for (let i = 1; i <= m; i++) M[i] = sol[i - 1];
      }
      return x => {
        let i = Math.min(n - 1, Math.max(0, Math.floor((x - xs[0]) / h)));
        const dx1 = xs[i + 1] - x, dx0 = x - xs[i];
        return M[i] * dx1 * dx1 * dx1 / (6 * h) + M[i + 1] * dx0 * dx0 * dx0 / (6 * h) +
          (ys[i] - M[i] * h * h / 6) * (dx1 / h) + (ys[i + 1] - M[i + 1] * h * h / 6) * (dx0 / h);
      };
    }

    function draw() {
      const n = Number(el.querySelector('#c4-n').value);
      el.querySelector('#c4-n-val').textContent = n;
      const showLag = el.querySelector('#c4-show-lag').checked;
      const showLin = el.querySelector('#c4-show-lin').checked;
      const showSpl = el.querySelector('#c4-show-spl').checked;

      const xs = Array.from({ length: n + 1 }, (_, i) => -1 + (2 * i) / n);
      const ys = xs.map(runge);
      const evalSpl = buildNaturalSpline(xs, ys);

      const canvas = el.querySelector('#c4-canvas');
      const ctx = canvas.getContext('2d');
      const C = themeColors();
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = C.bg;
      ctx.fillRect(0, 0, W, H);

      const padX = 48, padY = 26, pw = W - 2 * padX, ph = H - 2 * padY;
      const toX = x => padX + ((x + 1.05) / 2.1) * pw;
      const toY = y => padY + ph - ((y + 0.5) / 2.0) * ph;

      // 网格与坐标轴
      ctx.strokeStyle = C.grid;
      [-1, -0.5, 0, 0.5, 1].forEach(gx => {
        ctx.beginPath(); ctx.moveTo(toX(gx), padY); ctx.lineTo(toX(gx), padY + ph); ctx.stroke();
      });
      [0, 0.5, 1].forEach(gy => {
        ctx.beginPath(); ctx.moveTo(padX, toY(gy)); ctx.lineTo(padX + pw, toY(gy)); ctx.stroke();
      });
      ctx.strokeStyle = C.axis;
      ctx.beginPath(); ctx.moveTo(padX, toY(0)); ctx.lineTo(padX + pw, toY(0)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(toX(0), padY); ctx.lineTo(toX(0), padY + ph); ctx.stroke();

      let maxErrLag = 0, maxErrLin = 0, maxErrSpl = 0;

      function plotFn(fn, color, width, dash, errTrack) {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.setLineDash(dash || []);
        ctx.beginPath();
        const N = 240;
        for (let i = 0; i <= N; i++) {
          const x = -1 + (2 * i) / N;
          const y = fn(x);
          if (errTrack) errTrack(Math.abs(y - runge(x)));
          const py = Math.max(padY - 10, Math.min(padY + ph + 10, toY(y)));
          if (i === 0) ctx.moveTo(toX(x), py); else ctx.lineTo(toX(x), py);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }

      plotFn(runge, C.text, 2.5, [6, 4]);
      if (showLag) plotFn(x => evalLagrange(xs, ys, x), C.red, 2, [], e => { if (e > maxErrLag) maxErrLag = e; });
      if (showLin) plotFn(x => evalPiecewiseLinear(xs, ys, x), C.green, 2, [], e => { if (e > maxErrLin) maxErrLin = e; });
      if (showSpl) plotFn(evalSpl, C.blue, 2.4, [], e => { if (e > maxErrSpl) maxErrSpl = e; });

      // 画节点
      xs.forEach((x, i) => {
        ctx.fillStyle = C.amber;
        ctx.beginPath(); ctx.arc(toX(x), toY(ys[i]), 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = C.bg; ctx.lineWidth = 1.2; ctx.stroke();
      });

      el.querySelector('#c4-readout').innerHTML =
        `龙格函数 $f(x)=\\frac{1}{1+25x^2}$ 在 $n=${n}$ 等距节点下的最大误差：` +
        `高次 Lagrange = <strong style="color:var(--core)">${maxErrLag.toFixed(4)}</strong> ｜ ` +
        `分段线性 = <strong style="color:var(--ok)">${maxErrLin.toFixed(4)}</strong> ｜ ` +
        `自然三次样条 = <strong style="color:var(--primary)">${maxErrSpl.toFixed(4)}</strong>。` +
        (n >= 10 ? '（亲眼看到龙格现象！$n\\ge 10$ 时两端剧烈震荡，故 PPT 强调多项式插值一般取 $n \\lt 7$）' : '');
      if (window.JSFF_APP) window.JSFF_APP.renderMath(el.querySelector('#c4-readout'));
    }

    ['#c4-n', '#c4-show-lag', '#c4-show-lin', '#c4-show-spl'].forEach(s => el.querySelector(s).addEventListener('input', draw));
    draw();
  }

  // ==================== CH4B: Newton / Hermite 重节点差商表步进生成器 ====================
  function mountCh4DD(el) {
    const cases = {
      newton: {
        name: 'PPT 4.3 经典例题（纯 Newton 差商）',
        rows: [
          { x: -1, y: -7 }, { x: 1, y: 7 }, { x: 2, y: -4 }, { x: 5, y: 35 }
        ],
        derivs: {}
      },
      hermite1: {
        name: 'PPT 4.4 例题（x=1 处带一阶导数 y\'(1)=1）',
        rows: [
          { x: 0, y: 1 }, { x: 1, y: -1 }, { x: 1, y: -1 }, { x: 2, y: 5 }
        ],
        derivs: { '1,2': 1 }
      },
      exam3: {
        name: '往年真题卷三第四题（x=0,1 各带二阶导数）',
        rows: [
          { x: 0, y: 2026 }, { x: 0, y: 2026 }, { x: 0, y: 2026 },
          { x: 1, y: 2033 }, { x: 1, y: 2033 }, { x: 1, y: 2033 }
        ],
        derivs: { '0,1': 1, '1,2': 1, '0,2': 0, '3,4': 19, '4,5': 19, '3,5': 18 }
      }
    };

    el.innerHTML = `
      <div class="demo-controls">
        <label>选择例题:
          <select id="c4dd-case">
            ${Object.entries(cases).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('')}
          </select>
        </label>
        <button class="btn-sm btn-outline" id="c4dd-prev">← 退回一列</button>
        <button class="btn-sm btn-primary" id="c4dd-next">计算下一阶差商 →</button>
        <button class="btn-sm btn-ghost" id="c4dd-all">展开全表</button>
      </div>
      <div id="c4dd-table-wrap" style="overflow-x:auto;"></div>
      <div class="demo-readout" id="c4dd-out"></div>
    `;

    let colShown = 0;

    function computeTable(c) {
      const n = c.rows.length;
      const T = Array.from({ length: n }, () => Array(n).fill(null));
      const isHeavy = Array.from({ length: n }, () => Array(n).fill(false));
      for (let i = 0; i < n; i++) T[i][0] = c.rows[i].y;
      for (let k = 1; k < n; k++) {
        for (let i = k; i < n; i++) {
          const xLeft = c.rows[i - k].x;
          const xRight = c.rows[i].x;
          if (xRight === xLeft) {
            const key = `${i - k},${i}`;
            T[i][k] = c.derivs[key] !== undefined ? c.derivs[key] : 0;
            isHeavy[i][k] = true;
          } else {
            T[i][k] = (T[i][k - 1] - T[i - 1][k - 1]) / (xRight - xLeft);
          }
        }
      }
      return { T, isHeavy };
    }

    function render() {
      const c = cases[el.querySelector('#c4dd-case').value];
      const n = c.rows.length;
      const { T, isHeavy } = computeTable(c);
      colShown = Math.min(n - 1, Math.max(0, colShown));

      let html = `<table class="data-table"><thead><tr><th>$x_i$</th><th>0阶 $f[\\cdot]$</th>`;
      for (let k = 1; k < n; k++) html += `<th>${k}阶差商</th>`;
      html += `</tr></thead><tbody>`;

      for (let i = 0; i < n; i++) {
        html += `<tr><td><strong>${c.rows[i].x}</strong></td>`;
        for (let k = 0; k < n; k++) {
          if (k > i || k > colShown) {
            html += `<td style="color:var(--text-3);">${k > i ? '' : '…'}</td>`;
          } else {
            const isDiag = (i === k);
            const heavy = isHeavy[i][k];
            const style = heavy
              ? 'background:var(--core-soft);color:var(--core);font-weight:800;'
              : (isDiag ? 'background:var(--ok-soft);color:var(--ok);font-weight:800;' : '');
            html += `<td style="${style}">${fmtFrac(T[i][k])}${heavy ? ' <small>(导数代入)</small>' : ''}</td>`;
          }
        }
        html += `</tr>`;
      }
      html += `</tbody></table>`;
      el.querySelector('#c4dd-table-wrap').innerHTML = html;

      // 拼接当前多项式
      const terms = [];
      for (let k = 0; k <= colShown; k++) {
        const coef = T[k][k];
        if (Math.abs(coef) < 1e-12 && k > 0) continue;
        let factor = '';
        for (let j = 0; j < k; j++) {
          const xj = c.rows[j].x;
          factor += xj === 0 ? 'x' : (xj > 0 ? `(x-${xj})` : `(x+${-xj})`);
        }
        const cStr = fmtFrac(coef);
        if (k === 0) terms.push(cStr);
        else terms.push((coef >= 0 ? '+ ' : '- ') + (Math.abs(coef) === 1 ? '' : fmtFrac(Math.abs(coef))) + factor);
      }
      el.querySelector('#c4dd-out').innerHTML =
        `主对角线（绿/红高亮）即为多项式系数！当前已构造到 ${colShown} 阶：$$N_${colShown}(x) = ${terms.join(' ')}$$` +
        `<div style="font-size:12.5px;color:var(--text-3);">💡 凡是重节点 $x_i = x_{i-k}$，分母为 0 不能相减，直接用性质 4.3.4：$f[\\underbrace{x_i,\\dots,x_i}_{k+1个}] = \\frac{f^{(k)}(x_i)}{k!}$ 填入！</div>`;
      if (window.JSFF_APP) window.JSFF_APP.renderMath(el);
    }

    el.querySelector('#c4dd-case').addEventListener('change', () => { colShown = 0; render(); });
    el.querySelector('#c4dd-prev').addEventListener('click', () => { if (colShown > 0) { colShown--; render(); } });
    el.querySelector('#c4dd-next').addEventListener('click', () => { colShown++; render(); });
    el.querySelector('#c4dd-all').addEventListener('click', () => { colShown = 99; render(); });
    render();
  }

  // ==================== CH5: 最小二乘几何演示 + 正交多项式图谱 ====================
  function mountCh5LSQ(el) {
    el.innerHTML = `
      <div class="demo-controls">
        <button class="btn-sm btn-primary" id="c5-tab-lsq">📐 离散最小二乘拟合（真题数据可改）</button>
        <button class="btn-sm btn-outline" id="c5-tab-orth">〰️ 常用正交多项式家族图谱</button>
        <span id="c5-extra-ctrl"></span>
      </div>
      <div class="demo-canvas-wrap"><canvas id="c5-canvas" width="760" height="300"></canvas></div>
      <div class="demo-readout" id="c5-readout"></div>
    `;

    let mode = 'lsq';
    let deg = 1;
    let family = 'legendre';
    // 真题卷一第6题原数据
    let pts = [[-2, 2.5], [-1, 2], [0, 1], [1, -1], [2, -1.5]];

    function solveLinearSystem(A, b) {
      const n = A.length;
      const M = A.map((r, i) => [...r, b[i]]);
      for (let i = 0; i < n; i++) {
        let piv = i;
        for (let r = i + 1; r < n; r++) if (Math.abs(M[r][i]) > Math.abs(M[piv][i])) piv = r;
        [M[i], M[piv]] = [M[piv], M[i]];
        for (let r = i + 1; r < n; r++) {
          const f = M[r][i] / M[i][i];
          for (let c = i; c <= n; c++) M[r][c] -= f * M[i][c];
        }
      }
      const x = Array(n).fill(0);
      for (let i = n - 1; i >= 0; i--) {
        let s = M[i][n];
        for (let c = i + 1; c < n; c++) s -= M[i][c] * x[c];
        x[i] = s / M[i][i];
      }
      return x;
    }

    function renderExtraCtrl() {
      const box = el.querySelector('#c5-extra-ctrl');
      if (mode === 'lsq') {
        box.innerHTML = `
          <label style="margin-left:8px;">拟合次数:
            <select id="c5-deg">
              <option value="1" ${deg === 1 ? 'selected' : ''}>一次直线 a₀ + a₁x</option>
              <option value="2" ${deg === 2 ? 'selected' : ''}>二次抛物线 a₀ + a₁x + a₂x²</option>
            </select>
          </label>
          <button class="btn-xs btn-ghost" id="c5-preset1">真题卷一数据</button>
          <button class="btn-xs btn-ghost" id="c5-preset3">真题卷三数据</button>
        `;
        box.querySelector('#c5-deg').addEventListener('change', e => { deg = Number(e.target.value); draw(); });
        box.querySelector('#c5-preset1').addEventListener('click', () => { pts = [[-2, 2.5], [-1, 2], [0, 1], [1, -1], [2, -1.5]]; deg = 1; renderExtraCtrl(); draw(); });
        box.querySelector('#c5-preset3').addEventListener('click', () => { pts = [[-2, 0], [-1, -1], [0, 0], [1, 3], [2, 8]]; deg = 2; renderExtraCtrl(); draw(); });
      } else {
        box.innerHTML = `
          <label style="margin-left:8px;">正交族:
            <select id="c5-fam">
              <option value="legendre" ${family === 'legendre' ? 'selected' : ''}>勒让德 Legendre P₀~P₄ ([-1,1], ω=1)</option>
              <option value="chebyshev" ${family === 'chebyshev' ? 'selected' : ''}>切比雪夫 Chebyshev T₀~T₄ ([-1,1], ω=1/√(1-x²))</option>
            </select>
          </label>
        `;
        box.querySelector('#c5-fam').addEventListener('change', e => { family = e.target.value; draw(); });
      }
    }

    function draw() {
      const canvas = el.querySelector('#c5-canvas');
      const ctx = canvas.getContext('2d');
      const C = themeColors();
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = C.bg;
      ctx.fillRect(0, 0, W, H);
      const pad = 44;

      if (mode === 'lsq') {
        const m = deg + 1;
        const A = Array.from({ length: m }, (_, r) =>
          Array.from({ length: m }, (_, c) => pts.reduce((s, p) => s + Math.pow(p[0], r + c), 0))
        );
        const b = Array.from({ length: m }, (_, r) => pts.reduce((s, p) => s + Math.pow(p[0], r) * p[1], 0));
        const coef = solveLinearSystem(A, b);
        const evalP = x => coef.reduce((s, c, i) => s + c * Math.pow(x, i), 0);

        const ys = pts.map(p => p[1]);
        const yMin = Math.min(-2.5, ...ys) - 1, yMax = Math.max(3.5, ...ys) + 1;
        const toX = x => pad + ((x + 2.6) / 5.2) * (W - 2 * pad);
        const toY = y => pad + (H - 2 * pad) - ((y - yMin) / (yMax - yMin)) * (H - 2 * pad);

        ctx.strokeStyle = C.axis;
        ctx.beginPath(); ctx.moveTo(pad, toY(0)); ctx.lineTo(W - pad, toY(0)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(toX(0), pad); ctx.lineTo(toX(0), H - pad); ctx.stroke();

        // 拟合曲线
        ctx.strokeStyle = C.blue;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i <= 160; i++) {
          const x = -2.4 + (4.8 * i) / 160;
          const px = toX(x), py = toY(evalP(x));
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // 残差线段
        let sse = 0;
        pts.forEach(([x, y]) => {
          const py = evalP(x);
          sse += (py - y) * (py - y);
          ctx.strokeStyle = C.red;
          ctx.lineWidth = 2;
          ctx.setLineDash([3, 3]);
          ctx.beginPath(); ctx.moveTo(toX(x), toY(y)); ctx.lineTo(toX(x), toY(py)); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = C.amber;
          ctx.beginPath(); ctx.arc(toX(x), toY(y), 5.5, 0, Math.PI * 2); ctx.fill();
        });

        const expr = coef.map((c, i) => `${i === 0 ? '' : (c >= 0 ? ' + ' : ' - ')}${i === 0 ? fmt(c, 3) : fmt(Math.abs(c), 3)}${i === 0 ? '' : (i === 1 ? 'x' : `x^${i}`)}`).join('');
        el.querySelector('#c5-readout').innerHTML =
          `法方程 $G^T G c = G^T y$ 解得最小二乘多项式：<strong>$p(x) = ${expr}$</strong>；残差平方和 $\\|p-f\\|_2^2 = \\sum (p(x_i)-y_i)^2 = $ <strong>${sse.toFixed(4)}</strong>（红虚线长度平方和已达最小）。`;
      } else {
        const toX = x => pad + ((x + 1.08) / 2.16) * (W - 2 * pad);
        const toY = y => pad + (H - 2 * pad) - ((y + 1.2) / 2.4) * (H - 2 * pad);
        ctx.strokeStyle = C.grid;
        [-1, 0, 1].forEach(v => {
          ctx.beginPath(); ctx.moveTo(pad, toY(v)); ctx.lineTo(W - pad, toY(v)); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(toX(v), pad); ctx.lineTo(toX(v), H - pad); ctx.stroke();
        });
        ctx.strokeStyle = C.axis;
        ctx.beginPath(); ctx.moveTo(pad, toY(0)); ctx.lineTo(W - pad, toY(0)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(toX(0), pad); ctx.lineTo(toX(0), H - pad); ctx.stroke();

        const fns = family === 'legendre'
          ? [x => 1, x => x, x => 0.5 * (3 * x * x - 1), x => 0.5 * (5 * x * x * x - 3 * x), x => (35 * Math.pow(x, 4) - 30 * x * x + 3) / 8]
          : [x => 1, x => x, x => 2 * x * x - 1, x => 4 * x * x * x - 3 * x, x => 8 * Math.pow(x, 4) - 8 * x * x + 1];
        const cols = [C.muted, C.blue, C.green, C.amber, C.red];
        fns.forEach((fn, k) => {
          ctx.strokeStyle = cols[k];
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          for (let i = 0; i <= 200; i++) {
            const x = -1 + (2 * i) / 200;
            if (i === 0) ctx.moveTo(toX(x), toY(fn(x))); else ctx.lineTo(toX(x), toY(fn(x)));
          }
          ctx.stroke();
        });
        const label = family === 'legendre' ? 'P' : 'T';
        el.querySelector('#c5-readout').innerHTML =
          `观察性质 5.1.2：$k$ 次正交多项式 $${label}_k(x)$ 在 $(-1,1)$ 内恰有 $k$ 个互异实零点！` +
          (family === 'chebyshev'
            ? ' 切比雪夫多项式 $T_k(x)=\\cos(k\\arccos x)$ 在 $[-1,1]$ 上等幅震荡于 $[-1,1]$ 之间（性质 5.1.8 & 5.1.9 极小偏差性质）。'
            : ' 勒让德多项式 $P_2(x)=\\frac{1}{2}(3x^2-1)$ 的两个零点 $\\pm\\frac{\\sqrt{3}}{3}$ 正是第 6 章两点 Gauss-Legendre 求积节点！');
      }
      if (window.JSFF_APP) window.JSFF_APP.renderMath(el.querySelector('#c5-readout'));
    }

    el.querySelector('#c5-tab-lsq').addEventListener('click', () => {
      mode = 'lsq';
      el.querySelector('#c5-tab-lsq').className = 'btn-sm btn-primary';
      el.querySelector('#c5-tab-orth').className = 'btn-sm btn-outline';
      renderExtraCtrl(); draw();
    });
    el.querySelector('#c5-tab-orth').addEventListener('click', () => {
      mode = 'orth';
      el.querySelector('#c5-tab-orth').className = 'btn-sm btn-primary';
      el.querySelector('#c5-tab-lsq').className = 'btn-sm btn-outline';
      renderExtraCtrl(); draw();
    });
    renderExtraCtrl();
    draw();
  }

  // ==================== CH6: 数值积分几何动画（梯形/Simpson/Gauss） ====================
  function mountCh6Quad(el) {
    el.innerHTML = `
      <div class="demo-controls">
        <label>求积方法:
          <select id="c6-method">
            <option value="trap">复化梯形公式 (代数精度1, O(h²))</option>
            <option value="simp" selected>复化 Simpson 公式 (代数精度3, O(h⁴))</option>
            <option value="gauss2">2点 Gauss-Legendre (代数精度3)</option>
            <option value="gauss3">3点 Gauss-Legendre (代数精度5)</option>
          </select>
        </label>
        <label>子区间数 $n$:
          <input id="c6-n" type="range" min="1" max="8" step="1" value="2" />
          <strong id="c6-n-val">2</strong>
        </label>
        <span style="font-size:12px;color:var(--text-3);">积分对象：$\\int_0^1 e^x dx = e - 1 \\approx 1.7182818$</span>
      </div>
      <div class="demo-canvas-wrap"><canvas id="c6-canvas" width="760" height="290"></canvas></div>
      <div class="demo-readout" id="c6-readout"></div>
    `;

    const f = x => Math.exp(x);
    const exact = Math.E - 1;

    function draw() {
      const method = el.querySelector('#c6-method').value;
      const n = Number(el.querySelector('#c6-n').value);
      el.querySelector('#c6-n-val').textContent = n;

      const canvas = el.querySelector('#c6-canvas');
      const ctx = canvas.getContext('2d');
      const C = themeColors();
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = C.bg;
      ctx.fillRect(0, 0, W, H);

      const pad = 48;
      const toX = x => pad + ((x + 0.05) / 1.1) * (W - 2 * pad);
      const toY = y => pad + (H - 2 * pad) - (y / 3.0) * (H - 2 * pad);

      ctx.strokeStyle = C.axis;
      ctx.beginPath(); ctx.moveTo(pad, toY(0)); ctx.lineTo(W - pad, toY(0)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(toX(0), pad); ctx.lineTo(toX(0), H - pad); ctx.stroke();

      let approx = 0;
      const nodes = [];

      if (method === 'trap') {
        const h = 1 / n;
        for (let i = 0; i < n; i++) {
          const a = i * h, b = (i + 1) * h;
          approx += 0.5 * h * (f(a) + f(b));
          nodes.push(a); if (i === n - 1) nodes.push(b);
          ctx.fillStyle = C.fillBlue;
          ctx.beginPath();
          ctx.moveTo(toX(a), toY(0)); ctx.lineTo(toX(a), toY(f(a)));
          ctx.lineTo(toX(b), toY(f(b))); ctx.lineTo(toX(b), toY(0));
          ctx.closePath(); ctx.fill();
          ctx.strokeStyle = C.blue; ctx.lineWidth = 1.6; ctx.stroke();
        }
      } else if (method === 'simp') {
        const h = 1 / n;
        for (let i = 0; i < n; i++) {
          const a = i * h, b = (i + 1) * h, m = (a + b) / 2;
          approx += (h / 6) * (f(a) + 4 * f(m) + f(b));
          nodes.push(a, m); if (i === n - 1) nodes.push(b);
          // 抛物线插值填充
          ctx.fillStyle = C.fillGreen;
          ctx.beginPath();
          ctx.moveTo(toX(a), toY(0));
          for (let s = 0; s <= 24; s++) {
            const x = a + (b - a) * (s / 24);
            const p = f(a) * ((x - m) * (x - b)) / ((a - m) * (a - b)) +
              f(m) * ((x - a) * (x - b)) / ((m - a) * (m - b)) +
              f(b) * ((x - a) * (x - m)) / ((b - a) * (b - m));
            ctx.lineTo(toX(x), toY(p));
          }
          ctx.lineTo(toX(b), toY(0));
          ctx.closePath(); ctx.fill();
          ctx.strokeStyle = C.green; ctx.lineWidth = 1.6; ctx.stroke();
        }
      } else {
        // Gauss-Legendre on [0,1] via x = (t+1)/2
        const gPts = method === 'gauss2'
          ? [[-1 / Math.sqrt(3), 1], [1 / Math.sqrt(3), 1]]
          : [[-Math.sqrt(3 / 5), 5 / 9], [0, 8 / 9], [Math.sqrt(3 / 5), 5 / 9]];
        gPts.forEach(([t, w]) => {
          const x = (t + 1) / 2;
          const wt = w / 2;
          approx += wt * f(x);
          nodes.push(x);
          ctx.fillStyle = C.fillRed;
          ctx.fillRect(toX(x - wt / 2), toY(f(x)), toX(x + wt / 2) - toX(x - wt / 2), toY(0) - toY(f(x)));
          ctx.strokeStyle = C.red;
          ctx.strokeRect(toX(x - wt / 2), toY(f(x)), toX(x + wt / 2) - toX(x - wt / 2), toY(0) - toY(f(x)));
        });
      }

      // 原函数曲线
      ctx.strokeStyle = C.text;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 150; i++) {
        const x = i / 150;
        if (i === 0) ctx.moveTo(toX(x), toY(f(x))); else ctx.lineTo(toX(x), toY(f(x)));
      }
      ctx.stroke();

      nodes.forEach(x => {
        ctx.fillStyle = C.amber;
        ctx.beginPath(); ctx.arc(toX(x), toY(f(x)), 4.5, 0, Math.PI * 2); ctx.fill();
      });

      const err = Math.abs(approx - exact);
      el.querySelector('#c6-readout').innerHTML =
        `精确值 $I = e - 1 \\approx 1.7182818$ ｜ 当前数值近似值 = <strong style="color:var(--primary)">${approx.toFixed(7)}</strong> ｜ 绝对误差 = <strong style="color:${err < 1e-4 ? 'var(--ok)' : 'var(--core)'}">${err.toExponential(2)}</strong>` +
        (method.startsWith('gauss') ? '（仅用 2–3 个黄金高斯节点即可媲美甚至碾压大量等距复化节点！）' : '');
      if (window.JSFF_APP) window.JSFF_APP.renderMath(el.querySelector('#c6-readout'));
    }

    el.querySelector('#c6-method').addEventListener('change', draw);
    el.querySelector('#c6-n').addEventListener('input', draw);
    draw();
  }

  // ==================== CH7: 蛛网图 + 松弛加速起死回生 + 牛顿切线动画 ====================
  function mountCh7Root(el) {
    el.innerHTML = `
      <div class="demo-controls">
        <label>演示场景:
          <select id="c7-mode">
            <option value="cobweb_conv" selected>简单迭代收敛（蛛网图：x = 1 + 1/x²）</option>
            <option value="cobweb_div">真题卷三第五题发散：φ(x)=0.75x³-1（|φ'|>1）</option>
            <option value="relax">✨ 对上题开启松弛加速 ψ(x)=(φ-wx)/(1-w)</option>
            <option value="newton">牛顿切线法（二阶极速收敛：x³-x²-1=0）</option>
          </select>
        </label>
        <label>展示步数 $k$:
          <input id="c7-steps" type="range" min="1" max="8" step="1" value="5" />
          <strong id="c7-steps-val">5</strong>
        </label>
      </div>
      <div class="demo-canvas-wrap"><canvas id="c7-canvas" width="760" height="310"></canvas></div>
      <div class="demo-readout" id="c7-readout"></div>
    `;

    function draw() {
      const mode = el.querySelector('#c7-mode').value;
      const steps = Number(el.querySelector('#c7-steps').value);
      el.querySelector('#c7-steps-val').textContent = steps;

      const canvas = el.querySelector('#c7-canvas');
      const ctx = canvas.getContext('2d');
      const C = themeColors();
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = C.bg;
      ctx.fillRect(0, 0, W, H);
      const pad = 44;

      if (mode === 'newton') {
        const f = x => x * x * x - x * x - 1;
        const df = x => 3 * x * x - 2 * x;
        const xMin = 1.0, xMax = 2.4, yMin = -1.5, yMax = 7.5;
        const toX = x => pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad);
        const toY = y => pad + (H - 2 * pad) - ((y - yMin) / (yMax - yMin)) * (H - 2 * pad);

        ctx.strokeStyle = C.axis;
        ctx.beginPath(); ctx.moveTo(pad, toY(0)); ctx.lineTo(W - pad, toY(0)); ctx.stroke();

        ctx.strokeStyle = C.blue; ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i <= 150; i++) {
          const x = xMin + (xMax - xMin) * (i / 150);
          if (i === 0) ctx.moveTo(toX(x), toY(f(x))); else ctx.lineTo(toX(x), toY(f(x)));
        }
        ctx.stroke();

        let xk = 2.3;
        const seq = [xk];
        for (let k = 0; k < steps; k++) {
          const yk = f(xk);
          const xn = xk - yk / df(xk);
          ctx.strokeStyle = C.muted; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.moveTo(toX(xk), toY(0)); ctx.lineTo(toX(xk), toY(yk)); ctx.stroke();
          ctx.setLineDash([]);
          ctx.strokeStyle = C.red; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(toX(xk), toY(yk)); ctx.lineTo(toX(xn), toY(0)); ctx.stroke();
          ctx.fillStyle = C.amber;
          ctx.beginPath(); ctx.arc(toX(xk), toY(yk), 4, 0, Math.PI * 2); ctx.fill();
          xk = xn;
          seq.push(xk);
        }
        el.querySelector('#c7-readout').innerHTML =
          `牛顿切线法序列（真根 $x^* \\approx 1.4655712$）：<code>${seq.map(v => v.toFixed(5)).join(' → ')}</code>（4步即达 6 位精确！）。`;
      } else {
        // 蛛网图：画 y = x 和 y = phi(x)
        let phi, x0, xMin, xMax, info;
        if (mode === 'cobweb_conv') {
          phi = x => 1 + 1 / (x * x);
          x0 = 1.15; xMin = 1.0; xMax = 1.9;
          info = `PPT经典例题：$\\varphi'(x^*)\\approx -0.635$，满足 $|\\varphi'(x^*)| \\lt 1$，蛛网螺旋向交点 $x^*\\approx 1.4656$ 收敛！`;
        } else if (mode === 'cobweb_div') {
          phi = x => 0.75 * x * x * x - 1;
          x0 = 1.56; xMin = 0.8; xMax = 2.2;
          info = `真题卷三第五题：$\\varphi'(1.5)=\\frac{9}{4}(1.5)^2=5.0625 > 1$，蛛网从交点向外剧烈逃逸发散！`;
        } else {
          // w = 5.0625 -> psi(x) = (0.75 x^3 - 1 - w x) / (1 - w)
          const w = 5.0625;
          phi = x => (0.75 * x * x * x - 1 - w * x) / (1 - w);
          x0 = 1.15; xMin = 0.8; xMax = 2.2;
          info = `取 $w = \\varphi'(1.5) = 5.0625$，构造 $\\psi(x)=\\frac{\\varphi(x)-wx}{1-w}$，曲线在根附近几乎水平（$\\psi'(x^*)\\approx 0$），<strong>发散格式瞬间起死回生并近似二阶收敛</strong>！`;
        }

        const toX = x => pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad);
        const toY = y => pad + (H - 2 * pad) - ((y - xMin) / (xMax - xMin)) * (H - 2 * pad);

        // y = x
        ctx.strokeStyle = C.muted; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(toX(xMin), toY(xMin)); ctx.lineTo(toX(xMax), toY(xMax)); ctx.stroke();
        ctx.setLineDash([]);

        // y = phi(x)
        ctx.strokeStyle = C.blue; ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i <= 180; i++) {
          const x = xMin + (xMax - xMin) * (i / 180);
          const y = phi(x);
          const py = Math.max(pad - 10, Math.min(H - pad + 10, toY(y)));
          if (i === 0) ctx.moveTo(toX(x), py); else ctx.lineTo(toX(x), py);
        }
        ctx.stroke();

        // 蛛网步进
        let xk = x0;
        const seq = [xk];
        ctx.strokeStyle = C.red; ctx.lineWidth = 1.9;
        for (let k = 0; k < steps; k++) {
          const yk = phi(xk);
          ctx.beginPath();
          ctx.moveTo(toX(xk), toY(k === 0 ? xMin : xk));
          ctx.lineTo(toX(xk), Math.max(pad, Math.min(H - pad, toY(yk))));
          ctx.lineTo(Math.max(pad, Math.min(W - pad, toX(yk))), Math.max(pad, Math.min(H - pad, toY(yk))));
          ctx.stroke();
          xk = yk;
          seq.push(xk);
          if (Math.abs(xk) > 10) break;
        }
        el.querySelector('#c7-readout').innerHTML = `${info}<br/>迭代序列：<code>${seq.map(v => fmt(v, 4)).join(' → ')}</code>`;
      }
      if (window.JSFF_APP) window.JSFF_APP.renderMath(el.querySelector('#c7-readout'));
    }

    el.querySelector('#c7-mode').addEventListener('change', draw);
    el.querySelector('#c7-steps').addEventListener('input', draw);
    draw();
  }

  // ==================== CH8: 乘幂法 & 反幂法步进可视化 ====================
  function mountCh8Power(el) {
    const cases = {
      exam1: { name: '真题卷一第9题 (3×3 乘幂法)', A: [[2, 6, 1], [3, 4, 1], [1, 1, 2]], z0: [1, 1, 1], inv: false },
      exam2: { name: '真题卷二第9题 (3×3 乘幂法)', A: [[2, 3, 1], [4, 1, 0], [2, 7, 3]], z0: [1, 1, 1], inv: false },
      neg:   { name: '总结例题 (-2024 负主特征值陷阱)', A: [[-2024, 12], [31, 2]], z0: [1, 1], inv: false },
      exam3: { name: '真题卷三第10题 (2×2 反幂法)', A: [[4, 1], [1, 3]], z0: [1, 0], inv: true }
    };

    el.innerHTML = `
      <div class="demo-controls">
        <label>选择真题矩阵:
          <select id="c8-case">
            ${Object.entries(cases).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('')}
          </select>
        </label>
        <button class="btn-sm btn-primary" id="c8-step">迭代 +1 次</button>
        <button class="btn-sm btn-outline" id="c8-reset">重置</button>
      </div>
      <div id="c8-table-wrap" style="overflow-x:auto;"></div>
      <div class="demo-readout" id="c8-out"></div>
    `;

    let history = [];

    function inv2x2(A) {
      const det = A[0][0] * A[1][1] - A[0][1] * A[1][0];
      return [[A[1][1] / det, -A[0][1] / det], [-A[1][0] / det, A[0][0] / det]];
    }

    function mulMv(M, v) {
      return M.map(row => row.reduce((s, a, j) => s + a * v[j], 0));
    }

    function signedMaxAbs(v) {
      let best = v[0];
      for (const x of v) if (Math.abs(x) > Math.abs(best)) best = x;
      return best;
    }

    function reset() {
      const c = cases[el.querySelector('#c8-case').value];
      history = [{ k: 0, y: null, m: null, z: c.z0.slice() }];
      stepOnce();
    }

    function stepOnce() {
      const c = cases[el.querySelector('#c8-case').value];
      const M = c.inv ? inv2x2(c.A) : c.A;
      const prev = history[history.length - 1];
      const y = mulMv(M, prev.z);
      const m = signedMaxAbs(y);
      const z = y.map(v => v / m);
      history.push({ k: prev.k + 1, y, m, z });
      render();
    }

    function render() {
      const c = cases[el.querySelector('#c8-case').value];
      let html = `<table class="data-table"><thead><tr><th>步数 $k$</th><th>${c.inv ? '$y_k = A^{-1} z_{k-1}$' : '$y_k = A z_{k-1}$'}</th><th>绝对值最大分量(带符号!) $m_k$</th><th>规范化向量 $z_k = y_k / m_k$</th><th>${c.inv ? '最小特征值近似 $1/m_k$' : '最大特征值近似 $\\lambda_1 \\approx m_k$'}</th></tr></thead><tbody>`;
      history.forEach(h => {
        if (h.k === 0) {
          html += `<tr><td>$0$</td><td>—</td><td>—</td><td>$(${h.z.map(fmtFrac).join(',\\;')})^T$</td><td>初值</td></tr>`;
        } else {
          html += `<tr><td><strong>${h.k}</strong></td><td>$(${h.y.map(fmtFrac).join(',\\;')})^T$</td><td><strong style="color:var(--core)">${fmtFrac(h.m)}</strong></td><td>$(${h.z.map(v => fmt(v, 4)).join(',\\;')})^T$</td><td><strong style="color:var(--primary)">${fmt(c.inv ? 1 / h.m : h.m, 5)}</strong></td></tr>`;
        }
      });
      html += `</tbody></table>`;
      el.querySelector('#c8-table-wrap').innerHTML = html;
      el.querySelector('#c8-out').innerHTML =
        `⚠️ <strong>闭卷高频陷阱提醒</strong>：课程 PPT 明确规定 $m_k = \\max(y_k)$ 取<strong>按绝对值最大的分量（必须保留正负号！）</strong>，然后 $z_k = y_k / m_k$，因此 $z_k$ 中绝对值最大的分量一定变为 $+1$。`;
      if (window.JSFF_APP) window.JSFF_APP.renderMath(el);
    }

    el.querySelector('#c8-case').addEventListener('change', reset);
    el.querySelector('#c8-step').addEventListener('click', stepOnce);
    el.querySelector('#c8-reset').addEventListener('click', reset);
    reset();
  }

  // ==================== CH9: ODE 数值解法步长对比 + 绝对稳定域画板 ====================
  function mountCh9ODE(el) {
    el.innerHTML = `
      <div class="demo-controls">
        <button class="btn-sm btn-primary" id="c9-tab-sol">📈 步长 $h$ 与精度/失稳对比（$y'=-4y,\\; y(0)=1$）</button>
        <button class="btn-sm btn-outline" id="c9-tab-stab">🧭 复平面绝对稳定域可视化</button>
        <span id="c9-ctrl-extra"></span>
      </div>
      <div class="demo-canvas-wrap"><canvas id="c9-canvas" width="760" height="310"></canvas></div>
      <div class="demo-readout" id="c9-readout"></div>
    `;

    let tab = 'sol';
    let hVal = 0.45;
    let stabMethod = 'euler';

    function renderCtrl() {
      const box = el.querySelector('#c9-ctrl-extra');
      if (tab === 'sol') {
        box.innerHTML = `
          <label style="margin-left:8px;">步长 $h$:
            <input id="c9-h" type="range" min="0.1" max="0.65" step="0.05" value="${hVal}" />
            <strong id="c9-h-val">${hVal.toFixed(2)}</strong>
            <span style="font-size:12px;color:var(--text-3);">($\\bar{h}=\\lambda h = ${(-4 * hVal).toFixed(2)}$)</span>
          </label>
        `;
        box.querySelector('#c9-h').addEventListener('input', e => {
          hVal = Number(e.target.value);
          renderCtrl();
          draw();
        });
      } else {
        box.innerHTML = `
          <label style="margin-left:8px;">选择方法:
            <select id="c9-sm">
              <option value="euler" ${stabMethod === 'euler' ? 'selected' : ''}>显式 Euler：|1+h̄|<1 (圆盘)</option>
              <option value="beuler" ${stabMethod === 'beuler' ? 'selected' : ''}>后退 Euler：|1/(1-h̄)|<1 (含左半平面，A-稳定)</option>
              <option value="trap" ${stabMethod === 'trap' ? 'selected' : ''}>梯形法：Re(h̄)<0 (整个左半平面，A-稳定)</option>
              <option value="rk4" ${stabMethod === 'rk4' ? 'selected' : ''}>四级四阶 RK4 (实轴稳定区间 (-2.785, 0))</option>
              <option value="mid" ${stabMethod === 'mid' ? 'selected' : ''}>中点法 (实轴稳定区间为空！)</option>
            </select>
          </label>
        `;
        box.querySelector('#c9-sm').addEventListener('change', e => { stabMethod = e.target.value; draw(); });
      }
      if (window.JSFF_APP) window.JSFF_APP.renderMath(box);
    }

    function draw() {
      const canvas = el.querySelector('#c9-canvas');
      const ctx = canvas.getContext('2d');
      const C = themeColors();
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = C.bg;
      ctx.fillRect(0, 0, W, H);
      const pad = 44;

      if (tab === 'sol') {
        const lam = -4;
        const xEnd = 3.0;
        const steps = Math.ceil(xEnd / hVal);
        const euler = [[0, 1]], beuler = [[0, 1]], trap = [[0, 1]], rk4 = [[0, 1]];
        const hbar = lam * hVal;
        for (let i = 0; i < steps; i++) {
          const x = (i + 1) * hVal;
          euler.push([x, euler[i][1] * (1 + hbar)]);
          beuler.push([x, beuler[i][1] / (1 - hbar)]);
          trap.push([x, trap[i][1] * (1 + hbar / 2) / (1 - hbar / 2)]);
          const g = 1 + hbar + hbar * hbar / 2 + Math.pow(hbar, 3) / 6 + Math.pow(hbar, 4) / 24;
          rk4.push([x, rk4[i][1] * g]);
        }

        const toX = x => pad + (x / xEnd) * (W - 2 * pad);
        const toY = y => pad + (H - 2 * pad) - ((y + 1.4) / 2.8) * (H - 2 * pad);

        ctx.strokeStyle = C.axis;
        ctx.beginPath(); ctx.moveTo(pad, toY(0)); ctx.lineTo(W - pad, toY(0)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(toX(0), pad); ctx.lineTo(toX(0), H - pad); ctx.stroke();

        // 精确解 y = e^{-4x}
        ctx.strokeStyle = C.text; ctx.lineWidth = 2.4; ctx.setLineDash([5, 4]);
        ctx.beginPath();
        for (let i = 0; i <= 150; i++) {
          const x = (xEnd * i) / 150;
          if (i === 0) ctx.moveTo(toX(x), toY(Math.exp(lam * x))); else ctx.lineTo(toX(x), toY(Math.exp(lam * x)));
        }
        ctx.stroke();
        ctx.setLineDash([]);

        function drawCurve(arr, col) {
          ctx.strokeStyle = col; ctx.lineWidth = 2.2;
          ctx.beginPath();
          arr.forEach(([x, y], i) => {
            const py = Math.max(pad - 8, Math.min(H - pad + 8, toY(y)));
            if (i === 0) ctx.moveTo(toX(x), py); else ctx.lineTo(toX(x), py);
          });
          ctx.stroke();
        }
        drawCurve(euler, C.red);
        drawCurve(beuler, C.purple);
        drawCurve(trap, C.green);
        drawCurve(rk4, C.blue);

        const unstable = hbar <= -2;
        el.querySelector('#c9-readout').innerHTML =
          `当前 $\\bar{h} = \\lambda h = ${hbar.toFixed(2)}$：` +
          `<span style="color:var(--core)">■ 显式Euler</span> ｜ <span style="color:var(--ref)">■ 后退Euler</span> ｜ <span style="color:var(--ok)">■ 梯形法</span> ｜ <span style="color:var(--primary)">■ 标准RK4</span> ｜ 虚线=精确解 $e^{-4x}$。<br/>` +
          (unstable
            ? '<strong style="color:var(--core)">💥 触发绝对不稳定！</strong>因为 $\\bar{h} \\le -2$ 超出显式 Euler 稳定区间 $(-2,0)$，红线剧烈震荡发散；而后退 Euler、梯形法、RK4 依然稳如泰山！'
            : '拖动步长 $h > 0.50$（即 $\\bar{h} \\lt -2$）试试，亲眼看显式 Euler 如何瞬间失稳爆炸！');
      } else {
        // 复平面稳定域着色 [-4.5, 2.5] × [-3.5, 3.5]
        const reMin = -4.5, reMax = 2.5, imMin = -3.2, imMax = 3.2;
        const step = 4;
        for (let px = pad; px < W - pad; px += step) {
          for (let py = pad; py < H - pad; py += step) {
            const re = reMin + ((px - pad) / (W - 2 * pad)) * (reMax - reMin);
            const im = imMax - ((py - pad) / (H - 2 * pad)) * (imMax - imMin);
            let ok = false;
            if (stabMethod === 'euler') {
              ok = Math.hypot(1 + re, im) < 1;
            } else if (stabMethod === 'beuler') {
              ok = Math.hypot(1 - re, -im) > 1;
            } else if (stabMethod === 'trap') {
              ok = re < 0;
            } else if (stabMethod === 'rk4') {
              // 1 + z + z^2/2 + z^3/6 + z^4/24
              const z2r = re * re - im * im, z2i = 2 * re * im;
              const z3r = z2r * re - z2i * im, z3i = z2r * im + z2i * re;
              const z4r = z3r * re - z3i * im, z4i = z3r * im + z3i * re;
              const gr = 1 + re + z2r / 2 + z3r / 6 + z4r / 24;
              const gi = im + z2i / 2 + z3i / 6 + z4i / 24;
              ok = Math.hypot(gr, gi) < 1;
            }
            if (ok) {
              ctx.fillStyle = C.fillBlue;
              ctx.fillRect(px, py, step, step);
            }
          }
        }
        const toX = r => pad + ((r - reMin) / (reMax - reMin)) * (W - 2 * pad);
        const toY = im => pad + ((imMax - im) / (imMax - imMin)) * (H - 2 * pad);
        ctx.strokeStyle = C.axis; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(pad, toY(0)); ctx.lineTo(W - pad, toY(0)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(toX(0), pad); ctx.lineTo(toX(0), H - pad); ctx.stroke();
        ctx.fillStyle = C.text; ctx.font = '12px monospace';
        [-4, -3, -2, -1, 0, 1, 2].forEach(v => ctx.fillText(String(v), toX(v) - 4, toY(0) + 15));
        ctx.fillText('Re(h̄)', W - pad - 36, toY(0) - 8);
        ctx.fillText('Im(h̄)', toX(0) + 6, pad + 12);

        const descMap = {
          euler: '显式 Euler 特征方程 $\\xi - 1 - \\bar{h} = 0$，绝对稳定域为以 $(-1,0)$ 为圆心、半径 $1$ 的圆盘，实轴稳定区间为 $(-2, 0)$。',
          beuler: '后退 Euler 特征方程 $\\xi - 1 - \\bar{h}\\xi = 0$，绝对稳定域为圆 $|\\bar{h}-1|>1$ 外部，包含整个左半复平面（A-稳定，无步长稳定性限制）。',
          trap: '梯形法特征方程 $\\xi - 1 - \\frac{\\bar{h}}{2}(\\xi+1) = 0$，绝对稳定域恰好为整个左半复平面 $\\mathrm{Re}(\\bar{h}) \\lt 0$（A-稳定）。',
          rk4: '标准四级四阶 RK4 实轴稳定区间约为 $(-2.785, 0)$，明显大于显式 Euler，但仍受步长上限约束。',
          mid: '⚠️ <strong>PPT 总结红字必考结论</strong>：中点法特征方程 $\\xi^2 - 2\\bar{h}\\xi - 1 = 0$，两根之积 $\\xi_1\\xi_2 = -1$，故<strong>对任何非零实数 $\\bar{h}$ 均不可能同时满足 $|\\xi_1| \\lt 1, |\\xi_2| \\lt 1$，即中点法对任何实数 $\\bar{h}$ 都不是绝对稳定的</strong>（图中无蓝色区域）！'
        };
        el.querySelector('#c9-readout').innerHTML = descMap[stabMethod];
      }
      if (window.JSFF_APP) window.JSFF_APP.renderMath(el.querySelector('#c9-readout'));
    }

    el.querySelector('#c9-tab-sol').addEventListener('click', () => {
      tab = 'sol';
      el.querySelector('#c9-tab-sol').className = 'btn-sm btn-primary';
      el.querySelector('#c9-tab-stab').className = 'btn-sm btn-outline';
      renderCtrl(); draw();
    });
    el.querySelector('#c9-tab-stab').addEventListener('click', () => {
      tab = 'stab';
      el.querySelector('#c9-tab-stab').className = 'btn-sm btn-primary';
      el.querySelector('#c9-tab-sol').className = 'btn-sm btn-outline';
      renderCtrl(); draw();
    });
    renderCtrl();
    draw();
  }

  const registry = {
    'demo-ch1-float': mountCh1Float,
    'demo-ch2-lu': mountCh2LU,
    'demo-ch3-iter': mountCh3Iter,
    'demo-ch4-runge': mountCh4Runge,
    'demo-ch4-dd': mountCh4DD,
    'demo-ch5-lsq': mountCh5LSQ,
    'demo-ch6-quad': mountCh6Quad,
    'demo-ch7-root': mountCh7Root,
    'demo-ch8-power': mountCh8Power,
    'demo-ch9-ode': mountCh9ODE
  };

  function mountAll(root) {
    if (!root) return;
    root.querySelectorAll('[data-demo-id]').forEach(box => {
      const id = box.dataset.demoId;
      const mount = box.querySelector(`#mount-${id}`);
      if (mount && registry[id]) {
        try {
          registry[id](mount);
          if (window.JSFF_APP && typeof window.JSFF_APP.renderMath === 'function') {
            window.JSFF_APP.renderMath(mount);
          }
        } catch (e) {
          mount.innerHTML = `<p style="color:var(--core)">演示加载失败：${e.message}</p>`;
        }
      }
    });
  }

  window.JSFF_DEMOS = { mountAll };
})();

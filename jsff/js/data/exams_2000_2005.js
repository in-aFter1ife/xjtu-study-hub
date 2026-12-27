/* ============================================================
   历年真题库 · 第 1 辑（2000–2005 年，共 6 套）
   严格按年份升序排列 · 2004/2005 含官方标准答案与评分标准
   全量考场满分详析版（零省略、全得分步骤、闭卷防丢分清单）
   ============================================================ */
(function () {
  const R = String.raw;
  window.JSFF_COURSE = window.JSFF_COURSE || {};
  window.JSFF_COURSE.exams = window.JSFF_COURSE.exams || [];

  window.JSFF_COURSE.exams.push(
    // ==================== 2000年（推定） ====================
    {
      id: 'exam-2000',
      year: 2000,
      sortKey: 2000.0,
      yearBadge: '2000',
      era: '2000-2009',
      title: '2000年（推定）《计算方法 B》真题',
      subtitle: '来源：《2001–2019真题.pdf》P1–P2 · 卷面未印日期 · 满分 100 分',
      examDate: '2000年（推定）',
      hasOfficialAns: false,
      hasLegacyTopic: false,
      part1Title: '一、填空题（共 16 分）',
      part2Title: '二～七、计算与推导题（共 84 分）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2000-f1', type: 'fill', label: '一、(1) 填空（4分）', score: 4, tags: ['Ch2 条件数', '病态方程组'],
          question: R`解线性方程组 $Ax = b$（$A$ 非奇），$A$ 的条件数 $\mathrm{Cond}(A) = \underline{\qquad}$；若 $\mathrm{Cond}(A)$ 相对地大，则称该方程组是 ______。`,
          answerDisplay: '$\\|A\\|\\cdot\\|A^{-1}\\|$，病态方程组',
          accept: ['||a||||a^-1||,病态方程组', '||a||||a^-1||,病态'],
          solution: R`
            <p><strong>【第 1 空 · 条件数定义】</strong>设矩阵 $A$ 非奇异，在给定的算子矩阵范数 $\|\cdot\|$ 下，矩阵 $A$ 的条件数定义为
            $$\mathbf{\mathrm{Cond}(A) = \|A\|\cdot\|A^{-1}\|}$$
            由于 $\|I\| = \|A\cdot A^{-1}\| \le \|A\|\cdot\|A^{-1}\|$，恒有 $\mathrm{Cond}(A) \ge 1$。</p>
            <p><strong>【第 2 空 · 病态性判定】</strong>由扰动分析定理，当右端项 $b$ 有微扰 $\Delta b$ 时，解的相对误差满足
            $$\frac{\|\Delta x\|}{\|x\|} \le \mathrm{Cond}(A)\frac{\|\Delta b\|}{\|b\|}$$
            若 $\mathrm{Cond}(A)$ 相对地大，说明系数矩阵或右端项的微小扰动会被急剧放大，导致数值解严重失真，称该线性方程组为<strong>病态方程组</strong>（否则称为良态方程组）。</p>`
        },
        {
          id: 'e2000-f2', type: 'fill', label: '一、(2) 填空（4分）', score: 4, tags: ['Ch1 数值稳定性', 'Ch2 主元'],
          question: R`说一种计算方法是不稳定的，是指 ______。解线性方程组的 Gauss 消去法之所以采用主元技术，目的是 ______。`,
          answerDisplay: '计算过程中舍入误差不断积累放大导致结果失真；避免用零或绝对值很小的数作除数（防止大数吃小数与舍入误差急剧放大）',
          accept: ['舍入误差放大,避免小主元'],
          solution: R`
            <p><strong>【第 1 空 · 数值不稳定定义】</strong>在数值计算中，如果初始数据的微小误差或计算过程中每一步产生的舍入误差在递推过程中<strong>不断积累、急剧放大</strong>，最终导致计算结果严重偏离真实解甚至完全失真，则称该计算方法是<strong>数值不稳定的</strong>。</p>
            <p><strong>【第 2 空 · Gauss 消去法主元技术目的】</strong>在第 $k$ 步消元中，消元乘子为 $l_{ik} = \dfrac{a_{ik}^{(k)}}{a_{kk}^{(k)}}$。采用列主元（或全主元）技术选取当前绝对值最大的元素作为主元 $a_{kk}^{(k)}$，可以保证 $|l_{ik}| \le 1$，从而达到两个目的：① <strong>避免主元为零导致消元中断</strong>；② <strong>避免用绝对值很小的数作除数</strong>，防止出现“大数吃小数”与舍入误差急剧放大，保证算法数值稳定。</p>`
        },
        {
          id: 'e2000-f3', type: 'fill', label: '一、(3) 填空（4分）', score: 4, tags: ['Ch4 高阶差商'],
          question: R`$f(x)=2x^2-2x+1$，$h=1/4$，$x_i=ih\;(i=0,1,2,3)$，则 $f[x_0,x_1,x_2]=\underline{\quad}$，$f[x_1,x_2,x_3]=\underline{\quad}$，$f[x_0,x_1,x_2,x_3]=\underline{\quad}$。`,
          answerDisplay: '$2,\; 2,\; 0$',
          accept: ['2,2,0'],
          solution: R`
            <p><strong>【方法一 · 差商与导数关系（考场秒杀）】</strong>由差商中值定理，对任意 $k+1$ 个互异节点有 $f[x_0,\dots,x_k] = \dfrac{f^{(k)}(\xi)}{k!}$。对 $f(x)=2x^2-2x+1$ 求导得：
            $$f'(x) = 4x-2,\qquad f''(x) \equiv 4,\qquad f'''(x) \equiv 0$$
            因此任意 3 个互异节点的 2 阶差商恒等于 $\dfrac{4}{2!} = \mathbf{2}$，任意 4 个互异节点的 3 阶差商恒等于 $\dfrac{0}{3!} = \mathbf{0}$，与节点间距 $h$ 无关！</p>
            <p><strong>【方法二 · 逐节点算术验算】</strong>节点为 $x_0=0,\; x_1=\frac{1}{4},\; x_2=\frac{1}{2},\; x_3=\frac{3}{4}$，对应函数值：
            $$f(0)=1,\quad f\!\left(\frac{1}{4}\right)=2\cdot\frac{1}{16}-\frac{1}{2}+1=\frac{5}{8},\quad f\!\left(\frac{1}{2}\right)=\frac{1}{2}-1+1=\frac{1}{2},\quad f\!\left(\frac{3}{4}\right)=\frac{9}{8}-\frac{3}{2}+1=\frac{5}{8}$$
            • 1 阶差商：$f[x_0,x_1]=\dfrac{5/8-1}{1/4}=-\dfrac{3}{2}$，$\;f[x_1,x_2]=\dfrac{1/2-5/8}{1/4}=-\dfrac{1}{2}$，$\;f[x_2,x_3]=\dfrac{5/8-1/2}{1/4}=\dfrac{1}{2}$；<br/>
            • 2 阶差商：$f[x_0,x_1,x_2]=\dfrac{-1/2-(-3/2)}{1/2-0}=\mathbf{2}$，$\;f[x_1,x_2,x_3]=\dfrac{1/2-(-1/2)}{3/4-1/4}=\mathbf{2}$；<br/>
            • 3 阶差商：$f[x_0,x_1,x_2,x_3]=\dfrac{2-2}{3/4-0}=\mathbf{0}$。</p>`
        },
        {
          id: 'e2000-f4', type: 'fill', label: '一、(4) 填空（4分）', score: 4, tags: ['Ch3 迭代收敛条件'],
          question: R`求解线性方程组 $Ax=b$ 时，一般迭代法 $x^{k+1}=Gx^k+d$ 收敛的充分必要条件是 ______，充分条件（之一）是 ______。`,
          answerDisplay: '$\\rho(G) \\lt 1$，存在某种矩阵范数使 $\\|G\\| \\lt 1$',
          accept: ['rho(g)<1,||g||<1', 'ρ(g)<1,||g||<1'],
          solution: R`
            <p><strong>【第 1 空 · 充要条件】</strong>设精确解 $x^*$ 满足 $x^* = Gx^* + d$，两式相减得误差递推式 $e^{(k)} = x^{(k)} - x^* = G^k e^{(0)}$。迭代对任意初值 $x^{(0)}$ 收敛当且仅当 $\lim_{k\to\infty} G^k = O$，由矩阵分析定理，这等价于迭代矩阵 $G$ 的谱半径满足
            $$\mathbf{\rho(G) = \max_{1\le i\le n}|\lambda_i(G)| \lt 1}$$</p>
            <p><strong>【第 2 空 · 充分条件】</strong>因为谱半径不超过任意一种算子范数（即 $\rho(G) \le \|G\|$），所以只要<strong>存在某种算子（相容）矩阵范数使得 $\mathbf{\|G\| \lt 1}$</strong>（常见如 $\|G\|_1 \lt 1$、$\|G\|_\infty \lt 1$ 或 $\|G\|_2 \lt 1$），便必有 $\rho(G) \le \|G\| \lt 1$，从而迭代法必然收敛。</p>`
        }
      ],
      shortQuestions: [
        {
          id: 'e2000-s1', type: 'short', label: '二、（15分 · Ch2 LDU分解解矩阵方程）', score: 15, tags: ['LDU分解', '矩阵方程'],
          question: R`求解下述矩阵方程，并将系数矩阵分解成 $LDU$ 形式，其中 $L$ 为单位下三角矩阵，$U$ 为单位上三角矩阵，$D$ 为对角矩阵：$$\begin{pmatrix}-1 & 2 & 3 \\ 2 & -1 & 6 \\ -3 & 2 & 11\end{pmatrix} X = \begin{pmatrix}0 & 0 \\ 9 & 3 \\ 6 & -4\end{pmatrix}$$`,
          hint: R`先做 Doolittle 分解 $A=L\tilde{U}$，再把 $\tilde{U}$ 每行对角元抽出组成 $D$ 得 $A=LDU$；对右端两列分别前代回代！`,
          solution: R`
            <p><strong>【第 1 步 · 对系数矩阵 $A$ 作 Doolittle 分解 $A = L\tilde{U}$】</strong><br/>
            设 $L = \begin{pmatrix}1 & 0 & 0 \\ l_{21} & 1 & 0 \\ l_{31} & l_{32} & 1\end{pmatrix}$，$\tilde{U} = \begin{pmatrix}\tilde{u}_{11} & \tilde{u}_{12} & \tilde{u}_{13} \\ 0 & \tilde{u}_{22} & \tilde{u}_{23} \\ 0 & 0 & \tilde{u}_{33}\end{pmatrix}$，按 Doolittle 逐行逐列递推公式（等价于 Gauss 顺序消元）计算：</p>
            <ul>
              <li><strong>第 1 行 $\tilde{U}$ 与第 1 列 $L$</strong>：
                $$\tilde{u}_{11} = a_{11} = -1,\quad \tilde{u}_{12} = a_{12} = 2,\quad \tilde{u}_{13} = a_{13} = 3$$
                $$l_{21} = \frac{a_{21}}{\tilde{u}_{11}} = \frac{2}{-1} = -2,\qquad l_{31} = \frac{a_{31}}{\tilde{u}_{11}} = \frac{-3}{-1} = 3$$
                （此时消元一步后的矩阵为 $\begin{pmatrix}-1 & 2 & 3 \\ 0 & 3 & 12 \\ 0 & -4 & 2\end{pmatrix}$。）</li>
              <li><strong>第 2 行 $\tilde{U}$ 与第 2 列 $L$</strong>：
                $$\tilde{u}_{22} = a_{22} - l_{21}\tilde{u}_{12} = -1 - (-2)(2) = 3,\qquad \tilde{u}_{23} = a_{23} - l_{21}\tilde{u}_{13} = 6 - (-2)(3) = 12$$
                $$l_{32} = \frac{a_{32} - l_{31}\tilde{u}_{12}}{\tilde{u}_{22}} = \frac{2 - 3\times 2}{3} = -\frac{4}{3}$$</li>
              <li><strong>第 3 行 $\tilde{U}$</strong>：
                $$\tilde{u}_{33} = a_{33} - l_{31}\tilde{u}_{13} - l_{32}\tilde{u}_{23} = 11 - 3\times 3 - \left(-\frac{4}{3}\right)\times 12 = 11 - 9 + 16 = 18$$</li>
            </ul>
            <p>由此得到 Doolittle 分解：$L = \begin{pmatrix}1 & 0 & 0 \\ -2 & 1 & 0 \\ 3 & -4/3 & 1\end{pmatrix}$，$\tilde{U} = \begin{pmatrix}-1 & 2 & 3 \\ 0 & 3 & 12 \\ 0 & 0 & 18\end{pmatrix}$。</p>

            <p><strong>【第 2 步 · 提取对角阵 $D$ 得 $A = LDU$】</strong><br/>
            将 $\tilde{U}$ 的对角元抽出组成对角阵 $D = \mathrm{diag}(-1,\; 3,\; 18)$，把 $\tilde{U}$ 第 $i$ 行同除以 $d_{ii}$ 得单位上三角阵 $U = D^{-1}\tilde{U}$：
            • 第 1 行除以 $-1$：$(1,\; -2,\; -3)$；<br/>
            • 第 2 行除以 $3$：$(0,\; 1,\; 4)$；<br/>
            • 第 3 行除以 $18$：$(0,\; 0,\; 1)$。<br/>
            故所求 $LDU$ 分解为：
            $$L = \begin{pmatrix}1 & 0 & 0 \\ -2 & 1 & 0 \\ 3 & -4/3 & 1\end{pmatrix},\qquad D = \begin{pmatrix}-1 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 18\end{pmatrix},\qquad U = \begin{pmatrix}1 & -2 & -3 \\ 0 & 1 & 4 \\ 0 & 0 & 1\end{pmatrix}$$</p>

            <p><strong>【第 3 步 · 前代解 $LY = B$（分两列求解）】</strong><br/>
            记 $B = (b_1,\; b_2)$，$Y = (y_1,\; y_2)$，$X = (x_1,\; x_2)$，原方程 $LDUX = B$ 等价于 $LY = B$、$DZ = Y$、$UX = Z$。<br/>
            • <strong>第 1 列</strong> $b_1 = (0,\; 9,\; 6)^T$：
              $$y_{11} = 0,\quad y_{21} = 9 - (-2)(0) = 9,\quad y_{31} = 6 - 3(0) - \left(-\frac{4}{3}\right)(9) = 6 + 12 = 18 \implies y_1 = (0,\; 9,\; 18)^T$$
            • <strong>第 2 列</strong> $b_2 = (0,\; 3,\; -4)^T$：
              $$y_{12} = 0,\quad y_{22} = 3 - (-2)(0) = 3,\quad y_{32} = -4 - 3(0) - \left(-\frac{4}{3}\right)(3) = -4 + 4 = 0 \implies y_2 = (0,\; 3,\; 0)^T$$</p>

            <p><strong>【第 4 步 · 对角缩放 $DZ = Y$ 与回代解 $UX = Z$】</strong><br/>
            • <strong>第 1 列</strong>：$z_1 = D^{-1}y_1 = \left(\dfrac{0}{-1},\; \dfrac{9}{3},\; \dfrac{18}{18}\right)^T = (0,\; 3,\; 1)^T$。回代解 $Ux_1 = z_1$：
              $$x_{31} = 1,\qquad x_{21} = 3 - 4(1) = -1,\qquad x_{11} = 0 - (-2)(-1) - (-3)(1) = 0 - 2 + 3 = 1$$
              得 $x_1 = (1,\; -1,\; 1)^T$。<br/>
            • <strong>第 2 列</strong>：$z_2 = D^{-1}y_2 = \left(\dfrac{0}{-1},\; \dfrac{3}{3},\; \dfrac{0}{18}\right)^T = (0,\; 1,\; 0)^T$。回代解 $Ux_2 = z_2$：
              $$x_{32} = 0,\qquad x_{22} = 1 - 4(0) = 1,\qquad x_{12} = 0 - (-2)(1) - (-3)(0) = 2$$
              得 $x_2 = (2,\; 1,\; 0)^T$。<br/>
            合并两列得矩阵方程的解：
            $$X = \mathbf{\begin{pmatrix}1 & 2 \\ -1 & 1 \\ 1 & 0\end{pmatrix}}$$</p>

            <p><strong>【第 5 步 · 代回原方程验算】</strong><br/>
            • $Ax_1 = (-1\cdot 1 + 2(-1) + 3\cdot 1,\;\; 2\cdot 1 - 1(-1) + 6\cdot 1,\;\; -3\cdot 1 + 2(-1) + 11\cdot 1)^T = (0,\; 9,\; 6)^T = b_1$ ✓<br/>
            • $Ax_2 = (-1\cdot 2 + 2\cdot 1 + 3\cdot 0,\;\; 2\cdot 2 - 1\cdot 1 + 6\cdot 0,\;\; -3\cdot 2 + 2\cdot 1 + 11\cdot 0)^T = (0,\; 3,\; -4)^T = b_2$ ✓</p>`,
          rubric: [
            '正确完成 Doolittle 分解，算出乘子 l21=-2, l31=3, l32=-4/3 及上三角阵 Ũ（5分）',
            '正确提取对角阵 D=diag(-1,3,18) 并给出单位上三角阵 U（3分）',
            '显式前代求得 Y 的两列 y1=(0,9,18)^T 与 y2=(0,3,0)^T（3分）',
            '显式回代求得矩阵解 X 的两列 x1=(1,-1,1)^T 与 x2=(2,1,0)^T 并代回验算（4分）',
            '【防丢分提示】题目明确要求“L 为单位下三角、U 为单位上三角”，切勿停在 Doolittle 分解忘了提出 D；解第 1 行除以 -1 时注意符号全部反转！'
          ]
        },
        {
          id: 'e2000-s2', type: 'short', label: '三、（15分 · Ch4 Hermite插值与余项）', score: 15, tags: ['Hermite插值'],
          question: R`已知 $f(x)$ 的函数值和导数值如下表，求不超过 3 次的插值多项式 $P(x)$，使之满足 $P(x_i)=f(x_i)\;(x_i=0,1,3),\; P'(3)=f'(3)$，并写出其余项公式。
          <table class="data-table" style="max-width:360px;"><thead><tr><th>$x$</th><th>$0$</th><th>$1$</th><th>$3$</th></tr></thead><tbody><tr><td>$f(x)$</td><td>$2$</td><td>$1$</td><td>$5$</td></tr><tr><td>$f'(x)$</td><td></td><td></td><td>$16$</td></tr></tbody></table>`,
          hint: R`节点取 $0, 1, 3, 3$ 列重节点差商表，记得 $f[3,3]=f'(3)=16$！`,
          solution: R`
            <p><strong>【第 1 步 · 确定重节点并逐项计算差商表】</strong><br/>
            插值条件共 4 个（$0, 1$ 为单节点，$3$ 为二重节点），取重节点序列 $z_0=0,\; z_1=1,\; z_2=3,\; z_3=3$，逐阶计算差商：</p>
            <ul>
              <li><strong>1 阶差商</strong>：
                $$f[0,1] = \frac{1-2}{1-0} = -1,\qquad f[1,3] = \frac{5-1}{3-1} = 2,\qquad f[3,3] = f'(3) = 16$$</li>
              <li><strong>2 阶差商</strong>：
                $$f[0,1,3] = \frac{f[1,3]-f[0,1]}{3-0} = \frac{2-(-1)}{3} = 1,\qquad f[1,3,3] = \frac{f[3,3]-f[1,3]}{3-1} = \frac{16-2}{2} = 7$$</li>
              <li><strong>3 阶差商</strong>：
                $$f[0,1,3,3] = \frac{f[1,3,3]-f[0,1,3]}{3-0} = \frac{7-1}{3} = 2$$</li>
            </ul>
            <table class="data-table">
              <thead><tr><th>$z_i$</th><th>0 阶差商 $f[\cdot]$</th><th>1 阶差商</th><th>2 阶差商</th><th>3 阶差商</th></tr></thead>
              <tbody>
                <tr><td>$0$</td><td><strong>$2$</strong></td><td></td><td></td><td></td></tr>
                <tr><td>$1$</td><td>$1$</td><td><strong>$-1$</strong></td><td></td><td></td></tr>
                <tr><td>$3$</td><td>$5$</td><td>$2$</td><td><strong>$1$</strong></td><td></td></tr>
                <tr><td>$3$</td><td>$5$</td><td>$16$</td><td>$7$</td><td><strong>$2$</strong></td></tr>
              </tbody>
            </table>

            <p><strong>【第 2 步 · 构造 Newton-Hermite 插值多项式并展开】</strong><br/>
            读取差商表主对角线（加粗数字）$2,\; -1,\; 1,\; 2$，写出插值多项式并逐项展开化简：
            $$\begin{aligned}
            P(x) &= f[0] + f[0,1](x-0) + f[0,1,3](x-0)(x-1) + f[0,1,3,3](x-0)(x-1)(x-3) \\
                 &= 2 - x + x(x-1) + 2x(x-1)(x-3) \\
                 &= 2 - x + (x^2 - x) + 2(x^3 - 4x^2 + 3x) \\
                 &= 2 - 2x + x^2 + 2x^3 - 8x^2 + 6x \\
                 &= \mathbf{2x^3 - 7x^2 + 4x + 2}
            \end{aligned}$$</p>

            <p><strong>【第 3 步 · 逐项验算全部 4 个插值条件】</strong><br/>
            求导得 $P'(x) = 6x^2 - 14x + 4$，代入检验：<br/>
            • $P(0) = 2 = f(0)$ ✓<br/>
            • $P(1) = 2 - 7 + 4 + 2 = 1 = f(1)$ ✓<br/>
            • $P(3) = 2(27) - 7(9) + 4(3) + 2 = 54 - 63 + 12 + 2 = 5 = f(3)$ ✓<br/>
            • $P'(3) = 6(9) - 14(3) + 4 = 54 - 42 + 4 = 16 = f'(3)$ ✓</p>

            <p><strong>【第 4 步 · 写出插值余项公式与 $\xi$ 范围】</strong><br/>
            假设 $f(x)$ 在包含 $x, 0, 1, 3$ 的区间上四阶可导，由 Hermite 插值余项定理（4 个条件对应 4 阶导数与 $4!$）：
            $$R(x) = f(x) - P(x) = \mathbf{\frac{f^{(4)}(\xi)}{4!}x(x-1)(x-3)^2}$$
            其中 $\xi \in \big(\min\{x,0\},\; \max\{x,3\}\big)$（即包含 $x, 0, 1, 3$ 的最小开区间）。</p>`,
          rubric: [
            '正确列出重节点 0,1,3,3 的完整差商表且主对角线 2,-1,1,2 无误（7分）',
            '正确写出 Newton 型表达式并化简得 P(x)=2x³-7x²+4x+2（5分）',
            '正确写出余项公式 R(x)=[f^(4)(ξ)/4!]x(x-1)(x-3)² 并注明 ξ 所在区间（3分）',
            '【防丢分提示】算 f[1,3,3] 时分母是 3-1=2（头尾节点之差），算 f[0,1,3,3] 时分母是 3-0=3；余项中二重节点 3 必须带平方 (x-3)² 且必须交代 ξ 的范围！'
          ]
        },
        {
          id: 'e2000-s3', type: 'short', label: '四、（6分 · Ch4 自然三次样条）', score: 6, tags: ['三次样条'],
          question: R`若 $S(x)$ 是三次自然样条，求 $A, B, C, D$ 的值：
          $$s(x)=\begin{cases}-2x, & x \lt -1 \\ 1+x+Ax^2+x^3, & -1\le x \lt 0 \\ 1+x+3x^2+Bx^3, & 0\le x \lt 1 \\ C+Dx, & 1\le x\end{cases}$$`,
          hint: R`在节点 $x=-1, 0, 1$ 处依次利用 $s, s', s''$ 连续！`,
          solution: R`
            <p><strong>【第 1 步 · 写出各分段区间上的一阶导与二阶导】</strong><br/>
            按三次自然样条定义，$s(x)$ 在全体实数上具有连续的一阶与二阶导数（$s \in C^2(-\infty, +\infty)$，且在端节点外为线性函数，自然满足 $s''(-1)=s''(1)=0$）。逐段求导得：
            $$s'(x)=\begin{cases}-2, & x \lt -1 \\ 1+2Ax+3x^2, & -1\le x \lt 0 \\ 1+6x+3Bx^2, & 0\le x \lt 1 \\ D, & 1\le x\end{cases},\qquad
            s''(x)=\begin{cases}0, & x \lt -1 \\ 2A+6x, & -1\le x \lt 0 \\ 6+6Bx, & 0\le x \lt 1 \\ 0, & 1\le x\end{cases}$$</p>

            <p><strong>【第 2 步 · 在内节点 $x = 0$ 处利用 $s, s', s''$ 连续求 $A$】</strong><br/>
            • 函数值：$s(0^-) = 1 = s(0^+)$（自动满足）；<br/>
            • 一阶导：$s'(0^-) = 1 = s'(0^+)$（自动满足）；<br/>
            • 二阶导：$s''(0^-) = 2A$，$s''(0^+) = 6 \implies 2A = 6 \implies \mathbf{A = 3}$。</p>

            <p><strong>【第 3 步 · 在节点 $x = -1$ 处核验连续性】</strong><br/>
            将 $A = 3$ 代入 $[-1, 0)$ 段，检验左、右极限：<br/>
            • $s(-1^-) = -2(-1) = 2$，$s(-1^+) = 1 + (-1) + 3(-1)^2 + (-1)^3 = 2$ ✓<br/>
            • $s'(-1^-) = -2$，$s'(-1^+) = 1 + 6(-1) + 3(-1)^2 = -2$ ✓<br/>
            • $s''(-1^-) = 0$，$s''(-1^+) = 6 + 6(-1) = 0$ ✓<br/>
            全部吻合，说明 $A = 3$ 无误！</p>

            <p><strong>【第 4 步 · 在节点 $x = 1$ 处利用 $s'', s', s$ 连续依次求 $B, D, C$】</strong><br/>
            • 二阶导连续：$s''(1^-) = 6 + 6B = s''(1^+) = 0 \implies 6B = -6 \implies \mathbf{B = -1}$；<br/>
            • 一阶导连续：$s'(1^-) = 1 + 6(1) + 3(-1)(1)^2 = 4 = s'(1^+) = D \implies \mathbf{D = 4}$；<br/>
            • 函数值连续：$s(1^-) = 1 + 1 + 3(1)^2 + (-1)(1)^3 = 4 = s(1^+) = C + D = C + 4 \implies \mathbf{C = 0}$。</p>

            <p>综上，所求四个常数为：$\mathbf{A = 3,\;\; B = -1,\;\; C = 0,\;\; D = 4}$。</p>`,
          rubric: [
            '由 x=0 处 s\'\' 连续（或 x=-1 处 s\'\'=0）求得 A=3 并验证 x=-1 处连续（2分）',
            '由 x=1 处 s\'\' 连续求得 B=-1（1.5分）',
            '由 x=1 处 s\' 连续求得 D=4（1.5分）',
            '由 x=1 处 s 连续求得 C=0（1分）',
            '【防丢分提示】先用高阶导（s\'\'）再回推低阶导（s\'、s）能解耦未知数、大幅减少代数出错；解完务必顺手检验多余的连续方程（如 x=-1 处三式）！'
          ]
        },
        {
          id: 'e2000-s4', type: 'short', label: '五、（15分 · Ch6 中心差分与 Richardson 外推）', score: 15, tags: ['数值微分', 'Richardson外推'],
          question: R`试导出数值导数公式 $f'(x) \approx \dfrac{1}{2h}[f(x+h)-f(x-h)]$ 及其误差公式 $E(f) = -\dfrac{h^2}{6}f'''(x)-\dfrac{h^4}{120}f^{(5)}(x)+O(h^6)$；并据此构造一个近似计算一阶导数的外推公式，使该公式的误差为 $O(h^4)$。`,
          hint: R`将 $f(x\pm h)$ 在 $x$ 处 Taylor 展开到 $O(h^7)$ 相减除 $2h$；再用步长 $h/2$ 消去 $h^2$ 项！`,
          solution: R`
            <p><strong>【第 1 步 · 将 $f(x\pm h)$ 在 $x$ 处作 Taylor 展开】</strong><br/>
            假设 $f$ 在 $x$ 的邻域内充分光滑（至少 7 阶可导），将 $f(x+h)$ 与 $f(x-h)$ 分别在点 $x$ 处展开至 $O(h^7)$：
            $$f(x+h) = f(x) + hf'(x) + \frac{h^2}{2!}f''(x) + \frac{h^3}{3!}f'''(x) + \frac{h^4}{4!}f^{(4)}(x) + \frac{h^5}{5!}f^{(5)}(x) + \frac{h^6}{6!}f^{(6)}(x) + O(h^7)$$
            $$f(x-h) = f(x) - hf'(x) + \frac{h^2}{2!}f''(x) - \frac{h^3}{3!}f'''(x) + \frac{h^4}{4!}f^{(4)}(x) - \frac{h^5}{5!}f^{(5)}(x) + \frac{h^6}{6!}f^{(6)}(x) + O(h^7)$$</p>

            <p><strong>【第 2 步 · 两式相减导出中心差分公式与误差展开】</strong><br/>
            两式相减，所有偶次幂项全部抵消，奇次幂项加倍：
            $$f(x+h) - f(x-h) = 2hf'(x) + \frac{2h^3}{3!}f'''(x) + \frac{2h^5}{5!}f^{(5)}(x) + O(h^7)$$
            两边同除以 $2h$，并记中心差商为 $D(h) = \dfrac{f(x+h)-f(x-h)}{2h}$，得：
            $$D(h) = f'(x) + \frac{h^2}{6}f'''(x) + \frac{h^4}{120}f^{(5)}(x) + O(h^6)$$
            从而得到数值导数公式 $f'(x) \approx D(h) = \dfrac{1}{2h}[f(x+h)-f(x-h)]$，其截断误差展开式为：
            $$E(f) = f'(x) - D(h) = \mathbf{-\frac{h^2}{6}f'''(x) - \frac{h^4}{120}f^{(5)}(x) + O(h^6)}$$</p>

            <p><strong>【第 3 步 · 步长减半作 Richardson 外推构造 $O(h^4)$ 公式】</strong><br/>
            将上式中的步长 $h$ 替换为 $\dfrac{h}{2}$，写出半步长中心差商的误差展开：
            $$f'(x) - D\!\left(\frac{h}{2}\right) = -\frac{(h/2)^2}{6}f'''(x) - \frac{(h/2)^4}{120}f^{(5)}(x) + O(h^6) = -\frac{h^2}{24}f'''(x) - \frac{h^4}{1920}f^{(5)}(x) + O(h^6)$$
            为消去 $O(h^2)$ 主误差项，将半步长式乘以 $4$ 再减去原步长式：
            $$4\left[f'(x) - D\!\left(\frac{h}{2}\right)\right] - \big[f'(x) - D(h)\big] = \left(-\frac{4}{1920} + \frac{1}{120}\right)h^4 f^{(5)}(x) + O(h^6)$$
            化简右边系数：$-\dfrac{1}{480} + \dfrac{4}{480} = \dfrac{3}{480} = \dfrac{1}{160}$。两边同除以 $3$，得：
            $$f'(x) - \frac{4D(h/2) - D(h)}{3} = \frac{h^4}{480}f^{(5)}(x) + O(h^6)$$
            记外推公式为 $\bar{D}(h) = \dfrac{4D(h/2) - D(h)}{3}$，将 $D(h/2) = \dfrac{f(x+h/2)-f(x-h/2)}{h}$ 与 $D(h) = \dfrac{f(x+h)-f(x-h)}{2h}$ 代入展开：
            $$\mathbf{\bar{D}(h) = \frac{4D(h/2) - D(h)}{3} = \frac{8\big[f(x+h/2)-f(x-h/2)\big] - \big[f(x+h)-f(x-h)\big]}{6h}}$$</p>

            <p><strong>【第 4 步 · 验证外推公式的误差阶】</strong><br/>
            由上步精确推导可见，外推公式的截断误差为
            $$\bar{E}(f) = f'(x) - \bar{D}(h) = \mathbf{\frac{h^4}{480}f^{(5)}(x) + O(h^6) = O(h^4)}$$
            确实将二阶精度提高到了四阶精度 $O(h^4)$。</p>`,
          rubric: [
            '正确将 f(x+h) 与 f(x-h) 作 Taylor 展开至 O(h⁷)（4分）',
            '两式相减除以 2h，准确导出中心差分公式与 E(f)=-(h²/6)f\'\'\'-(h⁴/120)f^(5)+O(h⁶)（4分）',
            '正确以 h/2 代 h 并构造线性组合 D̄(h)=[4D(h/2)-D(h)]/3 及显式函数值表达式（4分）',
            '严格算出外推误差主项 (h⁴/480)f^(5)(x)+O(h⁶) 证明为 O(h⁴)（3分）',
            '【防丢分提示】Taylor 展开必须写到 O(h⁷) 才能在除以 2h 后严格得到 O(h⁶)；外推系数为 (4D(h/2)-D(h))/3，注意展开时 D(h/2) 分母是 2(h/2)=h，化简后总分母为 6h！'
          ]
        },
        {
          id: 'e2000-s5', type: 'short', label: '六、（15分 · Ch7 确定含根区间与全局收敛迭代）', score: 15, tags: ['压缩映像', '收敛证明'],
          question: R`对方程 $3x^2 - e^x = 0$，确定一个包含解的区间 $[a, b]$ 及迭代函数 $\phi$，使迭代 $x_{k+1}=\phi(x_k)$ 对任意 $x_0\in[a,b]$ 均收敛，并证明其收敛性。<br/><em>（参考数据：$e=2.7182,\; e^{1/2}=1.6487,\; e^{3/2}=4.4817,\; e^2=7.3891,\; e^{-1}=0.3679,\; e^{-1/2}=0.6065,\; e^{-3/2}=0.2231,\; e^{-2}=0.1353$）</em>`,
          hint: R`方程在 $(-1,0)$、$(0.5,1)$、$(3.5,4)$ 有三个实根！选最清爽的负根区间 $[-1, 0]$ 或正根区间 $[0.5, 1]$，构造 $\phi(x)=\pm\sqrt{e^x/3}$ 验证压缩映像定理！`,
          solution: R`
            <p><strong>【第 1 步 · 确定含根区间 $[a, b]$】</strong><br/>
            令 $f(x) = 3x^2 - e^x$，它显然在 $\mathbb{R}$ 上连续。利用题给参考数据计算端点函数值：
            $$f(0.5) = 3\times(0.5)^2 - e^{1/2} = 0.75 - 1.6487 = -0.8987 \lt 0$$
            $$f(1) = 3\times 1^2 - e = 3 - 2.7182 = 0.2818 > 0$$
            因 $f(0.5)\cdot f(1) \lt 0$，由连续函数零点存在定理，方程在区间 $\mathbf{[0.5,\; 1]}$ 内必存在实根（实际值 $x^*\approx 0.9100$）。</p>

            <p><strong>【第 2 步 · 构造等价迭代函数 $\phi(x)$】</strong><br/>
            在 $[0.5, 1]$ 上 $x > 0$，将原方程等价变形为：
            $$3x^2 = e^x \iff x^2 = \frac{e^x}{3} \iff x = \sqrt{\frac{e^x}{3}} = \frac{e^{x/2}}{\sqrt{3}}$$
            据此取迭代函数 $\mathbf{\phi(x) = \sqrt{\dfrac{e^x}{3}} = \dfrac{e^{x/2}}{\sqrt{3}}}$，构造简单迭代格式：
            $$x_{k+1} = \phi(x_k) = \frac{e^{x_k/2}}{\sqrt{3}},\qquad k = 0, 1, 2, \dots$$</p>

            <p><strong>【第 3 步 · 证明自映射性 $\phi([0.5, 1]) \subset [0.5, 1]$】</strong><br/>
            求导得 $\phi'(x) = \dfrac{e^{x/2}}{2\sqrt{3}}$。显然对任意 $x \in [0.5, 1]$ 均有 $\phi'(x) > 0$，故 $\phi(x)$ 在 $[0.5, 1]$ 上严格单调递增，其最小值和最大值分别在左、右端点取得：<br/>
            • 左端点（利用 $e^{1/2} = 1.6487$）：
            $$\phi(0.5) = \sqrt{\frac{e^{1/2}}{3}} = \sqrt{\frac{1.6487}{3}} \approx \sqrt{0.5496} \approx 0.7413 > 0.5$$
            • 右端点（利用 $e = 2.7182$）：
            $$\phi(1) = \sqrt{\frac{e}{3}} = \sqrt{\frac{2.7182}{3}} \approx \sqrt{0.9061} \approx 0.9519 \lt 1$$
            因此对任意 $x \in [0.5, 1]$，恒有 $0.5 \lt \phi(0.5) \le \phi(x) \le \phi(1) \lt 1$，即 $\phi([0.5, 1]) \subset [0.5, 1]$。</p>

            <p><strong>【第 4 步 · 证明压缩性 $|\phi'(x)| \le L \lt 1$ 并给出结论】</strong><br/>
            因为 $\phi'(x) = \dfrac{e^{x/2}}{2\sqrt{3}}$ 在 $[0.5, 1]$ 上亦严格单调递增且恒正，故其最大值为：
            $$\max_{x\in[0.5, 1]} |\phi'(x)| = \phi'(1) = \frac{e^{1/2}}{2\sqrt{3}} \approx \frac{1.6487}{2\times 1.7321} \approx 0.4759 \lt 1$$
            取压缩常数 $L = \dfrac{e^{1/2}}{2\sqrt{3}} \approx 0.476 \lt 1$。由压缩映像定理（Banach 不动点定理 / TH 7.1.1），方程在 $[0.5, 1]$ 内存在唯一根 $x^*$，且对任意初值 $x_0 \in [0.5, 1]$，迭代序列 $x_{k+1} = \sqrt{e^{x_k}/3}$ 均收敛于 $x^*$。</p>

            <p><em>（注：若选取负根区间 $[-1, 0]$，因 $f(-1)=3-e^{-1}=2.6321>0$、$f(0)=-1 \lt 0$，构造 $\phi(x)=-\sqrt{e^x/3}$ 单调递减，满足 $\phi(-1)=-\sqrt{e^{-1}/3}\approx -0.350 \in [-1,0]$、$\phi(0)=-1/\sqrt{3}\approx -0.577 \in [-1,0]$，且 $\max_{[-1,0]}|\phi'(x)| = \frac{1}{2\sqrt{3}} \approx 0.289 \lt 1$，同样严密满分！）</em></p>`,
          rubric: [
            '利用参考数据算出区间两端函数值异号，严格确定含根区间（3分）',
            '构造与原方程在该区间等价的迭代函数 φ(x)（3分）',
            '求出导数 φ\'(x) 判断单调性，严格验证端点值证明自映射性 φ([a,b])⊂[a,b]（5分）',
            '严格给出区间上 max|φ\'(x)| ≤ L < 1 的上界，援引压缩映像定理得出全局收敛结论（4分）',
            '【防丢分提示】证明“对任意 x0∈[a,b] 均收敛”必须同时验证“自映射性”与“压缩性”两条！只写 |φ\'(x)|<1 而漏证自映射性必被扣 3–4 分！'
          ]
        },
        {
          id: 'e2000-s6', type: 'short', label: '七、（18分 · Ch9 2阶AB推导与预估-校正-修正-校正）', score: 18, tags: ['Adams-Bashforth', '预估校正'],
          question: R`(1) 对于常微分方程初值问题 $y'=f(t,y),\; y(t_0)=y_0$，试导出二阶 Adams-Bashforth 公式 $y_{i+1}=y_i+\dfrac{h}{2}(3f_i-f_{i-1})$ 及其局部截断误差 $E(t,h)=\dfrac{5}{12}h^3y'''(\xi_i)$；<br/>(2) 将上述公式与 Adams-Moulton 二阶公式 $y_{i+1}=y_i+\dfrac{h}{2}(f_i+f_{i+1})$（局部截断误差 $-\dfrac{1}{12}h^3y'''(\bar{\xi}_i)$）合成一组“预估-校正-修正-校正”公式。`,
          hint: R`(1) 对 $f(t,y(t))$ 在 $t_{i-1}, t_i$ 做一次插值在 $[t_i, t_{i+1}]$ 积分（或 Taylor 待定系数）；(2) 两误差之差为 $\frac{6}{12}h^3 y'''$，比例分别为 $\frac{5}{6}$ 与 $-\frac{1}{6}$！`,
          solution: R`
            <p><strong>【第 1 步 · 积分方程与被积函数的线性插值逼近】</strong><br/>
            将微分方程 $y'(t) = f(t, y(t))$ 两边在区间 $[t_i, t_{i+1}]$（$t_{i+1}=t_i+h$）上积分，得等价积分恒等式：
            $$y(t_{i+1}) - y(t_i) = \int_{t_i}^{t_{i+1}} f(t, y(t))\,dt$$
            用过节点 $(t_{i-1}, f_{i-1})$ 与 $(t_i, f_i)$ 的一次 Lagrange 插值多项式 $P_1(t)$ 逼近 $f(t, y(t))$，其插值余项为：
            $$f(t, y(t)) = \frac{t - t_{i-1}}{t_i - t_{i-1}} f_i + \frac{t - t_i}{t_{i-1} - t_i} f_{i-1} + \frac{f''(\eta_t)}{2!}(t - t_i)(t - t_{i-1})$$
            其中 $f''(\eta_t) = \dfrac{d^2}{dt^2}f(t, y(t))\big|_{t=\eta_t} = y'''(\eta_t)$，$\eta_t \in (t_{i-1}, t_{i+1})$。</p>

            <p><strong>【第 2 步 · 换元积分导出 2 阶 AB 公式与局部截断误差】</strong><br/>
            作积分换元 $t = t_i + sh$，则 $dt = h\,ds$，$t - t_i = sh$，$t - t_{i-1} = (s+1)h$，积分限 $t \in [t_i, t_{i+1}]$ 对应 $s \in [0, 1]$。于是：
            $$P_1(t_i + sh) = (s+1)f_i - s f_{i-1}$$
            对 $P_1(t)$ 逐项积分得数值公式部分：
            $$\int_{t_i}^{t_{i+1}} P_1(t)\,dt = h\int_0^1 \big[(s+1)f_i - sf_{i-1}\big]\,ds = h\left[\left(\frac{s^2}{2}+s\right)f_i - \frac{s^2}{2}f_{i-1}\right]_0^1 = h\left(\frac{3}{2}f_i - \frac{1}{2}f_{i-1}\right) = \frac{h}{2}(3f_i - f_{i-1})$$
            即得二阶显式 Adams-Bashforth 公式：$\mathbf{y_{i+1} = y_i + \dfrac{h}{2}(3f_i - f_{i-1})}$。<br/>
            再计算局部截断误差：
            $$E(t,h) = \int_{t_i}^{t_{i+1}} \frac{y'''(\eta_t)}{2}(t-t_i)(t-t_{i-1})\,dt = \frac{h^3}{2}\int_0^1 y'''(\eta_s)\,s(s+1)\,ds$$
            因为当 $s \in [0, 1]$ 时，权函数 $s(s+1) \ge 0$ 恒不变号，由积分第一中值定理，存在 $\xi_i \in (t_{i-1}, t_{i+1})$ 使得：
            $$E(t,h) = \frac{h^3}{2}y'''(\xi_i)\int_0^1 (s^2 + s)\,ds = \frac{h^3}{2}y'''(\xi_i)\left[\frac{s^3}{3}+\frac{s^2}{2}\right]_0^1 = \frac{h^3}{2}y'''(\xi_i)\cdot\frac{5}{6} = \mathbf{\frac{5}{12}h^3 y'''(\xi_i)}$$</p>

            <p><strong>【第 3 步 · 推导预估误差与校正误差的比例修正系数】</strong><br/>
            设由 2 阶 AB 算出的预估值为 $p_{i+1}$，由 2 阶 AM（梯形公式）算出的校正值为 $c_{i+1}$。假设 $y'''(t)$ 在局部区间内变化缓慢，记 $y'''(\xi_i) \approx y'''(\bar{\xi}_i) \approx y'''$，则两者的局部截断误差近似满足：
            $$\begin{cases}
            y(t_{i+1}) - p_{i+1} \approx \dfrac{5}{12}h^3 y''' & \text{(1)} \\[6pt]
            y(t_{i+1}) - c_{i+1} \approx -\dfrac{1}{12}h^3 y''' & \text{(2)}
            \end{cases}$$
            用 (1) 式减去 (2) 式消去精确解 $y(t_{i+1})$：
            $$c_{i+1} - p_{i+1} \approx \left[\frac{5}{12} - \left(-\frac{1}{12}\right)\right]h^3 y''' = \frac{6}{12}h^3 y''' = \frac{1}{2}h^3 y''' \implies h^3 y''' \approx 2(c_{i+1} - p_{i+1})$$
            将 $h^3 y''' \approx 2(c_{i+1}-p_{i+1})$ 代回 (1)、(2) 式，得两项主误差的渐近估计：
            • 预估误差：$y(t_{i+1}) - p_{i+1} \approx \dfrac{5}{12}\cdot 2(c_{i+1} - p_{i+1}) = \mathbf{\dfrac{5}{6}(c_{i+1} - p_{i+1})}$（预估阶段尚未得到 $c_{i+1}$，用上一步差值 $c_i - p_i$ 替代以修正预估值）；<br/>
            • 校正误差：$y(t_{i+1}) - c_{i+1} \approx -\dfrac{1}{12}\cdot 2(c_{i+1} - p_{i+1}) = \mathbf{-\dfrac{1}{6}(c_{i+1} - p_{i+1})}$。</p>

            <p><strong>【第 4 步 · 写出完整的四步“预估-修正-校正-改进”公式】</strong><br/>
            $$\begin{cases}
            \text{预估 (P)：} & p_{i+1} = y_i + \dfrac{h}{2}(3f_i - f_{i-1}) \\[6pt]
            \text{修正 (M)：} & m_{i+1} = p_{i+1} + \dfrac{5}{6}(c_i - p_i) \\[6pt]
            \text{校正 (C)：} & c_{i+1} = y_i + \dfrac{h}{2}\big[f_i + f(t_{i+1}, m_{i+1})\big] \\[6pt]
            \text{改进 (I)：} & y_{i+1} = c_{i+1} - \dfrac{1}{6}(c_{i+1} - p_{i+1})
            \end{cases}$$</p>`,
          rubric: [
            '(1) 写出积分方程及线性插值多项式与余项，完成换元积分导出 2 阶 AB 公式（5分）',
            '(1) 指出 s(s+1)≥0 不变号，用积分中值定理严格推出 E=(5/12)h³y\'\'\'(ξ_i)（4分）',
            '(2) 由两误差方程相减严格推导出预估修正系数 +5/6 与校正改进系数 -1/6（5分）',
            '(2) 完整、下标准确地写出四步预估-修正-校正-改进公式（4分）',
            '【防丢分提示】第 2 步修正项 m_{i+1} 用的是上一步的 (c_i - p_i)，第 4 步改进项 y_{i+1} 用的是本步的 (c_{i+1} - p_{i+1})，切忌下标写混或正负号写反（注意 m 加 5/6、y 减 1/6）！'
          ]
        }
      ]
    },

    // ==================== 2001年12月20日 ====================
    {
      id: 'exam-2001',
      year: 2001,
      sortKey: 2001.12,
      yearBadge: '2001',
      era: '2000-2009',
      title: '2001年12月20日《计算方法 B》真题',
      subtitle: '来源：《2001–2019真题.pdf》P3–P4 · 满分 100 分（填空 54 分 + 解答 46 分）',
      examDate: '2001年12月20日',
      hasOfficialAns: false,
      hasLegacyTopic: true,
      part1Title: '第一部分：填空题（共 9 题，54 分）',
      part2Title: '第二部分：解答题（共 4 题，46 分）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2001-f1', type: 'fill', label: '填空 1（4分）', score: 4, tags: ['Ch1 相对舍入误差'],
          question: R`将实数 $x$ 按四舍五入转换到浮点数系 $F(\beta,t,L,U)$ 中的浮点数 $fl(x)$ 所产生的相对误差 $\delta(x)=\left|\dfrac{x-fl(x)}{x}\right|$ 满足 $\delta(x) \le \underline{\qquad}$。`,
          answerDisplay: '$\\frac{1}{2}\\beta^{1-t}$',
          accept: ['1/2*beta^(1-t)', '0.5*beta^(1-t)'],
          solution: R`
            <p>设非零实数 $x$ 的规格化 $\beta$ 进制表示为 $x = \pm (0.d_1d_2\cdots d_t d_{t+1}\cdots)_\beta \times \beta^e$（其中 $1 \le d_1 \le \beta-1$，$L \le e \le U$）。<br/>
            • 按四舍五入规则保留 $t$ 位尾数，绝对舍入误差满足 $|x - fl(x)| \le \dfrac{1}{2}\beta^{-t}\cdot \beta^e = \dfrac{1}{2}\beta^{e-t}$；<br/>
            • 由于规格化首位 $d_1 \ge 1$，有 $|x| \ge \beta^{-1}\cdot \beta^e = \beta^{e-1}$。<br/>
            两式相除即得相对舍入误差限（机器精度 $\varepsilon_{\text{mach}}$）：
            $$\delta(x) = \left|\frac{x - fl(x)}{x}\right| \le \frac{\frac{1}{2}\beta^{e-t}}{\beta^{e-1}} = \mathbf{\frac{1}{2}\beta^{1-t}}$$
            （注：若按截断/砍尾原则，则为 $\beta^{1-t}$。）</p>`
        },
        {
          id: 'e2001-f2', type: 'fill', label: '填空 2（8分）', score: 8, tags: ['Ch1 浮点数系'],
          question: R`浮点数系 $F(10,4,-2,2)$ 中共有 ______ 个数（包括 $0$），其中最大的数是 ______，最小的数是 ______；实数 $4/3$ 和 $3/2$ 转换到该数系中分别是 ______ 和 ______。`,
          answerDisplay: '$90001$，$0.9999\\times 10^2$（$99.99$），$-0.9999\\times 10^2$（最小正数 $0.1000\\times 10^{-2}$），$0.1333\\times 10^1$，$0.1500\\times 10^1$',
          accept: ['90001,99.99,-99.99,0.1333e1,0.1500e1'],
          solution: R`
            <p>由题知浮点数系参数：基数 $\beta = 10$，尾数位数 $t = 4$，阶码下界 $L = -2$，阶码上界 $U = 2$。</p>
            <ul>
              <li><strong>第 1 空（总数）</strong>：正负号 $2$ 种，首位 $d_1 \in \{1,\dots,9\}$ 有 $\beta-1=9$ 种，其余 3 位尾数各有 $\beta=10$ 种（共 $10^3$ 种），阶码 $e \in \{-2,-1,0,1,2\}$ 共 $U-L+1=5$ 种，再加上 $0$：
                $$N = 2(\beta-1)\beta^{t-1}(U-L+1) + 1 = 2\times 9\times 10^3\times 5 + 1 = \mathbf{90001}$$</li>
              <li><strong>第 2 空（最大数）</strong>：尾数全取 $\beta-1=9$、阶码取最大 $U=2$：
                $$x_{\max} = (1 - \beta^{-t})\beta^U = \mathbf{0.9999\times 10^2} = 99.99$$</li>
              <li><strong>第 3 空（最小数）</strong>：含负数时最小数为最大数的相反数 $\mathbf{-0.9999\times 10^2} = -99.99$（注：若部分教材语境专指“最小正规格化数”，则为 $\beta^{L-1} = 0.1000\times 10^{-2} = 0.001$，考场可括号附注以防歧义）。</li>
              <li><strong>第 4 空（$fl(4/3)$）</strong>：$\dfrac{4}{3} = 1.33333\dots = 0.133333\dots\times 10^1$，看第 5 位尾数 $3 \lt 5$ 舍去，得 $\mathbf{0.1333\times 10^1}$。</li>
              <li><strong>第 5 空（$fl(3/2)$）</strong>：$\dfrac{3}{2} = 1.5 = 0.1500\times 10^1$（精确表示，末尾补齐至 4 位尾数），得 $\mathbf{0.1500\times 10^1}$。</li>
            </ul>`
        },
        {
          id: 'e2001-f3', type: 'fill', label: '填空 3（8分）', score: 8, tags: ['Ch2 范数', '条件数'],
          question: R`矩阵 $A=\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&-1/2&1&0\\0&1/3&0&1\end{pmatrix}$，则 $A^{-1}=\underline{\qquad}$，$\|A\|_1=\underline{\quad}$，$\|A\|_\infty=\underline{\quad}$，$\mathrm{Cond}_\infty(A)=\underline{\quad}$。`,
          answerDisplay: '$A^{-1}=\\begin{pmatrix}1&0&0&0\\\\0&1&0&0\\\\0&1/2&1&0\\\\0&-1/3&0&1\\end{pmatrix}$，$\\frac{11}{6}$，$\\frac{3}{2}$，$\\frac{9}{4}$',
          accept: ['11/6,3/2,9/4'],
          solution: R`
            <ul>
              <li><strong>第 1 空（求逆 $A^{-1}$）</strong>：$A$ 是第 2 列的高斯初等下三角变换阵，可写成 $A = I - l e_2^T$，其中 $l = (0, 0, \frac{1}{2}, -\frac{1}{3})^T$。因 $e_2^T l = 0$，直接验证 $(I - l e_2^T)(I + l e_2^T) = I - l(e_2^T l)e_2^T = I$，故求逆只需将非对角元全部变号：
                $$\mathbf{A^{-1} = \begin{pmatrix}1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 1/2 & 1 & 0 \\ 0 & -1/3 & 0 & 1\end{pmatrix}}$$</li>
              <li><strong>第 2 空（列和范数 $\|A\|_1$）</strong>：逐列计算元素绝对值之和：<br/>
                • 第 1 列：$|1|+0+0+0 = 1$；<br/>
                • 第 2 列：$0+|1|+|-1/2|+|1/3| = 1 + \dfrac{3}{6} + \dfrac{2}{6} = \dfrac{11}{6}$；<br/>
                • 第 3 列：$1$；第 4 列：$1$。<br/>
                故 $\|A\|_1 = \max\left\{1,\; \dfrac{11}{6},\; 1,\; 1\right\} = \mathbf{\dfrac{11}{6}}$。</li>
              <li><strong>第 3 空（行和范数 $\|A\|_\infty$）</strong>：逐行计算元素绝对值之和：<br/>
                • 第 1 行：$1$；第 2 行：$1$；第 3 行：$|-1/2| + |1| = \dfrac{3}{2}$；第 4 行：$|1/3| + |1| = \dfrac{4}{3}$。<br/>
                故 $\|A\|_\infty = \max\left\{1,\; 1,\; \dfrac{3}{2},\; \dfrac{4}{3}\right\} = \mathbf{\dfrac{3}{2}}$。</li>
              <li><strong>第 4 空（条件数 $\mathrm{Cond}_\infty(A)$）</strong>：$A^{-1}$ 与 $A$ 对应位置元素绝对值完全相同，故逐行和仍为 $1,\; 1,\; \dfrac{3}{2},\; \dfrac{4}{3}$，得 $\|A^{-1}\|_\infty = \dfrac{3}{2}$。从而
                $$\mathrm{Cond}_\infty(A) = \|A\|_\infty \cdot \|A^{-1}\|_\infty = \frac{3}{2}\times\frac{3}{2} = \mathbf{\frac{9}{4}}$$</li>
            </ul>`
        },
        {
          id: 'e2001-f4', type: 'fill', label: '填空 4（4分）', score: 4, tags: ['Ch4 差商'],
          question: R`已知 $f(0)=3,\; f(1)=-2,\; f(2)=1$，则 $f[0,1]=\underline{\quad}$，$f[0,1,2]=\underline{\quad}$。`,
          answerDisplay: '$-5$，$4$',
          accept: ['-5,4'],
          solution: R`
            <p>按差商递推定义逐阶计算：<br/>
            • <strong>1 阶差商</strong>：
            $$f[0,1] = \frac{f(1) - f(0)}{1 - 0} = \frac{-2 - 3}{1} = \mathbf{-5},\qquad f[1,2] = \frac{f(2) - f(1)}{2 - 1} = \frac{1 - (-2)}{1} = 3$$
            • <strong>2 阶差商</strong>：
            $$f[0,1,2] = \frac{f[1,2] - f[0,1]}{2 - 0} = \frac{3 - (-5)}{2} = \frac{8}{2} = \mathbf{4}$$</p>`
        },
        {
          id: 'e2001-f5', type: 'fill', label: '填空 5（6分）', score: 6, tags: ['Ch4 自然样条', '原卷印刷疑点'],
          question: R`已知 $S(x)$ 为自然样条：$S(x)=\begin{cases}1, & x\le -1\\ x^2-x^3, & -1\le x \lt 0\\ 2+Ax+Bx^2+x^3, & 0\le x \lt 1\\ 1+6x, & 1\le x\end{cases}$，求系数 $A=\underline{\quad}$，$B=\underline{\quad}$。`,
          answerDisplay: '按 $x=0$ 处 $S\',S\'\'$ 连续得 $A=0,\\; B=1$；若按 $x=1$ 处 $S\',S\'\'$ 连续得 $A=9,\\; B=-3$（原卷常数项存在排版错印）',
          accept: ['0,1', '9,-3'],
          solution: R`
            <p>写出各段一、二阶导数：
            $$S'(x)=\begin{cases}0, & x\le -1\\ 2x-3x^2, & -1\le x \lt 0\\ A+2Bx+3x^2, & 0\le x \lt 1\\ 6, & 1\le x\end{cases},\qquad
            S''(x)=\begin{cases}0, & x\le -1\\ 2-6x, & -1\le x \lt 0\\ 2B+6x, & 0\le x \lt 1\\ 0, & 1\le x\end{cases}$$
            <strong>⚠️ 原卷排版错印分析</strong>：检查函数值连续性发现 $S(0^-)=0 \neq 2=S(0^+)$ 且 $S(-1^-)=1 \neq 2=S(-1^+)$，说明原试卷印刷有常数项错漏，导致在 $x=0$ 与 $x=1$ 处列出的方程相矛盾：<br/>
            • <strong>按内节点 $x=0$ 处 $S', S''$ 连续求解</strong>：$S'(0^-)=0 = S'(0^+)=A \implies \mathbf{A=0}$；$S''(0^-)=2 = S''(0^+)=2B \implies \mathbf{B=1}$。<br/>
            • <strong>按节点 $x=1$ 处 $S'', S'$ 连续求解</strong>：$S''(1^-)=2B+6 = S''(1^+)=0 \implies \mathbf{B=-3}$；$S'(1^-)=A+2(-3)+3 = S'(1^+)=6 \implies \mathbf{A=9}$（此时 $S(1^-)=2+9-3+1=9 \neq 7=S(1^+)$）。<br/>
            复习核心：牢记自然三次样条在每个内节点必须同时满足 $S, S', S''$ 连续（且端点二阶导为 0）。</p>`
        },
        {
          id: 'e2001-f6', type: 'fill', label: '填空 6（8分）', score: 8, tags: ['Ch5 最小二乘'],
          question: R`给定数据点 $(0,1),\; (1,2),\; (2,2)$，求最小二乘近似函数 $p(x)=ax+b$ 问题的法方程是 ______。`,
          answerDisplay: '$\\begin{pmatrix}5 & 3 \\\\ 3 & 3\\end{pmatrix}\\begin{pmatrix}a\\\\b\\end{pmatrix}=\\begin{pmatrix}6\\\\5\\end{pmatrix}$',
          accept: ['5a+3b=6,3a+3b=5'],
          solution: R`
            <p>设误差平方和 $I(a,b) = \sum_{i=1}^3 (ax_i + b - y_i)^2$，由极值必要条件 $\dfrac{\partial I}{\partial a}=0,\; \dfrac{\partial I}{\partial b}=0$ 得一次拟合的法方程组：
            $$\begin{pmatrix}\sum_{i=1}^3 x_i^2 & \sum_{i=1}^3 x_i \\ \sum_{i=1}^3 x_i & 3\end{pmatrix}\begin{pmatrix}a \\ b\end{pmatrix} = \begin{pmatrix}\sum_{i=1}^3 x_i y_i \\ \sum_{i=1}^3 y_i\end{pmatrix}$$
            逐项求和（数据点 $(0,1),\; (1,2),\; (2,2)$）：<br/>
            • $n = 3$；<br/>
            • $\sum x_i = 0 + 1 + 2 = 3$；<br/>
            • $\sum x_i^2 = 0^2 + 1^2 + 2^2 = 0 + 1 + 4 = 5$；<br/>
            • $\sum y_i = 1 + 2 + 2 = 5$；<br/>
            • $\sum x_i y_i = 0\times 1 + 1\times 2 + 2\times 2 = 0 + 2 + 4 = 6$。<br/>
            代入即得法方程：
            $$\mathbf{\begin{pmatrix}5 & 3 \\ 3 & 3\end{pmatrix}\begin{pmatrix}a \\ b\end{pmatrix} = \begin{pmatrix}6 \\ 5\end{pmatrix}}\quad\text{（即 }\begin{cases}5a+3b=6\\ 3a+3b=5\end{cases}\text{，解得 }a=\frac{1}{2},\; b=\frac{7}{6}\text{）}$$</p>`
        },
        {
          id: 'e2001-f7', type: 'fill', label: '填空 7（4分）', score: 4, tags: ['Ch6 Romberg外推'],
          question: R`求某函数积分，用复化梯形公式得到 $T_2=0.708333,\; T_4=0.697204$，则用复化 Simpson 公式得到的值 $S_2=\underline{\qquad}$。`,
          answerDisplay: '$0.693494$',
          accept: ['0.693494', '0.6934943'],
          solution: R`
            <p>由复化梯形公式误差展开 $T_n = I + c_1 h^2 + O(h^4)$ 与 $T_{2n} = I + c_1 (h/2)^2 + O(h^4)$，消去 $h^2$ 项即得 Romberg 外推递推关系（等价于复化 Simpson 公式）：
            $$S_n = \frac{4T_{2n} - T_n}{3}$$
            取 $n = 2$ 代入数值逐项计算：
            $$4T_4 = 4 \times 0.697204 = 2.788816$$
            $$4T_4 - T_2 = 2.788816 - 0.708333 = 2.080483$$
            $$S_2 = \frac{2.080483}{3} = 0.69349433\dots \approx \mathbf{0.693494}$$</p>`
        },
        {
          id: 'e2001-f8', type: 'fill', label: '填空 8（4分）', score: 4, tags: ['旧大纲拓展', '0.618法'],
          question: R`<em>【旧大纲拓展】</em>已知单峰函数 $f(x)$ 在 $[0,1]$ 有极小点，用 0.618 法算得 $f(0.382)=-1.4095,\; f(0.618)=-1.6192$，则极小点在区间 ______ 中。`,
          answerDisplay: '$[0.382,\\; 1]$',
          accept: ['[0.382,1]'],
          solution: R`
            <p>黄金分割（0.618）法在当前搜索区间 $[a, b] = [0, 1]$ 内选取两个对称试探点：
            $$x_1 = a + 0.382(b-a) = 0.382,\qquad x_2 = a + 0.618(b-a) = 0.618$$
            比较两处函数值：$f(0.382) = -1.4095 > -1.6192 = f(0.618)$。因为求单峰函数的<strong>极小点</strong>，由单峰性质可知极小点不可能落在 $[0, 0.382)$ 内，故删去左子区间 $[0, 0.382]$，保留新搜索区间 $\mathbf{[0.382,\; 1]}$。（注：一维优化搜索为旧大纲内容，当前课程已不作重点要求。）</p>`
        },
        {
          id: 'e2001-f9', type: 'fill', label: '填空 9（8分）', score: 8, tags: ['Ch4 Hermite余项'],
          question: R`$f(x)$ 在 $[a,b]$ 有三阶连续导数，$x_0,x_1\in[a,b]$，插值多项式 $p(x)=-\dfrac{(x-x_1)(x-2x_0+x_1)}{(x_0-x_1)^2}f(x_0)+\dfrac{(x-x_0)(x-x_1)}{x_0-x_1}f'(x_0)+\dfrac{(x-x_0)^2}{(x_0-x_1)^2}f(x_1)$，其余项 $R(x)=f(x)-p(x)=\underline{\qquad}$。`,
          answerDisplay: '$\\frac{f\'\'\'(\\xi)}{3!}(x-x_0)^2(x-x_1)$',
          accept: ['f\'\'\'(xi)/6*(x-x0)^2(x-x1)'],
          solution: R`
            <p>逐项验证多项式 $p(x)$（次数不超过 2）满足的插值条件：<br/>
            • 代入 $x = x_0$：$p(x_0) = -\dfrac{(x_0-x_1)(x_1-x_0)}{(x_0-x_1)^2}f(x_0) + 0 + 0 = f(x_0)$；<br/>
            • 代入 $x = x_1$：$p(x_1) = 0 + 0 + \dfrac{(x_1-x_0)^2}{(x_0-x_1)^2}f(x_1) = f(x_1)$；<br/>
            • 求导并代入 $x = x_0$：<br/>
              第 1 项导数在 $x_0$ 处为 $-\dfrac{(x_0-2x_0+x_1)+(x_0-x_1)}{(x_0-x_1)^2}f(x_0) = 0$；<br/>
              第 2 项导数在 $x_0$ 处为 $\dfrac{(x_0-x_1)+(x_0-x_0)}{x_0-x_1}f'(x_0) = f'(x_0)$；<br/>
              第 3 项导数在 $x_0$ 处为 $\dfrac{2(x_0-x_0)}{(x_0-x_1)^2}f(x_1) = 0$，故 $p'(x_0) = f'(x_0)$。<br/>
            由此确定 $p(x)$ 是以 $x_0$ 为二重节点、$x_1$ 为单节点（共 3 个插值条件）的 Hermite 插值多项式，故余项为：
            $$\mathbf{R(x) = \frac{f'''(\xi)}{3!}(x-x_0)^2(x-x_1) = \frac{f'''(\xi)}{6}(x-x_0)^2(x-x_1)}$$
            其中 $\xi$ 在包含 $x, x_0, x_1$ 的最小开区间内。</p>`
        }
      ],
      shortQuestions: [
        {
          id: 'e2001-s1', type: 'short', label: '10、（12分 · Ch7 迭代收敛判别与松弛加速）', score: 12, tags: ['松弛加速法'],
          question: R`方程 $f(x)=6-3x+4\cos x=0$ 在 $\frac{\pi}{2}$ 邻近有解，若用迭代 $x_{k+1}=\varphi(x_k)$，其中 $\varphi(x)=2+\frac{4}{3}\cos x$：<br/>(i) 取初值 $x_0=\frac{\pi}{2}$，迭代是否收敛？<br/>(ii) 无论是否收敛，在此基础上进行改善，构造新迭代使其从 $x_0=\frac{\pi}{2}$ 出发较快收敛。`,
          hint: R`算 $\varphi'(\frac{\pi}{2})=-\frac{4}{3}\sin\frac{\pi}{2}=-\frac{4}{3}$，绝对值大于 1 发散！取松弛因子 $w=\varphi'(\frac{\pi}{2})=-\frac{4}{3}$ 构造 $\psi(x)$！`,
          solution: R`
            <p><strong>【第 1 步 · 定位精确根所在区间】</strong><br/>
            显然 $x = \varphi(x) = 2 + \dfrac{4}{3}\cos x \iff 3x = 6 + 4\cos x \iff f(x)=0$。检验端点符号：
            $$f\!\left(\frac{\pi}{2}\right) = 6 - \frac{3\pi}{2} + 0 \approx 6 - 4.7124 = 1.2876 > 0,\qquad f(2) = 6 - 6 + 4\cos 2 \approx -1.6646 \lt 0$$
            故方程在 $\left(\dfrac{\pi}{2},\; 2\right)$ 内有实根（精确值 $x^* \approx 1.787$）。</p>

            <p><strong>【第 2 步 · 解答 (i)：判断原迭代的收敛性】</strong><br/>
            对迭代函数 $\varphi(x) = 2 + \dfrac{4}{3}\cos x$ 求导：
            $$\varphi'(x) = -\frac{4}{3}\sin x$$
            在初值 $x_0 = \dfrac{\pi}{2}$ 处，$|\varphi'(\frac{\pi}{2})| = \left|-\dfrac{4}{3}\sin\dfrac{\pi}{2}\right| = \dfrac{4}{3} > 1$。进一步考察含根区间 $\left[\dfrac{\pi}{2},\; 2\right]$：因 $\sin x$ 在该区间单调递减，最小值为 $\sin 2 \approx 0.9093$，故对任意 $x \in \left[\dfrac{\pi}{2},\; 2\right]$ 均有
            $$|\varphi'(x)| = \frac{4}{3}\sin x \ge \frac{4}{3}\times 0.9093 \approx 1.212 > 1$$
            特别地 $|\varphi'(x^*)| > 1$。由不动点局部发散定理（迭代在 $x^*$ 邻域内按公比大于 1 排斥远离，试算 $x_0\approx 1.571,\; x_1=2,\; x_2\approx 1.445,\; x_3\approx 2.167$ 发散振荡），原迭代<strong>不收敛（发散）</strong>！</p>

            <p><strong>【第 3 步 · 解答 (ii)：用松弛加速法构造新迭代函数 $\psi(x)$】</strong><br/>
            引入松弛参数 $\lambda$，构造等价迭代函数 $\psi(x) = \dfrac{\varphi(x) - \lambda x}{1 - \lambda}$（易验证 $\psi(x) = x \iff \varphi(x) = x$），其导数为 $\psi'(x) = \dfrac{\varphi'(x) - \lambda}{1 - \lambda}$。<br/>
            为使迭代在 $x_0 = \dfrac{\pi}{2}$ 邻近迅速收敛（令 $\psi'(x_0) = 0$），取 $\lambda = \varphi'\!\left(\dfrac{\pi}{2}\right) = -\dfrac{4}{3}$，代入并化简：
            $$\psi(x) = \frac{\varphi(x) - \lambda x}{1 - \lambda} = \frac{2 + \dfrac{4}{3}\cos x - \left(-\dfrac{4}{3}\right)x}{1 - \left(-\dfrac{4}{3}\right)} = \frac{2 + \dfrac{4}{3}x + \dfrac{4}{3}\cos x}{\dfrac{7}{3}} = \mathbf{\frac{6 + 4x + 4\cos x}{7}}$$
            即新迭代格式为 $x_{k+1} = \dfrac{6 + 4x_k + 4\cos x_k}{7}$。</p>

            <p><strong>【第 4 步 · 严格验证新迭代的快速收敛性】</strong><br/>
            对 $\psi(x)$ 求导：
            $$\psi'(x) = \frac{4 - 4\sin x}{7} = \frac{4}{7}(1 - \sin x)$$
            在区间 $\left[\dfrac{\pi}{2},\; 2\right]$ 上检验压缩映像条件：<br/>
            • <strong>自映射性</strong>：因 $\psi'(x) \ge 0$，$\psi(x)$ 在 $\left[\dfrac{\pi}{2},\; 2\right]$ 上单调不减，且
            $$\psi\!\left(\frac{\pi}{2}\right) = \frac{6 + 2\pi}{7} \approx 1.755 \in \left[\frac{\pi}{2},\; 2\right],\qquad \psi(2) = \frac{14 + 4\cos 2}{7} \approx 1.762 \in \left[\frac{\pi}{2},\; 2\right]$$
            故 $\psi\!\left(\left[\dfrac{\pi}{2},\; 2\right]\right) \subset \left[\dfrac{\pi}{2},\; 2\right]$。<br/>
            • <strong>强压缩性</strong>：$\psi'\!\left(\dfrac{\pi}{2}\right) = 0$，且在 $\left[\dfrac{\pi}{2},\; 2\right]$ 上
            $$\max_{x\in[\pi/2, 2]} |\psi'(x)| = \frac{4(1 - \sin 2)}{7} \approx \frac{4\times 0.0907}{7} \approx 0.052 \ll 1$$
            由压缩映像定理，新迭代从 $x_0 = \dfrac{\pi}{2}$ 出发必然收敛于 $x^*$，且因 $|\psi'(x^*)| \approx 0.015$ 极小，每迭代一步误差至少缩小至原来的 $1/60$，收敛极快！</p>`,
          rubric: [
            '(i) 求出 φ\'(x)=-(4/3)sin x，算出 |φ\'(π/2)|=4/3>1（及含根区间上 |φ\'(x)|>1）判定发散（4分）',
            '(ii) 写出松弛公式 ψ(x)=[φ(x)-λx]/(1-λ) 并合理选定 λ=φ\'(π/2)=-4/3（3分）',
            '(ii) 正确化简得 ψ(x)=(6+4x+4cos x)/7（2分）',
            '(ii) 求出 ψ\'(x)=(4-4sin x)/7，验证 ψ\'(π/2)=0 及在含根区间上的自映射与 |ψ\'(x)|≪1 快速收敛性（3分）',
            '【防丢分提示】松弛公式分母是 1-λ 不是 1+λ；把 λ=-4/3 代入时注意分子分母双负变正（分子 +4x/3、分母 7/3），最后务必算 ψ\'(x) 验证 |ψ\'|≪1！'
          ]
        },
        {
          id: 'e2001-s2', type: 'short', label: '11、（10分 · Ch4 Lagrange基函数展开恒等式证明）', score: 10, tags: ['Lagrange', 'Newton插值'],
          question: R`证明：当 $x_i\neq x_j\;(\forall i\neq j,\; i,j=0,1,\dots,n)$，有
          $$\frac{(x-x_1)(x-x_2)\cdots(x-x_n)}{(x_0-x_1)(x_0-x_2)\cdots(x_0-x_n)} = 1 + \frac{x-x_0}{x_0-x_1} + \frac{(x-x_0)(x-x_1)}{(x_0-x_1)(x_0-x_2)} + \cdots + \frac{(x-x_0)(x-x_1)\cdots(x-x_{n-1})}{(x_0-x_1)(x_0-x_2)\cdots(x_0-x_n)}$$`,
          hint: R`左边正是 $l_0(x)$！它是一个 $n$ 次多项式，满足 $l_0(x_0)=1$ 且 $l_0(x_k)=0\;(k\ge 1)$，求它的 Newton 差商展开即可（或数学归纳法）！`,
          solution: R`
            <p><strong>【证法一 · 数学归纳法（最直接、零悬念）】</strong><br/>
            <strong>第 1 步（基础情形 $n = 1$）</strong>：当 $n = 1$ 时，
            $$\text{右边} = 1 + \frac{x - x_0}{x_0 - x_1} = \frac{(x_0 - x_1) + (x - x_0)}{x_0 - x_1} = \frac{x - x_1}{x_0 - x_1} = \text{左边}$$
            命题对 $n = 1$ 成立。</p>
            <p><strong>第 2 步（归纳假设）</strong>：假设命题对 $n - 1$（$n \ge 2$）成立，即
            $$1 + \frac{x-x_0}{x_0-x_1} + \cdots + \frac{(x-x_0)(x-x_1)\cdots(x-x_{n-2})}{(x_0-x_1)(x_0-x_2)\cdots(x_0-x_{n-1})} = \frac{(x-x_1)(x-x_2)\cdots(x-x_{n-1})}{(x_0-x_1)(x_0-x_2)\cdots(x_0-x_{n-1})}$$</p>
            <p><strong>第 3 步（归纳递推至 $n$）</strong>：将右边拆为前 $n$ 项与最后一项之和，代入归纳假设并提取公因式：
            $$\begin{aligned}
            \text{右边} &= \frac{(x-x_1)\cdots(x-x_{n-1})}{(x_0-x_1)\cdots(x_0-x_{n-1})} + \frac{(x-x_0)(x-x_1)\cdots(x-x_{n-1})}{(x_0-x_1)\cdots(x_0-x_{n-1})(x_0-x_n)} \\
            &= \frac{(x-x_1)\cdots(x-x_{n-1})}{(x_0-x_1)\cdots(x_0-x_{n-1})}\left(1 + \frac{x - x_0}{x_0 - x_n}\right) \\
            &= \frac{(x-x_1)\cdots(x-x_{n-1})}{(x_0-x_1)\cdots(x_0-x_{n-1})} \cdot \frac{(x_0 - x_n) + (x - x_0)}{x_0 - x_n} \\
            &= \frac{(x-x_1)(x-x_2)\cdots(x-x_n)}{(x_0-x_1)(x_0-x_2)\cdots(x_0-x_n)} = \text{左边}
            \end{aligned}$$
            由数学归纳法原理，恒等式对一切正整数 $n$ 成立。$\blacksquare$</p>

            <p><strong>【证法二 · Newton 插值唯一性法（体现计算方法思想）】</strong><br/>
            记左边为 $n$ 次多项式 $P(x) = l_0(x) = \dfrac{(x-x_1)\cdots(x-x_n)}{(x_0-x_1)\cdots(x_0-x_n)}$，显然满足 $P(x_0)=1$ 及 $P(x_1)=P(x_2)=\cdots=P(x_n)=0$。<br/>
            计算 $P(x)$ 在节点 $x_0, x_1, \dots, x_n$ 上的各阶差商：<br/>
            • 因为 $P(x_1)=\cdots=P(x_n)=0$，所有仅含节点 $x_1,\dots,x_n$ 的任意阶差商均为 $0$，即 $P[x_1,\dots,x_k] = 0\;(k \ge 1)$；<br/>
            • 由此递推：$P[x_0] = 1$；对 $k = 1, 2, \dots, n$，
            $$P[x_0, x_1, \dots, x_k] = \frac{P[x_1,\dots,x_k] - P[x_0,\dots,x_{k-1}]}{x_k - x_0} = \frac{0 - P[x_0,\dots,x_{k-1}]}{-(x_0 - x_k)} = \frac{P[x_0,\dots,x_{k-1}]}{x_0 - x_k}$$
            逐次递推立得 $P[x_0, x_1, \dots, x_k] = \dfrac{1}{(x_0-x_1)(x_0-x_2)\cdots(x_0-x_k)}$。<br/>
            因为 $P(x)$ 本身是 $n$ 次多项式，由插值多项式唯一性，其 $n$ 次 Newton 插值多项式恒等于自身：
            $$P(x) \equiv P[x_0] + \sum_{k=1}^n P[x_0,\dots,x_k]\prod_{j=0}^{k-1}(x-x_j) = 1 + \sum_{k=1}^n \frac{(x-x_0)\cdots(x-x_{k-1})}{(x_0-x_1)\cdots(x_0-x_k)}$$
            证毕。$\blacksquare$</p>`,
          rubric: [
            '证法一：完整验证 n=1 基础情形（2分）、清晰写出 n-1 归纳假设（2分）、正确提取公因式化简 1+(x-x0)/(x0-xn)=(x-xn)/(x0-xn) 完成递推（6分）',
            '证法二（等价满分）：识别左边为 l0(x)（2分）、严密推出各阶差商 P[x0,...,xk]=1/∏(x0-xj)（5分）、由插值唯一性写出 Newton 展开证毕（3分）',
            '【防丢分提示】无论采用哪一种证法，切忌直接“显然成立”跳过通分或差商递推的关键一步！'
          ]
        },
        {
          id: 'e2001-s3', type: 'short', label: '12、（12分 · Ch3 对称正定阵的 Jacobi 与 GS 收敛性）', score: 12, tags: ['对称正定', 'Jacobi', 'Gauss-Seidel'],
          question: R`试问求解下述线性方程组的 Jacobi 迭代、Gauss-Seidel 迭代是否收敛，为什么？对任一收敛迭代，取初始向量 $x^{(0)}=(1,0,1)^T$，计算 $x^{(1)}$：
          $$\begin{cases}3x_1+2x_2+x_3=1 \\ 2x_1+2x_2+x_3=0 \\ x_1+x_2+x_3=1\end{cases}$$`,
          hint: R`矩阵 $A$ 对称且各顺序主子式 $3, 2, 1 > 0$（正定！）$\implies$ GS 必收敛；检查 $2D-A$ 的三阶行列式 $=-7 \lt 0 \implies$ Jacobi 不收敛！`,
          solution: R`
            <p><strong>【第 1 步 · 写出系数矩阵与 Jacobi / Gauss-Seidel 分量迭代式】</strong><br/>
            方程组的系数矩阵与右端向量为 $A = \begin{pmatrix}3 & 2 & 1 \\ 2 & 2 & 1 \\ 1 & 1 & 1\end{pmatrix}$，$b = \begin{pmatrix}1 \\ 0 \\ 1\end{pmatrix}$，对角阵 $D = \mathrm{diag}(3,\; 2,\; 1)$。<br/>
            • <strong>Jacobi 迭代分量式</strong>：
            $$\begin{cases}
            x_1^{(k+1)} = \dfrac{1}{3}\big(1 - 2x_2^{(k)} - x_3^{(k)}\big) \\[4pt]
            x_2^{(k+1)} = \dfrac{1}{2}\big(0 - 2x_1^{(k)} - x_3^{(k)}\big) \\[4pt]
            x_3^{(k+1)} = 1 - x_1^{(k)} - x_2^{(k)}
            \end{cases}$$
            • <strong>Gauss-Seidel 迭代分量式</strong>：
            $$\begin{cases}
            x_1^{(k+1)} = \dfrac{1}{3}\big(1 - 2x_2^{(k)} - x_3^{(k)}\big) \\[4pt]
            x_2^{(k+1)} = \dfrac{1}{2}\big(0 - 2x_1^{(k+1)} - x_3^{(k)}\big) \\[4pt]
            x_3^{(k+1)} = 1 - x_1^{(k+1)} - x_2^{(k+1)}
            \end{cases}$$</p>

            <p><strong>【第 2 步 · 证明 $A$ 对称正定，判定 Gauss-Seidel 收敛】</strong><br/>
            显然 $A^T = A$，故 $A$ 为对称矩阵。逐阶计算 $A$ 的各阶顺序主子式：
            $$\Delta_1 = 3 > 0$$
            $$\Delta_2 = \begin{vmatrix}3 & 2 \\ 2 & 2\end{vmatrix} = 3\times 2 - 2\times 2 = 2 > 0$$
            $$\Delta_3 = \begin{vmatrix}3 & 2 & 1 \\ 2 & 2 & 1 \\ 1 & 1 & 1\end{vmatrix} = 3(2\times 1 - 1\times 1) - 2(2\times 1 - 1\times 1) + 1(2\times 1 - 2\times 1) = 3 - 2 + 0 = 1 > 0$$
            因为 $A$ 对称且全部顺序主子式均严格大于 $0$，所以 $A$ 是<strong>对称正定矩阵</strong>。<br/>
            由定理（推论 3.3.4 / Ostrowski-Reich 定理）：当系数矩阵 $A$ 对称正定时，<strong>Gauss-Seidel 迭代法对任意初值必收敛</strong>。</p>

            <p><strong>【第 3 步 · 检验 $2D - A$ 的正定性，判定 Jacobi 不收敛】</strong><br/>
            由定理（推论 3.3.3）：当 $A$ 对称正定时，Jacobi 迭代法收敛的充分必要条件是矩阵 $2D - A$ 正定。<br/>
            构造 $2D - A$：
            $$2D - A = \begin{pmatrix}6 & 0 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 2\end{pmatrix} - \begin{pmatrix}3 & 2 & 1 \\ 2 & 2 & 1 \\ 1 & 1 & 1\end{pmatrix} = \begin{pmatrix}3 & -2 & -1 \\ -2 & 2 & -1 \\ -1 & -1 & 1\end{pmatrix}$$
            按第 1 行展开计算三阶行列式 $\det(2D - A)$：
            $$\begin{aligned}
            \det(2D - A) &= 3\begin{vmatrix}2 & -1 \\ -1 & 1\end{vmatrix} - (-2)\begin{vmatrix}-2 & -1 \\ -1 & 1\end{vmatrix} + (-1)\begin{vmatrix}-2 & 2 \\ -1 & -1\end{vmatrix} \\
            &= 3(2 - 1) + 2(-2 - 1) - 1(2 + 2) \\
            &= 3 - 6 - 4 = -7 \lt 0
            \end{aligned}$$
            因为 $\det(2D - A) = -7 \lt 0$，矩阵 $2D - A$ 不正定，故 <strong>Jacobi 迭代法不收敛（发散）</strong>。</p>

            <p><strong>【第 4 步 · 用收敛的 Gauss-Seidel 迭代计算 $x^{(1)}$】</strong><br/>
            取初值 $x^{(0)} = (1,\; 0,\; 1)^T$，逐分量代入 Gauss-Seidel 迭代式（注意实时代入最新分量）：<br/>
            • $x_1^{(1)} = \dfrac{1}{3}\big(1 - 2x_2^{(0)} - x_3^{(0)}\big) = \dfrac{1}{3}(1 - 2\times 0 - 1) = \mathbf{0}$；<br/>
            • $x_2^{(1)} = \dfrac{1}{2}\big(0 - 2x_1^{(1)} - x_3^{(0)}\big) = \dfrac{1}{2}(0 - 2\times 0 - 1) = \mathbf{-\dfrac{1}{2}}$；<br/>
            • $x_3^{(1)} = 1 - x_1^{(1)} - x_2^{(1)} = 1 - 0 - \left(-\dfrac{1}{2}\right) = \mathbf{\dfrac{3}{2}}$。<br/>
            因此一步 Gauss-Seidel 迭代结果为：$\mathbf{x^{(1)} = \left(0,\;\; -\dfrac{1}{2},\;\; \dfrac{3}{2}\right)^T}$。</p>`,
          rubric: [
            '写出 Jacobi 与 Gauss-Seidel 迭代分量式，证明 A 对称且算出 Δ1=3, Δ2=2, Δ3=1 全正，得出 GS 收敛（4分）',
            '正确构造 2D-A 并展开行列式算得 det(2D-A)=-7<0，援引充要条件判定 Jacobi 不收敛（4分）',
            '用 GS 迭代逐分量代入初值 x^(0)=(1,0,1)^T 准确求得 x^(1)=(0, -1/2, 3/2)^T（4分）',
            '【防丢分提示】千万不要错判“不严格对角占优就一定发散”！严格对角占优只是充分条件，本题必须用对称正定判据与 2D-A 正定充要条件；算 GS 时第 3 个分量要用刚算出的 x_1^(1) 和 x_2^(1)！'
          ]
        },
        {
          id: 'e2001-s4', type: 'short', label: '13、（原标11 · 12分 · Ch9 待定系数多步法）', score: 12, tags: ['ODE待定系数法', '局部截断误差'],
          question: R`试导出解常微分方程初值问题的一个算法：$y_{n+1} = Ay_n + By_{n-1} + Cf_{n-2} + Df_n$（注：原式未显式提出步长 $h$，故 $C, D$ 含 $h$），试求系数 $A, B, C, D$ 及公式的局部截断误差，使公式具有尽可能高的精度，这是几阶方法？`,
          hint: R`设 $C=ch,\; D=dh$，取 $x_n=0$，代入 $y(x)=1, x, x^2, x^3$ 解 4 元一次方程组，再代 $y=x^4$ 除 $4!$！`,
          solution: R`
            <p><strong>【第 1 步 · 定义误差泛函并建立阶条件方程组】</strong><br/>
            令 $C = ch,\; D = dh$，利用平移不变性取 $x_n = 0$（则 $x_{n+1}=h,\; x_{n-1}=-h,\; x_{n-2}=-2h$），定义局部截断误差泛函：
            $$R[y] = y(h) - A y(0) - B y(-h) - ch\,y'(-2h) - dh\,y'(0)$$
            有 4 个待定系数 $A, B, c, d$，要求公式对 $y(x) = 1,\; x,\; x^2,\; x^3$ 均精确成立（等价于在 $x_n$ 处 Taylor 展开使 $h^0, h^1, h^2, h^3$ 项系数全为 $0$）：</p>
            <ul>
              <li>代入 $y(x) = 1$（$y' \equiv 0$）：$1 - A - B = 0 \quad \text{(1)}$</li>
              <li>代入 $y(x) = x$（$y' \equiv 1$）：$h - 0 - B(-h) - ch(1) - dh(1) = 0 \implies 1 + B - c - d = 0 \quad \text{(2)}$</li>
              <li>代入 $y(x) = x^2$（$y' = 2x$）：$h^2 - 0 - B(-h)^2 - ch\cdot 2(-2h) - dh\cdot 0 = 0 \implies 1 - B + 4c = 0 \quad \text{(3)}$</li>
              <li>代入 $y(x) = x^3$（$y' = 3x^2$）：$h^3 - 0 - B(-h)^3 - ch\cdot 3(-2h)^2 - dh\cdot 0 = 0 \implies 1 + B - 12c = 0 \quad \text{(4)}$</li>
            </ul>

            <p><strong>【第 2 步 · 逐一求解系数 $A, B, C, D$】</strong><br/>
            • 将方程 (3) 与 (4) 相加消去 $B$：
            $$(1 - B + 4c) + (1 + B - 12c) = 0 \implies 2 - 8c = 0 \implies c = \frac{1}{4}$$
            • 代回方程 (3) 求 $B$：$B = 1 + 4c = 1 + 4\times\dfrac{1}{4} = 2$；<br/>
            • 代回方程 (1) 求 $A$：$A = 1 - B = 1 - 2 = -1$；<br/>
            • 代回方程 (2) 求 $d$：$d = 1 + B - c = 1 + 2 - \dfrac{1}{4} = \dfrac{11}{4}$。<br/>
            因此所求系数为 $\mathbf{A = -1,\;\; B = 2,\;\; C = \dfrac{1}{4}h,\;\; D = \dfrac{11}{4}h}$，多步法公式为：
            $$y_{n+1} = -y_n + 2y_{n-1} + \frac{h}{4}(f_{n-2} + 11f_n)$$</p>

            <p><strong>【第 3 步 · 检验 $y = x^4$ 确定方法阶数与局部截断误差】</strong><br/>
            将 $y(x) = x^4$（$y'(x) = 4x^3$）代入误差泛函 $R[y]$：
            $$\begin{aligned}
            R[x^4] &= h^4 - (-1)\cdot 0 - 2(-h)^4 - \frac{1}{4}h\cdot 4(-2h)^3 - \frac{11}{4}h\cdot 0 \\
            &= h^4 - 2h^4 - h(-8h^3) = (1 - 2 + 8)h^4 = 7h^4 \neq 0
            \end{aligned}$$
            因为对 $1, x, x^2, x^3$ 精确成立而对 $x^4$ 不成立，故其局部截断误差主项为：
            $$E = \frac{R[x^4]}{4!}y^{(4)}(x_n) + O(h^5) = \mathbf{\frac{7}{24}h^4 y^{(4)}(x_n) + O(h^5)}$$
            （亦可写为 $\dfrac{7}{24}h^4 y^{(4)}(\xi)$）。因局部截断误差为 $O(h^4) = O(h^{3+1})$，故该方法为 <strong>3 阶方法</strong>。</p>`,
          rubric: [
            '正确列出对应 y=1, x, x², x³ 的 4 个阶条件线性方程（4分）',
            '准确解得 A=-1, B=2, C=h/4, D=11h/4 并写出完整多步法公式（4分）',
            '代入 y=x⁴ 正确算出 R[x⁴]=7h⁴，除以 4! 得局部截断误差 (7/24)h⁴y^(4) 并判定为 3 阶方法（4分）',
            '【防丢分提示】注意原式 C, D 未提出步长 h，最终答案 C, D 必须带因子 h；此外局部截断误差是 O(h^{p+1}) 对应 p 阶方法，O(h⁴) 是 3 阶而非 4 阶！'
          ]
        }
      ]
    },

    // ==================== 2002年12月28日 ====================
    {
      id: 'exam-2002',
      year: 2002,
      sortKey: 2002.12,
      yearBadge: '2002',
      era: '2000-2009',
      title: '2002年12月28日《计算方法 B》真题',
      subtitle: '来源：《2001–2019真题.pdf》P5–P7 · 满分 100 分（填空 42 分 + 解答 58 分）',
      examDate: '2002年12月28日',
      hasOfficialAns: false,
      hasLegacyTopic: true,
      part1Title: '第一部分：填空题（共 7 题，42 分）',
      part2Title: '第二部分：解答题（共 5 题，58 分）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2002-f1', type: 'fill', label: '填空 1（6分）', score: 6, tags: ['Ch1 避免相近数相减'],
          question: R`已知 $\sqrt{3477}\approx 58.966092$，方程 $x^2-59x+1=0$ 的一根 $x_1\approx 58.983046$，为求另一根 $x_2=(59-\sqrt{3477})/2$ 最好采用算式 $x_2=\underline{\qquad}$，在 $F(10,6,-5,5)$ 中算得 $x_2\approx\underline{\qquad}$。`,
          answerDisplay: '$\\frac{1}{x_1}$（或 $\\frac{2}{59+\\sqrt{3477}}$），$0.169540\\times 10^{-1}$',
          accept: ['1/x1,0.169540e-1', '1/x1,0.0169540'],
          solution: R`
            <p><strong>【第 1 空 · 避免相近数相减】</strong>直接算 $59 - 58.966092 = 0.033908$ 会因两个非常接近的数相减而白白损失 3～4 位有效数字。利用韦达定理 $x_1 x_2 = 1$（或等价地分子有理化 $\dfrac{59-\sqrt{3477}}{2} = \dfrac{59^2 - 3477}{2(59+\sqrt{3477})} = \dfrac{2}{59+\sqrt{3477}} = \dfrac{1}{x_1}$），应采用算式 $\mathbf{x_2 = \dfrac{1}{x_1}}$（或 $\dfrac{2}{59+\sqrt{3477}}$）。</p>
            <p><strong>【第 2 空 · 6 位浮点数系计算】</strong>在 $F(10,6,-5,5)$ 中，先将 $x_1$ 舍入为 6 位有效数字 $fl(x_1) = 0.589830\times 10^2$（或直接用题给 $58.983046$ 做除法）：
            $$\frac{1}{58.983046} = 0.016954024\dots = 0.16954024\dots\times 10^{-1}$$
            按四舍五入保留 6 位尾数（第 7 位 $2 \lt 5$ 舍去），得 $\mathbf{0.169540\times 10^{-1}}$。（注：即使用 $1/58.9830 = 0.016954037\dots$ 同样舍入得 $0.169540\times 10^{-1}$！）</p>`
        },
        {
          id: 'e2002-f2', type: 'fill', label: '填空 2（6分）', score: 6, tags: ['Ch2 向量范数'],
          question: R`向量 $x=(x_1,x_2,x_3)^T$，问 $|x_1|+|2x_2|+|3x_3|$ 是否范数？______；$|x_1|-|2x_2|+|3x_3|$ 是否范数？______。（填“是”或“否”）`,
          answerDisplay: '是，否',
          accept: ['是,否'],
          solution: R`
            <p><strong>【第 1 空：是】</strong>记 $f_1(x) = |x_1| + |2x_2| + |3x_3| = \|Dx\|_1$，其中 $D = \mathrm{diag}(1, 2, 3)$ 为非奇异矩阵。逐条验证向量范数三条公理：<br/>
            ① 正定性：$f_1(x) \ge 0$，且 $f_1(x) = 0 \iff x_1=x_2=x_3=0 \iff x = 0$；<br/>
            ② 齐次性：$f_1(\alpha x) = |\alpha x_1|+|2\alpha x_2|+|3\alpha x_3| = |\alpha|f_1(x)$；<br/>
            ③ 三角不等式：$f_1(x+y) = \|D(x+y)\|_1 \le \|Dx\|_1 + \|Dy\|_1 = f_1(x) + f_1(y)$。故<strong>是</strong>向量范数。</p>
            <p><strong>【第 2 空：否】</strong>记 $f_2(x) = |x_1| - |2x_2| + |3x_3|$，取反例 $x = (0, 1, 0)^T \neq 0$，则 $f_2(x) = -2 \lt 0$，违反范数的非负正定性，故<strong>否</strong>。</p>`
        },
        {
          id: 'e2002-f3', type: 'fill', label: '填空 3（6分）', score: 6, tags: ['Ch2 条件数'],
          question: R`矩阵 $A=\begin{pmatrix}3&4\\-5&6\end{pmatrix}$ 的 $\mathrm{Cond}_1(A)=\underline{\quad}$，$\mathrm{Cond}_\infty(A)=\underline{\quad}$。`,
          answerDisplay: '$\\frac{55}{19}$，$\\frac{55}{19}$',
          accept: ['55/19,55/19'],
          solution: R`
            <p><strong>① 求逆矩阵 $A^{-1}$</strong>：$\det(A) = 3\times 6 - 4\times(-5) = 18 + 20 = 38$，由二阶伴随阵公式得
            $$A^{-1} = \frac{1}{38}\begin{pmatrix}6 & -4 \\ 5 & 3\end{pmatrix}$$
            <strong>② 计算 1-范数与 $\mathrm{Cond}_1(A)$（列和最大）</strong>：<br/>
            • $\|A\|_1 = \max\{|3|+|-5|,\; |4|+|6|\} = \max\{8,\; 10\} = 10$；<br/>
            • $\|A^{-1}\|_1 = \dfrac{1}{38}\max\{|6|+|5|,\; |-4|+|3|\} = \dfrac{1}{38}\max\{11,\; 7\} = \dfrac{11}{38}$；<br/>
            • $\mathrm{Cond}_1(A) = \|A\|_1\cdot\|A^{-1}\|_1 = 10\times\dfrac{11}{38} = \mathbf{\dfrac{55}{19}}$。<br/>
            <strong>③ 计算 $\infty$-范数与 $\mathrm{Cond}_\infty(A)$（行和最大）</strong>：<br/>
            • $\|A\|_\infty = \max\{|3|+|4|,\; |-5|+|6|\} = \max\{7,\; 11\} = 11$；<br/>
            • $\|A^{-1}\|_\infty = \dfrac{1}{38}\max\{|6|+|-4|,\; |5|+|3|\} = \dfrac{1}{38}\max\{10,\; 8\} = \dfrac{10}{38}$；<br/>
            • $\mathrm{Cond}_\infty(A) = \|A\|_\infty\cdot\|A^{-1}\|_\infty = 11\times\dfrac{10}{38} = \mathbf{\dfrac{55}{19}}$。</p>`
        },
        {
          id: 'e2002-f4', type: 'fill', label: '填空 4（4分）', score: 4, tags: ['Ch4 差商性质'],
          question: R`$f(x)=x^3+\alpha x+\beta$，差商 $f[0,m,n]=2$，则 $f[m,n,-2]=\underline{\quad}$。`,
          answerDisplay: '$0$',
          accept: ['0'],
          solution: R`
            <p><strong>【方法一 · 3 阶差商恒为首项系数】</strong>$f(x)=x^3+\alpha x+\beta$ 是首一 3 次多项式，$f'''(x)\equiv 6$，故任意 4 个节点的 3 阶差商恒等于 $\dfrac{6}{3!}=1$。由差商对称性与定义：
            $$1 = f[0, m, n, -2] = \frac{f[0, m, n] - f[m, n, -2]}{0 - (-2)} = \frac{2 - f[m, n, -2]}{2}$$
            解得 $2 - f[m, n, -2] = 2 \implies \mathbf{f[m, n, -2] = 0}$！</p>
            <p><strong>【方法二 · 直接公式】</strong>因为线性项 $\alpha x + \beta$ 的 2 阶差商恒为 $0$，而 $x^3$ 的 2 阶差商 $g[a,b,c] = a+b+c$，故 $f[0,m,n] = 0+m+n = 2 \implies m+n=2$，从而 $f[m,n,-2] = m+n+(-2) = 2-2 = \mathbf{0}$。</p>`
        },
        {
          id: 'e2002-f5', type: 'fill', label: '填空 5（6分）', score: 6, tags: ['Ch4 自然样条'],
          question: R`已知 $S(x)$ 为自然样条：$S(x)=\begin{cases}A+\frac{1}{2}x, & x\le -1\\ 2+2x+\frac{3}{2}x^2+Bx^3, & -1\le x \lt 0\\ 2+2x+Cx^2-\frac{1}{2}x^3, & 0\le x \lt 1\\ \frac{3}{2}+Dx, & 1\le x\end{cases}$，则 $A=\underline{\quad}, B=\underline{\quad}, C=\underline{\quad}, D=\underline{\quad}$。`,
          answerDisplay: '$A=3/2,\\; B=1/2,\\; C=3/2,\\; D=7/2$',
          accept: ['3/2,1/2,3/2,7/2'],
          solution: R`
            <p>写出各分段的一、二阶导数：
            $$S'(x)=\begin{cases}\frac{1}{2}, & x\le -1\\ 2+3x+3Bx^2, & -1\le x \lt 0\\ 2+2Cx-\frac{3}{2}x^2, & 0\le x \lt 1\\ D, & 1\le x\end{cases},\qquad
            S''(x)=\begin{cases}0, & x\le -1\\ 3+6Bx, & -1\le x \lt 0\\ 2C-3x, & 0\le x \lt 1\\ 0, & 1\le x\end{cases}$$
            逐节点利用 $S, S', S''$ 连续求解：<br/>
            • <strong>在 $x = 0$ 处</strong>：$S''(0^-) = 3 = S''(0^+) = 2C \implies \mathbf{C = \dfrac{3}{2}}$（同时 $S(0)=2,\; S'(0)=2$ 自动连续）；<br/>
            • <strong>在 $x = -1$ 处</strong>：$S''(-1^+) = 3 - 6B = S''(-1^-) = 0 \implies \mathbf{B = \dfrac{1}{2}}$；检验 $S'(-1^+)=2-3+\frac{3}{2}=\frac{1}{2}=S'(-1^-)$ ✓；由 $S(-1^-) = S(-1^+)$ 得 $A - \dfrac{1}{2} = 2 - 2 + \dfrac{3}{2} - \dfrac{1}{2} = 1 \implies \mathbf{A = \dfrac{3}{2}}$；<br/>
            • <strong>在 $x = 1$ 处</strong>：检验 $S''(1^-)=2(\frac{3}{2})-3=0=S''(1^+)$ ✓；由 $S'(1^-) = S'(1^+)$ 得 $D = 2 + 2(\frac{3}{2}) - \frac{3}{2} = \mathbf{\dfrac{7}{2}}$；检验 $S(1^-) = 2+2+\frac{3}{2}-\frac{1}{2} = 5 = \frac{3}{2}+\frac{7}{2} = S(1^+)$ ✓！</p>`
        },
        {
          id: 'e2002-f6', type: 'fill', label: '填空 6（6分）', score: 6, tags: ['Ch3 严格对角占优'],
          question: R`对方程组 $\begin{pmatrix}3&2&-2\\3&-5&-1\\1&-1&4\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=\begin{pmatrix}1\\1\\3\end{pmatrix}$，写出一个解此方程组的收敛的迭代计算式：______。`,
          answerDisplay: '行变换 $R_1\\leftarrow R_1+\\frac{1}{2}R_3$ 化为严格行对角占优方程组后写 Jacobi 或 Gauss-Seidel 迭代式',
          accept: ['gauss-seidel', 'gs'],
          solution: R`
            <p><strong>① 检查原系数矩阵的对角占优性</strong>：<br/>
            • 第 1 行：$|3| \lt |2|+|-2|=4$（不占优）；<br/>
            • 第 2 行：$|-5| = 5 > |3|+|-1|=4$（严格占优）；<br/>
            • 第 3 行：$|4| = 4 > |1|+|-1|=2$（严格占优）。</p>
            <p><strong>② 做同解行变换构造严格行对角占优阵</strong>：将第 1 行加上第 3 行的 $\dfrac{1}{2}$（等价于 $2R_1 + R_3$ 消去 $x_3$）：
            $$(6+1)x_1 + (4-1)x_2 + (-4+4)x_3 = 2+3 \implies 7x_1 + 3x_2 = 5$$
            此时等价方程组为 $\begin{pmatrix}7 & 3 & 0 \\ 3 & -5 & -1 \\ 1 & -1 & 4\end{pmatrix}\begin{pmatrix}x_1 \\ x_2 \\ x_3\end{pmatrix} = \begin{pmatrix}5 \\ 1 \\ 3\end{pmatrix}$，三行分别满足 $|7|>3,\; |-5|>4,\; |4|>2$，<strong>严格行对角占优</strong>！</p>
            <p><strong>③ 写出保证收敛的迭代式</strong>：由严格对角占优定理，其 Jacobi（或 Gauss-Seidel）迭代法必对任意初值收敛：
            $$\mathbf{\begin{cases}
            x_1^{(k+1)} = \dfrac{1}{7}\big(5 - 3x_2^{(k)}\big) \\[4pt]
            x_2^{(k+1)} = \dfrac{1}{5}\big(3x_1^{(k)} - x_3^{(k)} - 1\big) \\[4pt]
            x_3^{(k+1)} = \dfrac{1}{4}\big(3 - x_1^{(k)} + x_2^{(k)}\big)
            \end{cases}}$$
            （改写为 Gauss-Seidel 形式把右端已更新分量换成 $k+1$ 上标同样完全正确！）</p>`
        },
        {
          id: 'e2002-f7', type: 'fill', label: '填空 7（8分）', score: 8, tags: ['Ch4 Hermite基函数'],
          question: R`已知 $p(x)=l_0(x)f(0)+l_1(x)f(1)+l_2(x)f'(0)$ 满足 $p(0)=f(0),\; p(1)=f(1),\; p'(0)=f'(0)$，其中 $l_0,l_1,l_2$ 为不超过 2 次的多项式，则 $l_2(x)=\underline{\qquad}$。`,
          answerDisplay: '$x(1-x)$（即 $x - x^2$）',
          accept: ['x(1-x)', 'x-x^2'],
          solution: R`
            <p>由 Hermite 插值基函数的 Kronecker 条件，与 $f'(0)$ 相乘的基函数 $l_2(x)$ 必须满足 $\deg l_2 \le 2$ 且：
            $$l_2(0) = 0,\qquad l_2(1) = 0,\qquad l'_2(0) = 1$$
            由前两个零点条件可设 $l_2(x) = c\,x(x-1) = c(x^2 - x)$，求导得 $l'_2(x) = c(2x - 1)$。<br/>
            代入第 3 个条件：$l'_2(0) = -c = 1 \implies c = -1$。<br/>
            故 $\mathbf{l_2(x) = -x(x-1) = x(1-x) = x - x^2}$。（验算：$l_2(0)=0,\; l_2(1)=0,\; l'_2(0)=1-0=1$ ✓）</p>`
        }
      ],
      shortQuestions: [
        {
          id: 'e2002-s1', type: 'short', label: '8、（12分 · Ch2 4×4 Crout 分解与求解）', score: 12, tags: ['Crout分解'],
          question: R`将矩阵 $A$ 分解为 $LU$ 形式（$L$ 下三角，$U$ 单位上三角），并解 $Ax=b$：
          $$A=\begin{pmatrix}2&0&-1&3\\-4&3&0&-2\\6&3/2&-5&12\\-2&9&-7&8\end{pmatrix},\qquad b=\begin{pmatrix}9\\-7\\35.5\\27\end{pmatrix}$$`,
          hint: R`按 Crout 顺序：先算 $L$ 列、再算 $U$ 行（或先做 Gauss 消元得 Doolittle 再把 $U$ 对角元移入 $L$）！`,
          solution: R`
            <p><strong>【第 1 步 · 按 Crout 递推公式逐列逐行计算 $L$ 与 $U$】</strong><br/>
            设 $L$ 为下三角矩阵，$U$ 为单位上三角矩阵（$u_{ii}=1$），按 $k=1,2,3,4$ 交替计算 $L$ 的第 $k$ 列与 $U$ 的第 $k$ 行：</p>
            <ul>
              <li><strong>$k = 1$</strong>：$L$ 第 1 列 $l_{i1} = a_{i1} \implies l_{11}=2,\; l_{21}=-4,\; l_{31}=6,\; l_{41}=-2$；<br/>
                $U$ 第 1 行 $u_{1j} = a_{1j}/l_{11} \implies u_{11}=1,\; u_{12}=0,\; u_{13}=-\dfrac{1}{2},\; u_{14}=\dfrac{3}{2}$。</li>
              <li><strong>$k = 2$</strong>：$L$ 第 2 列 $l_{i2} = a_{i2} - l_{i1}u_{12}$（因 $u_{12}=0$ 直接等于 $a_{i2}$）：
                $$l_{22} = 3,\qquad l_{32} = \frac{3}{2},\qquad l_{42} = 9$$
                $U$ 第 2 行 $u_{2j} = (a_{2j} - l_{21}u_{1j})/l_{22}$：
                $$u_{23} = \frac{0 - (-4)(-1/2)}{3} = -\frac{2}{3},\qquad u_{24} = \frac{-2 - (-4)(3/2)}{3} = \frac{-2+6}{3} = \frac{4}{3}$$</li>
              <li><strong>$k = 3$</strong>：$L$ 第 3 列 $l_{i3} = a_{i3} - l_{i1}u_{13} - l_{i2}u_{23}$：
                $$l_{33} = -5 - 6\!\left(-\frac{1}{2}\right) - \frac{3}{2}\!\left(-\frac{2}{3}\right) = -5 + 3 + 1 = -1$$
                $$l_{43} = -7 - (-2)\!\left(-\frac{1}{2}\right) - 9\!\left(-\frac{2}{3}\right) = -7 - 1 + 6 = -2$$
                $U$ 第 3 行 $u_{34} = (a_{34} - l_{31}u_{14} - l_{32}u_{24})/l_{33}$：
                $$u_{34} = \frac{12 - 6(3/2) - (3/2)(4/3)}{-1} = \frac{12 - 9 - 2}{-1} = -1$$</li>
              <li><strong>$k = 4$</strong>：$L$ 第 4 列 $l_{44} = a_{44} - l_{41}u_{14} - l_{42}u_{24} - l_{43}u_{34}$：
                $$l_{44} = 8 - (-2)\!\left(\frac{3}{2}\right) - 9\!\left(\frac{4}{3}\right) - (-2)(-1) = 8 + 3 - 12 - 2 = -3$$</li>
            </ul>
            <p>由此得完整的 Crout 分解：
            $$L = \begin{pmatrix}2 & 0 & 0 & 0 \\ -4 & 3 & 0 & 0 \\ 6 & 3/2 & -1 & 0 \\ -2 & 9 & -2 & -3\end{pmatrix},\qquad U = \begin{pmatrix}1 & 0 & -1/2 & 3/2 \\ 0 & 1 & -2/3 & 4/3 \\ 0 & 0 & 1 & -1 \\ 0 & 0 & 0 & 1\end{pmatrix}$$</p>

            <p><strong>【第 2 步 · 显式前代解 $Ly = b$】</strong><br/>
            • $y_1 = \dfrac{b_1}{l_{11}} = \dfrac{9}{2}$；<br/>
            • $y_2 = \dfrac{b_2 - l_{21}y_1}{l_{22}} = \dfrac{-7 - (-4)(9/2)}{3} = \dfrac{-7 + 18}{3} = \dfrac{11}{3}$；<br/>
            • $y_3 = \dfrac{b_3 - l_{31}y_1 - l_{32}y_2}{l_{33}} = \dfrac{35.5 - 6(9/2) - (3/2)(11/3)}{-1} = \dfrac{35.5 - 27 - 5.5}{-1} = -3$；<br/>
            • $y_4 = \dfrac{b_4 - l_{41}y_1 - l_{42}y_2 - l_{43}y_3}{l_{44}} = \dfrac{27 - (-2)(9/2) - 9(11/3) - (-2)(-3)}{-3} = \dfrac{27 + 9 - 33 - 6}{-3} = 1$。<br/>
            故 $y = \left(\dfrac{9}{2},\;\; \dfrac{11}{3},\;\; -3,\;\; 1\right)^T$。</p>

            <p><strong>【第 3 步 · 显式回代解 $Ux = y$】</strong><br/>
            • $x_4 = y_4 = 1$；<br/>
            • $x_3 = y_3 - u_{34}x_4 = -3 - (-1)(1) = -2$；<br/>
            • $x_2 = y_2 - u_{23}x_3 - u_{24}x_4 = \dfrac{11}{3} - \left(-\dfrac{2}{3}\right)(-2) - \dfrac{4}{3}(1) = \dfrac{11 - 4 - 4}{3} = 1$；<br/>
            • $x_1 = y_1 - u_{12}x_2 - u_{13}x_3 - u_{14}x_4 = \dfrac{9}{2} - 0 - \left(-\dfrac{1}{2}\right)(-2) - \dfrac{3}{2}(1) = \dfrac{9 - 2 - 3}{2} = 2$。<br/>
            故方程组的解为：$\mathbf{x = (2,\;\; 1,\;\; -2,\;\; 1)^T}$。</p>

            <p><strong>【第 4 步 · 代回原方程 $Ax = b$ 验算】</strong><br/>
            • 第 1 式：$2(2) + 0 - (-2) + 3(1) = 4 + 2 + 3 = 9$ ✓<br/>
            • 第 2 式：$-4(2) + 3(1) + 0 - 2(1) = -8 + 3 - 2 = -7$ ✓<br/>
            • 第 3 式：$6(2) + \frac{3}{2}(1) - 5(-2) + 12(1) = 12 + 1.5 + 10 + 12 = 35.5$ ✓<br/>
            • 第 4 式：$-2(2) + 9(1) - 7(-2) + 8(1) = -4 + 9 + 14 + 8 = 27$ ✓</p>`,
          rubric: [
            '正确完成 4×4 Crout 分解，下三角阵 L 与单位上三角阵 U 各元素无误（7分）',
            '显式前代解 Ly=b 准确算出 y=(9/2, 11/3, -3, 1)^T（2.5分）',
            '显式回代解 Ux=y 准确算出 x=(2, 1, -2, 1)^T 并代回验算（2.5分）',
            '【防丢分提示】Crout 分解是 L 对角元非 1、U 对角元全为 1（不要和 Doolittle 弄反）；前代解 Ly=b 时别漏除以对角元 l_ii！'
          ]
        },
        {
          id: 'e2002-s2', type: 'short', label: '9、（12分 · Ch6 带导数求积公式与误差）', score: 12, tags: ['待定系数求积'],
          question: R`试求求积公式 $\displaystyle\int_0^1 f(x)dx \approx A_0 f(0)+A_1 f(1)+A_2 f'(1)$ 的系数 $A_0,A_1,A_2$ 使代数精度尽可能高，并求误差。`,
          hint: R`代入 $1, x, x^2$ 解 3 元线性方程组，再检验 $x^3$ 得代数精度为 2，误差含 $f'''(\xi)$！`,
          solution: R`
            <p><strong>【第 1 步 · 代入 $1, x, x^2$ 建立方程组求系数】</strong><br/>
            有 3 个待定系数 $A_0, A_1, A_2$，要求公式至少对 $f(x) = 1,\; x,\; x^2$ 精确成立：
            $$\begin{cases}
            f(x) = 1: & A_0(1) + A_1(1) + A_2(0) = \displaystyle\int_0^1 1\,dx = 1 \\[4pt]
            f(x) = x: & A_0(0) + A_1(1) + A_2(1) = \displaystyle\int_0^1 x\,dx = \frac{1}{2} \\[4pt]
            f(x) = x^2: & A_0(0) + A_1(1) + A_2(2) = \displaystyle\int_0^1 x^2\,dx = \frac{1}{3}
            \end{cases}$$
            用第 3 式减去第 2 式得 $A_2 = \dfrac{1}{3} - \dfrac{1}{2} = -\dfrac{1}{6}$；<br/>
            代回第 2 式得 $A_1 = \dfrac{1}{2} - A_2 = \dfrac{1}{2} + \dfrac{1}{6} = \dfrac{2}{3}$；<br/>
            代回第 1 式得 $A_0 = 1 - A_1 = 1 - \dfrac{2}{3} = \dfrac{1}{3}$。<br/>
            故 $\mathbf{A_0 = \dfrac{1}{3},\;\; A_1 = \dfrac{2}{3},\;\; A_2 = -\dfrac{1}{6}}$，求积公式为：
            $$\int_0^1 f(x)\,dx \approx \frac{1}{3}f(0) + \frac{2}{3}f(1) - \frac{1}{6}f'(1)$$</p>

            <p><strong>【第 2 步 · 检验 $f(x) = x^3$ 确定最高代数精度】</strong><br/>
            • 精确积分：$\displaystyle\int_0^1 x^3\,dx = \frac{1}{4}$；<br/>
            • 求积公式右端：$\dfrac{1}{3}(0) + \dfrac{2}{3}(1) - \dfrac{1}{6}(3\cdot 1^2) = \dfrac{2}{3} - \dfrac{1}{2} = \dfrac{1}{6} \neq \dfrac{1}{4}$。<br/>
            因此该求积公式的最高代数精度为 <strong>2</strong>。</p>

            <p><strong>【第 3 步 · 用 Hermite 插值余项与积分中值定理严格推导误差】</strong><br/>
            构造以 $0$ 为单节点、$1$ 为二重节点的二次 Hermite 插值多项式 $H_2(x)$，其满足 $H_2(0)=f(0),\; H_2(1)=f(1),\; H'_2(1)=f'(1)$，且插值余项为：
            $$f(x) - H_2(x) = \frac{f'''(\xi_x)}{3!}x(x-1)^2,\qquad \xi_x \in (0, 1)$$
            因为 $\deg H_2 \le 2$ 而本求积公式具有 2 次代数精度，故 $\int_0^1 H_2(x)\,dx = \frac{1}{3}f(0)+\frac{2}{3}f(1)-\frac{1}{6}f'(1)$ 严格相等。对上式两边在 $[0,1]$ 上积分得求积误差：
            $$E(f) = \int_0^1 \big[f(x) - H_2(x)\big]\,dx = \int_0^1 \frac{f'''(\xi_x)}{6}x(x-1)^2\,dx$$
            由于当 $x \in [0, 1]$ 时 $x(x-1)^2 \ge 0$ 恒不变号，由积分第一中值定理，存在 $\eta \in (0, 1)$ 使得：
            $$\begin{aligned}
            E(f) &= \frac{f'''(\eta)}{6}\int_0^1 x(x-1)^2\,dx = \frac{f'''(\eta)}{6}\int_0^1 (x^3 - 2x^2 + x)\,dx \\
            &= \frac{f'''(\eta)}{6}\left[\frac{x^4}{4} - \frac{2x^3}{3} + \frac{x^2}{2}\right]_0^1 = \frac{f'''(\eta)}{6}\left(\frac{3 - 8 + 6}{12}\right) = \mathbf{\frac{1}{72}f'''(\eta)},\qquad \eta \in (0, 1)
            \end{aligned}$$
            <em>（验算：代入 $f(x)=x^3$，$E(x^3) = \frac{1}{72}\cdot 6 = \frac{1}{12}$，与 $\frac{1}{4}-\frac{1}{6}=\frac{1}{12}$ 完全一致！）</em></p>`,
          rubric: [
            '代入 1, x, x² 列出三元一次方程组并准确解得 A0=1/3, A1=2/3, A2=-1/6（5分）',
            '检验 f(x)=x³ 不相等，确定最高代数精度为 2（2分）',
            '利用 Hermite 插值余项 x(x-1)²≥0 不变号，逐项展开积分严格推导出 E(f)=(1/72)f\'\'\'(η) 及 η∈(0,1)（5分）',
            '【防丢分提示】推误差时必须明确交代“x(x-1)² 在 [0,1] 上不变号”才能合法使用积分中值定理将 f\'\'\'(ξ_x) 提到积分号外，并标明 η∈(0,1)！'
          ]
        },
        {
          id: 'e2002-s3', type: 'short', label: '10、（12分 · Ch7 构造收敛迭代与含根区间）', score: 12, tags: ['压缩映像'],
          question: R`方程 $x-\ln x=\frac{3}{2}$ 在 $0.3$ 邻近有解 $x^*$，请给出一个迭代法及长度不大于 $\frac{1}{2}$ 的区间，使迭代在该区间中任取初值总收敛于解 $x^*$。<br/><em>（参考数据：$\ln 0.25=-1.3863,\; \ln 0.5=-0.6931,\; e^{1/4}=1.2840,\; e^{1/3}=1.3956,\; e^{1/2}=1.6487,\; e^{3/4}=2.1170$）</em>`,
          hint: R`解出 $\ln x = x-\frac{3}{2} \implies x = e^{x-3/2}$！取区间 $[0.25, 0.5]$ 或 $[0, 0.5]$ 验证压缩映像定理，美极了！`,
          solution: R`
            <p><strong>【第 1 步 · 选取长度 $\le \frac{1}{2}$ 的含根区间】</strong><br/>
            令 $f(x) = x - \ln x - \dfrac{3}{2}$，取区间 $\mathbf{[0.25,\; 0.5]}$（区间长度为 $0.5 - 0.25 = 0.25 \le \dfrac{1}{2}$，符合要求）。利用题给对数数据验算端点值：
            $$f(0.25) = 0.25 - \ln 0.25 - 1.5 = 0.25 - (-1.3863) - 1.5 = 0.1363 > 0$$
            $$f(0.5) = 0.5 - \ln 0.5 - 1.5 = 0.5 - (-0.6931) - 1.5 = -0.3069 \lt 0$$
            因 $f(0.25)f(0.5) \lt 0$ 且 $f$ 连续，故区间 $[0.25, 0.5]$ 内必含方程的实根 $x^*$（精确值 $x^*\approx 0.3017$）。</p>

            <p><strong>【第 2 步 · 构造等价迭代格式】</strong><br/>
            在 $x > 0$ 时，将方程等价变形（注意若写成 $x = \ln x + 3/2$ 导数为 $1/x > 1$ 会发散，必须反解指数形式！）：
            $$x - \ln x = \frac{3}{2} \iff \ln x = x - \frac{3}{2} \iff x = e^{x - 3/2}$$
            由此构造简单迭代法：
            $$\mathbf{x_{k+1} = \varphi(x_k) = e^{x_k - 3/2}},\qquad k = 0, 1, 2, \dots$$</p>

            <p><strong>【第 3 步 · 证明自映射性 $\varphi([0.25, 0.5]) \subset [0.25, 0.5]$】</strong><br/>
            求导得 $\varphi'(x) = e^{x - 3/2} > 0$，故 $\varphi(x)$ 在 $[0.25, 0.5]$ 上严格单调递增。利用题给指数参考数据精确计算两端点值：<br/>
            • 左端点：
            $$\varphi(0.25) = e^{-5/4} = \frac{1}{e^{1/2}\cdot e^{3/4}} = \frac{1}{1.6487\times 2.1170} \approx \frac{1}{3.4903} \approx 0.2865 > 0.25$$
            • 右端点：
            $$\varphi(0.5) = e^{-1} = \frac{1}{(e^{1/2})^2} = \frac{1}{1.6487^2} \approx \frac{1}{2.7182} \approx 0.3679 \lt 0.5$$
            因此对任意 $x \in [0.25, 0.5]$，均有 $0.25 \lt \varphi(0.25) \le \varphi(x) \le \varphi(0.5) \lt 0.5$，即 $\varphi([0.25, 0.5]) \subset [0.25, 0.5]$。</p>

            <p><strong>【第 4 步 · 证明压缩性 $|\varphi'(x)| \le L \lt 1$ 并给出结论】</strong><br/>
            因为 $\varphi'(x) = e^{x - 3/2}$ 亦在 $[0.25, 0.5]$ 上严格递增且恒正，所以
            $$\max_{x\in[0.25, 0.5]} |\varphi'(x)| = \varphi'(0.5) = e^{-1} \approx 0.3679 \lt 1$$
            取压缩常数 $L = e^{-1} \approx 0.368 \lt 1$。由压缩映像定理（TH 7.1.1），方程在 $[0.25, 0.5]$ 内有唯一解 $x^*$，且对任意初值 $x_0 \in [0.25, 0.5]$，迭代 $x_{k+1} = e^{x_k - 3/2}$ 均收敛于 $x^*$。</p>`,
          rubric: [
            '选取长度 ≤ 1/2 的区间（如 [0.25, 0.5]），并用参考数据验证含根性（3分）',
            '正确反解出等价迭代函数 φ(x)=e^{x-3/2}（3分）',
            '利用单调性与参考数据严格证明自映射性 φ([0.25,0.5])⊂[0.25,0.5]（3分）',
            '严格证明 max|φ\'(x)| = e^{-1} < 1，由压缩映像定理得出全局收敛结论（3分）',
            '【防丢分提示】题目明确限制“区间长度不大于 1/2”，选 [0.25, 0.5]（长 0.25）既满足限制又能直接用上题给的 ln0.25、ln0.5、e^{1/2}、e^{3/4} 四个参考数，一气呵成！'
          ]
        },
        {
          id: 'e2002-s4', type: 'short', label: '11、（12分 · Ch9 3阶显式 AB 推导）', score: 12, tags: ['Adams-Bashforth'],
          question: R`试导出解常微分方程初值问题的显式公式 $y_{n+1}=y_n+h(A_0f_n+A_1f_{n-1}+A_2f_{n-2})$ 的系数 $A_0,A_1,A_2$ 及局部截断误差。`,
          hint: R`代入 $y=x, x^2, x^3$（$x_n=0$）秒解 3 阶 AB 系数 $\frac{23}{12}, -\frac{16}{12}, \frac{5}{12}$，再代 $y=x^4$ 得误差 $\frac{3}{8}h^4y^{(4)}$！`,
          solution: R`
            <p><strong>【第 1 步 · 建立阶条件线性方程组】</strong><br/>
            取 $x_n = 0$（从而 $x_{n+1}=h,\; x_{n-1}=-h,\; x_{n-2}=-2h$），定义误差泛函：
            $$R[y] = y(h) - y(0) - h\big[A_0 y'(0) + A_1 y'(-h) + A_2 y'(-2h)\big]$$
            当 $y(x) = 1$ 时，$R[1] = 1 - 1 - 0 = 0$ 自动满足。对 3 个待定系数 $A_0, A_1, A_2$，要求 $R[y]=0$ 对 $y=x,\; x^2,\; x^3$ 均成立（等价于在 $x_n$ 处 Taylor 展开匹配至 $h^3$ 阶）：</p>
            <ul>
              <li>$y = x$（$y' = 1$）：$h - h(A_0 + A_1 + A_2) = 0 \implies A_0 + A_1 + A_2 = 1 \quad \text{(1)}$</li>
              <li>$y = x^2$（$y' = 2x$）：$h^2 - h\big[0 + A_1(-2h) + A_2(-4h)\big] = 0 \implies -2A_1 - 4A_2 = 1 \quad \text{(2)}$</li>
              <li>$y = x^3$（$y' = 3x^2$）：$h^3 - h\big[0 + A_1(3h^2) + A_2(12h^2)\big] = 0 \implies 3A_1 + 12A_2 = 1 \quad \text{(3)}$</li>
            </ul>

            <p><strong>【第 2 步 · 逐一解出 $A_0, A_1, A_2$】</strong><br/>
            • 将 $3\times\text{(2)} + 2\times\text{(3)}$ 消去 $A_1$：
            $$(-6A_1 - 12A_2) + (6A_1 + 24A_2) = 3 + 2 \implies 12A_2 = 5 \implies \mathbf{A_2 = \frac{5}{12}}$$
            • 代回方程 (2) 求 $A_1$：
            $$-2A_1 = 1 + 4\times\frac{5}{12} = 1 + \frac{5}{3} = \frac{8}{3} \implies \mathbf{A_1 = -\frac{4}{3} = -\frac{16}{12}}$$
            • 代回方程 (1) 求 $A_0$：
            $$\mathbf{A_0 = 1 - A_1 - A_2 = 1 + \frac{16}{12} - \frac{5}{12} = \frac{23}{12}}$$
            由此得到经典的 3 阶显式 Adams-Bashforth（AB3）公式：
            $$y_{n+1} = y_n + \frac{h}{12}\big(23f_n - 16f_{n-1} + 5f_{n-2}\big)$$</p>

            <p><strong>【第 3 步 · 检验 $y = x^4$ 导出局部截断误差】</strong><br/>
            将 $y = x^4$（$y' = 4x^3$）代入误差泛函 $R[y]$：
            $$\begin{aligned}
            R[x^4] &= h^4 - 0 - h\left[A_0\cdot 0 + \left(-\frac{4}{3}\right)\cdot 4(-h)^3 + \frac{5}{12}\cdot 4(-2h)^3\right] \\
            &= h^4 - h\left[\frac{16}{3}h^3 - \frac{40}{3}h^3\right] = \left(1 - \frac{16}{3} + \frac{40}{3}\right)h^4 = (1 + 8)h^4 = 9h^4 \neq 0
            \end{aligned}$$
            故该公式为 <strong>3 阶方法</strong>，其局部截断误差为：
            $$E = \frac{R[x^4]}{4!}y^{(4)}(\xi) = \frac{9}{24}h^4 y^{(4)}(\xi) = \mathbf{\frac{3}{8}h^4 y^{(4)}(\xi)}$$
            （用 Taylor 展开形式可写为 $\dfrac{3}{8}h^4 y^{(4)}(x_n) + O(h^5)$。）</p>`,
          rubric: [
            '正确列出对应 y=x, x², x³ 的三元一次方程组（4分）',
            '准确求解并写出 A0=23/12, A1=-4/3(-16/12), A2=5/12 及完整 AB3 公式（4分）',
            '正确检验 y=x⁴ 算出 R[x⁴]=9h⁴ 并除以 4! 得到局部截断误差 (3/8)h⁴y^(4)(ξ)（4分）',
            '【防丢分提示】代入 (-h)³=-h³、(-2h)³=-8h³ 时负号极易算错，算完可用系数记忆口诀“AB3: (23,-16,5)/12，误差 +3/8”瞬间核对！'
          ]
        },
        {
          id: 'e2002-s5', type: 'short', label: '12、（10分 · 二选一：AB3-AM3预估校正 / 最速下降法）', score: 10, tags: ['预估校正', '旧大纲拓展'],
          question: R`两题任选一题：<br/><strong>(A)</strong> 将第 11 题公式与隐式 3 阶 AM：$y_{n+1}=y_n+\frac{h}{12}(5f_{n+1}+8f_n-f_{n-1})$（误差 $-\frac{1}{24}h^4y^{(4)}$）组合成带修正项的预估-校正公式；<br/><strong>(B)<em>【旧大纲拓展】</em></strong> 解 $\min f(x)=x_1^2+\frac{x_2^2}{2}$，取 $x^{(0)}=(1,2)^T$，用最速下降法精确一维搜索求 $x^{(1)}$。`,
          hint: R`(A) $\frac{3}{8}-(-\frac{1}{24})=\frac{10}{24}$，修正权重 $\frac{9}{10}$ 与 $-\frac{1}{10}$；(B) $\nabla f(x^{(0)})=(2,2)^T$。`,
          solution: R`
            <p><strong>【方案 (A) 解答 · 强烈推荐（紧扣当前考试大纲）】</strong></p>
            <p><strong>【第 1 步 · 写出预估与校正误差渐近式并相减求比例】</strong><br/>
            记由 3 阶 AB 算出的预估值为 $p_{n+1}$，由 3 阶 AM 算出的校正值为 $c_{n+1}$。假设 $y^{(4)}(t)$ 在局部区间内近似为常数 $y^{(4)}$，两公式的局部截断误差（均化为分母 24）满足：
            $$\begin{cases}
            y(t_{n+1}) - p_{n+1} \approx \dfrac{3}{8}h^4 y^{(4)} = \dfrac{9}{24}h^4 y^{(4)} & \text{(1)} \\[6pt]
            y(t_{n+1}) - c_{n+1} \approx -\dfrac{1}{24}h^4 y^{(4)} & \text{(2)}
            \end{cases}$$
            用 (1) 式减去 (2) 式消去精确解 $y(t_{n+1})$：
            $$c_{n+1} - p_{n+1} \approx \left(\frac{9}{24} - \left(-\frac{1}{24}\right)\right)h^4 y^{(4)} = \frac{10}{24}h^4 y^{(4)} \implies h^4 y^{(4)} \approx \frac{24}{10}(c_{n+1} - p_{n+1})$$
            将 $h^4 y^{(4)}$ 的估计式代回 (1)、(2) 式，得两项主截断误差的修正比例：<br/>
            • 预估误差：$y(t_{n+1}) - p_{n+1} \approx \dfrac{9}{24}\cdot\dfrac{24}{10}(c_{n+1} - p_{n+1}) = \mathbf{\dfrac{9}{10}(c_{n+1} - p_{n+1})}$（在预估修正步中用上一步的 $c_n - p_n$ 近似）；<br/>
            • 校正误差：$y(t_{n+1}) - c_{n+1} \approx -\dfrac{1}{24}\cdot\dfrac{24}{10}(c_{n+1} - p_{n+1}) = \mathbf{-\dfrac{1}{10}(c_{n+1} - p_{n+1})}$。</p>

            <p><strong>【第 2 步 · 写出完整四步 AB3-AM3 预估-修正-校正-改进公式】</strong><br/>
            $$\begin{cases}
            \text{预估 (P)：} & p_{n+1} = y_n + \dfrac{h}{12}\big(23f_n - 16f_{n-1} + 5f_{n-2}\big) \\[6pt]
            \text{修正 (M)：} & m_{n+1} = p_{n+1} + \dfrac{9}{10}(c_n - p_n) \\[6pt]
            \text{校正 (C)：} & c_{n+1} = y_n + \dfrac{h}{12}\big[5f(t_{n+1}, m_{n+1}) + 8f_n - f_{n-1}\big] \\[6pt]
            \text{改进 (I)：} & y_{n+1} = c_{n+1} - \dfrac{1}{10}(c_{n+1} - p_{n+1})
            \end{cases}$$</p>

            <hr/>
            <p><strong>【方案 (B) 解答 · 旧大纲参考】</strong><br/>
            • <strong>第 1 步（求梯度与搜索方向）</strong>：$\nabla f(x_1, x_2) = (2x_1,\; x_2)^T$，在初值 $x^{(0)} = (1,\; 2)^T$ 处梯度 $g^{(0)} = \nabla f(1,2) = (2,\; 2)^T$，取负梯度为最速下降方向 $d^{(0)} = -g^{(0)} = (-2,\; -2)^T$。<br/>
            • <strong>第 2 步（精确一维搜索求步长 $t^*$）</strong>：令 $x(t) = x^{(0)} + t d^{(0)} = (1-2t,\; 2-2t)^T$，构造一元函数：
            $$\phi(t) = f(1-2t,\; 2-2t) = (1-2t)^2 + \frac{(2-2t)^2}{2} = (1-4t+4t^2) + (2-4t+2t^2) = 6t^2 - 8t + 3$$
            令 $\phi'(t) = 12t - 8 = 0 \implies t^* = \dfrac{2}{3}$（且 $\phi''(t)=12 > 0$，确为全局极小点）。<br/>
            • <strong>第 3 步（求新迭代点 $x^{(1)}$ 并验算正交性）</strong>：
            $$x^{(1)} = x^{(0)} + t^* d^{(0)} = \begin{pmatrix}1 \\ 2\end{pmatrix} + \frac{2}{3}\begin{pmatrix}-2 \\ -2\end{pmatrix} = \mathbf{\begin{pmatrix}-1/3 \\ 2/3\end{pmatrix}}$$
            （验算：$\nabla f(x^{(1)}) = (-2/3,\; 2/3)^T$，与 $d^{(0)} = (-2,-2)^T$ 内积为 $0$，精确正交 ✓！）</p>`,
          rubric: [
            '选 (A)：写出 AB3 与 AM3 误差渐近式并相减推导出权重 +9/10 与 -1/10（5分）；完整准确写出四步预估-修正-校正-改进公式（5分）',
            '选 (B)：正确算出梯度 g^(0)=(2,2)^T（3分）；正确展开一元函数并求得精确步长 t*=2/3（4分）；正确求得 x^(1)=(-1/3, 2/3)^T（3分）',
            '【防丢分提示】选 (A) 时务必把 3/8 通分成 9/24 再减 (-1/24) 得 10/24，从而立刻验证 9/10 与 -1/10 绝对值之和等于 1！'
          ]
        }
      ]
    },

    // ==================== 2003年12月28日 ====================
    {
      id: 'exam-2003',
      year: 2003,
      sortKey: 2003.12,
      yearBadge: '2003',
      era: '2000-2009',
      title: '2003年12月28日《计算方法 B》真题',
      subtitle: '来源：《2001–2019真题.pdf》P8–P9 · 满分 100 分（填空 20 分 + 解答 80 分）',
      examDate: '2003年12月28日',
      hasOfficialAns: false,
      hasLegacyTopic: true,
      part1Title: '一、填空题（共 5 题，20 分）',
      part2Title: '二～七、解答与证明题（共 6 题，80 分）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2003-f1', type: 'fill', label: '填空 1（4分）', score: 4, tags: ['Ch1 避免相近数相减'],
          question: R`计算 $x=(\sqrt{2}-1)^6$，取 $\sqrt{2}=1.41$，直接计算 $x$ 与利用 $\dfrac{1}{(\sqrt{2}+1)^6},\; (3-2\sqrt{2})^3,\; \dfrac{1}{(3+2\sqrt{2})^3},\; 99-70\sqrt{2}$ 在 $F(10,3,-5,5)$ 中计算，哪个误差最小？______。`,
          answerDisplay: '$\\dfrac{1}{(3+2\\sqrt{2})^3}$（或 $\\dfrac{1}{(\\sqrt{2}+1)^6}$，完全避免相近数相减且乘法次数少）',
          accept: ['1/(3+2sqrt(2))^3', '1/(sqrt(2)+1)^6'],
          solution: R`
            <p>精确值 $x^* = (\sqrt{2}-1)^6 \approx 0.0050506$。将 $\sqrt{2} = 1.41$ 代入全部 5 个算式，在 3 位浮点 $F(10,3,-5,5)$ 下逐一计算对比：</p>
            <ul>
              <li>① $(\sqrt{2}-1)^6$：$1.41-1 = 0.41$（相近数相减，直接丢 1 位有效数字），$0.41^6 \to 0.476\times 10^{-2}$（相对误差约 $5.8\%$）；</li>
              <li>② $\dfrac{1}{(\sqrt{2}+1)^6}$：无减法，但连乘 5 次 $2.41^6 \to 196$，$1/196 \to 0.510\times 10^{-2}$（相对误差约 $1.0\%$）；</li>
              <li>③ $(3-2\sqrt{2})^3$：$3 - 2.82 = 0.18$（丢 1 位有效数字），$0.18^3 \to 0.583\times 10^{-2}$（相对误差约 $15.4\%$）；</li>
              <li>④ $\mathbf{\dfrac{1}{(3+2\sqrt{2})^3}}$：完全避免相近数相减且乘除次数少：$3 + 2\times 1.41 = 5.82$，$5.82^2 = 33.8724 \to 33.9$，$33.9\times 5.82 = 197.298 \to 197$，$1/197 = 0.005076\dots \to \mathbf{0.508\times 10^{-2}}$（相对误差仅约 $0.58\%$，误差最小！）；</li>
              <li>⑤ $99 - 70\sqrt{2}$：$99 - 98.7 = 0.300$（灾难性相消，相对误差高达 $5840\%$！）。</li>
            </ul>
            <p>故 $\mathbf{\dfrac{1}{(3+2\sqrt{2})^3}}$ 误差最小。</p>`
        },
        {
          id: 'e2003-f2', type: 'fill', label: '填空 2（4分）', score: 4, tags: ['Ch2 条件数'],
          question: R`已知 $A=\begin{pmatrix}1&0&-2\\3&4&1\\0&2&5\end{pmatrix},\; A^{-1}=\dfrac{1}{6}\begin{pmatrix}18&-4&8\\-15&5&-7\\6&-2&4\end{pmatrix}$，则 $\mathrm{Cond}_\infty(A)=\underline{\quad}$。`,
          answerDisplay: '$40$',
          accept: ['40'],
          solution: R`
            <p>由矩阵 $\infty$-范数（最大行绝对值之和）定义逐行求和：<br/>
            • <strong>计算 $\|A\|_\infty$</strong>：<br/>
              第 1 行：$|1|+|0|+|-2| = 3$；<br/>
              第 2 行：$|3|+|4|+|1| = 8$；<br/>
              第 3 行：$|0|+|2|+|5| = 7$。<br/>
              故 $\|A\|_\infty = \max\{3,\; 8,\; 7\} = 8$。<br/>
            • <strong>计算 $\|A^{-1}\|_\infty$</strong>：<br/>
              第 1 行：$\dfrac{1}{6}(|18|+|-4|+|8|) = \dfrac{30}{6} = 5$；<br/>
              第 2 行：$\dfrac{1}{6}(|-15|+|5|+|-7|) = \dfrac{27}{6} = \dfrac{9}{2}$；<br/>
              第 3 行：$\dfrac{1}{6}(|6|+|-2|+|4|) = \dfrac{12}{6} = 2$。<br/>
              故 $\|A^{-1}\|_\infty = \max\left\{5,\; \dfrac{9}{2},\; 2\right\} = 5$。<br/>
            • <strong>计算条件数</strong>：$\mathrm{Cond}_\infty(A) = \|A\|_\infty \cdot \|A^{-1}\|_\infty = 8 \times 5 = \mathbf{40}$。</p>`
        },
        {
          id: 'e2003-f3', type: 'fill', label: '填空 3（4分）', score: 4, tags: ['Ch4 插值唯一性', '差商'],
          question: R`函数 $f(x)=2x^3+4$，取 $0,1,1,2$ 为节点时，三次插值多项式 $p(x)=\underline{\qquad}$，差商 $f[1,1,2,x]=\underline{\quad}$。`,
          answerDisplay: '$2x^3+4$，$2$',
          accept: ['2x^3+4,2'],
          solution: R`
            <p><strong>【第 1 空】</strong>被插函数 $f(x) = 2x^3 + 4$ 本身就是不超过 3 次的多项式，且满足全部 4 个插值条件 $p(0)=f(0),\; p(1)=f(1),\; p'(1)=f'(1),\; p(2)=f(2)$。由三次 Hermite 插值多项式的<strong>存在唯一性</strong>，必有 $p(x) \equiv f(x) = \mathbf{2x^3 + 4}$。</p>
            <p><strong>【第 2 空】</strong>由差商与导数的关系定理，对任意节点（含重节点与变节点 $x$）的 3 阶差商满足
            $$f[1,1,2,x] = \frac{f'''(\xi)}{3!}$$
            因 $f'''(x) \equiv 12$，故 $f[1,1,2,x] = \dfrac{12}{6} = \mathbf{2}$（3 次多项式的 3 阶差商恒等于其首项系数 $2$）。</p>`
        },
        {
          id: 'e2003-f4', type: 'fill', label: '填空 4（4分）', score: 4, tags: ['Ch7 Aitken加速'],
          question: R`已知数列 $x_k$ 线性收敛于 $x^*$，$x_5=0.1911,\; x_6=0.1949,\; x_7=0.1970$，用 Aitken 加速法在 $F(10,4,-5,4)$ 中算得 $x^*$ 近似值 ______，其计算公式为 ______。`,
          answerDisplay: '$0.1996$，$\\bar{x}_k = x_k - \\dfrac{(x_{k+1}-x_k)^2}{x_{k+2}-2x_{k+1}+x_k}$',
          accept: ['0.1996'],
          solution: R`
            <p><strong>【第 2 空 · Aitken $\Delta^2$ 加速计算公式】</strong>记 $\Delta x_k = x_{k+1}-x_k$，$\Delta^2 x_k = \Delta x_{k+1}-\Delta x_k = x_{k+2}-2x_{k+1}+x_k$，为避免分子分母相近数相减，采用标准差分形式：
            $$\mathbf{\bar{x}_k = x_k - \frac{(x_{k+1}-x_k)^2}{x_{k+2}-2x_{k+1}+x_k} = x_k - \frac{(\Delta x_k)^2}{\Delta^2 x_k}}$$</p>
            <p><strong>【第 1 空 · 在 $F(10,4,-5,4)$ 中逐步计算】</strong>代入 $k=5$ 的三个值 $x_5=0.1911,\; x_6=0.1949,\; x_7=0.1970$：<br/>
            • $\Delta x_5 = x_6 - x_5 = 0.1949 - 0.1911 = 0.0038 = 0.3800\times 10^{-2}$；<br/>
            • $\Delta x_6 = x_7 - x_6 = 0.1970 - 0.1949 = 0.0021 = 0.2100\times 10^{-2}$；<br/>
            • $\Delta^2 x_5 = \Delta x_6 - \Delta x_5 = 0.0021 - 0.0038 = -0.0017 = -0.1700\times 10^{-2}$；<br/>
            • $(\Delta x_5)^2 = (0.3800\times 10^{-2})^2 = 0.1444\times 10^{-4}$；<br/>
            • 修正项：$-\dfrac{(\Delta x_5)^2}{\Delta^2 x_5} = -\dfrac{0.1444\times 10^{-4}}{-0.1700\times 10^{-2}} = +0.84941\dots\times 10^{-2} \xrightarrow{\text{4位舍入}} +0.8494\times 10^{-2} = 0.008494$；<br/>
            • 对阶相加并舍入到 4 位有效数字：
            $$\bar{x}_5 = 0.1911 + 0.008494 = 0.199594 \xrightarrow{\text{第5位 }9\ge 5\text{ 进位}} \mathbf{0.1996}\quad (0.1996\times 10^0)$$</p>`
        },
        {
          id: 'e2003-f5', type: 'fill', label: '填空 5（4分）', score: 4, tags: ['Ch6 数值微分稳定性'],
          question: R`采用数值微分公式计算导数时，舍入误差对结果的影响随步长减小而 ______（增加 / 减小 / 基本不变 / 不一定）。`,
          answerDisplay: '增加',
          accept: ['增加'],
          solution: R`
            <p>以中心差商 $D(h) = \dfrac{f(x+h)-f(x-h)}{2h}$ 为例，设函数值计算存在舍入误差 $|\tilde{f}-f| \le \varepsilon$，则舍入误差对数值导数的影响满足：
            $$\big|\tilde{D}(h) - D(h)\big| = \left|\frac{[\tilde{f}(x+h)-f(x+h)] - [\tilde{f}(x-h)-f(x-h)]}{2h}\right| \le \frac{\varepsilon + \varepsilon}{2h} = \frac{\varepsilon}{h}$$
            （高阶导数公式分母更是含 $h^2, h^k$）。由于分母含步长 $h$，当步长 $h$ 减小时，舍入误差界 $\dfrac{\varepsilon}{h}$ 急剧<strong>增加</strong>（因此数值微分是典型的病态问题，步长不能无限制减小）。</p>`
        }
      ],
      shortQuestions: [
        {
          id: 'e2003-s1', type: 'short', label: '二、（10分 · Ch2 LU分解与求解）', score: 10, tags: ['LU分解'],
          question: R`将方程组 $\begin{pmatrix}1&9&9\\1&16&16\\2&25&26\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}30\\51\\82\end{pmatrix}$ 的系数矩阵作 $A=LU$ 分解并求解。`,
          hint: R`第 1 列极干净：$l_{21}=1, l_{31}=2$，立马变成极简单上三角！`,
          solution: R`
            <p><strong>【第 1 步 · 对系数矩阵 $A$ 作 Doolittle 分解 $A = LU$】</strong><br/>
            设 $L$ 为单位下三角矩阵，$U$ 为上三角矩阵，逐行逐列按 Doolittle 公式计算：</p>
            <ul>
              <li><strong>第 1 行 $U$ 与第 1 列 $L$</strong>：
                $$u_{11} = 1,\quad u_{12} = 9,\quad u_{13} = 9$$
                $$l_{21} = \frac{a_{21}}{u_{11}} = \frac{1}{1} = 1,\qquad l_{31} = \frac{a_{31}}{u_{11}} = \frac{2}{1} = 2$$</li>
              <li><strong>第 2 行 $U$ 与第 2 列 $L$</strong>：
                $$u_{22} = a_{22} - l_{21}u_{12} = 16 - 1\times 9 = 7,\qquad u_{23} = a_{23} - l_{21}u_{13} = 16 - 1\times 9 = 7$$
                $$l_{32} = \frac{a_{32} - l_{31}u_{12}}{u_{22}} = \frac{25 - 2\times 9}{7} = \frac{7}{7} = 1$$</li>
              <li><strong>第 3 行 $U$</strong>：
                $$u_{33} = a_{33} - l_{31}u_{13} - l_{32}u_{23} = 26 - 2\times 9 - 1\times 7 = 26 - 18 - 7 = 1$$</li>
            </ul>
            <p>由此得完整分解：
            $$L = \begin{pmatrix}1 & 0 & 0 \\ 1 & 1 & 0 \\ 2 & 1 & 1\end{pmatrix},\qquad U = \begin{pmatrix}1 & 9 & 9 \\ 0 & 7 & 7 \\ 0 & 0 & 1\end{pmatrix}$$</p>

            <p><strong>【第 2 步 · 显式前代解 $Lw = b$】</strong><br/>
            记中间向量 $w = (w_1, w_2, w_3)^T$（为免与未知数 $y$ 混淆），解 $Lw = b$：
            • $w_1 = 30$；<br/>
            • $w_2 = 51 - 1\cdot w_1 = 51 - 30 = 21$；<br/>
            • $w_3 = 82 - 2\cdot w_1 - 1\cdot w_2 = 82 - 60 - 21 = 1$。<br/>
            故 $w = (30,\; 21,\; 1)^T$。</p>

            <p><strong>【第 3 步 · 显式回代解 $U(x,y,z)^T = w$】</strong><br/>
            • $z = \dfrac{w_3}{u_{33}} = \dfrac{1}{1} = 1$；<br/>
            • $y = \dfrac{w_2 - u_{23}z}{u_{22}} = \dfrac{21 - 7\times 1}{7} = \dfrac{14}{7} = 2$；<br/>
            • $x = \dfrac{w_1 - u_{12}y - u_{13}z}{u_{11}} = 30 - 9\times 2 - 9\times 1 = 30 - 18 - 9 = 3$。<br/>
            故方程组的解为：$\mathbf{(x,\; y,\; z)^T = (3,\; 2,\; 1)^T}$。</p>

            <p><strong>【第 4 步 · 代回原方程验算】</strong><br/>
            • 第 1 式：$1(3) + 9(2) + 9(1) = 3 + 18 + 9 = 30$ ✓<br/>
            • 第 2 式：$1(3) + 16(2) + 16(1) = 3 + 32 + 16 = 51$ ✓<br/>
            • 第 3 式：$2(3) + 25(2) + 26(1) = 6 + 50 + 26 = 82$ ✓</p>`,
          rubric: [
            '正确完成 Doolittle 分解，写出完整 L 与 U 矩阵（5分）',
            '显式前代求得中间向量 (30, 21, 1)^T（2分）',
            '显式回代求得最终解 (x,y,z)^T=(3,2,1)^T 并代回验算（3分）',
            '【防丢分提示】题目未知数本身叫 x, y, z，前代中间向量建议记作 w 或 c 避免与未知数 y 重名引发阅卷误会！'
          ]
        },
        {
          id: 'e2003-s2', type: 'short', label: '三、（15分 · Ch7 两个收敛简单迭代法及证明）', score: 15, tags: ['简单迭代', '牛顿法'],
          question: R`已知方程 $f(x)=x^3-2x^2-1=0$ 的解在 $2.2$ 邻近（$x^*\approx 2.20557$），请给出两个收敛的简单迭代法并证明其收敛性。`,
          hint: R`格式一：$x_{k+1}=\sqrt[3]{2x_k^2+1}$（检验 $\varphi'(2.2)\approx 0.60 \lt 1$）；格式二：牛顿迭代法 $x_{k+1}=\frac{2x_k^3-2x_k^2+1}{3x_k^2-4x_k}$！`,
          solution: R`
            <p><strong>【第 1 步 · 确定含根区间 $[2, 2.5]$】</strong><br/>
            对 $f(x) = x^3 - 2x^2 - 1$ 验算端点函数值：
            $$f(2) = 8 - 8 - 1 = -1 \lt 0,\qquad f(2.5) = 15.625 - 12.5 - 1 = 2.125 > 0$$
            又 $f'(x) = 3x^2 - 4x = x(3x - 4) > 0$ 在 $[2, 2.5]$ 上恒正，故 $f(x)$ 在 $[2, 2.5]$ 上严格递增且有唯一实根 $x^* \in (2, 2.5)$（$x^*\approx 2.20557$）。</p>

            <p><strong>【第 2 步 · 格式一：立方根不动点迭代及全局收敛证明】</strong><br/>
            将方程等价改写为 $x^3 = 2x^2 + 1 \iff x = (2x^2 + 1)^{1/3}$，构造简单迭代格式：
            $$\mathbf{x_{k+1} = \varphi_1(x_k) = (2x_k^2 + 1)^{1/3}}$$
            在 $[2, 2.5]$ 上验证压缩映像定理：<br/>
            ① <strong>单调性与自映射性</strong>：求导得
            $$\varphi_1'(x) = \frac{4x}{3(2x^2 + 1)^{2/3}} > 0\qquad (\forall x \in [2, 2.5])$$
            故 $\varphi_1(x)$ 在 $[2, 2.5]$ 上严格单调递增。计算两端点值：
            $$\varphi_1(2) = 9^{1/3} \approx 2.0801 > 2,\qquad \varphi_1(2.5) = 13.5^{1/3} \approx 2.3811 \lt 2.5$$
            （手算无需开方：因 $2^3=8 \lt 9 \lt 13.5 \lt 15.625=2.5^3$，立得 $2 \lt \varphi_1(2) \lt \varphi_1(2.5) \lt 2.5$！）<br/>
            因此对任意 $x \in [2, 2.5]$ 均有 $\varphi_1(x) \in [2, 2.5]$，满足自映射性。<br/>
            ② <strong>压缩性</strong>：对 $\varphi_1'(x)$ 再求导，
            $$\varphi_1''(x) = \frac{4}{3}(2x^2+1)^{-5/3}\left(1 - \frac{2}{3}x^2\right) \lt 0\qquad (\forall x \in [2, 2.5])$$
            故 $\varphi_1'(x)$ 在 $[2, 2.5]$ 上严格递减，其最大值为：
            $$\max_{x\in[2, 2.5]} |\varphi_1'(x)| = \varphi_1'(2) = \frac{8}{3\cdot 9^{2/3}} = \frac{8}{3\sqrt[3]{81}} \lt \frac{8}{3\times 4} = \frac{2}{3} \lt 1$$
            （精确值约 $0.6163 \lt 1$；直接放缩 $\frac{4\times 2.5}{3\times 9^{2/3}} \lt \frac{10}{12} = \frac{5}{6} \lt 1$ 亦可轻松得证！）<br/>
            由压缩映像定理，对任意初值 $x_0 \in [2, 2.5]$，迭代格式一均全局收敛于 $x^*$。</p>

            <p><strong>【第 3 步 · 格式二：Newton 迭代法及单调二阶收敛证明】</strong><br/>
            Newton 迭代法本质上亦为简单迭代 $x_{k+1} = \varphi_2(x_k)$：
            $$\mathbf{x_{k+1} = \varphi_2(x_k) = x_k - \frac{x_k^3 - 2x_k^2 - 1}{3x_k^2 - 4x_k} = \frac{2x_k^3 - 2x_k^2 + 1}{3x_k^2 - 4x_k}}$$
            在 $[2, 2.5]$ 上逐条验证 Newton 法全局收敛定理（TH 7.1.4）的 4 个条件：<br/>
            ① <strong>端点异号</strong>：$f(2) = -1 \lt 0,\; f(2.5) = 2.125 > 0 \implies f(2)f(2.5) \lt 0$；<br/>
            ② <strong>一阶导不变号且非零</strong>：$f'(x) = x(3x - 4) \ge 2\times 2 = 4 > 0$；<br/>
            ③ <strong>二阶导不变号</strong>：$f''(x) = 6x - 4 \ge 8 > 0$；<br/>
            ④ <strong>初值选取条件</strong>：取初值 $x_0 = 2.5$（或区间 $[x^*, 2.5]$ 内任一点如 $x_0 = 2.3$），满足 $f(x_0)f''(x_0) > 0$。<br/>
            由定理 TH 7.1.4，Newton 迭代序列 $\{x_k\}$ 单调递减收敛于 $x^*$，且因 $f'(x^*) \neq 0$，具有局部二阶收敛速度！</p>`,
          rubric: [
            '严格确定含根区间 [2, 2.5]（2分）',
            '格式一：正确构造 φ1(x)=(2x²+1)^{1/3}（2分），完整证明自映射性与 |φ1\'(x)|≤L<1 收敛（4分）',
            '格式二：正确构造 Newton 迭代 φ2(x)（2分），完整验证 TH 7.1.4 全部四条收敛条件（或构造另一等价压缩映射如松弛法并严密证明）（5分）',
            '【防丢分提示】闭卷手算验证 2<9^{1/3} 与 13.5^{1/3}<2.5 时，直接比较立方 8<9 与 13.5<15.625 既免计算器又绝对严密！'
          ]
        },
        {
          id: 'e2003-s3', type: 'short', label: '四、（18分 · Ch4 4次 Hermite 插值与积分近似）', score: 18, tags: ['Hermite插值', '数值积分'],
          question: R`已知数据表如下，求不超过 4 次的插值多项式 $p(x)$ 满足表中所有函数值与导数值，并计算 $I=\displaystyle\int_{-1}^1 f(x)dx$ 的近似值：
          <table class="data-table" style="max-width:360px;"><thead><tr><th>$x$</th><th>$-1$</th><th>$0$</th><th>$1$</th></tr></thead><tbody><tr><td>$y$</td><td>$-6$</td><td>$1$</td><td>$26$</td></tr><tr><td>$y'$</td><td>$12$</td><td>$9$</td><td></td></tr></tbody></table>`,
          hint: R`节点 $-1,-1,0,0,1$ 列差商表，会惊喜地发现 4 阶差商恰好是 $0$！`,
          solution: R`
            <p><strong>【第 1 步 · 列重节点序列并逐项计算 5×5 差商表】</strong><br/>
            共有 5 个插值条件（$-1$ 二重、$0$ 二重、$1$ 一重），取重节点 $z_0=-1,\; z_1=-1,\; z_2=0,\; z_3=0,\; z_4=1$，逐阶计算：</p>
            <ul>
              <li><strong>1 阶差商</strong>：
                $$f[-1,-1]=y'(-1)=12,\quad f[-1,0]=\frac{1-(-6)}{0-(-1)}=7,\quad f[0,0]=y'(0)=9,\quad f[0,1]=\frac{26-1}{1-0}=25$$</li>
              <li><strong>2 阶差商</strong>：
                $$f[-1,-1,0]=\frac{7-12}{0-(-1)}=-5,\quad f[-1,0,0]=\frac{9-7}{0-(-1)}=2,\quad f[0,0,1]=\frac{25-9}{1-0}=16$$</li>
              <li><strong>3 阶差商</strong>：
                $$f[-1,-1,0,0]=\frac{2-(-5)}{0-(-1)}=7,\qquad f[-1,0,0,1]=\frac{16-2}{1-(-1)}=\frac{14}{2}=7$$</li>
              <li><strong>4 阶差商</strong>：
                $$f[-1,-1,0,0,1]=\frac{7-7}{1-(-1)}=0$$</li>
            </ul>
            <table class="data-table">
              <thead><tr><th>$z_i$</th><th>0 阶</th><th>1 阶</th><th>2 阶</th><th>3 阶</th><th>4 阶</th></tr></thead>
              <tbody>
                <tr><td>$-1$</td><td><strong>$-6$</strong></td><td></td><td></td><td></td><td></td></tr>
                <tr><td>$-1$</td><td>$-6$</td><td><strong>$12$</strong></td><td></td><td></td><td></td></tr>
                <tr><td>$0$</td><td>$1$</td><td>$7$</td><td><strong>$-5$</strong></td><td></td><td></td></tr>
                <tr><td>$0$</td><td>$1$</td><td>$9$</td><td>$2$</td><td><strong>$7$</strong></td><td></td></tr>
                <tr><td>$1$</td><td>$26$</td><td>$25$</td><td>$16$</td><td>$7$</td><td><strong>$0$</strong></td></tr>
              </tbody>
            </table>

            <p><strong>【第 2 步 · 构造插值多项式 $p(x)$ 并化简验算】</strong><br/>
            读取主对角线（加粗数字）$-6,\; 12,\; -5,\; 7,\; 0$，写出 Newton-Hermite 多项式并逐项展开：
            $$\begin{aligned}
            p(x) &= -6 + 12(x+1) - 5(x+1)^2 + 7(x+1)^2 x + 0\cdot(x+1)^2 x^2 \\
                 &= -6 + (12x + 12) - 5(x^2 + 2x + 1) + 7(x^3 + 2x^2 + x) \\
                 &= (-6 + 12 - 5) + (12 - 10 + 7)x + (-5 + 14)x^2 + 7x^3 \\
                 &= \mathbf{7x^3 + 9x^2 + 9x + 1}
            \end{aligned}$$
            <strong>验算全部 5 个条件</strong>（$p'(x) = 21x^2 + 18x + 9$）：<br/>
            • $p(-1) = -7+9-9+1 = -6$ ✓；$p'(-1) = 21-18+9 = 12$ ✓；<br/>
            • $p(0) = 1$ ✓；$p'(0) = 9$ ✓；$p(1) = 7+9+9+1 = 26$ ✓！</p>

            <p><strong>【第 3 步 · 利用插值多项式计算积分 $I$ 的近似值】</strong><br/>
            在对称区间 $[-1, 1]$ 上，奇次项 $7x^3$ 与 $9x$ 的积分均为 $0$，偶次项积分加倍：
            $$\begin{aligned}
            I = \int_{-1}^1 f(x)\,dx &\approx \int_{-1}^1 (7x^3 + 9x^2 + 9x + 1)\,dx \\
            &= 2\int_0^1 (9x^2 + 1)\,dx = 2\big[3x^3 + x\big]_0^1 = 2(3 + 1) = \mathbf{8}
            \end{aligned}$$</p>`,
          rubric: [
            '正确列出重节点 -1,-1,0,0,1 的完整差商表且各阶数值无误（8分）',
            '正确构造并展开化简得 p(x)=7x³+9x²+9x+1 且验算 5 个条件（5分）',
            '准确积分求得 I ≈ 8（5分）',
            '【防丢分提示】算 3 阶差商 f[-1,0,0,1] 时头尾节点差是 1-(-1)=2 不是 1！幸好展开后代回 5 个原始数据点可 100% 检查差商表是否算错！'
          ]
        },
        {
          id: 'e2003-s4', type: 'short', label: '五、（15分 · Ch9 3阶隐式 AM 推导）', score: 15, tags: ['Adams-Moulton'],
          question: R`对常微分方程初值问题 $y'=f(t,y)$，导出使精度尽可能高的公式 $y_{n+1}=y_n+h(\alpha f_{n+1}+\beta f_n+\gamma f_{n-1})$，并给出局部截断误差。`,
          hint: R`3 个系数代入 $y=x, x^2, x^3$（$x_n=0$），得出经典 3 阶 AM：$\alpha=\frac{5}{12}, \beta=\frac{8}{12}, \gamma=-\frac{1}{12}$！`,
          solution: R`
            <p><strong>【第 1 步 · 建立阶条件线性方程组】</strong><br/>
            利用平移不变性取 $t_n = 0$（从而 $t_{n+1}=h,\; t_{n-1}=-h$），定义误差泛函：
            $$R[y] = y(h) - y(0) - h\big[\alpha y'(h) + \beta y'(0) + \gamma y'(-h)\big]$$
            显然 $y = 1$ 时 $R[1] = 1 - 1 - 0 = 0$ 恒成立。有 3 个待定系数 $\alpha, \beta, \gamma$，令 $R[y] = 0$ 对 $y = t,\; t^2,\; t^3$ 均成立：</p>
            <ul>
              <li>$y = t$（$y' = 1$）：$h - h(\alpha + \beta + \gamma) = 0 \implies \alpha + \beta + \gamma = 1 \quad \text{(1)}$</li>
              <li>$y = t^2$（$y' = 2t$）：$h^2 - h\big[\alpha(2h) + \beta(0) + \gamma(-2h)\big] = 0 \implies 2\alpha - 2\gamma = 1 \quad \text{(2)}$</li>
              <li>$y = t^3$（$y' = 3t^2$）：$h^3 - h\big[\alpha(3h^2) + \beta(0) + \gamma(3h^2)\big] = 0 \implies 3\alpha + 3\gamma = 1 \quad \text{(3)}$</li>
            </ul>

            <p><strong>【第 2 步 · 求解系数 $\alpha, \beta, \gamma$】</strong><br/>
            由 (2)、(3) 化简得 $\alpha - \gamma = \dfrac{1}{2}$ 与 $\alpha + \gamma = \dfrac{1}{3}$：<br/>
            • 两式相加：$2\alpha = \dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6} \implies \mathbf{\alpha = \dfrac{5}{12}}$；<br/>
            • 两式相减：$-2\gamma = \dfrac{1}{2} - \dfrac{1}{3} = \dfrac{1}{6} \implies \mathbf{\gamma = -\dfrac{1}{12}}$；<br/>
            • 代回 (1) 式：$\mathbf{\beta = 1 - (\alpha + \gamma) = 1 - \dfrac{1}{3} = \dfrac{2}{3} = \dfrac{8}{12}}$。<br/>
            由此得经典的 3 阶隐式 Adams-Moulton（AM3）公式：
            $$y_{n+1} = y_n + \frac{h}{12}\big(5f_{n+1} + 8f_n - f_{n-1}\big)$$</p>

            <p><strong>【第 3 步 · 检验 $y = t^4$ 求局部截断误差】</strong><br/>
            将 $y = t^4$（$y' = 4t^3$）代入误差泛函 $R[y]$：
            $$\begin{aligned}
            R[t^4] &= h^4 - 0 - h\left[\frac{5}{12}\cdot 4h^3 + \frac{2}{3}\cdot 0 + \left(-\frac{1}{12}\right)\cdot 4(-h)^3\right] \\
            &= h^4 - \left(\frac{20}{12} + \frac{4}{12}\right)h^4 = (1 - 2)h^4 = -h^4 \neq 0
            \end{aligned}$$
            故该方法为 <strong>3 阶方法</strong>，其局部截断误差为：
            $$E = \frac{R[t^4]}{4!}y^{(4)}(\xi) = \mathbf{-\frac{1}{24}h^4 y^{(4)}(\xi)}$$
            （Taylor 展开形式为 $-\dfrac{1}{24}h^4 y^{(4)}(t_n) + O(h^5)$。）</p>`,
          rubric: [
            '正确列出对应 y=t, t², t³ 的三元一次阶条件方程组（5分）',
            '准确解得 α=5/12, β=2/3(8/12), γ=-1/12 并写出完整 AM3 公式（5分）',
            '代入 y=t⁴ 准确算出 R[t⁴]=-h⁴，除以 4! 得到局部截断误差 -(1/24)h⁴y^(4)(ξ)（5分）',
            '【防丢分提示】检验 t⁴ 时注意 γ=-1/12 与 (-h)³=-h³ 负负得正，括号内为 20/12 + 4/12 = 2，故 R[t⁴] = 1 - 2 = -1（不是正号）！'
          ]
        },
        {
          id: 'e2003-s5', type: 'short', label: '六、（12分 · 旧大纲拓展 · 最速下降法）', score: 12, tags: ['旧大纲拓展', '最速下降法'],
          question: R`<em>【旧大纲拓展】</em>采用最速下降法、精确一维优化，求解 $\min f(x,y)=5x^2+xy+y^2$，取初值 $x^{(0)}=(1,1)^T$，计算 $x^{(1)}$。`,
          hint: R`$\nabla f=(10x+y,\; x+2y)^T \implies g_0=(11,3)^T$，沿 $x^{(0)}-tg_0$ 极小化二次函数。`,
          solution: R`
            <p><strong>【第 1 步 · 计算初值点梯度与最速下降方向】</strong><br/>
            目标函数的梯度为 $\nabla f(x, y) = \left(\dfrac{\partial f}{\partial x},\; \dfrac{\partial f}{\partial y}\right)^T = (10x + y,\;\; x + 2y)^T$。<br/>
            代入初值 $x^{(0)} = (1,\; 1)^T$ 得：
            $$g^{(0)} = \nabla f(1, 1) = (10\times 1 + 1,\;\; 1 + 2\times 1)^T = (11,\; 3)^T$$
            取负梯度为最速下降搜索方向：$d^{(0)} = -g^{(0)} = (-11,\; -3)^T$。</p>

            <p><strong>【第 2 步 · 沿搜索射线精确一维搜索求最优步长 $t^*$】</strong><br/>
            令 $x(t) = x^{(0)} + t d^{(0)} = (1 - 11t,\;\; 1 - 3t)^T$，代入 $f(x, y)$ 逐项展开得一元二次函数：
            $$\begin{aligned}
            \phi(t) &= f(1-11t,\; 1-3t) = 5(1-11t)^2 + (1-11t)(1-3t) + (1-3t)^2 \\
            &= 5(1 - 22t + 121t^2) + (1 - 14t + 33t^2) + (1 - 6t + 9t^2) \\
            &= (605 + 33 + 9)t^2 + (-110 - 14 - 6)t + (5 + 1 + 1) \\
            &= 647t^2 - 130t + 7
            \end{aligned}$$
            令一阶导数为零：$\phi'(t) = 1294t - 130 = 0 \implies t^* = \dfrac{130}{1294} = \mathbf{\dfrac{65}{647}}$（因 $\phi''(t)=1294 > 0$，确为全局极小点）。</p>

            <p><strong>【第 3 步 · 计算新迭代点 $x^{(1)}$ 并作正交性验算】</strong><br/>
            $$x^{(1)} = x^{(0)} + t^* d^{(0)} = \begin{pmatrix}1 - 11\times\dfrac{65}{647} \\[8pt] 1 - 3\times\dfrac{65}{647}\end{pmatrix} = \begin{pmatrix}\dfrac{647 - 715}{647} \\[8pt] \dfrac{647 - 195}{647}\end{pmatrix} = \mathbf{\begin{pmatrix}-\dfrac{68}{647} \\[8pt] \dfrac{452}{647}\end{pmatrix}}$$
            <strong>正交验算</strong>：$\nabla f(x^{(1)}) = \dfrac{1}{647}(-680+452,\; -68+904)^T = \dfrac{1}{647}(-228,\; 836)^T$，与 $d^{(0)}=(-11,-3)^T$ 内积为 $\dfrac{1}{647}(2508 - 2508) = 0$ ✓！</p>`,
          rubric: [
            '正确求出梯度公式及初值梯度 g^(0)=(11, 3)^T、搜索方向 d^(0)=(-11, -3)^T（4分）',
            '正确展开 φ(t)=647t²-130t+7 并求得最优步长 t*=65/647（4分）',
            '准确算出 x^(1)=(-68/647, 452/647)^T（4分）',
            '【防丢分提示】精确一维搜索后，新点梯度 ∇f(x^(1)) 必与原搜索方向 d^(0) 垂直，考场可用内积为 0 快速自检是否算错分子！'
          ]
        },
        {
          id: 'e2003-s6', type: 'short', label: '七、（10分 · 证明二选一：牛顿法二阶收敛 / 扰动误差界）', score: 10, tags: ['Ch7 牛顿法证明', 'Ch2 扰动分析'],
          question: R`证明题（任选一题）：<br/>(1) 设 $f'(x^*)\neq 0$，证明求解 $f(x)=0$ 的 Newton 迭代法二阶收敛；<br/>(2) 设 $Ax^*=b,\; A\tilde{x}=b+\Delta b$，证明 $\dfrac{\|x^*-\tilde{x}\|}{\|x^*\|} \le \mathrm{Cond}(A)\dfrac{\|\Delta b\|}{\|b\|}$。`,
          hint: R`(1) 求 $\varphi'(x^*)=0$ 与 $\varphi''(x^*)=\frac{f''(x^*)}{f'(x^*)}$ 做 Taylor 展开；(2) 利用 $\|x^*-\tilde{x}\|=\|A^{-1}\Delta b\|\le \|A^{-1}\|\|\Delta b\|$ 与 $\|b\|\le \|A\|\|x^*\|$！`,
          solution: R`
            <p><strong>【证明 (1) · Newton 迭代法在单根处局部二阶收敛】</strong><br/>
            <strong>第 1 步（写出迭代函数并计算一、二阶导数）</strong>：设 $f \in C^3$ 在单根 $x^*$ 邻域内成立（$f(x^*)=0,\; f'(x^*)\neq 0$）。Newton 迭代法可写成不动点迭代 $x_{k+1} = \varphi(x_k)$，其中
            $$\varphi(x) = x - \frac{f(x)}{f'(x)}$$
            显然 $\varphi(x^*) = x^* - \dfrac{0}{f'(x^*)} = x^*$。求一阶导数：
            $$\varphi'(x) = 1 - \frac{[f'(x)]^2 - f(x)f''(x)}{[f'(x)]^2} = \frac{f(x)f''(x)}{[f'(x)]^2}$$
            代入 $x = x^*$（利用 $f(x^*)=0,\; f'(x^*)\neq 0$）得：$\mathbf{\varphi'(x^*) = 0}$。<br/>
            再对 $\varphi'(x)$ 求导得二阶导数：
            $$\varphi''(x) = \frac{\big[f'(x)f''(x)+f(x)f'''(x)\big][f'(x)]^2 - f(x)f''(x)\cdot 2f'(x)f''(x)}{[f'(x)]^4}$$
            代入 $x = x^*$（含 $f(x^*)$ 的项全为 $0$），化简得：
            $$\varphi''(x^*) = \frac{f'(x^*)f''(x^*)[f'(x^*)]^2}{[f'(x^*)]^4} = \frac{f''(x^*)}{f'(x^*)}$$</p>
            <p><strong>第 2 步（Taylor 展开取极限得收敛阶）</strong>：由 $|\varphi'(x^*)| = 0 \lt 1$ 及连续性，存在 $x^*$ 的邻域使 Newton 迭代局部收敛（$x_k \to x^*$）。将 $\varphi(x_k)$ 在 $x^*$ 处作带 Lagrange 余项的 2 阶 Taylor 展开：
            $$x_{k+1} - x^* = \varphi(x_k) - \varphi(x^*) = \varphi'(x^*)(x_k - x^*) + \frac{1}{2}\varphi''(\xi_k)(x_k - x^*)^2 = \frac{1}{2}\varphi''(\xi_k)(x_k - x^*)^2$$
            其中 $\xi_k$ 介于 $x_k$ 与 $x^*$ 之间。当 $k \to \infty$ 时 $x_k \to x^*$，从而 $\xi_k \to x^*$，两边取绝对值并除以 $|x_k - x^*|^2$ 取极限：
            $$\lim_{k\to\infty}\frac{|x_{k+1} - x^*|}{|x_k - x^*|^2} = \frac{1}{2}|\varphi''(x^*)| = \left|\frac{f''(x^*)}{2f'(x^*)}\right|$$
            故当 $f''(x^*) \neq 0$ 时，Newton 迭代法严格<strong>二阶收敛</strong>（若恰有 $f''(x^*) = 0$，则收敛阶至少为 3 阶）。$\blacksquare$</p>

            <hr/>
            <p><strong>【证明 (2) · 线性方程组右端项扰动误差界】</strong><br/>
            假设 $A$ 非奇异且 $b \neq 0$（从而精确解 $x^* \neq 0$），取相容的向量范数与矩阵算子范数 $\|\cdot\|$：<br/>
            <strong>第 1 步（估计绝对误差 $\|x^* - \tilde{x}\|$ 的上界）</strong>：将 $A\tilde{x} = b + \Delta b$ 减去 $Ax^* = b$ 得
            $$A(\tilde{x} - x^*) = \Delta b \implies \tilde{x} - x^* = A^{-1}\Delta b$$
            两边取范数，由矩阵与向量范数的相容性得：
            $$\|x^* - \tilde{x}\| = \|A^{-1}\Delta b\| \le \|A^{-1}\|\cdot\|\Delta b\| \qquad \text{(1)}$$
            <strong>第 2 步（估计 $\|x^*\|$ 的下界）</strong>：由 $b = Ax^*$ 两边取范数并利用相容性得：
            $$\|b\| = \|Ax^*\| \le \|A\|\cdot\|x^*\| \implies \frac{1}{\|x^*\|} \le \frac{\|A\|}{\|b\|} \qquad \text{(2)}$$
            <strong>第 3 步（合并两式得证）</strong>：将非负不等式 (1) 与 (2) 两边相乘，并代入条件数定义 $\mathrm{Cond}(A) = \|A\|\cdot\|A^{-1}\|$：
            $$\frac{\|x^* - \tilde{x}\|}{\|x^*\|} \le \|A\|\cdot\|A^{-1}\|\cdot\frac{\|\Delta b\|}{\|b\|} = \mathrm{Cond}(A)\frac{\|\Delta b\|}{\|b\|}$$
            证毕。$\blacksquare$</p>`,
          rubric: [
            '选 (1)：正确求出 φ\'(x)=f(x)f\'\'(x)/[f\'(x)]² 得 φ\'(x*)=0（4分）；正确算出 φ\'\'(x*)=f\'\'(x*)/f\'(x*)（2分）；Taylor 展开并取极限给出渐近误差常数 |f\'\'(x*)/(2f\'(x*))|（4分）',
            '选 (2)：由相容性证出 ||x*-x̃||≤||A^{-1}||||Δb||（4分）；由 b=Ax* 证出 1/||x*||≤||A||/||b||（3分）；两式相乘并引用 Cond(A)=||A||||A^{-1}|| 证毕（3分）',
            '【防丢分提示】考场时间紧张时强烈推荐选 (2)，仅 5 行推演、绝无求导笔误风险！若选 (1) 务必补充交代“当 f\'\'(x*)=0 时至少三阶收敛”体现严谨性！'
          ]
        }
      ]
    },

    // ==================== 2004年12月26日（含官方答案） ====================
    {
      id: 'exam-2004',
      year: 2004,
      sortKey: 2004.12,
      yearBadge: '2004 ★官答',
      era: '2000-2009',
      title: '2004年12月26日《计算方法 B》真题（含官方答案）',
      subtitle: '来源：《2001–2019真题.pdf》P10–P15 · 含完整官方标准答案',
      examDate: '2004年12月26日',
      hasOfficialAns: true,
      hasLegacyTopic: true,
      part1Title: '第 1–8 题：填空与判断（概念与速算）',
      part2Title: '第 9–14 题：计算与解答题',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2004-f1', type: 'fill', label: '第 1 题（4分）', score: 4, tags: ['Ch1 浮点运算'],
          question: R`$e=2.718281828\dots,\; e^{10}=22026.46579\dots$，在 $F(10,8,-8,8)$ 中 $fl(e)=\underline{\qquad}$，$fl(e^{10})=\underline{\qquad}$，$fl(e)+fl(e^{10})=\underline{\qquad}$。`,
          answerDisplay: '$0.27182818\\mathrm{E}1$，$0.22026466\\mathrm{E}5$，$0.22029184\\mathrm{E}5$',
          accept: ['0.27182818e1,0.22026466e5,0.22029184e5'],
          solution: R`
            <p><strong>官方标准答案与完整浮点运算步骤</strong>（8 位十进制规格化尾数，四舍五入）：<br/>
            • <strong>第 1 空</strong>：$e = 0.2718281828\dots\times 10^1$，第 9 位尾数为 $2 \lt 5$ 舍去，得 $\mathbf{fl(e) = 0.27182818\mathrm{E}1}$。<br/>
            • <strong>第 2 空</strong>：$e^{10} = 0.2202646579\dots\times 10^5$，第 9 位尾数为 $7 \ge 5$ 进位，得 $\mathbf{fl(e^{10}) = 0.22026466\mathrm{E}5}$。<br/>
            • <strong>第 3 空（对阶 $\to$ 尾数相加 $\to$ 规格化舍入）</strong>：<br/>
              ① 阶差 $5 - 1 = 4$，小阶向大阶看齐，将 $fl(e)$ 尾数右移 4 位：$0.27182818\mathrm{E}1 = 0.000027182818\mathrm{E}5$；<br/>
              ② 尾数相加：$0.22026466 + 0.000027182818 = 0.220291842818$；<br/>
              ③ 按 8 位尾数四舍五入（第 9 位 $2 \lt 5$ 舍去），且首位 $2 \neq 0$ 已规格化，得 $\mathbf{0.22029184\mathrm{E}5}$。</p>`
        },
        {
          id: 'e2004-f2', type: 'fill', label: '第 2 题（4分 · 判断）', score: 4, tags: ['Ch2 LU存在条件'],
          question: R`若矩阵 $A$ 非奇异，则总可以作三角分解 $A=LU$（$L$ 下三角，$U$ 单位上三角）。此命题是否正确？（填“是”或“否”）______。`,
          answerDisplay: '否',
          accept: ['否'],
          solution: R`
            <p><strong>官方标准答案：否</strong>。<br/>
            <strong>理论依据</strong>：矩阵 $A$ 存在唯一 Crout/Doolittle 三角分解 $A = LU$ 的充要条件是 $A$ 的<strong>前 $n-1$ 个顺序主子式全部非零</strong>（即 $\Delta_k \neq 0,\; k=1,\dots,n-1$），仅要求 $A$ 非奇异（$\det A = \Delta_n \neq 0$）是不够的。<br/>
            <strong>最简反例</strong>：$A = \begin{pmatrix}0 & 1 \\ 1 & 0\end{pmatrix}$，$\det(A) = -1 \neq 0$（非奇异），但一阶顺序主子式 $\Delta_1 = 0$，若 $A=LU$ 则 $a_{11} = l_{11}\cdot 1 = 0 \implies l_{11}=0$，于是第 1 行必全为 $0$，与 $a_{12}=1$ 矛盾！必须先换行（$PA=LU$）才能分解。</p>`
        },
        {
          id: 'e2004-f3', type: 'fill', label: '第 3 题（4分 · 判断）', score: 4, tags: ['Ch4 三次样条定义'],
          question: R`$S(t)$ 是三次样条插值函数，在内节点处 $S'(t), S''(t)$ 和 $S'''(t)$ 均连续。此结论是否正确？（填“是”或“否”）______。`,
          answerDisplay: '否',
          accept: ['否'],
          solution: R`
            <p><strong>官方标准答案：否</strong>。<br/>
            <strong>理论依据</strong>：三次样条函数要求在每个子区间上是次数不超过 3 的多项式，且在整体区间 $[a, b]$ 上属于 $C^2[a, b]$，即在内节点处仅保证 $S(t),\; S'(t),\; S''(t)$ 连续；而三阶导数 $S'''(t)$ 是分段常数函数，在内节点处<strong>允许发生跳跃间断</strong>（若 $S'''(t)$ 也连续，则它在整个区间上为同一常数，整个样条就退化成单一全局三次多项式，失去分段样条的意义！）。</p>`
        },
        {
          id: 'e2004-f4', type: 'fill', label: '第 4 题（Jacobi 步数估计）', score: 6, tags: ['Ch3 事后/事前误差估计'],
          question: R`解 $\begin{pmatrix}5&2&1\\2&5&1\\1&1&4\end{pmatrix}x=\begin{pmatrix}1\\1\\1\end{pmatrix}$ 的 Jacobi 迭代收敛，取 $x^{(0)}=(0,0,0)^T$，迭代 $k=\underline{\quad}$ 步将满足 $\|x^{(k)}-x^*\|_\infty \le 10^{-4}$。（$\lg 2=0.3010,\; \lg 3=0.4771$）`,
          answerDisplay: '$18$',
          accept: ['18'],
          solution: R`
            <p><strong>官方标准答案与完整推算</strong>：<br/>
            ① <strong>构造 Jacobi 迭代矩阵 $J$ 并求范数 $q = \|J\|_\infty$</strong>：取 $D = \mathrm{diag}(5, 5, 4)$，则
            $$J = I - D^{-1}A = \begin{pmatrix}0 & -2/5 & -1/5 \\ -2/5 & 0 & -1/5 \\ -1/4 & -1/4 & 0\end{pmatrix}$$
            各行绝对值和依次为 $\frac{3}{5},\; \frac{3}{5},\; \frac{1}{2}$，故 $q = \|J\|_\infty = \dfrac{3}{5} = 0.6 \lt 1$。<br/>
            ② <strong>算第 1 步迭代 $x^{(1)}$ 与初步差</strong>：因 $x^{(0)} = (0,0,0)^T$，故 $x^{(1)} = D^{-1}b = \left(\dfrac{1}{5},\; \dfrac{1}{5},\; \dfrac{1}{4}\right)^T$，得
            $$\|x^{(1)} - x^{(0)}\|_\infty = \max\left\{\frac{1}{5},\; \frac{1}{5},\; \frac{1}{4}\right\} = \frac{1}{4}$$
            ③ <strong>代入事前误差估计公式解步数 $k$</strong>：
            $$\|x^{(k)} - x^*\|_\infty \le \frac{q^k}{1-q}\|x^{(1)} - x^{(0)}\|_\infty = \frac{(0.6)^k}{1 - 0.6}\cdot\frac{1}{4} = \frac{5}{8}(0.6)^k \le 10^{-4}$$
            即 $(0.6)^k \le \dfrac{8}{5}\times 10^{-4} = 16\times 10^{-5}$。两边取常用对数 $\lg$（注意 $\lg 0.6 = \lg\frac{3}{5} = \lg 3 - (1 - \lg 2) = 0.4771 - 0.6990 = -0.2219 \lt 0$，不等号反向！）：
            $$k \ge \frac{\lg(16\times 10^{-5})}{\lg 0.6} = \frac{4\lg 2 - 5}{-0.2219} = \frac{4\times 0.3010 - 5}{-0.2219} = \frac{-3.7960}{-0.2219} \approx 17.107$$
            向上取最小正整数得 $\mathbf{k = 18}$。</p>`
        },
        {
          id: 'e2004-f5', type: 'fill', label: '第 5 题（6分）', score: 6, tags: ['Ch4 差商求导'],
          question: R`若 $f(x)$ 二阶导数存在，则 $\dfrac{d^2}{dx^2}f[a,b,x] = \underline{\qquad}$。`,
          answerDisplay: '$2f[a,b,x,x,x]$',
          accept: ['2f[a,b,x,x,x]'],
          solution: R`
            <p><strong>官方标准答案与逐阶求导推导</strong>：<br/>
            • <strong>一阶导数</strong>：由差商递推定义与重节点差商的极限定义，
            $$\frac{d}{dx}f[a,b,x] = \lim_{h\to 0}\frac{f[a,b,x+h] - f[a,b,x]}{h} = \lim_{h\to 0}f[a,b,x,x+h] = f[a,b,x,x]$$
            • <strong>二阶导数</strong>：对 $f[a,b,x,x]$ 再次按导数定义拆项（加减过渡项 $f[a,b,x,x+h]$）：
            $$\begin{aligned}
            \frac{d^2}{dx^2}f[a,b,x] &= \lim_{h\to 0}\frac{f[a,b,x+h,x+h] - f[a,b,x,x]}{h} \\
            &= \lim_{h\to 0}\left(\frac{f[a,b,x+h,x+h] - f[a,b,x,x+h]}{h} + \frac{f[a,b,x,x+h] - f[a,b,x,x]}{h}\right) \\
            &= \lim_{h\to 0}\big(f[a,b,x,x+h,x+h] + f[a,b,x,x,x+h]\big) = \mathbf{2f[a,b,x,x,x]}
            \end{aligned}$$
            （一般规律：$\dfrac{d^k}{dx^k}f[a,b,x] = k!\,f[a,b,\underbrace{x,\dots,x}_{k+1\text{个}}]$。）</p>`
        },
        {
          id: 'e2004-f6', type: 'fill', label: '第 6 题（6分）', score: 6, tags: ['Ch6 插值求积系数和'],
          question: R`插值求积公式 $Q(f)=\sum_{i=0}^n A_i f(x_i)$ 中 $A_i=\int_a^b l_i(x)dx$，则 $\displaystyle\sum_{i=0}^n A_i = \underline{\qquad}$。`,
          answerDisplay: '$b - a$',
          accept: ['b-a'],
          solution: R`
            <p><strong>官方标准答案与两种证法</strong>：<br/>
            • <strong>法一（利用 Lagrange 基函数单位分解）</strong>：因 $\sum_{i=0}^n l_i(x) \equiv 1$，故
            $$\sum_{i=0}^n A_i = \sum_{i=0}^n \int_a^b l_i(x)\,dx = \int_a^b \left(\sum_{i=0}^n l_i(x)\right)dx = \int_a^b 1\,dx = \mathbf{b - a}$$
            • <strong>法二（利用代数精度）</strong>：任意插值型求积公式至少具有 $n \ge 0$ 次代数精度，故对常函数 $f(x) \equiv 1$ 精确成立，代入立得 $\sum_{i=0}^n A_i \cdot 1 = \int_a^b 1\,dx = \mathbf{b - a}$。</p>`
        },
        {
          id: 'e2004-f7', type: 'fill', label: '第 7 题（6分）', score: 6, tags: ['Ch6 带导数求积'],
          question: R`求积公式 $\displaystyle\int_{-1}^1 f(x)dx \approx [f(1)+f(-1)] - \frac{1}{3}[f'(1)-f'(-1)]$ 具有 ______ 阶代数精度，误差为 ______。`,
          answerDisplay: '$3$，$\\dfrac{2}{45}f^{(4)}(\\xi)\\;(\\xi\\in(-1,1))$',
          accept: ['3,2/45f^(4)(xi)'],
          solution: R`
            <p><strong>官方标准答案与完整推算</strong>：<br/>
            ① <strong>逐次检验幂函数 $1, x, x^2, x^3, x^4$ 确定代数精度</strong>：<br/>
            • $f=1$：左 $= 2$，右 $= (1+1) - 0 = 2$ ✓<br/>
            • $f=x$：左 $= 0$，右 $= (1-1) - \frac{1}{3}(1-1) = 0$ ✓<br/>
            • $f=x^2$：左 $= \frac{2}{3}$，右 $= (1+1) - \frac{1}{3}(2 - (-2)) = 2 - \frac{4}{3} = \frac{2}{3}$ ✓<br/>
            • $f=x^3$：左 $= 0$，右 $= (1-1) - \frac{1}{3}(3-3) = 0$ ✓<br/>
            • $f=x^4$：左 $= \int_{-1}^1 x^4 dx = \dfrac{2}{5}$，右 $= (1+1) - \dfrac{1}{3}(4 - (-4)) = 2 - \dfrac{8}{3} = -\dfrac{2}{3} \neq \dfrac{2}{5}$ ✗<br/>
            故该求积公式具有 <strong>3</strong> 阶代数精度。<br/>
            ② <strong>用重节点 Hermite 余项积分推导误差</strong>：该公式正是以 $-1, -1, 1, 1$ 为节点的 3 次 Hermite 插值型求积公式，其插值余项为 $R(x) = \dfrac{f^{(4)}(\xi_x)}{4!}(x+1)^2(x-1)^2 = \dfrac{f^{(4)}(\xi_x)}{24}(x^2-1)^2$。因 $(x^2-1)^2 \ge 0$ 在 $[-1,1]$ 恒不变号，由积分中值定理存在 $\xi \in (-1, 1)$ 使：
            $$E(f) = \frac{f^{(4)}(\xi)}{24}\int_{-1}^1 (x^4 - 2x^2 + 1)\,dx = \frac{f^{(4)}(\xi)}{24}\cdot 2\left(\frac{1}{5}-\frac{2}{3}+1\right) = \frac{f^{(4)}(\xi)}{24}\cdot\frac{16}{15} = \mathbf{\frac{2}{45}f^{(4)}(\xi)},\quad \xi\in(-1,1)$$</p>`
        },
        {
          id: 'e2004-f8', type: 'fill', label: '第 8 题（6分）', score: 6, tags: ['Ch9 多步法变步长'],
          question: R`3 阶 AB 方法 $y_{i+1}=y_i+\frac{h}{12}(23f_i-16f_{i-1}+5f_{i-2})$ 步长减半重新算 $y_{i+1/2}$ 时，需用到哪几个 $f$ 值 ______；若用插值法算新 $f$ 值，需用哪几个原步长点的 $f$ 值 ______。`,
          answerDisplay: '$f_i,\\; f_{i-1/2},\\; f_{i-1}$；$f_i,\\; f_{i-1},\\; f_{i-2},\\; f_{i-3}$',
          accept: ['fi,fi-1/2,fi-1'],
          solution: R`
            <p><strong>官方标准答案与原理解析</strong>：<br/>
            • <strong>第 1 空</strong>：将步长 $h$ 减半为 $\tilde{h} = h/2$ 后，从 $t_i$ 前进一步到 $t_{i+1/2} = t_i + \frac{h}{2}$，3 阶 AB 公式中所需的三个后向节点变为 $t_i,\; t_i - \frac{h}{2},\; t_i - h$，即公式改写为：
            $$y_{i+1/2} = y_i + \frac{h/2}{12}\big(23 f_i - 16 f_{i-1/2} + 5 f_{i-1}\big)$$
            因此需要用到三个导数值：$\mathbf{f_i,\;\; f_{i-1/2},\;\; f_{i-1}}$。<br/>
            • <strong>第 2 空</strong>：其中 $f_i$ 与 $f_{i-1}$ 是原网格已算出的点，只有新点 $f_{i-1/2}$ 缺失。为保证步长减半后不降低 3 阶 AB 方法原有的 $O(h^4)$ 局部截断精度，用插值多项式计算 $f_{i-1/2}$ 时需使插值误差达到 $O(h^4)$（即构造 3 次插值多项式），因此需要 4 个已有网格点上的导数值：$\mathbf{f_i,\;\; f_{i-1},\;\; f_{i-2},\;\; f_{i-3}}$。</p>`
        }
      ],
      shortQuestions: [
        {
          id: 'e2004-s1', type: 'short', label: '9、（10分 · Ch2 4×4 Crout 解矩阵方程）', score: 10, tags: ['Crout分解', '官方答案'],
          question: R`将矩阵方程系数矩阵作 Crout 分解（$L$ 下三角，$U$ 单位上三角）并求解：
          $$\begin{pmatrix}2&0&1&3\\4&3&1&7\\2&-3&6&4\\6&6&5&18\end{pmatrix}\begin{pmatrix}x_1&y_1\\x_2&y_2\\x_3&y_3\\x_4&y_4\end{pmatrix}=\begin{pmatrix}4&0\\25&1\\-9&1\\60&-1\end{pmatrix}$$`,
          hint: R`先做 Gauss 消元得 Doolittle 分解，再把 $U$ 的对角元 $(2,3,4,5)$ 移入 $L$ 即可秒出 Crout！`,
          solution: R`
            <p><strong>【第 1 步 · 按 Crout 递推公式完成 4×4 矩阵分解 $A = LU$】</strong><br/>
            （$L$ 为下三角阵，$U$ 为单位上三角阵，按列 $L$、行 $U$ 交替计算）：</p>
            <ul>
              <li><strong>$k = 1$</strong>：$L$ 第 1 列 $l_{i1} = a_{i1} \implies (2,\; 4,\; 2,\; 6)^T$；<br/>
                $U$ 第 1 行 $u_{1j} = a_{1j}/l_{11} \implies \left(1,\;\; 0,\;\; \dfrac{1}{2},\;\; \dfrac{3}{2}\right)$。</li>
              <li><strong>$k = 2$</strong>：$L$ 第 2 列 $l_{i2} = a_{i2} - l_{i1}u_{12}$（因 $u_{12}=0$ 直接取 $a_{i2}$）：
                $$l_{22} = 3,\qquad l_{32} = -3,\qquad l_{42} = 6$$
                $U$ 第 2 行 $u_{2j} = (a_{2j} - l_{21}u_{1j})/l_{22}$：
                $$u_{23} = \frac{1 - 4(1/2)}{3} = -\frac{1}{3},\qquad u_{24} = \frac{7 - 4(3/2)}{3} = \frac{1}{3}$$</li>
              <li><strong>$k = 3$</strong>：$L$ 第 3 列 $l_{i3} = a_{i3} - l_{i1}u_{13} - l_{i2}u_{23}$：
                $$l_{33} = 6 - 2\!\left(\frac{1}{2}\right) - (-3)\!\left(-\frac{1}{3}\right) = 6 - 1 - 1 = 4$$
                $$l_{43} = 5 - 6\!\left(\frac{1}{2}\right) - 6\!\left(-\frac{1}{3}\right) = 5 - 3 + 2 = 4$$
                $U$ 第 3 行 $u_{34} = (a_{34} - l_{31}u_{14} - l_{32}u_{24})/l_{33}$：
                $$u_{34} = \frac{4 - 2(3/2) - (-3)(1/3)}{4} = \frac{4 - 3 + 1}{4} = \frac{1}{2}$$</li>
              <li><strong>$k = 4$</strong>：$L$ 第 4 列 $l_{44} = a_{44} - l_{41}u_{14} - l_{42}u_{24} - l_{43}u_{34}$：
                $$l_{44} = 18 - 6\!\left(\frac{3}{2}\right) - 6\!\left(\frac{1}{3}\right) - 4\!\left(\frac{1}{2}\right) = 18 - 9 - 2 - 2 = 5$$</li>
            </ul>
            <p>由此得官方标准分解结果：
            $$L = \begin{pmatrix}2 & 0 & 0 & 0 \\ 4 & 3 & 0 & 0 \\ 2 & -3 & 4 & 0 \\ 6 & 6 & 4 & 5\end{pmatrix},\qquad U = \begin{pmatrix}1 & 0 & 1/2 & 3/2 \\ 0 & 1 & -1/3 & 1/3 \\ 0 & 0 & 1 & 1/2 \\ 0 & 0 & 0 & 1\end{pmatrix}$$</p>

            <p><strong>【第 2 步 · 显式前代解 $LZ = B$（分两列求解）】</strong><br/>
            记右端两列为 $b_1 = (4, 25, -9, 60)^T$、$b_2 = (0, 1, 1, -1)^T$，中间向量为 $z^{(1)}, z^{(2)}$：<br/>
            • <strong>第 1 列 $Lz^{(1)} = b_1$</strong>：
              $$z_1^{(1)} = \frac{4}{2} = 2,\qquad z_2^{(1)} = \frac{25 - 4(2)}{3} = \frac{17}{3}$$
              $$z_3^{(1)} = \frac{-9 - 2(2) - (-3)(17/3)}{4} = \frac{-9 - 4 + 17}{4} = 1$$
              $$z_4^{(1)} = \frac{60 - 6(2) - 6(17/3) - 4(1)}{5} = \frac{60 - 12 - 34 - 4}{5} = 2$$
              得 $z^{(1)} = \left(2,\;\; \dfrac{17}{3},\;\; 1,\;\; 2\right)^T$。<br/>
            • <strong>第 2 列 $Lz^{(2)} = b_2$</strong>：
              $$z_1^{(2)} = \frac{0}{2} = 0,\qquad z_2^{(2)} = \frac{1 - 4(0)}{3} = \frac{1}{3}$$
              $$z_3^{(2)} = \frac{1 - 2(0) - (-3)(1/3)}{4} = \frac{2}{4} = \frac{1}{2}$$
              $$z_4^{(2)} = \frac{-1 - 6(0) - 6(1/3) - 4(1/2)}{5} = \frac{-1 - 2 - 2}{5} = -1$$
              得 $z^{(2)} = \left(0,\;\; \dfrac{1}{3},\;\; \dfrac{1}{2},\;\; -1\right)^T$。</p>

            <p><strong>【第 3 步 · 显式回代解 $Ux = z^{(1)}$ 与 $Uy = z^{(2)}$】</strong><br/>
            • <strong>第 1 列 $Ux = z^{(1)}$</strong>：
              $$x_4 = 2,\qquad x_3 = 1 - \frac{1}{2}(2) = 0$$
              $$x_2 = \frac{17}{3} - \left(-\frac{1}{3}\right)(0) - \frac{1}{3}(2) = \frac{15}{3} = 5$$
              $$x_1 = 2 - 0 - \frac{1}{2}(0) - \frac{3}{2}(2) = 2 - 3 = -1$$
              得 $\mathbf{x = (-1,\;\; 5,\;\; 0,\;\; 2)^T}$。<br/>
            • <strong>第 2 列 $Uy = z^{(2)}$</strong>：
              $$y_4 = -1,\qquad y_3 = \frac{1}{2} - \frac{1}{2}(-1) = 1$$
              $$y_2 = \frac{1}{3} - \left(-\frac{1}{3}\right)(1) - \frac{1}{3}(-1) = \frac{1+1+1}{3} = 1$$
              $$y_1 = 0 - 0 - \frac{1}{2}(1) - \frac{3}{2}(-1) = -\frac{1}{2} + \frac{3}{2} = 1$$
              得 $\mathbf{y = (1,\;\; 1,\;\; 1,\;\; -1)^T}$。</p>

            <p><strong>【第 4 步 · 代回原方程验算】</strong><br/>
            • $Ax = (-2+0+0+6,\;\; -4+15+0+14,\;\; -2-15+0+8,\;\; -6+30+0+36)^T = (4,\; 25,\; -9,\; 60)^T = b_1$ ✓<br/>
            • $Ay = (2+0+1-3,\;\; 4+3+1-7,\;\; 2-3+6-4,\;\; 6+6+5-18)^T = (0,\; 1,\; 1,\; -1)^T = b_2$ ✓</p>`,
          rubric: [
            '正确完成 4×4 Crout 分解，下三角阵 L 与单位上三角阵 U 各元素全部准确（5分）',
            '显式前代求得两列中间向量 z^(1)=(2,17/3,1,2)^T 与 z^(2)=(0,1/3,1/2,-1)^T（2分）',
            '显式回代求得两列最终解 x=(-1,5,0,2)^T、y=(1,1,1,-1)^T 并代回验算（3分）',
            '【防丢分提示】解矩阵方程时两列共用同一个 L 和 U，只需分解一次！前代时分数 17/3 别急着化小数，保持分数会在后几步恰好约成整数！'
          ]
        },
        {
          id: 'e2004-s2', type: 'short', label: '10、（Ch4 反插值求根）', score: 10, tags: ['反插值法', '官方答案'],
          question: R`用插值法求通过下表全部数据点的函数 $f(x)$ 在 2 与 3 之间的根的近似值：
          <table class="data-table" style="max-width:420px;"><thead><tr><th>$x$</th><th>$1.0000$</th><th>$2.0000$</th><th>$3.0000$</th><th>$4.0000$</th></tr></thead><tbody><tr><td>$f(x)$</td><td>$-1.5000$</td><td>$-0.2000$</td><td>$0.3000$</td><td>$0.7000$</td></tr></tbody></table>`,
          hint: R`把 $y$ 当自变量、$x=\phi(y)$ 当因变量构造 3 次反插值多项式，求 $\phi(0)$！`,
          solution: R`
            <p><strong>【第 1 步 · 反插值法建模】</strong><br/>
            由数据表可见 $f(2) = -0.2 \lt 0,\; f(3) = 0.3 > 0$，且函数值 $y_i = f(x_i)$ 在 4 个节点上严格单调递增（$-1.5 \lt -0.2 \lt 0.3 \lt 0.7$），故存在单值反函数 $x = \phi(y)$。求 $f(x^*) = 0$ 的根即求 $x^* = \phi(0)$。<br/>
            将 $(y_i, x_i)$ 视为插值数据对：$(-1.5,\; 1),\; (-0.2,\; 2),\; (0.3,\; 3),\; (0.7,\; 4)$，构造通过全部 4 个点的 3 次反插值多项式 $L_3(y)$，再代入 $y = 0$。</p>

            <p><strong>【第 2 步 · 方法一：Lagrange 反插值直接求 $L_3(0)$（同官方答案）】</strong><br/>
            $$L_3(0) = \sum_{i=0}^3 x_i \prod_{j\neq i}\frac{0 - y_j}{y_i - y_j}$$
            逐项写出分子、分母并计算至小数点后 5 位：<br/>
            • 第 1 项（$y_0=-1.5,\; x_0=1$）：
            $$1 \times \frac{(0.2)(-0.3)(-0.7)}{(-1.5+0.2)(-1.5-0.3)(-1.5-0.7)} = \frac{0.042}{(-1.3)(-1.8)(-2.2)} = \frac{0.042}{-5.148} \approx -0.00816$$
            • 第 2 项（$y_1=-0.2,\; x_1=2$）：
            $$2 \times \frac{(1.5)(-0.3)(-0.7)}{(-0.2+1.5)(-0.2-0.3)(-0.2-0.7)} = 2\times\frac{0.315}{(1.3)(-0.5)(-0.9)} = \frac{0.630}{0.585} = \frac{14}{13} \approx 1.07692$$
            • 第 3 项（$y_2=0.3,\; x_2=3$）：
            $$3 \times \frac{(1.5)(0.2)(-0.7)}{(0.3+1.5)(0.3+0.2)(0.3-0.7)} = 3\times\frac{-0.210}{(1.8)(0.5)(-0.4)} = \frac{-0.630}{-0.360} = \frac{7}{4} = 1.75000$$
            • 第 4 项（$y_3=0.7,\; x_3=4$）：
            $$4 \times \frac{(1.5)(0.2)(-0.3)}{(0.7+1.5)(0.7+0.2)(0.7-0.3)} = 4\times\frac{-0.090}{(2.2)(0.9)(0.4)} = \frac{-0.360}{0.792} = -\frac{5}{11} \approx -0.45455$$
            四项相加得：
            $$x^* \approx L_3(0) = -0.00816 + 1.07692 + 1.75000 - 0.45455 = 2.36421 \approx \mathbf{2.3642}$$</p>

            <p><strong>【第 3 步 · 方法二：Newton 反插值差商表复核（双重保险）】</strong><br/>
            以 $y$ 为自变量、$x=\phi(y)$ 为函数值列完整差商表：</p>
            <table class="data-table">
              <thead><tr><th>$y_i$</th><th>0 阶 $\phi[y_i]$</th><th>1 阶差商</th><th>2 阶差商</th><th>3 阶差商</th></tr></thead>
              <tbody>
                <tr><td>$-1.5$</td><td><strong>$1$</strong></td><td></td><td></td><td></td></tr>
                <tr><td>$-0.2$</td><td>$2$</td><td><strong>$\dfrac{10}{13}\approx 0.76923$</strong></td><td></td><td></td></tr>
                <tr><td>$0.3$</td><td>$3$</td><td>$2$</td><td><strong>$\dfrac{80}{117}\approx 0.68376$</strong></td><td></td></tr>
                <tr><td>$0.7$</td><td>$4$</td><td>$\dfrac{5}{2}=2.5$</td><td>$\dfrac{5}{9}\approx 0.55556$</td><td><strong>$-\dfrac{25}{429}\approx -0.05828$</strong></td></tr>
              </tbody>
            </table>
            <p>代入 $y = 0$：
            $$\begin{aligned}
            N_3(0) &= 1 + \frac{10}{13}(1.5) + \frac{80}{117}(1.5)(0.2) - \frac{25}{429}(1.5)(0.2)(-0.3) \\
            &= 1 + 1.15385 + 0.20513 + 0.00524 = 2.36422 \approx \mathbf{2.3642}
            \end{aligned}$$
            两种方法完全一致，故 $f(x)$ 在 $(2, 3)$ 间的根近似为 $\mathbf{x^* \approx 2.3642}$。</p>`,
          rubric: [
            '正确将 y 作为自变量、x=φ(y) 作为因变量建立反插值模型，并说明求根即求 φ(0)（3分）',
            '正确写出 4 点 Lagrange（或 Newton 差商表）反插值表达式（4分）',
            '逐项计算无误，最终求得 x* ≈ 2.3642（3分）',
            '【防丢分提示】千万不要先对 y=f(x) 做三次插值再手解三次方程——反插值直接把 y 当自变量代 y=0，一步出根！计算时注意每个括号里的正负号（0 - y_j = -y_j）！'
          ]
        },
        {
          id: 'e2004-s3', type: 'short', label: '11、（10分 · Ch6 复化梯形求 ln2 步长设计）', score: 10, tags: ['复化梯形', '官方答案'],
          question: R`利用 $\displaystyle\int_1^4 \frac{1}{x}dx$ 计算 $\ln 2$，采用复化梯形公式，要使结果至少有 5 位有效数字，步长 $h$ 应如何取？给出计算公式与误差估计。`,
          hint: R`注意 $\ln 2 = \frac{1}{2}\int_1^4 \frac{1}{x}dx \in (0.1, 1)$，5 位有效数字要求 $|\text{误差}| \le 0.5\times 10^{-5}$！`,
          solution: R`
            <p><strong>【第 1 步 · 建立 $\ln 2$ 与定积分的精确关系】</strong><br/>
            直接积分得 $\displaystyle\int_1^4 \frac{1}{x}\,dx = \big[\ln x\big]_1^4 = \ln 4 - \ln 1 = 2\ln 2$，从而
            $$\ln 2 = \frac{1}{2}\int_1^4 \frac{1}{x}\,dx$$
            记被积函数 $f(x) = \dfrac{1}{x}$，积分区间 $[a, b] = [1, 4]$（区间长度 $b - a = 3$）。</p>

            <p><strong>【第 2 步 · 将“5 位有效数字”转化为绝对误差限 $\varepsilon$】</strong><br/>
            因为 $e^{1/2} \approx 1.65 \lt 2 \lt e \approx 2.72$，可知 $\ln 2 \approx 0.69315 \in [0.1, 1)$，其科学记数法为 $0.69315\dots\times 10^0$（首位有效数字位于小数点后第 1 位，即 $m = 0$）。<br/>
            由有效数字定义，要使近似值至少具有 $k = 5$ 位有效数字，其绝对误差必须满足：
            $$|\ln 2 - \widehat{\ln 2}| \le \frac{1}{2}\times 10^{m-k} = \frac{1}{2}\times 10^{-5}$$</p>

            <p><strong>【第 3 步 · 套用复化梯形公式余项确定步长 $h$ 与等分数 $n$】</strong><br/>
            将 $[1, 4]$ 等分为 $n$ 份，步长 $h = \dfrac{4-1}{n} = \dfrac{3}{n}$，节点 $x_i = 1 + ih\;(i=0,1,\dots,n)$。复化梯形公式 $T_n$ 的截断误差为：
            $$E_T = \int_1^4 \frac{1}{x}\,dx - T_n = -\frac{b-a}{12}h^2 f''(\xi) = -\frac{3}{12}h^2 f''(\xi) = -\frac{1}{4}h^2 f''(\xi),\qquad \xi \in (1, 4)$$
            计算二阶导数上界：$f'(x) = -x^{-2}$，$\;f''(x) = \dfrac{2}{x^3}$ 在 $[1, 4]$ 上单调递减，故
            $$\max_{x\in[1, 4]} |f''(x)| = |f''(1)| = 2$$
            因此 $\ln 2$ 的近似值 $\dfrac{1}{2}T_n$ 的绝对误差满足：
            $$\left|\ln 2 - \frac{1}{2}T_n\right| = \frac{1}{2}\cdot\frac{1}{4}h^2 |f''(\xi)| \le \frac{1}{8}h^2 \cdot 2 = \frac{1}{4}h^2$$
            令误差界满足精度要求：
            $$\frac{1}{4}h^2 \le \frac{1}{2}\times 10^{-5} \implies h^2 \le 2\times 10^{-5} \implies h \le \sqrt{20}\times 10^{-3} \approx 0.004472$$
            于是等分数 $n = \dfrac{3}{h} \ge \dfrac{3}{0.004472} \approx 670.82$。为便于计算且保证整除，取 $\mathbf{n = 750}$，对应步长 $\mathbf{h = \dfrac{3}{750} = 0.004}$（取最小整数 $n=671,\; h=3/671$ 亦满足要求）。</p>

            <p><strong>【第 4 步 · 写出完整计算公式与误差估计】</strong><br/>
            • <strong>计算公式</strong>（$h = 0.004,\; n = 750$）：
            $$\ln 2 \approx \frac{1}{2}T_{750} = \frac{h}{4}\left[f(1) + 2\sum_{i=1}^{749}f(1+ih) + f(4)\right] = \mathbf{\frac{h}{4}\left[1 + 2\sum_{i=1}^{749}\frac{1}{1+ih} + \frac{1}{4}\right]}$$
            • <strong>误差估计</strong>：
            $$|E| = \left|\ln 2 - \frac{1}{2}T_{750}\right| \le \frac{1}{4}(0.004)^2 = \mathbf{4\times 10^{-6} \lt \frac{1}{2}\times 10^{-5}}$$
            <em>（附注：若理解为使原积分 $\int_1^4 \frac{1}{x}dx = \ln 4 \approx 1.386 \in (1, 10)$ 具有 5 位有效数字，则 $\varepsilon = \frac{1}{2}\times 10^{-4}$，由 $\frac{1}{2}h^2 \le \frac{1}{2}\times 10^{-4}$ 得 $h \le 0.01,\; n \ge 300$，可取 $h=0.01,\; n=300$。）</em></p>`,
          rubric: [
            '写出 ln2 = (1/2)∫₁⁴ (1/x)dx 并将 5 位有效数字准确转化为绝对误差限 0.5×10^{-5}（3分）',
            '算出 max|f\'\'(x)|=2，套用复化梯形余项准确推出 (1/4)h²≤0.5×10^{-5}，定出 h=0.004(n=750)（4分）',
            '完整写出 ln2 的复化梯形计算公式与最终误差估计（3分）',
            '【防丢分提示】极易漏掉前面那个 1/2 因子！因为 ∫₁⁴(1/x)dx = 2ln2，算 ln2 时复化梯形公式外层系数是 (1/2)·(h/2) = h/4，误差也要乘 1/2！'
          ]
        },
        {
          id: 'e2004-s4', type: 'short', label: '12、（10分 · Ch7 发散证明与松弛改善）', score: 10, tags: ['松弛加速法', '官方答案'],
          question: R`方程 $x-\ln x=\frac{3}{2}$ 在 $0.3$ 邻近有根 $x^*$，证明迭代 $x_k=\ln x_{k-1}+\frac{3}{2}$ 总不收敛于 $x^*$；并对此迭代改善使其在 $0.3$ 邻近必收敛。`,
          hint: R`$\phi'(x)=1/x > 1$ 在 $(0,1)$ 恒成立 $\implies$ 远离不动点；取 $\lambda=\phi'(0.3)=10/3$ 用松弛法改善！`,
          solution: R`
            <p><strong>【第 1 步 · 严格证明原迭代 $x_k = \ln x_{k-1} + \frac{3}{2}$ 总不收敛于 $x^*$】</strong><br/>
            记迭代函数 $\phi(x) = \ln x + \dfrac{3}{2}$，其定义域为 $(0, +\infty)$，导数为 $\phi'(x) = \dfrac{1}{x}$。<br/>
            由题知精确根 $x^*$ 在 $0.3$ 邻近（验算 $f(0.25)=0.136>0,\; f(0.5)=-0.307 \lt 0 \implies x^* \in (0.25, 0.5) \subset (0, 1)$）。<br/>
            考察含根区间 $(0, 1)$：对任意 $x \in (0, 1)$，恒有
            $$|\phi'(x)| = \frac{1}{x} > 1$$
            （特别地在 $x^*$ 邻域 $[0.1, 0.9]$ 上恒有 $|\phi'(x)| \ge \dfrac{10}{9} > 1$）。<br/>
            用反证法（结合 Lagrange 中值定理）：假设存在某初值 $x_0 \neq x^*$ 使迭代序列收敛于 $x^*$，则必存在整数 $N$，当 $k \ge N$ 时所有 $x_k \in (0, 1)$。对任意 $k \ge N$，由 Lagrange 中值定理，存在 $\xi_k$ 介于 $x_k$ 与 $x^*$ 之间（从而 $\xi_k \in (0, 1)$），使得：
            $$|x_{k+1} - x^*| = |\phi(x_k) - \phi(x^*)| = |\phi'(\xi_k)|\cdot |x_k - x^*| = \frac{1}{\xi_k}|x_k - x^*| > |x_k - x^*|$$
            （只要 $x_k \neq x^*$，误差严格递增；而因 $\phi$ 严格单调，若 $x_0 \neq x^*$ 则对所有 $k$ 恒有 $x_k \neq x^*$）。于是误差 $|x_k - x^*|$ 无法趋于 $0$，与 $x_k \to x^*$ 矛盾！故该迭代（除非恰取 $x_0 = x^*$）<strong>总不收敛于 $x^*$</strong>。</p>

            <p><strong>【第 2 步 · 用松弛加速法改善原迭代】</strong><br/>
            引入松弛参数 $\lambda$，构造等价迭代函数 $\psi(x) = \dfrac{\phi(x) - \lambda x}{1 - \lambda}$（$\lambda \neq 1$），其导数为 $\psi'(x) = \dfrac{\phi'(x) - \lambda}{1 - \lambda}$。<br/>
            在根的近似点 $x_0 = 0.3$ 处，取 $\lambda = \phi'(0.3) = \dfrac{1}{0.3} = \dfrac{10}{3}$ 使 $\psi'(0.3) = 0$，代入并化简：
            $$\psi(x) = \frac{\phi(x) - \lambda x}{1 - \lambda} = \frac{\ln x + \dfrac{3}{2} - \dfrac{10}{3}x}{1 - \dfrac{10}{3}} = \frac{\ln x + \dfrac{3}{2} - \dfrac{10}{3}x}{-\dfrac{7}{3}} = \mathbf{\frac{10x - 3\ln x - 4.5}{7}}$$
            即改善后的迭代格式为：$x_{k+1} = \dfrac{10x_k - 3\ln x_k - 4.5}{7}$。<br/>
            <em>（勘误提示：2004 年官方答案纸在分子处误印成 $\ln x - 3/2 - 10x/3$，此处已修正为正确的 $+\dfrac{3}{2}$！）</em></p>

            <p><strong>【第 3 步 · 严格验证改善后迭代在 $0.3$ 邻近必收敛】</strong><br/>
            对 $\psi(x)$ 求导：
            $$\psi'(x) = \frac{10 - 3/x}{7}$$
            • 在 $x = 0.3$ 处：$\psi'(0.3) = \dfrac{10 - 10}{7} = 0$；<br/>
            • 在含根邻域 $[0.25, 0.35]$ 上，$\psi'(x)$ 严格递增，两端导数值分别为
            $$\psi'(0.25) = \frac{10 - 12}{7} = -\frac{2}{7} \approx -0.286,\qquad \psi'(0.35) = \frac{10 - 60/7}{7} = \frac{10}{49} \approx 0.204$$
            故在 $[0.25, 0.35]$ 上恒有 $|\psi'(x)| \le \dfrac{2}{7} \approx 0.286 \lt 1$。又因 $\psi'(x^*)$ 极接近 $0$（$|\psi'(x^*)| \approx 0.008$），由局部收敛定理可知，改善后的松弛迭代在 $0.3$ 邻近<strong>必然快速收敛于 $x^*$</strong>！</p>`,
          rubric: [
            '求出 φ\'(x)=1/x，结合中值定理严格证出在 (0,1) 内误差严格递增、原迭代总不收敛（5分）',
            '取 λ=φ\'(0.3)=10/3 正确写出松弛公式并化简为 ψ(x)=(10x-3ln x-4.5)/7（3分）',
            '求出 ψ\'(x)=(10-3/x)/7，验证 ψ\'(0.3)=0 及邻域内 |ψ\'(x)|<1 证明必收敛（2分）',
            '【防丢分提示】题目要求“对此迭代改善”，应使用松弛法 ψ=(φ-λx)/(1-λ) 直接在原 φ 上改造（不要另起炉灶丢掉原 φ），且化简时格外留意分母 -(7/3) 乘到分子上的全部符号！'
          ]
        },
        {
          id: 'e2004-s5', type: 'short', label: '13、（10分 · Ch9 待定系数多步法）', score: 10, tags: ['ODE待定系数法', '官方答案'],
          question: R`确定方法 $y_{k+1}=Ay_k+By_{k-1}+Chf_k+Dhf_{k-1}$ 的系数使其精度尽可能高，并求局部截断误差。`,
          hint: R`4 个待定系数可满足到 $h^3$ 阶（3 阶方法），注意这是著名的数值不稳定 2 步 3 阶方法！`,
          solution: R`
            <p><strong>【第 1 步 · 在 $t_k$ 处作 Taylor 展开并列出 4 个阶条件】</strong><br/>
            将精确解 $y(t_{k+1}),\; y(t_{k-1}),\; y'(t_{k-1})$ 在节点 $t_k$ 处作 Taylor 展开至 $O(h^5)$（记 $y_k = y(t_k),\; f_k = y'_k$）：
            $$y(t_k + h) = y_k + hy'_k + \frac{h^2}{2}y''_k + \frac{h^3}{6}y'''_k + \frac{h^4}{24}y^{(4)}_k + O(h^5)$$
            $$y(t_k - h) = y_k - hy'_k + \frac{h^2}{2}y''_k - \frac{h^3}{6}y'''_k + \frac{h^4}{24}y^{(4)}_k + O(h^5)$$
            $$hy'(t_k - h) = hy'_k - h^2 y''_k + \frac{h^3}{2}y'''_k - \frac{h^4}{6}y^{(4)}_k + O(h^5)$$
            代入局部截断误差定义 $E_k = y(t_{k+1}) - \big[Ay(t_k) + By(t_{k-1}) + Chy'(t_k) + Dhy'(t_{k-1})\big]$，按 $h$ 的幂次合并同类项：
            $$\begin{aligned}
            E_k &= (1 - A - B)y_k + (1 + B - C - D)hy'_k + \left(\frac{1}{2} - \frac{B}{2} + D\right)h^2 y''_k \\
                &\quad + \left(\frac{1}{6} + \frac{B}{6} - \frac{D}{2}\right)h^3 y'''_k + \left(\frac{1}{24} - \frac{B}{24} + \frac{D}{6}\right)h^4 y^{(4)}_k + O(h^5)
            \end{aligned}$$
            有 4 个待定系数 $A, B, C, D$，令前 4 项系数（$h^0, h^1, h^2, h^3$）全为 $0$：
            $$\begin{cases}
            A + B = 1 & \text{(1)} \\
            -B + C + D = 1 & \text{(2)} \\
            \dfrac{B}{2} - D = \dfrac{1}{2} & \text{(3)} \\
            -\dfrac{B}{6} + \dfrac{D}{2} = \dfrac{1}{6} & \text{(4)}
            \end{cases}$$</p>

            <p><strong>【第 2 步 · 逐一解出 $A, B, C, D$】</strong><br/>
            • 将 (3) 式乘以 $2$ 得 $B - 2D = 1$；将 (4) 式乘以 $6$ 得 $-B + 3D = 1$；<br/>
            • 两式相加消去 $B$：$(B - 2D) + (-B + 3D) = 2 \implies \mathbf{D = 2}$；<br/>
            • 代回 $B - 2D = 1$ 得：$\mathbf{B = 1 + 2(2) = 5}$；<br/>
            • 代回 (1) 式得：$\mathbf{A = 1 - B = 1 - 5 = -4}$；<br/>
            • 代回 (2) 式得：$\mathbf{C = 1 + B - D = 1 + 5 - 2 = 4}$。<br/>
            由此得 3 阶显式线性 2 步法公式：
            $$y_{k+1} = -4y_k + 5y_{k-1} + 4hf_k + 2hf_{k-1}$$</p>

            <p><strong>【第 3 步 · 计算 $h^4$ 主截断误差项】</strong><br/>
            将 $B = 5,\; D = 2$ 代入 $E_k$ 的 $h^4$ 项系数：
            $$\frac{1}{24} - \frac{B}{24} + \frac{D}{6} = \frac{1}{24} - \frac{5}{24} + \frac{2}{6} = \frac{1 - 5 + 8}{24} = \frac{4}{24} = \frac{1}{6}$$
            故局部截断误差为：
            $$\mathbf{E_k = \frac{1}{6}h^4 y^{(4)}(t_k) + O(h^5)}$$
            该方法最高达到 <strong>3 阶精度</strong>。<em>（拓展提示：其特征多项式 $\rho(\lambda)=\lambda^2+4\lambda-5=(\lambda-1)(\lambda+5)$ 有根 $\lambda_2=-5$ 满足 $|\lambda_2|>1$，属于著名的 Dahlquist 零不稳定 2 步 3 阶方法！）</em></p>`,
          rubric: [
            '正确展开 Taylor 级数并建立 4 个阶条件线性方程（4分）',
            '准确求解得 A=-4, B=5, C=4, D=2 并写出公式（3分）',
            '准确算出 h⁴ 项系数 1/6，给出局部截断误差 (1/6)h⁴y^(4)(t_k)+O(h⁵)（3分）',
            '【防丢分提示】把 (3)、(4) 先去分母化成整数方程 B-2D=1 与 -B+3D=1 再求解，可避免分数通分失误；算 h⁴ 项别忘给 D/6 通分成 8/24！'
          ]
        },
        {
          id: 'e2004-s6', type: 'short', label: '14、（8分 · 旧大纲拓展 · 最速下降法）', score: 8, tags: ['旧大纲拓展', '官方答案'],
          question: R`<em>【旧大纲拓展】</em>用最速下降法解 $\min f(x)=x_1^2+2x_2^2-2x_1x_2-2x_1-2x_2$，取 $x^{(0)}=(0,0)^T$，精确一维搜索求 $x^{(1)}$。`,
          hint: R`$\nabla f(0,0)=(-2,-2)^T$，沿 $(1,1)^T$ 方向搜索。`,
          solution: R`
            <p><strong>【第 1 步 · 计算初值点梯度与最速下降方向】</strong><br/>
            求目标函数的梯度向量：
            $$\nabla f(x_1, x_2) = \begin{pmatrix}\dfrac{\partial f}{\partial x_1} \\[6pt] \dfrac{\partial f}{\partial x_2}\end{pmatrix} = \begin{pmatrix}2x_1 - 2x_2 - 2 \\ 4x_2 - 2x_1 - 2\end{pmatrix}$$
            代入 $x^{(0)} = (0,\; 0)^T$ 得 $g^{(0)} = \nabla f(0, 0) = (-2,\; -2)^T$。<br/>
            负梯度方向为 $-g^{(0)} = (2,\; 2)^T$，取同向最简搜索方向 $p^{(0)} = (1,\; 1)^T$（直接取 $d^{(0)}=(2,2)^T$ 射线完全相同，步长差 2 倍而 $x^{(1)}$ 相同）。</p>

            <p><strong>【第 2 步 · 精确一维搜索求最优步长 $t^*$】</strong><br/>
            沿射线 $x(t) = x^{(0)} + t p^{(0)} = (t,\; t)^T\;(t \ge 0)$ 代入 $f(x)$：
            $$\phi(t) = f(t, t) = t^2 + 2t^2 - 2t^2 - 2t - 2t = t^2 - 4t$$
            求导并令其为零：$\phi'(t) = 2t - 4 = 0 \implies t^* = 2$（且 $\phi''(t) = 2 > 0$，为全局极小点）。</p>

            <p><strong>【第 3 步 · 求新迭代点 $x^{(1)}$ 并验算】</strong><br/>
            $$x^{(1)} = x^{(0)} + t^* p^{(0)} = \begin{pmatrix}0 \\ 0\end{pmatrix} + 2\begin{pmatrix}1 \\ 1\end{pmatrix} = \mathbf{\begin{pmatrix}2 \\ 2\end{pmatrix}}$$
            <strong>正交验算</strong>：$\nabla f(2, 2) = (4 - 4 - 2,\;\; 8 - 4 - 2)^T = (-2,\; 2)^T$，与 $p^{(0)} = (1,\; 1)^T$ 内积为 $-2 + 2 = 0$ ✓！</p>`,
          rubric: [
            '正确求出梯度公式及初值梯度 ∇f(0,0)=(-2,-2)^T 与下降方向（3分）',
            '正确构造一元函数 φ(t)=t²-4t 并求得精确最优步长 t*=2（3分）',
            '准确求出 x^(1)=(2,2)^T（2分）',
            '【防丢分提示】最速下降方向是负梯度 -∇f(x^(0)) = (+2, +2)^T 而不是 +∇f，千万别把搜索方向符号取反！'
          ]
        }
      ]
    },

    // ==================== 2005年12月18日（含官方答案） ====================
    {
      id: 'exam-2005',
      year: 2005,
      sortKey: 2005.12,
      yearBadge: '2005 ★官答',
      era: '2000-2009',
      title: '2005年12月18日《计算方法 B》真题（含官方答案）',
      subtitle: '来源：《2001–2019真题.pdf》P16–P20 · 含官方答案与详细评分标准',
      examDate: '2005年12月18日',
      hasOfficialAns: true,
      hasLegacyTopic: false,
      part1Title: '第 1–7 题：填空题（共 40 分）',
      part2Title: '第 8–13 题：计算与证明题（共 60 分）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2005-f1', type: 'fill', label: '第 1 题（4分）', score: 4, tags: ['Ch1 避免相近数相减'],
          question: R`在浮点数系中求解方程 $x^2-16x+1=0$，较大正根计算式 ______，较小正根计算式 ______。`,
          answerDisplay: '$x_1=\\frac{16+\\sqrt{252}}{2}=8+3\\sqrt{7}$，$x_2=1/x_1\\;(\\approx 0.6274\\times 10^{-1})$',
          accept: ['8+3sqrt(7),1/x1'],
          solution: R`
            <p><strong>官方标准答案与原理</strong>：由求根公式得两根为 $x = \dfrac{16 \pm \sqrt{16^2 - 4}}{2} = \dfrac{16 \pm \sqrt{252}}{2} = 8 \pm 3\sqrt{7}$。<br/>
            • <strong>第 1 空（较大正根，1 分）</strong>：两项同号相加无有效数字丢失，取 $\mathbf{x_1 = \dfrac{16 + \sqrt{252}}{2} = 8 + 3\sqrt{7}}$（约 $15.9373$）。<br/>
            • <strong>第 2 空（较小正根，3 分）</strong>：若直接算 $8 - 3\sqrt{7} \approx 8 - 7.9373$ 会因相近数相减丢失有效数字；改用韦达定理 $x_1 x_2 = 1$（或等价分子有理化），取 $\mathbf{x_2 = \dfrac{1}{x_1}}$（或 $\dfrac{1}{8+3\sqrt{7}}$，约 $0.6274\times 10^{-1}$）。</p>`
        },
        {
          id: 'e2005-f2', type: 'fill', label: '第 2 题（4分）', score: 4, tags: ['Ch2 向量范数'],
          question: R`设 $x=(x_1,x_2,x_3)^T\in\mathbb{R}^3$，按 $\|x\|=\max\{|x_1-x_2-x_3|,\; |x_2-2x_3|,\; |x_3|\}$ 定义的是否为范数？______。`,
          answerDisplay: '是',
          accept: ['是'],
          solution: R`
            <p><strong>官方标准答案：是</strong>。<br/>
            <strong>严密验证</strong>：引入矩阵 $A = \begin{pmatrix}1 & -1 & -1 \\ 0 & 1 & -2 \\ 0 & 0 & 1\end{pmatrix}$，则该表达式恰可写成 $\|x\| = \|Ax\|_\infty$。<br/>
            因为 $A$ 是上三角矩阵且对角元全为 $1$，故 $\det(A) = 1 \neq 0$（$A$ 非奇异），于是 $Ax = 0 \iff x = 0$。逐条验证三条公理：<br/>
            ① 正定性：$\|Ax\|_\infty \ge 0$，且 $\|Ax\|_\infty = 0 \iff Ax = 0 \iff x = 0$；<br/>
            ② 齐次性：$\|A(\alpha x)\|_\infty = |\alpha|\cdot\|Ax\|_\infty$；<br/>
            ③ 三角不等式：$\|A(x+y)\|_\infty = \|Ax+Ay\|_\infty \le \|Ax\|_\infty + \|Ay\|_\infty$。<br/>
            因此该式确为 $\mathbb{R}^3$ 上的向量范数。</p>`
        },
        {
          id: 'e2005-f3', type: 'fill', label: '第 3 题（6分）', score: 6, tags: ['Ch4 差商公式'],
          question: R`设 $f(x)=\dfrac{1}{x}$，则差商 $f[1,2,\dots,n]=\underline{\qquad}$。`,
          answerDisplay: '$\\dfrac{(-1)^{n-1}}{n!}$',
          accept: ['(-1)^(n-1)/n!'],
          solution: R`
            <p><strong>官方标准答案与归纳推导</strong>：对任意互异非零节点 $x_0, x_1, \dots, x_k$，先用数学归纳法推出 $f[x_0, x_1, \dots, x_k] = \dfrac{(-1)^k}{x_0 x_1 \cdots x_k}$：<br/>
            • $k = 0$：$f[x_0] = \dfrac{1}{x_0} = \dfrac{(-1)^0}{x_0}$；<br/>
            • $k = 1$：$f[x_0, x_1] = \dfrac{\frac{1}{x_1}-\frac{1}{x_0}}{x_1 - x_0} = \dfrac{x_0 - x_1}{x_0 x_1(x_1 - x_0)} = \dfrac{-1}{x_0 x_1}$；<br/>
            • 设对 $k-1$ 成立，则对 $k$：
            $$f[x_0,\dots,x_k] = \frac{f[x_1,\dots,x_k] - f[x_0,\dots,x_{k-1}]}{x_k - x_0} = \frac{\dfrac{(-1)^{k-1}}{x_1\cdots x_k} - \dfrac{(-1)^{k-1}}{x_0\cdots x_{k-1}}}{x_k - x_0} = \frac{(-1)^{k-1}(x_0 - x_k)}{x_0\cdots x_k (x_k - x_0)} = \frac{(-1)^k}{x_0 x_1\cdots x_k}$$
            取 $k = n-1$ 且节点为 $1, 2, \dots, n$，代入立得：
            $$f[1, 2, \dots, n] = \frac{(-1)^{n-1}}{1\times 2\times \cdots \times n} = \mathbf{\frac{(-1)^{n-1}}{n!}}$$</p>`
        },
        {
          id: 'e2005-f4', type: 'fill', label: '第 4 题（6分）', score: 6, tags: ['Ch4 三次样条'],
          question: R`已知分段函数 $S(x)=\begin{cases}Ax^3+Bx^2+Cx, & x\in[0,1]\\ -1.04(x-1)^3+1.26(x-1)^2+1.28(x-1)+0.5, & x\in[1,2]\\ 0.68(x-2)^3-1.86(x-2)^2+D(x-2)+F, & x\in[2,3]\end{cases}$ 为三次样条，求 $A,B,C,D,F$。`,
          answerDisplay: '$A=0.48,\\; B=-0.18,\\; C=0.2,\\; D=0.68,\\; F=2.0$',
          accept: ['0.48,-0.18,0.2,0.68,2.0', '0.48,-0.18,0.2,0.68,2'],
          solution: R`
            <p><strong>官方标准答案（已修正官方手写横线笔误 <code>.02</code> → <code>0.2</code>）与完整求解步骤</strong>：<br/>
            写出各段一、二阶导数：<br/>
            • $[0, 1]$ 段：$S' = 3Ax^2 + 2Bx + C$，$\;S'' = 6Ax + 2B$；<br/>
            • $[1, 2]$ 段：$S' = -3.12(x-1)^2 + 2.52(x-1) + 1.28$，$\;S'' = -6.24(x-1) + 2.52$；<br/>
            • $[2, 3]$ 段：$S' = 2.04(x-2)^2 - 3.72(x-2) + D$，$\;S'' = 4.08(x-2) - 3.72$。</p>
            <ul>
              <li><strong>在内节点 $x = 1$ 处联立 $S, S', S''$ 连续方程</strong>：
                $$\begin{cases}
                S(1^-) = S(1^+): & A + B + C = 0.5 & \text{(1)} \\
                S'(1^-) = S'(1^+): & 3A + 2B + C = 1.28 & \text{(2)} \\
                S''(1^-) = S''(1^+): & 6A + 2B = 2.52 \implies 3A + B = 1.26 & \text{(3)}
                \end{cases}$$
                由 $\text{(2)} - \text{(1)}$ 得 $2A + B = 0.78$；再与 (3) 式相减：$(3A+B) - (2A+B) = 1.26 - 0.78 \implies \mathbf{A = 0.48}$；<br/>
                代回 $2A + B = 0.78$ 得 $\mathbf{B = 0.78 - 0.96 = -0.18}$；<br/>
                代回 (1) 式得 $\mathbf{C = 0.5 - 0.48 - (-0.18) = 0.2}$。</li>
              <li><strong>在内节点 $x = 2$ 处利用 $S, S'$ 连续求 $F, D$</strong>：<br/>
                • $S(2^-) = -1.04(1) + 1.26(1) + 1.28(1) + 0.5 = 2.0 = S(2^+) = F \implies \mathbf{F = 2.0}$；<br/>
                • $S'(2^-) = -3.12(1) + 2.52(1) + 1.28 = 0.68 = S'(2^+) = D \implies \mathbf{D = 0.68}$；<br/>
                • 顺手验算 $S''(2^-) = -6.24 + 2.52 = -3.72 = S''(2^+)$ ✓！</li>
            </ul>`
        },
        {
          id: 'e2005-f5', type: 'fill', label: '第 5 题（6分）', score: 6, tags: ['Ch6 Richardson外推'],
          question: R`记 $D(h)=\dfrac{f(x+h)-f(x-h)}{2h}$，已知 $f'(x)=D(h)-\frac{h^2}{3!}f'''(x)-\frac{h^4}{5!}f^{(5)}(x)+O(h^6)$，则 4 阶外推 $\bar{D}(h)=\underline{\qquad}$，6 阶外推 $\tilde{D}(h)=\underline{\qquad}$。`,
          answerDisplay: '$\\bar{D}(h)=\\frac{1}{3}[4D(h/2)-D(h)]$，$\\tilde{D}(h)=\\frac{1}{15}[16\\bar{D}(h/2)-\\bar{D}(h)]$',
          accept: ['(4d(h/2)-d(h))/3,(16dbar(h/2)-dbar(h))/15'],
          solution: R`
            <p><strong>官方标准答案与逐阶外推推导</strong>：<br/>
            • <strong>第 1 空（4 阶外推，消 $h^2$ 项）</strong>：将原式 $f'(x) = D(h) + c_2 h^2 + c_4 h^4 + O(h^6)$ 以 $h/2$ 代 $h$ 得 $f'(x) = D(h/2) + \dfrac{c_2}{4}h^2 + \dfrac{c_4}{16}h^4 + O(h^6)$。<br/>
            两式组合 $4\times(\text{后式}) - (\text{前式})$ 再除以 $4-1=3$，消去 $h^2$ 项得：
            $$\mathbf{\bar{D}(h) = \frac{1}{3}\big[4D(h/2) - D(h)\big]} = f'(x) + \tilde{c}_4 h^4 + O(h^6)$$
            • <strong>第 2 空（6 阶外推，消 $h^4$ 项）</strong>：对 4 阶公式再以 $h/2$ 代 $h$ 得 $\bar{D}(h/2) = f'(x) + \dfrac{\tilde{c}_4}{16}h^4 + O(h^6)$。<br/>
            两式组合 $16\times(\text{后式}) - (\text{前式})$ 再除以 $16-1=15$，消去 $h^4$ 项得：
            $$\mathbf{\tilde{D}(h) = \frac{1}{15}\big[16\bar{D}(h/2) - \bar{D}(h)\big]} = f'(x) + O(h^6)$$</p>`
        },
        {
          id: 'e2005-f6', type: 'fill', label: '第 6 题（6分）', score: 6, tags: ['Ch7 收敛点与收敛阶'],
          question: R`迭代 $x_{k+1}=\dfrac{2}{3}x_k+\dfrac{1}{x_k^2}$，若收敛则收敛于 $x^*=\underline{\quad}$，若取初值 ______ 必收敛，收敛阶为 ______。`,
          answerDisplay: '$\\sqrt[3]{3}$，$x_0 > 0$（或 $x_0 > \\sqrt[3]{3}$），$2$',
          accept: ['3^(1/3),x0>0,2', 'cbrt(3),x0>0,2'],
          solution: R`
            <p><strong>官方标准答案与完整推导（每空 2 分）</strong>：<br/>
            • <strong>第 1 空（收敛点 $x^*$）</strong>：令迭代极限 $x^*$ 满足不动点方程
            $$x^* = \frac{2}{3}x^* + \frac{1}{(x^*)^2} \implies \frac{1}{3}x^* = \frac{1}{(x^*)^2} \implies (x^*)^3 = 3 \implies \mathbf{x^* = \sqrt[3]{3}}$$
            • <strong>第 2 空（保证必收敛的初值条件）</strong>：化简迭代式 $x_{k+1} = \dfrac{2x_k^3 + 3}{3x_k^2} = x_k - \dfrac{x_k^3 - 3}{3x_k^2}$，可见它正是求解 $f(x) = x^3 - 3 = 0$ 的 <strong>Newton 迭代法</strong>！<br/>
            对任意 $\mathbf{x_0 > 0}$，由三元均值不等式，第 1 步即满足 $x_1 = \dfrac{x_0}{3} + \dfrac{x_0}{3} + \dfrac{1}{x_0^2} \ge 3\sqrt[3]{\dfrac{1}{9}} = \sqrt[3]{3}$；此后对 $k \ge 1$ 有 $f(x_k)\ge 0,\; f'(x)=3x^2>0,\; f''(x)=6x>0$，由 Newton 全局收敛定理，$\{x_k\}_{k\ge 1}$ 单调递减必收敛于 $\sqrt[3]{3}$！（填 $x_0 > 0$ 或 $x_0 \ge \sqrt[3]{3}$ 均可得分。）<br/>
            • <strong>第 3 空（收敛阶）</strong>：记 $\varphi(x) = \dfrac{2}{3}x + x^{-2}$，求导得 $\varphi'(x) = \dfrac{2}{3} - 2x^{-3} \implies \varphi'(\sqrt[3]{3}) = \dfrac{2}{3} - \dfrac{2}{3} = 0$；再求二阶导 $\varphi''(x) = 6x^{-4} \implies \varphi''(\sqrt[3]{3}) = \dfrac{6}{3^{4/3}} \neq 0$，故收敛阶为 <strong>2</strong>。</p>`
        },
        {
          id: 'e2005-f7', type: 'fill', label: '第 7 题（8分）', score: 8, tags: ['Ch5 正交多项式', 'Ch6 高斯求积'],
          question: R`定义内积 $(f,g)=\int_0^1 e^x f(x)g(x)dx$，$\varphi_{-1}=0,\; \varphi_0=1$，则首一 1 次正交多项式 $\varphi_1(x)=\underline{\qquad}$，对应的 1 点高斯求积公式 $\int_0^1 e^x f(x)dx \approx \underline{\qquad}$。`,
          answerDisplay: '$x - (e-1)^{-1}$，$(e-1)f((e-1)^{-1})$',
          accept: ['x-1/(e-1),(e-1)f(1/(e-1))'],
          solution: R`
            <p><strong>官方标准答案与完整积分推导</strong>：<br/>
            • <strong>第 1 空（首一 1 次正交多项式 $\varphi_1(x)$）</strong>：设 $\varphi_1(x) = x - \alpha_1$，由正交条件 $(\varphi_1, \varphi_0) = 0$ 得 $\alpha_1 = \dfrac{(x\varphi_0, \varphi_0)}{(\varphi_0, \varphi_0)}$。分别计算两个内积：<br/>
            $$(\varphi_0, \varphi_0) = \int_0^1 e^x\cdot 1\,dx = \big[e^x\big]_0^1 = e - 1$$
            $$(x\varphi_0, \varphi_0) = \int_0^1 x e^x\,dx = \big[x e^x\big]_0^1 - \int_0^1 e^x\,dx = e - (e - 1) = 1$$
            因此 $\alpha_1 = \dfrac{1}{e - 1}$，得 $\mathbf{\varphi_1(x) = x - \dfrac{1}{e - 1}}$。<br/>
            • <strong>第 2 空（1 点高斯求积公式）</strong>：高斯节点为 $\varphi_1(x) = 0$ 的根 $x_0 = \dfrac{1}{e - 1}$；对应求积系数为 $A_0 = \displaystyle\int_0^1 e^x\cdot 1\,dx = e - 1$。故 1 点高斯求积公式为：
            $$\int_0^1 e^x f(x)\,dx \approx \mathbf{(e - 1)\,f\!\left(\frac{1}{e - 1}\right)}$$
            <em>（验算 1 次代数精度：对 $f(x)=x$，右端 $=(e-1)\cdot\frac{1}{e-1}=1=\int_0^1 x e^x dx$ ✓！）</em></p>`
        }
      ],
      shortQuestions: [
        {
          id: 'e2005-s1', type: 'short', label: '8、（8分 · Ch5 最小二乘一次拟合）', score: 8, tags: ['最小二乘', '官方答案'],
          question: R`对数据 $(-1,0),\;(-0.5,0.5000),\;(0,0.7071),\;(0.5,0.8660),\;(1,1)$，求一次式 $p(x)=c_0+c_1x$ 使平方误差最小。`,
          hint: R`节点对称，$\sum x_i=0$，法方程直接对角化！`,
          solution: R`
            <p><strong>【第 1 步 · 列表逐项计算法方程各项求和】</strong><br/>
            拟合函数为 $p(x) = c_0 + c_1 x$（基函数 $\varphi_0(x)=1,\; \varphi_1(x)=x$），列出数据与乘积表：</p>
            <table class="data-table">
              <thead><tr><th>$i$</th><th>$x_i$</th><th>$y_i$</th><th>$x_i^2$</th><th>$x_i y_i$</th></tr></thead>
              <tbody>
                <tr><td>$1$</td><td>$-1.0$</td><td>$0.0000$</td><td>$1.00$</td><td>$0.0000$</td></tr>
                <tr><td>$2$</td><td>$-0.5$</td><td>$0.5000$</td><td>$0.25$</td><td>$-0.2500$</td></tr>
                <tr><td>$3$</td><td>$0.0$</td><td>$0.7071$</td><td>$0.00$</td><td>$0.0000$</td></tr>
                <tr><td>$4$</td><td>$0.5$</td><td>$0.8660$</td><td>$0.25$</td><td>$0.4330$</td></tr>
                <tr><td>$5$</td><td>$1.0$</td><td>$1.0000$</td><td>$1.00$</td><td>$1.0000$</td></tr>
                <tr><td><strong>合计 $\sum$</strong></td><td><strong>$0$</strong></td><td><strong>$3.0731$</strong></td><td><strong>$2.50$</strong></td><td><strong>$1.1830$</strong></td></tr>
              </tbody>
            </table>
            <p>核对求和：<br/>
            • $\sum 1 = 5$，$\;\sum x_i = -1 - 0.5 + 0 + 0.5 + 1 = 0$（对称节点自然正交！），$\;\sum x_i^2 = 1 + 0.25 + 0 + 0.25 + 1 = 2.5$；<br/>
            • $\sum y_i = 0 + 0.5000 + 0.7071 + 0.8660 + 1 = 3.0731$；<br/>
            • $\sum x_i y_i = 0 - 0.2500 + 0 + 0.4330 + 1.0000 = 1.1830$。</p>

            <p><strong>【第 2 步 · 列法方程组并解出 $c_0, c_1$】</strong><br/>
            法方程组为：
            $$\begin{pmatrix}\sum 1 & \sum x_i \\ \sum x_i & \sum x_i^2\end{pmatrix}\begin{pmatrix}c_0 \\ c_1\end{pmatrix} = \begin{pmatrix}\sum y_i \\ \sum x_i y_i\end{pmatrix} \implies \begin{pmatrix}5 & 0 \\ 0 & 2.5\end{pmatrix}\begin{pmatrix}c_0 \\ c_1\end{pmatrix} = \begin{pmatrix}3.0731 \\ 1.1830\end{pmatrix}$$
            方程组直接解耦，立得：
            $$c_0 = \frac{3.0731}{5} = \mathbf{0.61462},\qquad c_1 = \frac{1.1830}{2.5} = \mathbf{0.4732}$$
            故所求最小二乘一次拟合多项式为：
            $$\mathbf{p(x) = 0.61462 + 0.4732x}$$</p>`,
          rubric: [
            '正确计算 5 个数据点的全部和项（Σ1=5, Σx=0, Σx²=2.5, Σy=3.0731, Σxy=1.1830）（4分）',
            '正确列出对角化法方程组（2分）',
            '准确解得 c0=0.61462, c1=0.4732 并写出 p(x)=0.61462+0.4732x（2分）',
            '【防丢分提示】算 x_2 y_2 = (-0.5)(0.5000) = -0.2500 时千万别漏负号！'
          ]
        },
        {
          id: 'e2005-s2', type: 'short', label: '9、（7分 · Ch2 含参 Cholesky 分解 GGᵀ）', score: 7, tags: ['Cholesky分解', '官方答案'],
          question: R`若 $A=\begin{pmatrix}2&1&0\\1&2&a\\0&a&1\end{pmatrix}$ 可分解为 $GG^T$（$G$ 下三角且对角元全正），求 $a$ 取值范围并分解。`,
          hint: R`对称正定充要条件：各顺序主子式 $>0 \implies 3-2a^2>0$！`,
          solution: R`
            <p><strong>【第 1 步 · 由对称正定充要条件求参数 $a$ 的取值范围】</strong><br/>
            矩阵 $A$ 显然对称（$A^T = A$）。由 Cholesky 分解定理，实对称矩阵 $A$ 存在唯一对角元全正的下三角分解 $A = GG^T$ 的充分必要条件是 $A$ <strong>对称正定</strong>，即 $A$ 的全部顺序主子式均严格大于 $0$：<br/>
            • $\Delta_1 = 2 > 0$；<br/>
            • $\Delta_2 = \begin{vmatrix}2 & 1 \\ 1 & 2\end{vmatrix} = 2\times 2 - 1\times 1 = 3 > 0$；<br/>
            • $\Delta_3 = \begin{vmatrix}2 & 1 & 0 \\ 1 & 2 & a \\ 0 & a & 1\end{vmatrix} = 2\begin{vmatrix}2 & a \\ a & 1\end{vmatrix} - 1\begin{vmatrix}1 & a \\ 0 & 1\end{vmatrix} = 2(2 - a^2) - 1 = 3 - 2a^2$。<br/>
            令 $\Delta_3 > 0 \implies 3 - 2a^2 > 0 \implies a^2 \lt \dfrac{3}{2}$，故 $a$ 的取值范围为：
            $$\mathbf{|a| \lt \sqrt{\frac{3}{2}}}\qquad\left(\text{即 }-\frac{\sqrt{6}}{2} \lt a \lt \frac{\sqrt{6}}{2}\right)$$</p>

            <p><strong>【第 2 步 · 按 Cholesky 递推公式逐列计算下三角矩阵 $G$】</strong><br/>
            设 $G = \begin{pmatrix}g_{11} & 0 & 0 \\ g_{21} & g_{22} & 0 \\ g_{31} & g_{32} & g_{33}\end{pmatrix}$（$g_{ii} > 0$），按公式 $g_{jj} = \sqrt{a_{jj} - \sum_{k=1}^{j-1} g_{jk}^2}$ 与 $g_{ij} = \dfrac{1}{g_{jj}}\left(a_{ij} - \sum_{k=1}^{j-1} g_{ik}g_{jk}\right)$ 逐列计算：</p>
            <ul>
              <li><strong>第 1 列</strong>：
                $$g_{11} = \sqrt{a_{11}} = \sqrt{2},\qquad g_{21} = \frac{a_{21}}{g_{11}} = \frac{1}{\sqrt{2}},\qquad g_{31} = \frac{a_{31}}{g_{11}} = 0$$</li>
              <li><strong>第 2 列</strong>：
                $$g_{22} = \sqrt{a_{22} - g_{21}^2} = \sqrt{2 - \frac{1}{2}} = \sqrt{\frac{3}{2}},\qquad g_{32} = \frac{a_{32} - g_{31}g_{21}}{g_{22}} = \frac{a - 0}{\sqrt{3/2}} = a\sqrt{\frac{2}{3}}$$</li>
              <li><strong>第 3 列</strong>：
                $$g_{33} = \sqrt{a_{33} - g_{31}^2 - g_{32}^2} = \sqrt{1 - 0 - \frac{2}{3}a^2} = \sqrt{1 - \frac{2}{3}a^2}$$</li>
            </ul>
            <p>由此得 Cholesky 分解：
            $$G = \mathbf{\begin{pmatrix}\sqrt{2} & 0 & 0 \\[4pt] \dfrac{1}{\sqrt{2}} & \sqrt{\dfrac{3}{2}} & 0 \\[8pt] 0 & a\sqrt{\dfrac{2}{3}} & \sqrt{1 - \dfrac{2}{3}a^2}\end{pmatrix}},\qquad A = GG^T$$</p>

            <p><strong>【第 3 步 · 乘回 $GG^T$ 验算】</strong><br/>
            • $(1,1)$ 元：$(\sqrt{2})^2 = 2$；$(2,1)$ 元：$\frac{1}{\sqrt{2}}\cdot\sqrt{2} = 1$；$(3,1)$ 元：$0$ ✓<br/>
            • $(2,2)$ 元：$\frac{1}{2} + \frac{3}{2} = 2$；$(3,2)$ 元：$0 + a\sqrt{\frac{2}{3}}\cdot\sqrt{\frac{3}{2}} = a$ ✓<br/>
            • $(3,3)$ 元：$0 + \frac{2}{3}a^2 + \left(1 - \frac{2}{3}a^2\right) = 1$ ✓</p>`,
          rubric: [
            '列出三个顺序主子式 Δ1=2, Δ2=3, Δ3=3-2a²>0，准确得出 |a|<√(3/2)（2分）',
            '逐列准确算出 G 的全部 6 个下三角元素（第 1 列 1.5 分、第 2 列 2 分、第 3 列 1.5 分）（5分）',
            '【防丢分提示】注意不等式是严格小于 |a|<√(3/2)（取等号时 g33=0，不满足“对角元全正”）；g33 根号内 1-(2/3)a²>0 也恰好再次印证了 |a|<√(3/2)！'
          ]
        },
        {
          id: 'e2005-s3', type: 'short', label: '10、（10分 · Ch4 三次 Hermite 与误差界）', score: 10, tags: ['Hermite插值', '官方答案'],
          question: R`求不超过 3 次多项式 $p(x)$ 满足 $f(1)=1, f'(1)=1;\; f(2)=3, f'(2)=-1$；若 $|f^{(4)}(x)|\le 1\;(\forall x\in[1,2])$，求 $\max_{1\le x\le 2}|p(x)-f(x)|$。`,
          hint: R`节点 $1,1,2,2$ 列差商表；误差界中 $(x-1)^2(x-2)^2$ 在中点 $x=1.5$ 取最大 $(\frac{1}{4})^2$！`,
          solution: R`
            <p><strong>【第 1 步 · 列出重节点 $1, 1, 2, 2$ 的完整差商表】</strong><br/>
            逐阶计算各差商：<br/>
            • 1 阶差商：$f[1,1]=f'(1)=1$，$\;f[1,2]=\dfrac{3-1}{2-1}=2$，$\;f[2,2]=f'(2)=-1$；<br/>
            • 2 阶差商：$f[1,1,2]=\dfrac{2-1}{2-1}=1$，$\;f[1,2,2]=\dfrac{-1-2}{2-1}=-3$；<br/>
            • 3 阶差商：$f[1,1,2,2]=\dfrac{-3-1}{2-1}=-4$。</p>
            <table class="data-table">
              <thead><tr><th>$z_i$</th><th>0 阶</th><th>1 阶</th><th>2 阶</th><th>3 阶</th></tr></thead>
              <tbody>
                <tr><td>$1$</td><td><strong>$1$</strong></td><td></td><td></td><td></td></tr>
                <tr><td>$1$</td><td>$1$</td><td><strong>$1$</strong></td><td></td><td></td></tr>
                <tr><td>$2$</td><td>$3$</td><td>$2$</td><td><strong>$1$</strong></td><td></td></tr>
                <tr><td>$2$</td><td>$3$</td><td>$-1$</td><td>$-3$</td><td><strong>$-4$</strong></td></tr>
              </tbody>
            </table>

            <p><strong>【第 2 步 · 构造并展开三次 Hermite 多项式 $p(x)$】</strong><br/>
            <em>（注：2005 年官方答案纸在展开中间行有一处 <code>-2</code> 的笔误，正确 3 阶差商与展开系数均为 <code>-4</code>，此处已完全勘误。）</em><br/>
            读取主对角线（加粗数字）$1,\; 1,\; 1,\; -4$，写出 Newton-Hermite 形式并逐项展开：
            $$\begin{aligned}
            p(x) &= 1 + 1\cdot(x-1) + 1\cdot(x-1)^2 - 4(x-1)^2(x-2) \\
                 &= x + (x^2 - 2x + 1) - 4(x^2 - 2x + 1)(x - 2) \\
                 &= (x^2 - x + 1) - 4(x^3 - 4x^2 + 5x - 2) \\
                 &= \mathbf{-4x^3 + 17x^2 - 21x + 9}
            \end{aligned}$$
            <strong>逐项验算全部 4 个插值条件</strong>（$p'(x) = -12x^2 + 34x - 21$）：<br/>
            • $p(1) = -4 + 17 - 21 + 9 = 1 = f(1)$ ✓；$\;p'(1) = -12 + 34 - 21 = 1 = f'(1)$ ✓；<br/>
            • $p(2) = -32 + 68 - 42 + 9 = 3 = f(2)$ ✓；$\;p'(2) = -48 + 68 - 21 = -1 = f'(2)$ ✓！</p>

            <p><strong>【第 3 步 · 写出余项并求 $[1, 2]$ 上的最大误差界】</strong><br/>
            由 Hermite 插值余项定理，对任意 $x \in [1, 2]$，存在 $\xi \in (1, 2)$ 使得：
            $$R(x) = f(x) - p(x) = \frac{f^{(4)}(\xi)}{4!}(x-1)^2(x-2)^2$$
            设 $g(x) = (x-1)^2(x-2)^2$（$x \in [1, 2]$），求导寻找极大值点：
            $$g'(x) = 2(x-1)(x-2)^2 + 2(x-1)^2(x-2) = 2(x-1)(x-2)(2x - 3) = 0$$
            在开区间 $(1, 2)$ 内有唯一驻点 $x = \dfrac{3}{2} = 1.5$。比较驻点与端点函数值：$g(1) = g(2) = 0$，而
            $$g(1.5) = (1.5 - 1)^2(1.5 - 2)^2 = \left(\frac{1}{2}\right)^2\left(-\frac{1}{2}\right)^2 = \frac{1}{16}$$
            结合已知条件 $|f^{(4)}(\xi)| \le 1$，立得误差上界：
            $$\max_{1\le x\le 2}|p(x) - f(x)| \le \frac{1}{24}\cdot 1 \cdot \frac{1}{16} = \mathbf{\frac{1}{384} \approx 0.002604}$$</p>`,
          rubric: [
            '正确列出重节点 1,1,2,2 差商表，主对角线 1,1,1,-4 无误（3分）',
            '正确写出并化简得 p(x)=-4x³+17x²-21x+9 且验算通过（3分）',
            '准确写出余项 R(x)=[f^(4)(ξ)/24](x-1)²(x-2)²（2分）',
            '通过求导确定极值点 x=1.5 算出 max g(x)=1/16，得出最终误差界 1/384（2分）',
            '【防丢分提示】余项分母是 4!=24 不是 3!=6；最大化 (x-1)²(x-2)² 时必须写出求导（或二次函数配方法）找驻点 x=1.5 的过程，不能凭空写 1/16！'
          ]
        },
        {
          id: 'e2005-s4', type: 'short', label: '11、（12分 · Ch6 开型 3 点求积与广义 Peano 误差）', score: 12, tags: ['待定系数求积', '官方答案'],
          question: R`确定系数 $A,B,C$ 使 $\displaystyle\int_{-2h}^{2h} f(x)dx \approx Af(-h)+Bf(0)+Cf(h)$ 代数精度尽可能高，并求其误差。`,
          hint: R`著名的 Milne 开型牛顿-科茨公式！代入 $1, x, x^2$ 得 $\frac{4h}{3}(2,-1,2)$，误差 $\frac{14}{45}h^5f^{(4)}(\eta)$！`,
          solution: R`
            <p><strong>【第 1 步 · 代入 $1, x, x^2$ 建立方程组求系数 $A, B, C$】</strong><br/>
            有 3 个待定系数 $A, B, C$，令公式对 $f(x) = 1,\; x,\; x^2$ 精确成立：
            $$\begin{cases}
            f(x) = 1: & A + B + C = \displaystyle\int_{-2h}^{2h} 1\,dx = 4h & \text{(1)} \\[6pt]
            f(x) = x: & -hA + 0\cdot B + hC = \displaystyle\int_{-2h}^{2h} x\,dx = 0 & \text{(2)} \\[6pt]
            f(x) = x^2: & h^2 A + 0\cdot B + h^2 C = \displaystyle\int_{-2h}^{2h} x^2\,dx = \left[\frac{x^3}{3}\right]_{-2h}^{2h} = \frac{16}{3}h^3 & \text{(3)}
            \end{cases}$$
            由 (2) 式得 $A = C$；代入 (3) 式得 $2h^2 A = \dfrac{16}{3}h^3 \implies \mathbf{A = C = \dfrac{8}{3}h}$；<br/>
            代回 (1) 式得 $\mathbf{B = 4h - 2\cdot\dfrac{8}{3}h = -\dfrac{4}{3}h}$。<br/>
            由此得到著名的开型 3 点 Milne 求积公式：
            $$\int_{-2h}^{2h} f(x)\,dx \approx \frac{4h}{3}\big[2f(-h) - f(0) + 2f(h)\big]$$</p>

            <p><strong>【第 2 步 · 检验 $x^3, x^4$ 确定最高代数精度】</strong><br/>
            • 检验 $f(x) = x^3$：左端 $= \displaystyle\int_{-2h}^{2h} x^3\,dx = 0$（奇函数对称积分），右端 $= \dfrac{4h}{3}\big[2(-h^3) - 0 + 2h^3\big] = 0$，精确成立 ✓！<br/>
            • 检验 $f(x) = x^4$：
              $$\text{左端} = \int_{-2h}^{2h} x^4\,dx = \left[\frac{x^5}{5}\right]_{-2h}^{2h} = \frac{64}{5}h^5,\qquad \text{右端} = \frac{4h}{3}\big[2h^4 - 0 + 2h^4\big] = \frac{16}{3}h^5 \neq \frac{64}{5}h^5$$
            因此该求积公式的最高代数精度为 <strong>3</strong>。</p>

            <p><strong>【第 3 步 · 用 Peano 核定理严格推导精确误差表达式】</strong><br/>
            记误差泛函 $E(f) = \displaystyle\int_{-2h}^{2h} f(x)\,dx - \frac{4h}{3}\big[2f(-h) - f(0) + 2f(h)\big]$。因 $E(f)$ 对所有次数 $\le 3$ 的多项式均为 $0$，由 Peano 核定理（对 $f \in C^4[-2h, 2h]$）：
            $$E(f) = \int_{-2h}^{2h} K(t) f^{(4)}(t)\,dt,\qquad\text{其中 }K(t) = \frac{1}{3!}E_x\big[(x - t)_+^3\big]$$
            由公式关于原点的对称性可知 $K(-t) = K(t)$（偶函数），只需考察 $t \in [0, 2h]$：<br/>
            • 当 $t \in [h, 2h]$ 时，节点 $-h, 0, h$ 均满足 $x_i - t \le 0$，故
            $$K(t) = \frac{1}{6}\int_t^{2h} (x - t)^3\,dx = \frac{(2h - t)^4}{24} \ge 0$$
            • 当 $t \in [0, h]$ 时，仅节点 $h$ 满足 $h - t \ge 0$，故
            $$K(t) = \frac{1}{6}\left[\frac{(2h - t)^4}{4} - \frac{8h}{3}(h - t)^3\right]$$
            令 $u = h - t \in [0, h]$（则 $2h - t = h + u$），展开括号内分子：
            $$3(h+u)^4 - 32h u^3 = 3h^4 + 12h^3 u + 18h^2 u^2 - 20h u^3 + 3u^4 = 3h^4 + hu(12h^2 + 18hu - 20u^2) + 3u^4 > 0$$
            （因为 $0 \le u \le h \implies 12h^2 + 18hu - 20u^2 \ge 10h^2 > 0$）。故 Peano 核 $K(t) \ge 0$ 在整个 $[-2h, 2h]$ 上<strong>恒不变号</strong>！</p>

            <p><strong>【第 4 步 · 积分中值定理算出误差常数】</strong><br/>
            由积分第一中值定理，存在 $\eta \in (-2h, 2h)$ 使得 $E(f) = f^{(4)}(\eta)\displaystyle\int_{-2h}^{2h} K(t)\,dt$。将 $f(x) = x^4$（$f^{(4)} \equiv 24$）代入立得核积分：
            $$\int_{-2h}^{2h} K(t)\,dt = \frac{E(x^4)}{4!} = \frac{\left(\dfrac{64}{5} - \dfrac{16}{3}\right)h^5}{24} = \frac{\dfrac{192 - 80}{15}h^5}{24} = \frac{112}{15\times 24}h^5 = \frac{14}{45}h^5$$
            <em>（也可直接对分段 $K(t)$ 积分核验：$2\int_h^{2h}\frac{(2h-t)^4}{24}dt + 2\int_0^h\frac{1}{6}\left[\frac{(2h-t)^4}{4}-\frac{8h}{3}(h-t)^3\right]dt = \frac{1}{60}h^5 + \frac{53}{180}h^5 = \frac{56}{180}h^5 = \frac{14}{45}h^5$！）</em><br/>
            故该求积公式的误差为：
            $$\mathbf{E(f) = \frac{14}{45}h^5 f^{(4)}(\eta)},\qquad \eta \in (-2h,\; 2h)$$</p>`,
          rubric: [
            '代入 1, x, x² 解得 A=C=8h/3, B=-4h/3 并写出完整求积公式（6分）',
            '验证 x³ 成立、x⁴ 不成立，确定最高代数精度为 3（1分）',
            '写出 Peano 核证明其非负不变号，准确计算 E(x⁴)/4!（或直接积分 Peano 核）推得 E(f)=(14/45)h⁵f^(4)(η) 及 η∈(-2h,2h)（5分）',
            '【防丢分提示】千万不要误用 ω(x)=x²(x²-h²) 或 (x²-h²)² 直接套 Hermite 积分中值定理——前者在 [-2h,2h] 上变号、后者积分出来是 23/90 而非 14/45！开型公式证明误差严密做法是 Peano 核非负性 + E(x⁴)/4!！'
          ]
        },
        {
          id: 'e2005-s5', type: 'short', label: '12、（15分 · Ch9 多步法参数家族与四步预估校正）', score: 15, tags: ['ODE待定系数法', '预估校正', '官方答案'],
          question: R`对算法 $y_{n+1}=\dfrac{1}{2}(y_n+y_{n-1})+h(\alpha f_{n+1}+\beta f_n+\gamma f_{n-1})$：<br/>(1) 求最高精度时的 $\alpha,\beta,\gamma$ 与误差；<br/>(2) 求使其为 2 阶算法的参数关系与误差；<br/>(3) 取 $\alpha=0$ 的 2 阶显式方法与梯形法组合形成“预估-修正-校正-改进”四步公式。`,
          hint: R`先展开 $y(t_n+h)-\frac{1}{2}(y_n+y_{n-1}) = \frac{3}{2}hy'_n+\frac{1}{4}h^2y''_n+\frac{1}{4}h^3y'''_n+\frac{1}{48}h^4y^{(4)}_n+O(h^5)$！`,
          solution: R`
            <p><strong>【第 1 步 · 在 $t_n$ 处作 Taylor 展开建立阶条件方程组】</strong><br/>
            将公式左、右两端全部在节点 $t_n$ 处展开至 $O(h^5)$（记 $y_n=y(t_n),\; f_n=y'_n$）：<br/>
            • <strong>左端差项</strong>：
            $$\begin{aligned}
            y(t_n+h) - \frac{1}{2}\big[y(t_n) + y(t_n-h)\big]
            &= \left(y_n + hy'_n + \frac{h^2}{2}y''_n + \frac{h^3}{6}y'''_n + \frac{h^4}{24}y^{(4)}_n\right) \\
            &\quad - \frac{1}{2}\left(2y_n - hy'_n + \frac{h^2}{2}y''_n - \frac{h^3}{6}y'''_n + \frac{h^4}{24}y^{(4)}_n\right) + O(h^5) \\
            &= \frac{3}{2}hy'_n + \frac{1}{4}h^2 y''_n + \frac{1}{4}h^3 y'''_n + \frac{1}{48}h^4 y^{(4)}_n + O(h^5)
            \end{aligned}$$
            • <strong>右端导数项</strong>：
            $$\begin{aligned}
            h\big[\alpha y'(t_n+h) + \beta y'(t_n) + \gamma y'(t_n-h)\big]
            &= (\alpha + \beta + \gamma)hy'_n + (\alpha - \gamma)h^2 y''_n \\
            &\quad + \frac{\alpha + \gamma}{2}h^3 y'''_n + \frac{\alpha - \gamma}{6}h^4 y^{(4)}_n + O(h^5)
            \end{aligned}$$
            两式相减得局部截断误差展开：
            $$\begin{aligned}
            E_n &= \left(\frac{3}{2} - \alpha - \beta - \gamma\right)hy'_n + \left(\frac{1}{4} - \alpha + \gamma\right)h^2 y''_n \\
                &\quad + \left(\frac{1}{4} - \frac{\alpha+\gamma}{2}\right)h^3 y'''_n + \left(\frac{1}{48} - \frac{\alpha-\gamma}{6}\right)h^4 y^{(4)}_n + O(h^5)
            \end{aligned}$$</p>

            <p><strong>【第 2 步 · 解答 (1)：最高精度时的 $\alpha, \beta, \gamma$ 与局部截断误差】</strong><br/>
            有 3 个待定参数，令 $h^1, h^2, h^3$ 项系数全为 $0$：
            $$\begin{cases}
            \alpha + \beta + \gamma = \dfrac{3}{2} & \text{(1)} \\[4pt]
            \alpha - \gamma = \dfrac{1}{4} & \text{(2)} \\[4pt]
            \dfrac{\alpha + \gamma}{2} = \dfrac{1}{4} \implies \alpha + \gamma = \dfrac{1}{2} & \text{(3)}
            \end{cases}$$
            由 (2)、(3) 相加得 $2\alpha = \dfrac{3}{4} \implies \mathbf{\alpha = \dfrac{3}{8}}$；相减得 $2\gamma = \dfrac{1}{4} \implies \mathbf{\gamma = \dfrac{1}{8}}$；代入 (1) 得 $\mathbf{\beta = \dfrac{3}{2} - \dfrac{1}{2} = 1}$。<br/>
            代入 $h^4$ 项系数算出局部截断误差：
            $$\frac{1}{48} - \frac{\alpha - \gamma}{6} = \frac{1}{48} - \frac{1/4}{6} = \frac{1}{48} - \frac{2}{48} = -\frac{1}{48}$$
            故最高可达 <strong>3 阶精度</strong>，局部截断误差为 $\mathbf{E_n = -\dfrac{1}{48}h^4 y^{(4)}(t_n) + O(h^5)}$。</p>

            <p><strong>【第 3 步 · 解答 (2)：2 阶算法的参数关系与局部截断误差】</strong><br/>
            为使算法恰为 2 阶（局部截断误差为 $O(h^3)$ 且 $h^3$ 项非零），只需满足 $h^1, h^2$ 两项阶条件 (1)、(2)，且 $\alpha + \gamma \neq \dfrac{1}{2}$：<br/>
            由 (2) 得 $\mathbf{\alpha = \gamma + \dfrac{1}{4}}$；代入 (1) 得 $\mathbf{\beta = \dfrac{3}{2} - (2\gamma + \dfrac{1}{4}) = \dfrac{5}{4} - 2\gamma}$（其中 $\gamma \neq \dfrac{1}{8}$）。<br/>
            此时 $h^3$ 项系数为：
            $$\frac{1}{4} - \frac{\alpha + \gamma}{2} = \frac{1}{4} - \frac{2\gamma + 1/4}{2} = \frac{1}{4} - \gamma - \frac{1}{8} = \frac{1}{8} - \gamma$$
            故 2 阶算法的局部截断误差为：$\mathbf{E_n = \left(\dfrac{1}{8} - \gamma\right)h^3 y'''(t_n) + O(h^4)}$（$\gamma \neq \dfrac{1}{8}$）。</p>

            <p><strong>【第 4 步 · 解答 (3)：$\alpha = 0$ 显式 2 阶法与梯形法组合四步公式】</strong><br/>
            在 (2) 中令 $\alpha = 0$，得 $\gamma = -\dfrac{1}{4}$，$\;\beta = \dfrac{5}{4} - 2\left(-\dfrac{1}{4}\right) = \dfrac{7}{4}$，得到 2 阶显式预估公式：
            $$p_{n+1} = \frac{1}{2}(y_n + y_{n-1}) + \frac{h}{4}(7f_n - f_{n-1})$$
            其局部截断误差系数为 $\dfrac{1}{8} - \left(-\dfrac{1}{4}\right) = \dfrac{3}{8} = \dfrac{9}{24}$。<br/>
            与之配对的 2 阶梯形（AM2）校正公式 $c_{n+1} = y_n + \dfrac{h}{2}(f_n + f_{n+1})$ 的局部截断误差系数为 $-\dfrac{1}{12} = -\dfrac{2}{24}$。列出两误差方程并相减：
            $$\begin{cases}
            y(t_{n+1}) - p_{n+1} \approx \dfrac{9}{24}h^3 y''' \\[6pt]
            y(t_{n+1}) - c_{n+1} \approx -\dfrac{2}{24}h^3 y'''
            \end{cases} \implies c_{n+1} - p_{n+1} \approx \frac{9 - (-2)}{24}h^3 y''' = \frac{11}{24}h^3 y'''$$
            从而 $h^3 y''' \approx \dfrac{24}{11}(c_{n+1} - p_{n+1})$，代回即得两项修正比例：<br/>
            • 预估误差 $\approx \dfrac{9}{24}\cdot\dfrac{24}{11}(c_{n+1} - p_{n+1}) = \mathbf{\dfrac{9}{11}(c_{n+1} - p_{n+1})}$（预估修正步用上一步 $c_n - p_n$）；<br/>
            • 校正误差 $\approx -\dfrac{2}{24}\cdot\dfrac{24}{11}(c_{n+1} - p_{n+1}) = \mathbf{-\dfrac{2}{11}(c_{n+1} - p_{n+1})}$。<br/>
            合成完整的四步“预估-修正-校正-改进”公式：
            $$\begin{cases}
            \text{预估 (P)：} & p_{n+1} = \dfrac{1}{2}(y_n + y_{n-1}) + \dfrac{h}{4}(7f_n - f_{n-1}) \\[6pt]
            \text{修正 (M)：} & m_{n+1} = p_{n+1} + \dfrac{9}{11}(c_n - p_n) \\[6pt]
            \text{校正 (C)：} & c_{n+1} = y_n + \dfrac{h}{2}\big[f(t_n, y_n) + f(t_{n+1}, m_{n+1})\big] \\[6pt]
            \text{改进 (I)：} & y_{n+1} = c_{n+1} - \dfrac{2}{11}(c_{n+1} - p_{n+1})
            \end{cases}$$</p>`,
          rubric: [
            '正确完成 Taylor 展开并列出 3 个阶条件方程与 h⁴ 项系数（4分）',
            '(1) 准确解得 α=3/8, β=1, γ=1/8 及误差 -(1/48)h⁴y^(4)+O(h⁵)（3分）',
            '(2) 准确给出 2 阶参数关系 α=γ+1/4, β=5/4-2γ(γ≠1/8) 与误差 (1/8-γ)h³y\'\'\'+O(h⁴)（3分）',
            '(3) 正确导出 α=0 时的显式公式与 +(3/8)h³y\'\'\' 误差，算出比例 +9/11 与 -2/11 并完整写出四步公式（5分）',
            '【防丢分提示】展开左端 y_{n+1}-(y_n+y_{n-1})/2 时，y_{n-1} 带负号且有奇次幂负号，双负得正导致 hy\' 系数是 1+1/2=3/2、h³y\'\'\' 系数是 1/6+1/12=1/4，此处务必细心！'
          ]
        },
        {
          id: 'e2005-s6', type: 'short', label: '13、（8分 · Ch4 Lagrange 恒等式证明）', score: 8, tags: ['Lagrange插值', '官方答案'],
          question: R`设 $x_0,x_1,\dots,x_n$ 互异，证明：$\displaystyle\sum_{i=0}^n l_i(0)x_i^{n+1} = (-1)^n x_0x_1\cdots x_n$。`,
          hint: R`令 $f(x)=x^{n+1}$，套用插值余项公式 $f(x)=\sum f(x_i)l_i(x)+\frac{f^{(n+1)}(\xi)}{(n+1)!}\omega(x)$，再令 $x=0$！`,
          solution: R`
            <p><strong>【第 1 步 · 构造辅助函数 $f(x) = x^{n+1}$】</strong><br/>
            取辅助函数 $f(x) = x^{n+1} \in C^\infty(\mathbb{R})$，其 $(n+1)$ 阶导数为常数：
            $$f^{(n+1)}(x) \equiv (n+1)!$$</p>

            <p><strong>【第 2 步 · 写出 $f(x)$ 在节点 $x_0, x_1, \dots, x_n$ 上的 $n$ 次 Lagrange 插值与精确余项】</strong><br/>
            以互异点 $x_0, x_1, \dots, x_n$ 为节点，构造 $f(x) = x^{n+1}$ 的 $n$ 次 Lagrange 插值多项式：
            $$L_n(x) = \sum_{i=0}^n f(x_i)l_i(x) = \sum_{i=0}^n x_i^{n+1}l_i(x)$$
            由 Lagrange 插值余项定理，对任意 $x \in \mathbb{R}$ 存在 $\xi$ 使得：
            $$R_n(x) = f(x) - L_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}\prod_{i=0}^n (x - x_i) = \frac{(n+1)!}{(n+1)!}\prod_{i=0}^n (x - x_i) = \prod_{i=0}^n (x - x_i)$$
            因此对任意实数 $x$ 恒有精确恒等式：
            $$x^{n+1} = \sum_{i=0}^n x_i^{n+1}l_i(x) + \prod_{i=0}^n (x - x_i)$$</p>

            <p><strong>【第 3 步 · 令 $x = 0$ 移项化简证毕】</strong><br/>
            在上述恒等式中令 $x = 0$：
            $$0 = \sum_{i=0}^n x_i^{n+1}l_i(0) + \prod_{i=0}^n (-x_i) = \sum_{i=0}^n l_i(0)x_i^{n+1} + (-1)^{n+1} x_0 x_1\cdots x_n$$
            将最后一项移至等式另一端（注意 $-(-1)^{n+1} = (-1)^n$），立得：
            $$\sum_{i=0}^n l_i(0)x_i^{n+1} = -(-1)^{n+1} x_0 x_1\cdots x_n = (-1)^n x_0 x_1\cdots x_n$$
            证毕。$\blacksquare$</p>`,
          rubric: [
            '正确构造辅助函数 f(x)=x^{n+1} 并指出 f^{(n+1)}(x)≡(n+1)!（2分）',
            '正确写出 n 次 Lagrange 插值恒等式 x^{n+1} = ∑ x_i^{n+1}l_i(x) + ∏(x-x_i)（4分）',
            '代入 x=0，处理 (-1)^{n+1} 符号并移项严谨得出结论（2分）',
            '【防丢分提示】最后一步移项时 -(-1)^{n+1} = (-1)^n 别漏写过渡步，写出完整恒等式再代 x=0 最清晰规范！'
          ]
        }
      ]
    }
  );
})();

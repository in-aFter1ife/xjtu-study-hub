/* ============================================================
   历年真题库 · 第 3 辑（2013–2019 年，共 6 套 · 考场满分全步骤详析版）
   严格按年份升序排列：2013 / 2016 / 2017 A卷 / 2018-01-10 / 2018拓展卷 / 2019-01-09
   ============================================================ */
(function () {
  const R = String.raw;
  window.JSFF_COURSE = window.JSFF_COURSE || {};
  window.JSFF_COURSE.exams = window.JSFF_COURSE.exams || [];

  window.JSFF_COURSE.exams.push(
    // ==================== 2013年1月6日 ====================
    {
      id: 'exam-2013',
      year: 2013,
      sortKey: 2013.01,
      yearBadge: '2013',
      era: '2010-2016',
      title: '2013年1月6日《计算方法 B》真题',
      subtitle: '来源：《2001–2019真题.pdf》P66–P68 · 满分 100 分（填空 20 分 + 解答 80 分）',
      examDate: '2013年1月6日',
      hasOfficialAns: false,
      hasLegacyTopic: true,
      part1Title: '第 1–6 题：填空题（共 20 分）',
      part2Title: '第 7–13 题：计算与推导题（共 80 分）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2013-f1', type: 'fill', label: '第 1 题（4分）', score: 4, tags: ['Ch1 有效数字'],
          question: R`$\sqrt{2}=1.4142135623731\dots$，近似值 $x_1=1.414213611$ 有 ______ 位有效数字，$x_2=1.414213511$ 有 ______ 位有效数字。`,
          answerDisplay: '$8$，$7$',
          accept: ['8,7'],
          solution: R`
            <p>有效数字定义：若近似值 $x = \pm 0.a_1a_2\cdots a_n \times 10^m$（$a_1\neq 0$）满足绝对误差 $|x - x^*| \le \frac{1}{2}\times 10^{m-n}$，则称 $x$ 具有 $n$ 位有效数字。本题 $x_1, x_2$ 均为 $0.14142\cdots\times 10^1$，即 $m=1$。</p>
            <p><strong>① 第一空（$x_1$）</strong>：计算绝对误差
            $$|x_1 - \sqrt{2}| = |1.414213611 - 1.4142135623731\dots| \approx 4.8627\times 10^{-8}$$
            对比临界阈值 $\frac{1}{2}\times 10^{1-8} = 5\times 10^{-8}$：因 $4.8627\times 10^{-8} \le 5\times 10^{-8}$，满足 $n=8$；而对 $n=9$ 有 $5\times 10^{-9} \lt 4.8627\times 10^{-8}$，不满足。故 $x_1$ 有 <strong>$8$</strong> 位有效数字。</p>
            <p><strong>② 第二空（$x_2$）</strong>：计算绝对误差
            $$|x_2 - \sqrt{2}| = |1.414213511 - 1.4142135623731\dots| \approx 5.1373\times 10^{-8}$$
            因 $5.1373\times 10^{-8} > 5\times 10^{-8} = \frac{1}{2}\times 10^{1-8}$（不满足 $n=8$），但 $5.1373\times 10^{-8} \le 5\times 10^{-7} = \frac{1}{2}\times 10^{1-7}$，故 $x_2$ 有 <strong>$7$</strong> 位有效数字。</p>`
        },
        {
          id: 'e2013-f2', type: 'fill', label: '第 2 题（4分）', score: 4, tags: ['Ch2 小主元失真'],
          question: R`在 $F(10,4,-5,5)$ 中解 $\begin{cases}10^{-4}x_1+x_2=1\\x_1+x_2=1.1\end{cases}$，顺序 Gauss 消去得 $x_1=\underline{\quad}$，列主元 Gauss 消去得 $x_1=\underline{\quad}$。`,
          answerDisplay: '$0$，$0.1$（或 $0.1000$）',
          accept: ['0,0.1', '0,0.1000'],
          solution: R`
            <p>在十进制 4 位规格化浮点系 $F(10,4,-5,5)$ 中，每次四则运算后均按 4 位有效数字四舍五入（精确解为 $x_1 \approx 0.10001,\; x_2 \approx 0.99999$）。</p>
            <p><strong>① 顺序 Gauss 消去法</strong>：<br/>
            • 消元乘子：$l_{21} = fl(1 / 10^{-4}) = 0.1000\times 10^5 = 10^4$；<br/>
            • 消去第 2 式中的 $x_1$：<br/>
            $$a_{22}^{(2)} = fl\big(1 - fl(10^4\times 1)\big) = fl(-9999) = -0.9999\times 10^4$$
            $$b_2^{(2)} = fl\big(1.1 - fl(10^4\times 1)\big) = fl(-9998.9) = -0.9999\times 10^4 \quad(\text{4 位舍入失真})$$
            • 回代求解：<br/>
            $$x_2 = fl\left(\frac{-0.9999\times 10^4}{-0.9999\times 10^4}\right) = 0.1000\times 10^1 = 1.000$$
            $$x_1 = fl\left(\frac{fl(1 - fl(1\times 1.000))}{10^{-4}}\right) = fl\left(\frac{0}{10^{-4}}\right) = \mathbf{0}$$
            可见小主元导致大乘子“大数吃小数”，$x_1$ 完全失真。</p>
            <p><strong>② 列主元 Gauss 消去法</strong>：<br/>
            • 比较第 1 列：$|1| > |10^{-4}|$，交换第 1、2 行得 $\begin{cases}x_1 + x_2 = 1.1\\ 10^{-4}x_1 + x_2 = 1\end{cases}$；<br/>
            • 消元乘子：$l_{21} = fl(10^{-4}/1) = 0.1000\times 10^{-3} = 10^{-4}$；<br/>
            • 消元更新第 2 式：<br/>
            $$a_{22}^{(2)} = fl(1 - 10^{-4}\times 1) = fl(0.9999) = 0.9999\times 10^0$$
            $$b_2^{(2)} = fl(1 - fl(10^{-4}\times 1.1)) = fl(1 - 0.00011) = fl(0.99989) = 0.9999\times 10^0$$
            • 回代求解：<br/>
            $$x_2 = fl\left(\frac{0.9999}{0.9999}\right) = 1.000,\qquad x_1 = fl(1.1 - 1.000) = 0.1000\times 10^0 = \mathbf{0.1}$$
            结果与精确解保持 4 位有效数字吻合。</p>`
        },
        {
          id: 'e2013-f3', type: 'fill', label: '第 3 题（2分）', score: 2, tags: ['Ch2 正交阵条件数'],
          question: R`如果 $A$ 是正交矩阵，则 $\mathrm{Cond}_2(A)=\underline{\quad}$。`,
          answerDisplay: '$1$',
          accept: ['1'],
          solution: R`
            <p>若 $A$ 为正交矩阵，则 $A^TA = I$ 且 $A^{-1} = A^T$ 也是正交矩阵。</p>
            <p>由矩阵 2-范数定义：
            $$\|A\|_2 = \sqrt{\rho(A^TA)} = \sqrt{\rho(I)} = 1,\qquad \|A^{-1}\|_2 = \|A^T\|_2 = \sqrt{\rho(AA^T)} = 1$$
            因此 $\mathrm{Cond}_2(A) = \|A\|_2\cdot\|A^{-1}\|_2 = 1\times 1 = \mathbf{1}$（正交矩阵是 2-范数意义下最良态的矩阵）。</p>`
        },
        {
          id: 'e2013-f4', type: 'fill', label: '第 4 题（2分）', score: 2, tags: ['Ch4 差商'],
          question: R`设 $f(x)=x^3+2013x^2+ax+b$，则 $f[0,1,2]=\underline{\quad}$。`,
          answerDisplay: '$2016$',
          accept: ['2016'],
          solution: R`
            <p><strong>方法一（利用差商线性性与幂函数差商公式）</strong>：对 $k=2$ 阶差商，一次与常数项差商为 $0$，$x^2$ 的 2 阶差商恒为 $1$，$x^3$ 的 2 阶差商等于节点之和 $x_0+x_1+x_2$：
            $$f[0,1,2] = (x^3)[0,1,2] + 2013(x^2)[0,1,2] + 0 = (0+1+2) + 2013\times 1 = \mathbf{2016}$$
            <strong>方法二（直接按定义验证）</strong>：取 $a=b=0$（线性项不改变 2 阶差商），$f(0)=0,\; f(1)=2014,\; f(2)=8+8052=8060$；
            $$f[0,1]=2014,\quad f[1,2]=\frac{8060-2014}{2-1}=6046,\quad f[0,1,2]=\frac{6046-2014}{2-0}=\frac{4032}{2}=\mathbf{2016}$$</p>`
        },
        {
          id: 'e2013-f5', type: 'fill', label: '第 5 题（4分）', score: 4, tags: ['Ch4 Lagrange恒等式'],
          question: R`$l_k(x)$ 是以 $\{x_k=k\}_{k=0}^4$ 为节点的 Lagrange 基函数，则 $\displaystyle\sum_{k=0}^4 k l_k(x)=\underline{\quad}$，$\displaystyle\sum_{k=0}^4 (k-x)^4 l_k(x)=\underline{\quad}$。`,
          answerDisplay: '$x$，$0$',
          accept: ['x,0'],
          solution: R`
            <p>共 $5$ 个互异节点 $x_k=k\;(k=0,1,2,3,4)$，对应 4 次 Lagrange 插值对任意次数 $\le 4$ 的多项式 $P(t)$ 均精确成立，即 $\sum_{k=0}^4 P(x_k)l_k(x) \equiv P(x)$。</p>
            <p><strong>① 第一空</strong>：取 $P(t)=t$（次数 $1\le 4$），则
            $$\sum_{k=0}^4 k\, l_k(x) = \sum_{k=0}^4 x_k l_k(x) \equiv \mathbf{x}$$</p>
            <p><strong>② 第二空</strong>：固定 $x$，将 $Q(t) = (t-x)^4$ 视为关于 $t$ 的 4 次多项式（次数 $4\le 4$），用 $\{x_k\}$ 作 4 次 Lagrange 插值精确还原，再令 $t=x$：
            $$\sum_{k=0}^4 (k-x)^4 l_k(x) = \sum_{k=0}^4 Q(x_k)l_k(x) = Q(x) = (x-x)^4 = \mathbf{0}$$</p>`
        },
        {
          id: 'e2013-f6', type: 'fill', label: '第 6 题（4分）', score: 4, tags: ['旧大纲拓展', '约束优化'],
          question: R`<em>【旧大纲拓展】</em>求约束极小化 $\min f(x,y)=2x^2+y^2\;\text{s.t.}\; x+2y=1$，最优解 $x=\underline{\quad},\; y=\underline{\quad}$。`,
          answerDisplay: '$x=1/9,\\; y=4/9$',
          accept: ['1/9,4/9'],
          solution: R`
            <p><strong>方法一（消元法）</strong>：由等式约束 $x+2y=1$ 得 $x = 1-2y$，代入目标函数转化为一元二次函数：
            $$g(y) = 2(1-2y)^2 + y^2 = 2(1 - 4y + 4y^2) + y^2 = 9y^2 - 8y + 2$$
            令一阶导数为零：$g'(y) = 18y - 8 = 0 \implies \mathbf{y = \dfrac{4}{9}}$；因 $g''(y) = 18 > 0$，确为全局极小点。代回约束得 $\mathbf{x = 1 - 2\times\dfrac{4}{9} = \dfrac{1}{9}}$。</p>
            <p><strong>方法二（Lagrange 乘子法验算）</strong>：构造 $\mathcal{L}(x,y,\lambda)=2x^2+y^2+\lambda(x+2y-1)$，由驻点条件 $4x+\lambda=0,\; 2y+2\lambda=0,\; x+2y=1$ 得 $y=4x \implies 9x=1 \implies x=\frac{1}{9},\; y=\frac{4}{9}$。</p>`
        }
      ],
      shortQuestions: [
        {
          id: 'e2013-s1', type: 'short', label: '7、（10分 · Ch2 3×3 Crout 分解）', score: 10, tags: ['Crout分解'],
          question: R`对 $A=\begin{pmatrix}10&20&30\\20&45&80\\30&80&171\end{pmatrix},\; b=\begin{pmatrix}20\\55\\121\end{pmatrix}$ 作 Crout 分解（$L$ 下三角，$U$ 单位上三角）并求解。`,
          hint: R`按 Crout 顺序交替计算：先算 $L$ 第 $k$ 列，再算 $U$ 第 $k$ 行，所有元素均为简洁整数！`,
          solution: R`
            <p><strong>第一步：Crout 分解 $A = LU$（$L$ 为下三角，$U$ 为单位上三角）</strong><br/>
            设 $L=\begin{pmatrix}l_{11}&0&0\\l_{21}&l_{22}&0\\l_{31}&l_{32}&l_{33}\end{pmatrix}$，$U=\begin{pmatrix}1&u_{12}&u_{13}\\0&1&u_{23}\\0&0&1\end{pmatrix}$，利用递推公式 $l_{ik} = a_{ik} - \sum_{r=1}^{k-1}l_{ir}u_{rk}\;(i\ge k)$ 与 $u_{kj} = \frac{1}{l_{kk}}\big(a_{kj} - \sum_{r=1}^{k-1}l_{kr}u_{rj}\big)\;(j > k)$ 逐列逐行计算：</p>
            <ul>
              <li><strong>$k=1$</strong>：$L$ 第 1 列直接取 $A$ 第 1 列：$l_{11}=10,\; l_{21}=20,\; l_{31}=30$；<br/>
              $U$ 第 1 行：$u_{12}=\dfrac{a_{12}}{l_{11}}=\dfrac{20}{10}=2$，$u_{13}=\dfrac{a_{13}}{l_{11}}=\dfrac{30}{10}=3$。</li>
              <li><strong>$k=2$</strong>：$L$ 第 2 列：<br/>
              $l_{22}=a_{22}-l_{21}u_{12}=45-20\times 2=5$；<br/>
              $l_{32}=a_{32}-l_{31}u_{12}=80-30\times 2=20$；<br/>
              $U$ 第 2 行：$u_{23}=\dfrac{a_{23}-l_{21}u_{13}}{l_{22}}=\dfrac{80-20\times 3}{5}=\dfrac{20}{5}=4$。</li>
              <li><strong>$k=3$</strong>：$L$ 第 3 列：<br/>
              $l_{33}=a_{33}-l_{31}u_{13}-l_{32}u_{23}=171-30\times 3-20\times 4=171-90-80=1$。</li>
            </ul>
            <p>故 Crout 分解结果为：
            $$L=\begin{pmatrix}10&0&0\\20&5&0\\30&20&1\end{pmatrix},\qquad U=\begin{pmatrix}1&2&3\\0&1&4\\0&0&1\end{pmatrix}$$</p>
            <p><strong>第二步：前代求解 $Ly = b$</strong>
            $$\begin{cases}10y_1 = 20 \\ 20y_1 + 5y_2 = 55 \\ 30y_1 + 20y_2 + y_3 = 121\end{cases} \implies \begin{cases}y_1 = 2 \\ y_2 = \dfrac{55-40}{5} = 3 \\ y_3 = 121 - 60 - 60 = 1\end{cases} \implies y = \begin{pmatrix}2\\3\\1\end{pmatrix}$$</p>
            <p><strong>第三步：回代求解 $Ux = y$ 与代入检验</strong>
            $$\begin{cases}x_1 + 2x_2 + 3x_3 = 2 \\ x_2 + 4x_3 = 3 \\ x_3 = 1\end{cases} \implies \begin{cases}x_3 = 1 \\ x_2 = 3 - 4\times 1 = -1 \\ x_1 = 2 - 2(-1) - 3(1) = 1\end{cases} \implies \mathbf{x = \begin{pmatrix}1\\-1\\1\end{pmatrix}}$$
            检验：$Ax = (10-20+30,\; 20-45+80,\; 30-80+171)^T = (20,55,121)^T = b$，完全正确。</p>`,
          rubric: [
            '逐列逐行写出 Crout 分解元素计算过程（4分）',
            '正确写出完整矩阵 L 与 U（2分）',
            '前代正确解出 y = (2, 3, 1)^T（2分）',
            '回代正确解出 x = (1, -1, 1)^T 并验算（2分）'
          ]
        },
        {
          id: 'e2013-s2', type: 'short', label: '8、（10分 · Ch4 缺值二次 Hermite 插值）', score: 10, tags: ['Hermite插值'],
          question: R`已知 $y(x_0)=y_0,\; y'(x_0)=y'_0,\; y'(x_1)=y'_1$，求不超过 2 次的插值多项式 $H(x)$。`,
          hint: R`在 $x_0$ 处做 Taylor 待定形式：$H(x)=y_0+y'_0(x-x_0)+c(x-x_0)^2$，再代入 $H'(x_1)=y'_1$ 即可一步解出！`,
          solution: R`
            <p><strong>第一步：按 $x_0$ 处的插值条件设出二次待定多项式</strong><br/>
            因为 $H(x)$ 次数不超过 2，将其按 $(x-x_0)$ 的幂次展开为：
            $$H(x) = a_0 + a_1(x-x_0) + a_2(x-x_0)^2$$
            求一阶导数得 $H'(x) = a_1 + 2a_2(x-x_0)$。<br/>
            代入 $x_0$ 处的两个条件：
            $$\begin{cases}H(x_0) = a_0 = y_0 \\ H'(x_0) = a_1 = y'_0\end{cases}$$
            从而 $H(x) = y_0 + y'_0(x-x_0) + a_2(x-x_0)^2$。</p>
            <p><strong>第二步：代入 $x_1$ 处导数条件解出 $a_2$</strong><br/>
            由 $H'(x_1) = y'_0 + 2a_2(x_1-x_0) = y'_1$，由于节点 $x_1 \neq x_0$，唯一解得：
            $$a_2 = \frac{y'_1 - y'_0}{2(x_1 - x_0)}$$</p>
            <p><strong>第三步：写出所求多项式并核验三个条件</strong><br/>
            $$\mathbf{H(x) = y_0 + y'_0(x-x_0) + \frac{y'_1 - y'_0}{2(x_1 - x_0)}(x-x_0)^2}$$
            检验：$H(x_0)=y_0$；$H'(x)=y'_0+\frac{y'_1-y'_0}{x_1-x_0}(x-x_0)$，故 $H'(x_0)=y'_0,\; H'(x_1)=y'_1$，且 $\deg H \le 2$，完全满足题意。</p>`,
          rubric: [
            '按 (x-x0) 展开并利用 H(x0)=y0, H\'(x0)=y\'0 确定前两项系数（4分）',
            '求导代入 H\'(x1)=y\'1 正确解出二次项系数 a2（4分）',
            '写出最终完整表达式 H(x) 并说明 x1≠x0 唯一性（2分）'
          ]
        },
        {
          id: 'e2013-s3', type: 'short', label: '9、（10分 · Ch3 化对称正定判收敛性）', score: 10, tags: ['对称正定', 'Jacobi', 'Gauss-Seidel'],
          question: R`判断求解 $\begin{cases}2x_1+3x_2+4x_3=9\\3x_1+6x_2+10x_3=19\\2x_1+5x_2+10x_3=15\end{cases}$ 的 Jacobi 与 Gauss-Seidel 迭代是否收敛？为什么？`,
          hint: R`先写出两个分量迭代格式；再注意到将第 3 个方程两边同乘 2 不改变任何迭代矩阵，系数阵即变为对称阵，直接用正定判据验证！`,
          solution: R`
            <p><strong>第一步：写出 Jacobi 与 Gauss-Seidel 分量迭代格式</strong><br/>
            • <strong>Jacobi 迭代格式</strong>：
            $$\begin{cases}x_1^{(k+1)} = \dfrac{1}{2}\big(9 - 3x_2^{(k)} - 4x_3^{(k)}\big) \\[4pt] x_2^{(k+1)} = \dfrac{1}{6}\big(19 - 3x_1^{(k)} - 10x_3^{(k)}\big) \\[4pt] x_3^{(k+1)} = \dfrac{1}{10}\big(15 - 2x_1^{(k)} - 5x_2^{(k)}\big)\end{cases}$$
            • <strong>Gauss-Seidel（GS）迭代格式</strong>：
            $$\begin{cases}x_1^{(k+1)} = \dfrac{1}{2}\big(9 - 3x_2^{(k)} - 4x_3^{(k)}\big) \\[4pt] x_2^{(k+1)} = \dfrac{1}{6}\big(19 - 3x_1^{(k+1)} - 10x_3^{(k)}\big) \\[4pt] x_3^{(k+1)} = \dfrac{1}{10}\big(15 - 2x_1^{(k+1)} - 5x_2^{(k+1)}\big)\end{cases}$$</p>
            <p><strong>第二步：等价行缩放化为对称矩阵并判别正定性（判 GS 收敛性）</strong><br/>
            将第 3 个方程两边同乘 $2$（等价于左乘对角阵 $\mathrm{diag}(1,1,2)$，不改变 $D^{-1}A$ 与迭代矩阵 $B_J, B_{GS}$），系数矩阵变为对称矩阵：
            $$\tilde{A} = \begin{pmatrix}2&3&4\\3&6&10\\4&10&20\end{pmatrix}$$
            逐一计算 $\tilde{A}$ 的各阶顺序主子式：
            $$\Delta_1 = 2 > 0$$
            $$\Delta_2 = \begin{vmatrix}2&3\\3&6\end{vmatrix} = 12 - 9 = 3 > 0$$
            $$\Delta_3 = \begin{vmatrix}2&3&4\\3&6&10\\4&10&20\end{vmatrix} = 2(120-100) - 3(60-40) + 4(30-24) = 40 - 60 + 24 = 4 > 0$$
            各阶顺序主子式均严格大于 $0$，故 $\tilde{A}$ 为<strong>对称正定矩阵</strong>。<br/>
            由对称正定阵收敛定理（推论 3.3.4），<strong>Gauss-Seidel 迭代法对任意初值均收敛</strong>。</p>
            <p><strong>第三步：判别 $2\tilde{D} - \tilde{A}$ 的正定性（判 Jacobi 收敛性）</strong><br/>
            取 $\tilde{D} = \mathrm{diag}(2, 6, 20)$，构造对称矩阵：
            $$2\tilde{D} - \tilde{A} = \begin{pmatrix}2&-3&-4\\-3&6&-10\\-4&-10&20\end{pmatrix}$$
            计算其各阶顺序主子式：
            $$d_1 = 2 > 0,\qquad d_2 = \begin{vmatrix}2&-3\\-3&6\end{vmatrix} = 12 - 9 = 3 > 0$$
            $$d_3 = \begin{vmatrix}2&-3&-4\\-3&6&-10\\-4&-10&20\end{vmatrix} = 2(120-100) - (-3)(-60-40) + (-4)(30+24) = 40 - 300 - 216 = -476 \lt 0$$
            因 $d_3 = -476 \lt 0$，故 $2\tilde{D}-\tilde{A}$ <strong>不正定</strong>。<br/>
            由充要判据（推论 3.3.3：对称正定矩阵的 Jacobi 迭代收敛当且仅当 $2D-A$ 正定），<strong>Jacobi 迭代法不收敛（发散）</strong>。</p>`,
          rubric: [
            '完整写出 Jacobi 与 Gauss-Seidel 分量迭代格式（2分）',
            '将第 3 行同乘 2 化为对称阵并正确计算全部顺序主子式 Δ1=2, Δ2=3, Δ3=4>0（3分）',
            '由对称正定定理正确得出 Gauss-Seidel 收敛（1分）',
            '构造 2D-A 并完整算出其顺序主子式 d1=2, d2=3, d3=-476<0 证不正定（3分）',
            '由充要判据得出 Jacobi 不收敛（1分）'
          ]
        },
        {
          id: 'e2013-s4', type: 'short', label: '10、（10分 · Ch5 三次幂函数最小二乘拟合）', score: 10, tags: ['最小二乘'],
          question: R`用最小二乘法将 $y=\alpha+\beta x^3$ 拟合数据 $(-2,0.42),\;(-1,1.2),\;(0,1.34),\;(1,1.43),\;(2,2.25)$，求 $\alpha,\beta$。`,
          hint: R`选取基函数 $\varphi_0(x)=1,\; \varphi_1(x)=x^3$；由于节点关于原点对称，$\sum x_i^3 = 0$，法方程直接对角化！`,
          solution: R`
            <p><strong>第一步：确定基函数并列出求和计算表</strong><br/>
            取拟合基函数 $\varphi_0(x)=1,\; \varphi_1(x)=x^3$，目标是极小化 $S(\alpha,\beta)=\sum_{i=1}^5(\alpha+\beta x_i^3-y_i)^2$。逐点计算如下：</p>
            <table class="data-table">
              <thead><tr><th>$i$</th><th>$x_i$</th><th>$y_i$</th><th>$x_i^3$</th><th>$x_i^6$</th><th>$x_i^3 y_i$</th></tr></thead>
              <tbody>
                <tr><td>$1$</td><td>$-2$</td><td>$0.42$</td><td>$-8$</td><td>$64$</td><td>$-3.36$</td></tr>
                <tr><td>$2$</td><td>$-1$</td><td>$1.20$</td><td>$-1$</td><td>$1$</td><td>$-1.20$</td></tr>
                <tr><td>$3$</td><td>$0$</td><td>$1.34$</td><td>$0$</td><td>$0$</td><td>$0$</td></tr>
                <tr><td>$4$</td><td>$1$</td><td>$1.43$</td><td>$1$</td><td>$1$</td><td>$1.43$</td></tr>
                <tr><td>$5$</td><td>$2$</td><td>$2.25$</td><td>$8$</td><td>$64$</td><td>$18.00$</td></tr>
                <tr><td><strong>合计 $\sum$</strong></td><td>$0$</td><td><strong>$6.64$</strong></td><td><strong>$0$</strong></td><td><strong>$130$</strong></td><td><strong>$14.87$</strong></td></tr>
              </tbody>
            </table>
            <p><strong>第二步：建立法方程组</strong><br/>
            令 $\dfrac{\partial S}{\partial\alpha}=0,\; \dfrac{\partial S}{\partial\beta}=0$，得法方程：
            $$\begin{pmatrix}\sum 1 & \sum x_i^3 \\ \sum x_i^3 & \sum x_i^6\end{pmatrix}\begin{pmatrix}\alpha \\ \beta\end{pmatrix} = \begin{pmatrix}\sum y_i \\ \sum x_i^3 y_i\end{pmatrix} \implies \begin{pmatrix}5 & 0 \\ 0 & 130\end{pmatrix}\begin{pmatrix}\alpha \\ \beta\end{pmatrix} = \begin{pmatrix}6.64 \\ 14.87\end{pmatrix}$$</p>
            <p><strong>第三步：求解 $\alpha,\beta$ 并写出拟合公式</strong>
            $$\alpha = \frac{6.64}{5} = \mathbf{1.328},\qquad \beta = \frac{14.87}{130} \approx \mathbf{0.1144}$$
            故最小二乘拟合函数为 $\mathbf{y = 1.328 + 0.1144x^3}$（精确分数系为 $y = 1.328 + \dfrac{1487}{13000}x^3$）。</p>`,
          rubric: [
            '明确基函数并准确列出全部求和项（∑1=5, ∑x³=0, ∑x⁶=130, ∑y=6.64, ∑x³y=14.87）（4分）',
            '正确写出法方程组（2分）',
            '解得 α=1.328、β=14.87/130≈0.1144 并写出拟合式（4分）'
          ]
        },
        {
          id: 'e2013-s5', type: 'short', label: '11、（10分 · Ch7 两个迭代格式收敛性判别）', score: 10, tags: ['迭代收敛'],
          question: R`求方程 $x^3+4x^2-10=0$ 在 $[1,2]$ 上的根 $x^*$，判定如下两个迭代格式是否收敛：<br/>(1) $x_{k+1}=\phi_1(x_k)=\left(\dfrac{10}{4+x_k}\right)^{1/2}$；(2) $x_{k+1}=\phi_2(x_k)=x_k-x_k^3-4x_k^2+10$。`,
          hint: R`(1) 在 $[1,2]$ 上用压缩映像定理逐条验自映射与 $|\phi'_1(x)| \lt 1$；(2) 直接算 $|\phi'_2(x)|$ 发现处处远大于 1！`,
          solution: R`
            <p>先验证根的存在唯一性：记 $f(x)=x^3+4x^2-10$，在 $[1,2]$ 上 $f(1)=-5 \lt 0,\; f(2)=14 > 0$，且 $f'(x)=3x^2+8x > 0$，故在 $(1,2)$ 内存在唯一实根 $x^*\approx 1.3652$。</p>
            <p><strong>(1) 判定 $\phi_1(x) = \left(\dfrac{10}{4+x}\right)^{1/2}$：收敛</strong><br/>
            ① <strong>自映射性</strong>：在 $[1,2]$ 上 $4+x > 0$ 且严格单调递增，故 $\phi_1(x)$ 连续且严格单调递减，因此对任意 $x\in[1,2]$ 有：
            $$\phi_1(2) = \sqrt{\frac{10}{6}} = \sqrt{\frac{5}{3}} \approx 1.2910 \le \phi_1(x) \le \phi_1(1) = \sqrt{2} \approx 1.4142$$
            显然 $[1.2910,\, 1.4142] \subset [1,2]$，即 $\phi_1([1,2]) \subseteq [1,2]$。<br/>
            ② <strong>压缩性</strong>：求一阶导数
            $$\phi'_1(x) = -\frac{\sqrt{10}}{2(4+x)^{3/2}}$$
            在 $[1,2]$ 上 $4+x \ge 5$，故
            $$\max_{x\in[1,2]}|\phi'_1(x)| = |\phi'_1(1)| = \frac{\sqrt{10}}{2\times 5^{3/2}} = \frac{\sqrt{2}}{10} \approx 0.1414 \lt 1$$
            由压缩映像定理（Banach 不动点定理），对任意初值 $x_0\in[1,2]$，迭代格式 (1) 均<strong>全局收敛</strong>于唯一根 $x^*$。</p>
            <p><strong>(2) 判定 $\phi_2(x) = x - x^3 - 4x^2 + 10$：不收敛（发散）</strong><br/>
            求一阶导数：
            $$\phi'_2(x) = 1 - 3x^2 - 8x$$
            对任意 $x\in[1,2]$，均有 $3x^2 + 8x \ge 3(1) + 8(1) = 11$，从而：
            $$|\phi'_2(x)| = 3x^2 + 8x - 1 \ge 10 > 1$$
            特别地在根 $x^*\in(1,2)$ 处必有 $|\phi'_2(x^*)| > 10 > 1$。由局部收敛必要条件，对任意 $x_0 \neq x^*$，迭代格式 (2) <strong>必然发散</strong>。</p>`,
          rubric: [
            '证明格式 (1) 在 [1,2] 上满足自映射 φ1([1,2])⊆[1,2]（3分）',
            '求导并证 max|φ1\'(x)| = √2/10 < 1，由压缩映像定理得 (1) 收敛（3分）',
            '求导 φ2\'(x) = 1 - 3x² - 8x 并证在 [1,2] 上恒有 |φ2\'(x)| ≥ 10 > 1 得 (2) 发散（4分）'
          ]
        },
        {
          id: 'e2013-s6', type: 'short', label: '12、（15分 · Ch6 带权 x² 两点 Gauss）', score: 15, tags: ['Gauss型求积'],
          question: R`选取求积节点 $x_0, x_1$ 使 $\displaystyle\int_{-1}^1 x^2 f(x)dx \approx \frac{1}{3}\big[f(x_0)+f(x_1)\big]$ 具有尽可能高的代数精度，求代数精度与误差。`,
          hint: R`有两个待定节点 $x_0, x_1$，依次代入 $f=1, x, x^2$ 求解节点，再依次检验 $x^3, x^4$ 确证最高精度并由 $x^4$ 误差推出余项！`,
          solution: R`
            <p><strong>第一步：求待定求积节点 $x_0, x_1$</strong><br/>
            先验证 $f(x)=1$：左端 $\int_{-1}^1 x^2 dx = \frac{2}{3}$，右端 $\frac{1}{3}(1+1) = \frac{2}{3}$，已精确成立。<br/>
            令公式对 $f(x)=x$ 和 $f(x)=x^2$ 精确成立：
            <ul>
              <li>$f(x)=x$：$\int_{-1}^1 x^3 dx = 0 = \dfrac{1}{3}(x_0 + x_1) \implies x_0 = -x_1$；</li>
              <li>$f(x)=x^2$：$\int_{-1}^1 x^4 dx = \dfrac{2}{5} = \dfrac{1}{3}(x_0^2 + x_1^2) = \dfrac{2}{3}x_1^2 \implies x_1^2 = \dfrac{3}{5}$。</li>
            </ul>
            不妨设 $x_0 \lt x_1$，解得两个求积节点：
            $$\mathbf{x_0 = -\sqrt{\frac{3}{5}},\qquad x_1 = \sqrt{\frac{3}{5}}}$$</p>
            <p><strong>第二步：确定最高代数精度</strong><br/>
            • 检验 $f(x)=x^3$：左端 $\int_{-1}^1 x^5 dx = 0$，右端 $\dfrac{1}{3}\big((-\sqrt{3/5})^3 + (\sqrt{3/5})^3\big) = 0$，精确成立；<br/>
            • 检验 $f(x)=x^4$：左端 $\int_{-1}^1 x^6 dx = \dfrac{2}{7}$，右端 $\dfrac{1}{3}\big(\frac{9}{25} + \frac{9}{25}\big) = \dfrac{6}{25}$；因 $\dfrac{2}{7} \neq \dfrac{6}{25}$，不精确成立。<br/>
            故该求积公式的最高代数精度为 <strong>$3$</strong>（即为带权 $\rho(x)=x^2$ 的 2 点 Gauss 型求积公式，$2n+1=3$）。</p>
            <p><strong>第三步：推导截断误差表达式</strong><br/>
            因公式为带非负权 $\rho(x)=x^2 \ge 0$ 的 2 点 Gauss 求积公式，以 $\omega_2(x)=(x-x_0)(x-x_1)=x^2-\frac{3}{5}$ 构造重节点 Hermite 插值余项，误差可表示为（$\eta\in(-1,1)$）：
            $$E(f) = \frac{f^{(4)}(\eta)}{4!}\int_{-1}^1 x^2\big[\omega_2(x)\big]^2 dx = \frac{f^{(4)}(\eta)}{24}\int_{-1}^1 x^2\left(x^2-\frac{3}{5}\right)^2 dx$$
            计算积分（也可直接由 $E(x^4)$ 算出）：
            $$\int_{-1}^1 \left(x^6 - \frac{6}{5}x^4 + \frac{9}{25}x^2\right)dx = \frac{2}{7} - \frac{12}{25} + \frac{6}{25} = \frac{2}{7} - \frac{6}{25} = \frac{50-42}{175} = \frac{8}{175}$$
            （或直接用 $E(x^4) = \frac{2}{7}-\frac{6}{25} = \frac{8}{175}$，代入 $E(f) = \frac{E(x^4)}{4!}f^{(4)}(\eta)$）：
            $$\mathbf{E(f) = \frac{8/175}{24}f^{(4)}(\eta) = \frac{1}{525}f^{(4)}(\eta),\qquad \eta\in(-1,1)}$$</p>`,
          rubric: [
            '代入 f=1, x, x² 建立方程组并准确求得节点 x0,1 = ∓√(3/5)（6分）',
            '完整检验 f=x³ 精确与 f=x⁴ 不精确，确证最高代数精度为 3（4分）',
            '正确推导出误差系数 1/525 并写明 f^(4)(η) 与 η∈(-1,1)（5分）'
          ]
        },
        {
          id: 'e2013-s7', type: 'short', label: '13、（15分 · Ch9 Hamming 公式推导与 Milne-Hamming 四步法）', score: 15, tags: ['Hamming公式', '预估校正'],
          question: R`对 Hamming 公式 $y_{i+1}=\dfrac{1}{8}(9y_i-y_{i-2})+h(\beta_0f_{i-1}+\beta_1f_i+\beta_2f_{i+1})$：(1) 定最高精度系数与局部截断误差；(2) 与 Milne 显式公式（误差 $\frac{14}{45}h^5y^{(5)}$）合成四步“预估-修正-校正-改进”公式。`,
          hint: R`令 $x_i=0$，依次代入 $y=1, x, x^2, x^3, x^4, x^5$ 求解 $\beta_0,\beta_1,\beta_2$ 并算 $R[x^5]$；第 (2) 问由误差线性消去直接推导出 $\frac{112}{121}$ 与 $-\frac{9}{121}$！`,
          solution: R`
            <p><strong>(1) 求最高精度系数 $\beta_0,\beta_1,\beta_2$ 与局部截断误差</strong><br/>
            记误差泛函 $R[y] = y(x_{i+1}) - \dfrac{1}{8}\big(9y(x_i)-y(x_{i-2})\big) - h\big(\beta_0 y'(x_{i-1}) + \beta_1 y'(x_i) + \beta_2 y'(x_{i+1})\big)$。不妨平移坐标令 $x_i=0$，则 $x_{i-2}=-2h,\; x_{i-1}=-h,\; x_{i+1}=h$。依次代入幂函数 $y(x)=x^k$：</p>
            <ul>
              <li>$y=1$：$R[1] = 1 - \dfrac{1}{8}(9-1) - 0 = 0$（自动满足）；</li>
              <li>$y=x$：$R[x] = h - \dfrac{1}{8}(0 - (-2h)) - h(\beta_0+\beta_1+\beta_2) = 0 \implies \beta_0+\beta_1+\beta_2 = \dfrac{3}{4}$；</li>
              <li>$y=x^2$：$R[x^2] = h^2 - \dfrac{1}{8}(0 - 4h^2) - h\big(-2h\beta_0 + 0 + 2h\beta_2\big) = 0 \implies -2\beta_0 + 2\beta_2 = \dfrac{3}{2} \implies \beta_2 - \beta_0 = \dfrac{3}{4}$；</li>
              <li>$y=x^3$：$R[x^3] = h^3 - \dfrac{1}{8}(0 - (-8h^3)) - h\big(3h^2\beta_0 + 0 + 3h^2\beta_2\big) = 0 \implies 3\beta_0 + 3\beta_2 = 0 \implies \beta_0 + \beta_2 = 0$。</li>
            </ul>
            <p>联立后两式解得 $\beta_0 = -\dfrac{3}{8},\; \beta_2 = \dfrac{3}{8}$，代入第一式得 $\beta_1 = \dfrac{3}{4}$。即：
            $$\mathbf{\beta_0 = -\frac{3}{8},\qquad \beta_1 = \frac{3}{4},\qquad \beta_2 = \frac{3}{8}}$$
            继续检验高次幂以确定阶数与主误差项：</p>
            <ul>
              <li>$y=x^4$：$R[x^4] = h^4 - \dfrac{1}{8}(-16h^4) - 4h^4\big(-\frac{3}{8}(-1) + 0 + \frac{3}{8}(1)\big) = h^4 + 2h^4 - 4h^4\cdot\dfrac{3}{4} = 0$（4 次亦精确！）；</li>
              <li>$y=x^5$：$R[x^5] = h^5 - \dfrac{1}{8}(32h^5) - 5h^5\big(-\frac{3}{8}(1) + 0 + \frac{3}{8}(1)\big) = h^5 - 4h^5 - 0 = -3h^5 \neq 0$。</li>
            </ul>
            <p>故 Hamming 隐式公式为 <strong>4 阶方法</strong>，其局部截断误差为：
            $$E_C = \frac{R[x^5]}{5!}y^{(5)}(\xi) = \frac{-3h^5}{120}y^{(5)}(\xi) = \mathbf{-\frac{1}{40}h^5 y^{(5)}(\xi)}$$</p>
            <p><strong>(2) 合成 Milne-Hamming 四步“预估-修正-校正-改进”公式</strong><br/>
            Milne 4 阶显式预估公式 $p_{i+1} = y_{i-3} + \dfrac{4h}{3}(2f_{i-2}-f_{i-1}+2f_i)$ 的截断误差为 $y(x_{i+1}) - p_{i+1} \approx \dfrac{14}{45}h^5 y^{(5)}$；<br/>
            Hamming 4 阶隐式校正公式 $c_{i+1} = \dfrac{1}{8}(9y_i-y_{i-2}) + \dfrac{3h}{8}(-f_{i-1}+2f_i+f_{i+1})$ 的截断误差为 $y(x_{i+1}) - c_{i+1} \approx -\dfrac{1}{40}h^5 y^{(5)}$。<br/>
            两式相减消去精确解 $y(x_{i+1})$，得步内误差估计：
            $$c_{i+1} - p_{i+1} \approx \left(\frac{14}{45} + \frac{1}{40}\right)h^5 y^{(5)} = \frac{112 + 9}{360}h^5 y^{(5)} = \frac{121}{360}h^5 y^{(5)}$$
            由此反解出两者的截断误差主项：
            $$y(x_{i+1}) - p_{i+1} \approx \frac{14/45}{121/360}(c_{i+1}-p_{i+1}) = \mathbf{\frac{112}{121}}(c_{i+1}-p_{i+1})$$
            $$y(x_{i+1}) - c_{i+1} \approx \frac{-1/40}{121/360}(c_{i+1}-p_{i+1}) = \mathbf{-\frac{9}{121}}(c_{i+1}-p_{i+1})$$
            假定相邻步 $c_i-p_i \approx c_{i+1}-p_{i+1}$ 用以修正预估值，遂得完整的 <strong>Milne-Hamming 四步公式</strong>：
            $$\begin{cases}
            \text{预估（P）：} & p_{i+1} = y_{i-3} + \dfrac{4h}{3}\big(2f_{i-2} - f_{i-1} + 2f_i\big) \\[5pt]
            \text{修正（M）：} & m_{i+1} = p_{i+1} + \dfrac{112}{121}(c_i - p_i) \\[5pt]
            \text{校正（C）：} & c_{i+1} = \dfrac{1}{8}(9y_i - y_{i-2}) + \dfrac{3h}{8}\big[-f_{i-1} + 2f_i + f(x_{i+1}, m_{i+1})\big] \\[5pt]
            \text{改进（F）：} & y_{i+1} = c_{i+1} - \dfrac{9}{121}(c_{i+1} - p_{i+1})
            \end{cases}$$</p>`,
          rubric: [
            '(1) 代入 x, x², x³ 建方程并准确解出 β0=-3/8, β1=3/4, β2=3/8（5分）',
            '(1) 检验 x⁴ 精确成立、算出 R[x⁵]=-3h⁵ 并得 4 阶误差 -(1/40)h⁵y^(5)(ξ)（3分）',
            '(2) 由 Milne 与 Hamming 误差差推导出权系数 112/121 与 -9/121（3分）',
            '(2) 完整写出预估-修正-校正-改进四步公式（4分）'
          ]
        }
      ]
    },

    // ==================== 2016年1月8日 ====================
    {
      id: 'exam-2016',
      year: 2016,
      sortKey: 2016.01,
      yearBadge: '2016',
      era: '2010-2016',
      title: '2016年1月8日《计算方法 B》真题',
      subtitle: '来源：《2001–2019真题.pdf》P69–P71 · 20空填空 + 6道简答',
      examDate: '2016年1月8日',
      hasOfficialAns: false,
      hasLegacyTopic: false,
      part1Title: '一、填空题（20 空 × 2 分 = 40 分）',
      part2Title: '二、简答题（共 6 题，原卷标分 56 分）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2016-f1', type: 'fill', label: '填空 1（8分）', score: 8, tags: ['Ch1 误差分类', '有效数字'],
          question: R`用 $\sqrt[3]{1+x}\approx 1+\frac{1}{3}x$ 产生的误差称 ______ 误差；$fl(\sqrt[3]{2})=0.12599210\times 10^1$ 产生的误差称 ______ 误差，有 ______ 位有效数字，相对舍入误差 $|\delta(x)|\le\underline{\qquad}$。`,
          answerDisplay: '截断，舍入，$8$，$\\frac{1}{2}\\times 10^{-7}$',
          accept: ['截断,舍入,8,0.5*10^-7'],
          solution: R`
            <p><strong>① 第一空</strong>：$\sqrt[3]{1+x} = 1 + \frac{1}{3}x - \frac{1}{9}x^2 + \cdots$，用有限项替代无穷级数，丢弃高阶余项产生的误差称为<strong>截断误差</strong>（方法误差）。<br/>
            <strong>② 第二空</strong>：实数 $\sqrt[3]{2}=1.25992104989\dots$ 在计算机有限字长浮点表示中按四舍五入截位为 $fl(\sqrt[3]{2})=0.12599210\times 10^1$，产生的误差称为<strong>舍入误差</strong>。<br/>
            <strong>③ 第三空</strong>：比较绝对误差 $|1.2599210 - 1.25992104989\dots| \approx 4.989\times 10^{-8} \le 0.5\times 10^{1-8} = 5\times 10^{-8}$，且规格化尾数共 $8$ 位，故有 <strong>$8$</strong> 位有效数字。<br/>
            <strong>④ 第四空</strong>：十进制 $t=8$ 位四舍五入浮点数的相对舍入误差限（机器相对精度）为 $\varepsilon = \dfrac{1}{2}\beta^{1-t} = \dfrac{1}{2}\times 10^{1-8} = \mathbf{\dfrac{1}{2}\times 10^{-7}}$。</p>`
        },
        {
          id: 'e2016-f2', type: 'fill', label: '填空 2（4分）', score: 4, tags: ['Ch4 Lagrange'],
          question: R`通过两点 $(x_1,y_1),(x_2,y_2)$ 的 Lagrange 基函数满足 $l_1(x_1)=\underline{\quad},\; l_2(x_1)=\underline{\quad}$。`,
          answerDisplay: '$1$，$0$',
          accept: ['1,0'],
          solution: R`
            <p>两点 Lagrange 基函数为 $l_1(x)=\dfrac{x-x_2}{x_1-x_2}$，$l_2(x)=\dfrac{x-x_1}{x_2-x_1}$，满足 Kronecker $\delta$ 性质 $l_i(x_j)=\delta_{ij}$：<br/>
            • 代入 $x=x_1$ 得 $l_1(x_1) = \dfrac{x_1-x_2}{x_1-x_2} = \mathbf{1}$；<br/>
            • 代入 $x=x_1$ 得 $l_2(x_1) = \dfrac{x_1-x_1}{x_2-x_1} = \mathbf{0}$。</p>`
        },
        {
          id: 'e2016-f3', type: 'fill', label: '填空 3（6分）', score: 6, tags: ['Ch6 代数精度'],
          question: R`5 个节点的插值型求积公式代数精度至少为 ______ 阶，最多达到 ______ 阶，此时称 ______ 型公式。`,
          answerDisplay: '$4$，$9$，Gauss（高斯）',
          accept: ['4,9,gauss', '4,9,高斯'],
          solution: R`
            <p>记节点数为 $n+1 = 5$，即 $n = 4$：<br/>
            <strong>① 第一空</strong>：由 $n+1$ 个节点构造的插值型求积公式，对任意次数 $\le n$ 的多项式精确成立，故代数精度至少为 $n = \mathbf{4}$ 阶。<br/>
            <strong>② 第二、三空</strong>：若同时自由选取 $n+1=5$ 个节点与 $5$ 个求积系数（共 $2n+2=10$ 个自由参数），可使 $1, x, \dots, x^{2n+1}$ 精确成立，最高代数精度达到 $2n+1 = 2\times 4 + 1 = \mathbf{9}$ 阶，此时称为 <strong>Gauss（高斯）</strong>型求积公式。</p>`
        },
        {
          id: 'e2016-f4', type: 'fill', label: '填空 4（2分）', score: 2, tags: ['Ch1 数值稳定改写'],
          question: R`当正数 $x\gg 1$ 时，应将 $\ln(x+\frac{1}{x})-\ln(x-\frac{1}{x})$ 改写为 ______。`,
          answerDisplay: '$\\ln\\dfrac{x^2+1}{x^2-1}$（或 $\\ln\\left(1+\\dfrac{2}{x^2-1}\\right)$）',
          accept: ['ln((x^2+1)/(x^2-1))', 'ln(1+2/(x^2-1))'],
          solution: R`
            <p>当 $x \gg 1$ 时，$x+\frac{1}{x}$ 与 $x-\frac{1}{x}$ 非常接近，直接计算两对数之差会产生“两个相近数相减”的有效数字严重丢失。利用对数运算律将减法化为除法：
            $$\ln\left(x+\frac{1}{x}\right)-\ln\left(x-\frac{1}{x}\right) = \ln\frac{x+1/x}{x-1/x} = \mathbf{\ln\frac{x^2+1}{x^2-1}} = \ln\!\left(1+\frac{2}{x^2-1}\right)$$
            （若使用高精度函数 <code>log1p</code>，写作 $\ln(1 + \frac{2}{x^2-1})$ 更优）。</p>`
        },
        {
          id: 'e2016-f5', type: 'fill', label: '填空 5（4分）', score: 4, tags: ['Ch4 差商'],
          question: R`$f(x)=2016x^6+2014x^4+2012x^2+2010$，则 $f[0,1,2,3,4,5,6]=\underline{\quad}$，$f[2010,\dots,2017]=\underline{\quad}$。`,
          answerDisplay: '$2016$，$0$',
          accept: ['2016,0'],
          solution: R`
            <p>由差商与导数的关系 $f[x_0,x_1,\dots,x_k] = \dfrac{f^{(k)}(\xi)}{k!}$，对 $6$ 次多项式 $f(x)=2016x^6+\cdots$：<br/>
            <strong>① 第一空</strong>：节点 $0,1,2,3,4,5,6$ 共 $7$ 个节点，对应 <strong>6 阶差商</strong>，等于 $6$ 次项首系数 $\dfrac{f^{(6)}(\xi)}{6!} = \mathbf{2016}$。<br/>
            <strong>② 第二空</strong>：节点 $2010,2011,\dots,2017$ 共 $8$ 个节点，对应 <strong>7 阶差商</strong>；因 $f^{(7)}(x)\equiv 0$，故差商恒等于 $\mathbf{0}$。</p>`
        },
        {
          id: 'e2016-f6', type: 'fill', label: '填空 6（4分）', score: 4, tags: ['Ch7 牛顿法'],
          question: R`求解 $f(x)-1+x=0$ 的牛顿迭代格式为 ______，收敛速度一般为 ______。`,
          answerDisplay: '$x_{k+1}=x_k-\\dfrac{f(x_k)-1+x_k}{f\'(x_k)+1}$，二阶（平方）收敛',
          accept: ['二阶', '平方'],
          solution: R`
            <p><strong>① 第一空</strong>：令 $g(x) = f(x) - 1 + x$，求导得 $g'(x) = f'(x) + 1$。代入标准牛顿迭代公式 $x_{k+1} = x_k - \dfrac{g(x_k)}{g'(x_k)}$ 即得：
            $$\mathbf{x_{k+1} = x_k - \frac{f(x_k) - 1 + x_k}{f'(x_k) + 1}}$$
            <strong>② 第二空</strong>：在单根 $x^*$（$g'(x^*)\neq 0$）附近，迭代函数 $\varphi(x)=x-\frac{g(x)}{g'(x)}$ 满足 $\varphi'(x^*)=0,\; \varphi''(x^*)=\frac{g''(x^*)}{g'(x^*)}$，故收敛速度一般为<strong>二阶（平方）收敛</strong>。</p>`
        },
        {
          id: 'e2016-f7', type: 'fill', label: '填空 7（8分）', score: 8, tags: ['Ch9 绝对稳定域'],
          question: R`对 $y'=\lambda y$：后退 Euler 特征多项式为 ______，绝对稳定域为 ______；中点法特征多项式为 ______，绝对稳定域为 ______。`,
          answerDisplay: '$(1-\\bar{h})\\xi-1$，$\\bar{h} \\lt 0$ 或 $\\bar{h}>2$（复平面 $|1-\\bar{h}|>1$）；$\\xi^2-2\\bar{h}\\xi-1$，$\\varnothing$（空集）',
          accept: ['空集'],
          solution: R`
            <p>将模型方程 $y'=\lambda y$（记 $\bar{h} = \lambda h$）分别代入两方法：</p>
            <p><strong>① 后退 Euler 公式</strong>：$y_{i+1} = y_i + h\lambda y_{i+1} \implies (1-\bar{h})y_{i+1} - y_i = 0$。<br/>
            • 特征多项式为 $\mathbf{(1-\bar{h})\xi - 1}$（或其相反数）；<br/>
            • 特征根 $\xi = \dfrac{1}{1-\bar{h}}$，绝对稳定要求 $|\xi| \lt 1 \iff |1-\bar{h}| > 1$（实数域为 $\mathbf{\bar{h} \lt 0 \text{ 或 } \bar{h} > 2}$，复平面为以 $(1,0)$ 为圆心、半径 $1$ 的闭圆外部，包含整个左半复平面，故 A-稳定）。</p>
            <p><strong>② 中点法（两步显式）</strong>：$y_{i+1} - y_{i-1} = 2h\lambda y_i \implies y_{i+1} - 2\bar{h}y_i - y_{i-1} = 0$。<br/>
            • 特征多项式为 $\mathbf{\xi^2 - 2\bar{h}\xi - 1}$；<br/>
            • 设两特征根为 $\xi_1,\xi_2$，由韦达定理 $\xi_1\xi_2 = -1 \implies |\xi_1|\cdot|\xi_2| = 1$，因此无论 $\bar{h}$ 取何值，必有 $\max(|\xi_1|,|\xi_2|) \ge 1$，绝不可能两根模均严格小于 $1$！故绝对稳定域为<strong>空集 $\varnothing$</strong>（仅弱稳定）。</p>`
        },
        {
          id: 'e2016-f8', type: 'fill', label: '填空 8（4分）', score: 4, tags: ['Ch2 向量范数'],
          question: R`对 $x=(x_1,x_2,x_3)^T$：$\|x\|_A=|x_1+x_2|+|x_3|$ 是否是范数？______；$\|x\|_B=|x_1+x_2|+|x_2|+|x_1+x_3|$ 是否是范数？______。`,
          answerDisplay: '否，是',
          accept: ['否,是'],
          solution: R`
            <p>向量范数必须同时满足正定性、齐次性与三角不等式三条公理。</p>
            <p><strong>① 第一空（$\|x\|_A$）：否</strong>。取非零向量 $x=(1,-1,0)^T \neq 0$，计算得 $\|x\|_A = |1+(-1)| + |0| = 0$，违背正定性（$x\neq 0 \implies \|x\| > 0$），故<strong>不是</strong>向量范数。</p>
            <p><strong>② 第二空（$\|x\|_B$）：是</strong>。记 $M = \begin{pmatrix}1&1&0\\0&1&0\\1&0&1\end{pmatrix}$，则 $\|x\|_B = \|Mx\|_1$。<br/>
            计算行列式 $\det(M) = 1\cdot(1\cdot 1 - 0) = 1 \neq 0$，故 $M$ 可逆（$Mx=0 \iff x=0$）：<br/>
            • 正定性：$\|x\|_B \ge 0$，且 $\|x\|_B=0 \iff x_1+x_2=0,\; x_2=0,\; x_1+x_3=0 \iff x_1=x_2=x_3=0$；<br/>
            • 齐次性：$\|cx\|_B = \|M(cx)\|_1 = |c|\|Mx\|_1 = |c|\|x\|_B$；<br/>
            • 三角不等式：$\|x+y\|_B = \|Mx+My\|_1 \le \|Mx\|_1 + \|My\|_1 = \|x\|_B + \|y\|_B$。<br/>
            三条公理全部成立，故<strong>是</strong>向量范数。</p>`
        }
      ],
      shortQuestions: [
        {
          id: 'e2016-s1', type: 'short', label: '简答 1（6分 · Ch2 验证矩阵与向量范数相容性）', score: 6, tags: ['范数相容性'],
          question: R`已知 $A=\begin{pmatrix}-5&-3&1\\4&0&1\\4&1&-2\end{pmatrix},\; x=\begin{pmatrix}2\\-5\\1\end{pmatrix}$，验证 $\|Ax\|_1\le\|A\|_1\|x\|_1$ 与 $\|Ax\|_\infty\le\|A\|_\infty\|x\|_\infty$。`,
          hint: R`先算乘积向量 $Ax=(6,9,1)^T$，再按列和范数（1-范数）与行和范数（$\infty$-范数）逐个计算对比！`,
          solution: R`
            <p><strong>第一步：计算乘积向量 $Ax$</strong>
            $$Ax = \begin{pmatrix}-5&-3&1\\4&0&1\\4&1&-2\end{pmatrix}\begin{pmatrix}2\\-5\\1\end{pmatrix} = \begin{pmatrix}-5(2) + (-3)(-5) + 1(1) \\ 4(2) + 0(-5) + 1(1) \\ 4(2) + 1(-5) + (-2)(1)\end{pmatrix} = \begin{pmatrix}6\\9\\1\end{pmatrix}$$</p>
            <p><strong>第二步：验证 1-范数相容性 $\|Ax\|_1 \le \|A\|_1\|x\|_1$</strong><br/>
            • $\|Ax\|_1 = |6| + |9| + |1| = 16$；<br/>
            • $\|x\|_1 = |2| + |-5| + |1| = 8$；<br/>
            • $\|A\|_1$（最大列绝对值和）：<br/>
            第 1 列 $|-5|+|4|+|4|=13$，第 2 列 $|-3|+|0|+|1|=4$，第 3 列 $|1|+|1|+|-2|=4$，故 $\|A\|_1 = \max\{13,4,4\} = 13$。<br/>
            比较：$\|Ax\|_1 = 16 \le 13\times 8 = 104 = \|A\|_1\|x\|_1$，相容不等式成立！</p>
            <p><strong>第三步：验证 $\infty$-范数相容性 $\|Ax\|_\infty \le \|A\|_\infty\|x\|_\infty$</strong><br/>
            • $\|Ax\|_\infty = \max\{|6|,|9|,|1|\} = 9$；<br/>
            • $\|x\|_\infty = \max\{|2|,|-5|,|1|\} = 5$；<br/>
            • $\|A\|_\infty$（最大行绝对值和）：<br/>
            第 1 行 $|-5|+|-3|+|1|=9$，第 2 行 $|4|+|0|+|1|=5$，第 3 行 $|4|+|1|+|-2|=7$，故 $\|A\|_\infty = \max\{9,5,7\} = 9$。<br/>
            比较：$\|Ax\|_\infty = 9 \le 9\times 5 = 45 = \|A\|_\infty\|x\|_\infty$，相容不等式成立！</p>`,
          rubric: [
            '正确计算出乘积向量 Ax = (6, 9, 1)^T（2分）',
            '正确算出 ||Ax||_1=16, ||A||_1=13, ||x||_1=8 并验证 16 ≤ 104（2分）',
            '正确算出 ||Ax||_∞=9, ||A||_∞=9, ||x||_∞=5 并验证 9 ≤ 45（2分）'
          ]
        },
        {
          id: 'e2016-s2', type: 'short', label: '简答 2（8分 · Ch4 符号缺值二次 Hermite 与误差）', score: 8, tags: ['Hermite插值'],
          question: R`已知 $y(x_0)=y_0,\; y'(x_1)=y'_1,\; y(x_2)=y_2$，给出不超过 2 次的插值多项式及误差估计式。`,
          hint: R`先用 $x_0, x_2$ 写出一次 Newton 插值，再加上含待定系数的二次项 $\alpha(x-x_0)(x-x_2)$，代入 $H'(x_1)=y'_1$ 求解，并注意唯一存在条件 $x_1 \neq \frac{x_0+x_2}{2}$！`,
          solution: R`
            <p><strong>第一步：构造满足 $x_0, x_2$ 处函数值条件的二次待定多项式</strong><br/>
            记一阶差商 $y[x_0, x_2] = \dfrac{y_2 - y_0}{x_2 - x_0}$，设不超过 2 次的插值多项式为：
            $$H(x) = y_0 + y[x_0, x_2](x - x_0) + \alpha(x - x_0)(x - x_2)$$
            易验证无论 $\alpha$ 取何值，均有 $H(x_0) = y_0,\; H(x_2) = y_2$。</p>
            <p><strong>第二步：代入 $H'(x_1)=y'_1$ 确定系数 $\alpha$ 与唯一存在条件</strong><br/>
            对 $H(x)$ 求导：
            $$H'(x) = y[x_0, x_2] + \alpha\big[(x - x_2) + (x - x_0)\big] = y[x_0, x_2] + \alpha(2x - x_0 - x_2)$$
            代入 $x = x_1$ 并令 $H'(x_1) = y'_1$：
            $$y[x_0, x_2] + \alpha(2x_1 - x_0 - x_2) = y'_1$$
            当且仅当 $\mathbf{x_1 \neq \dfrac{x_0 + x_2}{2}}$ 时，存在唯一解：
            $$\alpha = \frac{y'_1 - y[x_0, x_2]}{2x_1 - x_0 - x_2} = \frac{y'_1 - \dfrac{y_2 - y_0}{x_2 - x_0}}{2x_1 - x_0 - x_2}$$
            故所求二次插值多项式为：
            $$\mathbf{H(x) = y_0 + \frac{y_2 - y_0}{x_2 - x_0}(x - x_0) + \frac{y'_1 - \dfrac{y_2 - y_0}{x_2 - x_0}}{2x_1 - x_0 - x_2}(x - x_0)(x - x_2)}$$
            （注：若 $x_1 = \frac{x_0+x_2}{2}$，则由中点导数恰等于割线斜率的退化性，多项式不存在或不唯一。）</p>
            <p><strong>第三步：截断误差估计式</strong><br/>
            记 $R(x) = y(x) - H(x)$，显然 $R(x_0)=R(x_2)=0,\; R'(x_1)=0$。设 $y \in C^3[a,b]$，构造满足 $q(x_0)=q(x_2)=0$ 且 $q'(x_1)=0$ 的首一三次多项式 $q(t)=(t-x_0)(t-x_2)(t-c)$，由 $q'(x_1)=(2x_1-x_0-x_2)(x_1-c)+(x_1-x_0)(x_1-x_2)=0$ 得：
            $$c = x_1 + \frac{(x_1-x_0)(x_1-x_2)}{2x_1-x_0-x_2}$$
            当 $x_1$ 在区间 $[x_0,x_2]$ 之外（标准 Rolle 条件成立）时，令 $\Phi(t)=R(t)-\dfrac{R(x)}{q(x)}q(t)$，应用 Rolle 定理可得截断误差：
            $$\mathbf{R(x) = \frac{y'''(\xi)}{3!}(x-x_0)(x-x_2)(x-c),\qquad \xi \text{ 介于 } x, x_0, x_1, x_2 \text{ 之间}}$$
            （对一般 $x_1\neq \frac{x_0+x_2}{2}$，记 $M_3=\max|y'''|$，亦可通过在 $x_0$ 处泰勒展开验证误差阶为 $O(h^3)$，且满足 $R(x_0)=R(x_2)=R'(x_1)=0$。）</p>`,
          rubric: [
            '正确设出满足 x0, x2 条件的待定二次多项式（2分）',
            '求导并代入 H\'(x1)=y\'1 正确解出系数 α 与完整 H(x)（3分）',
            '明确指出插值唯一存在的充要条件 x1 ≠ (x0+x2)/2（1分）',
            '给出截断误差表达式与合理推导说明（2分）'
          ]
        },
        {
          id: 'e2016-s3', type: 'short', label: '简答 3（12分 · Ch2/3 4×4 LU 分解 + Jacobi/GS 收敛性）', score: 12, tags: ['LU分解', '对称正定'],
          question: R`对 $\begin{pmatrix}9&18&9&-27\\18&45&0&-45\\9&0&126&9\\-27&-45&9&135\end{pmatrix}x=\begin{pmatrix}1\\2\\16\\8\end{pmatrix}$：(1) 作 $LU$ 分解并求解；(2) 写 Jacobi 与 GS 格式并判断收敛性。`,
          hint: R`做完 Doolittle 分解后，利用对称阵 $A$ 的 $U$ 对角主元全正可直接证明 $A$ 对称正定（得 GS 收敛），再对 $2D-A$ 做顺序消元看第 4 主元符号！`,
          solution: R`
            <p><strong>(1) Doolittle 分解 $A = LU$（$L$ 单位下三角，$U$ 上三角）与求解</strong><br/>
            按 Doolittle 递推公式 $u_{kj}=a_{kj}-\sum_{r=1}^{k-1}l_{kr}u_{rj}\;(j\ge k)$ 与 $l_{ik}=\frac{1}{u_{kk}}(a_{ik}-\sum_{r=1}^{k-1}l_{ir}u_{rk})\;(i > k)$ 逐行逐列展开：</p>
            <ul>
              <li><strong>$k=1$</strong>：$U$ 第 1 行：$u_{11}=9,\; u_{12}=18,\; u_{13}=9,\; u_{14}=-27$；<br/>
              $L$ 第 1 列：$l_{21}=\frac{18}{9}=2,\; l_{31}=\frac{9}{9}=1,\; l_{41}=\frac{-27}{9}=-3$。</li>
              <li><strong>$k=2$</strong>：$U$ 第 2 行：<br/>
              $u_{22}=45-2(18)=9$；$u_{23}=0-2(9)=-18$；$u_{24}=-45-2(-27)=9$；<br/>
              $L$ 第 2 列：<br/>
              $l_{32}=\frac{0-1(18)}{9}=-2$；$l_{42}=\frac{-45-(-3)(18)}{9}=\frac{9}{9}=1$。</li>
              <li><strong>$k=3$</strong>：$U$ 第 3 行：<br/>
              $u_{33}=126-1(9)-(-2)(-18)=126-9-36=81$；<br/>
              $u_{34}=9-1(-27)-(-2)(9)=9+27+18=54$；<br/>
              $L$ 第 3 列：$l_{43}=\frac{9-(-3)(9)-1(-18)}{81}=\frac{9+27+18}{81}=\frac{54}{81}=\dfrac{2}{3}$。</li>
              <li><strong>$k=4$</strong>：$U$ 第 4 行：<br/>
              $u_{44}=135-(-3)(-27)-1(9)-\frac{2}{3}(54)=135-81-9-36=9$。</li>
            </ul>
            <p>由此得完整 $LU$ 分解：
            $$L=\begin{pmatrix}1&0&0&0\\2&1&0&0\\1&-2&1&0\\-3&1&2/3&1\end{pmatrix},\qquad U=\begin{pmatrix}9&18&9&-27\\0&9&-18&9\\0&0&81&54\\0&0&0&9\end{pmatrix}$$
            <strong>前代解 $Ly = b$</strong>：
            $$\begin{cases}y_1 = 1 \\ y_2 = 2 - 2(1) = 0 \\ y_3 = 16 - 1(1) - (-2)(0) = 15 \\ y_4 = 8 - (-3)(1) - 1(0) - \frac{2}{3}(15) = 8 + 3 - 10 = 1\end{cases} \implies y = \begin{pmatrix}1\\0\\15\\1\end{pmatrix}$$
            <strong>回代解 $Ux = y$</strong>：
            $$\begin{cases}9x_4 = 1 \implies x_4 = \dfrac{1}{9} \\[4pt] 81x_3 + 54(\frac{1}{9}) = 15 \implies 81x_3 = 9 \implies x_3 = \dfrac{1}{9} \\[4pt] 9x_2 - 18(\frac{1}{9}) + 9(\frac{1}{9}) = 0 \implies 9x_2 = 1 \implies x_2 = \dfrac{1}{9} \\[4pt] 9x_1 + 18(\frac{1}{9}) + 9(\frac{1}{9}) - 27(\frac{1}{9}) = 1 \implies 9x_1 = 1 \implies x_1 = \dfrac{1}{9}\end{cases}$$
            故唯一解为 $\mathbf{x = \left(\dfrac{1}{9},\; \dfrac{1}{9},\; \dfrac{1}{9},\; \dfrac{1}{9}\right)^T}$（代入原方程每行行和恰为 $9, 18, 144, 72$，除以 $9$ 恰得 $1, 2, 16, 8$，验算无误）。</p>
            <p><strong>(2) Jacobi 与 Gauss-Seidel 迭代格式及收敛性判断</strong><br/>
            • <strong>Jacobi 迭代格式</strong>：
            $$\begin{cases}x_1^{(k+1)} = \dfrac{1}{9}\big(1 - 18x_2^{(k)} - 9x_3^{(k)} + 27x_4^{(k)}\big) \\[3pt] x_2^{(k+1)} = \dfrac{1}{45}\big(2 - 18x_1^{(k)} + 45x_4^{(k)}\big) \\[3pt] x_3^{(k+1)} = \dfrac{1}{126}\big(16 - 9x_1^{(k)} - 9x_4^{(k)}\big) \\[3pt] x_4^{(k+1)} = \dfrac{1}{135}\big(8 + 27x_1^{(k)} + 45x_2^{(k)} - 9x_3^{(k)}\big)\end{cases}$$
            • <strong>Gauss-Seidel（GS）迭代格式</strong>：
            $$\begin{cases}x_1^{(k+1)} = \dfrac{1}{9}\big(1 - 18x_2^{(k)} - 9x_3^{(k)} + 27x_4^{(k)}\big) \\[3pt] x_2^{(k+1)} = \dfrac{1}{45}\big(2 - 18x_1^{(k+1)} + 45x_4^{(k)}\big) \\[3pt] x_3^{(k+1)} = \dfrac{1}{126}\big(16 - 9x_1^{(k+1)} - 9x_4^{(k)}\big) \\[3pt] x_4^{(k+1)} = \dfrac{1}{135}\big(8 + 27x_1^{(k+1)} + 45x_2^{(k+1)} - 9x_3^{(k+1)}\big)\end{cases}$$
            <strong>收敛性分析</strong>：<br/>
            ① <strong>GS 收敛</strong>：显然 $A = A^T$ 为对称矩阵；又由 (1) 的 $LU$ 分解，上三角阵 $U$ 的四个对角主元为 $u_{11}=9,\; u_{22}=9,\; u_{33}=81,\; u_{44}=9$ 全部严格大于 $0$（等价于各阶顺序主子式 $\Delta_1=9,\; \Delta_2=81,\; \Delta_3=6561,\; \Delta_4=59049$ 全为正），故 $A$ <strong>对称正定</strong>。由推论 3.3.4，<strong>Gauss-Seidel 迭代法对任意初值均收敛</strong>。<br/>
            ② <strong>Jacobi 发散</strong>：构造对称矩阵 $2D - A$ 并做顺序 Gauss 消元求主元：
            $$2D-A = \begin{pmatrix}9&-18&-9&27\\-18&45&0&45\\-9&0&126&-9\\27&45&-9&135\end{pmatrix} \xrightarrow{\text{第1步消元}} \begin{pmatrix}9&-18&-9&27\\0&9&-18&99\\0&-18&117&18\\0&99&18&54\end{pmatrix}$$
            $$\xrightarrow{\text{第2步消元}} \begin{pmatrix}9&-18&-9&27\\0&9&-18&99\\0&0&81&216\\0&0&216&-1035\end{pmatrix} \xrightarrow{\text{第3步消元}} \begin{pmatrix}9&-18&-9&27\\0&9&-18&99\\0&0&81&216\\0&0&0&-1611\end{pmatrix}$$
            消元所得主元依次为 $(9,\; 9,\; 81,\; -1611)$，第 4 主元 $-1611 \lt 0$（即 $\det(2D-A) = 9\times 9\times 81\times(-1611) \lt 0$），故 $2D-A$ <strong>不正定</strong>！由推论 3.3.3（对称正定阵的 Jacobi 收敛当且仅当 $2D-A$ 正定），<strong>Jacobi 迭代法不收敛</strong>。</p>`,
          rubric: [
            '(1) 逐行逐列正确完成 4×4 Doolittle 分解得出 L 与 U（4分）',
            '(1) 正确完成前代 y=(1,0,15,1)^T 与回代 x=(1/9,1/9,1/9,1/9)^T（2分）',
            '(2) 完整写出 Jacobi 与 Gauss-Seidel 分量迭代格式（2分）',
            '(2) 由 A 对称且 U 全部主元 (9,9,81,9)>0 证 A 正定，判 GS 收敛（2分）',
            '(2) 对 2D-A 消元算出主元 (9,9,81,-1611) 证不正定，判 Jacobi 不收敛（2分）'
          ]
        },
        {
          id: 'e2016-s4', type: 'short', label: '简答 4（10分 · Ch7 两个收敛迭代法求根）', score: 10, tags: ['简单迭代', '牛顿法'],
          question: R`方程 $x^3-2x-5=0$ 在 $[2,3]$ 中有一实根，写出并证明两个收敛的迭代格式，并用其一求出该根（精度至小数点后 4 位）。`,
          hint: R`推荐格式一：立方根压缩迭代 $x_{k+1}=(2x_k+5)^{1/3}$；格式二：牛顿迭代 $x_{k+1}=x_k-\frac{x_k^3-2x_k-5}{3x_k^2-2}$，取 $x_0=2.1$ 只需两步即达 5 位小数精度！`,
          solution: R`
            <p>记 $f(x)=x^3-2x-5$，因 $f(2)=-1 \lt 0,\; f(3)=16 > 0$ 且 $f'(x)=3x^2-2 > 0\;(\forall x\in[2,3])$，故方程在 $(2,3)$ 内有唯一实根 $x^*$。</p>
            <p><strong>格式一：简单压缩迭代法 $x_{k+1} = \varphi_1(x_k) = (2x_k + 5)^{1/3}$</strong><br/>
            • <strong>自映射性</strong>：$\varphi_1(x)$ 在 $[2,3]$ 上连续且单调递增，故对任意 $x\in[2,3]$：
            $$2 \lt 9^{1/3} \approx 2.0801 = \varphi_1(2) \le \varphi_1(x) \le \varphi_1(3) = 11^{1/3} \approx 2.2240 \lt 3$$
            即 $\varphi_1([2,3]) \subseteq [2,3]$。<br/>
            • <strong>压缩性</strong>：$\varphi'_1(x) = \dfrac{2}{3(2x+5)^{2/3}}$，在 $[2,3]$ 上有：
            $$\max_{x\in[2,3]}|\varphi'_1(x)| = \frac{2}{3\times 9^{2/3}} \approx 0.1541 \lt 1$$
            由压缩映像定理，对任意初值 $x_0\in[2,3]$，格式一均<strong>全局收敛</strong>于 $x^*$。</p>
            <p><strong>格式二：牛顿迭代法 $x_{k+1} = \varphi_2(x_k) = x_k - \dfrac{x_k^3 - 2x_k - 5}{3x_k^2 - 2}$</strong><br/>
            在 $[2,3]$ 上逐项检验牛顿法全局收敛定理（TH 7.1.4）：<br/>
            ① $f(2)=-1 \lt 0,\; f(3)=16 > 0 \implies f(2)f(3) \lt 0$；<br/>
            ② $f'(x)=3x^2-2 \ge 10 > 0$（一阶导数不变号）；<br/>
            ③ $f''(x)=6x \ge 12 > 0$（二阶导数不变号）；<br/>
            ④ 取初值 $x_0 = 2.1 \in [2,3]$（或 $x_0=3$），检验 $f(2.1)=2.1^3-4.2-5=9.261-9.2=0.061 > 0$，满足 $f(x_0)f''(x_0) > 0$。<br/>
            故牛顿迭代从 $x_0=2.1$ 出发<strong>单调递减且二阶收敛</strong>于唯一实根 $x^*$。</p>
            <p><strong>数值求解（选用二阶收敛的牛顿法，取 $x_0=2.1$）</strong>：<br/>
            • $k=0$：$x_0 = 2.1$，$f(2.1) = 9.261 - 4.2 - 5 = 0.061$，$f'(2.1) = 3(4.41) - 2 = 11.23$，
            $$x_1 = 2.1 - \frac{0.061}{11.23} \approx 2.1 - 0.0054319 = 2.094568$$
            • $k=1$：$x_1 = 2.094568$，$f(x_1) \approx 9.189322 - 4.189136 - 5 = 0.000186$，$f'(x_1) \approx 3(4.387215) - 2 = 11.161645$，
            $$x_2 = 2.094568 - \frac{0.000186}{11.161645} \approx 2.094568 - 0.0000167 = 2.094551$$
            迭代过程汇总如下表：</p>
            <table class="data-table">
              <thead><tr><th>$k$</th><th>$x_k$</th><th>$f(x_k)$</th><th>$f'(x_k)$</th><th>$x_{k+1}$</th><th>$|x_{k+1}-x_k|$</th></tr></thead>
              <tbody>
                <tr><td>$0$</td><td>$2.100000$</td><td>$0.061000$</td><td>$11.230000$</td><td>$2.094568$</td><td>$5.43\times 10^{-3}$</td></tr>
                <tr><td>$1$</td><td>$2.094568$</td><td>$0.000186$</td><td>$11.161647$</td><td>$2.094551$</td><td>$1.67\times 10^{-5} \lt 5\times 10^{-5}$</td></tr>
              </tbody>
            </table>
            <p>因 $|x_2 - x_1| \approx 1.7\times 10^{-5} \lt 0.5\times 10^{-4}$（且 $f(2.09455) \lt 0,\; f(2.09456) > 0$），故精确到小数点后 4 位的实根为 $\mathbf{x^* \approx 2.0946}$。</p>`,
          rubric: [
            '构造简单压缩迭代格式 φ1=(2x+5)^(1/3) 并严密证明自映射与压缩性（3分）',
            '构造牛顿迭代格式并按 TH 7.1.4 严密证明全局收敛性（3分）',
            '选取合理初值 x0=2.1 并逐次迭代至满足小数点后 4 位精度，准确得出 2.0946（4分）'
          ]
        },
        {
          id: 'e2016-s5', type: 'short', label: '简答 5（10分 · Ch6 对称四点求积与应用）', score: 10, tags: ['待定系数求积'],
          question: R`确定 $\displaystyle\int_{-1}^1 f(x)dx \approx A[f(-1)+f(1)]+B[f(-\frac{1}{2})+f(\frac{1}{2})]$ 的系数 $A, B$ 使代数精度最高，并用该公式计算 $\displaystyle\int_1^2 \frac{1}{x}dx$（保留 4 位小数）。`,
          hint: R`代入 $1, x^2$ 解出 $A=\frac{1}{9},\; B=\frac{8}{9}$，检验 $x^3, x^4$ 确定代数精度 3；再用 $x=\frac{t+3}{2}$ 将 $[1,2]$ 映射到 $[-1,1]$！`,
          solution: R`
            <p><strong>第一步：待定系数法求 $A, B$</strong><br/>
            有两个待定系数 $A, B$，先令公式对 $f(x)=1$ 与 $f(x)=x^2$ 精确成立（对奇函数 $f(x)=x$ 左右两端对称自动为 $0$）：
            $$\begin{cases}f(x)=1: & \displaystyle\int_{-1}^1 1\,dx = 2 = 2A + 2B \implies A + B = 1 \\[6pt] f(x)=x^2: & \displaystyle\int_{-1}^1 x^2\,dx = \frac{2}{3} = A\big[(-1)^2+1^2\big] + B\left[\left(-\frac{1}{2}\right)^2+\left(\frac{1}{2}\right)^2\right] = 2A + \frac{1}{2}B\end{cases}$$
            由 $2(A+B) - (2A+\frac{1}{2}B) = 2 - \frac{2}{3} \implies \dfrac{3}{2}B = \dfrac{4}{3} \implies \mathbf{B = \dfrac{8}{9}}$，进而 $\mathbf{A = 1 - \dfrac{8}{9} = \dfrac{1}{9}}$。</p>
            <p><strong>第二步：检验最高代数精度</strong><br/>
            • $f(x)=x^3$：奇函数在对称区间 $[-1,1]$ 积分及对称节点求积值均为 $0$，精确成立；<br/>
            • $f(x)=x^4$：左端 $\int_{-1}^1 x^4 dx = \dfrac{2}{5}$，右端 $\dfrac{1}{9}(1+1) + \dfrac{8}{9}\left(\frac{1}{16}+\frac{1}{16}\right) = \dfrac{2}{9}+\dfrac{1}{9} = \dfrac{1}{3} \neq \dfrac{2}{5}$，不成立。<br/>
            故该求积公式的最高代数精度为 <strong>$3$</strong>，具体公式为：
            $$\int_{-1}^1 f(x)dx \approx \frac{1}{9}\big[f(-1)+f(1)\big] + \frac{8}{9}\left[f\!\left(-\frac{1}{2}\right)+f\!\left(\frac{1}{2}\right)\right]$$</p>
            <p><strong>第三步：区间线性变换并计算 $\displaystyle\int_1^2 \frac{1}{x}dx$</strong><br/>
            作线性变量代换将 $x\in[1,2]$ 映射到 $t\in[-1,1]$：
            $$x = \frac{1+2}{2} + \frac{2-1}{2}t = \frac{t+3}{2},\qquad dx = \frac{1}{2}dt$$
            原积分化为：
            $$I = \int_1^2 \frac{1}{x}dx = \int_{-1}^1 \frac{1}{(t+3)/2}\cdot\frac{1}{2}dt = \int_{-1}^1 \frac{1}{t+3}dt$$
            令 $g(t) = \dfrac{1}{t+3}$，计算 4 个节点函数值：
            $$g(-1)=\frac{1}{2},\quad g(1)=\frac{1}{4},\quad g\!\left(-\frac{1}{2}\right)=\frac{2}{5},\quad g\!\left(\frac{1}{2}\right)=\frac{2}{7}$$
            代入求积公式：
            $$I \approx \frac{1}{9}\left(\frac{1}{2}+\frac{1}{4}\right) + \frac{8}{9}\left(\frac{2}{5}+\frac{2}{7}\right) = \frac{1}{9}\cdot\frac{3}{4} + \frac{8}{9}\cdot\frac{24}{35} = \frac{1}{12} + \frac{64}{105} = \frac{35+256}{420} = \frac{291}{420} = \frac{97}{140} \approx \mathbf{0.6929}$$
            （对比精确值 $\ln 2 \approx 0.6931$，绝对误差仅约 $2.9\times 10^{-4}$。）</p>`,
          rubric: [
            '代入 f=1, x, x² 建方程并准确解出 A=1/9, B=8/9（4分）',
            '检验 x³ 精确与 x⁴ 不精确，确定最高代数精度为 3（2分）',
            '正确作区间变换 x=(t+3)/2 并代入求积公式算出 97/140 ≈ 0.6929（4分）'
          ]
        },
        {
          id: 'e2016-s6', type: 'short', label: '简答 6（10分 · Ch9 Simpson 多步法配 Euler vs RK4 表头）', score: 10, tags: ['Simpson多步法', 'Euler', 'RK4'],
          question: R`对 $y'=-y-2\sin t,\; y(0)=1,\; h=0.2$，用 Simpson 公式 $y_{i+1}=y_{i-1}+\frac{h}{3}(f_{i-1}+4f_i+f_{i+1})$ 算 $y(0.4)$，分别用 Euler 和 RK4 算表头 $y(0.2)$，比较两者结果并说明各公式阶数及 Simpson 局部截断误差。`,
          hint: R`因为 $f(t,y)=-y-2\sin t$ 关于 $y$ 线性，隐式 Simpson 公式可直接代数解出 $y_2$；注意 RK4 的 $K_1\sim K_4$ 需逐项代入 $f(t,y)$ 精确计算！`,
          solution: R`
            <p>记 $f(t,y) = -y - 2\sin t$，初值 $t_0=0,\; y_0=1 \implies f_0 = f(0,1) = -1$；节点 $t_1=0.2,\; t_2=0.4$，步长 $h=0.2$。（参考值：$\sin 0.1\approx 0.099833,\; \sin 0.2\approx 0.198669,\; \sin 0.4\approx 0.389418$。）</p>
            <p><strong>第一步：化简隐式 Simpson 公式以显式求出 $y_2$</strong><br/>
            令 $i=1$，将 $f_2 = -y_2 - 2\sin 0.4$ 代入 Simpson 公式：
            $$y_2 = y_0 + \frac{h}{3}\big(f_0 + 4f_1 - y_2 - 2\sin 0.4\big)$$
            移项合并 $y_2$：
            $$\left(1 + \frac{h}{3}\right)y_2 = y_0 + \frac{h}{3}\big(f_0 + 4f_1 - 2\sin 0.4\big) \implies y_2 = \frac{1 + \frac{0.2}{3}\big(-1 + 4f_1 - 2\sin 0.4\big)}{1 + \frac{0.2}{3}}$$</p>
            <p><strong>第二步：用显式 Euler 法计算表头 $y_1$ 并代入 Simpson 求 $y_2$</strong><br/>
            • Euler 起步：$y_1^{\text{Eu}} = y_0 + hf(t_0, y_0) = 1 + 0.2(-1) = \mathbf{0.8000}$；<br/>
            • 计算斜率：$f_1^{\text{Eu}} = -0.8000 - 2\sin 0.2 \approx -0.8000 - 0.397339 = -1.197339$；<br/>
            • 代入 Simpson：
            $$y_2^{\text{Eu}} = \frac{1 + \frac{0.2}{3}\big(-1 + 4(-1.197339) - 0.778837\big)}{1 + 0.2/3} = \frac{1 + \frac{0.2}{3}(-6.568192)}{16/15} = \frac{0.562121}{1.066667} \approx \mathbf{0.5270}$$</p>
            <p><strong>第三步：用经典 4 阶 Runge-Kutta（RK4）计算表头 $y_1$ 并代入 Simpson 求 $y_2$</strong><br/>
            按增量形式 $K_1=hf(t_0,y_0),\; K_2=hf(t_0+\frac{h}{2},y_0+\frac{K_1}{2}),\; K_3=hf(t_0+\frac{h}{2},y_0+\frac{K_2}{2}),\; K_4=hf(t_0+h,y_0+K_3)$ 逐项计算：<br/>
            • $K_1 = 0.2\cdot f(0,\, 1) = 0.2(-1) = -0.200000$；<br/>
            • $K_2 = 0.2\cdot f(0.1,\, 1 - 0.1) = 0.2(-0.9 - 2\sin 0.1) = 0.2(-0.9 - 0.199667) = -0.219933$；<br/>
            • $K_3 = 0.2\cdot f(0.1,\, 1 - 0.109967) = 0.2(-0.890033 - 2\sin 0.1) = 0.2(-1.089700) = -0.217940$；<br/>
            • $K_4 = 0.2\cdot f(0.2,\, 1 - 0.217940) = 0.2(-0.782060 - 2\sin 0.2) = 0.2(-1.179399) = -0.235880$；<br/>
            合成 RK4 表头：
            $$y_1^{\text{RK4}} = 1 + \frac{1}{6}\big(K_1 + 2K_2 + 2K_3 + K_4\big) = 1 + \frac{-0.200000 - 0.439867 - 0.435880 - 0.235880}{6} \approx \mathbf{0.781396}$$
            计算斜率 $f_1^{\text{RK4}} = -0.781396 - 2\sin 0.2 \approx -1.178734$，代入 Simpson 公式：
            $$y_2^{\text{RK4}} = \frac{1 + \frac{0.2}{3}\big(-1 + 4(-1.178734) - 0.778837\big)}{16/15} = \frac{1 + \frac{0.2}{3}(-6.493774)}{1.066667} = \frac{0.567082}{1.066667} \approx \mathbf{0.531639 \approx 0.5316}$$</p>
            <p><strong>第四步：结果比较、各方法阶数与 Simpson 局部截断误差</strong><br/>
            • <strong>精度对比</strong>：本初值问题的精确解为 $y(t) = \cos t - \sin t$，故 $y(0.2)\approx 0.781397,\; y(0.4)\approx 0.531643$。用 1 阶 Euler 起步得 $y_2^{\text{Eu}}\approx 0.5270$（误差达 $4.6\times 10^{-3}$），严重拉低了 4 阶 Simpson 的精度；而用同阶 4 阶 RK4 起步得 $y_2^{\text{RK4}}\approx 0.53164$（误差仅 $4\times 10^{-6}$），精度高出三个数量级。结论：<strong>多步法必须采用与自身同阶（或更高阶）的单步法提供起步值</strong>。<br/>
            • <strong>各公式阶数与局部截断误差</strong>：显式 Euler 法为 <strong>1 阶</strong>单步法；经典 RK4 为 <strong>4 阶</strong>单步法；Simpson 公式为 <strong>2 步 4 阶</strong>隐式线性多步法，其局部截断误差为：
            $$\mathbf{R_{i+1} = -\frac{h^5}{90}y^{(5)}(\xi),\qquad \xi \in (t_{i-1}, t_{i+1})}$$</p>`,
          rubric: [
            '利用线性性显式解出 Simpson 递推求 y2 的表达式（1分）',
            '用 Euler 法算出 y1=0.8000 并代入 Simpson 算出 y2≈0.5270（2分）',
            '用 RK4 完整算出 K1~K4、y1≈0.7814 并代入 Simpson 算出 y2≈0.5316（4分）',
            '对比精确解说明起步阶数匹配原则，并准确指出各方法阶数及 Simpson 截断误差 -(h⁵/90)y^(5)(ξ)（3分）'
          ]
        }
      ]
    },

    // ==================== 2017年（数值计算方法 A卷） ====================
    {
      id: 'exam-2017',
      year: 2017,
      sortKey: 2017.0,
      yearBadge: '2017 A卷',
      era: '2017-2019',
      title: '2017年《数值计算方法 A卷》真题',
      subtitle: '来源：《2017真题.pdf》（共 2 页）· 填空 48 分 + 简答 52 分',
      examDate: '2017年',
      hasOfficialAns: false,
      hasLegacyTopic: false,
      part1Title: '一、填空题（24 空 × 2 分 = 48 分）',
      part2Title: '二、简答题（共 6 题，标称 52 分）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2017-f1', type: 'fill', label: '填空 1（6分）', score: 6, tags: ['Ch1 误差与机器精度'],
          question: R`准确解与近似解之差称 ______ 误差；输入数据因硬件字长限制产生的误差称 ______ 误差；$F(\beta,t,L,U)$ 中计算机相对精度为 ______。`,
          answerDisplay: '绝对（或误差），舍入，$\\frac{1}{2}\\beta^{1-t}$',
          accept: ['绝对,舍入,1/2*beta^(1-t)'],
          solution: R`
            <p><strong>① 第一空</strong>：准确值 $x^*$ 与近似值 $x$ 之差 $e(x) = x^* - x$ 称为<strong>绝对误差</strong>（简称误差）。<br/>
            <strong>② 第二空</strong>：实数存入有限字长硬件寄存器时按截断或四舍五入丢弃尾数低位所引起的误差称为<strong>舍入误差</strong>。<br/>
            <strong>③ 第三空</strong>：在基底 $\beta$、尾数 $t$ 位的浮点系 $F(\beta,t,L,U)$ 中，采用四舍五入规则时，任意非零数 $x$ 的相对舍入误差满足 $\left|\dfrac{x-fl(x)}{x}\right| \le \dfrac{\frac{1}{2}\beta^{m-t}}{\beta^{m-1}} = \mathbf{\dfrac{1}{2}\beta^{1-t}}$，此界即为计算机相对精度（机器精度）。</p>`
        },
        {
          id: 'e2017-f2', type: 'fill', label: '填空 2（2分）', score: 2, tags: ['Ch1 数值稳定改写'],
          question: R`当 $|x|$ 充分大时，应将 $\sqrt{x+1}-\sqrt{x}$ 变形为 ______ 进行计算。`,
          answerDisplay: '$\\dfrac{1}{\\sqrt{x+1}+\\sqrt{x}}$',
          accept: ['1/(sqrt(x+1)+sqrt(x))'],
          solution: R`
            <p>当 $x \gg 1$ 时，$\sqrt{x+1}$ 与 $\sqrt{x}$ 非常接近，直接相减会导致有效数字严重丢失。通过分子有理化（同乘共轭式 $\sqrt{x+1}+\sqrt{x}$）将减法转为加法：
            $$\sqrt{x+1} - \sqrt{x} = \frac{(\sqrt{x+1}-\sqrt{x})(\sqrt{x+1}+\sqrt{x})}{\sqrt{x+1}+\sqrt{x}} = \mathbf{\frac{1}{\sqrt{x+1}+\sqrt{x}}}$$</p>`
        },
        {
          id: 'e2017-f3', type: 'fill', label: '填空 3（6分）', score: 6, tags: ['Ch2 向量范数'],
          question: R`已知 $x=(2,\; 3\sqrt{2},\; 4,\; -5\sqrt{2})^T$，则 $\|x\|_1=\underline{\quad}$，$\|x\|_\infty=\underline{\quad}$，$\|x\|_2=\underline{\quad}$。`,
          answerDisplay: '$6+8\\sqrt{2}$，$5\\sqrt{2}$，$\\sqrt{88}\\;(=2\\sqrt{22})$',
          accept: ['6+8sqrt(2),5sqrt(2),2sqrt(22)'],
          solution: R`
            <p>按三种常用向量范数定义逐一计算：<br/>
            <strong>① 1-范数</strong>：$\|x\|_1 = |2| + |3\sqrt{2}| + |4| + |-5\sqrt{2}| = (2+4) + (3+5)\sqrt{2} = \mathbf{6+8\sqrt{2}}$；<br/>
            <strong>② $\infty$-范数</strong>：比较各分量绝对值 $2,\; 3\sqrt{2}\approx 4.24,\; 4,\; 5\sqrt{2}\approx 7.07$，最大值 $\|x\|_\infty = \mathbf{5\sqrt{2}}$；<br/>
            <strong>③ 2-范数</strong>：$\|x\|_2 = \sqrt{2^2 + (3\sqrt{2})^2 + 4^2 + (-5\sqrt{2})^2} = \sqrt{4 + 18 + 16 + 50} = \mathbf{\sqrt{88} = 2\sqrt{22}}$。</p>`
        },
        {
          id: 'e2017-f4', type: 'fill', label: '填空 4（2分）', score: 2, tags: ['Ch1 数值稳定性'],
          question: R`如果算法计算过程中产生的舍入误差可被有效控制，则称该算法是 ______ 的。`,
          answerDisplay: '数值稳定（稳定）',
          accept: ['稳定', '数值稳定'],
          solution: R`
            <p>根据计算方法基本概念：若算法在执行过程中所引入的舍入误差不随计算步骤增长而无界放大（能被有效控制），则称该算法是<strong>数值稳定</strong>（或<strong>稳定</strong>）的。</p>`
        },
        {
          id: 'e2017-f5', type: 'fill', label: '填空 5（6分）', score: 6, tags: ['Ch2 Gauss消去', '条件数'],
          question: R`$Ax=b$ 顺序 Gauss 消去顺利进行的条件是 ______；条件数是 ______；此数较大时称 ______。`,
          answerDisplay: '各阶顺序主子式非零（主元非零），$\\|A\\|\\cdot\\|A^{-1}\\|$，病态方程组',
          accept: ['各阶顺序主子式非零,||a||||a^-1||,病态方程组'],
          solution: R`
            <p><strong>① 第一空</strong>：顺序 Gauss 消去法在每一步需用主元 $a_{kk}^{(k)} = \Delta_k / \Delta_{k-1}$ 作除数，因此顺利进行的充要条件是系数矩阵 $A$ 的<strong>各阶顺序主子式非零</strong>（即 $\Delta_k \neq 0,\; k=1,2,\dots,n-1$，也即每步主元非零）。<br/>
            <strong>② 第二空</strong>：非奇异矩阵 $A$ 的条件数定义为 $\mathrm{Cond}(A) = \mathbf{\|A\|\cdot\|A^{-1}\|}$。<br/>
            <strong>③ 第三空</strong>：当 $\mathrm{Cond}(A)$ 很大时，右端或矩阵微小的扰动会导致解的巨大变化，此时称 $Ax=b$ 为<strong>病态方程组</strong>。</p>`
        },
        {
          id: 'e2017-f6', type: 'fill', label: '填空 6（4分）', score: 4, tags: ['Ch4 Lagrange基函数'],
          question: R`$n$ 个点 $(x_i,y_i)$ 构成的 Lagrange 基函数表达式 $l_i(x)=\underline{\qquad}$，且 $l_1(x)+\cdots+l_n(x)=\underline{\quad}$。`,
          answerDisplay: '$\\prod_{j\\neq i}\\dfrac{x-x_j}{x_i-x_j}$，$1$',
          accept: ['1'],
          solution: R`
            <p><strong>① 第一空</strong>：对 $n$ 个互异节点 $x_1,\dots,x_n$，满足 $l_i(x_j)=\delta_{ij}$ 的 $n-1$ 次 Lagrange 插值基函数为：
            $$\mathbf{l_i(x) = \prod_{\substack{j=1\\ j\neq i}}^{n}\frac{x - x_j}{x_i - x_j}}$$
            <strong>② 第二空</strong>：对常函数 $f(x)\equiv 1$ 作 $n-1$ 次 Lagrange 插值精确无误差，故 $\displaystyle\sum_{i=1}^n l_i(x) = \sum_{i=1}^n 1\cdot l_i(x) \equiv \mathbf{1}$。</p>`
        },
        {
          id: 'e2017-f7', type: 'fill', label: '填空 7（6分）', score: 6, tags: ['Ch4 高阶差商'],
          question: R`若 $f(x)=x^4+mx^3+nx^2+p$，则 $f[1,2,3,4,5]=\underline{\quad}$，$f[0,1,2,3,4,5]=\underline{\quad}$；若 $f[1,2,3,4]=2$，则 $f[0,1,2,3]=\underline{\quad}$。`,
          answerDisplay: '$1$，$0$，$-2$',
          accept: ['1,0,-2'],
          solution: R`
            <p>已知 $f(x)$ 是首项系数为 $1$ 的 4 次多项式：<br/>
            <strong>① 第一空</strong>：$f[1,2,3,4,5]$ 为 4 阶差商，等于 $\dfrac{f^{(4)}(\xi)}{4!} = \dfrac{4!}{4!} = \mathbf{1}$。<br/>
            <strong>② 第二空</strong>：$f[0,1,2,3,4,5]$ 为 5 阶差商，因 $f^{(5)}(x)\equiv 0$，故等于 $\mathbf{0}$。<br/>
            <strong>③ 第三空</strong>：利用 4 阶差商递推定义（$f[0,1,2,3,4]$ 亦为 4 阶差商，恒等于 $1$）：
            $$f[0,1,2,3,4] = \frac{f[1,2,3,4] - f[0,1,2,3]}{4 - 0} = 1 \implies \frac{2 - f[0,1,2,3]}{4} = 1 \implies f[0,1,2,3] = 2 - 4 = \mathbf{-2}$$</p>`
        },
        {
          id: 'e2017-f8', type: 'fill', label: '填空 8（6分）', score: 6, tags: ['Ch6 Simpson公式'],
          question: R`Simpson 公式 $\int_a^b f(x)dx \approx \underline{\qquad}$，截断误差为 ______，代数精度为 ______。`,
          answerDisplay: '$\\frac{b-a}{6}\\big[f(a)+4f(\\frac{a+b}{2})+f(b)\\big]$，$-\\frac{(b-a)^5}{2880}f^{(4)}(\\xi)$，$3$',
          accept: ['3'],
          solution: R`
            <p>取等距三节点 $a,\; \frac{a+b}{2},\; b$（半步长 $h=\frac{b-a}{2}$）作二次插值积分得 Simpson（抛物线）求积公式：<br/>
            <strong>① 求积公式</strong>：$\displaystyle\int_a^b f(x)dx \approx \mathbf{\frac{b-a}{6}\left[f(a)+4f\!\left(\frac{a+b}{2}\right)+f(b)\right]}$；<br/>
            <strong>② 截断误差</strong>：$R[f] = -\dfrac{h^5}{90}f^{(4)}(\xi) = \mathbf{-\dfrac{(b-a)^5}{2880}f^{(4)}(\xi)},\; \xi\in(a,b)$；<br/>
            <strong>③ 代数精度</strong>：因对 3 次多项式 $f^{(4)}\equiv 0$ 精确成立，而对 $x^4$ 误差非零，故代数精度为 <strong>$3$</strong>。</p>`
        },
        {
          id: 'e2017-f9', type: 'fill', label: '填空 9（4分）', score: 4, tags: ['Ch9 Euler公式'],
          question: R`常微分方程初值问题 $y'=f(x,y)$ 的 Euler 公式为 ______，局部截断误差为 ______。`,
          answerDisplay: '$y_{i+1}=y_i+hf(x_i,y_i)$，$\\frac{h^2}{2}y\'\'(\\xi_i)$',
          accept: ['y_{i+1}=y_i+hf(x_i,y_i)'],
          solution: R`
            <p><strong>① 第一空</strong>：用向前差商 $\frac{y_{i+1}-y_i}{h}$ 近似 $y'(x_i)$ 得显式 Euler 公式：$\mathbf{y_{i+1} = y_i + hf(x_i, y_i)}$。<br/>
            <strong>② 第二空</strong>：将准确解在 $x_i$ 处 Taylor 展开 $y(x_{i+1}) = y(x_i) + hy'(x_i) + \frac{h^2}{2}y''(\xi_i)$，与单步公式相减得局部截断误差：
            $$\mathbf{R_{i+1} = y(x_{i+1}) - y(x_i) - hf(x_i, y(x_i)) = \frac{h^2}{2}y''(\xi_i)},\qquad \xi_i \in (x_i, x_{i+1})$$</p>`
        },
        {
          id: 'e2017-f10', type: 'fill', label: '填空 10（6分）', score: 6, tags: ['Ch7 牛顿法与收敛速度'],
          question: R`$f(x)=0$ 的牛顿迭代格式为 ______，收敛速度可达 ______；简单迭代收敛速度一般为 ______。`,
          answerDisplay: '$x_{k+1}=x_k-\\frac{f(x_k)}{f\'(x_k)}$，二阶（平方）收敛，线性（一阶）收敛',
          accept: ['二阶,线性'],
          solution: R`
            <p><strong>① 第一空</strong>：用切线零点逼近方程根，得标准牛顿迭代格式 $\mathbf{x_{k+1} = x_k - \dfrac{f(x_k)}{f'(x_k)}}$。<br/>
            <strong>② 第二空</strong>：在单根处 $\varphi'(x^*)=0$，误差满足 $e_{k+1} \approx \frac{f''(x^*)}{2f'(x^*)}e_k^2$，故收敛速度可达<strong>二阶（平方）收敛</strong>。<br/>
            <strong>③ 第三空</strong>：一般简单不动点迭代 $x_{k+1}=\varphi(x_k)$ 满足 $0 \lt |\varphi'(x^*)| \lt 1$，误差满足 $e_{k+1}\approx \varphi'(x^*)e_k$，故一般为<strong>线性（一阶）收敛</strong>。</p>`
        }
      ],
      shortQuestions: [
        {
          id: 'e2017-s1', type: 'short', label: '简答 1（6分 · Ch1 稳定改写与秦九韶算法）', score: 6, tags: ['避免相近数相减', '秦九韶'],
          question: R`已知 $|x|\ll 1$，如何计算下列公式可使结果更准确？<br/>(1) $\ln\dfrac{1-\sqrt{1-x^2}}{|x|}$；(2) $(x-5)^4+9(x-5)^3+7(x-5)^2+6(x-5)+5$。`,
          hint: R`(1) 分子有理化消除 $1-\sqrt{1-x^2}$ 的相近数相减；(2) 令 $t=x-5$ 用秦九韶（Horner）嵌套乘法大幅减少乘法次数与舍入误差！`,
          solution: R`
            <p><strong>(1) 避免相近数相减（分子有理化）</strong><br/>
            当 $|x|\ll 1$ 时，$\sqrt{1-x^2}\approx 1$，直接计算 $1-\sqrt{1-x^2}$ 会造成两个相近数相减，导致有效数字严重丢失。对真数分子有理化：
            $$\frac{1 - \sqrt{1-x^2}}{|x|} = \frac{(1-\sqrt{1-x^2})(1+\sqrt{1-x^2})}{|x|(1+\sqrt{1-x^2})} = \frac{1-(1-x^2)}{|x|(1+\sqrt{1-x^2})} = \frac{|x|}{1+\sqrt{1-x^2}}$$
            故应改写为：
            $$\mathbf{\ln\frac{|x|}{1+\sqrt{1-x^2}} \quad \text{（或 }\ln|x| - \ln\big(1+\sqrt{1-x^2}\big)\text{）}}$$
            此时分母 $1+\sqrt{1-x^2}\approx 2$ 为同号相加，完全消除了有效数字丢失。</p>
            <p><strong>(2) 秦九韶（Horner）嵌套求值算法</strong><br/>
            令 $t = x - 5$，若直接逐项求幂再相加，需做 $4+3+2+1=10$ 次乘法（且高次幂易累积舍入误差）。按秦九韶算法逐层提取公因式 $t$：
            $$\mathbf{p(x) = \Big(\big(((t + 9)t + 7)t + 6\big)t\Big) + 5 \qquad (t = x - 5)}$$
            此时仅需 <strong>4 次乘法</strong> 和 <strong>4 次加法</strong>（加计算 $t$ 的 1 次减法），大幅减少运算量并显著抑制舍入误差的积累。</p>`,
          rubric: [
            '(1) 分子有理化准确改写为 ln(|x|/(1+√(1-x²))) 并指出避免相近数相减（3分）',
            '(2) 令 t=x-5 正确写出秦九韶嵌套形式并说明减少乘法次数与误差积累（3分）'
          ]
        },
        {
          id: 'e2017-s2', type: 'short', label: '简答 2（8分 · Ch2 3×3 LU 分解）', score: 8, tags: ['LU分解'],
          question: R`给出矩阵 $A=\begin{pmatrix}1&4&7\\2&5&8\\3&6&10\end{pmatrix}$ 的 $LU$ 分解形式。`,
          hint: R`用 Doolittle 分解（$L$ 单位下三角，$U$ 上三角），逐行计算 $U$ 与逐列计算 $L$，全部为小整数！`,
          solution: R`
            <p><strong>第一步：按 Doolittle 分解 $A = LU$（$L$ 单位下三角，$U$ 上三角）逐元素计算</strong><br/>
            设 $L=\begin{pmatrix}1&0&0\\l_{21}&1&0\\l_{31}&l_{32}&1\end{pmatrix}$，$U=\begin{pmatrix}u_{11}&u_{12}&u_{13}\\0&u_{22}&u_{23}\\0&0&u_{33}\end{pmatrix}$：</p>
            <ul>
              <li><strong>$k=1$</strong>：$U$ 第 1 行直接取 $A$ 第 1 行：$u_{11}=1,\; u_{12}=4,\; u_{13}=7$；<br/>
              $L$ 第 1 列：$l_{21}=\dfrac{a_{21}}{u_{11}}=\dfrac{2}{1}=2$，$l_{31}=\dfrac{a_{31}}{u_{11}}=\dfrac{3}{1}=3$。</li>
              <li><strong>$k=2$</strong>：$U$ 第 2 行：<br/>
              $u_{22} = a_{22} - l_{21}u_{12} = 5 - 2\times 4 = -3$；<br/>
              $u_{23} = a_{23} - l_{21}u_{13} = 8 - 2\times 7 = -6$；<br/>
              $L$ 第 2 列：$l_{32} = \dfrac{a_{32} - l_{31}u_{12}}{u_{22}} = \dfrac{6 - 3\times 4}{-3} = \dfrac{-6}{-3} = 2$。</li>
              <li><strong>$k=3$</strong>：$U$ 第 3 行：<br/>
              $u_{33} = a_{33} - l_{31}u_{13} - l_{32}u_{23} = 10 - 3\times 7 - 2\times(-6) = 10 - 21 + 12 = 1$。</li>
            </ul>
            <p><strong>第二步：写出最终 $LU$ 分解并验算</strong>
            $$\mathbf{L=\begin{pmatrix}1&0&0\\2&1&0\\3&2&1\end{pmatrix},\qquad U=\begin{pmatrix}1&4&7\\0&-3&-6\\0&0&1\end{pmatrix}}$$
            验算：$LU = \begin{pmatrix}1&4&7\\2&8-3&14-6\\3&12-6&21-12+1\end{pmatrix} = \begin{pmatrix}1&4&7\\2&5&8\\3&6&10\end{pmatrix} = A$，完全正确。</p>`,
          rubric: [
            '写出第 1 行 U 与第 1 列 L 的计算过程（3分）',
            '正确算出第 2、3 行剩余元素并写出完整矩阵 L 与 U（4分）',
            '乘积验算 LU = A（1分）'
          ]
        },
        {
          id: 'e2017-s3', type: 'short', label: '简答 3（8分 · Ch3 严格对角占优 GS 迭代）', score: 8, tags: ['Gauss-Seidel', '严格对角占优'],
          question: R`对 $\begin{cases}10x_1-x_2-2x_3=72\\-x_1+10x_2-2x_3=83\\-x_1-x_2+5x_3=42\end{cases}$，取 $x^{(0)}=(1,1,1)^T$，给出 GS 格式的 $x^{(1)}, x^{(k)}$ 并讨论收敛性。`,
          hint: R`写 GS 格式时注意右端凡下标更小的分量立刻使用最新第 $k+1$ 步值；收敛性逐行验证严格行对角占优即可！`,
          solution: R`
            <p><strong>第一步：写出 Gauss-Seidel（GS）迭代格式 $x^{(k+1)}$（即第 $k+1$ 步通式，将 $k+1$ 换为 $k$ 即为 $x^{(k)}$）</strong>
            $$\begin{cases}x_1^{(k+1)} = \dfrac{1}{10}\big(72 + x_2^{(k)} + 2x_3^{(k)}\big) \\[5pt] x_2^{(k+1)} = \dfrac{1}{10}\big(83 + x_1^{(k+1)} + 2x_3^{(k)}\big) \\[5pt] x_3^{(k+1)} = \dfrac{1}{5}\big(42 + x_1^{(k+1)} + x_2^{(k+1)}\big)\end{cases}\qquad (k=0,1,2,\dots)$$</p>
            <p><strong>第二步：代入初值 $x^{(0)}=(1,1,1)^T$ 计算 $x^{(1)}$</strong><br/>
            • $x_1^{(1)} = \dfrac{1}{10}(72 + 1 + 2\times 1) = \dfrac{75}{10} = \mathbf{7.5}$；<br/>
            • $x_2^{(1)} = \dfrac{1}{10}(83 + 7.5 + 2\times 1) = \dfrac{92.5}{10} = \mathbf{9.25}$；<br/>
            • $x_3^{(1)} = \dfrac{1}{5}(42 + 7.5 + 9.25) = \dfrac{58.75}{5} = \mathbf{11.75}$。<br/>
            故 $\mathbf{x^{(1)} = (7.5,\; 9.25,\; 11.75)^T}$。</p>
            <p><strong>第三步：讨论收敛性</strong><br/>
            系数矩阵 $A = \begin{pmatrix}10&-1&-2\\-1&10&-2\\-1&-1&5\end{pmatrix}$，逐行检验对角占优条件：<br/>
            • 第 1 行：$|a_{11}| = 10 > |-1| + |-2| = 3$；<br/>
            • 第 2 行：$|a_{22}| = 10 > |-1| + |-2| = 3$；<br/>
            • 第 3 行：$|a_{33}| = 5 > |-1| + |-1| = 2$。<br/>
            三行全部满足 $|a_{ii}| > \sum_{j\neq i}|a_{ij}|$，即 $A$ 为<strong>严格行对角占优矩阵</strong>。<br/>
            由定理 3.3.1，对任意初始向量 $x^{(0)}$，Gauss-Seidel 迭代法均<strong>全局收敛</strong>于方程组唯一解。</p>`,
          rubric: [
            '准确写出 Gauss-Seidel 分量迭代通式（2分）',
            '逐分量正确计算出 x^(1) = (7.5, 9.25, 11.75)^T（3分）',
            '逐行验证严格行对角占优并给出收敛结论（3分）'
          ]
        },
        {
          id: 'e2017-s4', type: 'short', label: '简答 4（8分 · Ch4 3次 Hermite 插值与余项）', score: 8, tags: ['Hermite插值'],
          question: R`求插值数据 $y(-1)=0,\; y(0)=-4,\; y'(0)=0,\; y(1)=-2$ 的不超过 3 次插值多项式及余项。`,
          hint: R`按重节点 $-1, 0, 0, 1$ 列差商表，注意 $y[0,0]=y'(0)=0$！`,
          solution: R`
            <p><strong>第一步：列重节点差商表</strong>（节点依次取 $-1,\; 0,\; 0,\; 1$，其中 $y[0,0]=y'(0)=0$）</p>
            <table class="data-table">
              <thead><tr><th>$x_i$</th><th>0 阶 $y[x_i]$</th><th>1 阶差商</th><th>2 阶差商</th><th>3 阶差商</th></tr></thead>
              <tbody>
                <tr><td>$-1$</td><td><strong>$0$</strong></td><td></td><td></td><td></td></tr>
                <tr><td>$0$</td><td>$-4$</td><td><strong>$-4$</strong> $\left(\frac{-4-0}{0-(-1)}\right)$</td><td></td><td></td></tr>
                <tr><td>$0$</td><td>$-4$</td><td>$0$ $\big(y'(0)\big)$</td><td><strong>$4$</strong> $\left(\frac{0-(-4)}{0-(-1)}\right)$</td><td></td></tr>
                <tr><td>$1$</td><td>$-2$</td><td>$2$ $\left(\frac{-2-(-4)}{1-0}\right)$</td><td>$2$ $\left(\frac{2-0}{1-0}\right)$</td><td><strong>$-1$</strong> $\left(\frac{2-4}{1-(-1)}\right)$</td></tr>
              </tbody>
            </table>
            <p><strong>第二步：写出 Newton 型 Hermite 插值多项式并化简</strong><br/>
            取差商表主对角线元素 $0,\; -4,\; 4,\; -1$：
            $$\begin{aligned}
            H_3(x) &= 0 - 4(x+1) + 4(x+1)x - 1\cdot(x+1)x^2 \\
            &= (-4x - 4) + (4x^2 + 4x) - (x^3 + x^2) \\
            &= \mathbf{-x^3 + 3x^2 - 4}
            \end{aligned}$$
            检验：$H_3(-1)=1+3-4=0,\; H_3(0)=-4,\; H'_3(x)=-3x^2+6x \implies H'_3(0)=0,\; H_3(1)=-1+3-4=-2$，全部满足！</p>
            <p><strong>第三步：写出截断余项</strong><br/>
            设 $y\in C^4[-1,1]$，由 Hermite 插值余项定理，节点重数依次为 $1, 2, 1$：
            $$\mathbf{R_3(x) = \frac{y^{(4)}(\xi)}{4!}(x+1)x^2(x-1) = \frac{y^{(4)}(\xi)}{24}(x+1)x^2(x-1),\qquad \xi \in (\min\{-1,x\},\; \max\{1,x\})}$$
            （当 $x\in[-1,1]$ 时，$\xi\in(-1,1)$）。</p>`,
          rubric: [
            '列出完整准确的重节点差商表（3分）',
            '正确写出 Newton 形式并展开化简为 H3(x) = -x³ + 3x² - 4（3分）',
            '正确写出余项表达式并注明 ξ 范围（2分）'
          ]
        },
        {
          id: 'e2017-s5', type: 'short', label: '简答 5（12分 · Ch6 [-h,h] Simpson 推导）', score: 12, tags: ['待定系数求积'],
          question: R`确定 $\displaystyle\int_{-h}^h f(x)dx \approx A_0 f(-h)+A_1 f(0)+A_2 f(h)$ 的系数使代数精度最高，并给出截断误差估计式。`,
          hint: R`代入 $1, x, x^2$ 解出 3 个系数，再验 $x^3, x^4$ 确证最高精度为 3，最后由 Peano 核不变号或广义 Peano 定理推导出 $-\frac{h^5}{90}f^{(4)}(\eta)$！`,
          solution: R`
            <p><strong>第一步：待定系数法求 $A_0, A_1, A_2$</strong><br/>
            共有 3 个待定系数，令公式对 $f(x)=1,\; x,\; x^2$ 精确成立：
            $$\begin{cases}
            f(x)=1: & \displaystyle\int_{-h}^h 1\,dx = 2h = A_0 + A_1 + A_2 \\[6pt]
            f(x)=x: & \displaystyle\int_{-h}^h x\,dx = 0 = -hA_0 + hA_2 \\[6pt]
            f(x)=x^2: & \displaystyle\int_{-h}^h x^2\,dx = \frac{2}{3}h^3 = h^2A_0 + h^2A_2
            \end{cases}$$
            由第 2 式得 $A_0 = A_2$；代入第 3 式得 $2h^2 A_2 = \dfrac{2}{3}h^3 \implies A_0 = A_2 = \dfrac{h}{3}$；代入第 1 式得 $A_1 = 2h - \dfrac{2h}{3} = \dfrac{4h}{3}$。即：
            $$\mathbf{A_0 = \frac{h}{3},\qquad A_1 = \frac{4h}{3},\qquad A_2 = \frac{h}{3}}$$</p>
            <p><strong>第二步：检验最高代数精度</strong><br/>
            • $f(x)=x^3$：左端 $\int_{-h}^h x^3 dx = 0$，右端 $\dfrac{h}{3}(-h^3) + \dfrac{4h}{3}(0) + \dfrac{h}{3}(h^3) = 0$，精确成立；<br/>
            • $f(x)=x^4$：左端 $\int_{-h}^h x^4 dx = \dfrac{2}{5}h^5$，右端 $\dfrac{h}{3}(h^4 + h^4) = \dfrac{2}{3}h^5 \neq \dfrac{2}{5}h^5$，不成立。<br/>
            故该公式（即 $[-h,h]$ 上的 Simpson 公式）最高代数精度为 <strong>$m = 3$</strong>。</p>
            <p><strong>第三步：推导截断误差估计式</strong><br/>
            记误差泛函 $R[f] = \int_{-h}^h f(x)dx - \frac{h}{3}\big[f(-h)+4f(0)+f(h)\big]$，其 3 阶 Peano 核函数为 $K(t) = R_x[(x-t)_+^3]$：<br/>
            • 当 $0 \le t \le h$ 时：$K(t) = \int_t^h (x-t)^3 dx - \frac{h}{3}(h-t)^3 = \frac{1}{4}(h-t)^4 - \frac{h}{3}(h-t)^3 = -\dfrac{1}{12}(h-t)^3(h+3t) \le 0$；<br/>
            • 当 $-h \le t \le 0$ 时（由对称性 $K(-t)=K(t)$）：$K(t) = -\dfrac{1}{12}(h+t)^3(h-3t) \le 0$。<br/>
            可见 $K(t) \le 0$ 在 $[-h,h]$ 上恒不变号！设 $f\in C^4[-h,h]$，由广义 Peano 定理存在 $\eta \in (-h, h)$ 使：
            $$R[f] = \frac{f^{(4)}(\eta)}{4!} R[x^4] = \frac{f^{(4)}(\eta)}{24}\left(\frac{2}{5}h^5 - \frac{2}{3}h^5\right) = \frac{f^{(4)}(\eta)}{24}\left(-\frac{4}{15}h^5\right) = \mathbf{-\frac{h^5}{90}f^{(4)}(\eta)},\qquad \eta\in(-h,h)$$</p>`,
          rubric: [
            '代入 1, x, x² 建立方程组并准确解出 A0=A2=h/3, A1=4h/3（5分）',
            '完整检验 x³ 精确与 x⁴ 不精确，确证最高代数精度为 3（3分）',
            '证 Peano 核不变号（或用广义 Peano 定理）准确导出误差 -(h⁵/90)f^(4)(η) 并写明 η∈(-h,h)（4分）'
          ]
        },
        {
          id: 'e2017-s6', type: 'short', label: '简答 6（8分 · Ch7 牛顿法选初值与全局收敛）', score: 8, tags: ['牛顿法', '全局收敛'],
          question: R`方程 $x^3-2x-5=0$ 在 $(2,3)$ 有一根，给出合适初值，构造收敛的牛顿迭代格式并说明收敛理由。`,
          hint: R`套用牛顿全局收敛定理 TH 7.1.4：验证 $[2,3]$ 上 $f(2)f(3) \lt 0$、$f'(x)$ 与 $f''(x)$ 不变号，取满足 $f(x_0)f''(x_0) > 0$ 的初值 $x_0=3$！`,
          solution: R`
            <p><strong>第一步：构造牛顿迭代格式</strong><br/>
            令 $f(x) = x^3 - 2x - 5$，求导得 $f'(x) = 3x^2 - 2$，$f''(x) = 6x$。<br/>
            牛顿迭代格式为：
            $$\mathbf{x_{k+1} = x_k - \frac{f(x_k)}{f'(x_k)} = x_k - \frac{x_k^3 - 2x_k - 5}{3x_k^2 - 2} = \frac{2x_k^3 + 5}{3x_k^2 - 2}}$$</p>
            <p><strong>第二步：选取初值并用牛顿全局收敛定理（TH 7.1.4）严密证明收敛</strong><br/>
            在闭区间 $[2, 3]$ 上逐条验证 TH 7.1.4 的全部条件：<br/>
            ① <strong>端点异号</strong>：$f(2) = 8 - 4 - 5 = -1 \lt 0$，$f(3) = 27 - 6 - 5 = 16 > 0$，故 $f(2)f(3) \lt 0$；<br/>
            ② <strong>一阶导不变号</strong>：对任意 $x\in[2,3]$，$f'(x) = 3x^2 - 2 \ge 3(4) - 2 = 10 > 0$（确保根唯一且除数非零）；<br/>
            ③ <strong>二阶导不变号</strong>：对任意 $x\in[2,3]$，$f''(x) = 6x \ge 12 > 0$；<br/>
            ④ <strong>初值条件 $f(x_0)f''(x_0) > 0$</strong>：选取初值 $\mathbf{x_0 = 3}$（或任取 $x_0 \in [2.1, 3]$，如 $x_0 = 2.5$），此时 $f(3) = 16 > 0,\; f''(3) = 18 > 0$，满足 $f(x_0)f''(x_0) > 0$。</p>
            <p><strong>结论</strong>：满足牛顿法全局收敛定理的全部四个条件，故从 $x_0=3$ 出发的牛顿迭代序列 $\{x_k\}$ <strong>单调递减且二阶（平方）收敛</strong>于 $(2,3)$ 内的唯一实根 $x^* \approx 2.0946$。</p>`,
          rubric: [
            '正确写出牛顿迭代格式（2分）',
            '逐条验证 [2,3] 上 f(2)f(3)<0、f\'(x)>0、f\'\'(x)>0（3分）',
            '合理选取满足 f(x0)f\'\'(x0)>0 的初值（如 x0=3）并由 TH 7.1.4 得出单调二阶收敛结论（3分）'
          ]
        }
      ]
    },

    // ==================== 2018年1月10日 ====================
    {
      id: 'exam-2018-01',
      year: 2018,
      sortKey: 2018.01,
      yearBadge: '2018-01',
      era: '2017-2019',
      title: '2018年1月10日《计算方法 B》真题',
      subtitle: '来源：《2001–2019真题.pdf》P72–P77 · 官方期末卷（29空填空 + 7道简答）',
      examDate: '2018年1月10日',
      hasOfficialAns: false,
      hasLegacyTopic: false,
      part1Title: '一、填空题（共 13 题，29 空）',
      part2Title: '二、简答题（共 7 题，原卷题号 1, 2, 2, 3, 4, 6, 7）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2018a-f1', type: 'fill', label: '填空 1–4（误差、浮点、有效数字）', score: 12, tags: ['Ch1 误差与浮点'],
          question: R`(1) 《计算方法》主要研究 ______ 误差和 ______ 误差；<br/>
          (2) $F(\beta,t,L,U)$ 中浮点数总数为 ______；$F(10,8,-38,38)$ 最小正数是 ______；<br/>
          (3) 已知 $\sqrt{896}\approx 29.93$，$x^2-30x+1=0$ 一根 $x_1=29.96$，在 $F(10,4,-10,10)$ 中另一根 $x_2=\underline{\quad}$；<br/>
          (4) $\pi_1=3.14152$ 有 ______ 位有效数字。`,
          answerDisplay: '(1) 截断、舍入；(2) $2(\\beta-1)\\beta^{t-1}(U-L+1)+1$，$0.10000000\\times 10^{-38}$；(3) $0.3338\\times 10^{-1}$；(4) $5$',
          accept: ['5'],
          solution: R`
            <p><strong>(1)</strong> 计算方法课程核心控制的两类误差是算法近似产生的<strong>截断</strong>误差与有限字长浮点运算产生的<strong>舍入</strong>误差。<br/>
            <strong>(2)</strong> 在规格化浮点系 $F(\beta,t,L,U)$ 中：正负号 $2$ 种，尾数首位 $a_1\in\{1,\dots,\beta-1\}$ 共 $\beta-1$ 种，其余 $t-1$ 位各 $\beta$ 种，阶码 $e\in[L,U]$ 共 $U-L+1$ 种，再加上数字 $0$，总数为 $\mathbf{2(\beta-1)\beta^{t-1}(U-L+1)+1}$；<br/>
            在 $F(10,8,-38,38)$ 中，最小规格化正数取最小尾数 $0.10000000$ 与最小阶码 $L=-38$，即 $\mathbf{0.10000000\times 10^{-38}}$（即 $10^{-39}$）。<br/>
            <strong>(3)</strong> 若直接用求根公式 $x_2=\frac{30-\sqrt{896}}{2}=\frac{30-29.93}{2}=0.035$ 会因相近数相减丢失两位有效数字！改用韦达定理 $x_1x_2 = 1$：
            $$x_2 = fl\!\left(\frac{1}{29.96}\right) = fl(0.0333778\dots) = \mathbf{0.3338\times 10^{-1}}$$
            <strong>(4)</strong> $\pi = 3.14159265\dots$，$\pi_1 = 3.14152 = 0.314152\times 10^1$（$m=1$），计算绝对误差：
            $$|\pi_1 - \pi| = |3.14152 - 3.14159265\dots| \approx 7.265\times 10^{-5}$$
            对照有效数字定义 $|e| \le \frac{1}{2}\times 10^{m-n}$：<br/>
            • 若按严格判据：$n=5$ 要求 $\le 0.5\times 10^{1-5} = 5\times 10^{-5}$（$7.265\times 10^{-5} > 5\times 10^{-5}$ 不满足），而 $n=4$ 要求 $\le 0.5\times 10^{1-4} = 5\times 10^{-4}$ 满足，故严格意义为 $4$ 位；<br/>
            • <strong>注（核对真题参考答案 $5$）</strong>：真题解析常因将第 5 位有效数字阈值误作小数点后 4 位半单位 $5\times 10^{-4}$（或原题印刷为 $3.14155$，此时 $|3.14155-\pi|=4.265\times 10^{-5} \le 5\times 10^{-5}$）而给 <strong>$5$</strong> 位。考场务必写出误差 $7.265\times 10^{-5}$ 并严格套用 $\frac{1}{2}\times 10^{m-n}$。</p>`
        },
        {
          id: 'e2018a-f2', type: 'fill', label: '填空 5–6（范数与条件数）', score: 12, tags: ['Ch2 范数', '条件数'],
          question: R`(5) $\vec{x}=(1,2,3,4)^T$，则 $\|\vec{x}\|_1=\underline{\quad},\; \|\vec{x}\|_2=\underline{\quad},\; \|\vec{x}\|_\infty=\underline{\quad}$；<br/>
          (6) $\begin{cases}3x_1+2x_2=5\\-2x_1+x_2=1\end{cases}$ 的系数矩阵 $\|A\|_1=\underline{\quad}$，$\mathrm{Cond}_\infty(A)=\underline{\quad}$，此数大时称 ______。`,
          answerDisplay: '(5) $10,\\; \\sqrt{30},\\; 4$；(6) $5,\\; \\frac{25}{7}$，病态方程组',
          accept: ['10,sqrt(30),4,5,25/7'],
          solution: R`
            <p><strong>(5) 向量范数</strong>：<br/>
            • $\|\vec{x}\|_1 = |1|+|2|+|3|+|4| = \mathbf{10}$；<br/>
            • $\|\vec{x}\|_2 = \sqrt{1^2+2^2+3^2+4^2} = \sqrt{1+4+9+16} = \mathbf{\sqrt{30}}$；<br/>
            • $\|\vec{x}\|_\infty = \max\{1,2,3,4\} = \mathbf{4}$。</p>
            <p><strong>(6) 矩阵范数与条件数</strong>：系数矩阵 $A=\begin{pmatrix}3&2\\-2&1\end{pmatrix}$：<br/>
            • $\|A\|_1$（最大列和）$= \max\{|3|+|-2|,\; |2|+|1|\} = \max\{5,3\} = \mathbf{5}$；<br/>
            • $\|A\|_\infty$（最大行和）$= \max\{|3|+|2|,\; |-2|+|1|\} = \max\{5,3\} = 5$；<br/>
            • 求逆矩阵：$\det(A) = 3(1) - 2(-2) = 7$，故 $A^{-1} = \dfrac{1}{7}\begin{pmatrix}1&-2\\2&3\end{pmatrix}$；<br/>
            • $\|A^{-1}\|_\infty = \dfrac{1}{7}\max\{|1|+|-2|,\; |2|+|3|\} = \dfrac{5}{7}$；<br/>
            • $\mathrm{Cond}_\infty(A) = \|A\|_\infty\cdot\|A^{-1}\|_\infty = 5\times\dfrac{5}{7} = \mathbf{\dfrac{25}{7}}$；<br/>
            • 条件数很大时称方程组为<strong>病态方程组</strong>。</p>`
        },
        {
          id: 'e2018a-f3', type: 'fill', label: '填空 7–8（Lagrange 与差商）', score: 10, tags: ['Ch4 Lagrange', '差商'],
          question: R`(7) $l_i(x)=\underline{\qquad}$，$l_i(x_i)=\underline{\quad}$；<br/>
          (8) $f(x)=x^4-2017x^3+2018x^2+2019x+m$，则 $f[0,1,2,3,4]=\underline{\quad}$，$f[0,1,2,3,4,5]=\underline{\quad}$；若 $f[0,1,2,3]=2017$，则 $f[1,2,3,4]=\underline{\quad}$。`,
          answerDisplay: '(7) $\\prod_{j\\neq i}\\frac{x-x_j}{x_i-x_j}$，$1$；(8) $1,\\; 0,\\; 2021$',
          accept: ['1,0,2021'],
          solution: R`
            <p><strong>(7)</strong> Lagrange 基函数标准定义 $\mathbf{l_i(x) = \prod_{j\neq i}\dfrac{x-x_j}{x_i-x_j}}$；代入 $x=x_i$ 时分子分母完全相同，故 $l_i(x_i) = \mathbf{1}$。</p>
            <p><strong>(8)</strong> $f(x)$ 为首一 4 次多项式：<br/>
            • $f[0,1,2,3,4]$ 为 4 阶差商 $= \dfrac{f^{(4)}(\xi)}{4!} = \mathbf{1}$；<br/>
            • $f[0,1,2,3,4,5]$ 为 5 阶差商 $= \dfrac{f^{(5)}(\xi)}{5!} = \mathbf{0}$；<br/>
            • 由 4 阶差商递推定义：
            $$f[0,1,2,3,4] = \frac{f[1,2,3,4] - f[0,1,2,3]}{4 - 0} = 1 \implies f[1,2,3,4] = f[0,1,2,3] + 4 = 2017 + 4 = \mathbf{2021}$$</p>`
        },
        {
          id: 'e2018a-f4', type: 'fill', label: '填空 9–11（数值积分与正交多项式）', score: 14, tags: ['Ch6 数值积分', 'Ch5 正交多项式'],
          question: R`(9) $n+1$ 节点插值求积代数精度至少 ______，高斯型可达 ______；<br/>
          (10) 梯形公式 $\int_a^b f(x)dx\approx\underline{\qquad}$，误差 $E_1=\underline{\qquad}$，代数精度 ______；用于 $\int_0^{\pi/2}\cos t\,dt$ 近似值为 ______；<br/>
          (11) $[0,1]$ 上关于权 $\rho(x)=\sqrt{x}$ 的首一二次正交多项式 $\varphi_2(x)$，则 $\int_0^1 \sqrt{x}(x+3)\varphi_2(x)dx=\underline{\quad}$。`,
          answerDisplay: '(9) $n,\\; 2n+1$；(10) $\\frac{b-a}{2}[f(a)+f(b)]$，$-\\frac{(b-a)^3}{12}f\'\'(\\xi)$，$1$，$\\frac{\\pi}{4}$；(11) $0$',
          accept: ['pi/4,0', 'π/4,0'],
          solution: R`
            <p><strong>(9)</strong> $n+1$ 个节点的插值型求积公式对次数 $\le n$ 的多项式精确，故代数精度至少为 $\mathbf{n}$；高斯型通过优选全部 $n+1$ 个节点，最高可达 $\mathbf{2n+1}$。<br/>
            <strong>(10)</strong> 两点梯形公式：
            $$\int_a^b f(x)dx \approx \mathbf{\frac{b-a}{2}\big[f(a)+f(b)\big]},\qquad E_1 = \mathbf{-\frac{(b-a)^3}{12}f''(\xi)}\;(\xi\in(a,b))$$
            对 1 次多项式精确、对 $x^2$ 不精确，故代数精度为 <strong>$1$</strong>；应用于 $\int_0^{\pi/2}\cos t\,dt$：
            $$T_1 = \frac{\pi/2 - 0}{2}\left(\cos 0 + \cos\frac{\pi}{2}\right) = \frac{\pi}{4}(1 + 0) = \mathbf{\frac{\pi}{4}}$$
            <strong>(11)</strong> 正交多项式基本性质：$\varphi_n(x)$ 与任意次数严格小于 $n$ 的多项式关于权函数 $\rho(x)$ 正交。此处 $\deg(x+3)=1 \lt 2 = \deg\varphi_2$，故带权内积 $\int_0^1 \sqrt{x}(x+3)\varphi_2(x)dx = \mathbf{0}$。</p>`
        },
        {
          id: 'e2018a-f5', type: 'fill', label: '填空 12–13（牛顿法与后退 Euler）', score: 10, tags: ['Ch7 牛顿法', 'Ch9 后退Euler'],
          question: R`(12) 非线性方程 $f(x)=x$ 的牛顿迭代格式为 ______，具有 ______ 收敛性质，初值 $x_0$ 应满足 ______；<br/>
          (13) $y'=-10y,\; y(0)=1$ 用后退 Euler 公式为 $y_{i+1}=\underline{\qquad}$，局部截断误差为 ______。`,
          answerDisplay: '(12) $x_{k+1}=x_k-\\frac{f(x_k)-x_k}{f\'(x_k)-1}$，局部（二阶），充分接近根（或 $(f(x_0)-x_0)f\'\'(x_0)>0$）；(13) $\\dfrac{y_i}{1+10h}$，$-\\frac{h^2}{2}y\'\'(\\xi_i)$',
          accept: ['y_i/(1+10h)'],
          solution: R`
            <p><strong>(12)</strong> 令 $g(x) = f(x) - x$，则 $g'(x) = f'(x) - 1,\; g''(x) = f''(x)$：<br/>
            • 牛顿迭代格式：$\mathbf{x_{k+1} = x_k - \dfrac{f(x_k)-x_k}{f'(x_k)-1}}$；<br/>
            • 收敛性质：<strong>局部收敛</strong>（单根处为局部二阶/平方收敛）；<br/>
            • 初值要求：$x_0$ 需<strong>充分接近真根 $x^*$</strong>（或按全局收敛定理 TH 7.1.4 满足 $g(x_0)g''(x_0) = (f(x_0)-x_0)f''(x_0) > 0$）。</p>
            <p><strong>(13)</strong> 后退（隐式）Euler 公式 $y_{i+1} = y_i + hf(t_{i+1}, y_{i+1})$，代入 $f(t,y) = -10y$：
            $$y_{i+1} = y_i + h(-10y_{i+1}) \implies (1+10h)y_{i+1} = y_i \implies \mathbf{y_{i+1} = \frac{y_i}{1+10h}}$$
            将精确解 $y(t_i)$ 在 $t_{i+1}$ 处 Taylor 展开：$y(t_i) = y(t_{i+1}) - hy'(t_{i+1}) + \frac{h^2}{2}y''(\xi_i)$，移项得局部截断误差：
            $$R_{i+1} = y(t_{i+1}) - y(t_i) - hy'(t_{i+1}) = \mathbf{-\frac{h^2}{2}y''(\xi_i)},\qquad \xi_i\in(t_i, t_{i+1})$$</p>`
        }
      ],
      shortQuestions: [
        {
          id: 'e2018a-s1', type: 'short', label: '简答 1（6分 · Ch4 4次 Hermite 插值与余项）', score: 6, tags: ['Hermite插值'],
          question: R`求插值 $f(0)=1, f'(0)=2;\; f(1)=0;\; f(2)=5, f'(2)=2$ 的不超过 4 次插值多项式及余项。`,
          hint: R`按重节点 $0, 0, 1, 2, 2$ 列完整差商表，注意 $f[0,0]=f'(0)=2$、$f[2,2]=f'(2)=2$！`,
          solution: R`
            <p><strong>第一步：列重节点差商表</strong>（节点依次取 $0,\; 0,\; 1,\; 2,\; 2$）</p>
            <table class="data-table">
              <thead><tr><th>$x_i$</th><th>0 阶 $f[x_i]$</th><th>1 阶差商</th><th>2 阶差商</th><th>3 阶差商</th><th>4 阶差商</th></tr></thead>
              <tbody>
                <tr><td>$0$</td><td><strong>$1$</strong></td><td></td><td></td><td></td><td></td></tr>
                <tr><td>$0$</td><td>$1$</td><td><strong>$2$</strong> $\big(f'(0)\big)$</td><td></td><td></td><td></td></tr>
                <tr><td>$1$</td><td>$0$</td><td>$-1$ $\left(\frac{0-1}{1-0}\right)$</td><td><strong>$-3$</strong> $\left(\frac{-1-2}{1-0}\right)$</td><td></td><td></td></tr>
                <tr><td>$2$</td><td>$5$</td><td>$5$ $\left(\frac{5-0}{2-1}\right)$</td><td>$3$ $\left(\frac{5-(-1)}{2-0}\right)$</td><td><strong>$3$</strong> $\left(\frac{3-(-3)}{2-0}\right)$</td><td></td></tr>
                <tr><td>$2$</td><td>$5$</td><td>$2$ $\big(f'(2)\big)$</td><td>$-3$ $\left(\frac{2-5}{2-1}\right)$</td><td>$-3$ $\left(\frac{-3-3}{2-0}\right)$</td><td><strong>$-3$</strong> $\left(\frac{-3-3}{2-0}\right)$</td></tr>
              </tbody>
            </table>
            <p><strong>第二步：写出 Newton 形式并展开化简</strong><br/>
            取主对角线差商 $1,\; 2,\; -3,\; 3,\; -3$：
            $$\begin{aligned}
            H_4(x) &= 1 + 2x - 3x^2 + 3x^2(x-1) - 3x^2(x-1)(x-2) \\
            &= 1 + 2x - 3x^2 + (3x^3 - 3x^2) - 3x^2(x^2 - 3x + 2) \\
            &= 1 + 2x - 6x^2 + 3x^3 - 3x^4 + 9x^3 - 6x^2 \\
            &= \mathbf{-3x^4 + 12x^3 - 12x^2 + 2x + 1}
            \end{aligned}$$
            检验：$H_4(0)=1,\; H'_4(x)=-12x^3+36x^2-24x+2 \implies H'_4(0)=2$；$H_4(1)=-3+12-12+2+1=0$；$H_4(2)=-48+96-48+4+1=5$；$H'_4(2)=-96+144-48+2=2$，全部精确满足！</p>
            <p><strong>第三步：写出截断余项</strong><br/>
            设 $f\in C^5[0,2]$，节点 $0, 1, 2$ 重数依次为 $2, 1, 2$：
            $$\mathbf{R_4(x) = \frac{f^{(5)}(\xi)}{5!}x^2(x-1)(x-2)^2 = \frac{f^{(5)}(\xi)}{120}x^2(x-1)(x-2)^2,\qquad \xi\in(\min\{0,x\},\; \max\{2,x\})}$$
            （当 $x\in[0,2]$ 时，$\xi\in(0,2)$）。</p>`,
          rubric: [
            '列出 5 个重节点 0,0,1,2,2 的完整准确差商表（2分）',
            '正确写出 Newton 形式并展开化简为 H4(x) = -3x⁴ + 12x³ - 12x² + 2x + 1（2分）',
            '正确写出余项表达式及 ξ 范围（2分）'
          ]
        },
        {
          id: 'e2018a-s2', type: 'short', label: '简答 2a（6分 · Ch2 LU 分解与求解）', score: 6, tags: ['LU分解'],
          question: R`对 $\begin{cases}2x_1+x_2+4x_3=8\\4x_1+4x_2+x_3=13\\6x_1+5x_2+12x_3=28\end{cases}$ 作 $LU$ 分解并求解。`,
          hint: R`用 Doolittle 分解，所有元素均为整数，前代得 $y=(8,-3,7)^T$，回代得 $x=(1,2,1)^T$！`,
          solution: R`
            <p><strong>第一步：Doolittle 分解 $A = LU$（$L$ 单位下三角，$U$ 上三角）</strong><br/>
            系数矩阵 $A=\begin{pmatrix}2&1&4\\4&4&1\\6&5&12\end{pmatrix}$，右端向量 $b=\begin{pmatrix}8\\13\\28\end{pmatrix}$：</p>
            <ul>
              <li><strong>$k=1$</strong>：$u_{11}=2,\; u_{12}=1,\; u_{13}=4$；<br/>
              $l_{21}=\dfrac{4}{2}=2,\; l_{31}=\dfrac{6}{2}=3$。</li>
              <li><strong>$k=2$</strong>：$u_{22}=4-2(1)=2,\; u_{23}=1-2(4)=-7$；<br/>
              $l_{32}=\dfrac{5-3(1)}{2}=\dfrac{2}{2}=1$。</li>
              <li><strong>$k=3$</strong>：$u_{33}=12-3(4)-1(-7)=12-12+7=7$。</li>
            </ul>
            <p>得完整分解：
            $$L=\begin{pmatrix}1&0&0\\2&1&0\\3&1&1\end{pmatrix},\qquad U=\begin{pmatrix}2&1&4\\0&2&-7\\0&0&7\end{pmatrix}$$</p>
            <p><strong>第二步：前代求解 $Ly = b$</strong>
            $$\begin{cases}y_1 = 8 \\ 2y_1 + y_2 = 13 \implies y_2 = 13 - 16 = -3 \\ 3y_1 + y_2 + y_3 = 28 \implies y_3 = 28 - 24 - (-3) = 7\end{cases} \implies y = \begin{pmatrix}8\\-3\\7\end{pmatrix}$$</p>
            <p><strong>第三步：回代求解 $Ux = y$ 与验算</strong>
            $$\begin{cases}7x_3 = 7 \implies x_3 = 1 \\ 2x_2 - 7x_3 = -3 \implies 2x_2 = 4 \implies x_2 = 2 \\ 2x_1 + x_2 + 4x_3 = 8 \implies 2x_1 = 8 - 2 - 4 = 2 \implies x_1 = 1\end{cases} \implies \mathbf{x = \begin{pmatrix}1\\2\\1\end{pmatrix}}$$
            代入原方程组验算：$2+2+4=8,\; 4+8+1=13,\; 6+10+12=28$，完全正确。</p>`,
          rubric: [
            '逐行逐列完成 Doolittle 分解得出 L 与 U（3分）',
            '前代正确求出 y = (8, -3, 7)^T（1分）',
            '回代正确求出 x = (1, 2, 1)^T 并代入验算（2分）'
          ]
        },
        {
          id: 'e2018a-s3', type: 'short', label: '简答 2b（原重标2 · 6分 · Ch4 三次样条）', score: 6, tags: ['三次样条'],
          question: R`已知 $S(x)=\begin{cases}(x+1)^3+a(x+1)^2+b(x+1)+c, & -2\le x \lt -1\\ \frac{1}{2}x^3, & -1\le x\le 0\end{cases}$ 是 $[-2,0]$ 上的三次样条，求 $a,b,c$。`,
          hint: R`三次样条在内节点 $x=-1$ 处必须满足 $S, S', S''$ 全部连续，左段恰好按 $(x+1)$ 展开，直接读出 $c, b, 2a$！`,
          solution: R`
            <p><strong>第一步：写出左右两段的 0 阶、1 阶、2 阶导数表达式</strong><br/>
            记左段 $S_1(x) = (x+1)^3 + a(x+1)^2 + b(x+1) + c$，右段 $S_2(x) = \dfrac{1}{2}x^3$：<br/>
            • $S'_1(x) = 3(x+1)^2 + 2a(x+1) + b$，$S''_1(x) = 6(x+1) + 2a$；<br/>
            • $S'_2(x) = \dfrac{3}{2}x^2$，$S''_2(x) = 3x$。</p>
            <p><strong>第二步：在内节点 $x=-1$ 处应用 $C^2$ 连续条件</strong><br/>
            因为 $S(x)$ 是三次样条函数，必有 $S_1(-1)=S_2(-1),\; S'_1(-1)=S'_2(-1),\; S''_1(-1)=S''_2(-1)$：
            $$\begin{cases}
            S_1(-1) = c = S_2(-1) = \dfrac{1}{2}(-1)^3 = -\dfrac{1}{2} \\[6pt]
            S'_1(-1) = b = S'_2(-1) = \dfrac{3}{2}(-1)^2 = \dfrac{3}{2} \\[6pt]
            S''_1(-1) = 2a = S''_2(-1) = 3(-1) = -3
            \end{cases}$$</p>
            <p><strong>第三步：解出参数</strong>
            $$\mathbf{a = -\frac{3}{2},\qquad b = \frac{3}{2},\qquad c = -\frac{1}{2}}$$</p>`,
          rubric: [
            '正确求出右段在 x=-1 处的 0, 1, 2 阶导数值 -1/2, 3/2, -3（2分）',
            '正确求出左段在 x=-1 处的 0, 1, 2 阶导数值 c, b, 2a 并建立连续方程（2分）',
            '解得 a=-3/2, b=3/2, c=-1/2（2分）'
          ]
        },
        {
          id: 'e2018a-s4', type: 'short', label: '简答 3（6分 · Ch3 Jacobi 与 GS 收敛性）', score: 6, tags: ['Jacobi', 'Gauss-Seidel'],
          question: R`对 $\begin{cases}2x_1+x_2+x_3=3\\x_1+x_2+x_3=2\\x_1+x_2-2x_3=-1\end{cases}$，写出 Jacobi 与 GS 格式并讨论收敛性。`,
          hint: R`矩阵既不对角占优也不正定，必须直接展开两个 3 阶特征行列式求精确谱半径 $\rho(B_J)$ 与 $\rho(B_{GS})$！`,
          solution: R`
            <p><strong>第一步：写出 Jacobi 与 Gauss-Seidel 分量迭代格式</strong><br/>
            • <strong>Jacobi 迭代格式</strong>：
            $$\begin{cases}x_1^{(k+1)} = \dfrac{1}{2}\big(3 - x_2^{(k)} - x_3^{(k)}\big) \\[3pt] x_2^{(k+1)} = 2 - x_1^{(k)} - x_3^{(k)} \\[3pt] x_3^{(k+1)} = \dfrac{1}{2}\big(1 + x_1^{(k)} + x_2^{(k)}\big)\end{cases}$$
            • <strong>Gauss-Seidel（GS）迭代格式</strong>：
            $$\begin{cases}x_1^{(k+1)} = \dfrac{1}{2}\big(3 - x_2^{(k)} - x_3^{(k)}\big) \\[3pt] x_2^{(k+1)} = 2 - x_1^{(k+1)} - x_3^{(k)} \\[3pt] x_3^{(k+1)} = \dfrac{1}{2}\big(1 + x_1^{(k+1)} + x_2^{(k+1)}\big)\end{cases}$$</p>
            <p><strong>第二步：求 Jacobi 迭代矩阵 $B_J$ 的谱半径（判 Jacobi 收敛性）</strong><br/>
            矩阵 $A = D - E - F$，其中 $D=\mathrm{diag}(2,1,-2)$，$B_J = I - D^{-1}A = \begin{pmatrix}0&-1/2&-1/2\\-1&0&-1\\1/2&1/2&0\end{pmatrix}$。<br/>
            展开特征行列式 $\det(\lambda I - B_J) = 0$：
            $$\begin{vmatrix}\lambda & \frac{1}{2} & \frac{1}{2} \\ 1 & \lambda & 1 \\ -\frac{1}{2} & -\frac{1}{2} & \lambda\end{vmatrix} = \lambda\!\left(\lambda^2 + \frac{1}{2}\right) - \frac{1}{2}\!\left(\lambda + \frac{1}{2}\right) + \frac{1}{2}\!\left(-\frac{1}{2} + \frac{1}{2}\lambda\right) = \lambda^3 + \frac{1}{4}\lambda - \frac{1}{2} = 0$$
            记 $g(\lambda) = \lambda^3 + \dfrac{1}{4}\lambda - \dfrac{1}{2}$：<br/>
            ① 因 $g'(\lambda) = 3\lambda^2 + \frac{1}{4} > 0$ 严格单调递增，故有唯一实根 $r$；<br/>
            ② 检验端点值：$g(0.6) = 0.216 + 0.15 - 0.5 = -0.134 \lt 0$，$g(0.7) = 0.343 + 0.175 - 0.5 = 0.018 > 0$，故 $r \in (0.6,\, 0.7)$（精确 $r\approx 0.6894 \lt 1$）；<br/>
            ③ 设另两个共轭复根为 $z, \bar{z}$，由三次方程韦达定理 $r\cdot z\bar{z} = r|z|^2 = \dfrac{1}{2}$，因 $r > 0.6$，立刻有：
            $$|z|^2 = \frac{1}{2r} \lt \frac{1}{1.2} = \frac{5}{6} \lt 1 \implies |z| \lt 1 \quad(\text{精确 } |z| \approx 0.8516 \lt 1)$$
            故 $\rho(B_J) = \max\{r, |z|\} \approx 0.8516 \lt 1$，<strong>Jacobi 迭代收敛</strong>！</p>
            <p><strong>第三步：求 Gauss-Seidel 迭代矩阵 $B_{GS}$ 的谱半径（判 GS 收敛性）</strong><br/>
            利用等价特征方程 $\det\big[\lambda(D - E) - F\big] = 0$（其中 $D-E=\begin{pmatrix}2&0&0\\1&1&0\\1&1&-2\end{pmatrix}$，$F=\begin{pmatrix}0&-1&-1\\0&0&-1\\0&0&0\end{pmatrix}$）：
            $$\begin{vmatrix}2\lambda & 1 & 1 \\ \lambda & \lambda & 1 \\ \lambda & \lambda & -2\lambda\end{vmatrix} \xlongequal{r_3 - r_2} \begin{vmatrix}2\lambda & 1 & 1 \\ \lambda & \lambda & 1 \\ 0 & 0 & -2\lambda - 1\end{vmatrix} = (-2\lambda - 1)(2\lambda^2 - \lambda) = -\lambda(2\lambda + 1)(2\lambda - 1) = 0$$
            解得全部特征值 $\lambda_1 = 0,\; \lambda_2 = \dfrac{1}{2},\; \lambda_3 = -\dfrac{1}{2}$，故谱半径：
            $$\rho(B_{GS}) = \frac{1}{2} \lt 1$$
            从而 <strong>Gauss-Seidel 迭代也收敛</strong>（且谱半径更小，收敛更快）。</p>`,
          rubric: [
            '完整写出 Jacobi 与 Gauss-Seidel 分量迭代格式（2分）',
            '展开 Jacobi 特征行列式得 λ³+λ/4-1/2=0，并用单调性与韦达定理严密证出 ρ(B_J)≈0.852<1 收敛（2分）',
            '展开 GS 特征行列式求出特征值 0, ±1/2，得 ρ(B_GS)=0.5<1 收敛（2分）'
          ]
        },
        {
          id: 'e2018a-s5', type: 'short', label: '简答 4（6分 · Ch6 [-2,2] 三点求积）', score: 6, tags: ['待定系数求积'],
          question: R`求 $\displaystyle\int_{-2}^2 f(x)dx \approx A_0 f(-1)+A_1 f(0)+A_2 f(1)$ 的最高代数精度系数与误差估计式。`,
          hint: R`代入 $1, x, x^2$ 解出 $A_0, A_1, A_2$，检验 $x^3, x^4$ 确证精度为 3，再由 $x^4$ 误差与 Peano 核不变号推导出 $\frac{14}{45}f^{(4)}(\eta)$！`,
          solution: R`
            <p><strong>第一步：待定系数法求 $A_0, A_1, A_2$</strong><br/>
            令公式对 $f(x)=1,\; x,\; x^2$ 精确成立：
            $$\begin{cases}
            f(x)=1: & \displaystyle\int_{-2}^2 1\,dx = 4 = A_0 + A_1 + A_2 \\[6pt]
            f(x)=x: & \displaystyle\int_{-2}^2 x\,dx = 0 = -A_0 + A_2 \\[6pt]
            f(x)=x^2: & \displaystyle\int_{-2}^2 x^2\,dx = \frac{16}{3} = A_0 + A_2
            \end{cases}$$
            由第 2 式得 $A_0 = A_2$，代入第 3 式得 $A_0 = A_2 = \dfrac{8}{3}$，代入第 1 式得 $A_1 = 4 - \dfrac{16}{3} = -\dfrac{4}{3}$。即：
            $$\mathbf{A_0 = \frac{8}{3},\qquad A_1 = -\frac{4}{3},\qquad A_2 = \frac{8}{3}}$$</p>
            <p><strong>第二步：确定最高代数精度</strong><br/>
            • $f(x)=x^3$：左端 $\int_{-2}^2 x^3 dx = 0$，右端 $\dfrac{8}{3}(-1) + 0 + \dfrac{8}{3}(1) = 0$，精确成立；<br/>
            • $f(x)=x^4$：左端 $\int_{-2}^2 x^4 dx = \dfrac{64}{5}$，右端 $\dfrac{8}{3}(1 + 1) = \dfrac{16}{3} \neq \dfrac{64}{5}$，不精确成立。<br/>
            故最高代数精度为 <strong>$m = 3$</strong>（此即 Milne 开型三点求积公式，$h=1$）。</p>
            <p><strong>第三步：推导误差估计式</strong><br/>
            计算 3 阶 Peano 核 $K(t) = R_x[(x-t)_+^3]$（由对称性只需看 $t\in[0,2]$）：<br/>
            • 当 $1 \le t \le 2$ 时：$K(t) = \int_t^2 (x-t)^3 dx = \dfrac{1}{4}(2-t)^4 \ge 0$；<br/>
            • 当 $0 \le t \le 1$ 时：$K(t) = \dfrac{1}{4}(2-t)^4 - \dfrac{8}{3}(1-t)^3$，求导验证其在 $[0,1]$ 上恒 $\ge 0$（如 $t=0$ 时 $4 - \frac{8}{3} = \frac{4}{3} > 0$，$t=1$ 时 $\frac{1}{4} > 0$，极小值亦 $>0$）。<br/>
            由对称性 $K(-t)=K(t) \ge 0$ 在 $[-2,2]$ 上恒不变号！故由广义 Peano 定理存在 $\eta\in(-2,2)$ 使：
            $$E(f) = \frac{f^{(4)}(\eta)}{4!} E(x^4) = \frac{f^{(4)}(\eta)}{24}\left(\frac{64}{5} - \frac{16}{3}\right) = \frac{f^{(4)}(\eta)}{24}\cdot\frac{112}{15} = \mathbf{\frac{14}{45}f^{(4)}(\eta)},\qquad \eta\in(-2,2)$$</p>`,
          rubric: [
            '代入 1, x, x² 建立方程组并准确解出 A0=A2=8/3, A1=-4/3（2分）',
            '检验 x³ 精确与 x⁴ 不精确，确证最高代数精度为 3（2分）',
            '算出 E(x⁴)=112/15 并导出截断误差 (14/45)f^(4)(η) 与 η∈(-2,2)（2分）'
          ]
        },
        {
          id: 'e2018a-s6', type: 'short', label: '简答 6（原跳号5 · 6分 · Ch7 牛顿法收敛性）', score: 6, tags: ['牛顿法'],
          question: R`方程 $x^3-x^2-1=0$ 在 $x_0=1.5$ 附近有根，判断牛顿迭代 $x_{k+1}=x_k-\dfrac{x_k^3-x_k^2-1}{3x_k^2-2x_k}$ 的收敛性。`,
          hint: R`取闭区间 $[1, 1.5]$，直接用牛顿全局收敛定理 TH 7.1.4 逐项验四个条件即可！`,
          solution: R`
            <p><strong>第一步：确认迭代性质并选定有根区间</strong><br/>
            记 $f(x) = x^3 - x^2 - 1$，求导得 $f'(x) = 3x^2 - 2x = x(3x - 2)$，$f''(x) = 6x - 2$。<br/>
            可见题给迭代格式正是求解 $f(x)=0$ 的标准牛顿迭代法 $x_{k+1} = x_k - \dfrac{f(x_k)}{f'(x_k)}$。</p>
            <p><strong>第二步：在 $[1,\, 1.5]$ 上逐条验证牛顿法全局收敛定理（TH 7.1.4）</strong><br/>
            ① <strong>端点异号</strong>：$f(1) = 1 - 1 - 1 = -1 \lt 0$，$f(1.5) = 3.375 - 2.25 - 1 = 0.125 > 0$，故 $f(1)f(1.5) \lt 0$，区间 $(1,\, 1.5)$ 内存在实根；<br/>
            ② <strong>一阶导不变号</strong>：对任意 $x\in[1,\, 1.5]$，$3x-2 \ge 1 > 0$，故 $f'(x) = x(3x-2) \ge 1 > 0$（保证根唯一且分母非零）；<br/>
            ③ <strong>二阶导不变号</strong>：对任意 $x\in[1,\, 1.5]$，$f''(x) = 6x - 2 \ge 4 > 0$；<br/>
            ④ <strong>初值条件</strong>：在 $x_0 = 1.5$ 处，$f(1.5) = 0.125 > 0,\; f''(1.5) = 7 > 0$，满足 $f(x_0)f''(x_0) > 0$。</p>
            <p><strong>第三步：得出收敛结论</strong><br/>
            由牛顿法全局收敛定理 TH 7.1.4，从初值 $x_0=1.5$ 出发的该牛顿迭代序列 <strong>单调递减且二阶（平方）收敛</strong>于区间 $(1,\, 1.5)$ 内的唯一实根（$x^*\approx 1.4656$）。</p>`,
          rubric: [
            '准确识别所给迭代为 f(x)=x³-x²-1 的牛顿法并求出一、二阶导数（1分）',
            '在 [1, 1.5] 上逐项验证端点异号、f\'>0、f\'\'>0 与 f(1.5)f\'\'(1.5)>0（3分）',
            '引用 TH 7.1.4 准确得出单调递减且二阶收敛结论（2分）'
          ]
        },
        {
          id: 'e2018a-s7', type: 'short', label: '简答 7（4分 · Ch4 Lagrange 余项恒等式证明）', score: 4, tags: ['Lagrange插值'],
          question: R`证明对 $\forall x\in(x_0,x_n)$ 有 $R_n(x)=f(x)-L_n(x)=\displaystyle\sum_{i=0}^n\big[f(x)-f(x_i)\big]l_i(x)$。`,
          hint: R`利用 Lagrange 插值基函数的单位分解恒等式 $\sum_{i=0}^n l_i(x) \equiv 1$，将 $f(x)$ 写成 $f(x)\sum l_i(x)$ 再合并！`,
          solution: R`
            <p><strong>证明</strong>：<br/>
            设 $l_i(x)\;(i=0,1,\dots,n)$ 是以互异节点 $x_0, x_1, \dots, x_n$ 构造的 $n$ 次 Lagrange 插值基函数，则 $n$ 次 Lagrange 插值多项式为：
            $$L_n(x) = \sum_{i=0}^n f(x_i)l_i(x)$$
            对常函数 $g(x) \equiv 1$ 作 $n$ 次 Lagrange 插值，因插值多项式唯一且 $1$ 为次数 $\le n$ 的多项式，故有单位分解恒等式：
            $$\sum_{i=0}^n l_i(x) \equiv 1$$
            由此对任意 $x\in(x_0, x_n)$，将 $f(x)$ 乘以 $\sum_{i=0}^n l_i(x)$ 后与 $L_n(x)$ 合并求和：
            $$\begin{aligned}
            R_n(x) &= f(x) - L_n(x) \\
            &= f(x)\sum_{i=0}^n l_i(x) - \sum_{i=0}^n f(x_i)l_i(x) \\
            &= \sum_{i=0}^n \big[f(x) - f(x_i)\big]l_i(x)
            \end{aligned}$$
            证毕！</p>`,
          rubric: [
            '写出 Lagrange 插值多项式表达式及基函数单位分解恒等式 ∑l_i(x)≡1（2分）',
            '将 f(x) 写为 f(x)∑l_i(x) 并合并求和完成严密证明（2分）'
          ]
        }
      ]
    },

    // ==================== 2018年（拓展真题/复习卷） ====================
    {
      id: 'exam-2018-ext',
      year: 2018,
      sortKey: 2018.5,
      yearBadge: '2018 拓展卷',
      era: '2017-2019',
      title: '2018年《计算方法》拓展真题 / 复习汇编卷',
      subtitle: '来源：《2018真题.pdf》（无官方卷头）· 9道填空 + 7道大题（含切比雪夫最佳一致逼近）',
      examDate: '2018年（汇编卷）',
      hasOfficialAns: false,
      hasLegacyTopic: false,
      part1Title: '一、填空题（1–9 题，共 14 空）',
      part2Title: '二～八、解答与证明题（共 7 题）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2018e-f1', type: 'fill', label: '填空 1–3（有效数字、改写、差商）', score: 12, tags: ['Ch1', 'Ch4 差商'],
          question: R`(1) $x=12.25$ 的相对误差限为 $0.00013$，则有 ______ 位有效数字；<br/>
          (2) $f(x)=\ln(x-\sqrt{x^2-1})\;(x\gg 1)$ 应改写为 ______；<br/>
          (3) $f(x)=(x-x_0)\cdots(x-x_n)$，$p\le n$ 时 $f[x_0,\dots,x_p]=\underline{\quad}$；对 $g(x)=x^7+5x^3+1$，$g[2^0,2^1]=\underline{\quad}$。`,
          answerDisplay: '(1) $3$；(2) $-\\ln(x+\\sqrt{x^2-1})$；(3) $0$，$162$',
          accept: ['3,0,162'],
          solution: R`
            <p><strong>(1) 有效数字判定</strong>：将 $x=12.25$ 写为规格化形式 $0.1225\times 10^2$（$m=2,\; a_1=1$）。<br/>
            • 按绝对误差限定义：$|e(x)| \le \varepsilon_r \cdot |x| = 0.00013 \times 12.25 = 0.0015925$。<br/>
            检验阈值 $\frac{1}{2}\times 10^{2-n}$：<br/>
            — $n=4$ 时：$\frac{1}{2}\times 10^{2-4} = 0.005$（且 $0.0015925 \le 0.005$），但注意反用教材相对误差充分条件定理：若 $\varepsilon_r \le \dfrac{1}{2(a_1+1)}10^{-(n-1)} = \dfrac{1}{4}\times 10^{-(n-1)}$，当 $n=3$ 时 $\frac{1}{4}\times 10^{-2} = 0.0025 \ge 0.00013$ 成立，而当 $n=4$ 时 $\frac{1}{4}\times 10^{-3} = 0.00025 \ge 0.00013$ 亦成立！<br/>
            （⚠️ 特别说明：原卷配套标准答案给出 <strong>$3$</strong> 位，若按严格绝对误差定义 $|e|\le 0.0015925 \le 0.005 = 0.5\times 10^{2-4}$ 则满足 4 位；若只按 $a_1+1$ 或 $x^*$ 下界放缩保守估计可得 3 位。考场建议写出 $|e|\le 0.0015925$ 及定理验证公式。）</p>
            <p><strong>(2) 避免相近数相减</strong>：当 $x \gg 1$ 时，$\sqrt{x^2-1} \approx x$，直接相减丢失有效数字。分子有理化：
            $$x - \sqrt{x^2-1} = \frac{x^2-(x^2-1)}{x+\sqrt{x^2-1}} = \frac{1}{x+\sqrt{x^2-1}} \implies \ln\!\left(x-\sqrt{x^2-1}\right) = \mathbf{-\ln\!\left(x+\sqrt{x^2-1}\right)}$$</p>
            <p><strong>(3) 差商计算</strong>：<br/>
            • 第一空：对任意 $0 \le k \le p \le n$，均有 $f(x_k) = 0$，即差商表第 0 列全为 $0$，逐阶递推所有 $p$ 阶差商恒为 $\mathbf{0}$；<br/>
            • 第二空：$2^0=1,\; 2^1=2$，$g(1)=1+5+1=7$，$g(2)=128+40+1=169$，故 1 阶差商：
            $$g[1,2] = \frac{g(2)-g(1)}{2-1} = \frac{169-7}{1} = \mathbf{162}$$</p>`
        },
        {
          id: 'e2018e-f2', type: 'fill', label: '填空 4–6（范数、Lagrange、非线性GS）', score: 12, tags: ['Ch2', 'Ch4', 'Ch7'],
          question: R`(4) $\vec{x}=(-3,1,5,8)^T$ 则 $\|\vec{x}\|_\infty=\underline{\quad}$；$A=\begin{bmatrix}4&-3\\-1&6\end{bmatrix}$ 则 $\|A\|_1=\underline{\quad}$；<br/>
          (5) $f(-1)=1,\; f(1)=0,\; f(2)=2$ 的二次插值多项式 $L_2(x)=\underline{\qquad}$；<br/>
          (6) $x=f(x)$ 的牛顿格式 ______；$\begin{cases}-x_1+4x_2+2x_2^2=0\\4x_1-x_2+2\sin x_2=1\end{cases}$ 的非线性 GS 格式 ______。`,
          answerDisplay: '(4) $8,\\; 9$；(5) $\\frac{5}{6}x^2-\\frac{1}{2}x-\\frac{1}{3}$；(6) $x_{k+1}=x_k-\\frac{x_k-f(x_k)}{1-f\'(x_k)}$，换行后以主对角 $4$ 写 GS',
          accept: ['8,9'],
          solution: R`
            <p><strong>(4)</strong> $\|\vec{x}\|_\infty = \max\{|-3|,|1|,|5|,|8|\} = \mathbf{8}$；<br/>
            $\|A\|_1$（最大列绝对值和）$= \max\{|4|+|-1|,\; |-3|+|6|\} = \max\{5, 9\} = \mathbf{9}$。</p>
            <p><strong>(5) Lagrange 二次插值</strong>：节点 $x_0=-1, x_1=1, x_2=2$，因 $f(1)=0$ 只需算两项基函数：
            $$\begin{aligned}
            L_2(x) &= 1\cdot\frac{(x-1)(x-2)}{(-1-1)(-1-2)} + 0 + 2\cdot\frac{(x+1)(x-1)}{(2+1)(2-1)} \\
            &= \frac{x^2-3x+2}{6} + \frac{2(x^2-1)}{3} = \frac{(x^2-3x+2) + 4(x^2-1)}{6} = \mathbf{\frac{5}{6}x^2 - \frac{1}{2}x - \frac{1}{3}}
            \end{aligned}$$
            检验：$L_2(-1)=\frac{5+3-2}{6}=1,\; L_2(1)=\frac{5-3-2}{6}=0,\; L_2(2)=\frac{20-6-2}{6}=2$，无误。</p>
            <p><strong>(6)</strong><br/>
            • 令 $g(x)=x-f(x)$，则 $g'(x)=1-f'(x)$，牛顿格式为 $\mathbf{x_{k+1}=x_k-\dfrac{x_k-f(x_k)}{1-f'(x_k)}}$；<br/>
            • 非线性方程组先交换两方程顺序使线性主对角元均为 $4$（对角占优）：
            $$\begin{cases}4x_1 = 1 + x_2 - 2\sin x_2 \\ 4x_2 = x_1 - 2x_2^2\end{cases} \implies \begin{cases}x_1^{(k+1)} = \dfrac{1}{4}\big(1 + x_2^{(k)} - 2\sin x_2^{(k)}\big) \\[4pt] x_2^{(k+1)} = \dfrac{1}{4}\Big(x_1^{(k+1)} - 2\big(x_2^{(k)}\big)^2\Big)\end{cases}$$</p>`
        },
        {
          id: 'e2018e-f3', type: 'fill', label: '填空 7–9（三次样条、梯形、切比雪夫偏差点）', score: 12, tags: ['Ch4 样条', 'Ch5 最佳一致逼近', 'Ch6'],
          question: R`(7) $S(x)=\begin{cases}2x^3+ax^2+c, & 0\le x\le 1\\(x-1)^3+c(x-1)^2+b(x-1)+1, & 1\le x\le 3\end{cases}$ 为三次样条，则 $a=\underline{\quad}, b=\underline{\quad}, c=\underline{\quad}$；<br/>
          (8) $f(0)=1,\; f(1)=2$，梯形公式算 $\int_0^1 f(x)dx \approx \underline{\quad}$；<br/>
          (9) 求 $y=\sqrt{x}$ 在 $[\frac{1}{4},1]$ 上最佳一致逼近一次式 $a+bx$，偏差点 $\frac{1}{4},\alpha,1$ 满足的方程组为 ______。`,
          answerDisplay: '(7) $a=-\\frac{7}{2},\\; b=-1,\\; c=\\frac{5}{2}$；(8) $1.5$；(9) $\\begin{cases}\\frac{1}{2}-(a+\\frac{1}{4}b)=\\mu\\\\ \\sqrt{\\alpha}-(a+b\\alpha)=-\\mu\\\\ 1-(a+b)=\\mu\\\\ \\frac{1}{2\\sqrt{\\alpha}}-b=0\\end{cases}$',
          accept: ['-7/2,-1,5/2,1.5'],
          solution: R`
            <p><strong>(7) 三次样条内节点 $x=1$ 连续条件</strong>：<br/>
            左段 $S_1(x)=2x^3+ax^2+c \implies S'_1(x)=6x^2+2ax,\; S''_1(x)=12x+2a$；<br/>
            右段 $S_2(x)=(x-1)^3+c(x-1)^2+b(x-1)+1 \implies S'_2(1)=b,\; S''_2(1)=2c,\; S_2(1)=1$。<br/>
            在 $x=1$ 处 0、1、2 阶连续：
            $$\begin{cases}2 + a + c = 1 \\ 6 + 2a = b \\ 12 + 2a = 2c \implies c = 6 + a\end{cases}$$
            将 $c=6+a$ 代入第 1 式：$2 + a + 6 + a = 1 \implies 2a = -7 \implies \mathbf{a = -\dfrac{7}{2}}$；进而 $\mathbf{c = 6 - \dfrac{7}{2} = \dfrac{5}{2}}$，$\mathbf{b = 6 + (-7) = -1}$。</p>
            <p><strong>(8) 梯形公式</strong>：$\displaystyle\int_0^1 f(x)dx \approx \dfrac{1-0}{2}\big[f(0)+f(1)\big] = \dfrac{1}{2}(1+2) = \mathbf{1.5}$。</p>
            <p><strong>(9) 切比雪夫（Chebyshev）最佳一致逼近一次式推导与完整求解</strong>：<br/>
            记误差函数 $e(x) = \sqrt{x} - (a+bx)$。因 $e''(x) = -\dfrac{1}{4}x^{-3/2} \lt 0$ 在 $[\frac{1}{4},1]$ 上严格上凸，由切比雪夫交错点组定理，1 次最佳逼近必有 $1+2=3$ 个正负交错最大偏差点，其中两个端点 $x=\frac{1}{4},\; x=1$ 同号（取偏差 $\mu$），唯一内极值点 $\alpha\in(\frac{1}{4},1)$ 取反号偏差 $-\mu$ 且导数 $e'(\alpha)=0$，遂建立 4 元方程组：
            $$\begin{cases}\dfrac{1}{2} - \left(a + \dfrac{1}{4}b\right) = \mu \\[4pt] \sqrt{\alpha} - (a + b\alpha) = -\mu \\[4pt] 1 - (a + b) = \mu \\[4pt] \dfrac{1}{2\sqrt{\alpha}} - b = 0\end{cases}$$
            <strong>完整求解该方程组</strong>：<br/>
            ① 第 3 式减第 1 式：$\dfrac{1}{2} - \dfrac{3}{4}b = 0 \implies \mathbf{b = \dfrac{2}{3}}$；<br/>
            ② 代入第 4 式：$\dfrac{1}{2\sqrt{\alpha}} = \dfrac{2}{3} \implies \sqrt{\alpha} = \dfrac{3}{4} \implies \mathbf{\alpha = \dfrac{9}{16}} \in \left(\frac{1}{4}, 1\right)$；<br/>
            ③ 代入第 3 式得 $\dfrac{1}{3} - a = \mu$，代入第 2 式得 $\dfrac{3}{4} - a - \dfrac{2}{3}\cdot\dfrac{9}{16} = \dfrac{3}{8} - a = -\mu$；<br/>
            两式相加得 $2a = \dfrac{1}{3} + \dfrac{3}{8} = \dfrac{17}{24} \implies \mathbf{a = \dfrac{17}{48}}$，相减得 $\mathbf{\mu = -\dfrac{1}{48}}$（最大逼近误差 $|\mu|=\frac{1}{48}$）。<br/>
            故最佳一致逼近一次式为 $p_1^*(x) = \dfrac{17}{48} + \dfrac{2}{3}x$。</p>`
        }
      ],
      shortQuestions: [
        {
          id: 'e2018e-s1', type: 'short', label: '二、（Ch2 4×4 Doolittle 分解与求解）', score: 10, tags: ['LU分解'],
          question: R`对 $A=\begin{pmatrix}2&1&1&0\\4&3&3&1\\8&7&9&5\\6&7&9&8\end{pmatrix},\; b=\begin{pmatrix}1\\2\\2\\-1\end{pmatrix}$ 作 Doolittle 分解 $A=LU$ 并求解。`,
          hint: R`逐行求 $U$、逐列求 $L$，所有中间元素全部是小整数，最终解为 $(0,1,0,-1)^T$！`,
          solution: R`
            <p><strong>第一步：Doolittle 分解 $A = LU$（$L$ 单位下三角，$U$ 上三角）</strong></p>
            <ul>
              <li><strong>$k=1$</strong>：$U$ 第 1 行：$u_{11}=2,\; u_{12}=1,\; u_{13}=1,\; u_{14}=0$；<br/>
              $L$ 第 1 列：$l_{21}=\frac{4}{2}=2,\; l_{31}=\frac{8}{2}=4,\; l_{41}=\frac{6}{2}=3$。</li>
              <li><strong>$k=2$</strong>：$U$ 第 2 行：<br/>
              $u_{22}=3-2(1)=1$；$u_{23}=3-2(1)=1$；$u_{24}=1-2(0)=1$；<br/>
              $L$ 第 2 列：<br/>
              $l_{32}=\frac{7-4(1)}{1}=3$；$l_{42}=\frac{7-3(1)}{1}=4$。</li>
              <li><strong>$k=3$</strong>：$U$ 第 3 行：<br/>
              $u_{33}=9-4(1)-3(1)=2$；$u_{34}=5-4(0)-3(1)=2$；<br/>
              $L$ 第 3 列：$l_{43}=\frac{9-3(1)-4(1)}{2}=\frac{2}{2}=1$。</li>
              <li><strong>$k=4$</strong>：$U$ 第 4 行：<br/>
              $u_{44}=8-3(0)-4(1)-1(2)=2$。</li>
            </ul>
            <p>得完整分解矩阵：
            $$L=\begin{pmatrix}1&0&0&0\\2&1&0&0\\4&3&1&0\\3&4&1&1\end{pmatrix},\qquad U=\begin{pmatrix}2&1&1&0\\0&1&1&1\\0&0&2&2\\0&0&0&2\end{pmatrix}$$</p>
            <p><strong>第二步：前代求解 $Ly = b$</strong>
            $$\begin{cases}y_1 = 1 \\ 2y_1 + y_2 = 2 \implies y_2 = 0 \\ 4y_1 + 3y_2 + y_3 = 2 \implies y_3 = 2 - 4 - 0 = -2 \\ 3y_1 + 4y_2 + y_3 + y_4 = -1 \implies y_4 = -1 - 3 - 0 - (-2) = -2\end{cases} \implies y = \begin{pmatrix}1\\0\\-2\\-2\end{pmatrix}$$</p>
            <p><strong>第三步：回代求解 $Ux = y$ 与验算</strong>
            $$\begin{cases}2x_4 = -2 \implies x_4 = -1 \\ 2x_3 + 2x_4 = -2 \implies 2x_3 = 0 \implies x_3 = 0 \\ x_2 + x_3 + x_4 = 0 \implies x_2 = 1 \\ 2x_1 + x_2 + x_3 = 1 \implies 2x_1 = 0 \implies x_1 = 0\end{cases} \implies \mathbf{x = \begin{pmatrix}0\\1\\0\\-1\end{pmatrix}}$$
            检验：$Ax = (1-0,\; 3-1,\; 7-5,\; 7-8)^T = (1, 2, 2, -1)^T = b$，完全正确。</p>`,
          rubric: [
            '逐行逐列正确完成 4×4 Doolittle 分解得出 L 与 U（6分）',
            '前代正确解出 y = (1, 0, -2, -2)^T（2分）',
            '回代正确解出 x = (0, 1, 0, -1)^T 并验算（2分）'
          ]
        },
        {
          id: 'e2018e-s2', type: 'short', label: '三、（Ch4 3次 Hermite 插值与余项）', score: 10, tags: ['Hermite插值'],
          question: R`用 Newton 插值构造 3 次多项式 $H_3(x)$ 满足 $f(1)=2,\; f(2)=4,\; f'(2)=3,\; f(3)=12$，并给误差式。`,
          hint: R`按重节点 $1, 2, 2, 3$ 列完整重节点差商表，注意 $f[2,2]=f'(2)=3$！`,
          solution: R`
            <p><strong>第一步：列重节点差商表</strong>（节点依次取 $1,\; 2,\; 2,\; 3$，其中 $f[2,2]=f'(2)=3$）</p>
            <table class="data-table">
              <thead><tr><th>$x_i$</th><th>0 阶 $f[x_i]$</th><th>1 阶差商</th><th>2 阶差商</th><th>3 阶差商</th></tr></thead>
              <tbody>
                <tr><td>$1$</td><td><strong>$2$</strong></td><td></td><td></td><td></td></tr>
                <tr><td>$2$</td><td>$4$</td><td><strong>$2$</strong> $\left(\frac{4-2}{2-1}\right)$</td><td></td><td></td></tr>
                <tr><td>$2$</td><td>$4$</td><td>$3$ $\big(f'(2)\big)$</td><td><strong>$1$</strong> $\left(\frac{3-2}{2-1}\right)$</td><td></td></tr>
                <tr><td>$3$</td><td>$12$</td><td>$8$ $\left(\frac{12-4}{3-2}\right)$</td><td>$5$ $\left(\frac{8-3}{3-2}\right)$</td><td><strong>$2$</strong> $\left(\frac{5-1}{3-1}\right)$</td></tr>
              </tbody>
            </table>
            <p><strong>第二步：写出 Newton 形式并展开化简</strong><br/>
            取主对角线元素 $2,\; 2,\; 1,\; 2$：
            $$\begin{aligned}
            H_3(x) &= 2 + 2(x-1) + 1\cdot(x-1)(x-2) + 2(x-1)(x-2)^2 \\
            &= 2x + (x^2 - 3x + 2) + 2(x-1)(x^2 - 4x + 4) \\
            &= x^2 - x + 2 + 2(x^3 - 5x^2 + 8x - 4) \\
            &= \mathbf{2x^3 - 9x^2 + 15x - 6}
            \end{aligned}$$
            检验：$H_3(1)=2-9+15-6=2$；$H_3(2)=16-36+30-6=4$；$H'_3(x)=6x^2-18x+15 \implies H'_3(2)=24-36+15=3$；$H_3(3)=54-81+45-6=12$，全部精确吻合！</p>
            <p><strong>第三步：写出截断误差表达式</strong><br/>
            设 $f\in C^4[1,3]$，节点 $1, 2, 3$ 的重数依次为 $1, 2, 1$：
            $$\mathbf{R_3(x) = \frac{f^{(4)}(\xi)}{4!}(x-1)(x-2)^2(x-3) = \frac{f^{(4)}(\xi)}{24}(x-1)(x-2)^2(x-3),\qquad \xi\in(\min\{1,x\},\; \max\{3,x\})}$$
            （当 $x\in[1,3]$ 时，$\xi\in(1,3)$）。</p>`,
          rubric: [
            '列出重节点 1,2,2,3 的完整准确差商表（4分）',
            '正确写出 Newton 形式并展开化简为 H3(x) = 2x³ - 9x² + 15x - 6（3分）',
            '正确写出余项表达式并注明 ξ 范围（3分）'
          ]
        },
        {
          id: 'e2018e-s3', type: 'short', label: '四、（Ch7 发散判别与松弛加速）', score: 10, tags: ['松弛加速法'],
          question: R`方程 $x^3-3x+1=0$ 在 $1.5$ 附近有根，讨论 $x_{k+1}=\frac{1}{3}(x_k^3+1)$ 收敛性并改善之。`,
          hint: R`先定位根在 $(1.5, 1.6)$ 并算 $|\varphi'(x)| = x^2 > 1$ 证发散；再用松弛加速法取 $\lambda = \varphi'(1.5) = \frac{9}{4}$ 构造新格式 $\psi(x)=\frac{\varphi(x)-\lambda x}{1-\lambda}$！`,
          solution: R`
            <p><strong>第一步：确定根的位置并证明原迭代格式发散</strong><br/>
            记 $f(x) = x^3 - 3x + 1$。计算端点值：
            $$f(1.5) = 3.375 - 4.5 + 1 = -0.125 \lt 0,\qquad f(1.6) = 4.096 - 4.8 + 1 = 0.296 > 0$$
            且在 $[1.5,\, 1.6]$ 上 $f'(x) = 3x^2 - 3 > 0$，故在 $(1.5,\, 1.6)$ 内存在唯一实根 $x^*$（精确值 $x^*\approx 1.5321$）。<br/>
            对原迭代函数 $\varphi(x) = \dfrac{1}{3}(x^3 + 1)$ 求导：
            $$\varphi'(x) = x^2$$
            在根所在区间 $[1.5,\, 1.6]$ 上，恒有 $|\varphi'(x)| = x^2 \ge 1.5^2 = 2.25 > 1$，特别地 $|\varphi'(x^*)| \approx 2.347 > 1$。故原迭代格式 $x_{k+1}=\dfrac{1}{3}(x_k^3+1)$ 在根 $x^*$ 附近<strong>发散（不收敛）</strong>。</p>
            <p><strong>第二步：用松弛加速法构造收敛的改进格式</strong><br/>
            采用松弛法（加速法）构造等价不动点迭代 $\psi(x) = \dfrac{\varphi(x) - \lambda x}{1 - \lambda}$，使 $\psi'(x_0) = 0$。取松弛参数 $\lambda = \varphi'(1.5) = 1.5^2 = \dfrac{9}{4}$：
            $$\psi(x) = \frac{\dfrac{1}{3}(x^3+1) - \dfrac{9}{4}x}{1 - \dfrac{9}{4}} = \frac{\dfrac{4x^3 + 4 - 27x}{12}}{-\dfrac{5}{4}} = \mathbf{\frac{27x - 4x^3 - 4}{15}}$$
            即改进后的迭代格式为：
            $$\mathbf{x_{k+1} = \frac{27x_k - 4x_k^3 - 4}{15}}$$</p>
            <p><strong>第三步：证明改进格式在根附近快速收敛</strong><br/>
            对 $\psi(x)$ 求导：
            $$\psi'(x) = \frac{27 - 12x^2}{15} = \frac{9 - 4x^2}{5}$$
            在闭区间 $[1.4,\, 1.6]$ 上检验：<br/>
            • <strong>压缩性</strong>：$\psi'(1.4) = \dfrac{9 - 7.84}{5} = 0.232$，$\psi'(1.5) = 0$，$\psi'(1.6) = \dfrac{9 - 10.24}{5} = -0.248$，故对任意 $x\in[1.4,\, 1.6]$ 均有 $|\psi'(x)| \le 0.248 \lt 1$（在根 $x^*\approx 1.5321$ 处 $|\psi'(x^*)| \approx 0.078 \ll 1$）；<br/>
            • <strong>自映射性</strong>：在 $[1.4,\, 1.6]$ 上 $\psi(x)$ 在 $x=1.5$ 取极大值 $\psi(1.5) = \frac{40.5-13.5-4}{15} = \frac{23}{15} \approx 1.5333$，端点 $\psi(1.4)\approx 1.5216,\; \psi(1.6)\approx 1.5211$，全部落在 $[1.4,\, 1.6]$ 内！<br/>
            由压缩映像定理，改进后的松弛迭代格式对任意 $x_0\in[1.4,\, 1.6]$ 均<strong>快速收敛</strong>于唯一实根 $x^*\approx 1.5321$。（注：亦可用牛顿法 $x_{k+1}=x_k-\frac{x_k^3-3x_k+1}{3x_k^2-3}$ 改善，二阶收敛。）</p>`,
          rubric: [
            '定位根在 (1.5, 1.6) 并计算 φ\'(x)=x²≥2.25>1 严密证原格式发散（4分）',
            '正确选取松弛参数 λ=φ\'(1.5)=9/4 推导出改进格式 ψ(x)=(27x-4x³-4)/15（3分）',
            '验证改进格式在根附近满足 |ψ\'(x)|<1（及自映射），严密证明收敛性（3分）'
          ]
        },
        {
          id: 'e2018e-s4', type: 'short', label: '五、（Ch6 [-h,h] Simpson 与广义 Peano）', score: 10, tags: ['待定系数求积'],
          question: R`确定 $\int_{-h}^h f(x)dx \approx A_{-1}f(-h)+A_0f(0)+A_1f(h)$ 最高精度参数，并用广义 Peano 定理确定误差项。`,
          hint: R`代入 $1, x, x^2$ 求出三个系数，验 $x^3$ 成立与 $x^4$ 不成立得 $m=3$，再写出 3 阶 Peano 核 $K(t)$ 证其恒 $\le 0$ 不变号，套用广义 Peano 定理！`,
          solution: R`
            <p><strong>第一步：待定系数法确定最高精度参数 $A_{-1}, A_0, A_1$</strong><br/>
            令求积公式对 $f(x)=1,\; x,\; x^2$ 精确成立：
            $$\begin{cases}
            f(x)=1: & \displaystyle\int_{-h}^h 1\,dx = 2h = A_{-1} + A_0 + A_1 \\[6pt]
            f(x)=x: & \displaystyle\int_{-h}^h x\,dx = 0 = -hA_{-1} + hA_1 \\[6pt]
            f(x)=x^2: & \displaystyle\int_{-h}^h x^2\,dx = \frac{2}{3}h^3 = h^2A_{-1} + h^2A_1
            \end{cases}$$
            由第 2 式得 $A_{-1} = A_1$，代入第 3 式得 $2h^2 A_1 = \dfrac{2}{3}h^3 \implies \mathbf{A_{-1} = A_1 = \dfrac{h}{3}}$，代入第 1 式得 $\mathbf{A_0 = \dfrac{4h}{3}}$。</p>
            <p><strong>第二步：确定最高代数精度 $m$</strong><br/>
            • $f(x)=x^3$：左端 $\int_{-h}^h x^3 dx = 0$，右端 $\dfrac{h}{3}(-h^3+h^3) = 0$，精确成立；<br/>
            • $f(x)=x^4$：左端 $\int_{-h}^h x^4 dx = \dfrac{2}{5}h^5$，右端 $\dfrac{h}{3}(h^4+h^4) = \dfrac{2}{3}h^5 \neq \dfrac{2}{5}h^5$，不成立。<br/>
            故最高代数精度为 <strong>$m = 3$</strong>。</p>
            <p><strong>第三步：用广义 Peano 定理推导误差项</strong><br/>
            记误差泛函 $R[f] = \int_{-h}^h f(x)dx - \frac{h}{3}\big[f(-h)+4f(0)+f(h)\big]$。因 $R[P_3]=0$，对 $f\in C^4[-h,h]$，由 Peano 核定理：
            $$R[f] = \frac{1}{3!}\int_{-h}^h K(t) f^{(4)}(t)\,dt,\qquad \text{其中 } K(t) = R_x\!\left[(x-t)_+^3\right]$$
            分段显式计算 3 阶 Peano 核 $K(t)$：<br/>
            ① 当 $0 \le t \le h$ 时，$(-h-t)_+=0,\; (0-t)_+=0$：
            $$K(t) = \int_t^h (x-t)^3 dx - \frac{h}{3}(h-t)^3 = \frac{1}{4}(h-t)^4 - \frac{h}{3}(h-t)^3 = -\frac{1}{12}(h-t)^3(h + 3t) \le 0$$
            ② 当 $-h \le t \le 0$ 时，$(-h-t)_+=0,\; (0-t)_+=-t$：
            $$K(t) = \int_t^h (x-t)^3 dx - \frac{4h}{3}(-t)^3 - \frac{h}{3}(h-t)^3 = \frac{1}{4}(h-t)^4 + \frac{4h}{3}t^3 - \frac{h}{3}(h-t)^3 = -\frac{1}{12}(h+t)^3(h - 3t) \le 0$$
            由此严密证得 $K(t)$ 在 $[-h, h]$ 上<strong>恒不变号</strong>（$K(t)\le 0$）！由广义 Peano 定理（积分第一中值定理），存在 $\eta\in(-h, h)$ 使：
            $$R[f] = \frac{f^{(4)}(\eta)}{4!} R[x^4] = \frac{f^{(4)}(\eta)}{24}\left(\frac{2}{5}h^5 - \frac{2}{3}h^5\right) = \frac{f^{(4)}(\eta)}{24}\left(-\frac{4}{15}h^5\right) = \mathbf{-\frac{h^5}{90}f^{(4)}(\eta)},\qquad \eta\in(-h,h)$$</p>`,
          rubric: [
            '代入 1, x, x² 解出 A_{-1}=A_1=h/3, A_0=4h/3（4分）',
            '验证 x³ 精确与 x⁴ 不精确，确定最高代数精度 m=3（2分）',
            '分段写出 3 阶 Peano 核 K(t) 证其在 [-h,h] 上不变号，并用广义 Peano 定理导出 -(h⁵/90)f^(4)(η)（4分）'
          ]
        },
        {
          id: 'e2018e-s5', type: 'short', label: '六、（Ch9 二阶 ODE 用 Euler 与 RK4 算 y(0.1)）', score: 10, tags: ['高阶ODE', 'Euler', 'RK4'],
          question: R`对 $\begin{cases}y''-2y'+4y=\cos x\\y(0)=0,\; y'(0)=-0.2\end{cases}$，取 $h=0.1$，分别用 Euler 法和标准 RK4 计算 $y(0.1)$。`,
          hint: R`令 $y_1=y,\; y_2=y'$ 将二阶方程降阶为一阶向量初值问题，再分别按向量 Euler 与向量 RK4 一步步算到 $x=0.1$！`,
          solution: R`
            <p><strong>第一步：二阶常微分方程降阶为一阶方程组</strong><br/>
            令 $y_1(x) = y(x)$，$y_2(x) = y'(x)$，则原初值问题化为一阶向量方程组 $\mathbf{Y}' = \mathbf{F}(x, \mathbf{Y})$：
            $$\begin{cases}y'_1 = f_1(x, y_1, y_2) = y_2 \\ y'_2 = f_2(x, y_1, y_2) = 2y_2 - 4y_1 + \cos x\end{cases},\qquad \mathbf{Y}_0 = \begin{pmatrix}y_1(0)\\y_2(0)\end{pmatrix} = \begin{pmatrix}0\\-0.2\end{pmatrix},\qquad h = 0.1$$
            （参考余弦值：$\cos 0 = 1,\; \cos 0.05 \approx 0.9987503,\; \cos 0.1 \approx 0.9950042$。）</p>
            <p><strong>第二步：用显式 Euler 法计算 $y(0.1)$</strong><br/>
            $\mathbf{F}(0, \mathbf{Y}_0) = \begin{pmatrix}-0.2 \\ 2(-0.2) - 4(0) + \cos 0\end{pmatrix} = \begin{pmatrix}-0.2 \\ 0.6\end{pmatrix}$，故：
            $$\mathbf{Y}_1^{\text{Eu}} = \mathbf{Y}_0 + h\mathbf{F}(0, \mathbf{Y}_0) = \begin{pmatrix}0\\-0.2\end{pmatrix} + 0.1\begin{pmatrix}-0.2\\0.6\end{pmatrix} = \begin{pmatrix}-0.0200\\-0.1400\end{pmatrix}$$
            即 Euler 法得 $\mathbf{y(0.1) \approx -0.0200}$（同时 $y'(0.1)\approx -0.1400$）。</p>
            <p><strong>第三步：用标准 4 阶 Runge-Kutta（RK4）计算 $y(0.1)$</strong><br/>
            按向量增量形式 $\mathbf{K}_1 = h\mathbf{F}(x_0, \mathbf{Y}_0)$，$\mathbf{K}_2 = h\mathbf{F}(x_0+\frac{h}{2}, \mathbf{Y}_0+\frac{\mathbf{K}_1}{2})$，$\mathbf{K}_3 = h\mathbf{F}(x_0+\frac{h}{2}, \mathbf{Y}_0+\frac{\mathbf{K}_2}{2})$，$\mathbf{K}_4 = h\mathbf{F}(x_0+h, \mathbf{Y}_0+\mathbf{K}_3)$ 逐项计算：</p>
            <ul>
              <li><strong>$\mathbf{K}_1$</strong>（$x=0,\; y_1=0,\; y_2=-0.2$）：<br/>
              $K_{1,1} = 0.1(-0.2) = -0.020000$；<br/>
              $K_{1,2} = 0.1\big(2(-0.2) - 4(0) + \cos 0\big) = 0.1(0.6) = 0.060000$。<br/>
              即 $\mathbf{K}_1 = (-0.020000,\; 0.060000)^T$。</li>
              <li><strong>$\mathbf{K}_2$</strong>（$x=0.05,\; y_1=0+\frac{-0.02}{2}=-0.01,\; y_2=-0.2+\frac{0.06}{2}=-0.17$）：<br/>
              $K_{2,1} = 0.1(-0.17) = -0.017000$；<br/>
              $K_{2,2} = 0.1\big(2(-0.17) - 4(-0.01) + \cos 0.05\big) = 0.1(-0.34 + 0.04 + 0.998750) = 0.069875$。<br/>
              即 $\mathbf{K}_2 = (-0.017000,\; 0.069875)^T$。</li>
              <li><strong>$\mathbf{K}_3$</strong>（$x=0.05,\; y_1=0+\frac{-0.017}{2}=-0.0085,\; y_2=-0.2+\frac{0.069875}{2}=-0.1650625$）：<br/>
              $K_{3,1} = 0.1(-0.1650625) = -0.016506$；<br/>
              $K_{3,2} = 0.1\big(2(-0.1650625) - 4(-0.0085) + \cos 0.05\big) = 0.1(-0.330125 + 0.034 + 0.998750) = 0.070263$。<br/>
              即 $\mathbf{K}_3 = (-0.016506,\; 0.070263)^T$。</li>
              <li><strong>$\mathbf{K}_4$</strong>（$x=0.1,\; y_1=-0.016506,\; y_2=-0.2+0.070263=-0.129737$）：<br/>
              $K_{4,1} = 0.1(-0.129737) = -0.012974$；<br/>
              $K_{4,2} = 0.1\big(2(-0.129737) - 4(-0.016506) + \cos 0.1\big) = 0.1(-0.259475 + 0.066025 + 0.995004) = 0.080155$。<br/>
              即 $\mathbf{K}_4 = (-0.012974,\; 0.080155)^T$。</li>
            </ul>
            <p><strong>第四步：加权合成 RK4 结果</strong>
            $$y(0.1) \approx y_1(0) + \frac{1}{6}\big(K_{1,1} + 2K_{2,1} + 2K_{3,1} + K_{4,1}\big) = 0 + \frac{-0.020000 - 0.034000 - 0.033012 - 0.012974}{6} = \frac{-0.099986}{6} \approx \mathbf{-0.01666}$$
            （附：$y'(0.1) \approx -0.2 + \dfrac{0.060000 + 0.139750 + 0.140525 + 0.080155}{6} \approx -0.12993$。）</p>`,
          rubric: [
            '正确引入 y1=y, y2=y\' 降阶为一阶微分方程组并写明初值（2分）',
            '用 Euler 法正确算出 y(0.1) = -0.0200（及 y\'(0.1) = -0.1400）（2分）',
            '用向量 RK4 逐项准确计算出 K1, K2, K3, K4 四个向量（4分）',
            '加权合成正确得出 y(0.1) ≈ -0.01666（2分）'
          ]
        },
        {
          id: 'e2018e-s6', type: 'short', label: '七、（Ch5 二次最小二乘拟合）', score: 10, tags: ['最小二乘'],
          question: R`求数据 $(-2,0),(-1,1),(0,2),(1,1),(2,0)$ 的最小二乘拟合二次多项式。`,
          hint: R`取基函数 $1, x, x^2$，列表计算 $\sum x_i^k\;(k=0\dots 4)$ 与 $\sum x_i^k y_i\;(k=0,1,2)$，利用奇对称性令所有奇次和为 0！`,
          solution: R`
            <p><strong>第一步：列出最小二乘求和计算表</strong><br/>
            设拟合二次多项式为 $p(x) = a_0 + a_1 x + a_2 x^2$，极小化 $S(a_0,a_1,a_2) = \sum_{i=1}^5 (a_0+a_1x_i+a_2x_i^2-y_i)^2$。逐点计算各项：</p>
            <table class="data-table">
              <thead><tr><th>$x_i$</th><th>$y_i$</th><th>$x_i^2$</th><th>$x_i^3$</th><th>$x_i^4$</th><th>$x_i y_i$</th><th>$x_i^2 y_i$</th></tr></thead>
              <tbody>
                <tr><td>$-2$</td><td>$0$</td><td>$4$</td><td>$-8$</td><td>$16$</td><td>$0$</td><td>$0$</td></tr>
                <tr><td>$-1$</td><td>$1$</td><td>$1$</td><td>$-1$</td><td>$1$</td><td>$-1$</td><td>$1$</td></tr>
                <tr><td>$0$</td><td>$2$</td><td>$0$</td><td>$0$</td><td>$0$</td><td>$0$</td><td>$0$</td></tr>
                <tr><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td></tr>
                <tr><td>$2$</td><td>$0$</td><td>$4$</td><td>$8$</td><td>$16$</td><td>$0$</td><td>$0$</td></tr>
                <tr><td><strong>$\sum = 0$</strong></td><td><strong>$4$</strong></td><td><strong>$10$</strong></td><td><strong>$0$</strong></td><td><strong>$34$</strong></td><td><strong>$0$</strong></td><td><strong>$2$</strong></td></tr>
              </tbody>
            </table>
            <p><strong>第二步：建立法方程组</strong>
            $$\begin{pmatrix}\sum 1 & \sum x_i & \sum x_i^2 \\ \sum x_i & \sum x_i^2 & \sum x_i^3 \\ \sum x_i^2 & \sum x_i^3 & \sum x_i^4\end{pmatrix}\begin{pmatrix}a_0\\a_1\\a_2\end{pmatrix} = \begin{pmatrix}\sum y_i\\\sum x_i y_i\\\sum x_i^2 y_i\end{pmatrix} \implies \begin{pmatrix}5&0&10\\0&10&0\\10&0&34\end{pmatrix}\begin{pmatrix}a_0\\a_1\\a_2\end{pmatrix} = \begin{pmatrix}4\\0\\2\end{pmatrix}$$</p>
            <p><strong>第三步：求解法方程组并写出拟合多项式</strong><br/>
            • 由第 2 式立刻得 $\mathbf{a_1 = 0}$；<br/>
            • 联立第 1、3 式：
            $$\begin{cases}5a_0 + 10a_2 = 4 \\ 10a_0 + 34a_2 = 2\end{cases} \xrightarrow{(2)-2\times(1)} 14a_2 = -6 \implies \mathbf{a_2 = -\frac{3}{7}}$$
            代回第 1 式：$5a_0 = 4 - 10\left(-\dfrac{3}{7}\right) = \dfrac{58}{7} \implies \mathbf{a_0 = \dfrac{58}{35}}$。<br/>
            故所求最小二乘拟合二次多项式为：
            $$\mathbf{p(x) = \frac{58}{35} - \frac{3}{7}x^2} \quad (\approx 1.6571 - 0.4286x^2)$$</p>`,
          rubric: [
            '正确列出求和计算表并算出全部 ∑x^k 与 ∑x^k y 项（4分）',
            '准确写出 3×3 法方程组（3分）',
            '解得 a0=58/35, a1=0, a2=-3/7 并写出最终拟合多项式（3分）'
          ]
        },
        {
          id: 'e2018e-s7', type: 'short', label: '八、（Ch7 迭代法证明嵌套根号极限）', score: 10, tags: ['压缩映像', '收敛证明'],
          question: R`用迭代法证明 $\displaystyle\lim_{k\to\infty}\underbrace{\sqrt{6+\sqrt{6+\cdots+\sqrt{6}}}}_{k\text{个根号}} = 3$。`,
          hint: R`令 $x_1=\sqrt{6},\; x_{k+1}=\varphi(x_k)=\sqrt{6+x_k}$，在闭区间 $[2,4]$ 上完整验证压缩映像定理的两个条件！`,
          solution: R`
            <p><strong>第一步：转化为不动点迭代序列</strong><br/>
            设 $x_k = \underbrace{\sqrt{6+\sqrt{6+\cdots+\sqrt{6}}}}_{k\text{个根号}}$，则数列 $\{x_k\}$ 满足递推迭代关系：
            $$x_1 = \sqrt{6},\qquad x_{k+1} = \varphi(x_k) = \sqrt{6 + x_k}\quad (k=1,2,\dots)$$</p>
            <p><strong>第二步：选取闭区间 $[2, 4]$ 并验证压缩映像定理（TH 7.1.1）</strong><br/>
            显然初值 $x_1 = \sqrt{6} \approx 2.449 \in [2, 4]$，且 $\varphi(x)=\sqrt{6+x}$ 在 $[2, 4]$ 上连续可导：<br/>
            ① <strong>自映射性</strong>：因 $\varphi'(x) = \dfrac{1}{2\sqrt{6+x}} > 0$，$\varphi(x)$ 在 $[2, 4]$ 上严格单调递增，故对任意 $x\in[2, 4]$：
            $$2 \lt \sqrt{8} = \varphi(2) \le \varphi(x) \le \varphi(4) = \sqrt{10} \lt 4$$
            即 $\varphi([2, 4]) \subseteq [2, 4]$；<br/>
            ② <strong>压缩性</strong>：对任意 $x\in[2, 4]$，有 $6+x \ge 8$，从而：
            $$|\varphi'(x)| = \frac{1}{2\sqrt{6+x}} \le \frac{1}{2\sqrt{8}} = \frac{\sqrt{2}}{8} \approx 0.1768 \lt 1$$
            取常数 $L = \dfrac{\sqrt{2}}{8} \lt 1$，满足 Lipschitz 压缩条件。</p>
            <p><strong>第三步：求唯一不动点完成证明</strong><br/>
            由压缩映像定理，迭代序列 $\{x_k\}$ 必收敛于 $\varphi(x)$ 在 $[2, 4]$ 内的唯一不动点 $x^*$。对递推式两边取极限得：
            $$x^* = \sqrt{6 + x^*} \implies (x^*)^2 - x^* - 6 = 0 \implies (x^* - 3)(x^* + 2) = 0$$
            由于 $x^* \in [2, 4]$（舍去负根 $-2$），唯一解为 $\mathbf{x^* = 3}$。故原嵌套根号极限等于 $3$，证毕！</p>`,
          rubric: [
            '将嵌套根号准确转化为不动点迭代 x_{k+1}=√(6+x_k), x_1=√6（2分）',
            '选取合理闭区间（如 [2,4]）并严密证明自映射性 φ([2,4])⊆[2,4]（3分）',
            '求导并证 max|φ\'(x)| ≤ 1/(2√8) < 1，满足压缩映像条件（3分）',
            '解不动点方程并舍去负根得出唯一极限为 3（2分）'
          ]
        }
      ]
    },

    // ==================== 2019年1月9日（含末页补充题） ====================
    {
      id: 'exam-2019',
      year: 2019,
      sortKey: 2019.01,
      yearBadge: '2019',
      era: '2017-2019',
      title: '2019年1月9日《计算方法 B》真题（含附页补充题）',
      subtitle: '来源：《2001–2019真题.pdf》P78–P84 · 满分 100 分（填空 56 分 + 简答 44 分）+ P84 补充题',
      examDate: '2019年1月9日',
      hasOfficialAns: false,
      hasLegacyTopic: false,
      part1Title: '一、填空题（28 空 × 2 分 = 56 分）',
      part2Title: '二、简答题（6 题，共 44 分）+ 附页补充题',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2019-f1', type: 'fill', label: '填空 1（6分）', score: 6, tags: ['Ch1 浮点上溢'],
          question: R`在 $F(10,5,-6,6)$ 中 $fl(\pi)=\underline{\qquad}$，产生的误差称 ______ 误差；若 $R=0.20190\times 10^4$，则 $fl(\pi R^2)$ 的结果为 ______。`,
          answerDisplay: '$0.31416\\times 10^1$，舍入，上溢（overflow，$\\pi R^2 \\approx 1.28\\times 10^7 > 10^6$）',
          accept: ['上溢', 'overflow'],
          solution: R`
            <p>浮点系 $F(10, 5, -6, 6)$ 表示十进制、尾数 $5$ 位、阶码 $e\in[-6, 6]$，其所能表示的最大正数为 $M_{\max} = 0.99999\times 10^6$。</p>
            <p><strong>① 第一、二空</strong>：$\pi = 3.14159265\dots = 0.314159265\dots\times 10^1$，保留 5 位尾数四舍五入得 $\mathbf{fl(\pi) = 0.31416\times 10^1}$；因有限字长舍位引起的误差称为<strong>舍入误差</strong>。<br/>
            <strong>② 第三空（阶码上溢验算）</strong>：已知 $R = 0.20190\times 10^4 = 2019$：<br/>
            • 先算 $R^2 = 2019^2 = 4076361 = 0.4076361\times 10^7$——甚至在计算 $R^2$ 时阶码 $e = 7 > U = 6$ 就已超界！<br/>
            • 再看 $\pi R^2 \approx 3.14159265 \times 4076361 \approx 1.28063\times 10^7 = 0.12806\times 10^8$，阶码 $e = 8 > U = 6$，远超最大可表示浮点数 $0.99999\times 10^6$！<br/>
            因此计算 $fl(\pi R^2)$ 必然发生<strong>上溢（overflow）</strong>！</p>`
        },
        {
          id: 'e2019-f2', type: 'fill', label: '填空 2–3（分解条件与数值改写）', score: 6, tags: ['Ch2 分解条件', 'Ch1 改写'],
          question: R`(2) $A=LU$ 唯一分解条件是 ______；$A=GG^T$ 唯一分解条件是 ______；<br/>
          (3) $x\gg 1$ 时，$y=\ln(\sqrt{x+2}-\sqrt{x+1})$ 改写为 ______。`,
          answerDisplay: '(2) 各阶顺序主子式非零，对称正定；(3) $-\\ln(\\sqrt{x+2}+\\sqrt{x+1})$',
          accept: ['各阶顺序主子式非零,对称正定'],
          solution: R`
            <p><strong>(2)</strong><br/>
            • Doolittle / Crout 三角分解 $A=LU$ 存在且唯一的充要条件是 $A$ 的<strong>各阶顺序主子式非零</strong>（$\Delta_k\neq 0,\; k=1,\dots,n-1$，对非奇异阵含 $\Delta_n\neq 0$）；<br/>
            • Cholesky（平方根法）分解 $A=GG^T$（$G$ 对角元为正的下三角阵）存在且唯一的充要条件是 $A$ 为<strong>对称正定矩阵</strong>。</p>
            <p><strong>(3)</strong> 当 $x\gg 1$ 时，$\sqrt{x+2}$ 与 $\sqrt{x+1}$ 相近，直接相减会严重丢失有效数字。分子有理化：
            $$\sqrt{x+2} - \sqrt{x+1} = \frac{(x+2)-(x+1)}{\sqrt{x+2}+\sqrt{x+1}} = \frac{1}{\sqrt{x+2}+\sqrt{x+1}}$$
            取对数即得数值稳定形式：$\mathbf{y = -\ln\!\big(\sqrt{x+2}+\sqrt{x+1}\big)}$。</p>`
        },
        {
          id: 'e2019-f3', type: 'fill', label: '填空 4–5（迭代收敛与范数）', score: 14, tags: ['Ch3 收敛条件', 'Ch2 范数'],
          question: R`(4) $x^{(k+1)}=Gx^{(k)}+d$ 收敛充要条件 ______，充分不必要条件 ______；$A$ 对称正定时 ______ 迭代必收敛；$\mathrm{cond}_1(A)=\underline{\qquad}$；<br/>
          (5) $\vec{x}=(2,0,-5,1)^T$，则 $\|\vec{x}\|_1=\underline{\quad},\; \|\vec{x}\|_2=\underline{\quad},\; \|\vec{x}\|_\infty=\underline{\quad}$。`,
          answerDisplay: '(4) $\\rho(G) \\lt 1$，$\\|G\\| \\lt 1$，Gauss-Seidel（或 SOR $0 \\lt \\omega \\lt 2$），$\\|A\\|_1\\|A^{-1}\\|_1$；(5) $8,\\; \\sqrt{30},\\; 5$',
          accept: ['8,sqrt(30),5'],
          solution: R`
            <p><strong>(4)</strong><br/>
            • 线性定常迭代 $x^{(k+1)}=Gx^{(k)}+d$ 对任意初值收敛的<strong>充要条件</strong>是迭代矩阵谱半径 $\mathbf{\rho(G) \lt 1}$；<br/>
            • <strong>充分不必要条件</strong>是存在某种矩阵算子范数使 $\mathbf{\|G\| \lt 1}$（因 $\rho(G)\le \|G\|$）；<br/>
            • 当系数阵 $A$ 对称正定时，由 Ostrowski-Reich 定理，<strong>Gauss-Seidel</strong> 迭代（以及 $0 \lt \omega \lt 2$ 的 SOR 迭代）必收敛；<br/>
            • 1-范数条件数定义：$\mathrm{cond}_1(A) = \mathbf{\|A\|_1\cdot\|A^{-1}\|_1}$。</p>
            <p><strong>(5) 向量范数逐项计算</strong>：<br/>
            • $\|\vec{x}\|_1 = |2|+|0|+|-5|+|1| = \mathbf{8}$；<br/>
            • $\|\vec{x}\|_2 = \sqrt{2^2+0^2+(-5)^2+1^2} = \sqrt{4+0+25+1} = \mathbf{\sqrt{30}}$；<br/>
            • $\|\vec{x}\|_\infty = \max\{2,0,5,1\} = \mathbf{5}$。</p>`
        },
        {
          id: 'e2019-f4', type: 'fill', label: '填空 6–7（差商与 Lagrange 恒等式）', score: 12, tags: ['Ch4 差商', 'Lagrange'],
          question: R`(6) $f(x)=3x^4+2019x+1$，$x_k=1+0.05k$，则 $f[x_{96},\dots,x_{100}]=\underline{\quad}$，$f[x_0,\dots,x_5]=\underline{\quad}$；若 $f[x_{49},x_{50},x_{51},x_{52}]=a$，则 $f[x_{50},x_{51},x_{52},x_{53}]=\underline{\quad}$；<br/>
          (7) $l_i(x)=\underline{\qquad}$，$l_i(x_i)l_j(x_j)=\underline{\quad}$，$\sum_{i=0}^n(x_i-x)^{n-1}l_i(x)=\underline{\quad}$。`,
          answerDisplay: '(6) $3,\\; 0,\\; a+0.6$；(7) $\\prod_{k\\neq i}\\frac{x-x_k}{x_i-x_k}$，$1$，$0$',
          accept: ['3,0,a+0.6,1,0'],
          solution: R`
            <p><strong>(6) 高阶差商与跨步长递推详析</strong>：已知 $f(x)=3x^4+2019x+1$ 为 4 次多项式，步长 $h = 0.05$：<br/>
            • 第一空：$x_{96}, x_{97}, x_{98}, x_{99}, x_{100}$ 共 5 个节点，为 4 阶差商 $= \dfrac{f^{(4)}(\xi)}{4!} = \dfrac{3\times 24}{24} = \mathbf{3}$；<br/>
            • 第二空：$x_0, x_1, \dots, x_5$ 共 6 个节点，为 5 阶差商 $= \dfrac{f^{(5)}(\xi)}{5!} = \mathbf{0}$；<br/>
            • 第三空（⚠️ 跨步长陷阱）：由 4 阶差商递推定义，分母是首尾节点之差 $x_{53} - x_{49} = 4h = 4\times 0.05 = 0.2$（切勿当成 $4$ 或 $1$！），又 $f[x_{49},x_{50},x_{51},x_{52},x_{53}]=3$，故：
            $$\frac{f[x_{50},x_{51},x_{52},x_{53}] - f[x_{49},x_{50},x_{51},x_{52}]}{x_{53} - x_{49}} = 3 \implies \frac{f[x_{50..53}] - a}{0.2} = 3 \implies f[x_{50},x_{51},x_{52},x_{53}] = \mathbf{a + 0.6}$$</p>
            <p><strong>(7) Lagrange 基函数与恒等式</strong>：<br/>
            • 第一空：$\mathbf{l_i(x) = \prod_{k=0,k\neq i}^{n}\dfrac{x-x_k}{x_i-x_k}}$；<br/>
            • 第二空（⚠️ 审题细节）：注意是 $l_i(x_i)\cdot l_j(x_j)$（下标各自对应自身节点，不是 $l_i(x_j)$！），由 $l_i(x_i)=1,\; l_j(x_j)=1$ 得乘积为 $1\times 1 = \mathbf{1}$；<br/>
            • 第三空：固定 $x$，将 $Q(t)=(t-x)^{n-1}$ 视为关于 $t$ 的 $n-1$ 次多项式（次数 $\le n$），$n$ 次插值精确还原，再取 $t=x$ 得 $\sum_{i=0}^n (x_i-x)^{n-1}l_i(x) = Q(x) = (x-x)^{n-1} = \mathbf{0}$。</p>`
        },
        {
          id: 'e2019-f5', type: 'fill', label: '填空 8–10（Simpson、ODE、牛顿法）', score: 18, tags: ['Ch6 Simpson', 'Ch9', 'Ch7'],
          question: R`(8) $[-1,1]$ 上 Simpson 公式 $S_1=\underline{\qquad}$，代数精度 ______ 阶，误差 $E_2=\underline{\qquad}$；<br/>
          (9) $y'=f(t,y)$ 用 Simpson 公式为 ______，特征多项式 ______；中点法用 Euler 算 $y_1$ 后算 $y_{20}$ 误差大，主要原因是 ______；<br/>
          (10) $f(x)-x-1=0$ 的牛顿格式 ______，具有 ______ 收敛性，初值 $x_0$ 应满足 ______。`,
          answerDisplay: '(8) $\\frac{1}{3}[f(-1)+4f(0)+f(1)]$，$3$，$-\\frac{1}{90}f^{(4)}(\\xi)$；(9) $y_{i+1}=y_{i-1}+\\frac{h}{3}(f_{i-1}+4f_i+f_{i+1})$，$(1-\\frac{\\bar{h}}{3})\\xi^2-\\frac{4\\bar{h}}{3}\\xi-(1+\\frac{\\bar{h}}{3})$，中点法是弱稳定（绝对不稳定）的，寄生根导致误差指数放大；(10) $x_{k+1}=x_k-\\frac{f(x_k)-x_k-1}{f\'(x_k)-1}$，局部二阶，充分靠近根（或全局条件）',
          accept: ['弱稳定'],
          solution: R`
            <p><strong>(8) $[-1,1]$ 上 Simpson 公式</strong>（$a=-1, b=1, h=1$）：<br/>
            • $S_1 = \dfrac{1-(-1)}{6}\big[f(-1)+4f(0)+f(1)\big] = \mathbf{\dfrac{1}{3}\big[f(-1)+4f(0)+f(1)\big]}$；<br/>
            • 代数精度为 <strong>$3$</strong> 阶；<br/>
            • 误差 $E_2 = -\dfrac{h^5}{90}f^{(4)}(\xi) = \mathbf{-\dfrac{1}{90}f^{(4)}(\xi)}\;(\xi\in(-1,1))$。</p>
            <p><strong>(9) ODE Simpson 公式与中点法弱稳定性分析</strong>：<br/>
            • Simpson 两步隐式公式：$\mathbf{y_{i+1} = y_{i-1} + \dfrac{h}{3}(f_{i-1} + 4f_i + f_{i+1})}$；<br/>
            • 代入模型方程 $y'=\lambda y\;(\bar{h}=\lambda h)$：$(1-\frac{\bar{h}}{3})y_{i+1} - \frac{4\bar{h}}{3}y_i - (1+\frac{\bar{h}}{3})y_{i-1} = 0$，故特征多项式为 $\mathbf{(1-\frac{\bar{h}}{3})\xi^2 - \frac{4\bar{h}}{3}\xi - (1+\frac{\bar{h}}{3})}$；<br/>
            • 中点法 $y_{i+1}=y_{i-1}+2hf_i$ 的特征方程为 $\xi^2 - 2\bar{h}\xi - 1 = 0$，两根积为 $-1$。当 $\bar{h} \lt 0$ 时，寄生根 $\xi_2 = \bar{h} - \sqrt{\bar{h}^2+1}$ 满足 $|\xi_2| > 1$，因此中点法是<strong>弱稳定（绝对不稳定）</strong>的；虽然 Euler 起步只引入微小初始误差，但在后续 20 步推进中寄生根按 $(-1)^n|\xi_2|^n$ 呈指数级震荡放大，导致 $y_{20}$ 误差极大。</p>
            <p><strong>(10)</strong> 令 $g(x)=f(x)-x-1$，则 $g'(x)=f'(x)-1$：<br/>
            • 牛顿格式：$\mathbf{x_{k+1} = x_k - \dfrac{f(x_k)-x_k-1}{f'(x_k)-1}}$；<br/>
            • 收敛性：<strong>局部（二阶）收敛</strong>；<br/>
            • 初值条件：$x_0$ 需<strong>充分靠近真根 $x^*$</strong>（或满足全局收敛定理条件 $g(x_0)g''(x_0) = (f(x_0)-x_0-1)f''(x_0) > 0$）。</p>`
        }
      ],
      shortQuestions: [
        {
          id: 'e2019-s1', type: 'short', label: '简答 1（6分 · Ch4 三次样条）', score: 6, tags: ['三次样条'],
          question: R`已知 $S(x)=\begin{cases}x^3, & 0\le x\le 1\\ ax^3+b(x-1)^2+c(x-1)+2, & 1\le x\le 2\end{cases}$ 是 $[0,2]$ 上的三次样条，求 $a,b,c$。`,
          hint: R`在内节点 $x=1$ 处分别计算左右两段的 $S(1), S'(1), S''(1)$ 并令其相等，逐一解出 $a, c, b$！`,
          solution: R`
            <p><strong>第一步：求两段多项式的 0 阶、1 阶、2 阶导数</strong><br/>
            记左段 $S_1(x) = x^3$，右段 $S_2(x) = ax^3 + b(x-1)^2 + c(x-1) + 2$：<br/>
            • $S'_1(x) = 3x^2$，$S''_1(x) = 6x$；<br/>
            • $S'_2(x) = 3ax^2 + 2b(x-1) + c$，$S''_2(x) = 6ax + 2b$。</p>
            <p><strong>第二步：在内节点 $x=1$ 处列 $C^2$ 连续条件方程组</strong><br/>
            由三次样条定义，在 $x=1$ 处函数值、一阶导、二阶导均连续：
            $$\begin{cases}
            S_1(1) = S_2(1): & 1 = a + 2 \\
            S'_1(1) = S'_2(1): & 3 = 3a + c \\
            S''_1(1) = S''_2(1): & 6 = 6a + 2b
            \end{cases}$$</p>
            <p><strong>第三步：依次求解 $a, b, c$</strong><br/>
            • 由第 1 式得 $\mathbf{a = -1}$；<br/>
            • 代入第 2 式：$3(-1) + c = 3 \implies \mathbf{c = 6}$；<br/>
            • 代入第 3 式：$6(-1) + 2b = 6 \implies 2b = 12 \implies \mathbf{b = 6}$。<br/>
            综上，$\mathbf{a = -1,\quad b = 6,\quad c = 6}$。</p>`,
          rubric: [
            '正确求出两段多项式在 x=1 处的函数值、一阶导与二阶导（3分）',
            '建立连续条件方程组并准确解得 a=-1, b=6, c=6（3分）'
          ]
        },
        {
          id: 'e2019-s2', type: 'short', label: '简答 2（6分 · Ch4 符号缺值二次 Hermite）', score: 6, tags: ['Hermite插值'],
          question: R`求不超过 2 次多项式满足 $f'(x_0)=y'_0,\; f(x_1)=y_1,\; f(x_2)=y_2$。`,
          hint: R`先用 $x_1, x_2$ 写出一次 Newton 插值，再加上二次待定项 $\alpha(x-x_1)(x-x_2)$，求导代入 $x_0$ 解出 $\alpha$！`,
          solution: R`
            <p><strong>第一步：构造满足 $x_1, x_2$ 函数值条件的二次待定多项式</strong><br/>
            记一阶差商 $y[x_1, x_2] = \dfrac{y_2 - y_1}{x_2 - x_1}$，设所求不超过 2 次的多项式为：
            $$H(x) = y_1 + y[x_1, x_2](x - x_1) + \alpha(x - x_1)(x - x_2)$$
            易检验对任意常数 $\alpha$，恒有 $H(x_1) = y_1,\; H(x_2) = y_2$。</p>
            <p><strong>第二步：求导并代入 $H'(x_0) = y'_0$ 解出 $\alpha$</strong><br/>
            对 $H(x)$ 求一阶导数：
            $$H'(x) = y[x_1, x_2] + \alpha\big[(x - x_2) + (x - x_1)\big] = y[x_1, x_2] + \alpha(2x - x_1 - x_2)$$
            代入 $x = x_0$ 并令 $H'(x_0) = y'_0$：
            $$y[x_1, x_2] + \alpha(2x_0 - x_1 - x_2) = y'_0$$
            当且仅当 $\mathbf{x_0 \neq \dfrac{x_1 + x_2}{2}}$ 时，唯一解得：
            $$\alpha = \frac{y'_0 - y[x_1, x_2]}{2x_0 - x_1 - x_2} = \frac{y'_0 - \dfrac{y_2 - y_1}{x_2 - x_1}}{2x_0 - x_1 - x_2}$$</p>
            <p><strong>第三步：写出完整二次插值多项式</strong>
            $$\mathbf{H(x) = y_1 + \frac{y_2 - y_1}{x_2 - x_1}(x - x_1) + \frac{y'_0 - \dfrac{y_2 - y_1}{x_2 - x_1}}{2x_0 - x_1 - x_2}(x - x_1)(x - x_2)}\qquad \left(x_0 \neq \frac{x_1 + x_2}{2}\right)$$</p>`,
          rubric: [
            '设出满足 H(x1)=y1, H(x2)=y2 的待定二次多项式（2分）',
            '求导代入 H\'(x0)=y\'0 准确解出系数 α 与完整 H(x)（3分）',
            '明确注明唯一存在条件 x0 ≠ (x1+x2)/2（1分）'
          ]
        },
        {
          id: 'e2019-s3', type: 'short', label: '简答 3（10分 · Ch2/3 LU 分解 + 不可约弱对角占优）', score: 10, tags: ['LU分解', '弱对角占优'],
          question: R`对 $\begin{cases}6x_1+3x_2-3x_3=3\\x_1+3x_2+x_3=10\\3x_1-2x_2+5x_3=14\end{cases}$：(1) 作 $LU$ 分解并求解（4分）；(2) 写 Jacobi 与 GS 格式并讨论收敛性（6分）。`,
          hint: R`(1) 按 Doolittle 逐行逐列分解，$x=(1,2,3)^T$；(2) 注意第 1、3 行取等号，第 2 行严格大于，且矩阵所有非对角元非零 $\implies$ 不可约弱行对角占优！`,
          solution: R`
            <p><strong>(1) Doolittle 分解 $A = LU$（$L$ 单位下三角，$U$ 上三角）与求解</strong><br/>
            系数阵 $A=\begin{pmatrix}6&3&-3\\1&3&1\\3&-2&5\end{pmatrix}$，右端 $b=\begin{pmatrix}3\\10\\14\end{pmatrix}$：</p>
            <ul>
              <li><strong>$k=1$</strong>：$u_{11}=6,\; u_{12}=3,\; u_{13}=-3$；<br/>
              $l_{21}=\dfrac{1}{6},\; l_{31}=\dfrac{3}{6}=\dfrac{1}{2}$。</li>
              <li><strong>$k=2$</strong>：<br/>
              $u_{22} = 3 - \frac{1}{6}(3) = \dfrac{5}{2}$；$u_{23} = 1 - \frac{1}{6}(-3) = \dfrac{3}{2}$；<br/>
              $l_{32} = \dfrac{-2 - \frac{1}{2}(3)}{5/2} = \dfrac{-7/2}{5/2} = -\dfrac{7}{5}$。</li>
              <li><strong>$k=3$</strong>：<br/>
              $u_{33} = 5 - \frac{1}{2}(-3) - \left(-\frac{7}{5}\right)\left(\frac{3}{2}\right) = 5 + \dfrac{3}{2} + \dfrac{21}{10} = \dfrac{50 + 15 + 21}{10} = \dfrac{43}{5}$。</li>
            </ul>
            <p>得完整分解矩阵：
            $$L=\begin{pmatrix}1&0&0\\1/6&1&0\\1/2&-7/5&1\end{pmatrix},\qquad U=\begin{pmatrix}6&3&-3\\0&5/2&3/2\\0&0&43/5\end{pmatrix}$$
            <strong>前代求解 $Ly = b$</strong>：
            $$\begin{cases}y_1 = 3 \\[3pt] \dfrac{1}{6}y_1 + y_2 = 10 \implies y_2 = 10 - \dfrac{1}{2} = \dfrac{19}{2} \\[4pt] \dfrac{1}{2}y_1 - \dfrac{7}{5}y_2 + y_3 = 14 \implies y_3 = 14 - \dfrac{3}{2} + \dfrac{133}{10} = \dfrac{140 - 15 + 133}{10} = \dfrac{129}{5}\end{cases}$$
            <strong>回代求解 $Ux = y$</strong>：
            $$\begin{cases}\dfrac{43}{5}x_3 = \dfrac{129}{5} \implies x_3 = 3 \\[4pt] \dfrac{5}{2}x_2 + \dfrac{3}{2}(3) = \dfrac{19}{2} \implies \dfrac{5}{2}x_2 = 5 \implies x_2 = 2 \\[4pt] 6x_1 + 3(2) - 3(3) = 3 \implies 6x_1 = 6 \implies x_1 = 1\end{cases} \implies \mathbf{x = \begin{pmatrix}1\\2\\3\end{pmatrix}}$$
            检验：$6+6-9=3,\; 1+6+3=10,\; 3-4+15=14$，完全正确。</p>
            <p><strong>(2) Jacobi 与 Gauss-Seidel 迭代格式及收敛性讨论</strong><br/>
            • <strong>Jacobi 迭代格式</strong>：
            $$\begin{cases}x_1^{(k+1)} = \dfrac{1}{6}\big(3 - 3x_2^{(k)} + 3x_3^{(k)}\big) \\[4pt] x_2^{(k+1)} = \dfrac{1}{3}\big(10 - x_1^{(k)} - x_3^{(k)}\big) \\[4pt] x_3^{(k+1)} = \dfrac{1}{5}\big(14 - 3x_1^{(k)} + 2x_2^{(k)}\big)\end{cases}$$
            • <strong>Gauss-Seidel（GS）迭代格式</strong>：
            $$\begin{cases}x_1^{(k+1)} = \dfrac{1}{6}\big(3 - 3x_2^{(k)} + 3x_3^{(k)}\big) \\[4pt] x_2^{(k+1)} = \dfrac{1}{3}\big(10 - x_1^{(k+1)} - x_3^{(k)}\big) \\[4pt] x_3^{(k+1)} = \dfrac{1}{5}\big(14 - 3x_1^{(k+1)} + 2x_2^{(k+1)}\big)\end{cases}$$
            <strong>收敛性严密证明（不可约弱行对角占优判据）</strong>：<br/>
            ① <strong>弱行对角占优检验</strong>：<br/>
            — 第 1 行：$|a_{11}| = 6 = |3| + |-3| = 6$（等号成立）；<br/>
            — 第 2 行：$|a_{22}| = 3 > |1| + |1| = 2$（<strong>严格大于</strong>！）；<br/>
            — 第 3 行：$|a_{33}| = 5 = |3| + |-2| = 5$（等号成立）。<br/>
            故每行均满足 $|a_{ii}| \ge \sum_{j\neq i}|a_{ij}|$，且至少有一行（第 2 行）严格不等号成立，即 $A$ 为<strong>弱行对角占优矩阵</strong>。<br/>
            ② <strong>不可约性检验</strong>：矩阵 $A$ 的全部非对角元素 $a_{12},a_{13},a_{21},a_{23},a_{31},a_{32}$ 均非零，其有向图是完全连通图（任意节点间均有有向边，强连通），故 $A$ <strong>不可约</strong>。<br/>
            ③ <strong>结论</strong>：因 $A$ 是<strong>不可约弱行对角占优矩阵</strong>，由定理 3.3.1 推论，对任意初值 $x^{(0)}$，<strong>Jacobi 迭代与 Gauss-Seidel 迭代均收敛</strong>于方程组唯一解 $x=(1,2,3)^T$。</p>`,
          rubric: [
            '(1) 逐元素完成 Doolittle 分解得出完整 L 与 U（2分）',
            '(1) 前代正确求出 y=(3, 19/2, 129/5)^T，回代正确求出 x=(1, 2, 3)^T（2分）',
            '(2) 完整写出 Jacobi 与 Gauss-Seidel 分量迭代格式（2分）',
            '(2) 逐行验弱对角占优（含第 2 行严格占优）+ 证矩阵不可约，正确得出两格式均收敛（4分）'
          ]
        },
        {
          id: 'e2019-s4', type: 'short', label: '简答 4（6分 · Ch6 带权 x² 两点 Gauss）', score: 6, tags: ['Gauss型求积'],
          question: R`求 $\displaystyle\int_{-1}^1 x^2f(x)dx \approx A_0f(x_0)+A_1f(x_1)$ 的最高代数精度公式与误差。`,
          hint: R`有 4 个自由参数 $A_0, A_1, x_0, x_1$，可用正交多项式法（求关于权 $x^2$ 的首一 2 次正交多项式零点）或直接代入 $1, x, x^2, x^3$ 联立求解！`,
          solution: R`
            <p><strong>第一步：求带权 $\rho(x)=x^2$ 的 2 点 Gauss 节点与求积系数</strong><br/>
            <strong>方法一（待定系数方程组法）</strong>：共有 4 个参数 $A_0, A_1, x_0, x_1$，令公式对 $f(x)=1, x, x^2, x^3$ 精确成立：
            $$\begin{cases}
            f=1: & A_0 + A_1 = \displaystyle\int_{-1}^1 x^2 dx = \frac{2}{3} \\[4pt]
            f=x: & A_0x_0 + A_1x_1 = \displaystyle\int_{-1}^1 x^3 dx = 0 \\[4pt]
            f=x^2: & A_0x_0^2 + A_1x_1^2 = \displaystyle\int_{-1}^1 x^4 dx = \frac{2}{5} \\[4pt]
            f=x^3: & A_0x_0^3 + A_1x_1^3 = \displaystyle\int_{-1}^1 x^5 dx = 0
            \end{cases}$$
            由第 2 式得 $A_0x_0 = -A_1x_1$，代入第 4 式：$A_0x_0(x_0^2 - x_1^2) = 0$。因节点互异且系数非零（否则无法满足 $f=x^2$），必有 $x_0 = -x_1$；再由第 2 式得 $A_0 = A_1$。<br/>
            代入第 1 式得 $\mathbf{A_0 = A_1 = \dfrac{1}{3}}$；代入第 3 式得 $\dfrac{2}{3}x_1^2 = \dfrac{2}{5} \implies x_1^2 = \dfrac{3}{5} \implies \mathbf{x_{0,1} = \mp\sqrt{\dfrac{3}{5}}}$。<br/>
            （<strong>方法二·正交多项式核验</strong>：设首一 2 次正交多项式 $\varphi_2(x)=x^2+ax+b$，由 $\int_{-1}^1 x^2\varphi_2(x)\cdot 1 dx = \frac{2}{5}+\frac{2}{3}b = 0 \implies b=-\frac{3}{5}$，$\int_{-1}^1 x^2\varphi_2(x)\cdot x dx = \frac{2}{5}a = 0 \implies a=0$，故 $\varphi_2(x)=x^2-\frac{3}{5}$，零点恰为 $\mp\sqrt{\frac{3}{5}}$！）</p>
            <p><strong>第二步：写出最高代数精度公式并检验代数精度</strong><br/>
            求积公式为：
            $$\mathbf{\int_{-1}^1 x^2 f(x)dx \approx \frac{1}{3}\left[f\!\left(-\sqrt{\frac{3}{5}}\right) + f\!\left(\sqrt{\frac{3}{5}}\right)\right]}$$
            已满足 $1, x, x^2, x^3$ 精确成立；检验 $f(x)=x^4$：左端 $\int_{-1}^1 x^6 dx = \dfrac{2}{7}$，右端 $\dfrac{1}{3}\left(\frac{9}{25}+\frac{9}{25}\right) = \dfrac{6}{25} \neq \dfrac{2}{7}$，不成立。故最高代数精度为 <strong>$3$</strong>。</p>
            <p><strong>第三步：推导截断误差</strong><br/>
            由 Gauss 求积余项公式（$\rho(x)=x^2 \ge 0$，$\omega_2(x)=x^2-\frac{3}{5}$）：
            $$E(f) = \frac{f^{(4)}(\eta)}{4!}\int_{-1}^1 x^2\left(x^2-\frac{3}{5}\right)^2 dx = \frac{f^{(4)}(\eta)}{24}\cdot E(x^4) = \frac{f^{(4)}(\eta)}{24}\left(\frac{2}{7} - \frac{6}{25}\right) = \frac{f^{(4)}(\eta)}{24}\cdot\frac{8}{175} = \mathbf{\frac{1}{525}f^{(4)}(\eta)},\qquad \eta\in(-1,1)$$</p>`,
          rubric: [
            '正确列出方程组（或用正交多项式法）解出节点 x0,1=∓√(3/5) 与系数 A0=A1=1/3（3分）',
            '验证 x³ 精确与 x⁴ 不精确，确定最高代数精度为 3（1分）',
            '推导出截断误差 (1/525)f^(4)(η) 并写明 η∈(-1,1)（2分）'
          ]
        },
        {
          id: 'e2019-s5', type: 'short', label: '简答 5（6分 · Ch7 发散判别与改造）', score: 6, tags: ['松弛加速法', '牛顿法'],
          question: R`方程 $x^3-3x-1=0$ 在 $[1,2]$ 有根，判 $x^{(k+1)}=(x^{(k)})^3-2x^{(k)}-1$ 的收敛性并改造为收敛格式。`,
          hint: R`先缩小根区间到 $(1.5, 2)$，算 $\varphi'(x)=3x^2-2 \ge 4.75 > 1$ 证发散；最简改造是开立方迭代 $x_{k+1}=(3x_k+1)^{1/3}$！`,
          solution: R`
            <p><strong>第一步：判定原迭代格式发散</strong><br/>
            记 $f(x) = x^3 - 3x - 1$。计算函数值：
            $$f(1) = -3 \lt 0,\qquad f(1.5) = 3.375 - 4.5 - 1 = -2.125 \lt 0,\qquad f(2) = 8 - 6 - 1 = 1 > 0$$
            且在 $[1.5, 2]$ 上 $f'(x)=3x^2-3 > 0$，故唯一实根 $x^* \in (1.5,\, 2)$（精确值 $x^*\approx 1.8794$）。<br/>
            对原迭代函数 $\varphi(x) = x^3 - 2x - 1$ 求导：
            $$\varphi'(x) = 3x^2 - 2$$
            在根所在区间 $[1.5,\, 2]$ 上，恒有：
            $$|\varphi'(x)| = 3x^2 - 2 \ge 3(1.5)^2 - 2 = 4.75 > 1 \quad\big(\text{在根处 } \varphi'(x^*)\approx 8.60 > 1\big)$$
            故原迭代格式 $x^{(k+1)}=(x^{(k)})^3-2x^{(k)}-1$ <strong>不收敛（发散）</strong>。</p>
            <p><strong>第二步：改造为收敛格式并严密证明收敛</strong><br/>
            将方程改写为 $x^3 = 3x + 1$，两边开立方构造等价压缩迭代格式：
            $$\mathbf{x^{(k+1)} = \psi(x^{(k)}) = \big(3x^{(k)} + 1\big)^{1/3}}$$
            在闭区间 $[1, 2]$ 上验证压缩映像定理：<br/>
            ① <strong>自映射性</strong>：$\psi(x)=(3x+1)^{1/3}$ 在 $[1, 2]$ 上连续且严格单调递增，故对任意 $x\in[1,2]$：
            $$1 \lt 4^{1/3} \approx 1.587 = \psi(1) \le \psi(x) \le \psi(2) = 7^{1/3} \approx 1.913 \lt 2$$
            即 $\psi([1, 2]) \subseteq [1, 2]$；<br/>
            ② <strong>压缩性</strong>：求导得 $\psi'(x) = \dfrac{1}{(3x+1)^{2/3}}$，在 $[1, 2]$ 上有：
            $$\max_{x\in[1,2]}|\psi'(x)| = \frac{1}{4^{2/3}} \approx 0.3969 \lt 1$$
            由压缩映像定理，改造后的迭代格式对任意初值 $x^{(0)}\in[1,2]$ 均<strong>全局收敛</strong>于唯一实根 $x^*$。<br/>
            （注：亦可用牛顿法 $x^{(k+1)} = x^{(k)} - \dfrac{(x^{(k)})^3-3x^{(k)}-1}{3(x^{(k)})^2-3}$ 取 $x^{(0)}=2$ 二阶收敛，或松弛法改造。）</p>`,
          rubric: [
            '缩小根区间至 (1.5, 2) 并求 φ\'(x)=3x²-2≥4.75>1 严密证原格式发散（3分）',
            '合理改造为压缩格式 (3x+1)^(1/3)（或牛顿法）并严密证明收敛性（3分）'
          ]
        },
        {
          id: 'e2019-s6', type: 'short', label: '简答 6（10分 · Ch9 Euler+梯形预估校正阶数证明）', score: 10, tags: ['改进Euler', '局部截断误差'],
          question: R`对 $y'=-5y,\; y(0)=1,\; t\in[0,1]$：(1) 写 Euler 与梯形公式及局部截断误差（4分）；(2) 写出两者构成的预估-校正公式，指出它是几阶公式并说明理由（6分）。`,
          hint: R`(1) 写出两公式代入 $f=-5y$ 的显式递推及各自截断误差；(2) 合并预估-校正得 $y_{i+1}=(1-5h+\frac{25}{2}h^2)y_i$，与精确解 $e^{-5h}y_i$ 的 Taylor 展开对比到 $h^3$ 项！`,
          solution: R`
            <p><strong>(1) Euler 公式与梯形公式及其局部截断误差</strong><br/>
            对初值问题 $y' = f(t,y) = -5y,\; y(0)=1$（精确解满足 $y(t_{i+1}) = e^{-5h}y(t_i)$）：<br/>
            ① <strong>显式 Euler 公式</strong>：
            $$y_{i+1} = y_i + hf(t_i, y_i) = y_i - 5hy_i = \mathbf{(1 - 5h)y_i}$$
            局部截断误差为 $\mathbf{R_{i+1}^{\text{Eu}} = \dfrac{1}{2}h^2 y''(\xi_i) = \dfrac{25}{2}h^2 y(\xi_i)}$（$\xi_i\in(t_i,t_{i+1})$，1 阶方法）。<br/>
            ② <strong>隐式梯形公式</strong>：
            $$y_{i+1} = y_i + \frac{h}{2}\big[f(t_i, y_i) + f(t_{i+1}, y_{i+1})\big] = y_i - \frac{5h}{2}(y_i + y_{i+1})$$
            移项显式化简得 $\left(1 + \frac{5}{2}h\right)y_{i+1} = \left(1 - \frac{5}{2}h\right)y_i \implies \mathbf{y_{i+1} = \dfrac{1 - 2.5h}{1 + 2.5h}y_i}$；<br/>
            局部截断误差为 $\mathbf{R_{i+1}^{\text{Trap}} = -\dfrac{1}{12}h^3 y'''(\xi_i) = \dfrac{125}{12}h^3 y(\xi_i)}$（$\xi_i\in(t_i,t_{i+1})$，2 阶方法）。</p>
            <p><strong>(2) 预估-校正公式（改进 Euler 法）及其阶数证明</strong><br/>
            <strong>① 预估-校正公式</strong>（用显式 Euler 作预估，代入隐式梯形右端作校正）：
            $$\begin{cases}
            \text{预估：} & \bar{y}_{i+1} = y_i - 5hy_i = (1 - 5h)y_i \\[4pt]
            \text{校正：} & y_{i+1} = y_i - \dfrac{5h}{2}\big(y_i + \bar{y}_{i+1}\big)
            \end{cases}$$
            将预估式代入校正并合并同类项：
            $$y_{i+1} = y_i - \frac{5h}{2}\big[y_i + (1 - 5h)y_i\big] = \mathbf{\left(1 - 5h + \frac{25}{2}h^2\right)y_i}$$
            <strong>② 阶数证明（Taylor 展开对比）</strong>：<br/>
            设 $y_i = y(t_i)$ 为精确值，精确解在 $t_{i+1} = t_i + h$ 处的 Taylor 展开为：
            $$\begin{aligned}
            y(t_{i+1}) &= e^{-5h}y(t_i) \\
            &= \left(1 - 5h + \frac{(-5h)^2}{2!} + \frac{(-5h)^3}{3!} + O(h^4)\right)y(t_i) \\
            &= \left(1 - 5h + \frac{25}{2}h^2 - \frac{125}{6}h^3 + O(h^4)\right)y(t_i)
            \end{aligned}$$
            计算该预估-校正公式的局部截断误差：
            $$R_{i+1} = y(t_{i+1}) - \left(1 - 5h + \frac{25}{2}h^2\right)y(t_i) = -\frac{125}{6}h^3 y(t_i) + O(h^4) = \mathbf{O(h^3)}$$
            因为局部截断误差为 $O(h^{p+1}) = O(h^3)$，故 $p = 2$，即该预估-校正公式（改进 Euler 法）是 <strong>2 阶方法</strong>！（注：对一般 ODE $y'=f(t,y)$，用 1 阶 Euler 预估使 $\bar{y}_{i+1}$ 误差为 $O(h^2)$，代入校正项 $\frac{h}{2}f(t_{i+1},\bar{y}_{i+1})$ 后乘以 $h$ 变为 $O(h^3)$，与梯形本身 $O(h^3)$ 同阶，故仍保持 2 阶精度。）</p>`,
          rubric: [
            '(1) 正确写出 Euler 与梯形公式（含代入 y\'=-5y 化简式）及各自局部截断误差（4分）',
            '(2) 正确写出预估-校正两步格式并合并出 y_{i+1}=(1-5h+25h²/2)y_i（3分）',
            '(2) 将精确解 e^(-5h)y(t_i) Taylor 展开至 h³ 项并作差得 R_{i+1}=O(h³)，严密证出为 2 阶方法（3分）'
          ]
        },
        {
          id: 'e2019-s7', type: 'short', label: '附页补充题（P84 · Ch4 Lagrange 插值余项定理证明）', score: 0, tags: ['Lagrange余项证明'],
          question: R`<em>【2019 末页 P84 补充复习题】</em>在 $y=f(x)$ 上任取 $n+1$ 个互异节点，(1) 给出 $n$ 次 Lagrange 插值多项式形式；(2) 给出余项形式并证明之。`,
          hint: R`证明核心：讨论 $x=x_i$ 与 $x\neq x_i$ 两种情况，构造辅助函数 $\Phi(t)=f(t)-L_n(t)-K(x)\omega_{n+1}(t)$，清点 $n+2$ 个互异零点，连续使用 $n+1$ 次 Rolle 中值定理！`,
          solution: R`
            <p><strong>(1) $n$ 次 Lagrange 插值多项式</strong><br/>
            设互异节点为 $x_0, x_1, \dots, x_n \in [a, b]$，对应的函数值为 $f(x_i)\;(i=0,1,\dots,n)$，则 $n$ 次 Lagrange 插值多项式为：
            $$L_n(x) = \sum_{i=0}^{n} f(x_i)\, l_i(x),\qquad \text{其中 } l_i(x) = \prod_{\substack{j=0\\ j\neq i}}^{n}\frac{x - x_j}{x_i - x_j}\quad (i=0,1,\dots,n)$$</p>
            <p><strong>(2) 插值余项形式与严密证明</strong><br/>
            <strong>定理（Lagrange 插值余项定理）</strong>：设 $f(x)$ 在包含互异节点 $x_0,x_1,\dots,x_n$ 的闭区间 $[a,b]$ 上具有 $n$ 阶连续导数，在开区间 $(a,b)$ 内存在 $n+1$ 阶导数，则对任意 $x\in[a,b]$，存在 $\xi \in (a,b)$（更精确地，$\xi$ 位于包含 $x,x_0,\dots,x_n$ 的最小开区间内），使得：
            $$\mathbf{R_n(x) = f(x) - L_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}\omega_{n+1}(x)},\qquad \text{其中 } \omega_{n+1}(x) = \prod_{i=0}^{n}(x - x_i)$$</p>
            <p><strong>证明</strong>：<br/>
            <strong>情况一</strong>：当 $x = x_i\;(i=0,1,\dots,n)$ 时，由插值条件 $L_n(x_i)=f(x_i)$ 得左端 $R_n(x_i)=0$，右端 $\omega_{n+1}(x_i)=0$，等式对任意 $\xi\in(a,b)$ 显然成立。<br/>
            <strong>情况二</strong>：当 $x \in [a,b]$ 且 $x \neq x_i\;(i=0,1,\dots,n)$ 时，此时 $\omega_{n+1}(x) \neq 0$。固定此 $x$，令常数：
            $$K = \frac{R_n(x)}{\omega_{n+1}(x)} = \frac{f(x) - L_n(x)}{\omega_{n+1}(x)}$$
            构造关于变量 $t \in [a,b]$ 的辅助函数：
            $$\Phi(t) = f(t) - L_n(t) - K\,\omega_{n+1}(t)$$
            验证 $\Phi(t)$ 的光滑性与零点个数：<br/>
            ① 由题设，$\Phi(t)$ 在 $[a,b]$ 上 $n$ 阶连续可微，在 $(a,b)$ 内 $n+1$ 阶可微；<br/>
            ② 当 $t = x_i\;(i=0,1,\dots,n)$ 时，$\Phi(x_i) = f(x_i) - L_n(x_i) - K\cdot 0 = 0$；<br/>
            ③ 当 $t = x$ 时，$\Phi(x) = f(x) - L_n(x) - \dfrac{f(x)-L_n(x)}{\omega_{n+1}(x)}\omega_{n+1}(x) = 0$。<br/>
            故 $\Phi(t)$ 在 $[a,b]$ 上至少有 $x, x_0, x_1, \dots, x_n$ 共 <strong>$n+2$ 个互异零点</strong>！<br/>
            对 $\Phi(t)$ 在相邻零点构成的子区间上反复应用 Rolle 中值定理：<br/>
            • 第 1 次应用 Rolle 定理：$\Phi'(t)$ 在 $(a,b)$ 内至少有 $n+1$ 个互异零点；<br/>
            • 第 2 次应用 Rolle 定理：$\Phi''(t)$ 在 $(a,b)$ 内至少有 $n$ 个互异零点；<br/>
            • ……以此类推，连续应用 $n+1$ 次 Rolle 定理，必存在至少一点 $\xi \in (a,b)$，使得 $\Phi^{(n+1)}(\xi) = 0$。<br/>
            又因为 $\deg L_n \le n \implies L_n^{(n+1)}(t) \equiv 0$，且 $\omega_{n+1}(t) = t^{n+1} + \cdots$ 为首一 $n+1$ 次多项式 $\implies \omega_{n+1}^{(n+1)}(t) \equiv (n+1)!$，故：
            $$0 = \Phi^{(n+1)}(\xi) = f^{(n+1)}(\xi) - 0 - (n+1)!\,K \implies K = \frac{f^{(n+1)}(\xi)}{(n+1)!}$$
            将 $K$ 代回定义式 $R_n(x) = K\,\omega_{n+1}(x)$，即得：
            $$R_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}\omega_{n+1}(x)$$
            证毕！</p>`,
          rubric: [
            '(1) 准确写出 n 次 Lagrange 插值多项式与基函数表达式（参考要点）',
            '(2) 准确陈述余项定理光滑性条件与公式，分 x=x_i 与 x≠x_i 两种情形讨论（参考要点）',
            '(2) 正确构造辅助函数 Φ(t)=f(t)-L_n(t)-Kω_{n+1}(t) 并清点 n+2 个互异零点（参考要点）',
            '(2) 连续应用 n+1 次 Rolle 定理求得 Φ^(n+1)(ξ)=0，指出 L_n^(n+1)=0 与 ω_{n+1}^(n+1)=(n+1)! 完成证明（参考要点）'
          ]
        }
      ]
    }
  );
})();

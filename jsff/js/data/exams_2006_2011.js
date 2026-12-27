/* ============================================================
   历年真题库 · 第 2 辑（2006–2011 年，共 6 套）
   严格按年份升序排列 · 2006–2009 均含完整官方标准答案
   考场满分全步骤详析版（零省略、独立自洽、采分点细化）
   ============================================================ */
(function () {
  const R = String.raw;
  window.JSFF_COURSE = window.JSFF_COURSE || {};
  window.JSFF_COURSE.exams = window.JSFF_COURSE.exams || [];

  window.JSFF_COURSE.exams.push(
    // ==================== 2006年12月24日（含官方答案） ====================
    {
      id: 'exam-2006',
      year: 2006,
      sortKey: 2006.12,
      yearBadge: '2006 ★官答',
      era: '2000-2009',
      title: '2006年12月24日《计算方法 B》真题（含官方答案）',
      subtitle: '来源：《2001–2019真题.pdf》P21–P28 · 满分 100 分 · 含官方答案',
      examDate: '2006年12月24日',
      hasOfficialAns: true,
      hasLegacyTopic: true,
      part1Title: '第 1–6 题：填空题（共 26 分）',
      part2Title: '第 7–13 题：计算与推导题（共 74 分）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2006-f1', type: 'fill', label: '第 1 题（4分）', score: 4, tags: ['Ch1 有效数字'],
          question: R`$e=2.718281828\dots$，近似值 $x_1=2.71828325$ 有 ______ 位有效数字，$x_2=2.71828225$ 有 ______ 位有效数字。`,
          answerDisplay: '$6$，$7$',
          accept: ['6,7'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          规格化形式为 $x = \pm 0.a_1a_2\cdots \times 10^m$，此处首位非零数字在个位，故 $m=1$。近似值有 $n$ 位有效数字的充要条件为 $|x-x^*|\le \frac{1}{2}\times 10^{m-n} = 0.5\times 10^{1-n}$。<br/>
          ① <strong>第 1 空（$x_1$）</strong>：$|x_1-e| = |2.71828325 - 2.718281828\dots| \approx 1.422\times 10^{-6}$。<br/>
          验证：$0.5\times 10^{1-7} = 5\times 10^{-7} \lt 1.422\times 10^{-6} \le 5\times 10^{-6} = 0.5\times 10^{1-6}$，故有 <strong>$6$</strong> 位有效数字。<br/>
          ② <strong>第 2 空（$x_2$）</strong>：$|x_2-e| = |2.71828225 - 2.718281828\dots| \approx 4.215\times 10^{-7}$。<br/>
          验证：$0.5\times 10^{1-8} = 5\times 10^{-8} \lt 4.215\times 10^{-7} \le 5\times 10^{-7} = 0.5\times 10^{1-7}$，故有 <strong>$7$</strong> 位有效数字。`
        },
        {
          id: 'e2006-f2', type: 'fill', label: '第 2 题（4分）', score: 4, tags: ['Ch4 差商'],
          question: R`设 $f(x)=2x^3-3ax+4$，则差商 $f[1,2,3]=\underline{\quad}$，$f[0,1,2,3]=\underline{\quad}$。`,
          answerDisplay: '$12$，$2$',
          accept: ['12,2'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          ① <strong>第 1 空（$f[1,2,3]$）</strong>：由差商的线性性质，对 $g(x)=x^3$ 有
          $$g[x_0,x_1] = \frac{x_1^3-x_0^3}{x_1-x_0} = x_1^2+x_1x_0+x_0^2$$
          $$g[x_0,x_1,x_2] = \frac{(x_2^2+x_2x_1+x_1^2)-(x_1^2+x_1x_0+x_0^2)}{x_2-x_0} = \frac{(x_2-x_0)(x_2+x_0)+x_1(x_2-x_0)}{x_2-x_0} = x_0+x_1+x_2$$
          又 $-3ax+4$ 为一次多项式，其 2 阶差商恒为 $0$，故
          $$f[1,2,3] = 2\cdot(1+2+3) + 0 = \mathbf{12}$$
          （直接代入核验：$f(1)=6-3a,\; f(2)=20-6a,\; f(3)=58-9a$；$f[1,2]=14-3a,\; f[2,3]=38-3a$；$f[1,2,3]=\frac{(38-3a)-(14-3a)}{3-1}=12$。）<br/>
          ② <strong>第 2 空（$f[0,1,2,3]$）</strong>：$f(x)$ 是 3 次多项式，任意 4 个互异节点的 3 阶差商满足 $f[0,1,2,3]=\dfrac{f'''(\xi)}{3!}=\dfrac{12}{6}=\mathbf{2}$（恒等于首项系数 $2$）。`
        },
        {
          id: 'e2006-f3', type: 'fill', label: '第 3 题（4分）', score: 4, tags: ['Ch6 代数精度'],
          question: R`具有 $n+1$ 个节点的插值型数值积分公式 $\int_a^b f(x)dx \approx \sum_{i=0}^n A_i f(x_i)$ 的代数精度至少是 ______ 阶，至多是 ______ 阶。`,
          answerDisplay: '$n$，$2n+1$',
          accept: ['n,2n+1'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          ① <strong>第 1 空（至少 $n$ 阶）</strong>：插值型求积公式是将 $f(x)$ 替换为 $n$ 次 Lagrange 插值多项式 $L_n(x)$ 后再积分得到的；当 $f(x)$ 为次数 $\le n$ 的多项式时，$L_n(x)\equiv f(x)$，求积余项恒为 $0$，因此代数精度至少是 <strong>$n$</strong> 阶。<br/>
          ② <strong>第 2 空（至多 $2n+1$ 阶）</strong>：取非负多项式 $g(x)=\omega_{n+1}^2(x)=\prod_{i=0}^n (x-x_i)^2$（次数为 $2n+2$），其在所有节点处取值为 $0$，故右端求积和为 $0$，而左端 $\int_a^b \omega_{n+1}^2(x)dx > 0$，因此代数精度不可能达到 $2n+2$；当节点取为 $(n+1)$ 次正交多项式零点（Gauss 型求积公式）时，最高可达 <strong>$2n+1$</strong> 阶。`
        },
        {
          id: 'e2006-f4', type: 'fill', label: '第 4 题（4分）', score: 4, tags: ['旧大纲拓展', '0.618法'],
          question: R`<em>【旧大纲拓展】</em>单峰函数 $f(x)$ 在 $[1,2]$ 有极小点，用 0.618 法算得 $f(1.382)=-1.4095,\; f(1.618)=-1.6192$，则保留区间 ______，下次试探点 ______。`,
          answerDisplay: '$[1.382,\\; 2]$，$1.764$',
          accept: ['[1.382,2],1.764'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          ① <strong>第 1 空（保留区间）</strong>：初始区间 $[a_0,b_0]=[1,2]$，两个黄金分割试探点为 $x_1=1+0.382\times 1=1.382$，$x_2=1+0.618\times 1=1.618$。比较函数值：$f(x_1)=-1.4095 > f(x_2)=-1.6192$。由单峰求极小的“去坏留好”原则，极小点必在 $[x_1, b_0]$ 内，故舍去 $[1, 1.382)$，保留区间 <strong>$[1.382, 2]$</strong>。<br/>
          ② <strong>第 2 空（下次试探点）</strong>：在新区间 $[a_1, b_1]=[1.382, 2]$（长度 $0.618$）中，原 $x_2=1.618$ 恰为左侧试探点（验算：$1.382+0.382\times 0.618 \approx 1.618$），故新增右侧试探点：
          $$x_3 = a_1 + 0.618(b_1-a_1) = 1.382 + 0.618\times(2-1.382) = 1.382 + 0.381924 \approx \mathbf{1.764}$$
          （或用对称公式 $x_3 = a_1+b_1-x_2 = 1.382+2-1.618 = \mathbf{1.764}$。）`
        },
        {
          id: 'e2006-f5', type: 'fill', label: '第 5 题（4分）', score: 4, tags: ['Ch6 事后误差估计'],
          question: R`按复化 Simpson 公式算得 $S_4=0.47446,\; S_8=0.47612$，由此估计误差 $I(f)-S_8 \approx \underline{\qquad}$。`,
          answerDisplay: '$0.00011$',
          accept: ['0.00011', '0.000111'],
          solution: R`<strong>官方答案与详析</strong>：<br/>
          复化 Simpson 公式误差为 $I(f)-S_n \approx C h^4$（4 阶精度）。步长减半（$n$ 由 $4$ 增至 $8$）时误差缩小为原来的 $\frac{1}{2^4}=\frac{1}{16}$，即：
          $$I(f)-S_4 \approx 16\big(I(f)-S_8\big)$$
          两式相减消去 $I(f)$ 得 $S_8-S_4 \approx 15\big(I(f)-S_8\big)$，从而事后误差估计为：
          $$I(f)-S_8 \approx \frac{S_8-S_4}{15} = \frac{0.47612-0.47446}{15} = \frac{0.00166}{15} \approx 0.0001107 \approx \mathbf{0.00011}$$`
        },
        {
          id: 'e2006-f6', type: 'fill', label: '第 6 题（6分）', score: 6, tags: ['Ch2 Hilbert条件数', '残量误差界'],
          question: R`三阶 Hilbert 矩阵 $H_3=\begin{pmatrix}1&1/2&1/3\\1/2&1/3&1/4\\1/3&1/4&1/5\end{pmatrix}$，$H_3^{-1}=\begin{pmatrix}9&-36&30\\-36&192&-180\\30&-180&180\end{pmatrix}$，则 $\mathrm{Cond}_\infty(H_3)=\underline{\quad}$；解 $H_3x=(\frac{11}{6},\frac{13}{12},\frac{47}{60})^T$ 若残量 $\|r\|_\infty=0.01$，则相对误差 $\dfrac{\|\delta x\|_\infty}{\|x^*\|_\infty}\le\underline{\quad}$。`,
          answerDisplay: '$748$，$4.08$',
          accept: ['748,4.08'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          ① <strong>第 1 空（求 $\mathrm{Cond}_\infty(H_3)$）</strong>：逐行计算无穷范数（最大行绝对值和）：
          • $H_3$ 各行绝对值和：第 1 行 $1+\frac{1}{2}+\frac{1}{3}=\frac{11}{6}$，第 2 行 $\frac{1}{2}+\frac{1}{3}+\frac{1}{4}=\frac{13}{12}$，第 3 行 $\frac{1}{3}+\frac{1}{4}+\frac{1}{5}=\frac{47}{60}$，故 $\|H_3\|_\infty = \dfrac{11}{6}$。<br/>
          • $H_3^{-1}$ 各行绝对值和：第 1 行 $|9|+|-36|+|30|=75$，第 2 行 $|-36|+|192|+|-180|=408$，第 3 行 $|30|+|-180|+|180|=390$，故 $\|H_3^{-1}\|_\infty = 408$。<br/>
          因此条件数为：
          $$\mathrm{Cond}_\infty(H_3) = \|H_3\|_\infty \cdot \|H_3^{-1}\|_\infty = \frac{11}{6} \times 408 = 11 \times 68 = \mathbf{748}$$
          ② <strong>第 2 空（残量误差界推导）</strong>：设近似解为 $\tilde{x}$，精确解为 $x^*$，误差 $\delta x = x^*-\tilde{x}$，残量 $r = b - H_3\tilde{x} = H_3(x^*-\tilde{x}) = H_3\delta x$。<br/>
          由此得 $\delta x = H_3^{-1}r \implies \|\delta x\|_\infty \le \|H_3^{-1}\|_\infty \|r\|_\infty$；又 $b = H_3 x^* \implies \|b\|_\infty \le \|H_3\|_\infty \|x^*\|_\infty \implies \dfrac{1}{\|x^*\|_\infty} \le \dfrac{\|H_3\|_\infty}{\|b\|_\infty}$。<br/>
          两式相乘即得相对误差界公式，其中 $\|b\|_\infty = \max\left\{\frac{11}{6},\frac{13}{12},\frac{47}{60}\right\} = \frac{11}{6}$：
          $$\frac{\|\delta x\|_\infty}{\|x^*\|_\infty} \le \|H_3\|_\infty\|H_3^{-1}\|_\infty \frac{\|r\|_\infty}{\|b\|_\infty} = \mathrm{Cond}_\infty(H_3)\frac{\|r\|_\infty}{\|b\|_\infty} = 748 \times \frac{0.01}{11/6} = 68 \times 6 \times 0.01 = \mathbf{4.08}$$`
        }
      ],
      shortQuestions: [
        {
          id: 'e2006-s1', type: 'short', label: '7、（8分 · Ch5 三角函数最小二乘拟合）', score: 8, tags: ['最小二乘', '官方答案'],
          question: R`函数 $f(x)=A\sin x+B\cos x$，数据 $(-\frac{\pi}{4},-1.06),\;(-\frac{\pi}{6},-0.567),\;(\frac{\pi}{6},1.43),\;(\frac{\pi}{4},1.77)$，给出最小二乘法方程并求解 $A, B$（取 3 位有效数字）。`,
          hint: R`对称节点下 $\sin x$ 与 $\cos x$ 离散正交！法方程对角化！`,
          solution: R`
            <p><strong>步骤 1：选取基函数并列出计算表</strong><br/>
            取基函数 $\varphi_1(x)=\sin x,\; \varphi_2(x)=\cos x$，拟合模型为 $f(x)=A\varphi_1(x)+B\varphi_2(x)$。计算各节点处的基函数值及乘积如下（$\frac{\sqrt{2}}{2}\approx 0.7071,\; \frac{\sqrt{3}}{2}\approx 0.8660$）：</p>
            <table class="data-table">
              <thead><tr><th>$x_i$</th><th>$y_i$</th><th>$\sin x_i$</th><th>$\cos x_i$</th><th>$\sin^2 x_i$</th><th>$\cos^2 x_i$</th><th>$\sin x_i\cos x_i$</th><th>$y_i\sin x_i$</th><th>$y_i\cos x_i$</th></tr></thead>
              <tbody>
                <tr><td>$-\pi/4$</td><td>$-1.06$</td><td>$-0.7071$</td><td>$0.7071$</td><td>$0.50$</td><td>$0.50$</td><td>$-0.50$</td><td>$0.7495$</td><td>$-0.7495$</td></tr>
                <tr><td>$-\pi/6$</td><td>$-0.567$</td><td>$-0.5000$</td><td>$0.8660$</td><td>$0.25$</td><td>$0.75$</td><td>$-0.4330$</td><td>$0.2835$</td><td>$-0.4910$</td></tr>
                <tr><td>$\pi/6$</td><td>$1.43$</td><td>$0.5000$</td><td>$0.8660$</td><td>$0.25$</td><td>$0.75$</td><td>$0.4330$</td><td>$0.7150$</td><td>$1.2384$</td></tr>
                <tr><td>$\pi/4$</td><td>$1.77$</td><td>$0.7071$</td><td>$0.7071$</td><td>$0.50$</td><td>$0.50$</td><td>$0.50$</td><td>$1.2516$</td><td>$1.2516$</td></tr>
                <tr><td><strong>合计 $\sum$</strong></td><td>—</td><td>$0$</td><td>—</td><td><strong>$1.50$</strong></td><td><strong>$2.50$</strong></td><td><strong>$0$</strong></td><td><strong>$2.9996\approx 3.00$</strong></td><td><strong>$1.2495\approx 1.25$</strong></td></tr>
              </tbody>
            </table>
            <p><strong>步骤 2：逐项核对法方程各系数</strong><br/>
            • $(\varphi_1,\varphi_1)=\sum_{i=1}^4 \sin^2 x_i = 0.50+0.25+0.25+0.50 = 1.50$；<br/>
            • $(\varphi_2,\varphi_2)=\sum_{i=1}^4 \cos^2 x_i = 0.50+0.75+0.75+0.50 = 2.50$；<br/>
            • $(\varphi_1,\varphi_2)=\sum_{i=1}^4 \sin x_i\cos x_i = 0$（节点关于原点对称且 $\sin x\cos x$ 为奇函数，正负精确抵消）；<br/>
            • $(y,\varphi_1)=\sum_{i=1}^4 y_i\sin x_i = 0.7071(1.06+1.77)+0.5(0.567+1.43) = 2.0011+0.9985 = 2.9996 \approx 3.00$；<br/>
            • $(y,\varphi_2)=\sum_{i=1}^4 y_i\cos x_i = 0.7071(-1.06+1.77)+0.8660(-0.567+1.43) = 0.5020+0.7474 = 1.2494 \approx 1.25$。</p>
            <p><strong>步骤 3：建立法方程并求解</strong><br/>
            法方程组为：
            $$\begin{pmatrix}1.50 & 0 \\ 0 & 2.50\end{pmatrix}\begin{pmatrix}A \\ B\end{pmatrix} = \begin{pmatrix}3.00 \\ 1.25\end{pmatrix}$$
            解得（保留 3 位有效数字）：
            $$A = \frac{3.00}{1.50} = \mathbf{2.00},\qquad B = \frac{1.25}{2.50} = \mathbf{0.500}$$
            故最小二乘拟合函数为 $\mathbf{f(x) = 2.00\sin x + 0.500\cos x}$。</p>`,
          rubric: ['正确写出法方程一般形式与基函数（2分）', '精确算出各求和项（含离散正交 ∑sin x_i cos x_i = 0）（3分）', '建立对角法方程并求得 A=2.00, B=0.500（3分）']
        },
        {
          id: 'e2006-s2', type: 'short', label: '8、（10分 · Ch2 Gauss 消去与 LDU 分解）', score: 10, tags: ['LDU分解', '官方答案'],
          question: R`用 Gauss 消去法解 $\begin{cases}4x_1-x_2+2x_3=0\\-8x_1+3x_2-4x_3=2\\12x_1-7x_2+3x_3=-5\end{cases}$，并将其系数矩阵 $A$ 分解为 $LDU$ 形式。`,
          hint: R`乘子 $l_{21}=-2, l_{31}=3, l_{32}=-4$，对角元 $D=\mathrm{diag}(4,1,-3)$！`,
          solution: R`
            <p><strong>步骤 1：对增广矩阵实施 Gauss 消去并记录消元乘子</strong><br/>
            初始增广矩阵：
            $$(A \mid b) = \left(\begin{array}{ccc|c}4 & -1 & 2 & 0 \\ -8 & 3 & -4 & 2 \\ 12 & -7 & 3 & -5\end{array}\right)$$
            • <strong>第 1 步消元（消第 1 列主元下方元素）</strong>：主元 $a_{11}^{(1)}=4$，消元乘子为
            $$l_{21} = \frac{-8}{4} = -2,\qquad l_{31} = \frac{12}{4} = 3$$
            执行 $r_2 - (-2)r_1 \to r_2$、$r_3 - 3r_1 \to r_3$，得：
            $$\left(\begin{array}{ccc|c}4 & -1 & 2 & 0 \\ 0 & 1 & 0 & 2 \\ 0 & -4 & -3 & -5\end{array}\right)$$
            • <strong>第 2 步消元（消第 2 列主元下方元素）</strong>：主元 $a_{22}^{(2)}=1$，消元乘子为
            $$l_{32} = \frac{-4}{1} = -4$$
            执行 $r_3 - (-4)r_2 \to r_3$，得上三角增广矩阵 $(\tilde{U} \mid y)$：
            $$\left(\begin{array}{ccc|c}4 & -1 & 2 & 0 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & -3 & 3\end{array}\right)$$</p>
            <p><strong>步骤 2：写出 $A = LDU$ 分解</strong><br/>
            由消元乘子得单位下三角阵 $L$ 与上三角阵 $\tilde{U}$：
            $$L = \begin{pmatrix}1 & 0 & 0 \\ -2 & 1 & 0 \\ 3 & -4 & 1\end{pmatrix},\qquad \tilde{U} = \begin{pmatrix}4 & -1 & 2 \\ 0 & 1 & 0 \\ 0 & 0 & -3\end{pmatrix}$$
            从 $\tilde{U}$ 各行提出主对角元构成对角阵 $D=\mathrm{diag}(4, 1, -3)$，即 $\tilde{U}=DU$，得标准 $LDU$ 分解：
            $$L = \begin{pmatrix}1 & 0 & 0 \\ -2 & 1 & 0 \\ 3 & -4 & 1\end{pmatrix},\quad D = \begin{pmatrix}4 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -3\end{pmatrix},\quad U = \begin{pmatrix}1 & -1/4 & 1/2 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{pmatrix}$$
            （核验 $LD = \begin{pmatrix}4&0&0\\-8&1&0\\12&-4&-3\end{pmatrix}$，再乘 $U$ 精确还原 $A$。）</p>
            <p><strong>步骤 3：前代 $Ly=b$ 与回代 $\tilde{U}x=y$（等价于 $DUx=y$）并检验</strong><br/>
            • 前代 $Ly=b$：
            $$\begin{cases}y_1 = 0 \\ -2y_1 + y_2 = 2 \implies y_2 = 2 \\ 3y_1 - 4y_2 + y_3 = -5 \implies y_3 = -5 - 0 + 8 = 3\end{cases} \implies y = (0,\; 2,\; 3)^T$$
            • 回代 $\tilde{U}x=y$（或先 $Dz=y \implies z=(0, 2, -1)^T$，再 $Ux=z$）：
            $$\begin{cases}-3x_3 = 3 \implies x_3 = -1 \\ x_2 = 2 \\ 4x_1 - x_2 + 2x_3 = 0 \implies 4x_1 = 2 - 2(-1) = 4 \implies x_1 = 1\end{cases}$$
            故方程组唯一解为 $\mathbf{x^* = (1,\; 2,\; -1)^T}$。<br/>
            • <strong>代回原方程检验</strong>：$4(1)-2+2(-1)=0$；$-8(1)+3(2)-4(-1)=2$；$12(1)-7(2)+3(-1)=-5$，完全正确！</p>`,
          rubric: ['正确完成两步 Gauss 消元并给出乘子 l21=-2, l31=3, l32=-4（3分）', '正确分解出单位下三角 L、对角阵 D、单位上三角 U（3分）', '前代 y=(0,2,3)^T 与回代求解 x*=(1,2,-1)^T 无误并检验（4分）']
        },
        {
          id: 'e2006-s3', type: 'short', label: '9、（10分 · Ch3 化对称正定判 Jacobi 与 GS 收敛）', score: 10, tags: ['对称正定', 'Jacobi', 'Gauss-Seidel', '官方答案'],
          question: R`考察用 Jacobi 迭代和 Gauss-Seidel 迭代解方程组 $\begin{cases}5x_1-2x_2+x_3=10\\-2x_1+4x_2+2x_3=25\\2x_1+4x_2+6x_3=-5\end{cases}$ 的收敛性。`,
          hint: R`神来之笔：第 3 行两边同除以 2，矩阵瞬间变对称，且 $A$ 与 $2D-A$ 全都对称正定！`,
          solution: R`
            <p><strong>步骤 1：行等价化对称（证明不改变迭代矩阵）</strong><br/>
            原方程组写出 Jacobi 迭代与 Gauss-Seidel 迭代的分量形式，本质上是对第 $i$ 个方程两端同除以 $a_{ii}$ 后解出 $x_i$，因此将第 3 个方程两边同除以 $2$，得到完全等价的方程组，且 Jacobi 迭代矩阵 $B_J$ 与 Gauss-Seidel 迭代矩阵 $B_{GS}$ 均保持不变！<br/>
            等价方程组的系数矩阵为对称矩阵：
            $$A = \begin{pmatrix}5 & -2 & 1 \\ -2 & 4 & 2 \\ 1 & 2 & 3\end{pmatrix},\qquad D = \mathrm{diag}(5,\; 4,\; 3)$$
            （其 Jacobi 分量迭代式为 $x_1^{(k+1)}=\frac{2}{5}x_2^{(k)}-\frac{1}{5}x_3^{(k)}+2$，$x_2^{(k+1)}=\frac{1}{2}x_1^{(k)}-\frac{1}{2}x_3^{(k)}+\frac{25}{4}$，$x_3^{(k+1)}=-\frac{1}{3}x_1^{(k)}-\frac{2}{3}x_2^{(k)}-\frac{5}{6}$；GS 只需在右端立即代入最新分量。）</p>
            <p><strong>步骤 2：判别 $A$ 对称正定 $\implies$ Gauss-Seidel 收敛</strong><br/>
            计算对称矩阵 $A$ 的各阶顺序主子式：
            • $\Delta_1 = 5 > 0$；<br/>
            • $\Delta_2 = \begin{vmatrix}5 & -2 \\ -2 & 4\end{vmatrix} = 20 - 4 = 16 > 0$；<br/>
            • $\Delta_3 = \det(A) = 5(4\times 3 - 2\times 2) - (-2)\big((-2)\times 3 - 2\times 1\big) + 1\big((-2)\times 2 - 4\times 1\big) = 5(8) + 2(-8) + 1(-8) = 40 - 16 - 8 = 16 > 0$。<br/>
            由于 $A$ 对称且各阶顺序主子式全大于 $0$，故 $A$ <strong>对称正定</strong>。由对称正定阵的收敛定理，<strong>Gauss-Seidel 迭代法必收敛</strong>！</p>
            <p><strong>步骤 3：判别 $2D-A$ 对称正定 $\implies$ Jacobi 也收敛</strong><br/>
            由定理：当 $A$ 对称正定时，Jacobi 迭代收敛的充要条件是 $2D-A$ 也正定。构造：
            $$2D - A = \begin{pmatrix}10 & 0 & 0 \\ 0 & 8 & 0 \\ 0 & 0 & 6\end{pmatrix} - \begin{pmatrix}5 & -2 & 1 \\ -2 & 4 & 2 \\ 1 & 2 & 3\end{pmatrix} = \begin{pmatrix}5 & 2 & -1 \\ 2 & 4 & -2 \\ -1 & -2 & 3\end{pmatrix}$$
            $2D-A$ 对称，计算其各阶顺序主子式：<br/>
            • $\tilde{\Delta}_1 = 5 > 0$；<br/>
            • $\tilde{\Delta}_2 = \begin{vmatrix}5 & 2 \\ 2 & 4\end{vmatrix} = 20 - 4 = 16 > 0$；<br/>
            • $\tilde{\Delta}_3 = \det(2D-A) = 5\big(4\times 3 - (-2)(-2)\big) - 2\big(2\times 3 - (-2)(-1)\big) + (-1)\big(2(-2) - 4(-1)\big) = 5(8) - 2(4) + (-1)(0) = 40 - 8 = 32 > 0$。<br/>
            故 $2D-A$ 对称正定，因此 <strong>Jacobi 迭代法也收敛</strong>！<br/>
            <em>结论：对该方程组，Jacobi 迭代与 Gauss-Seidel 迭代均收敛。</em></p>`,
          rubric: ['说明第 3 行除 2 不改变迭代矩阵并写出对称阵 A（2分）', '计算 A 的 1、2、3 阶顺序主子式（5, 16, 16 > 0）判定 GS 收敛（4分）', '构造 2D-A 并计算各阶顺序主子式（5, 16, 32 > 0）判定 Jacobi 收敛（4分）']
        },
        {
          id: 'e2006-s4', type: 'short', label: '10、（10分 · Ch7 确定含根区间与全局收敛迭代）', score: 10, tags: ['压缩映像', '官方答案'],
          question: R`已知方程 $f(x)=2^x-5x+2=0$ 在 $(0,1)$ 有唯一解 $x^*$，给出包含此解的长度不超过 $0.5$ 的区间及一个简单迭代，证在该区间任取初值均收敛。`,
          hint: R`$f(0.5)>0,\; f(1) \lt 0 \implies x^*\in[0.5,1]$，取 $\varphi(x)=\frac{2+2^x}{5}$！`,
          solution: R`
            <p><strong>步骤 1：用二分/端点异号法确定长度不超过 $0.5$ 的含根区间</strong><br/>
            $f(x)=2^x-5x+2$ 在 $[0,1]$ 上连续，计算端点与中点 $x=0.5$ 处的函数值：
            $$f(0) = 1 - 0 + 2 = 3 > 0$$
            $$f(0.5) = 2^{0.5} - 5(0.5) + 2 = \sqrt{2} - 0.5 \approx 1.4142 - 0.5 = 0.9142 > 0$$
            $$f(1) = 2^1 - 5(1) + 2 = -1 \lt 0$$
            因为 $f(0.5)\cdot f(1) \lt 0$ 且已知 $f(x)=0$ 在 $(0,1)$ 仅有唯一根 $x^*$，由零点存在定理知 $x^*\in [0.5, 1]$，且区间长度 $1 - 0.5 = 0.5 \le 0.5$，满足要求。</p>
            <p><strong>步骤 2：构造等价的简单迭代格式</strong><br/>
            将 $2^x-5x+2=0$ 改写为 $5x = 2+2^x$，即 $x = \dfrac{2+2^x}{5}$，据此构造迭代函数：
            $$\varphi(x) = \frac{2+2^x}{5},\qquad x_{k+1} = \frac{2+2^{x_k}}{5}\quad (k=0,1,2,\dots)$$</p>
            <p><strong>步骤 3：用压缩映像定理严格证明全局收敛性</strong><br/>
            对 $\varphi(x)$ 求导：
            $$\varphi'(x) = \frac{2^x \ln 2}{5}$$
            ① <strong>验证自映射性（$\varphi([0.5,1]) \subseteq [0.5,1]$）</strong>：<br/>
            在 $[0.5,1]$ 上恒有 $\varphi'(x) = \dfrac{2^x \ln 2}{5} > 0$，故 $\varphi(x)$ 在 $[0.5,1]$ 上严格单调递增。因此对任意 $x\in[0.5,1]$ 有：
            $$\varphi(0.5) = \frac{2+\sqrt{2}}{5} \approx \frac{3.4142}{5} \approx 0.6828 > 0.5$$
            $$\varphi(1) = \frac{2+2}{5} = 0.8 \lt 1$$
            即 $0.5 \lt \varphi(0.5) \le \varphi(x) \le \varphi(1) \lt 1$，故对任意 $x\in[0.5,1]$ 均有 $\varphi(x)\in[0.5,1]$。<br/>
            ② <strong>验证压缩性（Lipschitz 条件）</strong>：<br/>
            因 $\varphi'(x)=\dfrac{2^x\ln 2}{5}$ 在 $[0.5,1]$ 上正且单调递增，故对任意 $x\in[0.5,1]$ 有：
            $$|\varphi'(x)| \le \varphi'(1) = \frac{2\ln 2}{5} \approx \frac{2\times 0.6931}{5} \approx 0.2773 \lt 1$$
            取 $L = \dfrac{2\ln 2}{5} \lt 1$，则由 Lagrange 中值定理对任意 $x,y\in[0.5,1]$ 有 $|\varphi(x)-\varphi(y)| \le L|x-y|$。<br/>
            综上，由<strong>压缩映像原理（全局收敛定理）</strong>，在 $[0.5,1]$ 内任取初值 $x_0$，迭代序列 $\{x_k\}$ 均收敛于唯一根 $x^*$。</p>`,
          rubric: ['检验 f(0.5)>0 与 f(1)<0，确定含根区间 [0.5, 1]（3分）', '构造等价迭代格式 φ(x)=(2+2^x)/5（2分）', '严格证明自映射性 φ([0.5,1])⊆[0.5,1]（2分）', '求导证明 |φ\'(x)|≤(2ln2)/5<1 并引用压缩映像定理得出结论（3分）']
        },
        {
          id: 'e2006-s5', type: 'short', label: '11、（12分 · Ch6 带权 1+x² 两点 Gauss 公式）', score: 12, tags: ['Gauss型求积', '官方答案'],
          question: R`给出计算 $\displaystyle\int_{-1}^1 f(x)(1+x^2)dx \approx Af(x_1)+Bf(x_2)$ 的最高代数精度两点求积公式与误差。`,
          hint: R`权函数偶对称，设 $x_1=-x_2,\; A=B$，代入 $1, x^2$ 立秒 $A=B=\frac{4}{3},\; x=\pm\sqrt{2/5}$！`,
          solution: R`
            <p><strong>步骤 1：构造带权 $\rho(x)=1+x^2$ 的首一正交多项式（或直接用待定系数法）</strong><br/>
            在 $[-1,1]$ 上，权函数 $\rho(x)=1+x^2>0$ 为偶函数。先计算各阶矩 $M_k = \int_{-1}^1 x^k(1+x^2)dx$：
            • 奇数阶矩：$M_1 = M_3 = M_5 = 0$（奇函数在对称区间积分为 $0$）；<br/>
            • 偶数阶矩：
            $$M_0 = \int_{-1}^1 (1+x^2)dx = 2\left(1+\frac{1}{3}\right) = \frac{8}{3}$$
            $$M_2 = \int_{-1}^1 (x^2+x^4)dx = 2\left(\frac{1}{3}+\frac{1}{5}\right) = \frac{16}{15}$$
            $$M_4 = \int_{-1}^1 (x^4+x^6)dx = 2\left(\frac{1}{5}+\frac{1}{7}\right) = \frac{24}{35}$$
            设首一正交多项式 $\varphi_0(x)=1$，$\varphi_1(x)=x-\alpha_1$，$\varphi_2(x)=x^2+ax+b$。<br/>
            • 由 $(\varphi_1,\varphi_0)=M_1-\alpha_1 M_0=0 \implies \alpha_1=0 \implies \varphi_1(x)=x$；<br/>
            • 由 $(\varphi_2,\varphi_1)=M_3+a M_2+b M_1=0 \implies a=0$；<br/>
            • 由 $(\varphi_2,\varphi_0)=M_2+b M_0=0 \implies \frac{16}{15}+b\cdot\frac{8}{3}=0 \implies b = -\dfrac{2}{5}$。<br/>
            故 2 次正交多项式为 $\varphi_2(x)=x^2-\dfrac{2}{5}$，其零点即为 Gauss 节点：
            $$x_1 = -\sqrt{\frac{2}{5}},\qquad x_2 = \sqrt{\frac{2}{5}}$$</p>
            <p><strong>步骤 2：求解求积权重 $A, B$（并检验 4 个待定系数方程）</strong><br/>
            令公式对 $f(x)=1$ 和 $f(x)=x$ 精确成立：
            $$\begin{cases}A + B = M_0 = \dfrac{8}{3} \\[6pt] A\left(-\sqrt{\dfrac{2}{5}}\right) + B\left(\sqrt{\dfrac{2}{5}}\right) = M_1 = 0\end{cases} \implies \mathbf{A = B = \frac{4}{3}}$$
            从而所求两点 Gauss 求积公式为：
            $$\int_{-1}^1 f(x)(1+x^2)dx \approx \mathbf{\frac{4}{3}\left[f\!\left(-\sqrt{\frac{2}{5}}\right) + f\!\left(\sqrt{\frac{2}{5}}\right)\right]}$$</p>
            <p><strong>步骤 3：验证最高代数精度并推导误差公式</strong><br/>
            • 代入 $f(x)=x^2$：左 $= M_2 = \frac{16}{15}$，右 $= \frac{4}{3}\left(\frac{2}{5}+\frac{2}{5}\right) = \frac{16}{15}$（精确成立）；<br/>
            • 代入 $f(x)=x^3$：左 $= M_3 = 0$，右 $= \frac{4}{3}\left[-\left(\frac{2}{5}\right)^{3/2}+\left(\frac{2}{5}\right)^{3/2}\right] = 0$（精确成立）；<br/>
            • 代入 $f(x)=x^4$：左 $= M_4 = \dfrac{24}{35}$，右 $= \dfrac{4}{3}\left[\left(\dfrac{2}{5}\right)^2+\left(\dfrac{2}{5}\right)^2\right] = \dfrac{4}{3}\times\dfrac{8}{25} = \dfrac{32}{75} \neq \dfrac{24}{35}$。<br/>
            故该公式具有 <strong>3 阶</strong>代数精度（两点 Gauss 最高可达 $2\times 2 - 1 = 3$ 阶）。<br/>
            由 Gauss 求积余项定理，存在 $\eta\in(-1,1)$ 使 $E(f) = \dfrac{f^{(4)}(\eta)}{4!}\int_{-1}^1 (1+x^2)\varphi_2^2(x)dx = K f^{(4)}(\eta)$。将 $f(x)=x^4$（$f^{(4)}\equiv 24$）代入：
            $$24K = E(x^4) = \frac{24}{35} - \frac{32}{75} = \frac{360 - 224}{525} = \frac{136}{525} \implies K = \frac{136}{24\times 525} = \frac{17}{1575}$$
            （或直接积分核验：$\int_{-1}^1 (1+x^2)(x^2-\frac{2}{5})^2 dx = M_4-\frac{4}{5}M_2+\frac{4}{25}M_0 = \frac{24}{35}-\frac{64}{75}+\frac{32}{75} = \frac{136}{525}$，除以 $4!=24$ 亦得 $\frac{17}{1575}$。）<br/>
            因此误差公式为：
            $$\mathbf{E(f) = \frac{17}{1575}f^{(4)}(\eta)},\qquad \eta\in(-1,1)$$</p>`,
          rubric: ['计算各阶矩并求出正交多项式 φ2(x)=x²-2/5 及节点 ±√(2/5)（4分）', '求出求积系数 A=B=4/3 并写出完整求积公式（3分）', '验证对 x², x³ 精确而对 x⁴ 不精确，确定代数精度为 3（2分）', '严格推出误差公式 E(f)=(17/1575)f^(4)(η) 及 η∈(-1,1)（3分）']
        },
        {
          id: 'e2006-s6', type: 'short', label: '12、（12分 · Ch9 3阶隐式 AM 与预估-修正-校正）', score: 12, tags: ['Adams-Moulton', '预估校正', '官方答案'],
          question: R`对算法 $y_{n+1}=y_n+h(\alpha f_{n-1}+\beta f_n+\gamma f_{n+1})$：(1) 定最高精度系数与误差；(2) 与 3 阶 AB（误差 $\frac{3}{8}h^4y^{(4)}$）合成“预估-修正-校正”公式。`,
          hint: R`AM3 系数 $-\frac{1}{12}, \frac{8}{12}, \frac{5}{12}$，误差 $-\frac{1}{24}h^4y^{(4)}$，修正权重 $\frac{9}{10}$！`,
          solution: R`
            <p><strong>(1) 用待定系数法确定最高精度系数与局部截断误差</strong><br/>
            定义线性差分算子 $L[y(t_n);h] = y(t_{n+1}) - y(t_n) - h\big[\alpha y'(t_{n-1}) + \beta y'(t_n) + \gamma y'(t_{n+1})\big]$。<br/>
            不失一般性取 $t_n=0$，令 $t_{n-1}=-h,\; t_n=0,\; t_{n+1}=h$，依次代入测试函数 $y(t)=1, t, t^2, t^3$ 并令 $L=0$：<br/>
            • $y=1$：$1 - 1 - 0 = 0$（自动满足）；<br/>
            • $y=t$（$y'=1$）：$h - 0 - h(\alpha+\beta+\gamma)=0 \implies \alpha + \beta + \gamma = 1$；<br/>
            • $y=t^2$（$y'=2t$）：$h^2 - h\big(\alpha(-2h) + \beta(0) + \gamma(2h)\big)=0 \implies -\alpha + \gamma = \dfrac{1}{2}$；<br/>
            • $y=t^3$（$y'=3t^2$）：$h^3 - h\big(\alpha(3h^2) + \beta(0) + \gamma(3h^2)\big)=0 \implies \alpha + \gamma = \dfrac{1}{3}$。<br/>
            联立后两式：相加得 $2\gamma = \frac{5}{6} \implies \mathbf{\gamma = \dfrac{5}{12}}$；相减得 $2\alpha = -\frac{1}{6} \implies \mathbf{\alpha = -\dfrac{1}{12}}$；代回第一式得 $\mathbf{\beta = 1 - \frac{1}{3} = \dfrac{2}{3}}$。<br/>
            故 3 阶隐式 Adams-Moulton 公式为：
            $$y_{n+1} = y_n + \frac{h}{12}\left(-f_{n-1} + 8f_n + 5f_{n+1}\right)$$
            再代入 $y(t)=t^4$（$y'=4t^3,\; y^{(4)}=24$）求局部截断误差主项：
            $$L[t^4;h] = h^4 - h\left[-\frac{1}{12}\cdot 4(-h)^3 + \frac{2}{3}\cdot 0 + \frac{5}{12}\cdot 4h^3\right] = h^4 - \left(\frac{1}{3}+\frac{5}{3}\right)h^4 = -h^4$$
            故局部截断误差为：
            $$E_c = \frac{L[t^4;h]}{4!}y^{(4)}(\xi) = \mathbf{-\frac{1}{24}h^4 y^{(4)}(\xi)},\qquad \xi\in(t_{n-1},t_{n+1})$$
            该算法为 <strong>3 阶</strong>隐式线性多步法。</p>
            <p><strong>(2) 推导修正项权重并合成“预估-修正-校正”公式</strong><br/>
            已知 3 阶显式 Adams-Bashforth（AB3）预估公式与 3 阶隐式 Adams-Moulton（AM3）校正公式分别为：
            $$p_{n+1} = y_n + \frac{h}{12}(5f_{n-2}-16f_{n-1}+23f_n),\qquad y(t_{n+1})-p_{n+1} \approx \frac{3}{8}h^4 y^{(4)}(t_n)$$
            $$y_{n+1} = y_n + \frac{h}{12}(-f_{n-1}+8f_n+5f_{n+1}),\qquad y(t_{n+1})-y_{n+1} \approx -\frac{1}{24}h^4 y^{(4)}(t_n)$$
            两误差式相减得：
            $$y_{n+1} - p_{n+1} \approx \left(\frac{3}{8} - \left(-\frac{1}{24}\right)\right)h^4 y^{(4)}(t_n) = \frac{10}{24}h^4 y^{(4)}(t_n) = \frac{5}{12}h^4 y^{(4)}(t_n)$$
            从而估计预估误差为：
            $$y(t_{n+1}) - p_{n+1} \approx \frac{3/8}{10/24}(y_{n+1}-p_{n+1}) = \frac{9}{10}(y_{n+1}-p_{n+1}) \approx \frac{9}{10}(y_n - p_n)$$
            （假设相邻两步 $h^4 y^{(4)}$ 近似不变。）由此用上一步的 $y_n-p_n$ 修正预估值 $p_{n+1}$ 得到 $m_{n+1}$，再代入 AM3 校正，合成三步<strong>预估-修正-校正（PMC）</strong>公式：
            $$\begin{cases}
            p_{n+1} = y_n + \dfrac{h}{12}\big(5f_{n-2} - 16f_{n-1} + 23f_n\big) & \text{（预估 P）} \\[6pt]
            m_{n+1} = p_{n+1} + \dfrac{9}{10}(y_n - p_n) & \text{（修正 M）} \\[6pt]
            y_{n+1} = y_n + \dfrac{h}{12}\big[-f_{n-1} + 8f_n + 5f(t_{n+1}, m_{n+1})\big] & \text{（校正 C）}
            \end{cases}$$</p>`,
          rubric: ['(1) 列出待定系数线性方程组并解出 α=-1/12, β=2/3, γ=5/12（4分）', '(1) 代入 t⁴ 正确推出局部截断误差 -(1/24)h⁴y^(4)(ξ)（3分）', '(2) 正确推导修正系数 (3/8)/(3/8+1/24)=9/10（2分）', '(2) 完整写出预估-修正-校正三步公式（3分）']
        },
        {
          id: 'e2006-s7', type: 'short', label: '13、（12分 · Ch4 等距三点自然三次样条显式推导）', score: 12, tags: ['三次样条', '官方答案'],
          question: R`设 $x_1-x_0=x_2-x_1=h$，$f(x_0)=A, f(x_1)=B, f(x_2)=C,\; f''(x_0)=f''(x_2)=0$，求 $[x_0,x_2]$ 上的自然三次样条。`,
          hint: R`直接用三弯矩方程：$M_0=M_2=0,\; 2M_1=6f[x_0,x_1,x_2] \implies M_1=\frac{3(A-2B+C)}{2h^2}$，代回弯矩插值公式秒出！`,
          solution: R`
            <p><strong>步骤 1：列出三弯矩方程并求内节点弯矩 $M_1$</strong><br/>
            记 $M_i = S''(x_i)\;(i=0,1,2)$，步长 $h_1 = x_1-x_0 = h$，$h_2 = x_2-x_1 = h$。<br/>
            由自然边界条件知：$M_0 = f''(x_0) = 0$，$M_2 = f''(x_2) = 0$。<br/>
            在内节点 $x_1$ 处建立三弯矩方程 $\mu_1 M_0 + 2M_1 + \lambda_1 M_2 = d_1$，其中：
            $$\mu_1 = \frac{h_1}{h_1+h_2} = \frac{1}{2},\qquad \lambda_1 = \frac{h_2}{h_1+h_2} = \frac{1}{2}$$
            $$d_1 = 6f[x_0,x_1,x_2] = \frac{6}{h_1+h_2}\left(\frac{f(x_2)-f(x_1)}{h_2} - \frac{f(x_1)-f(x_0)}{h_1}\right) = \frac{6}{2h}\left(\frac{C-B}{h} - \frac{B-A}{h}\right) = \frac{3(A-2B+C)}{h^2}$$
            代入 $M_0=M_2=0$，得 $2M_1 = \dfrac{3(A-2B+C)}{h^2}$，解得：
            $$\mathbf{M_1 = \frac{3(A-2B+C)}{2h^2}}$$</p>
            <p><strong>步骤 2：代回分段三次样条弯矩公式并显式化简</strong><br/>
            在子区间 $[x_{j-1}, x_j]$ 上，弯矩表示的三次样条公式为：
            $$s_j(x) = M_{j-1}\frac{(x_j-x)^3}{6h_j} + M_j\frac{(x-x_{j-1})^3}{6h_j} + \left(y_{j-1}-\frac{M_{j-1}h_j^2}{6}\right)\frac{x_j-x}{h_j} + \left(y_j-\frac{M_j h_j^2}{6}\right)\frac{x-x_{j-1}}{h_j}$$
            ① <strong>第一段 $x\in[x_0, x_1]$</strong>（代入 $M_0=0,\; y_0=A,\; y_1=B,\; h_1=h$，且 $x_1-x = h-(x-x_0)$）：
            $$s_1(x) = \frac{M_1}{6h}(x-x_0)^3 + \frac{A}{h}\big[h-(x-x_0)\big] + \left(\frac{B}{h}-\frac{M_1 h}{6}\right)(x-x_0)$$
            $$= \frac{M_1}{6h}(x-x_0)^3 + \left(\frac{B-A}{h} - \frac{M_1 h}{6}\right)(x-x_0) + A$$
            将 $\dfrac{M_1}{6h} = \dfrac{A-2B+C}{4h^3}$ 与 $\dfrac{M_1 h}{6} = \dfrac{A-2B+C}{4h}$ 代入一次项系数：
            $$\frac{B-A}{h} - \frac{A-2B+C}{4h} = \frac{4B-4A-A+2B-C}{4h} = -\frac{5A-6B+C}{4h}$$
            整理得：
            $$s_1(x) = \mathbf{\frac{A-2B+C}{4h^3}(x-x_0)^3 - \frac{5A-6B+C}{4h}(x-x_0) + A},\qquad x_0\le x\le x_1$$
            ② <strong>第二段 $x\in[x_1, x_2]$</strong>（代入 $M_2=0,\; y_1=B,\; y_2=C,\; h_2=h$，且 $x-x_1 = h-(x_2-x)$）：
            $$s_2(x) = \frac{M_1}{6h}(x_2-x)^3 + \left(\frac{B}{h}-\frac{M_1 h}{6}\right)(x_2-x) + \frac{C}{h}\big[h-(x_2-x)\big]$$
            $$= \frac{M_1}{6h}(x_2-x)^3 + \left(\frac{B-C}{h} - \frac{M_1 h}{6}\right)(x_2-x) + C$$
            化简一次项系数：
            $$\frac{B-C}{h} - \frac{A-2B+C}{4h} = \frac{4B-4C-A+2B-C}{4h} = -\frac{A-6B+5C}{4h}$$
            整理得：
            $$s_2(x) = \mathbf{\frac{A-2B+C}{4h^3}(x_2-x)^3 - \frac{A-6B+5C}{4h}(x_2-x) + C},\qquad x_1\le x\le x_2$$</p>
            <p><strong>步骤 3：验算内节点 $x_1$ 的 $C^2$ 连续性</strong><br/>
            • 函数值：$s_1(x_1) = \frac{A-2B+C}{4} - \frac{5A-6B+C}{4} + A = B = s_2(x_1)$；<br/>
            • 一阶导：$s_1'(x_1) = \frac{3(A-2B+C)-(5A-6B+C)}{4h} = \frac{C-A}{2h}$，$s_2'(x_1) = -\frac{3(A-2B+C)-(A-6B+5C)}{4h} = \frac{C-A}{2h}$，相等；<br/>
            • 二阶导：$s_1''(x_1)=s_2''(x_1)=\frac{3(A-2B+C)}{2h^2}=M_1$，$s_1''(x_0)=s_2''(x_2)=0$，完全吻合！</p>`,
          rubric: ['写出自然边界 M0=M2=0 与三弯矩方程 2M1=6f[x0,x1,x2]（3分）', '正确求得 M1=3(A-2B+C)/(2h²)（2分）', '代入弯矩公式并化简得出 s1(x) 显式表达式（4分）', '代入弯矩公式并化简得出 s2(x) 显式表达式（3分）']
        }
      ]
    },

    // ==================== 2007年12月30日（含官方答案） ====================
    {
      id: 'exam-2007',
      year: 2007,
      sortKey: 2007.12,
      yearBadge: '2007 ★官答',
      era: '2000-2009',
      title: '2007年12月30日《计算方法 B》真题（含官方答案）',
      subtitle: '来源：《2001–2019真题.pdf》P29–P36 · 满分 100 分 · 含官方答案',
      examDate: '2007年12月30日',
      hasOfficialAns: true,
      hasLegacyTopic: true,
      part1Title: '第 1–6 题：填空题（共 26 分）',
      part2Title: '第 7–13 题：计算与推导题（共 74 分）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2007-f1', type: 'fill', label: '第 1 题（4分）', score: 4, tags: ['Ch1 浮点数系'],
          question: R`$F(10,5,-2,3)$ 中共有 ______ 个数（含 0），$fl(\pi)=\underline{\qquad}$，$fl(100/3)=\underline{\qquad}$，$fl(\pi)+fl(100/3)=\underline{\qquad}$。`,
          answerDisplay: '$1080001$，$0.31416\\mathrm{E}1$，$0.33333\\mathrm{E}2$，$0.36475\\mathrm{E}2$',
          accept: ['1080001,0.31416e1,0.33333e2,0.36475e2'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          浮点数系 $F(\beta, t, L, U)$ 中 $\beta=10,\; t=5,\; L=-2,\; U=3$。<br/>
          ① <strong>浮点数总数</strong>：符号 $2$ 种，首位有效数字 $d_1\in\{1,\dots,9\}$ 共 $\beta-1=9$ 种，其余 $t-1=4$ 位各 $\beta=10$ 种，阶码 $e\in\{-2,-1,0,1,2,3\}$ 共 $U-L+1=6$ 种，加上机器零 $0$：
          $$N = 2(\beta-1)\beta^{t-1}(U-L+1) + 1 = 2\times 9\times 10^4\times 6 + 1 = \mathbf{1080001}$$
          ② <strong>$fl(\pi)$</strong>：$\pi = 3.1415926\dots = 0.31415926\dots\times 10^1$，第 6 位为 $9\ge 5$ 进 1，得 $\mathbf{0.31416\mathrm{E}1}$。<br/>
          ③ <strong>$fl(100/3)$</strong>：$100/3 = 33.33333\dots = 0.3333333\dots\times 10^2$，第 6 位为 $3 \lt 5$ 舍去，得 $\mathbf{0.33333\mathrm{E}2}$。<br/>
          ④ <strong>浮点加法 $fl(\pi)+fl(100/3)$</strong>：小阶向大阶对齐，$0.31416\mathrm{E}1 = 0.031416\mathrm{E}2$；尾数相加：
          $$0.33333\mathrm{E}2 + 0.031416\mathrm{E}2 = 0.364746\mathrm{E}2$$
          按 5 位尾数四舍五入（第 6 位为 $6\ge 5$ 进 1），得 $\mathbf{0.36475\mathrm{E}2}$。`
        },
        {
          id: 'e2007-f2', type: 'fill', label: '第 2 题（4分）', score: 4, tags: ['Ch6 事后误差'],
          question: R`复化梯形算得 $T_4=0.94451,\; T_8=0.94568$，则估计误差 $I(f)-T_8 \approx \underline{\qquad}$。`,
          answerDisplay: '$0.00039$',
          accept: ['0.00039'],
          solution: R`<strong>官方答案与详析</strong>：<br/>
          复化梯形公式具有 2 阶精度（$I(f)-T_n \approx C h^2$）。步长减半后误差缩小为原来的 $\frac{1}{2^2}=\frac{1}{4}$，即 $I(f)-T_4 \approx 4\big(I(f)-T_8\big)$，两式相减得 $T_8-T_4 \approx 3\big(I(f)-T_8\big)$，故：
          $$I(f)-T_8 \approx \frac{1}{3}(T_8-T_4) = \frac{0.94568 - 0.94451}{3} = \frac{0.00117}{3} = \mathbf{0.00039}$$`
        },
        {
          id: 'e2007-f3', type: 'fill', label: '第 3 题（4分）', score: 4, tags: ['Ch4 差商'],
          question: R`设 $p(x)=x^3+qx^2+rx+s$，若 $p[0,1,t]=1$，则 $p[1,2,t]=\underline{\quad}$。`,
          answerDisplay: '$3$',
          accept: ['3'],
          solution: R`<strong>官方答案与详析</strong>：<br/>
          $p(x)$ 是首一的 3 次多项式，故任意 4 个互异节点的 3 阶差商恒等于首项系数 $1$（即 $p[0,1,2,t] = \frac{p'''(\xi)}{3!} = 1$）。<br/>
          由差商的对称性与递推定义：
          $$p[0,1,2,t] = p[0,1,t,2] = \frac{p[1,t,2] - p[0,1,t]}{2 - 0} = \frac{p[1,2,t] - 1}{2} = 1$$
          解得 $p[1,2,t] = 1 + 2 = \mathbf{3}$！`
        },
        {
          id: 'e2007-f4', type: 'fill', label: '第 4 题（4分）', score: 4, tags: ['Ch2 范数', '条件数'],
          question: R`$A=\begin{pmatrix}1&0&0&0\\-1/2&1&0&0\\1/3&0&1&0\\-1/4&0&0&1\end{pmatrix}$，求 $A^{-1},\|A\|_1,\|A\|_\infty,\mathrm{Cond}_\infty(A)$。`,
          answerDisplay: '$A^{-1}$ 非对角元变号；$\\|A\\|_1=25/12,\\; \\|A\\|_\\infty=3/2,\\; \\mathrm{Cond}_\\infty=9/4$',
          accept: ['25/12,3/2,9/4'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          ① <strong>求 $A^{-1}$</strong>：$A$ 为 Gauss 变换（初等下三角）矩阵 $A = I + l e_1^T$，其中 $l=(0,-\frac{1}{2},\frac{1}{3},-\frac{1}{4})^T$ 且 $e_1^T l = 0$，故 $(I+le_1^T)(I-le_1^T)=I$，因此 $A^{-1} = I - le_1^T$，只需将第 1 列主对角元下方元素全部变号：
          $$A^{-1} = \begin{pmatrix}1 & 0 & 0 & 0 \\ 1/2 & 1 & 0 & 0 \\ -1/3 & 0 & 1 & 0 \\ 1/4 & 0 & 0 & 1\end{pmatrix}$$
          ② <strong>列和范数 $\|A\|_1$</strong>：各列绝对值和依次为 $1+\frac{1}{2}+\frac{1}{3}+\frac{1}{4}=\frac{25}{12},\; 1,\; 1,\; 1$，故 $\|A\|_1 = \mathbf{\dfrac{25}{12}}$。<br/>
          ③ <strong>行和范数 $\|A\|_\infty$</strong>：各行绝对值和依次为 $1,\; \frac{1}{2}+1=\frac{3}{2},\; \frac{1}{3}+1=\frac{4}{3},\; \frac{1}{4}+1=\frac{5}{4}$，故 $\|A\|_\infty = \mathbf{\dfrac{3}{2}}$。<br/>
          ④ <strong>无穷条件数 $\mathrm{Cond}_\infty(A)$</strong>：因 $A^{-1}$ 各元素绝对值与 $A$ 完全相同，故 $\|A^{-1}\|_\infty = \dfrac{3}{2}$，从而
          $$\mathrm{Cond}_\infty(A) = \|A\|_\infty \|A^{-1}\|_\infty = \frac{3}{2}\times\frac{3}{2} = \mathbf{\frac{9}{4}}$$`
        },
        {
          id: 'e2007-f5', type: 'fill', label: '第 5 题（4分）', score: 4, tags: ['旧大纲拓展', '四等分法'],
          question: R`<em>【旧大纲拓展】</em>用四等分法求 $f(x)=x^2-4x+2$ 极小点，初区间 $[0,8]$，第一步保留区间 ______，第二步保留区间 ______。`,
          answerDisplay: '$[0,4]$，$[1,3]$',
          accept: ['[0,4],[1,3]'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          四等分法每次将当前区间 $[a,b]$ 四等分，计算 3 个内分点的函数值，找出最小值点并保留其左右相邻两个分点构成的新区间（区间长度减半）。<br/>
          ① <strong>第一步</strong>：初始区间 $[0,8]$ 的三个内分点为 $x=2, 4, 6$：<br/>
          $f(2)=4-8+2=-2$，$f(4)=16-16+2=2$，$f(6)=36-24+2=14$。<br/>
          最小点为 $x=2$，其左右相邻分点为 $0$ 和 $4$，故第一步保留区间 <strong>$[0,4]$</strong>。<br/>
          ② <strong>第二步</strong>：区间 $[0,4]$ 的三个内分点为 $x=1, 2, 3$：<br/>
          $f(1)=1-4+2=-1$，$f(2)=-2$，$f(3)=9-12+2=-1$。<br/>
          最小点仍为 $x=2$，其左右相邻分点为 $1$ 和 $3$，故第二步保留区间 <strong>$[1,3]$</strong>。`
        },
        {
          id: 'e2007-f6', type: 'fill', label: '第 6 题（6分）', score: 6, tags: ['Ch4 三次样条'],
          question: R`已知 $S(x)=\begin{cases}\frac{3}{2}+Ax, & x\le -1\\ 2+2x+Bx^2+\frac{1}{2}x^3, & -1\le x \lt 0\\ 2+2x+Cx^2-x^3, & 0\le x \lt 1\end{cases}$ 为三次样条，则 $A=\underline{\quad}, B=\underline{\quad}, C=\underline{\quad}$。`,
          answerDisplay: '$A=1/2,\\; B=3/2,\\; C=3/2$',
          accept: ['1/2,3/2,3/2'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          写出各段的一阶与二阶导数：<br/>
          • $x \lt -1$：$S_1'(x)=A,\quad S_1''(x)=0$；<br/>
          • $-1 \lt x \lt 0$：$S_2'(x)=2+2Bx+\frac{3}{2}x^2,\quad S_2''(x)=2B+3x$；<br/>
          • $0 \lt x \lt 1$：$S_3'(x)=2+2Cx-3x^2,\quad S_3''(x)=2C-6x$。<br/>
          ① 在 $x=-1$ 处利用 $S''$ 连续：$S_1''(-1^-)=0 = S_2''(-1^+)=2B-3 \implies \mathbf{B = \dfrac{3}{2}}$。<br/>
          ② 在 $x=-1$ 处利用 $S'$ 连续：$S_1'(-1^-)=A = S_2'(-1^+)=2 - 2B + \dfrac{3}{2} = 2 - 3 + \dfrac{3}{2} = \mathbf{\dfrac{1}{2}}$。<br/>
          （检验 $x=-1$ 处函数值连续：$S_1(-1)=\frac{3}{2}-\frac{1}{2}=1$，$S_2(-1)=2-2+\frac{3}{2}-\frac{1}{2}=1$，自动吻合！）<br/>
          ③ 在 $x=0$ 处利用 $S''$ 连续：$S_2''(0^-)=2B = S_3''(0^+)=2C \implies \mathbf{C = B = \dfrac{3}{2}}$。<br/>
          （检验 $x=0$ 处 $S(0^-)=2=S(0^+)$，$S'(0^-)=2=S'(0^+)$，全部连续。）`
        }
      ],
      shortQuestions: [
        {
          id: 'e2007-s1', type: 'short', label: '7、（8分 · Ch4 4次 Hermite 插值）', score: 8, tags: ['Hermite插值', '官方答案'],
          question: R`求满足下表条件的插值多项式 $p(x)$：
          <table class="data-table" style="max-width:400px;"><thead><tr><th>$x$</th><th>$-1$</th><th>$0$</th><th>$1$</th><th>$2$</th></tr></thead><tbody><tr><td>$y$</td><td>$-2$</td><td>$-1$</td><td>$1$</td><td>$2$</td></tr><tr><td>$y'$</td><td></td><td>$1$</td><td></td><td></td></tr></tbody></table>`,
          hint: R`节点 $-1, 0, 0, 1, 2$ 列重节点差商表。`,
          solution: R`
            <p><strong>步骤 1：列重节点差商表</strong><br/>
            共有 $5$ 个插值条件，对应重节点序列 $x_0=-1,\; x_1=0,\; x_2=0,\; x_3=1,\; x_4=2$，所求最低次插值多项式不超过 $4$ 次。注意重节点处 1 阶差商 $f[0,0]=y'(0)=1$，逐列计算得：</p>
            <table class="data-table">
              <thead><tr><th>$x_i$</th><th>0 阶 $f[\cdot]$</th><th>1 阶差商</th><th>2 阶差商</th><th>3 阶差商</th><th>4 阶差商</th></tr></thead>
              <tbody>
                <tr><td>$-1$</td><td><strong>$-2$</strong></td><td></td><td></td><td></td><td></td></tr>
                <tr><td>$0$</td><td>$-1$</td><td><strong>$1$</strong></td><td></td><td></td><td></td></tr>
                <tr><td>$0$</td><td>$-1$</td><td>$1$</td><td><strong>$0$</strong></td><td></td><td></td></tr>
                <tr><td>$1$</td><td>$1$</td><td>$2$</td><td>$1$</td><td><strong>$1/2$</strong></td><td></td></tr>
                <tr><td>$2$</td><td>$2$</td><td>$1$</td><td>$-1/2$</td><td>$-3/4$</td><td><strong>$-5/12$</strong></td></tr>
              </tbody>
            </table>
            <p><em>关键中间差商核对</em>：<br/>
            • 1 阶：$f[-1,0]=\frac{-1-(-2)}{0-(-1)}=1$，$f[0,0]=f'(0)=1$，$f[0,1]=\frac{1-(-1)}{1-0}=2$，$f[1,2]=\frac{2-1}{2-1}=1$；<br/>
            • 2 阶：$f[-1,0,0]=\frac{1-1}{0-(-1)}=0$，$f[0,0,1]=\frac{2-1}{1-0}=1$，$f[0,1,2]=\frac{1-2}{2-0}=-\frac{1}{2}$；<br/>
            • 3 阶：$f[-1,0,0,1]=\frac{1-0}{1-(-1)}=\frac{1}{2}$，$f[0,0,1,2]=\frac{-1/2-1}{2-0}=-\frac{3}{4}$；<br/>
            • 4 阶：$f[-1,0,0,1,2]=\frac{-3/4-1/2}{2-(-1)}=\frac{-5/4}{3}=-\frac{5}{12}$。</p>
            <p><strong>步骤 2：写出 Newton-Hermite 插值多项式并验算</strong><br/>
            沿对角线 $-2,\; 1,\; 0,\; \frac{1}{2},\; -\frac{5}{12}$ 写出插值多项式：
            $$p(x) = \mathbf{-2 + (x+1) + \frac{1}{2}(x+1)x^2 - \frac{5}{12}(x+1)x^2(x-1)}$$
            展开化简为标准幂形式（供参考与验算）：
            $$p(x) = -\frac{5}{12}x^4 + \frac{1}{2}x^3 + \frac{11}{12}x^2 + x - 1$$
            <strong>逐点验算全部 5 个条件</strong>：<br/>
            • $p(-1) = -2 + 0 + 0 - 0 = -2$；<br/>
            • $p(0) = -2 + 1 + 0 - 0 = -1$；<br/>
            • $p'(x) = -\frac{5}{3}x^3 + \frac{3}{2}x^2 + \frac{11}{6}x + 1 \implies p'(0) = 1$；<br/>
            • $p(1) = -2 + 2 + \frac{1}{2}(2)(1) - 0 = 1$；<br/>
            • $p(2) = -2 + 3 + \frac{1}{2}(3)(4) - \frac{5}{12}(3)(4)(1) = 1 + 6 - 5 = 2$。全部准确无误！</p>`,
          rubric: ['正确排列重节点 -1,0,0,1,2 并填写 f[0,0]=1（2分）', '重节点差商表各阶数值计算准确（3分）', '正确写出插值多项式 p(x) 并核验（3分）']
        },
        {
          id: 'e2007-s2', type: 'short', label: '8、（8分 · Ch5 最小二乘一次拟合）', score: 8, tags: ['最小二乘', '官方答案'],
          question: R`对数据 $(-2,0),\;(-1,0.2),\;(0,0.5),\;(1,0.8),\;(2,1)$ 求最小二乘直线 $p(x)=ax+b$。`,
          hint: R`对称节点 $\sum x_i=0$，法方程对角化。`,
          solution: R`
            <p><strong>步骤 1：列出数据计算表与各项求和</strong><br/>
            数据个数 $m=5$，为建立一次最小二乘法方程，逐点计算 $x_i^2$ 与 $x_i y_i$：</p>
            <table class="data-table">
              <thead><tr><th>$i$</th><th>$x_i$</th><th>$y_i$</th><th>$x_i^2$</th><th>$x_i y_i$</th></tr></thead>
              <tbody>
                <tr><td>$1$</td><td>$-2$</td><td>$0$</td><td>$4$</td><td>$0$</td></tr>
                <tr><td>$2$</td><td>$-1$</td><td>$0.2$</td><td>$1$</td><td>$-0.2$</td></tr>
                <tr><td>$3$</td><td>$0$</td><td>$0.5$</td><td>$0$</td><td>$0$</td></tr>
                <tr><td>$4$</td><td>$1$</td><td>$0.8$</td><td>$1$</td><td>$0.8$</td></tr>
                <tr><td>$5$</td><td>$2$</td><td>$1.0$</td><td>$4$</td><td>$2.0$</td></tr>
                <tr><td><strong>合计 $\sum$</strong></td><td><strong>$0$</strong></td><td><strong>$2.5$</strong></td><td><strong>$10$</strong></td><td><strong>$2.6$</strong></td></tr>
              </tbody>
            </table>
            <p><strong>步骤 2：建立最小二乘法方程组</strong><br/>
            极小化残差平方和 $Q(a,b) = \sum_{i=1}^5 (b+ax_i-y_i)^2$，令 $\frac{\partial Q}{\partial b}=0,\; \frac{\partial Q}{\partial a}=0$ 得法方程：
            $$\begin{pmatrix}m & \sum x_i \\ \sum x_i & \sum x_i^2\end{pmatrix}\begin{pmatrix}b \\ a\end{pmatrix} = \begin{pmatrix}\sum y_i \\ \sum x_i y_i\end{pmatrix} \implies \begin{pmatrix}5 & 0 \\ 0 & 10\end{pmatrix}\begin{pmatrix}b \\ a\end{pmatrix} = \begin{pmatrix}2.5 \\ 2.6\end{pmatrix}$$</p>
            <p><strong>步骤 3：求解参数并写出拟合直线</strong><br/>
            由对角方程组直接解得：
            $$b = \frac{2.5}{5} = \mathbf{0.5},\qquad a = \frac{2.6}{10} = \mathbf{0.26}$$
            故所求最小二乘直线为 $\mathbf{p(x) = 0.26x + 0.5}$。</p>`,
          rubric: ['正确列出各项求和 ∑x=0, ∑x²=10, ∑y=2.5, ∑xy=2.6（4分）', '正确建立法方程并解出 p(x)=0.26x+0.5（4分）']
        },
        {
          id: 'e2007-s3', type: 'short', label: '9、（10分 · Ch2 4×4 Crout 分解）', score: 10, tags: ['Crout分解', '官方答案'],
          question: R`将方程组 $\begin{cases}x_1+2x_2-2x_3=7\\-x_1-3x_2+4x_3+x_4=-10\\-2x_2+7x_3+7x_4=-4\\x_1+2x_2-11x_3-14x_4=2\end{cases}$ 的系数矩阵作 Crout 分解并求解。`,
          hint: R`先做 Gauss 消元得 Doolittle 再转 Crout，解全是简洁整数！`,
          solution: R`
            <p><strong>步骤 1：逐步完成 $4\times 4$ Crout 分解 $A = LU$（$L$ 下三角，$U$ 单位上三角）</strong><br/>
            系数矩阵与右端向量为：
            $$A = \begin{pmatrix}1 & 2 & -2 & 0 \\ -1 & -3 & 4 & 1 \\ 0 & -2 & 7 & 7 \\ 1 & 2 & -11 & -14\end{pmatrix},\qquad b = \begin{pmatrix}7 \\ -10 \\ -4 \\ 2\end{pmatrix}$$
            按 Crout 公式逐列算 $L$、逐行算 $U$（$u_{ii}=1$）：<br/>
            • <strong>第 1 步（$L$ 第 1 列，$U$ 第 1 行）</strong>：<br/>
            $l_{i1}=a_{i1} \implies l_{11}=1,\; l_{21}=-1,\; l_{31}=0,\; l_{41}=1$；<br/>
            $u_{1j}=a_{1j}/l_{11} \implies u_{11}=1,\; u_{12}=2,\; u_{13}=-2,\; u_{14}=0$。<br/>
            • <strong>第 2 步（$L$ 第 2 列，$U$ 第 2 行）</strong>：<br/>
            $l_{22} = a_{22} - l_{21}u_{12} = -3 - (-1)(2) = -1$；<br/>
            $l_{32} = a_{32} - l_{31}u_{12} = -2 - 0 = -2$；<br/>
            $l_{42} = a_{42} - l_{41}u_{12} = 2 - (1)(2) = 0$；<br/>
            $u_{23} = (a_{23} - l_{21}u_{13})/l_{22} = \big(4 - (-1)(-2)\big)/(-1) = -2$；<br/>
            $u_{24} = (a_{24} - l_{21}u_{14})/l_{22} = (1 - 0)/(-1) = -1$。<br/>
            • <strong>第 3 步（$L$ 第 3 列，$U$ 第 3 行）</strong>：<br/>
            $l_{33} = a_{33} - l_{31}u_{13} - l_{32}u_{23} = 7 - 0 - (-2)(-2) = 3$；<br/>
            $l_{43} = a_{43} - l_{41}u_{13} - l_{42}u_{23} = -11 - (1)(-2) - 0 = -9$；<br/>
            $u_{34} = (a_{34} - l_{31}u_{14} - l_{32}u_{24})/l_{33} = \big(7 - 0 - (-2)(-1)\big)/3 = \dfrac{5}{3}$。<br/>
            • <strong>第 4 步（$L$ 第 4 列）</strong>：<br/>
            $l_{44} = a_{44} - l_{41}u_{14} - l_{42}u_{24} - l_{43}u_{34} = -14 - 0 - 0 - (-9)\cdot\dfrac{5}{3} = -14 + 15 = 1$。<br/>
            汇总得到 Crout 分解矩阵：
            $$L = \begin{pmatrix}1 & 0 & 0 & 0 \\ -1 & -1 & 0 & 0 \\ 0 & -2 & 3 & 0 \\ 1 & 0 & -9 & 1\end{pmatrix},\qquad U = \begin{pmatrix}1 & 2 & -2 & 0 \\ 0 & 1 & -2 & -1 \\ 0 & 0 & 1 & 5/3 \\ 0 & 0 & 0 & 1\end{pmatrix}$$</p>
            <p><strong>步骤 2：前代求解 $Ly = b$</strong><br/>
            $$\begin{cases}
            y_1 = 7 \\
            -y_1 - y_2 = -10 \implies y_2 = 10 - 7 = 3 \\
            -2y_2 + 3y_3 = -4 \implies 3y_3 = -4 + 6 = 2 \implies y_3 = \dfrac{2}{3} \\
            y_1 - 9y_3 + y_4 = 2 \implies y_4 = 2 - 7 + 9\cdot\dfrac{2}{3} = 1
            \end{cases} \implies y = \left(7,\; 3,\; \frac{2}{3},\; 1\right)^T$$</p>
            <p><strong>步骤 3：回代求解 $Ux = y$ 并验算</strong><br/>
            $$\begin{cases}
            x_4 = 1 \\
            x_3 + \dfrac{5}{3}x_4 = \dfrac{2}{3} \implies x_3 = \dfrac{2}{3} - \dfrac{5}{3} = -1 \\
            x_2 - 2x_3 - x_4 = 3 \implies x_2 = 3 + 2(-1) + 1 = 2 \\
            x_1 + 2x_2 - 2x_3 = 7 \implies x_1 = 7 - 4 + 2(-1) = 1
            \end{cases} \implies \mathbf{x = (1,\; 2,\; -1,\; 1)^T}$$
            <strong>检验</strong>：$1+4+2=7$；$-1-6-4+1=-10$；$-4-7+7=-4$；$1+4+11-14=2$，全部精确吻合！</p>`,
          rubric: ['正确完成 4×4 Crout 分解得出 L 与 U（6分）', '前代正确求出 y=(7, 3, 2/3, 1)^T（2分）', '回代正确求出 x=(1, 2, -1, 1)^T 并检验（2分）']
        },
        {
          id: 'e2007-s4', type: 'short', label: '10、（10分 · Ch3 经典反例：Jacobi 收敛而 GS 发散）', score: 10, tags: ['Jacobi', 'Gauss-Seidel', '官方答案'],
          question: R`考察用 Jacobi 迭代和 Gauss-Seidel 迭代解 $\begin{cases}x_1+2x_2-2x_3=1\\x_1+x_2+x_3=3\\2x_1+2x_2+x_3=5\end{cases}$ 的收敛性。`,
          hint: R`这是西交大跨年代高频母题（2020 年原题复现！）：$\det(\lambda I-B_J)=\lambda^3$ 而 $\det(\lambda(D-E)-F)=\lambda(\lambda-2)^2$！`,
          solution: R`
            <p><strong>步骤 1：矩阵分裂 $A = D - E - F$</strong><br/>
            写出系数矩阵 $A$ 及其对角部分 $D$、严格下三角负部 $E$、严格上三角负部 $F$：
            $$A = \begin{pmatrix}1 & 2 & -2 \\ 1 & 1 & 1 \\ 2 & 2 & 1\end{pmatrix},\quad D = I = \begin{pmatrix}1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{pmatrix},\quad E = \begin{pmatrix}0 & 0 & 0 \\ -1 & 0 & 0 \\ -2 & -2 & 0\end{pmatrix},\quad F = \begin{pmatrix}0 & -2 & 2 \\ 0 & 0 & -1 \\ 0 & 0 & 0\end{pmatrix}$$</p>
            <p><strong>步骤 2：考察 Jacobi 迭代法收敛性</strong><br/>
            Jacobi 迭代矩阵为 $B_J = D^{-1}(E+F) = \begin{pmatrix}0 & -2 & 2 \\ -1 & 0 & -1 \\ -2 & -2 & 0\end{pmatrix}$。展开其特征多项式：
            $$\det(\lambda I - B_J) = \begin{vmatrix}\lambda & 2 & -2 \\ 1 & \lambda & 1 \\ 2 & 2 & \lambda\end{vmatrix}$$
            按第 1 行展开（或用 Sarrus 法则）：
            $$= \lambda(\lambda^2 - 2) - 2(\lambda - 2) + (-2)(2 - 2\lambda) = \lambda^3 - 2\lambda - 2\lambda + 4 - 4 + 4\lambda = \lambda^3 = 0$$
            解得特征值 $\lambda_1 = \lambda_2 = \lambda_3 = 0$，故谱半径：
            $$\rho(B_J) = 0 \lt 1$$
            因此，<strong>Jacobi 迭代法收敛</strong>（且因 $B_J^3=O$，最多 3 步即得精确解！）。</p>
            <p><strong>步骤 3：考察 Gauss-Seidel 迭代法收敛性</strong><br/>
            Gauss-Seidel 迭代矩阵为 $B_{GS} = (D-E)^{-1}F$，其特征方程等价于 $\det\big[\lambda(D-E) - F\big] = 0$：
            $$D - E = \begin{pmatrix}1 & 0 & 0 \\ 1 & 1 & 0 \\ 2 & 2 & 1\end{pmatrix} \implies \det\big[\lambda(D-E)-F\big] = \begin{vmatrix}\lambda & 2 & -2 \\ \lambda & \lambda & 1 \\ 2\lambda & 2\lambda & \lambda\end{vmatrix}$$
            第 1 列提出公因子 $\lambda$，再令第 2 行减第 1 行、第 3 行减第 1 行的 2 倍：
            $$= \lambda \begin{vmatrix}1 & 2 & -2 \\ 1 & \lambda & 1 \\ 2 & 2\lambda & \lambda\end{vmatrix} = \lambda \begin{vmatrix}1 & 2 & -2 \\ 0 & \lambda-2 & 3 \\ 0 & 2\lambda-4 & \lambda+4\end{vmatrix} = \lambda\big[(\lambda-2)(\lambda+4) - 3(2\lambda-4)\big]$$
            $$= \lambda(\lambda^2 + 2\lambda - 8 - 6\lambda + 12) = \lambda(\lambda^2 - 4\lambda + 4) = \lambda(\lambda-2)^2 = 0$$
            解得特征值 $\lambda_1 = 0,\; \lambda_2 = \lambda_3 = 2$，故谱半径：
            $$\rho(B_{GS}) = 2 > 1$$
            因此，<strong>Gauss-Seidel 迭代法发散</strong>！</p>`,
          rubric: ['正确写出矩阵分裂与 Jacobi 迭代矩阵 B_J（2分）', '展开特征行列式得 λ³=0、ρ(B_J)=0<1，判 Jacobi 收敛（3分）', '写出 GS 特征方程 det[λ(D-E)-F]=0 并展开得 λ(λ-2)²=0（3分）', '求得 ρ(B_GS)=2>1，判 Gauss-Seidel 发散（2分）']
        },
        {
          id: 'e2007-s5', type: 'short', label: '11、（10分 · Ch7 发散判别与松弛改善）', score: 10, tags: ['松弛加速法', '官方答案'],
          question: R`方程 $x^3-x^2-1=0$ 在 $1.5$ 邻近有根 $x^*$，讨论迭代 $x_{k+1}=(x_k-1)^{-1/2}$ 的收敛性并改善之。（$\sqrt{2}=1.414,\sqrt{3}=1.732,\sqrt{5}=2.236$）`,
          hint: R`此题在 2011、2020 年反复重考！算 $\varphi'(1.5)=-\sqrt{2}\approx -1.414$，取 $\lambda=-1.414$！`,
          solution: R`
            <p><strong>步骤 1：确定含根小区间并求迭代函数导数</strong><br/>
            令 $f(x)=x^3-x^2-1$，检验端点值：
            $$f(1.4) = 2.744 - 1.96 - 1 = -0.216 \lt 0,\qquad f(1.5) = 3.375 - 2.25 - 1 = 0.125 > 0$$
            故根 $x^*\in(1.4, 1.5)$（约 $1.4656$），位于区间 $[1.4, 1.6]$ 内。<br/>
            原迭代函数为 $\varphi(x) = (x-1)^{-1/2}$，求导得：
            $$\varphi'(x) = -\frac{1}{2}(x-1)^{-3/2}$$
            在 $x=1.5$ 处：$\varphi'(1.5) = -\dfrac{1}{2}(0.5)^{-3/2} = -\dfrac{1}{2}\cdot 2\sqrt{2} = -\sqrt{2} \approx -1.414$。</p>
            <p><strong>步骤 2：严格证明原迭代不收敛（发散）</strong><br/>
            在含根区间 $[1.4, 1.6]$ 上，$|\varphi'(x)| = \dfrac{1}{2(x-1)^{3/2}}$ 单调递减，其最小值为：
            $$\min_{x\in[1.4,1.6]}|\varphi'(x)| = |\varphi'(1.6)| = \frac{1}{2\times(0.6)^{3/2}} = \frac{1}{2\times 0.6\times\sqrt{0.6}} = \frac{5}{6\sqrt{0.6}} = \frac{5\sqrt{15}}{18} \approx \frac{5\times 3.873}{18} \approx 1.076 > 1$$
            （亦可直接在根 $x^*\in(1.4,1.5)$ 处判定：$|\varphi'(x^*)| > |\varphi'(1.5)| = \sqrt{2} \approx 1.414 > 1$。）<br/>
            由 Lagrange 中值定理，若 $x_k\in[1.4,1.6]$ 且 $x_k\neq x^*$，则存在 $\xi_k$ 介于 $x_k$ 与 $x^*$ 之间，使得：
            $$|x_{k+1} - x^*| = |\varphi(x_k) - \varphi(x^*)| = |\varphi'(\xi_k)|\cdot|x_k - x^*| \ge 1.076|x_k - x^*| > |x_k - x^*|$$
            误差每步被放大，故该迭代格式在 $x^*$ 附近<strong>不收敛（发散）</strong>。</p>
            <p><strong>步骤 3：用松弛法构造加速收敛格式并验证收敛性</strong><br/>
            引入松弛因子 $\lambda$，构造等价迭代函数 $\psi(x) = \dfrac{\varphi(x) - \lambda x}{1 - \lambda}$，其导数为 $\psi'(x) = \dfrac{\varphi'(x) - \lambda}{1 - \lambda}$。<br/>
            为使 $\psi'(x^*)\approx 0$ 达到最快收敛，取 $\lambda = \varphi'(1.5) = -\sqrt{2} \approx -1.414$，则：
            $$\psi(x) = \frac{(x-1)^{-1/2} - (-\sqrt{2})x}{1 - (-\sqrt{2})} = \frac{(x-1)^{-1/2} + \sqrt{2}x}{1 + \sqrt{2}} \approx \mathbf{\frac{(x-1)^{-1/2} + 1.414x}{2.414}}$$
            <strong>验证收敛性</strong>：对 $\psi(x)$ 求导得 $\psi'(x) = \dfrac{-\frac{1}{2}(x-1)^{-3/2} + \sqrt{2}}{1+\sqrt{2}}$。<br/>
            在 $x=1.5$ 处 $\psi'(1.5) = 0$；在含根区间 $[1.4, 1.6]$ 上，$\varphi'(x)$ 由 $-1.976$ 单调增至 $-1.076$，故：
            $$|\psi'(x)| \le \max\left\{\left|\frac{-1.976+1.414}{2.414}\right|,\; \left|\frac{-1.076+1.414}{2.414}\right|\right\} = \max\{0.233,\; 0.140\} = 0.233 \lt 1$$
            （且在真根 $x^*\approx 1.4656$ 处 $|\psi'(x^*)|\approx 0.066 \ll 1$。）因此新格式 $x_{k+1} = \dfrac{(x_k-1)^{-1/2}+1.414x_k}{2.414}$ 从 $x_0=1.5$ 出发<strong>必快速收敛</strong>！</p>`,
          rubric: ['定位根区间 (1.4, 1.5) 并求出 φ\'(x) = -(1/2)(x-1)^(-3/2)（2分）', '证明在含根邻域 |φ\'(x)|>1 并由中值定理得出原迭代发散（3分）', '取 λ=φ\'(1.5)=-√2≈-1.414 构造松弛迭代格式 ψ(x)（3分）', '验证 |ψ\'(x)|<1 证明改进格式收敛（2分）']
        },
        {
          id: 'e2007-s6', type: 'short', label: '12、（14分 · Ch6 带权 x² 的 1 点与 2 点 Gauss 公式）', score: 14, tags: ['Gauss型求积', '官方答案'],
          question: R`求 $\displaystyle\int_{-1}^1 x^2 f(x)dx \approx \sum_{i=0}^n A_i f(x_i)\;(n=0,1)$ 的最高代数精度节点、权重及误差公式。`,
          hint: R`正交多项式 $\varphi_0=1,\; \varphi_1=x,\; \varphi_2=x^2-\frac{3}{5}$！此题在 2013、2019 年反复重考！`,
          solution: R`
            <p><strong>步骤 1：计算带权 $\rho(x)=x^2$ 在 $[-1,1]$ 上的各阶矩与正交多项式</strong><br/>
            权函数 $\rho(x)=x^2 \ge 0$ 为偶函数，记 $M_k = \int_{-1}^1 x^k \cdot x^2 dx = \int_{-1}^1 x^{k+2} dx$：<br/>
            • 奇数阶矩：$M_1 = M_3 = M_5 = 0$；<br/>
            • 偶数阶矩：$M_0 = \dfrac{2}{3}$，$\;M_2 = \dfrac{2}{5}$，$\;M_4 = \dfrac{2}{7}$，$\;M_6 = \dfrac{2}{9}$。<br/>
            构造首一正交多项式族 $\{\varphi_k(x)\}$：<br/>
            • $\varphi_0(x) = 1$；<br/>
            • 设 $\varphi_1(x) = x - \alpha_1$，由 $(\varphi_1, \varphi_0) = M_1 - \alpha_1 M_0 = 0 \implies \alpha_1 = 0$，故 $\varphi_1(x) = x$；<br/>
            • 设 $\varphi_2(x) = x^2 + ax + b$，由 $(\varphi_2, \varphi_1) = M_3 + a M_2 + b M_1 = 0 \implies a = 0$；由 $(\varphi_2, \varphi_0) = M_2 + b M_0 = \frac{2}{5} + \frac{2}{3}b = 0 \implies b = -\dfrac{3}{5}$，故：
            $$\varphi_2(x) = x^2 - \frac{3}{5}$$</p>
            <p><strong>步骤 2：$n=0$（1 点 Gauss 求积公式与误差）</strong><br/>
            ① 节点为 $\varphi_1(x)=x$ 的零点：$\mathbf{x_0 = 0}$。<br/>
            ② 权重由 $f(x)=1$ 精确成立得：$A_0 = M_0 = \int_{-1}^1 x^2 dx = \mathbf{\dfrac{2}{3}}$。<br/>
            故 1 点 Gauss 公式为：
            $$\int_{-1}^1 x^2 f(x)dx \approx \mathbf{\frac{2}{3}f(0)}$$
            ③ 代数精度与误差：对 $f=1, x$ 均精确成立（$x$: 左 $=0$, 右 $=0$）；对 $f=x^2$，左 $=M_2=\frac{2}{5}$，右 $=0 \neq$ 左，故代数精度为 <strong>$1$</strong> 阶。<br/>
            由 Gauss 余项定理，存在 $\xi\in(-1,1)$ 使：
            $$E_0(f) = \frac{f''(\xi)}{2!}\int_{-1}^1 x^2 \varphi_1^2(x)dx = \frac{f''(\xi)}{2}\int_{-1}^1 x^4 dx = \frac{f''(\xi)}{2}\cdot\frac{2}{5} = \mathbf{\frac{1}{5}f''(\xi)}$$</p>
            <p><strong>步骤 3：$n=1$（2 点 Gauss 求积公式与误差）</strong><br/>
            ① 节点为 $\varphi_2(x)=x^2-\frac{3}{5}$ 的两个零点：$\mathbf{x_0 = -\sqrt{\dfrac{3}{5}},\quad x_1 = \sqrt{\dfrac{3}{5}}}$。<br/>
            ② 权重由 $f(x)=1, x$ 精确成立得：
            $$\begin{cases}A_0 + A_1 = M_0 = \dfrac{2}{3} \\[6pt] A_0\left(-\sqrt{\dfrac{3}{5}}\right) + A_1\left(\sqrt{\dfrac{3}{5}}\right) = M_1 = 0\end{cases} \implies \mathbf{A_0 = A_1 = \frac{1}{3}}$$
            故 2 点 Gauss 公式为：
            $$\int_{-1}^1 x^2 f(x)dx \approx \mathbf{\frac{1}{3}\left[f\!\left(-\sqrt{\frac{3}{5}}\right) + f\!\left(\sqrt{\frac{3}{5}}\right)\right]}$$
            ③ 代数精度与误差：验算 $f=x^2$：左 $=\frac{2}{5}$，右 $=\frac{1}{3}(\frac{3}{5}+\frac{3}{5})=\frac{2}{5}$（精确）；$f=x^3$：左 $=0$，右 $=0$（精确）；$f=x^4$：左 $=M_4=\frac{2}{7}$，右 $=\frac{1}{3}(\frac{9}{25}+\frac{9}{25})=\frac{6}{25}\neq\frac{2}{7}$，故最高代数精度为 <strong>$3$</strong> 阶。<br/>
            由 Gauss 余项定理，存在 $\xi\in(-1,1)$ 使：
            $$E_1(f) = \frac{f^{(4)}(\xi)}{4!}\int_{-1}^1 x^2\left(x^2-\frac{3}{5}\right)^2 dx = \frac{f^{(4)}(\xi)}{24}\left(M_4 - \frac{6}{5}M_2 + \frac{9}{25}M_0\right)$$
            计算括号内积分：
            $$\frac{2}{7} - \frac{6}{5}\cdot\frac{2}{5} + \frac{9}{25}\cdot\frac{2}{3} = \frac{2}{7} - \frac{12}{25} + \frac{6}{25} = \frac{2}{7} - \frac{6}{25} = \frac{50-42}{175} = \frac{8}{175}$$
            因此：
            $$E_1(f) = \frac{8}{24\times 175}f^{(4)}(\xi) = \mathbf{\frac{1}{525}f^{(4)}(\xi)},\qquad \xi\in(-1,1)$$</p>`,
          rubric: ['正确构造正交多项式 φ0=1, φ1=x, φ2=x²-3/5（4分）', 'n=0：正确得出公式 (2/3)f(0)、代数精度 1 与误差 (1/5)f\'\'(ξ)（4分）', 'n=1：正确得出节点 ±√(3/5)、权重 1/3 与代数精度 3（3分）', 'n=1：完整计算积分并推出误差 (1/525)f^(4)(ξ)（3分）']
        },
        {
          id: 'e2007-s7', type: 'short', label: '13、（14分 · Ch9 Milne 公式推导与 AM4 四步预估校正）', score: 14, tags: ['Milne公式', '预估校正', '官方答案'],
          question: R`对 Milne 公式 $y_{i+1}=\alpha y_{i-3}+h(\beta_0f_i+\beta_1f_{i-1}+\beta_2f_{i-2})$：(1) 定系数与局部截断误差；(2) 与 4 阶 AM（误差 $-\frac{19}{720}h^5y^{(5)}$）合成四步“预估-修正-校正-改进”公式。`,
          hint: R`Milne 系数 $\alpha=1,\; \beta_0=\beta_2=\frac{8}{3},\; \beta_1=-\frac{4}{3}$，误差 $\frac{14}{45}h^5y^{(5)} = \frac{224}{720}h^5y^{(5)}$；与 $-\frac{19}{720}$ 相差 $\frac{243}{720}$！`,
          solution: R`
            <p><strong>(1) 确定 Milne 公式最高精度系数与局部截断误差</strong><br/>
            定义差分算子 $L[y(t_i);h] = y(t_{i+1}) - \alpha y(t_{i-3}) - h\big(\beta_0 y'(t_i) + \beta_1 y'(t_{i-1}) + \beta_2 y'(t_{i-2})\big)$。<br/>
            取 $t_i=0$，则 $t_{i+1}=h,\; t_{i-1}=-h,\; t_{i-2}=-2h,\; t_{i-3}=-3h$。依次代入 $y(t)=1, t, t^2, t^3$ 令 $L=0$：<br/>
            • $y=1$（$y'=0$）：$1 - \alpha = 0 \implies \mathbf{\alpha = 1}$；<br/>
            • $y=t$（$y'=1$）：$h - (-3h) - h(\beta_0+\beta_1+\beta_2) = 0 \implies \beta_0 + \beta_1 + \beta_2 = 4$；<br/>
            • $y=t^2$（$y'=2t$）：$h^2 - 9h^2 - h\big(0 + \beta_1(-2h) + \beta_2(-4h)\big) = 0 \implies \beta_1 + 2\beta_2 = 4$；<br/>
            • $y=t^3$（$y'=3t^2$）：$h^3 - (-27h^3) - h\big(0 + \beta_1(3h^2) + \beta_2(12h^2)\big) = 0 \implies \beta_1 + 4\beta_2 = \dfrac{28}{3}$。<br/>
            联立后两式相减：$2\beta_2 = \frac{28}{3} - 4 = \frac{16}{3} \implies \mathbf{\beta_2 = \dfrac{8}{3}}$；<br/>
            代回得 $\mathbf{\beta_1 = 4 - \frac{16}{3} = -\dfrac{4}{3}}$；再代回第一式得 $\mathbf{\beta_0 = 4 - \frac{8}{3} + \frac{4}{3} = \dfrac{8}{3}}$。<br/>
            故 Milne 公式为：
            $$y_{i+1} = y_{i-3} + \frac{4h}{3}\big(2f_{i-2} - f_{i-1} + 2f_i\big)$$
            <strong>检验 $y=t^4$ 与 $y=t^5$ 求局部截断误差</strong>：<br/>
            • 代入 $y=t^4$（$y'=4t^3$）：
            $$L[t^4;h] = h^4 - 81h^4 - h\left[0 + \left(-\frac{4}{3}\right)\cdot 4(-h)^3 + \frac{8}{3}\cdot 4(-2h)^3\right] = -80h^4 - \left(\frac{16}{3} - \frac{256}{3}\right)h^4 = -80h^4 + 80h^4 = 0$$
            （由于积分节点对称，4 次多项式精确成立，白赚 1 阶精度！）<br/>
            • 代入 $y=t^5$（$y'=5t^4,\; y^{(5)}=5!=120$）：
            $$L[t^5;h] = h^5 - (-243h^5) - h\left[0 + \left(-\frac{4}{3}\right)\cdot 5h^4 + \frac{8}{3}\cdot 5(16h^4)\right] = 244h^5 - \frac{620}{3}h^5 = \frac{112}{3}h^5$$
            故 Milne 公式为 <strong>4 阶</strong>显式方法，其局部截断误差为：
            $$E_p = \frac{L[t^5;h]}{5!}y^{(5)}(\xi) = \frac{112}{3\times 120}h^5 y^{(5)}(\xi) = \mathbf{\frac{14}{45}h^5 y^{(5)}(\xi)},\qquad \xi\in(t_{i-3},t_{i+1})$$</p>
            <p><strong>(2) 推导修正、改进权重并合成四步“预估-修正-校正-改进”公式</strong><br/>
            已知 4 阶隐式 Adams-Moulton（AM4）公式为 $c_{i+1} = y_i + \frac{h}{24}(f_{i-2}-5f_{i-1}+19f_i+9f_{i+1})$，误差主项为：
            $$y(t_{i+1}) - p_{i+1} \approx \frac{14}{45}h^5 y^{(5)}(t_i) = \frac{224}{720}h^5 y^{(5)}(t_i)$$
            $$y(t_{i+1}) - c_{i+1} \approx -\frac{19}{720}h^5 y^{(5)}(t_i)$$
            两式相减消去 $y(t_{i+1})$：
            $$c_{i+1} - p_{i+1} \approx \left(\frac{224}{720} - \left(-\frac{19}{720}\right)\right)h^5 y^{(5)}(t_i) = \frac{243}{720}h^5 y^{(5)}(t_i)$$
            由此解出预估误差与校正误差的近似表达式：
            $$y(t_{i+1}) - p_{i+1} \approx \frac{224}{243}(c_{i+1}-p_{i+1}) \approx \frac{224}{243}(c_i - p_i)$$
            $$y(t_{i+1}) - c_{i+1} \approx -\frac{19}{243}(c_{i+1} - p_{i+1})$$
            故合成的四步<strong>预估-修正-校正-改进（PMCI）</strong>公式为：
            $$\begin{cases}
            p_{i+1} = y_{i-3} + \dfrac{4h}{3}\big(2f_{i-2} - f_{i-1} + 2f_i\big) & \text{（预估 P）} \\[6pt]
            m_{i+1} = p_{i+1} + \dfrac{224}{243}(c_i - p_i) & \text{（修正 M）} \\[6pt]
            c_{i+1} = y_i + \dfrac{h}{24}\big[f_{i-2} - 5f_{i-1} + 19f_i + 9f(t_{i+1}, m_{i+1})\big] & \text{（校正 C）} \\[6pt]
            y_{i+1} = c_{i+1} - \dfrac{19}{243}(c_{i+1} - p_{i+1}) & \text{（改进 I）}
            \end{cases}$$</p>`,
          rubric: ['(1) 列出待定系数方程组并解出 α=1, β0=β2=8/3, β1=-4/3（4分）', '(1) 检验 t⁴ 精确、代入 t⁵ 推出局部截断误差 (14/45)h⁵y^(5)(ξ)（4分）', '(2) 正确推导出修正权重 224/243 与改进权重 -19/243（3分）', '(2) 完整写出四步预估-修正-校正-改进公式（3分）']
        }
      ]
    },

    // ==================== 2008年12月27日（含官方答案） ====================
    {
      id: 'exam-2008',
      year: 2008,
      sortKey: 2008.12,
      yearBadge: '2008 ★官答',
      era: '2000-2009',
      title: '2008年12月27日《计算方法 B》真题（含官方答案）',
      subtitle: '来源：《2001–2019真题.pdf》P37–P45 · 满分 100 分 · 含官方答案',
      examDate: '2008年12月27日',
      hasOfficialAns: true,
      hasLegacyTopic: true,
      part1Title: '第 1–5 题：填空题（共 20 分）',
      part2Title: '第 6–13 题：计算与推导题（共 80 分）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2008-f1', type: 'fill', label: '第 1 题（4分）', score: 4, tags: ['Ch1 二进制浮点'],
          question: R`在二进制浮点数系 $F(2,8,-7,8)$ 中共有 ______ 个数（含 0）；$fl(3.625)=\underline{\qquad}$，$fl(59.6)=\underline{\qquad}$，$fl(3.625)+fl(59.6)=\underline{\qquad}$。`,
          answerDisplay: '$4097$，$0.11101000\\times 2^2$，$0.11101110\\times 2^6$，$0.11111101\\times 2^6$',
          accept: ['4097'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          二进制浮点数系 $F(\beta, t, L, U) = F(2, 8, -7, 8)$，阶码 $e\in\{-7,-6,\dots,8\}$ 共 $8-(-7)+1=16$ 个，尾数共 $8$ 位且规格化首位必为 $1$。<br/>
          ① <strong>浮点数总数</strong>：
          $$N = 2(\beta-1)\beta^{t-1}(U-L+1) + 1 = 2\times 1\times 2^7\times 16 + 1 = 4096 + 1 = \mathbf{4097}$$
          ② <strong>$fl(3.625)$</strong>：整数部分 $3 = (11)_2$；小数部分 $0.625 = \frac{5}{8} = \frac{1}{2}+\frac{1}{8} = (0.101)_2$。故 $3.625 = (11.101)_2 = \mathbf{0.11101000\times 2^2}$（精确表示）。<br/>
          ③ <strong>$fl(59.6)$</strong>：整数部分除 2 取余：$59 = 32+16+8+2+1 = (111011)_2$；小数部分乘 2 取整：$0.6\times 2=1.2\,(1)$，$0.2\times 2=0.4\,(0)$，$0.4\times 2=0.8\,(0)$，$0.8\times 2=1.6\,(1)$，循环得 $0.6 = (0.10011001\dots)_2$。合并规格化：
          $$59.6 = (111011.10011001\dots)_2 = 0.11101110\,0110\dots\times 2^6$$
          第 9 位为 $0$，舍去后得 $fl(59.6) = \mathbf{0.11101110\times 2^6}$。<br/>
          ④ <strong>对阶浮点加法 $fl(3.625)+fl(59.6)$</strong>：小阶 $2^2$ 向大阶 $2^6$ 对齐（尾数右移 $6-2=4$ 位）：
          $$0.11101000\times 2^2 = 0.00001110\,1000\times 2^6$$
          尾数相加：$0.11101110 + 0.00001110\,1 = 0.11111100\,1$（第 9 位为 $1$，二进制舍入进 1），故得：
          $$fl\big(fl(3.625)+fl(59.6)\big) = \mathbf{0.11111101\times 2^6}$$`
        },
        {
          id: 'e2008-f2', type: 'fill', label: '第 2 题（4分）', score: 4, tags: ['Ch2 条件数'],
          question: R`$A=\begin{pmatrix}1&2\\-3&4\end{pmatrix}$，则 $\|A\|_\infty=\underline{\quad}$，$\mathrm{Cond}_\infty(A)=\underline{\quad}$。`,
          answerDisplay: '$7$，$4.2$',
          accept: ['7,4.2', '7,21/5'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          ① <strong>$\|A\|_\infty$</strong>：各行绝对值和为 $|1|+|2|=3$， $|-3|+|4|=7$，故 $\|A\|_\infty = \max\{3,7\} = \mathbf{7}$。<br/>
          ② <strong>$\mathrm{Cond}_\infty(A)$</strong>：$\det(A) = 1\times 4 - 2\times(-3) = 10$，逆矩阵为
          $$A^{-1} = \frac{1}{10}\begin{pmatrix}4 & -2 \\ 3 & 1\end{pmatrix} = \begin{pmatrix}0.4 & -0.2 \\ 0.3 & 0.1\end{pmatrix}$$
          各行绝对值和为 $0.4+0.2=0.6$，$0.3+0.1=0.4$，故 $\|A^{-1}\|_\infty = 0.6$，从而：
          $$\mathrm{Cond}_\infty(A) = \|A\|_\infty \|A^{-1}\|_\infty = 7 \times 0.6 = \mathbf{4.2}$$`
        },
        {
          id: 'e2008-f3', type: 'fill', label: '第 3 题（4分）', score: 4, tags: ['Ch4 Lagrange恒等式'],
          question: R`互异节点 $x_0,\dots,x_n\;(n>0)$ 的 Lagrange 基函数 $l_i(x)$ 满足 $\displaystyle\sum_{i=0}^n l_i(x)=\underline{\quad}$，$\displaystyle\sum_{i=0}^n (x_i-x)^n l_i(x)=\underline{\quad}$。`,
          answerDisplay: '$1$，$0$',
          accept: ['1,0'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          由插值唯一性，对任意次数 $\le n$ 的多项式 $P(t)$，其以 $x_0,\dots,x_n$ 为节点的 $n$ 次 Lagrange 插值恒等于自身，即 $\sum_{i=0}^n P(x_i)l_i(t) \equiv P(t)$。<br/>
          ① 取 $P(t)\equiv 1$，得 $\sum_{i=0}^n l_i(x) \equiv \mathbf{1}$。<br/>
          ② 固定 $x$，将 $g(t)=(t-x)^n$ 看作关于变量 $t$ 的 $n$ 次多项式，则 $\sum_{i=0}^n (x_i-x)^n l_i(t) \equiv (t-x)^n$；令 $t=x$，因 $n>0$ 得：
          $$\sum_{i=0}^n (x_i-x)^n l_i(x) = (x-x)^n = \mathbf{0}$$`
        },
        {
          id: 'e2008-f4', type: 'fill', label: '第 4 题（4分）', score: 4, tags: ['Ch4 差商秒杀'],
          question: R`$f(x)=x^4$，以 $-1,0,1,4$ 为节点的 3 次插值多项式 $L_3(x)=\underline{\qquad}$，差商 $f[-1,0,1,4]=\underline{\quad}$。`,
          answerDisplay: '$4x^3+x^2-4x$，$4$',
          accept: ['4x^3+x^2-4x,4'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          ① <strong>求 $L_3(x)$</strong>：由插值余项公式，对 $f(x)=x^4$ 有 $f^{(4)}(\xi)\equiv 24 = 4!$，故：
          $$f(x) - L_3(x) = \frac{f^{(4)}(\xi)}{4!}\omega_4(x) = (x+1)x(x-1)(x-4) = (x^3-x)(x-4) = x^4 - 4x^3 - x^2 + 4x$$
          移项即得：
          $$L_3(x) = x^4 - (x^4 - 4x^3 - x^2 + 4x) = \mathbf{4x^3 + x^2 - 4x}$$
          （验算：$L_3(-1)=1,\; L_3(0)=0,\; L_3(1)=1,\; L_3(4)=256$，全等于 $x^4$！）<br/>
          ② <strong>求 $f[-1,0,1,4]$</strong>：$L_3(x)$ 的最高次项 $x^3$ 系数即为 3 阶差商 $f[-1,0,1,4]$，故直接读出为 <strong>$4$</strong>。`
        },
        {
          id: 'e2008-f5', type: 'fill', label: '第 5 题（4分）', score: 4, tags: ['Ch7 牛顿法'],
          question: R`用牛顿法解 $x^2-5=0$ 算 $\sqrt{5}$，初值 $x_0=5$，则 $x_1=\underline{\quad}$，该迭代是否收敛？______。`,
          answerDisplay: '$3$，是',
          accept: ['3,是'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          ① <strong>求 $x_1$</strong>：令 $f(x)=x^2-5$，则 $f'(x)=2x$，牛顿迭代格式为：
          $$x_{k+1} = x_k - \frac{x_k^2-5}{2x_k} = \frac{1}{2}\left(x_k + \frac{5}{x_k}\right)$$
          代入 $x_0=5$ 得：$x_1 = \dfrac{1}{2}\left(5 + \dfrac{5}{5}\right) = \mathbf{3}$。<br/>
          ② <strong>是否收敛</strong>：在含根区间 $[\sqrt{5}, 5]$ 上，$f(\sqrt{5})=0,\; f(5)=20>0$，且 $f'(x)=2x>0,\; f''(x)=2>0$ 保持定号，又 $f(x_0)f''(x_0)=20\times 2 > 0$，满足牛顿法全局收敛定理（Fourier 条件），序列从右单调递减收敛于 $\sqrt{5}$，故填<strong>是</strong>。`
        }
      ],
      shortQuestions: [
        {
          id: 'e2008-s1', type: 'short', label: '6、（8分 · Ch6 复化梯形求 π 定步数 n）', score: 8, tags: ['复化梯形', '官方答案'],
          question: R`用复化梯形 $T_n$ 计算 $I=\displaystyle\int_0^1 \frac{4}{1+x^2}dx$，要求误差不超过 $\dfrac{1}{6}\times 10^{-2}$，$n$ 至少为多少？`,
          hint: R`算 $f''(x)=\frac{8(3x^2-1)}{(1+x^2)^3}$，在 $[0,1]$ 上 $|f''(x)|\le |f''(0)|=8$！`,
          solution: R`
            <p><strong>步骤 1：求 $f''(x)$ 并在 $[0,1]$ 上严格定界</strong><br/>
            设 $f(x) = \dfrac{4}{1+x^2}$，逐阶求导：
            $$f'(x) = \frac{-8x}{(1+x^2)^2}$$
            $$f''(x) = \frac{-8(1+x^2)^2 - (-8x)\cdot 2(1+x^2)(2x)}{(1+x^2)^4} = \frac{-8(1+x^2) + 32x^2}{(1+x^2)^3} = \frac{8(3x^2-1)}{(1+x^2)^3}$$
            再求三阶导数以判断单调性：
            $$f'''(x) = \frac{48x(1+x^2)^3 - 8(3x^2-1)\cdot 3(1+x^2)^2(2x)}{(1+x^2)^6} = \frac{48x(1+x^2) - 48x(3x^2-1)}{(1+x^2)^4} = \frac{96x(1-x^2)}{(1+x^2)^4}$$
            在 $(0,1)$ 内恒有 $f'''(x) > 0$，故 $f''(x)$ 在 $[0,1]$ 上严格单调递增！<br/>
            比较两端点函数值：$f''(0) = -8$，$f''(1) = \dfrac{8(2)}{8} = 2$，因此：
            $$M_2 = \max_{x\in[0,1]} |f''(x)| = \max\{|-8|,\; |2|\} = 8$$</p>
            <p><strong>步骤 2：代入复化梯形误差公式求解最小等分数 $n$</strong><br/>
            复化梯形公式（区间 $[a,b]=[0,1]$，步长 $h=\frac{1}{n}$）的余项为：
            $$E_n = -\frac{(b-a)h^2}{12}f''(\xi) = -\frac{1}{12n^2}f''(\xi),\qquad \xi\in(0,1)$$
            令误差上界不超过允许误差：
            $$|E_n| \le \frac{1}{12n^2}M_2 = \frac{8}{12n^2} = \frac{2}{3n^2} \le \frac{1}{6}\times 10^{-2}$$
            解不等式：
            $$n^2 \ge \frac{2}{3}\times 6 \times 10^2 = 400 \implies \mathbf{n \ge 20}$$
            故 $n$ 至少应取 <strong>$20$</strong>。</p>`,
          rubric: ['正确求得一阶、二阶导数 f\'\'(x)=8(3x²-1)/(1+x²)³（3分）', '严格论证 max|f\'\'(x)|=8（2分）', '写出复化梯形误差公式并正确解出 n≥20（3分）']
        },
        {
          id: 'e2008-s2', type: 'short', label: '7、（8分 · 旧大纲拓展 · 最速下降法）', score: 8, tags: ['旧大纲拓展', '官方答案'],
          question: R`<em>【旧大纲拓展】</em>用最速下降法求 $f(x,y)=x^2+2y^2$ 极小点，初值 $x^{(0)}=(1,1)^T$，精确一维搜索求 $x^{(1)}$。`,
          hint: R`$\nabla f(1,1)=(2,4)^T$，沿 $p_0=(1,2)^T$ 负方向搜索。`,
          solution: R`
            <p><strong>步骤 1：计算初始点处的梯度与最速下降方向</strong><br/>
            函数 $f(x,y)=x^2+2y^2$ 的梯度向量为：
            $$\nabla f(x,y) = \begin{pmatrix}\partial f/\partial x \\ \partial f/\partial y\end{pmatrix} = \begin{pmatrix}2x \\ 4y\end{pmatrix}$$
            在初值 $x^{(0)}=(1,1)^T$ 处，$\nabla f(x^{(0)}) = (2, 4)^T \neq 0$。取负梯度方向（为简化计算可取其同向向量 $d^{(0)}=(-1,-2)^T$，或直接取 $d^{(0)}=-\nabla f(x^{(0)})=(-2,-4)^T$，结果完全一致）：<br/>
            这里取 $d^{(0)} = (-1, -2)^T$，则射线为 $x(t) = x^{(0)} + t d^{(0)} = (1-t,\; 1-2t)^T\;(t>0)$。</p>
            <p><strong>步骤 2：精确一维搜索求最优步长 $t^*$</strong><br/>
            构造一元目标函数 $\phi(t) = f(1-t,\; 1-2t)$：
            $$\phi(t) = (1-t)^2 + 2(1-2t)^2 = (1-2t+t^2) + 2(1-4t+4t^2) = 9t^2 - 10t + 3$$
            令 $\phi'(t) = 18t - 10 = 0$，解得 $t^* = \dfrac{5}{9}$（且 $\phi''(t)=18>0$，确为极小点）。<br/>
            <em>（若直接沿 $d^{(0)}=(-2,-4)^T$ 搜索，则 $t^*=\frac{5}{18}$，同样得 $t^* d^{(0)} = (-\frac{5}{9}, -\frac{10}{9})^T$。）</em></p>
            <p><strong>步骤 3：计算新迭代点 $x^{(1)}$ 并检验正交性</strong><br/>
            $$x^{(1)} = x^{(0)} + t^* d^{(0)} = \begin{pmatrix}1 \\ 1\end{pmatrix} + \frac{5}{9}\begin{pmatrix}-1 \\ -2\end{pmatrix} = \mathbf{\begin{pmatrix}4/9 \\ -1/9\end{pmatrix}}$$
            （验算精确线搜索正交条件：$\nabla f(x^{(1)}) = (\frac{8}{9}, -\frac{4}{9})^T$，与 $d^{(0)}=(-1,-2)^T$ 内积为 $-\frac{8}{9}+\frac{8}{9}=0$，完全正确！）</p>`,
          rubric: ['正确求梯度 ∇f(1,1)=(2,4)^T 并确定负梯度搜索方向（3分）', '展开一元函数并精确求得最优步长 t*（3分）', '算出 x^(1)=(4/9, -1/9)^T（2分）']
        },
        {
          id: 'e2008-s3', type: 'short', label: '8、（10分 · Ch4 缺值二次 Hermite 插值）', score: 10, tags: ['Hermite插值', '官方答案'],
          question: R`求不超过 2 次多项式 $H(x)$ 满足 $y(1)=-1,\; y'(2)=1,\; y(4)=5$。`,
          hint: R`设 $H(x)=-1+2(x-1)+\alpha(x-1)(x-4)$，代入 $H'(2)=1$ 秒出 $\alpha=1$！`,
          solution: R`
            <p><strong>步骤 1：按 Newton 基构造含待定系数的二次多项式</strong><br/>
            先由已知的两个函数值条件 $H(1)=-1$ 与 $H(4)=5$ 构造一次插值多项式 $L_1(x)$：<br/>
            1 阶差商 $f[1,4] = \dfrac{5 - (-1)}{4 - 1} = 2$，故 $L_1(x) = -1 + 2(x-1)$。<br/>
            由于 $H(x)$ 不超过 2 次且在 $x=1, 4$ 处与 $L_1(x)$ 同值，必可设为：
            $$H(x) = -1 + 2(x-1) + \alpha(x-1)(x-4)$$
            其中 $\alpha$ 为待定常数。</p>
            <p><strong>步骤 2：利用导数条件 $H'(2)=1$ 确定 $\alpha$</strong><br/>
            对 $H(x)$ 求导：
            $$H'(x) = 2 + \alpha\big[(x-4) + (x-1)\big] = 2 + \alpha(2x - 5)$$
            代入 $x=2$ 及条件 $H'(2)=1$：
            $$H'(2) = 2 + \alpha(4 - 5) = 2 - \alpha = 1 \implies \mathbf{\alpha = 1}$$</p>
            <p><strong>步骤 3：展开化简并逐条验算</strong><br/>
            将 $\alpha=1$ 代回 $H(x)$：
            $$H(x) = -1 + 2(x-1) + (x-1)(x-4) = (2x-3) + (x^2 - 5x + 4) = \mathbf{x^2 - 3x + 1}$$
            <strong>验算</strong>：$H(1)=1-3+1=-1$；$H(4)=16-12+1=5$；$H'(x)=2x-3 \implies H'(2)=4-3=1$，三个条件全部满足！</p>`,
          rubric: ['正确构造过 (1,-1),(4,5) 的含参二次多项式（4分）', '求导并代入 H\'(2)=1 解出 α=1（3分）', '展开化简得 H(x)=x²-3x+1 并验算（3分）']
        },
        {
          id: 'e2008-s4', type: 'short', label: '9、（10分 · Ch5 非线性分式线性化最小二乘）', score: 10, tags: ['最小二乘', '官方答案'],
          question: R`给定数据 $(-1,0.6667),\;(-0.5,0.5000),\;(0,0.4000),\;(0.5,0.3333),\;(1,0.2857)$，求形如 $\dfrac{1}{c_0+c_1x}$ 的最小二乘近似函数。`,
          hint: R`取倒数 $p_i=1/y_i$！你会惊讶地发现 $p_i=1.5, 2.0, 2.5, 3.0, 3.5$ 完美共线！`,
          solution: R`
            <p><strong>步骤 1：变量代换（倒数线性化）与数据转化表</strong><br/>
            对模型 $y = \dfrac{1}{c_0+c_1 x}$ 两端取倒数，令 $p = \dfrac{1}{y}$，化为关于 $c_0, c_1$ 的线性拟合模型：
            $$p(x) = c_0 + c_1 x$$
            计算转化后的数据 $p_i = 1/y_i$ 及法方程所需各项（$m=5$）：</p>
            <table class="data-table">
              <thead><tr><th>$i$</th><th>$x_i$</th><th>$y_i$</th><th>$p_i = 1/y_i$</th><th>$x_i^2$</th><th>$x_i p_i$</th></tr></thead>
              <tbody>
                <tr><td>$1$</td><td>$-1.0$</td><td>$0.6667$</td><td>$1.500$</td><td>$1.00$</td><td>$-1.50$</td></tr>
                <tr><td>$2$</td><td>$-0.5$</td><td>$0.5000$</td><td>$2.000$</td><td>$0.25$</td><td>$-1.00$</td></tr>
                <tr><td>$3$</td><td>$0.0$</td><td>$0.4000$</td><td>$2.500$</td><td>$0.00$</td><td>$0.00$</td></tr>
                <tr><td>$4$</td><td>$0.5$</td><td>$0.3333$</td><td>$3.000$</td><td>$0.25$</td><td>$1.50$</td></tr>
                <tr><td>$5$</td><td>$1.0$</td><td>$0.2857$</td><td>$3.500$</td><td>$1.00$</td><td>$3.50$</td></tr>
                <tr><td><strong>合计 $\sum$</strong></td><td><strong>$0$</strong></td><td>—</td><td><strong>$12.500$</strong></td><td><strong>$2.50$</strong></td><td><strong>$2.50$</strong></td></tr>
              </tbody>
            </table>
            <p><em>注</em>：$1/0.6667\approx 1.500$，$1/0.3333\approx 3.000$，$1/0.2857\approx 3.500$（原数据为 $\frac{2}{3}, \frac{1}{2}, \frac{2}{5}, \frac{1}{3}, \frac{2}{7}$ 的四位小数近似）。</p>
            <p><strong>步骤 2：建立法方程并求解 $c_0, c_1$</strong><br/>
            最小二乘法方程为：
            $$\begin{pmatrix}m & \sum x_i \\ \sum x_i & \sum x_i^2\end{pmatrix}\begin{pmatrix}c_0 \\ c_1\end{pmatrix} = \begin{pmatrix}\sum p_i \\ \sum x_i p_i\end{pmatrix} \implies \begin{pmatrix}5 & 0 \\ 0 & 2.5\end{pmatrix}\begin{pmatrix}c_0 \\ c_1\end{pmatrix} = \begin{pmatrix}12.5 \\ 2.5\end{pmatrix}$$
            解得：
            $$c_0 = \frac{12.5}{5} = \mathbf{2.5},\qquad c_1 = \frac{2.5}{2.5} = \mathbf{1.0}$$</p>
            <p><strong>步骤 3：还原为原分式近似函数</strong><br/>
            所求最小二乘近似函数为：
            $$\mathbf{y(x) \approx \frac{1}{2.5 + x}}$$</p>`,
          rubric: ['正确做倒数线性化变换 p=1/y=c0+c1x（3分）', '列出转化数据表并算出 ∑x²=2.5, ∑p=12.5, ∑xp=2.5（3分）', '建立法方程解得 c0=2.5, c1=1 并还原为 1/(2.5+x)（4分）']
        },
        {
          id: 'e2008-s5', type: 'short', label: '10、（10分 · Ch2 4×4 LDU 分解）', score: 10, tags: ['LDU分解', '官方答案'],
          question: R`将 $\begin{cases}x_1+2x_2+3x_3+4x_4=30\\2x_1+3x_2+4x_3+5x_4=40\\3x_1+4x_2+4x_3+5x_4=43\\4x_1+5x_2+5x_3+7x_4=57\end{cases}$ 的系数矩阵分解为 $LDU$ 形式并求解。`,
          hint: R`所有元素都是漂亮的小整数，解为 $(1,2,3,4)^T$！`,
          solution: R`
            <p><strong>步骤 1：对系数矩阵做 Doolittle 分解 $A = L\tilde{U}$（Gauss 消元记录乘子）</strong><br/>
            初始矩阵 $A = \begin{pmatrix}1&2&3&4\\2&3&4&5\\3&4&4&5\\4&5&5&7\end{pmatrix}$：<br/>
            • <strong>第 1 步消元</strong>：乘子 $l_{21}=2,\; l_{31}=3,\; l_{41}=4$，执行 $r_i - l_{i1}r_1 \to r_i\;(i=2,3,4)$：
            $$\begin{pmatrix}1 & 2 & 3 & 4 \\ 0 & -1 & -2 & -3 \\ 0 & -2 & -5 & -7 \\ 0 & -3 & -7 & -9\end{pmatrix}$$
            • <strong>第 2 步消元</strong>：主元 $-1$，乘子 $l_{32}=\frac{-2}{-1}=2,\; l_{42}=\frac{-3}{-1}=3$，执行 $r_3-2r_2 \to r_3,\; r_4-3r_2 \to r_4$：
            $$\begin{pmatrix}1 & 2 & 3 & 4 \\ 0 & -1 & -2 & -3 \\ 0 & 0 & -1 & -1 \\ 0 & 0 & -1 & 0\end{pmatrix}$$
            • <strong>第 3 步消元</strong>：主元 $-1$，乘子 $l_{43}=\frac{-1}{-1}=1$，执行 $r_4 - r_3 \to r_4$，得上三角阵 $\tilde{U}$：
            $$\tilde{U} = \begin{pmatrix}1 & 2 & 3 & 4 \\ 0 & -1 & -2 & -3 \\ 0 & 0 & -1 & -1 \\ 0 & 0 & 0 & 1\end{pmatrix}$$
            将 $\tilde{U}$ 各行主对角元提出组成对角阵 $D=\mathrm{diag}(1,-1,-1,1)$，即 $\tilde{U}=DU$，得标准 $A = LDU$ 分解：
            $$L = \begin{pmatrix}1 & 0 & 0 & 0 \\ 2 & 1 & 0 & 0 \\ 3 & 2 & 1 & 0 \\ 4 & 3 & 1 & 1\end{pmatrix},\quad D = \begin{pmatrix}1 & 0 & 0 & 0 \\ 0 & -1 & 0 & 0 \\ 0 & 0 & -1 & 0 \\ 0 & 0 & 0 & 1\end{pmatrix},\quad U = \begin{pmatrix}1 & 2 & 3 & 4 \\ 0 & 1 & 2 & 3 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 1\end{pmatrix}$$</p>
            <p><strong>步骤 2：前代求解 $Ly = b$</strong><br/>
            右端 $b=(30, 40, 43, 57)^T$：
            $$\begin{cases}
            y_1 = 30 \\
            2y_1 + y_2 = 40 \implies y_2 = 40 - 60 = -20 \\
            3y_1 + 2y_2 + y_3 = 43 \implies y_3 = 43 - 90 + 40 = -7 \\
            4y_1 + 3y_2 + y_3 + y_4 = 57 \implies y_4 = 57 - 120 + 60 + 7 = 4
            \end{cases} \implies y = (30,\; -20,\; -7,\; 4)^T$$</p>
            <p><strong>步骤 3：解 $Dz = y$ 并回代 $Ux = z$（等价于 $\tilde{U}x = y$）及检验</strong><br/>
            先由 $Dz=y$ 得 $z = D^{-1}y = (30,\; 20,\; 7,\; 4)^T$，再回代 $Ux=z$：
            $$\begin{cases}
            x_4 = 4 \\
            x_3 + x_4 = 7 \implies x_3 = 7 - 4 = 3 \\
            x_2 + 2x_3 + 3x_4 = 20 \implies x_2 = 20 - 6 - 12 = 2 \\
            x_1 + 2x_2 + 3x_3 + 4x_4 = 30 \implies x_1 = 30 - 4 - 9 - 16 = 1
            \end{cases} \implies \mathbf{x = (1,\; 2,\; 3,\; 4)^T}$$
            <strong>检验</strong>：$1+4+9+16=30$；$2+6+12+20=40$；$3+8+12+20=43$；$4+10+15+28=57$，全对！</p>`,
          rubric: ['正确完成 3 步消元并给出单位下三角 L、对角阵 D、单位上三角 U（6分）', '前代正确求出 y=(30,-20,-7,4)^T（2分）', '回代正确求出 x=(1,2,3,4)^T 并检验（2分）']
        },
        {
          id: 'e2008-s6', type: 'short', label: '11、（10分 · Ch3 Richardson 含参迭代收敛范围）', score: 10, tags: ['迭代收敛', '官方答案'],
          question: R`设 $A=\begin{bmatrix}3&2\\1&2\end{bmatrix},\; b=\begin{bmatrix}3\\1\end{bmatrix}$，用 $x^{k+1}=x^k+\alpha(b-Ax^k)$ 求解 $Ax=b$，问实数 $\alpha$ 取何值可使迭代收敛？`,
          hint: R`先算 $A$ 的特征值 $\mu_1=1,\; \mu_2=4$，则 $G=I-\alpha A$ 的特征值为 $1-\alpha$ 与 $1-4\alpha$！`,
          solution: R`
            <p><strong>步骤 1：写出迭代格式的标准形式与迭代矩阵 $G$</strong><br/>
            将 $x^{k+1} = x^k + \alpha(b - Ax^k)$ 整理为标准线性迭代格式 $x^{k+1} = Gx^k + d$：
            $$G = I - \alpha A = \begin{bmatrix}1 - 3\alpha & -2\alpha \\ -\alpha & 1 - 2\alpha\end{bmatrix},\qquad d = \alpha b$$</p>
            <p><strong>步骤 2：求解迭代矩阵 $G$ 的特征值</strong><br/>
            <strong>方法一（直接展开 $G$ 的特征多项式）</strong>：
            $$\det(\lambda I - G) = \begin{vmatrix}\lambda - 1 + 3\alpha & 2\alpha \\ \alpha & \lambda - 1 + 2\alpha\end{vmatrix} = (\lambda-1)^2 + 5\alpha(\lambda-1) + 6\alpha^2 - 2\alpha^2$$
            $$= (\lambda-1)^2 + 5\alpha(\lambda-1) + 4\alpha^2 = \big[(\lambda-1) + \alpha\big]\big[(\lambda-1) + 4\alpha\big] = 0$$
            解得 $G$ 的两个特征值为：
            $$\lambda_1 = 1 - \alpha,\qquad \lambda_2 = 1 - 4\alpha$$
            <em>（方法二：先求 $A$ 的特征多项式 $\det(\mu I - A) = (\mu-3)(\mu-2)-2 = \mu^2-5\mu+4 = (\mu-1)(\mu-4)=0 \implies \mu_1=1,\; \mu_2=4$，故 $G=I-\alpha A$ 的特征值为 $1-\alpha\mu_i$，即 $1-\alpha$ 与 $1-4\alpha$。）</em></p>
            <p><strong>步骤 3：由收敛充要条件 $\rho(G) \lt 1$ 解出 $\alpha$ 的取值范围</strong><br/>
            该迭代法对任意初值收敛的充要条件为谱半径 $\rho(G) = \max\{|\lambda_1|, |\lambda_2|\} \lt 1$，即联立不等式组：
            $$\begin{cases}|1 - \alpha| \lt 1 \\[4pt] |1 - 4\alpha| \lt 1\end{cases} \iff \begin{cases}-1 \lt 1 - \alpha \lt 1 \\[4pt] -1 \lt 1 - 4\alpha \lt 1\end{cases} \iff \begin{cases}0 \lt \alpha \lt 2 \\[4pt] 0 \lt \alpha \lt \dfrac{1}{2}\end{cases}$$
            取交集得：$\mathbf{0 \lt \alpha \lt \dfrac{1}{2}}$。<br/>
            <em>结论：当且仅当实数 $\alpha \in \left(0,\; \dfrac{1}{2}\right)$ 时，该迭代法收敛。</em></p>`,
          rubric: ['写出迭代矩阵 G = I - αA（2分）', '正确求得 G 的两个特征值 λ1=1-α, λ2=1-4α（4分）', '由充要条件 ρ(G)<1 联立求解得出 0<α<1/2（4分）']
        },
        {
          id: 'e2008-s7', type: 'short', label: '12、（12分 · Ch6 [0,1] 两点 Gauss 公式与误差）', score: 12, tags: ['Gauss型求积', '官方答案'],
          question: R`确定 $\displaystyle\int_0^1 f(x)dx \approx Af(x_0)+Bf(x_1)$ 的最高代数精度节点、权重、代数精度与误差。`,
          hint: R`平移 Legendre 正交多项式 $\varphi_2(x)=x^2-x+\frac{1}{6}$，或直接把 $[-1,1]$ 两点 Gauss 线性变换到 $[0,1]$！`,
          solution: R`
            <p><strong>步骤 1：构造 $[0,1]$ 上带权 $\rho(x)=1$ 的首一正交多项式 $\varphi_2(x)$</strong><br/>
            计算各阶矩 $M_k = \int_0^1 x^k dx = \dfrac{1}{k+1}$，即 $M_0=1,\; M_1=\frac{1}{2},\; M_2=\frac{1}{3},\; M_3=\frac{1}{4},\; M_4=\frac{1}{5}$。<br/>
            按三项递推（或直接正交条件）构造首一正交多项式：<br/>
            • $\varphi_0(x) = 1$；<br/>
            • $\varphi_1(x) = x - \alpha_1$，由 $(\varphi_1, \varphi_0) = \int_0^1 (x-\alpha_1)dx = \frac{1}{2}-\alpha_1 = 0 \implies \varphi_1(x) = x - \dfrac{1}{2}$；<br/>
            • 设 $\varphi_2(x) = x^2 + ax + b$，由正交条件 $(\varphi_2, 1)=0$ 与 $(\varphi_2, x)=0$ 得：
            $$\begin{cases}\int_0^1 (x^2+ax+b)dx = \dfrac{1}{3} + \dfrac{1}{2}a + b = 0 \\[6pt] \int_0^1 (x^3+ax^2+bx)dx = \dfrac{1}{4} + \dfrac{1}{3}a + \dfrac{1}{2}b = 0\end{cases}$$
            第 2 式乘 $2$ 减第 1 式：$\left(\frac{1}{2}-\frac{1}{3}\right) + \left(\frac{2}{3}-\frac{1}{2}\right)a = 0 \implies \frac{1}{6} + \frac{1}{6}a = 0 \implies a = -1$；<br/>
            代回第 1 式得 $b = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}$。因此：
            $$\varphi_2(x) = x^2 - x + \frac{1}{6}$$
            求根得 Gauss 节点：
            $$x_{0,1} = \frac{1 \mp \sqrt{1 - 4/6}}{2} = \frac{1 \mp \sqrt{1/3}}{2} = \mathbf{\frac{1}{2} \mp \frac{1}{2\sqrt{3}}}$$
            <em>（也可令 $x=\frac{1+t}{2}$ 将 $[-1,1]$ 上的 Legendre 多项式零点 $t=\mp\frac{1}{\sqrt{3}}$ 直接映射过来。）</em></p>
            <p><strong>步骤 2：求求积系数 $A, B$</strong><br/>
            由公式对 $f(x)=1$ 与 $f(x)=x$ 精确成立：
            $$\begin{cases}A + B = 1 \\[6pt] A\left(\dfrac{1}{2}-\dfrac{1}{2\sqrt{3}}\right) + B\left(\dfrac{1}{2}+\dfrac{1}{2\sqrt{3}}\right) = \dfrac{1}{2}\end{cases}$$
            将 $A+B=1$ 代入第 2 式得 $\frac{1}{2} + \frac{B-A}{2\sqrt{3}} = \frac{1}{2} \implies A = B = \mathbf{\dfrac{1}{2}}$。<br/>
            故两点 Gauss 求积公式为：
            $$\int_0^1 f(x)dx \approx \mathbf{\frac{1}{2}\left[f\!\left(\frac{1}{2}-\frac{1}{2\sqrt{3}}\right) + f\!\left(\frac{1}{2}+\frac{1}{2\sqrt{3}}\right)\right]}$$</p>
            <p><strong>步骤 3：确定最高代数精度并推导误差公式</strong><br/>
            由 Gauss 求积理论，2 个节点最高可达 $2\times 2 - 1 = \mathbf{3}$ 阶代数精度（验证：$f=x^2$ 时右 $= \frac{1}{2}\cdot 2(\frac{1}{4}+\frac{1}{12})=\frac{1}{3}=$ 左；$f=x^3$ 时右 $= (\frac{1}{2})^3 + 3(\frac{1}{2})(\frac{1}{12})=\frac{1}{8}+\frac{1}{8}=\frac{1}{4}=$ 左；$f=x^4$ 时左 $=\frac{1}{5}$，右 $=\frac{1}{16}+6(\frac{1}{4})(\frac{1}{12})+\frac{1}{144}=\frac{7}{36}\neq\frac{1}{5}$）。<br/>
            由 Gauss 余项定理，存在 $\eta\in(0,1)$ 使：
            $$E(f) = \frac{f^{(4)}(\eta)}{4!}\int_0^1 \varphi_2^2(x)dx = \frac{f^{(4)}(\eta)}{24}\int_0^1 \left(x^2-x+\frac{1}{6}\right)^2 dx$$
            计算积分（利用 $\varphi_2$ 与任意 $\le 1$ 次多项式正交）：
            $$\int_0^1 \varphi_2(x)\left(x^2-x+\frac{1}{6}\right)dx = \int_0^1 x^2\left(x^2-x+\frac{1}{6}\right)dx = \frac{1}{5} - \frac{1}{4} + \frac{1}{18} = \frac{36 - 45 + 10}{180} = \frac{1}{180}$$
            （或由 $E(x^4) = \frac{1}{5}-\frac{7}{36}=\frac{1}{180}$ 除以 $4!=24$ 同样得出！）<br/>
            因此误差公式为：
            $$\mathbf{E(f) = \frac{f^{(4)}(\eta)}{24\times 180} = \frac{f^{(4)}(\eta)}{4320}},\qquad \eta\in(0,1)$$</p>`,
          rubric: ['正确构造 [0,1] 上正交多项式 φ2(x)=x²-x+1/6 并求出节点 1/2 ∓ 1/(2√3)（4分）', '求出权重 A=B=1/2 并写出求积公式（3分）', '确认最高代数精度为 3 阶（2分）', '精确计算 ∫φ2²dx=1/180 并导出误差 f^(4)(η)/4320（3分）']
        },
        {
          id: 'e2008-s8', type: 'short', label: '13、（12分 · Ch9 2阶 AB 推导与梯形四步预估校正）', score: 12, tags: ['Adams-Bashforth', '预估校正', '官方答案'],
          question: R`对 $y_{i+1}=\alpha y_i+h(\beta_0f_{i-1}+\beta_1f_i)$：(1) 定系数与误差；(2) 与梯形法（误差 $-\frac{h^3}{12}y'''$）合成“预估-修正-校正-改进”四步公式。`,
          hint: R`2 阶显式 AB：$\alpha=1,\; \beta_0=-\frac{1}{2},\; \beta_1=\frac{3}{2}$，误差 $\frac{5}{12}h^3 y'''$，修正与改进系数为 $\frac{5}{6}$ 与 $-\frac{1}{6}$！`,
          solution: R`
            <p><strong>(1) 确定最高精度系数与局部截断误差</strong><br/>
            定义差分算子 $L[y(t_i);h] = y(t_{i+1}) - \alpha y(t_i) - h\big(\beta_0 y'(t_{i-1}) + \beta_1 y'(t_i)\big)$。<br/>
            取 $t_i=0$，则 $t_{i+1}=h,\; t_{i-1}=-h$。依次代入 $y(t)=1, t, t^2$ 令 $L=0$：<br/>
            • $y=1$（$y'=0$）：$1 - \alpha = 0 \implies \mathbf{\alpha = 1}$；<br/>
            • $y=t$（$y'=1$）：$h - 0 - h(\beta_0 + \beta_1) = 0 \implies \beta_0 + \beta_1 = 1$；<br/>
            • $y=t^2$（$y'=2t$）：$h^2 - 0 - h\big(\beta_0(-2h) + 0\big) = 0 \implies 2\beta_0 = -1 \implies \mathbf{\beta_0 = -\dfrac{1}{2}}$；<br/>
            代回得 $\mathbf{\beta_1 = 1 - \left(-\frac{1}{2}\right) = \dfrac{3}{2}}$。<br/>
            故 2 阶显式 Adams-Bashforth（AB2）公式为：
            $$y_{i+1} = y_i + \frac{h}{2}(3f_i - f_{i-1})$$
            再代入 $y(t)=t^3$（$y'=3t^2,\; y'''=3!=6$）求局部截断误差主项：
            $$L[t^3;h] = h^3 - h\left[-\frac{1}{2}\cdot 3(-h)^2 + \frac{3}{2}\cdot 0\right] = h^3 + \frac{3}{2}h^3 = \frac{5}{2}h^3$$
            故局部截断误差为：
            $$E_p = \frac{L[t^3;h]}{3!}y'''(\xi) = \frac{5/2}{6}h^3 y'''(\xi) = \mathbf{\frac{5}{12}h^3 y'''(\xi)},\qquad \xi\in(t_{i-1},t_{i+1})$$
            （展开形式亦写作 $\frac{5}{12}h^3 y'''(t_i)+O(h^4)$，为 <strong>2 阶</strong>显式方法。）</p>
            <p><strong>(2) 推导修正与改进权重，合成四步“预估-修正-校正-改进”公式</strong><br/>
            已知 AB2 预估与梯形校正公式的局部截断误差主项分别为：
            $$y(t_{i+1}) - p_{i+1} \approx \frac{5}{12}h^3 y'''(t_i),\qquad y(t_{i+1}) - c_{i+1} \approx -\frac{1}{12}h^3 y'''(t_i)$$
            两式相减：
            $$c_{i+1} - p_{i+1} \approx \left(\frac{5}{12} - \left(-\frac{1}{12}\right)\right)h^3 y'''(t_i) = \frac{6}{12}h^3 y'''(t_i) = \frac{1}{2}h^3 y'''(t_i)$$
            由此求得预估误差与校正误差的估计：
            $$y(t_{i+1}) - p_{i+1} \approx \frac{5/12}{6/12}(c_{i+1}-p_{i+1}) = \frac{5}{6}(c_{i+1}-p_{i+1}) \approx \frac{5}{6}(c_i - p_i)$$
            $$y(t_{i+1}) - c_{i+1} \approx \frac{-1/12}{6/12}(c_{i+1}-p_{i+1}) = -\frac{1}{6}(c_{i+1}-p_{i+1})$$
            从而合成四步<strong>预估-修正-校正-改进（PMCI）</strong>公式：
            $$\begin{cases}
            p_{i+1} = y_i + \dfrac{h}{2}(3f_i - f_{i-1}) & \text{（预估 P）} \\[6pt]
            m_{i+1} = p_{i+1} + \dfrac{5}{6}(c_i - p_i) & \text{（修正 M）} \\[6pt]
            c_{i+1} = y_i + \dfrac{h}{2}\big[f(t_i, y_i) + f(t_{i+1}, m_{i+1})\big] & \text{（校正 C）} \\[6pt]
            y_{i+1} = c_{i+1} - \dfrac{1}{6}(c_{i+1} - p_{i+1}) & \text{（改进 I）}
            \end{cases}$$</p>`,
          rubric: ['(1) 列出待定系数方程并解得 α=1, β0=-1/2, β1=3/2（3分）', '(1) 代入 t³ 推出局部截断误差 (5/12)h³y\'\'\'（3分）', '(2) 正确推导修正系数 5/6 与改进系数 -1/6（3分）', '(2) 完整写出四步预估-修正-校正-改进公式（3分）']
        }
      ]
    },

    // ==================== 2009年12月26日（含官方答案） ====================
    {
      id: 'exam-2009',
      year: 2009,
      sortKey: 2009.12,
      yearBadge: '2009 ★官答',
      era: '2000-2009',
      title: '2009年12月26日《计算方法 B》真题（含官方答案）',
      subtitle: '来源：《2001–2019真题.pdf》P46–P53 · 满分 100 分 · 含官方答案',
      examDate: '2009年12月26日',
      hasOfficialAns: true,
      hasLegacyTopic: true,
      part1Title: '第 1–8 题：填空与小题（共 40 分）',
      part2Title: '第 9–13 题：计算与推导题（共 60 分）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2009-f1', type: 'fill', label: '第 1 题（4分）', score: 4, tags: ['Ch1 避免相近数相减'],
          question: R`数 $[(3-\sqrt{8})/(3+\sqrt{8})]^3$ 等价于 $(17-6\sqrt{8})^3,\; (3-\sqrt{8})^6,\; [(3+\sqrt{8})^6]^{-1},\; 19601-6930\sqrt{8},\; (19601+6930\sqrt{8})^{-1}$，取 $\sqrt{8}=2.8284$ 在 $F(10,5,-5,5)$ 中算，式 ______ 误差最小，结果为 ______。`,
          answerDisplay: '$(19601+6930\\sqrt{8})^{-1}$，$0.25509\\times 10^{-4}$',
          accept: ['(19601+6930sqrt(8))^-1,0.25509e-4'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          ① <strong>选出误差最小的表达式</strong>：<br/>
          • $(17-6\sqrt{8})^3$、$(3-\sqrt{8})^6$、$19601-6930\sqrt{8}$ 均存在严重的<strong>两个相近正数相减</strong>（如 $6930\sqrt{8}\approx 19600.812$，与 $19601$ 相减直接损失 4–5 位有效数字！）；<br/>
          • $[(3+\sqrt{8})^6]^{-1}$ 虽避免了相近数相减，但需作 6 次连乘，浮点舍入误差逐步累积且放大 $\sqrt{8}$ 的初始相对误差；<br/>
          • $\mathbf{(19601+6930\sqrt{8})^{-1}}$ 既<strong>完全避免相近数相减</strong>，又仅需 1 次乘法、1 次加法、1 次求倒数（运算次数最少），故误差最小。<br/>
          ② <strong>在 $F(10,5,-5,5)$ 中逐步计算</strong>：<br/>
          • 乘法：$fl(6930\times 2.8284) = fl(19600.812) = 0.19601\times 10^5$（若不提前舍入 $19600.812$ 则下一步结果相同）；<br/>
          • 加法：$fl(19601 + 19601) = 0.39202\times 10^5$（精确值和为 $39201.812 \to 0.39202\times 10^5$）；<br/>
          • 求倒数：$fl(1 / 39202) = fl(0.00002550890\dots) = \mathbf{0.25509\times 10^{-4}}$（用 $1/39201.812 = 0.00002550902\dots$ 保留 5 位同样得 $0.25509\times 10^{-4}$）。`
        },
        {
          id: 'e2009-f2', type: 'fill', label: '第 2 题（4分）', score: 4, tags: ['Ch2 范数', '条件数'],
          question: R`$A=\begin{pmatrix}1&2\\-1&3\end{pmatrix}$，则 $\|A\|_1=\underline{\quad}$，$\mathrm{Cond}_\infty(A)=\underline{\quad}$。`,
          answerDisplay: '$5$，$4$',
          accept: ['5,4'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          ① <strong>列和范数 $\|A\|_1$</strong>：第 1 列绝对值和 $|1|+|-1|=2$，第 2 列绝对值和 $|2|+|3|=5$，故 $\|A\|_1 = \max\{2,5\} = \mathbf{5}$。<br/>
          ② <strong>无穷条件数 $\mathrm{Cond}_\infty(A)$</strong>：<br/>
          • $\|A\|_\infty = \max\{|1|+|2|,\; |-1|+|3|\} = \max\{3, 4\} = 4$；<br/>
          • $\det(A) = 1\times 3 - 2\times(-1) = 5$，逆矩阵 $A^{-1} = \dfrac{1}{5}\begin{pmatrix}3 & -2 \\ 1 & 1\end{pmatrix} = \begin{pmatrix}3/5 & -2/5 \\ 1/5 & 1/5\end{pmatrix}$；<br/>
          • $\|A^{-1}\|_\infty = \max\left\{\frac{3}{5}+\frac{2}{5},\; \frac{1}{5}+\frac{1}{5}\right\} = \max\{1,\; 0.4\} = 1$；<br/>
          • 故 $\mathrm{Cond}_\infty(A) = \|A\|_\infty\|A^{-1}\|_\infty = 4\times 1 = \mathbf{4}$。`
        },
        {
          id: 'e2009-f3', type: 'fill', label: '第 3 题（4分）', score: 4, tags: ['Ch4 差商秒杀'],
          question: R`$f(x)=2009x^5+2007x^3+2006x+2005$，以 $-2,-1,0,1,2$ 为节点的 4 次插值多项式 $L_4(x)=\underline{\qquad}$，差商 $f[-2,-1,0,1,2]=\underline{\quad}$。`,
          answerDisplay: '$12052x^3-6030x+2005$，$0$',
          accept: ['12052x^3-6030x+2005,0'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          ① <strong>求 $L_4(x)$</strong>：因 $f(x)$ 是 5 次多项式，其 5 阶导数恒为常数 $f^{(5)}(x) \equiv 2009\times 5!$。由插值余项公式：
          $$f(x) - L_4(x) = \frac{f^{(5)}(\xi)}{5!}\omega_5(x) = 2009(x+2)(x+1)x(x-1)(x-2)$$
          展开节点多项式：$\omega_5(x) = x(x^2-1)(x^2-4) = x(x^4-5x^2+4) = x^5 - 5x^3 + 4x$。移项即得：
          $$L_4(x) = (2009x^5 + 2007x^3 + 2006x + 2005) - 2009(x^5 - 5x^3 + 4x)$$
          $$= (2007 + 10045)x^3 + (2006 - 8036)x + 2005 = \mathbf{12052x^3 - 6030x + 2005}$$
          ② <strong>求 4 阶差商 $f[-2,-1,0,1,2]$</strong>：4 阶差商即为 4 次插值多项式 $L_4(x)$ 中 $x^4$ 项的系数；上式中无 $x^4$ 项，故 $f[-2,-1,0,1,2] = \mathbf{0}$。`
        },
        {
          id: 'e2009-f4', type: 'fill', label: '第 4 题（4分）', score: 4, tags: ['Ch4 三次样条'],
          question: R`$s(x)=\begin{cases}x^3+x^2, & 0\le x\le 1\\ 2x^3+ax^2+bx-1, & 1\le x\le 2\end{cases}$ 是三次样条，则 $a=\underline{\quad},\; b=\underline{\quad}$。`,
          answerDisplay: '$-2$，$3$',
          accept: ['-2,3'],
          solution: R`<strong>官方答案与逐空详析</strong>：<br/>
          写出两段的 1、2 阶导数：<br/>
          • $0 \lt x \lt 1$：$s_1'(x) = 3x^2+2x$，$\;s_1''(x) = 6x+2$；<br/>
          • $1 \lt x \lt 2$：$s_2'(x) = 6x^2+2ax+b$，$\;s_2''(x) = 12x+2a$。<br/>
          在内节点 $x=1$ 处利用 $C^2$ 连续性：<br/>
          ① $s''$ 连续：$s_1''(1^-) = 6+2 = 8 = s_2''(1^+) = 12+2a \implies 2a = -4 \implies \mathbf{a = -2}$；<br/>
          ② $s'$ 连续：$s_1'(1^-) = 3+2 = 5 = s_2'(1^+) = 6+2(-2)+b = 2+b \implies \mathbf{b = 3}$。<br/>
          （检验 $x=1$ 处函数值连续：$s_1(1)=1+1=2$，$s_2(1)=2-2+3-1=2$，完全满足！）`
        },
        {
          id: 'e2009-f5', type: 'fill', label: '第 5 题（2分）', score: 2, tags: ['Ch6 梯形与Simpson'],
          question: R`对 $\int_0^2 f(x)dx$ 用梯形公式得 $4$，用 Simpson 公式得 $2$，则 $f(1)=\underline{\quad}$。`,
          answerDisplay: '$1/2$',
          accept: ['1/2', '0.5'],
          solution: R`<strong>官方答案与详析</strong>：<br/>
          在 $[a,b]=[0,2]$ 上，区间长度 $b-a=2$，中点为 $1$：<br/>
          • 梯形公式：$T = \dfrac{2-0}{2}\big[f(0)+f(2)\big] = f(0)+f(2) = 4$；<br/>
          • Simpson 公式：$S = \dfrac{2-0}{6}\big[f(0)+4f(1)+f(2)\big] = \dfrac{1}{3}\big[4 + 4f(1)\big] = 2$。<br/>
          解得 $4 + 4f(1) = 6 \implies 4f(1) = 2 \implies \mathbf{f(1) = \dfrac{1}{2}}$。`
        },
        {
          id: 'e2009-f6', type: 'fill', label: '第 6 题（4分）', score: 4, tags: ['旧大纲拓展', '二次插值优化'],
          question: R`<em>【旧大纲拓展】</em>用等距节点二次插值法求 $f(x)=-x\cos x$ 在 $[0,\frac{\pi}{2}]$ 的极小点，第一次近似值为 ______。`,
          answerDisplay: '$\\pi/4$',
          accept: ['pi/4', 'π/4'],
          solution: R`<strong>官方答案与详析</strong>：<br/>
          将 $[0,\frac{\pi}{2}]$ 二等分，取三个等距节点 $x_0=0,\; x_1=\frac{\pi}{4},\; x_2=\frac{\pi}{2}$，步长 $h=\frac{\pi}{4}$。<br/>
          计算各节点函数值：
          $$f(0) = 0,\qquad f\!\left(\frac{\pi}{4}\right) = -\frac{\pi}{4}\cdot\frac{\sqrt{2}}{2} = -\frac{\sqrt{2}\pi}{8} \lt 0,\qquad f\!\left(\frac{\pi}{2}\right) = -\frac{\pi}{2}\cdot 0 = 0$$
          由于两端点函数值相等（$f(x_0)=f(x_2)=0$）且中点函数值严格小于端点值，过三点的二次抛物线 $q(x) = \frac{2\sqrt{2}}{\pi}x\left(x-\frac{\pi}{2}\right)$ 开口向上（$q''>0$）且关于中线 $x=\frac{\pi}{4}$ 严格对称。<br/>
          故抛物线极小点（第一次近似值）为 $\mathbf{x^* = \dfrac{\pi}{4}}$！`
        },
        {
          id: 'e2009-f7', type: 'fill', label: '第 7 题（9分）', score: 9, tags: ['Ch5 二次最小二乘'],
          question: R`数据 $(-2,0),(-1,1),(0,2),(1,1),(2,0)$，用最小二乘法拟合 $c_0+c_1x+c_2x^2$，得 $c_0=\underline{\quad}, c_1=\underline{\quad}, c_2=\underline{\quad}$。`,
          answerDisplay: '$58/35$，$0$，$-3/7$',
          accept: ['58/35,0,-3/7'],
          solution: R`<strong>官方答案与完整计算步骤</strong>：<br/>
          <strong>① 逐项列表求和</strong>（$m=5$）：<br/>
          • $\sum_{i=1}^5 1 = 5$；<br/>
          • $\sum x_i = (-2)+(-1)+0+1+2 = 0$；<br/>
          • $\sum x_i^2 = 4+1+0+1+4 = 10$；<br/>
          • $\sum x_i^3 = (-8)+(-1)+0+1+8 = 0$；<br/>
          • $\sum x_i^4 = 16+1+0+1+16 = 34$；<br/>
          • $\sum y_i = 0+1+2+1+0 = 4$；<br/>
          • $\sum x_i y_i = (-2)(0)+(-1)(1)+(0)(2)+(1)(1)+(2)(0) = 0$；<br/>
          • $\sum x_i^2 y_i = (4)(0)+(1)(1)+(0)(2)+(1)(1)+(4)(0) = 2$。<br/>
          <strong>② 建立 $3\times 3$ 最小二乘法方程组</strong>：
          $$\begin{pmatrix}5 & 0 & 10 \\ 0 & 10 & 0 \\ 10 & 0 & 34\end{pmatrix}\begin{pmatrix}c_0 \\ c_1 \\ c_2\end{pmatrix} = \begin{pmatrix}4 \\ 0 \\ 2\end{pmatrix}$$
          <strong>③ 解方程组</strong>：<br/>
          • 由第 2 行：$10c_1 = 0 \implies \mathbf{c_1 = 0}$；<br/>
          • 联立第 1、3 行：$\begin{cases}5c_0 + 10c_2 = 4 \\ 10c_0 + 34c_2 = 2\end{cases}$，第 2 式减第 1 式的 2 倍得 $14c_2 = 2 - 8 = -6 \implies \mathbf{c_2 = -\dfrac{3}{7}}$；<br/>
          • 代回第 1 式：$5c_0 = 4 - 10\left(-\dfrac{3}{7}\right) = \dfrac{58}{7} \implies \mathbf{c_0 = \dfrac{58}{35}}$。`
        },
        {
          id: 'e2009-f8', type: 'fill', label: '第 8 题（9分）', score: 9, tags: ['Ch3 Jacobi步数'],
          question: R`用 Jacobi 解 $\begin{cases}20x_1+2x_2+3x_3=24\\x_1+8x_2+x_3=12\\2x_1-3x_2+15x_3=30\end{cases}$，则 $\|J\|_\infty=\underline{\quad}$，取 $x_0=0$ 得 $x_1=\underline{\qquad}$，需迭代 ______ 次使误差 $\le 10^{-6}$。（$\lg 2=0.3010,\lg 3=0.4771$）`,
          answerDisplay: '$1/3$，$(1.2,1.5,2)^T$，$14$',
          accept: ['1/3,(1.2,1.5,2)^t,14'],
          solution: R`<strong>官方答案与完整计算步骤</strong>：<br/>
          <strong>① 写出 Jacobi 迭代矩阵 $J$ 并求 $\|J\|_\infty$</strong>：<br/>
          将各方程除以主对角元，写成 $x^{(k+1)} = J x^{(k)} + d$：
          $$J = \begin{pmatrix}0 & -2/20 & -3/20 \\ -1/8 & 0 & -1/8 \\ -2/15 & 3/15 & 0\end{pmatrix},\qquad d = \begin{pmatrix}24/20 \\ 12/8 \\ 30/15\end{pmatrix} = \begin{pmatrix}1.2 \\ 1.5 \\ 2\end{pmatrix}$$
          计算 $J$ 的各行绝对值和：第 1 行 $\frac{2+3}{20}=\frac{1}{4}$；第 2 行 $\frac{1+1}{8}=\frac{1}{4}$；第 3 行 $\frac{2+3}{15}=\frac{1}{3}$。故：
          $$\|J\|_\infty = \max\left\{\frac{1}{4},\; \frac{1}{4},\; \frac{1}{3}\right\} = \mathbf{\frac{1}{3}} \lt 1$$
          <strong>② 计算第 1 步迭代值 $x^{(1)}$</strong>：<br/>
          取 $x^{(0)}=(0,0,0)^T$，代入 $x^{(1)} = Jx^{(0)} + d = d$，得 $\mathbf{x^{(1)} = (1.2,\; 1.5,\; 2)^T}$，于是 $\|x^{(1)}-x^{(0)}\|_\infty = \max\{1.2, 1.5, 2\} = 2$。<br/>
          <strong>③ 事前误差估计求解迭代次数 $k$</strong>：<br/>
          由事前误差界公式 $\|x^{(k)}-x^*\|_\infty \le \dfrac{\|J\|_\infty^k}{1-\|J\|_\infty}\|x^{(1)}-x^{(0)}\|_\infty$，令右端 $\le 10^{-6}$：
          $$\frac{(1/3)^k}{1 - 1/3}\times 2 = \frac{(1/3)^k}{2/3}\times 2 = 3\cdot\left(\frac{1}{3}\right)^k = 3^{1-k} \le 10^{-6} \iff 3^{k-1} \ge 10^6$$
          两边取常用对数：
          $$(k-1)\lg 3 \ge 6 \implies k - 1 \ge \frac{6}{0.4771} \approx 12.576 \implies k \ge 13.576$$
          向上取整，故需迭代 <strong>$14$</strong> 次。`
        }
      ],
      shortQuestions: [
        {
          id: 'e2009-s1', type: 'short', label: '9、（10分 · Ch4 Hermite 插值与余项）', score: 10, tags: ['Hermite插值', '官方答案'],
          question: R`已知 $f(0)=1, f'(0)=0, f''(0)=2;\; f(1)=0, f'(1)=1$，求满足条件的最低次插值多项式及截断误差表达式。`,
          hint: R`2022 年简答 2 原题！节点 $0,0,0,1,1$，注意 $f[0,0,0]=2/2!=1$！`,
          solution: R`
            <p><strong>步骤 1：列重节点差商表</strong><br/>
            共有 $5$ 个条件，重节点序列为 $0, 0, 0, 1, 1$，最低次插值多项式不超过 $4$ 次。注意重节点差商公式：
            $$f[0,0] = f'(0) = 0,\qquad f[0,0,0] = \frac{f''(0)}{2!} = \frac{2}{2} = 1,\qquad f[1,1] = f'(1) = 1$$
            逐列计算重节点差商表如下：</p>
            <table class="data-table">
              <thead><tr><th>$x_i$</th><th>0 阶 $f[\cdot]$</th><th>1 阶差商</th><th>2 阶差商</th><th>3 阶差商</th><th>4 阶差商</th></tr></thead>
              <tbody>
                <tr><td>$0$</td><td><strong>$1$</strong></td><td></td><td></td><td></td><td></td></tr>
                <tr><td>$0$</td><td>$1$</td><td><strong>$0$</strong></td><td></td><td></td><td></td></tr>
                <tr><td>$0$</td><td>$1$</td><td>$0$</td><td><strong>$1$</strong></td><td></td><td></td></tr>
                <tr><td>$1$</td><td>$0$</td><td>$-1$</td><td>$-1$</td><td><strong>$-2$</strong></td><td></td></tr>
                <tr><td>$1$</td><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td><strong>$5$</strong></td></tr>
              </tbody>
            </table>
            <p><em>关键中间差商核对</em>：<br/>
            • $f[0,1]=\frac{0-1}{1-0}=-1$；$f[0,0,1]=\frac{-1-0}{1-0}=-1$；$f[0,1,1]=\frac{1-(-1)}{1-0}=2$；<br/>
            • $f[0,0,0,1]=\frac{-1-1}{1-0}=-2$；$f[0,0,1,1]=\frac{2-(-1)}{1-0}=3$；<br/>
            • $f[0,0,0,1,1]=\frac{3-(-2)}{1-0}=5$。</p>
            <p><strong>步骤 2：写出插值多项式并展开验算</strong><br/>
            沿对角线 $1,\; 0,\; 1,\; -2,\; 5$ 得：
            $$N(x) = 1 + 0\cdot x + 1\cdot x^2 - 2x^3 + 5x^3(x-1) = \mathbf{5x^4 - 7x^3 + x^2 + 1}$$
            <strong>验算全部 5 个条件</strong>：<br/>
            $N(0)=1$；$N'(x)=20x^3-21x^2+2x \implies N'(0)=0,\; N'(1)=20-21+2=1$；$N''(x)=60x^2-42x+2 \implies N''(0)=2$；$N(1)=5-7+1+1=0$，全部吻合！</p>
            <p><strong>步骤 3：写出截断误差（余项）表达式</strong><br/>
            节点重数分别为 $3$（在 $0$ 处）与 $2$（在 $1$ 处），共有 $5$ 个插值条件，故截断误差为：
            $$R(x) = f[0,0,0,1,1,x]x^3(x-1)^2 = \mathbf{\frac{f^{(5)}(\xi)}{5!}x^3(x-1)^2 = \frac{f^{(5)}(\xi)}{120}x^3(x-1)^2}$$
            其中 $\xi$ 介于 $0, 1, x$ 之间（位于包含 $0, 1, x$ 的最小区间内）。</p>`,
          rubric: ['正确处理重节点 0,0,0,1,1 及 f[0,0,0]=f\'\'(0)/2!=1（2分）', '重节点差商表各阶差商计算无误（4分）', '正确写出并化简多项式 5x⁴-7x³+x²+1（2分）', '正确写出截断误差 f^(5)(ξ)x³(x-1)²/120 及 ξ 范围（2分）']
        },
        {
          id: 'e2009-s2', type: 'short', label: '10、（10分 · Ch2 4×4 Crout 分解）', score: 10, tags: ['Crout分解', '官方答案'],
          question: R`对 $A=\begin{pmatrix}2&1&0&1\\2&4&1&2\\2&1&4&2\\4&2&0&7\end{pmatrix},\; b=\begin{pmatrix}0\\2\\-1\\-5\end{pmatrix}$ 作 Crout 分解并求解。`,
          hint: R`第 1 列消完瞬间变上三角！`,
          solution: R`
            <p><strong>步骤 1：逐步完成 $4\times 4$ Crout 分解 $A = LU$（$L$ 下三角，$U$ 单位上三角）</strong><br/>
            • <strong>第 1 步（$L$ 第 1 列，$U$ 第 1 行）</strong>：<br/>
            $l_{i1}=a_{i1} \implies l_{11}=2,\; l_{21}=2,\; l_{31}=2,\; l_{41}=4$；<br/>
            $u_{1j}=a_{1j}/l_{11} \implies u_{11}=1,\; u_{12}=\dfrac{1}{2},\; u_{13}=0,\; u_{14}=\dfrac{1}{2}$。<br/>
            • <strong>第 2 步（$L$ 第 2 列，$U$ 第 2 行）</strong>：<br/>
            $l_{22} = a_{22} - l_{21}u_{12} = 4 - 2\cdot\frac{1}{2} = 3$；<br/>
            $l_{32} = a_{32} - l_{31}u_{12} = 1 - 2\cdot\frac{1}{2} = 0$；<br/>
            $l_{42} = a_{42} - l_{41}u_{12} = 2 - 4\cdot\frac{1}{2} = 0$；<br/>
            $u_{23} = (a_{23} - l_{21}u_{13})/l_{22} = (1 - 0)/3 = \dfrac{1}{3}$；<br/>
            $u_{24} = (a_{24} - l_{21}u_{14})/l_{22} = \left(2 - 2\cdot\frac{1}{2}\right)/3 = \dfrac{1}{3}$。<br/>
            • <strong>第 3 步（$L$ 第 3 列，$U$ 第 3 行）</strong>：<br/>
            $l_{33} = a_{33} - l_{31}u_{13} - l_{32}u_{23} = 4 - 0 - 0 = 4$；<br/>
            $l_{43} = a_{43} - l_{41}u_{13} - l_{42}u_{23} = 0 - 0 - 0 = 0$；<br/>
            $u_{34} = (a_{34} - l_{31}u_{14} - l_{32}u_{24})/l_{33} = \left(2 - 2\cdot\frac{1}{2} - 0\right)/4 = \dfrac{1}{4}$。<br/>
            • <strong>第 4 步（$L$ 第 4 列）</strong>：<br/>
            $l_{44} = a_{44} - l_{41}u_{14} - l_{42}u_{24} - l_{43}u_{34} = 7 - 4\cdot\frac{1}{2} - 0 - 0 = 5$。<br/>
            汇总得到 Crout 分解：
            $$L = \begin{pmatrix}2 & 0 & 0 & 0 \\ 2 & 3 & 0 & 0 \\ 2 & 0 & 4 & 0 \\ 4 & 0 & 0 & 5\end{pmatrix},\qquad U = \begin{pmatrix}1 & 1/2 & 0 & 1/2 \\ 0 & 1 & 1/3 & 1/3 \\ 0 & 0 & 1 & 1/4 \\ 0 & 0 & 0 & 1\end{pmatrix}$$</p>
            <p><strong>步骤 2：前代求解 $Ly = b$</strong><br/>
            $$\begin{cases}
            2y_1 = 0 \implies y_1 = 0 \\
            2y_1 + 3y_2 = 2 \implies y_2 = \dfrac{2}{3} \\
            2y_1 + 4y_3 = -1 \implies y_3 = -\dfrac{1}{4} \\
            4y_1 + 5y_4 = -5 \implies y_4 = -1
            \end{cases} \implies y = \left(0,\; \frac{2}{3},\; -\frac{1}{4},\; -1\right)^T$$</p>
            <p><strong>步骤 3：回代求解 $Ux = y$ 并检验</strong><br/>
            $$\begin{cases}
            x_4 = -1 \\
            x_3 + \dfrac{1}{4}x_4 = -\dfrac{1}{4} \implies x_3 = -\dfrac{1}{4} + \dfrac{1}{4} = 0 \\
            x_2 + \dfrac{1}{3}x_3 + \dfrac{1}{3}x_4 = \dfrac{2}{3} \implies x_2 = \dfrac{2}{3} + \dfrac{1}{3} = 1 \\
            x_1 + \dfrac{1}{2}x_2 + \dfrac{1}{2}x_4 = 0 \implies x_1 = -\dfrac{1}{2}(1) - \dfrac{1}{2}(-1) = 0
            \end{cases} \implies \mathbf{x = (0,\; 1,\; 0,\; -1)^T}$$
            <strong>检验</strong>：$Ax = (0+1+0-1,\; 0+4+0-2,\; 0+1+0-2,\; 0+2+0-7)^T = (0, 2, -1, -5)^T = b$，全对！</p>`,
          rubric: ['正确完成 4×4 Crout 分解得出 L 与 U（6分）', '前代正确求出 y=(0, 2/3, -1/4, -1)^T（2分）', '回代正确求出 x=(0, 1, 0, -1)^T 并检验（2分）']
        },
        {
          id: 'e2009-s3', type: 'short', label: '11、（10分 · Ch7 发散判别与松弛改善）', score: 10, tags: ['松弛加速法', '官方答案'],
          question: R`方程 $x^3-3x+1=0$ 在 $1.5$ 邻近有根 $x^*$，讨论 $x_{k+1}=\frac{1}{3}(x_k^3+1)$ 的收敛性并改善之。`,
          hint: R`2010 年、2018拓展卷均复现！$\phi'(x)=x^2 \implies \phi'(1.5)=9/4 > 1$！`,
          solution: R`
            <p><strong>步骤 1：定位含根区间并计算原迭代函数导数</strong><br/>
            令 $f(x)=x^3-3x+1$，计算端点值：
            $$f(1.5) = 3.375 - 4.5 + 1 = -0.125 \lt 0,\qquad f(1.6) = 4.096 - 4.8 + 1 = 0.296 > 0$$
            故方程在 $(1.5, 1.6)$ 内有根 $x^*\approx 1.5321$（位于 $[1.4, 1.6]$ 及 $[1, 2]$ 内）。<br/>
            原迭代函数为 $\varphi(x) = \dfrac{1}{3}(x^3+1)$，求导得：
            $$\varphi'(x) = x^2$$</p>
            <p><strong>步骤 2：严格证明原迭代发散</strong><br/>
            在含根区间 $[1.4, 1.6]$（甚至整个 $[1, 2]$）上，恒有 $|\varphi'(x)| = x^2 \ge 1.4^2 = 1.96 > 1$（特别地在根处 $|\varphi'(x^*)| = (x^*)^2 > 1.5^2 = 2.25 > 1$）。<br/>
            由 Lagrange 中值定理，若 $x_k\in[1.4,1.6]$ 且 $x_k\neq x^*$，则存在 $\xi_k$ 介于 $x_k$ 与 $x^*$ 之间使：
            $$|x_{k+1} - x^*| = |\varphi(x_k) - \varphi(x^*)| = |\varphi'(\xi_k)|\cdot|x_k - x^*| \ge 1.96|x_k - x^*| > |x_k - x^*|$$
            因此迭代误差每步放大，<strong>原迭代格式不收敛（发散）</strong>！</p>
            <p><strong>步骤 3：用松弛法构造加速收敛格式并验证收敛性</strong><br/>
            取松弛因子 $\lambda = \varphi'(1.5) = (1.5)^2 = \dfrac{9}{4}$，构造等价松弛迭代函数 $\psi(x) = \dfrac{\varphi(x) - \lambda x}{1 - \lambda}$：
            $$\psi(x) = \frac{\dfrac{1}{3}(x^3+1) - \dfrac{9}{4}x}{1 - \dfrac{9}{4}} = \frac{\dfrac{4x^3+4-27x}{12}}{-\dfrac{5}{4}} = \mathbf{\frac{27x - 4x^3 - 4}{15}}$$
            <strong>验证收敛性</strong>：对 $\psi(x)$ 求导得：
            $$\psi'(x) = \frac{27 - 12x^2}{15} = \frac{9 - 4x^2}{5}$$
            在 $x=1.5$ 处，$\psi'(1.5) = \dfrac{9 - 4(2.25)}{5} = 0$。<br/>
            在含根区间 $[1.4, 1.6]$ 上，$\psi'(x)$ 单调递减，两端点导数为：
            $$\psi'(1.4) = \frac{9 - 4(1.96)}{5} = 0.232,\qquad \psi'(1.6) = \frac{9 - 4(2.56)}{5} = -0.248$$
            故对任意 $x\in[1.4, 1.6]$ 均有 $|\psi'(x)| \le 0.248 \lt 1$（在真根处 $|\psi'(x^*)|\approx 0.078 \ll 1$），因此新格式 $x_{k+1} = \dfrac{27x_k - 4x_k^3 - 4}{15}$ 从 $x_0=1.5$ 出发<strong>必快速收敛</strong>！</p>`,
          rubric: ['定位根在 (1.5,1.6) 并求出 φ\'(x)=x²（2分）', '由含根区间 |φ\'(x)|>1 及中值定理严格证原迭代发散（3分）', '取 λ=φ\'(1.5)=9/4 并正确化简得 ψ(x)=(27x-4x³-4)/15（3分）', '求导验证 ψ\'(1.5)=0 且在含根邻域 |ψ\'(x)|<1（2分）']
        },
        {
          id: 'e2009-s4', type: 'short', label: '12、（15分 · Ch6 两点 Gauss-Laguerre 求积与误差）', score: 15, tags: ['Gauss-Laguerre', '官方答案'],
          question: R`确定 $\displaystyle\int_0^{+\infty} e^{-x}f(x)dx \approx Af(x_1)+Bf(x_2)$ 的最高代数精度系数、节点与误差。`,
          hint: R`利用 $\int_0^\infty x^k e^{-x}dx = k!$ 构造 Laguerre 正交多项式 $\varphi_2(x)=x^2-4x+2$！`,
          solution: R`
            <p><strong>步骤 1：计算各阶矩并构造 2 次首一 Laguerre 正交多项式</strong><br/>
            利用 Gamma 函数积分公式 $\displaystyle M_k = \int_0^{+\infty} x^k e^{-x}dx = k!$，依次得：
            $$M_0 = 0! = 1,\quad M_1 = 1! = 1,\quad M_2 = 2! = 2,\quad M_3 = 3! = 6,\quad M_4 = 4! = 24$$
            构造 $[0,+\infty)$ 上带权 $\rho(x)=e^{-x}$ 的首一正交多项式族：<br/>
            • $\varphi_0(x) = 1$；<br/>
            • 设 $\varphi_1(x) = x - \alpha_1$，由 $(\varphi_1, 1) = M_1 - \alpha_1 M_0 = 1 - \alpha_1 = 0 \implies \varphi_1(x) = x - 1$；<br/>
            • 设 $\varphi_2(x) = x^2 + ax + b$，由正交条件 $(\varphi_2, 1) = 0$ 与 $(\varphi_2, x) = 0$ 得：
            $$\begin{cases}M_2 + a M_1 + b M_0 = 2 + a + b = 0 \\[4pt] M_3 + a M_2 + b M_1 = 6 + 2a + b = 0\end{cases}$$
            两式相减得 $4 + a = 0 \implies a = -4$；代回第 1 式得 $b = 2$。故 2 次首一 Laguerre 多项式为：
            $$\varphi_2(x) = x^2 - 4x + 2$$
            （亦可用三项递推：$\alpha_2 = \frac{(x\varphi_1,\varphi_1)}{(\varphi_1,\varphi_1)} = \frac{M_3-2M_2+M_1}{M_2-2M_1+M_0} = \frac{6-4+1}{2-2+1} = 3$，$\beta_1 = \frac{(\varphi_1,\varphi_1)}{(\varphi_0,\varphi_0)} = \frac{1}{1} = 1$，故 $\varphi_2 = (x-3)(x-1) - 1 = x^2-4x+2$。）<br/>
            令 $\varphi_2(x)=0$ 解得两个 Gauss-Laguerre 节点：
            $$\mathbf{x_1 = 2 - \sqrt{2}},\qquad \mathbf{x_2 = 2 + \sqrt{2}}$$</p>
            <p><strong>步骤 2：求解求积权重 $A, B$</strong><br/>
            由求积公式对 $f(x)=1$ 和 $f(x)=x$ 精确成立，列方程组：
            $$\begin{cases}A + B = M_0 = 1 \\[4pt] A(2-\sqrt{2}) + B(2+\sqrt{2}) = M_1 = 1\end{cases}$$
            将第 2 式展开：$2(A+B) + \sqrt{2}(B-A) = 1 \implies 2 + \sqrt{2}(B-A) = 1 \implies A - B = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$。<br/>
            与 $A+B=1$ 联立解得：
            $$\mathbf{A = \frac{2+\sqrt{2}}{4}},\qquad \mathbf{B = \frac{2-\sqrt{2}}{4}}$$
            故两点 Gauss-Laguerre 求积公式为：
            $$\int_0^{+\infty} e^{-x}f(x)dx \approx \frac{2+\sqrt{2}}{4}f(2-\sqrt{2}) + \frac{2-\sqrt{2}}{4}f(2+\sqrt{2})$$</p>
            <p><strong>步骤 3：确定代数精度并严格推导误差公式</strong><br/>
            由 Gauss 求积定理，该 2 点公式最高代数精度为 $2\times 2 - 1 = \mathbf{3}$ 阶（可验证对 $x^2, x^3$ 精确成立，而对 $x^4$ 不成立）。<br/>
            由 Gauss 余项定理，存在 $\eta\in(0,+\infty)$ 使：
            $$E(f) = \frac{f^{(4)}(\eta)}{4!}\int_0^{+\infty} e^{-x}\big[\varphi_2(x)\big]^2 dx = \frac{f^{(4)}(\eta)}{24}\int_0^{+\infty} e^{-x}(x^2-4x+2)^2 dx$$
            展开 $(x^2-4x+2)^2 = x^4 - 8x^3 + 20x^2 - 16x + 4$，逐项应用 $\int_0^\infty x^k e^{-x}dx = k!$：
            $$\int_0^{+\infty} e^{-x}(x^2-4x+2)^2 dx = 4! - 8\cdot 3! + 20\cdot 2! - 16\cdot 1! + 4\cdot 0! = 24 - 48 + 40 - 16 + 4 = 4$$
            <em>（巧算核验：因 $\varphi_2$ 与任意 $\le 1$ 次多项式正交，故 $\int_0^\infty e^{-x}\varphi_2^2 dx = \int_0^\infty e^{-x} x^2(x^2-4x+2)dx = 4! - 4\cdot 3! + 2\cdot 2! = 24 - 24 + 4 = 4$！）</em><br/>
            代入余项公式即得：
            $$\mathbf{E(f) = \frac{4}{24}f^{(4)}(\eta) = \frac{1}{6}f^{(4)}(\eta)},\qquad \eta\in(0,+\infty)$$</p>`,
          rubric: ['利用 ∫x^k e^(-x)dx=k! 构造 φ2(x)=x²-4x+2 并解出节点 2∓√2（6分）', '列方程组准确解出权重 A=(2+√2)/4, B=(2-√2)/4（4分）', '指出最高代数精度为 3 阶（1分）', '逐项积分算出 ∫e^(-x)φ2²dx=4 并导出误差 (1/6)f^(4)(η)（4分）']
        },
        {
          id: 'e2009-s5', type: 'short', label: '13、（15分 · Ch9 梯形法推导 + 预估校正算二阶 ODE）', score: 15, tags: ['梯形法', '改进Euler', '高阶ODE', '官方答案'],
          question: R`(1) 确定 $y_{i+1}=\alpha y_i+h(\beta_0f_i+\beta_1f_{i+1})$ 的最高精度系数与误差；<br/>(2) 与显式 Euler 组成预估-校正公式（即改进 Euler 法），取 $h=0.1$ 算 $\begin{cases}y''-2y'+2y=x\\y(0)=0,\;y'(0)=1\end{cases}$ 的 $y(0.1),\; y'(0.1)$。`,
          hint: R`(1) 梯形法 $\alpha=1,\beta_0=\beta_1=\frac{1}{2}$；(2) 令 $z=y'$，先预估 $\bar{y}_1=0.1, \bar{z}_1=1.2$，再校正平均斜率！`,
          solution: R`
            <p><strong>(1) 确定梯形公式的系数与局部截断误差</strong><br/>
            定义算子 $L[y(t_i);h] = y(t_{i+1}) - \alpha y(t_i) - h\big(\beta_0 y'(t_i) + \beta_1 y'(t_{i+1})\big)$。取 $t_i=0,\; t_{i+1}=h$，依次代入 $y(t)=1, t, t^2$ 令 $L=0$：<br/>
            • $y=1$：$1 - \alpha = 0 \implies \mathbf{\alpha = 1}$；<br/>
            • $y=t$（$y'=1$）：$h - 0 - h(\beta_0 + \beta_1) = 0 \implies \beta_0 + \beta_1 = 1$；<br/>
            • $y=t^2$（$y'=2t$）：$h^2 - 0 - h\big(0 + \beta_1(2h)\big) = 0 \implies 2\beta_1 = 1 \implies \mathbf{\beta_1 = \dfrac{1}{2}}$；<br/>
            代回得 $\mathbf{\beta_0 = \dfrac{1}{2}}$。故公式为梯形法：$y_{i+1} = y_i + \dfrac{h}{2}(f_i + f_{i+1})$。<br/>
            代入 $y(t)=t^3$（$y'=3t^2,\; y'''=6$）求局部截断误差主项：
            $$L[t^3;h] = h^3 - h\left(0 + \frac{1}{2}\cdot 3h^2\right) = -\frac{1}{2}h^3$$
            故局部截断误差为：
            $$E = \frac{L[t^3;h]}{3!}y'''(\xi) = \mathbf{-\frac{1}{12}h^3 y'''(\xi)}\quad\left(\text{即 }-\frac{1}{12}h^3 y'''(t_i) + O(h^4)\right)$$
            为 <strong>2 阶</strong>单步隐式方法。</p>
            <p><strong>(2) 二阶 ODE 降为一阶方程组并用改进 Euler 法步进求解</strong><br/>
            ① <strong>降阶</strong>：引入 $z(x) = y'(x)$，则 $z'(x) = y''(x) = -2y + 2z + x$。原二阶初值问题等价于一阶向量初值问题：
            $$\begin{cases}y' = f(x,y,z) = z \\ z' = g(x,y,z) = -2y + 2z + x\end{cases},\qquad \begin{cases}y_0 = y(0) = 0 \\ z_0 = z(0) = 1\end{cases}$$
            ② <strong>写出改进 Euler（显式 Euler 预估 + 梯形法校正）格式</strong>（步长 $h=0.1,\; x_0=0,\; x_1=0.1$）：
            $$\begin{cases}\bar{y}_1 = y_0 + h f(x_0, y_0, z_0), & \bar{z}_1 = z_0 + h g(x_0, y_0, z_0) \\[4pt] y_1 = y_0 + \dfrac{h}{2}\big[f(x_0,y_0,z_0) + f(x_1,\bar{y}_1,\bar{z}_1)\big], & z_1 = z_0 + \dfrac{h}{2}\big[g(x_0,y_0,z_0) + g(x_1,\bar{y}_1,\bar{z}_1)\big]\end{cases}$$
            ③ <strong>逐项代入数值计算</strong>：<br/>
            • 初值斜率：
            $$f(0, 0, 1) = 1,\qquad g(0, 0, 1) = -2(0) + 2(1) + 0 = 2$$
            • 显式 Euler 预估步：
            $$\bar{y}_1 = 0 + 0.1 \times 1 = 0.1,\qquad \bar{z}_1 = 1 + 0.1 \times 2 = 1.2$$
            • 预估点处斜率（$x_1=0.1,\; \bar{y}_1=0.1,\; \bar{z}_1=1.2$）：
            $$f(0.1, 0.1, 1.2) = 1.2,\qquad g(0.1, 0.1, 1.2) = -2(0.1) + 2(1.2) + 0.1 = -0.2 + 2.4 + 0.1 = 2.3$$
            • 梯形法校正步：
            $$y_1 = 0 + \frac{0.1}{2}(1 + 1.2) = 0.05 \times 2.2 = \mathbf{0.11}$$
            $$z_1 = 1 + \frac{0.1}{2}(2 + 2.3) = 1 + 0.05 \times 4.3 = 1 + 0.215 = \mathbf{1.215}$$
            故所求数值近似解为：$\mathbf{y(0.1) \approx 0.11,\qquad y'(0.1) \approx 1.215}$。</p>`,
          rubric: ['(1) 待定系数求得 α=1, β0=β1=1/2（3分）', '(1) 代入 t³ 推出梯形法局部截断误差 -(1/12)h³y\'\'\'（3分）', '(2) 正确令 z=y\' 将二阶 ODE 化为一阶方程组并写出改进 Euler 格式（3分）', '(2) 预估步算对 ȳ1=0.1, z̄1=1.2（3分）', '(2) 校正步算对 y(0.1)≈0.11, y\'(0.1)≈1.215（3分）']
        }
      ]
    },

    // ==================== 2010年12月26日 ====================
    {
      id: 'exam-2010',
      year: 2010,
      sortKey: 2010.12,
      yearBadge: '2010',
      era: '2010-2016',
      title: '2010年12月26日《计算方法 B》真题',
      subtitle: '来源：《2001–2019真题.pdf》P54–P61 · 满分 100 分（判断 12 分 + 填空 28 分 + 解答 60 分）',
      examDate: '2010年12月26日',
      hasOfficialAns: false,
      hasLegacyTopic: true,
      part1Title: '一、判断题（12分） & 二、填空题（28分）',
      part2Title: '三～八、计算与推导题（共 6 题，60 分）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2010-j1', type: 'fill', label: '判断 1–6（共 12 分，每题 2 分）', score: 12, tags: ['综合判断'],
          question: R`判断正误（填 √ 或 ×）：<br/>
          (1) $|x_1|-|2x_2|+|3x_3|$ 是向量范数；<br/>
          (2) $n$ 阶非奇异阵必存在唯一 $A=LU$ 分解；<br/>
          (3) $\int_a^b f(x)dx \approx \sum_{i=1}^n A_if(x_i)$（$n$ 个节点！）的高斯公式最高代数精度为 $2n+1$；<br/>
          (4) $A=\begin{pmatrix}1&2\\-1&3\end{pmatrix}$ 的 $\mathrm{Cond}_\infty(A)=4$；<br/>
          (5) $f(x)=x^3+\alpha x+\beta$，若 $f[0,m,n]=3.5$ 则 $f[m,n,-2]=1.5$；<br/>
          (6) 牛顿法解 $x^2-6=0$ 取 $x_0=4$ 收敛到 $\sqrt{6}$。`,
          answerDisplay: '×，×，×，√，√，√',
          accept: ['×,×,×,√,√,√', '错,错,错,对,对,对', 'f,f,f,t,t,t'],
          solution: R`<strong>逐条严密判定（反例与证明）</strong>：<br/>
          • <strong>(1) ×</strong>：违背向量范数的<strong>非负性（正定性）</strong>。反例：取 $x=(0,1,0)^T \neq 0$，则 $|0|-|2|+|0| = -2 \lt 0$，不满足 $\|x\|\ge 0$。<br/>
          • <strong>(2) ×</strong>：非奇异阵存在唯一 $A=LU$（如 Doolittle）分解的充要条件是<strong>各阶顺序主子式均非零</strong>（$\Delta_k\neq 0,\; k=1,\dots,n-1$），仅非奇异不够。反例：$A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ 非奇异（$\det A=-1\neq 0$），但 $a_{11}=0$，不存在不换行置换的 $LU$ 分解。<br/>
          • <strong>(3) ×</strong>：<strong>下标陷阱！</strong>求和指标为 $i=1,\dots,n$，共 <strong>$n$ 个节点</strong>（$2n$ 个自由参数），其 Gauss 型求积公式最高代数精度为 <strong>$2n-1$</strong>，而非 $2n+1$（$n+1$ 个节点才是 $2n+1$）。<br/>
          • <strong>(4) √</strong>：逐行算 $\|A\|_\infty = \max\{1+2,\; 1+3\} = 4$；$\det(A) = 3-(-2)=5$，故 $A^{-1}=\frac{1}{5}\begin{pmatrix}3&-2\\1&1\end{pmatrix}$，$\|A^{-1}\|_\infty = \max\{\frac{3+2}{5},\; \frac{1+1}{5}\} = 1$；因此 $\mathrm{Cond}_\infty(A) = 4\times 1 = 4$，正确！<br/>
          • <strong>(5) √</strong>：对首一 3 次多项式 $f(x)=x^3+\alpha x+\beta$，任意 3 阶差商恒为 $1$，即 $f[0,m,n,-2]=1$。又由定义 $f[0,m,n,-2] = \dfrac{f[m,n,-2]-f[0,m,n]}{-2-0} = 1 \implies f[m,n,-2] = f[0,m,n] - 2 = 3.5 - 2 = 1.5$，正确！<br/>
          • <strong>(6) √</strong>：令 $f(x)=x^2-6$，在 $[\sqrt{6}, 4]$ 上 $f(4)=10>0,\; f'(x)=2x>0,\; f''(x)=2>0$ 恒定号且 $f(x_0)f''(x_0)>0$，满足牛顿法全局收敛条件，迭代 $x_{k+1}=\frac{1}{2}(x_k+6/x_k)$ 必单调递减收敛到 $\sqrt{6}$，正确！`
        },
        {
          id: 'e2010-f1', type: 'fill', label: '填空 1（4分）', score: 4, tags: ['Ch2 范数', '谱半径'],
          question: R`$X=(1,-2)^T,\; A=\begin{pmatrix}-1&0\\4&2\end{pmatrix}$，则 $\|AX\|_1=\underline{\quad}$，$\rho(A)=\underline{\quad}$。`,
          answerDisplay: '$1$，$2$',
          accept: ['1,2'],
          solution: R`<strong>逐空详析</strong>：<br/>
          ① 先算矩阵向量乘积：$AX = \begin{pmatrix}-1&0\\4&2\end{pmatrix}\begin{pmatrix}1\\-2\end{pmatrix} = \begin{pmatrix}-1\times 1 + 0\times(-2) \\ 4\times 1 + 2\times(-2)\end{pmatrix} = \begin{pmatrix}-1\\0\end{pmatrix}$，故向量 1-范数 $\|AX\|_1 = |-1| + |0| = \mathbf{1}$。<br/>
          ② $A$ 为下三角矩阵，主对角元即其特征值 $\lambda_1=-1,\; \lambda_2=2$，故谱半径 $\rho(A) = \max\{|-1|,\; |2|\} = \mathbf{2}$。`
        },
        {
          id: 'e2010-f2', type: 'fill', label: '填空 2（4分）', score: 4, tags: ['Ch3 矩阵幂极限'],
          question: R`设 $A=\begin{pmatrix}-0.8&0\\4&0.9\end{pmatrix}$，则 $\displaystyle\lim_{k\to\infty}A^k=\underline{\qquad}$。`,
          answerDisplay: '$O$（零矩阵 $\\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}$）',
          accept: ['0', 'o', '零矩阵'],
          solution: R`<strong>详析</strong>：<br/>
          $A$ 为下三角矩阵，其特征值为对角元 $\lambda_1=-0.8,\; \lambda_2=0.9$，故谱半径 $\rho(A) = \max\{|-0.8|,\; |0.9|\} = 0.9 \lt 1$。<br/>
          由收敛矩阵基本定理：$\lim_{k\to\infty}A^k = O \iff \rho(A) \lt 1$，因此 $\lim_{k\to\infty}A^k = \mathbf{O = \begin{pmatrix}0&0\\0&0\end{pmatrix}}$。`
        },
        {
          id: 'e2010-f3', type: 'fill', label: '填空 3（4分）', score: 4, tags: ['Ch1 避免相近数相减'],
          question: R`为使 $f(x)=\sqrt{x+1}-\sqrt{x}\;(x\ge 1)$ 计算更精确，应改写为 ______。`,
          answerDisplay: '$\\dfrac{1}{\\sqrt{x+1}+\\sqrt{x}}$',
          accept: ['1/(sqrt(x+1)+sqrt(x))'],
          solution: R`<strong>详析</strong>：<br/>
          当 $x$ 较大时，$\sqrt{x+1}$ 与 $\sqrt{x}$ 非常接近，直接相减会导致严重有效数字损失。分子有理化（同乘共轭式 $\sqrt{x+1}+\sqrt{x}$）：
          $$\sqrt{x+1}-\sqrt{x} = \frac{(\sqrt{x+1}-\sqrt{x})(\sqrt{x+1}+\sqrt{x})}{\sqrt{x+1}+\sqrt{x}} = \frac{(x+1)-x}{\sqrt{x+1}+\sqrt{x}} = \mathbf{\frac{1}{\sqrt{x+1}+\sqrt{x}}}$$
          将减法转化为正数加法，彻底消除相近数相减误差。`
        },
        {
          id: 'e2010-f4', type: 'fill', label: '填空 4（4分）', score: 4, tags: ['Ch7 Jacobi矩阵'],
          question: R`设 $f(x,y)=\begin{pmatrix}x^2+2yx\\x^2y^2\end{pmatrix}$，则 Jacobi 导数矩阵 $f'(x,y)=\underline{\qquad}$。`,
          answerDisplay: '$\\begin{pmatrix}2x+2y & 2x \\\\ 2xy^2 & 2x^2y\\end{pmatrix}$',
          accept: ['[[2x+2y,2x],[2xy^2,2x^2y]]'],
          solution: R`<strong>详析</strong>：<br/>
          记 $f_1(x,y)=x^2+2yx$，$f_2(x,y)=x^2y^2$，按 Jacobi 矩阵定义逐元求一阶偏导：
          $$f'(x,y) = \begin{pmatrix}\dfrac{\partial f_1}{\partial x} & \dfrac{\partial f_1}{\partial y} \\[8pt] \dfrac{\partial f_2}{\partial x} & \dfrac{\partial f_2}{\partial y}\end{pmatrix} = \mathbf{\begin{pmatrix}2x+2y & 2x \\ 2xy^2 & 2x^2y\end{pmatrix}}$$`
        },
        {
          id: 'e2010-f5', type: 'fill', label: '填空 5（4分）', score: 4, tags: ['旧大纲拓展', '二次插值优化'],
          question: R`<em>【旧大纲拓展】</em>用等距节点二次插值法求 $f(x)=x^3-3x$ 在 $[0,4]$ 中的极小点，第一次近似值为 ______，保留区间为 ______。`,
          answerDisplay: '$11/12$，$[0,2]$',
          accept: ['11/12,[0,2]'],
          solution: R`<strong>逐空详析</strong>：<br/>
          ① <strong>求第一次近似值</strong>：在 $[0,4]$ 上取 3 个等距节点 $x_0=0,\; x_1=2,\; x_2=4$，函数值依次为：
          $$f(0)=0,\qquad f(2)=8-6=2,\qquad f(4)=64-12=52$$
          计算差商：$f[0,2]=\frac{2-0}{2}=1$，$f[2,4]=\frac{52-2}{2}=25$，$f[0,2,4]=\frac{25-1}{4-0}=6$。<br/>
          过三点的二次插值多项式为：
          $$q(x) = 0 + 1\cdot x + 6x(x-2) = 6x^2 - 11x$$
          令 $q'(x) = 12x - 11 = 0$，解得驻点（且 $q''=12>0$ 为极小点）：$\bar{x} = \mathbf{\dfrac{11}{12}}$。<br/>
          ② <strong>确定保留区间</strong>：比较中间点 $x_1=2$ 与新点 $\bar{x}=\frac{11}{12}$ 的函数值：
          $$f\!\left(\frac{11}{12}\right) = \left(\frac{11}{12}\right)^3 - 3\left(\frac{11}{12}\right) = \frac{1331-4752}{1728} = -\frac{3421}{1728} \approx -1.980 \lt f(2) = 2$$
          在 $0 \lt \frac{11}{12} \lt 2 \lt 4$ 中，$\frac{11}{12}$ 函数值最小且 $f(0)=0 > f(\frac{11}{12}) \lt f(2)=2$，故舍去 $(2,4]$，保留包含极小点的三点区间 <strong>$[0, 2]$</strong>。`
        },
        {
          id: 'e2010-f6', type: 'fill', label: '填空 6（4分）', score: 4, tags: ['Ch4 三次样条'],
          question: R`已知 $S(x)=\begin{cases}A+\frac{1}{2}x, & x\le -1\\ 2+2x+\frac{3}{2}x^2+Bx^3, & -1\le x \lt 0\\ 2+2x+Cx^2-x^3, & 0\le x \lt 1\end{cases}$ 为三次样条，则 $A=\underline{\quad}, B=\underline{\quad}, C=\underline{\quad}$。`,
          answerDisplay: '$A=3/2,\\; B=1/2,\\; C=3/2$',
          accept: ['3/2,1/2,3/2'],
          solution: R`<strong>逐空详析</strong>：<br/>
          写出各段一阶、二阶导数：<br/>
          • $x \lt -1$：$S_1'(x)=\frac{1}{2},\; S_1''(x)=0$；<br/>
          • $-1 \lt x \lt 0$：$S_2'(x)=2+3x+3Bx^2,\; S_2''(x)=3+6Bx$；<br/>
          • $0 \lt x \lt 1$：$S_3'(x)=2+2Cx-3x^2,\; S_3''(x)=2C-6x$。<br/>
          ① 在 $x=0$ 处由 $S''$ 连续：$S_2''(0^-)=3 = S_3''(0^+)=2C \implies \mathbf{C = \dfrac{3}{2}}$。<br/>
          ② 在 $x=-1$ 处由 $S''$ 连续：$S_1''(-1^-)=0 = S_2''(-1^+)=3-6B \implies \mathbf{B = \dfrac{1}{2}}$。<br/>
          （检验 $x=-1$ 处 $S'$ 连续：$S_2'(-1^+)=2-3+\frac{3}{2}=\frac{1}{2}=S_1'(-1^-)$，吻合！）<br/>
          ③ 在 $x=-1$ 处由 $S$ 连续：$S_1(-1^-)=A-\frac{1}{2} = S_2(-1^+)=2-2+\frac{3}{2}-\frac{1}{2}=1 \implies \mathbf{A = \dfrac{3}{2}}$。`
        },
        {
          id: 'e2010-f7', type: 'fill', label: '填空 7（4分）', score: 4, tags: ['Ch6 复化梯形误差'],
          question: R`用复化梯形算 $\int_0^1 \frac{1}{1+x}dx$，要求误差不超过 $10^{-4}$，则步长 $h \le \underline{\qquad}$。`,
          answerDisplay: '$\\sqrt{6}\\times 10^{-2}\\;(\\approx 0.02449)$',
          accept: ['sqrt(6)*10^-2', '0.02449', '0.024'],
          solution: R`<strong>详析</strong>：<br/>
          设 $f(x)=(1+x)^{-1}$，求二阶导数：$f'(x)=-(1+x)^{-2}$，$\;f''(x)=\dfrac{2}{(1+x)^3}$。<br/>
          在 $[0,1]$ 上，$f''(x)$ 正且单调递减，故 $M_2 = \max_{x\in[0,1]}|f''(x)| = f''(0) = 2$。<br/>
          代入复化梯形余项界 $|E| \le \dfrac{b-a}{12}h^2 M_2$（$a=0, b=1$）：
          $$|E| \le \frac{1}{12}h^2 \cdot 2 = \frac{h^2}{6} \le 10^{-4} \implies h^2 \le 6\times 10^{-4} \implies \mathbf{h \le \sqrt{6}\times 10^{-2} \approx 0.02449}$$`
        }
      ],
      shortQuestions: [
        {
          id: 'e2010-s1', type: 'short', label: '三、（10分 · Ch3 对称正定阵的 Jacobi 与 GS 收敛性）', score: 10, tags: ['对称正定', 'Jacobi', 'Gauss-Seidel'],
          question: R`考察 Jacobi 与 Gauss-Seidel 迭代解 $\begin{cases}2x_1+x_2+x_3=4\\x_1+2x_2+x_3=3\\x_1+x_2+2x_3=5\end{cases}$ 的收敛性。`,
          hint: R`矩阵 $A$ 对称且 $A=I+ee^T$ 显然正定（$\Delta_1=2,\Delta_2=3,\Delta_3=4>0$）；注意检查 $2D-A$ 的行列式！`,
          solution: R`
            <p><strong>步骤 1：判断 Gauss-Seidel 迭代法收敛性（检验 $A$ 对称正定）</strong><br/>
            系数矩阵 $A = \begin{pmatrix}2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2\end{pmatrix}$ 显然为实对称矩阵（$A^T=A$），对角阵 $D=\mathrm{diag}(2,2,2)=2I$。<br/>
            逐阶计算 $A$ 的顺序主子式：<br/>
            • $\Delta_1 = 2 > 0$；<br/>
            • $\Delta_2 = \begin{vmatrix}2 & 1 \\ 1 & 2\end{vmatrix} = 4 - 1 = 3 > 0$；<br/>
            • $\Delta_3 = \det(A) = 2(4-1) - 1(2-1) + 1(1-2) = 6 - 1 - 1 = 4 > 0$。<br/>
            各阶顺序主子式均大于 $0$，故 $A$ <strong>对称正定</strong>。由对称正定方程组收敛定理，<strong>Gauss-Seidel 迭代法必收敛</strong>！</p>
            <p><strong>步骤 2：判断 Jacobi 迭代法收敛性（检验 $2D-A$ 及直接求 $\rho(B_J)$）</strong><br/>
            <strong>判别法一（对称正定阵的 Jacobi 充要条件）</strong>：<br/>
            当 $A$ 对称正定时，Jacobi 迭代收敛的充要条件是 $2D-A$ 正定。计算：
            $$2D - A = \begin{pmatrix}4 & 0 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 4\end{pmatrix} - \begin{pmatrix}2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2\end{pmatrix} = \begin{pmatrix}2 & -1 & -1 \\ -1 & 2 & -1 \\ -1 & -1 & 2\end{pmatrix}$$
            其第 3 阶顺序主子式（各行元素之和均为 $2-1-1=0$，三列相加为零向量）：
            $$\det(2D-A) = 2(4-1) - (-1)(-2-1) + (-1)(1+2) = 6 - 3 - 3 = 0$$
            故 $2D-A$ 奇异（仅半正定而非正定），因此 <strong>Jacobi 迭代法不收敛</strong>！<br/>
            <strong>判别法二（直接计算 Jacobi 迭代矩阵谱半径验证）</strong>：<br/>
            Jacobi 迭代矩阵为 $B_J = I - D^{-1}A = \begin{pmatrix}0 & -1/2 & -1/2 \\ -1/2 & 0 & -1/2 \\ -1/2 & -1/2 & 0\end{pmatrix}$。展开特征多项式（第 2、3 列加到第 1 列提取公因子 $\lambda+1$）：
            $$\det(\lambda I - B_J) = \begin{vmatrix}\lambda & 1/2 & 1/2 \\ 1/2 & \lambda & 1/2 \\ 1/2 & 1/2 & \lambda\end{vmatrix} = (\lambda+1)\begin{vmatrix}1 & 1/2 & 1/2 \\ 1 & \lambda & 1/2 \\ 1 & 1/2 & \lambda\end{vmatrix} = (\lambda+1)\begin{vmatrix}1 & 1/2 & 1/2 \\ 0 & \lambda-1/2 & 0 \\ 0 & 0 & \lambda-1/2\end{vmatrix}$$
            $$= (\lambda + 1)\left(\lambda - \frac{1}{2}\right)^2 = 0$$
            特征值为 $\lambda_1 = -1,\; \lambda_2 = \lambda_3 = \dfrac{1}{2}$，故谱半径 $\rho(B_J) = 1$（不满足 $\rho(B_J) \lt 1$），从而 <strong>Jacobi 迭代法不收敛（发散）</strong>！</p>`,
          rubric: ['写出对称阵 A 并计算 1、2、3 阶顺序主子式（2, 3, 4 > 0）（3分）', '由对称正定定理判定 Gauss-Seidel 迭代收敛（2分）', '计算 2D-A 并证其奇异（或完整求出 B_J 特征值 -1, 1/2, 1/2 得 ρ(B_J)=1）（3分）', '准确得出 Jacobi 迭代不收敛的结论（2分）']
        },
        {
          id: 'e2010-s2', type: 'short', label: '四、（10分 · Ch4 4次 Hermite 插值与余项）', score: 10, tags: ['Hermite插值'],
          question: R`已知 $f(-1)=0,\; f'(-1)=3,\; f''(-1)=-6;\; f(1)=2,\; f'(1)=3$，求最低次插值多项式及截断误差。`,
          hint: R`节点 $-1,-1,-1,1,1$，奇迹：4 阶差商为 0，最终结果极简到只剩 $x^3+1$！`,
          solution: R`
            <p><strong>步骤 1：列重节点差商表</strong><br/>
            共有 $5$ 个插值条件，对应重节点序列 $-1, -1, -1, 1, 1$，所求插值多项式次数不超过 $4$ 次。注意重节点处：
            $$f[-1,-1] = f'(-1) = 3,\qquad f[-1,-1,-1] = \frac{f''(-1)}{2!} = \frac{-6}{2} = -3,\qquad f[1,1] = f'(1) = 3$$
            逐列计算重节点差商表如下：</p>
            <table class="data-table">
              <thead><tr><th>$x_i$</th><th>0 阶 $f[\cdot]$</th><th>1 阶差商</th><th>2 阶差商</th><th>3 阶差商</th><th>4 阶差商</th></tr></thead>
              <tbody>
                <tr><td>$-1$</td><td><strong>$0$</strong></td><td></td><td></td><td></td><td></td></tr>
                <tr><td>$-1$</td><td>$0$</td><td><strong>$3$</strong></td><td></td><td></td><td></td></tr>
                <tr><td>$-1$</td><td>$0$</td><td>$3$</td><td><strong>$-3$</strong></td><td></td><td></td></tr>
                <tr><td>$1$</td><td>$2$</td><td>$1$</td><td>$-1$</td><td><strong>$1$</strong></td><td></td></tr>
                <tr><td>$1$</td><td>$2$</td><td>$3$</td><td>$1$</td><td>$1$</td><td><strong>$0$</strong></td></tr>
              </tbody>
            </table>
            <p><em>关键中间差商核对</em>：<br/>
            • 1 阶：$f[-1,1]=\frac{2-0}{1-(-1)}=1$；<br/>
            • 2 阶：$f[-1,-1,1]=\frac{1-3}{1-(-1)}=-1$；$f[-1,1,1]=\frac{3-1}{1-(-1)}=1$；<br/>
            • 3 阶：$f[-1,-1,-1,1]=\frac{-1-(-3)}{1-(-1)}=1$；$f[-1,-1,1,1]=\frac{1-(-1)}{1-(-1)}=1$；<br/>
            • 4 阶：$f[-1,-1,-1,1,1]=\frac{1-1}{1-(-1)}=0$。</p>
            <p><strong>步骤 2：写出最低次插值多项式并化简验算</strong><br/>
            沿对角线 $0,\; 3,\; -3,\; 1,\; 0$ 写出插值多项式：
            $$H(x) = 0 + 3(x+1) - 3(x+1)^2 + (x+1)^3 + 0\cdot(x+1)^3(x-1)$$
            整理（利用 $(u-1)^3 = u^3-3u^2+3u-1$，令 $u=x+1$）：
            $$H(x) = \big[(x+1) - 1\big]^3 + 1 = \mathbf{x^3 + 1}$$
            <strong>逐条验算</strong>：$H(-1)=0,\; H'(-1)=3(-1)^2=3,\; H''(-1)=6(-1)=-6,\; H(1)=2,\; H'(1)=3$，5 个条件全部精确满足！（由于 4 阶差商恰为 $0$，最低次实际为 3 次多项式。）</p>
            <p><strong>步骤 3：写出截断误差（余项）表达式</strong><br/>
            因为 $H(x)$ 满足 $5$ 个 Hermite 条件（$-1$ 处 3 重，$1$ 处 2 重），故截断误差仍按 5 个节点计：
            $$R(x) = f[-1,-1,-1,1,1,x](x+1)^3(x-1)^2 = \mathbf{\frac{f^{(5)}(\xi)}{120}(x+1)^3(x-1)^2}$$
            其中 $\xi$ 位于包含 $-1, 1, x$ 的最小区间内。</p>`,
          rubric: ['正确处理重节点 -1,-1,-1,1,1 及 f[-1,-1,-1]=-3（2分）', '重节点差商表各阶差商计算无误（含 4 阶差商为 0）（4分）', '正确写出并化简 H(x)=x³+1（2分）', '正确写出截断误差 f^(5)(ξ)(x+1)³(x-1)²/120（2分）']
        },
        {
          id: 'e2010-s3', type: 'short', label: '五、（10分 · Ch2 LU 分解与求解）', score: 10, tags: ['LU分解'],
          question: R`将 $\begin{pmatrix}1&0&2\\1&2&2\\2&2&7\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}1\\1\\5\end{pmatrix}$ 作 $A=LU$ 分解并求解。`,
          hint: R`小整数矩阵，一眼就能出结果！`,
          solution: R`
            <p><strong>步骤 1：对系数矩阵 $A$ 作 Doolittle 分解 $A = LU$（$L$ 单位下三角，$U$ 上三角）</strong><br/>
            初始矩阵 $A = \begin{pmatrix}1 & 0 & 2 \\ 1 & 2 & 2 \\ 2 & 2 & 7\end{pmatrix}$：<br/>
            • <strong>第 1 步消元</strong>：主元 $u_{11}=1$，$U$ 第 1 行为 $(1,\; 0,\; 2)$；消元乘子为
            $$l_{21} = \frac{1}{1} = 1,\qquad l_{31} = \frac{2}{1} = 2$$
            执行 $r_2 - r_1 \to r_2,\; r_3 - 2r_1 \to r_3$，得：
            $$\begin{pmatrix}1 & 0 & 2 \\ 0 & 2 & 0 \\ 0 & 2 & 3\end{pmatrix}$$
            • <strong>第 2 步消元</strong>：主元 $u_{22}=2$，$U$ 第 2 行为 $(0,\; 2,\; 0)$；消元乘子为
            $$l_{32} = \frac{2}{2} = 1$$
            执行 $r_3 - r_2 \to r_3$，得 $U$ 第 3 行为 $(0,\; 0,\; 3)$。<br/>
            汇总得到 $A = LU$ 分解：
            $$L = \begin{pmatrix}1 & 0 & 0 \\ 1 & 1 & 0 \\ 2 & 1 & 1\end{pmatrix},\qquad U = \begin{pmatrix}1 & 0 & 2 \\ 0 & 2 & 0 \\ 0 & 0 & 3\end{pmatrix}$$
            （验算：$LU = \begin{pmatrix}1&0&2\\1&2&2\\2&2&4+3\end{pmatrix} = A$。）</p>
            <p><strong>步骤 2：前代求解 $Lw = b$</strong><br/>
            （为避免与未知量 $y$ 混淆，记中间向量为 $w=(w_1,w_2,w_3)^T$）：
            $$\begin{cases}
            w_1 = 1 \\
            w_1 + w_2 = 1 \implies w_2 = 1 - 1 = 0 \\
            2w_1 + w_2 + w_3 = 5 \implies w_3 = 5 - 2 - 0 = 3
            \end{cases} \implies w = (1,\; 0,\; 3)^T$$</p>
            <p><strong>步骤 3：回代求解 $U(x,y,z)^T = w$ 并检验</strong><br/>
            $$\begin{cases}
            3z = 3 \implies z = 1 \\
            2y = 0 \implies y = 0 \\
            x + 2z = 1 \implies x = 1 - 2(1) = -1
            \end{cases} \implies \mathbf{(x,\; y,\; z)^T = (-1,\; 0,\; 1)^T}$$
            <strong>代回原方程检验</strong>：$-1+0+2=1$；$-1+0+2=1$；$-2+0+7=5$，全部吻合！</p>`,
          rubric: ['正确完成两步消元给出 L 与 U（6分）', '前代正确求出中间向量 (1, 0, 3)^T（2分）', '回代正确求出 (x, y, z)^T = (-1, 0, 1)^T 并检验（2分）']
        },
        {
          id: 'e2010-s4', type: 'short', label: '六、（10分 · Ch6 带权 1+x² 两点 Gauss）', score: 10, tags: ['Gauss型求积'],
          question: R`给出 $\displaystyle\int_{-1}^1 f(x)(1+x^2)dx \approx Af(x_1)+Bf(x_2)$ 的最高代数精度两点公式与误差。`,
          hint: R`权函数 $\rho(x)=1+x^2$ 偶对称，正交多项式 $\varphi_2(x)=x^2-\frac{2}{5}$！`,
          solution: R`
            <p><strong>步骤 1：计算各阶矩并构造带权 $\rho(x)=1+x^2$ 的 2 次正交多项式</strong><br/>
            记矩 $M_k = \int_{-1}^1 x^k(1+x^2)dx$。因权函数 $\rho(x)=1+x^2>0$ 为偶函数，所有奇数阶矩 $M_1=M_3=M_5=0$；偶数阶矩为：
            $$M_0 = \int_{-1}^1 (1+x^2)dx = 2\left(1+\frac{1}{3}\right) = \frac{8}{3}$$
            $$M_2 = \int_{-1}^1 (x^2+x^4)dx = 2\left(\frac{1}{3}+\frac{1}{5}\right) = \frac{16}{15}$$
            $$M_4 = \int_{-1}^1 (x^4+x^6)dx = 2\left(\frac{1}{5}+\frac{1}{7}\right) = \frac{24}{35}$$
            设首一 2 次正交多项式 $\varphi_2(x)=x^2+ax+b$，由正交条件 $(\varphi_2, 1)=0$ 及 $(\varphi_2, x)=0$ 得：
            $$\begin{cases}M_2 + a M_1 + b M_0 = \dfrac{16}{15} + \dfrac{8}{3}b = 0 \implies b = -\dfrac{2}{5} \\[6pt] M_3 + a M_2 + b M_1 = \dfrac{16}{15}a = 0 \implies a = 0\end{cases}$$
            故 $\varphi_2(x) = x^2 - \dfrac{2}{5}$，其两个零点即为 Gauss 节点：
            $$\mathbf{x_1 = -\sqrt{\frac{2}{5}},\qquad x_2 = \sqrt{\frac{2}{5}}}$$</p>
            <p><strong>步骤 2：求解求积权重 $A, B$</strong><br/>
            令求积公式对 $f(x)=1$ 和 $f(x)=x$ 精确成立：
            $$\begin{cases}A + B = M_0 = \dfrac{8}{3} \\[6pt] A\left(-\sqrt{\dfrac{2}{5}}\right) + B\left(\sqrt{\dfrac{2}{5}}\right) = M_1 = 0\end{cases} \implies \mathbf{A = B = \frac{4}{3}}$$
            （若用待定系数法直接利用偶对称性设 $x_1=-x_2,\; A=B$，则 $f=1\Rightarrow 2A=\frac{8}{3}\Rightarrow A=\frac{4}{3}$，$f=x^2\Rightarrow 2Ax_2^2=\frac{16}{15}\Rightarrow x_2^2=\frac{2}{5}$，且 $f=x, x^3$ 自动成立，殊途同归。）<br/>
            所求两点 Gauss 求积公式为：
            $$\int_{-1}^1 f(x)(1+x^2)dx \approx \mathbf{\frac{4}{3}\left[f\!\left(-\sqrt{\frac{2}{5}}\right) + f\!\left(\sqrt{\frac{2}{5}}\right)\right]}$$</p>
            <p><strong>步骤 3：验证最高代数精度并推导误差公式</strong><br/>
            • 代入 $f(x)=x^2$：左 $=M_2=\frac{16}{15}$，右 $=\frac{4}{3}(\frac{2}{5}+\frac{2}{5})=\frac{16}{15}$（精确）；<br/>
            • 代入 $f(x)=x^3$：左 $=0$，右 $=0$（精确）；<br/>
            • 代入 $f(x)=x^4$：左 $=M_4=\dfrac{24}{35}$，右 $=\dfrac{4}{3}\left(\dfrac{4}{25}+\dfrac{4}{25}\right)=\dfrac{32}{75} \neq \dfrac{24}{35}$。<br/>
            故最高代数精度为 <strong>$3$ 阶</strong>。由 Gauss 余项定理，存在 $\eta\in(-1,1)$ 使 $E(f) = \dfrac{f^{(4)}(\eta)}{4!}\int_{-1}^1 (1+x^2)\varphi_2^2(x)dx = K f^{(4)}(\eta)$。<br/>
            代入 $f(x)=x^4$（$f^{(4)}\equiv 24$）：
            $$24K = E(x^4) = \frac{24}{35} - \frac{32}{75} = \frac{360 - 224}{525} = \frac{136}{525} \implies K = \frac{136}{24\times 525} = \frac{17}{1575}$$
            因此误差公式为：
            $$\mathbf{E(f) = \frac{17}{1575}f^{(4)}(\eta)},\qquad \eta\in(-1,1)$$</p>`,
          rubric: ['算出各阶矩并求得正交多项式 φ2=x²-2/5 及节点 ±√(2/5)（4分）', '求出求积系数 A=B=4/3 并写出完整公式（2分）', '确定最高代数精度为 3 阶（1分）', '精确计算 E(x⁴)=136/525 并推出误差 (17/1575)f^(4)(η)（3分）']
        },
        {
          id: 'e2010-s5', type: 'short', label: '七、（10分 · Ch7 迭代发散判别与松弛改善）', score: 10, tags: ['松弛加速法'],
          question: R`方程 $x^3-3x+1=0$ 在 $1.5$ 附近有根 $x^*$，讨论 $x_{k+1}=\frac{1}{3}(x_k^3+1)$ 收敛性并改善之。`,
          hint: R`先算 $\varphi'(x)=x^2 \implies \varphi'(1.5)=9/4>1$ 证发散，再取松弛因子 $\lambda=9/4$ 构造 $\psi(x)$！`,
          solution: R`
            <p><strong>步骤 1：定位含根小区间并求迭代函数导数</strong><br/>
            令 $f(x)=x^3-3x+1$，计算端点值：
            $$f(1.5) = 3.375 - 4.5 + 1 = -0.125 \lt 0,\qquad f(1.6) = 4.096 - 4.8 + 1 = 0.296 > 0$$
            故方程在 $(1.5, 1.6)$ 内存在实根 $x^*\approx 1.5321$（位于 $[1.4, 1.6]$ 内）。<br/>
            原迭代函数为 $\varphi(x) = \dfrac{1}{3}(x^3+1)$，求导得：
            $$\varphi'(x) = x^2$$</p>
            <p><strong>步骤 2：证明原迭代在 $x^*$ 附近发散</strong><br/>
            在含根区间 $[1.4, 1.6]$ 上，恒有 $|\varphi'(x)| = x^2 \ge 1.4^2 = 1.96 > 1$（且在根处 $|\varphi'(x^*)| = (x^*)^2 > 1.5^2 = 2.25 > 1$）。<br/>
            由 Lagrange 中值定理，对任意 $x_k\in[1.4, 1.6]\;(x_k\neq x^*)$，存在 $\xi_k$ 介于 $x_k$ 与 $x^*$ 之间使：
            $$|x_{k+1} - x^*| = |\varphi(x_k) - \varphi(x^*)| = |\varphi'(\xi_k)|\cdot|x_k - x^*| \ge 1.96|x_k - x^*| > |x_k - x^*|$$
            误差每步严格放大，因此原迭代格式在 $1.5$ 附近<strong>不收敛（发散）</strong>。</p>
            <p><strong>步骤 3：利用松弛法改善格式并验证收敛性</strong><br/>
            引入松弛因子 $\lambda$，构造等价迭代函数 $\psi(x) = \dfrac{\varphi(x) - \lambda x}{1 - \lambda}$。取 $\lambda = \varphi'(1.5) = (1.5)^2 = \dfrac{9}{4}$，使 $\psi'(1.5)=0$：
            $$\psi(x) = \frac{\dfrac{1}{3}(x^3+1) - \dfrac{9}{4}x}{1 - \dfrac{9}{4}} = \frac{\dfrac{4x^3+4-27x}{12}}{-\dfrac{5}{4}} = \mathbf{\frac{27x - 4x^3 - 4}{15}}$$
            <strong>验证收敛性</strong>：对 $\psi(x)$ 求导得：
            $$\psi'(x) = \frac{27 - 12x^2}{15} = \frac{9 - 4x^2}{5}$$
            在 $x=1.5$ 处 $\psi'(1.5)=0$；在含根区间 $[1.4, 1.6]$ 上，$\psi'(x)$ 单调递减，端点值为：
            $$\psi'(1.4) = \frac{9 - 7.84}{5} = 0.232,\qquad \psi'(1.6) = \frac{9 - 10.24}{5} = -0.248$$
            故在 $[1.4, 1.6]$ 上恒有 $|\psi'(x)| \le 0.248 \lt 1$（在真根处 $|\psi'(x^*)|\approx 0.078 \ll 1$）。因此改善后的迭代格式：
            $$\mathbf{x_{k+1} = \frac{27x_k - 4x_k^3 - 4}{15}}$$
            从初值 $x_0=1.5$ 出发<strong>必快速收敛</strong>于 $x^*$。</p>`,
          rubric: ['定位根区间并求导 φ\'(x)=x²（2分）', '由含根邻域 |φ\'(x)|>1 及中值定理严格证原迭代发散（3分）', '取松弛因子 λ=φ\'(1.5)=9/4 并化简得 ψ(x)=(27x-4x³-4)/15（3分）', '求导验证 ψ\'(1.5)=0 及 |ψ\'(x)|<1 证明收敛（2分）']
        },
        {
          id: 'e2010-s6', type: 'short', label: '八、（10分 · Ch9 待定系数多步法）', score: 10, tags: ['ODE待定系数法'],
          question: R`求 $y_{n+1}=Ay_n+By_{n-1}+Cf_{n-2}+Df_n$ 的最高精度系数 $A,B,C,D$、局部截断误差与阶数。`,
          hint: R`令 $t_n=0$，代入 $y(t)=1, t, t^2, t^3$ 建立 4 方程组求解 $A,B,C,D$，再代入 $t^4$ 定误差！`,
          solution: R`
            <p><strong>步骤 1：建立待定系数线性方程组</strong><br/>
            定义线性差分算子：
            $$L[y(t_n);h] = y(t_{n+1}) - A y(t_n) - B y(t_{n-1}) - C y'(t_{n-2}) - D y'(t_n)$$
            共有 $4$ 个待定系数 $A, B, C, D$。不失一般性取 $t_n=0$，则 $t_{n+1}=h,\; t_n=0,\; t_{n-1}=-h,\; t_{n-2}=-2h$。<br/>
            依次代入测试函数 $y(t)=1, t, t^2, t^3$ 并令 $L[y;h]=0$（注意本题 $C, D$ 外面没有提出 $h$，故 $C, D$ 本身含因子 $h$）：<br/>
            • $y(t)=1$（$y'=0$）：
            $$1 - A - B = 0 \implies A + B = 1 \qquad (1)$$
            • $y(t)=t$（$y'=1$）：
            $$h - 0 - B(-h) - C - D = 0 \implies -Bh + C + D = h \qquad (2)$$
            • $y(t)=t^2$（$y'=2t$）：
            $$h^2 - 0 - B(-h)^2 - C\cdot 2(-2h) - D\cdot 0 = 0 \implies (1-B)h^2 + 4Ch = 0 \implies Bh - 4C = h \qquad (3)$$
            • $y(t)=t^3$（$y'=3t^2$）：
            $$h^3 - 0 - B(-h)^3 - C\cdot 3(-2h)^2 - D\cdot 0 = 0 \implies (1+B)h^3 - 12Ch^2 = 0 \implies -Bh + 12C = h \qquad (4)$$</p>
            <p><strong>步骤 2：求解系数 $A, B, C, D$</strong><br/>
            • 将 $(3)$ 式与 $(4)$ 式相加消去 $B$：
            $$8C = 2h \implies \mathbf{C = \frac{1}{4}h}$$
            • 将 $C=\frac{1}{4}h$ 代入 $(3)$ 式：
            $$Bh = h + 4\left(\frac{1}{4}h\right) = 2h \implies \mathbf{B = 2}$$
            • 将 $B=2$ 代入 $(1)$ 式：
            $$A = 1 - B = 1 - 2 = \mathbf{-1}$$
            • 将 $B=2,\; C=\frac{1}{4}h$ 代入 $(2)$ 式：
            $$D = h + Bh - C = h + 2h - \frac{1}{4}h = \mathbf{\frac{11}{4}h}$$
            故所求多步法公式为：
            $$\mathbf{y_{n+1} = -y_n + 2y_{n-1} + \frac{h}{4}\big(f_{n-2} + 11f_n\big)}$$</p>
            <p><strong>步骤 3：求局部截断误差主项并确定方法阶数</strong><br/>
            将 $y(t)=t^4$（$y'(t)=4t^3,\; y^{(4)}(t)=4!=24$）代入算子 $L[y;h]$：
            $$L[t^4;h] = h^4 - (-1)(0) - 2(-h)^4 - \frac{1}{4}h\cdot 4(-2h)^3 - \frac{11}{4}h\cdot 0$$
            $$= h^4 - 2h^4 - h(-8h^3) = -h^4 + 8h^4 = 7h^4 \neq 0$$
            由此得局部截断误差（在 $t_n$ 处 Taylor 展开主项）：
            $$R_{n+1} = \frac{L[t^4;h]}{4!}y^{(4)}(\xi) = \mathbf{\frac{7}{24}h^4 y^{(4)}(\xi)}\quad\left(\text{即 }\frac{7}{24}h^4 y^{(4)}(t_n) + O(h^5)\right)$$
            因为局部截断误差为 $O(h^{3+1}) = O(h^4)$，所以该方法为 <strong>3 阶</strong>（显式 3 步）线性多步法。</p>`,
          rubric: ['正确写出 y=1, t, t², t³ 对应的 4 个线性方程（3分）', '准确解出 A=-1, B=2, C=h/4, D=11h/4（3分）', '代入 y=t⁴ 计算出 L[t⁴;h]=7h⁴（2分）', '正确给出局部截断误差 (7/24)h⁴y^(4)(ξ) 并指出方法阶数为 3 阶（2分）']
        }
      ]
    },

    // ==================== 2011年12月23日 ====================
    {
      id: 'exam-2011',
      year: 2011,
      sortKey: 2011.12,
      yearBadge: '2011',
      era: '2010-2016',
      title: '2011年12月23日《计算方法 B》真题',
      subtitle: '来源：《2001–2019真题.pdf》P62–P65 · 选择填空 + 填空 + 6道简答',
      examDate: '2011年12月23日',
      hasOfficialAns: false,
      hasLegacyTopic: false,
      part1Title: '一、选择填空（16分） & 二、填空题（24分）',
      part2Title: '三、简答题（共 6 题，每题 10 分，共 60 分）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2011-c1', type: 'fill', label: '选填 1–6（概念综合，14空）', score: 16, tags: ['概念综合', '绝对稳定域', '收敛速度'],
          question: R`【选择填空汇总】<br/>
          (1) 误差四类（选 B: 模型/数据/截断/计算误差）是指 ______（F: 近似值与真实值）之差；<br/>
          (2) 绝对稳定域（$y'=\lambda y$）：后退 Euler 为 ______，显式 Euler 为 ______（注：原卷选项漏印 $-2 \lt \lambda h \lt 0$），中点法为 ______；<br/>
          (3) Lagrange 基函数 $l_i(x_j)\;(i\neq j)=$ ______，$\sum_{k=0}^n l_k(x)=$ ______；<br/>
          (5) 单根时简单迭代 ______ 收敛、牛顿法 ______ 收敛；重根时牛顿法至少 ______ 收敛；<br/>
          (6) $x^{(k+1)}=Gx^{(k)}+d$ 收敛充分条件 ______，充要条件 ______；严格对角占优时 ______ 收敛；对称正定时 ______ 收敛。`,
          answerDisplay: '(1) B, F；(2) $\\lambda h \\lt 0$ 或 $\\lambda h>2$（B），$-2 \\lt \\lambda h \\lt 0$，$\\varnothing$（F）；(3) $0$，$1$；(5) 线性，二阶，线性；(6) $\\|G\\| \\lt 1$，$\\rho(G) \\lt 1$，Jacobi与GS，Gauss-Seidel',
          accept: ['b,f'],
          solution: R`<strong>逐题逐空严密解析</strong>：<br/>
          • <strong>(1) 误差分类与定义</strong>：数值计算的四大误差来源为<strong>模型误差、观测（数据）误差、截断误差、舍入（计算）误差</strong>（选 B）；绝对误差定义为<strong>近似值与真实值之差</strong>（$e = x - x^*$ 或 $x^*-x$，选 F）。<br/>
          • <strong>(2) 三种 ODE 方法的绝对稳定域推导</strong>（模型方程 $y'=\lambda y,\; \lambda \lt 0$，令 $\bar{h}=\lambda h$）：<br/>
            — <strong>后退（隐式）Euler</strong>：$y_{n+1}=y_n+\lambda h y_{n+1} \implies y_{n+1}=\dfrac{1}{1-\lambda h}y_n$，要求 $\left|\dfrac{1}{1-\lambda h}\right| \lt 1 \iff |1-\lambda h| > 1 \implies \mathbf{\lambda h \lt 0\text{ 或 }\lambda h > 2}$（特别地对全部 $\lambda \lt 0,\; h>0$ 无条件稳定！）；<br/>
            — <strong>显式（前进）Euler</strong>：$y_{n+1}=(1+\lambda h)y_n$，要求 $|1+\lambda h| \lt 1 \implies \mathbf{-2 \lt \lambda h \lt 0}$（原卷 A 选项错印成 $0 \lt \lambda h \lt 2$）；<br/>
            — <strong>中点法</strong>（2 步显式 $y_{n+1}=y_{n-1}+2hf_n$）：特征方程 $r^2 - 2(\lambda h)r - 1 = 0$，由韦达定理两根之积 $r_1 r_2 = -1$，故对任意实数 $\lambda h \lt 0$ 必有一根满足 $|r| > 1$（仅 $\lambda h=0$ 时 $|r_1|=|r_2|=1$），因此实轴上的绝对稳定域为<strong>空集 $\varnothing$</strong>。<br/>
          • <strong>(3) Lagrange 基函数性质</strong>：由定义 $l_i(x_j)=\delta_{ij}$，故 $i\neq j$ 时为 <strong>$0$</strong>；对常数函数 $f(x)\equiv 1$ 作插值恒等还原，故 $\sum_{k=0}^n l_k(x)\equiv \mathbf{1}$。<br/>
          • <strong>(5) 非线性方程迭代收敛阶</strong>：单根时，一般简单迭代（$\varphi'(x^*)\neq 0$）为<strong>线性（1 阶）</strong>收敛；牛顿法（$\psi'(x^*)=0,\; \psi''(x^*)=\frac{f''(x^*)}{f'(x^*)}$）至少<strong>二阶（平方）</strong>收敛；当 $x^*$ 为 $m\ge 2$ 重根时，牛顿法迭代导数 $\psi'(x^*)=1-\frac{1}{m}\neq 0$，退化为<strong>线性（1 阶）</strong>收敛。<br/>
          • <strong>(6) 线性方程组迭代收敛条件</strong>：充分条件为存在某种算子范数使 $\mathbf{\|G\| \lt 1}$；充要条件为谱半径 $\mathbf{\rho(G) \lt 1}$；当 $A$ 严格对角占优时，<strong>Jacobi 与 Gauss-Seidel 均收敛</strong>；当 $A$ 对称正定时，<strong>Gauss-Seidel 必收敛</strong>（而 Jacobi 不一定收敛）。`
        },
        {
          id: 'e2011-f1', type: 'fill', label: '填空 1（6分）', score: 6, tags: ['Ch6 Newton-Cotes', 'Gauss求积'],
          question: R`具有 5 个等距节点的求积公式（Cotes $n=4$）代数精度是 ______，相同节点数构造 ______ 求积公式最高可达 ______ 阶代数精度。`,
          answerDisplay: '$5$，Gauss（高斯），$9$',
          accept: ['5,gauss,9', '5,高斯,9'],
          solution: R`<strong>逐空详析</strong>：<br/>
          ① 5 个等距节点对应 $n=4$ 阶 Newton-Cotes（即 Cotes）求积公式。一般地，$n$ 阶 Newton-Cotes 公式当 $n$ 为奇数时代数精度为 $n$，当 $n$ 为偶数时因节点对称多获 1 阶，代数精度为 $n+1$；此处 $n=4$ 为偶数，故代数精度为 $4+1=\mathbf{5}$ 阶。<br/>
          ② 同样用 $5$ 个节点（此时 $n+1=5$），通过同时优化节点位置与权重构造 <strong>Gauss（高斯）</strong>型求积公式，共有 $2\times 5 = 10$ 个自由参数，最高可达 $2\times 5 - 1 = \mathbf{9}$ 阶代数精度！`
        },
        {
          id: 'e2011-f2', type: 'fill', label: '填空 2（4分）', score: 4, tags: ['Ch5 正交多项式'],
          question: R`在 $[0,1]$ 上关于权 $\rho(x)=x$ 的首一正交多项式族，$\varphi_{-1}=0,\; \varphi_0=1$，则 $\varphi_1(x)=\underline{\qquad}$，$\displaystyle\int_0^1 x^2\varphi_5(x)dx=\underline{\quad}$。`,
          answerDisplay: '$x - \\frac{2}{3}$，$0$',
          accept: ['x-2/3,0'],
          solution: R`<strong>逐空详析</strong>：<br/>
          定义带权内积 $(f,g) = \int_0^1 x f(x)g(x)dx$。<br/>
          ① <strong>求 $\varphi_1(x)$</strong>：设首一一次多项式 $\varphi_1(x) = x - \alpha_1$，由正交性 $(\varphi_1, \varphi_0) = 0$ 得：
          $$\alpha_1 = \frac{(x\varphi_0, \varphi_0)}{(\varphi_0, \varphi_0)} = \frac{\int_0^1 x^2 dx}{\int_0^1 x dx} = \frac{1/3}{1/2} = \frac{2}{3} \implies \mathbf{\varphi_1(x) = x - \frac{2}{3}}$$
          ② <strong>求 $\int_0^1 x^2\varphi_5(x)dx$</strong>：将积分写成带权内积形式：
          $$\int_0^1 x^2\varphi_5(x)dx = \int_0^1 \underbrace{x}_{\rho(x)}\cdot \underbrace{x}_{p(x)}\cdot \varphi_5(x)dx = (x,\; \varphi_5)$$
          因为 $\varphi_5(x)$ 与任意次数 $\lt 5$ 的多项式正交，而 $\deg(x)=1 \lt 5$，故该积分恒为 <strong>$0$</strong>！`
        },
        {
          id: 'e2011-f3', type: 'fill', label: '填空 3（4分）', score: 4, tags: ['Ch1 有效数字'],
          question: R`$\pi=3.1415926535\dots$，具有 5 位有效数字的近似值为 ______，具有 6 位有效数字的近似值为 ______。`,
          answerDisplay: '$3.1416$（$0.31416\\mathrm{E}1$），$3.14159$（$0.314159\\mathrm{E}1$）',
          accept: ['3.1416,3.14159', '0.31416e1,0.314159e1'],
          solution: R`<strong>逐空详析</strong>：<br/>
          对 $\pi = 3.1415926535\dots$ 按四舍五入规则截断（保证 $|x-\pi|\le 0.5\times 10^{1-n}$）：<br/>
          ① 保留 5 位有效数字：第 6 位为 $9 \ge 5$ 进 1，得 $\mathbf{3.1416}$（$|3.1416-\pi|\approx 7.35\times 10^{-6} \le 0.5\times 10^{-4}$）；<br/>
          ② 保留 6 位有效数字：第 7 位为 $2 \lt 5$ 舍去，得 $\mathbf{3.14159}$（$|3.14159-\pi|\approx 2.65\times 10^{-6} \le 0.5\times 10^{-5}$）。`
        },
        {
          id: 'e2011-f4', type: 'fill', label: '填空 4（4分）', score: 4, tags: ['Ch6 高阶Cotes不稳定'],
          question: R`Newton-Cotes 公式当 $n>10$（实际 $n\ge 8$）时不宜采用，主要原因是 ______，为获高精度可采用 ______。`,
          answerDisplay: '出现负求积系数导致数值不稳定（高次等距插值龙格现象），复化求积公式',
          accept: ['不稳定,复化求积公式'],
          solution: R`<strong>逐空详析</strong>：<br/>
          ① <strong>原因</strong>：当 $n\ge 8$（$n=9$ 除外，当 $n\ge 10$ 全然如此）时，Newton-Cotes 求积系数 $C_k^{(n)}$ 开始出现<strong>负数</strong>且 $\sum_{k=0}^n |C_k^{(n)}|\to\infty$，一方面造成舍入误差急剧放大导致<strong>数值不稳定</strong>，另一方面高次等距多项式插值存在 <strong>Runge 现象</strong>，无法保证收敛。<br/>
          ② <strong>改进措施</strong>：工程与数值计算中采用<strong>复化求积公式</strong>（如复化梯形、复化 Simpson，将区间细分后在每个小子区间用低阶公式，既保证系数全正稳定又易通过加密步长达到任意高精度），或采用 Gauss 型求积 / Romberg 积分。`
        },
        {
          id: 'e2011-f5', type: 'fill', label: '填空 5（2分）', score: 2, tags: ['Ch4 差商'],
          question: R`若 $f(x)=(x-x_0)(x-x_1)\cdots(x-x_n)$（节点互异），则当 $p\le n$ 时，$f[x_0,x_1,\dots,x_p]=\underline{\quad}$。`,
          answerDisplay: '$0$',
          accept: ['0'],
          solution: R`<strong>详析</strong>：<br/>
          由差商与函数值的线性表示公式：$f[x_0,x_1,\dots,x_p] = \displaystyle\sum_{k=0}^p \frac{f(x_k)}{\prod_{j\neq k}(x_k-x_j)}$。<br/>
          因为当 $p\le n$ 时，$x_0, x_1, \dots, x_p$ 全部都是 $f(x)$ 的根，即对一切 $k=0,1,\dots,p$ 均有 $f(x_k)=0$，故求和结果恒为 <strong>$0$</strong>！`
        },
        {
          id: 'e2011-f6', type: 'fill', label: '填空 6（4分）', score: 4, tags: ['Ch2 LU分解'],
          question: R`若 $A=\begin{bmatrix}2&3&3\\4&8&7\\-2&1&5\end{bmatrix}=\begin{bmatrix}1&0&0\\2&1&0\\-1&a&1\end{bmatrix}\begin{bmatrix}2&3&3\\0&b&1\\0&0&6\end{bmatrix}$，则 $a=\underline{\quad},\; b=\underline{\quad}$。`,
          answerDisplay: '$a=2,\\; b=2$',
          accept: ['2,2'],
          solution: R`<strong>逐空详析</strong>：<br/>
          按矩阵乘法 $A = LU$ 逐元素比较等式两边：<br/>
          ① 比较 $(2,2)$ 元素：$2\times 3 + 1\times b + 0\times 0 = 8 \implies 6 + b = 8 \implies \mathbf{b = 2}$；<br/>
          ② 比较 $(3,2)$ 元素：$(-1)\times 3 + a\times b + 1\times 0 = 1 \implies -3 + 2a = 1 \implies 2a = 4 \implies \mathbf{a = 2}$。<br/>
          ③ 核验 $(3,3)$ 元素：$(-1)\times 3 + a\times 1 + 1\times 6 = -3 + 2 + 6 = 5 = a_{33}$，完全吻合！`
        }
      ],
      shortQuestions: [
        {
          id: 'e2011-s1', type: 'short', label: '简答 1（10分 · Ch6 Gauss 求积正交性质三问证明）', score: 10, tags: ['Gauss型求积', '正交证明'],
          question: R`设 $\{\varphi_k\}$ 是 $[a,b]$ 上带权 $\rho(x)$ 的正交多项式族，$x_1,\dots,x_{n+1}$ 为 $\varphi_{n+1}$ 的零点，$l_j(x)$ 为对应 Lagrange 基函数，$\int_a^b \rho(x)f(x)dx \approx \sum_{i=1}^{n+1}A_i f(x_i)$ 为 Gauss 求积公式。证明：<br/>(1) $0\le k,j\le n,\; k\neq j$ 时，$\sum_{i=1}^{n+1}A_i\varphi_k(x_i)\varphi_j(x_i)=0$；<br/>(2) $k\neq j$ 时，$\int_a^b \rho(x)l_k(x)l_j(x)dx=0$；<br/>(3) $\sum_{i=1}^{n+1}\int_a^b \rho(x)l_i^2(x)dx=\int_a^b \rho(x)dx$。`,
          hint: R`核心武器：$(n+1)$ 点 Gauss 公式对次数 $\le 2n+1$ 的多项式严格精确成立！而 $\varphi_k\varphi_j$、$l_k l_j$、$l_i^2$ 的次数全都不超过 $2n \lt 2n+1$！`,
          solution: R`
            <p><strong>前置核心定理</strong>：<br/>
            因为 $x_1,\dots,x_{n+1}$ 是 $(n+1)$ 次带权正交多项式 $\varphi_{n+1}(x)$ 的全部零点，故 $(n+1)$ 点 Gauss 求积公式 $\displaystyle\int_a^b \rho(x)f(x)dx \approx \sum_{i=1}^{n+1}A_i f(x_i)$ 具有 <strong>$2n+1$ 阶代数精度</strong>，即对任意次数 $\le 2n+1$ 的多项式 $P(x)$ 均有精确等式：
            $$\int_a^b \rho(x)P(x)dx = \sum_{i=1}^{n+1} A_i P(x_i)$$</p>
            <p><strong>(1) 证明离散正交性 $\displaystyle\sum_{i=1}^{n+1} A_i\varphi_k(x_i)\varphi_j(x_i) = 0$（$0\le k,j\le n,\; k\neq j$）</strong><br/>
            令 $P(x) = \varphi_k(x)\varphi_j(x)$。因为 $k\le n,\; j\le n$，故 $\deg(P) = k + j \le 2n \lt 2n+1$。<br/>
            由 $(n+1)$ 点 Gauss 求积公式对 $P(x)$ 精确成立，再结合 $\{\varphi_k\}$ 的带权正交性（$k\neq j$）：
            $$\sum_{i=1}^{n+1} A_i\varphi_k(x_i)\varphi_j(x_i) = \int_a^b \rho(x)\varphi_k(x)\varphi_j(x)dx = 0$$
            第 (1) 问证毕。</p>
            <p><strong>(2) 证明 Lagrange 基函数的带权正交性 $\displaystyle\int_a^b \rho(x)l_k(x)l_j(x)dx = 0$（$k\neq j$）</strong><br/>
            每个 Lagrange 插值基函数 $l_k(x)$ 是关于 $n+1$ 个节点的 $n$ 次多项式（$\deg(l_k)=n$），且满足 Kronecker 性质：
            $$l_k(x_i) = \delta_{ki} = \begin{cases}1, & i = k \\ 0, & i \neq k\end{cases}$$
            令 $Q(x) = l_k(x)l_j(x)$，其次数 $\deg(Q) = n + n = 2n \lt 2n+1$，故 Gauss 求积公式对 $Q(x)$ 精确成立：
            $$\int_a^b \rho(x)l_k(x)l_j(x)dx = \sum_{i=1}^{n+1} A_i l_k(x_i) l_j(x_i) = \sum_{i=1}^{n+1} A_i \delta_{ki}\delta_{ji}$$
            由于 $k\neq j$，对任意 $i\in\{1,\dots,n+1\}$ 不可能同时有 $i=k$ 与 $i=j$，故每一项 $\delta_{ki}\delta_{ji}=0$，从而：
            $$\int_a^b \rho(x)l_k(x)l_j(x)dx = 0$$
            第 (2) 问证毕。</p>
            <p><strong>(3) 证明 $\displaystyle\sum_{i=1}^{n+1}\int_a^b \rho(x)l_i^2(x)dx = \int_a^b \rho(x)dx$</strong><br/>
            对任意固定的 $i\in\{1,\dots,n+1\}$，多项式 $l_i^2(x)$ 的次数为 $2n \lt 2n+1$，由 Gauss 公式精确性及 $l_i(x_m)=\delta_{im}$ 得：
            $$\int_a^b \rho(x)l_i^2(x)dx = \sum_{m=1}^{n+1} A_m l_i^2(x_m) = A_i \cdot 1^2 = A_i$$
            （此式同时证明了 Gauss 求积系数恒正：$A_i = \int_a^b \rho(x)l_i^2(x)dx > 0$！）<br/>
            将上式对 $i=1,2,\dots,n+1$ 求和，并利用 Gauss 公式对 $f(x)\equiv 1$（次数 $0 \le 2n+1$）精确成立：
            $$\sum_{i=1}^{n+1}\int_a^b \rho(x)l_i^2(x)dx = \sum_{i=1}^{n+1} A_i = \int_a^b \rho(x)\cdot 1\,dx = \int_a^b \rho(x)dx$$
            第 (3) 问证毕！</p>`,
          rubric: ['明确指出 (n+1) 点 Gauss 求积公式对次数 ≤2n+1 的多项式精确成立（1分）', '第 (1) 问：说明 deg(φkφj)≤2n<2n+1 并结合正交性得证（3分）', '第 (2) 问：说明 deg(lklj)=2n<2n+1 并结合 lk(xi)=δki 得证（3分）', '第 (3) 问：先证 ∫ρli²dx=Ai，再求和并取 f≡1 完成证明（3分）']
        },
        {
          id: 'e2011-s2', type: 'short', label: '简答 2（10分 · Ch4 反插值求根）', score: 10, tags: ['反插值法'],
          question: R`已知 $f(x)=0$ 在 $[1,4]$ 有单根，且 $(1,-10),\;(2,-2),\;(3,20),\;(4,60)$，求该根的近似值。`,
          hint: R`把 $y$ 当节点构造 3 次 Lagrange 反插值 $L(y)$，计算 $L(0)$！`,
          solution: R`
            <p><strong>步骤 1：建立 3 次 Lagrange 反插值公式</strong><br/>
            由于 $f(x)$ 在 $[1,4]$ 上有单根且表列函数值严格单调递增（$y_0=-10 \lt y_1=-2 \lt y_2=20 \lt y_3=60$），故反函数 $x = f^{-1}(y)$ 存在，方程 $f(x)=0$ 的根即 $x^* = f^{-1}(0)$。<br/>
            以 $y_i$ 为自变量节点、$x_i$ 为函数值构造 3 次 Lagrange 反插值多项式 $L_3(y)$：
            $$L_3(y) = \sum_{k=0}^3 x_k \prod_{j\neq k} \frac{y - y_j}{y_k - y_j}$$
            代入 $y=0$ 即可得近似根 $x^* \approx L_3(0)$。</p>
            <p><strong>步骤 2：逐项精确计算 4 个反插值基函数在 $y=0$ 处的数值</strong><br/>
            节点对应关系：$(y_0,x_0)=(-10,1),\; (y_1,x_1)=(-2,2),\; (y_2,x_2)=(20,3),\; (y_3,x_3)=(60,4)$。<br/>
            • <strong>第 1 项（$k=0,\; x_0=1,\; y_0=-10$）</strong>：
            $$T_0 = 1\cdot\frac{(0-(-2))(0-20)(0-60)}{(-10-(-2))(-10-20)(-10-60)} = 1\cdot\frac{(2)(-20)(-60)}{(-8)(-30)(-70)} = \frac{2400}{-16800} = -\frac{1}{7}$$
            • <strong>第 2 项（$k=1,\; x_1=2,\; y_1=-2$）</strong>：
            $$T_1 = 2\cdot\frac{(0-(-10))(0-20)(0-60)}{(-2-(-10))(-2-20)(-2-60)} = 2\cdot\frac{(10)(-20)(-60)}{(8)(-22)(-62)} = \frac{24000}{10912} = \frac{750}{341}$$
            • <strong>第 3 项（$k=2,\; x_2=3,\; y_2=20$）</strong>：
            $$T_2 = 3\cdot\frac{(0-(-10))(0-(-2))(0-60)}{(20-(-10))(20-(-2))(20-60)} = 3\cdot\frac{(10)(2)(-60)}{(30)(22)(-40)} = \frac{-3600}{-26400} = \frac{3}{22}$$
            • <strong>第 4 项（$k=3,\; x_3=4,\; y_3=60$）</strong>：
            $$T_3 = 4\cdot\frac{(0-(-10))(0-(-2))(0-20)}{(60-(-10))(60-(-2))(60-20)} = 4\cdot\frac{(10)(2)(-20)}{(70)(62)(40)} = \frac{-1600}{173600} = -\frac{2}{217}$$</p>
            <p><strong>步骤 3：通分求和并给出近似根</strong><br/>
            分母最小公倍数为 $\mathrm{lcm}(7,\; 341,\; 22,\; 217) = 2\times 7\times 11\times 31 = 4774$：
            $$L_3(0) = -\frac{1}{7} + \frac{750}{341} + \frac{3}{22} - \frac{2}{217} = \frac{-682 + 10500 + 651 - 44}{4774} = \mathbf{\frac{10425}{4774} \approx 2.1837}$$
            （或小数相加核验：$-0.14286 + 2.19941 + 0.13636 - 0.00922 = 2.18369 \approx \mathbf{2.1837}$。）<br/>
            <em>（附注：若考场上先观察变号区间 $(2,3)$ 仅用两点 $(2,-2),(3,20)$ 做线性反插值，则得 $2+\frac{2}{22}\approx 2.0909$；充分利用全部 4 个数据点做 3 次反插值精度更高，结果为 $2.1837$。）</em></p>`,
          rubric: ['说明反插值思想并正确写出 3 次 Lagrange 反插值公式 L3(0)（3分）', '4 项基函数值 -1/7, 750/341, 3/22, -2/217 逐项算准（4分）', '正确汇总求出近似根 10425/4774 ≈ 2.1837（3分）']
        },
        {
          id: 'e2011-s3', type: 'short', label: '简答 3（10分 · Ch6 5点等距数值积分）', score: 10, tags: ['复化Simpson', 'Cotes公式'],
          question: R`根据数据表计算 $I=\displaystyle\int_1^{1.8} f(x)dx$ 的尽可能准确的近似值：
          <table class="data-table" style="max-width:440px;"><thead><tr><th>$x$</th><th>$1.0$</th><th>$1.2$</th><th>$1.4$</th><th>$1.6$</th><th>$1.8$</th></tr></thead><tbody><tr><td>$f(x)$</td><td>$-0.4658$</td><td>$1.1070$</td><td>$2.5366$</td><td>$2.9859$</td><td>$2.1906$</td></tr></tbody></table>`,
          hint: R`5 个等距点（$h=0.2$）可直接用 4 阶 Cotes 公式（代数精度 5！），也可用复化 Simpson（代数精度 3）！`,
          solution: R`
            <p><strong>数据特征分析</strong>：<br/>
            积分区间 $[a,b]=[1.0, 1.8]$，长度 $b-a=0.8$，共有 $5$ 个等距节点（$n=4$ 等分），步长 $h=0.2$。为获得<strong>尽可能准确</strong>的近似值，优先选用 <strong>4 阶 Cotes 公式（代数精度高达 5 阶）</strong>；亦可给出复化 Simpson 公式（代数精度 3 阶）对照验证。</p>
            <p><strong>方法一（首选：4 阶 Cotes 公式，代数精度 5 阶）</strong><br/>
            $n=4$ 的 Cotes 求积系数为 $C_0^{(4)}=\frac{7}{90},\; C_1^{(4)}=\frac{32}{90},\; C_2^{(4)}=\frac{12}{90},\; C_3^{(4)}=\frac{32}{90},\; C_4^{(4)}=\frac{7}{90}$，公式为：
            $$C_4 = \frac{b-a}{90}\big[7f(x_0) + 32f(x_1) + 12f(x_2) + 32f(x_3) + 7f(x_4)\big]$$
            逐项计算加权乘积：<br/>
            • $7 f(1.0) = 7 \times (-0.4658) = -3.2606$；<br/>
            • $32 f(1.2) = 32 \times 1.1070 = 35.4240$；<br/>
            • $12 f(1.4) = 12 \times 2.5366 = 30.4392$；<br/>
            • $32 f(1.6) = 32 \times 2.9859 = 95.5488$；<br/>
            • $7 f(1.8) = 7 \times 2.1906 = 15.3342$。<br/>
            求和并乘以系数 $\dfrac{0.8}{90}$：
            $$\text{加权和} = -3.2606 + 35.4240 + 30.4392 + 95.5488 + 15.3342 = 173.4856$$
            $$I \approx C_4 = \frac{0.8}{90} \times 173.4856 = \frac{138.78848}{90} \approx \mathbf{1.5421}$$</p>
            <p><strong>方法二（备选对照：复化 Simpson 公式，$m=2$ 段，步长 $h=0.2$，代数精度 3 阶）</strong><br/>
            将 $[1.0, 1.8]$ 分为 $[1.0, 1.4]$ 与 $[1.4, 1.8]$ 两段应用 Simpson 公式：
            $$S_2 = \frac{h}{3}\big[f(x_0) + 4f(x_1) + 2f(x_2) + 4f(x_3) + f(x_4)\big]$$
            逐项计算加权和：
            $$-0.4658 + 4(1.1070) + 2(2.5366) + 4(2.9859) + 2.1906$$
            $$= -0.4658 + 4.4280 + 5.0732 + 11.9436 + 2.1906 = 23.1696$$
            $$I \approx S_2 = \frac{0.2}{3} \times 23.1696 = \frac{4.63392}{3} \approx \mathbf{1.5446}$$
            <em>综上：4 阶 Cotes 公式具有 5 阶代数精度，给出的最准确近似值为 $\mathbf{1.5421}$。</em></p>`,
          rubric: ['识别 5 等距节点 h=0.2 并选用 4 阶 Cotes 公式（或复化 Simpson）（4分）', '逐项计算各加权乘积与总和无误（4分）', '精确算出最终近似积分值 1.5421（复化 Simpson 1.5446）（2分）']
        },
        {
          id: 'e2011-s4', type: 'short', label: '简答 4（10分 · Ch6 带导数求积定 λ 与误差）', score: 10, tags: ['待定系数求积'],
          question: R`确定 $\displaystyle\int_0^h f(x)dx \approx \frac{h}{2}[f(0)+f(h)] + \lambda h^2[f'(0)-f'(h)]$ 中的 $\lambda$ 使代数精度最高，求代数精度与误差公式。`,
          hint: R`对 $1, x$ 自动成立，代入 $f(x)=x^2$ 秒出 $\lambda=\frac{1}{12}$！再验 $x^3$（成立）与 $x^4$（不成立）得误差 $\frac{h^5}{720}f^{(4)}(\xi)$！`,
          solution: R`
            <p><strong>步骤 1：检验低次幂函数并确定最优参数 $\lambda$</strong><br/>
            记误差泛函 $E(f) = \displaystyle\int_0^h f(x)dx - \frac{h}{2}\big[f(0)+f(h)\big] - \lambda h^2\big[f'(0)-f'(h)\big]$。<br/>
            依次代入单项式 $f(x)=1, x, x^2$：<br/>
            • $f(x)=1$（$f'=0$）：左 $=h$，右 $=\frac{h}{2}(1+1)+0 = h \implies E(1)=0$（对任意 $\lambda$ 自动成立）；<br/>
            • $f(x)=x$（$f'=1$）：左 $=\frac{h^2}{2}$，右 $=\frac{h}{2}(0+h)+\lambda h^2(1-1) = \frac{h^2}{2} \implies E(x)=0$（对任意 $\lambda$ 自动成立）；<br/>
            • $f(x)=x^2$（$f'=2x$）：令 $E(x^2)=0$：
            $$\int_0^h x^2 dx = \frac{h^3}{3} = \frac{h}{2}(0 + h^2) + \lambda h^2(0 - 2h) = \left(\frac{1}{2} - 2\lambda\right)h^3$$
            解得：$2\lambda = \dfrac{1}{2} - \dfrac{1}{3} = \dfrac{1}{6} \implies \mathbf{\lambda = \dfrac{1}{12}}$。<br/>
            此时求积公式为（带导数修正的梯形公式，即 Euler-Maclaurin 1 阶修正公式）：
            $$\int_0^h f(x)dx \approx \frac{h}{2}\big[f(0)+f(h)\big] + \frac{h^2}{12}\big[f'(0)-f'(h)\big]$$</p>
            <p><strong>步骤 2：逐阶检验确定最高代数精度</strong><br/>
            将 $\lambda=\frac{1}{12}$ 代入检验更高次幂：<br/>
            • 检验 $f(x)=x^3$（$f'=3x^2$）：
            $$\text{左} = \int_0^h x^3 dx = \frac{h^4}{4},\qquad \text{右} = \frac{h}{2}(0+h^3) + \frac{h^2}{12}(0-3h^2) = \frac{h^4}{2} - \frac{h^4}{4} = \frac{h^4}{4}$$
            左右相等，$E(x^3)=0$（因两端对称，白赚 1 阶精度！）。<br/>
            • 检验 $f(x)=x^4$（$f'=4x^3$）：
            $$\text{左} = \int_0^h x^4 dx = \frac{h^5}{5},\qquad \text{右} = \frac{h}{2}(0+h^4) + \frac{h^2}{12}(0-4h^3) = \frac{h^5}{2} - \frac{h^5}{3} = \frac{h^5}{6} \neq \frac{h^5}{5}$$
            故最高代数精度为 <strong>$3$ 阶</strong>。</p>
            <p><strong>步骤 3：推导误差（余项）公式</strong><br/>
            该公式实质是对两端点 $0, h$ 处满足 $H(0)=f(0), H'(0)=f'(0), H(h)=f(h), H'(h)=f'(h)$ 的三次 Hermite 插值多项式 $H_3(x)$ 在 $[0,h]$ 上积分所得！<br/>
            由于 Hermite 插值余项为 $f(x) - H_3(x) = \dfrac{f^{(4)}(\xi_x)}{4!}x^2(x-h)^2$，且 $x^2(x-h)^2 \ge 0$ 在 $[0,h]$ 上不变号，由积分中值定理，存在 $\xi\in(0,h)$ 使：
            $$E(f) = \int_0^h \frac{f^{(4)}(\xi_x)}{24}x^2(x-h)^2 dx = \frac{f^{(4)}(\xi)}{24}\int_0^h x^2(x-h)^2 dx$$
            直接计算系数（或用 $E(x^4) = 4!\cdot K$）：
            $$E(x^4) = \frac{h^5}{5} - \frac{h^5}{6} = \frac{h^5}{30} \implies K = \frac{h^5/30}{4!} = \frac{h^5}{720}$$
            （核验积分：$\int_0^h (x^4-2hx^3+h^2x^2)dx = \left(\frac{1}{5}-\frac{1}{2}+\frac{1}{3}\right)h^5 = \frac{h^5}{30}$，除以 $24$ 精确得 $\frac{h^5}{720}$。）<br/>
            因此误差公式为：
            $$\mathbf{E(f) = \frac{h^5}{720}f^{(4)}(\xi)},\qquad \xi\in(0,h)$$</p>`,
          rubric: ['验证 f=1, x 自动成立，代入 f=x² 解出 λ=1/12（4分）', '验证 f=x³ 成立而 f=x⁴ 不成立，确定最高代数精度为 3 阶（3分）', '结合 Hermite 余项定号性（或 Peano 核不变号）推出误差 E(f)=h⁵f^(4)(ξ)/720（3分）']
        },
        {
          id: 'e2011-s5', type: 'short', label: '简答 5（10分 · Ch9 Simpson 多步法推导）', score: 10, tags: ['Simpson多步法'],
          question: R`对 $y_{i+1}=y_{i-1}+(\alpha_1 y'_{i-1}+\alpha_2 y'_i+\alpha_3 y'_{i+1})h$：(1) 用数值积分法求 $\alpha_1,\alpha_2,\alpha_3$；(2) 该公式是几步几阶公式？求局部截断误差。`,
          hint: R`在 $[t_{i-1}, t_{i+1}]$ 上对 $y'(t)=f(t,y)$ 用 Simpson 求积公式！`,
          solution: R`
            <p><strong>(1) 用数值积分法推导系数 $\alpha_1, \alpha_2, \alpha_3$</strong><br/>
            将微分方程 $y'(t) = f(t, y(t))$ 两端在区间 $[t_{i-1},\; t_{i+1}]$ 上定积分（区间长度为 $t_{i+1}-t_{i-1}=2h$，中点为 $t_i$）：
            $$y(t_{i+1}) - y(t_{i-1}) = \int_{t_{i-1}}^{t_{i+1}} y'(t)\,dt$$
            对右端定积分在三个等距节点 $t_{i-1},\; t_i,\; t_{i+1}$ 上应用 <strong>Simpson 求积公式</strong>：
            $$\int_{t_{i-1}}^{t_{i+1}} y'(t)\,dt \approx \frac{t_{i+1}-t_{i-1}}{6}\big[y'(t_{i-1}) + 4y'(t_i) + y'(t_{i+1})\big] = \frac{2h}{6}\big(y'_{i-1} + 4y'_i + y'_{i+1}\big)$$
            $$= \left(\frac{1}{3}y'_{i-1} + \frac{4}{3}y'_i + \frac{1}{3}y'_{i+1}\right)h$$
            移项并与题给公式 $y_{i+1}=y_{i-1}+(\alpha_1 y'_{i-1}+\alpha_2 y'_i+\alpha_3 y'_{i+1})h$ 逐项对照，得：
            $$\mathbf{\alpha_1 = \frac{1}{3},\qquad \alpha_2 = \frac{4}{3},\qquad \alpha_3 = \frac{1}{3}}$$
            所求数值格式（Simpson 隐式多步法，亦称 Milne-Simpson 校正公式）为：
            $$y_{i+1} = y_{i-1} + \frac{h}{3}\big(f_{i-1} + 4f_i + f_{i+1}\big)$$</p>
            <p><strong>(2) 判定步数、阶数并给出局部截断误差</strong><br/>
            • <strong>步数</strong>：计算 $y_{i+1}$ 需用到前 2 步的值 $y_{i-1}$（即下标跨度 $(i+1)-(i-1)=2$），且右端含 $y'_{i+1}$，故为 <strong>2 步隐式</strong>线性多步法。<br/>
            • <strong>局部截断误差与阶数</strong>：设真解 $y(t)$ 足够光滑，则局部截断误差直接等于被积函数 $g(t)=y'(t)$ 在 $[t_{i-1}, t_{i+1}]$ 上的 Simpson 求积余项！<br/>
            回顾区间 $[a,b]$ 上（半区间长 $h=\frac{b-a}{2}$）Simpson 求积余项为 $-\dfrac{b-a}{180}h^4 g^{(4)}(\xi) = -\dfrac{h^5}{90}g^{(4)}(\xi)$。将 $b-a=2h$ 与 $g^{(4)}(t) = (y')^{(4)}(t) = y^{(5)}(t)$ 代入：
            $$E_{i+1} = y(t_{i+1}) - y(t_{i-1}) - \frac{h}{3}\big(y'(t_{i-1}) + 4y'(t_i) + y'(t_{i+1})\big) = \mathbf{-\frac{h^5}{90}y^{(5)}(\xi_i)},\qquad \xi_i\in(t_{i-1},t_{i+1})$$
            （可用测试函数 $y(t)=t^5$ 核验：$L[t^5;h] = h^5 - (-h)^5 - \frac{h}{3}[5h^4 + 0 + 5h^4] = 2h^5 - \frac{10}{3}h^5 = -\frac{4}{3}h^5$，除以 $5!=120$ 得 $-\frac{4}{360}h^5 = -\frac{1}{90}h^5$，完全吻合！）<br/>
            因局部截断误差为 $O(h^{4+1}) = O(h^5)$，故该公式为 <strong>2 步 4 阶</strong>隐式方法。</p>`,
          rubric: ['(1) 将方程在 [t_{i-1}, t_{i+1}] 上积分并应用 Simpson 求积公式（3分）', '(1) 准确得出 α1=1/3, α2=4/3, α3=1/3（2分）', '(2) 正确判定为 2 步 4 阶公式（2分）', '(2) 由 Simpson 余项推出局部截断误差 -(h⁵/90)y^(5)(ξ_i)（3分）']
        },
        {
          id: 'e2011-s6', type: 'short', label: '简答 6（10分 · Ch7 发散判别与松弛加速）', score: 10, tags: ['松弛加速法'],
          question: R`已知 $x^3-x^2-1=0$ 在 $[1,2]$ 有单根，讨论 $x_{k+1}=(x_k-1)^{-1/2}$ 在 $x_0=1.5$ 的收敛性，并给出加速收敛格式。`,
          hint: R`先定位根在 $(1.4,1.5)$ 并算出 $\varphi'(1.5)=-\sqrt{2}\approx -1.414$ 证发散，再用松弛因子 $\lambda=-\sqrt{2}$ 构造加速格式！`,
          solution: R`
            <p><strong>步骤 1：定位含根区间并计算原迭代函数导数</strong><br/>
            记 $f(x)=x^3-x^2-1$，计算函数值：
            $$f(1.4) = 2.744 - 1.96 - 1 = -0.216 \lt 0,\qquad f(1.5) = 3.375 - 2.25 - 1 = 0.125 > 0$$
            因 $f(1.4)f(1.5) \lt 0$ 且已知 $[1,2]$ 上仅有单根，故唯一实根 $x^*\in(1.4, 1.5)$（约 $1.4656$）。<br/>
            原简单迭代函数为 $\varphi(x) = (x-1)^{-1/2}$，求导得：
            $$\varphi'(x) = -\frac{1}{2}(x-1)^{-3/2}$$
            在初值 $x_0=1.5$ 处：$\varphi'(1.5) = -\dfrac{1}{2}(0.5)^{-3/2} = -\sqrt{2} \approx -1.4142$。</p>
            <p><strong>步骤 2：严格证明原迭代在 $x_0=1.5$ 处发散</strong><br/>
            在含根与初值的区间 $[1.4, 1.6]$ 上，$|\varphi'(x)| = \dfrac{1}{2(x-1)^{3/2}}$ 单调递减，其最小值为：
            $$\min_{x\in[1.4,1.6]}|\varphi'(x)| = |\varphi'(1.6)| = \frac{1}{2(0.6)^{3/2}} \approx 1.0758 > 1$$
            特别地，在真根 $x^*\in(1.4,1.5)$ 处有 $|\varphi'(x^*)| > |\varphi'(1.5)| = \sqrt{2} \approx 1.4142 > 1$。<br/>
            由 Lagrange 中值定理，对任意靠近 $x^*$ 的 $x_k\in[1.4, 1.6]\;(x_k\neq x^*)$，有：
            $$|x_{k+1}-x^*| = |\varphi(x_k)-\varphi(x^*)| = |\varphi'(\xi_k)|\cdot|x_k-x^*| \ge 1.0758|x_k-x^*| > |x_k-x^*|$$
            误差每步严格放大（即使代入计算也立见发散：$x_0=1.5 \to x_1=\sqrt{2}\approx 1.414 \to x_2\approx 1.554 \to x_3\approx 1.344 \to \dots$ 剧烈振荡远离根），故原迭代<strong>不收敛（发散）</strong>。</p>
            <p><strong>步骤 3：构造加速收敛格式并验证收敛性</strong><br/>
            <strong>方法一（松弛加速法，最贴合原迭代改造）</strong>：<br/>
            设等价迭代函数 $\psi(x) = \dfrac{\varphi(x) - \lambda x}{1 - \lambda}$，取松弛因子 $\lambda = \varphi'(1.5) = -\sqrt{2}$（使 $\psi'(1.5)=0$）：
            $$\psi(x) = \frac{(x-1)^{-1/2} - (-\sqrt{2})x}{1 - (-\sqrt{2})} = \mathbf{\frac{(x-1)^{-1/2} + \sqrt{2}x}{1 + \sqrt{2}}} \approx \frac{(x-1)^{-1/2} + 1.414x}{2.414}$$
            验证导数：$\psi'(x) = \dfrac{-\frac{1}{2}(x-1)^{-3/2} + \sqrt{2}}{1+\sqrt{2}}$。在 $x=1.5$ 处 $\psi'(1.5)=0$；在 $[1.4, 1.6]$ 上 $\varphi'(x)\in[-1.976, -1.076]$，故：
            $$|\psi'(x)| \le \max\left\{\left|\frac{-1.976+1.414}{2.414}\right|,\; \left|\frac{-1.076+1.414}{2.414}\right|\right\} \approx 0.233 \lt 1$$
            （在根处 $|\psi'(x^*)|\approx 0.066 \ll 1$），故从 $x_0=1.5$ 出发<strong>必快速收敛</strong>！<br/>
            <strong>方法二（Newton 迭代法，二阶局部收敛）</strong>：<br/>
            由 $f(x)=x^3-x^2-1,\; f'(x)=3x^2-2x$，构造牛顿格式：
            $$x_{k+1} = x_k - \frac{x_k^3-x_k^2-1}{3x_k^2-2x_k} = \frac{2x_k^3 - x_k^2 + 1}{3x_k^2 - 2x_k}$$
            因在 $[x^*, 1.5]$ 上 $f(1.5)=0.125>0,\; f'(x)>0,\; f''(x)=6x-2>0$，由牛顿法全局收敛定理，从 $x_0=1.5$ 出发单调二阶收敛！</p>`,
          rubric: ['定位根在 (1.4, 1.5) 并求出 φ\'(x)=-(1/2)(x-1)^(-3/2)（2分）', '证明含根区间 |φ\'(x)|>1 及原迭代发散（3分）', '构造松弛加速格式 ψ(x)=[(x-1)^(-1/2)+√2 x]/(1+√2)（或牛顿格式）（3分）', '验证新格式导数绝对值小于 1（或满足牛顿全局收敛条件）证其快速收敛（2分）']
        }
      ]
    }
  );
})();

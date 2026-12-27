/* ============================================================
   历年真题库 · 第 4 辑（2020–2026 年近五年高频，共 6 套）
   严格按年份升序：2020(官答) / 2021 / 2022-02(官答·合并去重) / 2023(总结卷二) / 2024-01(回忆版) / 2025-2026(总结卷三)
   ============================================================ */
(function () {
  const R = String.raw;
  window.JSFF_COURSE = window.JSFF_COURSE || {};
  window.JSFF_COURSE.exams = window.JSFF_COURSE.exams || [];

  window.JSFF_COURSE.exams.push(
    // ==================== 2020年1月10日（含官方完整答案与采分点） ====================
    {
      id: 'exam-2020',
      year: 2020,
      sortKey: 2020.01,
      yearBadge: '2020 ★官答',
      era: '2020-2026',
      title: '2020年1月10日《计算方法 B》真题（含官方答案）',
      subtitle: '来源：《2020真题.pdf》+《2020真题答案.pdf》· 满分 100 分（填空 56 分 + 简答 44 分）',
      examDate: '2020年1月10日',
      hasOfficialAns: true,
      hasLegacyTopic: false,
      part1Title: '一、填空题（28 空 × 2 分 = 56 分）',
      part2Title: '二、简答题（共 7 题，44 分 · 含官方评分标准）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2020-f1', type: 'fill', label: '填空 1–2（误差与浮点）', score: 8, tags: ['Ch1 误差与浮点'],
          question: R`(1) 《计算方法》主要研究 ______ 误差和 ______ 误差；<br/>
          (2) $a=\sqrt{2019}=44.9332838773\dots$ 存入 $F(10,8,-38,38)$ 中，$fl(a)=\underline{\qquad}$，产生的误差为 ______ 误差。`,
          answerDisplay: '(1) 截断、舍入；(2) $0.44933284\\times 10^2$，舍入',
          accept: ['截断,舍入,0.44933284e2,舍入'],
          solution: R`<strong>官方答案与逐空解析</strong>：<br/>
          <strong>(1) 截断、舍入</strong>：误差按来源分四类（模型误差、观测误差、截断误差、舍入误差），《计算方法》研究的是由数值算法近似产生的<strong>截断误差（方法误差）</strong>和由计算机有限字长产生的<strong>舍入误差</strong>。<br/>
          <strong>(2) $0.44933284\times 10^2$，舍入</strong>：先将 $a=44.9332838773\dots$ 写为规格化十进制浮点形式 $0.449332838773\dots \times 10^2$（阶码 $e=2\in[-38,38]$ 未溢出）。系统尾数位数 $t=8$，考察第 9 位数字为 <code>8</code> $\ge 5$，按四舍五入进 1，得 $fl(a)=\mathbf{0.44933284\times 10^2}$；该误差源于计算机有限尾数截断舍入，属于<strong>舍入误差</strong>。`
        },
        {
          id: 'e2020-f2', type: 'fill', label: '填空 3–4（Lagrange 与向量范数）', score: 12, tags: ['Ch4 Lagrange', 'Ch2 范数'],
          question: R`(3) 5 个互异点 $(x_i, 2019x_i^4+x_i^2+10)\;(i=0\dots 4)$ 构成 $l_0(x)=\underline{\qquad}$，$l_0(x_0)l_4(x_0)=\underline{\quad}$，$\displaystyle\sum_{i=0}^4(2019x_i^4+x_i^2+10)l_i(x)=\underline{\qquad}$；<br/>
          (4) $\vec{x}=(1,2,3,4,5)^T$，则 $\|\vec{x}\|_1=\underline{\quad},\; \|\vec{x}\|_2=\underline{\quad},\; \|\vec{x}\|_\infty=\underline{\quad}$。`,
          answerDisplay: '(3) $\\prod_{k=1}^4\\frac{x-x_k}{x_0-x_k}$，$0$，$2019x^4+x^2+10$；(4) $15,\\; \\sqrt{55},\\; 5$',
          accept: ['15,sqrt(55),5'],
          solution: R`<strong>官方答案与逐空解析</strong>：<br/>
          <strong>(3)</strong> ① 由 Lagrange 插值基函数定义：$l_0(x)=\mathbf{\displaystyle\prod_{k=1}^4\frac{x-x_k}{x_0-x_k}}=\dfrac{(x-x_1)(x-x_2)(x-x_3)(x-x_4)}{(x_0-x_1)(x_0-x_2)(x_0-x_3)(x_0-x_4)}$。<br/>
          ② 由 Kronecker 性质 $l_i(x_j)=\delta_{ij}$，有 $l_0(x_0)=1,\; l_4(x_0)=0$，故 $l_0(x_0)l_4(x_0)=1\times 0=\mathbf{0}$。<br/>
          ③ $\sum_{i=0}^4(2019x_i^4+x_i^2+10)l_i(x)$ 是 5 个互异节点对 4 次多项式 $P_4(x)=2019x^4+x^2+10$ 的 4 次插值多项式；因为插值余项含 $P_4^{(5)}(\xi)\equiv 0$（由插值多项式唯一性），它精确还原原多项式，故为 $\mathbf{2019x^4+x^2+10}$。<br/>
          <strong>(4)</strong> 按向量 $1$-范数、$2$-范数、$\infty$-范数定义逐一计算：<br/>
          • $\|\vec{x}\|_1 = |1|+|2|+|3|+|4|+|5| = \mathbf{15}$；<br/>
          • $\|\vec{x}\|_2 = \sqrt{1^2+2^2+3^2+4^2+5^2} = \sqrt{1+4+9+16+25} = \mathbf{\sqrt{55}}$；<br/>
          • $\|\vec{x}\|_\infty = \max\{|1|,|2|,|3|,|4|,|5|\} = \mathbf{5}$。`
        },
        {
          id: 'e2020-f3', type: 'fill', label: '填空 5–6（收敛条件、条件数与非零浮点数）', score: 6, tags: ['Ch3', 'Ch2', 'Ch1'],
          question: R`(5) $x^{(k+1)}=Gx^{(k)}+d$ 收敛充要条件 ______；$\mathrm{cond}_\infty(A)=\underline{\qquad}$；<br/>
          (6) $F(\beta,t,L,U)$ 中共有 ______ 个<strong>非零</strong>的数。`,
          answerDisplay: '(5) $\\rho(G) \\lt 1$，$\\|A\\|_\\infty\\|A^{-1}\\|_\\infty$；(6) $2(\\beta-1)\\beta^{t-1}(U-L+1)$（⚠️ 不含 0，不加 1！）',
          accept: ['rho(g)<1'],
          solution: R`<strong>官方答案与逐空解析</strong>：<br/>
          <strong>(5)</strong> ① 由线性方程组迭代收敛基本定理（定理 3.2.1）：对任意初值 $x^{(0)}$ 收敛的充要条件为迭代矩阵谱半径 $\mathbf{\rho(G) \lt 1}$。<br/>
          ② 由矩阵条件数定义：$\mathbf{\mathrm{cond}_\infty(A) = \|A\|_\infty\|A^{-1}\|_\infty}$。<br/>
          <strong>(6)</strong> 按乘法原理计算规格化非零浮点数个数：正负号 $2$ 种 × 尾数首位有效数字（$1\sim \beta-1$）$(\beta-1)$ 种 × 尾数其余 $t-1$ 位 $\beta^{t-1}$ 种 × 阶码（$L\sim U$ 共 $U-L+1$ 个）$(U-L+1)$ 种，总计 $\mathbf{2(\beta-1)\beta^{t-1}(U-L+1)}$ 个。<br/>
          ⚠️ <strong>审题陷阱</strong>：本题问的是“<strong>非零</strong>的数”，不要画蛇添足在末尾 $+1$（总个数才加 $1$）！`
        },
        {
          id: 'e2020-f4', type: 'fill', label: '填空 7（6分 · 高阶差商）', score: 6, tags: ['Ch4 差商'],
          question: R`已知 $f(x)=2020x^4+2019mx^2+m$，则 $f[2019,2020,2021,2023,2024,2025]=\underline{\quad}$，$f[2019,2020,2021,2024,2025]=\underline{\quad}$；若 $f[2019,2020,2025,2024]=8600$，则 $f[2019,2020,2021,2024]=\underline{\quad}$。`,
          answerDisplay: '$0$，$2020$，$520$',
          accept: ['0,2020,520'],
          solution: R`<strong>官方答案与逐空解析</strong>：<br/>
          由差商与导数关系 $f[x_0,x_1,\dots,x_k]=\dfrac{f^{(k)}(\xi)}{k!}$，本题 $f(x)=2020x^4+2019mx^2+m$ 是 4 次多项式（首项系数 $a_4=2020$）：<br/>
          ① 第 1 空含 6 个节点，为 <strong>5 阶差商</strong>，因 $f^{(5)}(x)\equiv 0$，故 $f[2019,2020,2021,2023,2024,2025]=\mathbf{0}$；<br/>
          ② 第 2 空含 5 个节点，为 <strong>4 阶差商</strong>，因 $\dfrac{f^{(4)}(x)}{4!}=\dfrac{2020\cdot 4!}{4!}=2020$，故 $f[2019,2020,2021,2024,2025]=\mathbf{2020}$；<br/>
          ③ 第 3 空利用差商<strong>对称性</strong>与<strong>递推定义</strong>：先调换节点次序使待求项与已知项作为 4 阶差商的两端：
          $$f[2021,2019,2020,2024,2025] = \frac{f[2019,2020,2024,2025] - f[2021,2019,2020,2024]}{2025 - 2021} = 2020$$
          又由对称性 $f[2019,2020,2024,2025]=f[2019,2020,2025,2024]=8600$，代入解得：
          $$f[2019,2020,2021,2024] = 8600 - (2025-2021)\times 2020 = 8600 - 8080 = \mathbf{520}$$`
        },
        {
          id: 'e2020-f5', type: 'fill', label: '填空 8–9（梯形公式与正交多项式）', score: 14, tags: ['Ch6 梯形', 'Ch5 正交多项式'],
          question: R`(8) 梯形公式 $T_1=\underline{\qquad}$，代数精度 ______ 阶，误差 $E_1=\underline{\qquad}$，复化梯形 $T_n=\underline{\qquad}$；<br/>
          (9) 首一正交多项式族 $\varphi_0=1$，则 $\varphi_1(x)=\underline{\qquad}$，$\int_a^b\rho(x)x^2\varphi_3(x)dx=\underline{\quad}$，$\int_a^b\rho(x)\varphi_k(x)\varphi_{2020}(x)dx=\underline{\quad}\;(k \lt 2020)$。`,
          answerDisplay: '(8) $\\frac{b-a}{2}[f(a)+f(b)]$，$1$，$-\\frac{(b-a)^3}{12}f\'\'(\\xi)$，$\\frac{h}{2}[f(a)+2\\sum_{i=1}^{n-1}f(x_i)+f(b)]$；(9) $x-\\frac{(x\\varphi_0,\\varphi_0)}{(\\varphi_0,\\varphi_0)}$，$0$，$0$',
          accept: ['0,0'],
          solution: R`<strong>官方答案与逐空解析</strong>：<br/>
          <strong>(8) 梯形求积公式全家桶</strong>：<br/>
          ① 梯形公式：$T_1 = \mathbf{\dfrac{b-a}{2}[f(a)+f(b)]}$；<br/>
          ② 代数精度：对 $f(x)=1, x$ 精确成立，对 $f(x)=x^2$ 不精确，故代数精度为 $\mathbf{1}$ 阶；<br/>
          ③ 截断误差：$E_1 = \mathbf{-\dfrac{(b-a)^3}{12}f''(\xi)}\;(\xi\in(a,b))$；<br/>
          ④ 复化梯形：将 $[a,b]$ 作 $n$ 等分（$h=\frac{b-a}{n},\; x_i=a+ih$），逐段相加得 $T_n = \mathbf{\dfrac{h}{2}\left[f(a)+2\sum_{i=1}^{n-1}f(x_i)+f(b)\right]}$。<br/>
          <strong>(9) 首一正交多项式核心性质</strong>：<br/>
          ① 设首一 1 次多项式 $\varphi_1(x)=x-\alpha_1$，由正交条件 $(\varphi_1,\varphi_0)=(x\varphi_0,\varphi_0)-\alpha_1(\varphi_0,\varphi_0)=0$，解得 $\alpha_1=\dfrac{(x\varphi_0,\varphi_0)}{(\varphi_0,\varphi_0)}$，故 $\varphi_1(x)=\mathbf{x-\dfrac{(x\varphi_0,\varphi_0)}{(\varphi_0,\varphi_0)}}$；<br/>
          ② 由正交多项式基本性质（任意 $n$ 次正交多项式 $\varphi_n$ 与一切次数严格小于 $n$ 的多项式正交）：因 $\deg(x^2)=2 \lt 3$，故 $\int_a^b\rho(x)x^2\varphi_3(x)dx = (x^2,\varphi_3) = \mathbf{0}$；<br/>
          ③ 同理，当 $k \lt 2020$ 时，$\varphi_k$ 与 $\varphi_{2020}$ 相互正交，故 $\int_a^b\rho(x)\varphi_k(x)\varphi_{2020}(x)dx = (\varphi_k,\varphi_{2020}) = \mathbf{0}$。`
        },
        {
          id: 'e2020-f6', type: 'fill', label: '填空 10–11（后退 Euler 与简单迭代）', score: 10, tags: ['Ch9 后退Euler', 'Ch7 简单迭代'],
          question: R`(10) 后退 Euler 公式为 ______，局部截断误差为 ______，特征多项式为 ______；<br/>
          (11) 简单迭代 $x^{(k+1)}=\varphi(x^{(k)})=f(x^{(k)})-1$ 在某区间满足 ______ 时收敛，收敛速度为 ______ 收敛。`,
          answerDisplay: '(10) $y_{i+1}=y_i+hf(t_{i+1},y_{i+1})$，$-\\frac{1}{2}h^2y\'\'(\\xi_i)$，$\\xi-1-\\bar{h}\\xi$；(11) $\\varphi(x)$ 属于该区间且 $|f\'(x)| \\lt 1$，线性',
          accept: ['线性'],
          solution: R`<strong>官方答案与逐空解析</strong>：<br/>
          <strong>(10) 后退（隐式）Euler 法</strong>：<br/>
          ① 迭代公式：$\mathbf{y_{i+1}=y_i+hf(t_{i+1},y_{i+1})}$；<br/>
          ② 局部截断误差：$R_i = y(t_{i+1})-y(t_i)-hy'(t_{i+1})$。将 $y(t_i)$ 在 $t_{i+1}$ 处泰勒展开：$y(t_i)=y(t_{i+1})-hy'(t_{i+1})+\frac{h^2}{2}y''(\xi_i)$，代入相减得 $R_i = \mathbf{-\dfrac{1}{2}h^2y''(\xi_i)}$；<br/>
          ③ 特征多项式：将模型方程 $y'=\lambda y$ 代入格式（记 $\bar{h}=\lambda h$），得 $y_{i+1}-y_i-\bar{h}y_{i+1}=0$，对应特征多项式为 $\mathbf{\xi - 1 - \bar{h}\xi}$（或写为 $(1-\bar{h})\xi-1$）。<br/>
          <strong>(11) 简单迭代收敛条件与收敛速度</strong>：<br/>
          ① 由不动点压缩映像定理（定理 7.1.1）：$\varphi(x)=f(x)-1$ 在闭区间 $[a,b]$ 上满足<strong>自映射条件</strong>（$\forall x\in[a,b],\; \varphi(x)\in[a,b]$）且满足<strong>压缩条件</strong>（$|\varphi'(x)|=|f'(x)| \le L \lt 1$，简写 $|f'(x)| \lt 1$）时对任意初值收敛；<br/>
          ② 一般情形下 $\varphi'(x^*)=f'(x^*)\neq 0$，故收敛速度为<strong>线性收敛</strong>（1 阶收敛）。`
        }
      ],
      shortQuestions: [
        {
          id: 'e2020-s1', type: 'short', label: '简答 1（4分 · Ch1 浮点相近数相减对比）', score: 4, tags: ['有效数字', '官方答案'],
          question: R`在 $F(10,5,-10,10)$ 中取 $a=9000$，用 $x=\sqrt{a+1}-\sqrt{a}$ 与 $x=\dfrac{1}{\sqrt{a+1}+\sqrt{a}}$ 分别计算，各有几位有效数字？哪种更准确？为什么？（$x=0.005270316\dots,\; \sqrt{9000}=94.86833\dots,\; \sqrt{9001}=94.87360\dots$）`,
          hint: R`5 位有效数字舍入后 $\sqrt{9001}\to 94.874,\; \sqrt{9000}\to 94.868$，相减只剩 $0.006$！`,
          solution: R`
            <p><strong>第一步：将两个平方根存入 5 位浮点系 $F(10,5,-10,10)$</strong><br/>
            • $\sqrt{9001}=94.87360\dots = 0.9487360\dots\times 10^2$，舍入保留 5 位尾数得 $fl(\sqrt{9001}) = 0.94874\times 10^2$；<br/>
            • $\sqrt{9000}=94.86833\dots = 0.9486833\dots\times 10^2$，舍入保留 5 位尾数得 $fl(\sqrt{9000}) = 0.94868\times 10^2$。</p>
            <p><strong>第二步：按公式一计算并判定有效数字位数</strong><br/>
            $$x_1^* = fl\!\left(fl(\sqrt{9001}) - fl(\sqrt{9000})\right) = 0.94874\times 10^2 - 0.94868\times 10^2 = \mathbf{0.6\times 10^{-2}}$$
            规格化后首非零位权为 $10^{l-1}=10^{-3}$（即 $l=-2$）。计算绝对误差：
            $$|x - x_1^*| = |0.005270316\dots - 0.006| \approx 0.0007297 = 0.7297\times 10^{-3} > 0.5\times 10^{-3} = \frac{1}{2}\times 10^{-2-1}$$
            连第 1 位有效数字的误差限都不满足，故公式一结果有 <strong>0 位有效数字（无有效数字）</strong>！</p>
            <p><strong>第三步：按公式二计算并判定有效数字位数</strong><br/>
            先求分母浮点加法：$fl(0.94874\times 10^2 + 0.94868\times 10^2) = fl(189.742) = 0.18974\times 10^3$（若保留精确和 $189.742$ 再求倒数：$1/189.742 = 0.0052703144\dots$，而官方答案按中间不舍入或倒数舍入 $fl(1/189.74)=0.527037\dots\times 10^{-2}\to \mathbf{0.52704\times 10^{-2}}$）。<br/>
            以官方标准结果 $x_2^* = 0.52704\times 10^{-2}$ 检验绝对误差（$l=-2$）：
            $$|x - x_2^*| = |0.005270316\dots - 0.0052704| \approx 0.84\times 10^{-7} \le 0.5\times 10^{-6} = \frac{1}{2}\times 10^{-2-4}$$
            但 $0.84\times 10^{-7} > 0.5\times 10^{-7} = \frac{1}{2}\times 10^{-2-5}$，故公式二结果有 <strong>4 位有效数字</strong>！<br/>
            <em>（注：官方原印刷答案中有一处指数笔误 <code>0.84e-6</code>，此处已勘误为正确值 <code>0.84e-7</code>。）</em></p>
            <p><strong>第四步：结论与原因</strong><br/>
            <strong>第二个公式更准确</strong>。因为公式一中 $\sqrt{9001}$ 与 $\sqrt{9000}$ 是两个非常相近的数，直接相减会导致高位有效数字相互抵消、相对误差急剧放大；公式二通过分子有理化将“相近数相减”转化为“同号数相加”，彻底避免了有效数字丢失。</p>`,
          rubric: ['算出公式一为 0.6×10⁻² 且判定为 0 位有效数字（2分）', '算出公式二为 0.52704×10⁻² 且判定为 4 位有效数字（1分）', '指出公式二更准确及“避免相近数相减”原因（1分）']
        },
        {
          id: 'e2020-s2', type: 'short', label: '简答 2（4分 · Ch4 3次 Hermite 插值）', score: 4, tags: ['Hermite插值', '官方答案'],
          question: R`求满足 $y(0)=1,\; y(1)=2,\; y'(1)=2,\; y(3)=4$ 的不超过 3 次的插值多项式。`,
          hint: R`节点 $0, 1, 1, 3$ 列差商表！`,
          solution: R`
            <p><strong>第一步：列出重节点差商表</strong><br/>
            共有 4 个插值条件，对应重节点序列 $x_0=0,\; x_1=1,\; x_2=1,\; x_3=3$，其中 1 阶重节点差商 $f[1,1]=y'(1)=2$：</p>
            <table class="data-table">
              <thead><tr><th>$x_i$</th><th>$f(x_i)$</th><th>1 阶差商</th><th>2 阶差商</th><th>3 阶差商</th></tr></thead>
              <tbody>
                <tr><td>$0$</td><td><strong>$1$</strong></td><td></td><td></td><td></td></tr>
                <tr><td>$1$</td><td>$2$</td><td><strong>$\dfrac{2-1}{1-0}=1$</strong></td><td></td><td></td></tr>
                <tr><td>$1$</td><td>$2$</td><td>$y'(1)=2$</td><td><strong>$\dfrac{2-1}{1-0}=1$</strong></td><td></td></tr>
                <tr><td>$3$</td><td>$4$</td><td>$\dfrac{4-2}{3-1}=1$</td><td>$\dfrac{1-2}{3-1}=-\dfrac{1}{2}$</td><td><strong>$\dfrac{-1/2-1}{3-0}=-\dfrac{1}{2}$</strong></td></tr>
              </tbody>
            </table>
            <p><strong>第二步：写出 Newton-Hermite 插值多项式并展开</strong><br/>
            取上表主对角线元素 $1,\; 1,\; 1,\; -\dfrac{1}{2}$：
            $$\begin{aligned}
            H_3(x) &= 1 + 1\cdot(x-0) + 1\cdot x(x-1) - \frac{1}{2}x(x-1)^2 \\
            &= 1 + x + (x^2-x) - \frac{1}{2}x(x^2-2x+1) \\
            &= \mathbf{-\frac{1}{2}x^3 + 2x^2 - \frac{1}{2}x + 1}
            \end{aligned}$$
            <strong>第三步：考场验算与余项补充</strong><br/>
            验算：$H_3(0)=1$；$H_3(1)=-\frac{1}{2}+2-\frac{1}{2}+1=2$；$H'_3(x)=-\frac{3}{2}x^2+4x-\frac{1}{2}\implies H'_3(1)=2$；$H_3(3)=-\frac{27}{2}+18-\frac{3}{2}+1=4$，全部精确满足！<br/>
            <em>（补充：若题目同时要求余项，则为 $R_3(x)=\dfrac{f^{(4)}(\xi)}{24}x(x-1)^2(x-3),\; \xi\in(0,3)$。）</em></p>`,
          rubric: ['正确列出重节点差商表（2分）', '正确写出插值多项式 H3(x)（2分）']
        },
        {
          id: 'e2020-s3', type: 'short', label: '简答 3（6分 · Ch5 a+bx² 最小二乘）', score: 6, tags: ['最小二乘', '官方答案'],
          question: R`对数据 $(-1,1),(0,0),(1,2),(2,6),(3,9),(4,18)$，求形如 $p(x)=a+bx^2$ 的最小二乘近似函数。`,
          hint: R`基函数 $1, x^2$，注意节点不对称，$\sum x_i^2=31,\; \sum x_i^4=355$！`,
          solution: R`
            <p><strong>第一步：选取基函数并计算各项求和</strong><br/>
            取基函数 $\varphi_0(x)=1,\; \varphi_1(x)=x^2$，数据共 $m=6$ 组，列表计算（注意节点不对称）：</p>
            <table class="data-table">
              <thead><tr><th>$x_i$</th><th>$-1$</th><th>$0$</th><th>$1$</th><th>$2$</th><th>$3$</th><th>$4$</th><th>总和 $\sum$</th></tr></thead>
              <tbody>
                <tr><td>$y_i$</td><td>$1$</td><td>$0$</td><td>$2$</td><td>$6$</td><td>$9$</td><td>$18$</td><td><strong>$36$</strong></td></tr>
                <tr><td>$x_i^2$</td><td>$1$</td><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$16$</td><td><strong>$31$</strong></td></tr>
                <tr><td>$x_i^4$</td><td>$1$</td><td>$0$</td><td>$1$</td><td>$16$</td><td>$81$</td><td>$256$</td><td><strong>$355$</strong></td></tr>
                <tr><td>$x_i^2 y_i$</td><td>$1$</td><td>$0$</td><td>$2$</td><td>$24$</td><td>$81$</td><td>$288$</td><td><strong>$396$</strong></td></tr>
              </tbody>
            </table>
            <p><strong>第二步：建立法方程组（正规方程）</strong><br/>
            由 $\begin{pmatrix}(\varphi_0,\varphi_0)&(\varphi_0,\varphi_1)\\(\varphi_1,\varphi_0)&(\varphi_1,\varphi_1)\end{pmatrix}\begin{pmatrix}a\\b\end{pmatrix}=\begin{pmatrix}(\varphi_0,y)\\(\varphi_1,y)\end{pmatrix}$，代入得：
            $$\begin{pmatrix}6 & 31\\31 & 355\end{pmatrix}\begin{pmatrix}a\\b\end{pmatrix}=\begin{pmatrix}36\\396\end{pmatrix}$$</p>
            <p><strong>第三步：求解法方程组</strong><br/>
            计算系数行列式：$\Delta = 6\times 355 - 31^2 = 2130 - 961 = 1169$。<br/>
            由 Cramer 法则：
            $$a = \frac{36\times 355 - 31\times 396}{1169} = \frac{12780 - 12276}{1169} = \frac{504}{1169} \approx 0.4311 \approx 0.43$$
            $$b = \frac{6\times 396 - 31\times 36}{1169} = \frac{2376 - 1116}{1169} = \frac{1260}{1169} \approx 1.0778 \approx 1.08$$
            故所求最小二乘近似函数为：
            $$\mathbf{p(x) = \frac{504}{1169} + \frac{1260}{1169}x^2 \approx 0.43 + 1.08x^2}$$</p>`,
          rubric: ['正确计算各项求和并构造法方程（3分）', '正确求解得 a=504/1169≈0.43, b=1260/1169≈1.08 并写出 p(x)（3分）']
        },
        {
          id: 'e2020-s4', type: 'short', label: '简答 4（10分 · Ch2/3 LU 分解 + Jacobi 收敛 / GS 发散）', score: 10, tags: ['LU分解', 'Jacobi', 'Gauss-Seidel', '官方答案'],
          question: R`对 $\begin{cases}x_1+2x_2-2x_3=3\\x_1+x_2+x_3=10\\2x_1+2x_2+x_3=14\end{cases}$：(1) 作 $LU$ 分解并求解（4分）；(2) 写 Jacobi 与 GS 格式并讨论收敛性（6分）。`,
          hint: R`2007 第 10 题经典矩阵复现！$\rho(J)=0$ 收敛，而 $\rho(GS)=2$ 发散！`,
          solution: R`
            <p><strong>(1) Doolittle $A=LU$ 分解并求解（4分）</strong><br/>
            系数矩阵 $A=\begin{pmatrix}1&2&-2\\1&1&1\\2&2&1\end{pmatrix},\; b=\begin{pmatrix}3\\10\\14\end{pmatrix}$。按逐行算 $U$、逐列算 $L$ 的顺序计算：<br/>
            • 第 1 行 $U$ 与第 1 列 $L$：$u_{11}=1,\; u_{12}=2,\; u_{13}=-2$；$l_{21}=\frac{1}{1}=1,\; l_{31}=\frac{2}{1}=2$；<br/>
            • 第 2 行 $U$ 与第 2 列 $L$：$u_{22}=1-1\times 2=-1,\; u_{23}=1-1\times(-2)=3$；$l_{32}=\frac{2-2\times 2}{-1}=2$；<br/>
            • 第 3 行 $U$：$u_{33}=1-(2\times(-2)+2\times 3)=1-(-4+6)=-1$。<br/>
            得分解矩阵（<em>已勘误官方原稿 $L_{23}$ 笔误</em>）：
            $$L=\begin{pmatrix}1&0&0\\1&1&0\\2&2&1\end{pmatrix},\qquad U=\begin{pmatrix}1&2&-2\\0&-1&3\\0&0&-1\end{pmatrix}$$
            • <strong>前代解 $Ly=b$</strong>：
            $y_1 = 3$；
            $y_2 = 10 - 1\cdot y_1 = 10 - 3 = 7$；
            $y_3 = 14 - 2\cdot y_1 - 2\cdot y_2 = 14 - 6 - 14 = -6$。即 $y=(3,7,-6)^T$。<br/>
            • <strong>回代解 $Ux=y$</strong>：
            $x_3 = \frac{-6}{-1} = 6$；
            $x_2 = \frac{7 - 3x_3}{-1} = \frac{7-18}{-1} = 11$；
            $x_1 = \frac{3 - 2x_2 - (-2)x_3}{1} = 3 - 22 + 12 = -7$。<br/>
            故方程组解为 $\mathbf{x=(-7,\; 11,\; 6)^T}$。<em>（代回原方程验算：$-7+22-12=3,\; -7+11+6=10,\; -14+22+6=14$，完全正确！）</em></p>
            <p><strong>(2) 写出 Jacobi 与 Gauss-Seidel 格式并讨论收敛性（6分）</strong><br/>
            • <strong>Jacobi 迭代格式</strong>（<em>已勘误官方原稿第 3 行符号笔误</em>）：
            $$\begin{cases}x_1^{(k+1)} = 3 - 2x_2^{(k)} + 2x_3^{(k)}\\ x_2^{(k+1)} = 10 - x_1^{(k)} - x_3^{(k)}\\ x_3^{(k+1)} = 14 - 2x_1^{(k)} - 2x_2^{(k)}\end{cases}$$
            • <strong>Gauss-Seidel 迭代格式</strong>：
            $$\begin{cases}x_1^{(k+1)} = 3 - 2x_2^{(k)} + 2x_3^{(k)}\\ x_2^{(k+1)} = 10 - x_1^{(k+1)} - x_3^{(k)}\\ x_3^{(k+1)} = 14 - 2x_1^{(k+1)} - 2x_2^{(k+1)}\end{cases}$$
            <strong>收敛性分析</strong>：将 $A$ 分裂为 $A=D-E-F$，其中 $D=I$，$E=\begin{pmatrix}0&0&0\\-1&0&0\\-2&-2&0\end{pmatrix}$，$F=\begin{pmatrix}0&-2&2\\0&0&-1\\0&0&0\end{pmatrix}$。<br/>
            ① <strong>Jacobi 收敛性</strong>：$B_J=D^{-1}(E+F)=\begin{pmatrix}0&-2&2\\-1&0&-1\\-2&-2&0\end{pmatrix}$。计算特征方程：
            $$\det(\lambda I - B_J) = \begin{vmatrix}\lambda & 2 & -2\\1 & \lambda & 1\\2 & 2 & \lambda\end{vmatrix} = \lambda(\lambda^2-2) - 2(\lambda-2) - 2(2-2\lambda) = \lambda^3 = 0$$
            得特征值 $\lambda_1=\lambda_2=\lambda_3=0$，谱半径 $\rho(B_J)=0 \lt 1$。由收敛充要条件（定理 3.2.1），<strong>Jacobi 迭代法对任意初值收敛</strong>！<br/>
            ② <strong>Gauss-Seidel 收敛性</strong>：$B_{GS}=(D-E)^{-1}F$，由 $\det[\lambda(D-E)-F]=0$：
            $$\det\!\begin{pmatrix}\lambda & 2 & -2\\\lambda & \lambda & 1\\2\lambda & 2\lambda & \lambda\end{pmatrix} = \lambda(\lambda^2-2\lambda) - 2(\lambda^2-2\lambda) - 2(2\lambda^2-2\lambda^2) = \lambda(\lambda^2-4\lambda+4) = \lambda(\lambda-2)^2 = 0$$
            得特征值 $\lambda_1=0,\; \lambda_2=\lambda_3=2$，谱半径 $\rho(B_{GS})=2 > 1$。由定理 3.2.1，<strong>Gauss-Seidel 迭代法不收敛（发散）</strong>！</p>`,
          rubric: ['(1) 正确完成 LU 分解（2分）并求得解 (-7,11,6)^T（2分）', '(2) 正确写出 Jacobi 与 GS 两个分量格式（2分）', '(2) 正确算得 ρ(B_J)=0<1 判 Jacobi 收敛（2分），算得 ρ(B_GS)=2>1 判 GS 发散（2分）']
        },
        {
          id: 'e2020-s5', type: 'short', label: '简答 5（8分 · Ch6 [-h,h] 开型三点求积）', score: 8, tags: ['待定系数求积', '官方答案'],
          question: R`确定 $\displaystyle\int_{-h}^h f(x)dx \approx A_0 f(-\frac{h}{2})+A_1 f(0)+A_2 f(\frac{h}{2})$ 的最高代数精度系数、阶数与误差估计式。`,
          hint: R`就是 2005 第 11 题的步长减半版！系数 $\frac{4h}{3}, -\frac{2h}{3}, \frac{4h}{3}$，误差 $\frac{7}{720}h^5f^{(4)}(\xi)$！`,
          solution: R`
            <p><strong>第一步：利用待定系数法求 $A_0, A_1, A_2$</strong><br/>
            公式有 3 个待定系数，令公式对 $f(x)=1,\; x,\; x^2$ 精确成立：<br/>
            • $f(x)=1$：$A_0 + A_1 + A_2 = \displaystyle\int_{-h}^h 1\,dx = 2h$ &nbsp;&nbsp;(1)<br/>
            • $f(x)=x$：$-\dfrac{h}{2}A_0 + 0\cdot A_1 + \dfrac{h}{2}A_2 = \displaystyle\int_{-h}^h x\,dx = 0 \implies A_0 = A_2$ &nbsp;&nbsp;(2)<br/>
            • $f(x)=x^2$：$\dfrac{h^2}{4}A_0 + 0\cdot A_1 + \dfrac{h^2}{4}A_2 = \displaystyle\int_{-h}^h x^2\,dx = \dfrac{2}{3}h^3$ &nbsp;&nbsp;(3)<br/>
            将 $A_0=A_2$ 代入 (3) 得 $\dfrac{h^2}{2}A_0 = \dfrac{2}{3}h^3 \implies A_0 = A_2 = \dfrac{4}{3}h$；代入 (1) 得 $A_1 = 2h - \dfrac{8}{3}h = -\dfrac{2}{3}h$。<br/>
            故系数为 $\mathbf{A_0 = \dfrac{4}{3}h,\quad A_1 = -\dfrac{2}{3}h,\quad A_2 = \dfrac{4}{3}h}$。</p>
            <p><strong>第二步：检验最高代数精度</strong><br/>
            • 验 $f(x)=x^3$：精确值 $\displaystyle\int_{-h}^h x^3dx = 0$；求积值 $\dfrac{4h}{3}\left(-\dfrac{h^3}{8}\right) - \dfrac{2h}{3}(0) + \dfrac{4h}{3}\left(\dfrac{h^3}{8}\right) = 0$，精确成立！<br/>
            • 验 $f(x)=x^4$：精确值 $\displaystyle\int_{-h}^h x^4dx = \dfrac{2}{5}h^5$；求积值 $\dfrac{4h}{3}\left(\dfrac{h^4}{16}\right) + 0 + \dfrac{4h}{3}\left(\dfrac{h^4}{16}\right) = \dfrac{1}{6}h^5 \neq \dfrac{2}{5}h^5$，不成立！<br/>
            因此，该求积公式的最高代数精度为 <strong>3 阶</strong>。</p>
            <p><strong>第三步：推导截断误差估计式</strong><br/>
            由求积余项定理（广义 Peano 核不变号），3 阶代数精度的误差形如 $E(f) = k\,f^{(4)}(\xi)$，其中 $k = \dfrac{R[x^4]}{4!}$。<br/>
            计算 $R[x^4] = \dfrac{2}{5}h^5 - \dfrac{1}{6}h^5 = \dfrac{12-5}{30}h^5 = \dfrac{7}{30}h^5$，则 $k = \dfrac{7h^5}{30\times 24} = \dfrac{7}{720}h^5$。<br/>
            故误差估计式为：
            $$\mathbf{E(f) = \frac{7}{720}h^5 f^{(4)}(\xi),\qquad \xi\in[-h,h]}$$
            ⚠️ <strong>官方阅卷扣分警示</strong>：务必显式写出 $\xi\in[-h,h]$（或 $(-h,h)$），<strong>漏写 $\xi$ 范围直接扣 1 分</strong>！</p>`,
          rubric: ['列方程组并正确解出 A0=A2=4h/3, A1=-2h/3（4分）', '分别验证 x³ 精确、x⁴ 不精确得代数精度 m=3（2分）', '正确写出误差式 (7/720)h⁵f^(4)(ξ)（1分）及 ξ∈[-h,h] 范围（1分，漏写扣1分）']
        },
        {
          id: 'e2020-s6', type: 'short', label: '简答 6（6分 · Ch7 发散判别与松弛改善）', score: 6, tags: ['松弛加速法', '官方答案'],
          question: R`方程 $x^3-x^2-1=0$ 在 $[1,2]$ 有根，判 $x^{(k+1)}=\dfrac{1}{\sqrt{x^{(k)}-1}}$ 收敛性并改进。`,
          hint: R`同 2007 第 11 题！`,
          solution: R`
            <p><strong>第一步：缩小有根区间并判断原迭代收敛性</strong><br/>
            设 $f(x)=x^3-x^2-1$。计算端点值：$f(1.4)=2.744-1.96-1=-0.216 \lt 0$，$f(1.5)=3.375-2.25-1=0.125 > 0$，又 $f'(x)=3x^2-2x=x(3x-2)>0$ 在 $[1,2]$ 严格递增，故方程在 $[1,2]$ 有唯一实根 $x^*\in(1.4,1.5)$（$x^*\approx 1.4656$）。<br/>
            对迭代函数 $\varphi(x)=(x-1)^{-1/2}$ 求导：
            $$\varphi'(x) = -\frac{1}{2}(x-1)^{-3/2}$$
            在含根区间 $[1.4,1.6]$ 上，$|\varphi'(x)|=\dfrac{1}{2(x-1)^{3/2}}$ 单调递减，计算边界值：
            $$|\varphi'(1.4)| = \frac{1}{2\times 0.4^{3/2}} \approx 1.976,\qquad |\varphi'(1.5)| = \sqrt{2} \approx 1.414,\qquad |\varphi'(1.6)| = \frac{1}{2\times 0.6^{3/2}} \approx 1.076$$
            在根 $x^*\in(1.4,1.5)$ 及其邻域内恒有 $|\varphi'(x^*)| > \sqrt{2} > 1$，故<strong>原迭代格式发散</strong>！</p>
            <p><strong>第二步：用松弛加速法（迭代加速）改进并验证收敛性</strong><br/>
            构造等价松弛迭代格式 $\psi(x)=\dfrac{\varphi(x)-\lambda x}{1-\lambda}$，选取松弛因子 $\lambda=\varphi'(1.5)=-\sqrt{2}\approx -1.414$（考场也可取整数近似 $\lambda=-1.5$ 简化计算），得改进迭代格式：
            $$\mathbf{x^{(k+1)} = \psi(x^{(k)}) = \frac{\dfrac{1}{\sqrt{x^{(k)}-1}} + \sqrt{2}\,x^{(k)}}{1 + \sqrt{2}}}$$
            <strong>收敛性验证</strong>：对 $\psi(x)$ 求导得 $\psi'(x)=\dfrac{\varphi'(x)+\sqrt{2}}{1+\sqrt{2}}$。在含根区间 $[1.4,1.5]$ 上，因为 $\varphi'(x)\in[-1.976,\; -1.414]$，有：
            $$|\psi'(x)| = \left|\frac{\varphi'(x)+\sqrt{2}}{1+\sqrt{2}}\right| \le \frac{1.976 - 1.414}{2.414} \approx 0.233 \lt 1$$
            且端点映射 $\psi(1.4)\approx 1.474\in[1.4,1.5]$，$\psi(1.5)\approx 1.465\in[1.4,1.5]$，满足压缩映像定理全部条件，故改进后的格式在 $[1.4,1.5]$ 上<strong>快速收敛</strong>！</p>`,
          rubric: ['定位根区间并算出 |φ\'(x*)|>1 证明原迭代发散（4分）', '正确构造松弛加速格式并说明 |ψ\'(x)|<1 收敛（2分）']
        },
        {
          id: 'e2020-s7', type: 'short', label: '简答 7（6分 · Ch4 差商降次与性质 4.3.1 证明）', score: 6, tags: ['差商证明', '官方答案'],
          question: R`若 $f(x)=a_0x^n+a_1x^{n-1}+\cdots+a_n\;(n>2,\; a_0\neq 0)$：<br/>(1) 证明差商 $f[x,a_0]$ 是 $n-1$ 次多项式；<br/>(2) 若 $a_0,\dots,a_n$ 互异，证明 $f[a_0,a_1,\dots,a_n]=\displaystyle\sum_{i=0}^n\dfrac{f(a_i)}{\omega'(a_i)}$（$\omega(x)=\prod_{i=0}^n(x-a_i)$）。`,
          hint: R`(1) 因式定理 $f(x)-f(a_0)$ 被 $(x-a_0)$ 整除；(2) 比较 Lagrange 与 Newton 两种 $n$ 次插值多项式的 $x^n$ 最高次项系数！`,
          solution: R`
            <p><strong>(1) 证明 $f[x,a_0]$ 是 $n-1$ 次多项式（3分）</strong><br/>
            由 1 阶差商定义：$f[x,a_0] = \dfrac{f(x)-f(a_0)}{x-a_0}$。<br/>
            令 $g(x)=f(x)-f(a_0)$，因 $a_0\neq 0$，$g(x)$ 是首项为 $a_0 x^n$ 的 $n$ 次多项式，且 $g(a_0)=f(a_0)-f(a_0)=0$。<br/>
            由多项式因式定理，$(x-a_0)$ 整除 $g(x)$，即存在唯一多项式 $q(x)$ 使 $g(x)=(x-a_0)q(x)$。<br/>
            比较两边次数与首项系数可知，$\deg q(x) = n-1$ 且首项系数为 $a_0\neq 0$。故：
            $$f[x,a_0] = \frac{g(x)}{x-a_0} = q(x)$$
            是严格的 $n-1$ 次多项式，证毕！（<em>另法：直接展开 $f(x)-f(a_0)=\sum_{k=0}^{n-1}a_k(x^{n-k}-a_0^{n-k})$ 并约去 $(x-a_0)$，首项即为 $a_0 x^{n-1}$，同样得证。</em>）</p>
            <p><strong>(2) 证明 $f[a_0,a_1,\dots,a_n]=\displaystyle\sum_{i=0}^n\dfrac{f(a_i)}{\omega'(a_i)}$（3分）</strong><br/>
            以互异点 $a_0, a_1, \dots, a_n$ 为节点，分别构造 $f(x)$ 的不超过 $n$ 次的 Lagrange 插值多项式 $L_n(x)$ 与 Newton 插值多项式 $N_n(x)$：<br/>
            • <strong>Lagrange 形式</strong>：$L_n(x) = \displaystyle\sum_{i=0}^n f(a_i)l_i(x) = \sum_{i=0}^n f(a_i)\frac{\omega(x)}{(x-a_i)\omega'(a_i)}$。<br/>
            因为 $\dfrac{\omega(x)}{x-a_i}$ 是首一 $n$ 次多项式（$x^n$ 系数为 $1$），故 $L_n(x)$ 中 $x^n$ 项的系数为 $\displaystyle\sum_{i=0}^n \frac{f(a_i)}{\omega'(a_i)}$。<br/>
            • <strong>Newton 形式</strong>：$N_n(x) = f(a_0) + f[a_0,a_1](x-a_0) + \cdots + f[a_0,a_1,\dots,a_n]\displaystyle\prod_{k=0}^{n-1}(x-a_k)$。<br/>
            展开可知 $N_n(x)$ 中 $x^n$ 项的系数恰为 $f[a_0,a_1,\dots,a_n]$。<br/>
            • <strong>由插值多项式唯一性定理</strong>：$L_n(x) \equiv N_n(x)$，比较两多项式 $x^n$ 项的系数，立得：
            $$f[a_0,a_1,\dots,a_n] = \sum_{i=0}^n\frac{f(a_i)}{\omega'(a_i)}$$
            证毕！</p>`,
          rubric: ['(1) 利用因式定理（或幂差分解）严谨证明 f[x,a0] 次数为 n-1 且首项非零（3分）', '(2) 分别写出 Lagrange 与 Newton 形式 xⁿ 系数，并由插值唯一性得出等式（3分）']
        }
      ]
    },

    // ==================== 2021年1月12日 ====================
    {
      id: 'exam-2021',
      year: 2021,
      sortKey: 2021.01,
      yearBadge: '2021',
      era: '2020-2026',
      title: '2021年1月12日《计算方法 B》真题',
      subtitle: '来源：《2021真题.pdf》（共 4 页）· 满分 100 分（填空 54 分 + 简答 46 分）',
      examDate: '2021年1月12日',
      hasOfficialAns: false,
      hasLegacyTopic: false,
      part1Title: '一、填空题（27 空 × 2 分 = 54 分，原卷跳号无第 9 题）',
      part2Title: '二、简答题（共 7 题，46 分）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2021-f1', type: 'fill', label: '填空 1–3（误差、Lagrange、龙格现象）', score: 20, tags: ['Ch1', 'Ch4'],
          question: R`(1) 误差是指 ______ 与 ______ 之差；$F(\beta,t,L,U)$ 共有 ______ 个数，相对舍入误差满足 ______；<br/>
          (2) $n$ 个互异点 $(n>3)$：$L_{n-1}(x)=\underline{\qquad}$，$l_1(x_i)l_n(x_i)=\underline{\quad}$，$\sum_{i=1}^n(2021x_i^2+x_i+12)l_i(x)=\underline{\qquad}$；<br/>
          (3) 余项 $R_{n-1}(x)=\underline{\qquad}$；点数过多可能出现 ______ 现象，此时可用 ______ 插值减少误差。`,
          answerDisplay: '(1) 准确值与近似值，$2(\\beta-1)\\beta^{t-1}(U-L+1)+1$，$\\le\\frac{1}{2}\\beta^{1-t}$；(2) $\\sum f(x_i)l_i(x)$，$0$，$2021x^2+x+12$；(3) $\\frac{f^{(n)}(\\xi)}{n!}\\prod(x-x_i)$，龙格(Runge)，分段低次/三次样条',
          accept: ['龙格,分段低次'],
          solution: R`<strong>逐空解析</strong>：<br/>
          <strong>(1)</strong> ① 绝对误差定义 $e = x - x^*$，即<strong>准确值</strong>与<strong>近似值</strong>之差；<br/>
          ② $F(\beta,t,L,U)$ 含正负非零规格化数 $2(\beta-1)\beta^{t-1}(U-L+1)$ 个，再加上机器零 $0$，共有 $\mathbf{2(\beta-1)\beta^{t-1}(U-L+1)+1}$ 个数（⚠️ 注意本题没有“非零”二字，必须 $+1$！）；<br/>
          ③ 按四舍五入规则，浮点相对舍入误差限满足 $\left|\dfrac{x-fl(x)}{x}\right| \mathbf{\le \dfrac{1}{2}\beta^{1-t}}$。<br/>
          <strong>(2)</strong> ① Lagrange 插值定义：$L_{n-1}(x)=\mathbf{\displaystyle\sum_{i=1}^n f(x_i)l_i(x)}$；<br/>
          ② 因为 $n>3 \implies 1\neq n$，对任意节点 $x_i$，由 $l_k(x_i)=\delta_{ki}$，$l_1(x_i)$ 与 $l_n(x_i)$ 至少有一个为 $0$，故 $l_1(x_i)l_n(x_i)\equiv\mathbf{0}$；<br/>
          ③ 因 $n>3 \implies n-1 \ge 3 > 2$，对 2 次多项式 $2021x^2+x+12$ 作 $(n-1)$ 次插值由唯一性精确还原为 $\mathbf{2021x^2+x+12}$。<br/>
          <strong>(3)</strong> ① 插值余项定理：$R_{n-1}(x)=\mathbf{\dfrac{f^{(n)}(\xi)}{n!}\displaystyle\prod_{i=1}^n(x-x_i)}$（$\xi$ 介于 $x,x_1,\dots,x_n$ 之间）；<br/>
          ② 等距节点高次多项式插值在区间端点附近可能产生剧烈振荡，称为<strong>龙格（Runge）现象</strong>；<br/>
          ③ 克服龙格现象的经典方法是改用<strong>分段低次插值</strong>（或<strong>三次样条插值</strong>）。`
        },
        {
          id: 'e2021-f2', type: 'fill', label: '填空 4–6（范数/条件数、收敛充要条件、差商）', score: 14, tags: ['Ch2', 'Ch3', 'Ch4'],
          question: R`(4) $A=\begin{pmatrix}1&5\\2&6\end{pmatrix}$，则 $\|A\|_1=\underline{\quad}$，$\|A\|_2=\underline{\qquad}$，$\mathrm{cond}_1(A)=\underline{\quad}$；<br/>
          (5) $x^{(k+1)}=Gx^{(k)}+d$ 收敛充要条件 ______；<br/>
          (6) $f(x)=2020x^4+x$，则 $f[0,1]=\underline{\quad}$，$f[-1,0,1]=\underline{\quad}$；若 $f[-1,0,1,2]=8600$，则 $f[-2,-1,0,1]=\underline{\quad}$。`,
          answerDisplay: '(4) $11$，$\\sqrt{33+\\sqrt{1073}}\\;(\\approx 8.109)$，$22$；(5) $\\rho(G) \\lt 1$；(6) $2021,\\; 2020,\\; 520$',
          accept: ['11,22,2021,2020,520'],
          solution: R`<strong>逐空解析</strong>：<br/>
          <strong>(4)</strong> ① 列和范数：$\|A\|_1 = \max\{|1|+|2|,\; |5|+|6|\} = \max\{3,\; 11\} = \mathbf{11}$。<br/>
          ② 谱范数 $\|A\|_2 = \sqrt{\rho(A^TA)}$：先算 $A^TA = \begin{pmatrix}1&2\\5&6\end{pmatrix}\begin{pmatrix}1&5\\2&6\end{pmatrix} = \begin{pmatrix}5&17\\17&61\end{pmatrix}$；<br/>
          写特征方程：$\det(\lambda I - A^TA) = (\lambda-5)(\lambda-61)-17^2 = \lambda^2 - 66\lambda + 305 - 289 = \lambda^2 - 66\lambda + 16 = 0$；<br/>
          求根公式：$\lambda = \dfrac{66\pm\sqrt{66^2-64}}{2} = 33\pm\sqrt{33^2-16} = 33\pm\sqrt{1089-16} = 33\pm\sqrt{1073}$，<br/>
          最大特征值为 $33+\sqrt{1073}$，故 $\|A\|_2 = \mathbf{\sqrt{33+\sqrt{1073}}}$（$\approx 8.109$）。<br/>
          ③ $1$-条件数：$\det(A)=1\times 6 - 5\times 2 = -4$，逆矩阵 $A^{-1} = -\dfrac{1}{4}\begin{pmatrix}6&-5\\-2&1\end{pmatrix} = \begin{pmatrix}-3/2 & 5/4\\1/2 & -1/4\end{pmatrix}$，<br/>
          $\|A^{-1}\|_1 = \max\{\frac{3}{2}+\frac{1}{2},\; \frac{5}{4}+\frac{1}{4}\} = \max\{2,\; \frac{3}{2}\} = 2$，故 $\mathrm{cond}_1(A) = \|A\|_1\|A^{-1}\|_1 = 11\times 2 = \mathbf{22}$。<br/>
          <strong>(5)</strong> 线性定常迭代法对任意初值收敛的充要条件为 $\mathbf{\rho(G) \lt 1}$。<br/>
          <strong>(6)</strong> 算出节点值 $f(-1)=2019,\; f(0)=0,\; f(1)=2021$：<br/>
          • $f[0,1] = \dfrac{f(1)-f(0)}{1-0} = \mathbf{2021}$；<br/>
          • $f[-1,0] = \dfrac{0-2019}{0-(-1)} = -2019 \implies f[-1,0,1] = \dfrac{f[0,1]-f[-1,0]}{1-(-1)} = \dfrac{2021-(-2019)}{2} = \mathbf{2020}$；<br/>
          • 4 次多项式 $f(x)=2020x^4+x$ 的 4 阶差商恒等于首项系数 $2020$，由递推公式：
          $$f[-2,-1,0,1,2] = \frac{f[-1,0,1,2]-f[-2,-1,0,1]}{2-(-2)} = 2020 \implies f[-2,-1,0,1] = 8600 - 4\times 2020 = \mathbf{520}$$`
        },
        {
          id: 'e2021-f3', type: 'fill', label: '填空 7–8、10（牛顿法、Simpson、ODE 表头）', score: 20, tags: ['Ch7', 'Ch6', 'Ch9'],
          question: R`(7) 牛顿格式 $x^{(k+1)}=\underline{\qquad}$；全局收敛初值至少满足 ______；一般为 ______ 收敛；<br/>
          (8) $[-1,1]$ 上 Simpson 公式 $Q(f)=\underline{\qquad}$，误差 $E_2=\underline{\qquad}$，代数精度 $m=\underline{\quad}$；<br/>
          (10) 对 $y'=\lambda y$ 用 Simpson 公式为 $y_{i+1}=\underline{\qquad}$，局部截断误差 ______，是 ______ 阶公式，可用 ______ 方法求同精度表头。`,
          answerDisplay: '(7) $x^{(k)}-\\frac{f(x^{(k)})}{f\'(x^{(k)})}$，$f(x^{(0)})f\'\'(x^{(0)})>0$，二阶；(8) $\\frac{1}{3}[f(-1)+4f(0)+f(1)]$，$-\\frac{1}{90}f^{(4)}(\\xi)$，$3$；(10) $y_{i-1}+\\frac{\\lambda h}{3}(y_{i-1}+4y_i+y_{i+1})$，$-\\frac{h^5}{90}y^{(5)}(\\xi)$，$4$，经典 4 阶 Runge-Kutta (RK4)',
          accept: ['二阶,3,4,rk4'],
          solution: R`<strong>逐空解析</strong>：<br/>
          <strong>(7) 牛顿迭代法</strong>：<br/>
          ① 迭代格式：$x^{(k+1)}=\mathbf{x^{(k)}-\dfrac{f(x^{(k)})}{f'(x^{(k)})}}$；<br/>
          ② 由牛顿法全局收敛定理（TH 7.1.4）：在 $f', f''$ 不变号的含根区间上，初值 $x^{(0)}$ 至少须满足 $\mathbf{f(x^{(0)})f''(x^{(0)}) > 0}$；<br/>
          ③ 单根情形下，牛顿法一般为<strong>二阶（平方）</strong>收敛。<br/>
          <strong>(8) $[-1,1]$ 上的 Simpson 求积公式</strong>：<br/>
          步长 $h=\frac{1-(-1)}{2}=1$，公式为 $Q(f)=\frac{h}{3}[f(-1)+4f(0)+f(1)]=\mathbf{\dfrac{1}{3}[f(-1)+4f(0)+f(1)]}$；<br/>
          截断误差 $E_2=-\frac{h^5}{90}f^{(4)}(\xi)=\mathbf{-\dfrac{1}{90}f^{(4)}(\xi)}\;(\xi\in(-1,1))$；<br/>
          对 $1,x,x^2,x^3$ 均精确成立、对 $x^4$ 不精确，故代数精度 $m=\mathbf{3}$。<br/>
          <strong>(10) 常微分方程的 Simpson 线性多步法</strong>：<br/>
          ① 对 $y'=\lambda y$ 在 $[t_{i-1},t_{i+1}]$ 上积分并用 Simpson 公式近似，得 $y_{i+1}=\mathbf{y_{i-1}+\dfrac{\lambda h}{3}(y_{i-1}+4y_i+y_{i+1})}$；<br/>
          ② 局部截断误差直接承自 Simpson 积分余项（$f=y'$）：$\mathbf{-\dfrac{h^5}{90}y^{(5)}(\xi)}$（$\xi\in(t_{i-1},t_{i+1})$）；<br/>
          ③ 因局部截断误差为 $O(h^{4+1})$，故它是 <strong>4 阶</strong>线性两步法；<br/>
          ④ 启动两步法需要初值 $y_0$ 与表头 $y_1$，为保持整体 4 阶精度，必须用同精度的单步法即<strong>经典 4 阶 Runge-Kutta (RK4)</strong> 方法计算 $y_1$！`
        }
      ],
      shortQuestions: [
        {
          id: 'e2021-s1', type: 'short', label: '简答 1（6分 · Ch2 LU 分解与求解）', score: 6, tags: ['LU分解'],
          question: R`对 $\begin{cases}x_1+2x_2+3x_3=4\\2x_1+5x_2+2x_3=4\\3x_1+x_2+5x_3=8\end{cases}$ 作 $LU$ 分解并求解。`,
          hint: R`全整数 $L, U$，解极简：$(1,0,1)^T$！`,
          solution: R`
            <p><strong>第一步：Doolittle $A=LU$ 分解（逐行算 $U$、逐列算 $L$）</strong><br/>
            系数矩阵 $A=\begin{pmatrix}1&2&3\\2&5&2\\3&1&5\end{pmatrix},\; b=\begin{pmatrix}4\\4\\8\end{pmatrix}$：<br/>
            • 第 1 行 $U$：$u_{11}=1,\; u_{12}=2,\; u_{13}=3$；<br/>
            • 第 1 列 $L$：$l_{21}=\dfrac{2}{1}=2,\quad l_{31}=\dfrac{3}{1}=3$；<br/>
            • 第 2 行 $U$：$u_{22}=5 - 2\times 2 = 1,\quad u_{23}=2 - 2\times 3 = -4$；<br/>
            • 第 2 列 $L$：$l_{32}=\dfrac{1 - 3\times 2}{1} = -5$；<br/>
            • 第 3 行 $U$：$u_{33}=5 - (3\times 3 + (-5)\times(-4)) = 5 - (9 + 20) = -24$。<br/>
            故得分解结果：
            $$L=\begin{pmatrix}1&0&0\\2&1&0\\3&-5&1\end{pmatrix},\qquad U=\begin{pmatrix}1&2&3\\0&1&-4\\0&0&-24\end{pmatrix}$$</p>
            <p><strong>第二步：前代求解 $Ly=b$</strong><br/>
            • $y_1 = 4$；<br/>
            • $y_2 = 4 - 2y_1 = 4 - 8 = -4$；<br/>
            • $y_3 = 8 - 3y_1 - (-5)y_2 = 8 - 12 - 20 = -24$。<br/>
            即 $y = (4,\; -4,\; -24)^T$。</p>
            <p><strong>第三步：回代求解 $Ux=y$ 并验算</strong><br/>
            • $x_3 = \dfrac{-24}{-24} = 1$；<br/>
            • $x_2 = \dfrac{-4 - (-4)x_3}{1} = -4 + 4 = 0$；<br/>
            • $x_1 = \dfrac{4 - 2x_2 - 3x_3}{1} = 4 - 0 - 3 = 1$。<br/>
            故方程组的解为 $\mathbf{x = (1,\; 0,\; 1)^T}$。<br/>
            <em>（代回原方程验算：$1+0+3=4,\; 2+0+2=4,\; 3+0+5=8$，三行全中！）</em></p>`,
          rubric: ['正确分解出单位下三角矩阵 L 和上三角矩阵 U（4分）', '前代正确求得 y=(4,-4,-24)^T（1分）', '回代正确求得解 x=(1,0,1)^T（1分）']
        },
        {
          id: 'e2021-s2', type: 'short', label: '简答 2（6分 · Ch4 4次 Hermite 插值）', score: 6, tags: ['Hermite插值'],
          question: R`求满足 $y(0)=1;\; y(1)=2, y'(1)=1, y''(1)=2;\; y(3)=-1$ 的不超过 4 次插值多项式。`,
          hint: R`节点 $0, 1, 1, 1, 3$ 列差商表，记得 $f[1,1,1]=2/2!=1$！`,
          solution: R`
            <p><strong>第一步：列出重节点差商表</strong><br/>
            共 5 个插值条件，对应节点 $0, 1, 1, 1, 3$。特别注意重节点差商与导数的阶乘关系：$f[1,1]=y'(1)=1$，$f[1,1,1]=\dfrac{y''(1)}{2!}=\dfrac{2}{2}=1$：</p>
            <table class="data-table">
              <thead><tr><th>$x_i$</th><th>$f(x_i)$</th><th>1 阶差商</th><th>2 阶差商</th><th>3 阶差商</th><th>4 阶差商</th></tr></thead>
              <tbody>
                <tr><td>$0$</td><td><strong>$1$</strong></td><td></td><td></td><td></td><td></td></tr>
                <tr><td>$1$</td><td>$2$</td><td><strong>$\dfrac{2-1}{1-0}=1$</strong></td><td></td><td></td><td></td></tr>
                <tr><td>$1$</td><td>$2$</td><td>$y'(1)=1$</td><td><strong>$\dfrac{1-1}{1-0}=0$</strong></td><td></td><td></td></tr>
                <tr><td>$1$</td><td>$2$</td><td>$y'(1)=1$</td><td>$\dfrac{y''(1)}{2!}=1$</td><td><strong>$\dfrac{1-0}{1-0}=1$</strong></td><td></td></tr>
                <tr><td>$3$</td><td>$-1$</td><td>$\dfrac{-1-2}{3-1}=-\dfrac{3}{2}$</td><td>$\dfrac{-3/2-1}{3-1}=-\dfrac{5}{4}$</td><td>$\dfrac{-5/4-1}{3-1}=-\dfrac{9}{8}$</td><td><strong>$\dfrac{-9/8-1}{3-0}=-\dfrac{17}{24}$</strong></td></tr>
              </tbody>
            </table>
            <p><strong>第二步：写出 4 次 Hermite 插值多项式</strong><br/>
            沿表主对角线 $1,\; 1,\; 0,\; 1,\; -\dfrac{17}{24}$ 写出 Newton-Hermite 形式：
            $$\begin{aligned}
            H_4(x) &= 1 + 1\cdot x + 0\cdot x(x-1) + 1\cdot x(x-1)^2 - \frac{17}{24}x(x-1)^3 \\
            &= \mathbf{1 + x + x(x-1)^2 - \frac{17}{24}x(x-1)^3}
            \end{aligned}$$
            （展开标准幂次形式为 $-\dfrac{17}{24}x^4 + \dfrac{25}{8}x^3 - \dfrac{33}{8}x^2 + \dfrac{65}{24}x + 1$，考场保留牛顿乘积形式即满分且不易展开算错！）<br/>
            <strong>第三步：验算与余项补充</strong><br/>
            验算端点 $x=3$：$H_4(3)=1+3+3\times 4-\frac{17}{24}\times 3\times 8 = 16-17 = -1$，精确吻合！<br/>
            <em>（补充余项：$R_4(x)=\dfrac{f^{(5)}(\xi)}{120}x(x-1)^3(x-3),\; \xi\in(0,3)$。）</em></p>`,
          rubric: ['正确处理 f[1,1]=1 与 f[1,1,1]=y\'\'(1)/2!=1 并列出完整 4 阶差商表（4分）', '正确写出 H4(x)（2分）']
        },
        {
          id: 'e2021-s3', type: 'short', label: '简答 3（6分 · Ch5 最小二乘直线）', score: 6, tags: ['最小二乘'],
          question: R`对数据 $(1,-1),(3,1),(4,0),(5,1),(8,4)$ 求 $p(x)=a+bx$ 的最小二乘拟合函数。`,
          hint: R`$\sum x_i=21,\; \sum x_i^2=115,\; \sum y_i=5,\; \sum x_iy_i=39$！`,
          solution: R`
            <p><strong>第一步：选取基函数 $1, x$ 并列表计算各项求和（$m=5$）</strong></p>
            <table class="data-table">
              <thead><tr><th>$x_i$</th><th>$1$</th><th>$3$</th><th>$4$</th><th>$5$</th><th>$8$</th><th>总和 $\sum$</th></tr></thead>
              <tbody>
                <tr><td>$y_i$</td><td>$-1$</td><td>$1$</td><td>$0$</td><td>$1$</td><td>$4$</td><td><strong>$5$</strong></td></tr>
                <tr><td>$x_i$</td><td>$1$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$8$</td><td><strong>$21$</strong></td></tr>
                <tr><td>$x_i^2$</td><td>$1$</td><td>$9$</td><td>$16$</td><td>$25$</td><td>$64$</td><td><strong>$115$</strong></td></tr>
                <tr><td>$x_i y_i$</td><td>$-1$</td><td>$3$</td><td>$0$</td><td>$5$</td><td>$32$</td><td><strong>$39$</strong></td></tr>
              </tbody>
            </table>
            <p><strong>第二步：建立法方程组</strong><br/>
            $$\begin{pmatrix}5 & 21\\21 & 115\end{pmatrix}\begin{pmatrix}a\\b\end{pmatrix}=\begin{pmatrix}5\\39\end{pmatrix}$$</p>
            <p><strong>第三步：求解法方程组</strong><br/>
            系数行列式 $\Delta = 5\times 115 - 21^2 = 575 - 441 = 134$。<br/>
            由 Cramer 法则：
            $$a = \frac{5\times 115 - 21\times 39}{134} = \frac{575 - 819}{134} = \frac{-244}{134} = -\frac{122}{67} \approx -1.8209$$
            $$b = \frac{5\times 39 - 21\times 5}{134} = \frac{195 - 105}{134} = \frac{90}{134} = \frac{45}{67} \approx 0.6716$$
            故所求最小二乘拟合直线为：
            $$\mathbf{p(x) = -\frac{122}{67} + \frac{45}{67}x \approx -1.8209 + 0.6716x}$$</p>`,
          rubric: ['正确计算全部求和项并列出法方程（3分）', '正确求得 a=-122/67, b=45/67 并写出 p(x)（3分）']
        },
        {
          id: 'e2021-s4', type: 'short', label: '简答 4（8分 · Ch3 对称正定阵 GS 收敛 / Jacobi 发散）', score: 8, tags: ['对称正定', 'Jacobi', 'Gauss-Seidel'],
          question: R`对 $\begin{cases}2x_1+3x_2+4x_3=20\\3x_1+6x_2+8x_3=30\\4x_1+8x_2+21x_3=40\end{cases}$，写出 Jacobi 与 GS 格式并讨论收敛性。`,
          hint: R`与 2022 简答 4 套路完全一致！验 $A$ 正定（$\Delta=2,3,31>0$），验 $2D-A$ 行列式 $-353 \lt 0$！`,
          solution: R`
            <p><strong>第一步：写出 Jacobi 与 Gauss-Seidel 分量迭代格式</strong><br/>
            • <strong>Jacobi 迭代格式</strong>：
            $$\begin{cases}x_1^{(k+1)} = \dfrac{1}{2}\left(20 - 3x_2^{(k)} - 4x_3^{(k)}\right)\\[4pt] x_2^{(k+1)} = \dfrac{1}{6}\left(30 - 3x_1^{(k)} - 8x_3^{(k)}\right)\\[4pt] x_3^{(k+1)} = \dfrac{1}{21}\left(40 - 4x_1^{(k)} - 8x_2^{(k)}\right)\end{cases}$$
            • <strong>Gauss-Seidel 迭代格式</strong>：
            $$\begin{cases}x_1^{(k+1)} = \dfrac{1}{2}\left(20 - 3x_2^{(k)} - 4x_3^{(k)}\right)\\[4pt] x_2^{(k+1)} = \dfrac{1}{6}\left(30 - 3x_1^{(k+1)} - 8x_3^{(k)}\right)\\[4pt] x_3^{(k+1)} = \dfrac{1}{21}\left(40 - 4x_1^{(k+1)} - 8x_2^{(k+1)}\right)\end{cases}$$</p>
            <p><strong>第二步：检验 $A$ 的对称正定性（判 GS 收敛性）</strong><br/>
            系数矩阵 $A=\begin{pmatrix}2&3&4\\3&6&8\\4&8&21\end{pmatrix}$ 显然为实对称矩阵（$A^T=A$），逐一计算各阶顺序主子式：<br/>
            • $\Delta_1 = 2 > 0$；<br/>
            • $\Delta_2 = \begin{vmatrix}2&3\\3&6\end{vmatrix} = 12 - 9 = 3 > 0$；<br/>
            • $\Delta_3 = \det(A) = 2(6\times 21 - 8\times 8) - 3(3\times 21 - 8\times 4) + 4(3\times 8 - 6\times 4) = 2(126-64) - 3(63-32) + 4(0) = 124 - 93 = 31 > 0$。<br/>
            各阶顺序主子式均大于 0，故 $A$ <strong>对称正定</strong>！由定理 3.3.2（对称正定阵判定定理），<strong>Gauss-Seidel 迭代法对任意初值收敛</strong>！</p>
            <p><strong>第三步：检验 $2D-A$ 的正定性（判 Jacobi 收敛性）</strong><br/>
            当 $A$ 对称正定时，由定理 3.3.2 知：Jacobi 迭代法收敛的<strong>充要条件</strong>是 $2D-A$ 对称正定。<br/>
            计算 $2D-A = \begin{pmatrix}2&-3&-4\\-3&6&-8\\-4&-8&21\end{pmatrix}$，展开其三阶顺序主子式：
            $$\begin{aligned}
            \det(2D-A) &= 2(6\times 21 - (-8)(-8)) - (-3)((-3)\times 21 - (-8)(-4)) + (-4)((-3)(-8) - 6(-4)) \\
            &= 2(126-64) + 3(-63-32) - 4(24+24) \\
            &= 124 - 285 - 192 = \mathbf{-353 \lt 0}
            \end{aligned}$$
            可见 $2D-A$ <strong>不是正定矩阵</strong>，故 <strong>Jacobi 迭代法不收敛（发散）</strong>！</p>`,
          rubric: ['完整写出 Jacobi（1.5分）与 GS（1.5分）两个分量迭代格式（共3分）', '计算 A 的三阶顺序主子式证 A 对称正定，引用定理 3.3.2 得 GS 收敛（2.5分）', '计算 det(2D-A)=-353<0 证 2D-A 不正定，引用充要条件得 Jacobi 发散（2.5分）']
        },
        {
          id: 'e2021-s5', type: 'short', label: '简答 5（8分 · Ch6 [-h,h] 两点 Gauss 公式）', score: 8, tags: ['Gauss型求积'],
          question: R`求 $\displaystyle\int_{-h}^h f(x)dx \approx A_0f(x_0)+A_1f(x_1)$ 的最高代数精度系数、节点、代数精度与误差估计式。`,
          hint: R`把 $[-1,1]$ 两点 Gauss 按 $x=ht$ 缩放！权重 $h, h$，节点 $\mp\frac{\sqrt{3}}{3}h$，误差 $\frac{h^5}{135}f^{(4)}(\xi)$！`,
          solution: R`
            <p><strong>第一步：建立最高代数精度方程组</strong><br/>
            共有 $A_0, A_1, x_0, x_1$ 四个待定参数（2 点 Gauss 公式最高代数精度可达 $2\times 2-1=3$），令公式对 $f(x)=1, x, x^2, x^3$ 精确成立：<br/>
            • $f(x)=1$：$A_0 + A_1 = \displaystyle\int_{-h}^h 1\,dx = 2h$ &nbsp;&nbsp;(1)<br/>
            • $f(x)=x$：$A_0 x_0 + A_1 x_1 = \displaystyle\int_{-h}^h x\,dx = 0$ &nbsp;&nbsp;(2)<br/>
            • $f(x)=x^2$：$A_0 x_0^2 + A_1 x_1^2 = \displaystyle\int_{-h}^h x^2\,dx = \dfrac{2}{3}h^3$ &nbsp;&nbsp;(3)<br/>
            • $f(x)=x^3$：$A_0 x_0^3 + A_1 x_1^3 = \displaystyle\int_{-h}^h x^3\,dx = 0$ &nbsp;&nbsp;(4)</p>
            <p><strong>第二步：消元求解节点与权重</strong><br/>
            由 (2) 得 $A_1 x_1 = -A_0 x_0$，代入 (4) 得 $A_0 x_0^3 - A_0 x_0 x_1^2 = A_0 x_0 (x_0^2 - x_1^2) = 0$。<br/>
            由 (3) 知 $A_0, x_0$ 不能同时为 $0$，且节点互异 $x_0 \neq x_1$，故必有 $x_1 = -x_0$。<br/>
            将 $x_1 = -x_0$ 代回 (2) 得 $A_0 = A_1$，再代入 (1) 得 $\mathbf{A_0 = A_1 = h}$。<br/>
            将 $A_0 = A_1 = h$ 及 $x_1 = -x_0$ 代入 (3) 得 $2h x_0^2 = \dfrac{2}{3}h^3 \implies x_0^2 = \dfrac{h^2}{3}$，不妨取 $x_0 \lt x_1$，即：
            $$\mathbf{x_0 = -\frac{\sqrt{3}}{3}h,\qquad x_1 = \frac{\sqrt{3}}{3}h}$$
            求积公式为：$\displaystyle\int_{-h}^h f(x)dx \approx h\left[f\!\left(-\frac{\sqrt{3}}{3}h\right)+f\!\left(\frac{\sqrt{3}}{3}h\right)\right]$。</p>
            <p><strong>第三步：验证代数精度并推导误差估计式</strong><br/>
            检验 $f(x)=x^4$：精确积分 $\displaystyle\int_{-h}^h x^4dx = \dfrac{2}{5}h^5$；求积值 $h\left(\dfrac{h^4}{9}+\dfrac{h^4}{9}\right) = \dfrac{2}{9}h^5$。<br/>
            因为 $R[x^4] = \dfrac{2}{5}h^5 - \dfrac{2}{9}h^5 = \dfrac{8}{45}h^5 \neq 0$，故该公式的<strong>最高代数精度为 3 阶</strong>。<br/>
            由 Gauss 求积余项公式（或 $E(f)=\dfrac{R[x^4]}{4!}f^{(4)}(\xi)$）：
            $$E(f) = \frac{8h^5 / 45}{24}f^{(4)}(\xi) = \mathbf{\frac{h^5}{135}f^{(4)}(\xi),\qquad \xi\in(-h,h)}$$</p>`,
          rubric: ['列出 4 个代数精度方程组（2分）', '正确消元解出 A0=A1=h 与 x0,1=∓(√3/3)h（2分）', '检验 x⁴ 确认最高代数精度 m=3（2分）', '正确推导出误差式 (h⁵/135)f^(4)(ξ) 且标明 ξ∈(-h,h)（2分）']
        },
        {
          id: 'e2021-s6', type: 'short', label: '简答 6（6分 · Ch7 莱昂纳多方程唯一实根与全局牛顿法）', score: 6, tags: ['牛顿法', '全局收敛'],
          question: R`莱昂纳多方程 $f(x)=x^3+2x^2+10x-20=0$ 有一根 $x^*\approx 1.3688$，问该方程还有其它实根吗？构造全局收敛的迭代格式并证明。`,
          hint: R`算导数 $f'(x)=3x^2+4x+10$，判别式 $\Delta=16-120 \lt 0 \implies f'(x)>0$ 恒严格递增，故<strong>无其它实根</strong>！`,
          solution: R`
            <p><strong>第一步：证明方程无其它实根</strong><br/>
            对 $f(x)=x^3+2x^2+10x-20$ 求一阶导数：
            $$f'(x) = 3x^2 + 4x + 10 = 3\left(x+\frac{2}{3}\right)^2 + \frac{26}{3}$$
            （或计算判别式 $\Delta = 4^2 - 4\times 3\times 10 = 16 - 120 = -104 \lt 0$ 且二次项系数 $3>0$）。<br/>
            因此对 $\forall x\in\mathbb{R}$ 恒有 $f'(x) > 0$，即 $f(x)$ 在 $(-\infty,+\infty)$ 上严格单调递增，故方程 $f(x)=0$ <strong>仅此唯一实根，没有其它实根</strong>（另两根为一对共轭复根）。</p>
            <p><strong>第二步：构造全局收敛的牛顿迭代格式</strong><br/>
            由牛顿迭代公式 $x_{k+1}=x_k-\dfrac{f(x_k)}{f'(x_k)}$，得：
            $$\mathbf{x_{k+1} = x_k - \frac{x_k^3+2x_k^2+10x_k-20}{3x_k^2+4x_k+10} = \frac{2x_k^3+2x_k^2+20}{3x_k^2+4x_k+10}}$$</p>
            <p><strong>第三步：利用 TH 7.1.4 严格证明全局收敛性</strong><br/>
            取闭区间 $[1,2]$，逐条验证牛顿法全局收敛定理（TH 7.1.4）的四个条件：<br/>
            ① <strong>端点异号</strong>：$f(1)=1+2+10-20=-7 \lt 0$，$f(2)=8+8+20-20=16 > 0$，故 $f(1)f(2) \lt 0$；<br/>
            ② <strong>一阶导数不变号</strong>：在 $[1,2]$ 上 $f'(x)=3x^2+4x+10 > 0$ 恒成立；<br/>
            ③ <strong>二阶导数不变号</strong>：$f''(x)=6x+4 > 0$ 在 $[1,2]$ 上恒成立；<br/>
            ④ <strong>初值同号条件</strong>：选取初值 $\mathbf{x_0 = 2}$（或区间内任意 $x_0\in[1.4,2]$），满足 $f(2)f''(2)=16\times 16=256 > 0$。<br/>
            四个条件全部满足，由 TH 7.1.4 知，从 $x_0=2$ 出发的牛顿迭代序列 $\{x_k\}$ <strong>单调递减并全局二阶收敛于唯一实根 $x^*$</strong>！</p>`,
          rubric: ['求导并证明 f\'(x)>0 恒成立，得出方程无其它实根（3分）', '正确写出牛顿迭代格式（1分）', '选定区间 [1,2] 与初值 x0=2，完整验证 TH 7.1.4 四个条件证全局收敛（2分）']
        },
        {
          id: 'e2021-s7', type: 'short', label: '简答 7（6分 · Ch4 差商性质 4.3.1 秒杀求和）', score: 6, tags: ['差商性质'],
          question: R`若 6 次多项式 $f(x)=a_6x^6+\cdots+a_0$ 有 6 个互异实根 $x_1,\dots,x_6$，求 $\displaystyle\sum_{i=1}^6\dfrac{x_i^3+2x_i+1}{f'(x_i)}$ 的值。`,
          hint: R`令 $g(x)=x^3+2x+1$，注意到 $f(x)=a_6\omega(x) \implies f'(x_i)=a_6\omega'(x_i)$，于是原式 $= \dfrac{1}{a_6}g[x_1,\dots,x_6]$！5 阶差商作用于 3 次多项式秒等于 <strong>0</strong>！`,
          solution: R`
            <p><strong>第一步：将 $f(x)$ 与节点多项式 $\omega(x)$ 建立联系</strong><br/>
            因 $f(x)$ 是 6 次多项式（$a_6\neq 0$）且以互异实数 $x_1,x_2,\dots,x_6$ 为全部根，由代数基本定理可因式分解为：
            $$f(x) = a_6\prod_{k=1}^6(x-x_k) = a_6\,\omega(x),\qquad \text{其中 }\omega(x)=\prod_{k=1}^6(x-x_k)$$
            两边求导并代入节点 $x=x_i$，得 $f'(x_i) = a_6\,\omega'(x_i)\;(i=1,2,\dots,6)$。</p>
            <p><strong>第二步：利用差商与函数值的关系（性质 4.3.1）转化求和</strong><br/>
            设辅助多项式 $g(x)=x^3+2x+1$。由差商性质 $g[x_1,x_2,\dots,x_6] = \displaystyle\sum_{i=1}^6\dfrac{g(x_i)}{\omega'(x_i)}$，有：
            $$\sum_{i=1}^6\frac{x_i^3+2x_i+1}{f'(x_i)} = \sum_{i=1}^6\frac{g(x_i)}{a_6\,\omega'(x_i)} = \frac{1}{a_6}\sum_{i=1}^6\frac{g(x_i)}{\omega'(x_i)} = \frac{1}{a_6}\,g[x_1,x_2,x_3,x_4,x_5,x_6]$$</p>
            <p><strong>第三步：由高阶差商性质求值</strong><br/>
            根据差商与导数的关系：$g[x_1,x_2,x_3,x_4,x_5,x_6] = \dfrac{g^{(5)}(\xi)}{5!}$。<br/>
            由于 $g(x)=x^3+2x+1$ 仅为 3 次多项式，其 5 阶导数 $g^{(5)}(x)\equiv 0$，故 5 阶差商 $g[x_1,\dots,x_6]=0$。<br/>
            因此原求和式的值为 $\mathbf{0}$！</p>`,
          rubric: ['写出 f(x)=a6·ω(x) 及 f\'(xi)=a6·ω\'(xi)（2分）', '运用性质 4.3.1 将原式转化为 (1/a6)g[x1,...,x6]（2分）', '由 5 阶差商作用于 3 次多项式恒为 0 得出最终值为 0（2分）']
        }
      ]
    },

    // ==================== 2022年2月（含官方答案 · 与原总结卷一合并去重） ====================
    {
      id: 'exam-2022',
      year: 2022,
      sortKey: 2022.02,
      yearBadge: '2022 ★官答',
      era: '2020-2026',
      title: '2022年2月《计算方法》真题（含官方答案）',
      subtitle: '来源：《2022年真题.pdf》+《总结》P37–P40（合并去重）· 满分 100 分 · 同步官方采分点',
      examDate: '2022年2月',
      hasOfficialAns: true,
      hasLegacyTopic: false,
      part1Title: '一、填空题（17 空 × 3 分 = 51 分）',
      part2Title: '二、简答与计算题（7 题 × 7 分 = 49 分 · 同步官方采分点）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e1-f1', type: 'fill', label: '填空 1（3分）', score: 3, tags: ['Ch1 有效数字'],
          question: R`近似数 $x^* = 0.231$ 关于真值 $x = 0.229$ 有 ______ 位有效数字。`,
          answerDisplay: '$2$',
          accept: ['2', '2位'],
          solution: R`<strong>官方答案：$2$</strong>。<br/>
          将近似数规格化：$x^* = 0.231 \times 10^0$，故阶码 $l=0$。计算绝对误差：
          $$|x - x^*| = |0.229 - 0.231| = 0.002$$
          对比有效数字判定不等式 $|x-x^*|\le \frac{1}{2}\times 10^{l-n}$：因 $0.5\times 10^{-3} \lt 0.002 \le 0.5\times 10^{-2} = \frac{1}{2}\times 10^{0-2}$，故最大满足条件的正整数 $n=\mathbf{2}$（即 2 位有效数字）。`
        },
        {
          id: 'e1-f2', type: 'fill', label: '填空 2（9分）', score: 9, tags: ['Ch2 范数', '条件数'],
          question: R`已知向量 $x=(1, 3, 5, 7, 9)^T$，则 $\|x\|_2 = \underline{\qquad}$；已知矩阵 $A=\begin{pmatrix}1 & 4\\3 & 8\end{pmatrix}$，则 $\|A\|_1 = \underline{\qquad}$，$\mathrm{cond}_\infty(A) = \underline{\qquad}$。`,
          answerDisplay: '$\\sqrt{165}$，$12$，$33$',
          accept: ['sqrt(165),12,33', '√165,12,33'],
          solution: R`<strong>官方答案与逐空解析</strong><em>（注：官方打印稿原印 $\|A\|_1=11$，已由阅卷人手写划改为正确值 $12$）</em>：<br/>
          ① $\|x\|_2 = \sqrt{1^2+3^2+5^2+7^2+9^2} = \sqrt{1+9+25+49+81} = \mathbf{\sqrt{165}}$；<br/>
          ② 列和范数 $\|A\|_1 = \max\{|1|+|3|,\; |4|+|8|\} = \max\{4,\; 12\} = \mathbf{12}$；<br/>
          ③ 先算行和范数 $\|A\|_\infty = \max\{|1|+|4|,\; |3|+|8|\} = \max\{5,\; 11\} = 11$；<br/>
          再求逆矩阵：$\det(A)=1\times 8 - 4\times 3 = -4$，$A^{-1} = -\dfrac{1}{4}\begin{pmatrix}8&-4\\-3&1\end{pmatrix} = \begin{pmatrix}-2 & 1\\3/4 & -1/4\end{pmatrix}$，<br/>
          $\|A^{-1}\|_\infty = \max\{|-2|+|1|,\; |\frac{3}{4}|+|-\frac{1}{4}|\} = \max\{3,\; 1\} = 3$，<br/>
          故 $\mathrm{cond}_\infty(A) = \|A\|_\infty\|A^{-1}\|_\infty = 11\times 3 = \mathbf{33}$。`
        },
        {
          id: 'e1-f3', type: 'fill', label: '填空 3（3分）', score: 3, tags: ['Ch4 Lagrange基函数'],
          question: R`设 $x_i = i,\; l_i(x)$ 为对应 Lagrange 基函数（$i=0,1,\dots,n,\; n\ge 1$），则 $\displaystyle\sum_{k=0}^n k l_k(0) = \underline{\qquad}$。`,
          answerDisplay: '$0$',
          accept: ['0'],
          solution: R`<strong>官方答案：$0$</strong>。<br/>
          法一（多项式精确还原）：取 $f(x)=x$（1 次多项式，$1\le n$），其 Lagrange 插值恒等式为 $\sum_{k=0}^n x_k l_k(x) = \sum_{k=0}^n k l_k(x) \equiv x$，令 $x=0$ 即得 $\mathbf{0}$。<br/>
          法二（Kronecker 性质）：因为 $x_0=0$，有 $l_0(0)=1$，而 $k\ge 1$ 时 $l_k(0)=l_k(x_0)=0$，故原式 $=0\cdot 1 + \sum_{k=1}^n k\cdot 0 = \mathbf{0}$。`
        },
        {
          id: 'e1-f4', type: 'fill', label: '填空 4（6分）', score: 6, tags: ['Ch4 插值秒杀', '差商'],
          question: R`设 $f(x)=2022x^5+x^3+12x+3$，则以 $-2,-1,0,1,2$ 为节点的不超过四次插值多项式 $L_4(x)=\underline{\qquad}$，差商 $f[-2,-1,0,1,2]=\underline{\qquad}$。`,
          answerDisplay: '$10111x^3 - 8076x + 3$，$0$',
          accept: ['10111x^3-8076x+3,0'],
          solution: R`<strong>官方答案与推导</strong>：<br/>
          ① 构造节点多项式 $\omega_5(x)=(x+2)(x+1)x(x-1)(x-2)=x(x^2-1)(x^2-4)=x^5-5x^3+4x$。<br/>
          用 $f(x)$ 减去 $2022\omega_5(x)$ 消去 $x^5$ 项：
          $$P(x) = f(x) - 2022\omega_5(x) = (2022x^5+x^3+12x+3) - (2022x^5-10110x^3+8088x) = 10111x^3 - 8076x + 3$$
          因为 $\deg P(x)=3 \le 4$，且在 5 个节点处 $\omega_5(x_i)=0 \implies P(x_i)=f(x_i)$，由插值多项式唯一性即得 $\mathbf{L_4(x)=10111x^3 - 8076x + 3}$！<br/>
          ② $L_4(x)$ 的 $x^4$ 项系数正是 4 阶差商 $f[-2,-1,0,1,2]$，由上式不含 $x^4$ 项，立得 $f[-2,-1,0,1,2]=\mathbf{0}$！`
        },
        {
          id: 'e1-f5', type: 'fill', label: '填空 5（6分）', score: 6, tags: ['Ch4 三次样条'],
          question: R`已知 $s(x)=\begin{cases}x^3+x^2, & 0\le x\le 1\\2x^3+ax^2+bx-1, & 1\le x\le 2\end{cases}$ 是以 $0,1,2$ 为节点的三次样条，则 $a=\underline{\qquad}$，$b=\underline{\qquad}$。`,
          answerDisplay: '$a = -2,\\; b = 3$',
          accept: ['-2,3', 'a=-2,b=3'],
          solution: R`<strong>官方答案与推导</strong>：<br/>
          记左段 $s_1(x)=x^3+x^2$，右段 $s_2(x)=2x^3+ax^2+bx-1$。由三次样条定义，$s(x)\in C^2[0,2]$，在内节点 $x=1$ 处满足 $s, s', s''$ 均连续：<br/>
          • $s''(1^-)=s''(1^+)$：$6(1)+2 = 12(1)+2a \implies 8 = 12+2a \implies \mathbf{a=-2}$；<br/>
          • $s'(1^-)=s'(1^+)$：$3(1)^2+2(1) = 6(1)^2+2a(1)+b \implies 5 = 6-4+b \implies \mathbf{b=3}$；<br/>
          • 检验 $s(1^-)=s(1^+)$：$1+1=2$，$2+(-2)+3-1=2$，完全吻合！`
        },
        {
          id: 'e1-f6', type: 'fill', label: '填空 6（6分）', score: 6, tags: ['Ch5 最小二乘'],
          question: R`对数据 $(-2,2.5),\;(-1,2),\;(0,1),\;(1,-1),\;(2,-1.5)$，确定最小二乘拟合函数 $p(x)=ax+b$，则法方程是 ______，近似函数 $p(x)=\underline{\qquad}$。`,
          answerDisplay: '$\\begin{pmatrix}10&0\\\\0&5\\end{pmatrix}\\begin{pmatrix}a\\\\b\\end{pmatrix}=\\begin{pmatrix}-11\\\\3\\end{pmatrix}$，$p(x)=-1.1x+0.6$',
          accept: ['-1.1x+0.6', '-11/10x+3/5'],
          solution: R`<strong>官方答案与推导</strong>：<br/>
          基函数顺序为 $\varphi_1(x)=x,\; \varphi_2(x)=1$（对应参数 $a, b$），计算各项求和：<br/>
          • $\sum x_i^2 = 4+1+0+1+4 = 10$；$\sum x_i = -2-1+0+1+2 = 0$（对称节点消元！）；$\sum 1 = 5$；<br/>
          • $\sum x_i y_i = (-2)(2.5)+(-1)(2)+0+(1)(-1)+(2)(-1.5) = -5-2-1-3 = -11$；<br/>
          • $\sum y_i = 2.5+2+1-1-1.5 = 3$。<br/>
          故法方程为 $\mathbf{\begin{pmatrix}10&0\\0&5\end{pmatrix}\begin{pmatrix}a\\b\end{pmatrix}=\begin{pmatrix}-11\\3\end{pmatrix}}$，直接解得 $a=-1.1,\; b=0.6$，即 $\mathbf{p(x)=-1.1x+0.6}$。`
        },
        {
          id: 'e1-f7', type: 'fill', label: '填空 7（6分）', score: 6, tags: ['Ch6 高斯求积', '数值微分'],
          question: R`设 $f(x)=x^4+3x^3+5x+1$，用 3 点高斯求积算 $\int_0^1 f(x)dx$ 截断误差为 ______；$f''(x)\approx\dfrac{f(x+h)-2f(x)+f(x-h)}{h^2}$ 的代数精度为 ______。`,
          answerDisplay: '$0$，$3$',
          accept: ['0,3'],
          solution: R`<strong>官方答案与推导</strong>：<br/>
          ① 3 点 Gauss 求积公式最高代数精度为 $2\times 3-1=5$。因为被积函数 $f(x)$ 是 4 次多项式（$4\le 5$），求积公式对其精确成立，故截断误差为 $\mathbf{0}$。<br/>
          ② 将 $f(x)=1, x, x^2, x^3, x^4$ 逐一或用 Taylor 展开检验中心二阶差分：
          $$\frac{f(x+h)-2f(x)+f(x-h)}{h^2} = f''(x) + \frac{h^2}{12}f^{(4)}(\xi)$$
          对一切次数 $\le 3$ 的多项式 $f^{(4)}(x)\equiv 0$ 精确成立；对 $f(x)=x^4$ 误差为 $2h^2\neq 0$，故代数精度为 $\mathbf{3}$。`
        },
        {
          id: 'e1-f8', type: 'fill', label: '填空 8（6分）', score: 6, tags: ['Ch7 收敛阶', '收敛性'],
          question: R`解 $12-3x+2\cos x=0$ 的迭代 $x_{k+1}=4+\frac{2}{3}\cos x_k$ 收敛阶为 ______；$x^3-x^2-6=0$ 在 $x_0=2.2$ 附近，$x_{k+1}=\dfrac{6}{\sqrt{x_k-1}}$ 是否收敛？______。`,
          answerDisplay: '$1$（线性收敛），否',
          accept: ['1,否', '线性,否'],
          solution: R`<strong>官方答案与推导</strong>：<br/>
          ① 对 $\varphi_1(x)=4+\frac{2}{3}\cos x$ 求导得 $\varphi'_1(x)=-\frac{2}{3}\sin x$。在任意区间恒有 $|\varphi'_1(x)|\le\frac{2}{3} \lt 1$，且在根 $x^*\approx 3.409$ 处 $\sin x^*\neq 0 \implies \varphi'_1(x^*)\neq 0$，故收敛阶为 <strong>1 阶（线性收敛）</strong>。<br/>
          ② 对 $\varphi_2(x)=6(x-1)^{-1/2}$ 求导得 $\varphi'_2(x)=-3(x-1)^{-3/2}$。在 $x_0=2.2$ 处计算导数绝对值：
          $$|\varphi'_2(2.2)| = \frac{3}{(1.2)^{3/2}} = \frac{3}{1.2\sqrt{1.2}} \approx 2.282 > 1$$
          导数绝对值大于 1，不满足局部收敛条件，故<strong>否（不收敛）</strong>。`
        },
        {
          id: 'e1-f9', type: 'fill', label: '填空 9（6分）', score: 6, tags: ['Ch8 乘幂法'],
          question: R`已知 $A=\begin{pmatrix}2&6&1\\3&4&1\\1&1&2\end{pmatrix}$，$z_0=(1,1,1)^T$，乘幂法迭代一次后 $z_1=\underline{\qquad}$，$m_1=\underline{\qquad}$。`,
          answerDisplay: '$z_1 = (1,\\; 8/9,\\; 4/9)^T$，$m_1 = 9$',
          accept: ['(1,8/9,4/9)^t,9'],
          solution: R`<strong>官方答案与计算</strong>：<br/>
          第一步作矩阵向量乘积：$y_1 = Az_0 = \begin{pmatrix}2&6&1\\3&4&1\\1&1&2\end{pmatrix}\begin{pmatrix}1\\1\\1\end{pmatrix} = \begin{pmatrix}2+6+1\\3+4+1\\1+1+2\end{pmatrix} = \begin{pmatrix}9\\8\\4\end{pmatrix}$。<br/>
          第二步按绝对值最大分量归一化：主分量 $m_1 = \mathbf{9}$，归一化向量 $z_1 = \dfrac{y_1}{m_1} = \mathbf{(1,\; 8/9,\; 4/9)^T}$。<br/>
          ⚠️ <strong>填空顺序提醒</strong>：题目先问 $z_1$ 后问 $m_1$，切勿填反！`
        }
      ],
      shortQuestions: [
        {
          id: 'e1-s1', type: 'short', label: '简答 1（7分 · Ch2 LU分解）', score: 7, tags: ['LU分解', '官方答案'],
          question: R`已知 $A=\begin{pmatrix}3&4&1\\6&9&4\\9&10&2\end{pmatrix},\; b=\begin{pmatrix}1\\5\\3\end{pmatrix}$，对 $A$ 作 $A=LU$ 分解并求解。`,
          hint: R`Doolittle 逐行逐列分解，再前代回代。`,
          solution: R`
            <p><strong>第一步：Doolittle $A=LU$ 分解（逐行算 $U$、逐列算 $L$）</strong><br/>
            • 第 1 行 $U$：$u_{11}=3,\; u_{12}=4,\; u_{13}=1$；<br/>
            • 第 1 列 $L$：$l_{21}=\dfrac{6}{3}=2,\quad l_{31}=\dfrac{9}{3}=3$；<br/>
            • 第 2 行 $U$：$u_{22}=9 - 2\times 4 = 1,\quad u_{23}=4 - 2\times 1 = 2$；<br/>
            • 第 2 列 $L$：$l_{32}=\dfrac{10 - 3\times 4}{1} = -2$；<br/>
            • 第 3 行 $U$：$u_{33}=2 - (3\times 1 + (-2)\times 2) = 2 - (3 - 4) = 3$。<br/>
            得分解矩阵：
            $$L=\begin{pmatrix}1&0&0\\2&1&0\\3&-2&1\end{pmatrix},\qquad U=\begin{pmatrix}3&4&1\\0&1&2\\0&0&3\end{pmatrix}$$</p>
            <p><strong>第二步：前代求解 $Ly=b$</strong><br/>
            • $y_1 = 1$；<br/>
            • $y_2 = 5 - 2y_1 = 5 - 2 = 3$；<br/>
            • $y_3 = 3 - 3y_1 - (-2)y_2 = 3 - 3 + 6 = 6$。<br/>
            即 $y = (1,\; 3,\; 6)^T$。</p>
            <p><strong>第三步：回代求解 $Ux=y$ 并验算</strong><br/>
            • $x_3 = \dfrac{6}{3} = 2$；<br/>
            • $x_2 = \dfrac{3 - 2x_3}{1} = 3 - 4 = -1$；<br/>
            • $x_1 = \dfrac{1 - 4x_2 - x_3}{3} = \dfrac{1 + 4 - 2}{3} = 1$。<br/>
            故方程组的解为 $\mathbf{x = (1,\; -1,\; 2)^T}$。<br/>
            <em>（代回原方程验算：$3-4+2=1,\; 6-9+8=5,\; 9-10+4=3$，全部精确吻合！）</em></p>`,
          rubric: ['官方采分点：正确分解出 L 和 U 矩阵（5分）', '官方采分点：前代与回代正确解出 x=(1,-1,2)^T（2分）']
        },
        {
          id: 'e1-s2', type: 'short', label: '简答 2（7分 · Ch4 Hermite插值）', score: 7, tags: ['Hermite插值', '官方答案'],
          question: R`已知函数 $y=f(x)$ 的函数值、导数值如下表，求满足条件的最低次插值多项式及截断误差表达式。
          <table class="data-table" style="max-width:300px;"><thead><tr><th>$x$</th><th>$0$</th><th>$1$</th></tr></thead><tbody><tr><td>$y(x)$</td><td>$1$</td><td>$0$</td></tr><tr><td>$y'(x)$</td><td>$0$</td><td>$1$</td></tr><tr><td>$y''(x)$</td><td>$2$</td><td></td></tr></tbody></table>`,
          hint: R`节点 $0,0,0,1,1$ 列 4 阶差商表，切记 $f[0,0,0]=2/2!=1$！（经查实原卷 P2 照片表头完全正确，为 $y, y', y''$。）`,
          solution: R`
            <p><strong>第一步：列出重节点差商表</strong><br/>
            共 5 个插值条件，对应重节点 $0, 0, 0, 1, 1$。注意 $f[0,0]=y'(0)=0$，$f[0,0,0]=\dfrac{y''(0)}{2!}=\dfrac{2}{2}=1$，$f[1,1]=y'(1)=1$：</p>
            <table class="data-table">
              <thead><tr><th>$x_i$</th><th>$f(x_i)$</th><th>1 阶差商</th><th>2 阶差商</th><th>3 阶差商</th><th>4 阶差商</th></tr></thead>
              <tbody>
                <tr><td>$0$</td><td><strong>$1$</strong></td><td></td><td></td><td></td><td></td></tr>
                <tr><td>$0$</td><td>$1$</td><td><strong>$y'(0)=0$</strong></td><td></td><td></td><td></td></tr>
                <tr><td>$0$</td><td>$1$</td><td>$y'(0)=0$</td><td><strong>$\dfrac{y''(0)}{2!}=1$</strong></td><td></td><td></td></tr>
                <tr><td>$1$</td><td>$0$</td><td>$\dfrac{0-1}{1-0}=-1$</td><td>$\dfrac{-1-0}{1-0}=-1$</td><td><strong>$\dfrac{-1-1}{1-0}=-2$</strong></td><td></td></tr>
                <tr><td>$1$</td><td>$0$</td><td>$y'(1)=1$</td><td>$\dfrac{1-(-1)}{1-0}=2$</td><td>$\dfrac{2-(-1)}{1-0}=3$</td><td><strong>$\dfrac{3-(-2)}{1-0}=5$</strong></td></tr>
              </tbody>
            </table>
            <p><strong>第二步：写出最低次 Hermite 插值多项式</strong><br/>
            取表主对角线元素 $1,\; 0,\; 1,\; -2,\; 5$：
            $$\begin{aligned}
            N(x) &= 1 + 0\cdot x + 1\cdot x^2 - 2\cdot x^3 + 5\cdot x^3(x-1) \\
            &= \mathbf{5x^4 - 7x^3 + x^2 + 1}
            \end{aligned}$$
            <em>（验算：$N(0)=1,\; N'(0)=0,\; N''(0)=2$；$N(1)=5-7+1+1=0,\; N'(1)=20-21+2=1$，全部命中！）</em></p>
            <p><strong>第三步：写出截断误差表达式</strong><br/>
            $$E(x) = f[0,0,0,1,1,x]\,x^3(x-1)^2 = \mathbf{\frac{f^{(5)}(\xi)}{120}x^3(x-1)^2},\qquad \xi\in(0,1)$$</p>`,
          rubric: ['官方采分点：重节点差商表正确（5分）', '官方采分点：正确写出多项式 N(x)（1分）', '官方采分点：正确写出截断误差含 ξ 范围（1分）']
        },
        {
          id: 'e1-s3', type: 'short', label: '简答 3（7分 · Ch5 连续最优平方逼近）', score: 7, tags: ['最优平方逼近', '官方答案'],
          question: R`若 $f(x)=e^x$，求 $p(x)=a_1+a_2x$ 为 $f(x)$ 在 $[-1,1]$ 上的最优平方逼近多项式。`,
          hint: R`基函数 $1, x$ 在 $[-1,1]$ 正交，法方程直接对角化！`,
          solution: R`
            <p><strong>第一步：选基函数并计算基函数内积</strong><br/>
            取基函数 $\varphi_1(x)=1,\; \varphi_2(x)=x$，在 $[-1,1]$ 上带权 $\rho(x)=1$ 计算内积：<br/>
            • $(\varphi_1,\varphi_1) = \displaystyle\int_{-1}^1 1\,dx = 2$；<br/>
            • $(\varphi_1,\varphi_2) = (\varphi_2,\varphi_1) = \displaystyle\int_{-1}^1 x\,dx = 0$（奇函数在对称区间积分为 $0$）；<br/>
            • $(\varphi_2,\varphi_2) = \displaystyle\int_{-1}^1 x^2\,dx = \left[\frac{x^3}{3}\right]_{-1}^1 = \frac{2}{3}$。</p>
            <p><strong>第二步：计算右端内积 $(f,\varphi_k)$（含分部积分）</strong><br/>
            • $(f,\varphi_1) = \displaystyle\int_{-1}^1 e^x\,dx = \left[e^x\right]_{-1}^1 = e - e^{-1}$；<br/>
            • $(f,\varphi_2) = \displaystyle\int_{-1}^1 xe^x\,dx = \left[xe^x\right]_{-1}^1 - \int_{-1}^1 e^x\,dx = (e + e^{-1}) - (e - e^{-1}) = 2e^{-1}$。</p>
            <p><strong>第三步：建立并求解法方程</strong><br/>
            $$\begin{bmatrix}2 & 0\\0 & 2/3\end{bmatrix}\begin{bmatrix}a_1\\a_2\end{bmatrix} = \begin{bmatrix}e-e^{-1}\\2e^{-1}\end{bmatrix}$$
            直接解得：
            $$a_1 = \frac{e-e^{-1}}{2},\qquad a_2 = \frac{2e^{-1}}{2/3} = 3e^{-1}$$
            故 $e^x$ 在 $[-1,1]$ 上的最优一次平方逼近多项式为：
            $$\mathbf{p(x) = \frac{e-e^{-1}}{2} + 3e^{-1}x}$$</p>`,
          rubric: ['官方采分点：算对基内积（1分）与 (f,φ) 含分部积分（2分）', '官方采分点：正确列出法方程（2分）', '官方采分点：正确解出系数并写出 p(x)（2分）']
        },
        {
          id: 'e1-s4', type: 'short', label: '简答 4（7分 · Ch3 迭代格式与收敛性）', score: 7, tags: ['Jacobi', 'Gauss-Seidel', '对称正定', '官方答案'],
          question: R`写出求解 $\begin{cases}2x_1+3x_2+4x_3=5\\3x_1+6x_2+10x_3=6\\4x_1+10x_2+20x_3=9\end{cases}$ 的 Jacobi 与 Gauss-Seidel 格式并讨论收敛性。`,
          hint: R`$A$ 对称正定 $\implies$ GS 收敛；$\det(2D-A)=-476 \lt 0 \implies$ Jacobi 不收敛！`,
          solution: R`
            <p><strong>第一步：写出 Jacobi 与 Gauss-Seidel 分量迭代格式</strong><br/>
            • <strong>Jacobi 迭代格式</strong>：
            $$\begin{cases}x_1^{(k+1)} = \dfrac{1}{2}\left(5 - 3x_2^{(k)} - 4x_3^{(k)}\right)\\[4pt] x_2^{(k+1)} = \dfrac{1}{6}\left(6 - 3x_1^{(k)} - 10x_3^{(k)}\right)\\[4pt] x_3^{(k+1)} = \dfrac{1}{20}\left(9 - 4x_1^{(k)} - 10x_2^{(k)}\right)\end{cases}$$
            • <strong>Gauss-Seidel 迭代格式</strong>：
            $$\begin{cases}x_1^{(k+1)} = \dfrac{1}{2}\left(5 - 3x_2^{(k)} - 4x_3^{(k)}\right)\\[4pt] x_2^{(k+1)} = \dfrac{1}{6}\left(6 - 3x_1^{(k+1)} - 10x_3^{(k)}\right)\\[4pt] x_3^{(k+1)} = \dfrac{1}{20}\left(9 - 4x_1^{(k+1)} - 10x_2^{(k+1)}\right)\end{cases}$$</p>
            <p><strong>第二步：证 $A$ 对称正定，判定 Gauss-Seidel 收敛</strong><br/>
            系数矩阵 $A=\begin{pmatrix}2&3&4\\3&6&10\\4&10&20\end{pmatrix}$ 为实对称矩阵，计算各阶顺序主子式：<br/>
            • $\Delta_1 = 2 > 0$；<br/>
            • $\Delta_2 = \begin{vmatrix}2&3\\3&6\end{vmatrix} = 12 - 9 = 3 > 0$；<br/>
            • $\Delta_3 = \det(A) = 2(6\times 20 - 10\times 10) - 3(3\times 20 - 10\times 4) + 4(3\times 10 - 6\times 4) = 2(20) - 3(20) + 4(6) = 40 - 60 + 24 = 4 > 0$。<br/>
            故 $A$ <strong>对称正定</strong>！由定理 3.3.2，<strong>Gauss-Seidel 迭代法对任意初值收敛</strong>。</p>
            <p><strong>第三步：验 $2D-A$ 不正定，判定 Jacobi 不收敛</strong><br/>
            因为 $A$ 对称正定，由定理 3.3.2 知 Jacobi 收敛 $\iff 2D-A$ 对称正定。<br/>
            计算 $2D-A = \begin{pmatrix}2&-3&-4\\-3&6&-10\\-4&-10&20\end{pmatrix}$ 的三阶顺序主子式：
            $$\begin{aligned}
            \det(2D-A) &= 2(120-100) - (-3)(-60-40) + (-4)(30+24) \\
            &= 40 - 300 - 216 = \mathbf{-476 \lt 0}
            \end{aligned}$$
            故 $2D-A$ 不是正定矩阵，因此 <strong>Jacobi 迭代法不收敛（发散）</strong>！</p>`,
          rubric: ['官方采分点：写出 Jacobi（2分）与 GS 格式（2分）', '官方采分点：算顺序主子式证 A 对称正定得 GS 收敛（2分）', '官方采分点：算 det(2D-A)=-476<0 证 2D-A 不正定得 Jacobi 不收敛（1分）']
        },
        {
          id: 'e1-s5', type: 'short', label: '简答 5（7分 · Ch6 待定系数求积与广义 Peano）', score: 7, tags: ['待定系数求积', '官方答案'],
          question: R`确定 $\displaystyle\int_{-h}^h f(x)dx \approx A_1 f(-h)+A_2 f(0)+A_3 f(h)$ 最高精度系数、代数精度及截断误差。`,
          hint: R`$[-h,h]$ 上的 Simpson 公式！`,
          solution: R`
            <p><strong>第一步：用待定系数法求 $A_1, A_2, A_3$</strong><br/>
            令公式对 $f(x)=1,\; x,\; x^2$ 精确成立：<br/>
            • $f(x)=1$：$A_1 + A_2 + A_3 = \displaystyle\int_{-h}^h 1\,dx = 2h$ &nbsp;&nbsp;(1)<br/>
            • $f(x)=x$：$-hA_1 + 0\cdot A_2 + hA_3 = \displaystyle\int_{-h}^h x\,dx = 0 \implies A_1 = A_3$ &nbsp;&nbsp;(2)<br/>
            • $f(x)=x^2$：$h^2 A_1 + 0\cdot A_2 + h^2 A_3 = \displaystyle\int_{-h}^h x^2\,dx = \dfrac{2}{3}h^3$ &nbsp;&nbsp;(3)<br/>
            将 $A_1=A_3$ 代入 (3) 得 $2h^2 A_1 = \dfrac{2}{3}h^3 \implies A_1 = A_3 = \dfrac{h}{3}$；代入 (1) 得 $A_2 = 2h - \dfrac{2h}{3} = \dfrac{4h}{3}$。<br/>
            即 $\mathbf{A_1 = \dfrac{h}{3},\quad A_2 = \dfrac{4h}{3},\quad A_3 = \dfrac{h}{3}}$（正是 $[-h,h]$ 上的 Simpson 公式）。</p>
            <p><strong>第二步：检验最高代数精度</strong><br/>
            • 验 $f(x)=x^3$：精确值 $\displaystyle\int_{-h}^h x^3dx = 0$；求积值 $\dfrac{h}{3}(-h^3) + 0 + \dfrac{h}{3}(h^3) = 0$，精确成立！<br/>
            • 验 $f(x)=x^4$：精确值 $\displaystyle\int_{-h}^h x^4dx = \dfrac{2}{5}h^5$；求积值 $\dfrac{h}{3}(h^4) + 0 + \dfrac{h}{3}(h^4) = \dfrac{2}{3}h^5 \neq \dfrac{2}{5}h^5$，不成立！<br/>
            故该求积公式的最高代数精度为 <strong>3 阶</strong>。</p>
            <p><strong>第三步：用广义 Peano 定理求截断误差</strong><br/>
            因为公式具有 3 阶代数精度且 Peano 核不变号，截断误差形如 $R[f] = \dfrac{R[x^4]}{4!}f^{(4)}(\eta)$。<br/>
            计算 $R[x^4] = \dfrac{2}{5}h^5 - \dfrac{2}{3}h^5 = -\dfrac{4}{15}h^5$，代入得：
            $$R[f] = \frac{-4h^5 / 15}{24}f^{(4)}(\eta) = \mathbf{-\frac{h^5}{90}f^{(4)}(\eta),\qquad \eta\in[-h,h]}$$</p>`,
          rubric: ['官方采分点：列方程并解出 A1=A3=h/3, A2=4h/3（3分）', '官方采分点：验 x³ 精确、x⁴ 不精确得精度 3（2分）', '官方采分点：用广义 Peano 定理得误差 -h⁵f^(4)(η)/90 及 η 范围（2分）']
        },
        {
          id: 'e1-s6', type: 'short', label: '简答 6（7分 · Ch7 牛顿法求 n 次方根与极限）', score: 7, tags: ['牛顿法', '收敛极限', '官方答案'],
          question: R`(1) 对 $f(x)=x^n-a=0\;(n\ge 2,\; a>0)$ 用牛顿法导出求 $\sqrt[n]{a}$ 的迭代公式并判收敛性；<br/>(2) 计算极限 $\displaystyle\lim_{k\to\infty}\dfrac{\sqrt[n]{a}-x_{k+1}}{(\sqrt[n]{a}-x_k)^2}$。`,
          hint: R`注意分子是 $\sqrt[n]{a}-x_{k+1}$ 而非 $x_{k+1}-\sqrt[n]{a}$，严格极限带负号！`,
          solution: R`
            <p><strong>(1) 导出牛顿迭代公式并证明收敛性</strong><br/>
            对 $f(x)=x^n-a$ 求导得 $f'(x)=nx^{n-1}$，$f''(x)=n(n-1)x^{n-2}$。<br/>
            代入牛顿迭代公式 $x_{k+1}=x_k-\dfrac{f(x_k)}{f'(x_k)}$，得：
            $$x_{k+1} = x_k - \frac{x_k^n - a}{n x_k^{n-1}} = \mathbf{\frac{n-1}{n}x_k + \frac{a}{n x_k^{n-1}}}$$
            <strong>全局收敛性证明（对任意 $x_0 > 0$）</strong>：<br/>
            • 由均值不等式，对任意 $x_0 > 0$，第一步迭代即满足：
            $$x_1 = \frac{\underbrace{x_0+\cdots+x_0}_{n-1\text{个}} + \dfrac{a}{x_0^{n-1}}}{n} \ge \sqrt[n]{x_0^{n-1}\cdot\frac{a}{x_0^{n-1}}} = \sqrt[n]{a}$$
            • 记 $x^*=\sqrt[n]{a}$，考察闭区间 $[x^*, x_1]$（当 $x_0 \ge x^*$ 时直接取 $[x^*, x_0]$）：<br/>
            &nbsp;&nbsp;① $f(x^*)=0$，$f(x_1)\ge 0$；<br/>
            &nbsp;&nbsp;② $f'(x)=nx^{n-1} > 0$ 恒正不变号；<br/>
            &nbsp;&nbsp;③ $f''(x)=n(n-1)x^{n-2} > 0$ 恒正不变号；<br/>
            &nbsp;&nbsp;④ $f(x_1)f''(x_1) \ge 0$（当 $x_1 > x^*$ 时严格大于 $0$）。<br/>
            由牛顿法全局收敛定理（TH 7.1.4），对任意初值 $x_0 > 0$，迭代序列 $\{x_k\}$ <strong>全局收敛（从 $k\ge 1$ 起单调递减二阶收敛）于 $\sqrt[n]{a}$</strong>！</p>
            <p><strong>(2) 利用 Taylor 展开计算二阶收敛极限</strong><br/>
            记迭代函数 $\varphi(x) = \dfrac{n-1}{n}x + \dfrac{a}{n}x^{1-n}$，$x^*=\sqrt[n]{a}$（满足 $(x^*)^n=a$）。依次求导：<br/>
            • $\varphi'(x) = \dfrac{n-1}{n} - \dfrac{a(n-1)}{n}x^{-n} \implies \varphi'(x^*) = \dfrac{n-1}{n}\left(1 - \dfrac{a}{(x^*)^n}\right) = 0$；<br/>
            • $\varphi''(x) = a(n-1)x^{-n-1} \implies \varphi''(x^*) = \dfrac{a(n-1)}{(x^*)^{n+1}} = \dfrac{n-1}{x^*} = \dfrac{n-1}{\sqrt[n]{a}}$。<br/>
            将 $x_{k+1}=\varphi(x_k)$ 在 $x^*$ 处作二阶 Taylor 展开（$\varphi(x^*)=x^*,\; \varphi'(x^*)=0$）：
            $$x_{k+1} - x^* = \varphi(x_k) - \varphi(x^*) = \frac{1}{2}\varphi''(\xi_k)(x_k - x^*)^2$$
            其中 $\xi_k$ 介于 $x_k$ 与 $x^*$ 之间。两边同乘 $-1$ 再除以 $(x^*-x_k)^2 = (x_k-x^*)^2$ 并取极限（$x_k\to x^* \implies \xi_k\to x^*$）：
            $$\lim_{k\to\infty}\frac{\sqrt[n]{a}-x_{k+1}}{(\sqrt[n]{a}-x_k)^2} = \lim_{k\to\infty}\left(-\frac{1}{2}\varphi''(\xi_k)\right) = -\frac{1}{2}\varphi''(\sqrt[n]{a}) = \mathbf{-\frac{n-1}{2\sqrt[n]{a}}}$$
            <em>（⚠️ 勘误提示：2022 官方印刷参考答案此处误漏了负号写成了 $+\frac{n-1}{2\sqrt[n]{a}}$。经严密验证，由凸性恒有 $x_{k+1} > \sqrt[n]{a}$，分子 $\sqrt[n]{a}-x_{k+1} \lt 0$ 而分母 $(\sqrt[n]{a}-x_k)^2 > 0$，故严格极限必带负号！）</em></p>`,
          rubric: ['官方采分点：正确导出牛顿迭代公式（2分）', '官方采分点：严格证明对任意 x0>0 收敛（3分）', '官方采分点：正确作二阶 Taylor 展开并求得精确极限（2分）']
        },
        {
          id: 'e1-s7', type: 'short', label: '简答 7（7分 · Ch9 高阶 ODE 写 Euler 与 RK4）', score: 7, tags: ['高阶ODE', 'Euler', 'RK4', '官方答案'],
          question: R`求解 $\begin{cases}y''-y'y+2y=xe^{-x}, & 0\le x\le 1\\y(0)=a,\; y'(0)=b\end{cases}$，取步长 $h$，写出 Euler 法与标准四级四阶 RK4 数值格式。`,
          hint: R`令 $y_1=y,\; y_2=y'$，逐分量写向量 Euler 与 RK4。`,
          solution: R`
            <p><strong>第一步：降阶为一阶微分方程组（含初值）</strong><br/>
            令 $y_1 = y,\; y_2 = y'$，则原二阶初值问题等价于一阶方程组（记 $x_i = ih$）：
            $$\begin{cases}y'_1 = y_2 = f_1(x, y_1, y_2)\\ y'_2 = y_1 y_2 - 2y_1 + xe^{-x} = f_2(x, y_1, y_2)\\ y_1(0) = a,\quad y_2(0) = b\end{cases}$$</p>
            <p><strong>第二步：写出显式 Euler 数值格式</strong><br/>
            初值 $y_{1,0}=a,\; y_{2,0}=b$，对 $i=0,1,\dots$：
            $$\begin{cases}y_{1,i+1} = y_{1,i} + h\,y_{2,i}\\ y_{2,i+1} = y_{2,i} + h\left(y_{1,i}y_{2,i} - 2y_{1,i} + x_i e^{-x_i}\right)\end{cases}$$</p>
            <p><strong>第三步：写出标准四级四阶 Runge-Kutta (RK4) 数值格式</strong><br/>
            记向量 $Y_i = \begin{pmatrix}y_{1,i}\\y_{2,i}\end{pmatrix}$，斜率增量向量 $K_m = \begin{pmatrix}K_{m1}\\K_{m2}\end{pmatrix}\;(m=1,2,3,4)$，初值 $Y_0=(a,b)^T$，每步计算：</p>
            $$K_1 = \begin{pmatrix}K_{11}\\K_{12}\end{pmatrix} = h\begin{pmatrix}y_{2,i}\\ y_{1,i}y_{2,i} - 2y_{1,i} + x_i e^{-x_i}\end{pmatrix}$$
            $$K_2 = \begin{pmatrix}K_{21}\\K_{22}\end{pmatrix} = h\begin{pmatrix}y_{2,i}+\dfrac{1}{2}K_{12}\\[4pt] \left(y_{1,i}+\dfrac{1}{2}K_{11}\right)\left(y_{2,i}+\dfrac{1}{2}K_{12}\right) - 2\left(y_{1,i}+\dfrac{1}{2}K_{11}\right) + \left(x_i+\dfrac{h}{2}\right)e^{-(x_i+h/2)}\end{pmatrix}$$
            $$K_3 = \begin{pmatrix}K_{31}\\K_{32}\end{pmatrix} = h\begin{pmatrix}y_{2,i}+\dfrac{1}{2}K_{22}\\[4pt] \left(y_{1,i}+\dfrac{1}{2}K_{21}\right)\left(y_{2,i}+\dfrac{1}{2}K_{22}\right) - 2\left(y_{1,i}+\dfrac{1}{2}K_{21}\right) + \left(x_i+\dfrac{h}{2}\right)e^{-(x_i+h/2)}\end{pmatrix}$$
            $$K_4 = \begin{pmatrix}K_{41}\\K_{42}\end{pmatrix} = h\begin{pmatrix}y_{2,i}+K_{32}\\[4pt] \left(y_{1,i}+K_{31}\right)\left(y_{2,i}+K_{32}\right) - 2\left(y_{1,i}+K_{31}\right) + (x_i+h)e^{-(x_i+h)}\end{pmatrix}$$
            <p><strong>最终加权更新公式</strong>：
            $$\begin{cases}y_{1,i+1} = y_{1,i} + \dfrac{1}{6}(K_{11} + 2K_{21} + 2K_{31} + K_{41})\\[4pt] y_{2,i+1} = y_{2,i} + \dfrac{1}{6}(K_{12} + 2K_{22} + 2K_{32} + K_{42})\end{cases}$$</p>`,
          rubric: ['官方采分点：正确降阶为一阶方程组含初值（1分）', '官方采分点：正确写出显式 Euler 格式（2分）', '官方采分点：完整写出 RK4 向量 K1~K4（3分）及加权更新式（1分）']
        }
      ]
    },

    // ==================== 2023年（总结汇编卷二） ====================
    {
      id: 'exam-2023-summary',
      year: 2023,
      sortKey: 2023.02,
      yearBadge: '2023 汇编卷',
      era: '2020-2026',
      title: '2023年《计算方法》经典汇编真题（总结卷二）',
      subtitle: '来源：《总结(含往年题).pdf》P41–P44 · 满分 100 分（填空 51 分 + 7 大题 49 分）',
      examDate: '2023年（总结汇编）',
      hasOfficialAns: false,
      hasLegacyTopic: false,
      part1Title: '一、填空题（17 空 × 3 分 = 51 分）',
      part2Title: '二、简答与计算题（7 题 × 7 分 = 49 分）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2-f1', type: 'fill', label: '填空 1（3分）', score: 3, tags: ['Ch1 有效数字'],
          question: R`已知准确值 $x^*=0.064831$，则近似数 $x=0.064$ 有 ______ 位有效数字。`,
          answerDisplay: '$1$',
          accept: ['1', '1位'],
          solution: R`将近似数规格化：$x = 0.064 = 0.64\times 10^{-1}$，故阶码 $l=-1$。计算绝对误差：
          $$|x^* - x| = |0.064831 - 0.064| = 0.000831$$
          比对误差限 $\frac{1}{2}\times 10^{l-n}$：因 $0.5\times 10^{-3} = \frac{1}{2}\times 10^{-1-2} \lt 0.000831 \le 0.5\times 10^{-2} = \frac{1}{2}\times 10^{-1-1}$，故最大满足条件的有效位数为 $n=\mathbf{1}$！`
        },
        {
          id: 'e2-f2', type: 'fill', label: '填空 2（9分）', score: 9, tags: ['Ch2 范数', '谱半径'],
          question: R`$x=(\sqrt{3},-\sqrt{2},2,-1)^T$ 则 $\|x\|_2=\underline{\quad}$；$A=\begin{pmatrix}1&0&0\\2&-3&0\\-1&4&-5\end{pmatrix}$ 则 $\|A\|_1=\underline{\quad}$，$\rho(A)=\underline{\quad}$。`,
          answerDisplay: '$\\sqrt{10}$，$7$，$5$',
          accept: ['sqrt(10),7,5', '√10,7,5'],
          solution: R`<strong>逐空计算</strong>：<br/>
          ① 向量 $2$-范数：$\|x\|_2 = \sqrt{(\sqrt{3})^2 + (-\sqrt{2})^2 + 2^2 + (-1)^2} = \sqrt{3+2+4+1} = \mathbf{\sqrt{10}}$；<br/>
          ② 矩阵列和范数：$\|A\|_1 = \max\{|1|+|2|+|-1|,\; |0|+|-3|+|4|,\; |0|+|0|+|-5|\} = \max\{4,\; 7,\; 5\} = \mathbf{7}$；<br/>
          ③ 谱半径：$A$ 为下三角矩阵，其特征值即主对角线元素 $\lambda_1=1,\; \lambda_2=-3,\; \lambda_3=-5$，故 $\rho(A)=\max\{|1|,|-3|,|-5|\}=\mathbf{5}$。`
        },
        {
          id: 'e2-f3', type: 'fill', label: '填空 3（3分）', score: 3, tags: ['Ch3 Jacobi矩阵'],
          question: R`$A=D-E-F$，Jacobi 迭代格式的迭代矩阵为 ______。`,
          answerDisplay: '$D^{-1}(E+F)$（或 $I-D^{-1}A$）',
          accept: ['d^-1(e+f)', 'i-d^-1a'],
          solution: R`由 $Ax=b \iff (D-E-F)x=b \iff Dx=(E+F)x+b \iff x = D^{-1}(E+F)x + D^{-1}b$，故 Jacobi 迭代矩阵为 $B_J = \mathbf{D^{-1}(E+F)}$（等价于 $I-D^{-1}A$）。`
        },
        {
          id: 'e2-f4', type: 'fill', label: '填空 4（6分）', score: 6, tags: ['Ch4 三次样条'],
          question: R`$S(x)=\begin{cases}1-ax^3, & 0\le x\le 1\\3ax-bx^2, & 1 \lt x\le 2\\16-7bx+9x^2-2x^3, & 2 \lt x\le 3\end{cases}$ 是三次样条，则 $a=\underline{\quad},\; b=\underline{\quad}$。`,
          answerDisplay: '$a=1,\\; b=3$',
          accept: ['1,3', 'a=1,b=3'],
          solution: R`记三段依次为 $S_1, S_2, S_3$，由三次样条 $C^2[0,3]$ 连续性，在内节点 $x=1$ 处：<br/>
          • $S''_1(1) = S''_2(1)$：$-6a(1) = -2b \implies b = 3a$；<br/>
          • $S_1(1) = S_2(1)$：$1 - a = 3a - b$，将 $b=3a$ 代入得 $1-a = 0 \implies \mathbf{a=1}$，进而 $\mathbf{b=3}$。<br/>
          <em>（复核验算：$x=1$ 处 $S'_1(1)=-3,\; S'_2(1)=3-6=-3$；$x=2$ 处 $S_2(2)=6-12=-6,\; S_3(2)=16-42+36-16=-6$；$S'_2(2)=3-12=-9,\; S'_3(2)=-21+36-24=-9$；$S''_2(2)=-6,\; S''_3(2)=18-24=-6$，全部完美连续！）</em>`
        },
        {
          id: 'e2-f5', type: 'fill', label: '填空 5（6分）', score: 6, tags: ['Ch4 高阶差商'],
          question: R`$f(x)=x^7+x^3+x+1$，则 $f[2^0,2^1,\dots,2^8]=\underline{\quad}$，$f[3^0,3^1,\dots,3^7]=\underline{\quad}$。`,
          answerDisplay: '$0,\\; 1$',
          accept: ['0,1'],
          solution: R`已知 $f(x)$ 是首一 7 次多项式（$a_7=1$），由差商与导数关系 $f[x_0,\dots,x_k]=\dfrac{f^{(k)}(\xi)}{k!}$：<br/>
          ① $2^0,2^1,\dots,2^8$ 共 9 个节点，对应 <strong>8 阶差商</strong>，因 $8>7 \implies f^{(8)}\equiv 0$，故值为 $\mathbf{0}$；<br/>
          ② $3^0,3^1,\dots,3^7$ 共 8 个节点，对应 <strong>7 阶差商</strong>，恒等于 7 次项系数 $\dfrac{7!}{7!}=\mathbf{1}$。`
        },
        {
          id: 'e2-f6', type: 'fill', label: '填空 6（3分）', score: 3, tags: ['Ch5 奇偶正交'],
          question: R`计算积分 $\displaystyle\int_{-1}^1 \frac{x}{\sqrt{1-x^2}}dx = \underline{\quad}$。`,
          answerDisplay: '$0$',
          accept: ['0'],
          solution: R`被积函数 $g(x)=\dfrac{x}{\sqrt{1-x^2}}$ 满足 $g(-x)=-g(x)$ 为奇函数，且广义积分收敛（原函数 $-\sqrt{1-x^2}$ 在 $[-1,1]$ 有界），由对称区间奇函数积分性质直接得 $\mathbf{0}$。`
        },
        {
          id: 'e2-f7', type: 'fill', label: '填空 7（6分）', score: 6, tags: ['Ch6 中矩形'],
          question: R`$[a,b]$ 上单节点最高精度数值积分公式 $Q[f]=\underline{\qquad}$，截断误差绝对值为 ______。`,
          answerDisplay: '$(b-a)f(\\frac{a+b}{2})$，$\\frac{(b-a)^3}{24}|f\'\'(\\eta)|$',
          accept: ['(b-a)f((a+b)/2)'],
          solution: R`单节点公式 $Q[f]=A_0 f(x_0)$ 有 2 个待定参数，令其对 $1, x$ 精确成立得 $A_0=b-a,\; x_0=\frac{a+b}{2}$（即 1 点 Gauss / 中矩形公式），代数精度为 1。<br/>
          • 求积公式：$Q[f] = \mathbf{(b-a)f\!\left(\dfrac{a+b}{2}\right)}$；<br/>
          • 误差：$R[f]=\dfrac{(b-a)^3}{24}f''(\eta)\;(\eta\in(a,b))$，题目问“截断误差绝对值”，故为 $\mathbf{\dfrac{(b-a)^3}{24}|f''(\eta)|}$。`
        },
        {
          id: 'e2-f8', type: 'fill', label: '填空 8（6分）', score: 6, tags: ['Ch7 收敛点与阶'],
          question: R`迭代 $x_{k+1}=\frac{2}{3}x_k+\frac{1}{x_k^2}$，收敛点 $x^*=\underline{\quad}$，收敛阶为 ______。`,
          answerDisplay: '$\\sqrt[3]{3}$，$2$',
          accept: ['3^(1/3),2', 'cbrt(3),2'],
          solution: R`① 求不动点：令 $x^* = \frac{2}{3}x^* + \frac{1}{(x^*)^2} \implies \frac{1}{3}x^* = \frac{1}{(x^*)^2} \implies (x^*)^3 = 3 \implies x^* = \mathbf{\sqrt[3]{3}}$。<br/>
          ② 求收敛阶：对 $\varphi(x)=\frac{2}{3}x + x^{-2}$ 求导得 $\varphi'(x)=\frac{2}{3}-\frac{2}{x^3}$，$\varphi''(x)=\frac{6}{x^4}$。<br/>
          代入 $(x^*)^3=3$ 得 $\varphi'(x^*)=\frac{2}{3}-\frac{2}{3}=0$，而 $\varphi''(x^*)=\frac{6}{(x^*)^4}\neq 0$，故收敛阶为 <strong>2（二阶收敛）</strong>！`
        },
        {
          id: 'e2-f9', type: 'fill', label: '填空 9（6分）', score: 6, tags: ['Ch8 乘幂法'],
          question: R`$A=\begin{pmatrix}2&3&1\\4&1&0\\2&7&3\end{pmatrix},\; z_0=(1,1,1)^T$，乘幂法一步后 $m_1=\underline{\quad},\; z_1=\underline{\qquad}$。`,
          answerDisplay: '$m_1=12$，$z_1=(1/2,\\; 5/12,\\; 1)^T$',
          accept: ['12,(1/2,5/12,1)^t'],
          solution: R`计算 $y_1 = Az_0 = \begin{pmatrix}2+3+1\\4+1+0\\2+7+3\end{pmatrix} = \begin{pmatrix}6\\5\\12\end{pmatrix}$。<br/>
          取绝对值最大分量 $m_1 = \max\{6,5,12\} = \mathbf{12}$，归一化得 $z_1 = \dfrac{y_1}{m_1} = \mathbf{\left(\dfrac{1}{2},\; \dfrac{5}{12},\; 1\right)^T}$。`
        }
      ],
      shortQuestions: [
        {
          id: 'e2-s1', type: 'short', label: '简答 1（7分 · Ch2 5×5 LU分解）', score: 7, tags: ['5×5 LU分解'],
          question: R`对 $A=\begin{pmatrix}1&2&3&4&5\\2&6&9&12&15\\3&10&18&24&30\\0&4&12&20&25\\1&4&9&16&25\end{pmatrix}$ 作 $A=LU$ 并解 $Ax=(15,44,85,61,55)^T$。`,
          hint: R`行和检验：右端等于每行和，解必为 $(1,1,1,1,1)^T$！`,
          solution: R`
            <p><strong>第一步：5×5 Doolittle $A=LU$ 逐行逐列分解</strong><br/>
            • <strong>$k=1$</strong>：$U$ 第 1 行 $(1,2,3,4,5)$；$L$ 第 1 列 $l_{i1}=a_{i1}/1 \implies (1,2,3,0,1)^T$。<br/>
            • <strong>$k=2$</strong>：$u_{2j}=a_{2j}-l_{21}u_{1j} \implies u_{22}=6-4=2,\; u_{23}=9-6=3,\; u_{24}=12-8=4,\; u_{25}=15-10=5$；<br/>
            &nbsp;&nbsp;$l_{i2}=(a_{i2}-l_{i1}u_{12})/2 \implies l_{32}=(10-6)/2=2,\; l_{42}=(4-0)/2=2,\; l_{52}=(4-2)/2=1$。<br/>
            • <strong>$k=3$</strong>：$u_{3j}=a_{3j}-3u_{1j}-2u_{2j} \implies u_{33}=18-9-6=3,\; u_{34}=24-12-8=4,\; u_{35}=30-15-10=5$；<br/>
            &nbsp;&nbsp;$l_{i3}=(a_{i3}-l_{i1}u_{13}-l_{i2}u_{23})/3 \implies l_{43}=(12-0-6)/3=2,\; l_{53}=(9-3-3)/3=1$。<br/>
            • <strong>$k=4$</strong>：$u_{4j}=a_{4j}-2u_{2j}-2u_{3j} \implies u_{44}=20-8-8=4,\; u_{45}=25-10-10=5$；<br/>
            &nbsp;&nbsp;$l_{54}=(16-4-4-4)/4=1$。<br/>
            • <strong>$k=5$</strong>：$u_{55}=25-(5+5+5+5)=5$。<br/>
            汇总完整 $L, U$ 矩阵：
            $$L=\begin{pmatrix}1&0&0&0&0\\2&1&0&0&0\\3&2&1&0&0\\0&2&2&1&0\\1&1&1&1&1\end{pmatrix},\qquad U=\begin{pmatrix}1&2&3&4&5\\0&2&3&4&5\\0&0&3&4&5\\0&0&0&4&5\\0&0&0&0&5\end{pmatrix}$$</p>
            <p><strong>第二步：前代求解 $Ly=b$</strong><br/>
            • $y_1 = 15$；<br/>
            • $y_2 = 44 - 2\times 15 = 14$；<br/>
            • $y_3 = 85 - 3\times 15 - 2\times 14 = 85 - 45 - 28 = 12$；<br/>
            • $y_4 = 61 - 0 - 2\times 14 - 2\times 12 = 61 - 28 - 24 = 9$；<br/>
            • $y_5 = 55 - 15 - 14 - 12 - 9 = 5$。<br/>
            即 $y = (15,\; 14,\; 12,\; 9,\; 5)^T$。</p>
            <p><strong>第三步：回代求解 $Ux=y$ 并验算</strong><br/>
            • $x_5 = \frac{5}{5} = 1$；<br/>
            • $x_4 = \frac{9 - 5\times 1}{4} = 1$；<br/>
            • $x_3 = \frac{12 - 4\times 1 - 5\times 1}{3} = 1$；<br/>
            • $x_2 = \frac{14 - 3\times 1 - 4\times 1 - 5\times 1}{2} = 1$；<br/>
            • $x_1 = 15 - 2 - 3 - 4 - 5 = 1$。<br/>
            故解向量为 $\mathbf{x = (1,\; 1,\; 1,\; 1,\; 1)^T}$。<em>（验算：$A$ 五行行和恰为 $15,44,85,61,55$，与 $b$ 完全一致！）</em></p>`,
          rubric: ['正确分解出 5×5 矩阵 L 和 U（4分）', '前代逐分量正确求得 y=(15,14,12,9,5)^T（1.5分）', '回代正确求得 x=(1,1,1,1,1)^T（1.5分）']
        },
        {
          id: 'e2-s2', type: 'short', label: '简答 2（7分 · Ch4 三次 Lagrange 插值）', score: 7, tags: ['Lagrange插值'],
          question: R`已知 $x=-2,-1,0,2$ 处 $f(x)=-8,3,4,23$，求三次 Lagrange 插值多项式，估计 $f(1)$ 及误差。`,
          hint: R`留基函数组合形式直接代 $x=1$ 省去展开！`,
          solution: R`
            <p><strong>第一步：写出四个 3 次 Lagrange 插值基函数</strong><br/>
            节点 $x_0=-2,\; x_1=-1,\; x_2=0,\; x_3=2$：<br/>
            • $l_0(x) = \dfrac{(x+1)x(x-2)}{(-2+1)(-2)(-2-2)} = -\dfrac{x(x+1)(x-2)}{8}$；<br/>
            • $l_1(x) = \dfrac{(x+2)x(x-2)}{(-1+2)(-1)(-1-2)} = \dfrac{x(x+2)(x-2)}{3}$；<br/>
            • $l_2(x) = \dfrac{(x+2)(x+1)(x-2)}{(0+2)(0+1)(0-2)} = -\dfrac{(x+2)(x+1)(x-2)}{4}$；<br/>
            • $l_3(x) = \dfrac{(x+2)(x+1)x}{(2+2)(2+1)(2)} = \dfrac{x(x+2)(x+1)}{24}$。</p>
            <p><strong>第二步：写出三次 Lagrange 插值多项式 $L_3(x)$</strong><br/>
            $$\begin{aligned}
            L_3(x) &= -8l_0(x) + 3l_1(x) + 4l_2(x) + 23l_3(x) \\
            &= x(x+1)(x-2) + x(x+2)(x-2) - (x+2)(x+1)(x-2) + \frac{23}{24}x(x+2)(x+1)
            \end{aligned}$$</p>
            <p><strong>第三步：代入 $x=1$ 计算 $f(1)$ 的近似值</strong><br/>
            先算各基函数在 $x=1$ 处的值：$l_0(1)=-\dfrac{1\cdot 2\cdot(-1)}{8}=\dfrac{1}{4}$，$l_1(1)=\dfrac{1\cdot 3\cdot(-1)}{3}=-1$，$l_2(1)=-\dfrac{3\cdot 2\cdot(-1)}{4}=\dfrac{3}{2}$，$l_3(1)=\dfrac{1\cdot 3\cdot 2}{24}=\dfrac{1}{4}$。<em>（校验单位分解：$\frac{1}{4}-1+\frac{3}{2}+\frac{1}{4}=1$！）</em><br/>
            代入求值：
            $$f(1) \approx L_3(1) = (-8)\cdot\frac{1}{4} + 3\cdot(-1) + 4\cdot\frac{3}{2} + 23\cdot\frac{1}{4} = -2 - 3 + 6 + \frac{23}{4} = \mathbf{\frac{27}{4} = 6.75}$$</p>
            <p><strong>第四步：写出 $x=1$ 处的截断误差估计式</strong><br/>
            由插值余项定理 $R_3(x) = \dfrac{f^{(4)}(\xi)}{4!}(x+2)(x+1)x(x-2)$，代入 $x=1$ 得：
            $$R_3(1) = \frac{f^{(4)}(\xi)}{24}(1+2)(1+1)(1)(1-2) = \frac{-6}{24}f^{(4)}(\xi) = \mathbf{-\frac{1}{4}f^{(4)}(\xi),\qquad \xi\in(-2,2)}$$</p>`,
          rubric: ['正确写出四个基函数 l0~l3 及 L3(x)（3分）', '正确算得 L3(1)=27/4（2分）', '正确写出误差式 R3(1)=-(1/4)f^(4)(ξ) 且标明 ξ∈(-2,2)（2分）']
        },
        {
          id: 'e2-s3', type: 'short', label: '简答 3（7分 · Ch5 sin 2πx 最优平方逼近）', score: 7, tags: ['最优平方逼近'],
          question: R`求 $a,b,c$ 使 $\displaystyle\int_0^1(\sin 2\pi x - a - bx - cx^2)^2dx$ 最小。`,
          hint: R`用 $[0,1]$ 正交基 $1,\; x-\frac{1}{2},\; (x-\frac{1}{2})^2-\frac{1}{12}$ 配合奇偶性秒杀 $c=0$！`,
          solution: R`
            <p><strong>第一步：在 $[0,1]$ 上选取正交多项式基并作平移换元</strong><br/>
            令 $t = x - \dfrac{1}{2}$，则 $x = t + \dfrac{1}{2} \in [0,1] \iff t \in \left[-\dfrac{1}{2},\; \dfrac{1}{2}\right]$，且 $\sin(2\pi x) = \sin(2\pi t + \pi) = -\sin(2\pi t)$（为关于 $t$ 的<strong>奇函数</strong>！）。<br/>
            取 $[0,1]$ 上的首一正交基（对应平移 Legendre 多项式）：
            $$g_0(t) = 1,\qquad g_1(t) = t,\qquad g_2(t) = t^2 - \frac{1}{12}$$
            计算各基函数平方范数：<br/>
            • $\gamma_0 = (g_0,g_0) = \displaystyle\int_{-1/2}^{1/2} 1\,dt = 1$；<br/>
            • $\gamma_1 = (g_1,g_1) = \displaystyle\int_{-1/2}^{1/2} t^2\,dt = \left[\frac{t^3}{3}\right]_{-1/2}^{1/2} = \frac{1}{12}$；<br/>
            • $\gamma_2 = (g_2,g_2) = \displaystyle\int_{-1/2}^{1/2}\left(t^2-\frac{1}{12}\right)^2dt = \frac{1}{180}$。</p>
            <p><strong>第二步：计算内积 $(g_k, f)$（含完整分部积分）</strong><br/>
            • $(g_0, f) = -\displaystyle\int_{-1/2}^{1/2}\sin(2\pi t)\,dt = 0$（对称区间奇函数积分）$\implies \alpha_0 = 0$；<br/>
            • $(g_2, f) = -\displaystyle\int_{-1/2}^{1/2}\left(t^2-\frac{1}{12}\right)\sin(2\pi t)\,dt = 0$（偶函数×奇函数 = 奇函数）$\implies \alpha_2 = 0$；<br/>
            • $(g_1, f) = -\displaystyle\int_{-1/2}^{1/2} t\sin(2\pi t)\,dt = \int_0^1 \left(x-\frac{1}{2}\right)\sin(2\pi x)\,dx = \int_0^1 x\sin(2\pi x)\,dx$，作分部积分：
            $$\begin{aligned}
            \int_0^1 x\sin(2\pi x)\,dx &= \left[-\frac{x\cos(2\pi x)}{2\pi}\right]_0^1 + \frac{1}{2\pi}\int_0^1 \cos(2\pi x)\,dx \\
            &= \left(-\frac{1}{2\pi} - 0\right) + \frac{1}{2\pi}\left[\frac{\sin(2\pi x)}{2\pi}\right]_0^1 = -\frac{1}{2\pi}
            \end{aligned}$$
            从而 $\alpha_1 = \dfrac{(g_1,f)}{\gamma_1} = \dfrac{-1/(2\pi)}{1/12} = -\dfrac{6}{\pi}$。</p>
            <p><strong>第三步：还原 $x$ 并写出最优系数 $a, b, c$</strong><br/>
            $$p(x) = \alpha_0 g_0 + \alpha_1 g_1 + \alpha_2 g_2 = -\frac{6}{\pi}\left(x - \frac{1}{2}\right) = \frac{3}{\pi} - \frac{6}{\pi}x$$
            比较 $a+bx+cx^2$ 的系数，得：
            $$\mathbf{a = \frac{3}{\pi},\qquad b = -\frac{6}{\pi},\qquad c = 0}$$</p>`,
          rubric: ['正确构造 [0,1] 正交基（或列出 3×3 法方程）（2分）', '完整完成分部积分 ∫x sin(2πx)dx = -1/(2π) 并算出其他内积（3分）', '正确求得 a=3/π, b=-6/π, c=0（2分）']
        },
        {
          id: 'e2-s4', type: 'short', label: '简答 4（7分 · Ch3 严格列对角占优）', score: 7, tags: ['列对角占优'],
          question: R`对 $\begin{cases}12x_1+2x_2+3x_3=15\\x_1+8x_2+x_3=8\\2x_1-3x_2+5x_3=7\end{cases}$，写 Jacobi 与 GS 格式并讨论收敛性。`,
          hint: R`严格列对角占优（$12>3,\; 8>5,\; 5>4$）且 $\|B_J\|_1=\frac{23}{30} \lt 1$，两者全收敛！`,
          solution: R`
            <p><strong>第一步：写出 Jacobi 与 Gauss-Seidel 分量迭代格式</strong><br/>
            • <strong>Jacobi 迭代格式</strong>：
            $$\begin{cases}x_1^{(k+1)} = \dfrac{1}{12}\left(15 - 2x_2^{(k)} - 3x_3^{(k)}\right)\\[4pt] x_2^{(k+1)} = \dfrac{1}{8}\left(8 - x_1^{(k)} - x_3^{(k)}\right)\\[4pt] x_3^{(k+1)} = \dfrac{1}{5}\left(7 - 2x_1^{(k)} + 3x_2^{(k)}\right)\end{cases}$$
            • <strong>Gauss-Seidel 迭代格式</strong>：
            $$\begin{cases}x_1^{(k+1)} = \dfrac{1}{12}\left(15 - 2x_2^{(k)} - 3x_3^{(k)}\right)\\[4pt] x_2^{(k+1)} = \dfrac{1}{8}\left(8 - x_1^{(k+1)} - x_3^{(k)}\right)\\[4pt] x_3^{(k+1)} = \dfrac{1}{5}\left(7 - 2x_1^{(k+1)} + 3x_2^{(k+1)}\right)\end{cases}$$</p>
            <p><strong>第二步：按列检验严格对角占优性并判收敛</strong><br/>
            系数矩阵 $A=\begin{pmatrix}12&2&3\\1&8&1\\2&-3&5\end{pmatrix}$。<em>（注：第 3 行 $|5| = |2|+|-3| = 5$ 不严格行占优，但改看列和则全严格！）</em><br/>
            逐列检验：<br/>
            • 第 1 列：$|12| = 12 > |1| + |2| = 3$；<br/>
            • 第 2 列：$|8| = 8 > |2| + |-3| = 5$；<br/>
            • 第 3 列：$|5| = 5 > |3| + |1| = 4$。<br/>
            可见 $A$ 为<strong>严格列对角占优矩阵</strong>（另附验证：矩阵元素全非零，故 $A$ 同时也满足不可约弱行对角占优，且 $\|B_J\|_1 = \max\{\frac{21}{40},\; \frac{23}{30},\; \frac{3}{8}\} = \frac{23}{30} \lt 1$）。<br/>
            由定理 3.3.1 / 推论 3.3.2（严格对角占优判定定理），<strong>Jacobi 与 Gauss-Seidel 迭代法均对任意初值收敛</strong>！</p>`,
          rubric: ['完整写出 Jacobi（1.5分）与 GS（1.5分）两个分量迭代格式（共3分）', '逐列验证严格列对角占优（或不可约弱行占优）并引用定理 3.3.1/推论 3.3.2 得出两格式均收敛（4分）']
        },
        {
          id: 'e2-s5', type: 'short', label: '简答 5（7分 · Ch6 两点 Gauss-Legendre）', score: 7, tags: ['Gauss型求积'],
          question: R`确定 $\displaystyle\int_{-1}^1 f(x)dx \approx A_0f(x_0)+A_1f(x_1)$ 的最高精度系数与节点。`,
          hint: R`代入 $1,x,x^2,x^3$ 解得 $A_0=A_1=1,\; x_{0,1}=\mp\frac{\sqrt{3}}{3}$！`,
          solution: R`
            <p><strong>第一步：建立最高代数精度方程组</strong><br/>
            共有 $A_0, A_1, x_0, x_1$ 四个待定参数，令公式对 $f(x)=1, x, x^2, x^3$ 精确成立：<br/>
            • $f(x)=1$：$A_0 + A_1 = \displaystyle\int_{-1}^1 1\,dx = 2$ &nbsp;&nbsp;(1)<br/>
            • $f(x)=x$：$A_0 x_0 + A_1 x_1 = \displaystyle\int_{-1}^1 x\,dx = 0$ &nbsp;&nbsp;(2)<br/>
            • $f(x)=x^2$：$A_0 x_0^2 + A_1 x_1^2 = \displaystyle\int_{-1}^1 x^2\,dx = \dfrac{2}{3}$ &nbsp;&nbsp;(3)<br/>
            • $f(x)=x^3$：$A_0 x_0^3 + A_1 x_1^3 = \displaystyle\int_{-1}^1 x^3\,dx = 0$ &nbsp;&nbsp;(4)</p>
            <p><strong>第二步：消元求解节点与权重</strong><br/>
            由 (2) 得 $A_1 x_1 = -A_0 x_0$，代入 (4) 得 $A_0 x_0(x_0^2 - x_1^2) = 0$。因 $A_0 x_0 \neq 0$ 且节点互异 $x_0 \neq x_1$，必有 $x_1 = -x_0$。<br/>
            代回 (2) 得 $A_0 = A_1$，代入 (1) 得 $\mathbf{A_0 = A_1 = 1}$。<br/>
            再代入 (3) 得 $2x_0^2 = \dfrac{2}{3} \implies x_0^2 = \dfrac{1}{3}$，取 $x_0 \lt x_1$ 得：
            $$\mathbf{x_0 = -\frac{\sqrt{3}}{3},\qquad x_1 = \frac{\sqrt{3}}{3}}$$</p>
            <p><strong>第三步：写出公式并检验最高代数精度（附误差）</strong><br/>
            求积公式为 $\displaystyle\int_{-1}^1 f(x)dx \approx \mathbf{f\!\left(-\frac{\sqrt{3}}{3}\right) + f\!\left(\frac{\sqrt{3}}{3}\right)}$。<br/>
            验 $f(x)=x^4$：精确值 $\dfrac{2}{5}$，求积值 $\dfrac{1}{9}+\dfrac{1}{9}=\dfrac{2}{9} \neq \dfrac{2}{5}$，故最高代数精度为 <strong>3 阶</strong>。<br/>
            <em>（补充误差：$E(f)=\dfrac{R[x^4]}{4!}f^{(4)}(\xi)=\dfrac{8/45}{24}f^{(4)}(\xi)=\dfrac{1}{135}f^{(4)}(\xi),\; \xi\in(-1,1)$。）</em></p>`,
          rubric: ['正确列出四个代数精度方程组（2.5分）', '严谨消元求出 A0=A1=1, x0,1=∓√3/3（3分）', '检验 x⁴ 确认最高代数精度 m=3 并写出公式（1.5分）']
        },
        {
          id: 'e2-s6', type: 'short', label: '简答 6（7分 · Ch7 两个收敛迭代与证明）', score: 7, tags: ['压缩映像', '牛顿法'],
          question: R`方程 $2^x-5x+1=0$ 在 $[0,1]$ 有唯一解，写出两个收敛简单迭代并证明收敛。`,
          hint: R`① $\varphi_1(x)=\frac{2^x+1}{5}$；② 牛顿法（初值 $x_0=0$）！`,
          solution: R`
            <p>记 $f(x)=2^x-5x+1$，先验端点 $f(0)=2 > 0$，$f(1)=-2 \lt 0$。</p>
            <p><strong>格式一：直接分离线性项的简单迭代格式</strong><br/>
            由 $5x=2^x+1$ 构造迭代：$\mathbf{x_{k+1} = \varphi_1(x_k) = \dfrac{2^{x_k}+1}{5}}$。<br/>
            <strong>收敛性证明（压缩映像定理 / 定理 7.1.1）</strong>：<br/>
            ① <strong>自映射条件</strong>：$\varphi_1(x)$ 在 $[0,1]$ 上连续且严格单调递增，值域为 $[\varphi_1(0),\; \varphi_1(1)] = [0.4,\; 0.6] \subset [0,1]$；<br/>
            ② <strong>压缩条件</strong>：对 $\forall x\in[0,1]$，
            $$|\varphi'_1(x)| = \frac{2^x \ln 2}{5} \le \frac{2\ln 2}{5} \approx 0.277 \lt 1$$
            满足压缩映像定理全部条件，故对任意初值 $x_0\in[0,1]$，格式一全局收敛于唯一根 $x^*$！</p>
            <p><strong>格式二：牛顿迭代格式</strong><br/>
            构造 $\mathbf{x_{k+1} = \varphi_2(x_k) = x_k - \dfrac{2^{x_k}-5x_k+1}{2^{x_k}\ln 2 - 5}}$。<br/>
            <strong>收敛性证明（牛顿法全局收敛定理 / TH 7.1.4）</strong>：<br/>
            在 $[0,1]$ 上逐条验证四条件：<br/>
            ① <strong>端点异号</strong>：$f(0)=2 > 0,\; f(1)=-2 \lt 0 \implies f(0)f(1) \lt 0$；<br/>
            ② <strong>一阶导数不变号</strong>：$f'(x) = 2^x\ln 2 - 5 \le 2\ln 2 - 5 \approx -3.614 \lt 0$ 恒负；<br/>
            ③ <strong>二阶导数不变号</strong>：$f''(x) = 2^x(\ln 2)^2 > 0$ 恒正；<br/>
            ④ <strong>初值条件</strong>：取初值 $\mathbf{x_0 = 0}$，满足 $f(0)f''(0) = 2(\ln 2)^2 > 0$。<br/>
            由 TH 7.1.4，从 $x_0=0$ 出发的牛顿迭代单调递增并全局二阶收敛于唯一根 $x^*$！</p>`,
          rubric: ['正确构造两个等价迭代格式（2分）', '用压缩映像定理严谨证明格式一的自映射与压缩条件（2.5分）', '选定初值 x0=0 并用 TH 7.1.4 严谨证明格式二全局收敛（2.5分）']
        },
        {
          id: 'e2-s7', type: 'short', label: '简答 7（7分 · Ch9 高阶 ODE 写 Euler 与 RK4）', score: 7, tags: ['高阶ODE', 'Euler', 'RK4'],
          question: R`对 $\begin{cases}y''-2y'y+4y=e^{-3x}\cos x\\y(0)=a,\; y'(0)=b\end{cases}$ 写步长 $h$ 的 Euler 与标准 RK4 格式。`,
          hint: R`令 $y_1=y,\; y_2=y'$，套标准向量模板！`,
          solution: R`
            <p><strong>第一步：降阶为一阶微分方程组（含初值）</strong><br/>
            令 $y_1 = y,\; y_2 = y'$，则原二阶初值问题化为（记 $x_i = ih$）：
            $$\begin{cases}y'_1 = y_2\\ y'_2 = 2y_1 y_2 - 4y_1 + e^{-3x}\cos x\\ y_1(0) = a,\quad y_2(0) = b\end{cases}$$</p>
            <p><strong>第二步：写出显式 Euler 数值格式</strong><br/>
            初值 $y_{1,0}=a,\; y_{2,0}=b$，对 $i=0,1,\dots$：
            $$\begin{cases}y_{1,i+1} = y_{1,i} + h\,y_{2,i}\\ y_{2,i+1} = y_{2,i} + h\left(2y_{1,i}y_{2,i} - 4y_{1,i} + e^{-3x_i}\cos x_i\right)\end{cases}$$</p>
            <p><strong>第三步：写出标准四级四阶 Runge-Kutta (RK4) 数值格式</strong><br/>
            记斜率增量向量 $K_m = \begin{pmatrix}K_{m1}\\K_{m2}\end{pmatrix}\;(m=1,2,3,4)$，初值 $y_{1,0}=a,\; y_{2,0}=b$，每步依次计算：</p>
            $$K_1 = \begin{pmatrix}K_{11}\\K_{12}\end{pmatrix} = h\begin{pmatrix}y_{2,i}\\ 2y_{1,i}y_{2,i} - 4y_{1,i} + e^{-3x_i}\cos x_i\end{pmatrix}$$
            $$K_2 = \begin{pmatrix}K_{21}\\K_{22}\end{pmatrix} = h\begin{pmatrix}y_{2,i}+\dfrac{1}{2}K_{12}\\[4pt] 2\left(y_{1,i}+\dfrac{1}{2}K_{11}\right)\left(y_{2,i}+\dfrac{1}{2}K_{12}\right) - 4\left(y_{1,i}+\dfrac{1}{2}K_{11}\right) + e^{-3(x_i+h/2)}\cos\!\left(x_i+\dfrac{h}{2}\right)\end{pmatrix}$$
            $$K_3 = \begin{pmatrix}K_{31}\\K_{32}\end{pmatrix} = h\begin{pmatrix}y_{2,i}+\dfrac{1}{2}K_{22}\\[4pt] 2\left(y_{1,i}+\dfrac{1}{2}K_{21}\right)\left(y_{2,i}+\dfrac{1}{2}K_{22}\right) - 4\left(y_{1,i}+\dfrac{1}{2}K_{21}\right) + e^{-3(x_i+h/2)}\cos\!\left(x_i+\dfrac{h}{2}\right)\end{pmatrix}$$
            $$K_4 = \begin{pmatrix}K_{41}\\K_{42}\end{pmatrix} = h\begin{pmatrix}y_{2,i}+K_{32}\\[4pt] 2\left(y_{1,i}+K_{31}\right)\left(y_{2,i}+K_{32}\right) - 4\left(y_{1,i}+K_{31}\right) + e^{-3(x_i+h)}\cos(x_i+h)\end{pmatrix}$$
            <p><strong>最终加权更新公式</strong>：
            $$\begin{cases}y_{1,i+1} = y_{1,i} + \dfrac{1}{6}(K_{11} + 2K_{21} + 2K_{31} + K_{41})\\[4pt] y_{2,i+1} = y_{2,i} + \dfrac{1}{6}(K_{12} + 2K_{22} + 2K_{32} + K_{42})\end{cases}$$</p>`,
          rubric: ['正确降阶为一阶方程组含初值（1.5分）', '正确写出显式 Euler 分量格式（1.5分）', '完整写出 RK4 四个斜率向量 K1~K4（3分）及加权更新式（1分）']
        }
      ]
    },

    // ==================== 2024年1月（2023–2024学年秋回忆版） ====================
    {
      id: 'exam-2024',
      year: 2024,
      sortKey: 2024.01,
      yearBadge: '2024 回忆版',
      era: '2020-2026',
      title: '2024年1月（2023–2024学年秋）《计算方法》真题回忆版',
      subtitle: '来源：《2023年真题.pdf》（手写回忆版 · 含 2023 迭代阶与 2024 乘幂法）· 10 小题 + 7 大题',
      examDate: '2023–2024学年秋（2024年1月）',
      hasOfficialAns: false,
      hasLegacyTopic: false,
      part1Title: '一、填空 / 小题（共 10 题）',
      part2Title: '二、简答与计算题（共 7 题）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e2024-f1', type: 'fill', label: '小题一（有效数字）', score: 3, tags: ['Ch1 有效数字'],
          question: R`已知真值 $x=0.123456$，$x^*=0.123$，求有效位数 ______。`,
          answerDisplay: '$3$',
          accept: ['3', '3位'],
          solution: R`将近似数规格化：$x^* = 0.123\times 10^0$，阶码 $l=0$。计算绝对误差：
          $$|x - x^*| = |0.123456 - 0.123| = 0.000456$$
          因为 $0.5\times 10^{-4} \lt 0.000456 \le 0.5\times 10^{-3} = \frac{1}{2}\times 10^{0-3}$，满足 $n=3$ 而不满足 $n=4$，故有 <strong>3</strong> 位有效数字！`
        },
        {
          id: 'e2024-f2', type: 'fill', label: '小题二（范数与条件数）', score: 9, tags: ['Ch2 范数', '条件数'],
          question: R`$A=\begin{pmatrix}3&5\\-1&-2\end{pmatrix}$，求 $\|A\|_1=\underline{\quad},\; \|A\|_\infty=\underline{\quad},\; \mathrm{cond}_1(A)=\underline{\quad}$。`,
          answerDisplay: '$7$，$8$，$56$',
          accept: ['7,8,56'],
          solution: R`<strong>逐空计算</strong>：<br/>
          ① 列和范数：$\|A\|_1 = \max\{|3|+|-1|,\; |5|+|-2|\} = \max\{4,\; 7\} = \mathbf{7}$；<br/>
          ② 行和范数：$\|A\|_\infty = \max\{|3|+|5|,\; |-1|+|-2|\} = \max\{8,\; 3\} = \mathbf{8}$；<br/>
          ③ $1$-条件数：$\det(A) = 3(-2) - 5(-1) = -6 + 5 = -1$，故 $A^{-1} = \dfrac{1}{-1}\begin{pmatrix}-2&-5\\1&3\end{pmatrix} = \begin{pmatrix}2&5\\-1&-3\end{pmatrix}$；<br/>
          算得 $\|A^{-1}\|_1 = \max\{|2|+|-1|,\; |5|+|-3|\} = \max\{3,\; 8\} = 8$，从而 $\mathrm{cond}_1(A) = \|A\|_1\|A^{-1}\|_1 = 7\times 8 = \mathbf{56}$！`
        },
        {
          id: 'e2024-f3', type: 'fill', label: '小题三（向量范数判定）', score: 6, tags: ['Ch2 向量范数'],
          question: R`对 $x=(x_1,x_2,x_3)^T$，写出 $\|x\|_1,\; \|x\|_2$；并判断 $\Phi(x)=|x_1+x_2+x_3|+|x_2+x_3|+|x_3|$ 是否是范数：______。`,
          answerDisplay: '$\\sum|x_i|$，$\\sqrt{\\sum x_i^2}$，是',
          accept: ['是'],
          solution: R`① $\|x\|_1 = |x_1|+|x_2|+|x_3| = \sum_{i=1}^3|x_i|$；$\|x\|_2 = \sqrt{x_1^2+x_2^2+x_3^2} = \sqrt{\sum_{i=1}^3 x_i^2}$。<br/>
          ② 改写为矩阵形式：$\Phi(x) = \|Mx\|_1$，其中 $M=\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix}$ 为上三角阵且 $\det M = 1 \neq 0$（$M$ 非奇异可逆）。<br/>
          逐条验证范数三公理：非负性显然，且 $\Phi(x)=0 \iff Mx=0 \iff x=0$（正定性）；$\Phi(\alpha x)=\|M(\alpha x)\|_1=|\alpha|\Phi(x)$（齐次性）；$\Phi(x+y)=\|Mx+My\|_1\le \|Mx\|_1+\|My\|_1=\Phi(x)+\Phi(y)$（三角不等式）。故<strong>是</strong>范数！`
        },
        {
          id: 'e2024-f4', type: 'fill', label: '小题四（含参矩阵 GS / Jacobi 收敛范围）', score: 6, tags: ['Ch3 对称正定', '含参收敛性'],
          question: R`已知 $A=\begin{pmatrix}2&2&4\\2&3&1\\4&1&a\end{pmatrix}$，当 $a$ 满足 ______ 时 Gauss-Seidel 收敛；当 $a$ 满足 ______ 时 Jacobi 收敛。`,
          answerDisplay: '$a > 17$（GS 收敛），$a > 33$（Jacobi 收敛）',
          accept: ['a>17,a>33'],
          solution: R`<strong>第一步：求 Gauss-Seidel 收敛范围（判 $A$ 对称正定）</strong><br/>
          $A$ 为实对称矩阵，按顺序主子式全部大于 0 展开计算：<br/>
          • $\Delta_1 = 2 > 0$；<br/>
          • $\Delta_2 = \begin{vmatrix}2&2\\2&3\end{vmatrix} = 6 - 4 = 2 > 0$；<br/>
          • 按第一行展开三阶行列式：
          $$\begin{aligned}
          \Delta_3 = \det(A) &= 2\begin{vmatrix}3&1\\1&a\end{vmatrix} - 2\begin{vmatrix}2&1\\4&a\end{vmatrix} + 4\begin{vmatrix}2&3\\4&1\end{vmatrix} \\
          &= 2(3a-1) - 2(2a-4) + 4(2-12) \\
          &= 6a - 2 - 4a + 8 - 40 = 2a - 34
          \end{aligned}$$
          令 $\Delta_3 > 0 \iff 2a-34 > 0 \iff \mathbf{a > 17}$，此时 $A$ 对称正定，由定理 3.3.2 知 <strong>Gauss-Seidel 收敛</strong>！<br/>
          <strong>第二步：求 Jacobi 收敛范围（判 $A$ 与 $2D-A$ 同时正定）</strong><br/>
          写出 $2D-A = \begin{pmatrix}2&-2&-4\\-2&3&-1\\-4&-1&a\end{pmatrix}$，计算顺序主子式：<br/>
          • $\Delta'_1 = 2 > 0$；$\Delta'_2 = 2\times 3 - (-2)(-2) = 2 > 0$；<br/>
          • 按第一行展开三阶行列式：
          $$\begin{aligned}
          \Delta'_3 = \det(2D-A) &= 2\begin{vmatrix}3&-1\\-1&a\end{vmatrix} - (-2)\begin{vmatrix}-2&-1\\-4&a\end{vmatrix} + (-4)\begin{vmatrix}-2&3\\-4&-1\end{vmatrix} \\
          &= 2(3a-1) + 2(-2a-4) - 4(2+12) \\
          &= 6a - 2 - 4a - 8 - 56 = 2a - 66
          \end{aligned}$$
          令 $\Delta'_3 > 0 \iff 2a-66 > 0 \iff \mathbf{a > 33}$（自动满足 $a>17$），此时 $A$ 与 $2D-A$ 同时对称正定，由定理 3.3.2 知 <strong>Jacobi 收敛</strong>！`
        },
        {
          id: 'e2024-f5', type: 'fill', label: '小题五（2023 迭代收敛点与阶）', score: 6, tags: ['Ch7 收敛阶'],
          question: R`已知 $x_{k+1}=\dfrac{2}{3}x_k+\dfrac{2023}{3x_k^2}$，求收敛点 $x^*=\underline{\qquad}$，几阶收敛？______。`,
          answerDisplay: '$\\sqrt[3]{2023}$，$2$（二阶收敛）',
          accept: ['2023^(1/3),2', 'cbrt(2023),2'],
          solution: R`① 求不动点：$x^* = \frac{2}{3}x^* + \frac{2023}{3(x^*)^2} \implies \frac{1}{3}x^* = \frac{2023}{3(x^*)^2} \implies (x^*)^3 = 2023 \implies x^* = \mathbf{\sqrt[3]{2023}}$。<br/>
          ② 求收敛阶：对 $\varphi(x)=\frac{2}{3}x + \frac{2023}{3}x^{-2}$ 求导得 $\varphi'(x)=\frac{2}{3}-\frac{4046}{3x^3}$，$\varphi''(x)=\frac{4046}{x^4}$。<br/>
          代入 $(x^*)^3=2023$ 得 $\varphi'(x^*)=\frac{2}{3}-\frac{2}{3}=0$，且 $\varphi''(x^*)=\frac{2}{x^*}\neq 0$，故为 <strong>2 阶（二阶）收敛</strong>！（注：这正是 $x^3-2023=0$ 的标准牛顿法；对比 2025 卷的 $\frac{3}{4}x_k+\frac{2025}{4x_k^2}$ 是 1 阶陷阱！）`
        },
        {
          id: 'e2024-f6', type: 'fill', label: '小题六（三段三次样条）', score: 6, tags: ['Ch4 三次样条'],
          question: R`三次样条 $S(x)=\begin{cases}x^3+ax^2+25x+28, & -2\le x\le -1\\ -x^3+3x^2+19x+26, & -1\le x\le 0\\ -2x^3+bx^2+19x+26\text{（回忆版误抄15）}, & 0\le x\le 1\end{cases}$，求 $a=\underline{\quad},\; b=\underline{\quad}$。`,
          answerDisplay: '$a=9,\\; b=3$',
          accept: ['9,3'],
          solution: R`记三段依次为 $S_1, S_2, S_3$，由三次样条 $C^2[-2,1]$ 性质：<br/>
          • 在内节点 $x=-1$ 处，$S''_1(-1)=S''_2(-1) \implies 6(-1)+2a = -6(-1)+6 \implies -6+2a=12 \implies \mathbf{a=9}$。<br/>
          &nbsp;&nbsp;<em>（顺手检验 $x=-1$ 处一阶导与函数值：$S'_1(-1)=3-18+25=10,\; S'_2(-1)=-3-6+19=10$；$S_1(-1)=-1+9-25+28=11,\; S_2(-1)=1+3-19+26=11$，完全吻合！）</em><br/>
          • 在内节点 $x=0$ 处，$S''_2(0)=S''_3(0) \implies 6 = 2b \implies \mathbf{b=3}$。`
        },
        {
          id: 'e2024-f7', type: 'fill', label: '小题七（重节点与指数节点 7 阶差商）', score: 6, tags: ['Ch4 高阶差商'],
          question: R`已知 $f(x)=\dfrac{1}{2}x^7+x^2+1$，求 $f[\underbrace{1,1,1,1,1,1,1,1}_{8\text{个}1}]=\underline{\quad}$，$f[2^0,2^1,2^2,2^3,2^4,2^5,2^6,2^7]=\underline{\quad}$。`,
          answerDisplay: '$\\frac{1}{2}$，$\\frac{1}{2}$',
          accept: ['1/2,1/2', '0.5,0.5'],
          solution: R`两空均含 8 个节点，因此均为 <strong>7 阶差商</strong>！<br/>
          由差商与导数的关系 $f[x_0,x_1,\dots,x_7]=\dfrac{f^{(7)}(\xi)}{7!}$：对 7 次多项式 $f(x)=\frac{1}{2}x^7+x^2+1$，$f^{(7)}(x)\equiv \frac{1}{2}\cdot 7!$，无论节点是全部重合还是互异，7 阶差商均恒等于首项系数 $\mathbf{\dfrac{1}{2}}$！`
        },
        {
          id: 'e2024-f8', type: 'fill', label: '小题八（Gauss 代数精度）', score: 3, tags: ['Ch6 高斯求积'],
          question: R`具有 $n+1$ 个节点的高斯型求积公式最高代数精度为 ______。`,
          answerDisplay: '$2n+1$',
          accept: ['2n+1'],
          solution: R`$(n+1)$ 个节点配 $(n+1)$ 个权重共有 $2n+2$ 个自由参数，可使公式对 $1, x, \dots, x^{2n+1}$ 共 $2n+2$ 个单项式精确成立，故最高代数精度为 $\mathbf{2n+1}$。`
        },
        {
          id: 'e2024-f9', type: 'fill', label: '小题九（2024 乘幂法）', score: 6, tags: ['Ch8 乘幂法'],
          question: R`已知 $A=\begin{pmatrix}2024&0&-3\\0&1&0\\-3&0&3\end{pmatrix},\; y_0=(1,1,1)^T$，用乘幂法迭代一次后最大特征值近似 $m_1=\underline{\quad}$，特征向量近似 $z_1=\underline{\qquad}$。`,
          answerDisplay: '$2021$，$(1,\\; 1/2021,\\; 0)^T$',
          accept: ['2021,(1,1/2021,0)^t'],
          solution: R`计算矩阵向量乘积：$y_1 = Ay_0 = \begin{pmatrix}2024+0-3\\0+1+0\\-3+0+3\end{pmatrix} = \begin{pmatrix}2021\\1\\0\end{pmatrix}$。<br/>
          取按模最大分量 $m_1 = \max\{|2021|, |1|, |0|\} = \mathbf{2021}$，归一化得 $z_1 = \dfrac{y_1}{m_1} = \mathbf{\left(1,\; \dfrac{1}{2021},\; 0\right)^T}$！`
        },
        {
          id: 'e2024-f10', type: 'fill', label: '小题十（非线性方程组牛顿法一步迭代）', score: 6, tags: ['Ch7 非线性方程组'],
          question: R`用牛顿法求 $\begin{cases}x+y^2-1=0\\x^2+2y-2=0\end{cases}$，初值 $\begin{pmatrix}x^{(0)}\\y^{(0)}\end{pmatrix}=\begin{pmatrix}0\\0\end{pmatrix}$，求 $\begin{pmatrix}x^{(1)}\\y^{(1)}\end{pmatrix}=\underline{\qquad}$。`,
          answerDisplay: '$(1,\\; 1)^T$',
          accept: ['(1,1)^t', '(1,1)', '1,1'],
          solution: R`记向量函数 $F(x,y)=\begin{pmatrix}f_1(x,y)\\f_2(x,y)\end{pmatrix}=\begin{pmatrix}x+y^2-1\\x^2+2y-2\end{pmatrix}$，计算 Jacobi 矩阵：
          $$F'(x,y) = \begin{pmatrix}\dfrac{\partial f_1}{\partial x} & \dfrac{\partial f_1}{\partial y}\\[6pt] \dfrac{\partial f_2}{\partial x} & \dfrac{\partial f_2}{\partial y}\end{pmatrix} = \begin{pmatrix}1 & 2y\\2x & 2\end{pmatrix}$$
          在初值 $X^{(0)}=(0,0)^T$ 处计算：$F(0,0)=\begin{pmatrix}-1\\-2\end{pmatrix}$，$F'(0,0)=\begin{pmatrix}1&0\\0&2\end{pmatrix}$。<br/>
          解线性方程组 $F'(X^{(0)})\Delta X^{(0)} = -F(X^{(0)})$，即 $\begin{pmatrix}1&0\\0&2\end{pmatrix}\begin{pmatrix}\Delta x\\\Delta y\end{pmatrix}=\begin{pmatrix}1\\2\end{pmatrix} \implies \Delta X^{(0)}=\begin{pmatrix}1\\1\end{pmatrix}$。<br/>
          更新一步得：$X^{(1)} = X^{(0)} + \Delta X^{(0)} = \begin{pmatrix}0\\0\end{pmatrix} + \begin{pmatrix}1\\1\end{pmatrix} = \mathbf{\begin{pmatrix}1\\1\end{pmatrix}}$！`
        }
      ],
      shortQuestions: [
        {
          id: 'e2024-s1', type: 'short', label: '大题一（Ch2 4×4 LU 分解 · 回忆版未录矩阵）', score: 7, tags: ['LU分解'],
          question: R`【回忆版注】四阶矩阵的 $A=LU$ 分解并求解 $Ax=b$（回忆稿未抄录具体数字，复习时可用 2016 简答 3 或 2018拓展二练手 4×4 Doolittle 分解）。`,
          hint: R`牢记 Doolittle 分解口诀：先算 $U$ 第 $k$ 行，再算 $L$ 第 $k$ 列，算完立即用行和检验！`,
          solution: R`
            <p><strong>4×4 Doolittle $A=LU$ 分解考场满分通法模板（步步得分攻略）</strong><br/>
            设 $L=\begin{pmatrix}1&0&0&0\\l_{21}&1&0&0\\l_{31}&l_{32}&1&0\\l_{41}&l_{42}&l_{43}&1\end{pmatrix}$，$U=\begin{pmatrix}u_{11}&u_{12}&u_{13}&u_{14}\\0&u_{22}&u_{23}&u_{24}\\0&0&u_{33}&u_{34}\\0&0&0&u_{44}\end{pmatrix}$，按 $k=1,2,3,4$ 交替计算“先 $U$ 行、后 $L$ 列”：<br/>
            • <strong>$k=1$</strong>：$u_{1j}=a_{1j}\;(j=1,2,3,4)$；$l_{i1}=a_{i1}/u_{11}\;(i=2,3,4)$；<br/>
            • <strong>$k=2$</strong>：$u_{2j}=a_{2j}-l_{21}u_{1j}\;(j=2,3,4)$；$l_{i2}=(a_{i2}-l_{i1}u_{12})/u_{22}\;(i=3,4)$；<br/>
            • <strong>$k=3$</strong>：$u_{3j}=a_{3j}-l_{31}u_{1j}-l_{32}u_{2j}\;(j=3,4)$；$l_{43}=(a_{43}-l_{41}u_{13}-l_{42}u_{23})/u_{33}$；<br/>
            • <strong>$k=4$</strong>：$u_{44}=a_{44}-l_{41}u_{14}-l_{42}u_{24}-l_{43}u_{34}$。<br/>
            <em>（通项公式：$u_{kj}=a_{kj}-\sum_{r=1}^{k-1}l_{kr}u_{rj}\;(j\ge k)$，$l_{ik}=\frac{1}{u_{kk}}\left(a_{ik}-\sum_{r=1}^{k-1}l_{ir}u_{rk}\right)\;(i>k)$。）</em></p>
            <p><strong>第二步：前代求解 $Ly=b$ 与回代求解 $Ux=y$</strong><br/>
            • <strong>前代</strong>：$y_1=b_1$，$y_i=b_i-\sum_{r=1}^{i-1}l_{ir}y_r\;(i=2,3,4)$；<br/>
            • <strong>回代</strong>：$x_4=y_4/u_{44}$，$x_i=\dfrac{1}{u_{ii}}\left(y_i-\sum_{j=i+1}^4 u_{ij}x_j\right)\;(i=3,2,1)$。</p>
            <p><strong>第三步：考场防错绝招（行和自检法）</strong><br/>
            ① 每算完 $L,U$ 立即心算 $L$ 第 4 行点乘 $U$ 第 4 列是否等于 $a_{44}$，并检查 $L\cdot(U\mathbf{1})=A\mathbf{1}$（若右端 $b$ 恰好等于 $A$ 各行行和，则 $x$ 必为 $(1,1,1,1)^T$！）；<br/>
            ② 求出 $x$ 后务必代回原方程组 $Ax=b$ 逐行验算，确保 7 分颗粒归仓！</p>`,
          rubric: ['写出正确分解过程并求得 4×4 单位下三角 L 与上三角 U（4分）', '前代正确求得中间向量 y（1.5分）', '回代正确求得解向量 x 并验算（1.5分）']
        },
        {
          id: 'e2024-s2', type: 'short', label: '大题二（Ch4 3次 Hermite 插值与余项）', score: 7, tags: ['Hermite插值'],
          question: R`已知 $y(0)=1, y'(0)=2;\; y(1)=2;\; y(2)=-1$，求 $H_3(x)$ 和截断误差表达式。`,
          hint: R`节点 $0,0,1,2$ 列差商表！`,
          solution: R`
            <p><strong>第一步：列出重节点差商表</strong><br/>
            共 4 个插值条件，对应重节点序列 $0, 0, 1, 2$，其中 $f[0,0]=y'(0)=2$：</p>
            <table class="data-table">
              <thead><tr><th>$x_i$</th><th>$f(x_i)$</th><th>1 阶差商</th><th>2 阶差商</th><th>3 阶差商</th></tr></thead>
              <tbody>
                <tr><td>$0$</td><td><strong>$1$</strong></td><td></td><td></td><td></td></tr>
                <tr><td>$0$</td><td>$1$</td><td><strong>$y'(0)=2$</strong></td><td></td><td></td></tr>
                <tr><td>$1$</td><td>$2$</td><td>$\dfrac{2-1}{1-0}=1$</td><td><strong>$\dfrac{1-2}{1-0}=-1$</strong></td><td></td></tr>
                <tr><td>$2$</td><td>$-1$</td><td>$\dfrac{-1-2}{2-1}=-3$</td><td>$\dfrac{-3-1}{2-0}=-2$</td><td><strong>$\dfrac{-2-(-1)}{2-0}=-\dfrac{1}{2}$</strong></td></tr>
              </tbody>
            </table>
            <p><strong>第二步：写出 3 次 Hermite 插值多项式 $H_3(x)$</strong><br/>
            取上表主对角线元素 $1,\; 2,\; -1,\; -\dfrac{1}{2}$：
            $$\begin{aligned}
            H_3(x) &= 1 + 2x - 1\cdot x^2 - \frac{1}{2}x^2(x-1) \\
            &= \mathbf{-\frac{1}{2}x^3 - \frac{1}{2}x^2 + 2x + 1}
            \end{aligned}$$
            <em>（验算：$H_3(0)=1,\; H'_3(0)=2,\; H_3(1)=-0.5-0.5+2+1=2,\; H_3(2)=-4-2+4+1=-1$，全部精确命中！）</em></p>
            <p><strong>第三步：写出截断误差表达式</strong><br/>
            $$R_3(x) = \mathbf{\frac{f^{(4)}(\xi)}{24}x^2(x-1)(x-2)},\qquad \xi\in(0,2)$$</p>`,
          rubric: ['正确列出重节点差商表（4分）', '正确写出 H3(x)（1.5分）', '正确写出截断误差表达式及 ξ∈(0,2) 范围（1.5分）']
        },
        {
          id: 'e2024-s3', type: 'short', label: '大题三（Ch5 cos 2πx 连续最优平方逼近）', score: 7, tags: ['最优平方逼近', '奇偶秒杀'],
          question: R`求 $f(c_0,c_1,c_2)=\displaystyle\int_0^1(\cos 2\pi x - c_0 - c_1 x - c_2 x^2)^2dx$ 的最小值点 $(c_0, c_1, c_2)$。`,
          hint: R`2023 卷 $\sin 2\pi x$ 的姐妹题！用 $[0,1]$ 正交基 $g_0=1,\; g_1=t,\; g_2=t^2-\frac{1}{12}\;(t=x-\frac{1}{2})$，$\cos 2\pi x = -\cos 2\pi t$ 是偶函数，直接秒杀 $g_0, g_1$ 系数全为 0！`,
          solution: R`
            <p><strong>第一步：选取 $[0,1]$ 正交基并作平移换元</strong><br/>
            令 $t = x - \dfrac{1}{2}\in\left[-\dfrac{1}{2},\; \dfrac{1}{2}\right]$，则 $\cos(2\pi x) = \cos(2\pi t + \pi) = -\cos(2\pi t)$（为关于 $t$ 的<strong>偶函数</strong>！）。<br/>
            选取 $[0,1]$ 上的首一正交基：$g_0=1$，$g_1=t$，$g_2=t^2-\dfrac{1}{12}$。<br/>
            计算各基函数平方范数：<br/>
            • $\gamma_0 = \displaystyle\int_{-1/2}^{1/2}1\,dt = 1$；$\gamma_1 = \displaystyle\int_{-1/2}^{1/2}t^2\,dt = \frac{1}{12}$；<br/>
            • $\gamma_2 = \displaystyle\int_{-1/2}^{1/2}\left(t^2-\frac{1}{12}\right)^2dt = \int_{-1/2}^{1/2}\left(t^4-\frac{1}{6}t^2+\frac{1}{144}\right)dt = \frac{1}{80}-\frac{1}{72}+\frac{1}{144} = \frac{9-10+5}{720} = \frac{1}{180}$。</p>
            <p><strong>第二步：计算内积 $(g_k, f)$（含完整两次分部积分）</strong><br/>
            • $(g_0, f) = \displaystyle\int_0^1 \cos(2\pi x)\,dx = \left[\frac{\sin(2\pi x)}{2\pi}\right]_0^1 = 0 \implies \alpha_0 = 0$；<br/>
            • $(g_1, f) = -\displaystyle\int_{-1/2}^{1/2} t\cos(2\pi t)\,dt = 0$（对称区间奇函数积分）$\implies \alpha_1 = 0$；<br/>
            • $(g_2, f) = -\displaystyle\int_{-1/2}^{1/2}\left(t^2-\frac{1}{12}\right)\cos(2\pi t)\,dt = -\int_{-1/2}^{1/2} t^2\cos(2\pi t)\,dt + \frac{1}{12}\cdot 0$。<br/>
            下面两次分部积分详细计算 $\displaystyle\int_{-1/2}^{1/2} t^2\cos(2\pi t)\,dt$：<br/>
            ① 第一次分部：
            $$\int_{-1/2}^{1/2} t^2\cos(2\pi t)\,dt = \left[\frac{t^2\sin(2\pi t)}{2\pi}\right]_{-1/2}^{1/2} - \frac{1}{\pi}\int_{-1/2}^{1/2} t\sin(2\pi t)\,dt = 0 - \frac{1}{\pi}\int_{-1/2}^{1/2} t\sin(2\pi t)\,dt$$
            ② 第二次分部：
            $$\begin{aligned}
            \int_{-1/2}^{1/2} t\sin(2\pi t)\,dt &= \left[-\frac{t\cos(2\pi t)}{2\pi}\right]_{-1/2}^{1/2} + \frac{1}{2\pi}\int_{-1/2}^{1/2}\cos(2\pi t)\,dt \\
            &= \left(-\frac{\frac{1}{2}(-1)}{2\pi} - \frac{-\frac{1}{2}(-1)}{2\pi}\right) + 0 = \frac{1}{4\pi} + \frac{1}{4\pi} = \frac{1}{2\pi}
            \end{aligned}$$
            合并得 $\displaystyle\int_{-1/2}^{1/2} t^2\cos(2\pi t)\,dt = -\frac{1}{\pi}\cdot\frac{1}{2\pi} = -\frac{1}{2\pi^2}$，故 $(g_2, f) = -\left(-\dfrac{1}{2\pi^2}\right) = \dfrac{1}{2\pi^2}$！</p>
            <p><strong>第三步：求系数 $\alpha_2$ 并展开得 $(c_0, c_1, c_2)$</strong><br/>
            $$\alpha_2 = \frac{(g_2, f)}{\gamma_2} = \frac{1/(2\pi^2)}{1/180} = \frac{90}{\pi^2}$$
            还原 $t=x-\frac{1}{2}$：
            $$p(x) = \frac{90}{\pi^2}\left[\left(x-\frac{1}{2}\right)^2 - \frac{1}{12}\right] = \frac{90}{\pi^2}\left(x^2 - x + \frac{1}{6}\right) = \frac{15}{\pi^2} - \frac{90}{\pi^2}x + \frac{90}{\pi^2}x^2$$
            故所求最小值点为：
            $$\mathbf{c_0 = \frac{15}{\pi^2},\qquad c_1 = -\frac{90}{\pi^2},\qquad c_2 = \frac{90}{\pi^2}}$$</p>`,
          rubric: ['正确选用 [0,1] 正交基并算对 γ2=1/180（或建立法方程）（2分）', '完整完成两次分部积分算出 ∫t²cos(2πt)dt = -1/(2π²) 及另外两个内积（3分）', '正确展开求得 c0=15/π², c1=-90/π², c2=90/π²（2分）']
        },
        {
          id: 'e2024-s4', type: 'short', label: '大题四（Ch6 带导数求积公式与误差）', score: 7, tags: ['待定系数求积'],
          question: R`求 $\displaystyle\int_0^h f(x)dx \approx A_1 f(0)+A_2 f(h)+A_3 f'(0)$ 的最高精度系数 $A_1, A_2, A_3$ 及截断误差。`,
          hint: R`代入 $1, x, x^2$ 解 3 元线性方程组，再验 $x^3$ 得精度 2 与误差 $-\frac{h^4}{72}f'''(\xi)$！`,
          solution: R`
            <p><strong>第一步：利用待定系数法求 $A_1, A_2, A_3$</strong><br/>
            有 3 个待定系数，令公式对 $f(x)=1,\; x,\; x^2$ 精确成立：<br/>
            • $f(x)=1\;(f'=0)$：$A_1\cdot 1 + A_2\cdot 1 + A_3\cdot 0 = \displaystyle\int_0^h 1\,dx = h \implies A_1 + A_2 = h$ &nbsp;&nbsp;(1)<br/>
            • $f(x)=x\;(f'=1)$：$A_1\cdot 0 + A_2\cdot h + A_3\cdot 1 = \displaystyle\int_0^h x\,dx = \dfrac{h^2}{2} \implies hA_2 + A_3 = \dfrac{h^2}{2}$ &nbsp;&nbsp;(2)<br/>
            • $f(x)=x^2\;(f'=2x)$：$A_1\cdot 0 + A_2\cdot h^2 + A_3\cdot 0 = \displaystyle\int_0^h x^2\,dx = \dfrac{h^3}{3} \implies h^2 A_2 = \dfrac{h^3}{3}$ &nbsp;&nbsp;(3)<br/>
            由 (3) 直接解得 $A_2 = \dfrac{h}{3}$；代入 (1) 得 $A_1 = h - \dfrac{h}{3} = \dfrac{2h}{3}$；代入 (2) 得 $A_3 = \dfrac{h^2}{2} - \dfrac{h^2}{3} = \dfrac{h^2}{6}$。<br/>
            故所求系数为 $\mathbf{A_1 = \dfrac{2h}{3},\quad A_2 = \dfrac{h}{3},\quad A_3 = \dfrac{h^2}{6}}$。</p>
            <p><strong>第二步：验证最高代数精度</strong><br/>
            检验 $f(x)=x^3\;(f'(x)=3x^2,\; f'(0)=0)$：<br/>
            • 精确值：$\displaystyle\int_0^h x^3dx = \dfrac{h^4}{4}$；<br/>
            • 求积值：$\dfrac{2h}{3}(0) + \dfrac{h}{3}(h^3) + \dfrac{h^2}{6}(0) = \dfrac{h^4}{3} \neq \dfrac{h^4}{4}$。<br/>
            故该求积公式的最高代数精度为 <strong>2 阶</strong>。</p>
            <p><strong>第三步：推导截断误差估计式</strong><br/>
            因公式对 $1, x, x^2$ 精确且 Peano 核在 $[0,h]$ 不变号（可由 Hermite 插值余项 $R(x)=\frac{f'''(\eta_x)}{6}x^2(x-h)\le 0$ 积分知核恒非正），误差形如 $E(f) = \dfrac{R[x^3]}{3!}f'''(\xi)$。<br/>
            计算 $R[x^3] = \dfrac{h^4}{4} - \dfrac{h^4}{3} = -\dfrac{h^4}{12}$，代入得：
            $$E(f) = \frac{-h^4/12}{6}f'''(\xi) = \mathbf{-\frac{h^4}{72}f'''(\xi),\qquad \xi\in(0,h)}$$</p>`,
          rubric: ['正确列方程组并解出 A1=2h/3, A2=h/3, A3=h²/6（4分）', '验证 x³ 不成立确认代数精度 m=2（1.5分）', '正确推导出截断误差 -h⁴f\'\'\'(ξ)/72 并标明 ξ∈(0,h)（1.5分）']
        },
        {
          id: 'e2024-s5', type: 'short', label: '大题五（Ch3 不可约弱行对角占优收敛性）', score: 7, tags: ['弱对角占优', 'Jacobi', 'Gauss-Seidel'],
          question: R`判断线性方程组 $Ax=b$（$A=\begin{pmatrix}6&-2&3\\1&11&-3\\3&-2&5\end{pmatrix},\; b=\begin{pmatrix}-2\\3\\1\end{pmatrix}$）的 Jacobi 与 Gauss-Seidel 收敛性。`,
          hint: R`第 1、2 行严格占优，第 3 行 $|5|=3+2$ 取等号，且全非零不可约 $\implies$ <strong>不可约弱对角占优</strong>，两者全收敛！`,
          solution: R`
            <p><strong>第一步：写出 Jacobi 与 Gauss-Seidel 分量迭代格式</strong><br/>
            • <strong>Jacobi 迭代格式</strong>：
            $$\begin{cases}x_1^{(k+1)} = \dfrac{1}{6}\left(-2 + 2x_2^{(k)} - 3x_3^{(k)}\right)\\[4pt] x_2^{(k+1)} = \dfrac{1}{11}\left(3 - x_1^{(k)} + 3x_3^{(k)}\right)\\[4pt] x_3^{(k+1)} = \dfrac{1}{5}\left(1 - 3x_1^{(k)} + 2x_2^{(k)}\right)\end{cases}$$
            • <strong>Gauss-Seidel 迭代格式</strong>：
            $$\begin{cases}x_1^{(k+1)} = \dfrac{1}{6}\left(-2 + 2x_2^{(k)} - 3x_3^{(k)}\right)\\[4pt] x_2^{(k+1)} = \dfrac{1}{11}\left(3 - x_1^{(k+1)} + 3x_3^{(k)}\right)\\[4pt] x_3^{(k+1)} = \dfrac{1}{5}\left(1 - 3x_1^{(k+1)} + 2x_2^{(k+1)}\right)\end{cases}$$</p>
            <p><strong>第二步：检验弱行对角占优性与不可约性</strong><br/>
            逐行检验系数矩阵 $A=\begin{pmatrix}6&-2&3\\1&11&-3\\3&-2&5\end{pmatrix}$：<br/>
            • 第 1 行：$|a_{11}| = 6 > |-2| + |3| = 5$（严格不等式成立）；<br/>
            • 第 2 行：$|a_{22}| = 11 > |1| + |-3| = 4$（严格不等式成立）；<br/>
            • 第 3 行：$|a_{33}| = 5 \ge |3| + |-2| = 5$（取等号）。<br/>
            同时，矩阵 $A$ 中<strong>所有元素均非零</strong>（有向图强连通，任意两节点间均有直接有向边），故 $A$ 是<strong>不可约矩阵</strong>！</p>
            <p><strong>第三步：引用判定定理得出结论</strong><br/>
            综上所述，$A$ 是<strong>不可约弱行对角占优矩阵</strong>（至少有一行严格不等式成立）。由定理 3.3.1 推论（不可约弱对角占优判定定理），对任意初始向量 $x^{(0)}$，<strong>Jacobi 迭代法与 Gauss-Seidel 迭代法均收敛</strong>！</p>`,
          rubric: ['写出 Jacobi 与 GS 迭代格式（2分）', '逐行验证弱行对角占优且第 1、2 行严格不等式成立（2.5分）', '指出全非零即不可约，并引用定理 3.3.1 推论得出两格式均收敛（2.5分）']
        },
        {
          id: 'e2024-s6', type: 'short', label: '大题六（Ch7 构造收敛简单迭代与牛顿迭代）', score: 7, tags: ['简单迭代', '牛顿法'],
          question: R`对 $f(x)=x^3+2x^2+1=0$，构造一个收敛的简单迭代以及牛顿迭代，并给出牛顿迭代初值及收敛证明。`,
          hint: R`先找含根区间：$f(-3)=-8 \lt 0,\; f(-2)=1>0$，根 $x^*\approx -2.2056\in[-3,-2]$！改写 $x=-2-\frac{1}{x^2}$ 完美压缩！`,
          solution: R`
            <p><strong>第一步：确定实根所在区间</strong><br/>
            对 $f(x)=x^3+2x^2+1$，因为 $x\ge 0$ 时 $f(x)\ge 1>0$，实根必为负数。试算负整数端点：<br/>
            • $f(-3) = -27 + 18 + 1 = -8 \lt 0$；<br/>
            • $f(-2) = -8 + 8 + 1 = 1 > 0$；<br/>
            且 $f'(x)=3x^2+4x=x(3x+4) > 0$ 在 $(-\infty, -\frac{4}{3})$ 上恒成立（严格递增），故方程在 $[-3,-2]$ 内有唯一实根 $x^*$（$x^*\approx -2.2056$）。</p>
            <p><strong>第二步：构造收敛的简单迭代格式并证明</strong><br/>
            将 $x^3+2x^2+1=0$ 改写为 $x^2(x+2)=-1 \implies x = -2 - \dfrac{1}{x^2}$，构造简单迭代：
            $$\mathbf{x_{k+1} = \varphi(x_k) = -2 - \frac{1}{x_k^2}}$$
            在子区间 $[-2.5,\; -2]$（因 $f(-2.5)=-15.625+12.5+1=-2.125 \lt 0,\; f(-2)=1>0$，根 $x^*\in(-2.5,-2)$）上验证压缩映像定理（定理 7.1.1）：<br/>
            ① <strong>自映射条件</strong>：$\varphi'(x)=\dfrac{2}{x^3} \lt 0$，故 $\varphi(x)$ 在 $[-2.5,-2]$ 单调递减；端点值 $\varphi(-2)=-2.25$，$\varphi(-2.5)=-2.16$，值域 $[-2.25,-2.16]\subset[-2.5,-2]$；<br/>
            ② <strong>压缩条件</strong>：对 $\forall x\in[-2.5,-2]$，$|\varphi'(x)| = \dfrac{2}{|x|^3} \le \dfrac{2}{2^3} = \dfrac{1}{4} \lt 1$。<br/>
            故该简单迭代对任意初值 $x_0\in[-2.5,-2]$ 全局收敛于 $x^*$！</p>
            <p><strong>第三步：构造牛顿迭代、选取初值并证明全局收敛</strong><br/>
            牛顿迭代格式为：
            $$\mathbf{x_{k+1} = x_k - \frac{x_k^3 + 2x_k^2 + 1}{3x_k^2 + 4x_k}}$$
            在含根区间 $[-3,-2]$ 上逐条验证 TH 7.1.4 的四个条件：<br/>
            ① <strong>端点异号</strong>：$f(-3)=-8 \lt 0,\; f(-2)=1 > 0 \implies f(-3)f(-2) \lt 0$；<br/>
            ② <strong>一阶导数不变号</strong>：$f'(x)=x(3x+4)$，在 $[-3,-2]$ 上 $x \lt 0$ 且 $3x+4\le -2 \lt 0$，故 $f'(x) > 0$ 恒正；<br/>
            ③ <strong>二阶导数不变号</strong>：$f''(x)=6x+4 \le -8 \lt 0$ 在 $[-3,-2]$ 上恒负；<br/>
            ④ <strong>初值条件</strong>：选取初值 $\mathbf{x_0 = -3}$（或 $x_0=-2.5$），检验 $f(-3)f''(-3) = (-8)\times(-14) = 112 > 0$。<br/>
            四个条件全部满足，由 TH 7.1.4，从 $x_0=-3$ 出发的牛顿迭代<strong>单调递增并全局二阶收敛于唯一实根 $x^*$</strong>！</p>`,
          rubric: ['正确定位实根区间 [-3,-2]（1.5分）', '构造收敛简单迭代并验证自映射与压缩条件（2.5分）', '写出牛顿格式、正确选取初值 x0=-3（或-2.5）并用 TH 7.1.4 四条件证收敛（3分）']
        },
        {
          id: 'e2024-s7', type: 'short', label: '大题七（Ch9 二阶 ODE 写 Euler 与 RK4）', score: 7, tags: ['高阶ODE', 'Euler', 'RK4'],
          question: R`对 $\begin{cases}y''-2y'+y=x\sin x+e^{-2x}\\y(0)=0,\; y'(0)=1\end{cases}$，写出 Euler 及标准四级四阶 RK4 迭代形式。`,
          hint: R`令 $y_1=y,\; y_2=y' \implies y'_2=2y_2-y_1+x\sin x+e^{-2x}$！`,
          solution: R`
            <p><strong>第一步：降阶为一阶微分方程组（含初值）</strong><br/>
            令 $y_1 = y,\; y_2 = y'$，则原二阶初值问题化为（取步长 $h$，记 $x_i = ih$）：
            $$\begin{cases}y'_1 = y_2\\ y'_2 = 2y_2 - y_1 + x\sin x + e^{-2x}\\ y_1(0) = 0,\quad y_2(0) = 1\end{cases}$$</p>
            <p><strong>第二步：写出显式 Euler 数值格式</strong><br/>
            初值 $y_{1,0}=0,\; y_{2,0}=1$，对 $i=0,1,\dots$：
            $$\begin{cases}y_{1,i+1} = y_{1,i} + h\,y_{2,i}\\ y_{2,i+1} = y_{2,i} + h\left(2y_{2,i} - y_{1,i} + x_i\sin x_i + e^{-2x_i}\right)\end{cases}$$</p>
            <p><strong>第三步：写出标准四级四阶 Runge-Kutta (RK4) 数值格式</strong><br/>
            记斜率增量向量 $K_m = \begin{pmatrix}K_{m1}\\K_{m2}\end{pmatrix}\;(m=1,2,3,4)$，初值 $y_{1,0}=0,\; y_{2,0}=1$，每步计算：</p>
            $$K_1 = \begin{pmatrix}K_{11}\\K_{12}\end{pmatrix} = h\begin{pmatrix}y_{2,i}\\ 2y_{2,i} - y_{1,i} + x_i\sin x_i + e^{-2x_i}\end{pmatrix}$$
            $$K_2 = \begin{pmatrix}K_{21}\\K_{22}\end{pmatrix} = h\begin{pmatrix}y_{2,i}+\dfrac{1}{2}K_{12}\\[4pt] 2\left(y_{2,i}+\dfrac{1}{2}K_{12}\right) - \left(y_{1,i}+\dfrac{1}{2}K_{11}\right) + \left(x_i+\dfrac{h}{2}\right)\sin\!\left(x_i+\dfrac{h}{2}\right) + e^{-2(x_i+h/2)}\end{pmatrix}$$
            $$K_3 = \begin{pmatrix}K_{31}\\K_{32}\end{pmatrix} = h\begin{pmatrix}y_{2,i}+\dfrac{1}{2}K_{22}\\[4pt] 2\left(y_{2,i}+\dfrac{1}{2}K_{22}\right) - \left(y_{1,i}+\dfrac{1}{2}K_{21}\right) + \left(x_i+\dfrac{h}{2}\right)\sin\!\left(x_i+\dfrac{h}{2}\right) + e^{-2(x_i+h/2)}\end{pmatrix}$$
            $$K_4 = \begin{pmatrix}K_{41}\\K_{42}\end{pmatrix} = h\begin{pmatrix}y_{2,i}+K_{32}\\[4pt] 2\left(y_{2,i}+K_{32}\right) - \left(y_{1,i}+K_{31}\right) + (x_i+h)\sin(x_i+h) + e^{-2(x_i+h)}\end{pmatrix}$$
            <p><strong>最终加权更新公式</strong>：
            $$\begin{cases}y_{1,i+1} = y_{1,i} + \dfrac{1}{6}(K_{11} + 2K_{21} + 2K_{31} + K_{41})\\[4pt] y_{2,i+1} = y_{2,i} + \dfrac{1}{6}(K_{12} + 2K_{22} + 2K_{32} + K_{42})\end{cases}$$</p>`,
          rubric: ['正确降阶为一阶方程组含初值（1.5分）', '正确写出显式 Euler 分量格式（1.5分）', '完整写出 RK4 四个斜率向量 K1~K4（3分）及加权更新式（1分）']
        }
      ]
    },

    // ==================== 2025/2026年（总结最新风格卷 · 原 exam-3） ====================
    {
      id: 'exam-2025',
      year: 2025,
      sortKey: 2025.12,
      yearBadge: '2025/2026 最新',
      era: '2020-2026',
      title: '2025/2026年《计算方法》最新风格卷（总结卷三）',
      subtitle: '来源：《总结(含往年题).pdf》P45–P48 · 含最新反幂法、2025收敛阶陷阱、2026 Hermite 与 ODE 待定系数',
      examDate: '2025/2026年（总结最新卷）',
      hasOfficialAns: false,
      hasLegacyTopic: false,
      part1Title: '一、填空题（17 空 × 3 分 = 51 分）',
      part2Title: '二～七、简答与计算题（6 大题 · 完整手算步骤）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'e3-f1', type: 'fill', label: '填空 1（3分）', score: 3, tags: ['Ch1 有效数字'],
          question: R`近似数 $0.000100200$ 有 ______ 位有效数字。`,
          answerDisplay: '$6$',
          accept: ['6', '6位'],
          solution: R`对于以小数形式给出的可靠近似数，有效数字从左边<strong>第一个非零数字</strong>起算，一直数到<strong>最末一位数字（包含末尾所有零）</strong>：<code>1, 0, 0, 2, 0, 0</code>，共 <strong>6</strong> 位有效数字（前导的 4 个 <code>0</code> 仅起定位作用，不计入）。`
        },
        {
          id: 'e3-f2', type: 'fill', label: '填空 2（6分）', score: 6, tags: ['Ch2 LDLᵀ分解'],
          question: R`对称矩阵 $A=\begin{pmatrix}1&2&1\\2&6&2\\1&2&4\end{pmatrix}$ 作 $A=LDL^T$ 分解，$L=\underline{\qquad},\; D=\underline{\qquad}$。`,
          answerDisplay: '$L=\\begin{pmatrix}1&0&0\\\\2&1&0\\\\1&0&1\\end{pmatrix},\\; D=\\mathrm{diag}(1,2,3)$',
          accept: ['diag(1,2,3)'],
          solution: R`<strong>修正 Cholesky（$LDL^T$）逐列计算步骤</strong>：<br/>
          设 $L=\begin{pmatrix}1&0&0\\l_{21}&1&0\\l_{31}&l_{32}&1\end{pmatrix},\; D=\mathrm{diag}(d_1,d_2,d_3)$：<br/>
          • 第 1 列：$d_1 = a_{11} = 1$；$l_{21} = \dfrac{a_{21}}{d_1} = \dfrac{2}{1} = 2$；$l_{31} = \dfrac{a_{31}}{d_1} = \dfrac{1}{1} = 1$；<br/>
          • 第 2 列：$d_2 = a_{22} - l_{21}^2 d_1 = 6 - 2^2\times 1 = 2$；$l_{32} = \dfrac{a_{32} - l_{31}d_1 l_{21}}{d_2} = \dfrac{2 - 1\times 1\times 2}{2} = 0$；<br/>
          • 第 3 列：$d_3 = a_{33} - l_{31}^2 d_1 - l_{32}^2 d_2 = 4 - 1^2\times 1 - 0^2\times 2 = 3$。<br/>
          故 $\mathbf{L=\begin{pmatrix}1&0&0\\2&1&0\\1&0&1\end{pmatrix},\; D=\mathrm{diag}(1,2,3)}$。<em>（验算：$LD=\begin{pmatrix}1&0&0\\2&2&0\\1&0&3\end{pmatrix}$，右乘 $L^T$ 精确还原 $A$！）</em>`
        },
        {
          id: 'e3-f3', type: 'fill', label: '填空 3（3分）', score: 3, tags: ['Ch2 向量范数'],
          question: R`$x=(-\sqrt{2},2,1,-2)^T$，则 $\|x\|_2=\underline{\quad}$。`,
          answerDisplay: '$\\sqrt{11}$',
          accept: ['sqrt(11)', '√11'],
          solution: R`按欧几里得 $2$-范数定义：$\|x\|_2 = \sqrt{(-\sqrt{2})^2 + 2^2 + 1^2 + (-2)^2} = \sqrt{2+4+1+4} = \mathbf{\sqrt{11}}$。`
        },
        {
          id: 'e3-f4', type: 'fill', label: '填空 4（3分）', score: 3, tags: ['Ch3 收敛充要条件'],
          question: R`求解线性方程组迭代解法收敛的充要条件是 ______。`,
          answerDisplay: '$\\rho(B) \\lt 1$',
          accept: ['rho(b)<1', 'ρ(b)<1'],
          solution: R`由定理 3.2.1：线性迭代格式 $x^{(k+1)}=Bx^{(k)}+g$ 对任意初值收敛的充要条件是迭代矩阵的谱半径 $\mathbf{\rho(B) \lt 1}$。`
        },
        {
          id: 'e3-f5', type: 'fill', label: '填空 5（6分）', score: 6, tags: ['Ch4 Lagrange基函数'],
          question: R`$x_i=i\;(i=0\dots n,\; n\ge 1)$，则 $\sum_{k=0}^n l_k(0)=\underline{\quad}$，$\sum_{k=0}^n k l_k(0)=\underline{\quad}$。`,
          answerDisplay: '$1,\\; 0$',
          accept: ['1,0'],
          solution: R`① 由 Lagrange 基函数单位分解性质 $\sum_{k=0}^n l_k(x)\equiv 1$（或 $l_0(0)=1$ 其余全为 $0$），代入 $x=0$ 得 $\mathbf{1}$；<br/>
          ② 由 1 次多项式精确插值恒等式 $\sum_{k=0}^n x_k l_k(x)=\sum_{k=0}^n k l_k(x)\equiv x$，代入 $x=0$ 得 $\mathbf{0}$。`
        },
        {
          id: 'e3-f6', type: 'fill', label: '填空 6（6分）', score: 6, tags: ['Ch5 最小二乘'],
          question: R`数据 $(-2,0),(-1,-1),(0,0),(1,3),(2,8)$ 拟合 $P(x)=\alpha+\beta x^2$ 的正规方程 ______，函数 $p(x)=\underline{\quad}$。`,
          answerDisplay: '$\\begin{pmatrix}5&10\\\\10&34\\end{pmatrix}\\begin{pmatrix}\\alpha\\\\\\beta\\end{pmatrix}=\\begin{pmatrix}10\\\\34\\end{pmatrix}$，$p(x)=x^2$',
          accept: ['x^2', 'p(x)=x^2'],
          solution: R`基函数 $\varphi_0=1,\; \varphi_1=x^2$，逐项求和（$m=5$）：<br/>
          • $\sum 1 = 5$；$\sum x_i^2 = 4+1+0+1+4 = 10$；$\sum x_i^4 = 16+1+0+1+16 = 34$；<br/>
          • $\sum y_i = 0+(-1)+0+3+8 = 10$；$\sum x_i^2 y_i = 4(0)+1(-1)+0+1(3)+4(8) = -1+3+32 = 34$。<br/>
          正规方程为 $\mathbf{\begin{pmatrix}5&10\\10&34\end{pmatrix}\begin{pmatrix}\alpha\\\beta\end{pmatrix}=\begin{pmatrix}10\\34\end{pmatrix}}$；右端恰与系数矩阵第 2 列相同，立得 $\alpha=0,\; \beta=1$，即 $\mathbf{p(x)=x^2}$！`
        },
        {
          id: 'e3-f7', type: 'fill', label: '填空 7（9分）', score: 9, tags: ['Ch6 Simpson', '数值微分'],
          question: R`$f(0)=2, f(0.5)=1, f(1)=4$，Simpson 公式算 $\int_0^1 f(x)dx\approx\underline{\quad}$，代数精度 ____；$f(h)=3, f(0)=1, f(-h)=-2, h=1/2$，三点数值微分得 $f''(0)=\underline{\quad}$。`,
          answerDisplay: '$5/3$，$3$，$-4$',
          accept: ['5/3,3,-4'],
          solution: R`① Simpson 求积公式：$S = \dfrac{b-a}{6}\left[f(0)+4f(0.5)+f(1)\right] = \dfrac{1-0}{6}(2+4\times 1+4) = \dfrac{10}{6} = \mathbf{\dfrac{5}{3}}$；<br/>
          ② Simpson 公式对 3 次及以下多项式精确成立，代数精度为 $\mathbf{3}$；<br/>
          ③ 三点中心二阶数值微分公式：$f''(0) \approx \dfrac{f(h)-2f(0)+f(-h)}{h^2} = \dfrac{3 - 2(1) + (-2)}{(1/2)^2} = \dfrac{-1}{1/4} = \mathbf{-4}$。`
        },
        {
          id: 'e3-f8', type: 'fill', label: '填空 8（6分）', score: 6, tags: ['Ch7 收敛阶陷阱'],
          question: R`迭代 $x_{k+1}=\frac{3}{4}x_k+\frac{2025}{4x_k^2}$ 收敛于 $x^*=\underline{\qquad}$，收敛阶为 ______。`,
          answerDisplay: '$\\sqrt[3]{2025}$，$1$（⚠️ 线性收敛，防背题陷阱！）',
          accept: ['2025^(1/3),1', 'cbrt(2025),1'],
          solution: R`① 解不动点：$x^* = \frac{3}{4}x^* + \frac{2025}{4(x^*)^2} \implies \frac{1}{4}x^* = \frac{2025}{4(x^*)^2} \implies (x^*)^3 = 2025 \implies x^* = \mathbf{\sqrt[3]{2025}}$。<br/>
          ② 求导判收敛阶：$\varphi(x)=\frac{3}{4}x + \frac{2025}{4}x^{-2} \implies \varphi'(x) = \frac{3}{4} - \frac{2025}{2x^3}$。<br/>
          代入 $(x^*)^3=2025$ 得：
          $$\varphi'(x^*) = \frac{3}{4} - \frac{1}{2} = \frac{1}{4} \neq 0 \quad \text{且}\quad |\varphi'(x^*)| = \frac{1}{4} \lt 1$$
          ⚠️ <strong>防背题陷阱</strong>：与 2024 卷（系数 $\frac{2}{3}, \frac{1}{3}$）不同，本题一阶导数在根处非零，故为 <strong>1 阶（线性）收敛</strong>！`
        },
        {
          id: 'e3-f9', type: 'fill', label: '填空 9（6分）', score: 6, tags: ['Ch7 牛顿法手算'],
          question: R`牛顿法求 $x^3+2x-5=0$，取 $x_0=2$，则 $x_1=\underline{\quad}$，$x_2=\underline{\quad}$。`,
          answerDisplay: '$3/2$，$47/35$',
          accept: ['3/2,47/35', '1.5,47/35'],
          solution: R`设 $f(x)=x^3+2x-5$，导数 $f'(x)=3x^2+2$，牛顿迭代 $x_{k+1}=x_k-\dfrac{f(x_k)}{f'(x_k)}$：<br/>
          • <strong>第一步（$x_0=2$）</strong>：$f(2)=8+4-5=7$，$f'(2)=12+2=14$，
          $$x_1 = 2 - \frac{7}{14} = 2 - \frac{1}{2} = \mathbf{\frac{3}{2}}$$
          • <strong>第二步（$x_1=3/2$）</strong>：$f\!\left(\frac{3}{2}\right)=\frac{27}{8}+3-5=\frac{27-16}{8}=\frac{11}{8}$，$f'\!\left(\frac{3}{2}\right)=3\cdot\frac{9}{4}+2=\frac{35}{4}$，
          $$x_2 = \frac{3}{2} - \frac{11/8}{35/4} = \frac{3}{2} - \frac{11}{70} = \frac{105-11}{70} = \frac{94}{70} = \mathbf{\frac{47}{35}}$$`
        },
        {
          id: 'e3-f10', type: 'fill', label: '填空 10（3分）', score: 3, tags: ['Ch8 反幂法'],
          question: R`$A=\begin{pmatrix}4&1\\1&3\end{pmatrix},\; z_0=(1,0)^T$，反幂法迭代一次后 $z_1=\underline{\qquad}$。`,
          answerDisplay: '$(1,\\; -1/3)^T$',
          accept: ['(1,-1/3)^t', '(1,-1/3)'],
          solution: R`反幂法每步求解线性方程组 $Ay_1 = z_0$（等价于 $y_1 = A^{-1}z_0$）：<br/>
          计算 $\det(A) = 4\times 3 - 1\times 1 = 11$，$A^{-1} = \dfrac{1}{11}\begin{pmatrix}3&-1\\-1&4\end{pmatrix}$，得：
          $$y_1 = A^{-1}\begin{pmatrix}1\\0\end{pmatrix} = \begin{pmatrix}3/11\\-1/11\end{pmatrix}$$
          按无穷范数（最大绝对值分量 $m_1 = \frac{3}{11}$）归一化得：
          $$z_1 = \frac{y_1}{3/11} = \mathbf{\left(1,\; -\frac{1}{3}\right)^T}$$`
        }
      ],
      shortQuestions: [
        {
          id: 'e3-s1', type: 'short', label: '大题二（7分 · Ch2 5×5 LU分解）', score: 7, tags: ['5×5 LU分解'],
          question: R`将 $A=\begin{pmatrix}1&2&3&4&5\\2&5&8&11&14\\1&2&4&6&8\\1&2&3&5&7\\1&3&6&10&15\end{pmatrix}$ 分解为 $LU$ 并解 $Ax=(15,40,21,18,35)^T$。`,
          hint: R`行和检验，解必为 $(1,1,1,1,1)^T$！`,
          solution: R`
            <p><strong>第一步：5×5 Doolittle $A=LU$ 逐行逐列分解</strong><br/>
            • <strong>$k=1$</strong>：$U$ 第 1 行 $(1,2,3,4,5)$；$L$ 第 1 列 $(1,2,1,1,1)^T$。<br/>
            • <strong>$k=2$</strong>：$u_{2j}=a_{2j}-2u_{1j} \implies (0,1,2,3,4)$；<br/>
            &nbsp;&nbsp;$l_{i2}=(a_{i2}-l_{i1}\cdot 2)/1 \implies l_{32}=2-2=0,\; l_{42}=2-2=0,\; l_{52}=3-2=1$。<br/>
            • <strong>$k=3$</strong>：$u_{3j}=a_{3j}-1\cdot u_{1j}-0\cdot u_{2j} \implies (0,0,1,2,3)$；<br/>
            &nbsp;&nbsp;$l_{i3}=(a_{i3}-l_{i1}\cdot 3-l_{i2}\cdot 2)/1 \implies l_{43}=3-3-0=0,\; l_{53}=6-3-2=1$。<br/>
            • <strong>$k=4$</strong>：$u_{4j}=a_{4j}-1\cdot u_{1j} \implies (0,0,0,1,2)$；<br/>
            &nbsp;&nbsp;$l_{54}=(10-4-3-2)/1=1$。<br/>
            • <strong>$k=5$</strong>：$u_{55}=15-(5+4+3+2)=1$。<br/>
            汇总完整 $L, U$ 矩阵：
            $$L=\begin{pmatrix}1&0&0&0&0\\2&1&0&0&0\\1&0&1&0&0\\1&0&0&1&0\\1&1&1&1&1\end{pmatrix},\qquad U=\begin{pmatrix}1&2&3&4&5\\0&1&2&3&4\\0&0&1&2&3\\0&0&0&1&2\\0&0&0&0&1\end{pmatrix}$$</p>
            <p><strong>第二步：前代求解 $Ly=b$</strong><br/>
            • $y_1 = 15$；<br/>
            • $y_2 = 40 - 2\times 15 = 10$；<br/>
            • $y_3 = 21 - 1\times 15 = 6$；<br/>
            • $y_4 = 18 - 1\times 15 = 3$；<br/>
            • $y_5 = 35 - 15 - 10 - 6 - 3 = 1$。<br/>
            即 $y = (15,\; 10,\; 6,\; 3,\; 1)^T$。</p>
            <p><strong>第三步：回代求解 $Ux=y$ 并验算</strong><br/>
            • $x_5 = 1$；<br/>
            • $x_4 = 3 - 2x_5 = 3 - 2 = 1$；<br/>
            • $x_3 = 6 - 2x_4 - 3x_5 = 6 - 2 - 3 = 1$；<br/>
            • $x_2 = 10 - 2x_3 - 3x_4 - 4x_5 = 10 - 2 - 3 - 4 = 1$；<br/>
            • $x_1 = 15 - 2x_2 - 3x_3 - 4x_4 - 5x_5 = 15 - 2 - 3 - 4 - 5 = 1$。<br/>
            故方程组的解为 $\mathbf{x = (1,\; 1,\; 1,\; 1,\; 1)^T}$。<em>（验算：$A$ 各行行和恰为 $15,40,21,18,35$，与 $b$ 完全吻合！）</em></p>`,
          rubric: ['正确分解出 5×5 矩阵 L 和 U（4分）', '前代正确求得 y=(15,10,6,3,1)^T（1.5分）', '回代正确求得解 x=(1,1,1,1,1)^T（1.5分）']
        },
        {
          id: 'e3-s2', type: 'short', label: '大题三（7分 · Ch3 含参矩阵三种迭代法收敛性）', score: 7, tags: ['含参收敛性'],
          question: R`给定 $A=\begin{bmatrix}1&-1&a\\-1&3&0\\a&0&7\end{bmatrix}$，讨论三种简单迭代法收敛的 $a$ 取值及 Jacobi 不收敛的范围。`,
          hint: R`顺序主子式 $\Delta_3=14-3a^2>0$，同时算出 $\rho(B_J)=\sqrt{\frac{1}{3}+\frac{a^2}{7}}$！`,
          solution: R`
            <p><strong>第一步：写出 Jacobi 与 Gauss-Seidel 分量迭代格式（设右端 $b=(b_1,b_2,b_3)^T$）</strong><br/>
            • <strong>Jacobi</strong>：$x_1^{(k+1)}=b_1+x_2^{(k)}-ax_3^{(k)},\quad x_2^{(k+1)}=\frac{1}{3}(b_2+x_1^{(k)}),\quad x_3^{(k+1)}=\frac{1}{7}(b_3-ax_1^{(k)})$；<br/>
            • <strong>Gauss-Seidel</strong>：$x_1^{(k+1)}=b_1+x_2^{(k)}-ax_3^{(k)},\quad x_2^{(k+1)}=\frac{1}{3}(b_2+x_1^{(k+1)}),\quad x_3^{(k+1)}=\frac{1}{7}(b_3-ax_1^{(k+1)})$；<br/>
            • <strong>SOR</strong>：在 GS 每分量右端引入松弛因子 $\omega$（$(1-\omega)x_i^{(k)}+\omega\tilde{x}_i^{(k+1)}$）。</p>
            <p><strong>第二步：由对称正定性确定三种迭代法均收敛的 $a$ 范围</strong><br/>
            系数矩阵 $A$ 为实对称矩阵，计算各阶顺序主子式：<br/>
            • $\Delta_1 = 1 > 0$；<br/>
            • $\Delta_2 = \begin{vmatrix}1&-1\\-1&3\end{vmatrix} = 3 - 1 = 2 > 0$；<br/>
            • $\Delta_3 = \det(A) = 1(21-0) - (-1)(-7-0) + a(0-3a) = 21 - 7 - 3a^2 = 14 - 3a^2$。<br/>
            同时考察 $2D-A = \begin{bmatrix}1&1&-a\\1&3&0\\-a&0&7\end{bmatrix}$，计算其各阶顺序主子式：<br/>
            • $\Delta'_1 = 1 > 0$；$\Delta'_2 = 3 - 1 = 2 > 0$；$\Delta'_3 = 1(21-0) - 1(7-0) + (-a)(0+3a) = 14 - 3a^2$。<br/>
            因此，当 $14-3a^2 > 0$ 即 $\mathbf{|a| \lt \sqrt{\dfrac{14}{3}} = \dfrac{\sqrt{42}}{3}}$ 时，$A$ 与 $2D-A$ <strong>同时对称正定</strong>！<br/>
            由定理 3.3.2（对称正定阵判定定理）：<br/>
            • 当 $\mathbf{|a| \lt \dfrac{\sqrt{42}}{3}}$ 时，<strong>Jacobi、Gauss-Seidel 及 SOR（$0 \lt \omega \lt 2$）三种迭代法均收敛</strong>！</p>
            <p><strong>第三步：直接算 $\rho(B_J)$ 确定 Jacobi 不收敛的精确范围</strong><br/>
            Jacobi 迭代矩阵为 $B_J = I - D^{-1}A = \begin{bmatrix}0&1&-a\\1/3&0&0\\-a/7&0&0\end{bmatrix}$，展开特征方程：
            $$\det(\lambda I - B_J) = \begin{vmatrix}\lambda & -1 & a\\-1/3 & \lambda & 0\\a/7 & 0 & \lambda\end{vmatrix} = \lambda^3 - \frac{1}{3}\lambda - \frac{a^2}{7}\lambda = \lambda\!\left(\lambda^2 - \frac{1}{3} - \frac{a^2}{7}\right) = 0$$
            解得特征值 $\lambda_1=0,\; \lambda_{2,3}=\pm\sqrt{\dfrac{1}{3}+\dfrac{a^2}{7}}$，故谱半径为：
            $$\rho(B_J) = \sqrt{\frac{1}{3} + \frac{a^2}{7}}$$
            由定理 3.2.1，Jacobi 不收敛的充要条件为 $\rho(B_J) \ge 1 \iff \dfrac{1}{3}+\dfrac{a^2}{7} \ge 1 \iff \dfrac{a^2}{7} \ge \dfrac{2}{3} \iff a^2 \ge \dfrac{14}{3}$，即：
            $$\mathbf{|a| \ge \frac{\sqrt{42}}{3}} \quad \text{时，Jacobi 迭代法不收敛！}$$</p>`,
          rubric: ['写出迭代格式，并计算 A 与 2D-A 的顺序主子式（3分）', '引用定理 3.3.2 得出 |a|<√42/3 时三种迭代法（SOR 需 0<ω<2）均收敛（1.5分）', '展开 det(λI-B_J) 求出谱半径并精确得出 Jacobi 不收敛范围为 |a|≥√42/3（2.5分）']
        },
        {
          id: 'e3-s3', type: 'short', label: '大题四（7分 · Ch4 2026 Hermite 插值）', score: 7, tags: ['Hermite插值'],
          question: R`在 $x=0$ 处 $y=2026, y'=1, y''=0$，在 $x=1$ 处 $y=2033, y'=19, y''=36$，求不超过 4 次插值多项式、截断误差及 $f''(0.5)$ 近似值。`,
          hint: R`6 个重节点 $0,0,0,1,1,1$，4 阶和 5 阶差商全为 0！`,
          solution: R`
            <p><strong>第一步：列出 6 节点重节点差商表</strong><br/>
            对应重节点 $0,0,0,1,1,1$，注意 2 阶重节点差商 $f[0,0,0]=\dfrac{y''(0)}{2!}=0$，$f[1,1,1]=\dfrac{y''(1)}{2!}=\dfrac{36}{2}=18$：</p>
            <table class="data-table">
              <thead><tr><th>$x_i$</th><th>$f(x_i)$</th><th>1 阶差商</th><th>2 阶差商</th><th>3 阶差商</th><th>4 阶差商</th><th>5 阶差商</th></tr></thead>
              <tbody>
                <tr><td>$0$</td><td><strong>$2026$</strong></td><td></td><td></td><td></td><td></td><td></td></tr>
                <tr><td>$0$</td><td>$2026$</td><td><strong>$y'(0)=1$</strong></td><td></td><td></td><td></td><td></td></tr>
                <tr><td>$0$</td><td>$2026$</td><td>$1$</td><td><strong>$\dfrac{y''(0)}{2!}=0$</strong></td><td></td><td></td><td></td></tr>
                <tr><td>$1$</td><td>$2033$</td><td>$7$</td><td>$6$</td><td><strong>$6$</strong></td><td></td><td></td></tr>
                <tr><td>$1$</td><td>$2033$</td><td>$y'(1)=19$</td><td>$12$</td><td>$6$</td><td><strong>$0$</strong></td><td></td></tr>
                <tr><td>$1$</td><td>$2033$</td><td>$19$</td><td>$\dfrac{y''(1)}{2!}=18$</td><td>$6$</td><td>$0$</td><td><strong>$0$</strong></td></tr>
              </tbody>
            </table>
            <p><strong>第二步：写出插值多项式与截断误差</strong><br/>
            沿主对角线 $2026,\; 1,\; 0,\; 6,\; 0,\; 0$ 写出 Newton-Hermite 多项式（4 阶与 5 阶差商恰为 0，自然降为 3 次，满足不超过 4 次要求！）：
            $$\mathbf{H(x) = 2026 + x + 6x^3}$$
            因为 $H(x)$ 满足全部 6 个插值条件，故截断误差仍按 6 重节点 Hermite 余项公式给出：
            $$\mathbf{R(x) = \frac{f^{(6)}(\xi)}{6!}x^3(x-1)^3 = \frac{f^{(6)}(\xi)}{720}x^3(x-1)^3},\qquad \xi\in(0,1)$$</p>
            <p><strong>第三步：求 $f''(0.5)$ 的近似值</strong><br/>
            对 $H(x)=2026+x+6x^3$ 连续求两次导数：$H'(x)=1+18x^2$，$H''(x)=36x$。<br/>
            代入 $x=0.5$ 得：
            $$f''(0.5) \approx H''(0.5) = 36\times 0.5 = \mathbf{18}$$</p>`,
          rubric: ['正确处理 f[1,1,1]=18 并列出完整 6 行重节点差商表（3.5分）', '正确写出 H(x)=2026+x+6x³（1分）', '正确写出截断误差含 ξ∈(0,1)（1.5分）并算出 f\'\'(0.5)≈18（1分）']
        },
        {
          id: 'e3-s4', type: 'short', label: '大题五（7分 · Ch7 发散判别与松弛加速）', score: 7, tags: ['松弛加速法'],
          question: R`方程 $3x^3-4x-4=0$ 在 $1.5$ 附近有根，讨论 $x_{k+1}=\frac{3}{4}x_k^3-1$ 收敛性并改善之。`,
          hint: R`$\varphi'(1.5)=81/16=5.0625>1$ 发散，取 $w=5.0625$（或 $5$）松弛改善！`,
          solution: R`
            <p><strong>第一步：定位根并判定原迭代格式发散</strong><br/>
            设 $f(x)=3x^3-4x-4$。计算 $f(1.4)=3(2.744)-5.6-4=-1.368 \lt 0$，$f(1.5)=3(3.375)-6-4=0.125 > 0$，且 $f'(x)=9x^2-4>0$ 在 $[1.4,1.5]$ 恒正，故在 $(1.4,1.5)$ 内有唯一实根 $x^*\approx 1.4918$。<br/>
            对原迭代函数 $\varphi(x)=\dfrac{3}{4}x^3-1$ 求导得 $\varphi'(x)=\dfrac{9}{4}x^2$。<br/>
            在 $x=1.5$ 及含根区间 $[1.4,1.5]$ 上计算导数：
            $$\varphi'(1.5) = \frac{9}{4}\times(1.5)^2 = \frac{81}{16} = 5.0625 > 1,\qquad \forall x\in[1.4,1.5],\; |\varphi'(x)| \ge \frac{9}{4}(1.4)^2 = 4.41 > 1$$
            因在根 $x^*$ 处 $|\varphi'(x^*)| > 1$，故<strong>原迭代格式发散</strong>！</p>
            <p><strong>第二步：用松弛加速法构造收敛格式</strong><br/>
            引入松弛参数 $w$，构造等价迭代格式 $\psi(x)=\dfrac{\varphi(x)-wx}{1-w}$ 使 $\psi'(1.5)=\dfrac{\varphi'(1.5)-w}{1-w}\approx 0$。<br/>
            取整数松弛因子 $w=5$（或取精确值 $w=5.0625$），代入化简：
            $$\psi(x) = \frac{\left(\dfrac{3}{4}x^3 - 1\right) - 5x}{1 - 5} = \mathbf{\frac{20x - 3x^3 + 4}{16}}$$
            即改进后的迭代格式为 $\mathbf{x_{k+1} = \dfrac{20x_k - 3x_k^3 + 4}{16}}$。</p>
            <p><strong>第三步：验证改进格式的收敛性</strong><br/>
            求导得 $\psi'(x)=\dfrac{20 - 9x^2}{16}$。在含根区间 $[1.4,\; 1.5]$ 上：<br/>
            • 端点导数值：$\psi'(1.4)=\dfrac{20-17.64}{16}=0.1475$，$\psi'(1.5)=\dfrac{20-20.25}{16}=-0.015625$；因 $\psi'(x)$ 单调递减，故恒有 $|\psi'(x)| \le 0.1475 \ll 1$（压缩条件成立）；<br/>
            • 端点函数值：$\psi(1.4)=\dfrac{28-8.232+4}{16}\approx 1.4855$，$\psi(1.5)=\dfrac{30-10.125+4}{16}\approx 1.4922$，均落入 $[1.4,1.5]$ 内（自映射成立）。<br/>
            由压缩映像定理（定理 7.1.1），改进格式在 $[1.4,1.5]$ 上<strong>极速收敛于 $x^*$</strong>！</p>`,
          rubric: ['算出 φ\'(1.5)=5.0625>1（及区间内 >1）证明原迭代发散（2.5分）', '正确取松弛因子 w=5（或 5.0625）构造改进格式 ψ(x)（2.5分）', '验证 |ψ\'(x)|<1 与自映射说明快速收敛（2分）']
        },
        {
          id: 'e3-s5', type: 'short', label: '大题六（7分 · Ch6 两点 Gauss-Legendre 应用）', score: 7, tags: ['Gauss-Legendre'],
          question: R`两点 Gauss-Legendre 节点 $\pm\frac{\sqrt{3}}{3}$ 权重 $1$：(1) 写具体形式；(2) 算 $\int_{-1}^1(x^2+2x+1)dx$；(3) 最高精度并验 $x^2$。`,
          hint: R`平方后根号全消掉，结果 $\frac{8}{3}$，精度 3！`,
          solution: R`
            <p><strong>(1) 两点 Gauss-Legendre 求积公式的具体形式（2分）</strong><br/>
            代入节点 $x_0=-\dfrac{\sqrt{3}}{3},\; x_1=\dfrac{\sqrt{3}}{3}$ 与求积系数 $A_0=A_1=1$：
            $$\int_{-1}^1 f(x)\,dx \approx \mathbf{f\!\left(-\frac{\sqrt{3}}{3}\right) + f\!\left(\frac{\sqrt{3}}{3}\right)}$$</p>
            <p><strong>(2) 用该公式计算 $\displaystyle\int_{-1}^1 (x^2+2x+1)\,dx$（2.5分）</strong><br/>
            令 $f(x)=x^2+2x+1$，分别计算两节点处函数值：<br/>
            • $f\!\left(-\dfrac{\sqrt{3}}{3}\right) = \left(-\dfrac{\sqrt{3}}{3}\right)^2 + 2\left(-\dfrac{\sqrt{3}}{3}\right) + 1 = \dfrac{1}{3} - \dfrac{2\sqrt{3}}{3} + 1 = \dfrac{4-2\sqrt{3}}{3}$；<br/>
            • $f\!\left(\dfrac{\sqrt{3}}{3}\right) = \left(\dfrac{\sqrt{3}}{3}\right)^2 + 2\left(\dfrac{\sqrt{3}}{3}\right) + 1 = \dfrac{1}{3} + \dfrac{2\sqrt{3}}{3} + 1 = \dfrac{4+2\sqrt{3}}{3}$。<br/>
            相加得：
            $$\int_{-1}^1 (x^2+2x+1)\,dx \approx \frac{4-2\sqrt{3}}{3} + \frac{4+2\sqrt{3}}{3} = \mathbf{\frac{8}{3}}$$
            <em>（因 $f(x)$ 为 2 次多项式，该值即为精确积分值！）</em></p>
            <p><strong>(3) 最高代数精度及验证 $f(x)=x^2$（2.5分）</strong><br/>
            • <strong>最高代数精度</strong>：$(n+1)=2$ 个节点的 Gauss 型求积公式最高代数精度为 $2n+1 = 2\times 2 - 1 = \mathbf{3}$ 阶（对 $1,x,x^2,x^3$ 均精确，对 $x^4$ 不精确）。<br/>
            • <strong>验证 $f(x)=x^2$</strong>：<br/>
            &nbsp;&nbsp;左端精确积分：$\displaystyle\int_{-1}^1 x^2\,dx = \left[\frac{x^3}{3}\right]_{-1}^1 = \frac{1}{3} - \left(-\frac{1}{3}\right) = \frac{2}{3}$；<br/>
            &nbsp;&nbsp;右端求积公式：$\left(-\dfrac{\sqrt{3}}{3}\right)^2 + \left(\dfrac{\sqrt{3}}{3}\right)^2 = \dfrac{1}{3} + \dfrac{1}{3} = \dfrac{2}{3}$。<br/>
            左端 $=$ 右端 $= \dfrac{2}{3}$，验证对 $f(x)=x^2$ <strong>严格精确成立</strong>！</p>`,
          rubric: ['(1) 正确写出两点 Gauss-Legendre 具体形式（2分）', '(2) 详细代入两节点计算并得出 8/3（2.5分）', '(3) 指出最高代数精度为 3（1分）并分别算左右两端验证 x² 均等于 2/3（1.5分）']
        },
        {
          id: 'e3-s6', type: 'short', label: '大题七（7分 · Ch9 待定系数构造 2 阶 AB）', score: 7, tags: ['ODE待定系数法'],
          question: R`用待定系数法确定 $y_{i+1}=ay_i+h(bf_i+cf_{i-1})$ 最高阶系数并给局部截断误差。`,
          hint: R`代入 $1, x, x^2$ 秒解 $a=1, b=\frac{3}{2}, c=-\frac{1}{2}$，误差 $\frac{5}{12}h^3y'''(\xi)$！`,
          solution: R`
            <p><strong>第一步：用多项式代入法（等价于 Taylor 展开法）确定系数 $a, b, c$</strong><br/>
            记局部截断误差算子 $L[y(t); h] = y(t_{i+1}) - a\,y(t_i) - h\left[b\,y'(t_i) + c\,y'(t_{i-1})\right]$，其中 $t_{i+1}=t_i+h,\; t_{i-1}=t_i-h$。共有 3 个待定系数，依次令 $y(t) = 1,\; (t-t_i),\; (t-t_i)^2$ 使 $L[y(t);h]=0$：<br/>
            • <strong>代入 $y(t)=1\;(y'=0)$</strong>：$1 - a\cdot 1 - 0 = 0 \implies \mathbf{a = 1}$；<br/>
            • <strong>代入 $y(t)=t-t_i\;(y'=1)$</strong>：$h - 1\cdot 0 - h(b\cdot 1 + c\cdot 1) = 0 \implies b + c = 1$ &nbsp;&nbsp;(1)<br/>
            • <strong>代入 $y(t)=(t-t_i)^2\;(y'=2(t-t_i))$</strong>：$h^2 - 1\cdot 0 - h\left[b\cdot 0 + c\cdot 2(-h)\right] = 0 \implies h^2 + 2ch^2 = 0 \implies \mathbf{c = -\dfrac{1}{2}}$。<br/>
            将 $c=-\frac{1}{2}$ 代入 (1) 得 $\mathbf{b = 1 - \left(-\dfrac{1}{2}\right) = \dfrac{3}{2}}$。<br/>
            由此得到著名的 <strong>2 阶显式 Adams-Bashforth 公式</strong>：
            $$\mathbf{y_{i+1} = y_i + \frac{h}{2}(3f_i - f_{i-1})}$$</p>
            <p><strong>第二步：检验最高阶数并推导局部截断误差</strong><br/>
            检验 $y(t)=(t-t_i)^3\;(y'=3(t-t_i)^2,\; y'''\equiv 6)$：
            $$L\!\left[(t-t_i)^3;\; h\right] = h^3 - 0 - h\left[\frac{3}{2}(0) - \frac{1}{2}\cdot 3(-h)^2\right] = h^3 + \frac{3}{2}h^3 = \frac{5}{2}h^3 \neq 0$$
            故该格式最高阶数为 <strong>2 阶</strong>（$p=2$），局部截断误差主项形如 $R_i = C_3 h^3 y'''(\xi)$。代入 $y(t)=(t-t_i)^3$ 得 $6C_3 h^3 = \dfrac{5}{2}h^3 \implies C_3 = \dfrac{5}{12}$。<br/>
            <em>（用 Taylor 展开在 $t_i$ 处复核：$y(t_i+h)-y(t_i)=hy'+\frac{h^2}{2}y''+\frac{h^3}{6}y'''+O(h^4)$，$h[\frac{3}{2}y'-\frac{1}{2}(y'-hy''+\frac{h^2}{2}y'''+O(h^3))]=hy'+\frac{h^2}{2}y''-\frac{h^3}{4}y'''+O(h^4)$，两式相减恰得 $(\frac{1}{6}+\frac{1}{4})h^3y'''=\frac{5}{12}h^3y'''$！）</em><br/>
            故局部截断误差为：
            $$\mathbf{R_i = \frac{5}{12}h^3 y'''(\xi)},\qquad \xi\in(t_{i-1},\; t_{i+1})$$</p>`,
          rubric: ['正确代入 1, t-ti, (t-ti)²（或 Taylor 展开）列出三阶条件方程组（2.5分）', '正确解出 a=1, b=3/2, c=-1/2 并写出 2 阶 AB 公式（2.5分）', '检验 (t-ti)³ 确定阶数 p=2 并正确推导局部截断误差 (5/12)h³y\'\'\'(ξ) 含 ξ 范围（2分）']
        }
      ]
    }
  );
})();

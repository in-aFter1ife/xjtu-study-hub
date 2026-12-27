/* ============================================================
   全真模拟考卷库（2 套 · 严格对标 2022–2026 西交大考纲与题型结构）
   满分 100 分（17 空 × 3 分 = 51 分 + 7 道大题 × 7 分 = 49 分）· 120 分钟闭卷无计算器
   全卷数值经 Python 有理数精确验算，手算过程整洁且与 24 套历年真题零重复
   ============================================================ */
(function () {
  const R = String.raw;
  window.JSFF_COURSE = window.JSFF_COURSE || {};
  window.JSFF_COURSE.exams = window.JSFF_COURSE.exams || [];

  window.JSFF_COURSE.exams.push(
    // ==================== 全真模拟卷一（经典高频母题全覆盖版） ====================
    {
      id: 'exam-mock-1',
      year: 2026,
      sortKey: 2026.91,
      yearBadge: '🎯 全真模拟卷一',
      era: 'mock',
      isMock: true,
      title: '全真模拟卷一（经典高频母题全覆盖版 · 100分）',
      subtitle: '严格对标 2022–2026 真题结构 · 闭卷无计算器 120 分钟 · 填空 51 分 + 7 道核心大题 49 分',
      examDate: '考前全真模拟 01',
      hasOfficialAns: false,
      hasLegacyTopic: false,
      part1Title: '一、填空题（共 8 组 17 空，每空 3 分，共 51 分）',
      part2Title: '二、简答与计算大题（共 7 题，每题 7 分，共 49 分 · 含满分步骤与采分点）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'em1-f1', type: 'fill', label: '填空 1（6分 · Ch1 有效数字与浮点数系）', score: 6, tags: ['Ch1 有效数字', '浮点数系'],
          question: R`(1) 已知精确值 $x=\pi=3.1415926\dots$，取近似值 $\tilde{x}=3.1416$，则 $\tilde{x}$ 有 ______ 位有效数字；<br/>
          (2) 规格化浮点数系 $F(2,5,-3,4)$ 中共有 ______ 个<strong>非零</strong>浮点数。`,
          answerDisplay: R`(1) $5$；(2) $256$`,
          accept: ['5,256'],
          solution: R`<strong>逐空解析</strong>：<br/>
          <strong>(1) $5$ 位有效数字</strong>：将 $\tilde{x}=3.1416$ 写作 $0.31416\times 10^1$（即 $l=1$）。计算绝对误差：
          $$|x-\tilde{x}| = |3.1415926\dots - 3.1416| \approx 0.0000074 = 0.74\times 10^{-5} \le \frac{1}{2}\times 10^{1-5} = 0.5\times 10^{-4}$$
          但 $0.74\times 10^{-5} > \frac{1}{2}\times 10^{1-6} = 0.5\times 10^{-5}$，故有效数字位数 $t=\mathbf{5}$。<br/>
          <strong>(2) $256$ 个</strong>：由非零规格化浮点数计数公式（不含 $0$，不加 $1$）：
          $$N_{\text{非零}} = 2(\beta-1)\beta^{t-1}(U-L+1) = 2\times(2-1)\times 2^{5-1}\times[4-(-3)+1] = 2\times 1\times 16\times 8 = \mathbf{256}$$
          <em>（补充：若问总个数才加 $1$ 为 $257$；最小正数为 $\beta^{L-1}=2^{-4}=\frac{1}{16}$。）</em>`
        },
        {
          id: 'em1-f2', type: 'fill', label: '填空 2（9分 · Ch2 矩阵范数与条件数）', score: 9, tags: ['Ch2 范数', '条件数'],
          question: R`设对称矩阵 $A=\begin{pmatrix}5 & 3\\ 3 & 5\end{pmatrix}$，则 $\|A\|_1=\underline{\quad}$，$\|A\|_\infty=\underline{\quad}$，$\mathrm{cond}_2(A)=\underline{\quad}$。`,
          answerDisplay: R`$8$，$8$，$4$`,
          accept: ['8,8,4'],
          solution: R`<strong>逐空解析</strong>：<br/>
          ① 列和最大范数（1 竖）：$\|A\|_1 = \max\{|5|+|3|,\; |3|+|5|\} = \mathbf{8}$；<br/>
          ② 行和最大范数（$\infty$ 横）：$\|A\|_\infty = \max\{|5|+|3|,\; |3|+|5|\} = \mathbf{8}$；<br/>
          ③ $2$-条件数：由对称阵特征方程 $(5-\lambda)^2 - 9 = 0$，得特征值 $\lambda_1=8,\; \lambda_2=2$（均大于 $0$，故 $A$ 对称正定）。对对称正定阵，$\|A\|_2=\lambda_{\max}(A)=8$，$\|A^{-1}\|_2=\dfrac{1}{\lambda_{\min}(A)}=\dfrac{1}{2}$，因此：
          $$\mathrm{cond}_2(A) = \frac{\lambda_{\max}(A)}{\lambda_{\min}(A)} = \frac{8}{2} = \mathbf{4}$$`
        },
        {
          id: 'em1-f3', type: 'fill', label: '填空 3（6分 · Ch3 迭代收敛充要条件与 SOR 范围）', score: 6, tags: ['Ch3 收敛定理', 'SOR'],
          question: R`(1) 解线性方程组的一般迭代法 $x^{(k+1)}=Bx^{(k)}+g$ 对任意初值 $x^{(0)}$ 收敛的充要条件为 ______；<br/>
          (2) 当系数矩阵 $A$ 对称正定时，超松弛迭代法（SOR）收敛的充要条件为松弛因子 $\omega$ 满足 ______。`,
          answerDisplay: R`(1) $\rho(B) \lt 1$；(2) $0 \lt \omega \lt 2$`,
          accept: ['rho(B)<1,0<w<2'],
          solution: R`<strong>逐空解析</strong>：<br/>
          <strong>(1) $\mathbf{\rho(B) \lt 1}$</strong>：由定理 3.3.2，迭代格式 $x^{(k+1)}=Bx^{(k)}+g$ 对任意初始向量收敛 $\iff \lim_{k\to\infty}B^k=O \iff \rho(B) \lt 1$。<br/>
          <strong>(2) $\mathbf{0 \lt \omega \lt 2}$</strong>：由推论 3.3.3（Ostrowski-Reich 定理），当 $A$ 对称正定时，SOR 迭代收敛 $\iff 0 \lt \omega \lt 2$（特取 $\omega=1$ 即得 Gauss-Seidel 必收敛）。`
        },
        {
          id: 'em1-f4', type: 'fill', label: '填空 4（6分 · Ch4 高阶差商秒杀）', score: 6, tags: ['Ch4 差商'],
          question: R`设 $f(x)=2027x^4-6x^3+2026x+9$，则 4 阶差商 $f[1,2,3,4,5]=\underline{\qquad}$，5 阶差商 $f[0,1,2,3,4,5]=\underline{\quad}$。`,
          answerDisplay: R`$2027$，$0$`,
          accept: ['2027,0'],
          solution: R`<strong>逐空解析</strong>：<br/>
          由差商与高阶导数关系 $f[x_0,x_1,\dots,x_k]=\dfrac{f^{(k)}(\xi)}{k!}$：$f(x)$ 是 4 次多项式，首项系数 $a_4=2027$。<br/>
          ① 4 阶差商：$f[1,2,3,4,5] = \dfrac{f^{(4)}(\xi)}{4!} = \dfrac{2027\cdot 4!}{4!} = \mathbf{2027}$；<br/>
          ② 5 阶差商：因 $f^{(5)}(x)\equiv 0$，故 $f[0,1,2,3,4,5] = \mathbf{0}$。`
        },
        {
          id: 'em1-f5', type: 'fill', label: '填空 5（6分 · Ch4 自然三次样条待定系数）', score: 6, tags: ['Ch4 三次样条'],
          question: R`已知 $S(x)=\begin{cases}x^3+3x+1, & x\in[0,1],\\ 5+6(x-1)+a(x-1)^2+b(x-1)^3, & x\in[1,2]\end{cases}$ 是 $[0,2]$ 上满足右端自然边界条件 $S''(2)=0$ 的三次样条函数，则 $a=\underline{\quad}$，$b=\underline{\quad}$。`,
          answerDisplay: R`$3$，$-1$`,
          accept: ['3,-1'],
          solution: R`<strong>逐空解析</strong>：<br/>
          记左段 $S_1(x)=x^3+3x+1$，右段 $S_2(x)=5+6(x-1)+a(x-1)^2+b(x-1)^3$。<br/>
          • 检验内节点 $x=1$ 处连续性：$S_1(1)=5=S_2(1)$，$S_1'(x)=3x^2+3 \implies S_1'(1)=6=S_2'(1)$。<br/>
          • 由二阶导数连续 $S_1''(1)=S_2''(1)$：$S_1''(x)=6x \implies S_1''(1)=6$；$S_2''(x)=2a+6b(x-1) \implies S_2''(1)=2a$。故 $2a=6 \implies \mathbf{a=3}$。<br/>
          • 由右端自然边界条件 $S_2''(2)=0$：$2a + 6b(2-1) = 6 + 6b = 0 \implies \mathbf{b=-1}$。`
        },
        {
          id: 'em1-f6', type: 'fill', label: '填空 6（6分 · Ch5 正交多项式递推与正交性）', score: 6, tags: ['Ch5 正交多项式'],
          question: R`在区间 $[-1,1]$ 上带权 $\rho(x)=1$ 的首一 Legendre 正交多项式族 $\{\varphi_k(x)\}$ 中（$\varphi_0(x)=1,\; \varphi_1(x)=x$），则 $\varphi_2(x)=\underline{\qquad}$，且 $\displaystyle\int_{-1}^1 x^2\varphi_4(x)\,dx=\underline{\quad}$。`,
          answerDisplay: R`$x^2-\frac{1}{3}$，$0$`,
          accept: ['x^2-1/3,0'],
          solution: R`<strong>逐空解析</strong>：<br/>
          ① 设首一二次多项式 $\varphi_2(x)=x^2+c_1x+c_0$。由奇偶性 $(\varphi_2,\varphi_1)=0 \implies c_1=0$；再由 $(\varphi_2,\varphi_0)=\int_{-1}^1(x^2+c_0)dx=\frac{2}{3}+2c_0=0 \implies c_0=-\frac{1}{3}$，故 $\varphi_2(x)=\mathbf{x^2-\dfrac{1}{3}}$。<br/>
          ② 由正交多项式基本性质，$\varphi_4(x)$ 与一切次数严格低于 $4$ 的多项式正交。因 $\deg(x^2)=2 \lt 4$，直接得 $\displaystyle\int_{-1}^1 x^2\varphi_4(x)\,dx=\mathbf{0}$。`
        },
        {
          id: 'em1-f7', type: 'fill', label: '填空 7（6分 · Ch6 Simpson 代数精度与中心差商误差）', score: 6, tags: ['Ch6 Simpson', '数值微分'],
          question: R`(1) 辛普森（Simpson）求积公式的代数精度为 ______ 阶；<br/>
          (2) 数值微分三点中心差商公式 $f'(x_0)\approx\dfrac{f(x_0+h)-f(x_0-h)}{2h}$ 的截断误差为 $R(x_0)=\underline{\qquad}$（用 $\xi\in(x_0-h,x_0+h)$ 表示）。`,
          answerDisplay: R`(1) $3$；(2) $-\frac{h^2}{6}f'''(\xi)$`,
          accept: ['3,-h^2/6 f\'\'\'(xi)'],
          solution: R`<strong>逐空解析</strong>：<br/>
          <strong>(1) $3$ 阶</strong>：Simpson 公式为 $n=2$ 的偶数阶 Newton-Cotes 公式，代数精度自动提升 1 阶，为 $n+1=\mathbf{3}$ 阶。<br/>
          <strong>(2) $\mathbf{-\dfrac{h^2}{6}f'''(\xi)}$</strong>：由 Taylor 展开：
          $$f(x_0+h)=f(x_0)+hf'(x_0)+\frac{h^2}{2}f''(x_0)+\frac{h^3}{6}f'''(\xi_1)$$
          $$f(x_0-h)=f(x_0)-hf'(x_0)+\frac{h^2}{2}f''(x_0)-\frac{h^3}{6}f'''(\xi_2)$$
          两式相减除以 $2h$，并由连续函数介值定理合并得：
          $$f'(x_0) - \frac{f(x_0+h)-f(x_0-h)}{2h} = \mathbf{-\frac{h^2}{6}f'''(\xi)},\qquad \xi\in(x_0-h,x_0+h)$$`
        },
        {
          id: 'em1-f8', type: 'fill', label: '填空 8（6分 · Ch8 乘幂法带符号规范化）', score: 6, tags: ['Ch8 乘幂法'],
          question: R`用规范化乘幂法求矩阵 $A=\begin{pmatrix}2 & 1\\ -5 & -7\end{pmatrix}$ 按模最大特征值，取初值 $z_0=(1,1)^T$，则第 1 步迭代所得 $m_1=\underline{\quad}$，规范化向量 $z_1=\underline{\qquad}$。`,
          answerDisplay: R`$-12$，$\left(-\frac{1}{4},\; 1\right)^T$`,
          accept: ['-12,(-1/4,1)^T'],
          solution: R`<strong>逐空解析</strong>：<br/>
          计算 $y_1 = A z_0 = \begin{pmatrix}2 & 1\\ -5 & -7\end{pmatrix}\begin{pmatrix}1\\ 1\end{pmatrix} = \begin{pmatrix}3\\ -12\end{pmatrix}$。<br/>
          ⚠️ <strong>闭卷高频陷阱</strong>：$m_1=\max(y_1)$ 指<strong>按绝对值最大的分量且必须保留原正负号</strong>！因 $|-12| > |3|$，故取 $\mathbf{m_1 = -12}$。<br/>
          再规范化得：
          $$z_1 = \frac{y_1}{m_1} = \frac{1}{-12}\begin{pmatrix}3\\ -12\end{pmatrix} = \mathbf{\left(-\frac{1}{4},\; 1\right)^T}$$`
        }
      ],
      shortQuestions: [
        {
          id: 'em1-s1', type: 'short', label: '大题 1（7分 · Ch2 4×4 Doolittle LU 分解与求解）', score: 7, tags: ['LU分解', '4×4手算'],
          question: R`用 Doolittle 分解（$A=LU$，$L$ 为单位下三角矩阵，$U$ 为上三角矩阵）求解线性方程组 $Ax=b$：
          $$\begin{pmatrix}2 & -1 & 1 & 3\\ 4 & 1 & 0 & 7\\ -2 & 7 & -3 & -2\\ 2 & -4 & 7 & 4\end{pmatrix}\begin{pmatrix}x_1\\ x_2\\ x_3\\ x_4\end{pmatrix}=\begin{pmatrix}5\\ 12\\ 0\\ 9\end{pmatrix}$$`,
          hint: R`先心算 $A$ 各行元素之和：$2-1+1+3=5,\; 4+1+0+7=12,\; -2+7-3-2=0,\; 2-4+7+4=9$，恰好等于 $b$，可提前预判解必为 $x=(1,1,1,1)^T$ 用于验算！`,
          solution: R`
            <p><strong>第一步：按“逐行求 $U$、逐列求 $L$”完成 $A=LU$ 分解</strong></p>
            <ul>
              <li><strong>第 1 行 $U$ 与第 1 列 $L$</strong>：$u_{11}=2,\; u_{12}=-1,\; u_{13}=1,\; u_{14}=3$；<br/>
                $l_{21}=\dfrac{4}{2}=2,\; l_{31}=\dfrac{-2}{2}=-1,\; l_{41}=\dfrac{2}{2}=1$。</li>
              <li><strong>第 2 行 $U$ 与第 2 列 $L$</strong>：<br/>
                $u_{22}=1-2(-1)=3,\; u_{23}=0-2(1)=-2,\; u_{24}=7-2(3)=1$；<br/>
                $l_{32}=\dfrac{7-(-1)(-1)}{3}=\dfrac{6}{3}=2,\; l_{42}=\dfrac{-4-1(-1)}{3}=\dfrac{-3}{3}=-1$。</li>
              <li><strong>第 3 行 $U$ 与第 3 列 $L$</strong>：<br/>
                $u_{33}=-3-[(-1)(1)+2(-2)]=-3-(-5)=2$；<br/>
                $u_{34}=-2-[(-1)(3)+2(1)]=-2-(-1)=-1$；<br/>
                $l_{43}=\dfrac{7-[1(1)+(-1)(-2)]}{2}=\dfrac{7-3}{2}=2$。</li>
              <li><strong>第 4 行 $U$</strong>：<br/>
                $u_{44}=4-[1(3)+(-1)(1)+2(-1)]=4-(3-1-2)=4$。</li>
            </ul>
            <p>得到完整的 $L, U$ 分解矩阵：
            $$L=\begin{pmatrix}1 & 0 & 0 & 0\\ 2 & 1 & 0 & 0\\ -1 & 2 & 1 & 0\\ 1 & -1 & 2 & 1\end{pmatrix},\qquad U=\begin{pmatrix}2 & -1 & 1 & 3\\ 0 & 3 & -2 & 1\\ 0 & 0 & 2 & -1\\ 0 & 0 & 0 & 4\end{pmatrix}$$</p>
            <p><strong>第二步：前代求解 $Ly=b$</strong><br/>
            • $y_1 = 5$<br/>
            • $y_2 = 12 - 2y_1 = 12 - 10 = 2$<br/>
            • $y_3 = 0 - (-1)y_1 - 2y_2 = 5 - 4 = 1$<br/>
            • $y_4 = 9 - 1\cdot y_1 - (-1)y_2 - 2y_3 = 9 - 5 + 2 - 2 = 4$<br/>
            即 $y=(5,\; 2,\; 1,\; 4)^T$。</p>
            <p><strong>第三步：回代求解 $Ux=y$</strong><br/>
            • $x_4 = \dfrac{4}{4} = 1$<br/>
            • $x_3 = \dfrac{1 - (-1)x_4}{2} = \dfrac{2}{2} = 1$<br/>
            • $x_2 = \dfrac{2 - (-2)x_3 - 1\cdot x_4}{3} = \dfrac{2+2-1}{3} = 1$<br/>
            • $x_1 = \dfrac{5 - (-1)x_2 - 1\cdot x_3 - 3x_4}{2} = \dfrac{5+1-1-3}{2} = 1$<br/>
            故方程组唯一解为 $\mathbf{x=(1,\; 1,\; 1,\; 1)^T}$。</p>`,
          rubric: ['正确写出 L 与 U 第 1–2 行列（2分）', '正确完成 L 与 U 全部元素分解（2分）', '前代正确求得 y=(5,2,1,4)^T（1.5分）', '回代正确求得 x=(1,1,1,1)^T（1.5分）']
        },
        {
          id: 'em1-s2', type: 'short', label: '大题 2（7分 · Ch3 含参三阶矩阵三种迭代法收敛性）', score: 7, tags: ['含参收敛性', 'Jacobi', 'GS', 'SOR'],
          question: R`设线性方程组 $Ax=b$ 的系数矩阵为 $A=\begin{pmatrix}2 & a & 0\\ a & 2 & a\\ 0 & a & 2\end{pmatrix}$（$a\in\mathbb{R}$）。<br/>
          (1) 求使 Jacobi 迭代法收敛的实数 $a$ 的取值范围；<br/>
          (2) 求使 Gauss-Seidel 迭代法收敛的实数 $a$ 的取值范围；<br/>
          (3) 当 $A$ 对称正定时，讨论 SOR 迭代法收敛的参数 $(a,\omega)$ 范围。`,
          hint: R`直接算 $B_J$ 与 $B_{GS}$ 的特征值（三对角阵满足 $\rho(B_{GS})=\rho(B_J)^2$），再用顺序主子式判对称正定与推论 3.3.3！`,
          solution: R`
            <p><strong>(1) Jacobi 迭代法收敛范围</strong><br/>
            将 $A$ 分裂为 $A=D-E-F$，其中 $D=2I$，$E+F=\begin{pmatrix}0 & -a & 0\\ -a & 0 & -a\\ 0 & -a & 0\end{pmatrix}$，故 Jacobi 迭代矩阵为：
            $$B_J = D^{-1}(E+F) = \begin{pmatrix}0 & -\frac{a}{2} & 0\\ -\frac{a}{2} & 0 & -\frac{a}{2}\\ 0 & -\frac{a}{2} & 0\end{pmatrix}$$
            计算特征多项式：
            $$\det(\lambda I - B_J) = \begin{vmatrix}\lambda & \frac{a}{2} & 0\\ \frac{a}{2} & \lambda & \frac{a}{2}\\ 0 & \frac{a}{2} & \lambda\end{vmatrix} = \lambda\left(\lambda^2 - \frac{a^2}{4}\right) - \frac{a}{2}\left(\frac{a}{2}\lambda\right) = \lambda\left(\lambda^2 - \frac{a^2}{2}\right) = 0$$
            得特征值 $\lambda_1=0,\; \lambda_{2,3}=\pm\dfrac{\sqrt{2}}{2}a$，故谱半径 $\rho(B_J)=\dfrac{|a|}{\sqrt{2}}$。<br/>
            由定理 3.3.2，Jacobi 收敛 $\iff \rho(B_J) \lt 1 \iff \dfrac{|a|}{\sqrt{2}} \lt 1 \iff \mathbf{-\sqrt{2} \lt a \lt \sqrt{2}}$。</p>
            <p><strong>(2) Gauss-Seidel 迭代法收敛范围</strong><br/>
            由 $\det[\lambda(D-E)-F]=0$ 直接求 $B_{GS}$ 特征值：
            $$\begin{vmatrix}2\lambda & a & 0\\ a\lambda & 2\lambda & a\\ 0 & a\lambda & 2\lambda\end{vmatrix} = 2\lambda(4\lambda^2 - a^2\lambda) - a(2a\lambda^2) = 4\lambda^2(2\lambda - a^2) = 0$$
            解得特征值 $\lambda_1=\lambda_2=0,\; \lambda_3=\dfrac{a^2}{2}$，故谱半径 $\rho(B_{GS})=\dfrac{a^2}{2}$。<br/>
            由定理 3.3.2，Gauss-Seidel 收敛 $\iff \rho(B_{GS})=\dfrac{a^2}{2} \lt 1 \iff \mathbf{-\sqrt{2} \lt a \lt \sqrt{2}}$。<br/>
            <em>（也可验证：当 $|a| \lt \sqrt{2}$ 时 $\rho(B_{GS})=\rho(B_J)^2 \lt \rho(B_J)$，GS 收敛更快！）</em></p>
            <p><strong>(3) $A$ 对称正定条件及 SOR 收敛范围</strong><br/>
            $A$ 为实对称矩阵，计算各阶顺序主子式：<br/>
            • $D_1 = 2 > 0$；<br/>
            • $D_2 = 4 - a^2 > 0 \iff |a| \lt 2$；<br/>
            • $D_3 = \det(A) = 2(4-a^2) - a(2a) = 8 - 4a^2 > 0 \iff |a| \lt \sqrt{2}$。<br/>
            故 $A$ 对称正定 $\iff \mathbf{-\sqrt{2} \lt a \lt \sqrt{2}}$。<br/>
            在此条件下，由推论 3.3.3（Ostrowski-Reich 定理），SOR 迭代法收敛的充要条件为 $\mathbf{0 \lt \omega \lt 2}$。</p>`,
          rubric: ['正确写出 B_J 并算得 ρ(B_J)=|a|/√2，得 |a|<√2（2.5分）', '正确算得 B_GS 特征值与 ρ(B_GS)=a²/2，得 |a|<√2（2.5分）', '用顺序主子式证 A 对称正定 ⇔ |a|<√2 并由推论 3.3.3 得 0<ω<2（2分）']
        },
        {
          id: 'em1-s3', type: 'short', label: '大题 3（7分 · Ch4 3次重节点 Hermite 插值与余项）', score: 7, tags: ['Hermite插值', '重节点差商表'],
          question: R`已知函数 $f(x)\in C^4[0,2]$ 满足 $f(0)=2,\; f(1)=3,\; f'(1)=4,\; f(2)=12$。试用重节点差商表构造不超过 3 次的 Hermite 插值多项式 $H_3(x)$，并写出截断误差余项 $R_3(x)$。`,
          hint: R`重节点序列 $0, 1, 1, 2$，1 阶重节点差商 $f[1,1]=f'(1)=4$，对角线全是整洁整数！`,
          solution: R`
            <p><strong>第一步：构造重节点差商表</strong><br/>
            排列重节点 $x_0=0,\; x_1=1,\; x_2=1,\; x_3=2$，并利用 $f[1,1]=f'(1)=4$ 逐列计算：</p>
            <table class="data-table">
              <thead><tr><th>$x_i$</th><th>$f(x_i)$</th><th>1 阶差商</th><th>2 阶差商</th><th>3 阶差商</th></tr></thead>
              <tbody>
                <tr><td>$0$</td><td><strong>$2$</strong></td><td></td><td></td><td></td></tr>
                <tr><td>$1$</td><td>$3$</td><td><strong>$\dfrac{3-2}{1-0}=1$</strong></td><td></td><td></td></tr>
                <tr><td>$1$</td><td>$3$</td><td>$f'(1)=4$</td><td><strong>$\dfrac{4-1}{1-0}=3$</strong></td><td></td></tr>
                <tr><td>$2$</td><td>$12$</td><td>$\dfrac{12-3}{2-1}=9$</td><td>$\dfrac{9-4}{2-1}=5$</td><td><strong>$\dfrac{5-3}{2-0}=1$</strong></td></tr>
              </tbody>
            </table>
            <p><strong>第二步：写出 $H_3(x)$ 并化简展开</strong><br/>
            取主对角线差商 $2,\; 1,\; 3,\; 1$：
            $$\begin{aligned}
            H_3(x) &= 2 + 1\cdot(x-0) + 3\cdot x(x-1) + 1\cdot x(x-1)^2 \\
            &= 2 + x + (3x^2-3x) + (x^3-2x^2+x) \\
            &= \mathbf{x^3 + x^2 - x + 2}
            \end{aligned}$$
            <strong>验算</strong>：$H_3(0)=2$；$H_3(1)=1+1-1+2=3$；$H'_3(x)=3x^2+2x-1 \implies H'_3(1)=4$；$H_3(2)=8+4-2+2=12$，四条件全部精确满足！</p>
            <p><strong>第三步：写出截断误差余项</strong><br/>
            由 Hermite 插值余项定理（4 个重节点 $0,1,1,2$）：
            $$\mathbf{R_3(x) = f(x)-H_3(x) = \frac{f^{(4)}(\xi)}{4!}x(x-1)^2(x-2) = \frac{f^{(4)}(\xi)}{24}x(x-1)^2(x-2),\qquad \xi\in(0,2)}$$</p>`,
          rubric: ['正确列出重节点差商表并算得对角线 2,1,3,1（3分）', '正确写出并化简 H3(x)=x³+x²-x+2（2分）', '正确写出余项表达式及 ξ∈(0,2) 范围（2分）']
        },
        {
          id: 'em1-s4', type: 'short', label: '大题 4（7分 · Ch5 连续最优平方逼近——奇偶对称秒杀）', score: 7, tags: ['最优平方逼近', 'Legendre正交基'],
          question: R`在区间 $[-1,1]$ 上带权 $\rho(x)=1$，求函数 $f(x)=|x|$ 的最佳二次平方逼近多项式 $p_2^*(x)$。`,
          hint: R`用首一 Legendre 正交基 $\varphi_0=1,\; \varphi_1=x,\; \varphi_2=x^2-\frac{1}{3}$，并利用 $f(x)=|x|$ 是偶函数直接得 $c_1=0$！`,
          solution: R`
            <p><strong>第一步：选取 $[-1,1]$ 上的首一 Legendre 正交基</strong><br/>
            取 $\varphi_0(x)=1,\; \varphi_1(x)=x,\; \varphi_2(x)=x^2-\dfrac{1}{3}$。它们在 $[-1,1]$ 上两两正交，故法方程组自动对角化：
            $$p_2^*(x) = c_0\varphi_0(x) + c_1\varphi_1(x) + c_2\varphi_2(x),\qquad c_k = \frac{(f,\varphi_k)}{(\varphi_k,\varphi_k)}$$</p>
            <p><strong>第二步：利用奇偶对称性逐项计算系数</strong><br/>
            • <strong>求 $c_0$</strong>：$(\varphi_0,\varphi_0)=\displaystyle\int_{-1}^1 1\,dx=2$；$(f,\varphi_0)=\displaystyle\int_{-1}^1 |x|\,dx = 2\int_0^1 x\,dx = 1$，故：
            $$c_0 = \frac{1}{2}$$
            • <strong>求 $c_1$</strong>：因 $|x|$ 为偶函数、$\varphi_1(x)=x$ 为奇函数，乘积为奇函数，对称区间积分为 $0$：
            $$(f,\varphi_1) = \int_{-1}^1 x|x|\,dx = 0 \implies \mathbf{c_1 = 0}$$
            • <strong>求 $c_2$</strong>：分别计算内积（利用偶函数倍积）：
            $$(\varphi_2,\varphi_2) = 2\int_0^1 \left(x^2-\frac{1}{3}\right)^2 dx = 2\left[\frac{x^5}{5}-\frac{2x^3}{9}+\frac{x}{9}\right]_0^1 = 2\left(\frac{1}{5}-\frac{1}{9}\right) = \frac{8}{45}$$
            $$(f,\varphi_2) = 2\int_0^1 x\left(x^2-\frac{1}{3}\right)dx = 2\left[\frac{x^4}{4}-\frac{x^2}{6}\right]_0^1 = 2\left(\frac{1}{4}-\frac{1}{6}\right) = \frac{1}{6}$$
            因此：
            $$c_2 = \frac{1/6}{8/45} = \frac{45}{48} = \frac{15}{16}$$</p>
            <p><strong>第三步：合成并化简 $p_2^*(x)$</strong><br/>
            $$p_2^*(x) = \frac{1}{2} + \frac{15}{16}\left(x^2-\frac{1}{3}\right) = \frac{1}{2} + \frac{15}{16}x^2 - \frac{5}{16} = \mathbf{\frac{15}{16}x^2 + \frac{3}{16}}$$
            <em>（验算正交性：$\int_0^1(\frac{15}{16}x^2+\frac{3}{16}-x)dx=\frac{5}{16}+\frac{3}{16}-\frac{1}{2}=0$；$\int_0^1(\frac{15}{16}x^4+\frac{3}{16}x^2-x^3)dx=\frac{3}{16}+\frac{1}{16}-\frac{1}{4}=0$，完全正确！）</em></p>`,
          rubric: ['正确选用 Legendre 正交基（或列出标准法方程组）（2分）', '利用奇偶性判得 c1=0，正确算出 c0=1/2（2分）', '正确算出 (φ2,φ2)=8/45 与 (f,φ2)=1/6 得 c2=15/16（2分）', '合并化简得 p2*(x)=(15/16)x²+3/16（1分）']
        },
        {
          id: 'em1-s5', type: 'short', label: '大题 5（7分 · Ch6 带导数求积公式与广义 Peano 误差）', score: 7, tags: ['待定系数求积', '广义Peano'],
          question: R`确定求积公式 $\displaystyle\int_0^h f(x)\,dx \approx A_0 f(0) + A_1 f(h) + B_0 h f'(0)$ 的待定系数 $A_0, A_1, B_0$，使其具有最高代数精度；指出其代数精度阶数，并写出截断误差估计式 $E(f)$。`,
          hint: R`令公式对 $1, x, x^2$ 精确成立；验证 $x^3$ 不精确得 2 阶精度；核函数 $K(t)=-\frac{1}{6}t(h-t)^2 \le 0$ 在 $[0,h]$ 不变号，可用广义 Peano 公式！`,
          solution: R`
            <p><strong>第一步：待定系数法求 $A_0, A_1, B_0$</strong><br/>
            有 3 个待定系数，令公式对 $f(x)=1,\; x,\; x^2$ 精确成立：<br/>
            • $f(x)=1$：$A_0 + A_1 = \displaystyle\int_0^h 1\,dx = h$ &nbsp;&nbsp;(1)<br/>
            • $f(x)=x$：$A_1 h + B_0 h = \displaystyle\int_0^h x\,dx = \frac{h^2}{2} \implies A_1 + B_0 = \frac{h}{2}$ &nbsp;&nbsp;(2)<br/>
            • $f(x)=x^2$：$A_1 h^2 + 0 = \displaystyle\int_0^h x^2\,dx = \frac{h^3}{3} \implies A_1 = \frac{h}{3}$ &nbsp;&nbsp;(3)<br/>
            将 $A_1=\dfrac{h}{3}$ 代入 (1)(2) 解得：
            $$\mathbf{A_0 = \frac{2}{3}h,\qquad A_1 = \frac{1}{3}h,\qquad B_0 = \frac{1}{6}h}$$
            即求积公式为 $\displaystyle\int_0^h f(x)\,dx \approx \frac{2h}{3}f(0) + \frac{h}{3}f(h) + \frac{h^2}{6}f'(0)$。</p>
            <p><strong>第二步：检验最高代数精度</strong><br/>
            检验 $f(x)=x^3$（注意 $f(0)=0,\; f'(0)=0,\; f(h)=h^3$）：<br/>
            • 精确积分值：$\displaystyle\int_0^h x^3\,dx = \frac{h^4}{4}$；<br/>
            • 公式近似值：$\dfrac{h}{3}\cdot h^3 = \dfrac{h^4}{3}$；<br/>
            • 余项 $R[x^3] = \dfrac{h^4}{4} - \dfrac{h^4}{3} = -\dfrac{h^4}{12} \neq 0$。<br/>
            故该求积公式的最高代数精度为 <strong>$2$ 阶</strong>。</p>
            <p><strong>第三步：验证 Peano 核不变号并求截断误差 $E(f)$</strong><br/>
            对于 2 阶代数精度，Peano 核为：
            $$K(t) = \frac{1}{2!}\left[\int_t^h (x-t)^2 dx - \frac{h}{3}(h-t)^2\right] = \frac{1}{2}\left[\frac{(h-t)^3}{3} - \frac{h}{3}(h-t)^2\right] = -\frac{1}{6}t(h-t)^2 \le 0,\quad \forall t\in[0,h]$$
            因 $K(t)$ 在 $[0,h]$ 上不变号，由广义 Peano 误差定理，存在 $\xi\in[0,h]$ 使得：
            $$E(f) = \frac{R[x^3]}{3!}f'''(\xi) = \frac{-h^4/12}{6}f'''(\xi) = \mathbf{-\frac{h^4}{72}f'''(\xi),\qquad \xi\in[0,h]}$$</p>`,
          rubric: ['列方程组正确解出 A0=2h/3, A1=h/3, B0=h/6（3分）', '验证 x³ 不精确，给出代数精度为 2 阶（1.5分）', '正确算出 E(f)=-(h⁴/72)f′′′(ξ) 并注明 ξ∈[0,h]（2.5分）']
        },
        {
          id: 'em1-s6', type: 'short', label: '大题 6（7分 · Ch7 构造收敛简单迭代证明 + 牛顿迭代）', score: 7, tags: ['压缩映像', '牛顿法'],
          question: R`考察非线性方程 $e^{-x} - 2x + 1 = 0$。<br/>
          (1) 证明该方程在区间 $[0,1]$ 上存在唯一实根 $x^*$；<br/>
          (2) 构造一个简单迭代格式，并用压缩映像定理严格证明它对任意初值 $x^{(0)}\in[0,1]$ 收敛；<br/>
          (3) 写出该方程的牛顿迭代格式，并取 $x^{(0)}=0$ 算一步得 $x^{(1)}$。`,
          hint: R`移项得 $x=\dfrac{e^{-x}+1}{2}=\varphi(x)$，在 $[0,1]$ 上 $|\varphi'(x)|=\frac{1}{2}e^{-x}\le \frac{1}{2} \lt 1$！`,
          solution: R`
            <p><strong>(1) 证明 $[0,1]$ 上存在唯一实根</strong><br/>
            设 $f(x)=e^{-x}-2x+1$，显然 $f\in C^1[0,1]$。<br/>
            • 端点异号：$f(0)=1-0+1=2 > 0$，$f(1)=e^{-1}-2+1=e^{-1}-1 \lt 0$（因 $e>2 \implies e^{-1} \lt 1$），由介值定理至少存在一个实根；<br/>
            • 严格单调：$f'(x)=-e^{-x}-2 \lt 0\;(\forall x\in[0,1])$，故 $f(x)$ 在 $[0,1]$ 上严格单调递减，从而存在<strong>唯一实根</strong> $x^*\in(0,1)$。</p>
            <p><strong>(2) 构造简单迭代并用压缩映像定理证明收敛</strong><br/>
            将方程等价改写为 $x = \dfrac{e^{-x}+1}{2}$，构造简单迭代格式：
            $$\mathbf{x^{(k+1)} = \varphi(x^{(k)}) = \frac{e^{-x^{(k)}}+1}{2}}$$
            验证定理 7.1.1（压缩映像定理）两个条件：<br/>
            ① <strong>自映射性</strong>：对任意 $x\in[0,1]$，因 $\varphi'(x)=-\frac{1}{2}e^{-x} \lt 0$，$\varphi(x)$ 严格递减，故：
            $$\varphi(1) = \frac{e^{-1}+1}{2} \le \varphi(x) \le \varphi(0) = \frac{1+1}{2} = 1$$
            又 $\varphi(1) > \dfrac{0+1}{2}=\dfrac{1}{2} > 0$，因此 $\forall x\in[0,1],\; \varphi(x)\in[0,1]$。<br/>
            ② <strong>压缩性</strong>：对任意 $x\in[0,1]$，有：
            $$|\varphi'(x)| = \frac{1}{2}e^{-x} \le \frac{1}{2}e^0 = \frac{1}{2} = L \lt 1$$
            由压缩映像定理，该简单迭代对任意初值 $x^{(0)}\in[0,1]$ 均收敛于唯一根 $x^*$。</p>
            <p><strong>(3) 牛顿迭代格式与一步计算</strong><br/>
            由 $x^{(k+1)} = x^{(k)} - \dfrac{f(x^{(k)})}{f'(x^{(k)})}$，代入 $f'(x)=-e^{-x}-2$ 得牛顿格式：
            $$\mathbf{x^{(k+1)} = x^{(k)} + \frac{e^{-x^{(k)}} - 2x^{(k)} + 1}{e^{-x^{(k)}} + 2}}$$
            取 $x^{(0)}=0$ 迭代一步：
            $$x^{(1)} = 0 + \frac{e^0 - 0 + 1}{e^0 + 2} = \mathbf{\frac{2}{3}}$$
            <em>（因 $f'(x^*)\neq 0$，单根处牛顿法至少具有局部二阶收敛速度。）</em></p>`,
          rubric: ['用端点异号 + 导数定号证唯一实根（1.5分）', '构造收敛迭代 φ(x)=(e^(-x)+1)/2 并严格证明自映射与 |φ\'(x)|≤1/2<1（3.5分）', '正确写出牛顿格式并算得 x^(1)=2/3（2分）']
        },
        {
          id: 'em1-s7', type: 'short', label: '大题 7（7分 · Ch9 高阶 ODE 化一阶方程组并写 Euler 与 RK4）', score: 7, tags: ['高阶ODE', 'Euler', 'RK4'],
          question: R`将二阶常微分方程初值问题
          $$\begin{cases}y'' + t y' + \sin y = e^{-t}, & t\in[0,1],\\ y(0)=1,\quad y'(0)=0\end{cases}$$
          化为一阶常微分方程组初值问题（写出向量形式 $\mathbf{u}'=\mathbf{F}(t,\mathbf{u})$），并分别写出步长为 $h$ 的显式 Euler 格式和标准四级四阶 Runge-Kutta（RK4）向量格式。`,
          hint: R`设 $u_1=y,\; u_2=y'$，准确写出 $\mathbf{u}(0)=(1,0)^T$ 与 $\mathbf{F}(t,\mathbf{u})$，再套用标准向量 RK4 模板！`,
          solution: R`
            <p><strong>第一步：化为一阶常微分方程组向量形式</strong><br/>
            令 $u_1(t)=y(t),\; u_2(t)=y'(t)$，则原二阶初值问题等价于一阶方程组：
            $$\begin{cases}u_1' = u_2, & u_1(0) = 1,\\ u_2' = e^{-t} - t u_2 - \sin u_1, & u_2(0) = 0.\end{cases}$$
            记状态向量 $\mathbf{u}=\begin{pmatrix}u_1\\ u_2\end{pmatrix}$，右端向量函数 $\mathbf{F}(t,\mathbf{u})=\begin{pmatrix}u_2\\ e^{-t} - t u_2 - \sin u_1\end{pmatrix}$，初值 $\mathbf{u}_0=\begin{pmatrix}1\\ 0\end{pmatrix}$，即 $\mathbf{u}'=\mathbf{F}(t,\mathbf{u}),\; \mathbf{u}(0)=\mathbf{u}_0$。</p>
            <p><strong>第二步：显式 Euler 向量格式（节点 $t_n=nh$）</strong><br/>
            $$\mathbf{u}_{n+1} = \mathbf{u}_n + h\mathbf{F}(t_n, \mathbf{u}_n),\qquad \mathbf{u}_0 = \begin{pmatrix}1\\ 0\end{pmatrix}$$
            写成分量形式即：
            $$\begin{cases}u_{1,n+1} = u_{1,n} + h u_{2,n},\\ u_{2,n+1} = u_{2,n} + h\left(e^{-t_n} - t_n u_{2,n} - \sin u_{1,n}\right).\end{cases}$$</p>
            <p><strong>第三步：标准四级四阶 Runge-Kutta（RK4）向量格式</strong><br/>
            $$\begin{cases}
            \mathbf{K}_1 = \mathbf{F}(t_n,\; \mathbf{u}_n),\\[4pt]
            \mathbf{K}_2 = \mathbf{F}\!\left(t_n + \dfrac{h}{2},\; \mathbf{u}_n + \dfrac{h}{2}\mathbf{K}_1\right),\\[6pt]
            \mathbf{K}_3 = \mathbf{F}\!\left(t_n + \dfrac{h}{2},\; \mathbf{u}_n + \dfrac{h}{2}\mathbf{K}_2\right),\\[6pt]
            \mathbf{K}_4 = \mathbf{F}\!\left(t_n + h,\; \mathbf{u}_n + h\mathbf{K}_3\right),\\[4pt]
            \mathbf{u}_{n+1} = \mathbf{u}_n + \dfrac{h}{6}\left(\mathbf{K}_1 + 2\mathbf{K}_2 + 2\mathbf{K}_3 + \mathbf{K}_4\right),\qquad \mathbf{u}_0 = \begin{pmatrix}1\\ 0\end{pmatrix}.
            \end{cases}$$
            <em>（提示：务必同时写出初值 $\mathbf{u}_0=(1,0)^T$ 与右端函数 $\mathbf{F}(t,\mathbf{u})$ 的显式定义，避免被扣定义不完整分。）</em></p>`,
          rubric: ['正确引入变量化为一阶方程组并写出向量 F(t,u) 与初值 u0（2.5分）', '正确写出显式 Euler 格式（1.5分）', '完整准确写出标准 RK4 的 K1~K4 与加权更新式（3分）']
        }
      ]
    },

    // ==================== 全真模拟卷二（进阶压轴与易错陷阱专项版） ====================
    {
      id: 'exam-mock-2',
      year: 2026,
      sortKey: 2026.92,
      yearBadge: '🎯 全真模拟卷二',
      era: 'mock',
      isMock: true,
      title: '全真模拟卷二（进阶压轴与易错陷阱专项版 · 100分）',
      subtitle: '与模拟卷一考点 100% 互补 · 覆盖 LDLᵀ / 样条大M法 / Legendre 换元 / Gauss 求积 / 松弛加速 / BDF2',
      examDate: '考前全真模拟 02',
      hasOfficialAns: false,
      hasLegacyTopic: false,
      part1Title: '一、填空题（共 8 组 17 空，每空 3 分，共 51 分）',
      part2Title: '二、简答与计算大题（共 7 题，每题 7 分，共 49 分 · 含满分步骤与采分点）',
      durationMin: 120,
      fillQuestions: [
        {
          id: 'em2-f1', type: 'fill', label: '填空 1（6分 · Ch1 浮点避坑改写与条件数）', score: 6, tags: ['Ch1 浮点改写', '条件数'],
          question: R`(1) 当 $|x|\ll 1$（$x\approx 0$）时，为避免相近数相减导致有效数字严重丢失，应将 $1-\cos x$ 改写为 ______；<br/>
          (2) 计算函数 $f(x)=\sqrt{x}\;(x>0)$ 的单变量条件数 $\mathrm{cond}(f)=\underline{\quad}$。`,
          answerDisplay: R`(1) $2\sin^2\frac{x}{2}$；(2) $\frac{1}{2}$`,
          accept: ['2sin^2(x/2),1/2'],
          solution: R`<strong>逐空解析</strong>：<br/>
          <strong>(1) $\mathbf{2\sin^2\dfrac{x}{2}}$</strong>：当 $x\approx 0$ 时 $\cos x\approx 1$，直接算 $1-\cos x$ 会发生相近数相减。利用二倍角恒等式 $1-\cos x = 2\sin^2\frac{x}{2}$ 将减法消去。<br/>
          <strong>(2) $\mathbf{\dfrac{1}{2}}$</strong>：由单变量条件数公式 $\mathrm{cond}(f)\approx \left|x\dfrac{f'(x)}{f(x)}\right|$：
          $$\mathrm{cond}(\sqrt{x}) = \left|x\cdot\frac{\frac{1}{2\sqrt{x}}}{\sqrt{x}}\right| = \mathbf{\frac{1}{2}}$$
          因 $\mathrm{cond}(f)=\frac{1}{2} \lt 1$，开平方是高度良态的运算（相对误差反而缩小一半）。`
        },
        {
          id: 'em2-f2', type: 'fill', label: '填空 2（9分 · Ch2 追赶法运算量与 LDLᵀ 分解）', score: 9, tags: ['Ch2 追赶法', 'LDLᵀ分解'],
          question: R`(1) 用追赶法求解 $n$ 阶三对角线性方程组的乘除法运算量阶为 ______；<br/>
          (2) 对称正定阵 $A=\begin{pmatrix}1 & 2 & -1\\ 2 & 6 & 2\\ -1 & 2 & 12\end{pmatrix}$ 作 $A=LDL^T$ 分解（$L$ 为单位下三角，$D=\mathrm{diag}(d_1,d_2,d_3)$），则 $d_2=\underline{\quad}$，$l_{32}=\underline{\quad}$。`,
          answerDisplay: R`(1) $O(n)$；(2) $2$，$2$`,
          accept: ['O(n),2,2'],
          solution: R`<strong>逐空解析</strong>：<br/>
          <strong>(1) $\mathbf{O(n)}$</strong>：追赶法仅需约 $5n-4$ 次乘除法，复杂度为线性阶 $O(n)$（远优于一般 Gauss 消去法的 $O(n^3)$）。<br/>
          <strong>(2) $d_2=\mathbf{2},\; l_{32}=\mathbf{2}$</strong>：按 $LDL^T$ 递推公式：<br/>
          • 第 1 列：$d_1=a_{11}=1$，$l_{21}=\dfrac{a_{21}}{d_1}=2$，$l_{31}=\dfrac{a_{31}}{d_1}=-1$；<br/>
          • 第 2 列：$d_2 = a_{22} - l_{21}^2 d_1 = 6 - 2^2\times 1 = \mathbf{2}$；<br/>
          • $l_{32} = \dfrac{a_{32} - l_{31}l_{21}d_1}{d_2} = \dfrac{2 - (-1)(2)(1)}{2} = \dfrac{4}{2} = \mathbf{2}$。`
        },
        {
          id: 'em2-f3', type: 'fill', label: '填空 3（6分 · Ch3 Jacobi 范数与事后误差估计）', score: 6, tags: ['Ch3 Jacobi', '误差估计'],
          question: R`(1) 矩阵 $A=\begin{pmatrix}4 & -1 & 1\\ -1 & 4 & -1\\ 1 & -1 & 4\end{pmatrix}$ 对应的 Jacobi 迭代矩阵 $B_J$ 的无穷范数 $\|B_J\|_\infty=\underline{\quad}$；<br/>
          (2) 迭代法 $x^{(k+1)}=Bx^{(k)}+g$ 满足 $\|B\| \lt 1$ 时，事后误差估计式为 $\|x^*-x^{(k)}\|\le\underline{\qquad}\|x^{(k)}-x^{(k-1)}\|$。`,
          answerDisplay: R`(1) $\frac{1}{2}$；(2) $\frac{\|B\|}{1-\|B\|}$`,
          accept: ['1/2,||B||/(1-||B||)'],
          solution: R`<strong>逐空解析</strong>：<br/>
          <strong>(1) $\mathbf{\dfrac{1}{2}}$</strong>：$D=4I$，$B_J = I - D^{-1}A = \dfrac{1}{4}\begin{pmatrix}0 & 1 & -1\\ 1 & 0 & 1\\ -1 & 1 & 0\end{pmatrix}$。每一行绝对值之和均为 $\dfrac{0+1+1}{4}=\dfrac{1}{2}$，故 $\|B_J\|_\infty=\mathbf{\dfrac{1}{2}}$。<br/>
          <strong>(2) $\mathbf{\dfrac{\|B\|}{1-\|B\|}}$</strong>：由定理 3.3.1，事后误差估计为 $\|x^*-x^{(k)}\|\le \dfrac{\|B\|}{1-\|B\|}\|x^{(k)}-x^{(k-1)}\|$（注意分子是 $\|B\|$，事前估计分子才是 $\|B\|^k$）。`
        },
        {
          id: 'em2-f4', type: 'fill', label: '填空 4（6分 · Ch4 插值秒杀与分段线性误差界）', score: 6, tags: ['Ch4 插值秒杀', '分段插值'],
          question: R`(1) 已知 $f(x)=2027x^4-3x^2+5$，则以 $-1,0,1,2$ 为节点的 3 次插值多项式 $L_3(x)=\underline{\qquad}$；<br/>
          (2) 在 $[a,b]$ 上作步长为 $h$ 的分段线性插值 $I_h(x)$，设 $M_2=\max_{[a,b]}|f''(x)|$，则误差上界为 $|f(x)-I_h(x)|\le\underline{\qquad}$。`,
          answerDisplay: R`(1) $4054x^3+2024x^2-4054x+5$；(2) $\frac{h^2}{8}M_2$`,
          accept: ['4054x^3+2024x^2-4054x+5,h^2/8 M2'],
          solution: R`<strong>逐空解析</strong>：<br/>
          <strong>(1) $\mathbf{4054x^3+2024x^2-4054x+5}$</strong>：切忌傻算 Lagrange 基函数！由余项唯一性直接减去 4 次首项余项：
          $$f(x) - L_3(x) = 2027\cdot(x+1)x(x-1)(x-2) = 2027(x^2-1)(x^2-2x) = 2027(x^4-2x^3-x^2+2x)$$
          故：
          $$L_3(x) = (2027x^4-3x^2+5) - (2027x^4-4054x^3-2027x^2+4054x) = \mathbf{4054x^3+2024x^2-4054x+5}$$
          <strong>(2) $\mathbf{\dfrac{h^2}{8}M_2}$</strong>：每个子区间 $[x_k,x_{k+1}]$ 上 $|(x-x_k)(x-x_{k+1})|\le \dfrac{h^2}{4}$，乘以 $\dfrac{M_2}{2!}$ 得一致误差界 $\mathbf{\dfrac{h^2}{8}M_2}$。`
        },
        {
          id: 'em2-f5', type: 'fill', label: '填空 5（6分 · Ch5 对称节点最小二乘直线）', score: 6, tags: ['Ch5 最小二乘'],
          question: R`对数据 $(-2,1),\;(-1,2),\;(0,4),\;(1,5),\;(2,8)$ 拟合最小二乘直线 $y=a+bx$，则 $a=\underline{\quad}$，$b=\underline{\quad}$。`,
          answerDisplay: R`$4$，$\frac{17}{10}$`,
          accept: ['4,17/10'],
          solution: R`<strong>逐空解析</strong>：<br/>
          节点 $x_i\in\{-2,-1,0,1,2\}$ 关于原点对称，故 $\sum x_i = 0$，法方程立刻解耦为对角阵！<br/>
          • $m=5$，$\sum y_i = 1+2+4+5+8 = 20 \implies a = \dfrac{\sum y_i}{m} = \dfrac{20}{5} = \mathbf{4}$；<br/>
          • $\sum x_i^2 = 4+1+0+1+4 = 10$，$\sum x_i y_i = (-2)(1)+(-1)(2)+0+(1)(5)+(2)(8) = -2-2+5+16 = 17 \implies b = \dfrac{\sum x_i y_i}{\sum x_i^2} = \mathbf{\dfrac{17}{10}}$。`
        },
        {
          id: 'em2-f6', type: 'fill', label: '填空 6（6分 · Ch6 Romberg 外推与 Gauss 最高精度）', score: 6, tags: ['Ch6 Romberg', 'Gauss求积'],
          question: R`(1) 在 Romberg 求积加速表中，已知梯形序列 $T_1, T_2$，则首次外推所得 Simpson 值 $S_1=\underline{\qquad}$；<br/>
          (2) 含 $n+1$ 个求积节点的 Gauss 型求积公式最高可达 ______ 阶代数精度。`,
          answerDisplay: R`(1) $\frac{4}{3}T_2-\frac{1}{3}T_1$；(2) $2n+1$`,
          accept: ['4/3 T2 - 1/3 T1,2n+1'],
          solution: R`<strong>逐空解析</strong>：<br/>
          <strong>(1) $\mathbf{\dfrac{4}{3}T_2 - \dfrac{1}{3}T_1}$</strong>：复化梯形误差阶为 $O(h^2)$，步长减半后由 Richardson 外推 $S_1 = \dfrac{4T_2-T_1}{4-1} = \dfrac{4}{3}T_2-\dfrac{1}{3}T_1$。<br/>
          <strong>(2) $\mathbf{2n+1}$ 阶</strong>：$n+1$ 个节点 + $n+1$ 个系数共 $2n+2$ 个自由度，恰能使 $1, x, \dots, x^{2n+1}$ 精确成立，由定理 6.2.2 最高代数精度为 $2n+1$ 阶。`
        },
        {
          id: 'em2-f7', type: 'fill', label: '填空 7（6分 · Ch7 迭代收敛阶判定与重根牛顿法）', score: 6, tags: ['Ch7 收敛阶', '牛顿法'],
          question: R`(1) 迭代格式 $x^{(k+1)}=\dfrac{2(x^{(k)})^3+1}{3(x^{(k)})^2}$ 收敛于方程 $x^3-1=0$ 的根 $x^*=1$，其收敛阶为 ______ 阶；<br/>
          (2) 当 $x^*$ 是方程 $f(x)=0$ 的 $m\;(m\ge 2)$ 重实根时，标准牛顿迭代法在 $x^*$ 附近的收敛阶退化为 ______ 阶。`,
          answerDisplay: R`(1) $2$；(2) $1$`,
          accept: ['2,1'],
          solution: R`<strong>逐空解析</strong>：<br/>
          <strong>(1) $2$ 阶</strong>：设 $\varphi(x)=\dfrac{2x^3+1}{3x^2}=\dfrac{2}{3}x+\dfrac{1}{3}x^{-2}$（正是 $x^3-1=0$ 的牛顿迭代）。计算导数：
          $$\varphi'(x)=\frac{2}{3}-\frac{2}{3}x^{-3}\implies \varphi'(1)=0,\qquad \varphi''(x)=2x^{-4}\implies \varphi''(1)=2\neq 0$$
          由定理 7.1.7，收敛阶为 $\mathbf{2}$ 阶（平方收敛）。<br/>
          <strong>(2) $1$ 阶（线性收敛）</strong>：在 $m$ 重根处 $\varphi'(x^*)=1-\dfrac{1}{m}\neq 0$（当 $m\ge 2$），故标准牛顿法由二阶退化为 $\mathbf{1}$ 阶线性收敛。`
        },
        {
          id: 'em2-f8', type: 'fill', label: '填空 8（6分 · Ch8 反幂法求按模最小特征值）', score: 6, tags: ['Ch8 反幂法'],
          question: R`用规范化反幂法求矩阵 $A=\begin{pmatrix}3 & -1\\ -2 & 1\end{pmatrix}$ 按模最小的特征值，取初值 $z_0=(1,1)^T$，则第 1 步迭代所得规范化向量 $z_1=\underline{\qquad}$，按模最小特征值的近似值 $\lambda_{\min}\approx\underline{\quad}$。`,
          answerDisplay: R`$\left(\frac{2}{5},\; 1\right)^T$，$\frac{1}{5}$`,
          accept: ['(2/5,1)^T,1/5'],
          solution: R`<strong>逐空解析</strong>：<br/>
          先求 $A^{-1}$：因 $\det(A)=3\times 1-(-1)(-2)=1$，由二阶伴随公式直接得 $A^{-1}=\begin{pmatrix}1 & 1\\ 2 & 3\end{pmatrix}$。<br/>
          计算反幂法第一步 $y_1 = A^{-1} z_0$（即解 $Ay_1=z_0$）：
          $$y_1 = \begin{pmatrix}1 & 1\\ 2 & 3\end{pmatrix}\begin{pmatrix}1\\ 1\end{pmatrix} = \begin{pmatrix}2\\ 5\end{pmatrix}$$
          按绝对值最大分量 $m_1=5$ 规范化：
          $$z_1 = \frac{y_1}{m_1} = \mathbf{\left(\frac{2}{5},\; 1\right)^T}$$
          反幂法中 $m_k$ 逼近 $A^{-1}$ 的主特征值 $\dfrac{1}{\lambda_{\min}}$，故 $A$ 按模最小特征值近似为 $\lambda_{\min}\approx \dfrac{1}{m_1} = \mathbf{\dfrac{1}{5}}$。`
        }
      ],
      shortQuestions: [
        {
          id: 'em2-s1', type: 'short', label: '大题 1（7分 · Ch2 对称正定阵改进平方根法 LDLᵀ 分解与求解）', score: 7, tags: ['LDLᵀ分解', '改进平方根法'],
          question: R`用改进平方根法（$A=LDL^T$ 分解，$L$ 为单位下三角矩阵，$D$ 为对角阵）求解对称正定线性方程组：
          $$\begin{pmatrix}2 & 2 & -2 & 4\\ 2 & 5 & 4 & 1\\ -2 & 4 & 15 & -9\\ 4 & 1 & -9 & 14\end{pmatrix}\begin{pmatrix}x_1\\ x_2\\ x_3\\ x_4\end{pmatrix}=\begin{pmatrix}0\\ 6\\ 15\\ -1\end{pmatrix}$$`,
          hint: R`全程无开方、全整数手算！记住先解 $Ly=b$，再解 $Dz=y$，最后解 $L^T x=z$！`,
          solution: R`
            <p><strong>第一步：按列递推完成 $A=LDL^T$ 分解</strong></p>
            <ul>
              <li><strong>第 1 列</strong>：$d_1 = a_{11} = 2$；<br/>
                $l_{21}=\dfrac{2}{2}=1,\quad l_{31}=\dfrac{-2}{2}=-1,\quad l_{41}=\dfrac{4}{2}=2$。</li>
              <li><strong>第 2 列</strong>：$d_2 = a_{22} - l_{21}^2 d_1 = 5 - 1^2\times 2 = 3$；<br/>
                $l_{32} = \dfrac{4 - (-1)(1)(2)}{3} = \dfrac{6}{3} = 2$；<br/>
                $l_{42} = \dfrac{1 - (2)(1)(2)}{3} = \dfrac{-3}{3} = -1$。</li>
              <li><strong>第 3 列</strong>：$d_3 = a_{33} - (l_{31}^2 d_1 + l_{32}^2 d_2) = 15 - (1\times 2 + 4\times 3) = 15 - 14 = 1$；<br/>
                $l_{43} = \dfrac{-9 - [2(-1)(2) + (-1)(2)(3)]}{1} = -9 - (-4 - 6) = 1$。</li>
              <li><strong>第 4 列</strong>：$d_4 = a_{44} - (l_{41}^2 d_1 + l_{42}^2 d_2 + l_{43}^2 d_3) = 14 - (4\times 2 + 1\times 3 + 1\times 1) = 14 - 12 = 2$。</li>
            </ul>
            <p>得分解矩阵：
            $$L=\begin{pmatrix}1 & 0 & 0 & 0\\ 1 & 1 & 0 & 0\\ -1 & 2 & 1 & 0\\ 2 & -1 & 1 & 1\end{pmatrix},\qquad D=\mathrm{diag}(2,\; 3,\; 1,\; 2)$$</p>
            <p><strong>第二步：前代解 $Ly=b$ 并除以 $D$ 得 $z=D^{-1}y$</strong><br/>
            • $y_1 = 0$；<br/>
            • $y_2 = 6 - 1\cdot y_1 = 6$；<br/>
            • $y_3 = 15 - (-1)y_1 - 2y_2 = 15 - 12 = 3$；<br/>
            • $y_4 = -1 - 2y_1 - (-1)y_2 - 1\cdot y_3 = -1 + 6 - 3 = 2$。<br/>
            故 $y=(0,\; 6,\; 3,\; 2)^T$，进而 $z_k = y_k/d_k$ 得 $z=\left(0,\; 2,\; 3,\; 1\right)^T$。</p>
            <p><strong>第三步：回代求解 $L^T x = z$</strong><br/>
            $L^T = \begin{pmatrix}1 & 1 & -1 & 2\\ 0 & 1 & 2 & -1\\ 0 & 0 & 1 & 1\\ 0 & 0 & 0 & 1\end{pmatrix}$：<br/>
            • $x_4 = 1$；<br/>
            • $x_3 = 3 - x_4 = 2$；<br/>
            • $x_2 = 2 - 2x_3 + x_4 = 2 - 4 + 1 = -1$；<br/>
            • $x_1 = 0 - x_2 + x_3 - 2x_4 = 1 + 2 - 2 = 1$。<br/>
            故方程组解为 $\mathbf{x=(1,\; -1,\; 2,\; 1)^T}$。<em>（代回原方程第 1 行 $2-2-4+4=0$、第 2 行 $2-5+8+1=6$，精确无误！）</em></p>`,
          rubric: ['正确完成 L 与 D 全部分解元素（3.5分）', '正确求得 y=(0,6,3,2)^T 与 z=(0,2,3,1)^T（1.5分）', '回代 Lᵀx=z 正确求得 x=(1,-1,2,1)^T（2分）']
        },
        {
          id: 'em2-s2', type: 'short', label: '大题 2（7分 · Ch3 对称正定阵 GS 收敛而 Jacobi 发散辨析）', score: 7, tags: ['对称正定', '推论3.3.3', '推论3.3.4'],
          question: R`设线性方程组 $Ax=b$ 的系数矩阵为 $A=\begin{pmatrix}3 & 2 & 2\\ 2 & 3 & 2\\ 2 & 2 & 3\end{pmatrix}$。<br/>
          (1) 判断 $A$ 是否对称正定，并据此判断 Gauss-Seidel 迭代法的收敛性；<br/>
          (2) 分别用<strong>推论 3.3.4（判别 $2D-A$ 正定性）</strong>与<strong>直接计算谱半径 $\rho(B_J)$</strong> 两种方法，判断 Jacobi 迭代法的收敛性。`,
          hint: R`此题是“对称正定必保 GS 收敛，但不保 Jacobi 收敛”的经典范例！`,
          solution: R`
            <p><strong>(1) $A$ 的对称正定性与 Gauss-Seidel 收敛性</strong><br/>
            显然 $A^T=A$（实对称矩阵）。计算各阶顺序主子式：<br/>
            • $D_1 = 3 > 0$；<br/>
            • $D_2 = \begin{vmatrix}3 & 2\\ 2 & 3\end{vmatrix} = 9 - 4 = 5 > 0$；<br/>
            • $D_3 = \det(A) = 3(9-4) - 2(6-4) + 2(4-6) = 15 - 4 - 4 = 7 > 0$。<br/>
            各阶顺序主子式均严格大于 $0$，故 <strong>$A$ 对称正定</strong>。<br/>
            由推论 3.3.3，当 $A$ 对称正定时，<strong>Gauss-Seidel 迭代法对任意初值均收敛</strong>。</p>
            <p><strong>(2) 用两种方法判定 Jacobi 迭代法发散</strong><br/>
            • <strong>方法一（推论 3.3.4：$2D-A$ 正定性判别）</strong>：<br/>
            由推论 3.3.4，当 $A$ 对称正定时，Jacobi 收敛 $\iff 2D-A$ 对称正定。此处 $D=3I$，故：
            $$2D - A = \begin{pmatrix}3 & -2 & -2\\ -2 & 3 & -2\\ -2 & -2 & 3\end{pmatrix}$$
            计算其 3 阶行列式：
            $$\det(2D-A) = 3(9-4) - (-2)(-6-4) + (-2)(4+6) = 15 - 20 - 20 = -25 \lt 0$$
            故 $2D-A$ <strong>不是正定矩阵</strong>，由推论 3.3.4 立即判定：<strong>Jacobi 迭代法发散</strong>！</p>
            <p>• <strong>方法二（直接计算谱半径 $\rho(B_J)$）</strong>：<br/>
            $B_J = I - D^{-1}A = -\dfrac{2}{3}\begin{pmatrix}0 & 1 & 1\\ 1 & 0 & 1\\ 1 & 1 & 0\end{pmatrix} = -\dfrac{2}{3}(\mathbf{e}\mathbf{e}^T - I)$，其中 $\mathbf{e}=(1,1,1)^T$。<br/>
            秩 1 矩阵 $\mathbf{e}\mathbf{e}^T$ 的特征值为 $3, 0, 0$，故 $\mathbf{e}\mathbf{e}^T - I$ 的特征值为 $2, -1, -1$，从而 $B_J$ 的特征值为：
            $$\lambda_1 = -\frac{4}{3},\qquad \lambda_2 = \lambda_3 = \frac{2}{3}$$
            于是谱半径 $\rho(B_J) = \left|-\dfrac{4}{3}\right| = \dfrac{4}{3} > 1$。由定理 3.3.2，<strong>Jacobi 迭代法发散</strong>。</p>`,
          rubric: ['用顺序主子式证 A 对称正定并由推论 3.3.3 判 GS 收敛（2.5分）', '正确构造 2D-A 并算得 det(2D-A)=-25<0 判 Jacobi 发散（2分）', '正确写出 B_J 并算得特征值与 ρ(B_J)=4/3>1 再次验证发散（2.5分）']
        },
        {
          id: 'em2-s3', type: 'short', label: '大题 3（7分 · Ch4 三次样条大 M 法完整求解）', score: 7, tags: ['三次样条', '大M法'],
          question: R`给定 3 个插值节点数据：$x_0=0, y_0=0$；$x_1=1, y_1=1$；$x_2=2, y_2=0$。用“大 $M$ 法”（三弯矩方程组）求 $[0,2]$ 上满足自然边界条件 $M_0=M_2=0$ 的三次样条插值函数 $S(x)$。`,
          hint: R`步长 $h_0=h_1=1$，三弯矩方程退化为单个方程 $2M_1=d_1$，解出 $M_1=-3$ 后直接代回分段大 $M$ 公式！`,
          solution: R`
            <p><strong>第一步：计算步长、参数 $\mu_1,\lambda_1$ 与右端项 $d_1$</strong><br/>
            区间 $[0,1]$ 与 $[1,2]$ 步长均为 $h_0=1,\; h_1=1$。<br/>
            • $\mu_1 = \dfrac{h_0}{h_0+h_1} = \dfrac{1}{2}$，$\lambda_1 = \dfrac{h_1}{h_0+h_1} = \dfrac{1}{2}$；<br/>
            • 1 阶差商：$f[x_0,x_1]=\dfrac{1-0}{1-0}=1$，$f[x_1,x_2]=\dfrac{0-1}{2-1}=-1$；<br/>
            • $d_1 = 6 f[x_0,x_1,x_2] = 6\cdot\dfrac{f[x_1,x_2]-f[x_0,x_1]}{h_0+h_1} = 6\cdot\dfrac{-1-1}{2} = -6$。</p>
            <p><strong>第二步：建立并求解三弯矩方程</strong><br/>
            内节点 $x_1=1$ 处三弯矩方程为 $\mu_1 M_0 + 2M_1 + \lambda_1 M_2 = d_1$。代入自然边界条件 $M_0=0,\; M_2=0$：
            $$2M_1 = -6 \implies \mathbf{M_1 = -3}$$</p>
            <p><strong>第三步：代入大 $M$ 法分段表达式求 $S(x)$</strong><br/>
            回顾区间 $[x_j, x_{j+1}]$ 上的大 $M$ 公式：
            $$S_j(x) = M_j\frac{(x_{j+1}-x)^3}{6h_j} + M_{j+1}\frac{(x-x_j)^3}{6h_j} + \left(y_j-\frac{M_j h_j^2}{6}\right)\frac{x_{j+1}-x}{h_j} + \left(y_{j+1}-\frac{M_{j+1} h_j^2}{6}\right)\frac{x-x_j}{h_j}$$
            • <strong>在 $[0,1]$ 上</strong>（$h_0=1,\; y_0=0, y_1=1,\; M_0=0, M_1=-3$）：
            $$S_0(x) = (-3)\frac{x^3}{6} + 0 + \left(1 - \frac{-3}{6}\right)x = \mathbf{-\frac{1}{2}x^3 + \frac{3}{2}x}$$
            • <strong>在 $[1,2]$ 上</strong>（$h_1=1,\; y_1=1, y_2=0,\; M_1=-3, M_2=0$）：
            $$S_1(x) = (-3)\frac{(2-x)^3}{6} + \left(1 - \frac{-3}{6}\right)(2-x) = -\frac{1}{2}(2-x)^3 + \frac{3}{2}(2-x) = \mathbf{\frac{1}{2}x^3 - 3x^2 + \frac{9}{2}x - 1}$$
            <strong>验算</strong>：$S_0(0)=0,\; S_0(1)=1=S_1(1),\; S_1(2)=0$；$S'_0(1)=0=S'_1(1)$；$S''_0(1)=-3=S''_1(1)$；$S''_0(0)=0,\; S''_1(2)=0$，完全正确！</p>`,
          rubric: ['正确计算 μ1, λ1 与 d1=-6（2分）', '结合自然边界条件正确解得 M1=-3（1.5分）', '正确代入大 M 公式求得 S0(x) 与 S1(x)（3.5分）']
        },
        {
          id: 'em2-s4', type: 'short', label: '大题 4（7分 · Ch5 Legendre 换元秒杀连续最优平方逼近）', score: 7, tags: ['最优平方逼近', 'Legendre换元'],
          question: R`在区间 $[0,1]$ 上带权 $\rho(x)=1$，求函数 $f(x)=x^3$ 的最佳二次平方逼近多项式 $p_2^*(x)$。（提示：可令 $t=2x-1$ 换元至 $[-1,1]$ 利用 Legendre 多项式 $P_3(t)=\frac{1}{2}(5t^3-3t)$ 快速求解，也可直接列法方程。）`,
          hint: R`令 $t=2x-1$，则 $x=\frac{t+1}{2}$，因 $t^3=\frac{2}{5}P_3(t)+\frac{3}{5}t$，最佳二次逼近只需直接把正交的 $P_3(t)$ 项删掉，30 秒零矩阵出答案！`,
          solution: R`
            <p><strong>解法（Legendre 换元法——无病态 Hilbert 方程，闭卷最稳！）</strong><br/>
            <strong>第一步：线性换元至 $[-1,1]$</strong><br/>
            作变换 $t = 2x-1 \iff x = \dfrac{t+1}{2}$，当 $x\in[0,1]$ 时 $t\in[-1,1]$。于是：
            $$f(x) = x^3 = \frac{(t+1)^3}{8} = \frac{1}{8}\left(t^3 + 3t^2 + 3t + 1\right)$$</p>
            <p><strong>第二步：用 3 次 Legendre 多项式分离正交高次项</strong><br/>
            已知 $[-1,1]$ 上 3 次 Legendre 多项式 $P_3(t)=\dfrac{1}{2}(5t^3-3t)$ 与一切不超过 2 次的多项式正交。反解 $t^3$：
            $$t^3 = \frac{2}{5}P_3(t) + \frac{3}{5}t$$
            代入 $f$ 得：
            $$f = \frac{1}{8}\left[\frac{2}{5}P_3(t) + 3t^2 + \left(3+\frac{3}{5}\right)t + 1\right] = \frac{1}{20}P_3(t) + \underbrace{\frac{1}{8}\left(3t^2 + \frac{18}{5}t + 1\right)}_{q_2^*(t)}$$
            因为余项 $\dfrac{1}{20}P_3(t)$ 与 $\mathrm{span}\{1,t,t^2\}$ 正交，由最佳平方逼近正交投影定理，$q_2^*(t)$ 即为 $[-1,1]$ 上唯一最佳二次逼近！</p>
            <p><strong>第三步：代回 $t=2x-1$ 化简</strong><br/>
            $$\begin{aligned}
            p_2^*(x) &= \frac{1}{8}\left[3(2x-1)^2 + \frac{18}{5}(2x-1) + 1\right] \\
            &= \frac{1}{8}\left[12x^2 - 12x + 3 + \frac{36}{5}x - \frac{18}{5} + 1\right] \\
            &= \frac{1}{8}\left(12x^2 - \frac{24}{5}x + \frac{2}{5}\right) \\
            &= \mathbf{\frac{3}{2}x^2 - \frac{3}{5}x + \frac{1}{20}}
            \end{aligned}$$
            <em>（验算正交性 $\int_0^1(x^3-p_2^*(x))dx=\frac{1}{4}-\frac{1}{2}+\frac{3}{10}-\frac{1}{20}=0$，完全精确！）</em></p>`,
          rubric: ['正确作区间换元 t=2x-1 展开 (t+1)³/8（2分）', '利用 P3(t) 正交性分离出 q2*(t)（或建立并正确求解 3 阶 Hilbert 法方程）（3分）', '代回 x 并化简得 (3/2)x²-(3/5)x+1/20（2分）']
        },
        {
          id: 'em2-s5', type: 'short', label: '大题 5（7分 · Ch6 两点 Gauss-Legendre 区间变换应用与误差界）', score: 7, tags: ['Gauss-Legendre', '区间变换'],
          question: R`用两点 Gauss-Legendre 求积公式计算积分 $I=\displaystyle\int_0^2 \frac{1}{x+1}\,dx$ 的近似值（结果保留最简分数），并给出该近似值的理论误差上界。`,
          hint: R`令 $x=t+1$ 化到 $[-1,1]$；两点 Gauss-Legendre 节点 $t_{0,1}=\pm\frac{1}{\sqrt{3}}$，权系数 $A_0=A_1=1$；合并有理分母直接得 $\frac{12}{11}$！`,
          solution: R`
            <p><strong>第一步：将积分区间 $[0,2]$ 线性变换到 $[-1,1]$</strong><br/>
            令 $x = \dfrac{0+2}{2} + \dfrac{2-0}{2}t = t + 1$，则 $dx = dt$，积分化为：
            $$I = \int_{-1}^1 g(t)\,dt,\qquad g(t) = \frac{1}{t+2}$$</p>
            <p><strong>第二步：应用两点 Gauss-Legendre 求积公式</strong><br/>
            两点 Gauss-Legendre 求积节点为 $t_0=-\dfrac{1}{\sqrt{3}},\; t_1=\dfrac{1}{\sqrt{3}}$，求积系数 $A_0=A_1=1$（代数精度 3 阶）。代入计算：
            $$\begin{aligned}
            I \approx G_2 &= g\!\left(-\frac{1}{\sqrt{3}}\right) + g\!\left(\frac{1}{\sqrt{3}}\right) = \frac{1}{2-\frac{1}{\sqrt{3}}} + \frac{1}{2+\frac{1}{\sqrt{3}}} \\
            &= \frac{\left(2+\frac{1}{\sqrt{3}}\right)+\left(2-\frac{1}{\sqrt{3}}\right)}{4-\frac{1}{3}} = \frac{4}{\frac{11}{3}} = \mathbf{\frac{12}{11}}
            \end{aligned}$$
            <em>（对照参考：精确值 $\ln 3\approx 1.0986$，$\frac{12}{11}\approx 1.0909$，仅用 2 个节点误差仅 $0.0077$！）</em></p>
            <p><strong>第三步：推导并计算理论误差上界</strong><br/>
            两点 Gauss-Legendre 公式在 $[-1,1]$ 上的截断误差公式为：
            $$E_2(g) = \frac{2^5(2!)^4}{5\cdot(4!)^3}g^{(4)}(\eta) = \frac{1}{135}g^{(4)}(\eta),\qquad \eta\in(-1,1)$$
            <em>（考场速推系数 $\frac{1}{135}$：令 $g(t)=t^4$，精确值 $\frac{2}{5}$，求积值 $\frac{1}{9}+\frac{1}{9}=\frac{2}{9}$，故 $\frac{R[t^4]}{4!}=\frac{8/45}{24}=\frac{1}{135}$！）</em><br/>
            计算 4 阶导数：$g(t)=(t+2)^{-1} \implies g^{(4)}(t)=\dfrac{4!}{(t+2)^5}=\dfrac{24}{(t+2)^5}$。<br/>
            当 $\eta\in[-1,1]$ 时，分母在 $\eta=-1$ 处最小，故 $\max_{[-1,1]}|g^{(4)}(t)| = \dfrac{24}{(-1+2)^5} = 24$，从而理论误差上界为：
            $$\mathbf{|E_2(g)| \le \frac{1}{135}\times 24 = \frac{8}{45}}$$</p>`,
          rubric: ['正确作区间变换化为 ∫_{-1}^1 1/(t+2)dt（1.5分）', '正确写出两点 GL 节点 ±1/√3 与系数 1 并算得 12/11（3分）', '正确写出 2 点 GL 误差公式 (1/135)g^(4)(η) 并求得上界 8/45（2.5分）']
        },
        {
          id: 'em2-s6', type: 'short', label: '大题 6（7分 · Ch7 发散迭代判别与松弛加速起死回生）', score: 7, tags: ['松弛加速法', '局部收敛'],
          question: R`已知非线性方程 $x^3 - 2x - 5 = 0$ 在区间 $[2, 2.1]$ 内有唯一实根 $x^*$。<br/>
          (1) 判断简单迭代格式 $x^{(k+1)}=\varphi(x^{(k)})=\dfrac{(x^{(k)})^3 - 5}{2}$ 在 $x^*$ 附近的收敛性；<br/>
          (2) 利用松弛加速法构造新迭代格式 $\psi(x)=\dfrac{\varphi(x)-wx}{1-w}$，选取一个具体的整数松弛因子 $w$，使新迭代格式在 $[2, 2.1]$ 附近快速收敛，并给出严格证明。`,
          hint: R`在 $[2, 2.1]$ 上 $\varphi'(x)=\frac{3}{2}x^2\in[6, 6.615]$，取整数 $w=6$ 可使 $|\psi'(x)|=\left|\frac{12-3x^2}{10}\right| \le 0.123 \ll 1$！`,
          solution: R`
            <p><strong>(1) 判断原简单迭代法的收敛性</strong><br/>
            对 $\varphi(x)=\dfrac{x^3-5}{2}$ 求导得 $\varphi'(x)=\dfrac{3}{2}x^2$。<br/>
            因 $x^*\in[2, 2.1]$，故在含根区间 $[2, 2.1]$ 上：
            $$\varphi'(x) = \frac{3}{2}x^2 \in \left[\frac{3}{2}\times 4,\; \frac{3}{2}\times 4.41\right] = [6,\; 6.615]$$
            特别地，$|\varphi'(x^*)| \ge 6 > 1$。由局部收敛性定理可知，<strong>原简单迭代格式发散</strong>。</p>
            <p><strong>(2) 用松弛加速法构造收敛格式并证明</strong><br/>
            按松弛加速公式构造 $\psi(x)=\dfrac{\varphi(x)-wx}{1-w}\;(w\neq 1)$，其导数为：
            $$\psi'(x) = \frac{\varphi'(x) - w}{1 - w}$$
            要使 $|\psi'(x^*)| \lt 1$，需 $-1 \lt \dfrac{\varphi'(x^*)-w}{1-w} \lt 1$。因 $\varphi'(x^*)\in[6,6.615] > 1$，取 $w > 1$（此时 $1-w \lt 0$），解不等式得：
            $$w > \frac{1+\varphi'(x^*)}{2} \approx 3.81$$
            为使 $|\psi'(x^*)|$ 尽可能接近 $0$ 且手算简洁，选取整数 <strong>$\mathbf{w = 6}$</strong>，代入得新迭代格式：
            $$\psi(x) = \frac{\frac{x^3-5}{2} - 6x}{1 - 6} = \mathbf{\frac{12x + 5 - x^3}{10}}$$
            即 $x^{(k+1)} = \dfrac{12x^{(k)} + 5 - (x^{(k)})^3}{10}$。<br/>
            <strong>收敛性证明</strong>：计算 $\psi'(x) = \dfrac{12 - 3x^2}{10}$。对任意 $x\in[2, 2.1]$：
            • $\psi'(2) = \dfrac{12-12}{10} = 0$；<br/>
            • $\psi'(2.1) = \dfrac{12 - 3\times 4.41}{10} = \dfrac{12 - 13.23}{10} = -0.123$。<br/>
            因 $\psi'(x)$ 在 $[2, 2.1]$ 单调递减，故对所有 $x\in[2,2.1]$ 恒有 $|\psi'(x)| \le 0.123 \lt 1$（特别地 $|\psi'(x^*)| \lt 0.123 \ll 1$）。由局部收敛定理（定理 7.1.2），<strong>新迭代格式在 $x^*$ 附近快速局部收敛</strong>！</p>`,
          rubric: ['算出 φ\'(x)=(3/2)x²≥6>1 并判定原迭代发散（2分）', '正确写出松弛格式 ψ(x)=(φ(x)-wx)/(1-w) 并给出合适整数 w（如 w=6 或 w=7）（2.5分）', '化简新格式并严格证得 |ψ\'(x*)|<1（如 ≤0.123<1）得出收敛结论（2.5分）']
        },
        {
          id: 'em2-s7', type: 'short', label: '大题 7（7分 · Ch9 待定系数构造 2 阶隐式多步法 BDF2 与稳定域）', score: 7, tags: ['ODE待定系数法', '绝对稳定域'],
          question: R`考察线性两步隐式格式 $y_{n+1} = a y_n + b y_{n-1} + c h f_{n+1}$。<br/>
          (1) 用 Taylor 展开待定系数法确定常数 $a, b, c$，使该格式达到最高阶数（2 阶），并写出其局部截断误差主项；<br/>
          (2) 将该格式应用于模型方程 $y'=\lambda y\;(\lambda \lt 0,\; \bar{h}=\lambda h)$，写出其特征多项式，并验证该格式对<strong>一切 $\bar{h} \lt 0$ 均绝对稳定</strong>。`,
          hint: R`在 $t_n$ 处作 Taylor 展开得 $a+b=1,\; -b+c=1,\; \frac{b}{2}+c=\frac{1}{2}$，解出经典 BDF2 格式 $a=\frac{4}{3}, b=-\frac{1}{3}, c=\frac{2}{3}$！`,
          solution: R`
            <p><strong>(1) Taylor 展开待定系数求 $a, b, c$ 与局部截断误差</strong><br/>
            定义局部截断误差 $R_{n+1} = y(t_{n+1}) - a y(t_n) - b y(t_{n-1}) - c h y'(t_{n+1})$。将各项在 $t_n$ 处按 Taylor 公式展开至 $h^3$ 项：<br/>
            • $y(t_{n+1}) = y + hy' + \dfrac{h^2}{2}y'' + \dfrac{h^3}{6}y''' + O(h^4)$<br/>
            • $y(t_{n-1}) = y - hy' + \dfrac{h^2}{2}y'' - \dfrac{h^3}{6}y''' + O(h^4)$<br/>
            • $hy'(t_{n+1}) = hy' + h^2 y'' + \dfrac{h^3}{2}y''' + O(h^4)$<br/>
            代入 $R_{n+1}$ 并令 $1,\; h,\; h^2$ 的系数均为 $0$：
            $$\begin{cases}1 - a - b = 0,\\ 1 + b - c = 0,\\ \dfrac{1}{2} - \dfrac{b}{2} - c = 0.\end{cases}$$
            由后两式相减消去 $c$：$\dfrac{1}{2} + \dfrac{3}{2}b = 0 \implies b = -\dfrac{1}{3}$；回代得 $a = 1 - b = \dfrac{4}{3}$，$c = 1 + b = \dfrac{2}{3}$。<br/>
            即经典二阶向后差分格式（BDF2）：
            $$\mathbf{y_{n+1} = \frac{4}{3}y_n - \frac{1}{3}y_{n-1} + \frac{2}{3}h f_{n+1}}$$
            计算 $h^3$ 项系数：
            $$\frac{1}{6} - b\!\left(-\frac{1}{6}\right) - c\cdot\frac{1}{2} = \frac{1}{6} + \frac{1}{18} - \frac{1}{3} = -\frac{2}{9}$$
            故局部截断误差主项为 $\mathbf{R_{n+1} = -\dfrac{2}{9}h^3 y'''(t_n) + O(h^4)}$（2 阶精度）。</p>
            <p><strong>(2) 特征多项式与绝对稳定性验证</strong><br/>
            代入模型方程 $f_{n+1}=\lambda y_{n+1}$ 并令 $\bar{h}=\lambda h \lt 0$，整理得差分方程：
            $$\left(1 - \frac{2}{3}\bar{h}\right)y_{n+1} - \frac{4}{3}y_n + \frac{1}{3}y_{n-1} = 0$$
            对应特征多项式为：
            $$\mathbf{\pi(\xi;\bar{h}) = (3 - 2\bar{h})\xi^2 - 4\xi + 1 = 0}$$
            令 $u = -\bar{h} > 0$，方程化为 $(3+2u)\xi^2 - 4\xi + 1 = 0$，求根公式得：
            $$\xi_{1,2} = \frac{2 \pm \sqrt{1 - 2u}}{3 + 2u}$$
            分两种情形验证 $|\xi_{1,2}| \lt 1$：<br/>
            ① 当 $0 \lt u \le \dfrac{1}{2}$ 时，两根为正实数，且最大根 $\xi_1 = \dfrac{2+\sqrt{1-2u}}{3+2u} \lt \dfrac{2+1}{3+0} = 1$；<br/>
            ② 当 $u > \dfrac{1}{2}$ 时，两根为共轭复根，其模平方满足 $|\xi_{1,2}|^2 = \dfrac{1}{3+2u} \lt \dfrac{1}{4} \lt 1$。<br/>
            综上，对一切 $\bar{h} \lt 0$ 均有 $|\xi_{1,2}| \lt 1$，故该格式在<strong>整个负实轴 $(-\infty, 0)$ 上均绝对稳定</strong>（特别适合刚性方程）！</p>`,
          rubric: ['正确展开并列方程解出 a=4/3, b=-1/3, c=2/3（3分）', '正确算出局部截断误差主项 -(2/9)h³y\'\'\'(t_n)（1.5分）', '正确写出特征多项式并分实根/复根证得对一切 hbar<0 均有 |ξ|<1（2.5分）']
        }
      ]
    }
  );
})();

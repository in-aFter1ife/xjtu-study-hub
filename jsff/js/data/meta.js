/* ============================================================
   课程元数据、每日2h双轨计划、必背公式卡、闭卷纯手算秘籍
   ============================================================ */
(function () {
  const R = String.raw;

  window.JSFF_COURSE.meta = {
    courseTitle: '计算方法（西安交通大学 · 马军版）',
    textbook: '李乃成、梅立泉《数值分析》（科学出版社，2011）',

    plans: {
      standard24: [
        { day: 'Day 1', title: '第 1 章 绪论（全章通关）', tasks: '误差四类、有效数字判别、浮点数系 F(β,t,L,U) 计数与溢出、浮点运算四原则与改写、条件数与稳定性（2h）', route: 'ch-1' },
        { day: 'Day 2', title: '第 2 章（上）Gauss 消去法与列主元', tasks: '顺序 Gauss 消去、运算量 O(n³)、顺利执行 3 条件（顺序主子式/对称正定/严格对角占优）、列主元稳定性（2h）', route: 'ch-2' },
        { day: 'Day 3', title: '第 2 章（中）LU / LDU / LDLᵀ / Cholesky 与追赶法', tasks: '精练 Doolittle A=LU 逐行逐列手算（含 5×5 真题）、改进平方根法 LDLᵀ、追赶法及矩阵分解四大应用（2h）', route: 'ch-2' },
        { day: 'Day 4', title: '第 2 章（下）范数、谱半径、条件数与扰动分析', tasks: '向量/矩阵 1,2,∞,F 范数与相容性、条件数计算、病态方程组判别与改善 + 第 2 章通关自测（2h）', route: 'ch-2' },
        { day: 'Day 5', title: '第 3 章（上）三种基本迭代法与矩阵分裂', tasks: '向量/矩阵序列极限、熟记课程记号 A=D-E-F，熟写 Jacobi / Gauss-Seidel / SOR 分量式与矩阵式（2h）', route: 'ch-3' },
        { day: 'Day 6', title: '第 3 章（下）收敛性判定定理群与共轭梯度法', tasks: '吃透 TH3.3.1–3.3.2、推论 3.3.1–3.3.4（含参 a 讨论必考大题！）、共轭梯度法等价定理 3.4.1 与公式（2h）', route: 'ch-3' },
        { day: 'Day 7', title: '阶段复盘（Ch1–Ch3 线性代数块）', tasks: '重算 3 套真题中全部第 1–3 章填空与大题（重点手算两道 5×5 LU 分解和含参收敛性），整理错题本（2h）', route: 'exams' },
        { day: 'Day 8', title: '第 4 章（上）多项式插值与 Lagrange 插值', tasks: '存在唯一性 TH4.1.1、截断误差 TH4.1.2、Lagrange 基函数四大性质与恒等式填空秒杀技巧（2h）', route: 'ch-4' },
        { day: 'Day 9', title: '第 4 章（中）Newton 差商与 Hermite 重节点插值', tasks: '差商六大性质 4.3.1–4.3.6（高阶差商秒杀！）、重节点差商表构造 Hermite 插值（必考 7 分大题）（2h）', route: 'ch-4' },
        { day: 'Day 10', title: '第 4 章（下）龙格现象、分段插值与三次样条', tasks: '分段一次/二次误差界、三次样条定义 4.6.1、大 M 法三弯矩方程组、内节点 C² 待定系数 a,b 填空秒杀（2h）', route: 'ch-4' },
        { day: 'Day 11', title: '第 5 章（上）函数内积、范数与常用正交多项式', tasks: '离散/连续内积、正交多项式性质 5.1.1–5.1.3（三项递推）、熟背 Legendre / Chebyshev / Laguerre / Hermite（2h）', route: 'ch-5' },
        { day: 'Day 12', title: '第 5 章（下）最优平方逼近与最小二乘拟合', tasks: '法方程 GᵀGc=Gᵀy 离散拟合、连续最优平方逼近（一题三解：法方程 / 递推正交 / Legendre 换元 + 奇偶秒杀）（2h）', route: 'ch-5' },
        { day: 'Day 13', title: '阶段复盘（Ch4–Ch5 逼近论块）', tasks: '集中刷透 3 套真题中第 4–5 章全部填空与大题（差商、样条系数、Hermite、连续平方逼近），巩固手算（2h）', route: 'exams' },
        { day: 'Day 14', title: '第 6 章（上）Newton-Cotes、复化求积与 Romberg', tasks: '梯形/Simpson/Cotes 公式误差与代数精度、复化收敛阶、自动变步长事后误差估计、Romberg 加速表（2h）', route: 'ch-6' },
        { day: 'Day 15', title: '第 6 章（中）待定系数法、广义 Peano 与 Gauss 求积', tasks: '待定系数法求最高代数精度、广义 Peano 求截断误差、Gauss 型求积定理 TH6.2.2–6.2.5 与四大 Gauss 公式（2h）', route: 'ch-6' },
        { day: 'Day 16', title: '第 6 章（下）数值积分稳定性与数值微分', tasks: '求积稳定性、两点/三点数值微分公式与误差、Taylor 展开待定系数法与 Richardson 外推求导（2h）', route: 'ch-6' },
        { day: 'Day 17', title: '第 7 章（上）二分法、简单迭代与收敛定理', tasks: '二分法误差估计、不动点与压缩映像 TH7.1.1、局部收敛 TH7.1.2、构造两个收敛简单迭代并证明（必考大题）（2h）', route: 'ch-7' },
        { day: 'Day 18', title: '第 7 章（下）牛顿法、弦割法、收敛阶与松弛加速', tasks: '牛顿法/简化牛顿/弦割法、收敛阶 TH7.1.7、松弛加速 ψ(x)=(φ-wx)/(1-w) 起死回生、Aitken 加速、方程组牛顿法（2h）', route: 'ch-7' },
        { day: 'Day 19', title: '第 8 章 矩阵特征值与特征向量（高性价比全拿）', tasks: '基本性质 8.1.1–8.1.5、乘幂法规范化（记住 m_k 带符号！）、收敛率与原点位移、反幂法（1.5h 稳拿 6 分）', route: 'ch-8' },
        { day: 'Day 20', title: '第 9 章（上）ODE 基础公式、Adams 与待定系数法', tasks: '存在唯一性 TH9.0.1、Euler/后退Euler/中点/梯形/Simpson 误差、Adams 显隐式、统一线性多步法与待定系数法（2h）', route: 'ch-9' },
        { day: 'Day 21', title: '第 9 章（下）绝对稳定性、预测校正、RK4 与高阶化一阶', tasks: '特征多项式与绝对稳定域（中点法永不绝对稳定！）、Heun/ABM4/Milne-Simpson、标准四级四阶 RK4 向量写法（2h）', route: 'ch-9' },
        { day: 'Day 22', title: '模拟实战 1：真题卷一（严格闭卷 120 分钟）', tasks: '不看答案、不用计算器，完整手算卷一（P37–P40），对照采分点逐题批改并收集错题（2h）', route: 'exams' },
        { day: 'Day 23', title: '模拟实战 2：真题卷二 & 卷三核心题演练', tasks: '闭卷限时演练卷二（P41–P44）与卷三（P45–P48），重点检验 5×5 LU、含参收敛性、松弛加速、RK4 格式（2h）', route: 'exams' },
        { day: 'Day 24', title: '考前总攻：必背公式默写 + 错题本清零', tasks: '用「必背公式 & 手算秘籍」页完整默写 9 章核心公式，二刷清空错题本，睡饱上考场稳拿高分！（2h）', route: 'formulas' }
      ],
      sprint14: [
        { day: 'Day 1', title: '第 1 章 绪论 + 第 8 章 特征值（先拿稳 9 分）', tasks: '有效数字/浮点数系/浮点改写 + 乘幂法与反幂法（2.5h）', route: 'ch-1' },
        { day: 'Day 2', title: '第 2 章（上）Gauss、LU、LDLᵀ 与追赶法', tasks: '重点练透 A=LU 与 LDLᵀ 手算（2.5h）', route: 'ch-2' },
        { day: 'Day 3', title: '第 2 章（下）范数条件数 + 第 3 章（上）基本迭代', tasks: '1/2/∞范数、条件数 + Jacobi/GS/SOR 矩阵格式（2.5h）', route: 'ch-3' },
        { day: 'Day 4', title: '第 3 章（下）迭代收敛性定理群与共轭梯度', tasks: '攻克含参矩阵三种迭代法收敛范围大题（2.5h）', route: 'ch-3' },
        { day: 'Day 5', title: '第 4 章（上）Lagrange、Newton 差商与 Hermite', tasks: '基函数恒等式、高阶差商秒杀、重节点差商表（2.5h）', route: 'ch-4' },
        { day: 'Day 6', title: '第 4 章（下）分段插值与三次样条', tasks: '分段误差、三次样条内节点连续求 a,b 与三弯矩方程（2.5h）', route: 'ch-4' },
        { day: 'Day 7', title: '第 5 章 函数最优逼近（全章）', tasks: '正交多项式递推、离散最小二乘、连续最优平方逼近（2.5h）', route: 'ch-5' },
        { day: 'Day 8', title: '第 6 章（上）Newton-Cotes、复化与 Romberg', tasks: '梯形/Simpson/Cotes 误差、变步长误差估计、Romberg（2.5h）', route: 'ch-6' },
        { day: 'Day 9', title: '第 6 章（下）待定系数、Gauss 求积与数值微分', tasks: '广义 Peano 误差、2/3点 Gauss-Legendre、三点数值微分（2.5h）', route: 'ch-6' },
        { day: 'Day 10', title: '第 7 章 非线性方程（组）迭代法（全章）', tasks: '压缩映像证明、牛顿法极限、收敛阶判定、松弛加速（2.5h）', route: 'ch-7' },
        { day: 'Day 11', title: '第 9 章 常微分方程数值解法（全章）', tasks: '各公式局部误差、待定系数法、稳定域、高阶化一阶写 RK4（2.5h）', route: 'ch-9' },
        { day: 'Day 12', title: '闭卷模考：真题卷一 + 真题卷二', tasks: '限时手算并逐题核对采分点（2.5h）', route: 'exams' },
        { day: 'Day 13', title: '闭卷模考：真题卷三 + 错题清零', tasks: '重点补漏易错计算步骤（2.5h）', route: 'exams' },
        { day: 'Day 14', title: '必背公式卡终极默写与手算秘籍复盘', tasks: '全书公式与结论速览过一遍，信心满满进考场（2h）', route: 'formulas' }
      ]
    },

    mentalMathTips: [
      {
        title: '1. 5×5 LU 分解“行和校验”绝杀技',
        body: R`观察真题卷二、卷三两道 5×5 大题：先心算一下 $A$ 每一行的元素之和，如果恰好等于 $b$ 的对应分量（如卷二第 1 行 $1+2+3+4+5=15=b_1$），那么<strong>最终解一定是 $x=(1,1,1,1,1)^T$</strong>！分解完 $L,U$ 后，顺手抽验矩阵乘积 $LU$ 的右下角元素 $a_{nn}$，10 秒就能抓出全部手算笔误。`
      },
      {
        title: '2. 连续最优平方逼近“对称区间奇偶秒杀”',
        body: R`遇到 $[-1,1]$ 上的最优平方逼近（或 $[0,1]$ 上令 $t=2x-1$ 换元到 $[-1,1]$），<strong>奇函数配偶基内积必为 0，偶函数配奇基内积必为 0</strong>！比如卷二大题 $\sin(2\pi x)$ 在 $[0,1]$ 关于 $x=1/2$ 是奇函数，立刻知道二次项系数 $c=0$，省去 80% 解三阶病态 Hilbert 方程组的计算量！`
      },
      {
        title: '3. 全程保留分数，绝不提前化小数',
        body: R`闭卷无计算器时，切忌在中间步骤把 $\frac{1}{3}, \frac{1}{7}, \frac{\sqrt{3}}{3}$ 化成小数（既慢又累计误差）。Gauss-Legendre 节点 $\pm\frac{\sqrt{3}}{3}$、牛顿法前两步 $x_1=\frac{3}{2}, x_2=\frac{47}{35}$、乘幂法规范化 $z_1=(1, -\frac{33}{2012})^T$ 全部保留最简分数，既精准又最快。`
      },
      {
        title: '4. 牢记 5 个无计算器高频估算常数',
        body: R`偶尔需判断导数绝对值 $|\varphi'(x)| \lt 1$ 或估计大小，背熟这 5 个数够用全场：$\sqrt{2}\approx 1.414,\; \sqrt{3}\approx 1.732,\; \pi\approx 3.142,\; e\approx 2.718,\; \ln 2\approx 0.693$（以及 $2^{0.5}\approx 1.414,\; \ln 2  \lt  0.7$，证 $2^x-5x+1=0$ 收敛时极好用！）。`
      },
      {
        title: '5. 高次多项式的低次插值 & 差商 10 秒秒杀',
        body: R`看到 $f(x)=2022x^5+x^3+12x+3$ 以 $-2,-1,0,1,2$ 为节点求 $L_4(x)$，<strong>千万别傻算 5 个 Lagrange 基函数</strong>！利用唯一性直接减掉最高次余项：$f(x)-L_4(x)=2022\cdot x(x^2-1)(x^2-4)$，10 秒写出 $L_4(x)$！求 $n$ 次多项式的 $n$ 阶差商＝首项系数，$n+1$ 阶以上差商＝$0$！`
      },
      {
        title: '6. 乘幂法/反幂法 $m_k$ 符号陷阱 & 矩阵行/列范数口诀',
        body: R`① 矩阵范数口诀：<strong>“1 竖（列和最大），∞ 横（行和最大）”</strong>，绝不记反！<br/>② 乘幂法每步取 $m_k=\max(y_k)$ 指<strong>按绝对值最大的分量且必须带原符号</strong>（如 $(-2012, 33)^T$ 取 $m_1=-2012$），再算 $z_1=y_1/m_1$。`
      }
    ],

    formulaCards: [
      {
        title: '第 1 章 绪论：误差与浮点数系',
        route: 'ch-1',
        content: R`
          <ul>
            <li><strong>有效数字判据</strong>：若 $x=\pm 0.d_1d_2\cdots\times 10^l$，$\tilde{x}=\pm 0.d_1\cdots\tilde{d}_t\times 10^l$ 满足 $|x-\tilde{x}|\le \frac{1}{2}\times 10^{l-t}$，则 $\tilde{x}$ 有 $t$ 位有效数字。（数近似数位数口诀：从<strong>第一个非零数字</strong>起数到末尾所有数字，含末尾零！）</li>
            <li><strong>浮点数系 $F(\beta,t,L,U)$</strong>：总数 $= 2(\beta-1)\beta^{t-1}(U-L+1)+1$；最小正数(下溢界) $fl_{\min}=\beta^{L-1}$；最大正数(上溢界) $fl_{\max}=\beta^U(1-\beta^{-t})$；相对精度 $|\delta(x)|\le\frac{1}{2}\beta^{-(t-1)}$。</li>
            <li><strong>浮点运算四原则</strong>：防小数作除数；防大数吃小数；<strong>防相近数相减</strong>（分子有理化 / 韦达定理 / 裂项相消）；简化运算步数（秦九韶算法）。</li>
            <li><strong>单变量条件数</strong>：$\mathrm{cond}(f)\approx \left|x\frac{f'(x)}{f(x)}\right|$；总纲：<strong>良态问题 + 稳定算法 $\to$ 可靠结果</strong>。</li>
          </ul>`
      },
      {
        title: '第 2 章 解线性方程组的直接法',
        route: 'ch-2',
        content: R`
          <ul>
            <li><strong>Gauss 消去顺利执行 3 条件</strong>：① 充要：各阶顺序主子式 $D_k\neq 0$；② 充分：对称正定；③ 充分：严格对角占优（$|a_{ii}|>\sum_{j\neq i}|a_{ij}|$）。运算量 $\frac{1}{3}n^3+n^2-\frac{n}{3}=O(n^3)$。</li>
            <li><strong>Doolittle $A=LU$ 分解</strong>（先算 $U$ 第 $i$ 行，再算 $L$ 第 $i$ 列，$l_{ii}=1$）：
              $$u_{ij}=a_{ij}-\sum_{k=1}^{i-1}l_{ik}u_{kj}\;(j\ge i),\qquad l_{ki}=\frac{1}{u_{ii}}\left(a_{ki}-\sum_{t=1}^{i-1}l_{kt}u_{ti}\right)\;(k>i)$$
              分解后先解 $Ly=b$，再解 $Ux=y$；行列式 $\det(A)=u_{11}u_{22}\cdots u_{nn}$。</li>
            <li><strong>对称阵 $A=LDL^T$（改进平方根法）</strong>：$d_k=a_{kk}-\sum_{p=1}^{k-1}l_{kp}^2 d_p$，$l_{ik}=\frac{1}{d_k}(a_{ik}-\sum_{p=1}^{k-1}l_{ip}l_{kp}d_p)$，无开方，运算量约 $\frac{1}{6}n^3$。</li>
            <li><strong>追赶法（三对角 $O(n)$）</strong>：$u_1=b_1,\; l_i=a_i/u_{i-1},\; u_i=b_i-l_ic_{i-1}$；追 $y_i=d_i-l_iy_{i-1}$；赶 $x_i=(y_i-c_ix_{i+1})/u_i$。</li>
            <li><strong>范数与条件数</strong>：$\|x\|_1=\sum|x_i|,\; \|x\|_2=\sqrt{\sum x_i^2},\; \|x\|_\infty=\max|x_i|$；$\|A\|_1=\max_j\sum_i|a_{ij}|$（列和最大），$\|A\|_\infty=\max_i\sum_j|a_{ij}|$（行和最大），$\|A\|_2=\sqrt{\lambda_{\max}(A^TA)}$；$\rho(A)=\max|\lambda_i|\le\|A\|$；$\mathrm{cond}_p(A)=\|A\|_p\|A^{-1}\|_p$。</li>
          </ul>`
      },
      {
        title: '第 3 章 解线性方程组的迭代法',
        route: 'ch-3',
        content: R`
          <ul>
            <li><strong>矩阵分裂（严守课程记号 $A=D-E-F$）</strong>：$D$ 为对角阵，$E$ 为严格下三角取负号，$F$ 为严格上三角取负号。</li>
            <li><strong>三种迭代矩阵</strong>：
              Jacobi：$B_J=D^{-1}(E+F)=I-D^{-1}A,\; g=D^{-1}b$；<br/>
              Gauss-Seidel：$B_{GS}=(D-E)^{-1}F,\; g=(D-E)^{-1}b$；<br/>
              SOR：$B_\omega=(D-\omega E)^{-1}[(1-\omega)D+\omega F],\; g=\omega(D-\omega E)^{-1}b$。</li>
            <li><strong>收敛判据五连击</strong>：
              ① <strong>TH 3.3.1（充分）</strong>：$\|B\| \lt 1$，且 $\|x^*-x^{(k)}\|\le\frac{\|B\|}{1-\|B\|}\|x^{(k)}-x^{(k-1)}\|\le\frac{\|B\|^k}{1-\|B\|}\|x^{(1)}-x^{(0)}\|$；<br/>
              ② <strong>TH 3.3.2（充要）</strong>：$B^k\to 0 \iff \rho(B) \lt 1$；<br/>
              ③ <strong>推论 3.3.1（必要）</strong>：SOR 收敛必有 $0 \lt \omega \lt 2$；<br/>
              ④ <strong>推论 3.3.2</strong>：严格对角占优 $\implies$ Jacobi、GS、SOR($0 \lt \omega\le 1$) 均收敛；<br/>
              ⑤ <strong>推论 3.3.3 &amp; 3.3.4</strong>：$A$ 对称正定 $\implies$ SOR 收敛 $\iff 0 \lt \omega \lt 2$（故 GS 必收敛）；Jacobi 收敛 $\iff 2D-A$ 对称正定！</li>
            <li><strong>共轭梯度法（TH 3.4.1）</strong>：$A$ 对称正定 $\implies Ax^*=b \iff f(x^*)=\min(\frac{1}{2}x^TAx-b^Tx)$，无舍入误差最多 $n$ 步终止。</li>
          </ul>`
      },
      {
        title: '第 4 章 插值法',
        route: 'ch-4',
        content: R`
          <ul>
            <li><strong>截断误差（TH 4.1.2）</strong>：$R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}\pi_{n+1}(x)=f[x_0,\dots,x_n,x]\pi_{n+1}(x)$。</li>
            <li><strong>Lagrange 基函数性质</strong>：$l_i(x_j)=\delta_{ij}$；$\sum_{i=0}^n l_i(x)\equiv 1$；更一般地，对任意次数 $\le n$ 的多项式 $P(x)$，有 $\sum_{i=0}^n P(x_i)l_i(x)\equiv P(x)$（填空题神级秒杀！）。</li>
            <li><strong>差商六大性质</strong>：① $f[x_0,\dots,x_n]=\sum_{i=0}^n\frac{f(x_i)}{\omega'(x_i)}$；② 对称性（与次序无关）；③ $f[x_0,\dots,x_k]=\frac{f^{(k)}(\xi)}{k!}$；④ <strong>重节点差商</strong> $f[\underbrace{x_i,\dots,x_i}_{k+1个}]=\frac{f^{(k)}(x_i)}{k!}$；⑤ 差商求导 $\frac{d}{dx}f[x_0,\dots,x_{k-1},x]=\frac{f^{(k+1)}(\xi)}{(k+1)!}$；⑥ $n$ 次多项式 $n$ 阶差商为常数（首项系数），更高阶为 $0$。</li>
            <li><strong>分段插值误差</strong>：分段线性 $E(g_1)\le\frac{1}{8}M_2 h^2$；分段二次 $E(g_2)\le\frac{1}{12}M_3 h^3$；分段三次 Hermite $|R_{3,i}|\le\frac{1}{384}M_4 h^4$。</li>
            <li><strong>三次样条</strong>：每段三次多项式 + 全体节点满足 $S(x_i)=y_i$ + 内节点处 $S, S', S''$ 连续（填空求 $a,b$ 直接列内节点 3 个连续方程！）；三弯矩方程 $\mu_i M_{i-1}+2M_i+\lambda_i M_{i+1}=6y[x_{i-1},x_i,x_{i+1}]$。</li>
          </ul>`
      },
      {
        title: '第 5 章 函数最优逼近',
        route: 'ch-5',
        content: R`
          <ul>
            <li><strong>三项递推（首一正交多项式，性质 5.1.3）</strong>：$g_0=1,\; g_1=x-\frac{(x,1)}{(1,1)},\; g_{k+1}=(x-b_k)g_k-c_k g_{k-1}$，其中 $b_k=\frac{(xg_k,g_k)}{(g_k,g_k)},\; c_k=\frac{(g_k,g_k)}{(g_{k-1},g_{k-1})}$。</li>
            <li><strong>四大经典正交多项式速查</strong>：
              <table class="data-table">
                <thead><tr><th>名称</th><th>区间</th><th>权函数 $\omega(x)$</th><th>前 3 项</th><th>$(g_k,g_k)$</th></tr></thead>
                <tbody>
                  <tr><td>Legendre $P_k$</td><td>$[-1,1]$</td><td>$1$</td><td>$1,\; x,\; \frac{1}{2}(3x^2-1)$</td><td>$\frac{2}{2k+1}$</td></tr>
                  <tr><td>Chebyshev $T_k$</td><td>$[-1,1]$</td><td>$\frac{1}{\sqrt{1-x^2}}$</td><td>$1,\; x,\; 2x^2-1$</td><td>$\pi(k=0),\; \frac{\pi}{2}(k\ge 1)$</td></tr>
                  <tr><td>Laguerre $L_k$</td><td>$[0,\infty)$</td><td>$e^{-x}$</td><td>$1,\; 1-x,\; x^2-4x+2$</td><td>$(k!)^2$</td></tr>
                  <tr><td>Hermite $H_k$</td><td>$(-\infty,\infty)$</td><td>$e^{-x^2}$</td><td>$1,\; 2x,\; 4x^2-2$</td><td>$2^k k!\sqrt{\pi}$</td></tr>
                </tbody>
              </table>
            </li>
            <li><strong>法方程（正规方程组）</strong>：$\sum_{j=0}^n c_j(\phi_k,\phi_j)=(\phi_k,f)$；离散等权写成 $G^T G c = G^T y$；正交基直接对角化 $c_k=\frac{(g_k,f)}{(g_k,g_k)}$。</li>
          </ul>`
      },
      {
        title: '第 6 章 数值积分与数值微分',
        route: 'ch-6',
        content: R`
          <ul>
            <li><strong>Newton-Cotes 必背表</strong>：
              梯形：$T=\frac{b-a}{2}[f(a)+f(b)],\; R=-\frac{h^3}{12}f''(\eta),\; m=1$，复化误差 $-\frac{b-a}{12}h^2f''(\eta)$（2阶）；<br/>
              中矩形：$M=(b-a)f(\frac{a+b}{2}),\; R=\frac{(b-a)^3}{24}f''(\eta),\; m=1$；<br/>
              Simpson：$S=\frac{b-a}{6}[f(a)+4f(\frac{a+b}{2})+f(b)],\; R=-\frac{h^5}{90}f^{(4)}(\eta)=-\frac{(b-a)^5}{2880}f^{(4)}(\eta),\; m=3$，复化误差 $-\frac{b-a}{2880}h^4f^{(4)}(\eta)$（4阶）；<br/>
              Cotes：$m=5$，复化 6 阶。</li>
            <li><strong>变步长事后误差 &amp; Romberg 加速</strong>：$I-T_{2n}\approx\frac{1}{3}(T_{2n}-T_n)$，$I-S_{2n}\approx\frac{1}{15}(S_{2n}-S_n)$，$I-C_{2n}\approx\frac{1}{63}(C_{2n}-C_n)$；$S_n=\frac{4T_{2n}-T_n}{3},\; C_n=\frac{16S_{2n}-S_n}{15},\; R_n=\frac{64C_{2n}-C_n}{63}$。</li>
            <li><strong>Gauss 型求积核心</strong>：$n+1$ 个节点最高代数精度 $m=2n+1$（当且仅当节点是 $n+1$ 次正交多项式零点），求积系数 $A_i>0$（数值稳定）。<br/>
              常用两点 Gauss-Legendre：$\int_{-1}^1 f(x)dx\approx f(-\frac{\sqrt{3}}{3})+f(\frac{\sqrt{3}}{3})$，$m=3$，$R=\frac{1}{135}f^{(4)}(\eta)$。<br/>
              <strong>填空秒杀</strong>：用 $k$ 点 Gauss 公式积次数 $\le 2k-1$ 的多项式，<strong>截断误差严格为 0</strong>！</li>
            <li><strong>中心差分数值微分</strong>：$f'(x)\approx\frac{f(x+h)-f(x-h)}{2h},\; E=-\frac{h^2}{6}f'''(\xi)$（$m=2$）；$f''(x)\approx\frac{f(x+h)-2f(x)+f(x-h)}{h^2},\; E=-\frac{h^2}{12}f^{(4)}(\xi)$（$m=3$！因为对 $x^3$ 也精确成立）。</li>
          </ul>`
      },
      {
        title: '第 7 章 非线性方程（组）的迭代解法',
        route: 'ch-7',
        content: R`
          <ul>
            <li><strong>二分法误差</strong>：$|x^*-x_k|\le\frac{b_0-a_0}{2^{k+1}}$（线性收敛，总是收敛）。</li>
            <li><strong>简单迭代收敛（TH 7.1.1 压缩映像）</strong>：① 闭区间自映射 $\varphi([a,b])\subset[a,b]$；② $|\varphi'(x)|\le L \lt 1$。误差估计 $|x^*-x_k|\le\frac{L}{1-L}|x_k-x_{k-1}|\le\frac{L^k}{1-L}|x_1-x_0|$。</li>
            <li><strong>牛顿法</strong>：$x_{k+1}=x_k-\frac{f(x_k)}{f'(x_k)}$（单根时<strong>二阶收敛</strong>，$\lim\frac{|x_{k+1}-x^*|}{|x_k-x^*|^2}=\frac{|f''(x^*)|}{2|f'(x^*)|}$）；全局单调收敛条件 TH 7.1.4：$f(a)f(b) \lt 0,\; f'\neq 0,\; f''$ 不变号，$f(x_0)f''(x_0)>0$。</li>
            <li><strong>弦割法</strong>：$x_{k+1}=x_k-\frac{x_k-x_{k-1}}{f(x_k)-f(x_{k-1})}f(x_k)$（超线性收敛，$p=\frac{1+\sqrt{5}}{2}\approx 1.618$）；单点弦割法与简化牛顿法均为线性收敛。</li>
            <li><strong>收敛阶判定（TH 7.1.7）</strong>：$p$ 阶收敛 $\iff \varphi'(x^*)=\dots=\varphi^{(p-1)}(x^*)=0,\; \varphi^{(p)}(x^*)\neq 0$。</li>
            <li><strong>松弛加速法（必考大题！）</strong>：取 $w\approx\varphi'(x^*)$，构造 $\psi(x)=\frac{\varphi(x)-wx}{1-w}$，使 $\psi'(x^*)\approx 0$（可令发散迭代变收敛，令线性收敛变加速/二阶收敛）。</li>
            <li><strong>Aitken 加速</strong>：$\bar{x}_{k+1}=x_{k+1}-\frac{(x_{k+1}-x_k)^2}{x_{k+1}-2x_k+x_{k-1}}$。</li>
          </ul>`
      },
      {
        title: '第 8 章 矩阵特征值与特征向量的计算',
        route: 'ch-8',
        content: R`
          <ul>
            <li><strong>乘幂法（求按模最大特征值 $\lambda_1$）</strong>：选初值 $z_0$，每步算 $y_k=Az_{k-1}$ $\to$ 取绝对值最大分量（<strong>带符号！</strong>）$m_k=\max(y_k)$ $\to$ 规范化 $z_k=y_k/m_k$。则 $m_k\to\lambda_1,\; z_k\to\xi_1/\max(\xi_1)$，线性收敛，收敛率 $|\lambda_2/\lambda_1|$。</li>
            <li><strong>反幂法（求按模最小特征值 $\lambda_n$）</strong>：对 $A^{-1}$ 做乘幂法（实际中解 $Ay_k=z_{k-1}$ 或 $LU$ 分解），$m_k=\max(y_k)\to 1/\lambda_n$，$z_k=y_k/m_k\to\xi_n/\max(\xi_n)$；带位移 $A-\tilde{\lambda}_m I$ 反幂法可得 $\lambda_m\approx\tilde{\lambda}_m + 1/m_k$。</li>
          </ul>`
      },
      {
        title: '第 9 章 常微分方程数值解法',
        route: 'ch-9',
        content: R`
          <ul>
            <li><strong>五大基本公式与局部截断误差</strong>（$p$ 阶方法 $\iff R[y]=O(h^{p+1})$）：
              <table class="data-table">
                <thead><tr><th>方法</th><th>递推公式</th><th>局部截断误差 $R[y]$</th><th>阶数/类型</th><th>特征多项式 $\pi(\xi,\bar{h})$</th></tr></thead>
                <tbody>
                  <tr><td>显式 Euler</td><td>$y_{i+1}=y_i+hf_i$</td><td>$\frac{h^2}{2}y''(\xi_i)$</td><td>1阶显式</td><td>$\xi-1-\bar{h}$</td></tr>
                  <tr><td>后退 Euler</td><td>$y_{i+1}=y_i+hf_{i+1}$</td><td>$-\frac{h^2}{2}y''(\xi_i)$</td><td>1阶隐式</td><td>$\xi-1-\bar{h}\xi$</td></tr>
                  <tr><td>中点法</td><td>$y_{i+1}=y_{i-1}+2hf_i$</td><td>$\frac{h^3}{3}y'''(\xi_i)$</td><td>2阶显式(不绝对稳定)</td><td>$\xi^2-1-2\bar{h}\xi$</td></tr>
                  <tr><td>梯形法</td><td>$y_{i+1}=y_i+\frac{h}{2}(f_i+f_{i+1})$</td><td>$-\frac{h^3}{12}y'''(\xi_i)$</td><td>2阶隐式</td><td>$\xi-1-\frac{\bar{h}}{2}(\xi+1)$</td></tr>
                  <tr><td>Simpson 法</td><td>$y_{i+1}=y_{i-1}+\frac{h}{3}(f_{i-1}+4f_i+f_{i+1})$</td><td>$-\frac{h^5}{90}y^{(5)}(\xi_i)$</td><td>4阶隐式</td><td>$\xi^2-1-\frac{\bar{h}}{3}(\xi^2+4\xi+1)$</td></tr>
                </tbody>
              </table>
            </li>
            <li><strong>改进 Euler / Heun（二阶预测校正）</strong>：$p_{i+1}=y_i+hf(x_i,y_i),\; y_{i+1}=y_i+\frac{h}{2}[f(x_i,y_i)+f(x_{i+1},p_{i+1})]$；<strong>变形 Euler</strong>：$K_1=hf(x_i,y_i),\; K_2=hf(x_i+\frac{h}{2},y_i+\frac{1}{2}K_1),\; y_{i+1}=y_i+K_2$。</li>
            <li><strong>标准四级四阶 Runge-Kutta（RK4，必背必考大题！）</strong>：
              $$y_{i+1}=y_i+\frac{1}{6}(K_1+2K_2+2K_3+K_4),\quad \begin{cases}K_1=hf(x_i,y_i)\\K_2=hf(x_i+\frac{h}{2},y_i+\frac{1}{2}K_1)\\K_3=hf(x_i+\frac{h}{2},y_i+\frac{1}{2}K_2)\\K_4=hf(x_i+h,y_i+K_3)\end{cases}$$
              高阶 ODE 考法：令 $y_1=y,\; y_2=y'$ 化成一阶向量方程组 $Y'=F(x,Y)$，每个 $K_j=(K_{j1},K_{j2})^T$ 写成两分量列向量！</li>
          </ul>`
      }
    ]
  };
})();

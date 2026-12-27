/* ============================================================
   第 5 章：函数最优逼近（全 42 页 PPT + 参考书补充全覆盖）
   循序渐进精讲版
   ============================================================ */
(function () {
  const R = String.raw;

  window.JSFF_COURSE.chapters[5] = {
    id: 5,
    title: '函数最优逼近',
    subtitle: '计算方法应用 · 必考最小二乘填空 + 高频 7 分大题',
    pptPages: 42,
    examWeight: '填空 1~2 空(3~6分) + 高频 7 分连续逼近大题',
    studyHours: '4 小时（Day 11–Day 12）',
    handCalcWarning: '🔥 重点练熟：离散法方程 GᵀGc=Gᵀy、正交多项式三项递推、对称区间奇偶性秒杀积分！',
    summary: '掌握连续/离散函数内积与范数、正交多项式性质与三项递推公式、四大经典正交多项式（Legendre/Laguerre/Hermite/Chebyshev）、离散最小二乘拟合（含指数模型线性化）与连续最优平方逼近的三种构造方法。',
    prereq: R`
      <ul>
        <li><strong>分部积分速算</strong>：$\int x e^x dx = (x-1)e^x$，$\int x\sin(2\pi x)dx = -\frac{x\cos(2\pi x)}{2\pi}+\frac{\sin(2\pi x)}{4\pi^2}$。</li>
        <li><strong>对称区间奇偶积分</strong>：$\int_{-a}^a (\text{奇函数})dx = 0$，$\int_{-a}^a (\text{偶函数})dx = 2\int_0^a (\text{偶函数})dx$。</li>
      </ul>`,
    roadmap: [
      {
        step: '01 · 痛点爆发',
        title: '插值强行过所有噪点导致剧烈震荡',
        desc: '第 4 章插值要求曲线严格经过每个样本点。当真实实验数据存在测量噪声且点数较多时，高次插值会为迎合噪声而剧烈震荡。',
        pain: '痛点：数据不干净或点数太多时，“严格过点”反而是灾难！'
      },
      {
        step: '02 · 思维转向',
        title: '允许误差，追求总平方误差最小（投影直觉）',
        desc: '不再苛求曲线过每一个点，而是把函数看作“无穷维向量”，定义函数内积与 2-范数，用“点到平面垂线最短”的投影直觉寻找最佳逼近。',
        pain: R`关键桥：误差向量 $f-p^*$ 必须垂直于所有基函数 $\phi_k$！`
      },
      {
        step: '03 · 遭遇陷阱',
        title: '用普通幂基 {1, x, x²} 列法方程撞上 Hilbert 病态阵',
        desc: R`顺手拿 $\{1,x,x^2,\dots,x^n\}$ 去列连续正规方程，矩阵元恰好是 $H_{ij}=\frac{1}{i+j+1}$——著名的超级病态 Hilbert 矩阵！`,
        pain: '痛点：次数稍高时条件数急剧增大，手算繁琐且数值求解极易失真。'
      },
      {
        step: '04 · 降维打击',
        title: '引入正交多项式家族把法方程直接对角化',
        desc: '像线代里把歪斜坐标轴掰直成正交基一样，用三项递推造出两两正交的多项式（Legendre/Chebyshev/Laguerre/Hermite），法方程瞬间变成对角阵！',
        pain: R`优势：系数可直接显式计算 $c_k=(g_k,f)/(g_k,g_k)$，并为第 6 章高斯求积节点奠定基础。`
      },
      {
        step: '05 · 考场通杀',
        title: '离散最小二乘 & 连续最优平方逼近一招通吃',
        desc: '不管是表格拟合（含对数线性化）还是连续区间平方逼近，全归结为同一套正规方程框架，叠加对称奇偶性与区间换元即可稳拿高分。',
        pain: '收官：掌握法方程、三项递推、换元 Legendre 考场三板斧！'
      }
    ],
    sections: [
      {
        id: 'ch5-s1',
        title: '5.1.1 函数的内积、范数与线性子空间',
        tier: 'core',
        pptRange: 'PPT P2–P9 + 总结 P19',
        intuition: R`插值要求曲线<strong>严格穿过每个数据点</strong>（点上有噪声就会被带偏）；而函数逼近（最小二乘/平方逼近）允许不严格过点，追求<strong>整体误差平方和最小</strong>！要把“向量点积与投影”的思想推广到函数上，只需要定义<strong>函数的内积 $(f,g)$</strong>——离散就是加权求和，连续就是加权积分！`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 问题引入：为何在插值法之后还需要引入函数逼近？</div>
            <p>考虑物理实验中的弹簧伸长量测量：获取 20 组数据 $(x_i, y_i)$ 后，散点整体大致呈线性分布，但各点受读数误差影响均有微小偏离。若强行沿用第 4 章的插值方法，构造一条 19 次多项式严格穿过全部 20 个点，所得曲线将出现剧烈震荡——这种做法实质上是对测量噪声的过度拟合，而非反映真实物理规律。</p>
            <p>因此需要转向另一种逼近范式：<strong>不要求曲线严格经过每个数据点，而是追求整体上的最佳贴合</strong>。为严格刻画两个函数之间的“接近程度”，必须先为函数空间引入“长度”与“夹角”的度量工具，即本节讨论的<strong>内积</strong>与<strong>范数</strong>。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 将函数视为“无穷维向量”，自然推广出函数内积</div>
            <p>回顾线性代数中三维向量的点积运算：对 $\vec{u}=(u_1,u_2,u_3)$ 与 $\vec{v}=(v_1,v_2,v_3)$，内积定义为对应分量乘积之和：</p>
            $$\vec{u}\cdot\vec{v} = \sum_{i=1}^3 u_i v_i$$
            <p>将这一结构推广至函数 $f(x)$ 与 $g(x)$，可按离散与连续两种情形自然构造：</p>
            <ul>
              <li><strong>情况 A（离散点集 $\{x_1,\dots,x_m\}$）</strong>：将函数在 $m$ 个节点上的取值排成 $m$ 维向量 $(f(x_1),\dots,f(x_m))$。对应分量相乘再求和，若需为不同可靠度的数据点赋予不同权重，引入正权系数 $\omega_i > 0$，即得<strong>离散内积</strong>：
                $$(f, g) = \sum_{i=1}^m \omega_i f(x_i)g(x_i)$$</li>
              <li><strong>情况 B（连续区间 $[a,b]$）</strong>：区间包含无穷多个点，将求和 $\sum$ 推广为积分 $\int$，将离散权重 $\omega_i$ 推广为非负权函数 $\omega(x)\ge 0$，即得<strong>连续内积</strong>：
                $$(f, g) = \int_a^b \omega(x) f(x)g(x)\,dx$$</li>
            </ul>
            <div class="lecture-analogy">
              <strong>🧭 几何类比：</strong>可将连续函数 $f(x)$ 理解为具有无穷多个分量的“广义向量”，区间 $[a,b]$ 上的每个 $x$ 对应一个坐标轴索引。建立这一几何直觉后，后续的“正交”“投影”与“正规方程”均可直接与欧氏空间的立体几何和线性代数结论一一对应。
            </div>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 由内积诱导距离度量：三种常用函数范数的比较</div>
            <p>类比三维向量的欧氏长度 $\|\vec{u}\|=\sqrt{\vec{u}\cdot\vec{u}}$，由函数自身内积开平方即得<strong>2-范数（均方范数）</strong>：$\|f\|_2 = \sqrt{(f,f)}$。由此，逼近函数 $p(x)$ 与目标函数 $f(x)$ 之间的“距离”可由误差函数 $e(x)=p(x)-f(x)$ 的范数来刻画，工程与数值分析中常用三种范数度量：</p>
            <ul>
              <li><strong>2-范数 $\|p-f\|_2$（最常用）</strong>：对应<strong>最优平方逼近 / 最小二乘拟合</strong>。离散情形最小化 $\sum \omega_i[p(x_i)-f(x_i)]^2$，连续情形最小化 $\int_a^b \omega(x)[p(x)-f(x)]^2dx$；</li>
              <li><strong>$\infty$-范数 $\|p-f\|_\infty = \max_{a\le x\le b}|p(x)-f(x)|$</strong>：着重压低最坏点处的最大偏差，对应<strong>最优一致逼近（切比雪夫逼近）</strong>，常用于计算机底层 $\sin x, e^x$ 等数学函数库的设计；</li>
              <li><strong>1-范数 $\|p-f\|_1 = \int_a^b |p(x)-f(x)|dx$</strong>：刻画误差绝对值的总面积，对极端离群点鲁棒性强，但由于绝对值函数不可导，解析求解较为困难。</li>
            </ul>
          </div>

          <details class="pause-think">
            <summary>思考验证：相较于“误差绝对值和”或“最大误差”，工程计算与数值分析为何普遍优先选用“误差平方和”（2-范数）？</summary>
            <div class="pause-think-body">
              <p><strong>核心原因在于光滑可导性。</strong></p>
              <p>绝对值 $|p(x)-f(x)|$ 与极大值 $\max|p(x)-f(x)|$ 在零点或切换点处不可导，<strong>无法直接通过求偏导置零求解极值</strong>，优化计算复杂；而平方形式 $[p(x)-f(x)]^2$ 不仅处处光滑可导，对各待定系数 $c_k$ 求偏导后恰好导出<strong>对称正定线性方程组</strong>，既保证唯一最优解高效可得，又具备清晰的几何正交投影意义。</p>
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 全章几何核心：最佳逼近等价于正交投影</div>
            <p>目标是在 $n$ 次多项式空间 $H_n = \mathrm{span}\{1, x, x^2, \dots, x^n\}$（或一般广义多项式子空间 $\mathrm{span}\{\phi_0,\phi_1,\dots,\phi_n\}$）中寻找最佳逼近元素 $p^*(x)$，使距离 $\|f - p^*\|_2$ 达到最小。</p>
            <p>借助欧氏空间的几何直观：空间中一点 $f$ 到子空间平面 $H_n$ 的最短距离，恰由自 $f$ 向平面作<strong>垂线</strong>所得的垂足 $p^*$ 实现。</p>
            <p>垂线的几何条件意味着误差向量 $f - p^*$ <strong>必须与子空间内的全部基函数 $\phi_k$ 正交</strong>。以函数内积表示，即得到贯穿全章的核心正交条件：</p>
            $$(f - p^*, \phi_k) = 0 \quad \Longleftrightarrow \quad (p^*, \phi_k) = (f, \phi_k), \qquad k = 0, 1, \dots, n$$
            <p>在 5.2 节中可以看到，无论是通过多元函数求偏导还是矩阵运算，最终导出的正规方程组在本质上正是这一正交投影条件。</p>
          </div>

          <div class="callout theorem">
            <div class="callout-title">定义 5.1.1–5.1.3：基函数、离散内积与连续内积（PPT P3–P9 速记框）</div>
            <ul>
              <li><strong>多项式空间（红框）</strong>：$H_n = \mathrm{span}\{1, x, x^2, \dots, x^n\}$ 是 $C[a,b]$ 的 $n+1$ 维线性子空间；一般线性组合 $p(x)=\sum_{i=0}^n c_i\phi_i(x)$ 称广义多项式。</li>
              <li><strong>定义 5.1.2（离散内积）</strong>：$(f,g) = \displaystyle\sum_{i=1}^m \omega_i f(x_i)g(x_i)$（默认权系数 $\omega_i=1$）。</li>
              <li><strong>定义 5.1.3（连续内积）</strong>：$(f,g) = \displaystyle\int_a^b \omega(x) f(x)g(x)\,dx$（默认权函数 $\omega(x)\equiv 1$）。</li>
              <li><strong>内积四性质</strong>：对称性 $(f,g)=(g,f)$、齐次性 $(\alpha f,g)=\alpha(f,g)$、可加性 $(f_1+f_2,g)=(f_1,g)+(f_2,g)$、正定性 $(f,f)\ge 0$（$=0\iff f\equiv 0$）。</li>
              <li><strong>函数范数</strong>：
                <br/>• 2-范数：$\|f\|_2 = (f,f)^{1/2}$（离散为 $\sqrt{\sum \omega_i f^2(x_i)}$，连续为 $\sqrt{\int_a^b \omega(x)f^2(x)dx}$）；
                <br/>• $\infty$-范数：$\|f\|_\infty = \max_{a\le x\le b}|f(x)|$（对应<strong>最优一致逼近</strong>）；
                <br/>• 1-范数：$\|f\|_1 = \int_a^b |f(x)|dx$。</li>
            </ul>
          </div>`
      },
      {
        id: 'ch5-s2',
        title: '5.1.2 正交多项式、三项递推关系与四大常用正交多项式',
        tier: 'core',
        pptRange: 'PPT P10–P19 + 总结 P19–P20, P22',
        intuition: R`用幂基 $\{1, x, x^2, \dots, x^n\}$ 做连续平方逼近时，法方程系数矩阵是著名的<strong>超级病态 Hilbert 矩阵</strong>（$H_{ij}=\frac{1}{i+j+1}$）！但如果换用一组两两垂直的<strong>正交多项式</strong> $(g_i, g_j)=0\;(i\neq j)$，法方程矩阵瞬间变成<strong>对角矩阵</strong>，直接口算 $c_k=(g_k,f)/(g_k,g_k)$，不仅彻底消灭病态，还是第 6 章高斯求积的基石！`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📖 核心动机：普通幂基 {1, x, x²} 为何会触发严重病态？——正交多项式的引入</div>
            <p>以最基础的区间 $[0,1]$、权函数 $\omega(x)\equiv 1$ 为例检验上述投影方程 $(p^*, \phi_k)=(f, \phi_k)$。若直接选取常规幂基 $\phi_j(x)=x^j$，系数矩阵的第 $(i,j)$ 个元素为：</p>
            $$(\phi_i, \phi_j) = \int_0^1 x^i \cdot x^j\,dx = \int_0^1 x^{i+j}\,dx = \frac{1}{i+j+1}$$
            <p>这些分数构成的系数矩阵，正是数值分析中著名的<strong>高度病态矩阵——Hilbert 矩阵</strong>：</p>
            $$H_n = \begin{pmatrix} 1 & 1/2 & 1/3 & \cdots \\ 1/2 & 1/3 & 1/4 & \cdots \\ 1/3 & 1/4 & 1/5 & \cdots \\ \vdots & \vdots & \vdots & \ddots \end{pmatrix}$$
            <p>其病态根源在于：在区间 $[0,1]$ 上，$x^4, x^5, x^6$ 等高次幂函数图像高度贴近，夹角极小（近似线性相关）。结果 $H_5$ 的条件数即高达 $4.8\times 10^5$，$H_{10}$ 更突破 $1.6\times 10^{13}$——右端项的微小舍入误差即可导致多项式系数严重失真。</p>
            <p>解决之道非常明确：<strong>通过 Gram-Schmidt 正交化将近似共线的幂基改造为两两正交的“正交多项式族”</strong>。一旦满足 $(g_i, g_j)=0\;(i\neq j)$，所有非对角元素全部清零，系数矩阵退化为对角阵，各系数可直接显式写出，彻底规避求解病态方程组。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 正交多项式的定义与低次多项式正交推论</div>
            <p>若一组多项式 $\{g_0(x), g_1(x), \dots, g_n(x)\}$（其中 $g_k(x)$ 恰为 $k$ 次多项式）在给定区间与权函数 $\omega(x)$ 下满足 $(g_i, g_j)=0\;(i\neq j)$ 且 $\gamma_i=(g_i,g_i)>0$，则称其为<strong>正交多项式族</strong>（若进一步归一化使 $\gamma_i=1$，则称标准正交多项式族）。</p>
            <p>正交多项式族必然线性无关，且任意次数<strong>严格小于 $n$</strong>的多项式 $q(x)$ 均可唯一表示为前 $n$ 项 $g_0, g_1, \dots, g_{n-1}$ 的线性组合：$q(x)=\sum_{k=0}^{n-1} a_k g_k(x)$。将其与 $g_n(x)$ 作内积可得：</p>
            $$(q, g_n) = \sum_{k=0}^{n-1} a_k (g_k, g_n) = \sum_{k=0}^{n-1} a_k \cdot 0 = 0$$
            <p><strong>⚡ 核心要点（推论 5.1.1）：任意次数 $\lt n$ 的多项式，必然与 $n$ 次正交多项式 $g_n(x)$ 正交。</strong></p>
            <p>应用实例（总结 P22 原题）：已知 $\{\varphi_k(x)\}$ 是在 $[0,1]$ 上带权 $\rho(x)=x$ 的正交多项式族，求 $\int_0^1 x\varphi_5(x)\,dx$。提取权函数 $x$ 后，剩余被积因子为常数 $1$（$0$ 次多项式，$\lt 5$），故原积分即内积 $(1, \varphi_5) = \mathbf{0}$，无需展开即可直接得出结果。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 零点分布定理（性质 5.1.2）：为何 $g_n(x)$ 在区间内恰有 $n$ 个互异实根？</div>
            <p>一般 $n$ 次多项式（如 $x^2+1$）未必具有实根，但正交多项式 $g_n(x)$ 必然在正交区间 $(a,b)$ 内部<strong>恰好拥有 $n$ 个互异单实根</strong>。这一重要结论可通过简明反证法加以证明：</p>
            <ol style="margin:6px 0;padding-left:20px;">
              <li>假设 $g_n(x)$ 在 $(a,b)$ 内仅变号 $r$ 次且 $r \lt n$，变号点记为 $x_1, x_2, \dots, x_r$；</li>
              <li>构造 $r$ 次多项式 $q(x)=(x-x_1)(x-x_2)\cdots(x-x_r)$，它在同样这 $r$ 个点处变号，故乘积 $q(x)g_n(x)$ 在整个 $(a,b)$ 上<strong>恒不变号</strong>（恒 $\ge 0$ 或恒 $\le 0$），从而积分 $(q, g_n)=\int_a^b \omega(x)q(x)g_n(x)\,dx \neq 0$；</li>
              <li>然而 $\deg(q)=r \lt n$，由推论 5.1.1 必有 $(q, g_n)=0$，产生<strong>矛盾</strong>。因此必有 $r=n$，全部 $n$ 个根均为落在 $(a,b)$ 内部的互异实根。</li>
            </ol>
            <p>这一性质具有深远意义：<strong>第 6 章的 Gauss 型求积节点正是这 $n$ 个互异实根</strong>，从而保证全部求积节点均严格落在积分区间内部。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 结构简化：为何 Gram-Schmidt 正交化可退化为“三项递推”？</div>
            <p>在线性代数中，一般的 Gram-Schmidt 正交化构造第 $k+1$ 个基向量时需减去其在前面<strong>全部</strong> $k+1$ 个基向量上的投影。但在多项式内积空间中，乘法算子关于内积满足自伴对称性：$(x\cdot u, v) = (u, x\cdot v)$。</p>
            <p>构造首一多项式 $g_{k+1}(x)$ 时，将 $x g_k(x)$ 对前面所有 $g_0, g_1, \dots, g_k$ 正交化。考察 $g_j$（$j \le k-2$）对应的投影系数分子：$(xg_k, g_j) = (g_k, xg_j)$。注意到 $xg_j$ 的次数至多为 $j+1 \le k-1 \lt k$，由推论 5.1.1 知它与 $g_k$ 的内积<strong>恒为 $0$</strong>。</p>
            <p>由此可见，$g_{k+1}$ <strong>无需与更早的低次项逐一正交化，仅需与紧邻的前两项 $g_k, g_{k-1}$ 保持正交，即自动与前面所有多项式正交</strong>。这便是极为简洁的<strong>三项递推公式</strong>（详细 4 步证明见下方分步推导）。</p>
            <p><strong>🔥 典型算例（重点掌握 $[0,1]$ 上的首一正交基，$\omega=1$）</strong>：</p>
            <ul>
              <li>$g_0(x) = 1$，$\gamma_0 = \int_0^1 1\,dx = 1$，$\beta_0 = \int_0^1 x\,dx = \frac{1}{2}$；</li>
              <li>$g_1(x) = x - \frac{\beta_0}{\gamma_0} = \mathbf{x - \frac{1}{2}}$；算 $\gamma_1 = \int_0^1 (x-\frac{1}{2})^2 dx = \mathbf{\frac{1}{12}}$；</li>
              <li>算 $\beta_1 = \int_0^1 x(x-\frac{1}{2})^2 dx = \int_0^1 (x-\frac{1}{2}+\frac{1}{2})(x-\frac{1}{2})^2 dx = 0 + \frac{1}{2}\cdot\frac{1}{12} = \frac{1}{24}$，故 $b_1 = \frac{\beta_1}{\gamma_1} = \frac{1}{2}$，$c_1 = \frac{\gamma_1}{\gamma_0} = \frac{1}{12}$；</li>
              <li>$g_2(x) = \left(x-\frac{1}{2}\right)\left(x-\frac{1}{2}\right) - \frac{1}{12}\cdot 1 = \mathbf{\left(x-\frac{1}{2}\right)^2 - \frac{1}{12}}$，且 $\gamma_2 = \mathbf{\frac{1}{180}}$。</li>
            </ul>
            <p>熟记上述正交基 $\{1,\; x-\frac{1}{2},\; (x-\frac{1}{2})^2-\frac{1}{12}\}$ 及其模平方 $\{1,\; \frac{1}{12},\; \frac{1}{180}\}$ 后，在 $[0,1]$ 上求解二次最优平方逼近问题时可直接代入写出精确解析解，大幅减少计算量。</p>
          </div>

          <details class="pause-think">
            <summary>思考验证：三项递推中 $c_k$ 原本定义为 $\frac{(xg_k, g_{k-1})}{(g_{k-1}, g_{k-1})}$，为何可直接化简为 $\frac{\gamma_k}{\gamma_{k-1}}$ 而免去新积分计算？</summary>
            <div class="pause-think-body">
              <p>利用内积中自变量的移位对称性：$(xg_k, g_{k-1}) = (g_k, xg_{k-1})$。</p>
              <p>由于所构造的是<strong>首一多项式</strong>，$g_{k-1}$ 最高次项为 $x^{k-1}$，乘以 $x$ 后 $xg_{k-1}$ 最高次项为 $1\cdot x^k$，与首一多项式 $g_k$ 仅相差一个次数 $\le k-1$ 的低次多项式 $r_{k-1}(x)$，即 $xg_{k-1} = g_k + r_{k-1}$。再与 $g_k$ 作内积，低次余项因正交性归零：$(g_k, g_k + r_{k-1}) = (g_k, g_k) = \gamma_k$。因此 $c_k = \frac{\gamma_k}{\gamma_{k-1}}$ 恒成立，每步递推均可减少一次积分运算。</p>
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 4 步 · 四大经典正交多项式家族及其适用场景</div>
            <p>不同积分区间与权函数对应数值分析中的四大经典正交多项式族（另有适用于周期函数的三角函数系）。梳理记忆的关键在于将<strong>“区间 + 权函数”</strong>成对绑定：</p>
            <ul>
              <li><strong>勒让德 Legendre $P_k(x)$</strong>：最基础的标准正交多项式族，定义在对称区间 $[-1,1]$ 上，权函数 $\omega=1$。因区间与权均偶对称，偶次项为偶函数、奇次项为奇函数；重点掌握 $P_0=1, P_1=x, P_2=\frac{1}{2}(3x^2-1), P_3=\frac{1}{2}(5x^3-3x)$ 与模平方 $\frac{2}{2k+1}$；</li>
              <li><strong>切比雪夫 Chebyshev $T_k(x)$</strong>：具有三角表示 $T_k(x)=\cos(k\arccos x)$，定义在 $[-1,1]$ 上，权函数 $\omega=\frac{1}{\sqrt{1-x^2}}$（端点权重趋于无穷，可有效抑制区间端部的龙格震荡）。其核心特性是<strong>最小零偏差性质（性质 5.1.9）</strong>：在所有首一 $n$ 次多项式中，$2^{1-n}T_n(x)$ 在 $[-1,1]$ 上的一致范数极小，等于 $2^{1-n}$；</li>
              <li><strong>拉盖尔 Laguerre $L_k(x)$</strong>：适用于半无穷区间 $[0,+\infty)$，权函数 $\omega=e^{-x}$ 保证无穷远处的衰减收敛；重点掌握 $L_0=1, L_1=1-x, L_2=x^2-4x+2$（第 6 章两点 Gauss-Laguerre 求积的核心依据）；</li>
              <li><strong>埃尔米特 Hermite $H_k(x)$</strong>：适用于全实轴 $(-\infty,+\infty)$，权函数 $\omega=e^{-x^2}$（高斯权函数），广泛应用于概率统计与量子力学谐振子问题。</li>
            </ul>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 正交多项式三大核心性质（PPT P10–P13 + 总结 P19 标红速记框）</div>
            <ul>
              <li><strong>定义 5.1.4（正交）</strong>：$(f,g)=0$ 称 $f$ 与 $g$ 正交；$(g_i,g_j)=\begin{cases}0,&i\neq j\\\gamma_i>0,&i=j\end{cases}$ 称正交函数族（$\gamma_i\equiv 1$ 称标准正交）。</li>
              <li><strong>性质 5.1.1 &amp; 推论 5.1.1（填空秒杀！）</strong>：正交多项式线性无关；<strong>任意次数 $\lt n$ 的多项式都与 $n$ 次正交多项式 $g_n(x)$ 正交</strong>！（应用：总结 P22 填空——在 $[0,1]$ 以权 $\rho(x)=x$ 正交的 $\varphi_5(x)$，求 $\int_0^1 x\varphi_5(x)dx = (1, \varphi_5) = \mathbf{0}$！1 秒出答案！）</li>
              <li><strong>性质 5.1.2</strong>：$n\;(n\ge 1)$ 次正交多项式 $g_n(x)$ 在正交区间内<strong>恰有 $n$ 个互异实零点</strong>（第 6 章高斯点存在性的根基！）。</li>
              <li><strong>性质 5.1.3（首一正交多项式三项递推公式，必背！）</strong>：
                $$\begin{cases}
                  g_0(x) = 1 \\
                  g_1(x) = x - \dfrac{\beta_0}{\gamma_0} \\
                  g_{k+1}(x) = (x - b_k)g_k(x) - c_k g_{k-1}(x), \quad k=1,2,\dots
                \end{cases}$$
                其中 $b_k = \dfrac{\beta_k}{\gamma_k},\; c_k = \dfrac{\gamma_k}{\gamma_{k-1}},\; \beta_k = (xg_k, g_k),\; \gamma_k = (g_k, g_k)$。</li>
            </ul>
          </div>

          <div class="callout theorem">
            <div class="callout-title">常用正交函数族与四大经典正交多项式全表（PPT P14–P19）</div>
            <p><strong>0. 三角函数系</strong>：$1, \cos x, \sin x, \dots, \cos kx, \sin kx$ 在 $[-\pi,\pi]$ 上正交，$(1,1)=2\pi,\; (\sin kx,\sin kx)=(\cos kx,\cos kx)=\pi$。</p>
            <table class="data-table">
              <thead><tr><th>名称</th><th>区间与权 $\omega(x)$</th><th>定义 / 递推式</th><th>前几项与最高次系数 $\alpha_k$</th><th>模平方 $\gamma_k=(g_k,g_k)$</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>勒让德 Legendre</strong><br/>$P_k(x)$</td>
                  <td>$[-1,1]$<br/>$\omega=1$</td>
                  <td>$\frac{1}{2^k k!}\frac{d^k}{dx^k}(x^2-1)^k$<br/>$(k+1)P_{k+1}=(2k+1)xP_k-kP_{k-1}$</td>
                  <td>$P_0=1,\; P_1=x$<br/>$P_2=\frac{1}{2}(3x^2-1),\; P_3=\frac{1}{2}(5x^3-3x)$<br/>$\alpha_k=\frac{(2k)!}{2^k(k!)^2}$</td>
                  <td>$\dfrac{2}{2k+1}$</td>
                </tr>
                <tr>
                  <td><strong>拉盖尔 Laguerre</strong><br/>$L_k(x)$</td>
                  <td>$[0,+\infty)$<br/>$\omega=e^{-x}$</td>
                  <td>$e^x\frac{d^k}{dx^k}(x^k e^{-x})$<br/>$L_{k+1}=(1+2k-x)L_k-k^2L_{k-1}$</td>
                  <td>$L_0=1,\; L_1=1-x$<br/>$L_2=x^2-4x+2$<br/>$\alpha_k=(-1)^k$</td>
                  <td>$(k!)^2$</td>
                </tr>
                <tr>
                  <td><strong>埃尔米特 Hermite</strong><br/>$H_k(x)$</td>
                  <td>$(-\infty,+\infty)$<br/>$\omega=e^{-x^2}$</td>
                  <td>$(-1)^k e^{x^2}\frac{d^k}{dx^k}(e^{-x^2})$<br/>$H_{k+1}=2xH_k-2kH_{k-1}$</td>
                  <td>$H_0=1,\; H_1=2x$<br/>$H_2=4x^2-2,\; H_3=8x^3-12x$<br/>$\alpha_k=2^k$</td>
                  <td>$2^k k!\sqrt{\pi}$</td>
                </tr>
                <tr>
                  <td><strong>切比雪夫 Chebyshev</strong><br/>$T_k(x)$</td>
                  <td>$[-1,1]$<br/>$\omega=\frac{1}{\sqrt{1-x^2}}$</td>
                  <td>$T_k(x)=\cos(k\arccos x)$<br/>$T_{k+1}=2xT_k-T_{k-1}$</td>
                  <td>$T_0=1,\; T_1=x,\; T_2=2x^2-1$（注：PPT P18 误印为 $\frac{1}{2}x^2-1$）<br/>$T_3=4x^3-3x,\; \alpha_k=2^{k-1}(k\ge 1)$</td>
                  <td>$\pi\;(k=0)$<br/>$\frac{\pi}{2}\;(k\ge 1)$</td>
                </tr>
              </tbody>
            </table>
            <p><strong>切比雪夫多项式特有性质（性质 5.1.4–5.1.9，PPT P18–P19）</strong>：</p>
            <ul>
              <li>$T_k(x)$ 的 $k$ 个零点：$x_i=\cos\left(\frac{2i+1}{2k}\pi\right)\;(i=0,\dots,k-1)$；$k+1$ 个极值点：$x_i=\cos\left(\frac{i}{k}\pi\right)$，交替取 $\pm 1$；</li>
              <li><strong>性质 5.1.9（切比雪夫极性）</strong>：对任意首一 $n$ 次多项式 $p_n(x)$，$\max\limits_{[-1,1]}|p_n(x)| \ge \max\limits_{[-1,1]}|2^{1-n}T_n(x)| = 2^{1-n}$。</li>
            </ul>
          </div>`,
        derivation: {
          title: '分步严格推导：首一正交多项式三项递推公式的证明',
          steps: [
            {
              label: '第 1 步 · 写出首一正交基的完整展开式',
              body: R`设 $\{\varphi_0, \varphi_1, \dots, \varphi_k\}$ 是首一正交多项式族（与课程 PPT 记号 $g_k$ 一致）。现构造 $k+1$ 次首一正交多项式 $\varphi_{k+1}(x)$。由于 $\varphi_{k+1}(x) - x\varphi_k(x)$ 消去了最高次项 $x^{k+1}$，它是一个次数不超过 $k$ 的多项式，必可由基 $\{\varphi_0,\dots,\varphi_k\}$ 唯一线性表示：
              $$\varphi_{k+1}(x) - x\varphi_k(x) = -\sum_{j=0}^{k} \lambda_j \varphi_j(x) \implies \varphi_{k+1}(x) = x\varphi_k(x) - \sum_{j=0}^{k} \lambda_j \varphi_j(x)$$`
            },
            {
              label: '第 2 步 · 逐项作内积，解出各待定系数 λⱼ',
              body: R`要求 $\varphi_{k+1}$ 与前面所有 $\varphi_i\;(i=0,1,\dots,k)$ 正交。对上式两边同时与 $\varphi_i$ 作内积，由于 $(\varphi_{k+1},\varphi_i)=0$ 且 $(\varphi_j,\varphi_i)=0\;(j\neq i)$，求和号仅余第 $i$ 项：
              $$0 = (x\varphi_k, \varphi_i) - \lambda_i (\varphi_i, \varphi_i) \implies \lambda_i = \frac{(x\varphi_k, \varphi_i)}{(\varphi_i, \varphi_i)}, \qquad i=0,1,\dots,k$$`
            },
            {
              label: '第 3 步 · 利用乘法对称性与正交性，前 k−1 个系数全部归零',
              body: R`利用内积定义 $\int_a^b \omega(x)[x\varphi_k(x)]\varphi_i(x)\,dx = \int_a^b \omega(x)\varphi_k(x)[x\varphi_i(x)]\,dx$，即 $(x\varphi_k, \varphi_i) = (\varphi_k, x\varphi_i)$。当 $i \le k-2$ 时，多项式 $x\varphi_i(x)$ 的次数为 $i+1 \le k-1 \lt k$。由推论 5.1.1（任意次数 $\lt k$ 的多项式均与 $\varphi_k$ 正交），立得：
              $$(x\varphi_k, \varphi_i) = (\varphi_k, x\varphi_i) = 0 \implies \lambda_0 = \lambda_1 = \cdots = \lambda_{k-2} = 0$$
              于是展开式自动简化为仅含两项的递推形式：$\varphi_{k+1}(x) = (x - \alpha_k)\varphi_k(x) - \beta_k\varphi_{k-1}(x)$。`
            },
            {
              label: '第 4 步 · 化简仅存的两个系数 αₖ (=bₖ) 与 βₖ (=cₖ)',
              body: R`剩余两项系数分别为：
              <ul>
                <li>$\alpha_k = \lambda_k = \dfrac{(x\varphi_k, \varphi_k)}{(\varphi_k, \varphi_k)}$（对应课程 PPT 中的 $b_k = \frac{\beta_k}{\gamma_k}$）；</li>
                <li>$\beta_k = \lambda_{k-1} = \dfrac{(x\varphi_k, \varphi_{k-1})}{(\varphi_{k-1}, \varphi_{k-1})} = \dfrac{(\varphi_k, x\varphi_{k-1})}{(\varphi_{k-1}, \varphi_{k-1})}$。注意到 $x\varphi_{k-1}$ 是首一 $k$ 次多项式，故 $x\varphi_{k-1} = \varphi_k + (\text{次数}\le k-1\text{的多项式})$，后半段与 $\varphi_k$ 正交，于是分子化简为 $(\varphi_k, \varphi_k)$。最终得：
                  $$\beta_k = \frac{(\varphi_k, \varphi_k)}{(\varphi_{k-1}, \varphi_{k-1})} = \frac{\gamma_k}{\gamma_{k-1}} \quad (\text{对应课程 PPT 中的 } c_k)$$
                  完整三项递推公式证毕。</li>
              </ul>`
            }
          ]
        }
      },
      {
        id: 'ch5-s3',
        title: '5.2 最优平方逼近与正规方程组（离散最小二乘 + 连续逼近一题三解）',
        tier: 'core',
        pptRange: 'PPT P20–P37, P41–P42 + 总结 P19–P20',
        intuition: R`求 $\min \|p-f\|_2^2$ 对待定系数 $c_k$ 求偏导置零，得到的几何本质非常优美：<strong>误差函数 $p-f$ 必须与所有基函数 $\phi_k$ 正交</strong>，即 $(\phi_k, p-f)=0$！这就直接给出了著名的<strong>正规方程组（法方程组）</strong>。`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">🧭 直观切入：离散最小二乘与连续平方逼近的统一理论框架</div>
            <p>本章考查主要集中在两类问题：其一为给定离散数据表求拟合直线或曲线（<strong>离散最小二乘拟合</strong>）；其二为给定连续函数（如 $f(x)=e^x$）及区间 $[0,1]$，求其最优二次逼近多项式（<strong>连续最优平方逼近</strong>）。</p>
            <p>这两类问题并非各自孤立的公式体系，其数学本质完全统一——均通过最小化误差 2-范数平方导出<strong>正规方程组（法方程组）</strong>，唯一差别仅在于内积 $(u,v)$ 采用离散求和 $\sum$ 还是连续积分 $\int$。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 离散最小二乘：$G^T G c = G^T y$ 与对称节点简化规律</div>
            <p>设有 $m$ 组观测数据 $(x_i, y_i)$，采用基函数线性组合 $p(x)=c_0\phi_0(x)+\cdots+c_n\phi_n(x)$（通常点数多于参数个数，$m > n+1$）进行拟合。若要求每个点均精确满足方程，将得到方程数多于未知数的超定矛盾方程组：</p>
            $$G c \approx y, \qquad \text{其中设计矩阵 } G_{ij} = \phi_j(x_i)\; (m\times(n+1)\text{ 阶})$$
            <p>最小二乘法转而极小化残差平方和 $\|Gc - y\|_2^2$。对参数向量 $c$ 求偏导置零（完整推导见下文分步推导），等价于在矛盾方程两端同时左乘 $G^T$，从而得到方阵形式的<strong>离散正规方程组</strong>：</p>
            $$G^T G c = G^T y \qquad (\text{带权 }\omega_i\text{ 时为 } G^T W G c = G^T W y)$$
            <p><strong>💡 关键规律与解题技巧</strong>：</p>
            <ul>
              <li><strong>退化为插值</strong>：当数据点数恰满足 $m = n+1$（例如 3 个节点配二次多项式）时，设计矩阵 $G$ 为可逆方阵，$G^T G c = G^T y$ 两端消去 $G^T$ 即化为 $Gc=y$——<strong>最小二乘多项式退化为唯一的插值多项式</strong>；</li>
              <li><strong>对称节点奇偶正交化</strong>：若节点 $x_i$ <strong>关于原点对称</strong>（如 $-\frac{\pi}{4}, -\frac{\pi}{6}, \frac{\pi}{6}, \frac{\pi}{4}$），则任意奇函数基（如 $x, \sin x$）与偶函数基（如 $1, x^2, \cos x$）的离散内积正负相消恒为 <strong>$0$</strong>，法方程自动对角化，可直接解出各系数（详见下方 PPT P41 例题）。</li>
            </ul>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 非线性拟合模型的线性化变换（PPT P42）</div>
            <p>工程数据常呈现如 $p(x)=\alpha e^{\beta x}$ 类的非线性参数模型。若直接对 $\sum(\alpha e^{\beta x_i}-y_i)^2$ 求偏导，将导出难以求解的非线性方程组。</p>
            <p>标准处理方法是<strong>先通过变量代换实施线性化</strong>：对 $y = \alpha e^{\beta x}$ 两边取自然对数：</p>
            $$\ln y = \ln \alpha + \beta x \quad \Longrightarrow \quad \text{令 } Y=\ln y,\; A=\ln\alpha,\; B=\beta,\quad \text{化为直线 } Y = A + B x$$
            <p>随后对变换后的数据 $(x_i, \ln y_i)$ 应用线性最小二乘法求出 $A, B$，再逆变换还原 $\alpha = e^A,\; \beta = B$ 即可。同理：幂函数 $y=ax^b$ 两边取对数化为 $\ln y = \ln a + b\ln x$；分式模型 $y=\frac{1}{ax+b}$ 两边取倒数化为 $\frac{1}{y}=ax+b$。</p>
          </div>

          <details class="pause-think">
            <summary>自测思考：求解连续最优平方逼近问题（如在 $[0,1]$ 上求 $e^x$ 的二次逼近多项式）共有三种方法，手算条件下应如何选择最优路线？</summary>
            <div class="pause-think-body">
              <p><strong>应依据积分区间的对称性选择策略：</strong></p>
              <ul>
                <li>若积分区间关于原点对称（如 $[-1,1]$ 或 $[-a,a]$）：<strong>直接法方程</strong>与 <strong>Legendre 正交基法</strong>均十分简洁。因奇次幂积分为 $0$，3 阶法方程自动解耦为一个 2 阶子块与一个 1 阶方程，手算量极小；</li>
                <li>若积分区间为 $[0,1]$：<strong>应避免直接求解 3 阶 Hilbert 方程组</strong>（分数通分繁琐且易错）。推荐直接使用 $[0,1]$ 上的正交基 $g_0=1, g_1=x-\frac{1}{2}, g_2=(x-\frac{1}{2})^2-\frac{1}{12}$ 及其模平方 $1, \frac{1}{12}, \frac{1}{180}$，仅计算 3 个基本积分即可写出精确解；亦可先作换元 $x=\frac{t+1}{2}$ 映射至 $[-1,1]$ 再套用 Legendre 多项式。</li>
              </ul>
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 连续最优平方逼近三种构造方法对比归纳</div>
            <p>针对连续区间 $[a,b]$ 上的最佳平方逼近问题（PPT P32 总结了三条构造路线），现将三者的适用条件与优劣对比归纳如下：</p>
            <ol style="margin:6px 0;padding-left:20px;">
              <li><strong>方法一 · 直接法方程法</strong>：采用幂基 $\{1, x, x^2\}$ 直接计算 Gram 矩阵 $(\phi_k,\phi_j)$ 与右端项 $(\phi_k,f)$。适用于一次逼近或对称区间（如 $[-1,1]$）上的二次逼近；但在 $[0,1]$ 上当阶数 $\ge 2$ 时会导出病态 Hilbert 矩阵，手算较为繁琐。</li>
              <li><strong>方法二 · 正交多项式直接展开法（推荐优先使用）</strong>：先由三项递推构造正交基 $g_0, g_1, \dots, g_n$（$[0,1]$ 上的标准正交基宜直接熟记），法方程立即对角化，各系数相互独立：
                $$p^*(x) = \sum_{k=0}^n c_k g_k(x), \qquad c_k = \frac{(g_k, f)}{(g_k, g_k)}$$
                该方法还具备重要的承袭优势——<strong>提高逼近次数时，已求得的低次系数 $c_0, c_1, \dots, c_n$ 均无需重算</strong>。</li>
              <li><strong>方法三 · 区间换元 + Legendre 多项式法</strong>：面对一般区间 $[a,b]$（如 $[1,3]$），作线性变换 $x = \frac{a+b}{2} + \frac{b-a}{2}t$ 将其映射至标准区间 $[-1,1]$，直接套用勒让德多项式 $P_0=1, P_1=t, P_2=\frac{1}{2}(3t^2-1)$ 求出展开系数，最后代回 $t=\frac{2x-(a+b)}{b-a}$ 即可。</li>
            </ol>
            <p><strong>最小平方误差检验公式</strong>：因误差 $f-p^*$ 与 $p^*$ 正交，由内积空间的勾股定理得 $\|f-p^*\|_2^2 = \|f\|_2^2 - \|p^*\|_2^2 = (f,f) - \sum_{k=0}^n c_k(g_k,f) \ge 0$，可用于校验计算结果的合理性。</p>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 正规方程组（法方程组，式 5.2.9）与三种构造方法（PPT P25–P32 速记框）</div>
            <p><strong>通用正规方程组</strong>：求 $p(x)=\sum_{j=0}^n c_j\phi_j(x)$ 使 $\|p-f\|_2^2$ 最小，令 $\frac{\partial S}{\partial c_k}=0$ 得：
              $$\sum_{j=0}^n c_j(\phi_k, \phi_j) = (\phi_k, f),\qquad k=0,1,\dots,n$$
              • 系数矩阵（Gram 矩阵）为<strong>对称正定矩阵</strong> $\implies$ <strong>解存在且唯一</strong>（可用改进平方根法或共轭梯度法解）；当 $n$ 较大时病态，一般取 $n\le 6$。<br/>
              • <strong>离散等权矩阵形式（红框）</strong>：记 $G_{ij}=\phi_j(x_i)$，则法方程为 <strong>$G^T G c = G^T y$</strong>（加权时为 $G^T W G c = G^T W y$）。特例：当数据点数 $m=n+1$ 时，$G$ 为非奇 Vandermonde 阵，<strong>最小二乘多项式退化为插值多项式</strong>！</p>
            <p><strong>三种构造方法（PPT P32 必考大题三板斧）</strong>：</p>
            <ol style="margin:4px 0 0;padding-left:20px;">
              <li><strong>法方程法</strong>：直接算 Gram 矩阵 $(\phi_k,\phi_j)$ 与右端 $(\phi_k,f)$ 解方程（适合 1 次或 2 次、特别是 $[-1,1]$ 对称区间）；</li>
              <li><strong>三项递推正交法</strong>：递推造出正交基 $g_0,g_1,\dots,g_n$，直接套 $p(x)=\displaystyle\sum_{k=0}^n\frac{(g_k,f)}{(g_k,g_k)}g_k(x)$；</li>
              <li><strong>区间换元 + 勒让德多项式法</strong>：令 $x=\frac{a+b}{2}+\frac{b-a}{2}t$ 把 $[a,b]$ 映到 $[-1,1]$，用 $P_0,P_1,P_2$ 直接算系数再换回 $x$！</li>
            </ol>
          </div>
          <p><strong>非线性拟合模型线性化（PPT P42）</strong>：如求 $p(x)=\alpha e^{\beta x}$，两边取对数 $\ln p(x)=\ln\alpha + \beta x$，令 $A=\ln\alpha, B=\beta$，用数据 $(x_i, \ln y_i)$ 做线性最小二乘！</p>`,
        derivation: {
          title: '分步严格推导：由最小化平方误差 Φ(a₀,…,aₙ) 导出正规方程组与正交基对角化',
          steps: [
            {
              label: '第 1 步 · 将目标平方误差展开为关于待定系数 a₀,…,aₙ 的多元二次函数',
              body: R`设逼近函数 $p(x) = \displaystyle\sum_{j=0}^n a_j \varphi_j(x)$，定义平方误差目标函数 $\Phi(a_0,\dots,a_n) = \|f - p\|_2^2 = (f-p, f-p)$。利用内积的双线性与对称性完全展开：
              $$\Phi(a_0,\dots,a_n) = (f,f) - 2\sum_{j=0}^n a_j(f,\varphi_j) + \sum_{j=0}^n\sum_{i=0}^n a_i a_j (\varphi_i, \varphi_j)$$`
            },
            {
              label: '第 2 步 · 对各系数 aₖ 求偏导置零，导出正规方程组（法方程组）',
              body: R`极小值点必满足一阶必要条件 $\dfrac{\partial \Phi}{\partial a_k} = 0\;(k=0,1,\dots,n)$。求导时注意双重求和里 $i=k$ 与 $j=k$ 贡献两次对称项，恰好消去系数 $2$：
              $$\frac{\partial \Phi}{\partial a_k} = -2(f,\varphi_k) + 2\sum_{j=0}^n a_j(\varphi_k, \varphi_j) = 0 \implies \sum_{j=0}^n (\varphi_k, \varphi_j) a_j = (\varphi_k, f), \quad k=0,1,\dots,n$$
              回代检验亦可知，该方程组等价于几何正交条件 $(f - p^*, \varphi_k) = 0$。`
            },
            {
              label: '第 3 步 · 确认解的存在唯一性：Gram 矩阵必然对称正定',
              body: R`记系数矩阵 $A = [(\varphi_k, \varphi_j)]_{(n+1)\times(n+1)}$。由内积对称性知 $A^T=A$；对任意非零向量 $c=(c_0,\dots,c_n)^T$，构造线性组合 $q(x)=\sum_{j=0}^n c_j\varphi_j(x)$。因基函数线性无关，$q(x)\not\equiv 0$，于是二次型严格大于零：
              $$c^T A c = \sum_{k=0}^n\sum_{j=0}^n c_k c_j (\varphi_k, \varphi_j) = (q, q) = \|q\|_2^2 > 0$$
              故 $A$ 是<strong>对称正定矩阵</strong>，正规方程组必有唯一解，且该唯一驻点确为全局极小值点。`
            },
            {
              label: '第 4 步 · 换用正交基：Gram 矩阵对角化与系数显式求解',
              body: R`若取 $\{\varphi_0,\dots,\varphi_n\}$ 为正交函数族，即 $(\varphi_k,\varphi_j)=0\;(k\neq j)$，则方程组中所有非对角元素全部为零，矩阵退化为对角阵 $\mathrm{diag}(\gamma_0,\gamma_1,\dots,\gamma_n)$：
              $$(\varphi_k, \varphi_k) a_k = (\varphi_k, f) \implies a_k = \frac{(\varphi_k, f)}{(\varphi_k, \varphi_k)}, \qquad k=0,1,\dots,n$$
              既彻底避开了 Hilbert 病态方程组的求解，又使各系数完全解耦——增加更高次项时已求得的系数保持不变。`
            }
          ]
        },
        demo: {
          id: 'demo-ch5-lsq',
          title: '最小二乘拟合实验室（含真题数据）+ 正交多项式零点图谱'
        },
        examples: [
          {
            id: 'ex-ch5-exp-3ways',
            title: 'PPT P33–P36 镇章例题：求 f(x)=eˣ 在 [0,1] 上的二次最优平方逼近（一题三解）',
            source: 'PPT P33–P36 / 总结 P19 例5.2.4',
            tier: 'core',
            question: R`求 $f(x)=e^x$ 在区间 $[0,1]$ 上的二次最优平方逼近多项式 $p_2(x)$。`,
            hint: R`对比三种方法：直接法方程会出现 3 阶 Hilbert 矩阵；三项递推得 $[0,1]$ 正交基 $1,\; x-\frac{1}{2},\; (x-\frac{1}{2})^2-\frac{1}{12}$ 直接口算！`,
            solution: R`
              <p><strong>解法 1（直接法方程）</strong>：$\int_0^1 x^{k+j}dx=\frac{1}{k+j+1}$，右端 $\int_0^1 e^x dx=e-1,\;\int_0^1 xe^x dx=1,\;\int_0^1 x^2e^x dx=e-2$：
              $$\begin{pmatrix}1&1/2&1/3\\1/2&1/3&1/4\\1/3&1/4&1/5\end{pmatrix}\begin{pmatrix}c_0\\c_1\\c_2\end{pmatrix}=\begin{pmatrix}e-1\\1\\e-2\end{pmatrix}\implies p_2(x)\approx 1.01299+0.85114x+0.83917x^2$$</p>
              <p><strong>解法 2（$[0,1]$ 三项递推正交多项式——闭卷强烈推荐背下这组基！）</strong>：
              <br/>$g_0(x)=1\;(\gamma_0=1)$；$g_1(x)=x-\frac{1}{2}\;(\gamma_1=\frac{1}{12})$；$g_2(x)=(x-\frac{1}{2})^2-\frac{1}{12}\;(\gamma_2=\frac{1}{180})$。
              <br/>算内积：$(g_0,e^x)=e-1$，$(g_1,e^x)=\frac{3-e}{2}$，$(g_2,e^x)=\frac{7e-19}{6}$。
              <br/>一步写出精确解析式：
              $$p_2(x) = (e-1) + 6(3-e)\left(x-\frac{1}{2}\right) + 30(7e-19)\left[\left(x-\frac{1}{2}\right)^2-\frac{1}{12}\right]$$</p>
              <p><strong>解法 3（换元 $x=\frac{t+1}{2}$ 用 Legendre 多项式）</strong>：在 $[-1,1]$ 对 $e^{(t+1)/2}$ 展开得 $p(t)=1.71828+0.84516t+0.06993(3t^2-1)$，代回 $t=2x-1$ 结果完全一致。</p>`
          },
          {
            id: 'ex-ch5-trig-lsq',
            title: 'PPT P41 & 总结 P20：三角函数基离散最小二乘（奇偶正交秒杀）',
            source: 'PPT P41 / 总结 P20',
            tier: 'core',
            question: R`针对数据 $(-\frac{\pi}{4},-1.06),\;(-\frac{\pi}{6},-0.567),\;(\frac{\pi}{6},1.43),\;(\frac{\pi}{4},1.77)$，求 $p(x)=A\sin x+B\cos x$ 的最小二乘近似。`,
            hint: R`观察节点关于原点对称！奇函数 $\sin x$ 与偶函数 $\cos x$ 离散内积为 $0$，法方程直接对角化！`,
            solution: R`
              <p>列设计矩阵 $G=\begin{pmatrix}-0.707&0.707\\-0.5&0.866\\0.5&0.866\\0.707&0.707\end{pmatrix}$，注意两列内积正好为 $0$！</p>
              <p>算 $G^TG=\begin{pmatrix}2(0.5+0.25)&0\\0&2(0.5+0.75)\end{pmatrix}=\begin{pmatrix}1.5&0\\0&2.5\end{pmatrix}$，$G^Ty\approx\begin{pmatrix}3\\1.25\end{pmatrix}$。</p>
              <p>解得 $A=2,\; B=0.5$，即 <strong>$p(x)=2\sin x + 0.5\cos x$</strong>。</p>`
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-ch5-1',
        type: 'fill',
        label: '自测 1（正交多项式三项递推与正交性秒杀）',
        tags: ['正交多项式'],
        question: R`在区间 $[0,1]$ 上，以权函数 $\rho(x)=x$ 构造最高次项系数为 1 的正交多项式族 $\{\varphi_k(x)\}$，若 $\varphi_0(x)=1$，则 $\varphi_1(x)=\underline{\qquad}$，$\displaystyle\int_0^1 x\varphi_5(x)\,dx = \underline{\qquad}$。`,
        answerDisplay: R`$x - \frac{2}{3}$，$0$`,
        accept: ['x-2/3,0'],
        solution: R`$\gamma_0=\int_0^1 x\cdot 1^2 dx = \frac{1}{2}$，$\beta_0=\int_0^1 x\cdot x\cdot 1 dx = \frac{1}{3} \implies \varphi_1(x)=x-\frac{\beta_0}{\gamma_0}=x-\frac{2}{3}$。<br/>由推论 5.1.1：$\int_0^1 x\varphi_5(x)dx = (\varphi_0, \varphi_5) = \mathbf{0}$！`
      },
      {
        id: 'q-ch5-2',
        type: 'fill',
        label: '自测 2（对称带权积分秒杀）',
        tags: ['奇偶性', '正交性'],
        question: R`计算积分 $\displaystyle\int_{-1}^1 \frac{x}{\sqrt{1-x^2}}\,dx = \underline{\qquad}$。（卷二填空原题 3 分！）`,
        answerDisplay: '$0$',
        accept: ['0'],
        solution: R`既可看作对称区间 $[-1,1]$ 上奇函数积分 $=0$，也可看作切比雪夫内积 $(T_1, T_0)=0$！`
      }
    ]
  };
})();

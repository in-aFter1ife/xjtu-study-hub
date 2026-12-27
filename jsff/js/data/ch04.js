/* ============================================================
   第 4 章：插值法（全 62 页 PPT + 参考书补充 + 总结例题全覆盖 · 循序渐进精讲版）
   ============================================================ */
(function () {
  const R = String.raw;

  window.JSFF_COURSE.chapters[4] = {
    id: 4,
    title: '插值法',
    subtitle: '基本工具 · 填空 4~5 空(12~15分) + 必考 7 分大题！',
    pptPages: 62,
    examWeight: '约 19~22 分（全卷分值最高章之一！）',
    studyHours: '6 小时（Day 8–Day 10）',
    handCalcWarning: '🔥 必练：重节点差商表零失误手算、高次多项式差商/插值 10 秒秒杀、三次样条内节点 C² 求 a,b',
    summary: '掌握多项式插值存在唯一性与截断误差、Lagrange 基函数性质与恒等式、Newton 差商及其六大性质、带导数的 Hermite 重节点插值、龙格现象、分段线性/二次插值，以及三次样条定义与大 M 法三弯矩方程组。',
    prereq: R`
      <ul>
        <li><strong>Rolle 中值定理</strong>：若函数有 $n+1$ 个零点，则其 $n$ 阶导数至少有 1 个零点（插值余项和差商与导数关系的证明核心）。</li>
        <li><strong>多项式除法与最高次项比较</strong>：同节点构造出的多项式只要次数 $\le n$ 必然恒等！</li>
      </ul>`,
    roadmap: [
      {
        step: '01',
        title: 'Vandermonde 方程组病态',
        desc: '过 n+1 个互异点的 ≤n 次多项式存在唯一，但直接列方程求系数面临极度病态的 Vandermonde 矩阵（n=10 条件数达 5×10¹⁰）。',
        pain: '痛点：必须绕开解方程，直接把插值多项式“拼装”出来！'
      },
      {
        step: '02',
        title: 'Lagrange 开关函数拼装',
        desc: '造出 n+1 个“在自家亮灯 1、在别家全灭 0”的基函数 l_i(x)，免解方程直接写出 L_n(x)=∑ y_i l_i(x)。',
        pain: '痛点：基函数绑定全局节点，新加 1 个数据点全部基函数就得推倒重算！'
      },
      {
        step: '03',
        title: 'Newton 差商叠积木',
        desc: '采用承袭式叠积木 N_n = N_{n-1} + f[x_0,…,x_n]∏(x-x_i)，每增一节点只需在差商表末尾补一行。',
        pain: '痛点：工程里有时不仅测到位置 f(x_i)，还测到了速度/斜率 f\'(x_i)，怎么塞进多项式？'
      },
      {
        step: '04',
        title: 'Hermite 重节点带导数',
        desc: '把两个节点无限挤压重合，差商极限秒变 f\'(x_i)、三点重合变 f\'\'(x_i)/2!，一张重节点差商表统一通吃！',
        pain: '痛点：提高插值次数是否必然提升精度？经典反例给出了否定结论。'
      },
      {
        step: '05',
        title: '高次龙格现象',
        desc: '对 y=1/(1+25x²) 做等距高次插值，区间两端疯狂震荡发散（n=18 误差飙到 26.96），全局插值被迫限定 n < 7。',
        pain: '痛点：放弃全局高次，必须“化整为零”改走分段低次路线！'
      },
      {
        step: '06',
        title: '分段低次 & 三次样条',
        desc: '分段线性/二次虽收敛但在节点处有棱角；升级为内节点 C² 光滑的三次样条，用大 M 法三弯矩追赶法 O(n) 秒解。',
        pain: '必考重镇：基函数恒等式 + 高阶差商 + Hermite 差商表 + 三次样条求 a,b 全是提分大户！'
      }
    ],
    sections: [
      {
        id: 'ch4-s1',
        title: '4.1–4.2 多项式插值与 Lagrange 插值（★ 填空必考基函数恒等式！）',
        tier: 'core',
        pptRange: 'PPT P2–P16 + 总结 P12, P16–P17',
        intuition: R`给 $n+1$ 个互异点 $(x_i, y_i)$，画一条不超过 $n$ 次的多项式曲线严丝合缝地穿过它们。如果直接列方程解系数 $a_0,\dots,a_n$，系数矩阵是极度病态的 <strong>Vandermonde 矩阵</strong>（$n=10$ 条件数就达 $5\times 10^{10}$！）。<strong>Lagrange 的天才构想</strong>是：造出 $n+1$ 个“开关函数” $l_i(x)$，只在自己家门口 $x_i$ 亮灯（$=1$），在别人家门口全灭灯（$=0$），直接拼出 $L_n(x)=\sum y_i l_i(x)$，根本不用解方程！`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 问题引入：如何由有限离散测量点重构整条光滑曲线？</div>
            <p>考虑实验测量场景：每隔 1 小时记录一次反应釜温度，得到 $n+1$ 组离散数据 $(x_0, y_0), (x_1, y_1), \dots, (x_n, y_n)$。若需估计未测时刻（如 $t = 2.5$ 小时）的温度值，最直接的思路是构造一条形式简单、便于计算的<strong>不超过 $n$ 次的多项式</strong> $p_n(x) = a_0 + a_1 x + \cdots + a_n x^n$，使其严格经过这 $n+1$ 个数据点，即满足插值条件 $p_n(x_i) = y_i$。</p>
            <p>首先需要确立理论前提：这样的插值多项式<strong>是否必然存在且唯一？</strong>将 $n+1$ 个点代入后得到关于系数 $a_0,\dots,a_n$ 的线性方程组，其系数矩阵正是 <strong>Vandermonde 矩阵</strong>，行列式为 $\prod_{0\le j \lt i \le n}(x_i - x_j)$。只要节点互异，行列式恒不为 $0$，从而插值多项式<strong>存在且唯一（TH 4.1.1）</strong>。</p>
            <p>然而，在数值计算中不宜直接求解该线性方程组：Vandermonde 矩阵具有极强的病态性（当 $n=10$ 时条件数即高达 $5\times 10^{10}$，微小的舍入误差便会导致系数严重失真）。下面引入 Lagrange 插值思想——<strong>无需解方程组，直接以线性组合的方式构造出 $p_n(x)$</strong>。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 从 3 个节点出发构造“开关基函数” $l_0, l_1, l_2$</div>
            <p>先考察 3 个节点 $(x_0, y_0),\; (x_1, y_1),\; (x_2, y_2)$ 的情形，目标是构造二次插值多项式 $L_2(x)$。Lagrange 的核心构想是：暂不考虑纵坐标 $y_0, y_1, y_2$，先为每个节点构造一个专属的<strong>“二次开关基函数”</strong> $l_i(x)$：</p>
            <ul>
              <li>如何使 $l_0(x)$ 在其余节点 $x_1, x_2$ 处<strong>恒取零值（$=0$）</strong>？直接以 $x_1, x_2$ 为零点构造乘积因子 $(x - x_1)(x - x_2)$ 即可；</li>
              <li>如何使它在自身节点 $x_0$ 处恰好<strong>归一化取值为 $1$</strong>？将 $x=x_0$ 代入上述乘积得非零常数 $(x_0 - x_1)(x_0 - x_2)$，直接除以该常数即可完成归一化：</li>
            </ul>
            $$l_0(x) = \frac{(x-x_1)(x-x_2)}{(x_0-x_1)(x_0-x_2)},\qquad l_1(x) = \frac{(x-x_0)(x-x_2)}{(x_1-x_0)(x_1-x_2)},\qquad l_2(x) = \frac{(x-x_0)(x-x_1)}{(x_2-x_0)(x_2-x_1)}$$
            <p>将三个基函数分别乘以对应的函数值 $y_0, y_1, y_2$ 后线性叠加，即得 $L_2(x) = y_0 l_0(x) + y_1 l_1(x) + y_2 l_2(x)$。直接验证可知：代入 $x_0$ 时 $l_0(x_0)=1$ 且 $l_1(x_0)=l_2(x_0)=0$，恰好输出 $y_0$；代入 $x_1, x_2$ 亦同理分别输出 $y_1, y_2$。</p>
            <p>推广至 $n+1$ 个互异节点完全同理。为使表达更为紧凑，定义全体节点之积为<strong>节点多项式</strong> $\pi_{n+1}(x) = \prod_{j=0}^n (x - x_j)$。观察可知，$l_i(x)$ 的分子相当于从 $\pi_{n+1}(x)$ 中消去因子 $(x-x_i)$，分母恰好等于导数值 $\pi'_{n+1}(x_i)$，由此得到 Lagrange 插值的紧凑表达式：</p>
            $$l_i(x) = \prod_{\substack{j=0\\j\neq i}}^n \frac{x - x_j}{x_i - x_j} = \frac{\pi_{n+1}(x)}{(x - x_i)\pi'_{n+1}(x_i)}, \qquad L_n(x) = \sum_{i=0}^n y_i l_i(x)$$
          </div>

          <details class="pause-think">
            <summary>思考验证：为什么分母的 $\prod_{j\neq i}(x_i - x_j)$ 恰好等于导数 $\pi'_{n+1}(x_i)$？</summary>
            <div class="pause-think-body">
              <p>将 $\pi_{n+1}(x)$ 分解为两项之积：$\pi_{n+1}(x) = (x - x_i) \cdot q_i(x)$，其中 $q_i(x) = \prod_{j\neq i}(x - x_j)$。由乘积求导法则得 $\pi'_{n+1}(x) = q_i(x) + (x - x_i) q'_i(x)$。代入 $x = x_i$，第二项乘以 $0$ 而消去，仅余 $q_i(x_i) = \prod_{j\neq i}(x_i - x_j)$。这一恒等式在后文证明差商性质 4.3.1 时同样起关键作用。</p>
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 由唯一性导出的核心恒等式：基函数的多项式还原性</div>
            <p>由 TH 4.1.1 可知，经过给定 $n+1$ 个节点且次数 $\le n$ 的插值多项式<strong>唯一存在</strong>。这一结论直接蕴含着极强的代数推论：</p>
            <p>任取一个本身次数即满足 $\deg P \le n$ 的多项式 $P(x)$（例如 $1,\; x,\; x^2,\; x^3+x$），以其在 $n+1$ 个节点上的取值 $P(x_k)$ 构造 Lagrange 插值多项式 $\sum_{k=0}^n P(x_k) l_k(x)$。由于该插值多项式次数不超过 $n$，且在全部 $n+1$ 个节点处与 $P(x)$ 取值一致，根据<strong>唯一性定理</strong>，它必与 $P(x)$ 恒等：</p>
            $$\sum_{k=0}^n P(x_k)\, l_k(x) \equiv P(x) \qquad (\text{只要 }\deg P \le n)$$
            <p class="lecture-analogy">⚡ <strong>核心要点</strong>：在填空题中遇到形如 $\sum (\text{低次表达式}) \cdot l_k(x_0)$ 的求和式，切忌直接展开计算 $l_k(x)$。只需确认括号内关于 $x_k$ 的多项式次数 $\le n$，将其中的 $x_k$ 直接替换为 $x$ 后再代入目标点数值，即可迅速得出结果。特别取 $P(x) \equiv 1$，立得最经典的基函数归一化恒等式：$\sum_{i=0}^n l_i(x) \equiv 1$。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 非节点处的逼近精度：截断误差 $R_n(x)$ 的结构</div>
            <p>在插值节点 $x_0, \dots, x_n$ 处，$L_n(x)$ 与原函数 $f(x)$ 严格重合，误差 $R_n(x) = f(x) - L_n(x) = 0$；而在非节点位置，需要定量刻画截断误差的大小。</p>
            <p>从零点结构切入分析：既然 $R_n(x)$ 在 $x_0, \dots, x_n$ 处均为 $0$，其表达式必然包含节点多项式公因子 $\pi_{n+1}(x) = (x-x_0)(x-x_1)\cdots(x-x_n)$。类比微积分中的 <strong>Taylor 展开余项</strong>——在单点 $x_0$ 处作 $n$ 次展开时余项为 $\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}$；当将重根因子 $(x-x_0)^{n+1}$ 展开为 $n+1$ 个互异节点的乘积 $\pi_{n+1}(x)$ 时，余项相应推广为 <strong>TH 4.1.2</strong>：</p>
            $$R_n(x) = f(x) - p_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}\pi_{n+1}(x), \qquad \xi \in (a,b)$$
            <p>严格证明见下方分步推导。实际计算中若 $f^{(n+1)}$ 未知，可借助两组错开一个节点的插值多项式 $p_n(x)$（基于 $x_0,\dots,x_n$）与 $p_n^*(x)$（基于 $x_1,\dots,x_{n+1}$）进行<strong>事后误差估计</strong>：$f(x)-p_n(x)\approx \dfrac{p_n^*(x)-p_n(x)}{x_{n+1}-x_0}(x-x_0)$。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 4 步 · 理论局限：Lagrange 插值的结构性缺陷</div>
            <p>Lagrange 公式形式对称、易于理论分析，但在工程计算与手算应用中存在两项明显不足（PPT P16）：① 乘除法运算量偏大；② 更关键的是基函数 $l_i(x)$ 具有<strong>全局耦合特性</strong>——每个 $l_i(x)$ 的分子与分母均依赖其余全部 $n$ 个节点。一旦新增一个数据点 $(x_{n+1}, y_{n+1})$，原有基函数 $l_0, \dots, l_n$ <strong>全部失效，必须重新计算</strong>。为克服这一局限，下文引入具有承袭性的 Newton 差商插值。</p>
          </div>

          <details class="pause-think">
            <summary>思考验证：若用 5 个节点构造 4 次插值多项式 $L_4(x)$ 逼近 5 次多项式 $f(x)=ax^5+\cdots$，余项中的中值点 $\xi$ 是否仍需估计？</summary>
            <div class="pause-think-body">
              <p><strong>无需估计。</strong>5 次多项式的 5 阶导数为常数 $f^{(5)}(\xi) \equiv 5! \cdot a$，完全不依赖于中值点 $\xi$。因此截断误差直接退化为<strong>精确代数恒等式</strong>：$f(x) - L_4(x) = a\,(x-x_0)(x-x_1)(x-x_2)(x-x_3)(x-x_4)$，移项即可直接写出 $L_4(x)$（详见下方高频母题）。</p>
            </div>
          </details>

          <div class="callout core-box">
            <div class="callout-title">🔥 定理 4.1.1（存在唯一性）&amp; 定理 4.1.2（截断误差）（PPT P6–P8）</div>
            <ul>
              <li><strong>TH 4.1.1</strong>：给定 $n+1$ 个互异节点 $(x_i,y_i)$，满足 $p_n(x_i)=y_i$ 的次数不超过 $n$ 次的插值多项式<strong>存在且唯一</strong>。（证：Vandermonde 行列式 $\prod_{0\le j \lt i\le n}(x_i-x_j)\neq 0$。）</li>
              <li><strong>TH 4.1.2（截断误差公式）</strong>：设 $f\in C^n[a,b]$ 且 $f^{(n+1)}$ 存在，则对任意 $x\in[a,b]$，存在 $\xi\in(a,b)$ 使：
                $$R_n(x) = f(x) - p_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}\pi_{n+1}(x),\qquad \pi_{n+1}(x)=\prod_{i=0}^n (x-x_i)$$</li>
              <li><strong>事后误差估计（PPT P8）</strong>：用 $x_0,\dots,x_n$ 与 $x_1,\dots,x_{n+1}$ 得 $p_n(x)$ 与 $p_n^*(x)$，则 $f(x)-p_n(x)\approx \dfrac{p_n^*(x)-p_n(x)}{x_{n+1}-x_0}(x-x_0)$。</li>
            </ul>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 Lagrange 插值公式与基函数四大性质（PPT P15 + 真题必考！）</div>
            <p>$$L_n(x)=\sum_{i=0}^n y_i l_i(x),\qquad l_i(x)=\prod_{\substack{j=0\\j\neq i}}^n\frac{x-x_j}{x_i-x_j}=\frac{\pi_{n+1}(x)}{(x-x_i)\pi'_{n+1}(x_i)}$$</p>
            <p><strong>基函数四大性质</strong>：(1) $l_i(x_i)=1$；(2) $l_i(x_j)=0\;(i\neq j)$；(3) $l_i(x_i)l_j(x_i)=0\;(i\neq j)$；(4) $\displaystyle\sum_{i=0}^n l_i(x) \equiv 1$。</p>
            <p><strong>⚡ 填空神级推广（必背！）</strong>：由于插值多项式唯一，对<strong>任意次数 $\le n$ 的多项式 $P(x)$</strong>，它本身的 $n$ 次 Lagrange 插值就是它自己！即：
              $$\sum_{k=0}^n P(x_k)\, l_k(x) \equiv P(x) \qquad (\deg P \le n)$$
              <strong>考场秒杀实例</strong>：
              <br/>• 卷一第 3 题 / 卷三第 5 题：节点 $x_k=k\;(k=0,\dots,n,\; n\ge 1)$，求 $\sum_{k=0}^n k\, l_k(0)$。取 $P(x)=x$（次数 $1\le n$），故 $\sum_{k=0}^n x_k l_k(x) \equiv x$，令 $x=0$ 立刻得 <strong>$0$</strong>！
              <br/>• 总结 P17：以 $x_0,x_1,x_2,x_3$ 为节点，求 $\sum_{j=0}^3 (x_j^3+x_j)l_j(x)$。取 $P(x)=x^3+x$（次数 $3\le 3$），直接等于 <strong>$x^3+x$</strong>！</p>
          </div>
          <p><strong>Lagrange 优缺点（PPT P16）</strong>：优点——构造方便、格式统一；缺点——乘除量大、基函数具有<strong>全局特性</strong>（增加 1 个节点，全部基函数必须重算）。</p>`,
        derivation: {
          title: '分步严格推导：利用 Rolle 中值定理构造辅助函数 Φ(t) 推导 Lagrange 截断误差 R_n(x)',
          steps: [
            {
              label: '第 1 步 · 锁定因子结构，引入待定系数 K(x)',
              body: R`<p>当 $x$ 恰好是某个节点 $x_i$ 时，等式两边均为 $0$，定理显然成立。因此下面固定一个<strong>非节点</strong> $x \in [a,b]$，此时 $\pi_{n+1}(x) = \prod_{i=0}^n (x - x_i) \neq 0$。</p>
              <p>为证明 $R_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}\pi_{n+1}(x)$，引入仅依赖固定点 $x$ 的待定常数 $K(x)$，将余项改写为：</p>
              $$R_n(x) = f(x) - p_n(x) = K(x)\,\pi_{n+1}(x), \qquad \text{即定义 } K(x) = \frac{f(x) - p_n(x)}{\pi_{n+1}(x)}$$`
            },
            {
              label: '第 2 步 · 固定 x、引入动变量 t，构造辅助函数 Φ(t)',
              body: R`<p>将 $x$ 视为<strong>固定常数</strong>，引入自变量 $t \in [a,b]$，构造辅助函数：</p>
              $$\Phi(t) = f(t) - p_n(t) - K(x)\,\pi_{n+1}(t)$$
              <p>统计 $\Phi(t)$ 在 $[a,b]$ 上的互异零点个数：</p>
              <ul>
                <li>在全部 $n+1$ 个插值节点 $t = x_0, x_1, \dots, x_n$ 处：$f(x_i)-p_n(x_i)=0$ 且 $\pi_{n+1}(x_i)=0 \implies \Phi(x_i)=0$；</li>
                <li>在固定非节点 $t = x$ 处：由第 1 步对 $K(x)$ 的定义，恰有 $\Phi(x) = f(x) - p_n(x) - K(x)\pi_{n+1}(x) = 0$。</li>
              </ul>
              <p>合计 <strong>$n + 2$ 个互异零点</strong>。</p>`
            },
            {
              label: '第 3 步 · 连续应用 n+1 次 Rolle 中值定理',
              body: R`<p>每次应用 Rolle 定理，任意两相邻零点之间至少存在一个导数零点（零点个数减 1，求导阶数加 1）：</p>
              <ul>
                <li>$\Phi(t)$ 有 $n+2$ 个零点 $\implies \Phi'(t)$ 在 $(a,b)$ 内至少有 $n+1$ 个零点；</li>
                <li>$\Phi'(t)$ 有 $n+1$ 个零点 $\implies \Phi''(t)$ 在 $(a,b)$ 内至少有 $n$ 个零点；</li>
                <li>……如此连续应用 <strong>$n+1$ 次 Rolle 定理</strong> $\implies \Phi^{(n+1)}(t)$ 在 $(a,b)$ 内<strong>至少存在 1 个零点 $\xi$</strong>，满足 $\Phi^{(n+1)}(\xi) = 0$。</li>
              </ul>`
            },
            {
              label: '第 4 步 · 计算 n+1 阶导数完成证明',
              body: R`<p>对 $\Phi(t) = f(t) - p_n(t) - K(x)\,\pi_{n+1}(t)$ 逐项求 $n+1$ 阶导数：</p>
              <ul>
                <li>$p_n(t)$ 是次数 $\le n$ 的多项式 $\implies p_n^{(n+1)}(t) \equiv 0$；</li>
                <li>$\pi_{n+1}(t) = t^{n+1} + c_n t^n + \cdots$ 是首一 $n+1$ 次多项式 $\implies \pi_{n+1}^{(n+1)}(t) \equiv (n+1)!$。</li>
              </ul>
              <p>代入零点 $t = \xi$ 即得：</p>
              $$0 = \Phi^{(n+1)}(\xi) = f^{(n+1)}(\xi) - 0 - K(x)\cdot (n+1)! \implies K(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}$$
              <p>代回第 1 步，<strong>TH 4.1.2 截断误差公式得证</strong>。（注：该“构造辅助函数 $\Phi(t)$ + 连续应用 Rolle 定理”的证明框架只需按重数统计零点，即可直接推广至 Hermite 插值余项的证明。）</p>`
            }
          ]
        },
        examples: [
          {
            id: 'ex-ch4-lag-fast',
            title: '总结 & 卷一高频母题：高次多项式的低次插值 10 秒秒杀',
            source: '总结 P16 / 卷一填空第4题',
            tier: 'core',
            question: R`设 $f(x) = 2009x^5 + 2007x^3 + 2006x + 2005$，求以 $-2, -1, 0, 1, 2$ 为插值节点的不超过 4 次的插值多项式 $L_4(x)$。`,
            hint: R`5 个节点构造 $L_4(x)$，利用唯一性：$f(x)-L_4(x)$ 是 5 次首项系数为 $2009$、且以 $-2,-1,0,1,2$ 为 5 个零点的多项式！`,
            solution: R`
              <p>因 $f(x)$ 是 5 次多项式，且 $R_4(x) = f(x) - L_4(x)$ 在 5 个节点 $-2,-1,0,1,2$ 处均为 $0$，而 $f^{(5)}(\xi)/5! = 2009$，故精确余项就是：</p>
              $$f(x) - L_4(x) = 2009(x+2)(x+1)x(x-1)(x-2) = 2009x(x^2-1)(x^2-4) = 2009(x^5 - 5x^3 + 4x)$$
              <p>移项一秒得解：</p>
              $$L_4(x) = f(x) - 2009(x^5 - 5x^3 + 4x) = (2007+10045)x^3 + (2006-8036)x + 2005 = \mathbf{12052x^3 - 6030x + 2005}$$`
          }
        ]
      },
      {
        id: 'ch4-s2',
        title: '4.3–4.4 Newton 差商、六大性质与 Hermite 重节点插值（★ 必考 7 分大题！）',
        tier: 'core',
        pptRange: 'PPT P17–P39 + 总结 P13–P14, P16–P18',
        intuition: R`为了克服 Lagrange “加一个点就要全部推倒重来”的致命缺点，<strong>Newton 插值</strong>采用“叠积木”思想：$N_n(x) = N_{n-1}(x) + c_n\prod_{i=0}^{n-1}(x-x_i)$，加新点只需在末尾添一块新积木！而每块积木的系数 $c_k$ 正是<strong>差商</strong>。更妙的是，当节点重合在一起时，差商的极限直接变成<strong>导数除以阶乘</strong>，从而把带导数条件的 <strong>Hermite 插值</strong>无缝统一进一张 Newton 重节点差商表里！`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">🧭 直观切入：新增数据节点时如何避免推倒重算？——Newton 承袭式构造方法</div>
            <p>承接上节指出的局限：若已基于 3 个节点 $(x_0, y_0), (x_1, y_1), (x_2, y_2)$ 求出二次插值多项式 $N_2(x)$，此时若需补充第 4 个观测点 $(x_3, y_3)$，Lagrange 方法因基函数全局耦合而不得不全部重算。</p>
            <p>Newton 插值则采取<strong>承袭式递推构造</strong>：<strong>保持已求得的 $N_2(x)$ 完全不变，仅在其末尾追加一项增量修正项</strong>。下面分步导出这一增量基架的具体形式。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 确定增量项结构：保证原有节点插值条件不被破坏</div>
            <p>将 $N_2(x)$ 升级为 $N_3(x) = N_2(x) + \Delta_3(x)$ 时，新增项 $\Delta_3(x)$ 必须同时满足两项约束：</p>
            <ol style="margin:6px 0;padding-left:20px;">
              <li>在原有 3 个节点 $x_0, x_1, x_2$ 处，$N_2(x)$ 已精确满足插值条件，因此新增项在这 3 点处<strong>必须恒为 $0$</strong>，故必含因式 $c_3 (x - x_0)(x - x_1)(x - x_2)$；</li>
              <li>在新增节点 $x_3$ 处，只需确定唯一待定常数 $c_3$ 使 $N_3(x_3) = y_3$ 即可。</li>
            </ol>
            <p>依此逐级承袭构造，从 0 次递推至 $n$ 次，便得到 <strong>Newton 插值多项式的一般形式</strong>：</p>
            $$N_n(x) = c_0 + c_1(x-x_0) + c_2(x-x_0)(x-x_1) + \cdots + c_n(x-x_0)\cdots(x-x_{n-1})$$
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 逐点代入确定系数 $c_k$：差商概念的自然导出</div>
            <p>依次代入节点 $x_0, x_1, x_2$，即可逐一解出待定系数 $c_0, c_1, c_2$：</p>
            <ul>
              <li>代入 $x = x_0$：后续各项均归零 $\implies c_0 = f(x_0)$，记作 <strong>0 阶差商</strong> $f[x_0]$；</li>
              <li>代入 $x = x_1$：$f(x_1) = f(x_0) + c_1(x_1-x_0) \implies c_1 = \dfrac{f(x_1) - f(x_0)}{x_1 - x_0}$，即两点割线斜率，记作 <strong>1 阶差商</strong> $f[x_0, x_1]$；</li>
              <li>代入 $x = x_2$：$f(x_2) = f[x_0] + f[x_0,x_1](x_2-x_0) + c_2(x_2-x_0)(x_2-x_1)$，移项并分离出 $f[x_1, x_2]$ 化简即得：
                $$c_2 = \frac{f[x_1, x_2] - f[x_0, x_1]}{x_2 - x_0} \triangleq f[x_0, x_1, x_2]$$</li>
            </ul>
            <p>由此可见，“差商”的本质即<strong>“相邻两低一阶差商之差，除以首尾节点之差”</strong>。将其排布为下三角形式的<strong>差商表</strong>：每个表项均由“（左下格 $-$ 左上格）$\div$（当前行节点 $x$ $-$ 跨行对应的顶部节点 $x$）”递推得出。此后若再追加第 $n+1$ 个节点，只需在差商表底部补算一行，此前所有计算结果均无需改动；最后读取<strong>主对角线元素</strong>作为系数 $c_0, c_1, \dots, c_n$ 即得完整插值多项式。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 差商六大性质的内在逻辑关联</div>
            <p>课程 PPT 给出了 6 条差商性质（性质 4.3.1–4.3.6）。若孤立记忆容易混淆，而从来源上看它们均统一于插值唯一性与余项对照（具体证明见下文分步推导）：</p>
            <ul>
              <li>由于同节点构造的 $L_n(x) \equiv N_n(x)$，比较两边最高次项 $x^n$ 的系数，立得<strong>性质 4.3.1（线性组合表示）</strong>；观察其求和形式关于节点下标完全对称，顺即推出<strong>性质 4.3.2（对称性）</strong>；</li>
              <li>对照 Newton 余项 $f[x_0,\dots,x_n,x]\pi_{n+1}(x)$ 与 Lagrange 余项 $\frac{f^{(n+1)}(\xi)}{(n+1)!}\pi_{n+1}(x)$，直接得到高频考点<strong>性质 4.3.3</strong>：
                $$f[x_0, x_1, \dots, x_k] = \frac{f^{(k)}(\xi)}{k!}$$
                <strong>核心推论</strong>：对任意 $n$ 次多项式 $a x^n + \cdots$，其 <strong>$n$ 阶差商（共 $n+1$ 个节点）恒等于首项系数 $a$</strong>，<strong>高于 $n$ 阶的差商恒等于 $0$</strong>，与节点的具体取值（如 $2^0, 2^1, \dots, 2^8$）完全无关。</li>
            </ul>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 4 步 · 节点重合极限：从 Newton 插值自然推广至 Hermite 重节点插值</div>
            <p>在轨道规划或机械臂轨迹控制等工程问题中，往往不仅已知离散位置 $f(x_i)$，同时还给定该处的速度 $f'(x_i)$（乃至加速度 $f''(x_i)$）。要求插值多项式同时匹配函数值与导数值，这便引出了 <strong>Hermite 插值</strong>。</p>
            <p>教材中的双基函数 $\alpha_i(x), \beta_i(x)$ 形式较为繁琐，手算易出错；更为简洁通用的方法是利用<strong>节点重合取极限</strong>的思想将 Hermite 插值直接纳入差商框架：</p>
            <ul>
              <li>令互异节点 $x_1 \to x_0$：一阶差商 $f[x_0, x_1] = \dfrac{f(x_1)-f(x_0)}{x_1-x_0} \longrightarrow \mathbf{f'(x_0)}$；</li>
              <li>令三个节点 $x_0, x_1, x_2$ 重合于同一点 $x_0$：由性质 4.3.3，二阶差商 $f[x_0, x_1, x_2] = \dfrac{f''(\xi)}{2!} \longrightarrow \mathbf{\dfrac{f''(x_0)}{2!}}$；</li>
              <li>一般地，$k+1$ 个重合节点的 $k$ 阶差商等于 $\mathbf{\dfrac{f^{(k)}(x_i)}{k!}}$（<strong>性质 4.3.4</strong>）。</li>
            </ul>
            <p class="lecture-analogy">🎯 <strong>方法归纳（7 分大题通用解法）</strong>：处理带导数条件的 Hermite 插值问题，<strong>无需记忆额外的双基函数公式</strong>。只需在差商表第一列中按条件重数重复列出对应节点（给定 $f, f'$ 则重复 2 次 $x_i, x_i$；给定 $f, f', f''$ 则重复 3 次 $x_i, x_i, x_i$）。向右递推时，凡遇到同节点相减呈 $0/0$ 型的表项，一阶直接填入 $f'(x_i)$，二阶务必除以 $2!$ 填入 $f''(x_i)/2!$，其余非重合表项仍按常规差商公式计算；最后取<strong>主对角线系数</strong>组合即得 Hermite 插值多项式。</p>
          </div>

          <details class="pause-think">
            <summary>思考验证：若将全部 $n+1$ 个节点重合于同一点 $x_0$，Newton 重节点插值多项式将退化为微积分中的何种经典展开式？</summary>
            <div class="pause-think-body">
              <p><strong>恰好退化为 $n$ 次 Taylor 多项式。</strong>此时主对角线依次为 $f(x_0),\; f'(x_0),\; \frac{f''(x_0)}{2!},\; \dots,\; \frac{f^{(n)}(x_0)}{n!}$，拼接后即为 $f(x_0)+f'(x_0)(x-x_0)+\frac{f''(x_0)}{2!}(x-x_0)^2+\cdots+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n$。这一对应关系亦是牢记“二阶重节点差商须除以 $2!$、三阶须除以 $3!$”的直观依据。</p>
            </div>
          </details>

          <details class="pause-think">
            <summary>自测思考：差商表中节点的排列顺序是否必须递增？若已知 $f(1), f'(1), f(2), f'(2)$，按 $2, 2, 1, 1$ 排序与按 $1, 1, 2, 2$ 排序得到的插值多项式是否相同？</summary>
            <div class="pause-think-body">
              <p><strong>最终多项式完全一致。</strong>Hermite 插值多项式同样满足存在唯一性，改变节点排列顺序仅相当于切换了多项式的展开基（按 $(x-2)$ 展开而非按 $(x-1)$ 展开），展开合并同类项后所得多项式完全相同。（手算时建议将重合节点相邻排列，便于直接填入对应导数值。）</p>
            </div>
          </details>

          <div class="callout core-box">
            <div class="callout-title">🔥 Newton 插值公式与差商六大性质（PPT P20–P38，全部标红必背！）</div>
            <p><strong>差商递推定义</strong>：$f[x_i]=y_i$，$f[x_0,x_1,\dots,x_n]=\dfrac{f[x_0,\dots,x_{n-2},x_n]-f[x_0,\dots,x_{n-1}]}{x_n-x_{n-1}} = \dfrac{f[x_1,\dots,x_n]-f[x_0,\dots,x_{n-1}]}{x_n-x_0}$。</p>
            <p><strong>Newton 插值多项式</strong>：
              $$N_n(x) = f[x_0] + f[x_0,x_1](x-x_0) + f[x_0,x_1,x_2](x-x_0)(x-x_1) + \cdots + f[x_0,\dots,x_n]\prod_{j=0}^{n-1}(x-x_j)$$
              <strong>余项（红框）</strong>：$R_n(x) = f[x_0,\dots,x_n,x]\pi_{n+1}(x) \approx N_{n+1}(x)-N_n(x)$。</p>
            <table class="data-table">
              <thead><tr><th>编号</th><th>性质名称</th><th>公式与考场秒杀用法</th></tr></thead>
              <tbody>
                <tr><td><strong>性质 4.3.1</strong></td><td>线性组合（总结 P18 证明题）</td><td>$f[x_0,\dots,x_n]=\displaystyle\sum_{i=0}^n\frac{f(x_i)}{\pi'_{n+1}(x_i)}$（证：比较 $L_n$ 与 $N_n$ 的最高次项系数！）</td></tr>
                <tr><td><strong>性质 4.3.2</strong></td><td><strong>对称性</strong></td><td>差商与节点排列次序无关：$f[x_0,x_1,x_2]=f[x_2,x_0,x_1]$（列差商表及知差商反推差商必用！）</td></tr>
                <tr><td><strong>性质 4.3.3</strong></td><td><strong>与高阶导数关系</strong></td><td>$f[x_0,\dots,x_k]=\dfrac{f^{(k)}(\xi)}{k!}$ $\implies$ <strong>$n$ 次多项式 $ax^n+\dots$ 的 $n$ 阶差商恒等于 $a$，大于 $n$ 阶差商恒等于 $0$！</strong></td></tr>
                <tr><td><strong>性质 4.3.4</strong></td><td><strong>重节点差商（Hermite 核心！）</strong></td><td>$f[\underbrace{x_i,x_i,\dots,x_i}_{k+1\text{个}}]=\dfrac{f^{(k)}(x_i)}{k!}$（一阶直接填 $f'(x_i)$，二阶必须填 $f''(x_i)/2!$，三阶填 $f'''(x_i)/6$！）</td></tr>
                <tr><td><strong>性质 4.3.5</strong></td><td>差商的导数</td><td>$\dfrac{d}{dx}f[x_0,\dots,x_{k-1},x]=\dfrac{f^{(k+1)}(\xi)}{(k+1)!}$（第 6 章数值微分误差推导用到）</td></tr>
                <tr><td><strong>性质 4.3.6</strong></td><td>多项式降次性</td><td>$n$ 次多项式的 $k$ 阶差商 $f[x_0,\dots,x_{k-1},x]$ 是 $x$ 的 $n-k$ 次多项式</td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout theorem">
            <div class="callout-title">4.4 Hermite 插值（带导数条件）的两种构造法与截断误差（PPT P31–P37）</div>
            <ol style="margin:4px 0 0;padding-left:20px;">
              <li><strong>首选考场通法：重节点 Newton 差商表</strong>（几阶导数就重复写几次节点：已知 $f,f'$ 写 2 次；已知 $f,f',f''$ 写 3 次），同节点相减无意义处直接填入 $\frac{f^{(k)}(x_i)}{k!}$，其余正常相减除，取主对角线拼出多项式！</li>
              <li><strong>一般 $2n+1$ 次 Hermite 插值余项（必背，大题必问！）</strong>：若共给 $N+1$ 个条件，节点 $x_i$ 重数为 $m_i$（$\sum m_i = N+1$），则
                $$R_N(x) = \frac{f^{(N+1)}(\xi)}{(N+1)!}\prod_{i}(x-x_i)^{m_i}$$
                特别地，每个节点都给 $f(x_i), f'(x_i)$ 时：$R_{2n+1}(x) = \dfrac{f^{(2n+2)}(\xi)}{(2n+2)!}\prod_{i=0}^n(x-x_i)^2$。</li>
            </ol>
          </div>`,
        derivation: {
          title: '分步严格推导：Newton 差商线性组合公式（性质 4.3.1）与重节点极限 f^(k)(x0)/k! 的证明',
          steps: [
            {
              label: '第 1 步 · 借用插值唯一性，建立 Lagrange 与 Newton 的恒等关系',
              body: R`<p>给定 $n+1$ 个互异节点 $x_0, x_1, \dots, x_n$，无论采用 Lagrange 公式构造 $L_n(x)$，还是采用 Newton 承袭形式构造 $N_n(x)$，两者均为次数 $\le n$ 且过全部 $n+1$ 个点的多项式。由 <strong>TH 4.1.1 存在唯一性</strong>，必有恒等式：</p>
              $$L_n(x) \equiv N_n(x)$$
              <p>既然两多项式恒等，其展开后<strong>最高次项 $x^n$ 的系数必然相等</strong>。</p>`
            },
            {
              label: '第 2 步 · 比较 x^n 系数，同时导出性质 4.3.1 与对称性 4.3.2',
              body: R`<p>分别提取两边 $x^n$ 的系数：</p>
              <ul>
                <li>在 $N_n(x) = f[x_0] + \cdots + f[x_0,\dots,x_n]\prod_{j=0}^{n-1}(x-x_j)$ 中，前面各项次数均不超过 $n-1$，唯一含 $x^n$ 的是最后一项，其系数恰为 <strong>$f[x_0, \dots, x_n]$</strong>；</li>
                <li>在 $L_n(x) = \displaystyle\sum_{i=0}^n f(x_i)\frac{\pi_{n+1}(x)}{(x-x_i)\pi'_{n+1}(x_i)}$ 中，每一项分子 $\dfrac{\pi_{n+1}(x)}{x-x_i} = \prod_{j\neq i}(x-x_j)$ 均为首一 $n$ 次多项式（$x^n$ 系数为 $1$），故总 $x^n$ 系数为 $\displaystyle\sum_{i=0}^n \frac{f(x_i)}{\pi'_{n+1}(x_i)}$。</li>
              </ul>
              <p>左右两式相等，即证<strong>性质 4.3.1</strong>：$\displaystyle f[x_0,\dots,x_n] = \sum_{i=0}^n \frac{f(x_i)}{\pi'_{n+1}(x_i)}$。进一步观察右端和式，任意调换节点 $x_0, \dots, x_n$ 的排列次序均不改变求和结果，从而<strong>性质 4.3.2（对称性）随之得证</strong>。</p>`
            },
            {
              label: '第 3 步 · 引入辅助点 x，建立差商与高阶导数的联系（性质 4.3.3）',
              body: R`<p>任取非节点 $x$ 作为临时新增的第 $n+2$ 个节点，在 Newton 表达式末尾追加一层增量项得到 $N_{n+1}(t)$：</p>
              $$N_{n+1}(t) = N_n(t) + f[x_0, \dots, x_n, x]\,\pi_{n+1}(t)$$
              <p>令 $t = x$，因 $N_{n+1}$ 满足过点条件 $N_{n+1}(x) = f(x)$，移项立得 Newton 余项：$R_n(x) = f(x) - N_n(x) = f[x_0, \dots, x_n, x]\,\pi_{n+1}(x)$。</p>
              <p>将其与 TH 4.1.2 的余项 $\dfrac{f^{(n+1)}(\xi)}{(n+1)!}\pi_{n+1}(x)$ 对照并消去非零因子 $\pi_{n+1}(x)$，即得<strong>性质 4.3.3</strong>：</p>
              $$f[x_0, \dots, x_n, x] = \frac{f^{(n+1)}(\xi)}{(n+1)!} \quad\Longrightarrow\quad \text{一般地 } f[x_0, \dots, x_k] = \frac{f^{(k)}(\xi)}{k!}$$`
            },
            {
              label: '第 4 步 · 利用夹逼定理取节点重合极限，导出性质 4.3.4',
              body: R`<p>在性质 4.3.3 的等式 $f[x_0, x_1, \dots, x_k] = \dfrac{f^{(k)}(\xi)}{k!}$ 中，中值点 $\xi$ 恒位于最小节点与最大节点之间，即 $\min(x_i) \lt \xi \lt \max(x_i)$。</p>
              <p>令这 $k+1$ 个互异节点 $x_0, x_1, \dots, x_k$ 同时趋近于同一点 $x^*$，由<strong>夹逼定理</strong>必有 $\xi \to x^*$。只要 $f^{(k)}$ 在 $x^*$ 处连续，即证<strong>性质 4.3.4</strong>：</p>
              $$f[\underbrace{x^*, x^*, \dots, x^*}_{k+1\text{个}}] = \lim_{x_0,\dots,x_k \to x^*} f[x_0, \dots, x_k] = \lim_{\xi \to x^*} \frac{f^{(k)}(\xi)}{k!} = \frac{f^{(k)}(x^*)}{k!}$$
              <p>由此得到完整逻辑闭环：一阶重节点填入 $f'(x^*)$，二阶填入 $f''(x^*)/2!$，三阶填入 $f'''(x^*)/3!$。</p>`
            }
          ]
        },
        demo: {
          id: 'demo-ch4-dd',
          title: 'Newton / Hermite 重节点差商表逐列步进生成器（含 PPT 例题与卷三大题）'
        },
        examples: [
          {
            id: 'ex-ch4-dd-kill',
            title: '总结 P16 高频差商填空全家桶（每套卷必出 1~2 空！）',
            source: '总结 P16 / 卷二第5题',
            tier: 'core',
            question: R`(1) 已知 $f(x)=x^7+x^3+x+1$，则 $f[2^0,2^1,\dots,2^8]=\underline{\quad}$，$f[3^0,3^1,\dots,3^7]=\underline{\quad}$。<br/>
            (2) 已知 $f(x)=x^4-2017x^3+2018x^2+2019x+m$，若 $f[0,1,2,3]=2017$，则 $f[1,2,3,4]=\underline{\quad}$。<br/>
            (3) 已知 $f(x)=x^3+3x^2+5$，若 $f[0,m,n]=2.5$，求 $f[-2,m,n]$ 与 $f[0,m,n,-2]$。`,
            hint: R`全部用性质 4.3.3（高阶导数）+ 性质 4.3.2（对称性）+ 差商递推定义一秒反推！`,
            solution: R`
              <p><strong>(1)</strong> $f(x)$ 是 7 次首一多项式：$f[2^0,\dots,2^8]$ 共 9 个节点，是 <strong>8 阶差商</strong>（$>7$），必为 <strong>$0$</strong>；$f[3^0,\dots,3^7]$ 共 8 个节点，是 <strong>7 阶差商</strong> $= f^{(7)}(\xi)/7! = \mathbf{1}$！（与节点具体值 $2^k, 3^k$ 完全无关！）</p>
              <p><strong>(2)</strong> $f(x)$ 是 4 次首一多项式，故 4 阶差商 $f[0,1,2,3,4]=1$！由定义：
              $$1 = f[0,1,2,3,4] = \frac{f[1,2,3,4] - f[0,1,2,3]}{4 - 0} = \frac{f[1,2,3,4] - 2017}{4} \implies f[1,2,3,4] = \mathbf{2021}$$（其余低次项系数 $2017,2018,m$ 均不影响 4 阶差商）。</p>
              <p><strong>(3)</strong> $f(x)$ 是 3 次首一多项式 $\implies$ 3 阶差商 $f[0,m,n,-2] = \mathbf{1}$！再由对称性与定义：
              $$1 = f[0,m,n,-2] = f[-2,m,n,0] = \frac{f[0,m,n] - f[-2,m,n]}{0 - (-2)} = \frac{2.5 - f[-2,m,n]}{2} \implies f[-2,m,n] = \mathbf{0.5}$$。</p>`
          },
          {
            id: 'ex-ch4-hermite-err',
            title: '总结 P17 经典大题：Hermite 插值多项式与误差界估计',
            source: '总结 P17',
            tier: 'core',
            question: R`求不超过三次的多项式 $p(x)$，满足 $f(1)=1,\; f'(1)=1,\; f(2)=3,\; f'(2)=-1$；若 $|f^{(4)}(x)|\le 1\;(\forall x\in[1,2])$，求 $p(x)$ 在 $[1,2]$ 上的最大误差界。`,
            hint: R`写 4 个重节点 $1, 1, 2, 2$ 列差商表；误差界用 $|R_3(x)|\le \frac{M_4}{4!}\max_{[1,2]}(x-1)^2(x-2)^2$，极值在中点 $x=1.5$ 取到！`,
            solution: R`
              <p><strong>① 列重节点差商表</strong>（节点 $1, 1, 2, 2$）：</p>
              <table class="data-table">
                <thead><tr><th>$x_i$</th><th>0阶</th><th>1阶</th><th>2阶</th><th>3阶</th></tr></thead>
                <tbody>
                  <tr><td>$1$</td><td><strong>$1$</strong></td><td></td><td></td><td></td></tr>
                  <tr><td>$1$</td><td>$1$</td><td><strong>$1$</strong> ($f'(1)$)</td><td></td><td></td></tr>
                  <tr><td>$2$</td><td>$3$</td><td>$2$</td><td><strong>$1$</strong></td><td></td></tr>
                  <tr><td>$2$</td><td>$3$</td><td>$-1$ ($f'(2)$)</td><td>$-3$</td><td><strong>$-4$</strong></td></tr>
                </tbody>
              </table>
              <p>故 $p(x) = 1 + (x-1) + (x-1)^2 - 4(x-1)^2(x-2)$。</p>
              <p><strong>② 求最大误差界</strong>：$R_3(x)=\dfrac{f^{(4)}(\xi)}{4!}(x-1)^2(x-2)^2$。因 $(x-1)(x-2)$ 在 $[1,2]$ 上绝对值最大在 $x=\frac{3}{2}$ 处，值为 $\frac{1}{4}$，平方为 $\frac{1}{16}$！故
              $$|R_3(x)| \le \frac{1}{24}\cdot \frac{1}{16} = \mathbf{\frac{1}{384}}$$（这也正是 PPT P49 分段三次 Hermite 误差常数 $\frac{h^4}{384}M_4$ 的来源！）。</p>`
          }
        ]
      },
      {
        id: 'ch4-s3',
        title: '4.5–4.6 龙格现象、分段低次插值与三次样条插值（★ 填空必考三次样条求系数！）',
        tier: 'core',
        pptRange: 'PPT P40–P62 + 总结 P15, P17',
        intuition: R`多项式次数越高插值一定越准吗？<strong>错！</strong>著名的<strong>龙格现象</strong>表明：等距节点高次插值在区间两端会疯狂震荡（PPT 强调一般限定 $n \lt 7$）。解决之道是<strong>“化整为零”做分段低次插值</strong>：分段一次/二次简单但拐角处有棱角不光滑，于是发明了工业界神级曲线——<strong>三次样条（Cubic Spline）</strong>：每段是三次多项式，且在所有内节点处<strong>函数值、一阶导、二阶导全部连续</strong>（视觉与曲率完全丝滑！）。`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📖 核心动机：插值次数越高，逼近精度是否必然越高？——龙格现象的揭示</div>
            <p>在掌握 Lagrange 与 Newton 插值之后，一个自然的直觉猜想是：给定更多测量节点（例如 20 个点）并构造更高次插值多项式（如 19 次多项式），逼近精度应当随之单调提升。</p>
            <p>然而，1901 年德国数学家龙格（Runge）以光滑有界函数 $y(x) = \dfrac{1}{1+25x^2}$ 在 $[-1, 1]$ 上进行等距多项式插值实验，揭示了截然相反的现象：随着次数升高，尽管区间中部贴合良好，但在左右两端 $[-1, -0.7]$ 与 $[0.7, 1]$ 附近，插值多项式出现<strong>剧烈震荡且误差发散</strong>——当 $n=10$ 时最大误差已达 $1.8$（原函数最大值仅为 $1$），当 $n=18$ 时误差更是飙升至 <strong>$26.96$</strong>。这就是著名的<strong>龙格现象（Runge Phenomenon）</strong>。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 放弃全局高次插值，转向“化整为零”的分段低次插值</div>
            <p>鉴于全局高次多项式刚性过强、局部扰动会波及全局（课程 PPT 明确指出全局多项式插值通常限定 <strong>$n \lt 7$</strong>），合理的解决策略是将区间 $[a,b]$ 划分为若干小区间 $[x_{i-1}, x_i]$（步长 $h$），在每个子区间上分别采用性态良好的低次多项式：</p>
            <ul>
              <li><strong>分段一次（线性）插值</strong>：相邻两点以直线相连构成折线。随网格加密 $h \to 0$，误差界 $\frac{1}{8}M_2 h^2 \to 0$ 稳定收敛，彻底消除龙格震荡；缺点在于每个连接节点 $x_i$ 处存在尖锐<strong>棱角</strong>（一阶导数 $g'_1$ 发生跳变）；</li>
              <li><strong>分段二次（抛物线）插值</strong>：每三个相邻节点构造一段抛物线，误差阶提升至 $\frac{1}{12}M_3 h^3$，但分段拼接点处的切线斜率仍不连续；</li>
              <li><strong>分段三次 Hermite 插值</strong>：在每小段上用三次多项式同时匹配两端函数值与一阶导数，误差界达 $\frac{h^4}{384}M_4$ 且保证 $C^1$ 光滑——局限在于须预先已知全部节点的导数值 $f'(x_i)$，工程实测中常难以直接获取。</li>
            </ul>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 弹性压条的物理启示：三次样条的自由度核算</div>
            <p>传统船体与机身放样设计中，工程师在图纸上固定若干型值点（插值节点），借助富有弹性的细木条或钢片（英文称 <strong>Spline，样条</strong>）贴靠各点自然弯曲。力学原理表明，弹性压条会自发使总弯曲应变能 $\int [S''(x)]^2 dx$ 达到极小，从而不仅经过各节点且切线平滑，连<strong>曲率（二阶导 $S''$）也处处连续</strong>。</p>
            <p>将其严格数学化即得<strong>定义 4.6.1（三次样条插值函数）</strong>：在 $n$ 个子区间 $[x_{i-1}, x_i]$ 上每段均为三次多项式 $S_i(x) = a_i x^3 + b_i x^2 + c_i x + d_i$。对其自由度进行核算：</p>
            <ul>
              <li><strong>总未知数个数</strong>：$n$ 段，每段 4 个系数 $\implies$ 一共 <strong>$4n$ 个未知数</strong>；</li>
              <li><strong>已有约束方程数</strong>：
                <br/>① 每段左右两个端点均须经过数据点（$S_i(x_{i-1})=y_{i-1},\; S_i(x_i)=y_i$）$\implies$ <strong>$2n$ 个方程</strong>（自动保证 $S(x)$ 连续）；
                <br/>② 在 $n-1$ 个内节点 $x_1, \dots, x_{n-1}$ 处，左一阶导等于右一阶导 $S'_- = S'_+$ $\implies$ <strong>$n-1$ 个方程</strong>；
                <br/>③ 在 $n-1$ 个内节点 $x_1, \dots, x_{n-1}$ 处，左二阶导等于右二阶导 $S''_- = S''_+$ $\implies$ <strong>$n-1$ 个方程</strong>。</li>
            </ul>
            <p>总计已有 $2n + (n-1) + (n-1) = \mathbf{4n - 2}$ 个方程，与 $4n$ 个待定系数相比，<strong>恰好还差 2 个自由度</strong>。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 补足剩余 2 个自由度：四类边界条件的物理含义</div>
            <p>缺少的 2 个条件正对应区间左端点 $x_0$ 与右端点 $x_n$ 处的端点约束。根据端点固定方式的不同，课程 PPT 给出了 <strong>4 类标准边界条件</strong>：</p>
            <ul>
              <li><strong>条件一（已知二阶导 $M_0, M_n$）</strong>：特别当 $M_0 = M_n = 0$ 时，对应弹性压条两端自由伸直、不受弯矩的物理状态，称为<strong>自然三次样条</strong>——它是过给定节点的所有 $C^2$ 函数中<strong>弯曲能量最小、最光滑的函数</strong>；</li>
              <li><strong>条件二（固支边界，已知一阶导 $y'_0, y'_n$）</strong>：对应将压条两端按指定斜率夹持固定；</li>
              <li><strong>条件三（三阶导边界 / 非扭结）</strong>与<strong>条件四（周期边界）</strong>：适用于首尾衔接的闭合轮廓曲线，要求 $M_n = M_0,\; M_{n+1} = M_1$。</li>
            </ul>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 4 步 · 将 $4n$ 阶降至 $n-1$ 阶：大 $M$ 法三弯矩方程与考点归纳</div>
            <p>直接求解 $4n$ 阶线性方程组计算量过大。工程上通常采用<strong>大 $M$ 法</strong>：以各节点处的二阶导数（力学中称为弯矩）$M_i = S''(x_i)$ 作为核心未知量。因每段三次多项式的二阶导 $S_i''(x)$ 为线性函数，连续积分两次即可由 $M_{i-1}, M_i$ 显式表示 $S_i(x)$，再施加内节点一阶导连续条件（完整 5 步推导见下方分步推导），方程组即化简为仅含 3 条对角线的<strong>三弯矩方程组</strong>：</p>
            $$\mu_i M_{i-1} + 2 M_i + \lambda_i M_{i+1} = d_i \qquad (i = 1, 2, \dots, n-1)$$
            <p>由于 $\mu_i + \lambda_i = 1 \lt 2$，其系数矩阵为<strong>严格对角占优的三对角矩阵</strong>，可直接调用第 2 章的追赶法以 $O(n)$ 复杂度高效求解全部 $M_i$。</p>
            <p class="lecture-analogy">🔥 <strong>关键技巧（填空高频考点）</strong>：真题常给出含待定参数 $a, b$ 的分段三次函数，已知其为三次样条，要求确定 $a, b$。此类问题<strong>无需套用三弯矩方程</strong>，直接依据定义 4.6.1 在内节点处列出 $S_- = S_+,\; S'_- = S'_+,\; S''_- = S''_+$，且<strong>优先从次数最低的二阶导 $S''$ 切入</strong>，通常即可迅速解出参数。</p>
          </div>

          <details class="pause-think">
            <summary>思考验证：为什么工业界 CAD、字体轮廓与过山车轨道普遍采用“三次样条”，而较少选用“二次样条”？</summary>
            <div class="pause-think-body">
              <p>可从两方面分析：① <strong>自由度不对称</strong>：二次样条每段含 3 个系数共 $3n$ 个未知数，过点条件 $2n$ 个加内节点 $S'$ 连续条件 $n-1$ 个合计 $3n-1$ 个方程，仅余 <strong>1 个</strong>自由度，无法在左右两端对称地施加边界条件；② <strong>曲率不连续</strong>：二次多项式的二阶导为分段常数，拼接点处曲率发生阶跃——在轨道设计中将导致离心加速度突变，引发剧烈冲击。因此“三次”是实现 $C^2$ 光滑连续的最低阶选择。</p>
            </div>
          </details>

          <details class="pause-think">
            <summary>自测思考：三弯矩方程组 $\mu_i M_{i-1} + 2M_i + \lambda_i M_{i+1} = d_i$ 是否必然存在唯一解？如何结合第 2、3 章定理简短证明？</summary>
            <div class="pause-think-body">
              <p><strong>必然存在唯一解。</strong>因为步长 $h_i, h_{i+1} \gt 0$，故 $\mu_i \gt 0,\; \lambda_i \gt 0$ 且 $\mu_i + \lambda_i = 1$。主对角线元素恒为 $2$，严格大于同行非对角元绝对值之和 $|\mu_i| + |\lambda_i| = 1$，系数矩阵为<strong>严格对角占优三对角阵</strong>——由此既保证非奇异（解唯一），又保证追赶法数值稳定且 Jacobi/GS 迭代必然收敛。</p>
            </div>
          </details>

          <div class="callout theorem">
            <div class="callout-title">龙格现象 &amp; 分段低次插值误差界（PPT P40–P49 + 总结 P15）</div>
            <ul>
              <li><strong>龙格现象</strong>：对 $y(x)=\dfrac{1}{1+25x^2}\;([-1,1])$ 等距插值，$n=10$ 误差 $1.8$，$n=18$ 误差飙升至 $26.96$！故全局多项式插值一般限定 <strong>$n \lt 7$</strong>。</li>
              <li><strong>分段一次（线性）插值</strong>：误差界 $E(g_1) \le \mathbf{\dfrac{1}{8}M_2 h^2}$（$M_2=\max|y''|$），优点计算简单误差小，缺点中间节点不光滑。</li>
              <li><strong>分段二次插值</strong>：误差界 $E(g_2) \le \mathbf{\dfrac{1}{12}M_3 h^3}$（$M_3=\max|y'''|$），仍不能保证拼接点光滑。</li>
              <li><strong>分段三次 Hermite 插值</strong>：误差界 $|R_{3,i}(x)| \le \dfrac{h^4}{384}M_4$（需已知所有节点一阶导）。</li>
            </ul>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 定义 4.6.1：三次样条插值函数 &amp; 大 M 法三弯矩方程组（PPT P50–P62）</div>
            <p><strong>定义 4.6.1</strong>：$S(x)$ 是 $[a,b]$ 上以 $a=x_0 \lt x_1 \lt \dots \lt x_n=b$ 为节点的三次样条插值函数，当且仅当满足三条：</p>
            <ol style="margin:4px 0 6px;padding-left:20px;">
              <li>在每个子区间 $[x_{i-1},x_i]$ 上，$S(x)$ 是<strong>不超过三次的多项式</strong>；</li>
              <li>满足插值条件 $S(x_i)=y_i$；</li>
              <li>在整个 $[a,b]$ 上 <strong>$S(x), S'(x), S''(x)$ 均连续</strong>（即在每个内节点 $x_k$ 处左右极限相等：$S_-=S_+,\; S'_-=S'_+,\; S''_-=S''_+$！——<strong>3 套真题填空全靠这三条秒杀待定系数 $a,b$！</strong>）。</li>
            </ol>
            <p><strong>大 $M$ 法与三弯矩方程组</strong>（记 $M_i=S''(x_i),\; h_i=x_i-x_{i-1}$）：</p>
            $$S_i(x)=M_{i-1}\frac{(x_i-x)^3}{6h_i}+M_i\frac{(x-x_{i-1})^3}{6h_i}+\left(y_{i-1}-M_{i-1}\frac{h_i^2}{6}\right)\frac{x_i-x}{h_i}+\left(y_i-M_i\frac{h_i^2}{6}\right)\frac{x-x_{i-1}}{h_i}$$
            $$\mathbf{\mu_i M_{i-1} + 2M_i + \lambda_i M_{i+1} = d_i} \quad (i=1,2,\dots,n-1)$$
            <p>其中 $\lambda_i=\dfrac{h_{i+1}}{h_i+h_{i+1}},\; \mu_i=1-\lambda_i=\dfrac{h_i}{h_i+h_{i+1}},\; d_i = 6y[x_{i-1},x_i,x_{i+1}]$。</p>
            <p><strong>补充 2 个边界条件（共 4 类，PPT P57–P61）</strong>：</p>
            <ul>
              <li><strong>条件一（已知二阶导）</strong>：$M_0=f''(a),\; M_n=f''(b)$。特别地，<strong>$M_0=M_n=0$ 称为自然三次样条（最光滑的函数！）</strong>；</li>
              <li><strong>条件二（固支/已知一阶导 $y'_0,y'_n$）</strong>：$2M_0+M_1=\frac{6}{h_1}(y[x_0,x_1]-y'_0)$，$M_{n-1}+2M_n=\frac{6}{h_n}(y'_n-y[x_{n-1},x_n])$；</li>
              <li><strong>条件三（三阶导边界）</strong>：$2M_0-2M_1=-12h_1y[x_0,x_1,x_2,x_3]$ 等；</li>
              <li><strong>条件四（周期边界）</strong>：$M_n=M_0,\; M_{n+1}=M_1$（循环三对角阵）。</li>
            </ul>
            <p><strong>三次样条优缺点（总结 P15 标红）</strong>：优点——曲线光滑（$C^2$）；缺点——需解三弯矩方程组，求解计算量大且需边界条件。</p>
          </div>`,
        derivation: {
          title: '分步严格推导：由 S\'\'(x) 线性插值两次积分导出大 M 法三弯矩方程',
          steps: [
            {
              label: '第 1 步 · 抓住降维突破口：$S_i\'\'(x)$ 在每个子区间上是一条直线',
              body: R`<p>既然 $S_i(x)$ 在子区间 $[x_{i-1}, x_i]$（步长 $h_i = x_i - x_{i-1}$）上是不超过 3 次的多项式，其二阶导数 $S_i''(x)$ 必然是一次线性函数。</p>
              <p>记节点二阶导（弯矩）为 $M_{i-1} = S''(x_{i-1})$ 与 $M_i = S''(x_i)$，套用两点线性 Lagrange 插值即得 $S_i''(x)$：</p>
              $$S_i''(x) = M_{i-1}\frac{x_i - x}{h_i} + M_i\frac{x - x_{i-1}}{h_i}$$`
            },
            {
              label: '第 2 步 · 对 $S_i\'\'(x)$ 连续积分两次，还原出三次多项式 $S_i(x)$',
              body: R`<p>将 $(x_i - x)$ 与 $(x - x_{i-1})$ 视为整体逐项积分两次（注意对 $(x_i-x)$ 积一次得 $-\frac{(x_i-x)^2}{2}$，再积一次符号翻正得 $+\frac{(x_i-x)^3}{6}$），并补入线性积分常数项 $A_i(x_i-x) + B_i(x-x_{i-1})$：</p>
              $$S_i(x) = M_{i-1}\frac{(x_i - x)^3}{6h_i} + M_i\frac{(x - x_{i-1})^3}{6h_i} + A_i(x_i - x) + B_i(x - x_{i-1})$$`
            },
            {
              label: R`第 3 步 · 代入两端插值条件 $S_i(x_{i-1})=y_{i-1},\; S_i(x_i)=y_i$ 确定 $A_i, B_i$`,
              body: R`<p>分别代入两端点，另一半项恰好归零，立得积分常数：</p>
              <ul>
                <li>令 $x = x_{i-1}$：$y_{i-1} = M_{i-1}\dfrac{h_i^2}{6} + A_i h_i \implies A_i = \dfrac{1}{h_i}\left(y_{i-1} - M_{i-1}\dfrac{h_i^2}{6}\right)$；</li>
                <li>令 $x = x_i$：$y_i = M_i\dfrac{h_i^2}{6} + B_i h_i \implies B_i = \dfrac{1}{h_i}\left(y_i - M_i\dfrac{h_i^2}{6}\right)$。</li>
              </ul>
              <p>代回第 2 步即得完整的大 $M$ 法分段表达式 $S_i(x)$。此时 $S(x)$ 经过全部节点且 $S''(x)$ 在内节点天然连续，<strong>唯一尚未施加的条件即内节点处的一阶导连续性</strong>。</p>`
            },
            {
              label: '第 4 步 · 对 $S_i(x)$ 求一阶导，计算内节点 $x_i$ 的左、右极限斜率',
              body: R`<p>对 $S_i(x)$ 求一阶导数：</p>
              $$S_i'(x) = -M_{i-1}\frac{(x_i-x)^2}{2h_i} + M_i\frac{(x-x_{i-1})^2}{2h_i} + \frac{y_i - y_{i-1}}{h_i} - \frac{h_i}{6}(M_i - M_{i-1})$$
              <p>令 $x \to x_i^-$ 得左一阶导；将上式下标 $i$ 替换为 $i+1$ 并令 $x \to x_i^+$ 得右一阶导：</p>
              $$S_i'(x_i^-) = \frac{h_i}{6}M_{i-1} + \frac{h_i}{3}M_i + \frac{y_i - y_{i-1}}{h_i},\qquad S_{i+1}'(x_i^+) = -\frac{h_{i+1}}{3}M_i - \frac{h_{i+1}}{6}M_{i+1} + \frac{y_{i+1} - y_i}{h_{i+1}}$$`
            },
            {
              label: '第 5 步 · 令 $S_i\'(x_i^-) = S_{i+1}\'(x_i^+)$ 并归一化，导出三弯矩方程',
              body: R`<p>令左右一阶导数相等，将所有 $M$ 项移至左端、差商移至右端：</p>
              $$\frac{h_i}{6}M_{i-1} + \frac{h_i + h_{i+1}}{3}M_i + \frac{h_{i+1}}{6}M_{i+1} = y[x_i, x_{i+1}] - y[x_{i-1}, x_i]$$
              <p>两边同乘以 $\dfrac{6}{h_i + h_{i+1}}$（注意 $x_{i+1} - x_{i-1} = h_i + h_{i+1}$，右端恰好构成二阶差商）：</p>
              $$\underbrace{\frac{h_i}{h_i+h_{i+1}}}_{\mu_i} M_{i-1} + 2 M_i + \underbrace{\frac{h_{i+1}}{h_i+h_{i+1}}}_{\lambda_i} M_{i+1} = \underbrace{6\,\frac{y[x_i, x_{i+1}] - y[x_{i-1}, x_i]}{x_{i+1} - x_{i-1}}}_{d_i = 6\,y[x_{i-1}, x_i, x_{i+1}]}$$
              <p>三弯矩方程组由此得证。同样地，条件二（固支边界）方程 $2M_0 + M_1 = \frac{6}{h_1}(y[x_0,x_1]-y'_0)$ 亦可直接令第 4 步的 $S_1'(x_0^+) = y'_0$ 导出。</p>`
            }
          ]
        },
        demo: {
          id: 'demo-ch4-runge',
          title: '龙格现象可视化：高次 Lagrange vs 分段线性 vs 自然三次样条对比'
        },
        examples: [
          {
            id: 'ex-ch4-spline-ab',
            title: '总结 & 卷二真题：三次样条内节点连续性求待定系数 a, b（必考 6 分！）',
            source: '总结 P17 / 卷二填空第4题',
            tier: 'core',
            question: R`已知 $S(x)=\begin{cases}1-ax^3, & 0\le x\le 1\\3ax-bx^2, & 1 \lt x\le 2\\16-7bx+9x^2-2x^3, & 2 \lt x\le 3\end{cases}$ 是定义在 $[0,3]$ 上以 $x_1=1, x_2=2$ 为内点的三次样条插值函数，求 $a, b$。`,
            hint: R`在内节点 $x=1$ 和 $x=2$ 处写出 $S, S', S''$ 左右相等，先从 $S''$ 入手最简单！`,
            solution: R`
              <p>分别求一阶、二阶导数：</p>
              <ul>
                <li>在 $x=1$ 处：
                  <br/>$S''_-(1)=-6a$，$S''_+(1)=-2b \implies -6a=-2b \implies \mathbf{b=3a}$；
                  <br/>$S_-(1)=1-a$，$S_+(1)=3a-b=3a-3a=0 \implies 1-a=0 \implies \mathbf{a=1,\; b=3}$！</li>
                <li><strong>顺手检验其余所有连续条件（确保万无一失）</strong>：
                  <br/>• $x=1$ 处 $S'_-(1)=-3a=-3$，$S'_+(1)=3a-2b=3-6=-3$（匹配！）；
                  <br/>• $x=2$ 处 $S_-(2)=6a-4b=-6$，$S_+(2)=16-14b+36-16=-6$（匹配！）；
                  <br/>• $x=2$ 处 $S'_-(2)=3a-4b=-9$，$S'_+(2)=-7b+36-24=-9$（匹配！）；
                  <br/>• $x=2$ 处 $S''_-(2)=-2b=-6$，$S''_+(2)=18-24=-6$（全部吻合！）。</li>
              </ul>
              <p>答案：$a = \mathbf{1},\; b = \mathbf{3}$。</p>`
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-ch4-1',
        type: 'fill',
        label: '自测 1（Lagrange 基函数恒等式秒杀）',
        tags: ['Lagrange基函数'],
        question: R`设 $x_i = i\;(i=0,1,2,\dots,n,\; n\ge 2)$，$l_k(x)$ 为对应 Lagrange 插值基函数，则 $\displaystyle\sum_{k=0}^n l_k(0) = \underline{\quad}$，$\displaystyle\sum_{k=0}^n k^2 l_k(1) = \underline{\quad}$。`,
        answerDisplay: R`$1,\; 1$`,
        accept: ['1,1'],
        solution: R`$\sum_{k=0}^n l_k(x)\equiv 1 \implies x=0$ 时为 $1$；因 $n\ge 2$，多项式 $P(x)=x^2$ 的次数 $\le n$，故 $\sum_{k=0}^n x_k^2 l_k(x)\equiv x^2$，令 $x=1$ 得 $1^2=\mathbf{1}$。`
      },
      {
        id: 'q-ch4-2',
        type: 'fill',
        label: '自测 2（高阶差商秒杀）',
        tags: ['差商性质'],
        question: R`已知 $f(x) = 2026x^5 + 99x^2 - 7$，则 $f[1,2,3,4,5,6] = \underline{\quad}$，$f[1,2,3,4,5,6,7] = \underline{\quad}$。`,
        answerDisplay: R`$2026,\; 0$`,
        accept: ['2026,0'],
        solution: R`6 个节点对应 5 阶差商 $= f^{(5)}(\xi)/5! = 2026$；7 个节点对应 6 阶差商 $= f^{(6)}(\xi)/6! = 0$。`
      }
    ]
  };
})();

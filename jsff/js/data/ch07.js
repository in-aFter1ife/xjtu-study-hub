/* ============================================================
   第 7 章：非线性方程（组）的迭代解法（全 37 页 PPT + 参考书补充全覆盖）
   循序渐进精讲版
   ============================================================ */
(function () {
  const R = String.raw;

  window.JSFF_COURSE.chapters[7] = {
    id: 7,
    title: '非线性方程（组）的迭代解法',
    subtitle: '计算方法应用 · 填空 2 空 + 必考 7 分大题！',
    pptPages: 37,
    examWeight: '填空 2 空(6分) + 必考 7 分迭代/牛顿/加速大题',
    studyHours: '4 小时（Day 17–Day 18）',
    handCalcWarning: R`🔥 核心手算：导数估计 $|\varphi'(x)| \lt 1$、收敛阶求导、松弛加速公式、牛顿法前 2 步分数化简`,
    summary: '掌握二分法误差、简单迭代法压缩映像与局部收敛定理（TH7.1.1–7.1.2）、牛顿法/简化牛顿/弦割法及局部与全局收敛定理（TH7.1.3–7.1.6）、收敛阶定理（TH7.1.7）、松弛加速法与 Aitken 加速，以及非线性方程组简单迭代与牛顿法。',
    prereq: R`
      <ul>
        <li><strong>零点存在定理与导数求最值</strong>：证明 $\varphi([a,b])\subset[a,b]$ 和 $|\varphi'(x)|\le L \lt 1$ 就是高数里用单调性求闭区间最值！</li>
        <li><strong>洛必达法则 / 泰勒展开</strong>：用来验证牛顿法二阶收敛极限 $\lim_{k\to\infty}\frac{x^*-x_{k+1}}{(x^*-x_k)^2}=\frac{-f''(x^*)}{2f'(x^*)}$。</li>
      </ul>`,
    roadmap: [
      {
        step: '01 · 稳健起步',
        title: '二分法（区间对半砍）',
        desc: R`只要两端异号 $f(a_0)f(b_0)\lt 0$，每次取中点缩小一半区间，收敛性绝对可靠。`,
        pain: R`痛点：线性收敛较慢，每步误差上限仅减半，若需达到 $10^{-6}$ 精度需迭代约 20 步。`
      },
      {
        step: '02 · 改写不动点',
        title: '不动点简单迭代',
        desc: R`把 $f(x)=0$ 改写成 $x=\varphi(x)$，从初值 $x_0$ 出发反复代入 $x_{k+1}=\varphi(x_k)$。`,
        pain: R`痛点：同一个方程可改写出多种等价的 $\varphi(x)$，有的 4 步收敛，有的则迅速发散！`
      },
      {
        step: '03 · 定生死红线',
        title: '压缩映像 & 局部收敛',
        desc: R`找到收敛的底层密码：自映射 $\varphi([a,b])\subset[a,b]$ + 斜率 $|\varphi'(x)|\le L\lt 1$。`,
        pain: R`痛点：若手头的迭代式满足 $|\varphi'(x^*)|\ge 1$ 而发散，或斜率高达 $0.9$ 导致收敛极为缓慢怎么办？`
      },
      {
        step: '04 · 起死回生术',
        title: '松弛加速 & Aitken 加速',
        desc: R`用 $\psi(x)=\frac{\varphi(x)-wx}{1-w}$ 把斜率强行拉近 $0$；或用 Aitken 三项公式外推提速。`,
        pain: R`痛点：能否无需手动估计常数 $w$，而是每一步自动将导数归零、直接达到二阶收敛速度？`
      },
      {
        step: '05 · 切线二阶狂飙',
        title: '牛顿切线法 & 弦割法',
        desc: R`用切线零点逼近真根，单根处 $\varphi'(x^*)=0$ 实现二阶快速收敛；省导数则采用弦割法（1.618 阶）。`,
        pain: R`痛点：实际工程常是 $n$ 个未知数耦合的非线性方程组 $F(X)=0$，如何求解？`
      },
      {
        step: '06 · 升维闭环',
        title: '多元非线性方程组',
        desc: R`一维导数自然升级为 Jacobi 矩阵，$|\varphi'(x^*)|\lt 1$ 升格为 $\rho(J_\Phi(x^*))\lt 1$，牛顿法解线性组免求逆。`,
        pain: '终点：单变量与多变量非线性求根的理论与实战工具箱全面贯通。'
      }
    ],
    sections: [
      {
        id: 'ch7-s1',
        title: '7.1.1–7.1.2 二分法、简单迭代法与收敛性定理（TH 7.1.1–7.1.2）',
        tier: 'core',
        pptRange: 'PPT P2–P12 + 总结 P23–P25',
        intuition: R`把方程 $f(x)=0$ 改写成不动点形式 $x=\varphi(x)$，从 $x_0$ 出发反复代入 $x_{k+1}=\varphi(x_k)$。画成蛛网图一眼看穿本质：只要曲线 $y=\varphi(x)$ 在交点附近比直线 $y=x$ <strong>更平缓（斜率 $|\varphi'(x)| \lt 1$）</strong>，每次迭代误差就按比例缩小，蛛网向交点收缩；一旦斜率陡于 $1$，就会越弹越远彻底发散！`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 问题引入：求解 $x^3 - x - 1 = 0$，为何等价变形会出现“4 步收敛”与“迅速发散”的巨大反差？</div>
            <p>一元二次方程拥有简洁的求根公式，三次、四次方程的解析公式已极为繁琐，而由 Abel–Ruffini 定理可知，五次及以上一般代数方程不存在根式求根公式，超越方程（如 $2^x - 5x + 1 = 0$）更无法直接求得闭式解析解。</p>
            <p>因此，数值计算采取了一条截然不同的路径：<strong>先隔离根的大致区间，再通过迭代逐步逼近真根</strong>。下面以经典方程 $x^3 - x - 1 = 0$ 在区间 $[1,2]$ 上的唯一实根（$x^*\approx 1.3247$）为实验对象，循序渐进地剖析二分法的局限性与简单迭代法收敛的本质判据。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 二分法：稳健可靠的区间对分策略（PPT P4–P5）</div>
            <p>对 $f(x) = x^3 - x - 1$，先检查两端点的符号：$f(1) = -1 \lt 0$，$f(2) = 5 \gt 0$。由于连续函数在端点异号，由零点存在定理可知，$[1,2]$ 内必存在实根。</p>
            <p>最直接的思路便是<strong>不断将有根区间对半缩小</strong>：</p>
            <ul>
              <li>取中点 $x_0 = \dfrac{1+2}{2} = 1.5$，计算得 $f(1.5) = 3.375 - 1.5 - 1 = +0.875 \gt 0$；因 $f(1)\lt 0$ 且 $f(1.5)\gt 0$，根必位于左半区间 $[1,\; 1.5]$；</li>
              <li>继续取中点 $x_1 = 1.25$，计算得 $f(1.25) = 1.953125 - 1.25 - 1 = -0.296875 \lt 0$，根随即被锁定在 $[1.25,\; 1.5]$；</li>
              <li>如此循环，第 $k$ 步得到的中点 $x_k$ 与真根 $x^*$ 的距离不会超过当前区间长度的一半：
                $$|x^* - x_k| \le \frac{b_0 - a_0}{2^{k+1}}$$</li>
            </ul>
            <div class="lecture-analogy">
              <strong>⚖️ 方法评析与直观类比：</strong>二分法如同逐步将搜索区域对半排除——<strong>计算极简且无条件保证收敛</strong>；但其不足在于收敛较慢，每步仅将误差上限减半（<strong>线性收敛</strong>），若要将区间长度 $1$ 压缩至 $10^{-6}$，需满足 $2^{k+1}\ge 10^6 \implies k \ge 19$ 步。因此工程中常先用二分法粗略圈定根的邻域，再转用收敛更快的不动点迭代法。
            </div>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 对比实验：同一方程两种迭代格式的收敛与发散机制</div>
            <p>什么是<strong>简单迭代法（不动点迭代）</strong>？即将 $f(x)=0$ 通过移项、开方等恒等变形改写为 <strong>$x = \varphi(x)$</strong>，满足 $\varphi(x^*)=x^*$ 的点称为<strong>不动点</strong>。从初值 $x_0$ 出发，反复递推计算 $x_{k+1} = \varphi(x_k)$。</p>
            <p>考虑同一个方程 $x^3 - x - 1 = 0$，从相同初值 $x_0 = 1.5$ 出发，比较两种完全等价的代数改写：</p>
            <table class="data-table">
              <thead><tr><th>迭代次数 $k$</th><th>方案 A：$x_{k+1} = x_k^3 - 1$（移出一次项 $x$）</th><th>方案 B：$x_{k+1} = \sqrt[3]{x_k + 1}$（解出三次项再开方）</th></tr></thead>
              <tbody>
                <tr><td>$k=0$</td><td>$x_0 = 1.5000$</td><td>$x_0 = 1.5000$</td></tr>
                <tr><td>$k=1$</td><td>$x_1 = 1.5^3 - 1 = 2.3750$</td><td>$x_1 = \sqrt[3]{2.5} \approx 1.3572$</td></tr>
                <tr><td>$k=2$</td><td>$x_2 = 2.375^3 - 1 \approx 12.396$</td><td>$x_2 = \sqrt[3]{2.3572} \approx 1.3309$</td></tr>
                <tr><td>$k=3$</td><td>$x_3 \approx 1903.7$（💥 急剧发散）</td><td>$x_3 = \sqrt[3]{2.3309} \approx 1.3259$（✅ 4 步即逼近 $1.3247$）</td></tr>
              </tbody>
            </table>
            <p><strong>同源的两种等价改写，为何一个 4 步收敛、另一个迅速发散？</strong></p>
            <p>借助几何上的<strong>蛛网图</strong>可以直观解释：在同一坐标系中绘出直线 $y=x$（斜率恒为 $1$）与曲线 $y=\varphi(x)$，二者交点即为真根 $x^*$。每迭代一步，几何上等价于“从 $(x_k, x_k)$ 竖直映射至曲线 $(x_k, \varphi(x_k))$，再水平平移回直线 $(x_{k+1}, x_{k+1})$”。</p>
            <ul>
              <li><strong>方案 A 的斜率</strong>：$\varphi_A'(x) = 3x^2$，在真根 $x^*\approx 1.3247$ 处 $\varphi_A'(x^*)\approx \mathbf{5.26 \gt 1}$。曲线远比 $y=x$ 陡峭，初始误差即便仅为 $0.01$，每迭代一次误差也会被放大 <strong>5 倍以上</strong>，蛛网向外扩散直至发散；</li>
              <li><strong>方案 B 的斜率</strong>：$\varphi_B'(x) = \dfrac{1}{3(x+1)^{2/3}}$，在真根处 $\varphi_B'(x^*)\approx \mathbf{0.19 \lt 1}$。曲线足够平缓，误差每步被压缩至原来的约 <strong>1/5</strong>，蛛网逐圈向交点收紧。</li>
            </ul>
            <p>核心结论由此凸显：<strong>斜率绝对值 $|\varphi'(x)| \lt 1$ 正是决定简单迭代法收敛与否的关键红线。</strong></p>
          </div>

          <details class="pause-think">
            <summary>⏸️ 思考验证：仅在 $[a,b]$ 上满足 $|\varphi'(x)| \le L \lt 1$ 是否足以保证迭代收敛？为何定理必须补充“自映射”条件？</summary>
            <div class="pause-think-body">
              <p><strong>不够。</strong> $|\varphi'(x)|\le L \lt 1$ 仅保证“在 $[a,b]$ 内部，两点映射后的距离严格缩小”，但如果某一步算出的 $x_{k+1}=\varphi(x_k)$ <strong>逸出了 $[a,b]$</strong>，区间外部的斜率可能早已大于 $1$，甚至函数失去定义（例如 $\ln x$ 落入负数区）。</p>
              <p>因此，全局收敛定理必须先以<strong>自映射 $\varphi([a,b])\subset [a,b]$</strong> 建立封闭“围墙”，确保迭代序列始终保持在 $[a,b]$ 内，再利用<strong>压缩性 $|\varphi'(x)|\le L \lt 1$</strong> 使序列向唯一不动点不断收紧。</p>
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 典型大题演练：如何为方程构造两个收敛的迭代格式？</div>
            <p>以<strong>卷二第六大题原题</strong>为例：求方程 $2^x - 5x + 1 = 0$ 在 $[0,1]$ 内的根，要求构造<strong>两个</strong>收敛的迭代格式并证明收敛性。针对此类构造与证明题，可优先采用以下<strong>两套标准策略</strong>：</p>
            <ol style="margin:6px 0;padding-left:20px;">
              <li><strong>第一式（首选策略）：将系数较大的一阶线性项 $x$ 单独解出</strong>
                <br/>由 $5x = 2^x + 1$，得 $x_{k+1} = \varphi(x_k) = \dfrac{2^{x_k} + 1}{5}$。按 TH 7.1.1 逐条验证：
                <ul>
                  <li><strong>自映射</strong>：$\varphi'(x)=\frac{2^x\ln 2}{5} \gt 0$，故 $\varphi(x)$ 在 $[0,1]$ 上单调递增。最小值为 $\varphi(0)=\frac{2}{5}=0.4$，最大值为 $\varphi(1)=\frac{3}{5}=0.6$，从而 $\varphi([0,1])=[0.4, 0.6]\subset [0,1]$，封闭性成立；</li>
                  <li><strong>压缩性</strong>：对 $\forall x\in[0,1]$，$|\varphi'(x)| = \dfrac{2^x\ln 2}{5} \le \dfrac{2\ln 2}{5} \approx \dfrac{2\times 0.693}{5} \approx 0.277 \lt 1$（记 $L = \frac{2\ln 2}{5} \lt 1$）。两个条件同时满足，故迭代在 $[0,1]$ 上全局唯一收敛。</li>
                </ul>
              </li>
              <li><strong>第二式（通用策略）：直接构造牛顿迭代格式</strong>
                <br/>记 $f(x)=2^x-5x+1$，$f'(x)=2^x\ln 2 - 5$，直接写出 $x_{k+1} = x_k - \dfrac{2^{x_k}-5x_k+1}{2^{x_k}\ln 2 - 5}$。由于单根处牛顿法天然满足 $\varphi'(x^*)=0$（局部二阶收敛），且检验 $f(0)=2\gt 0, f(1)=-2\lt 0$，$f'(x)\lt 0, f''(x)=2^x(\ln 2)^2\gt 0$ 不变号，取 $x_0=0$ 更满足全局单调收敛条件。
                <br/><span style="color:var(--warn);">⚠️ 易错提醒</span>：总结 P25 曾提及反解指数项的思路，但对 $2^x=5x-1$ 在 $[0,1]$ 上 $5x-1$ 会变负且对数导数 $\frac{5}{(5x-1)\ln 2}$ 在根附近远大于 $1$ 导致发散。因此<strong>最稳妥的两个格式始终是“解出大系数线性项”与“牛顿迭代式”</strong>。</li>
            </ol>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 本节考场速记框：二分法 + 简单迭代两大定理（TH 7.1.1 &amp; TH 7.1.2，必考大题！）</div>
            <ul>
              <li><strong>1. 二分法（PPT P4–P5）</strong>：$f(a_0)f(b_0) \lt 0$，每次取中点保留异号半区间；误差估计 <strong>$|x^* - x_k| \le \dfrac{b_0 - a_0}{2^{k+1}}$</strong>；总是收敛（可靠）但线性收敛（慢），适合定根的大致范围。</li>
              <li><strong>2. TH 7.1.1（全局收敛 / 压缩映像定理，PPT P11）</strong>：设 $\varphi\in C^1[a,b]$，若同时满足：
                <ol style="margin:4px 0 4px;padding-left:20px;">
                  <li><strong>自映射（封闭性）</strong>：$\forall x\in[a,b]$，有 $\varphi(x)\in[a,b]$；</li>
                  <li><strong>压缩性</strong>：存在常数 $0 \lt L \lt 1$，使 $\forall x\in[a,b]$，有 $|\varphi'(x)| \le L \lt 1$。</li>
                </ol>
                则对任意 $x_0\in[a,b]$，迭代 $x_{k+1}=\varphi(x_k)$ 收敛于 $[a,b]$ 内唯一不动点 $x^*$，且有误差估计式：
                $$|x^*-x_k| \le \frac{1}{1-L}|x_{k+1}-x_k| \le \frac{L}{1-L}|x_k-x_{k-1}|,\qquad |x^*-x_k| \le \frac{L^k}{1-L}|x_1-x_0|$$</li>
              <li><strong>3. TH 7.1.2（局部收敛定理，PPT P12）</strong>：若 $\varphi$ 在不动点 $x^*$ 的某邻域内连续可微且 <strong>$|\varphi'(x^*)| \lt 1$</strong>，则当 $x_0$ 充分靠近 $x^*$ 时，迭代局部收敛于 $x^*$。（因为 $\varphi'$ 连续，局部自动满足压缩与自映射！）</li>
            </ul>
          </div>`,
        derivation: {
          title: R`分步详细推导：为什么简单迭代需要“自映射 + $|\varphi'(x)|\le L \lt 1$”？（从拉格朗日中值定理到误差界）`,
          steps: [
            {
              label: '第 1 步 · 先用“自映射”锁住范围并证明不动点存在',
              body: R`<p>条件 1 保证了 $\varphi([a,b])\subset [a,b]$，因此只要 $x_0\in[a,b]$，由数学归纳法立得所有迭代点 $x_1, x_2, \dots, x_k$ 均保持在闭区间 $[a,b]$ 内，不会逸出区间。</p>
              <p>同时考虑辅助函数 $g(x)=\varphi(x)-x$：因为 $\varphi(a)\ge a \implies g(a)\ge 0$，且 $\varphi(b)\le b \implies g(b)\le 0$，由闭区间连续函数的介值定理，$[a,b]$ 内至少存在一个不动点 $x^*$ 满足 $\varphi(x^*)=x^*$。</p>`
            },
            {
              label: '第 2 步 · 拉格朗日中值定理登场：误差每步乘上“压缩因子 $L$”',
              body: R`<p>因为 $x_k, x^*\in[a,b]$，且 $x_{k+1}=\varphi(x_k)$、$x^*=\varphi(x^*)$，对两者相减并应用拉格朗日中值定理（存在 $\xi_k$ 介于 $x_k$ 与 $x^*$ 之间）：</p>
              $$|x_{k+1} - x^*| = |\varphi(x_k) - \varphi(x^*)| = |\varphi'(\xi_k)|\cdot |x_k - x^*| \le L\,|x_k - x^*|$$
              <p>依次递推可得：$|x_k - x^*| \le L\,|x_{k-1}-x^*| \le \cdots \le L^k\,|x_0 - x^*|$。由于 $0 \lt L \lt 1$，当 $k\to\infty$ 时 $L^k\to 0$，故 $\lim_{k\to\infty} x_k = x^*$。（同理若存在两个不动点 $x^*, y^*$，则 $|x^*-y^*|\le L|x^*-y^*|\implies x^*=y^*$，由此同时证得不动点的唯一性。）</p>`
            },
            {
              label: '第 3 步 · 推出“事前误差估计”：计算前即可预估步数',
              body: R`<p>先对相邻两项应用压缩性：$|x_{j+1}-x_j| = |\varphi(x_j)-\varphi(x_{j-1})| \le L|x_j-x_{j-1}| \le \cdots \le L^j|x_1-x_0|$。</p>
              <p>将从 $x_k$ 到真根 $x^*$ 的总距离拆分为各步增量的级数和（三角不等式 + 等比级数求和）：</p>
              $$|x^* - x_k| \le \sum_{j=k}^{\infty}|x_{j+1}-x_j| \le \sum_{j=k}^{\infty} L^j |x_1 - x_0| = \frac{L^k}{1-L}|x_1 - x_0|$$
              <p>仅需算出第一步 $x_1$，即可提前估算满足 $|x^*-x_k|\le\varepsilon$ 所需的迭代步数。</p>`
            },
            {
              label: '第 4 步 · 推出“事后误差估计”：建立可靠的停机判据',
              body: R`<p>由于真根 $x^*$ 未知，可借助三角不等式插入 $x_{k+1}$ 以评估当前误差：</p>
              $$|x^* - x_k| \le |x^* - x_{k+1}| + |x_{k+1} - x_k| \le L\,|x^* - x_k| + |x_{k+1} - x_k|$$
              <p>将右端的 $L|x^*-x_k|$ 移至左端合并得 $(1-L)|x^*-x_k| \le |x_{k+1}-x_k|$，两端同除以 $(1-L) \gt 0$，即得事后误差估计式：</p>
              $$|x^* - x_k| \le \frac{1}{1-L}|x_{k+1}-x_k| \le \frac{L}{1-L}|x_k - x_{k-1}|$$`
            }
          ]
        }
      },
      {
        id: 'ch7-s2',
        title: '7.1.3–7.1.4 牛顿法、弦割法、收敛阶与加速技术（★ 必考松弛加速与收敛阶！）',
        tier: 'core',
        pptRange: 'PPT P13–P28 + 总结 P23–P25',
        intuition: R`如果简单迭代 $|\varphi'(x^*)| \ge 1$ 发散，或者 $|\varphi'(x^*)|=0.9$ 收敛过慢怎么办？<strong>松弛加速法</strong>利用加权变换 $\psi(x)=\dfrac{\varphi(x)-wx}{1-w}$ 将斜率强制拉近至 $0$：因为 $\psi'(x^*)=\dfrac{\varphi'(x^*)-w}{1-w}$，只要取 $w\approx\varphi'(x^*)$，斜率即趋近于零——<strong>发散格式可转为收敛，慢收敛格式可大幅加速为近似二阶收敛。</strong>`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">🧭 核心动机：当不动点处的导数 $\varphi'(x^*)$ 归零时，收敛速度将产生怎样的质变？</div>
            <p>由上一节的分析可知，$|\varphi'(x^*)|$ 越小，迭代收敛越快（例如 $0.5$ 对应每步误差减半，$0.1$ 对应每步增加一位有效数字）。顺着这一思路进一步追问：<strong>若通过构造使 $\varphi'(x^*) = 0$，收敛速度会发生怎样的跃升？</strong></p>
            <p>本节不必将多个公式割裂记忆，而应紧扣<strong>“促使 $\varphi'(x^*)\to 0$”这一统一主线</strong>，由此可以自然推导出<strong>收敛阶判据、松弛加速法、牛顿切线法与弦割法</strong>之间的内在联系。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 泰勒展开揭示本质：为何 $\varphi'(x^*)=0$ 是线性收敛跃升至二阶收敛的分水岭？</div>
            <p>将迭代函数 $\varphi(x_k)$ 在真根 $x^*$ 处做泰勒展开，记误差 $e_k = x_k - x^*$：</p>
            $$e_{k+1} = \varphi(x_k) - \varphi(x^*) = \varphi'(x^*)\,e_k + \frac{\varphi''(x^*)}{2!}\,e_k^2 + \frac{\varphi'''(x^*)}{3!}\,e_k^3 + \cdots$$
            <ul>
              <li><strong>如果 $\varphi'(x^*)\neq 0$</strong>：误差由一次项主导，$e_{k+1}\approx \varphi'(x^*)\,e_k$，误差按固定比例缩小——这就是 <strong>1 阶（线性）收敛</strong>。</li>
              <li><strong>如果 $\varphi'(x^*) = 0$ 且 $\varphi''(x^*)\neq 0$</strong>：一次项消失，误差由平方项主导，$e_{k+1}\approx \dfrac{\varphi''(x^*)}{2}\,e_k^2$——这就是 <strong>2 阶（平方）收敛</strong>。其加速效果极为显著：假设当前误差为 $10^{-2}$，平方后即降至 $10^{-4}$，再迭代一步即达 $10^{-8}$，<strong>有效数字每步翻倍</strong>。</li>
            </ul>
            <p>推广到任意整数 $p$，即得填空题高频工具——<strong>TH 7.1.7（收敛阶求导判据）</strong>：迭代 $x_{k+1}=\varphi(x_k)$ 是 $p$ 阶收敛 $\iff$ $\varphi'(x^*)=\varphi''(x^*)=\cdots=\varphi^{(p-1)}(x^*)=0$ 且 $\varphi^{(p)}(x^*)\neq 0$。<strong>第几阶导数在 $x^*$ 处首次非零，收敛阶即为几。</strong></p>
          </div>

          <details class="pause-think">
            <summary>⏸️ 思考验证（⚠️ 2025 卷高频陷阱）：$x_{k+1}=\frac{2}{3}x_k+\frac{2024}{3x_k^2}$ 与 $x_{k+1}=\frac{3}{4}x_k+\frac{2025}{4x_k^2}$ 形式高度相似，二者是否均为 2 阶收敛？</summary>
            <div class="pause-think-body">
              <p><strong>切忌仅凭形式背诵结论，2025 年真题正是在系数处设置了关键陷阱。</strong></p>
              <ul>
                <li>第一式：令 $x=\varphi(x)$ 解得 $x^{*3}=2024$。求导 $\varphi'(x)=\frac{2}{3}-\frac{2\times 2024}{3x^3}$，代入 $x^{*3}=2024$ 得 $\varphi'(x^*)=\frac{2}{3}-\frac{2}{3}=\mathbf{0}$，且 $\varphi''(x^*)\neq 0 \implies$ <strong>2 阶收敛</strong>（本质是对 $x^3-2024=0$ 应用牛顿法）；</li>
                <li>第二式（<strong>2025 卷真题陷阱</strong>）：系数改为 $\frac{3}{4}$ 与 $\frac{1}{4}$。同样解出 $x^{*3}=2025$，但求导得 $\varphi'(x)=\frac{3}{4}-\frac{2\times 2025}{4x^3}=\frac{3}{4}-\frac{2025}{2x^3}$，代入 $x^{*3}=2025$ 得到 $\varphi'(x^*)=\frac{3}{4}-\frac{1}{2}=\mathbf{\dfrac{1}{4} \neq 0}$。因 $0\lt |\varphi'(x^*)|\lt 1$，故其仅为 <strong>1 阶（线性）收敛</strong>，而非 2 阶。</li>
              </ul>
              <p><strong>考场准则：</strong>无论迭代式外观与牛顿法多么相似，<strong>务必亲手计算一阶导数 $\varphi'(x^*)$ 检验其是否为 $0$</strong>。</p>
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 松弛加速法 &amp; Aitken 加速：化发散为收敛与线性迭代加速</div>
            <p>假设已有迭代格式 $x_{k+1}=\varphi(x_k)$，但它在真根处发散（$|\varphi'(x^*)|\ge 1$）或收敛极为缓慢（例如 $|\varphi'(x^*)|=0.9$）。可以通过等价变形对迭代函数进行改造，使新迭代函数在真根处的导数趋近于 $0$。</p>
            <p>具体构造基于如下<strong>恒等变形</strong>：方程 $x = \varphi(x)$ 两边同时减去 $wx$（$w\neq 1$ 为待定常数），得 $(1-w)x = \varphi(x) - wx$，两边同除以 $1-w$，即得一个<strong>不动点完全不变</strong>的新迭代函数：</p>
            $$\psi(x) = \frac{\varphi(x) - wx}{1 - w}$$
            <p>对 $\psi(x)$ 求导并在不动点 $x^*$ 处取值：</p>
            $$\psi'(x^*) = \frac{\varphi'(x^*) - w}{1 - w}$$
            <p>观察可知，只要选取常数 <strong>$w \approx \varphi'(x^*)$</strong>（由于真根 $x^*$ 未知，实际计算中常取初值附近的导数 $w=\varphi'(x_0)$ 或相近的简明整数），分子 $\varphi'(x^*)-w$ 便趋近于 $0$。</p>
            <div class="lecture-analogy">
              <strong>🩺 数值算例演示：</strong>回顾上一节严重发散的方案 A $\varphi_A(x)=x^3-1$。在 $x_0=1.5$ 处有 $\varphi_A'(1.5)=3\times 1.5^2=6.75$，选取便于计算的整数 $w=6$，即得松弛迭代式 $\psi(x)=\dfrac{(x^3-1)-6x}{1-6}=\dfrac{6x-x^3+1}{5}$。检验其在真根 $x^*\approx 1.3247$ 处的斜率：$\psi'(x^*)=\dfrac{5.26-6}{-5}\approx \mathbf{0.148 \lt 1}$——<strong>原本剧烈发散的格式随即转化为快速收敛的迭代格式。</strong>
            </div>
            <p><strong>若不希望求导估算 $w$，可采用艾特肯（Aitken）加速法（PPT P28）</strong>：对线性收敛序列，相邻两步误差近似成等比 $\frac{x_{k+1}-x^*}{x_k-x^*}\approx \frac{x_k-x^*}{x_{k-1}-x^*}$，直接解出 $x^*$ 的近似预测值，即得三点加速公式：</p>
            $$\bar{x}_{k+1} = x_{k+1} - \frac{(x_{k+1}-x_k)^2}{x_{k+1}-2x_k+x_{k-1}}$$
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 牛顿切线法（Newton）：每一步自动将斜率归零的二阶方法</div>
            <p>松弛加速中 $w$ 是固定常数，故 $\psi'(x^*)$ 只是接近 $0$；若每一步都利用当前点的局部信息动态构造近似根，便诞生了最经典的<strong>牛顿切线法</strong>。</p>
            <p><strong>几何直觉（以直代曲）</strong>：过曲线上的点 $(x_k, f(x_k))$ 作切线 $y = f(x_k) + f'(x_k)(x - x_k)$，取该切线与 $x$ 轴的交点作为下一个近似根 $x_{k+1}$。令 $y=0$ 解出 $x$，即得：</p>
            $$x_{k+1} = x_k - \frac{f(x_k)}{f'(x_k)}$$
            <p>为何牛顿法在<strong>单根</strong>处天然具有二阶收敛性？对 $\varphi(x)=x-\frac{f(x)}{f'(x)}$ 应用商的求导法则：</p>
            $$\varphi'(x) = 1 - \frac{[f'(x)]^2 - f(x)f''(x)}{[f'(x)]^2} = \frac{f(x)\,f''(x)}{[f'(x)]^2}$$
            <p>在单根处 $f(x^*)=0$ 且 $f'(x^*)\neq 0$，于是 <strong>$\varphi'(x^*) = 0$ 自动精准成立</strong>（完整二阶导与重根退化推导见下方分步详细推导）。</p>
            <p><strong>需要注意的是，牛顿法并非对任意初值都收敛。</strong>若初值 $x_0$ 选取不当，切线可能偏离根的邻域。保证从 $x_0$ 出发<strong>全局单调收敛</strong>的充分条件为 <strong>TH 7.1.4（牛顿法全局收敛四条件）</strong>，结合一条开口向上（$f''\gt 0$）且单调递增的曲线即可直观理解：从右端 $f(x_0)\gt 0$ 作切线，切线始终位于曲线下方，从而单调逼近真根；若从左端 $f(x_0)\lt 0$ 作切线，则可能越出区间。因此关键第四条条件为 <strong>$f(x_0)f''(x_0) \gt 0$</strong>（即选取函数值与二阶导同号的端点作为初值）。</p>
            <p><strong>补充（PPT P15–P16）</strong>：若在 $x_k$ 处保留二阶 Taylor 展开项再求解二次方程（取更靠近 $x_k$ 的根），即构成<strong>改进牛顿法</strong>。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 4 步 · 导数计算代价较高时的替代方案：简化牛顿法 &amp; 弦割法（两点 / 单点）</div>
            <p>牛顿法虽然具备二阶收敛优势，但每步都需重新计算导数 $f'(x_k)$。在工程应用中若导数求解困难，可采用以下三种免导数或少导数变体：</p>
            <ul>
              <li><strong>简化（一点）牛顿法</strong>：采用固定斜率策略，始终使用初始导数 $f'(x_0)$，几何上表现为一组平行割线：$x_{k+1}=x_k-\dfrac{f(x_k)}{f'(x_0)}$。虽免去重复求导，但收敛阶退化为<strong>线性收敛（$p=1$）</strong>。</li>
              <li><strong>两点弦割法（TH 7.1.5 局部、TH 7.1.6 全局）</strong>：采用差商替代策略，以最近两点的<strong>割线斜率（差商）</strong> $\dfrac{f(x_k)-f(x_{k-1})}{x_k-x_{k-1}}$ 代替切线斜率 $f'(x_k)$：
                $$x_{k+1} = x_k - \frac{x_k - x_{k-1}}{f(x_k) - f(x_{k-1})}\,f(x_k)$$
                全程无需计算导数，收敛阶仍高达黄金分割比 <strong>$p = \dfrac{1+\sqrt{5}}{2} \approx 1.618$（超线性收敛）</strong>，在计算量与收敛速度之间取得了极佳平衡。</li>
              <li><strong>单点弦割法</strong>：将其中一个端点固定为 $x_0$，即 $x_{k+1} = x_k - \dfrac{x_k-x_0}{f(x_k)-f(x_0)}f(x_k)$，本质上退化为简单迭代法，呈<strong>线性收敛（$p=1$）</strong>。</li>
            </ul>
          </div>

          <details class="pause-think">
            <summary>⏸️ 思考验证：若方程在 $x^*$ 处为 $m$ 重根（$m \ge 2$，例如 $f(x)=(x-1)^2=0$），牛顿法是否仍保持 2 阶收敛？</summary>
            <div class="pause-think-body">
              <p><strong>不能，将退化为 1 阶线性收敛。</strong></p>
              <p>以 $f(x)=(x-1)^2$ 为例直接验证：$x_{k+1} = x_k - \dfrac{(x_k-1)^2}{2(x_k-1)} = \dfrac{x_k+1}{2}$，此时 $\varphi'(1)=\dfrac{1}{2} \neq 0$。一般地，在 $m$ 重根处虽然 $f(x^*)=0$，但分母 $f'(x^*)$ 亦为 $0$，利用洛必达法则求极限可得 $\varphi'(x^*) = 1 - \dfrac{1}{m} \neq 0$。若已知重数 $m$，只需将牛顿步长放大 $m$ 倍，即 $x_{k+1} = x_k - m\dfrac{f(x_k)}{f'(x_k)}$，即可恢复二阶收敛。</p>
            </div>
          </details>

          <div class="callout core-box">
            <div class="callout-title">🔥 本节考场速记框：四大迭代格式全表 + 收敛阶（TH 7.1.7）+ 两大加速 + 2025 防坑警示</div>
            <table class="data-table">
              <thead><tr><th>方法名称</th><th>迭代格式</th><th>收敛速度（阶 $p$）</th><th>收敛定理与说明</th></tr></thead>
              <tbody>
                <tr><td><strong>简单迭代法</strong></td><td>$x_{k+1}=\varphi(x_k)$</td><td>线性 ($p=1$)</td><td>$0 \lt |\varphi'(x^*)| \lt 1$</td></tr>
                <tr><td><strong>牛顿法（切线法）</strong></td><td>$x_{k+1}=x_k-\dfrac{f(x_k)}{f'(x_k)}$</td><td><strong>平方/二阶 ($p=2$)</strong>（单根）</td><td>TH7.1.3 局部；<strong>TH7.1.4 全局单调</strong>：$f(a)f(b) \lt 0, f'\neq 0, f''$不变号，$f(x_0)f''(x_0)\gt 0$</td></tr>
                <tr><td><strong>简化/一点牛顿法</strong></td><td>$x_{k+1}=x_k-\dfrac{f(x_k)}{f'(x_0)}$</td><td>线性 ($p=1$)</td><td>省去每步算导数 $f'(x_k)$</td></tr>
                <tr><td><strong>两点弦割法</strong></td><td>$x_{k+1}=x_k-\dfrac{x_k-x_{k-1}}{f(x_k)-f(x_{k-1})}f(x_k)$</td><td><strong>超线性 ($p=\frac{1+\sqrt{5}}{2}\approx 1.618$)</strong></td><td>用差商代替导数，TH7.1.5 局部，TH7.1.6 全局</td></tr>
                <tr><td><strong>单点弦割法</strong></td><td>$x_{k+1}=x_k-\dfrac{x_k-x_0}{f(x_k)-f(x_0)}f(x_k)$</td><td>线性 ($p=1$)</td><td>本质是简单迭代法</td></tr>
              </tbody>
            </table>
            <ul style="margin-top:8px;">
              <li><strong>定义 7.1.2（$p$ 阶收敛）</strong>：$\displaystyle\lim_{k\to\infty}\frac{|x_{k+1}-x^*|}{|x_k-x^*|^p} = c \neq 0$（对牛顿法单根，$p=2$，$c = \dfrac{|f''(x^*)|}{2|f'(x^*)|}$）。</li>
              <li><strong>TH 7.1.7（收敛阶求导判据，填空秒杀！）</strong>：$\varphi'(x^*) = \varphi''(x^*) = \cdots = \varphi^{(p-1)}(x^*) = 0,\; \varphi^{(p)}(x^*) \neq 0 \iff p$ 阶收敛。<strong>⚠️ 2025 卷防踩坑：</strong>遇到 $\frac{3}{4}x_k+\frac{2025}{4x_k^2}$ 务必亲手求导验证 $\varphi'(x^*)=\frac{3}{4}-\frac{1}{2}=\frac{1}{4}\neq 0 \implies$ <strong>1 阶</strong>，绝不可背成 2 阶！</li>
              <li><strong>松弛加速法（卷三第五大题必考！）</strong>：取 $w \approx \varphi'(x^*)$（常用初值导数 $\varphi'(x_0)$ 估计），构造 <strong>$\psi(x) = \dfrac{\varphi(x) - wx}{1 - w}$</strong>，验证 $\psi'(x^*)=\dfrac{\varphi'(x^*)-w}{1-w}\approx 0$。</li>
              <li><strong>艾特肯（Aitken）加速法（PPT P28）</strong>：$\bar{x}_{k+1} = x_{k+1} - \dfrac{(x_{k+1}-x_k)^2}{x_{k+1}-2x_k+x_{k-1}}$。</li>
            </ul>
          </div>`,
        derivation: {
          title: '分步详细推导：松弛加速如何化发散为收敛 + 牛顿法单根二阶收敛与重根退化分析',
          steps: [
            {
              label: '第 1 步 · 松弛加速的恒等变形：不动点不变，导数可任意改造',
              body: R`<p>设 $x^*=\varphi(x^*)$ 是原迭代的不动点，引入待定松弛参数 $w \neq 1$：</p>
              $$x = \varphi(x) \iff (1-w)x = \varphi(x) - wx \iff x = \frac{\varphi(x)-wx}{1-w} \triangleq \psi(x)$$
              <p>代入 $x^*$ 可验 $\psi(x^*)=\frac{\varphi(x^*)-wx^*}{1-w}=\frac{(1-w)x^*}{1-w}=x^*$，说明新旧迭代的极限完全一致！</p>`
            },
            {
              label: R`第 2 步 · 对 $\psi(x)$ 求导：为什么选 $w\approx \varphi'(x^*)$ 就能化发散为收敛？`,
              body: R`<p>直接对 $\psi(x)$ 求导并代入 $x^*$：</p>
              $$\psi'(x^*) = \frac{\varphi'(x^*) - w}{1 - w}$$
              <p>只要取 $w\approx \varphi'(x^*)$（实战中用已知近似值处的导数 $\varphi'(x_0)$ 估计），分子 $\varphi'(x^*)-w$ 立刻趋近 $0$，于是 $|\psi'(x^*)|\ll 1$：即便原来 $|\varphi'(x^*)|\gt 1$ 发散，也会立刻变收敛；原来慢收敛的也会大幅加速！</p>`
            },
            {
              label: R`第 3 步 · 牛顿法求一阶导：单根处 $\varphi'(x^*)$ 自动归零`,
              body: R`<p>将牛顿迭代视为不动点迭代 $\varphi(x) = x - \dfrac{f(x)}{f'(x)}$，对 $\varphi(x)$ 求导：</p>
              $$\varphi'(x) = 1 - \frac{f'(x)f'(x) - f(x)f''(x)}{[f'(x)]^2} = \frac{f(x)\,f''(x)}{[f'(x)]^2}$$
              <p>当 $x^*$ 是<strong>单根</strong>时，满足 $f(x^*)=0$ 且 $f'(x^*)\neq 0$，分母非零而分子为零，故 <strong>$\varphi'(x^*)=0$</strong>！</p>`
            },
            {
              label: '第 4 步 · 再求二阶导：算出精确收敛阶 $p=2$ 与渐近误差常数',
              body: R`<p>对 $\varphi'(x) = \dfrac{f(x)f''(x)}{[f'(x)]^2}$ 再求一次导（利用 $f(x^*)=0$，所有含 $f(x^*)$ 因子的项全部归零！）：</p>
              $$\varphi''(x^*) = \frac{f'(x^*)f''(x^*)}{[f'(x^*)]^2} = \frac{f''(x^*)}{f'(x^*)}$$
              <p>当 $f''(x^*)\neq 0$ 时，由泰勒展开 $x_{k+1}-x^* = \frac{\varphi''(x^*)}{2!}(x_k-x^*)^2 + o((x_k-x^*)^2)$，立得<strong>二阶收敛</strong>，且渐近误差常数为 $c = \dfrac{|f''(x^*)|}{2|f'(x^*)|}$！</p>`
            },
            {
              label: R`第 5 步 · 重根退化揭秘：为什么 $m$ 重根（$m\ge 2$）会掉回线性收敛？`,
              body: R`<p>若 $x^*$ 是 $m$ 重根（$m\ge 2$），可写为 $f(x)=(x-x^*)^m g(x)$，其中 $g(x^*)\neq 0$。计算 $f(x)/f'(x)$：</p>
              $$\frac{f(x)}{f'(x)} = \frac{(x-x^*)^m g(x)}{m(x-x^*)^{m-1}g(x) + (x-x^*)^m g'(x)} = \frac{(x-x^*)g(x)}{m\,g(x)+(x-x^*)g'(x)}$$
              <p>代入 $\varphi(x)=x-\frac{f(x)}{f'(x)}$ 并在 $x\to x^*$ 处求导得：</p>
              $$\varphi'(x^*) = 1 - \frac{g(x^*)}{m\,g(x^*)} = 1 - \frac{1}{m} \neq 0 \quad (m \ge 2)$$
              <p>因为 $0 \lt 1-\frac{1}{m} \lt 1$，由 TH 7.1.7，牛顿法在重根处仍收敛，但<strong>彻底退化为 1 阶线性收敛</strong>！（若已知重数 $m$，改用 $x_{k+1}=x_k-m\frac{f(x_k)}{f'(x_k)}$ 即可让 $\varphi'(x^*)=1-m\cdot\frac{1}{m}=0$ 重回二阶！）</p>`
            }
          ]
        },
        demo: {
          id: 'demo-ch7-root',
          title: '非线性方程迭代几何实验室：蛛网图 / 松弛加速起死回生 / 牛顿切线动画'
        },
        examples: [
          {
            id: 'ex-ch7-order',
            title: '总结 P25 & 卷二/卷三必考填空：求迭代收敛点与收敛阶',
            source: '总结 P25 / 卷二第8题 / 卷三第8题',
            tier: 'core',
            question: R`(1) 迭代格式 $x_{k+1}=\dfrac{2}{3}x_k+\dfrac{2024}{3x_k^2}$，若收敛则收敛于 $x^*=\underline{\quad}$，收敛阶为 $\underline{\quad}$。<br/>
            (2) 迭代格式 $x_{k+1}=\dfrac{3}{4}x_k+\dfrac{2025}{4x_k^2}$，若收敛则收敛于 $x^*=\underline{\quad}$，收敛阶为 $\underline{\quad}$。（注意对比两者区别！！）`,
            hint: R`令 $x^*=\varphi(x^*)$ 解出不动点，再算 $\varphi'(x^*)$ 是否为 0！（千万别背答案，第 (2) 题系数换成了 3/4 与 1/4，收敛阶变了！！）`,
            solution: R`
              <p><strong>(1)</strong> 令 $x=\frac{2}{3}x+\frac{2024}{3x^2} \implies \frac{1}{3}x=\frac{2024}{3x^2} \implies x^3=2024 \implies \mathbf{x^*=\sqrt[3]{2024}}$。<br/>
              求导：$\varphi'(x)=\frac{2}{3}-\frac{2\times 2024}{3x^3}$，代入 $x^{*3}=2024$ 得 $\varphi'(x^*)=\frac{2}{3}-\frac{2}{3}=\mathbf{0}$！再求二阶导 $\varphi''(x)=\frac{2\times 2024}{x^4} \neq 0$，故收敛阶为 <strong>2</strong>！（本质就是对 $x^3-2024=0$ 用牛顿法！）</p>
              <p><strong>(2) ⚠️ 卷三真题超级陷阱！</strong>令 $x=\frac{3}{4}x+\frac{2025}{4x^2} \implies \frac{1}{4}x=\frac{2025}{4x^2} \implies x^3=2025 \implies \mathbf{x^*=\sqrt[3]{2025}}$。<br/>
              求导：$\varphi'(x)=\frac{3}{4}-\frac{2025}{2x^3}$，代入 $x^{*3}=2025$ 得 $\varphi'(x^*)=\frac{3}{4}-\frac{1}{2}=\mathbf{\dfrac{1}{4} \neq 0}$！因为 $0 \lt |\varphi'(x^*)| \lt 1$，所以收敛阶是 <strong>1（线性收敛）</strong>，而非 2（切忌仅凭题目外观背诵结论）。</p>`
          }
        ]
      },
      {
        id: 'ch7-s3',
        title: '7.2 非线性代数方程组的迭代解法（简单迭代与牛顿法）',
        tier: 'ppt',
        pptRange: 'PPT P29–P36 + 总结 P25',
        intuition: R`一维情形的导数 $\varphi'(x)$ 和 $f'(x)$，升到 $n$ 维方程组就全部自然升级为<strong>雅可比（Jacobi）矩阵 $J_\Phi(X)$ 和 $J_f(X)$</strong>！一维的 $|\varphi'(x^*)| \lt 1$ 直接升级为谱半径 <strong>$\rho(J_\Phi(x^*)) \lt 1$</strong>，牛顿法步长通过解线性方程组 $J_f(x^{(k)})\Delta x^{(k)} = -f(x^{(k)})$ 来避免矩阵求逆！`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📖 知识迁移：从单变量方程推广至 $n$ 元非线性方程组，理论框架完全一致</div>
            <p>实际工程问题（如电网潮流计算、飞行器姿态解算）往往涉及数十乃至上百个耦合的非线性方程 $F(X) = 0$。本节的核心在于<strong>将一维理论自然推广到高维空间</strong>：用<strong>雅可比（Jacobi）矩阵</strong>替代一阶导数，用<strong>向量/矩阵范数与谱半径</strong>替代绝对值，整套收敛判据与牛顿迭代思想即可直接平移。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 方程组简单迭代：为何收敛条件推广为 $\rho(J_\Phi(x^*)) \lt 1$？</div>
            <p>将 $n$ 元非线性方程组 $F(X)=0$ 改写为不动点向量形式 $X = \Phi(X)$，即：</p>
            $$x_i^{(k+1)} = \varphi_i\!\left(x_1^{(k)}, x_2^{(k)}, \dots, x_n^{(k)}\right), \qquad i=1,2,\dots,n$$
            <p>（亦可仿照第 3 章的 Gauss-Seidel 思想，在求出新分量 $x_1^{(k+1)}$ 后立即代入后续的 $\varphi_2$ 中参与计算。）</p>
            <p>为判定其收敛性，将 $\Phi(X^{(k)})$ 在真解 $x^*$ 处做<strong>多元一阶泰勒展开</strong>，记误差向量 $e^{(k)} = X^{(k)} - x^*$：</p>
            $$e^{(k+1)} = \Phi(X^{(k)}) - \Phi(x^*) \approx J_\Phi(x^*)\,e^{(k)}, \qquad \text{其中 } J_\Phi(X) = \left(\frac{\partial \varphi_i}{\partial x_j}\right)_{n\times n}$$
            <div class="lecture-analogy">
              <strong>🔗 跨章理论联系：</strong>观察递推式 $e^{(k+1)} \approx J_\Phi(x^*)\,e^{(k)}$，其结构与第 3 章线性方程组迭代误差递推 $e^{(k+1)} = B\,e^{(k)}$ 完全同构。第 3 章收敛的充要条件为 $\rho(B)\lt 1$，因此这里局部收敛的充分条件自然为 <strong>$\rho(J_\Phi(x^*)) \lt 1$</strong>（TH 7.2.2），两章理论在此高度统一。
            </div>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 方程组牛顿法：避免直接计算逆矩阵 $J_f^{-1}$（PPT P35）</div>
            <p>将一维牛顿法 $x_{k+1} = x_k - [f'(x_k)]^{-1}f(x_k)$ 逐符号推广至 $n$ 维，直接得到方程组牛顿法：</p>
            $$x^{(k+1)} = x^{(k)} - J_f^{-1}(x^{(k)})\,f(x^{(k)})$$
            <p><strong>⚠️ 数值计算核心准则：切忌直接计算逆矩阵 $J_f^{-1}$。</strong>求逆既耗费大量计算量又易放大舍入误差。标准做法是将 $J_f$ 乘回左侧，令步长 $\Delta x^{(k)} = x^{(k+1)} - x^{(k)}$，每一步拆分为清晰的两步流程：</p>
            <ol style="margin:6px 0;padding-left:20px;">
              <li><strong>解线性方程组求步长</strong>：$J_f(x^{(k)})\,\Delta x^{(k)} = -f(x^{(k)})$（正好调用第 2 章的 Gauss 消去或 LU 分解）；</li>
              <li><strong>更新迭代点</strong>：$x^{(k+1)} = x^{(k)} + \Delta x^{(k)}$。</li>
            </ol>
            <p>只要在真解处雅可比矩阵 $J_f(x^*)$ 非奇异（$\det(J_f(x^*))\neq 0$），<strong>TH 7.2.3</strong> 保证牛顿法局部超线性（一般二阶）收敛。</p>
          </div>

          <details class="pause-think">
            <summary>⏸️ 思考验证：将二元非线性方程组改写为简单迭代格式时，应优先将哪一项留在等号左侧？</summary>
            <div class="pause-think-body">
              <p><strong>优先将“单独出现、线性、且系数较大”的未知数留在等号左侧。</strong>例如 $\begin{cases}x+\sin(x+y)=0\\\cos(x-y)-y=1\end{cases}$，第一式将 $x$ 留于左侧得 $x_{k+1}=-\sin(x_k+y_k)$，第二式将 $y$ 留于左侧得 $y_{k+1}=\cos(x_k-y_k)-1$。这样既避免了反三角函数的多值开枝问题，右端偏导数也较为温和，更易满足收敛条件。</p>
            </div>
          </details>

          <div class="callout core-box">
            <div class="callout-title">🔥 本节考场速记框：一维 vs $n$ 维对照与三大定理（TH 7.2.1–7.2.3，PPT P30–P36）</div>
            <table class="data-table">
              <thead><tr><th>概念 / 定理</th><th>一维方程 $f(x)=0$</th><th>$n$ 维方程组 $F(X)=0$</th></tr></thead>
              <tbody>
                <tr><td><strong>简单迭代</strong></td><td>$x_{k+1}=\varphi(x_k)$</td><td>$x_i^{(k+1)}=\varphi_i(x_1^{(k)},\dots,x_n^{(k)})$（或仿 GS 用最新分量）</td></tr>
                <tr><td><strong>导数工具</strong></td><td>一阶导数 $\varphi'(x),\; f'(x)$</td><td><strong>雅可比矩阵</strong> $J_\Phi(X)=\left(\dfrac{\partial\varphi_i}{\partial x_j}\right)_{n\times n},\; J_f(X)$</td></tr>
                <tr><td><strong>全局压缩</strong></td><td>TH 7.1.1：自映射 + $|\varphi'(x)|\le L\lt 1$</td><td><strong>TH 7.2.1</strong>：$\Phi(D_0)\subset D_0$ 且 $\|\Phi(x)-\Phi(y)\|\le L\|x-y\|\;(L\lt 1)$</td></tr>
                <tr><td><strong>局部收敛</strong></td><td>TH 7.1.2：$|\varphi'(x^*)|\lt 1$</td><td><strong>TH 7.2.2</strong>：$\rho(J_\Phi(x^*)) \lt 1$</td></tr>
                <tr><td><strong>牛顿法</strong></td><td>$x_{k+1}=x_k-\dfrac{f(x_k)}{f'(x_k)}$</td><td>$\begin{cases}J_f(x^{(k)})\Delta x^{(k)}=-f(x^{(k)})\\x^{(k+1)}=x^{(k)}+\Delta x^{(k)}\end{cases}$（<strong>TH 7.2.3</strong>：$J_f(x^*)$ 非奇异 $\implies$ 局部超线性/二阶收敛）</td></tr>
              </tbody>
            </table>
          </div>`,
        examples: [
          {
            id: 'ex-ch7-sys',
            title: '总结 P25 填空：写出非线性方程组的简单迭代格式',
            source: '总结 P25',
            tier: 'ppt',
            question: R`写出求解非线性方程组 $\begin{cases}x+\sin(x+y)=0\\\cos(x-y)-y=1\end{cases}$ 的简单迭代格式。`,
            hint: R`把每个方程里单独出现的一次未知数 $x$ 和 $y$ 留在等号左边即可。`,
            solution: R`$$\begin{cases} x_{k+1} = -\sin(x_k + y_k) \\ y_{k+1} = \cos(x_k - y_k) - 1 \end{cases}$$`
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-ch7-1',
        type: 'fill',
        label: '自测 1（简单迭代收敛性快速判别）',
        tags: ['局部收敛'],
        question: R`方程 $f(x)=12-3x+2\cos x=0$ 用迭代格式 $x_{k+1}=4+\frac{2}{3}\cos x_k$，该迭代法是否收敛？（填“是”或“否”），若收敛其收敛阶一般为 ______。`,
        answerDisplay: '是，$1$（线性收敛）',
        accept: ['是,1', '是,线性'],
        solution: R`$\varphi'(x)=-\frac{2}{3}\sin x$，对一切实数 $x$ 有 $|\varphi'(x)|\le \frac{2}{3} \lt 1$，故全局收敛！且在根 $x^*\approx 3.4$ 处 $\sin x^*\neq 0 \implies \varphi'(x^*)\neq 0$，故收敛阶为 <strong>1（线性收敛）</strong>。（卷一第 8 题原题！）`
      },
      {
        id: 'q-ch7-2',
        type: 'fill',
        label: '自测 2（牛顿法手算第一步）',
        tags: ['牛顿法'],
        question: R`用牛顿法求 $x^3+2x-5=0$ 的根，取初值 $x_0=2$，则 $x_1 = \underline{\qquad}$（用最简分数表示）。`,
        answerDisplay: R`$\frac{3}{2}$（或 1.5）`,
        accept: ['3/2', '1.5'],
        solution: R`$f(2)=8+4-5=7$，$f'(x)=3x^2+2 \implies f'(2)=14$，故 $x_1 = 2 - \frac{7}{14} = \mathbf{\dfrac{3}{2}}$。（卷三第 9 题原题！）`
      }
    ]
  };
})();

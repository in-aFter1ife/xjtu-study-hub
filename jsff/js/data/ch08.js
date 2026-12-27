/* ============================================================
   第 8 章：矩阵特征值与特征向量的计算（全 9 页 PPT + 参考书补充全覆盖）
   循序渐进精讲版
   ============================================================ */
(function () {
  const R = String.raw;

  window.JSFF_COURSE.chapters[8] = {
    id: 8,
    title: '矩阵特征值与特征向量的计算',
    subtitle: '计算方法应用 · 全书性价比之王！9页PPT稳拿 6 分！',
    pptPages: 9,
    examWeight: '必考填空 2 空（6分）· 3套真题100%全出！',
    studyHours: '1.5 小时（Day 19）',
    handCalcWarning: '⚠️ 唯一易错陷阱：m_k 必须保留绝对值最大分量的正负号！反幂法先求 A⁻¹z₀！',
    summary: '掌握特征值/特征向量基本定义与五大性质、乘幂法规范化算法与线性收敛率、艾特肯与原点位移加速，以及反幂法（含带位移反幂法与三角分解求解）。',
    prereq: R`
      <ul>
        <li><strong>矩阵乘列向量</strong>：考场 10 秒算完 $Az_0$；对 $z_0=(1,1,1)^T$，<strong>$Az_0$ 的每个分量直接就是 $A$ 每行元素之和！</strong></li>
        <li><strong>2×2 矩阵求逆</strong>：反幂法考 2×2 矩阵时直接口算 $A^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ 或解 2 元方程 $Ay_1=z_0$！</li>
      </ul>`,
    roadmap: [
      {
        step: '01 · 绝路逼新招',
        title: '特征多项式解不动',
        desc: R`线代里的 $\det(\lambda I-A)=0$ 是 $n$ 次方程，高阶无求根公式且系数微小舍入就让根飞偏。`,
        pain: '痛点：必须彻底绕开行列式展开，改用“矩阵乘向量”直接迭代逼近！'
      },
      {
        step: '02 · 暴力放大主方向',
        title: '乘幂法的核心直觉',
        desc: R`反复左乘 $A$ 得到 $A^k z_0$，按模最大特征值 $\lambda_1^k$ 以指数级速度碾压其余一切分量。`,
        pain: R`痛点：连乘几十次后 $\lambda_1^k$ 会大到上溢报错，或者小到下溢全变成 $0$！`
      },
      {
        step: '03 · 规范化防溢出',
        title: R`每步除以最大分量 $m_k$`,
        desc: R`算出 $y_k=Az_{k-1}$ 后立刻除以按绝对值最大分量 $m_k$（带符号！），$m_k\to\lambda_1,\; z_k\to\xi_1$。`,
        pain: R`痛点：当比值 $|\lambda_2/\lambda_1|$ 接近 $1$ 时，线性收敛极为缓慢！`
      },
      {
        step: '04 · 提速两大法宝',
        title: '原点位移 & Aitken 加速',
        desc: R`对 $A-pI$ 做乘幂法压小比值 $|\lambda_2-p|/|\lambda_1-p|$；或用 Aitken 三项外推提速。`,
        pain: R`痛点：乘幂法只能抓“按模最大”特征值 $\lambda_1$，想要最小特征值 $\lambda_n$ 怎么办？`
      },
      {
        step: '05 · 倒挂金钩',
        title: '反幂法（与带位移反幂法）',
        desc: R`把 $A$ 换成 $A^{-1}$（解 $Ay_k=z_{k-1}$）专抓 $\lambda_n$；加位移 $\tilde{\lambda}_m$ 极速精准抓任意特征向量。`,
        pain: '终点：9 页 PPT 拿下 3 套真题 100% 必考的 6 分性价比之王！'
      }
    ],
    sections: [
      {
        id: 'ch8-s1',
        title: '8.1 矩阵特征值与特征向量的基本概念与性质',
        tier: 'ppt',
        pptRange: 'PPT P1–P3 + 总结 P26',
        intuition: R`对高阶矩阵直接展开特征多项式 $\det(\lambda I - A)=0$ 再求根既慢又病态。数值计算的核心套路是<strong>通过反复左乘矩阵 $A$ 来“放大”主特征方向</strong>——就像把一个混杂向量不断投影放大，模最大的那个特征值方向很快就会一枝独秀地主导整个向量！`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 问题引入：线性代数已给出特征方程 $\det(\lambda I - A)=0$，为何数值计算仍需构造迭代算法？</div>
            <p>在线性代数中，求解 2 阶或 3 阶矩阵的特征值通常直接展开特征多项式 $\det(\lambda I - A)=0$ 并求根。但在实际科学与工程问题（如大型结构振动分析、网页排序 PageRank 算法）中，矩阵阶数往往高达数千乃至数百万阶，特征多项式法将面临双重根本障碍：</p>
            <p>第一，展开 $n$ 阶行列式得到 $n$ 次代数方程，5 阶及以上不存在一般求根公式；第二，高次多项式求根往往极端病态——系数的微小舍入误差（如 $10^{-7}$）即可导致根产生剧烈偏移。因此，数值线性代数<strong>彻底放弃展开行列式</strong>，转而利用矩阵特征值的基本性质，构造出仅需“矩阵乘向量”即可逼近特征值的迭代算法。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 抓住几何灵魂：$Ax = \lambda x$ 到底在干什么？</div>
            <p>矩阵 $A$ 乘在一个普通向量上，通常会把它既“转弯”又“拉伸”；但唯独乘在它的<strong>特征向量 $x \neq 0$</strong> 上时，<strong>方向纹丝不动，只做 $\lambda$ 倍纯粹拉伸（或反向拉伸）</strong>！这就是定义 8.1.1 的几何灵魂——下一节乘幂法能够“一遍遍乘 $A$ 自动筛出主方向”，全靠这条特性！</p>
            <p>顺带分清两个常考名词（定义 8.1.2–8.1.3）：特征方程 $P_A(\lambda)=\det(\lambda I-A)=0$ 的重根重数叫<strong>代数重数</strong>；齐次方程组 $(\lambda_i I - A)x = 0$ 基础解系里线性无关向量的个数叫<strong>几何重数</strong>。永远有<strong>几何重数 $\le$ 代数重数</strong>（性质 8.1.5）。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 五大性质里，哪三条直接“长”出了整章算法？</div>
            <p>不要死背性质 8.1.1–8.1.5，把它们和后面的算法一一挂钩，立刻过目不忘：</p>
            <ul>
              <li><strong>性质 8.1.1（迹与行列式 —— 考场验算神器）</strong>：全部特征值之和等于主对角线之和 $\sum\lambda_i=\mathrm{tr}(A)$，之积等于 $\det(A)$。算完特征值顺手一加一乘，错没错瞬间现形！</li>
              <li><strong>性质 8.1.2（多项式映射 $P(A)$ —— 乘幂法与原点位移法的理论基石）</strong>：若 $\lambda$ 是 $A$ 的特征值，则 $P(\lambda)$ 是 $P(A)$ 的特征值（特征向量不变）！
                <ul>
                  <li>取 $P(A)=A^k$：特征值变成 $\lambda_i^k$ —— 反复乘 $A$ 就能把最大特征值按指数级放大！</li>
                  <li>取 $P(A)=A-pI$：所有特征值集体减 $p$ 变成 $\lambda_i-p$ —— 这就是<strong>原点位移加速法</strong>的理论依据！</li>
                </ul>
              </li>
              <li><strong>性质 8.1.3（逆矩阵 $A^{-1}$ —— 反幂法的理论基础）</strong>：$A$ 可逆 $\implies \lambda\neq 0$，且 <strong>$1/\lambda$ 是 $A^{-1}$ 的特征值</strong>！原来按模<strong>最小</strong>的 $\lambda_n$，一取倒数 $1/\lambda_n$ 立刻翻身成为 $A^{-1}$ 按模<strong>最大</strong>的特征值！</li>
              <li><strong>性质 8.1.4（线性无关性 —— 展开初值的依据）</strong>：互异特征值对应的特征向量线性无关，保证可以将任意初值向量 $z_0$ 拆解为特征向量的线性组合 $z_0 = \sum c_i \xi_i$！</li>
            </ul>
          </div>

          <details class="pause-think">
            <summary>⏸️ 思考验证：已知 $2\times 2$ 矩阵 $A$ 的特征值是 $\lambda_1=5$ 和 $\lambda_2=1$，则 $B=A-I$ 与 $C=A^{-1}$ 按模最大的特征值分别是多少？</summary>
            <div class="pause-think-body">
              <ul>
                <li>由性质 8.1.2，$B = A - I$ 的特征值是 $5-1=4$ 和 $1-1=0$，按模最大为 <strong>$4$</strong>——且次大与最大之比直接从 $1/5=0.2$ 降至 $0/4=0$（乘幂法一步即可收敛）；</li>
                <li>由性质 8.1.3，$C = A^{-1}$ 的特征值是 $1/5=0.2$ 和 $1/1=1$，按模最大变为 <strong>$1$</strong>——恰好对应原矩阵按模最小的特征值。</li>
              </ul>
            </div>
          </details>

          <div class="callout theorem">
            <div class="callout-title">📘 本节考场速记框：定义 8.1.1–8.1.3 &amp; 性质 8.1.1–8.1.5（PPT P2–P3）</div>
            <ul>
              <li><strong>定义 8.1.1–8.1.3</strong>：$Ax=\lambda x\;(x\neq 0)$；特征多项式 $P_A(\lambda)=\det(\lambda I-A)=0$；特征方程重根重数为<strong>代数重数</strong>，$(\lambda_i I-A)x=0$ 基础解系向量个数为<strong>几何重数</strong>。</li>
              <li><strong>性质 8.1.1</strong>：$\sum_{i=1}^n\lambda_i = \mathrm{tr}(A)=\sum_{i=1}^n a_{ii}$，$\prod_{i=1}^n\lambda_i = \det(A)$。</li>
              <li><strong>性质 8.1.2</strong>：$\lambda$ 是 $A$ 的特征值 $\implies P(\lambda)$ 是 $P(A)$ 的特征值（原点位移法 $A-pI$ 特征值为 $\lambda_i-p$ 的理论基础！）。</li>
              <li><strong>性质 8.1.3</strong>：$A$ 可逆且 $\lambda$ 为特征值 $\implies \lambda\neq 0$，<strong>$1/\lambda$ 是 $A^{-1}$ 的特征值</strong>（反幂法的理论基础！），$\det(A)/\lambda$ 是伴随阵 $A^*$ 的特征值。</li>
              <li><strong>性质 8.1.4 &amp; 8.1.5</strong>：互异特征值对应的特征向量线性无关；任意特征值的几何重数 $\le$ 代数重数。</li>
            </ul>
          </div>`
      },
      {
        id: 'ch8-s2',
        title: '8.2 乘幂法、加速技术与反幂法（★ 3套真题 100% 必考 6 分！）',
        tier: 'core',
        pptRange: 'PPT P4–P9 + 总结 P26',
        intuition: R`设 $|\lambda_1|\gt|\lambda_2|\ge\dots\ge|\lambda_n|$，任意初值 $z_0=\sum c_i\xi_i$ 反复乘 $A$ 得到 $A^k z_0 = \lambda_1^k\big(c_1\xi_1 + c_2(\frac{\lambda_2}{\lambda_1})^k\xi_2 + \cdots\big)$。因为 $|\frac{\lambda_j}{\lambda_1}| \lt 1$，乘几次后其余分量全衰减殆尽，只剩主特征向量 $\xi_1$！为了防止 $\lambda_1^k$ 太大<strong>上溢</strong>或太小<strong>下溢</strong>，每一步必须除以当前<strong>按绝对值最大的那个分量 $m_k$</strong> 做单位化处理！`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">🧭 直观切入：以特征值为 $5$ 与 $1$ 的二阶矩阵为例，剖析乘幂法与反幂法的核心机理</div>
            <p>本节在课件中仅占 6 页，却是近三年真题中 <strong>100% 必考 2 空（6 分）</strong>的高性价比核心内容。在记忆算法步骤之前，先通过一个简洁的 $2\times 2$ 矩阵连续左乘 3 次的数值实验，直观观察主特征值幂次 $5^k$ 如何迅速主导整个迭代向量。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 数值直观实验：观察 $5^k$ 如何在 3 步内迅速主导 $1^k$</div>
            <p>取矩阵 $A = \begin{pmatrix}3 & 2\\2 & 3\end{pmatrix}$。直接可知它有两个特征值：<strong>$\lambda_1 = 5$</strong>（特征向量 $v_1 = (1,1)^T$）与 <strong>$\lambda_2 = 1$</strong>（特征向量 $v_2 = (1,-1)^T$）。</p>
            <p>假设特征值与特征向量未知，任选初值向量 $z_0 = \begin{pmatrix}2\\0\end{pmatrix}$。将其按特征向量分解，可得 $z_0 = \mathbf{1}\cdot v_1 + \mathbf{1}\cdot v_2$。随后<strong>反复左乘 $A$</strong>：</p>
            <ul>
              <li>乘 1 次：$A z_0 = 5^1 v_1 + 1^1 v_2 = \begin{pmatrix}6\\4\end{pmatrix}$</li>
              <li>乘 2 次：$A^2 z_0 = 5^2 v_1 + 1^2 v_2 = 25 v_1 + v_2 = \begin{pmatrix}26\\24\end{pmatrix}$</li>
              <li>乘 3 次：$A^3 z_0 = 5^3 v_1 + 1^3 v_2 = 125 v_1 + v_2 = \begin{pmatrix}126\\124\end{pmatrix}$</li>
            </ul>
            <p><strong>观察结果十分显著：</strong>仅左乘 3 次，$v_1$ 前面的系数已放大至 $125$，远超 $v_2$ 的系数 $1$。此时向量 $(126, 124)^T$ 的方向已非常贴近主特征向量 $(1,1)^T$；取相邻两步第一个分量之比：$126/26 \approx 4.85$，再乘一步得 $626/126 \approx 4.97$，迅速逼近主特征值 <strong>$\lambda_1 = 5$</strong>。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 为什么要“规范化”？（算法 8.2.1：除以绝对值最大分量 $m_k$）</div>
            <p>上述递推 $6 \to 26 \to 126 \to 626$ 隐藏着数值溢出隐患：迭代 500 次后，$5^{500}$ 将远超计算机浮点上限导致<strong>上溢报错</strong>；反之若 $|\lambda_1|=0.1$，迭代若干步又会<strong>下溢归零</strong>。</p>
            <p><strong>一石二鸟的规范化策略</strong>：每算出 $y_k = A z_{k-1}$，立即将 $y_k$ 除以其中<strong>按绝对值最大的分量 $m_k$</strong>，得到规范化向量 $z_k = y_k / m_k$：</p>
            <ul>
              <li>$z_k$ 的最大分量恒为 $1$，彻底杜绝上溢和下溢；</li>
              <li>提取出的缩放因子 <strong>$m_k$ 本身直接逼近 $\lambda_1$</strong>，而 <strong>$z_k$ 直接逼近归一化特征向量 $\xi_1 / \max(\xi_1)$</strong>。</li>
            </ul>
            <p>以上述 $A = \begin{pmatrix}3 & 2\\2 & 3\end{pmatrix}$、初值 $z_0 = (1,0)^T$ 为例，演示前 3 步规范化迭代过程：</p>
            <ol style="margin:6px 0;padding-left:20px;">
              <li>$y_1 = A z_0 = (3, 2)^T \implies m_1 = \mathbf{3},\quad z_1 = (1,\; 2/3)^T$；</li>
              <li>$y_2 = A z_1 = (3+\frac{4}{3},\; 2+2)^T = (\frac{13}{3},\; 4)^T \implies m_2 = \mathbf{\dfrac{13}{3}}\approx 4.33,\quad z_2 = (1,\; \frac{12}{13})^T$；</li>
              <li>$y_3 = A z_2 = (\frac{63}{13},\; \frac{62}{13})^T \implies m_3 = \mathbf{\dfrac{63}{13}}\approx 4.85,\quad z_3 = (1,\; \frac{62}{63})^T \to (1,1)^T$。</li>
            </ol>
            <div class="callout warn" style="margin:10px 0 0;">
              <div class="callout-title">⚠️ 全章唯一致命陷阱：$m_k$ 必须保留绝对值最大分量的正负号！</div>
              <p style="margin:0;">比较大小时依据<strong>绝对值</strong>，提取 $m_k$ 时必须<strong>完整保留其正负号</strong>！例如算出 $y_1 = (-2012,\; 33)^T$，绝对值最大的是 $-2012$，因此 $m_1 = \mathbf{-2012}$，$z_1 = y_1/(-2012) = (1,\; -33/2012)^T$，绝不可舍去负号。</p>
            </div>
          </div>

          <details class="pause-think">
            <summary>⏸️ 思考验证：若初始向量 $z_0$ 恰好不含主特征向量成分（例如上例中取 $z_0 = v_2 = (1,-1)^T$，即 $c_1=0$），迭代将会收敛到何处？</summary>
            <div class="pause-think-body">
              <p><strong>理论上会收敛到次大特征值 $\lambda_2$。</strong>因为 $A^k v_2 = \lambda_2^k v_2$，向量中完全不含 $v_1$ 成分可供放大。不过在计算机实际执行中，浮点舍入误差通常会引入微小的 $\varepsilon v_1$ 分量，经过若干步迭代后仍会被 $\lambda_1^k$ 放大并拉回主方向。在考场手算题中，题目通常会明确给定 $z_0$（最常见为全 1 向量 $z_0=(1,1,\dots,1)^T$），此时可利用高效心算技巧：<strong>$A(1,1,\dots,1)^T$ 的第 $i$ 个分量恰等于矩阵 $A$ 第 $i$ 行元素之和</strong>。</p>
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 收敛过慢如何提速？收敛率 $|\lambda_2/\lambda_1|$ 与两大加速法</div>
            <p>由 $A^k z_0 = \lambda_1^k\big(c_1\xi_1 + c_2(\frac{\lambda_2}{\lambda_1})^k\xi_2 + \cdots\big)$ 可以直观看出：次要分量每步仅缩小 <strong>$\left|\dfrac{\lambda_2}{\lambda_1}\right|$</strong> 倍。因此乘幂法呈<strong>线性收敛</strong>，渐近收敛率恰为 $\left|\dfrac{\lambda_2}{\lambda_1}\right|$。</p>
            <p>若遇到 $\lambda_1=10,\; \lambda_2=9.5$ 这类情形，收敛率高达 $0.95$、收敛极为缓慢，可采用以下两种加速策略（PPT P7）：</p>
            <ul>
              <li><strong>1. 原点位移法</strong>：将 $A$ 替换为 $A - pI$，使所有特征值平移为 $\lambda_i - p$，收敛率变为 $\left|\dfrac{\lambda_2 - p}{\lambda_1 - p}\right|$。仍以 $\lambda_1=10,\; \lambda_2=9.5$ 为例，取位移 $p=9$，新特征值变为 $1$ 和 $0.5$，收敛率从 $0.95$ 骤降至 <strong>$0.5$</strong>。求出 $A-pI$ 的主特征值 $m_k$ 后，需加回位移 $p$：$\lambda_1 \approx m_k + p$。</li>
              <li><strong>2. Aitken 加速法</strong>：直接将第 7 章的三项外推公式应用于序列 $\{m_k\}$：$m_k^* = m_k - \dfrac{(m_k-m_{k-1})^2}{m_k-2m_{k-1}+m_{k-2}}$，无需改变矩阵即可显著提速。</li>
            </ul>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 4 步 · 反幂法（算法 8.2.2）：利用 $A^{-1}$ 专抓最小特征值 $\lambda_n$ 与精准特征向量</div>
            <p>乘幂法仅能求解<strong>按模最大</strong>的 $\lambda_1$。若工程应用（如桥梁最低固有频率分析）需要求解<strong>按模最小的特征值 $\lambda_n$</strong>，应如何处理？</p>
            <p>利用 8.1 节的<strong>性质 8.1.3</strong>：$A$ 可逆 $\implies A^{-1}$ 的特征值为 $1/\lambda_n,\; 1/\lambda_{n-1},\; \dots,\; 1/\lambda_1$，按模最大者恰好翻转为 <strong>$1/\lambda_n$</strong>。因此，<strong>反幂法的本质就是对 $A^{-1}$ 实施乘幂法。</strong></p>
            <ul>
              <li><strong>计算 $y_k = A^{-1} z_{k-1}$ 的两条实战路径</strong>：
                <ol style="margin:4px 0;padding-left:20px;">
                  <li><strong>大型矩阵（计算机标准）</strong>：避免直接求逆，转而等价求解线性方程组 <strong>$A y_k = z_{k-1}$</strong>（先做 1 次 $A=LU$ 分解，后续每步仅需 $O(n^2)$ 前代与回代）；</li>
                  <li><strong>考场 $2\times 2$ 矩阵（如卷三第 10 题）</strong>：可直接利用公式 $A^{-1}=\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ 乘 $z_0$，或直接解二元线性方程组 $Ay_1=z_0$。</li>
                </ol>
              </li>
              <li><strong>⚠️ 易错提醒：切勿遗漏最终取倒数</strong>：规范化后的 $m_k = \max(y_k)$（同样带符号！）逼近的是 $1/\lambda_n$，故 <strong>$\lambda_n \approx \dfrac{1}{m_k}$</strong>，而 $z_k = y_k/m_k$ 直接即为 $\xi_n$ 的近似。</li>
              <li><strong>核心利器 · 带位移反幂法（PPT P9）</strong>：若已知某个特征值的近似值 $\tilde{\lambda}_m$，对 $(A-\tilde{\lambda}_m I)^{-1}$ 实施乘幂法（先作三角分解 $A-\tilde{\lambda}_m I = LR$，再反复解 $Lu=z_{k-1},\; Ry_k=u$）。由于 $\lambda_m - \tilde{\lambda}_m$ 极小，其倒数极大，收敛率 $\left|\dfrac{\lambda_m-\tilde{\lambda}_m}{\lambda_j-\tilde{\lambda}_m}\right|\approx 0$，<strong>通常仅需 1~2 步即可高精度求得特征向量</strong>与修正特征值 $\lambda_m \approx \tilde{\lambda}_m + \dfrac{1}{m_k}$——它是目前求特征向量最有效的方法。</li>
            </ul>
          </div>

          <details class="pause-think">
            <summary>⏸️ 思考验证：用反幂法计算 2×2 矩阵的第一步特征向量 $z_1$ 时，$A^{-1}=\frac{1}{\det(A)}\mathrm{adj}(A)$ 中的标量因子 $\frac{1}{\det(A)}$ 是否会影响最终的 $z_1$？</summary>
            <div class="pause-think-body">
              <p><strong>若题目仅要求特征向量近似值 $z_1$，正数 $\det(A)$ 在规范化 $z_1 = y_1/m_1$ 时会被分子分母直接约去。</strong>例如卷三第 10 题 $A=\begin{pmatrix}4&1\\1&3\end{pmatrix}$，$z_0=(1,0)^T$，伴随矩阵乘 $z_0$ 得 $(3,-1)^T$，除以 $3$ 即可直接得出 $z_1=(1,-1/3)^T$。但<strong>若题目同时要求特征值近似值 $\lambda_n \approx 1/m_1$</strong>，则必须完整保留 $\det(A)$（含正负号），切勿遗漏。</p>
            </div>
          </details>

          <div class="callout core-box">
            <div class="callout-title">🔥 本节考场速记框：算法 8.2.1（乘幂法）+ 加速技术 + 算法 8.2.2（反幂法）</div>
            <p style="margin:2px 0 4px;"><strong>一、算法 8.2.1：乘幂法（求按模最大特征值 $\lambda_1$ 与特征向量，PPT P5）</strong></p>
            <ol style="margin:2px 0 6px;padding-left:20px;">
              <li>任取非零初值 $z_0$（常取 $(1,1,\dots,1)^T$），令 $k=1$；</li>
              <li>计算 <strong>$y_k = A z_{k-1}$</strong>；</li>
              <li>找出 $y_k$ 中<strong>绝对值最大的分量（必须保留其正负号！）</strong>，记为 <strong>$m_k = \max(y_k)$</strong>，并规范化 <strong>$z_k = \dfrac{y_k}{m_k}$</strong>；</li>
              <li>若满足精度则停，取 <strong>$\lambda_1 \approx m_k,\; \xi_1 \approx z_k$</strong>；否则 $k\leftarrow k+1$ 转步 2。</li>
            </ol>
            <p><strong>定理 8.2.1 &amp; 收敛速度（PPT P5–P7）</strong>：$\lim_{k\to\infty} m_k = \lambda_1,\; \lim_{k\to\infty} z_k = \dfrac{\xi_1}{\max(\xi_1)}$；乘幂法<strong>线性收敛</strong>，渐近收敛率为 <strong>$\left|\dfrac{\lambda_2}{\lambda_1}\right|$</strong>。</p>
            <p><strong>两种加速技术（PPT P7）</strong>：① <strong>Aitken 加速</strong>：$m_k^* = m_k - \dfrac{(m_k-m_{k-1})^2}{m_k-2m_{k-1}+m_{k-2}}$；② <strong>原点位移法</strong>：对 $A-pI$ 做乘幂法，使 $\frac{|\lambda_2-p|}{|\lambda_1-p|} \lt \frac{|\lambda_2|}{|\lambda_1|}$，得 $m_k+p\to\lambda_1$。</p>
            <hr style="border:none;border-top:1px dashed var(--core-border);margin:10px 0;" />
            <p style="margin:2px 0 4px;"><strong>二、算法 8.2.2：反幂法（求按模最小特征值 $\lambda_n$ 或已知近似值 $\tilde{\lambda}_m$ 求特征向量，PPT P8–P9）</strong></p>
            <ul style="margin:2px 0 0;">
              <li><strong>基本反幂法</strong>：设 $A$ 可逆，对 $A^{-1}$ 做乘幂法（等价于每步解线性方程组 <strong>$Ay_k = z_{k-1}$</strong>，或直接算 $y_k=A^{-1}z_{k-1}$），取 $m_k=\max(y_k)$（带符号），$z_k=y_k/m_k$。则：
                $$m_k \to \frac{1}{\lambda_n}\;(\text{即 }\lambda_n \approx \frac{1}{m_k}),\qquad z_k \to \frac{\xi_n}{\max(\xi_n)},\qquad \text{收敛率 }\left|\frac{\lambda_n}{\lambda_{n-1}}\right|$$</li>
              <li><strong>带位移反幂法（求特征向量最有效方法！）</strong>：已知近似值 $\tilde{\lambda}_m$，对 $A-\tilde{\lambda}_m I$ 做三角分解 $LR$，反复解 $Lu=z_{k-1},\; Ry_k=u$，规范化 $z_k=y_k/m_k$，收敛率 $\left|\frac{\lambda_m-\tilde{\lambda}_m}{\lambda_j-\tilde{\lambda}_m}\right|\approx 0$，且 $\lambda_m \approx \tilde{\lambda}_m + \dfrac{1}{m_k}$！</li>
            </ul>
          </div>`,
        derivation: {
          title: R`分步详细推导：乘幂法如何自动筛出主特征值 $\lambda_1$？反幂法又如何求得最小特征值 $\lambda_n$？`,
          steps: [
            {
              label: R`第 1 步 · 把初值向量 $z_0$ 按特征向量“拆成积木”`,
              body: R`<p>设 $n$ 阶矩阵 $A$ 有 $n$ 个线性无关的特征向量 $\xi_1, \xi_2, \dots, \xi_n$，对应特征值按模严格排序：$|\lambda_1| \gt |\lambda_2| \ge \cdots \ge |\lambda_n|$。</p>
              <p>任意非零初值 $z_0$ 都可以唯一展开为它们的线性组合（假定主成分系数 $c_1 \neq 0$）：</p>
              $$z_0 = c_1\xi_1 + c_2\xi_2 + \cdots + c_n\xi_n$$`
            },
            {
              label: R`第 2 步 · 反复左乘 $k$ 次 $A$，提出主因子 $\lambda_1^k$ 看清指数级碾压`,
              body: R`<p>利用 $A^k \xi_j = \lambda_j^k \xi_j$，把 $A$ 连续左乘 $k$ 次，再从括号里提出 $\lambda_1^k$：</p>
              $$A^k z_0 = \sum_{j=1}^n c_j \lambda_j^k \xi_j = \lambda_1^k \left[ c_1\xi_1 + c_2\left(\frac{\lambda_2}{\lambda_1}\right)^k \xi_2 + \cdots + c_n\left(\frac{\lambda_n}{\lambda_1}\right)^k \xi_n \right]$$
              <p>因为 $|\lambda_1| \gt |\lambda_j|\;(j\ge 2)$，所有比值满足 $\left|\dfrac{\lambda_j}{\lambda_1}\right| \lt 1$！随着 $k\to\infty$，括号里后面 $n-1$ 项全按指数级归零，衰减最慢的那一项就是 $\left(\dfrac{\lambda_2}{\lambda_1}\right)^k$——这直接证明了乘幂法<strong>线性收敛</strong>，渐近收敛率恰为 <strong>$\left|\dfrac{\lambda_2}{\lambda_1}\right|$</strong>！</p>`
            },
            {
              label: R`第 3 步 · 引入规范化防溢出：推出 $z_k \to \xi_1/\max(\xi_1)$ 与 $m_k \to \lambda_1$`,
              body: R`<p>记 $\max(v)$ 表示向量 $v$ 按绝对值最大的分量（<strong>保留正负号</strong>），它满足齐次性 $\max(\alpha v) = \alpha\max(v)$。注意每步做 $z_k = y_k/m_k$ 其实只是在不断乘以非零标量，因此方向与 $A^k z_0$ 完全同线：</p>
              $$z_k = \frac{A^k z_0}{\max(A^k z_0)} = \frac{\lambda_1^k\big(c_1\xi_1 + O(|\lambda_2/\lambda_1|^k)\big)}{\lambda_1^k\big(c_1\max(\xi_1) + O(|\lambda_2/\lambda_1|^k)\big)} \xrightarrow{k\to\infty} \frac{\xi_1}{\max(\xi_1)}$$
              <p>此时再左乘一次 $A$ 得 $y_{k+1} = Az_k \to \dfrac{A\xi_1}{\max(\xi_1)} = \lambda_1 \dfrac{\xi_1}{\max(\xi_1)}$，取按绝对值最大分量（带符号！），恰好得 <strong>$m_{k+1} = \max(y_{k+1}) \to \lambda_1$</strong>！（若丢掉负号，$m_{k+1}$ 会变成 $|\lambda_1|$ 而不是 $\lambda_1$！）</p>`
            },
            {
              label: R`第 4 步 · 反幂法的“倒数翻转”机制：求解最小特征值 $\lambda_n$ 与带位移定向加速`,
              body: R`<p>当 $A$ 可逆且 $|\lambda_1|\ge\cdots\ge|\lambda_{n-1}|\gt|\lambda_n|\gt 0$ 时，由性质 8.1.3，$A^{-1}$ 的特征值满足严格逆序：</p>
              $$\left|\frac{1}{\lambda_n}\right| \gt \left|\frac{1}{\lambda_{n-1}}\right| \ge \cdots \ge \left|\frac{1}{\lambda_1}\right|$$
              <p>把前 3 步中的 $A$ 原样替换成 $A^{-1}$（每步通过解 $Ay_k=z_{k-1}$ 实现），立得 $m_k \to \dfrac{1}{\lambda_n}$（即 $\lambda_n\approx \dfrac{1}{m_k}$）、$z_k\to \dfrac{\xi_n}{\max(\xi_n)}$，收敛率为 $\left|\dfrac{1/\lambda_{n-1}}{1/\lambda_n}\right|=\left|\dfrac{\lambda_n}{\lambda_{n-1}}\right|$！再把 $A$ 换成 $A-\tilde{\lambda}_m I$，最靠近 $\tilde{\lambda}_m$ 的 $\lambda_m$ 就会成为唯一主特征值，收敛率趋近 $0$，1~2 步拿下精准特征向量！</p>`
            }
          ]
        },
        demo: {
          id: 'demo-ch8-power',
          title: '乘幂法 & 反幂法步进计算器（内置全部 3 套真题与负主特征值陷阱）'
        },
        refSupplement: R`
          <p><strong>参考书 8.2.2–8.4 节说明：</strong>教材还介绍了求矩阵全部特征值的 QR 方法、实对称阵 Jacobi/Givens/Lanczos 方法及奇异值分解（SVD），课程 PPT 仅在封面提及目录，正文 9 页与全部历年真题 100% 聚焦于 8.1 基本性质与 8.2.1 乘幂法/反幂法。</p>`,
        examples: [
          {
            id: 'ex-ch8-neg',
            title: '总结 P26 经典防坑题：带负号的按模最大特征值',
            source: '总结 P26',
            tier: 'core',
            question: R`已知 $A=\begin{pmatrix}-2024 & 12\\31 & 2\end{pmatrix}$，迭代初值 $z_0=(1,1)^T$，用乘幂法求按模最大特征值和特征向量，求迭代一次后的 $\lambda_1$ 和 $z_1$。`,
            hint: R`算完 $y_1=Az_0$ 后，绝对值最大的是 $-2012$，务必带着负号除！`,
            solution: R`
              <p>$y_1 = Az_0 = \begin{pmatrix}-2024+12\\31+2\end{pmatrix} = \begin{pmatrix}-2012\\33\end{pmatrix}$。</p>
              <p>按绝对值最大分量（带符号）：$\mathbf{m_1 = \lambda_1 = -2012}$。</p>
              <p>规范化：$z_1 = \dfrac{y_1}{m_1} = \mathbf{\left(1,\; -\dfrac{33}{2012}\right)^T}$。（若漏写负号变成 $2012$ 和 $(-1, 33/2012)^T$ 就会全扣 6 分！）</p>`
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-ch8-1',
        type: 'fill',
        label: '自测 1（乘幂法 10 秒送分）',
        tags: ['乘幂法'],
        question: R`已知 $A=\begin{pmatrix}2&3&1\\4&1&0\\2&7&3\end{pmatrix}$，$z_0=(1,1,1)^T$，用乘幂法迭代一次后 $m_1=\underline{\quad}$，$z_1=\underline{\qquad}$。`,
        answerDisplay: R`$12$，$(1/2,\; 5/12,\; 1)^T$`,
        accept: ['12,(1/2,5/12,1)^t', '12,(0.5,5/12,1)^t'],
        solution: R`$y_1 = Az_0 = (2+3+1,\; 4+1+0,\; 2+7+3)^T = (6, 5, 12)^T$，故 $m_1 = \mathbf{12}$，$z_1 = (6/12, 5/12, 12/12)^T = \mathbf{(1/2,\; 5/12,\; 1)^T}$。（卷二第 9 题原题！）`
      },
      {
        id: 'q-ch8-2',
        type: 'fill',
        label: '自测 2（反幂法迭代一次）',
        tags: ['反幂法'],
        question: R`已知 $A=\begin{pmatrix}4&1\\1&3\end{pmatrix}$，$z_0=(1,0)^T$，用反幂法迭代一次后，特征向量近似值 $z_1 = \underline{\qquad}$。`,
        answerDisplay: R`$(1,\; -1/3)^T$`,
        accept: ['(1,-1/3)^t', '(1,-1/3)'],
        solution: R`求 $y_1 = A^{-1}z_0$：$\det(A)=11$，$A^{-1}=\frac{1}{11}\begin{pmatrix}3&-1\\-1&4\end{pmatrix}$，故 $y_1 = \left(\frac{3}{11}, -\frac{1}{11}\right)^T$。<br/>
        取绝对值最大分量 $m_1=\frac{3}{11}$，规范化 $z_1 = y_1/m_1 = \mathbf{(1, -1/3)^T}$！（卷三第 10 题原题！）`
      }
    ]
  };
})();

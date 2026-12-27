/* ============================================================
   第 3 章：解线性方程组的迭代法（全 34 页 PPT + 参考书补充全覆盖 · 循序渐进精讲版）
   ============================================================ */
(function () {
  const R = String.raw;

  window.JSFF_COURSE.chapters[3] = {
    id: 3,
    title: '解线性方程组的迭代法',
    subtitle: '基本工具 · 必考 7 分收敛性大题 + 填空',
    pptPages: 34,
    examWeight: '填空 1 空(3分) + 必考 7 分收敛性大题',
    studyHours: '4 小时（Day 5–Day 6）',
    handCalcWarning: '核心是判别矩阵是否对称正定/严格对角占优，及手算 3×3 迭代矩阵特征值',
    summary: '掌握向量/矩阵序列极限、三种基本迭代法（Jacobi、Gauss-Seidel、SOR）的分量形式与矩阵分裂形式 A=D-E-F、收敛性判定定理群（TH3.3.1–3.3.2、推论 3.3.1–3.3.4），以及对称正定方程组的共轭梯度法。',
    prereq: R`
      <ul>
        <li><strong>对称正定判别</strong>：$A=A^T$ 且顺序主子式 $\Delta_1>0, \Delta_2>0, \dots, \Delta_n>0$。</li>
        <li><strong>特征多项式与谱半径</strong>：$\det(\lambda I - B) = 0$ 的最大模根即 $\rho(B)$；注意利用分块/零行零列降阶展开 3×3 行列式。</li>
      </ul>`,
    roadmap: [
      {
        step: '01',
        title: '直接法遇阻：大型稀疏阵太贵',
        desc: '有限元、电网与流体模拟动辄百万阶稀疏矩阵，Gauss 消去会破坏稀疏性（非零元填充），O(n³) 算不动也存不下。',
        pain: '痛点：必须改用只做“矩阵×向量”、保稀疏省内存的迭代逼近思路。'
      },
      {
        step: '02',
        title: 'Jacobi 迭代（全用旧值）',
        desc: '把第 i 个方程解出 x_i，把上一轮的旧向量整体代入算出下一轮新向量，天然适合并行计算。',
        pain: '痛点：要存新旧两套数组，且刚算出的新分量放着不用，收敛往往偏慢。'
      },
      {
        step: '03',
        title: 'Gauss-Seidel（趁热打铁用新值）',
        desc: '刚算出 x_1^(k+1) 立刻代入去算 x_2^(k+1)，原地覆盖旧值省一半内存，通常比 Jacobi 更快。',
        pain: '痛点：遇到病态或接近临界矩阵时，纯 GS 步子还是太小、收敛吃力。'
      },
      {
        step: '04',
        title: 'SOR（加松弛因子 ω 助推）',
        desc: '在 GS 修正方向上乘以松弛因子 ω：1 < ω < 2 超松弛踩油门加速，0 < ω < 1 低松弛点刹车防发散。',
        pain: '痛点：迭代法不是总能收敛！怎么在动手算之前就精准预判收不收敛？'
      },
      {
        step: '05',
        title: '收敛性判定定理群',
        desc: '围绕 e^(k)=B^k e^(0) 建立充要判据 ρ(B) < 1，并衍生出严格对角占优、对称正定与 2D-A 正定四步秒杀法。',
        pain: '必考大题：7 分收敛性讨论题全部落在这里！'
      },
      {
        step: '06',
        title: '共轭梯度法 CG',
        desc: '把对称正定方程组转化为找二次能量“大碗”碗底，沿 A-共轭方向搜索，理论上至多 n 步精准终止。',
        pain: '巅峰收官：现代科学计算解大型对称正定稀疏方程组的第一王牌。'
      }
    ],
    sections: [
      {
        id: 'ch3-s1',
        title: '3.1 向量序列和矩阵序列的极限',
        tier: 'ppt',
        pptRange: 'PPT P2–P6 + 总结 P9',
        intuition: R`直接法（如 Gauss 消去）对大型稀疏矩阵会破坏稀疏性且占用巨大内存；迭代法从初值 $x^{(0)}$ 出发不断修正逼近真解。要判断迭代收不收敛，核心工具就是<strong>矩阵幂 $B^k \to 0 \iff \rho(B) \lt 1$</strong>。`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 问题引入：既有第 2 章直接法，为何还需研究“迭代法”？</div>
            <p>考虑如下工程实际场景：第 2 章的 Gauss 消去法与 LU 分解在 $n=5$ 或 $n=50$ 时高效利落，但在桥梁有限元分析或全国电网潮流计算中，方程组阶数可达 $n=10^6$，且系数矩阵 $A$ 中 99.99% 以上元素均为零（<strong>大型稀疏矩阵</strong>）。若强行使用直接法消元，零元素会在消元过程中被非零元大量“填充”，不仅 $O(n^3)$ 运算量难以承受，存储空间也将迅速耗尽。</p>
            <p>由此催生了另一类求解思路：先任取一个初值 $x^{(0)}$，再按固定递推规则反复修正：$x^{(0)} \to x^{(1)} \to x^{(2)} \to \dots \to x^{(k)}$，每步仅执行稀疏矩阵与向量的乘法，兼顾运算速度与内存效率。然而该策略立刻引出一个核心理论问题：<strong>如何判断向量序列 $x^{(k)}$ 确实在收敛逼近真解 $x^*$，而非发散至无穷远？</strong>这正是 3.1 节需要奠定的数学基础。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 向量序列收敛的等价判据</div>
            <p>高等数学中已熟知数列极限 $a_k \to a$，此处将其推广至 $n$ 维列向量序列 $x^{(k)} = (x_1^{(k)}, x_2^{(k)}, \dots, x_n^{(k)})^T$。判断向量序列 $\{x^{(k)}\}$ 收敛于真解 $x^* = (x_1^*, \dots, x_n^*)^T$，最自然的刻画方式即<strong>“按分量各自收敛”</strong>：第 1 个分量趋近 $x_1^*$，第 2 个分量趋近 $x_2^*$……直至第 $n$ 个分量趋近 $x_n^*$。</p>
            <p>但在理论证明中逐分量展开过于繁琐。借助第 2 章引入的<strong>向量范数</strong> $\|x^* - x^{(k)}\|$（刻画两向量间的“距离”），由于有限维空间 $\mathbb{R}^n$ 中所有范数彼此等价，故<strong>按分量全部收敛 $\iff$ 误差向量的范数距离 $\|x^* - x^{(k)}\| \to 0$</strong>。这正是<strong>定义 3.1.1 与定理 3.1.1</strong>——此后判定向量序列收敛只需考察单一非负实数 $\|x^* - x^{(k)}\|$ 是否趋于 $0$。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 推广至矩阵序列，聚焦核心对象 $B^k$</div>
            <p>将向量推广为 $n\times n$ 矩阵即得矩阵序列 $\{A^{(k)}\}$。同理：矩阵序列收敛于 $A$，意指每个对应位置的元素满足 $a_{ij}^{(k)} \to a_{ij}$，等价于在任意矩阵范数下满足 $\|A - A^{(k)}\| \to 0$（<strong>定义 3.1.2</strong>）。</p>
            <p>在全章各类矩阵序列中，最受关注的特殊序列是<strong>矩阵的幂序列 $\{B^k\}$</strong>。其背后机理在于：后续构造线性迭代格式 $x^{(k+1)} = Bx^{(k)} + g$ 后，记误差向量 $e^{(k)} = x^{(k)} - x^*$，每迭代一步误差即左乘一次迭代矩阵 $B$：</p>
            $$e^{(1)} = B e^{(0)},\qquad e^{(2)} = B^2 e^{(0)},\qquad \dots,\qquad e^{(k)} = B^k e^{(0)}$$
            <p>由此可见：若要对任意初值（即任意初始误差 $e^{(0)}$）均有误差 $e^{(k)} \to 0$，其充要条件恰是矩阵幂<strong> $B^k \to 0$（零矩阵）</strong>。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 核心桥梁定理：$B^k \to 0 \iff \rho(B) \lt 1$</div>
            <p>先从标量情形类比：实数或复数幂序列 $q^k \to 0$ 成立的充要条件是 $|q| \lt 1$。</p>
            <p>推广至矩阵 $B$，先假定 $B$ 可相似对角化：$B = P \Lambda P^{-1}$，其中 $\Lambda = \mathrm{diag}(\lambda_1, \lambda_2, \dots, \lambda_n)$。计算其 $k$ 次幂，中间相邻的 $P^{-1}P$ 依次抵消：</p>
            $$B^k = (P\Lambda P^{-1})(P\Lambda P^{-1})\cdots(P\Lambda P^{-1}) = P \Lambda^k P^{-1} = P\,\mathrm{diag}(\lambda_1^k, \lambda_2^k, \dots, \lambda_n^k)\,P^{-1}$$
            <p>观察对角线上的 $\lambda_1^k, \dots, \lambda_n^k$ 可知，它们全部趋于 $0$ 当且仅当每个特征值均满足 $|\lambda_i| \lt 1$，即<strong>模最大的特征值——谱半径 $\rho(B) = \max_i |\lambda_i| \lt 1$</strong>。这就是全章最关键的桥梁定理——<strong>定理 3.1.2</strong>。</p>
          </div>

          <details class="pause-think">
            <summary>💡 思考验证：若矩阵 $B$ 不可对角化（存在重特征值对应的若尔当块），$\rho(B) \lt 1$ 是否仍然成立？</summary>
            <div class="pause-think-body">
              <p><strong>完全成立。</strong>以 $2\times 2$ 若尔当块 $J = \begin{pmatrix}\lambda & 1 \\ 0 & \lambda\end{pmatrix}$ 为例，直接计算其 $k$ 次幂可得：</p>
              $$J^k = \begin{pmatrix}\lambda^k & k\lambda^{k-1} \\ 0 & \lambda^k\end{pmatrix}$$
              <p>尽管右上角出现线性增长因子 $k$，但只要 $|\lambda| \lt 1$，指数衰减 $|\lambda|^{k-1}$ 远强于多项式增长 $k$，仍有 $\lim_{k\to\infty} k\lambda^{k-1} = 0$。因此无论 $B$ 能否对角化，<strong>$B^k \to 0 \iff \rho(B) \lt 1$</strong> 均为严格的充要条件。</p>
            </div>
          </details>

          <div class="callout core-box">
            <div class="callout-title">🔥 本节考场速记：定义 3.1.1–3.1.2 &amp; 定理 3.1.1–3.1.2（PPT P4–P6）</div>
            <ul>
              <li><strong>定义 3.1.1 &amp; 定理 3.1.1（向量序列收敛）</strong>：$\lim\limits_{k\to\infty} x_i^{(k)}=x_i^*\;(\forall i) \iff \lim\limits_{k\to\infty}x^{(k)}=x^* \iff \lim\limits_{k\to\infty}\|x^*-x^{(k)}\|=0$。</li>
              <li><strong>定义 3.1.2（矩阵序列收敛）</strong>：$\lim\limits_{k\to\infty} a_{ij}^{(k)}=a_{ij}\;(\forall i,j) \iff \lim\limits_{k\to\infty}A^{(k)}=A \iff \lim\limits_{k\to\infty}\|A-A^{(k)}\|=0$。</li>
              <li><strong>定理 3.1.2（核心桥梁，必背！）</strong>：$\displaystyle\lim_{k\to\infty} B^k = 0 \iff \mathbf{\rho(B) \lt 1}$。</li>
            </ul>
            <p style="margin:6px 0 0;font-size:13.5px;">⚡ <strong>闭卷秒杀口诀</strong>：向量矩阵判极限，等价范数归于零；矩阵幂次要消亡，唯看谱半径小于 1！</p>
          </div>`
      },
      {
        id: 'ch3-s2',
        title: '3.2 三种基本迭代法（Jacobi、Gauss-Seidel、SOR）与矩阵分裂 A=D-E-F',
        tier: 'core',
        pptRange: 'PPT P7–P17 + 总结 P9',
        intuition: R`把第 $i$ 个方程解出 $x_i$：<strong>Jacobi</strong> 像“同步刷题”，算出所有新分量才一起更新；<strong>Gauss-Seidel</strong> 像“边算边用”，刚算出 $x_1^{(k+1)}$ 立刻代入算 $x_2^{(k+1)}$；<strong>SOR</strong> 是在 GS 的修正步长上乘以松弛因子 $\omega$——相当于给收敛踩一脚油门（$1 \lt \omega \lt 2$ 超松弛）或轻点刹车（$0 \lt \omega \lt 1$ 低松弛）！`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">🧭 直观切入：从 2×2 方程组的数值演练中自然导出三种基本迭代法</div>
            <p>无须先对繁复的求和记号与 $(D-\omega E)^{-1}$ 产生畏难情绪——Jacobi、Gauss-Seidel 与 SOR 三种迭代法的构造思想极为直观。先考察一个真解为 $(x_1^*, x_2^*) = (3, 5)$ 的二元方程组：</p>
            $$\begin{cases} 4x_1 - x_2 = 7 \\ -x_1 + 4x_2 = 17 \end{cases} \quad\Longrightarrow\quad \begin{cases} x_1 = \dfrac{7 + x_2}{4} \\ x_2 = \dfrac{17 + x_1}{4} \end{cases}$$
            <p>观察可知，只要主对角元素 $a_{ii} \neq 0$，便可从第 1 个方程显式解出 $x_1$，从第 2 个方程显式解出 $x_2$。现任取初值 $x^{(0)} = (0, 0)^T$，逐步对比三种经典迭代策略的演化方式。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 同步更新策略：Jacobi 迭代（全部使用旧值）</div>
            <p>Jacobi 迭代的规则最为直接：计算第 $k+1$ 轮的所有分量时，右端<strong>统一代入第 $k$ 轮的旧值</strong>，待整轮计算完毕后再整体更新。代入初值 $x^{(0)} = (0, 0)^T$ 计算第一轮：</p>
            $$x_1^{(1)} = \frac{7 + x_2^{(0)}}{4} = \frac{7 + 0}{4} = 1.75,\qquad x_2^{(1)} = \frac{17 + x_1^{(0)}}{4} = \frac{17 + 0}{4} = 4.25$$
            <p>可见，$x^{(1)} = (1.75, 4.25)^T$ 已从 $(0,0)$ 向真解 $(3,5)$ 迈进了一大步。推广至 $n$ 个方程，将第 $i$ 行的主对角项 $a_{ii}x_i$ 留在左端，其余 $j\neq i$ 项移至右端并代入旧值 $x_j^{(k)}$，立刻得到 <strong>Jacobi 分量格式</strong>：</p>
            $$x_i^{(k+1)} = \frac{1}{a_{ii}}\left(b_i - \sum_{\substack{j=1\\j\neq i}}^{n} a_{ij}x_j^{(k)}\right), \qquad i = 1, 2, \dots, n$$
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 顺序即时更新：Gauss-Seidel 迭代（立即可用新值）</div>
            <p>对比上述计算过程可以发现一个自然的改进空间：既然已经先求出了更接近真解的新分量 $x_1^{(1)} = 1.75$，紧接着计算 $x_2^{(1)}$ 时若仍沿用陈旧的 $x_1^{(0)} = 0$ 显然不够充分——<strong>应当立即将刚算出的最新分量代入后续方程</strong>。</p>
            <p>按此策略重算第一轮：$x_1^{(1)} = 1.75$ 保持不变，计算 $x_2^{(1)}$ 时立即代入 $1.75$：</p>
            $$x_2^{(1)} = \frac{17 + x_1^{(1)}}{4} = \frac{17 + 1.75}{4} = 4.6875$$
            <p>效果立竿见影：Jacobi 第一轮仅推进至 $4.25$，而 Gauss-Seidel 一步即达到 $4.6875$，大幅逼近真解 $5$。推广至 $n$ 维，计算第 $i$ 个分量时，排在<strong>前面</strong>的 $x_1, \dots, x_{i-1}$ 已更新完毕（取新值 $k+1$），排在<strong>后面</strong>的 $x_{i+1}, \dots, x_n$ 尚未更新（仍取旧值 $k$）：</p>
            $$x_i^{(k+1)} = \frac{1}{a_{ii}}\left(b_i - \sum_{j=1}^{i-1} a_{ij}x_j^{(k+1)} - \sum_{j=i+1}^{n} a_{ij}x_j^{(k)}\right), \qquad i = 1, 2, \dots, n$$
          </div>

          <details class="pause-think">
            <summary>💡 思考验证：在程序实现层面，Gauss-Seidel 除通常收敛更快外，还比 Jacobi 节省了哪项宝贵资源？</summary>
            <div class="pause-think-body">
              <p><strong>节省了一半的向量存储空间。</strong>Jacobi 在算完整个 $x^{(k+1)}$ 之前不能覆盖旧的 $x^{(k)}$，必须同时维护 <code>x_old</code> 与 <code>x_new</code> 两个数组；而 Gauss-Seidel 算出新的 $x_i$ 后，旧的 $x_i$ 不再被后续计算引用，直接原地覆写进同一数组 <code>x[i]</code> 即可（相应地，Jacobi 因各分量互不依赖，在 GPU 多核并行计算中更具优势）。</p>
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 引入松弛加速：SOR 逐次超松弛迭代法</div>
            <p>进一步观察 Gauss-Seidel 的第一步：$x_2$ 由旧值 $0$ 更新至 $4.6875$，方向完全正确，但步幅仍偏保守（真解为 $5$）。由此自然引出在修正步长上乘以<strong>倍率因子 $\omega$</strong> 的加速思想。</p>
            <p>先将 Gauss-Seidel 算出的候选值临时记作 $\tilde{x}_i^{(k+1)}$，则 GS 本步的“修正量”为 $\Delta x_i = \tilde{x}_i^{(k+1)} - x_i^{(k)}$。在旧值基础上，将修正量乘以<strong>松弛因子 $\omega$</strong>：</p>
            $$x_i^{(k+1)} = x_i^{(k)} + \omega\left(\tilde{x}_i^{(k+1)} - x_i^{(k)}\right) = (1-\omega)x_i^{(k)} + \omega \tilde{x}_i^{(k+1)}$$
            <p>将 $\tilde{x}_i^{(k+1)}$ 的 GS 表达式代入，立刻得到标准 <strong>SOR 分量格式</strong>：</p>
            $$x_i^{(k+1)} = (1-\omega)x_i^{(k)} + \frac{\omega}{a_{ii}}\left(b_i - \sum_{j=1}^{i-1} a_{ij}x_j^{(k+1)} - \sum_{j=i+1}^{n} a_{ij}x_j^{(k)}\right)$$
            <p class="lecture-analogy">🚗 <strong>直观类比</strong>：$\omega = 1$ 退化为标准 Gauss-Seidel；$1 \lt \omega \lt 2$ 称为<strong>超松弛</strong>，方向正确时放大步长以加速逼近；$0 \lt \omega \lt 1$ 称为<strong>低松弛</strong>，步幅过大导致来回震荡时缩减步长以稳定迭代。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 4 步 · 从求和式浓缩为矩阵分裂 $A = D - E - F$（精准把握符号）</div>
            <p>为统一开展收敛性理论分析，需将上述分量格式改写为紧凑的矩阵形式 $x^{(k+1)} = B x^{(k)} + g$。<strong>务必严格牢记课程 PPT 的标准分裂记号（卷二填空直接按此记号命题）</strong>：</p>
            <p>将系数矩阵 $A$ 分裂为三块，记作 <strong>$A = D - E - F$</strong>（注意中间为两个<strong>减号</strong>）：</p>
            <ul>
              <li>$D = \mathrm{diag}(a_{11}, \dots, a_{nn})$：主对角阵；</li>
              <li>$E$：将 $A$ 的<strong>严格下三角</strong>提取并<strong>整体取负号</strong>（即 $e_{ij} = -a_{ij},\; i \gt j$）；</li>
              <li>$F$：将 $A$ 的<strong>严格上三角</strong>提取并<strong>整体取负号</strong>（即 $f_{ij} = -a_{ij},\; i \lt j$）。</li>
            </ul>
            <p>采用带负号的分裂 $D - E - F$ 具有显著代数便利：将 $(D - E - F)x = b$ 移项后，<strong>非对角部分全部转为正号</strong>，三步即可现场推导出三种迭代矩阵：</p>
            <ol style="margin:6px 0;padding-left:20px;">
              <li><strong>推导 Jacobi</strong>：将 $E, F$ 全部移至右端：$D x^{(k+1)} = (E+F)x^{(k)} + b$，左乘 $D^{-1}$ 得 $B_J = D^{-1}(E+F) = I - D^{-1}A$，$g_J = D^{-1}b$；</li>
              <li><strong>推导 Gauss-Seidel</strong>：下三角 $E$ 对应 $j \lt i$（新值），留于左端；上三角 $F$ 对应 $j \gt i$（旧值），移至右端：$(D-E)x^{(k+1)} = F x^{(k)} + b$，左乘 $(D-E)^{-1}$ 得 $B_{GS} = (D-E)^{-1}F$，$g_{GS} = (D-E)^{-1}b$；</li>
              <li><strong>推导 SOR</strong>：将 SOR 分量式两边同乘 $a_{ii}$，写成矩阵形式即 $D x^{(k+1)} = (1-\omega)D x^{(k)} + \omega(b + E x^{(k+1)} + F x^{(k)})$。将含 $x^{(k+1)}$ 的 $\omega E x^{(k+1)}$ 移至左端合并，得：
                $$(D - \omega E)x^{(k+1)} = [(1-\omega)D + \omega F]x^{(k)} + \omega b$$
                左乘 $(D - \omega E)^{-1}$ 即可直接导出 <strong>$B_\omega$ 与 $g_\omega$</strong>，即便考场遗忘公式，也可在 10 秒内现场准确推得。</li>
            </ol>
          </div>

          <details class="pause-think">
            <summary>💡 思考验证：若原方程组存在主对角元 $a_{ii}=0$，能否直接套用 Jacobi / GS / SOR 格式？</summary>
            <div class="pause-think-body">
              <p><strong>绝对不可。</strong>$a_{ii}=0$ 会导致 $D$ 奇异（分量格式直接出现除以 $0$）。实际计算或考场中遇到 $a_{ii}=0$（或 $a_{ii}$ 极小）时，第一步应当先<strong>交换方程顺序</strong>，将各行绝对值较大的系数调整至主对角线上，既避免除以零，又有助于构造严格对角占优以保证收敛。</p>
            </div>
          </details>

          <div class="callout core-box">
            <div class="callout-title">🔥 考场速记卡：严格掌握课程 PPT 标准记号 $A = D - E - F$（卷二填空直接考查）</div>
            <p>将 $Ax=b$ 的系数矩阵分裂为 $A = D - E - F$，其中 $D=\mathrm{diag}(a_{11},\dots,a_{nn})$，$E$ 为严格下三角部分<strong>取负号</strong>（$e_{ij}=-a_{ij},\; i>j$），$F$ 为严格上三角部分<strong>取负号</strong>（$f_{ij}=-a_{ij},\; i \lt j$）。</p>
            <table class="data-table">
              <thead><tr><th>方法</th><th>分量迭代格式（$a_{ii}\neq 0$）</th><th>矩阵形式 $x^{(k+1)}=Bx^{(k)}+g$</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>Jacobi 迭代</strong></td>
                  <td>$x_i^{(k+1)}=\dfrac{1}{a_{ii}}\left(b_i-\displaystyle\sum_{j\neq i}a_{ij}x_j^{(k)}\right)$</td>
                  <td>$B_J = D^{-1}(E+F) = I - D^{-1}A$<br/>$g_J = D^{-1}b$</td>
                </tr>
                <tr>
                  <td><strong>Gauss-Seidel (GS)</strong></td>
                  <td>$x_i^{(k+1)}=\dfrac{1}{a_{ii}}\left(b_i-\displaystyle\sum_{j=1}^{i-1}a_{ij}x_j^{(k+1)}-\sum_{j=i+1}^n a_{ij}x_j^{(k)}\right)$</td>
                  <td>$B_{GS} = (D-E)^{-1}F$<br/>$g_{GS} = (D-E)^{-1}b$</td>
                </tr>
                <tr>
                  <td><strong>超松弛 (SOR)</strong></td>
                  <td>$x_i^{(k+1)}=(1-\omega)x_i^{(k)}+\dfrac{\omega}{a_{ii}}\left(b_i-\displaystyle\sum_{j=1}^{i-1}a_{ij}x_j^{(k+1)}-\sum_{j=i+1}^n a_{ij}x_j^{(k)}\right)$</td>
                  <td>$B_\omega = (D-\omega E)^{-1}[(1-\omega)D+\omega F]$<br/>$g_\omega = \omega(D-\omega E)^{-1}b$</td>
                </tr>
              </tbody>
            </table>
            <p style="margin:6px 0 0;font-size:13.5px;">💡 <strong>闭卷校验技巧</strong>：写完 $B_\omega$ 后，立刻把 $\omega = 1$ 代进去检查——看它是不是秒变 $B_{GS}=(D-E)^{-1}F$；再记住“<strong>$D-E$ 就是 $A$ 的下三角（含对角）原封不动抄下来</strong>”，算题绝不会搞反符号！</p>
          </div>`,
        demo: {
          id: 'demo-ch3-iter',
          title: 'Jacobi vs Gauss-Seidel vs SOR(ω) 相平面轨迹与误差下降对比实验室'
        }
      },
      {
        id: 'ch3-s3',
        title: '3.3 迭代法的收敛性判定定理群（★ 必考 7 分大题核心！）',
        tier: 'core',
        pptRange: 'PPT P18–P23 + 总结 P10–P11',
        intuition: R`考场拿到一个 3×3 方程组判收敛性，<strong>千万别上来就硬求 $(D-E)^{-1}F$ 的特征值</strong>！按<strong>“四步梯队”</strong>秒杀：一查严格对角占优 $\to$ 二查对称正定（及 $2D-A$ 正定）$\to$ 三查 $\|B\| \lt 1$ $\to$ 最后才直接算 $\rho(B) \lt 1$。`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📖 核心动机：迭代法并非总能收敛——收敛性判定理论（7 分大题核心）</div>
            <p>前文方程组 $\begin{cases}4x_1-x_2=7\\-x_1+4x_2=17\end{cases}$ 迭代收敛非常迅速；但若仅将两个方程上下互换为 $\begin{cases}-x_1+4x_2=17\\4x_1-x_2=7\end{cases}$，方程组的精确解仍为 $(3,5)$ 未变，而套用 Jacobi 格式 $x_1^{(k+1)}=4x_2^{(k)}-17,\; x_2^{(k+1)}=4x_1^{(k)}-7$ 并从 $x^{(0)}=(0,0)$ 出发，迭代三轮即迅速发散至 $(-17,-7) \to (-45,-75) \to (-317,-187)$。</p>
            <p>由此可见，同一线性方程组对应不同迭代矩阵时，敛散性可能截然相反。下面分 4 步将全章收敛判定定理串联为严密的逻辑体系，并总结一套高效的考场“四步判定流程”。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 核心误差递推 $e^{(k)} = B^k e^{(0)}$ 与充要定理 TH 3.3.2</div>
            <p>设真解为 $x^*$，其自身满足不动点方程 $x^* = B x^* + g$。将迭代格式 $x^{(k+1)} = B x^{(k)} + g$ 与真解方程上下相减，常数向量 $g$ 恰好消去。记误差 $e^{(k)} = x^{(k)} - x^*$：</p>
            $$e^{(k+1)} = B e^{(k)} \implies e^{(k)} = B^k e^{(0)}$$
            <p>回顾 3.1 节的结论（定理 3.1.2）：要使对<strong>任意初值 $x^{(0)}$</strong>（即任意初始误差 $e^{(0)}$）均有 $e^{(k)} \to 0$，充要条件正是 $B^k \to 0$，即<strong>谱半径 $\rho(B) \lt 1$</strong>。这就是必考填空的<strong>定理 3.3.2（充要条件）</strong>。</p>
            <p>同时由此可见收敛速度的决定因素：$\rho(B)$ 越小（越接近 $0$），误差每步衰减幅度越大，收敛越快。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 规避高阶特征值计算：矩阵范数充分条件与误差界（TH 3.3.1）</div>
            <p>充要条件 $\rho(B) \lt 1$ 理论完备，但直接求 3 阶以上矩阵的特征值手算量较大。能否仅凭四则运算（如行范数 $\|B\|_\infty$）便快速作出收敛判定？</p>
            <p>由第 2 章不等式可知，对任意算子范数恒有 $\rho(B) \le \|B\|$。因此只要存在<strong>任意一种</strong>矩阵范数满足 <strong>$\|B\| \lt 1$</strong>，即可直接推出 $\rho(B) \lt 1$，迭代必收敛。需特别注意：若 $\|B\|_\infty \ge 1$，<strong>绝不能据此判定发散</strong>（范数条件仅为充分不必要条件，更换其他范数或直接计算谱半径仍可能小于 $1$）。</p>
            <p>此外，当 $\|B\| \lt 1$ 时，借助几何级数求和思想还可顺带导出两条极其实用的<strong>事前/事后误差估计式（TH 3.3.1）</strong>：</p>
            <ul>
              <li>先考察相邻两步之差：$x^{(k+1)} - x^{(k)} = B(x^{(k)} - x^{(k-1)})$，两边取范数得 $\|x^{(k+1)} - x^{(k)}\| \le \|B\|\,\|x^{(k)} - x^{(k-1)}\|$；</li>
              <li>利用三角不等式对后续所有步累加：$\|x^* - x^{(k)}\| \le \|x^{(k+1)}-x^{(k)}\| + \|x^{(k+2)}-x^{(k+1)}\| + \cdots \le (\|B\| + \|B\|^2 + \cdots)\|x^{(k)}-x^{(k-1)}\| = \dfrac{\|B\|}{1-\|B\|}\|x^{(k)}-x^{(k-1)}\|$（<strong>事后估计</strong>：用于迭代过程中实时控制停机精度）；</li>
              <li>进一步向前递推至首步 $\|x^{(1)}-x^{(0)}\|$，即得<strong>事前估计</strong> $\dfrac{\|B\|^k}{1-\|B\|}\|x^{(1)}-x^{(0)}\|$（可在计算前预估所需迭代步数）。</li>
            </ul>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 直接基于原矩阵 $A$ 结构的四大核心推论</div>
            <p>为免去反复构造 $B$ 的麻烦，理论分析进一步将收敛判据直接转化为原系数矩阵 $A$ 的结构性质——这构成 7 分收敛大题的四大主力工具：</p>
            <ol style="margin:6px 0;padding-left:20px;">
              <li><strong>推论 3.3.2（严格对角占优）</strong>：若 $A$ 每行主对角元素绝对值严格大于同行其余元素绝对值之和（$|a_{ii}| \gt \sum_{j\neq i}|a_{ij}|$），将每行同除以 $|a_{ii}|$ 即可看出 $\|B_J\|_\infty = \max_i \frac{\sum_{j\neq i}|a_{ij}|}{|a_{ii}|} \lt 1$，故 Jacobi 必收敛；类似可证 GS 及 $0 \lt \omega \le 1$ 的 SOR 亦必收敛（按列严格对角占优同理成立）。</li>
              <li><strong>推论 3.3.1（SOR 收敛的必要条件 $0 \lt \omega \lt 2$）</strong>：证明极其简洁精妙——考察 $B_\omega = (D-\omega E)^{-1}[(1-\omega)D+\omega F]$ 的行列式：下三角阵 $D-\omega E$ 的行列式为 $\det(D)$，上三角阵 $(1-\omega)D+\omega F$ 的行列式为 $(1-\omega)^n\det(D)$，相除即得：
                $$\det(B_\omega) = \prod_{i=1}^n \lambda_i = (1-\omega)^n \implies |1-\omega|^n = \left|\prod_{i=1}^n \lambda_i\right| \le \rho(B_\omega)^n$$
                若 SOR 收敛，则 $\rho(B_\omega) \lt 1 \implies |1-\omega| \lt 1 \implies \mathbf{0 \lt \omega \lt 2}$。因此一旦 $\omega \le 0$ 或 $\omega \ge 2$，无须计算即可直接判定 SOR 发散。</li>
              <li><strong>推论 3.3.3 与推论 3.3.4（对称正定阵 $A$ 的核心充要判据）</strong>：若 $A$ 为<strong>对称正定矩阵</strong>（$A=A^T$ 且顺序主子式 $\Delta_1,\dots,\Delta_n \gt 0$），则：
                <ul>
                  <li><strong>SOR 收敛 $\iff 0 \lt \omega \lt 2$</strong>（推论 3.3.4）；取 $\omega=1$ 立刻导出重要特例：<strong>$A$ 对称正定 $\implies$ Gauss-Seidel 必收敛</strong>；</li>
                  <li><strong>Jacobi 收敛 $\iff 2D - A$ 对称正定</strong>（推论 3.3.3）。注意：仅 $A$ 对称正定不足以保证 Jacobi 收敛，必须将 $A$ 的非对角元全部取反得到 $2D-A$ 并检验其顺序主子式（$2D-A$ 的深层机理见下方分步推导）。</li>
                </ul>
              </li>
            </ol>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 4 步 · 既非对角占优亦非对称正定：“免求逆”特征方程技巧</div>
            <p>当矩阵既不严格对角占优、又不对称正定时（例如下文例题中的 $A_3$），上述结构判据不再适用，须回归定义计算特征值验证 $\rho(B) \lt 1$。计算 $B_J$ 较直接，但求解 $B_{GS} = (D-E)^{-1}F$ 的特征值时，<strong>常见误区是先硬求 3×3 矩阵 $(D-E)$ 的逆矩阵再做乘法</strong>，过程繁琐且极易出错。</p>
            <p><strong>高效降算技巧</strong>：将特征方程 $\det(\lambda I - (D-E)^{-1}F) = 0$ 两边同乘非零常数 $\det(D-E)$，直接等价化简为：</p>
            $$\det\big(\lambda(D - E) - F\big) = 0$$
            <p>其中 $D-E$ 即为 $A$ 的下三角部分（含主对角线）原样照抄并乘以 $\lambda$，$-F$ 即为 $A$ 的严格上三角部分<strong>原样照抄不动符号</strong>。因此，只需将原矩阵 $A$ 的下三角（含主对角线）乘以 $\lambda$、上三角保持原样，令其行列式等于 $0$，一步即可解出 $B_{GS}$ 的全部特征值。</p>
          </div>

          <details class="pause-think">
            <summary>💡 思考验证：若矩阵 $A$ 对称但非正定（例如存在主子式小于 0），能否直接套用推论 3.3.4 判定 GS 发散？</summary>
            <div class="pause-think-body">
              <p><strong>切勿误用。</strong>推论 3.3.4 的前提条件是“<strong>若 $A$ 对称正定</strong>，则 SOR 收敛 $\iff 0 \lt \omega \lt 2$”。当 $A$ 不满足对称正定时，该推论的前提不成立，<strong>绝不能反推 GS 必然不收敛</strong>。例如下文“经典含参收敛题”中的对称矩阵，当 $a \gt 3$ 时对称正定故 GS 收敛；而当 $a \lt -3$ 时矩阵并不正定，直接求解特征方程却可发现 $\rho(B_{GS}) \lt 1$ 依然收敛。因此遇到非正定矩阵时，必须回归定义计算 $\rho(B)$。</p>
            </div>
          </details>

          <div class="callout core-box">
            <div class="callout-title">🔥 迭代收敛性必背定理与推论全家桶（PPT P18–P21）</div>
            <ul>
              <li><strong>TH 3.3.1（充分条件 + 误差估计式）</strong>：若某种矩阵范数 $\|B\| \lt 1$，则对任意初值 $x^{(0)}$ 迭代收敛，且有：
                $$\text{事后：}\|x^*-x^{(k)}\| \le \frac{\|B\|}{1-\|B\|}\|x^{(k)}-x^{(k-1)}\|,\qquad \text{事前：}\|x^*-x^{(k)}\| \le \frac{\|B\|^k}{1-\|B\|}\|x^{(1)}-x^{(0)}\|$$</li>
              <li><strong>TH 3.3.2（充要条件，卷三填空原题！）</strong>：对任意初值 $x^{(0)}$，迭代格式 $x^{(k+1)}=Bx^{(k)}+g$ 收敛的<strong>充分必要条件</strong>是：(1) $B^k\to 0$ 或 (2) <strong>$\rho(B) \lt 1$</strong>。</li>
              <li><strong>推论 3.3.1（SOR 必要条件）</strong>：SOR 迭代法收敛的<strong>必要条件</strong>是 $\mathbf{0 \lt \omega \lt 2}$。</li>
              <li><strong>推论 3.3.2（严格对角占优）</strong>：若 $A$ 是<strong>严格对角占优矩阵</strong>，则 Jacobi、Gauss-Seidel 和 $0 \lt \omega\le 1$ 的 SOR 均收敛。</li>
              <li><strong>推论 3.3.3（对称正定阵判 Jacobi 充要条件）</strong>：若 $A$ 是<strong>对称正定矩阵</strong>，则 <strong>Jacobi 收敛 $\iff 2D - A$ 对称正定</strong>！</li>
              <li><strong>推论 3.3.4（对称正定阵判 SOR/GS 充要条件）</strong>：若 $A$ 是<strong>对称正定矩阵</strong>，则 <strong>SOR 收敛 $\iff 0 \lt \omega \lt 2$</strong>（取 $\omega=1$ 立即得 <strong>Gauss-Seidel 必收敛</strong>！）。</li>
            </ul>
          </div>

          <div class="callout warn">
            <div class="callout-title">🎯 实战答题四步流程（保证 7 分大题全拿！）</div>
            <ol style="margin:4px 0 0;padding-left:20px;">
              <li><strong>先看行/列对角占优</strong>：每行 $|a_{ii}| > \sum_{j\neq i}|a_{ij}|$？若成立，一句“由推论 3.3.2，Jacobi 与 GS 均收敛”直接结束战斗！（真题卷二第四题就是！）</li>
              <li><strong>再看是否对称正定</strong>：检查 $A=A^T$ 并算顺序主子式 $\Delta_1,\Delta_2,\Delta_3>0$！若成立：
                <ul>
                  <li>由推论 3.3.4，GS 必收敛，SOR 当且仅当 $0 \lt \omega \lt 2$ 收敛；</li>
                  <li>再算 $2D-A$ 的顺序主子式，由推论 3.3.3 判定 Jacobi 是否收敛（卷一第四题、卷三第三题全用这招！）。</li>
                </ul>
              </li>
              <li><strong>若既非对角占优也非对称正定</strong>：先扫一眼 $\|B_J\|_\infty$ 或 $\|B_J\|_1$ 是否小于 1；不行就直接解特征方程 $\det(\lambda I - B_J)=0$ 和 $\det(\lambda(D-E)-F)=0$（<strong>不用求 $(D-E)^{-1}$！</strong>），检验 $\rho(B) \lt 1$。</li>
            </ol>
          </div>`,
        derivation: {
          title: '分步逐行推导：为何对称正定阵 A 需验证 2D-A 正定才能保证 Jacobi 收敛，而 GS 仅需 A 对称正定即必收敛？',
          steps: [
            {
              label: '第 1 步 · 引入“A-能量范数”度量误差衰减',
              body: R`<p>由于 $A$ 是<strong>对称正定矩阵</strong>，可定义“能量范数” $\|e\|_A^2 = e^T A e$（对任意 $e \neq 0$ 严格为正，且 $e=0 \iff \|e\|_A^2=0$）。同时由 $A$ 对称可知分裂 $A = D - E - F$ 满足 $F = E^T$，且 $A$ 正定保证对角元 $a_{ii} = e_i^T A e_i \gt 0$，即对角阵 <strong>$D$ 天然对称正定</strong>。</p>
              <p>记单步误差改变量为 $\Delta = e^{(k+1)} - e^{(k)}$，则每迭代一步的误差能量减少量恒可展开为：</p>
              $$\|e^{(k)}\|_A^2 - \|e^{(k+1)}\|_A^2 = {e^{(k)}}^T A e^{(k)} - (e^{(k)}+\Delta)^T A (e^{(k)}+\Delta) = -2\Delta^T A e^{(k)} - \Delta^T A \Delta$$`
            },
            {
              label: '第 2 步 · 将 Jacobi 误差代入能量差：2D-A 自然显现',
              body: R`<p>先考察 Jacobi 误差递推式：$D e^{(k+1)} = (E+F)e^{(k)} = (D - A)e^{(k)}$。移项立得：</p>
              $$D(e^{(k+1)} - e^{(k)}) = -A e^{(k)} \implies A e^{(k)} = -D\Delta$$
              <p>将 $A e^{(k)} = -D\Delta$ 代入第 1 步的能量差恒等式，整理得：</p>
              $$\|e^{(k)}\|_A^2 - \|e^{(k+1)}\|_A^2 = -2\Delta^T(-D\Delta) - \Delta^T A \Delta = \Delta^T(2D - A)\Delta$$
              <p>由此清晰可见：若 <strong>$2D - A$ 对称正定</strong>，只要尚未收敛（$\Delta \neq 0$），每步误差能量必严格下降，从而迫使 $\Delta \to 0 \implies A e^{(k)} \to 0 \implies e^{(k)} \to 0$，Jacobi 必收敛。</p>`
            },
            {
              label: '第 3 步 · 补齐 Jacobi 必要性：为何 2D-A 非正定必然发散？',
              body: R`<p>反之，设 $B_J v = \lambda v$（$v \neq 0$）。将 $(I - D^{-1}A)v = \lambda v$ 左乘 $D$ 再左乘 $v^H$，得 $(1-\lambda)(v^H D v) = v^H A v \gt 0$，故 $B_J$ 的所有特征值均为实数且严格满足 $\lambda \lt 1$。</p>
              <p>因此，唯一可能导致 Jacobi 发散的风险仅在于<strong>负特征值越过 $-1$（$\lambda \le -1$）</strong>。配出 $1+\lambda$：</p>
              $$(1 + \lambda)(v^H D v) = 2(v^H D v) - (1-\lambda)(v^H D v) = v^H(2D - A)v$$
              <p>因为 $v^H D v \gt 0$，故所有特征值满足 $\lambda \gt -1$（即 $\rho(B_J) \lt 1$）<strong>当且仅当对一切非零向量 $v$ 恒有 $v^H(2D-A)v \gt 0$</strong>，即 $2D-A$ 对称正定（<strong>推论 3.3.3 充要性证毕</strong>）。</p>`
            },
            {
              label: '第 4 步 · 再看 SOR / GS 的能量差：交叉项 E 与 E^T 精确抵消',
              body: R`<p>沿用相同思路考察 SOR 的误差递推 $(D-\omega E)e^{(k+1)} = [(1-\omega)D + \omega E^T]e^{(k)}$。两边同减 $(D-\omega E)e^{(k)}$：</p>
              $$(D - \omega E)\Delta = (-\omega D + \omega E + \omega E^T)e^{(k)} = -\omega A e^{(k)} \implies A e^{(k)} = -\frac{1}{\omega}(D - \omega E)\Delta$$
              <p>代入第 1 步的能量差恒等式，并利用标量转置不变 $\Delta^T E \Delta = \Delta^T E^T \Delta \implies 2\Delta^T E \Delta = \Delta^T(E+E^T)\Delta$：</p>
              $$\|e^{(k)}\|_A^2 - \|e^{(k+1)}\|_A^2 = \frac{2}{\omega}\Delta^T D \Delta - 2\Delta^T E \Delta - \Delta^T(D - E - E^T)\Delta = \frac{2-\omega}{\omega}\,\Delta^T D \Delta$$
              <p>关键之处在于：原本制约收敛的 $-A$ 中的非对角项 $(E+E^T)$，被 SOR 左端引入新值所带来的 $-2\Delta^T E\Delta$ <strong>彻底相互抵消</strong>。</p>`
            },
            {
              label: '第 5 步 · 对比结论：为何 GS 仅需 A 对称正定即必收敛？',
              body: R`<p>观察第 4 步导出的核心等式 $\displaystyle \|e^{(k)}\|_A^2 - \|e^{(k+1)}\|_A^2 = \frac{2-\omega}{\omega}\,\Delta^T D \Delta$：</p>
              <ul>
                <li>因为 $A$ 对称正定本身已保证 $D$ 正定（$\Delta^T D \Delta \gt 0$），故只要 $0 \lt \omega \lt 2$，能量差恒严格大于 $0$，误差能量单调递减至零，<strong>SOR 必收敛</strong>（结合推论 3.3.1 的必要条件，即证<strong>推论 3.3.4</strong>）；</li>
                <li>特别取 $\omega = 1$（Gauss-Seidel），单步能量下降量即为 $\Delta^T D \Delta \gt 0$——<strong>完全无需额外检验 $2D-A$ 正定</strong>。直观来看，正是 GS “即时利用最新分量”的更新机制吸收消化了容易引发符号震荡的下三角交叉项。</li>
              </ul>`
            }
          ]
        },
        refSupplement: R`
          <p><strong>为什么不用求 $(D-E)^{-1}$ 就能算 $B_{GS}$ 的特征值？</strong></p>
          <p>因为 $\det(\lambda I - (D-E)^{-1}F) = \det((D-E)^{-1})\cdot \det(\lambda(D-E) - F) = 0 \iff \det(\lambda(D-E) - F) = 0$！同理 SOR 的特征方程直接写成 $\det\big(\lambda(D-\omega E) - [(1-\omega)D+\omega F]\big) = 0$，考场省 5 分钟且绝不出错！</p>`,
        examples: [
          {
            id: 'ex-ch3-ppt3mats',
            title: 'PPT P22–P23 三大经典矩阵收敛性讨论',
            source: 'PPT P22–P23',
            tier: 'core',
            question: R`讨论以下三个矩阵对应的方程组 $Ax=b$ 的 Jacobi、Gauss-Seidel 和 SOR 三种迭代法的收敛性：<br/>
            (1) $A_1=\begin{pmatrix}1&-1&2\\-1&3&0\\2&0&7\end{pmatrix}$；(2) $A_2=\begin{pmatrix}1&1/2&1/2\\1/2&1&1/2\\1/2&1/2&1\end{pmatrix}$；(3) $A_3=\begin{pmatrix}2&-1&1\\1&1&1\\1&1&-2\end{pmatrix}$。`,
            hint: R`矩阵 1、2 先检验对称正定与 $2D-A$；矩阵 3 既不对称也不对角占优，用 $\det(\lambda I - B_J)=0$ 与 $\det(\lambda(D-E)-F)=0$ 直接算谱半径！`,
            solution: R`
              <p><strong>(1) $A_1$</strong>：对称，顺序主子式 $\Delta_1=1>0,\;\Delta_2=3-1=2>0,\;\Delta_3=1(21)-(-1)(-7)+2(-6)=2>0$，故 $A_1$ 对称正定。<br/>
              $\implies$ 由推论 3.3.4：SOR 当 $0 \lt \omega \lt 2$ 收敛，GS 收敛。<br/>
              又 $2D-A_1=\begin{pmatrix}1&1&-2\\1&3&0\\-2&0&7\end{pmatrix}$，$\Delta_1=1,\;\Delta_2=2,\;\Delta_3=2>0$，对称正定 $\implies$ 由推论 3.3.3：<strong>Jacobi 也收敛</strong>。</p>
              <p><strong>(2) $A_2$</strong>：对称，$\Delta_1=1,\;\Delta_2=3/4,\;\Delta_3=1/2>0$，对称正定 $\implies$ SOR($0 \lt \omega \lt 2$) 与 GS 均收敛。<br/>
              但 $2D-A_2=\begin{pmatrix}1&-1/2&-1/2\\-1/2&1&-1/2\\-1/2&-1/2&1\end{pmatrix}$ 每行之和为 $0 \implies \det(2D-A_2)=0$ 非正定 $\implies$ 由推论 3.3.3：<strong>Jacobi 不收敛</strong>（实际 $\rho(B_J)=1$）。</p>
              <p><strong>(3) $A_3$</strong>：非对称非对角占优，直接算特征值：<br/>
              • Jacobi：$B_J=\begin{pmatrix}0&1/2&-1/2\\-1&0&-1\\1/2&1/2&0\end{pmatrix}$，特征方程 $\lambda(\lambda^2+5/4)=0 \implies \rho(B_J)=\frac{\sqrt{5}}{2}>1$，<strong>Jacobi 不收敛</strong>。<br/>
              • GS：解 $\det(\lambda(D-E)-F)=\det\begin{pmatrix}2\lambda&1&-1\\\lambda&\lambda&-1\\\lambda&\lambda&-2\lambda\end{pmatrix}=-\lambda(2\lambda+1)^2=0$（注意符号：$E$ 严下三角取负，故 $D-E$ 即 $A$ 的下三角含对角，$F$ 为严格上三角取负），得特征值 $0,-1/2,-1/2 \implies \rho(B_{GS})=1/2 \lt 1$，<strong>GS 收敛</strong>。</p>`
          },
          {
            id: 'ex-ch3-param',
            title: '总结 P11 经典含参收敛题（与卷三第三大题同源！）',
            source: '总结 P11',
            tier: 'core',
            question: R`对于方程组 $Ax=b$，$A=\begin{pmatrix}3&1&3\\1&2&1\\3&1&a\end{pmatrix}$，求使 Gauss-Seidel 收敛和 Jacobi 收敛的参数 $a$ 范围。`,
            hint: R`观察 $A$ 对称！先算 $A$ 和 $2D-A$ 的顺序主子式，也可直接求特征多项式！`,
            solution: R`
              <p><strong>对称正定判别</strong>：$A$ 对称，$\Delta_1=3>0,\;\Delta_2=5>0,\;\Delta_3=5a-15$。当 $a>3$ 时 $A$ 对称正定，故 GS 必收敛（若直接解 GS 特征方程还可验证 $a \lt -3$ 时亦满足 $\rho(B_{GS}) \lt 1$，即 $a>3$ 或 $a \lt -3$）。</p>
              <p><strong>Jacobi 判别</strong>：$2D-A=\begin{pmatrix}3&-1&-3\\-1&2&-1\\-3&-1&a\end{pmatrix}$，$\Delta_1=3>0,\;\Delta_2=5>0,\;\Delta_3=3(2a-1)+1(-a-3)-3(1+6)=5a-27>0 \iff \mathbf{a > 27/5}$！</p>`
          }
        ]
      },
      {
        id: 'ch3-s4',
        title: '3.4 共轭梯度法（CG 法）',
        tier: 'ppt',
        pptRange: 'PPT P24–P34 + 总结 P10',
        intuition: R`解对称正定方程组 $Ax=b$ 等价于找一个“大碗”（二次函数 $f(x)=\frac{1}{2}x^TAx-b^Tx$）的碗底！普通最速下降法会沿“之字形”来回折腾，而共轭梯度法让每一步搜索方向关于 $A$ 互相<strong>共轭</strong> $(d^{(i)},Ad^{(j)})=0$，每走一步就彻底消灭一个维度的误差，理论上<strong>最多 $n$ 步必达精确解</strong>！`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">🧭 直观切入：几何视角重构——解对称正定方程组等价于寻找“抛物面碗底”</div>
            <p>前述 Jacobi、GS 与 SOR 均属于矩阵分裂迭代法。当系数矩阵 $A$ 为<strong>对称正定矩阵</strong>时，可以切换至优化与几何视角，构造如下 $n$ 元二次泛函：</p>
            $$f(x) = \frac{1}{2}x^T A x - b^T x$$
            <p>在一维情形下，它是开口向上的抛物线 $\frac{1}{2}ax^2 - bx$；在二维情形下，它是开口向上的椭圆形抛物面（形似一只“大碗”）。其全局极小点（碗底）的充要条件是梯度为零，而该二次函数的梯度恰好为 $\nabla f(x) = Ax - b$，因此<strong>寻找二次泛函的极小值与求解方程组 $Ax = b$ 是同一件事</strong>。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 三行证明“极小化等价性”（定理 3.4.1，总结 P10 标红）</div>
            <p>设 $x^*$ 是方程 $Ax^* = b$ 的解，比较任意点 $x$ 与 $x^*$ 处的函数值大小。将 $b = Ax^*$ 代入 $f(x)$ 并配方：</p>
            $$f(x) - f(x^*) = \frac{1}{2}x^T A x - {x^*}^T A x + \frac{1}{2}{x^*}^T A x^* = \frac{1}{2}(x - x^*)^T A (x - x^*)$$
            <p>由于 $A$ 对称正定，右端恒 $\ge 0$，且当且仅当 $x = x^*$ 时取等号。由此直接证得<strong>定理 3.4.1</strong>：求解 $Ax=b$ $\iff$ 求二次泛函 $f(x)$ 的全局极小值。</p>
            <p>同时注意残向量 $r(x) = b - Ax = -\nabla f(x)$：<strong>残向量 $r^{(k)}$ 的方向恰好是当前点处最陡的下降方向（负梯度方向）。</strong></p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 为何“最速下降法”会呈现低效的锯齿状路径？</div>
            <p>既然 $r^{(k)}$ 是局部最陡下降方向，最自然的策略（<strong>最速下降法</strong>）即是从 $x^{(k)}$ 出发，沿方向 $d^{(k)} = r^{(k)}$ 搜索至该直线上的最低点。为求最优步长 $\alpha_k$，对一元函数 $\varphi(\alpha) = f(x^{(k)} + \alpha d^{(k)})$ 求导并令其为零：</p>
            $$\varphi'(\alpha) = \big(A(x^{(k)} + \alpha d^{(k)}) - b\big)^T d^{(k)} = -{r^{(k)}}^T d^{(k)} + \alpha {d^{(k)}}^T A d^{(k)} = 0 \implies \alpha_k = \frac{{r^{(k)}}^T d^{(k)}}{{d^{(k)}}^T A d^{(k)}}$$
            <p>该策略虽然每步局部最优，但在全局上却可能效率偏低：当二次曲面等高线较为“扁长”（即 $A$ 的条件数很大）时，负梯度方向垂直于等高线，并不直指碗底；结果下一步的新残差 $r^{(k+1)}$ 必然正交于旧方向 $r^{(k)}$，导致迭代轨迹在狭长山谷中呈现 <strong>90 度锯齿状折线</strong>，在相同方向上反复折返。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 核心突破：利用“$A$-共轭”消除方向返工</div>
            <p>出现反复折返的根源在于仅使用了欧氏空间中的普通正交（$(d^{(i)})^T d^{(j)} = 0$）；而在扁长椭球曲面度量下，真正互不干扰的独立主轴是<strong>关于矩阵 $A$ 共轭</strong>的方向（<strong>定义 3.4.1</strong>）：</p>
            $$(d^{(i)}, A d^{(j)}) = {d^{(i)}}^T A d^{(j)} = 0 \qquad (i \neq j)$$
            <p class="lecture-analogy">🥣 <strong>直观类比</strong>：可将 $A$-共轭理解为通过线性变换将扁长椭球面“还原为标准球面”后的正交坐标系。在标准正圆碗中，先沿正交的 $x$ 轴行至最低点，再沿 $y$ 轴行至最低点——<strong>2 维空间 2 步直达圆心，绝不产生方向返工。</strong></p>
            <p>数学上，非零 $A$-共轭向量组必线性无关（<strong>定理 3.4.2</strong>），$n$ 维空间至多存在 $n$ 个两两 $A$-共轭方向。每沿一个 $A$-共轭方向执行精确一维搜索，便将该方向上的误差分量彻底消除，且后续搜索不会破坏已消除的分量——因此理论上无舍入误差时，<strong>至多 $n$ 步必达精确解（定理 3.4.4）</strong>。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 4 步 · 低成本构造共轭方向：导出 CG 算法（式 3.4.6）</div>
            <p>算法高效的关键在于：按理说新方向 $d^{(k+1)}$ 需与此前所有历史方向 $d^{(0)}, d^{(1)}, \dots, d^{(k)}$ 均共轭，是否必须存储全部历史方向执行 Gram-Schmidt 正交化？</p>
            <p>事实上并无必要：每次从最新残向量 $r^{(k+1)}$ 出发，仅需将上一步方向 $d^{(k)}$ 按比例叠加微调：</p>
            $$d^{(k+1)} = r^{(k+1)} + \beta_k d^{(k)}$$
            <p>仅令其与<strong>紧邻的前一步方向 $d^{(k)}$</strong> 满足 $A$-共轭：$(d^{(k+1)}, A d^{(k)}) = 0$，直接解出组合系数：</p>
            $$\beta_k = -\frac{{r^{(k+1)}}^T A d^{(k)}}{{d^{(k)}}^T A d^{(k)}}$$
            <p>神奇的代数性质在于：得益于残向量与此前所有方向的正交性，只要强制 $d^{(k+1)}$ 与紧邻的 $d^{(k)}$ 共轭，它便会<strong>自动与更早的 $d^{(0)}, \dots, d^{(k-1)}$ 全部 $A$-共轭</strong>（<strong>定理 3.4.3</strong>）。由此内存仅需维护 3 个向量，单步计算量极小；而收敛速度由条件数 $K = \mathrm{cond}_2(A)$ 决定（<strong>定理 3.4.5</strong>）：曲面越接近球形（$K$ 越接近 $1$），$\frac{\sqrt{K}-1}{\sqrt{K}+1}$ 越小，寥寥数步即可逼近极小点。</p>
          </div>

          <details class="pause-think">
            <summary>💡 思考验证：既然 CG 理论上至多 $n$ 步必得精确解，为何仍归入第 3 章“迭代法”而非第 2 章“直接法”？</summary>
            <div class="pause-think-body">
              <p>基于两方面工程原因：① 计算机存在<strong>舍入误差</strong>，迭代数步后 $\{d^{(k)}\}$ 的严格 $A$-共轭性会逐渐退化，实际通常不会恰好在第 $n$ 步精确终止；② 更关键的是，面对 $n=10^6$ 的大型稀疏矩阵，工程上不可能等待算满 $10^6$ 步。CG 的核心价值在于作为<strong>迭代法</strong>，通常只需几十至几百步（结合预处理降低条件数 $K$），即可达到远优于工程需求的精度。</p>
            </div>
          </details>

          <div class="callout theorem">
            <div class="callout-title">定理 3.4.1–3.4.5 与共轭梯度算法（PPT P26–P34）</div>
            <ul>
              <li><strong>定理 3.4.1（极小化等价性，总结 P10 标红）</strong>：设 $A$ 为 $n$ 阶对称正定矩阵，则
                $$Ax^* = b \iff f(x^*) = \min_{x\in\mathbb{R}^n}\left(\frac{1}{2}x^TAx - b^Tx\right)$$
                且梯度 $\nabla f(x) = Ax - b = -r(x)$。共轭梯度法是一个<strong>下降算法</strong>。</li>
              <li><strong>定义 3.4.1 &amp; 定理 3.4.2（$A$-共轭）</strong>：$(d^{(i)},Ad^{(j)})=0\;(i\neq j)$ 称共轭向量组，必线性无关（最多 $n$ 个）。</li>
              <li><strong>共轭梯度法计算流程（式 3.4.6）</strong>：
                $$\begin{cases}
                d^{(0)} = r^{(0)} = b - Ax^{(0)} \\
                \alpha_k = \dfrac{{r^{(k)}}^T d^{(k)}}{{d^{(k)}}^T A d^{(k)}},\qquad x^{(k+1)} = x^{(k)} + \alpha_k d^{(k)},\qquad r^{(k+1)} = b - Ax^{(k+1)} \\
                \beta_k = -\dfrac{{r^{(k+1)}}^T A d^{(k)}}{{d^{(k)}}^T A d^{(k)}},\qquad d^{(k+1)} = r^{(k+1)} + \beta_k d^{(k)}
                \end{cases}$$</li>
              <li><strong>定理 3.4.3（正交性与共轭性）</strong>：残向量组 $\{r^{(k)}\}$ 两两正交，方向组 $\{d^{(k)}\}$ 两两 $A$-共轭，且 $(r^{(k)},d^{(k)})=(r^{(k)},r^{(k)})$。</li>
              <li><strong>定理 3.4.4（有限步终止）</strong>：无舍入误差时<strong>最多迭代 $n$ 次</strong>必得精确解。</li>
              <li><strong>定理 3.4.5（收敛速度与条件数）</strong>：$\|x^{(k)}-x^*\|_A \le 2\left(\dfrac{\sqrt{K}-1}{\sqrt{K}+1}\right)^k\|x^{(0)}-x^*\|_A$，其中 $K=\mathrm{cond}_2(A)$。<strong>条件数越大，收敛越慢</strong>。</li>
            </ul>
          </div>`
      }
    ],
    quiz: [
      {
        id: 'q-ch3-1',
        type: 'fill',
        label: '自测 1（基本概念必背）',
        tags: ['收敛充要条件', 'SOR'],
        question: R`求解线性方程组迭代格式 $x^{(k+1)}=Bx^{(k)}+g$ 对任意初值收敛的充要条件是 ______；SOR 迭代法收敛的必要条件是 ______。`,
        answerDisplay: R`$\rho(B) \lt 1$（或 $B^k\to 0$），$0 \lt \omega \lt 2$`,
        accept: ['rho(B)<1,0<w<2', 'ρ(B)<1,0<ω<2'],
        solution: R`直接对应定理 3.3.2（$\rho(B) \lt 1$ 或 $B^k\to 0$）与推论 3.3.1（$0 \lt \omega \lt 2$）。`
      },
      {
        id: 'q-ch3-2',
        type: 'fill',
        label: '自测 2（对角占优快速判断）',
        tags: ['严格对角占优'],
        question: R`方程组 $\begin{cases}5x_1-2x_2+x_3=10\\-2x_1+4x_2+2x_3=25\\2x_1+4x_2+6x_3=-5\end{cases}$ 的系数矩阵是否严格对角占优？（填“是”或“否”）`,
        answerDisplay: '否（第 2 行 $|4|=|-2|+|2|$，第 3 行 $|6|=|2|+|4|$，不满足严格大于！）',
        accept: ['否'],
        solution: R`第 1 行 $5 > 2+1$ 成立；但第 2 行 $4 = 2+2$、第 3 行 $6 = 2+4$ 均只是“弱对角占优”，不是“严格对角占优”！因此<strong>不能直接套用推论 3.3.2</strong>，而应计算 $B_J, B_{GS}$ 的谱半径（或矩阵范数）判别收敛性。`
      }
    ]
  };
})();

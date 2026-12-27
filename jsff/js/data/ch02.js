/* ============================================================
   第 2 章：解线性方程组的直接法（全 66 页 PPT + 参考书补充全覆盖）
   循序渐进精讲版
   ============================================================ */
(function () {
  const R = String.raw;

  window.JSFF_COURSE.chapters[2] = {
    id: 2,
    title: '解线性方程组的直接法',
    subtitle: '基本工具 · 必考 7 分大题 + 3~4 空填空',
    pptPages: 66,
    examWeight: '填空 2~4 空(6~12分) + 必考 7 分 LU 大题',
    studyHours: '6 小时（Day 2–Day 4）',
    handCalcWarning: '🔥 高能预警：3套真题全部考了 A=LU 分解求解（含两道 5×5！），必须纯手算零失误',
    summary: '掌握 Gauss 消去法与列主元稳定性、Doolittle LU 分解、对称阵 LDU / LDLᵀ（改进平方根法）与 Cholesky 分解、三对角追赶法，以及向量/矩阵范数、谱半径、条件数与病态方程组扰动分析。',
    prereq: R`
      <ul>
        <li><strong>线性代数回顾</strong>：初等行变换（左乘初等下三角阵）、矩阵顺序主子式 $D_k = \det(A_{1:k,1:k})$。</li>
        <li><strong>对称正定矩阵判别（Sylvester 准则）</strong>：对称矩阵 $A=A^T$ 正定 $\iff$ 各阶顺序主子式全部大于 0（$D_1>0, D_2>0, \dots, D_n>0$）。</li>
        <li><strong>二阶矩阵快速求逆</strong>：$\begin{pmatrix}a & b\\c & d\end{pmatrix}^{-1} = \dfrac{1}{ad-bc}\begin{pmatrix}d & -b\\-c & a\end{pmatrix}$（考场算 2×2 条件数必用！）。</li>
      </ul>`,
    roadmap: [
      {
        step: '01 · 破局',
        title: '顺序 Gauss 消去法（告别阶乘灾难）',
        desc: R`Cramer 法则需要 $(n^2-1)n!$ 次运算根本算不动；Gauss 消去“消元变上三角 + 反向回代”把复杂度降到 $\frac{1}{3}n^3$。`,
        pain: '痛点：碰到极小主元时乘数爆表，大数吃小数让答案误差 100%！'
      },
      {
        step: '02 · 稳舵',
        title: '列主元消去与无需选主元的特权阵',
        desc: R`每步选当前列绝对值最大元换行，把消元乘子死死按在 $|l_{ik}|\le 1$；对称正定与严格对角占优阵天生稳定。`,
        pain: '痛点：如果同一个 $A$ 要配 100 个不同右端项 $b$，难道每次重做消元？'
      },
      {
        step: '03 · 打包复用',
        title: 'Doolittle LU 分解（★必考7分大题）',
        desc: '把所有消元乘子打包进单位下三角 $L$、结果放进上三角 $U$，一次分解 $A=LU$，换任何 $b$ 只需 $O(n^2)$ 前代+回代！',
        pain: '痛点：如果 $A$ 是对称阵、对称正定阵或三对角稀疏阵，还能更省吗？'
      },
      {
        step: '04 · 专病专治',
        title: 'LDU → LDLᵀ → Cholesky 与三对角追赶法',
        desc: '对称阵 $LDL^T$（无开方省一半算量），正定阵 $GG^T$（平方根法），三对角阵追赶法直接把 $O(n^3)$ 砍到 $O(n)$！',
        pain: '痛点：算法稳定了、残差也很小了，怎么算出的解还是差了一大截？'
      },
      {
        step: '05 · 误差体检',
        title: '向量/矩阵范数、条件数与病态扰动分析',
        desc: R`用范数量大小，用 $\mathrm{cond}(A)=\|A\|\|A^{-1}\|$ 测矩阵病态程度，彻底识破“小残差≠真准确”陷阱！`,
        pain: '通关：掌握直接法全套兵器，下一章进军超大规模稀疏阵的迭代法！'
      }
    ],
    sections: [
      {
        id: 'ch2-s1',
        title: '2.1 Gauss 消去法、复杂度分析与列主元消去',
        tier: 'core',
        pptRange: 'PPT P2–P25 + 总结 P7',
        intuition: R`为什么不用线性代数里的 Cramer 法则？因为 Cramer 法则算 $n$ 阶方程组需要 $(n^2-1)n!$ 次乘法——当 $n=20$ 时宇宙毁灭都算不完！而 Gauss 消去法通过“<strong>逐次降维（消元）+ 反向回代</strong>”，把运算量降到了多项式级 $\frac{1}{3}n^3$。但如果遇到<strong>极小主元</strong>，乘数 $l_{ik}=a_{ik}/a_{kk}$ 会非常大，把舍入误差放大 $l_{ik}$ 倍，所以必须用<strong>列主元</strong>选绝对值最大的元素换行，把 $|l_{ik}|$ 死死压在 $\le 1$！`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 问题引入：线性代数已有 Cramer 法则，为何工程计算几乎从不采用？</div>
            <p>线性代数中给出了求解线性方程组的显式解析公式——<strong>Cramer 法则</strong>：$x_j = \dfrac{\det(A_j)}{\det(A)}$。既然已有如此简洁的闭式表达，为何仍需专门研究求解线性方程组的数值直接法？</p>
            <p>直接核算其计算量：按定义展开一个 $n$ 阶行列式需 $(n-1)n!$ 次乘法，求解 $n$ 元方程组需计算 $(n+1)$ 个行列式，总乘法次数高达 $(n+1)(n-1)n! = (n^2-1)n!$。哪怕仅面对规模很小的 <strong>$20\times 20$</strong> 方程组，$(20^2-1)\times 20! \approx 9.7\times 10^{20}$ 次乘法——以每秒 $10^{10}$ 次运算的计算机连续执行，仍需 <strong>3000 余年</strong>；而实际工程动辄涉及百万阶方程组。因此必须回归“加减消元”的基本思路，构造适合计算机高效执行的<strong>Gauss 消去法</strong>。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 顺序 Gauss 消去法：化为上三角方程组并反向回代</div>
            <p>Gauss 消去法的核心思想非常直观：<strong>先向下消元，再向上回代</strong>。</p>
            <ul>
              <li><strong>第 $k$ 步消元（$k=1,2,\dots,n-1$）</strong>：选定第 $k$ 行的主对角元 $a_{kk}^{(k-1)}$（称为<strong>主元</strong>）。为将第 $k$ 列主元<strong>正下方</strong>的所有元素 $a_{ik}^{(k-1)}\;(i>k)$ 依次消为零，先计算各下方行对应的<strong>消元乘数</strong>：
                $$l_{ik} = \frac{a_{ik}^{(k-1)}}{a_{kk}^{(k-1)}} \qquad (i = k+1,\dots,n)$$
                再执行行变换“第 $i$ 行减去 $l_{ik}$ 倍的第 $k$ 行”，矩阵元素与右端项同步更新：
                $$a_{ij}^{(k)} = a_{ij}^{(k-1)} - l_{ik}a_{kj}^{(k-1)},\qquad \beta_i^{(k)} = \beta_i^{(k-1)} - l_{ik}\beta_k^{(k-1)} \qquad (i,j>k)$$</li>
              <li><strong>反向回代</strong>：经过 $n-1$ 步消元后，原方程组等价转化为简洁的<strong>上三角方程组</strong>：末行仅含未知数 $x_n$，直接相除可得；随后逐行向上代入，依次求出 $x_{n-1},\dots,x_1$：
                $$x_n = \frac{\beta_n^{(n-1)}}{a_{nn}^{(n-1)}},\qquad x_k = \frac{1}{a_{kk}^{(k-1)}}\left(\beta_k^{(k-1)} - \sum_{j=k+1}^n a_{kj}^{(k-1)}x_j\right)\quad (k=n-1,\dots,1)$$</li>
            </ul>
            <p><strong>复杂度分析（从阶乘级降至 $O(n^3)$）</strong>：第 $k$ 步剩余 $(n-k)$ 行，每行约执行 $(n-k)$ 次乘除，对 $k=1,\dots,n-1$ 求平方和得 $\sum_{m=1}^{n-1} m^2 \approx \frac{n^3}{3}$。精确统计（只计乘除）：消去阶段需 $N_1 = \frac{n^3}{3}+\frac{n^2}{2}-\frac{5n}{6}$，回代阶段需 $N_2 = \frac{n(n+1)}{2}$，总计 $\mathbf{N = \frac{n^3}{3}+n^2-\frac{n}{3} = O(n^3)}$。同样面对 $20\times 20$ 方程组，仅需约 <strong>3000 次乘除</strong>，计算机在微秒级内即可完成求解；且新元素可原地覆盖原矩阵，空间复杂度仅为 $O(n^2)$。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 顺利执行的条件：何时不会遭遇零主元？</div>
            <p>观察乘数公式 $l_{ik} = a_{ik}^{(k-1)} / a_{kk}^{(k-1)}$ 可知，每一步都必须以主元 $a_{kk}^{(k-1)}$ 为除数。一旦某步主元等于 $0$，顺序消去将无法继续。那么，系数矩阵 $A$ 满足什么条件时，能够保证顺序消去全程不出现零主元？</p>
            <p>由线性代数可知，第 $k$ 步消元后左上角 $k\times k$ 上三角子块的行列式等于原矩阵的 $k$ 阶<strong>顺序主子式</strong> $D_k = a_{11}^{(0)}a_{22}^{(1)}\cdots a_{kk}^{(k-1)}$。因此每步主元 $a_{kk}^{(k-1)} = D_k / D_{k-1} \neq 0$ 的<strong>充要条件</strong>为：<strong>$A$ 的各阶顺序主子式全部非零</strong>（定理 2.1.1）。考试中最常直接给出的两个<strong>充分条件</strong>（自动保证 $D_k\neq 0$）为：</p>
            <ol style="margin:6px 0 6px;padding-left:20px;">
              <li>$A$ 是<strong>对称正定矩阵</strong>（Sylvester 准则：$D_k > 0$）；</li>
              <li>$A$ 是<strong>严格对角占优矩阵</strong>（定义 2.1.1：每一行主对角线元素的绝对值，严格大于该行其余元素绝对值之和，即 $|a_{ii}| > \sum_{j\neq i}|a_{ij}|$）。</li>
            </ol>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 规避“小主元”误差放大：列主元 Gauss 消去法</div>
            <p>直观上容易认为“只要主元不等于 $0$ 就万无一失”，但<strong>在计算机有限精度下，“主元极小”比“主元为零”更具隐蔽危害</strong>：零主元至少会立刻报错中止，而极小主元却会在毫无报错的情况下输出<strong>严重失真的错误解</strong>。</p>
            <p>考察 PPT P19 的经典反例（5 位十进制浮点机）：求解 $\begin{cases}10^{-5}x_1 + 2x_2 = 1\\ 2x_1 + 3x_2 = 2\end{cases}$（真解 $x_1\approx 0.25000,\; x_2\approx 0.50000$）。</p>
            <p>若直接以 $10^{-5}$ 作主元，乘数 $l_{21} = 2/10^{-5} = 2\times 10^5$ 急剧放大。第 2 行减去 $l_{21}$ 倍第 1 行，立刻触发第 1 章所述的<strong>“大数吃小数”</strong>：$3 - 4\times 10^5 \approx -4.0000\times 10^5$，$2 - 2\times 10^5 \approx -2.0000\times 10^5$——原始数据中的 $3$ 与 $2$ 被完全吞没。继续回代得 $x_2=0.50000$，代入第 1 式 $10^{-5}x_1 = 1 - 2\times 0.5 = 0 \implies \tilde{x}_1 = \mathbf{0}$，<strong>相对误差高达 100%</strong>（PPT P21 结论：消去过程中舍入误差会被放大 $l_{ik}$ 倍）。</p>
            <p><strong>应对策略简洁而有效——列主元 Gauss 消去法</strong>：<br/>
            第 $k$ 步消元前，先比较第 $k$ 列主对角线及其下方的所有元素 $|a_{kk}^{(k-1)}|, |a_{k+1,k}^{(k-1)}|, \dots, |a_{nk}^{(k-1)}|$，选出<strong>绝对值最大的元素所在行</strong>，将其与第 $k$ 行互换后再消元。这一改进带来两大核心优势：</p>
            <ul>
              <li>分母恒大于等于分子，所有消元乘子被严格限制在 <strong>$|l_{ik}| \le 1$</strong>，有效遏制误差放大，<strong>算法数值稳定</strong>；</li>
              <li>只要方程组存在唯一解（$\det(A)\neq 0$），当前列主对角线及以下元素必不全为零，从而<strong>总能顺利执行完毕</strong>（不再依赖顺序主子式非零）。</li>
            </ul>
          </div>

          <details class="pause-think">
            <summary>💡 思考验证：除列主元消去外，是否存在“不选主元也天然稳定”的系数矩阵？</summary>
            <div class="pause-think-body">
              <strong>存在，正是前述两类特殊矩阵（PPT P25 必背特例结论）：</strong><br/>
              当 $A$ 为<strong>对称正定矩阵</strong>或<strong>严格对角占优矩阵</strong>时，<strong>不选主元的顺序 Gauss 消去法同样是数值稳定的</strong>。这一性质极为关键——后续 2.2 节的 $LDL^T$、Cholesky 分解与三对角追赶法均不宜进行行交换，正是依托该定理保证它们在不换行的前提下依然兼具高效率与数值稳定性。
            </div>
          </details>

          <div class="callout theorem">
            <div class="callout-title">2.1.1–2.1.2 Gauss 消去法核心公式与复杂度速记（PPT P5–P15）</div>
            <ul>
              <li><strong>Cramer 法则运算量</strong>：$N = (n+1)(n-1)n! = (n^2-1)n!$（高阶完全不可行）。</li>
              <li><strong>顺序 Gauss 消去第 $k$ 步</strong>（$k=1,2,\dots,n-1$）：
                $$l_{ik}=\frac{a_{ik}^{(k-1)}}{a_{kk}^{(k-1)}},\qquad a_{ij}^{(k)}=a_{ij}^{(k-1)}-l_{ik}a_{kj}^{(k-1)},\qquad \beta_i^{(k)}=\beta_i^{(k-1)}-l_{ik}\beta_k^{(k-1)}\quad (i,j>k)$$
                回代：$x_n=\dfrac{\beta_n^{(n-1)}}{a_{nn}^{(n-1)}},\quad x_k=\dfrac{1}{a_{kk}^{(k-1)}}\left(\beta_k^{(k-1)}-\sum_{j=k+1}^n a_{kj}^{(k-1)}x_j\right)$。</li>
              <li><strong>时间复杂度（只计乘除）</strong>：消去 $N_1=\frac{n^3}{3}+\frac{n^2}{2}-\frac{5n}{6}$，回代 $N_2=\frac{n(n+1)}{2}$，总计 $\mathbf{N=\frac{n^3}{3}+n^2-\frac{n}{3} = O(n^3)}$。</li>
              <li><strong>空间复杂度</strong>：原地覆写无需额外存贮，总计 $\mathbf{O(n^2)}$。</li>
            </ul>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 高斯消去法顺利进行的条件 &amp; 列主元稳定性收束（PPT P16–P25 + 总结 P7）</div>
            <p><strong>顺利执行的条件</strong>：每步主元 $a_{kk}^{(k-1)} \neq 0$。满足以下三个条件之一即可顺利执行：</p>
            <ol style="margin:4px 0 6px;padding-left:20px;">
              <li><strong>定理 2.1.1（充要条件）</strong>：系数矩阵 $A$ 的<strong>各阶顺序主子式均不等于零</strong>（$D_k \neq 0,\; k=1,\dots,n$）；</li>
              <li><strong>充分条件 2</strong>：$A$ 是<strong>对称正定矩阵</strong>；</li>
              <li><strong>充分条件 3</strong>：$A$ 是<strong>严格对角占优矩阵</strong>（定义 2.1.1：$|a_{ii}| > \sum_{j\neq i}|a_{ij}|,\; i=1,\dots,n$）。</li>
            </ol>
            <p><strong>小主元灾难（PPT P21）</strong>：主元极小时误差被放大 $l_{ik}$ 倍；<strong>列主元消去</strong>选当前列主对角线及以下绝对值最大元换行，保证 $|l_{ik}|\le 1$，<strong>数值稳定</strong>且只要 $\det(A)\neq 0$ 总可执行。<br/>
            <strong>特例结论（PPT P25）</strong>：当 $A$ <strong>对称正定</strong>或<strong>严格对角占优</strong>时，<strong>不选主元顺序 Gauss 消去法也是稳定的</strong>！</p>
          </div>`,
        examples: [
          {
            id: 'ex-ch2-smallpivot',
            title: 'PPT 经典反例：小主元导致顺序 Gauss 消去彻底崩溃',
            source: 'PPT P19',
            tier: 'ppt',
            question: R`在 5 位十进制浮点数系 $F(10,5,-10,10)$ 下求解 $\begin{pmatrix}10^{-5} & 2\\2 & 3\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix}=\begin{pmatrix}1\\2\end{pmatrix}$（真实解 $x^*\approx(0.25000, 0.50000)^T$），对比顺序消去与列主元消去。`,
            hint: R`观察乘数 $l_{21} = 2 / 10^{-5} = 2\times 10^5$ 带来的“大数吃小数”。`,
            solution: R`
              <p><strong>顺序消去（不换行）</strong>：$l_{21}=2 / 10^{-5} = 2\times 10^5$。第 2 行减去 $l_{21}\times$ 第 1 行：<br/>
              • $a_{22}^{(1)}=3-4\times 10^5 = -3.99997\times 10^5 \xrightarrow{5\text{位舍入}} -4.0000\times 10^5$（$3$ 被吃掉！）；<br/>
              • $b_2^{(1)}=2-2\times 10^5 = -1.99998\times 10^5 \xrightarrow{5\text{位舍入}} -2.0000\times 10^5$（$2$ 被吃掉！）。<br/>
              回代得 $x_2 = (-2.0000\times 10^5)/(-4.0000\times 10^5) = 0.50000$，代入第 1 式 $10^{-5}x_1 = 1 - 2\times 0.50000 = 0 \implies \tilde{x}_1 = \mathbf{0}$，相对误差高达 <strong>100%</strong>！</p>
              <p><strong>列主元消去（先换两行）</strong>：交换第 1、2 行得 $\begin{pmatrix}2 & 3\\10^{-5} & 2\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix}$。此时主元为 $2$，乘数 $l_{21}=0.5\times 10^{-5} \ll 1$！消元得：<br/>
              • $a_{22}^{(1)}=2-1.5\times 10^{-5}\approx 2.0000$，$b_2^{(1)}=1-1\times 10^{-5}\approx 1.0000$。<br/>
              回代得 $x_2=1.0000/2.0000=0.50000$，代入第 1 式 $x_1=(2-3\times 0.50000)/2=\mathbf{0.25000}$，<strong>5 位有效数字全对！</strong></p>`
          }
        ]
      },
      {
        id: 'ch2-s2',
        title: '2.2 矩阵三角分解：LU(Doolittle)、LDU、LDLᵀ、Cholesky 与追赶法（★ 必考 7 分大题！）',
        tier: 'core',
        pptRange: 'PPT P26–P49 + 总结 P7–P8',
        intuition: R`顺序 Gauss 消去法每一步其实就是在左乘一个初等下三角阵 $L_k$，最终把 $A$ 变成了上三角阵 $U$：$L_{n-1}\cdots L_1 A = U$。把这些 $L_k$ 的逆移到右边一合并，奇迹出现了：<strong>$L=L_1^{-1}\cdots L_{n-1}^{-1}$ 的严格下三角元素竟然直接就是每步的消元乘数 $l_{ik}$，连乘都不用乘！</strong>这就是 $A=LU$ 分解的本质。`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📖 核心动机：面对同一矩阵 $A$ 与 100 个不同右端项 $b^{(k)}$，如何仅执行一次消元？</div>
            <p>考虑典型的结构力学场景：桥梁结构已固定（系数矩阵 $A$ 保持不变），现需依次分析 100 种不同风力载荷 $b^{(1)}, b^{(2)}, \dots, b^{(100)}$ 对应的结构形变 $x^{(k)}$。若直接沿用 2.1 节的 Gauss 消去法，每更换一个右端项 $b$ 都需对 $A$ 重新执行一次 $O(n^3)$ 消元，造成巨大的算力浪费。</p>
            <p>能否将对矩阵 $A$ 所做的消元变换<strong>一次性分解并保存</strong>，此后每输入新的右端项 $b$，只需调用存档结果做 $O(n^2)$ 次运算即可求得新解？这一需求直接引出了<strong>$A=LU$ 三角分解法（近 3 套真题 100% 必考 7 分大题）</strong>。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 以 3×3 具体矩阵的 Gauss 消元为例，直观观察 L 与 U 的生成</div>
            <p>先暂不记忆抽象公式，直接对以下简洁的 $3\times 3$ 矩阵执行一遍顺序 Gauss 消元：</p>
            $$A = \begin{pmatrix} 2 & 1 & -1 \\ 4 & 5 & 0 \\ 6 & 0 & -1 \end{pmatrix}$$
            <ul>
              <li><strong>第 1 步（以第 1 行主元 $2$ 消去第 1 列下方元素）</strong>：<br/>
                • 乘子 $\mathbf{l_{21} = 4/2 = 2}$：第 2 行 $\leftarrow$ 第 2 行 $- 2\times$ 第 1 行 $= (0,\; 3,\; 2)$；<br/>
                • 乘子 $\mathbf{l_{31} = 6/2 = 3}$：第 3 行 $\leftarrow$ 第 3 行 $- 3\times$ 第 1 行 $= (0,\; -3,\; 2)$。<br/>
                矩阵变为 $\begin{pmatrix} 2 & 1 & -1 \\ 0 & 3 & 2 \\ 0 & -3 & 2 \end{pmatrix}$。</li>
              <li><strong>第 2 步（以第 2 行主元 $3$ 消去第 2 列下方元素）</strong>：<br/>
                • 乘子 $\mathbf{l_{32} = (-3)/3 = -1}$：第 3 行 $\leftarrow$ 第 3 行 $- (-1)\times$ 第 2 行 $= (0,\; 0,\; 4)$。<br/>
                消元完成，得到上三角阵 $U = \begin{pmatrix} 2 & 1 & -1 \\ 0 & 3 & 2 \\ 0 & 0 & 4 \end{pmatrix}$。</li>
            </ul>
            <p>现在将上述过程中产生的三个消元乘子 $l_{21}=2,\; l_{31}=3,\; l_{32}=-1$ 依次填入主对角线全为 $1$ 的<strong>单位下三角阵 $L$</strong> 中，直接验证乘积 $L\cdot U$：</p>
            $$L\cdot U = \begin{pmatrix} 1 & 0 & 0 \\ \mathbf{2} & 1 & 0 \\ \mathbf{3} & \mathbf{-1} & 1 \end{pmatrix}\begin{pmatrix} 2 & 1 & -1 \\ 0 & 3 & 2 \\ 0 & 0 & 4 \end{pmatrix} = \begin{pmatrix} 2 & 1 & -1 \\ 4 & 2+3 & -2+2 \\ 6 & 3-3 & -3-2+4 \end{pmatrix} = \begin{pmatrix} 2 & 1 & -1 \\ 4 & 5 & 0 \\ 6 & 0 & -1 \end{pmatrix} = A$$
            <p><strong>乘积与原矩阵 $A$ 完全一致。</strong>由此清晰揭示了 $A=LU$ 的本质：<strong>$U$ 是 Gauss 消元最终得到的上三角矩阵，$L$ 则是按位置记录每步消元乘子 $l_{ik}$ 的单位下三角矩阵。</strong></p>
            <p>得到 $A=LU$ 后，求解 $Ax=b$ 转化为 $LUx=b$，拆分为两个仅需 $O(n^2)$ 运算量的三角方程组：</p>
            <p style="margin:6px 0 6px 14px;">① <strong>前代</strong>解 $Ly=b$（自上而下依次算出 $y_1,y_2,\dots,y_n$，本质上是对 $b$ 重演前述消元步骤）；<br/>
            ② <strong>回代</strong>解 $Ux=y$（自下而上依次反推出 $x_n,\dots,x_1$）。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 考场 7 分大题提速技巧：Doolittle 直接紧凑公式（免写中间矩阵）</div>
            <p>面对 $5\times 5$ 的 LU 分解手算大题，逐步书写中间消元矩阵既耗时又易抄错。Doolittle 算法将 $LU=A$ 按矩阵乘法直接展开，对比各位置元素 $a_{ij} = \sum_{k=1}^{\min(i,j)} l_{ik}u_{kj}$，即可<strong>逐格直接算出 $U$ 与 $L$ 的所有元素</strong>。</p>
            <p><strong>核心手算推进节奏：先算 $U$ 的第 $i$ 行（从对角线向右），再算 $L$ 的第 $i$ 列（从对角线向下）。</strong></p>
            <ul>
              <li>第 1 轮：$U$ 第 1 行直接照抄 $A$ 第 1 行（$u_{1j}=a_{1j}$）；$L$ 第 1 列直接以 $A$ 第 1 列除以 $u_{11}$（$l_{i1}=a_{i1}/u_{11}$）；</li>
              <li>第 $i$ 轮：计算 $u_{ij}$ 时，用 $a_{ij}$ 减去“$L$ 第 $i$ 行前 $i-1$ 项”与“$U$ 第 $j$ 列前 $i-1$ 项”的点积；计算 $l_{ki}$ 时，用 $a_{ki}$ 减去对应点积后再<strong>除以刚算出的主对角元 $u_{ii}$</strong>。</li>
            </ul>
            <p>（结合下方的<strong>交互式逐格步进分解器</strong>，对照真题 5×5 矩阵演练两遍，即可确保该 7 分大题准确无误。）</p>
          </div>

          <details class="pause-think">
            <summary>💡 思考验证：完成 5×5 矩阵的 A=LU 手算分解后，如何用 15 秒快速校验是否算错？</summary>
            <div class="pause-think-body">
              <strong>两项闭卷快速验算方法</strong>：<br/>
              ① <strong>抽检右下角元素 $a_{nn}$</strong>：计算 $L$ 最后一行与 $U$ 最后一列的点积 $\sum_{k=1}^n l_{nk}u_{kn}$，该元素牵动了前面几乎全部递推计算，只要精确还原 $a_{nn}$，整体分解大概率无误；<br/>
              ② <strong>代回原方程检验</strong>：求出 $x$ 后，将其代入原方程组 $Ax=b$ 的末行与首行做简单核验，可在 10 秒内确认零失误。
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 对称阵与对称正定阵的分解演进：LU → LDU → LDLᵀ → GGᵀ</div>
            <p>当矩阵 $A$ 具备<strong>对称性（$A=A^T$）</strong>时，普通 Doolittle 分解未能利用对称结构，存在计算冗余。只需将 $U$ 每行的主对角元 $u_{ii}$ 单独提取出来，对称性便会充分显现。</p>
            <p>以 $2\times 2$ 对称正定阵 $A = \begin{pmatrix}4 & 2\\2 & 10\end{pmatrix}$ 为例，依次观察三种分解形式的演进：</p>
            <ol style="margin:6px 0 6px;padding-left:20px;">
              <li><strong>演进 1（$LU \to LDU$）</strong>：先做普通 Doolittle 分解得 $L = \begin{pmatrix}1 & 0\\1/2 & 1\end{pmatrix},\; U = \begin{pmatrix}4 & 2\\0 & 9\end{pmatrix}$。提取 $U$ 的主对角元构成对角阵 $D = \mathrm{diag}(4, 9)$，剩余单位上三角阵 $D^{-1}U = \begin{pmatrix}1 & 1/2\\0 & 1\end{pmatrix}$——<strong>观察可知，它恰好等于 $L^T$</strong>。</li>
              <li><strong>演进 2（对称阵的 $LDL^T$ —— 改进平方根法，填空高频）</strong>：由此得 $A = LDL^T$。因无须单独计算 $U$ 的上三角元素，乘除运算量直接减半（降至 $\frac{1}{6}n^3+\frac{3}{2}n^2-\frac{2}{3}n$），且<strong>全程无须开方</strong>。求解方程组分为三步：$Ly=b \to Dz=y \to L^Tx=z$。</li>
              <li><strong>演进 3（对称正定阵的 $GG^T$ —— Cholesky 平方根法）</strong>：若 $A$ 进一步满足<strong>正定</strong>，则 $D$ 的全部对角元严格大于 $0$（此处 $d_1=4>0,\; d_2=9>0$）。于是可将 $D$ 均分为 $D = D^{1/2}\cdot D^{1/2} = \mathrm{diag}(2,3)\cdot\mathrm{diag}(2,3)$，分别并入 $L$ 与 $L^T$，令 $G = LD^{1/2} = \begin{pmatrix}2 & 0\\1 & 3\end{pmatrix}$，立得 $A = GG^T$（验算：$\begin{pmatrix}2&0\\1&3\end{pmatrix}\begin{pmatrix}2&1\\0&3\end{pmatrix}=\begin{pmatrix}4&2\\2&10\end{pmatrix}$）。</li>
            </ol>
            <p><strong>💡 实用计算捷径</strong>：填空题要求计算对称阵的 $LDL^T$ 分解时，若担心记错专用递推式，<strong>可直接按熟悉的 Doolittle 算法求出 $L$ 与 $U$ 的主对角元</strong>——$L$ 保持不变，$D$ 即为 $U$ 的主对角阵 $\mathrm{diag}(u_{11},\dots,u_{nn})$。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 4 步 · 大量零元素的带状稀疏阵：三对角追赶法将 $O(n^3)$ 降至 $O(n)$</div>
            <p>后续第 4 章三次样条插值与第 9 章微分方程边值问题中，生成的线性方程组多为<strong>三对角矩阵</strong>——仅主对角线（$b_i$）与紧邻的上下两条次对角线（$a_i, c_i$）含非零元素，其余全为 $0$。</p>
            <p>此时，<strong>带状矩阵保带宽定理</strong>（PPT P42）发挥关键作用：若 $A$ 为三对角阵（上下带宽 $p=q=1$），执行 $A=LU$ 分解时<strong>所有零区域均不会被非零元填充</strong>。$L$ 仅含主对角 $1$ 与一条次下对角线 $l_2,\dots,l_n$，$U$ 仅含主对角 $u_1,\dots,u_n$ 与原封不动的次上对角线 $c_1,\dots,c_{n-1}$。</p>
            <p>于是整个求解过程退化为三个轻量的单层循环（总运算量仅 <strong>$O(n)$</strong>，百万阶方程组亦可极速求解）：</p>
            <ul>
              <li><strong>① 分解</strong>：$u_1=b_1$；从 $i=2$ 到 $n$ 依次计算 $l_i = a_i/u_{i-1},\; u_i = b_i - l_i c_{i-1}$；</li>
              <li><strong>② “追”（前代 $Ly=d$）</strong>：从 $y_1=d_1$ 顺次向下递推，$y_i = d_i - l_i y_{i-1}$；</li>
              <li><strong>③ “赶”（回代 $Ux=y$）</strong>：从 $x_n=y_n/u_n$ 逆序向上回推，$x_i = (y_i - c_i x_{i+1})/u_i$。</li>
            </ul>
            <p>这一先向下“追”、再向上“赶”的线性时间算法，因而得名<strong>追赶法</strong>。</p>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 定理 2.2.1：LU（Doolittle）分解公式与紧凑手算法（PPT P31–P35）</div>
            <p><strong>存在唯一性</strong>：若 $A$ 的各阶顺序主子式 $D_k \neq 0\;(k=1,\dots,n)$，则 $A$ 可<strong>唯一</strong>分解为 $A=LU$（$L$ 为<strong>单位下三角阵</strong> $l_{ii}=1$，$U$ 为<strong>上三角阵</strong>）。</p>
            <p><strong>逐行逐列紧凑公式（式 2.2.4，口诀：先算 $U$ 的第 $i$ 行，再算 $L$ 的第 $i$ 列！）</strong>：</p>
            $$\begin{cases}
              u_{1j} = a_{1j}, & j=1,2,\dots,n \\
              l_{i1} = \dfrac{a_{i1}}{u_{11}}, & i=2,3,\dots,n \\
              u_{ij} = a_{ij} - \displaystyle\sum_{k=1}^{i-1} l_{ik}u_{kj}, & j=i,i+1,\dots,n \quad (i=2,\dots,n) \\
              l_{ki} = \dfrac{1}{u_{ii}}\left(a_{ki} - \displaystyle\sum_{t=1}^{i-1} l_{kt}u_{ti}\right), & k=i+1,\dots,n \quad (i=2,\dots,n)
            \end{cases}$$
            <p><strong>解方程组 $Ax=b$ 两步曲</strong>：先<strong>前代</strong>解 $Ly=b$（$y_k=b_k-\sum_{j=1}^{k-1}l_{kj}y_j$），再<strong>回代</strong>解 $Ux=y$（$x_k=\frac{1}{u_{kk}}(y_k-\sum_{j=k+1}^n u_{kj}x_j)$）。</p>
          </div>

          <div class="callout theorem">
            <div class="callout-title">2.2.3–2.2.4 LDU / LDLᵀ / Cholesky、追赶法与矩阵分解四大应用（PPT P36–P49）</div>
            <ul>
              <li><strong>LDU 分解</strong>：令 $D=\mathrm{diag}(u_{11},\dots,u_{nn}),\; M^T=D^{-1}U$（单位上三角），则 $A=LDM^T$。</li>
              <li><strong>定理 2.2.2（对称阵 $LDL^T$ / 改进平方根法）</strong>：$A$ 对称且各阶顺序主子式非零 $\implies A=LDL^T$ 唯一存在：
                $$d_k = a_{kk} - \sum_{p=1}^{k-1} l_{kp}^2 d_p,\qquad l_{ik} = \frac{1}{d_k}\left(a_{ik} - \sum_{p=1}^{k-1} l_{ip}l_{kp} d_p\right)$$
                解 $Ly=b \to Dz=y \to L^Tx=z$，运算量 $\frac{1}{6}n^3+\frac{3}{2}n^2-\frac{2}{3}n$，<strong>无开方</strong>，比 LU 省一半乘除！</li>
              <li><strong>定理 2.2.3（Cholesky 分解 / 平方根法）</strong>：$A$ <strong>对称正定</strong> $\implies$ 存在唯一主对角元为正的下三角阵 $G$ 使 $A=GG^T$（$G=LD^{1/2}$），解 $Gy=b \to G^Tx=y$，需 $n$ 次开方。</li>
              <li><strong>带状矩阵保带宽定理 &amp; 三对角追赶法（$O(n)$）</strong>：$A$ 上下带宽 $q,p \implies L$ 下带宽 $p$、$U$ 上带宽 $q$；三对角阵（$p=q=1$）按 $u_1=b_1,\; l_i=a_i/u_{i-1},\; u_i=b_i-l_ic_{i-1}$ 分解，再前代“追” $Ly=d$、回代“赶” $Ux=y$。</li>
              <li><strong>矩阵分解四大应用（PPT P46–P49）</strong>：① 解 $Ax=b$；② 求行列式 $\det(A)=\det(U)=u_{11}u_{22}\cdots u_{nn}$（$O(n^3)$）；③ 求逆 $A^{-1}=L^{-T}D^{-1}L^{-1}$；④ <strong>成组方程组</strong> $Ax=B_k$（只做 1 次 $O(n^3)$ 分解，后面每个右端项只需 $O(n^2)$ 前代回代！）。</li>
            </ul>
          </div>`,
        derivation: {
          title: '分步逐行推导：从 Gauss 消元乘子 → Doolittle A=LU 通项公式 → LDLᵀ 与 Cholesky（5步）',
          steps: [
            {
              label: '第 1 步 · 把顺序 Gauss 消元写成“左乘初等下三角阵”',
              body: R`<p>顺序 Gauss 消元第 $k$ 步的操作是“把第 $k+1,\dots,n$ 行分别减去 $l_{ik}$ 倍的第 $k$ 行”。在线性代数里，这等价于在矩阵左边乘上一个<strong>初等下三角矩阵 $L_k$</strong>（对角线全为 $1$，只有第 $k$ 列主对角线下方依次为 $-l_{k+1,k},\dots,-l_{nk}$，其余全 $0$）：</p>
                $$L_{n-1} L_{n-2} \cdots L_2 L_1 A = U$$
                <p>其中 $U$ 是消元完毕后得到的上三角矩阵。</p>`
            },
            {
              label: '第 2 步 · 求逆并移到右侧：见证“无交叉项直接拼表”的奇迹',
              body: R`<p>把左边的一串 $L_k$ 逐个求逆移到等号右边，得 $A = (L_1^{-1} L_2^{-1} \cdots L_{n-1}^{-1}) U$。妙就妙在两点：</p>
                <ul>
                  <li>$L_k$ 的逆操作就是“把减去的 $l_{ik}$ 倍加回来”，所以 $L_k^{-1}$ 只需把第 $k$ 列的负号全部翻成<strong>正号 $+l_{ik}$</strong>；</li>
                  <li>按从左到右顺序乘 $L_1^{-1}L_2^{-1}\cdots L_{n-1}^{-1}$ 时，左矩阵的非零列永远在右矩阵非零列的左侧，<strong>乘积中不会产生任何交叉干扰项</strong>！它们就像拼图一样直接合并成一个单位下三角阵 $L$：</li>
                </ul>
                $$L = L_1^{-1} L_2^{-1} \cdots L_{n-1}^{-1} = \begin{pmatrix} 1 & & & \\ l_{21} & 1 & & \\ \vdots & \ddots & \ddots & \\ l_{n1} & \cdots & l_{n,n-1} & 1 \end{pmatrix} \implies \mathbf{A = LU}$$`
            },
            {
              label: '第 3 步 · 按元素展开 LU=A，反解出 Doolittle 紧凑通项公式',
              body: R`<p>直接把 $A=LU$ 的第 $(i,j)$ 个元素按矩阵乘法展开（注意 $k>i$ 时 $l_{ik}=0$，$k>j$ 时 $u_{kj}=0$，所以求和只到 $\min(i,j)$）：</p>
                $$a_{ij} = \sum_{k=1}^{\min(i,j)} l_{ik} u_{kj}$$
                <p>分两种位置把求和的<strong>最后一项单独拆出来</strong>，立刻得到式 2.2.4：</p>
                <ul>
                  <li><strong>上三角位置 $i \le j$</strong>：$\min(i,j)=i$，且 $l_{ii}=1$，拆出 $k=i$ 项得 $a_{ij} = \sum_{k=1}^{i-1} l_{ik}u_{kj} + 1\cdot u_{ij} \implies \mathbf{u_{ij} = a_{ij} - \sum_{k=1}^{i-1} l_{ik}u_{kj}}$；</li>
                  <li><strong>严格下三角位置 $i > j$</strong>：$\min(i,j)=j$，拆出 $k=j$ 项得 $a_{ij} = \sum_{k=1}^{j-1} l_{ik}u_{kj} + l_{ij}u_{jj} \implies \mathbf{l_{ij} = \dfrac{1}{u_{jj}}\left(a_{ij} - \sum_{k=1}^{j-1} l_{ik}u_{kj}\right)}$。</li>
                </ul>
                <p>观察可知，计算第 $i$ 行 $U$ 与第 $i$ 列 $L$ 时，等号右侧均只涉及已求得的既有元素，这正是“先算 $U$ 第 $i$ 行、再算 $L$ 第 $i$ 列”推进顺序的数学依据。</p>`
            },
            {
              label: '第 4 步 · 提取主对角元 D：对称阵瞬间坍缩为 A = LDLᵀ',
              body: R`<p>只要 $D_k\neq 0$，所有 $u_{kk}\neq 0$。把 $U$ 的主对角元抽成对角阵 $D = \mathrm{diag}(u_{11},\dots,u_{nn})$，记 $M^T = D^{-1}U$（显然是单位上三角阵），于是 $A = LDM^T$ 且分解<strong>唯一</strong>。</p>
                <p>现在假设 <strong>$A$ 是对称矩阵（$A=A^T$）</strong>，对等式两边取转置：</p>
                $$A = A^T = (LDM^T)^T = M D L^T$$
                <p>对照 $A = LDM^T$，由分解的唯一性立得 <strong>$M = L$</strong>！所以对称阵必有唯一分解 $\mathbf{A = LDL^T}$！把元素 $(LDL^T)_{ik}$ 展开即得改进平方根法递推式 $d_k = a_{kk}-\sum_{p=1}^{k-1}l_{kp}^2 d_p$ 与 $l_{ik} = \frac{1}{d_k}(a_{ik}-\sum_{p=1}^{k-1}l_{ip}l_{kp}d_p)$。</p>`
            },
            {
              label: '第 5 步 · 加上正定性：d_k 全部为正，开方长出 Cholesky A = GGᵀ',
              body: R`<p>如果 $A$ 进一步是<strong>对称正定矩阵</strong>，由 Sylvester 准则各阶顺序主子式 $D_k > 0$。又因为 $\det(A_{1:k,1:k}) = d_1 d_2 \cdots d_k = D_k > 0$，数学归纳立得所有对角元 <strong>$d_k > 0$</strong>！</p>
                <p>既然 $d_k$ 全是正数，就可以在实数范围内放心地开根号，定义 $D^{1/2} = \mathrm{diag}(\sqrt{d_1},\dots,\sqrt{d_n})$，再令 <strong>$G = L D^{1/2}$</strong>（主对角元为 $\sqrt{d_k} > 0$ 的下三角阵），于是：</p>
                $$A = L D L^T = (L D^{1/2})(D^{1/2} L^T) = (L D^{1/2})(L D^{1/2})^T = \mathbf{G G^T}$$
                <p>整条三角分解家族链条 $A=LU \to LDU \to LDL^T \to GG^T$ 至此无缝打通！</p>`
            }
          ]
        },
        demo: {
          id: 'demo-ch2-lu',
          title: '交互式 A=LU / LDLᵀ 逐格步进分解器（内置全部真题 3×3 与 5×5 矩阵！）'
        },
        refSupplement: R`
          <p><strong>参考书 2.4 节补充说明（正交变换与 QR 分解）：</strong>教材第 2 章还包含 Givens 变换、Householder 变换与矩阵 $QR$ 分解（用于超定方程组最小二乘求解），但课程 66 页 PPT 与 3 套往年卷均聚焦于 2.1–2.3 节（Gauss、三角分解、追赶法、范数与条件数），QR 分解不作为本课闭卷考试重点。</p>`,
        examples: [
          {
            id: 'ex-ch2-ldlt',
            title: '总结 & 卷三真题：对称矩阵的 LDLᵀ 分解',
            source: '总结 P8 / 卷三填空第2题',
            tier: 'core',
            question: R`已知对称矩阵 $A=\begin{pmatrix}1 & 2 & 1\\2 & 6 & 2\\1 & 2 & 4\end{pmatrix}$，作 $A=LDL^T$ 分解时，$L=\underline{\qquad}$，$D=\underline{\qquad}$。`,
            hint: R`先算 $d_1=a_{11}=1$，第 1 列 $l_{i1}=a_{i1}/d_1$，再算 $d_2=a_{22}-l_{21}^2 d_1$……也可直接用 Doolittle 算出 $L$ 和 $U$ 的主对角元！`,
            solution: R`
              <p><strong>逐步手算（按列推进，干净利落）</strong>：</p>
              <ul>
                <li>第 1 列：$d_1 = a_{11} = 1$；$l_{21} = a_{21}/d_1 = 2/1 = 2$，$l_{31} = a_{31}/d_1 = 1/1 = 1$。</li>
                <li>第 2 列：$d_2 = a_{22} - l_{21}^2 d_1 = 6 - 2^2\times 1 = 2$；$l_{32} = \dfrac{a_{32} - l_{31}l_{21}d_1}{d_2} = \dfrac{2 - 1\times 2\times 1}{2} = 0$。</li>
                <li>第 3 列：$d_3 = a_{33} - l_{31}^2 d_1 - l_{32}^2 d_2 = 4 - 1^2\times 1 - 0^2\times 2 = 3$。</li>
              </ul>
              <p>故 $L=\begin{pmatrix}1 & 0 & 0\\2 & 1 & 0\\1 & 0 & 1\end{pmatrix}$，$D=\begin{pmatrix}1 & 0 & 0\\0 & 2 & 0\\0 & 0 & 3\end{pmatrix}$。（验证：$LD=\begin{pmatrix}1&0&0\\2&2&0\\1&0&3\end{pmatrix}$，乘 $L^T=\begin{pmatrix}1&2&1\\0&1&0\\0&0&1\end{pmatrix}$ 恰好精确还原 $A$！）</p>`
          }
        ]
      },
      {
        id: 'ch2-s3',
        title: '2.3 向量范数、矩阵范数、谱半径、条件数与扰动分析（★ 必考 2~3 空！）',
        tier: 'core',
        pptRange: 'PPT P50–P66 + 总结 P7–P8',
        intuition: R`把算出的近似解 $\tilde{x}$ 代回原方程发现残差 $r=b-A\tilde{x}$ 非常小，就说明解很准吗？<strong>并非如此！</strong>如果矩阵是病态的（条件数 $\mathrm{cond}(A)=\|A\|\|A^{-1}\|$ 很大），哪怕残差只有 $0.001$，真实误差也可能高达 $1.0$！条件数就是<strong>误差放大器倍数</strong>。`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">🧭 直观切入：两条近乎平行的直线相交，为何微小扰动会导致交点大幅偏移？</div>
            <p>先考察一个极具启发性的二元线性方程组：</p>
            $$\begin{cases} x_1 + x_2 = 2 \\ x_1 + 1.001x_2 = 2.001 \end{cases}$$
            <p>显然其精确解为 $x^* = (1,\; 1)^T$。现设右端测量数据出现极微小的偏差（仅 $0.05\%$），将 $2.001$ 扰动为 $2.002$：</p>
            $$\begin{cases} x_1 + x_2 = 2 \\ x_1 + 1.001x_2 = 2.002 \end{cases}$$
            <p>两式相减得 $0.001x_2 = 0.002 \implies x_2 = 2,\; x_1 = 0$。<strong>输入仅变动 $0.001$，解却从 $(1,1)$ 剧烈跳变至 $(0,2)$，相对误差飙升至 100%（误差放大了整整 2000 倍）！</strong></p>
            <p>从几何上看，这是因为两条直线斜率极为接近（几乎平行），将其中一条直线微小平移，交点就会沿狭长夹缝大幅滑移。更具迷惑性的是：将严重失真的近似解 $\tilde{x}=(0,2)^T$ 代回原方程，残向量 $r = b - A\tilde{x} = (0,\; -0.001)^T$ 依然极小。<strong>如何用数学指标定量刻画矩阵的这种敏感程度？这正是引入范数与条件数的核心动机。</strong></p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 度量向量大小：向量范数的几何直觉与三大公理</div>
            <p>单个实数的大小用绝对值 $|x|$ 度量，而方程组的解 $x=(x_1,\dots,x_n)^T$ 是高维向量。为定量衡量“误差向量 $\delta x = x-\tilde{x}$ 的大小”，将绝对值概念推广至高维空间，定义<strong>向量范数 $\|x\|$</strong>。</p>
            <p>只要一个实值函数满足与“长度”相仿的<strong>三条公理（定义 2.3.1）</strong>——① <strong>非负性</strong>（长度 $\ge 0$，且长度 $=0 \iff$ 零向量）；② <strong>齐次性</strong>（向量数乘 $\alpha$ 倍，长度缩放 $|\alpha|$ 倍）；③ <strong>三角不等式</strong>（$\|x+y\|\le \|x\|+\|y\|$）——即为合法的向量范数。最常用的三种范数各具鲜明几何意义：</p>
            <ul>
              <li><strong>1-范数 $\|x\|_1 = \sum_{i=1}^n |x_i|$</strong>：沿坐标轴网格行走的折线总长（曼哈顿距离）；</li>
              <li><strong>2-范数 $\|x\|_2 = \sqrt{\sum_{i=1}^n x_i^2}$</strong>：经典的欧几里得直线距离；</li>
              <li><strong>$\infty$-范数 $\|x\|_\infty = \max_{1\le i\le n}|x_i|$</strong>：仅取所有分量绝对值的最大值。</li>
            </ul>
            <p><strong>💡 有限维空间中范数的等价性（定理 2.3.2）</strong>：满足 $\|x\|_\infty \le \|x\|_1 \le n\|x\|_\infty$，$\|x\|_\infty \le \|x\|_2 \le \sqrt{n}\|x\|_\infty$，$\frac{1}{\sqrt{n}}\|x\|_1 \le \|x\|_2 \le \|x\|_1$。这表明任意一种范数趋于 $0$，其余范数亦必然趋于 $0$。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 度量矩阵的“放大本领”：算子范数几何意义与 1/∞/2/F 四大范数</div>
            <p>矩阵 $A$ 作用于向量 $x$ 得到 $Ax$，本质上是一种线性变形与拉伸变换。度量矩阵 $A$ 大小的最自然方式，即考察它<strong>将单位球面上长度为 $1$ 的向量最多能拉伸至多长</strong>——这就是由向量 $p$-范数诱导的<strong>算子范数（从属范数）</strong>：</p>
            $$\|A\|_p = \max_{\|x\|_p = 1} \|Ax\|_p$$
            <p>由该几何定义可直接得出两条关键性质：① 自动满足与向量范数的<strong>相容性</strong> $\|Ax\|_p \le \|A\|_p\|x\|_p$ 及<strong>次乘性</strong> $\|AB\|_p \le \|A\|_p\|B\|_p$；② 单位阵 $I$ 不改变任何向量长度，故恒有 $\|I\|_p = 1$（注：将所有元素平方和开方的 <strong>F 范数 $\|A\|_F$</strong> 虽是相容矩阵范数，但 $\|I\|_F = \sqrt{n} \neq 1$，因此它<strong>不是算子范数</strong>）。</p>
            <p>实际计算与考试中无须直接求解最优化问题 $\max_{\|x\|_p=1}\|Ax\|_p$，而是直接使用推导出的<strong>等价计算公式与速记口诀</strong>：</p>
            <table class="data-table">
              <thead><tr><th>矩阵范数</th><th>考场计算公式</th><th>记忆要点 &amp; 几何理解</th></tr></thead>
              <tbody>
                <tr><td><strong>1 范数（列范数）</strong></td><td>$\|A\|_1 = \max\limits_{1\le j\le n}\sum\limits_{i=1}^n |a_{ij}|$</td><td><strong>“1 像竖线 $\to$ 最大列绝对值和”</strong>（单位轴向向量 $e_j$ 的像即第 $j$ 列）</td></tr>
                <tr><td><strong>$\infty$ 范数（行范数）</strong></td><td>$\|A\|_\infty = \max\limits_{1\le i\le n}\sum\limits_{j=1}^n |a_{ij}|$</td><td><strong>“$\infty$ 横置 $\to$ 最大行绝对值和”</strong>（取 $x_j=\pm 1$ 与该行元素同号即达极大）</td></tr>
                <tr><td><strong>2 范数（谱范数）</strong></td><td>$\|A\|_2 = \sqrt{\lambda_{\max}(A^T A)}$</td><td>当 $A$ <strong>对称</strong>时直接等于谱半径 $\|A\|_2 = \rho(A)$</td></tr>
                <tr><td><strong>F 范数</strong></td><td>$\|A\|_F = \sqrt{\sum_i\sum_j a_{ij}^2}$</td><td>所有元素平方和开根（非算子范数，$\|I\|_F=\sqrt{n}$）</td></tr>
              </tbody>
            </table>
            <p>顺带掌握紧随其后的两个高频定理：设<strong>谱半径 $\rho(A) = \max_{1\le i\le n}|\lambda_i|$</strong>（实用性质：上/下三角阵的特征值即为主对角线元素）。由特征向量满足 $\|A\|\|x\| \ge \|Ax\| = |\lambda|\|x\|$，约去 $\|x\|$ 立得<strong>定理 2.3.5：$\rho(A) \le \|A\|$</strong>（谱半径永不超过任意矩阵范数）；类比等比级数 $(1-q)^{-1}=1+q+q^2+\dots$，当算子范数 $\|B\| \lt 1$ 时，$I-B$ 必可逆且满足<strong>定理 2.3.6：$\|(I-B)^{-1}\| \le \dfrac{1}{1-\|B\|}$</strong>（后续全扰动定理与第 3 章迭代收敛分析均依赖于此）。</p>
          </div>

          <details class="pause-think">
            <summary>💡 思考验证：若矩阵 A 将某一方向拉伸 1000 倍、同时将另一方向压缩为 1/1000，其条件数有多大？</summary>
            <div class="pause-think-body">
              <strong>高达 $1000 \times 1000 = 10^6$。</strong><br/>
              结合算子范数的几何意义可知：$\|A\|$ 是 $A$ 的<strong>最大拉伸倍数</strong>（此处为 $1000$）；而 $A^{-1}$ 执行逆变换，将原本被压缩为 $1/1000$ 的方向拉回 $1$，因此 $\|A^{-1}\| = 1 / (\text{最小拉伸倍数}) = 1000$。故条件数 $\mathrm{cond}(A) = \|A\|\cdot\|A^{-1}\| = \dfrac{\text{最大拉伸}}{\text{最小拉伸}}$——几何上即单位圆经 $A$ 映射为椭球后的<strong>长轴与短轴之比</strong>。椭球越扁（矩阵越接近奇异/行列越接近线性相关），长短轴之比越大，条件数也就越庞大。
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 回归引入案例：条件数支配误差放大与病态矩阵的识别应对</div>
            <p>回头计算引入案例中“两条几乎平行直线”对应矩阵 $A = \begin{pmatrix}1 & 1\\1 & 1.001\end{pmatrix}$ 的条件数：$\det(A)=0.001$，由二阶求逆公式得 $A^{-1} = \begin{pmatrix}1001 & -1000\\-1000 & 1000\end{pmatrix}$。立得 $\|A\|_\infty = 2.001$，$\|A^{-1}\|_\infty = 2001$，相乘即得：</p>
            $$\mathrm{cond}_\infty(A) = \|A\|_\infty \|A^{-1}\|_\infty = 2.001 \times 2001 \approx \mathbf{4004}$$
            <p>这直接解释了为何 $0.05\%$ 的微小扰动会被放大上千倍。下方 4 步推导将严密证明：右端扰动引起的解的相对误差上界正是 $\dfrac{\|\delta x\|}{\|x\|} \le \mathrm{cond}(A)\dfrac{\|\delta b\|}{\|b\|}$。将残向量 $r = b - A\tilde{x}$ 视作 $-\delta b$ 代入，即得<strong>小残差警示关系</strong>：$\dfrac{\|x^*-\tilde{x}\|}{\|x^*\|} \le \mathrm{cond}(A)\dfrac{\|r\|}{\|b\|}$——<strong>只要 $\mathrm{cond}(A)$ 巨大，即便残差 $\|r\|$ 小至 $0.001$，真实误差仍可能极其严重。</strong></p>
            <p>当矩阵 $A$ 与右端项 $b$ <strong>同时存在扰动</strong>（$\Delta A, \Delta b$），只要满足 $\|A^{-1}\|\|\Delta A\| \lt 1$，结合定理 2.3.6 即可推得全扰动误差界（定理 2.3.7）：</p>
            $$\frac{\|x-\tilde{x}\|}{\|x\|} \le \frac{\mathrm{cond}(A)}{1-\mathrm{cond}(A)\frac{\|\Delta A\|}{\|A\|}}\left(\frac{\|\Delta b\|}{\|b\|}+\frac{\|\Delta A\|}{\|A\|}\right)$$
            <p>此外，需重点掌握 PPT 末尾归纳的病态方程组 5 大特征、4 大应对措施，以及工程中免 $O(n^3)$ 求逆的条件数数值估计技巧（PPT P66）。</p>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 范数、谱半径与条件数必考全套公式（PPT P53–P66 + 总结 P7–P8）</div>
            <p><strong>1. 向量范数（定义 2.3.1）</strong>三公理：① 非负性（$\|x\|\ge 0$ 且 $=0\iff x=0$）；② 齐次性（$\|\alpha x\|=|\alpha|\|x\|$）；③ 三角不等式（$\|x+y\|\le \|x\|+\|y\|$）。</p>
            $$\|x\|_1 = \sum_{i=1}^n |x_i|,\qquad \|x\|_2 = \sqrt{\sum_{i=1}^n x_i^2},\qquad \|x\|_\infty = \max_{1\le i\le n}|x_i|$$
            <p><strong>等价性（定理 2.3.2）</strong>：$\|x\|_\infty \le \|x\|_1 \le n\|x\|_\infty$，$\|x\|_\infty \le \|x\|_2 \le \sqrt{n}\|x\|_\infty$，$\frac{1}{\sqrt{n}}\|x\|_1 \le \|x\|_2 \le \|x\|_1$。</p>
            <p><strong>2. 矩阵范数（定义 2.3.2–2.3.3）</strong>满足次乘性 $\|AB\|\le \|A\|\|B\|$，相容性 $\|Ax\|\le\|A\|\|x\|$，算子范数 $\|A\|_p = \max_{\|x\|_p=1}\|Ax\|_p$ 恒有 $\|I\|_p=1$。</p>
            <p><strong>3. 谱半径与重要定理（PPT P58）</strong>：</p>
            <ul>
              <li><strong>定义 2.3.4</strong>：$\rho(A) = \max_{1\le i\le n}|\lambda_i|$（上/下三角阵特征值即主对角元！）。</li>
              <li><strong>定理 2.3.5</strong>：$\rho(A) \le \|A\|$（对任意矩阵范数成立）。</li>
              <li><strong>定理 2.3.6</strong>：若算子范数 $\|B\| \lt 1$，则 $I-B$ 可逆，且 $\|(I-B)^{-1}\| \le \dfrac{1}{1-\|B\|}$。</li>
            </ul>
            <p><strong>4. 定义 2.3.5（条件数）</strong>：$\mathrm{cond}_p(A) = \|A\|_p \|A^{-1}\|_p \ge 1$。特别地，对称阵 $\mathrm{cond}_2(A)=\dfrac{\max|\lambda_i|}{\min|\lambda_i|}$（注意：PPT P60 误印了根号，<strong>无根号！</strong>）。</p>
          </div>

          <div class="callout theorem">
            <div class="callout-title">扰动界、病态方程组 5 特征 4 措施与免求逆估计（PPT P59–P66）</div>
            <ul>
              <li><strong>右端扰动（残向量 $r=b-A\tilde{x}$）</strong>：$\dfrac{\|x^*-\tilde{x}\|}{\|x^*\|} \le \mathrm{cond}(A)\dfrac{\|r\|}{\|b\|}$ $\implies$ <strong>小残向量不能保证小误差！</strong></li>
              <li><strong>矩阵与右端同时扰动（定理 2.3.7）</strong>：当 $\|A^{-1}\|\|\Delta A\| \lt 1$ 时，
                $$\frac{\|x-\tilde{x}\|}{\|x\|} \le \frac{\mathrm{cond}(A)}{1-\mathrm{cond}(A)\frac{\|\Delta A\|}{\|A\|}}\left(\frac{\|\Delta b\|}{\|b\|}+\frac{\|\Delta A\|}{\|A\|}\right)$$</li>
              <li><strong>病态方程组 5 大特征</strong>：① 行列近似线性相关；② 元素数量级悬殊；③ 解对元素变化极敏感；④ 消去中出现极小主元；⑤ 解与预期相差大。</li>
              <li><strong>求解病态方程组 4 大措施</strong>：① 高精度计算；② 列主元消去；③ 系数平衡化；④ 迭代改善技术。</li>
              <li><strong>条件数数值估计（免求逆，PPT P66）</strong>：随机取 $b_1,\dots,b_p$ 解 $Ax^{(k)}=b_k$，由 $\|x^{(k)}\|=\|A^{-1}b_k\|\le\|A^{-1}\|\|b_k\|$ 估计 $\mathrm{cond}(A)\approx \|A\|\max_k \dfrac{\|x^{(k)}\|}{\|b_k\|}$。</li>
            </ul>
          </div>`,
        derivation: {
          title: '分步逐行推导：右端扰动相对误差界 ‖δx‖/‖x‖ ≤ Cond(A)·‖δb‖/‖b‖（4步）',
          steps: [
            {
              label: '第 1 步 · 写出扰动前后的方程并相减，分离出“误差方程”',
              body: R`<p>设原线性方程组的精确解为 $x$（非零），当右端项产生微小扰动 $\delta b$ 时，解相应地产生误差 $\delta x$：</p>
                $$\begin{cases} A x = b \\ A(x + \delta x) = b + \delta b \end{cases}$$
                <p>将下式减去上式，消去 $Ax=b$，立刻得到简洁的误差传播方程：</p>
                $$A\,\delta x = \delta b$$
                <p>（提示：对于任意近似解 $\tilde{x}$，只需令 $\delta x = \tilde{x}-x$，则 $\delta b = A\tilde{x} - b = -r$，负残向量即等价于右端扰动。）</p>`
            },
            {
              label: '第 2 步 · 借助逆矩阵与范数相容性，圈出绝对误差 ‖δx‖ 的上界',
              body: R`<p>既然 $A$ 非奇异（可逆），在 $A\,\delta x = \delta b$ 两边同时左乘 $A^{-1}$，解出误差向量：</p>
                $$\delta x = A^{-1}\,\delta b$$
                <p>两边取与矩阵范数相容的向量范数（利用相容性 $\|Mv\| \le \|M\|\|v\|$），直接锁定绝对误差的上界：</p>
                $$\|\delta x\| = \|A^{-1}\,\delta b\| \le \|A^{-1}\|\cdot \|\delta b\| \qquad \text{（式 ①）}$$`
            },
            {
              label: '第 3 步 · 对原方程 b = Ax 取范数，为分母 ‖x‖ 找到下界',
              body: R`<p>为推导<strong>相对误差</strong> $\dfrac{\|\delta x\|}{\|x\|}$，还需为分母 $\|x\|$ 寻找下界（分母越小，分式越大）。对原方程 $b = Ax$ 同样应用相容性不等式：</p>
                $$\|b\| = \|Ax\| \le \|A\|\cdot \|x\|$$
                <p>因为 $x \neq 0$ 且 $b \neq 0$，移项整理即得 $\dfrac{1}{\|x\|}$ 的上界：</p>
                $$\frac{1}{\|x\|} \le \frac{\|A\|}{\|b\|} \qquad \text{（式 ②）}$$`
            },
            {
              label: '第 4 步 · 两式相乘合龙：条件数 Cond(A) 作为“误差放大倍率”正式登场',
              body: R`<p>式 ① 与式 ② 两边均为非负数，同向相乘得：</p>
                $$\frac{\|\delta x\|}{\|x\|} = \|\delta x\|\cdot \frac{1}{\|x\|} \le \big(\|A^{-1}\|\cdot\|\delta b\|\big)\cdot \frac{\|A\|}{\|b\|} = \underbrace{\|A\|\cdot\|A^{-1}\|}_{\mathrm{Cond}(A)}\cdot \frac{\|\delta b\|}{\|b\|}$$
                <p>即著名的<strong>右端扰动相对误差界</strong>：</p>
                $$\mathbf{\frac{\|\delta x\|}{\|x\|} \le \mathrm{Cond}(A)\,\frac{\|\delta b\|}{\|b\|}}$$
                <p>将 $\delta b = -r$（残向量 $r=b-A\tilde{x}$）代入，立得 $\dfrac{\|x-\tilde{x}\|}{\|x\|} \le \mathrm{Cond}(A)\dfrac{\|r\|}{\|b\|}$。由此可见，当 $\mathrm{Cond}(A)$ 极大时，即便残差极小，真实误差的上限依然可能高得惊人。</p>`
            }
          ]
        },
        examples: [
          {
            id: 'ex-ch2-normcheck',
            title: '总结高频例题：判断是否是范数 + 下三角阵快速求逆与条件数',
            source: '总结 P8',
            tier: 'core',
            question: R`(1) 设 $x=(x_1,x_2,x_3)^T$，判断 $f_1(x)=|x_1|+|2x_2|+|3x_3|$ 和 $f_2(x)=|x_1-2x_2|+|3x_3|$ 是否是向量范数。<br/>
            (2) 已知初等下三角阵 $A=\begin{pmatrix}1&&&\\-1/2&1&&\\1/3&0&1&\\1/4&0&0&1\end{pmatrix}$，求 $A^{-1},\; \|A\|_1,\; \|A\|_\infty$。<br/>
            (3) 已知 $A=\begin{pmatrix}1&3&1\\2&8&3\\1&7&2\end{pmatrix}$，求 $\|A\|_1$ 与 $\mathrm{cond}_1(A)$。`,
            hint: R`(1) 证明范数验三条公理，否定只需举一个非零向量使 $f(x)=0$；(2) 初等下三角矩阵 $L_1$ 的逆直接把第 1 列下三角元素变号！(3) 用初等行变换 $(A|I)\to(I|A^{-1})$。`,
            solution: R`
              <p><strong>(1)</strong> $f_1(x)$ 逐条检验三公理：① 非负性：$f_1(x)\ge 0$，且 $f_1(x)=0 \iff x_1=x_2=x_3=0$；② 齐次性：$f_1(\alpha x)=|\alpha|f_1(x)$；③ 三角不等式由绝对值三角不等式逐项相加即得，故<strong>是范数</strong>。<br/>
              $f_2(x)$ <strong>不是范数</strong>！反例：取非零向量 $x=(2,1,0)^T\neq 0$，代入得 $f_2(x)=|2-2\times 1|+|0|=0$，违背非负性公理！</p>
              <p><strong>(2)</strong> 一眼认出 $A$ 正是 Gauss 消去第 1 步的初等矩阵 $L_1$！回忆本节推导第 2 步：其逆矩阵<strong>只需将第 1 列主对角线以下元素全部取反号</strong>，连行变换都不用做：
              $$A^{-1}=\begin{pmatrix}1&&&\\1/2&1&&\\-1/3&0&1&\\-1/4&0&0&1\end{pmatrix}$$
              • 列范数（最大列绝对值和）：$\|A\|_1 = \max\{1+\frac{1}{2}+\frac{1}{3}+\frac{1}{4},\; 1,\; 1,\; 1\} = \mathbf{\dfrac{25}{12}}$；<br/>
              • 行范数（最大行绝对值和）：$\|A\|_\infty = \max\{1,\; \frac{3}{2},\; \frac{4}{3},\; \frac{5}{4}\} = \mathbf{\dfrac{3}{2}}$。</p>
              <p><strong>(3)</strong> 先算列范数：$\|A\|_1 = \max\{1+2+1,\; 3+8+7,\; 1+3+2\} = \max\{4, 18, 6\} = \mathbf{18}$。<br/>
              再求 $A^{-1}$：对增广阵 $(A\mid I)$ 做初等行变换得 $\det(A)=-1$，$A^{-1}=\begin{pmatrix}5&-1&-1\\1&-1&1\\-6&4&-2\end{pmatrix}$（可随手验证 $A\cdot A^{-1}=I$），于是 $\|A^{-1}\|_1 = \max\{5+1+6,\; 1+1+4,\; 1+1+2\} = \max\{12, 6, 4\} = 12$。<br/>
              因此 $\mathrm{cond}_1(A) = \|A\|_1\|A^{-1}\|_1 = 18\times 12 = \mathbf{216}$。</p>`
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-ch2-1',
        type: 'fill',
        label: '自测 1（矩阵范数与谱半径）',
        tags: ['范数', '谱半径'],
        question: R`已知下三角阵 $A=\begin{pmatrix}1 & 0 & 0\\2 & -3 & 0\\-1 & 4 & -5\end{pmatrix}$，则 $\|A\|_1 = \underline{\qquad}$，$\|A\|_\infty = \underline{\qquad}$，谱半径 $\rho(A) = \underline{\qquad}$。`,
        answerDisplay: R`$7,\; 10,\; 5$`,
        accept: ['7,10,5'],
        solution: R`列绝对值和分别为 $1+2+1=4$、$0+3+4=7$、$0+0+5=5 \implies \|A\|_1 = 7$。<br/>
        行绝对值和分别为 $1$、$2+3=5$、$1+4+5=10 \implies \|A\|_\infty = 10$。<br/>
        下三角阵特征值即主对角元 $1, -3, -5 \implies \rho(A)=\max\{1,3,5\}=5$。`
      },
      {
        id: 'q-ch2-2',
        type: 'fill',
        label: '自测 2（2×2 矩阵条件数手算）',
        tags: ['条件数'],
        question: R`已知 $A=\begin{pmatrix}1 & 4\\3 & 8\end{pmatrix}$，则 $\|A\|_1 = \underline{\qquad}$，$\mathrm{cond}_\infty(A) = \underline{\qquad}$。`,
        answerDisplay: R`$12,\; 33$`,
        accept: ['12,33'],
        solution: R`$\|A\|_1 = \max\{1+3, 4+8\} = 12$；$\|A\|_\infty = \max\{1+4, 3+8\} = 11$。<br/>
        $\det(A)=8-12=-4$，$A^{-1}=\frac{1}{-4}\begin{pmatrix}8&-4\\-3&1\end{pmatrix}=\begin{pmatrix}-2 & 1\\3/4 & -1/4\end{pmatrix}$，$\|A^{-1}\|_\infty = \max\{2+1, \frac{3}{4}+\frac{1}{4}\}=3$。<br/>
        故 $\mathrm{cond}_\infty(A) = 11 \times 3 = \mathbf{33}$。`
      }
    ]
  };
})();

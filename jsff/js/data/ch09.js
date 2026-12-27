/* ============================================================
   第 9 章：常微分方程数值解法（全 67 页 PPT + 参考书 9.3 节高阶 ODE 专题全覆盖）
   循序渐进精讲版
   ============================================================ */
(function () {
  const R = String.raw;

  window.JSFF_COURSE.chapters[9] = {
    id: 9,
    title: '常微分方程数值解法',
    subtitle: '计算方法应用 · 必考压轴 7 分大题！',
    pptPages: 67,
    examWeight: '必考压轴 7 分大题（RK4 向量格式 或 待定系数法）',
    studyHours: '5 小时（Day 20–Day 21）',
    handCalcWarning: '🔥 压轴题零计算量、纯考“把二阶 ODE 化一阶方程组后一字不差默写 RK4 向量格式”或“待定系数求 a,b,c”！',
    summary: '掌握初值问题存在唯一性（Lipschitz 条件）、数值微分/数值积分/Taylor 级数三大构造路线、Euler/后退Euler/中点/梯形/Simpson/Adams 显隐式公式、待定系数法（统一公式 9.1.25）、预测-校正四步联动机制、单步误差积累与绝对稳定域、Runge-Kutta（RK4）及高阶 ODE 化为一阶方程组写法。',
    prereq: R`
      <ul>
        <li><strong>Taylor 展开（多步法待定系数与 RK 推导的核心引擎）</strong>：$y(x_i+h)=y_i+hy'_i+\frac{h^2}{2}y''_i+\frac{h^3}{6}y'''_i+\cdots$，时刻记住 $y'(x_i)=f(x_i,y_i)=f_i$！</li>
        <li><strong>复合函数全导数</strong>：若 $y'=f(x,y)$，则 $y''=\dfrac{df}{dx}=\dfrac{\partial f}{\partial x}+\dfrac{\partial f}{\partial y}y'=f_x+f_y f$（推导 2 级 RK 阶条件时只用这一条！）。</li>
        <li><strong>高阶 ODE 降阶标准代换</strong>：遇到 $y''=g(x,y,y')$，永远机械设 $y_1=y,\; y_2=y'$，瞬间变成一阶向量方程组 $\begin{cases}y'_1=y_2\\y'_2=g(x,y_1,y_2)\end{cases}$！</li>
      </ul>`,
    roadmap: [
      {
        step: '01 · 雾中起步',
        title: '解析解求不出 → 用切线步步迈进（Euler 家族）',
        desc: R`99% 的非线性 ODE 根本写不出闭式解。既然手里有每一点的“坡度罗盘” $y'=f(x,y)$ 和起点 $(x_0,y_0)$，就用差商代导数或两边数值积分，一步步往前推出整条离散曲线（Euler / 后退 Euler / 中点 / 梯形 / Simpson）。`,
        pain: '痛点：显式 Euler 只有 1 阶精度，步子稍微迈大一点就严重偏离真实轨迹。'
      },
      {
        step: '02 · 借古鉴今',
        title: '1阶太糙 → 利用历史多步信息（Adams & 待定系数多步法）',
        desc: R`既然已经算过了 $y_{i-1}, y_{i-2}, \dots$ 的坡度，扔掉太可惜！把历史多点信息做线性组合（统一公式 9.1.25），用“多项式代入法”待定系数，不增加每步函数求值次数就能飙到 3 阶、4 阶高精度（Adams-Bashforth / Adams-Moulton）。`,
        pain: '痛点：高阶隐式多步法精度高、稳如泰山，但右端藏着未知数 $y_{i+1}$，每一步都要解非线性方程，计算太麻烦！'
      },
      {
        step: '03 · 显隐合璧',
        title: '隐式难解 → 显式预估 + 隐式校正四步联动',
        desc: '先拿显式公式猜一个粗略落点 $p_{i+1}$，再塞进隐式公式右端做校正 $c_{i+1}$；把两者的主截断误差相减，居然能实时估算并抵消误差（预估-修正-校正-改进四步法：Heun、ABM4、Milne-Simpson、修正 Hamming）！',
        pain: '痛点：公式局部精度看着很高，为什么有时算着算着数值却突然正负狂震、冲向无穷大？'
      },
      {
        step: '04 · 防止爆炸',
        title: '步长太大数值爆炸 → 特征多项式与绝对稳定域',
        desc: R`把格式代入衰减试验方程 $y'=\lambda y\;(\mathrm{Re}(\lambda) \lt 0)$，盯住特征多项式 $\pi(\xi,\bar{h})=0$ 的所有根是否都在单位圆内 $|\xi_j| \lt 1$，划出安全步长禁区——揭开“中点法 2 阶却步步炸掉（寄生根）”的惊人真相！`,
        pain: '痛点：多步法威力巨大，但刚出发时手里只有一个初值 $y_0$，没有历史“表头”怎么启动？'
      },
      {
        step: '05 · 终极王牌',
        title: '免起步表头且 4 阶高精度 → Runge-Kutta (RK4) 与高阶 ODE 降阶',
        desc: '在单步区间 $[x_i,x_{i+1}]$ 内部多探 4 次路（起点、两次中点、终点），按 Simpson 权重 $1:2:2:1$ 加权平均，不用求偏导、不用历史表头就能一脚迈出 4 阶精度；再配上“降阶成一阶向量组”，秒杀工程与考场所有高阶 ODE 压轴大题！',
        pain: '考场落点：必考 7 分压轴大题 = 降阶一阶方程组 + 后退 Euler / 标准四级四阶 RK4 向量格式！'
      }
    ],
    sections: [
      {
        id: 'ch9-s1',
        title: '9.1 基础概念、三大构造法与五大经典公式 + Adams 家族',
        tier: 'core',
        pptRange: 'PPT P2–P28 + 总结 P27–P28',
        intuition: R`求解初值问题 $y'=f(x,y),\; y(a)=y_0$ 可类比为在<strong>浓雾山林中行进</strong>：虽然无法直接看到整条路径 $y(x)$ 的全局形状，但在任意坐标 $(x,y)$ 处，微分方程右侧的“坡度罗盘” $f(x,y)$ 都会给出该点切线的精确斜率。数值解法的核心在于决定：<strong>每推进一个步长 $h$ 时，究竟依据起点斜率（Euler）、终点斜率（后退 Euler），还是综合多点斜率进行加权平均（梯形 / Simpson / Adams）？</strong>`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 问题引入：仅凭局部“坡度罗盘” $y'=f(x,y)$，如何逐步重构整条解曲线？</div>
            <p>在高等数学中，求解常微分方程常依赖分离变量、常数变易等解析技巧以期得到闭式表达 $y(x)=\dots$。然而在真实科研与工程计算中，即便是形式简洁的方程（如 $y' = x^2 + y^2$ 或 $y' = \sin(xy)$），其精确解也<strong>无法用有限个初等函数显式表示</strong>。</p>
            <p>面对这一困境，数值求解转换了思路：已知初始起点 $(x_0, y_0)$，且微分方程 $y'=f(x,y)$ 提供了任意位置 $(x,y)$ 处的<strong>切线斜率</strong>。将求解区间 $[a,b]$ 按步长 $h$ 等分为离散节点 $x_i = a + ih$，只需循序递推出各节点上的近似值 $y_1, y_2, \dots, y_n$，即可描绘出整条解曲线。下面分别从“数值微分”与“数值积分”两条主线，系统推导出全部经典单步与多步公式。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 理论前提：解的存在唯一性与局部截断误差定义</div>
            <p>构造数值算法之前，首先需要确认初值问题的解是否唯一存在——这就是初值问题的适定性，即<strong>定理 9.0.1（存在唯一性）</strong>：只要 $f(x,y)$ 连续，且对 $y$ 满足 <strong>Lipschitz 条件</strong>
            $$|f(x,y) - f(x,\bar{y})| \le L |y - \bar{y}| \qquad (L \gt 0 \text{ 为 Lipschitz 常数})$$
            那么初值问题 $\begin{cases}y'=f(x,y)\\y(a)=y_0\end{cases}$ 就存在唯一连续可微解。（直观理解：当纵坐标 $y$ 产生微小扰动 $\Delta y$ 时，斜率 $f(x,y)$ 的变化幅度受常数 $L$ 控制而不会剧烈突变，从而保证解曲线唯一且稳定。）</p>
            <p>接下来，为了公平比较不同算法的精确程度，引入核心度量——<strong>定义 9.1.1（局部截断误差）</strong>：假设截至 $x_i$ 及之前所有历史节点均<strong>完全精确无误差</strong>（即作“局部化假定” $y_i=y(x_i), y_{i-1}=y(x_{i-1}), \dots$），仅用当前公式向前推进<strong>一步</strong>到 $x_{i+1}$，精确解与数值解之差定义为：
            $$R[y] = y(x_{i+1}) - y_{i+1}$$
            </p>
            <p><strong>⚠️ 考场头号易错点（阶数差 1）</strong>：如果单步局部截断误差为 $R[y] = O(h^{p+1})$，则称该方法为 <strong>$p$ 阶方法</strong>。原因在于：整个区间 $[a,b]$ 共需推进 $N=\frac{b-a}{h}$ 步，每步引入 $O(h^{p+1})$ 的局部误差，累积 $N$ 步后的<strong>总体截断误差</strong>量级约为 $N \cdot O(h^{p+1}) = O(h^p)$。因此务必牢记 <strong>局部 $O(h^{p+1}) \iff$ 总体 $O(h^p) \iff p$ 阶方法</strong>，切勿混淆 $p$ 与 $p+1$。</p>
            <p>此外，需明晰两对基本分类概念：<strong>单步法 vs 多步法</strong>（仅利用当前点 $y_i$ 计算 $y_{i+1}$ 称为单步法；同时利用历史节点 $y_{i-1},\dots,y_{i-k}\;(k\gt 0)$ 称为多步法，多步法启动前必须借助高阶单步法如 RK4 计算“表头”初值）；<strong>显式法 vs 隐式法</strong>（右端不含未知项 $f_{i+1}$、可直接代入求得 $y_{i+1}$ 称为显式；右端含 $f(x_{i+1}, y_{i+1})$、需解方程或迭代求解 $y_{i+1}$ 称为隐式——隐式虽计算略繁，但后文分析将表明其数值稳定性极其优越）。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 路线一（数值微分法）：用三种差商替代 $y'$，导出 Euler 家族与中点法</div>
            <p>微分方程离散化的最直接途径是消去导数 $y'(x)$。结合第 6 章的数值微分思想，将 $y'$ 分别用三种差商替代，即可导出三个经典公式：</p>
            <ol style="margin:6px 0 6px;padding-left:20px;">
              <li><strong>向前差商 $\implies$ 显式 Euler（折线法）</strong>：在 $x_i$ 处用 $y'(x_i)\approx\dfrac{y(x_{i+1})-y(x_i)}{h}$，代入 $y'(x_i)=f(x_i,y_i)$ 移项立得：
              $$y_{i+1} = y_i + h f(x_i, y_i)$$
              几何上即沿起点切线直线推进。对真解作 Taylor 展开 $y(x_{i+1}) = y(x_i) + h y'(x_i) + \frac{h^2}{2}y''(\xi_i)$，两式相减即得局部截断误差：
              $$R[y] = +\frac{h^2}{2}y''(\xi_i) = O(h^2) \implies \textbf{1 阶显式单步法}$$</li>
              <li><strong>向后差商 $\implies$ 后退 Euler（隐式 Euler）</strong>：改在终点 $x_{i+1}$ 处用向后差商 $y'(x_{i+1})\approx\dfrac{y(x_{i+1})-y(x_i)}{h} = f(x_{i+1}, y_{i+1})$，移项得：
              $$y_{i+1} = y_i + h f(x_{i+1}, y_{i+1})$$
              将 $y(x_i)$ 在 $x_{i+1}$ 处向左 Taylor 展开 $y(x_i)=y(x_{i+1})-hy'(x_{i+1})+\frac{h^2}{2}y''(\xi_i)$，移项得 $y(x_{i+1})-y(x_i)-hy'(x_{i+1})=-\frac{h^2}{2}y''(\xi_i)$，故局部截断误差为 $-\dfrac{h^2}{2}y''(\xi_i)=O(h^2)$，同为 <strong>1 阶</strong>，但属于<strong>隐式单步法</strong>。</li>
              <li><strong>中心差商 $\implies$ 中点法（两步法）</strong>：回忆第 6 章，中心差商比单侧差商高出一阶精度。在 $x_i$ 处用 $\dfrac{y(x_{i+1})-y(x_{i-1})}{2h} \approx y'(x_i) = f(x_i, y_i)$，整理立得：
              $$y_{i+1} = y_{i-1} + 2h f(x_i, y_i)$$
              由 $y(x_i\pm h)=y_i \pm h y'_i + \frac{h^2}{2}y''_i \pm \frac{h^3}{6}y'''_i + \cdots$ 两式相减，二阶项自然抵消，余项 $y(x_{i+1})-y(x_{i-1})-2hy'_i = +\dfrac{h^3}{3}y'''(\xi_i) = O(h^3)$，升级为 <strong>2 阶显式两步法</strong>。（值得注意的是，该公式看似兼具显式与二阶优势，但在 9.2 节的稳定性分析中将暴露出致命缺陷。）</li>
            </ol>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 路线二（数值积分法）：方程两边同时积分，导出梯形法与 Simpson 法</div>
            <p>上述微分法仅利用了局部 1–2 个节点的斜率信息。另一种更为系统的方法是将微分方程 $y'(x)=f(x,y(x))$ 两边在区间上同时积分，借助牛顿-莱布尼茨公式，把微分问题转化为第 6 章熟悉的<strong>数值求积问题</strong>：</p>
            <ul>
              <li><strong>在 $[x_i, x_{i+1}]$ 上积分 + 梯形求积 $\implies$ 梯形法</strong>：
              $$y(x_{i+1}) - y(x_i) = \int_{x_i}^{x_{i+1}} f(x, y(x))\,dx \approx \frac{h}{2}\big[f(x_i,y_i) + f(x_{i+1}, y_{i+1})\big]$$
              几何上等价于取起点斜率与终点斜率的算术平均。利用第 6 章梯形求积余项 $-\dfrac{h^3}{12}g''(\xi)$，其中被积函数 $g(x)=f(x,y(x))=y'(x)$，故 $g''(\xi)=y'''(\xi_i)$，直接得到局部截断误差：
              $$R[y] = -\frac{h^3}{12}y'''(\xi_i) = O(h^3) \implies \textbf{2 阶隐式单步法}$$
              对比可知：同样是 2 阶方法，梯形法的误差系数绝对值 $\left|-\frac{1}{12}\right|$ 仅为中点法 $\frac{1}{3}$ 的四分之一。</li>
              <li><strong>在 $[x_{i-1}, x_{i+1}]$ 上积分 + Simpson 求积 $\implies$ Simpson 法</strong>：
              $$y(x_{i+1}) - y(x_{i-1}) = \int_{x_{i-1}}^{x_{i+1}} f(x, y(x))\,dx \approx \frac{h}{3}\big(f_{i-1} + 4f_i + f_{i+1}\big)$$
              直接套用第 6 章 Simpson 积分余项 $-\dfrac{h^5}{90}g^{(4)}(\xi)$（此处半区间步长 $h=\frac{x_{i+1}-x_{i-1}}{2}$ 恰好吻合），代入 $g=y'$ 立刻得到：
              $$R[y] = -\frac{h^5}{90}y^{(5)}(\xi_i) = O(h^5) \implies \textbf{4 阶隐式两步法}$$</li>
            </ul>
            <p><strong>路线三补充（Taylor 级数法）</strong>：理论上直接展开 $y(x_{i+1}) = y_i + h y'_i + \frac{h^2}{2}y''_i + \cdots + \frac{h^p}{p!}y^{(p)}_i$ 即可构造任意 $p$ 阶单步法，但每次都需对 $f(x,y)$ 逐阶求取繁复的高阶全导数 $y'', y''', y^{(4)}$，对稍复杂的方程而言计算代价过高，故工程上极少直接使用——但它为 9.3 节的 Runge-Kutta 方法提供了核心对标模板。</p>
          </div>

          <details class="pause-think">
            <summary>⏸️ 思考验证：在单步区间 $[x_i, x_{i+1}]$ 上积分可得 2 阶梯形法；若希望在不拉宽积分区间的前提下获得 3 阶、4 阶高精度，应如何构造？</summary>
            <div class="pause-think-body">
              <p><strong>核心在于采用插值型数值求积。</strong>积分区间依然固定在单步 $[x_i, x_{i+1}]$ 上：$y(x_{i+1})-y(x_i)=\int_{x_i}^{x_{i+1}} f(x,y(x))\,dx$，但对被积函数 $f$ 进行高次逼近——<strong>利用已经算出的历史节点 $x_i, x_{i-1}, \dots, x_{i-k}$ 上的斜率值构造高次插值多项式 $P(x)$ 去逼近 $f(x,y(x))$，再将 $P(x)$ 在 $[x_i, x_{i+1}]$ 上积分。</strong></p>
              <p>若插值节点仅包含历史点 $x_i, x_{i-1}, \dots, x_{i-k}$（相当于在 $[x_i, x_{i+1}]$ 上作外推积分），导出的是<strong>显式 Adams（Adams-Bashforth）家族</strong>；若将新节点 $x_{i+1}$ 一并纳入插值（构成内插积分），导出的则是精度更高、稳定性更好的<strong>隐式 Adams（Adams-Moulton）家族</strong>。</p>
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 4 步 · 借用历史点外推/内插积分：Adams 显隐式多步法家族</div>
            <p>顺着上述思路，将“基于历史点插值再积分”写成通用形式（PPT P17–P22）：</p>
            <ul>
              <li><strong>显式 Adams（Adams-Bashforth，$k+1$ 步 $k+1$ 阶）</strong>：用 $x_i, x_{i-1}, \dots, x_{i-k}$ 共 $k+1$ 个历史点做插值，外推积分到 $[x_i, x_{i+1}]$：
              $$y_{i+1} = y_i + \frac{h}{A}\big(b_0 f_i + b_1 f_{i-1} + \cdots + b_k f_{i-k}\big),\qquad R[y] = B_k h^{k+2} y^{(k+2)}(\xi)$$
              <ul>
                <li>$k=0$（1 步 1 阶）：即显式 Euler，$y_{i+1}=y_i+hf_i$，$B_0=\frac{1}{2}$；</li>
                <li>$k=1$（2 步 2 阶，常考）：$y_{i+1}=y_i+\dfrac{h}{2}(3f_i-f_{i-1})$，截断误差系数 $B_1=\dfrac{5}{12}$；</li>
                <li>$k=3$（4 步 4 阶，工程常用 AB4）：$y_{i+1}=y_i+\dfrac{h}{24}(55f_i-59f_{i-1}+37f_{i-2}-9f_{i-3})$，$B_3=\dfrac{251}{720}$。</li>
              </ul></li>
              <li><strong>隐式 Adams（Adams-Moulton，$k$ 步 $k+1$ 阶）</strong>：将新点 $x_{i+1}$ 纳入，用 $x_{i+1}, x_i, \dots, x_{i-k+1}$ 共 $k+1$ 个点插值积分：
              $$y_{i+1} = y_i + \frac{h}{A^*}\big(b_0^* f_{i+1} + b_1^* f_i + \cdots + b_k^* f_{i-k+1}\big),\qquad R[y] = B_k^* h^{k+2} y^{(k+2)}(\xi)$$
              <ul>
                <li>$k=1$（1 步 2 阶）：即梯形法，$y_{i+1}=y_i+\dfrac{h}{2}(f_{i+1}+f_i)$，$B_1^*=-\dfrac{1}{12}$；</li>
                <li>$k=2$（2 步 3 阶，常考）：$y_{i+1}=y_i+\dfrac{h}{12}(5f_{i+1}+8f_i-f_{i-1})$，$B_2^*=-\dfrac{1}{24}$；</li>
                <li>$k=3$（3 步 4 阶，工程常用 AM4）：$y_{i+1}=y_i+\dfrac{h}{24}(9f_{i+1}+19f_i-5f_{i-1}+f_{i-2})$，$B_3^*=-\dfrac{19}{720}$。</li>
              </ul></li>
            </ul>
            <p><strong>💡 核心对比要点（PPT P22 重点结论）：</strong>同样取 $k=3$（均为 4 阶），隐式 AM4 仅需回溯 3 步（$x_i,x_{i-1},x_{i-2}$），比显式 AB4 <strong>少用一步历史节点</strong>；同时比较系数的绝对值可知，显式系数为 $(55, 59, 37, 9)/24$、误差系数为 $\frac{251}{720}$，而隐式系数仅为 $(9, 19, 5, 1)/24$、误差系数仅为 $-\frac{19}{720}$。这充分体现了“内插优于外推”的规律：<strong>同 $k$ 值下，隐式比显式少用一步却同为 $k+1$ 阶，且 $|b_j^*| \lt |b_j|,\; |B_k^*| \lt |B_k|$，舍入误差与截断误差均显著更小。</strong></p>
          </div>

          <div class="callout theorem">
            <div class="callout-title">📌 概念速查：初值问题适定性与核心术语（PPT P2–P5, P25）</div>
            <ul>
              <li><strong>定理 9.0.1（存在唯一性）</strong>：$f(x,y)$ 连续且对 $y$ 满足 <strong>Lipschitz 条件</strong> $|f(x,y)-f(x,\bar{y})|\le L|y-\bar{y}|$ $\implies$ 初值问题 $y'=f(x,y),\; y(a)=y_0$ 存在唯一连续可微解。</li>
              <li><strong>定义 9.1.1（局部截断误差）</strong>：在局部化假定（前面步无误差 $y_i=y(x_i),\dots$）下，$R[y]=y(x_{i+1})-y_{i+1}$。</li>
              <li><strong>$p$ 阶方法</strong>：局部截断误差 $R[y] = O(h^{p+1})$（相应总体截断误差为 $O(h^p)$），<strong>切记阶数差 1！</strong></li>
              <li><strong>单步法 vs 多步法</strong>：只用 $y_i$ 算 $y_{i+1}$ 为单步法；用到 $y_i, y_{i-1},\dots,y_{i-k}\;(k \gt 0)$ 为多步法（精度高、计算量相当，但需用高阶单步法如 RK4 算“表头”初值）。</li>
              <li><strong>显式法 vs 隐式法</strong>：右端不含 $f_{i+1}$ 为显式；含 $f(x_{i+1},y_{i+1})$ 需解方程（简单迭代/牛顿迭代/预估校正）为隐式（稳定性远好于显式）。</li>
            </ul>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 考场速记框：五大基本公式 + Adams 显隐式必背表（PPT P4–P22 + 总结 P27–P28）</div>
            <table class="data-table">
              <thead><tr><th>方法名称</th><th>计算公式</th><th>局部截断误差 $R[y]$</th><th>阶数与类型</th></tr></thead>
              <tbody>
                <tr><td><strong>Euler（折线法）</strong></td><td>$y_{i+1}=y_i+hf(x_i,y_i)$</td><td>$+\dfrac{h^2}{2}y''(\xi_i)=O(h^2)$</td><td>1 阶显式单步</td></tr>
                <tr><td><strong>后退 Euler</strong></td><td>$y_{i+1}=y_i+hf(x_{i+1},y_{i+1})$</td><td>$-\dfrac{h^2}{2}y''(\xi_i)=O(h^2)$</td><td>1 阶隐式单步</td></tr>
                <tr><td><strong>中点法</strong></td><td>$y_{i+1}=y_{i-1}+2hf(x_i,y_i)$</td><td>$+\dfrac{h^3}{3}y'''(\xi_i)=O(h^3)$</td><td>2 阶显式两步</td></tr>
                <tr><td><strong>梯形法</strong></td><td>$y_{i+1}=y_i+\dfrac{h}{2}[f(x_i,y_i)+f(x_{i+1},y_{i+1})]$</td><td>$-\dfrac{h^3}{12}y'''(\xi_i)=O(h^3)$</td><td>2 阶隐式单步</td></tr>
                <tr><td><strong>Simpson 法</strong>（总结 P33 填空！）</td><td>$y_{i+1}=y_{i-1}+\dfrac{h}{3}[f_{i-1}+4f_i+f_{i+1}]$</td><td>$-\dfrac{h^5}{90}y^{(5)}(\xi_i)=O(h^5)$</td><td>4 阶隐式两步</td></tr>
              </tbody>
            </table>
            <p style="margin-top:8px;"><strong>Adams 家族高频记忆点（PPT P17–P22）</strong>：</p>
            <ul>
              <li><strong>显式 Adams（$k+1$ 步 $k+1$ 阶）</strong>：$k=1$：$y_{i+1}=y_i+\frac{h}{2}(3f_i-f_{i-1})\;(B_1=\frac{5}{12})$；$k=3$（4 阶）：$y_{i+1}=y_i+\frac{h}{24}(55f_i-59f_{i-1}+37f_{i-2}-9f_{i-3})$。</li>
              <li><strong>隐式 Adams（$k$ 步 $k+1$ 阶）</strong>：$k=2$（3 阶）：$y_{i+1}=y_i+\frac{h}{12}(5f_{i+1}+8f_i-f_{i-1})\;(B_2^*=-\frac{1}{24})$；$k=3$（4 阶）：$y_{i+1}=y_i+\frac{h}{24}(9f_{i+1}+19f_i-5f_{i-1}+f_{i-2})$。</li>
              <li><strong>红字对比铁律</strong>：同 $k$ 值下，隐式少用一步却同阶，且 $|b_j^*| \lt |b_j|,\; |B_k^*| \lt |B_k|$，误差更小！</li>
            </ul>
          </div>`
      },
      {
        id: 'ch9-s2',
        title: '9.1.3 待定系数法（统一公式 9.1.25）与预测-校正方法（★ 卷三压轴 7 分大题！）',
        tier: 'core',
        pptRange: 'PPT P28–P39, P49–P54 + 总结 P28, P30',
        intuition: R`所有线性多步法均可纳入统一模板 $y_{i+1}=\sum_{j=0}^k \alpha_j y_{i-j} + h\sum_{j=-1}^k \beta_j f_{i-j}$。考场求解待定系数 $a,b,c$ 时无需逐项展开 Taylor 级数——<strong>直接设 $x_i=0$，将 $y(x)=1, x, x^2, x^3\dots$ 依次代入令误差为 0</strong>，既快捷又不易出错；面对难解的隐式公式，则采用“显式预估 + 隐式校正”，并利用两者之差反推主误差项，实现“预估-修正-校正-改进”四步提精。`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">🧭 核心方法：线性多步法统一模板与隐式方程的预测-校正策略</div>
            <p>前面推导出的 5 个经典公式与两类 Adams 家族形式各异，但它们并非彼此孤立，也无需每次都重新构造插值多项式并求积分。从代数结构上看，无论是 Euler、梯形、Simpson 还是 Adams 公式，本质上都是对历史节点处的<strong>函数值 $y_{i-j}$</strong> 与<strong>斜率值 $f_{i-j}$</strong> 作线性组合。</p>
            <p>本节聚焦两大核心任务：第一，建立线性多步法统一模板，并掌握高效求解待定系数的<strong>多项式代入法</strong>；第二，攻克隐式公式右端含未知数 $y_{i+1}$ 的求解难题，深入剖析<strong>“显式预估 + 隐式校正”四步联动机制</strong>如何兼顾高精度与低计算成本。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 线性多步法大一统：统一公式（9.1.25）</div>
            <p>将前述全部经典格式归结为统一表达式，即 PPT 重点标出的<strong>一般线性 $k+1$ 步法统一公式（式 9.1.25）</strong>：
            $$y_{i+1} = \sum_{j=0}^k \alpha_j y_{i-j} + h\sum_{j=-1}^k \beta_j f_{i-j} \qquad (9.1.25)$$</p>
            <p>由下标结构即可直接判别公式属性：
            <ul>
              <li>看历史步数 $k$：$k=0$ 时右端只用到 $y_i$，称为<strong>单步法</strong>；$k \gt 0$ 时用到了 $y_{i-1},\dots,y_{i-k}$，称为<strong>多步法</strong>。</li>
              <li>看领头系数 $\beta_{-1}$：当 $j=-1$ 时对应项为 $h\beta_{-1} f_{i+1}$。因此 <strong>$\beta_{-1}=0$ 为显式法，$\beta_{-1}\neq 0$ 为隐式法</strong>。</li>
              <li>核对特例：Euler 为 $\alpha_0=1,\beta_0=1$；中点法为 $\alpha_1=1,\beta_0=2$；Simpson 法为 $\alpha_1=1,\beta_{-1}=\frac{1}{3},\beta_0=\frac{4}{3},\beta_1=\frac{1}{3}$——均包含在式 (9.1.25) 之中。</li>
            </ul></p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 关键技巧：多项式代入法 vs Taylor 展开，为何完全等价却高效数倍？</div>
            <p>面对含有待定系数 $a,b,c$ 的线性多步法（如 $y_{i+1}=ay_i+by_{i-1}+h(cf_{i+1}+df_i)$），要求确定系数以使方法达到最高阶并写出局部截断误差时，若直接对每一项 $y(x_i\pm jh)$ 和 $y'(x_i\pm jh)$ 进行 Taylor 展开，繁杂的阶乘分母与符号极易引发计算失误。</p>
            <p>与第 6 章的代数精度思想一脉相承，可以采用更为高效的<strong>多项式代入法</strong>。其与 Taylor 展开完全等价的数学依据在于考察局部截断误差泛函：
            $$R[y] = y(x_{i+1}) - \sum_{j=0}^k \alpha_j y(x_{i-j}) - h\sum_{j=-1}^k \beta_j y'(x_{i-j})$$
            将 $y(x)$ 在 $x_i$ 处作 Taylor 展开 $y(x) = \sum_{m=0}^p \frac{y^{(m)}(x_i)}{m!}(x-x_i)^m + \frac{y^{(p+1)}(\xi)}{(p+1)!}(x-x_i)^{p+1}$。由于 $R[\cdot]$ 是<strong>线性算子</strong>，逐项作用后可得：
            $$R[y] = \sum_{m=0}^p \frac{y^{(m)}(x_i)}{m!} R\big[(x-x_i)^m\big] + \frac{y^{(p+1)}(\xi)}{(p+1)!} R\big[(x-x_i)^{p+1}\big]$$
            由此可见，<strong>由于平移不改变误差结构，可直接令 $x_i = 0$（于是 $x_{i+1}=h,\; x_{i-1}=-h,\; x_{i-2}=-2h$）</strong>，则“Taylor 展开到 $h^p$ 项系数全为 0”完全等价于<strong>将单项式 $y(x)=1,\; x,\; x^2,\; \dots,\; x^p$ 依次代入，令 $R[x^m]=0$</strong>。</p>
            <p>同样简洁的是求局部截断误差：解出系数后，代入下一幂次 $y(x)=x^{p+1}$ 算出首个非零值 $R[x^{p+1}] = C h^{p+1} \neq 0$，除以 $(p+1)!$ 即得最终结果：
            $$R[y] = \frac{C}{(p+1)!}\, h^{p+1} y^{(p+1)}(\xi)$$
            <strong>💡 实用技巧</strong>：代入 $y=x^m$ 时可先令 $h=1$ 求解纯数值方程组（解出 $\alpha,\beta$ 与纯数 $C$），最后再补回因子 $h^{p+1}$，免去反复抄写字母 $h$，显著提升手算速度与准确率。</p>
          </div>

          <details class="pause-think">
            <summary>⏸️ 思考验证：在多项式代入法中，$R[1]=0$ 与 $R[x]=0$ 分别对应式 (9.1.25) 系数的哪两条基本恒等式（可用于快速验算系数是否正确）？</summary>
            <div class="pause-think-body">
              <p>代入 $y(x)=1$（$y'=0$）：$R[1] = 1 - \sum_{j=0}^k \alpha_j = 0 \implies \mathbf{\sum_{j=0}^k \alpha_j = 1}$（所有 $y$ 的历史系数之和必为 $1$）。</p>
              <p>代入 $y(x)=x$（$y'=1$，$x_i=0$，故 $x_{i-j}=-jh$）：$R[x] = h - \sum_{j=0}^k \alpha_j(-jh) - h\sum_{j=-1}^k \beta_j = h\left(1 + \sum_{j=0}^k j\alpha_j - \sum_{j=-1}^k \beta_j\right) = 0 \implies \mathbf{\sum_{j=-1}^k \beta_j = 1 + \sum_{j=0}^k j\alpha_j}$。</p>
              <p>例如验证 Simpson 法 $y_{i+1}=y_{i-1}+\frac{h}{3}(f_{i-1}+4f_i+f_{i+1})$：$\alpha_1=1$（系数和为 $1$），左端 $\sum\beta_j=\frac{1+4+1}{3}=2$，右端 $1+1\times\alpha_1=2$，两条恒等式均成立，可用于快速校验待定系数结果。</p>
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 破解隐式难题：预测-校正（PECE）思想与 Heun 方法</div>
            <p>考察隐式公式（如梯形法 $y_{i+1}=y_i+\frac{h}{2}[f(x_i,y_i)+f(x_{i+1},y_{i+1})]$）。它兼具 2 阶精度与优良稳定性，主要代价在于右端含有未知数 $y_{i+1}$。当 $f$ 为非线性函数（如 $\sin y$ 或 $y^2$）时，每推进一度均需迭代求解非线性方程，计算量较大。</p>
            <p>经典的折中策略是<strong>“显式预估，隐式校正”</strong>——即<strong>预测-校正方法（Predictor-Corrector）</strong>。以最基础的组合（显式 Euler + 梯形法）为例：</p>
            <ol style="margin:6px 0 6px;padding-left:20px;">
              <li><strong>预测（P）</strong>：先用显式 Euler 快速给出粗略预估值 $p_{i+1} = y_i + h f(x_i, y_i)$；</li>
              <li><strong>校正（C）</strong>：以 $p_{i+1}$ 替代未知的 $y_{i+1}$，代入梯形公式右端计算校正值：
              $$y_{i+1} = y_i + \frac{h}{2}\Big[f(x_i, y_i) + f(x_{i+1}, p_{i+1})\Big]$$</li>
            </ol>
            <p>这正是重点要求的 <strong>Heun 方法（改进欧拉法）</strong>。它彻底规避了隐式方程求解，却完整保留了 <strong>2 阶精度</strong>，并且既可视为预测-校正法，也可视为 9.3 节中的 2 级 2 阶 Runge-Kutta 法。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 4 步 · 从“两步”升级到“四步”：预估-修正-校正-改进中的加权系数推导</div>
            <p>在学习 PPT P53–P54 的修正 Hamming 公式时，其中的加权系数 $\frac{112}{121}$ 与 $-\frac{9}{121}$ 常令人费解。下面以 2 阶的 <strong>AB2 + 梯形法</strong> 组合为例进行完整推导，即可揭示所有四步预测-校正公式系数构造的统一规律。</p>
            <p>前提条件：<strong>预估公式与校正公式必须同阶</strong>。以 AB2（2 阶显式）搭档梯形法（2 阶隐式）为例：</p>
            <ul>
              <li>AB2 预估误差：$y(x_{i+1}) - p_{i+1} \approx +\dfrac{5}{12}h^3 y'''$</li>
              <li>梯形校正误差：$y(x_{i+1}) - c_{i+1} \approx -\dfrac{1}{12}h^3 y'''$</li>
            </ul>
            <p><strong>关键一步——两式相减，消去未知的精确解 $y(x_{i+1})$：</strong>
            $$c_{i+1} - p_{i+1} = \big[y(x_{i+1})-p_{i+1}\big] - \big[y(x_{i+1})-c_{i+1}\big] \approx \left(\frac{5}{12} - \left(-\frac{1}{12}\right)\right)h^3 y''' = \frac{6}{12}h^3 y'''$$
            由此可见，<strong>可直接计算得到的差值 $c_{i+1}-p_{i+1}$ 正比于未知的主截断误差项 $h^3 y'''$</strong>。按比例回代即可给出两个误差的实时估计：
            <ul>
              <li>预估误差 $y(x_{i+1}) - p_{i+1} \approx \dfrac{5/12}{6/12}(c_{i+1}-p_{i+1}) = \mathbf{+\dfrac{5}{6}(c_{i+1}-p_{i+1})}$；</li>
              <li>校正误差 $y(x_{i+1}) - c_{i+1} \approx \dfrac{-1/12}{6/12}(c_{i+1}-p_{i+1}) = \mathbf{-\dfrac{1}{6}(c_{i+1}-p_{i+1})}$。</li>
            </ul></p>
            <p>由此自然构成完整的<strong>四步联动格式（预估-修正-校正-改进）</strong>：
            ① 用显式公式计算预估值 $p_{i+1}$；② 借助上一步的差值 $(c_i-p_i)$ 先将预估值修正为 $m_{i+1}=p_{i+1}+\frac{5}{6}(c_i-p_i)$；③ 将 $m_{i+1}$ 代入隐式公式算出校正值 $c_{i+1}$；④ 扣除当前步的校正误差估计，得到最终改进值 $y_{i+1}=c_{i+1}-\frac{1}{6}(c_{i+1}-p_{i+1})$。</p>
            <p><strong>同理应用于修正 Hamming 法（PPT P53–P54）即可完全贯通：</strong>Milne 预估误差为 $+\frac{14}{45}h^5y^{(5)}=+\frac{112}{360}h^5y^{(5)}$，Hamming 校正误差为 $-\frac{1}{40}h^5y^{(5)}=-\frac{9}{360}h^5y^{(5)}$，二者之差为 $\frac{121}{360}$，因此预估修正系数必然为 <strong>$+\frac{112}{121}$</strong>，最终改进系数必然为 <strong>$-\frac{9}{121}$</strong>，完全源自严格的误差消元推导。</p>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 考场速记框：统一线性多步法（式 9.1.25）与待定系数法模板（PPT P29–P37）</div>
            $$y_{i+1} = \sum_{j=0}^k \alpha_j y_{i-j} + h\sum_{j=-1}^k \beta_j f_{i-j} \qquad (9.1.25)$$
            <ul>
              <li>$k=0$ 为单步法，$k \gt 0$ 为多步法；$\beta_{-1}=0$ 为显式，$\beta_{-1}\neq 0$ 为隐式。</li>
              <li><strong>考场超快求法（多项式代入法，比 Taylor 展开快 3 倍！）</strong>：取 $x_i=0$（故 $x_{i+1}=h,\; x_{i-1}=-h$），定义泛函 $R[y]=y(h)-\sum\alpha_j y(-jh)-h\sum\beta_j y'(-jh)$。依次代入 $y(x)=1, x, x^2, \dots, x^p$ 令 $R[x^m]=0$ 解出待定系数；若首个非零为 $R[x^{p+1}]=C h^{p+1}\neq 0$，则方法为 <strong>$p$ 阶</strong>，局部截断误差为：
                $$R[y] = \frac{C}{(p+1)!}\, h^{p+1} y^{(p+1)}(\xi)$$</li>
              <li><strong>秒验口诀</strong>：$\sum_{j=0}^k\alpha_j=1$，且 $\sum_{j=-1}^k\beta_j = 1 + \sum_{j=0}^k j\alpha_j$（前两式不成立一定算错了！）。</li>
            </ul>
          </div>

          <div class="callout theorem">
            <div class="callout-title">📌 四大经典预测-校正方法速览（PPT P49–P54 + 总结 P30）</div>
            <ul>
              <li><strong>1. Heun 方法（改进欧拉法 / 预估-校正，2 阶，标红！）</strong>：
                $$\begin{cases} p_{i+1} = y_i + h f(x_i, y_i) & (\text{Euler 预测}) \\ y_{i+1} = y_i + \dfrac{h}{2}[f(x_i, y_i) + f(x_{i+1}, p_{i+1})] & (\text{梯形校正}) \end{cases}$$</li>
              <li><strong>2. ABM4（4 阶 Adams 预测-校正）</strong>：用 $k=3$ 显式 Adams 预测 $p_{i+1}$，代入 $k=3$ 隐式 Adams 校正 $y_{i+1}$（若做四步修正，系数为 $+\frac{251}{270}$ 与 $-\frac{19}{270}$）。</li>
              <li><strong>3. Milne-Simpson（4 阶，式 9.1.32）</strong>：
                $$\begin{cases} p_{i+1} = y_{i-3} + \dfrac{4h}{3}(2f_{i-2}-f_{i-1}+2f_i) \\ y_{i+1} = y_{i-1} + \dfrac{h}{3}[f_{i-1}+4f_i+f(x_{i+1},p_{i+1})] \end{cases}$$</li>
              <li><strong>4. 修正 Hamming 预估-校正（4 阶，PPT P53–P54）</strong>：Milne 预估 $p_{i+1}$ $\to$ 修正预估 $m_{i+1}=p_{i+1}+\frac{112}{121}(c_i-p_i)$（注：或用 $y_i-p_i$ 形式）$\to$ Hamming 校正 $c_{i+1}$ $\to$ 终改进 $y_{i+1}=c_{i+1}-\frac{9}{121}(c_{i+1}-p_{i+1})$。</li>
            </ul>
          </div>`,
        derivation: {
          title: '分步详细推导：多项式代入法推 2 阶 Adams-Bashforth + 合成四步预估-修正-校正-改进公式',
          steps: [
            {
              label: '第 1 步 · 写出待定模板并设中心点 $x_i=0$',
              body: R`欲构造 2 步显式 Adams 公式：$y_{i+1} = y_i + h(\beta_0 f_i + \beta_1 f_{i-1})$。取 $x_i=0$，则 $x_{i+1}=h,\; x_{i-1}=-h$，写出局部截断误差泛函：
              $$R[y] = y(h) - y(0) - h\big[\beta_0 y'(0) + \beta_1 y'(-h)\big]$$`
            },
            {
              label: R`第 2 步 · 依次代入 $y=1,\; x,\; x^2$ 速解系数 $\beta_0, \beta_1$`,
              body: R`<ul>
                <li>代 $y=1$（$y'=0$）：$R[1] = 1 - 1 - 0 = 0$（自动满足）；</li>
                <li>代 $y=x$（$y'=1$）：$R[x] = h - 0 - h(\beta_0 + \beta_1) = 0 \implies \beta_0 + \beta_1 = 1$；</li>
                <li>代 $y=x^2$（$y'=2x$）：$R[x^2] = h^2 - 0 - h\big(\beta_0\cdot 0 + \beta_1(-2h)\big) = h^2(1 + 2\beta_1) = 0 \implies \beta_1 = -\dfrac{1}{2}$。</li>
              </ul>
              回代得 $\beta_0 = \dfrac{3}{2}$，于是 2 阶显式 Adams 公式（AB2）出炉：
              $$y_{i+1} = y_i + \frac{h}{2}\big(3f_i - f_{i-1}\big)$$`
            },
            {
              label: '第 3 步 · 代入下一幂次 $y=x^3$，除以 $3!$ 秒出截断误差',
              body: R`将 $y=x^3$（$y'=3x^2$，故 $y'(0)=0,\; y'(-h)=3h^2$）代入已定型的泛函：
              $$R[x^3] = h^3 - 0 - h\left(\frac{3}{2}\cdot 0 - \frac{1}{2}\cdot 3h^2\right) = h^3 + \frac{3}{2}h^3 = \frac{5}{2}h^3 \neq 0$$
              首个非零幂次是 $3$，说明 AB2 为 <strong>2 阶方法</strong>，除以 $3!=6$ 立得局部截断误差：
              $$R_{\mathrm{AB2}}[y] = \frac{5/2}{3!}\,h^3 y'''(\xi_1) = +\frac{5}{12}h^3 y'''(\xi_1)$$`
            },
            {
              label: '第 4 步 · 将 AB2 与同为 2 阶的梯形法误差相减，消去真解 $y(x_{i+1})$',
              body: R`拿 AB2 作预估 $p_{i+1}$，梯形法作校正 $c_{i+1}$，两者的主截断误差分别为：
              $$\begin{cases} y(x_{i+1}) - p_{i+1} \approx +\dfrac{5}{12}h^3 y''' \\ y(x_{i+1}) - c_{i+1} \approx -\dfrac{1}{12}h^3 y''' \end{cases}$$
              两式相减消去未知真解 $y(x_{i+1})$：
              $$c_{i+1} - p_{i+1} \approx \left(\frac{5}{12} + \frac{1}{12}\right)h^3 y''' = \frac{1}{2}h^3 y''' \implies h^3 y''' \approx 2(c_{i+1} - p_{i+1})$$
              代回误差式立刻算出两个误差估计：预估误差 $\approx +\dfrac{5}{6}(c_{i+1}-p_{i+1})$，校正误差 $\approx -\dfrac{1}{6}(c_{i+1}-p_{i+1})$！`
            },
            {
              label: '第 5 步 · 组装成完整的“预估-修正-校正-改进”四步联动格式',
              body: R`在假定 $h^3 y'''$ 相邻步变化很慢的前提下，用上一步的差值 $(c_i-p_i)$ 提前修正本步预估值，再用本步差值 $(c_{i+1}-p_{i+1})$ 消除校正误差，四步公式一气呵成：
              $$\begin{cases}
              p_{i+1} = y_i + \dfrac{h}{2}(3f_i - f_{i-1}) & \text{(1. 预估 P)} \\
              m_{i+1} = p_{i+1} + \dfrac{5}{6}(c_i - p_i) & \text{(2. 修正 M)} \\
              c_{i+1} = y_i + \dfrac{h}{2}\big[f_i + f(x_{i+1}, m_{i+1})\big] & \text{(3. 校正 C)} \\
              y_{i+1} = c_{i+1} - \dfrac{1}{6}(c_{i+1} - p_{i+1}) & \text{(4. 改进 E)}
              \end{cases}$$
              （同样套路套到 Milne 与 Hamming 上，分子分母正好就是 $\frac{112}{121}$ 与 $-\frac{9}{121}$！）`
            }
          ]
        }
      },
      {
        id: 'ch9-s3',
        title: '9.2 误差积累、收敛性与绝对稳定性 / 稳定域（PPT P40–P48）',
        tier: 'core',
        pptRange: 'PPT P40–P48 + 总结 P29',
        intuition: R`前面一直在谈“单步走偏了多少”（局部截断误差），但真正要命的是<strong>历史误差会不会像滚雪球一样越滚越大</strong>！把算法丢进最简单的衰减试金石方程 $y'=\lambda y\;(\mathrm{Re}(\lambda) \lt 0)$，看每走一步解是被放大了还是衰减了——要求特征多项式全部根都在单位圆内 $|\xi_j| \lt 1$，这就是“绝对稳定域”的全部秘密！`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 问题引入：为何具有 2 阶精度的中点法在数值计算中会出现剧烈震荡发散？</div>
            <p>本节揭示数值微分方程中最具颠覆性的现象之一：从形式上看，中点法 $y_{i+1}=y_{i-1}+2hf_i$ 兼具显式格式、每步仅需一次函数求值以及 $O(h^3)$ 局部截断误差（2 阶精度）等显著优势，似乎全面优于 1 阶显式 Euler 法。</p>
            <p>然而，若用中点法数值求解最简单的衰减方程 $y'=-y,\; y(0)=1$（精确解 $e^{-x}$ 平滑衰减至 $0$），实验结果却令人意外：<strong>无论步长 $h$ 取得多小，随着步数推进，数值解都会迅速出现剧烈的正负交替锯齿震荡并趋于 $\pm\infty$。</strong>为何一个满足相容性且达 2 阶精度的公式会如此脆弱？下面借助标准试验方程对五大经典格式逐一展开稳定性分析，剖析放大因子与“寄生根”的作用机制。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 单步法全程误差（TH 9.2.1）与“步长不是越小越好”的真相</div>
            <p>先看单步法 $y_{i+1}=y_i+h\varphi(x_i,y_i,h)$ 走完全程后，到底攒了多少总体误差 $e_i = y(x_i) - y_i$？除了每一步自带的局部截断误差（设上界 $cM_{p+1}h^{p+1}$），计算机每一步还会带入一点点浮点<strong>舍入误差</strong>（设上界 $\eta$）。当增量函数 $\varphi$ 对 $y$ 满足 Lipschitz 条件时，<strong>定理 9.2.1（单步法全程误差估计）</strong>给出了著名不等式：
            $$|e_i| \le |e_0|e^{L(x_i-a)} + \big(e^{L(x_i-a)} - 1\big)\left(\frac{cM_{p+1}h^p}{L} + \frac{\eta}{hL}\right)$$</p>
            <p>盯住括号里那两项，一升一降，讲透了数值计算最深刻的矛盾：
            <ul>
              <li>第一项 $\dfrac{cM_{p+1}}{L}h^p$ 是<strong>截断误差积累</strong>：$h$ 越小它越小（若忽略舍入误差 $\eta=0$ 且初值无误 $e_0=0$，当 $h\to 0$ 时 $|e_i|\to 0$，这就是<strong>定理 9.2.2：显式单步法一致收敛于真解</strong>）；</li>
              <li>第二项 $\dfrac{\eta}{hL}$ 是<strong>舍入误差积累</strong>：步长 $h$ 在<strong>分母</strong>上！$h$ 缩得太小，步数 $N=\frac{b-a}{h}$ 暴增，舍入误差越攒越大！所以实际计算时，<strong>步长 $h$ 绝不是越小越好</strong>，而是存在一个截断与舍入平衡的最优步长！</li>
            </ul></p>
            <p><strong>顺带厘清“数值三件套”——相容性、稳定性、收敛性</strong>：
            ① <strong>相容性</strong>：公式至少要靠谱，要求局部截断误差 $R[y]=o(h)$（即阶数 $p\ge 1$），说明步长趋于 0 时差分方程真的退化回原微分方程；
            ② <strong>稳定性</strong>：算法计算过程中引入的微小扰动（初值误差或舍入误差）不会随步数推进被失控放大；
            ③ <strong>收敛性</strong>（最终目的）：固定 $x_i$，当 $h\to 0$ 时 $y_i \to y(x_i)$。数值分析核心哲理就是 <strong>相容性 + 稳定性 $\iff$ 收敛性</strong>！</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 绝对稳定性体检：把方法塞进试验方程 $y'=\lambda y\;(\mathrm{Re}(\lambda) \lt 0)$</div>
            <p>上面说的收敛性是研究“$h\to 0$ 的极限情况”，可真正在电脑上算题时，<strong>步长 $h$ 只能取一个有限大的正数</strong>！这时候误差会不会炸？我们把待检方法塞进一个标准“试金石”——<strong>Dahlquist 试验方程</strong>：
            $$y' = \lambda y, \qquad \mathrm{Re}(\lambda) \lt 0 \quad (\text{考试常考实数 } \lambda \lt 0)$$
            它的真解是 $y(x)=y_0 e^{\lambda x}$，因为 $\mathrm{Re}(\lambda) \lt 0$，真解应该乖乖单调衰减趋于 $0$。那么我们的数值解 $y_i$ 在<strong>固定步长 $h$</strong> 下，随着 $i\to\infty$ 也必须跟着衰减趋于 $0$，这就叫<strong>绝对稳定</strong>！</p>
            <p>将无量纲组合记作 <strong>$\bar{h} = \lambda h$</strong>（当 $\lambda \lt 0,\; h \gt 0$ 时，$\bar{h} \lt 0$ 落在负实轴上）。将前三种单步法依次代入试验方程，可直接求得各自的放大因子与绝对稳定域：</p>
            <ol style="margin:6px 0 6px;padding-left:20px;">
              <li><strong>显式 Euler</strong>：$y_{i+1} = y_i + h(\lambda y_i) = (1 + \bar{h}) y_i \implies y_i = (1+\bar{h})^i y_0$。<br/>
              放大因子就是 $E(\bar{h})=1+\bar{h}$！要让 $y_i\to 0$，必须满足 <strong>$|1+\bar{h}| \lt 1$</strong>！在复平面上是以 $(-1,0)$ 为圆心、半径为 $1$ 的开圆盘；落在实轴上就是 <strong>$-2 \lt \bar{h} \lt 0$</strong>（即步长必须满足 $0 \lt h \lt \frac{2}{|\lambda|}$，迈大一步立马爆炸！）。</li>
              <li><strong>后退 Euler</strong>：$y_{i+1} = y_i + h(\lambda y_{i+1}) \implies (1-\bar{h})y_{i+1} = y_i \implies y_{i+1} = \dfrac{1}{1-\bar{h}} y_i$。<br/>
              要让放大因子满足 $\left|\dfrac{1}{1-\bar{h}}\right| \lt 1$，也就是 $|1-\bar{h}| \gt 1$！只要 $\mathrm{Re}(\bar{h}) \lt 0$，实部 $1-\mathrm{Re}(\bar{h}) \gt 1$，条件<strong>永远成立</strong>！整个左半复平面全在安全区内——这就是<strong>无条件绝对稳定（A-稳定）</strong>！步长多大都不会炸！</li>
              <li><strong>梯形法</strong>：$y_{i+1} = y_i + \dfrac{h}{2}(\lambda y_i + \lambda y_{i+1}) \implies y_{i+1} = \dfrac{1+\bar{h}/2}{1-\bar{h}/2} y_i$。<br/>
              检验 $\left|\dfrac{1+\bar{h}/2}{1-\bar{h}/2}\right| \lt 1$：复平面上点 $\bar{h}/2$ 到 $-1$ 的距离小于到 $+1$ 的距离，充要条件正好是 <strong>$\mathrm{Re}(\bar{h}) \lt 0$</strong>！整个左半复平面也是完全绝对稳定！</li>
            </ol>
          </div>

          <details class="pause-think">
            <summary>⏸️ 思考验证：对比显式 Euler 与后退 Euler，如何从绝对稳定域的角度解释“求解刚性方程（$|\lambda|$ 极大，如 $\lambda = -1000$）时工程上往往必须采用隐式方法”？</summary>
            <div class="pause-think-body">
              <p>因为若 $\lambda = -1000$，显式 Euler 的绝对稳定区间 $(-2,0)$ 迫使步长必须严格满足 $h \lt \frac{2}{1000} = 0.002$——即便精确解早已衰减为平直的零线，步长稍取 $0.003$ 便会迅速发散溢出；而<strong>后退 Euler 和梯形法的稳定域覆盖整个左半复平面</strong>，无论 $|\lambda|$ 多大，均可仅按精度需求选取较大步长而不会发生数值失稳。</p>
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 多步法的特征多项式 $\pi(\xi,\bar{h})$ 与“中点法寄生根”剖析</div>
            <p>单步法是一阶递推，只有一个放大因子；对于一般线性多步法 $\sum_{j=0}^k \alpha_j y_{i-j} + h\sum_{j=0}^k \beta_j f_{i-j} = 0$（注意教材记号中将 $y_{i+1}$ 移项统一写法），代入 $f=\lambda y$ 并设试探解 $y_i = \xi^i$，即得关于 $\xi$ 的代数方程——<strong>特征方程</strong>：
            $$\pi(\xi, \bar{h}) = \rho(\xi) + \bar{h}\sigma(\xi) = 0$$
            通解为各个特征根幂次的线性组合 $y_i = c_1\xi_1^i + c_2\xi_2^i + \cdots$。只要有<strong>任何一个根</strong>超出单位圆（$|\xi_j| \ge 1$），即便其系数 $c_j$ 最初仅为 $10^{-16}$ 的浮点舍入误差，经过若干步推进后也会指数级放大并淹没真解。因此<strong>绝对稳定域</strong>的充要条件极为明确：<strong>特征方程 $\pi(\xi,\bar{h})=0$ 的全部根均满足 $|\xi_j| \lt 1$</strong>。</p>
            <p>现在检验<strong>中点法</strong>。将 $y'=\lambda y$ 代入 $y_{i+1} = y_{i-1} + 2h f_i$，得 $y_{i+1} - 2\bar{h}y_i - y_{i-1} = 0$，特征方程为：
            $$\pi(\xi, \bar{h}) = \xi^2 - 2\bar{h}\xi - 1 = 0$$
            无需展开求根公式，直接应用韦达定理即可得：<strong>两根之积 $\xi_1 \xi_2 = -1$</strong>。</p>
            <p>结论立判：两根乘积的绝对值为 $1$，因而<strong>绝不可能同时满足 $|\xi_1| \lt 1$ 与 $|\xi_2| \lt 1$</strong>！其中主根 $\xi_1 = \bar{h} + \sqrt{1+\bar{h}^2} \approx e^{\bar{h}}$ 位于 $(0,1)$ 内忠实逼近真解，而另一个因用“两步法求解一阶方程”额外引入的<strong>寄生根</strong> $\xi_2 = \bar{h} - \sqrt{1+\bar{h}^2} = -1/\xi_1 \lt -1$，其绝对值恒大于 $1$ 且带负号。每推进一步，寄生分量便交替变号并按 $|\xi_2| \gt 1$ 放大，这正是<strong>中点法对任何实数 $\bar{h}$ 均不绝对稳定</strong>（绝对稳定域在负实轴为空集）的根本原因——通过下方交互实验选择“中点法”，可直观观察到平滑衰减曲线逐渐演变为锯齿发散的过程。</p>
          </div>

          <div class="callout theorem">
            <div class="callout-title">📌 单步法全程误差（TH 9.2.1）与收敛性（TH 9.2.2）（PPT P40–P43）</div>
            <ul>
              <li>单步法 $y_{i+1}=y_i+h\varphi(x_i,y_i,h)$ 满足 Lipschitz 条件时，全程误差 $|e_i| \le |e_0|e^{L(x_i-a)}+(e^{L(x_i-a)}-1)\left(\frac{cM_{p+1}h^p}{L}+\frac{\eta}{hL}\right)$。</li>
              <li><strong>两大结论</strong>：① 截断误差随 $h$ 减小而减小，但舍入误差 $\frac{\eta}{hL}$ 随 $h$ 减小而<strong>增大</strong>，故步长 $h$ 不宜过小；② 无舍入误差时显式单步法一致收敛于真解（TH 9.2.2）。</li>
            </ul>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 考场速记框：绝对稳定性、特征多项式与五大方法绝对稳定域表（PPT P44–P48 + 总结 P29）</div>
            <p>对典型试验方程 $y'=\lambda y\;(\mathrm{Re}(\lambda) \lt 0)$，记 $\bar{h}=\lambda h$。线性多步法特征多项式为 $\pi(\xi,\bar{h})=\rho(\xi)+\bar{h}\sigma(\xi)$。</p>
            <p><strong>绝对稳定域定理（灰框必背）</strong>：使特征方程 $\pi(\xi,\bar{h})=0$ 的<strong>全部根满足 $|\xi_j| \lt 1$</strong> 的 $\bar{h}$ 的全体集合，称为该方法的<strong>绝对稳定域</strong>（与负实轴交集为绝对稳定区间）。</p>
            <table class="data-table">
              <thead><tr><th>方法名称</th><th>特征方程 $\pi(\xi,\bar{h})=0$</th><th>绝对稳定域 / 实轴稳定区间</th><th>考场高频考点</th></tr></thead>
              <tbody>
                <tr><td><strong>Euler</strong></td><td>$\xi - 1 - \bar{h} = 0$</td><td>$|1+\bar{h}| \lt 1$，实轴 <strong>$(-2, 0)$</strong></td><td>条件稳定，步长 $h \lt 2/|\lambda|$</td></tr>
                <tr><td><strong>后退 Euler</strong></td><td>$\xi - 1 - \bar{h}\xi = 0$</td><td>$\left|\frac{1}{1-\bar{h}}\right| \lt 1$，含<strong>整个左半平面</strong></td><td>无条件绝对稳定（A-稳定）</td></tr>
                <tr><td><strong>梯形法</strong></td><td>$\xi - 1 - \frac{\bar{h}}{2}(\xi+1) = 0$</td><td><strong>$\mathrm{Re}(\bar{h}) \lt 0$（整个左半平面）</strong></td><td>2 阶 A-稳定（左半平面恰为稳定域）</td></tr>
                <tr><td><strong>Simpson 法</strong></td><td>$\xi^2 - 1 - \frac{\bar{h}}{3}(\xi^2+4\xi+1) = 0$</td><td>仅弱稳定（负实轴无绝对稳定区间）</td><td>注意会写其特征多项式</td></tr>
                <tr><td><strong>中点法（红字！）</strong></td><td>$\xi^2 - 1 - 2\bar{h}\xi = 0$</td><td><strong>空集！对任何实数 $\bar{h}$ 均不绝对稳定</strong></td><td>$\xi_1\xi_2=-1 \implies$ 必有寄生根 $|\xi|\ge 1$</td></tr>
              </tbody>
            </table>
          </div>`,
        derivation: {
          title: '分步详细推导：为何中点法（2 步 2 阶）的绝对稳定域为空集？寄生根震荡机制分析',
          steps: [
            {
              label: R`第 1 步 · 代入衰减试验方程 $y'=\lambda y\;(\lambda \lt 0)$，化成二阶差分方程`,
              body: R`将 $f(x_i,y_i)=\lambda y_i$ 代入中点法公式 $y_{i+1} = y_{i-1} + 2h f(x_i,y_i)$，令无量纲参数 $\bar{h} = \lambda h \lt 0$，整理得二阶常系数齐次线性差分方程：
              $$y_{i+1} - 2\bar{h}\,y_i - y_{i-1} = 0$$`
            },
            {
              label: R`第 2 步 · 写出特征方程 $\pi(\xi,\bar{h})=0$ 并用求根公式解出双根`,
              body: R`令特解 $y_i = \xi^i$，消去 $\xi^{i-1}$ 得特征方程：
              $$\pi(\xi, \bar{h}) = \xi^2 - 2\bar{h}\xi - 1 = 0$$
              直接求根得两个互异实根：
              $$\xi_1 = \bar{h} + \sqrt{1+\bar{h}^2}, \qquad \xi_2 = \bar{h} - \sqrt{1+\bar{h}^2}$$`
            },
            {
              label: '第 3 步 · 验明两根正身：一个是“忠实主根”，一个是“寄生幽灵根”',
              body: R`利用 $\sqrt{1+\bar{h}^2} = 1 + \frac{1}{2}\bar{h}^2 + O(\bar{h}^4)$（当 $\bar{h} \lt 0$ 很小时）：
              <ul>
                <li><strong>主根</strong> $\xi_1 = 1 + \bar{h} + \frac{1}{2}\bar{h}^2 + O(\bar{h}^3) \approx e^{\bar{h}}$，满足 $0 \lt \xi_1 \lt 1$，它精准模拟真解 $e^{\lambda x_i}$；</li>
                <li><strong>寄生根</strong> $\xi_2 = -\big(1 - \bar{h} + \frac{1}{2}\bar{h}^2 + \cdots\big) \approx -e^{-\bar{h}}$！因为 $\bar{h} \lt 0$，所以 $-\bar{h} \gt 0$，于是 $\mathbf{\xi_2 \lt -1}$！（直接看韦达定理更痛快：$\xi_1\xi_2 = -1$，只要主根满足 $|\xi_1| \lt 1$，寄生根就<strong>必然</strong>满足 $|\xi_2| = \frac{1}{|\xi_1|} \gt 1$！）</li>
              </ul>`
            },
            {
              label: '第 4 步 · 看清通解命运：微小扰动被寄生根正负交替、指数放大！',
              body: R`差分方程通解为 $y_i = c_1 \xi_1^i + c_2 \xi_2^i$。哪怕 $c_2$ 只是电脑浮点舍入引入的 $10^{-16}$ 微小误差，随着步数 $i$ 增加：
              $$c_1 \xi_1^i \approx c_1 e^{-|\lambda|x_i} \to 0, \qquad c_2 \xi_2^i \approx c_2 (-1)^i e^{+|\lambda|x_i} \to \pm\infty$$
              真解迅速归零，而寄生项像脱缰野马一样正负交替狂震并彻底吞没真解！结论：<strong>中点法对任何实数 $\bar{h}$ 都不是绝对稳定的（绝对稳定区间为空集）！</strong>`
            }
          ]
        },
        demo: {
          id: 'demo-ch9-ode',
          title: 'ODE 数值解法步长失稳实验 + 复平面绝对稳定域可视化画板'
        }
      },
      {
        id: 'ch9-s4',
        title: '9.3 Runge-Kutta（RK4）与高阶 ODE 化一阶方程组写法（★ 必考压轴 7 分大题！）',
        tier: 'core',
        pptRange: 'PPT P55–P67 + 总结 P31–P36 + 参考书 9.3 节',
        intuition: R`Taylor 级数法要手算一大堆偏导数，多步法起步又缺历史表头。<strong>Runge-Kutta（龙格-库塔）</strong>的天才思路是：就在单步区间 $[x_i, x_{i+1}]$ 内部<strong>派侦察兵多探几次路</strong>，测出起点、中点、终点的多组斜率 $K_1, K_2, K_3, K_4$ 再按 $1:2:2:1$ 加权平均，既不求任何偏导、也不依赖历史节点，凭空拿走 <strong>4 阶高精度显式单步法</strong>！`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📖 终极方法：单步多级高阶 Runge-Kutta（RK4）与高阶 ODE 降阶求解策略</div>
            <p>回顾前文不难发现一个核心矛盾：多步法精度高，但起步阶段仅有初始值 $y_0$，缺乏历史“表头”无法直接启动；而单步法中的显式 Euler 虽然易于起步，精度却仅有 1 阶。自然引发如下问题：是否存在一种方法，<strong>既保持单步法自启动的优点、又避免 Taylor 级数法繁琐的高阶偏导计算，同时还能达到 4 阶高精度</strong>？</p>
            <p>德国数学家 Runge 与 Kutta 给出了经典而优雅的解决方案——<strong>四级四阶 Runge-Kutta 法（RK4）</strong>。同时，本节直接对应期末考试<strong>必考压轴 7 分大题</strong>：给定二阶非线性微分方程，要求降阶为一阶方程组并规范写出后退 Euler 与标准 RK4 向量格式。以下通过 3 个核心步骤，系统梳理其构造原理与标准解题流程。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · RK 方法的核心直觉：在 $[x_i, x_{i+1}]$ 内部多级采样斜率，模拟高阶 Taylor 展开</div>
            <p>显式 Euler 之所以只有 1 阶精度，是因为它仅在起点 $(x_i,y_i)$ 采样一次斜率 $f_i$ 即走完全步长 $h$。如果在正式迈出一步之前，先在区间 $[x_i, x_{i+1}]$ 内部<strong>多次试探采样不同节点的斜率</strong>，再将这些斜率加权平均作为整步的平均坡度，便可大幅提升精度。</p>
            <p>写成数学公式即<strong>一般 $m$ 级显式 Runge-Kutta 法</strong>：
            $$y_{i+1} = y_i + \sum_{j=1}^m \lambda_j K_j$$
            其中每一级的位移试探量 $K_j$ 均利用前序刚测得的斜率递推算出：
            $$K_1 = h f(x_i, y_i), \qquad K_j = h f\!\left(x_i + \alpha_j h,\; y_i + \sum_{l \lt j} \beta_{jl} K_l\right)$$
            权重 $\lambda_j$ 与采样参数 $\alpha_j, \beta_{jl}$ 的确定原则极为明确：<strong>使 $y_{i+1}$ 的 Taylor 展开与精确解 $y(x_i+h)$ 的 Taylor 展开尽可能匹配至最高阶。</strong></p>
            <p>以 <strong>2 级 2 阶 RK</strong> 为例（详细逐行展开见下方分步详细推导），将 $K_2=hf(x_i+\alpha h,\; y_i+\beta K_1)$ 展开至 $O(h^2)$ 后与精确解 $y_i+hf_i+\frac{h^2}{2}(f_x+f_yf)_i$ 对齐系数，立刻解出 3 条约束——<strong>二级二阶 RK 阶条件（式 9.1.18）</strong>：
            $$\lambda_1 + \lambda_2 = 1, \qquad \lambda_2 \alpha = \frac{1}{2}, \qquad \lambda_2 \beta = \frac{1}{2}$$
            4 个未知数、3 个方程，恰留出 1 个自由参数，由此派生出两种经典格式：
            <ul>
              <li>取 $\lambda_2 = \dfrac{1}{2} \implies \lambda_1=\frac{1}{2},\; \alpha=\beta=1$：<strong>改进欧拉（Heun）公式</strong>，$y_{i+1}=y_i+\frac{1}{2}(K_1+K_2)$，其中 $K_1=hf(x_i,y_i),\; K_2=hf(x_i+h, y_i+K_1)$；</li>
              <li>取 $\lambda_2 = 1 \implies \lambda_1=0,\; \alpha=\beta=\frac{1}{2}$：<strong>变形 Euler（中点 RK2）公式</strong>，$y_{i+1}=y_i+K_2$，其中 $K_1=hf(x_i,y_i),\; K_2=hf(x_i+\frac{h}{2}, y_i+\frac{1}{2}K_1)$（先试探推进至中点，再用中点斜率重走全程）。</li>
            </ul></p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 核心必背公式：经典四级四阶 RK4 的“四次试探 + 1:2:2:1”结构</div>
            <p>将采样级数增至 4 级（$m=4$），匹配 Taylor 展开直至 $O(h^4)$，选取对称性最优的一组参数，即得到科学计算中应用最广泛的<strong>标准四级四阶 Runge-Kutta 公式（RK4）</strong>。借助“<strong>四步试探斜率</strong>”的几何逻辑，即可牢固掌握其结构：</p>
            <ol style="margin:6px 0 6px;padding-left:20px;">
              <li><strong>$K_1 = h f(x_i, y_i)$</strong>：在<strong>起点</strong>测算初始斜率增量；</li>
              <li><strong>$K_2 = h f\!\left(x_i+\dfrac{h}{2},\; y_i+\dfrac{1}{2}K_1\right)$</strong>：沿 $K_1$ 推进至<strong>中点</strong>，测算第一次中点斜率增量；</li>
              <li><strong>$K_3 = h f\!\left(x_i+\dfrac{h}{2},\; y_i+\dfrac{1}{2}K_2\right)$</strong>：改用刚测得的 $K_2$ 重新推进至<strong>中点</strong>，复核第二次中点斜率增量；</li>
              <li><strong>$K_4 = h f(x_i+h,\; y_i+K_3)$</strong>：利用更精确的 $K_3$ 推进至<strong>终点</strong>，测算终点斜率增量；</li>
              <li><strong>终极加权（1 : 2 : 2 : 1）</strong>：将起点（权 1）、两次中点（各权 2）、终点（权 1）仿照 <strong>Simpson 求积权重</strong>作加权平均：
              $$y_{i+1} = y_i + \frac{1}{6}\big(K_1 + 2K_2 + 2K_3 + K_4\big)$$</li>
            </ol>
            <p>掌握 RK4 的四项核心性能指标：局部截断误差 <strong>$O(h^5)$</strong>、总体误差 <strong>$O(h^4)$</strong>、实轴绝对稳定区间约 <strong>$(-2.78, 0)$</strong>（宽于 Euler 的 $(-2,0)$），且其在工程与考试中的<strong>最核心用途是为 Adams 等高阶多步法计算起步“表头”初值</strong>。</p>
          </div>

          <details class="pause-think">
            <summary>⏸️ 思考验证：若右端函数 $f(x,y)$ 不含 $y$（即纯粹求定积分 $y'=f(x)$），标准 RK4 公式将退化为第 6 章的哪一个经典求积公式？</summary>
            <div class="pause-think-body">
              <p>当 $f$ 不含 $y$ 时，$K_1 = h f(x_i)$，$K_2 = K_3 = h f(x_i+\frac{h}{2})$，$K_4 = h f(x_i+h)$，于是：
              $$y_{i+1} - y_i = \frac{h}{6}\Big[f(x_i) + 4f\!\left(x_i+\frac{h}{2}\right) + f(x_{i+1})\Big]$$
              它<strong>精确退化为 4 阶 Simpson 求积公式</strong>，这也从积分视角解释了为何 RK4 的加权系数恰为 $\frac{1}{6}(1, 2, 2, 1)$。</p>
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 标准范例：高阶 ODE 降阶为一阶向量方程组的规范流程</div>
            <p>针对期末压轴 7 分大题，考虑如下二阶非线性 ODE 初值问题：
            $$\begin{cases} y'' - y'y + 2y = x e^{-x}, & 0\le x\le 1 \\ y(0) = 1,\; y'(0) = 0 \end{cases}$$
            无论是显式 Euler、后退 Euler 还是 RK4，对<strong>一阶向量方程组</strong> $Y' = F(x, Y)$ 均完全适用。求解此类问题只需严格按以下三步展开：</p>
            <ol style="margin:6px 0 6px;padding-left:20px;">
              <li><strong>标准换元降阶</strong>：统一设 $y_1 = y,\; y_2 = y'$（若为三阶则继续设 $y_3 = y''$）。将最高阶导数 $y''$ 单独留在等号左侧，其余项变号移至右侧，并将 $y$ 替换为 $y_1$、$y'$ 替换为 $y_2$：
              $$\begin{cases} y'_1 = y_2 \\ y'_2 = y_1 y_2 - 2y_1 + x e^{-x} \end{cases}, \qquad \begin{cases} y_1(0) = 1 \\ y_2(0) = 0 \end{cases}$$</li>
              <li><strong>写显式 / 后退 Euler 格式</strong>：将 $y'_1, y'_2$ 替换为差商，显式右端下标全标 $i$，<strong>后退 Euler 右端下标全标 $i+1$</strong>。例如对上题写出显式 Euler：
              $$\begin{cases} y_{1,i+1} = y_{1i} + h y_{2i} \\ y_{2,i+1} = y_{2i} + h\big(y_{1i}y_{2i} - 2y_{1i} + x_i e^{-x_i}\big) \end{cases}$$
              若题目要求后退 Euler，只需将等号右侧中括号内所有下标 $i$ 统一改为 $i+1$ 即可。</li>
              <li><strong>按位替换写向量 RK4（最易失分的 3 个关键细节）</strong>：记 $K_m = (K_{m1}, K_{m2})^T\;(m=1,2,3,4)$，逐个以上述方程组的右端向量函数 $\begin{pmatrix}y_2\\y_1 y_2 - 2y_1 + xe^{-x}\end{pmatrix}$ 为模板作按位替换：
              <ul>
                <li><strong>细节① 切勿遗漏外层因子 $h$</strong>：每一级 $K_1, K_2, K_3, K_4$ 最外层均带有因子 $h$（若按部分教材不带 $h$ 定义 $K_m$，则最终更新式需乘 $h$——<strong>强烈建议统一采用课程 PPT 标准写法：每个 $K_m$ 包含因子 $h$，最终更新式不再重复乘 $h$，切忌混用两种记号体系</strong>）；</li>
                <li><strong>细节② 逐级替换规则务必准确</strong>：
                  $K_1$：原样代入 $(x_i,\; y_{1i},\; y_{2i})$；<br/>
                  $K_2$：将所有 $x_i\to x_i+\frac{h}{2}$，$y_{1i}\to y_{1i}+\frac{1}{2}K_{11}$，$y_{2i}\to y_{2i}+\frac{1}{2}K_{12}$；<br/>
                  $K_3$：将所有 $x_i\to x_i+\frac{h}{2}$，$y_{1i}\to y_{1i}+\frac{1}{2}K_{21}$，$y_{2i}\to y_{2i}+\frac{1}{2}K_{22}$；<br/>
                  $K_4$：将所有 $x_i\to x_i+h$，$y_{1i}\to y_{1i}+K_{31}$，$y_{2i}\to y_{2i}+K_{32}$；</li>
                <li><strong>细节③ 完整写出最终两行更新式</strong>：$y_{1,i+1} = y_{1i} + \frac{1}{6}(K_{11}+2K_{21}+2K_{31}+K_{41})$，$y_{2,i+1} = y_{2i} + \frac{1}{6}(K_{12}+2K_{22}+2K_{32}+K_{42})$。</li>
              </ul></li>
            </ol>
            <p>对上述示范方程 $y''-y'y+2y=xe^{-x}$，严格按照这一按位替换规则，即可迅速、无误地写出如下完整例题所示的标准规范解答。</p>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 考场速记框：二级二阶 RK 阶条件 &amp; 古典四级四阶 RK4 公式（必背核心公式）</div>
            <ul>
              <li><strong>一般 $m$ 级 RK 法</strong>：$y_{i+1}=y_i+\sum_{j=1}^m\lambda_j K_j$，$K_1=hf(x_i,y_i)$，$K_j=hf(x_i+\alpha_jh,\; y_i+\sum_{l \lt j}\beta_{jl}K_l)$。</li>
              <li><strong>二级二阶 RK 阶条件（式 9.1.18）</strong>：$\lambda_1+\lambda_2=1,\; \lambda_2\alpha=\frac{1}{2},\; \lambda_2\beta=\frac{1}{2}$。<br/>
                • 取 $\lambda_2=\frac{1}{2}$ $\implies$ <strong>改进欧拉（Heun）公式</strong>：$y_{i+1}=y_i+\frac{1}{2}(K_1+K_2),\; K_1=hf(x_i,y_i),\; K_2=hf(x_i+h,y_i+K_1)$；<br/>
                • 取 $\lambda_2=1$ $\implies$ <strong>变形 Euler 公式</strong>：$y_{i+1}=y_i+K_2,\; K_1=hf(x_i,y_i),\; K_2=hf(x_i+\frac{h}{2},y_i+\frac{1}{2}K_1)$。</li>
              <li><strong>标准四级四阶 Runge-Kutta 公式（RK4，PPT P64 + 总结 P32 红字）</strong>：
                $$\begin{cases}
                y_{i+1} = y_i + \dfrac{1}{6}(K_1 + 2K_2 + 2K_3 + K_4) \\
                K_1 = h f(x_i, y_i) \\
                K_2 = h f\!\left(x_i + \dfrac{h}{2},\; y_i + \dfrac{1}{2}K_1\right) \\
                K_3 = h f\!\left(x_i + \dfrac{h}{2},\; y_i + \dfrac{1}{2}K_2\right) \\
                K_4 = h f(x_i + h,\; y_i + K_3)
                \end{cases}$$
                局部截断误差 $O(h^5)$，总体误差 $O(h^4)$，实轴绝对稳定区间约 $(-2.78, 0)$，<strong>最核心用途是为高阶多步法计算表头元素</strong>！</li>
            </ul>
          </div>

          <div class="callout warn">
            <div class="callout-title">🎯 压轴 7 分大题满分答题模板（参考书 9.3 节 + 总结 P33–P36 + 卷一/卷二第 7 题）</div>
            <p>看到二阶 ODE 如 $y'' + g(x, y, y') = 0,\; y(0)=a,\; y'(0)=b$，要求写出 Euler / 后退 Euler 和标准四级四阶 RK4 数值格式，严格按<strong>三步模板</strong>一字不差拿满 7 分：</p>
            <ol style="margin:4px 0 0;padding-left:20px;">
              <li><strong>降阶化一阶方程组（2分）</strong>：令 $y_1 = y,\; y_2 = y'$，把 $y''$ 单独留在左边移项，写出 $\begin{cases}y'_1 = y_2\\y'_2 = \phi(x,y_1,y_2)\\y_1(0)=a,\; y_2(0)=b\end{cases}$；</li>
              <li><strong>写出 Euler / 后退 Euler 格式（2分）</strong>：注意区分显式右端全标 $i$（$y_{1,i}, y_{2,i}, x_i$），<strong>后退 Euler 右端全标 $i+1$</strong>（$y_{1,i+1}, y_{2,i+1}, x_{i+1}$）！</li>
              <li><strong>写出向量形式标准 RK4（3分）</strong>：记 $Y_i=(y_{1i}, y_{2i})^T$，$K_m=(K_{m1}, K_{m2})^T\;(m=1,2,3,4)$，逐个把 $K_1, K_2, K_3, K_4$ 两行向量写全（切记<strong>最外层都有因子 $h$</strong>，且 $K_2, K_3$ 处 $x_i$ 变 $x_i+\frac{h}{2}$、$y_{1i}$ 变 $y_{1i}+\frac{1}{2}K_{11}$、$y_{2i}$ 变 $y_{2i}+\frac{1}{2}K_{12}$；$K_4$ 处变 $x_i+h,\; y_{1i}+K_{31},\; y_{2i}+K_{32}$），最后写出更新式 $y_{1,i+1}=y_{1i}+\frac{1}{6}(K_{11}+2K_{21}+2K_{31}+K_{41})$ 与 $y_{2,i+1}$！</li>
            </ol>
          </div>`,
        derivation: {
          title: '分步详细推导：2 级 2 阶 Runge-Kutta 如何匹配 Taylor 展开至 $O(h^2)$ 并引出 RK4 构造思路',
          steps: [
            {
              label: '第 1 步 · 写出真解 $y(x_i+h)$ 到 $O(h^2)$ 的 Taylor 标杆展开',
              body: R`因为 $y'=f(x,y)$，按复合函数求导得 $y'' = \dfrac{df}{dx} = f_x + f_y y' = f_x + f_y f$。将真解在 $x_i$ 处 Taylor 展开到二阶项：
              $$y(x_i+h) = y_i + h f_i + \frac{h^2}{2}\big(f_x + f_y f\big)_i + O(h^3)$$
              这就是我们的“目标标杆”——只要数值格式展开后能和这两项完全对上，局部截断误差立刻就是 $O(h^3)$（2 阶）！`
            },
            {
              label: '第 2 步 · 设出 2 级显式 RK 试探结构（不求偏导，只算两次 $f$）',
              body: R`我们在 $[x_i, x_{i+1}]$ 内用两个试探斜率做加权组合：
              $$\begin{cases}
              K_1 = h f(x_i, y_i) \\
              K_2 = h f(x_i + \alpha h,\; y_i + \beta K_1) \\
              y_{i+1} = y_i + \lambda_1 K_1 + \lambda_2 K_2
              \end{cases}$$
              这里藏着 4 个待定参数：$\lambda_1,\; \lambda_2,\; \alpha,\; \beta$。`
            },
            {
              label: '第 3 步 · 对 $K_2$ 做二元 Taylor 展开并代回 $y_{i+1}$ 合并同类项',
              body: R`在点 $(x_i, y_i)$ 处把 $f(x_i+\alpha h,\; y_i+\beta K_1)$ 展开到一阶偏导（记住 $K_1=hf_i$）：
              $$K_2 = h\Big[f_i + \alpha h (f_x)_i + \beta (h f_i)(f_y)_i + O(h^2)\Big] = h f_i + h^2\big(\alpha f_x + \beta f_y f\big)_i + O(h^3)$$
              代回 $y_{i+1} = y_i + \lambda_1 K_1 + \lambda_2 K_2$，按 $h$ 的幂次整理：
              $$y_{i+1} = y_i + (\lambda_1 + \lambda_2) h f_i + h^2\Big(\lambda_2\alpha f_x + \lambda_2\beta f_y f\Big)_i + O(h^3)$$`
            },
            {
              label: '第 4 步 · 逐项比对系数得阶条件（式 9.1.18），并推广到经典 4 级 4 阶 RK4',
              body: R`令第 3 步结果与第 1 步真解标杆的 $h f_i,\; h^2 f_x,\; h^2 f_y f$ 系数逐一相等，立得<strong>二级二阶 RK 阶条件（式 9.1.18）</strong>：
              $$\lambda_1 + \lambda_2 = 1, \qquad \lambda_2\alpha = \frac{1}{2}, \qquad \lambda_2\beta = \frac{1}{2}$$
              选 $\lambda_2=\frac{1}{2}$ 得改进欧拉（Heun），选 $\lambda_2=1$ 得变形 Euler（中点 RK2）。<br/>
              <strong>推广到 RK4</strong>：同理在单步内增设 4 次试探 $K_1, K_2, K_3, K_4$，把二元 Taylor 展开一直对齐到 $O(h^4)$（共得 8 个非线性阶条件、含 2 个自由参数），取最对称的 Simpson 权重 $\lambda=(\frac{1}{6},\frac{2}{6},\frac{2}{6},\frac{1}{6})$ 与中点节点 $\alpha=(0,\frac{1}{2},\frac{1}{2},1)$，就诞生了工程与考场的终极王者——<strong>标准四级四阶 RK4</strong>！`
            }
          ]
        },
        examples: [
          {
            id: 'ex-ch9-rk4-vec',
            title: '总结 P33–P36 原题演示：二阶非线性 ODE 写后退 Euler 与标准 RK4',
            source: '总结 P33–P36',
            tier: 'core',
            question: R`求解初值问题 $\begin{cases}y''(x)+2y'(x)y(x)-y(x)=x^2e^x+2\cos x, & 0\le x\le 1\\y(0)=a,\; y'(0)=b\end{cases}$，取步长 $h$，分别写出后退 Euler 法和标准四级四阶 Runge-Kutta 法的数值格式。`,
            hint: R`令 $y_1=y,\; y_2=y'$，移项得 $y'_2 = y_1 - 2y_1y_2 + x^2e^x + 2\cos x$，再分别套后退 Euler 与向量 RK4！`,
            solution: R`
              <p><strong>第一步：化为一阶微分方程组</strong>。令 $y_1=y,\; y_2=y'$，得：
              $$\begin{cases}y'_1 = y_2 \\ y'_2 = y_1 - 2y_1y_2 + x^2e^x + 2\cos x, & 0\le x\le 1 \\ y_1(0)=a,\; y_2(0)=b\end{cases}$$</p>
              <p><strong>第二步：后退 Euler 法</strong>（注意右端下标全为 $i+1$）：
              $$\begin{cases}y_{1,i+1} = y_{1,i} + h y_{2,i+1} \\ y_{2,i+1} = y_{2,i} + h\left[y_{1,i+1} - 2y_{1,i+1}y_{2,i+1} + x_{i+1}^2 e^{x_{i+1}} + 2\cos x_{i+1}\right]\end{cases}$$</p>
              <p><strong>第三步：标准四级四阶 Runge-Kutta 法</strong>：
              $$K_1 = \begin{pmatrix}K_{11}\\K_{12}\end{pmatrix} = h\begin{pmatrix}y_{2i}\\y_{1i}-2y_{1i}y_{2i}+x_i^2e^{x_i}+2\cos x_i\end{pmatrix}$$
              $$K_2 = \begin{pmatrix}K_{21}\\K_{22}\end{pmatrix} = h\begin{pmatrix}y_{2i}+\frac{1}{2}K_{12}\\(y_{1i}+\frac{1}{2}K_{11})-2(y_{1i}+\frac{1}{2}K_{11})(y_{2i}+\frac{1}{2}K_{12})+(x_i+\frac{h}{2})^2e^{x_i+h/2}+2\cos(x_i+\frac{h}{2})\end{pmatrix}$$
              $$K_3 = \begin{pmatrix}K_{31}\\K_{32}\end{pmatrix} = h\begin{pmatrix}y_{2i}+\frac{1}{2}K_{22}\\(y_{1i}+\frac{1}{2}K_{21})-2(y_{1i}+\frac{1}{2}K_{21})(y_{2i}+\frac{1}{2}K_{22})+(x_i+\frac{h}{2})^2e^{x_i+h/2}+2\cos(x_i+\frac{h}{2})\end{pmatrix}$$
              $$K_4 = \begin{pmatrix}K_{41}\\K_{42}\end{pmatrix} = h\begin{pmatrix}y_{2i}+K_{32}\\(y_{1i}+K_{31})-2(y_{1i}+K_{31})(y_{2i}+K_{32})+(x_i+h)^2e^{x_i+h}+2\cos(x_i+h)\end{pmatrix}$$
              $$\begin{pmatrix}y_{1,i+1}\\y_{2,i+1}\end{pmatrix} = \begin{pmatrix}y_{1i}+\frac{1}{6}(K_{11}+2K_{21}+2K_{31}+K_{41})\\y_{2i}+\frac{1}{6}(K_{12}+2K_{22}+2K_{32}+K_{42})\end{pmatrix}$$</p>`
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-ch9-1',
        type: 'fill',
        label: '自测 1（总结 P33 经典填空：Simpson 公式与局部截断误差）',
        tags: ['Simpson法', '局部截断误差'],
        question: R`对于一阶 ODE 初值问题 $y'=f(x,y)$，梯形公式的局部截断误差为 ______（写到 $y'''(\xi_i)$），Simpson 公式的阶数为 ______ 阶，中点法对任意实数 $\bar{h}$ 是否绝对稳定？（填“是”或“否”）`,
        answerDisplay: R`$-\frac{h^3}{12}y'''(\xi_i)$，$4$，否`,
        accept: ['-h^3/12y\'\'\'(xi),4,否', '4,否'],
        solution: R`梯形公式局部截断误差为 $-\dfrac{h^3}{12}y'''(\xi_i)$（2阶隐式）；Simpson 公式局部截断误差为 $-\dfrac{h^5}{90}y^{(5)}(\xi_i)$，故为 <strong>4 阶</strong>隐式方法；中点法特征方程两根之积为 $-1$，对任何实数 $\bar{h}$ <strong>均不是绝对稳定的</strong>（填“否”）。`
      }
    ]
  };
})();

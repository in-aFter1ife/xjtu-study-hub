/* ============================================================
   第 6 章：数值积分与数值微分（全 60 页 PPT + 参考书补充全覆盖）
   循序渐进精讲版
   ============================================================ */
(function () {
  const R = String.raw;

  window.JSFF_COURSE.chapters[6] = {
    id: 6,
    title: '数值积分与数值微分',
    subtitle: '计算方法应用 · 填空 2~3 空 + 必考 7 分大题！',
    pptPages: 60,
    examWeight: '填空 2~3 空(6~9分) + 必考 7 分待定系数/Gauss 大题',
    studyHours: '6 小时（Day 14–Day 16）',
    handCalcWarning: '🔥 核心手算：解 3~4 元线性方程组定系数、用广义 Peano 或 Taylor 算截断误差、熟背 Gauss-Legendre 节点',
    summary: '掌握插值型求积与 Newton-Cotes（梯形/Simpson/Cotes）公式误差、复化求积收敛阶、变步长事后误差与 Romberg 外推加速、待定系数法与广义 Peano 定理、Gauss 型求积定理群与四大 Gauss 公式、数值积分稳定性，以及两点/三点数值微分与外推求导。',
    prereq: R`
      <ul>
        <li><strong>Taylor 展开</strong>：$f(x\pm h)=f(x)\pm hf'(x)+\frac{h^2}{2!}f''(x)\pm\frac{h^3}{3!}f'''(x)+\frac{h^4}{4!}f^{(4)}(x)\pm\cdots$（数值微分待定系数与误差分析神器）。</li>
        <li><strong>第 5 章正交多项式零点</strong>：Gauss 点就是正交多项式的零点！</li>
      </ul>`,
    roadmap: [
      {
        step: '01 · 现实困境',
        title: '解析原函数算不出，牛顿-莱布尼茨失效',
        desc: R`工程中绝大多数积分（如 $\int e^{-x^2}dx$、$\int\frac{\sin x}{x}dx$ 或离散测量曲线）根本写不出初等原函数，只能用有限个函数值的加权和来逼近面积。`,
        pain: '核心目标：用最少的函数求值次数，换取最高的积分精度！'
      },
      {
        step: '02 · 初级武器',
        title: '插值型求积（梯形 / Simpson / Newton-Cotes）',
        desc: '把被积函数 $f(x)$ 替换成等距节点上的 Lagrange 插值多项式再积分，诞生梯形、Simpson 与高阶 Cotes 公式。',
        pain: R`痛点：高阶等距 Cotes（$n\ge 8$）出现负权，触发数值不稳定与龙格震荡！`
      },
      {
        step: '03 · 化整为零',
        title: '复化求积 & 变步长 Romberg 外推加速',
        desc: '将区间细分后逐段应用低阶梯形或 Simpson 公式（复化求积），再利用步长折半的线性组合逐级消去 $h^2, h^4, h^6$ 误差项，外推至 8 阶精度。',
        pain: '追问：等距节点固定了位置，若将节点位置也作为自由变量，代数精度能提升至何种极限？'
      },
      {
        step: '04 · 精度跃升',
        title: '解放节点位置：Gauss 求积精度翻倍到 2n+1',
        desc: '让 $n+1$ 个节点和 $n+1$ 个权重同时作为自由变量，选取正交多项式零点作节点，代数精度由 $n$ 跃升至 $2n+1$，且权重全为正数、绝对稳定。',
        pain: '对比：同样 3 个求积节点，Newton-Cotes 代数精度为 3，Gauss 求积可达 5。'
      },
      {
        step: '05 · 反向操作',
        title: '用插值与 Taylor 构造数值微分与外推求导',
        desc: '反过来求导数时，步长 $h$ 缩太小会引发“相近数相减 + 小数作除”的舍入灾难！用中心差分 + Richardson 外推在安全步长下实现高精度求导。',
        pain: '警示：积分天然稳定，微分天生病态，必须兼顾截断与舍入误差！'
      }
    ],
    sections: [
      {
        id: 'ch6-s1',
        title: '6.1 Newton-Cotes 求积、复化求积、变步长与 Romberg 加速',
        tier: 'core',
        pptRange: 'PPT P2–P27 + 总结 P21–P22',
        intuition: R`积分 $\int_a^b f(x)dx$ 的几何意义为曲边梯形面积。以线性函数逼近被积函数即得<strong>梯形公式</strong>，以二次抛物线逼近即得 <strong>Simpson 公式</strong>（得益于节点对称性带来的奇次项抵消，3 个节点即可达到 3 次代数精度）。当区间较宽时，将 $[a,b]$ 等分为 $n$ 段逐段施用低阶公式即得<strong>复化公式</strong>；进一步地，<strong>Romberg 算法</strong>通过对步长逐次折半所得的复化梯形值作线性组合，逐级消去主误差项，无需额外构造高阶公式即可由 2 阶递推至 4 阶（Simpson）$\to$ 6 阶（Cotes）$\to$ 8 阶（Romberg）。`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 问题引入：无法写出初等原函数时，如何借由插值多项式计算定积分？</div>
            <p>在微积分中，定积分通常借助牛顿-莱布尼茨公式 $F(b)-F(a)$ 求解。然而在工程与科学计算中，诸如正态分布积分 $\int_0^1 e^{-x^2}dx$、光学衍射积分 $\int_0^1 \frac{\sin x}{x}dx$，以及由传感器采集的离散采样数据，均不存在初等原函数。</p>
            <p>既然第 4 章已建立 Lagrange 插值多项式 $L_n(x)=\sum_{i=0}^n f(x_i)l_i(x)$ 逼近 $f(x)$ 的方法，自然思路便是直接以 $L_n(x)$ 替代 $f(x)$ 实施积分：</p>
            $$\int_a^b f(x)\,dx \approx \int_a^b L_n(x)\,dx = \sum_{i=0}^n \underbrace{\left(\int_a^b l_i(x)\,dx\right)}_{A_i} f(x_i) = \sum_{i=0}^n A_i f(x_i)$$
            <p>由此构成<strong>插值型求积公式</strong>。当节点取为等距节点 $x_i=a+ih\;(h=\frac{b-a}{n})$ 时，所得求积公式族即著名的 <strong>Newton-Cotes 公式</strong>。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 代数精度解析：为何梯形公式为 1 阶，而 Simpson 公式可额外提升至 3 阶？</div>
            <p>为定量衡量求积公式的精确程度，依次以单项式 $1, x, x^2, x^3, \dots$ 作为测试函数进行检验：若公式对所有次数 $\le m$ 的多项式均<strong>精确成立（误差 $R[x^k]=0$）</strong>，而对 $x^{m+1}$ 出现非零误差，则称其<strong>代数精度为 $m$</strong>。</p>
            <p>由于 $n+1$ 个节点的插值多项式 $L_n(x)$ 对次数 $\le n$ 的多项式完全精确，插值型求积公式的代数精度<strong>至少为 $n$</strong>。下面具体检验两个最常用的公式：</p>
            <ul>
              <li><strong>梯形公式（$n=1$，2 个端点）</strong>：$T = \frac{b-a}{2}[f(a)+f(b)]$。以连接两端点的直线近似被积曲线，对 $1, x$ 精确成立；当取 $f(x)=x^2$ 时出现误差 $-\frac{(b-a)^3}{12}f''(\eta)$，故代数精度 $m=1$（恰为下界）。</li>
              <li><strong>Simpson 公式（$n=2$，左、中、右 3 点）</strong>：$S = \frac{b-a}{6}[f(a)+4f(\frac{a+b}{2})+f(b)]$。3 点抛物线插值至少保证对 $1, x, x^2$ 精确；现将三次函数 $f(x)=x^3$ 置于对称区间 $[-h, h]$ 上检验：
                $$\text{真积分 } \int_{-h}^h x^3 dx = 0, \qquad \text{Simpson 值 } \frac{h}{3}[(-h)^3 + 4\cdot 0^3 + h^3] = 0$$
                <strong>结果依然严格相等</strong>，直至 $x^4$ 才产生非零误差（$-\frac{h^5}{90}f^{(4)}(\eta)$），因此代数精度跃升至 $m=3$。</li>
            </ul>
            <div class="lecture-analogy">
              <strong>✨ 机理分析：为何偶数阶（奇数个节点）的 Newton-Cotes 公式均额外获得 1 阶代数精度？</strong>原因在于节点关于区间中点对称。当 $n$ 为偶数时，对应的奇次测试多项式（如 $n=2$ 时的 $(x-c)^3$、$n=4$ 时的 $(x-c)^5$）在左半区与右半区产生的误差<strong>大小相等、符号相反，恰好相互抵消</strong>。因此 Simpson（$n=2$）精度为 $m=3$，Cotes（$n=4$）精度为 $m=5$；而 $n=3$ 的 Newton 公式虽多用 1 个节点，代数精度仍停留在 $m=3$，计算性价比偏低。
            </div>
            <p><strong>⚠️ 高阶 Newton-Cotes 公式的数值稳定性缺陷</strong>：并非节点数 $n$ 越大精度越高。当 $n\ge 8$ 时，等距 Cotes 系数 $A_i$ 开始出现<strong>负权重</strong>，函数值的微小舍入误差将在正负抵消中被剧烈放大；叠加等距高次插值的龙格震荡，高阶 Newton-Cotes 公式<strong>不再收敛且数值不稳定</strong>。</p>
          </div>

          <details class="pause-think">
            <summary>思考验证：中矩形公式 $\int_a^b f(x)dx \approx (b-a)f(\frac{a+b}{2})$ 仅含 1 个节点，为何其代数精度与 2 节点的梯形公式同为 1，且误差系数仅为梯形公式的一半？</summary>
            <div class="pause-think-body">
              <p><strong>核心原因同样源于对称性。</strong></p>
              <p>在中点 $c=\frac{a+b}{2}$ 处对 $f(x)$ 作 Taylor 展开：$f(x)=f(c)+f'(c)(x-c)+\frac{1}{2}f''(\xi)(x-c)^2$。在 $[a,b]$ 上积分时，一次项 $\int_a^b (x-c)dx = 0$ 正负抵消（几何上等价于切线在左右半区间形成的多计与漏计三角形全等），因而单点公式即可获得 1 次代数精度，其截断误差 $+\frac{(b-a)^3}{24}f''(\eta)$ 的绝对值恰为梯形公式 $-\frac{(b-a)^3}{12}f''(\eta)$ 的<strong>一半</strong>（同时它也是 1 点 Gauss-Legendre 公式）。</p>
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 化整为零：复化求积及其收敛阶（$O(h^2) \to O(h^4) \to O(h^6)$）</div>
            <p>鉴于高阶全局等距求积不稳定，可沿用第 4 章“分段低次”的思想：将大区间 $[a,b]$ 等分为 $n$ 个子区间，步长 $h=\frac{b-a}{n}$，在每个子区间 $[x_i, x_{i+1}]$ 上分别施用数值稳定的低阶梯形或 Simpson 公式，再累加总面积。</p>
            <p>推导复化梯形的总误差：每个子区间的局部误差为 $-\frac{h^3}{12}f''(\eta_i)$，对 $n$ 段求和并利用连续函数的介值定理合并为公共中值点 $\eta$：</p>
            $$R_{T_n} = \sum_{i=1}^n \left(-\frac{h^3}{12}f''(\eta_i)\right) = -\frac{n h^3}{12}f''(\eta) = -\frac{b-a}{12}h^2 f''(\eta)$$
            <p>需特别留意局部误差与全局误差的阶数差异：<strong>单段梯形误差为 $O(h^3)$，累加 $n=\frac{b-a}{h}$ 段后乘去一个 $h$，总误差降为 $O(h^2)$（计算精度 $C=2$）</strong>。同理，复化 Simpson 步长折半后误差缩为原来的 $\frac{1}{16}$（$O(h^4)$，$C=4$），复化 Cotes 缩为原来的 $\frac{1}{64}$（$O(h^6)$，$C=6$）。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 变步长节点复用与 Romberg 外推加速</div>
            <p>实际积分计算中往往事先未知 $f''$ 的上界，难以预判所需分段数 $n$。常用策略是<strong>逐步将步长折半</strong>（$n=1 \to 2 \to 4 \to 8 \dots$），直至相邻两次近似值之差满足精度要求。</p>
            <p><strong>第一重优化（节点全复用）</strong>：计算 $T_{2n}$ 时，原有 $n+1$ 个节点的计算结果全部保留，只需补充计算 $n$ 个新增中点的函数值：$T_{2n} = \frac{1}{2}T_n + \frac{h}{2}\sum_{k=1}^n f(x_{k-\frac{1}{2}})$。</p>
            <p><strong>第二重加速（事后误差估计与 Romberg 外推）</strong>：由于复化梯形的误差展开式仅含步长 $h$ 的偶次幂，当 $h$ 较小时主误差满足：</p>
            $$I - T_n \approx c h^2, \qquad I - T_{2n} \approx c \left(\frac{h}{2}\right)^2 = \frac{1}{4}(I - T_n)$$
            <p>基于以上两式可直接导出两项重要结论：</p>
            <ol style="margin:6px 0;padding-left:20px;">
              <li><strong>事后误差估计（总结 P22 高频填空）</strong>：将 $I - T_n = (I - T_{2n}) + (T_{2n} - T_n)$ 代入上式，解得 $I - T_{2n} \approx \mathbf{\frac{1}{3}(T_{2n}-T_n)}$。同理，对 $O(h^4)$ 阶的复化 Simpson 公式，因 $4^2-1=15$，有 $I - S_{2n} \approx \mathbf{\frac{1}{15}(S_{2n}-S_n)}$；对 $O(h^6)$ 阶的复化 Cotes 公式，因 $4^3-1=63$，有 $I - C_{2n} \approx \mathbf{\frac{1}{63}(C_{2n}-C_n)}$；</li>
              <li><strong>Romberg 外推提阶</strong>：从 $(I - T_{2n}) \approx \frac{1}{4}(I - T_n)$ 直接解出 $I$，得 $I \approx \dfrac{4T_{2n}-T_n}{3}$。展开验证可知，该线性组合恰好消去了 $h^2$ 主误差项，且<strong>代数上严格等价于复化 Simpson 公式 $S_n$</strong>。依同样原理继续消去 $h^4$ 项即得 Cotes 值 $C_n=\frac{16S_{2n}-S_n}{15}$，再消去 $h^6$ 项即得 Romberg 加速值 $R_n=\frac{64C_{2n}-C_n}{63}$（截断误差跃升至 $O(h^8)$，代数精度 $m=7$）。</li>
            </ol>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 Newton-Cotes 基本公式、误差与代数精度全表（PPT P7–P14 速记框）</div>
            <p><strong>定义 6.2.1（代数精度）</strong>：求积公式对任意次数 $\le m$ 的多项式精确成立（$R[x^k]=0,\; k=0,\dots,m$），而对 $m+1$ 次多项式不精确（$R[x^{m+1}]\neq 0$），称代数精度为 <strong>$m$</strong>。</p>
            <table class="data-table">
              <thead><tr><th>公式名称</th><th>节点与步长 $h$</th><th>求积公式 $Q[f]$</th><th>截断误差 $R[f]$</th><th>代数精度 $m$</th></tr></thead>
              <tbody>
                <tr><td><strong>中矩形（1点Gauss）</strong></td><td>$x_0=\frac{a+b}{2}$</td><td>$(b-a)f\left(\frac{a+b}{2}\right)$</td><td>$+\dfrac{(b-a)^3}{24}f''(\eta)$</td><td><strong>1</strong></td></tr>
                <tr><td><strong>梯形公式</strong> ($n=1$)</td><td>$h=b-a$</td><td>$\dfrac{h}{2}[f(a)+f(b)]$</td><td>$-\dfrac{h^3}{12}f''(\eta)$</td><td><strong>1</strong></td></tr>
                <tr><td><strong>Simpson 公式</strong> ($n=2$)</td><td>$h=\frac{b-a}{2}$</td><td>$\dfrac{b-a}{6}\left[f(a)+4f\left(\frac{a+b}{2}\right)+f(b)\right]$</td><td>$-\dfrac{h^5}{90}f^{(4)}(\eta)=-\dfrac{(b-a)^5}{2880}f^{(4)}(\eta)$</td><td><strong>3</strong></td></tr>
                <tr><td><strong>Newton 公式</strong> ($n=3$)</td><td>$h=\frac{b-a}{3}$</td><td>$\dfrac{3h}{8}[f(a)+3f(a+h)+3f(b-h)+f(b)]$</td><td>$-\dfrac{3h^5}{80}f^{(4)}(\eta)$</td><td><strong>3</strong></td></tr>
                <tr><td><strong>Cotes 公式</strong> ($n=4$)</td><td>$h=\frac{b-a}{4}$</td><td>$\dfrac{2h}{45}[7f_0+32f_1+12f_2+32f_3+7f_4]$</td><td>$-\dfrac{8h^7}{945}f^{(6)}(\eta)$</td><td><strong>5</strong></td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout theorem">
            <div class="callout-title">复化求积、自动变步长事后误差与 Romberg 外推（PPT P15–P27）</div>
            <ul>
              <li><strong>复化公式与收敛阶（PPT P18 红框）</strong>（$h=\frac{b-a}{n}$）：
                <br/>• <strong>复化梯形</strong> $T_n=\frac{h}{2}\left[f(a)+2\sum_{i=1}^{n-1}f(x_i)+f(b)\right]$，$R_{T_n}=-\frac{b-a}{12}h^2f''(\eta)$，计算精度 <strong>$C=2$</strong>；
                <br/>• <strong>复化 Simpson</strong> $S_n=\frac{h}{6}\left[f(a)+2\sum_{i=1}^{n-1}f(x_i)+4\sum_{i=1}^n f(x_{i-\frac{1}{2}})+f(b)\right]$，$R_{S_n}=-\frac{b-a}{2880}h^4f^{(4)}(\eta)$，计算精度 <strong>$C=4$</strong>；
                <br/>• <strong>复化 Cotes</strong>：$R_{C_n}=-\frac{b-a}{1935360}h^6f^{(6)}(\eta)$，计算精度 <strong>$C=6$</strong>。</li>
              <li><strong>变步长梯形递推（复用旧节点）</strong>：$T_{2n}=\dfrac{1}{2}T_n + \dfrac{h}{2}\displaystyle\sum_{k=1}^n f\!\left(\frac{x_{k-1}+x_k}{2}\right)$。</li>
              <li><strong>事后误差估计（总结 P22 原题！）</strong>：
                $$I - T_{2n} \approx \frac{1}{4-1}(T_{2n}-T_n)=\frac{1}{3}(T_{2n}-T_n),\qquad I - S_{2n} \approx \frac{1}{4^2-1}(S_{2n}-S_n)=\mathbf{\frac{1}{15}(S_{2n}-S_n)},\qquad I - C_{2n} \approx \frac{1}{63}(C_{2n}-C_n)$$</li>
              <li><strong>Romberg 外推公式</strong>：$S_{2^k}=\dfrac{4T_{2^{k+1}}-T_{2^k}}{3}\to C_{2^k}=\dfrac{16S_{2^{k+1}}-S_{2^k}}{15}\to R_{2^k}=\dfrac{64C_{2^{k+1}}-C_{2^k}}{63}$（计算精度 $O(h^8)$，代数精度 $m=7$）。</li>
            </ul>
          </div>`,
        demo: {
          id: 'demo-ch6-quad',
          title: '数值积分几何动画：复化梯形 vs 复化 Simpson vs Gauss-Legendre 误差对比'
        },
        examples: [
          {
            id: 'ex-ch6-simp-err',
            title: '总结 P22 高频填空：复化 Simpson 事后误差估计 & 中矩形导出',
            source: '总结 P22',
            tier: 'core',
            question: R`(1) 按复化 Simpson 公式计算 $\int_0^1 f(x)dx$ 得 $S_1=0.45675,\; S_2=0.47117,\; S_4=0.47446,\; S_8=0.47612$，则 $S_8$ 的误差近似为 ______。<br/>
            (2) 试导出中矩形公式 $\int_a^b f(x)dx \approx (b-a)f\left(\frac{a+b}{2}\right)$ 并给出其误差公式。`,
            hint: R`(1) 直接套 $I-S_{2n}\approx\frac{1}{15}(S_{2n}-S_n)$；(2) 在中点 $c=\frac{a+b}{2}$ 将 $f(x)$ Taylor 展开到二阶再积分！`,
            solution: R`
              <p><strong>(1)</strong> $I - S_8 \approx \dfrac{1}{15}(S_8 - S_4) = \dfrac{0.47612 - 0.47446}{15} = \dfrac{0.00166}{15} \approx \mathbf{0.0001107}$。</p>
              <p><strong>(2)</strong> 令 $c=\frac{a+b}{2}$，由 Taylor 公式 $f(x)=f(c)+f'(c)(x-c)+\frac{1}{2}f''(\xi)(x-c)^2$。在 $[a,b]$ 两边积分，因 $\int_a^b(x-c)dx=0$，且 $(x-c)^2\ge 0$ 不变号，由广义积分中值定理：
              $$\int_a^b f(x)dx = (b-a)f(c) + \frac{f''(\eta)}{2}\int_a^b(x-c)^2dx = (b-a)f\!\left(\frac{a+b}{2}\right) + \mathbf{\frac{(b-a)^3}{24}f''(\eta)}$$</p>`
          }
        ]
      },
      {
        id: 'ch6-s2',
        title: '6.2–6.3 待定系数法、广义 Peano 定理、Gauss 型求积与稳定性（★ 必考 7 分大题！）',
        tier: 'core',
        pptRange: 'PPT P28–P45 + 总结 P21–P22',
        intuition: R`Newton-Cotes 固定了等距节点，仅有 $n+1$ 个自由度（求积系数 $A_i$）。<strong>Gauss 求积的核心突破</strong>在于：将 $n+1$ 个节点位置 $x_0,\dots,x_n$ 亦释放为自由变量，从而获得 <strong>$2n+2$ 个自由度</strong>，使最高代数精度成倍提升至 <strong>$2n+1$</strong>；而最优节点恰好是对应权函数下 $n+1$ 次正交多项式 $g_{n+1}(x)$ 的全部零点。`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📖 核心动机：如何构造最高代数精度求积公式并严谨推导截断误差？</div>
            <p>历年真题中，第 6 章的大题多采用统一范式：“给定含未知系数（或同时含未知节点）的求积公式，确定全部参数使其达到最高代数精度，并导出截断误差表达式。”</p>
            <p>解答此类问题存在两大核心难点：其一，<strong>确定参数后，如何严谨且高效地导出截断误差表达式？</strong>其二，<strong>当节点亦为未知数时，如何避免直接求解高维非线性方程组？</strong>本节将依次通过<strong>广义 Peano 定理</strong>与 <strong>Gauss 正交零点定理</strong>系统解决这两个问题。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 待定系数法与广义 Peano 定理：克服普通插值余项变号障碍</div>
            <p>参数确定步骤：若公式含 $k$ 个未知参数，依次代入单项式 $f(x)=1, x, x^2, \dots, x^{k-1}$ 令公式精确成立，解方程组确定全部参数。随后<strong>必须继续检验 $x^k, x^{k+1}, \dots$</strong>，直至找到首个不精确的次数 $m+1$，方可确认代数精度为 $m$。</p>
            <p>关于<strong>截断误差 $R[f]$ 的推导</strong>，常见误区在于直接对普通插值余项 $\frac{f^{(n+1)}(\xi)}{(n+1)!}\prod(x-x_i)$ 积分。</p>
            <p><strong>该做法通常不成立。</strong>以 Simpson 公式（节点 $-h, 0, h$）为例，插值余项因子 $\pi_3(x)=(x+h)x(x-h)$ 在 $[-h,h]$ 上发生正负变号，<strong>不满足广义积分中值定理的“不变号条件”</strong>，因而无法将 $f'''(\xi)$ 提取出积分号；同时 Simpson 公式代数精度为 $3$，其截断误差应含四阶导数 $f^{(4)}(\eta)$ 而非三阶导数。</p>
            <p><strong>🔥 广义 Peano 定理（PPT P31–P34）的构造思路</strong>：既然目标误差阶数为 $m+1$（如 Simpson 的 $m+1=4$），可构造一个<strong>带重节点的 Hermite 插值多项式</strong> $H_m(x)$（例如在 $-h, 0, 0, h$ 上插值，将内节点 $0$ 设为二重节点），使余项 $e(x)=f(x)-H_m(x)=\frac{f^{(m+1)}(\xi)}{(m+1)!}(x+h)x^2(x-h)$ 中的节点多项式因子在区间内<strong>恒不变号</strong>。</p>
            <p>因公式代数精度达到 $m$，对 $H_m(x)$ 严格无误差（$R[H_m]=0$），故：</p>
            $$R[f] = R[H_m + e] = R[e] = I[e] - Q[e]$$
            <p>又因 $e(x)$ 在全部求积节点处均为 $0$，故 $Q[e]=0$，仅余被积因子<strong>恒不变号</strong>的定积分 $I[e]$。此时即可合法应用广义积分中值定理提取 $\frac{f^{(m+1)}(\eta)}{(m+1)!}$，严格导出误差系数。</p>
            <p><strong>⚡ 快速验算技巧</strong>：在确认误差核恒不变号的前提下，必有 $R[f] = K\cdot f^{(m+1)}(\eta)$。直接代入 $f(x)=x^{m+1}$，由 $(x^{m+1})^{(m+1)}=(m+1)!$ 立得 $K = \dfrac{R[x^{m+1}]}{(m+1)!}$。完成广义 Peano 推导后用此式验算，可有效确保系数无误。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · Gauss 求积思想：释放节点自由度，代数精度翻倍至 $2n+1$</div>
            <p>在 Newton-Cotes 公式中，$n+1$ 个节点按等距预先固定，可调参数仅有 $n+1$ 个求积系数 $A_0,\dots,A_n$，因而一般代数精度仅保底为 $n$。</p>
            <p><strong>Gauss</strong> 提出了根本性的推广思路：<strong>若将 $n+1$ 个节点位置 $x_0,\dots,x_n$ 同样作为待定参数自由选取，总自由度便增加至 $2n+2$ 个</strong>。</p>
            <p>利用这 $2n+2$ 个自由度，可令公式对 $1, x, x^2, \dots, x^{2n+1}$ 共 $2n+2$ 个基函数精确成立，使代数精度从 $n$ <strong>成倍提升至 $2n+1$</strong>。</p>
            <p>进一步考察：代数精度是否可能达到 $2n+2$？<strong>答案是否定的。</strong>可由反证法直接确认：构造 $2n+2$ 次非负多项式 $p(x) = \prod_{i=0}^n (x-x_i)^2 \ge 0$（不恒为零），其带权真积分 $\int_a^b \omega(x)p(x)\,dx > 0$，但它在每个求积节点 $x_i$ 处取值均为 $0$，故求积值 $Q[p] = \sum A_i\cdot 0 = 0$，两者必不相等。因此 <strong>$2n+1$ 是 $n+1$ 个节点所能达到的最高代数精度上界</strong>，达到该上界的公式称为 <strong>Gauss 型求积公式</strong>。</p>
          </div>

          <details class="pause-think">
            <summary>思考验证：使用 2 点 Gauss-Legendre 公式计算 $\int_{-1}^1 (5x^3 - 3x^2 + 7x - 2)\,dx$ 时截断误差为多少？若计算 $\int_0^2 x^3\,dx$ 呢？</summary>
            <div class="pause-think-body">
              <p><strong>两题截断误差均严格为 $0$。</strong></p>
              <p>2 点 Gauss 公式对应 $n=1$（节点数 $n+1=2$），最高代数精度为 $2n+1 = 2\times 1 + 1 = \mathbf{3}$。第一题被积函数为 3 次多项式，故误差严格为 $0$；第二题虽积分区间为 $[0,2]$，但作线性换元 $x = 1 + t\; (t\in[-1,1])$ 后，$x^3=(1+t)^3$ 仍是关于 $t$ 的 3 次多项式，套用换元后的 2 点 Gauss-Legendre 公式依然精确无误。</p>
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · Gauss 节点的正交多项式刻画与全正权稳定性</div>
            <p>若直接联立求解 $2n+2$ 个非线性方程组确定节点，节点数稍增便极难计算。Gauss 发现了求积理论与第 5 章正交多项式之间的深刻联系——<strong>定理 6.2.2</strong>：</p>
            <p><strong>$n+1$ 个节点能达到 $2n+1$ 次最高代数精度，当且仅当它们是对应权函数 $\omega(x)$ 的 $n+1$ 次正交多项式 $g_{n+1}(x)$ 的全部零点。</strong>（完整证明见下文分步推导，借助多项式带余除法 $f = q\cdot\omega + r$ 即可清晰导出。）</p>
            <p>这同时阐明了第 5 章性质 5.1.2（正交多项式在 $(a,b)$ 内恰有 $n+1$ 个互异实根）的核心价值——它严格保证了 Gauss 节点的存在性与内点性。此外，Gauss 求积还具备极佳的数值稳定性（<strong>TH 6.2.5 &amp; 6.3</strong>）：</p>
            <ul>
              <li><strong>全部 Gauss 求积系数严格为正（$A_i > 0$）</strong>。对比 $n\ge 8$ 的 Newton-Cotes 公式因负权导致的数值不稳定，Gauss 公式无论节点数取多大，所有权重恒为正数且满足 $\sum A_i = \int_a^b \omega(x)\,dx = \gamma_0$；</li>
              <li>若各节点函数值的舍入误差均不超过 $\varepsilon$，总舍入误差满足一致上界：
                $$|E| = \left|\sum_{i=0}^n A_i \delta_i\right| \le \sum_{i=0}^n |A_i|\varepsilon = \left(\sum_{i=0}^n A_i\right)\varepsilon = \gamma_0 \varepsilon$$
                <strong>不会放大舍入误差，始终保持数值稳定。</strong></li>
            </ul>
            <p><strong>关键技巧（解题提速）</strong>：求解两点 Gauss-Legendre 或两点 Gauss-Laguerre 构造题（如总结 P22 原题）时，<strong>无需直接解 4 元非线性方程组</strong>；直接利用 $P_2(x)=0$ 或 $L_2(x)=0$ 求出节点 $x_1, x_2$，再代入 $f=1, x$ 求解极简 2 元一次方程组，即可迅速准确地确定全部系数。</p>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 待定系数法 + 广义 Peano 定理求截断误差（必考大题模板！）</div>
            <p><strong>步骤 1（定系数与节点）</strong>：若公式有 $k$ 个未知参数，令其对 $f(x)=1, x, x^2, \dots, x^{k-1}$ 精确成立，解方程组求出所有参数。</p>
            <p><strong>步骤 2（判代数精度 $m$）</strong>：继续向上检验 $f(x)=x^k, x^{k+1}, \dots$，直到找到第一个不相等的次数 $m+1$，则代数精度为 <strong>$m$</strong>！</p>
            <p><strong>步骤 3（算截断误差——考场两大神法）</strong>：</p>
            <ul>
              <li><strong>捷径（直接求系数 $K$）</strong>：当误差核不变号时，常有 $R[f] = \dfrac{R[x^{m+1}]}{(m+1)!}f^{(m+1)}(\eta)$！（考场超快验算：比如 $\int_{-h}^h f(x)dx \approx \frac{h}{3}[f(-h)+4f(0)+f(h)]$，$m=3$，算 $R[x^4]=\frac{2}{5}h^5-\frac{2}{3}h^5=-\frac{4}{15}h^5$，除以 $4!=24$ 立刻得 $-\frac{h^5}{90}f^{(4)}(\eta)$！）</li>
              <li><strong>严谨标准法（广义 Peano 定理，PPT P31–P34）</strong>：设代数精度为 $m$，任选 $m+1$ 个节点（通常取求积节点并把内节点重选使其乘积不变号），令 $e(x)=\frac{f^{(m+1)}(\xi)}{(m+1)!}\prod_{j=0}^m(x-\tilde{x}_j)$，则 <strong>$R[f] = R[e(x)] = I[e(x)] - Q[e(x)]$</strong>（因为 $e$ 在节点处为 $0$，$Q[e]=0$，直接积分即得误差！）。</li>
            </ul>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 Gauss 型求积核心定理群（TH 6.2.2–6.2.5，PPT P36–P44 速记框）</div>
            <ul>
              <li><strong>最高代数精度（红框）</strong>：$n+1$ 个节点求积公式代数精度<strong>至多达到 $2n+1$</strong>；达到 $2n+1$ 即称 <strong>Gauss 型求积公式</strong>。</li>
              <li><strong>TH 6.2.2（构造高斯点）</strong>：代数精度达 $2n+1 \iff$ 节点 $x_0,\dots,x_n$ 为权函数 $\omega(x)$ 对应 $n+1$ 次正交多项式 $g_{n+1}(x)$ 的零点，且 $A_i=\int_a^b\omega(x)l_i(x)dx$。</li>
              <li><strong>TH 6.2.3（计算系数）</strong>：对首一正交多项式，$A_i=\dfrac{\gamma_n}{g'_{n+1}(x_i)g_n(x_i)}$（一般首项 $a_k$ 时多乘 $\frac{a_{n+1}}{a_n}$）。</li>
              <li><strong>TH 6.2.4（计算误差）</strong>：$R[f]=\dfrac{\gamma_{n+1}}{a_{n+1}^2(2n+2)!}f^{(2n+2)}(\eta)$（首一时 $a_{n+1}=1$）。</li>
              <li><strong>TH 6.2.5 &amp; 6.3 数值积分稳定性</strong>：Gauss 型求积系数<strong>全为正数（$A_i>0$）</strong>！当 $A_i\ge 0$ 且函数值舍入误差限为 $\varepsilon$ 时，总舍入误差 $|E|\le\sum|A_i|\varepsilon=\gamma_0\varepsilon$，故<strong>数值稳定</strong>！</li>
            </ul>
            <table class="data-table">
              <thead><tr><th>4 种常用 Gauss 公式</th><th>区间与权</th><th>高斯点</th><th>系数 $A_i$ 与常见特例</th></tr></thead>
              <tbody>
                <tr><td><strong>Gauss-Legendre</strong></td><td>$[-1,1],\; 1$</td><td>$P_{n+1}(x)=0$</td><td><strong>1点</strong>：$x_0=0, A_0=2$；<strong>2点</strong>：$x=\pm\frac{\sqrt{3}}{3}, A=1$；<strong>3点</strong>：$x=0,\pm\sqrt{\frac{3}{5}}, A=\frac{8}{9},\frac{5}{9}$</td></tr>
                <tr><td><strong>Gauss-Laguerre</strong></td><td>$[0,\infty),\; e^{-x}$</td><td>$L_{n+1}(x)=0$</td><td><strong>2点</strong>（总结 P22 考题！）：$L_2(x)=x^2-4x+2=0 \implies x=2\pm\sqrt{2},\; A=\frac{2\pm\sqrt{2}}{4}$</td></tr>
                <tr><td><strong>Gauss-Hermite</strong></td><td>$(-\infty,\infty),\; e^{-x^2}$</td><td>$H_{n+1}(x)=0$</td><td>$A_i=\dfrac{2^{n+1}n!\sqrt{\pi}}{H'_{n+1}(x_i)H_n(x_i)}$</td></tr>
                <tr><td><strong>Gauss-Chebyshev</strong></td><td>$[-1,1],\; \frac{1}{\sqrt{1-x^2}}$</td><td>$x_i=\cos\frac{2i+1}{2n+2}\pi$</td><td><strong>所有权重全相等</strong>：$A_i = \dfrac{\pi}{n+1}$！误差 $\dfrac{\pi}{2^{2n+1}(2n+2)!}f^{(2n+2)}(\eta)$</td></tr>
              </tbody>
            </table>
          </div>`,
        derivation: {
          title: '分步严格推导：正交多项式零点使 Gauss 求积代数精度达到 2n+1 的充要性证明',
          steps: [
            {
              label: '第 1 步 · 构造节点多项式 ωₙ₊₁(x)，并对任意 2n+1 次多项式 f(x) 作带余除法',
              body: R`设 $x_0, x_1, \dots, x_n$ 为 $n+1$ 个互异求积节点，构造节点多项式 $\omega_{n+1}(x) = \displaystyle\prod_{i=0}^n (x - x_i)$（在每个节点处均取值为 $0$），且求积公式为插值型（对次数 $\le n$ 的多项式精确成立）。<br/>
              任取次数<strong>不超过 $2n+1$</strong> 的多项式 $f(x)$，以 $\omega_{n+1}(x)$ 除 $f(x)$，由多项式带余除法必存在唯一商式 $q(x)$ 与余式 $r(x)$ 满足：
              $$f(x) = q(x)\,\omega_{n+1}(x) + r(x)$$
              其中 $q(x)$ 与 $r(x)$ 的次数<strong>均不超过 $n$</strong>。`
            },
            {
              label: '第 2 步 · 计算左端真积分：拆分为商式项与余式项之和',
              body: R`将 $f(x) = q(x)\omega_{n+1}(x) + r(x)$ 代入带权真积分（权函数记为 $\rho(x)$，以区别于节点多项式 $\omega_{n+1}(x)$）：
              $$\int_a^b \rho(x) f(x)\,dx = \int_a^b \rho(x) q(x)\omega_{n+1}(x)\,dx + \int_a^b \rho(x) r(x)\,dx$$`
            },
            {
              label: '第 3 步 · 计算右端求积值：ωₙ₊₁(xᵢ)=0 使商式项消去',
              body: R`将 $f(x_i) = q(x_i)\omega_{n+1}(x_i) + r(x_i)$ 代入求积公式 $\sum_{i=0}^n A_i f(x_i)$。因为 $\omega_{n+1}(x_i)=0$ 对所有节点成立，商式项完全消去；再由 $\deg(r)\le n$ 且公式为插值型（代数精度至少为 $n$），余式项严格等于真积分：
              $$\sum_{i=0}^n A_i f(x_i) = \sum_{i=0}^n A_i \Big[q(x_i)\cdot 0 + r(x_i)\Big] = \sum_{i=0}^n A_i r(x_i) = \int_a^b \rho(x) r(x)\,dx$$`
            },
            {
              label: '第 4 步 · 两端相减：求积误差恰好化为内积 (q, ωₙ₊₁)',
              body: R`将第 2 步与第 3 步相减，余式项相互抵消，仅剩：
              $$R[f] = \int_a^b \rho(x) f(x)\,dx - \sum_{i=0}^n A_i f(x_i) = \int_a^b \rho(x) q(x)\omega_{n+1}(x)\,dx = \big(q,\, \omega_{n+1}\big)$$
              因此：代数精度达到 $2n+1$ $\iff$ 对任意 $\deg(q)\le n$ 的多项式 $q(x)$ 均有 $(q, \omega_{n+1})=0$ $\iff$ <strong>$\omega_{n+1}(x)$ 为权函数 $\rho(x)$ 对应的 $n+1$ 次正交多项式</strong> $\iff$ 节点 $x_0,\dots,x_n$ 恰为 $n+1$ 次正交多项式的全部零点。证毕。`
            }
          ]
        },
        examples: [
          {
            id: 'ex-ch6-gauss-lag',
            title: '总结 P22 必练大题：两点 Gauss-Legendre & 两点 Gauss-Laguerre 构造',
            source: '总结 P22 (3)(4) / PPT P35',
            tier: 'core',
            question: R`确定以下公式中的节点和系数使其具有最高代数精度：<br/>
            (1) $\displaystyle\int_{-1}^1 f(x)dx \approx A_1 f(x_1) + A_2 f(x_2)$；<br/>
            (2) $\displaystyle\int_0^\infty e^{-x} f(x)dx \approx A_1 f(x_1) + A_2 f(x_2)$。`,
            hint: R`两题均可直接用对应 2 次正交多项式 $P_2(x)=0$ 和 $L_2(x)=0$ 求节点，再代入 $f=1, x$ 轻松解出 $A_1, A_2$！（比硬解 4 元非线性方程组快 10 倍！）`,
            solution: R`
              <p><strong>(1) Gauss-Legendre（2 点，最高代数精度 $2\times 1+1=3$）</strong>：<br/>
              法一（待定系数）：代 $f=1,x,x^2,x^3$ 得 $A_1+A_2=2,\; A_1x_1+A_2x_2=0,\; A_1x_1^2+A_2x_2^2=\frac{2}{3},\; A_1x_1^3+A_2x_2^3=0$，解得 $A_1=A_2=1,\; x_1=-\frac{\sqrt{3}}{3},\; x_2=\frac{\sqrt{3}}{3}$。<br/>
              法二（正交多项式秒杀）：$P_2(x)=\frac{1}{2}(3x^2-1)=0 \implies x_{1,2}=\pm\frac{\sqrt{3}}{3}$，代 $f=1,x$ 立得 $A_1=A_2=1$。</p>
              <p><strong>(2) Gauss-Laguerre（2 点，最高代数精度 3）</strong>：<br/>
              节点为 2 次 Laguerre 多项式 $L_2(x)=x^2-4x+2=0$ 的两根：$x_1 = 2-\sqrt{2},\; x_2 = 2+\sqrt{2}$。<br/>
              代 $f(x)=1, x$（注意 $\int_0^\infty e^{-x}dx=1,\; \int_0^\infty xe^{-x}dx=1$）：
              $$\begin{cases}A_1 + A_2 = 1 \\ (2-\sqrt{2})A_1 + (2+\sqrt{2})A_2 = 1\end{cases} \implies A_1 = \frac{2+\sqrt{2}}{4},\quad A_2 = \frac{2-\sqrt{2}}{4}$$。</p>`
          }
        ]
      },
      {
        id: 'ch6-s3',
        title: '6.4 数值微分（两点/三点公式、Taylor 待定系数法与外推求导）',
        tier: 'core',
        pptRange: 'PPT P46–P59 + 总结 P21–P22',
        intuition: R`在数值积分中，缩小步长 $h$ 通常会提高精度；但在数值微分 $\frac{f(x+h)-f(x)}{h}$ 中，<strong>步长 $h$ 过小反而会引发“相近数相减 + 极小数作除数”的双重舍入灾难</strong>。因此课程 PPT P59 特别指出：<strong>数值微分本质上是病态问题</strong>。`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">🧭 直观切入：为何数值积分天然稳定，而数值微分却会急剧放大噪声？</div>
            <p>与具有平滑平均效应的数值积分截然相反，数值微分对函数值扰动极为敏感。考虑一组带有微弱测量噪声的离散数据，若直接套用导数定义 $f'(x) \approx \frac{f(x+h)-f(x)}{h}$ 并将步长 $h$ 盲目缩减至 $10^{-12}$，结果并不会逼近真实导数。</p>
            <p>当 $h$ 极小时，分子 $f(x+h)-f(x)$ 发生<strong>两个相近数相减</strong>（有效数字严重丧失），分母又除以极小的 $h$（将残余舍入误差<strong>放大 $10^{12}$ 倍</strong>），最终计算结果完全被噪声淹没。这构成了数值微分的核心矛盾：<strong>截断误差与舍入误差之间的制衡</strong>。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 从插值求导到 Taylor 展开：两点与三点差分公式的系统推导</div>
            <p>与数值积分类似，数值微分可先构造插值多项式 $L_n(x)$ 再对其求导 $L'_n(x)$；而在实际推导与解题中，更为直接且不易出错的方法是对 $f(x\pm h)$ 作 <strong>Taylor 展开</strong>并线性组合：</p>
            <ul>
              <li><strong>两点向前 / 向后差商</strong>：$f(x+h) = f(x) + hf'(x) + \frac{h^2}{2}f''(\xi) \implies f'(x) = \dfrac{f(x+h)-f(x)}{h} - \dfrac{h}{2}f''(\xi)$，截断误差 $O(h)$，代数精度仅 $1$；</li>
              <li><strong>三点中心一阶导（左右对称抵消）</strong>：将 $f(x+h)$ 与 $f(x-h)$ 的展开式<strong>相减</strong>，全部偶次导数项 $f(x), f''(x), f^{(4)}(x)$ 均相互抵消：
                $$f'(x) = \frac{f(x+h)-f(x-h)}{2h} - \frac{h^2}{6}f'''(\xi)$$
                仅使用 2 个节点处的函数值（中间点 $f(x)$ 未出现），截断误差即由 $O(h)$ 提升至 $O(h^2)$，代数精度升至 <strong>$2$</strong>；</li>
              <li><strong>三点中心二阶导（高频填空考点）</strong>：将 $f(x+h)$ 与 $f(x-h)$ 的展开式<strong>相加</strong>，全部奇次导数项 $f'(x), f'''(x)$ 相互抵消：
                $$f(x+h)+f(x-h) = 2f(x) + h^2 f''(x) + \frac{2h^4}{4!}f^{(4)}(\xi) \implies f''(x) = \frac{f(x+h)-2f(x)+f(x-h)}{h^2} - \frac{h^2}{12}f^{(4)}(\xi)$$
                注意其余项含四阶导数 $f^{(4)}(\xi)$，因此该公式对三次多项式 $x^3$ 依然零误差，<strong>代数精度高达 $3$</strong>（考试中高频考查该数值）。</li>
            </ul>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 截断误差与舍入误差的制衡：最优步长 $h_{\text{opt}}$ 的定量推导</div>
            <p>定量分析误差来源。采用中心差分公式 $\tilde{D}_h = \dfrac{\tilde{f}(x+h)-\tilde{f}(x-h)}{2h}$ 计算一阶导数，设函数值舍入误差上界为 $|\tilde{f}-f|\le\varepsilon$，三阶导数上界为 $|f'''|\le M_3$，则总误差由两项相互制约的成分组成：</p>
            $$|f'(x) - \tilde{D}_h| \le \underbrace{\frac{M_3}{6}h^2}_{\text{截断误差（随 }h\text{ 减小而降低）}} + \underbrace{\frac{\varepsilon}{h}}_{\text{舍入误差（随 }h\text{ 减小而激增）}} = E(h)$$
            <p>函数 $E(h)$ 随步长 $h$ 变化呈典型的 <strong>U 型曲线</strong>：左侧 $h$ 过小时舍入误差占主导并急剧上升，右侧 $h$ 过大时截断误差占主导。令 $E'(h)=\frac{M_3}{3}h - \frac{\varepsilon}{h^2}=0$，即解得<strong>理论最优步长</strong>：</p>
            $$h_{\text{opt}} = \left(\frac{3\varepsilon}{M_3}\right)^{1/3}$$
            <p>以具体量级为例：在双精度浮点运算（$\varepsilon\approx 10^{-16}$）且 $M_3\approx 1$ 时，最优步长约为 $h\approx 10^{-5}$——<strong>继续将步长缩小至 $10^{-5}$ 以下反而会导致总误差增大</strong>。这正是课程 PPT P59 强调“数值微分是病态问题”的数学本质。</p>
          </div>

          <details class="pause-think">
            <summary>自测思考：分别用三点中心二阶导公式 $\frac{f(x+h)-2f(x)+f(x-h)}{h^2}$ 与单侧二阶导公式 $\frac{f(x)-2f(x+h)+f(x+2h)}{h^2}$ 计算 $f(x)=x^3$ 的二阶导，两者误差有何差异？</summary>
            <div class="pause-think-body">
              <p><strong>对称性直接决定了一阶代数精度之差：</strong></p>
              <ul>
                <li><strong>中心公式</strong>：因截断误差为 $-\frac{h^2}{12}f^{(4)}(\xi)$，而 $(x^3)^{(4)}\equiv 0$，故截断误差<strong>严格为 $0$</strong>（代数精度为 $3$）。直接验证亦得 $\frac{(x+h)^3-2x^3+(x-h)^3}{h^2}=\frac{6xh^2}{h^2}=6x$，与精确值完全一致；</li>
                <li><strong>单侧公式</strong>：破坏了左右对称性，三阶导数项无法抵消，截断误差退化为 $-h f'''(\xi) = -6h \neq 0$（详见下方总结 P22 例题），代数精度仅为 <strong>$2$</strong>。</li>
              </ul>
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 安全步长下的提精策略：Taylor 待定系数法与 Richardson 外推</div>
            <p>既然无法通过无限缩小步长 $h$ 来提升精度，在安全步长下获得高阶精度主要依赖两类方法：</p>
            <ol style="margin:6px 0;padding-left:20px;">
              <li><strong>Taylor 展开待定系数法（适用于任意非标准节点组合）</strong>：无论给定 $x_0, x_0+h, x_0+2h$ 还是不等距节点，统一在目标点 $x_0$ 处作 Taylor 展开，合并 $f(x_0), f'(x_0), f''(x_0),\dots$ 的系数，令目标导数系数为 $1$、其余低阶导数系数为 $0$，解线性方程组即得求导系数；将所得系数代回首个未消去的高阶导数项，<strong>即可同步确定截断误差</strong>；</li>
              <li><strong>Richardson 外推求导（与 Romberg 算法同源）</strong>：中心差分的误差级数仅含 $h$ 的偶次幂（$c_1 h^2 + c_2 h^4 + \cdots$）。在两个安全步长 $h$ 与 $h/2$ 处分别计算 $D_h$ 与 $D_{h/2}$，作线性组合 $\bar{D} = \dfrac{4D_{h/2} - D_h}{3}$ 即可消去 $h^2$ 主误差项，使截断误差由 $O(h^2)$ 跃升至 $O(h^4)$（完整 4 步推导见下文分步推导）。</li>
            </ol>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 两点与三点数值微分必背公式表（PPT P50–P54 + 卷一/卷三填空原题！）</div>
            <table class="data-table">
              <thead><tr><th>公式名称</th><th>数值微分公式</th><th>截断误差</th><th>代数精度</th></tr></thead>
              <tbody>
                <tr><td><strong>两点向前差商</strong></td><td>$f'(x_0) \approx \dfrac{f(x_0+h)-f(x_0)}{h}$</td><td>$-\dfrac{h}{2}f''(\xi)$</td><td>$1$</td></tr>
                <tr><td><strong>两点向后差商</strong></td><td>$f'(x_1) \approx \dfrac{f(x_1)-f(x_1-h)}{h}$</td><td>$+\dfrac{h}{2}f''(\xi)$</td><td>$1$</td></tr>
                <tr><td><strong>三点左端点一阶导</strong></td><td>$f'(x_0) \approx \dfrac{1}{2h}[-3f(x_0)+4f(x_1)-f(x_2)]$</td><td>$+\dfrac{h^2}{3}f'''(\xi)$</td><td>$2$</td></tr>
                <tr><td><strong>三点中心一阶导</strong></td><td>$f'(x_1) \approx \dfrac{f(x_1+h)-f(x_1-h)}{2h}$</td><td>$-\dfrac{h^2}{6}f'''(\xi)$</td><td>$2$</td></tr>
                <tr><td><strong>三点右端点一阶导</strong></td><td>$f'(x_2) \approx \dfrac{1}{2h}[f(x_0)-4f(x_1)+3f(x_2)]$</td><td>$+\dfrac{h^2}{3}f'''(\xi)$</td><td>$2$</td></tr>
                <tr><td><strong>三点中心二阶导（高频！）</strong></td><td>$f''(x) \approx \dfrac{f(x+h)-2f(x)+f(x-h)}{h^2}$</td><td>$-\dfrac{h^2}{12}f^{(4)}(\xi)$</td><td><strong>$3$</strong>（对 $x^3$ 也精确！）</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout theorem">
            <div class="callout-title">待定系数法（Taylor 展开）与 Richardson 外推求导（PPT P55–P59）</div>
            <ul>
              <li><strong>Taylor 展开待定系数法</strong>：把 $f(x_0+kh)$ 全部在 $x_0$ 处 Taylor 展开，合并 $f, f', f'', f'''$ 系数令目标导数系数为 $1$、其余低阶导数系数为 $0$，第一个消不掉的高阶项就是截断误差！</li>
              <li><strong>外推求导（Richardson 加速）</strong>：若 $f''(x)-D_h(f)=-\frac{h^2}{12}f^{(4)}(x)-\frac{h^4}{360}f^{(6)}(x)-\cdots$，取半步长 $D_{h/2}(f)$ 消去 $h^2$ 项：
                $$\bar{D}(f) = \frac{4 D_{h/2}(f) - D_h(f)}{3}$$
                精度立刻由 $O(h^2)$ 跃升至 $O(h^4)$！</li>
            </ul>
          </div>`,
        derivation: {
          title: '分步严格推导：中心差分公式的误差级数展开与 Richardson 外推提阶至 O(h⁴)',
          steps: [
            {
              label: '第 1 步 · 将 f(x+h) 与 f(x−h) 在 x 处 Taylor 展开到五阶',
              body: R`设 $f(x)$ 充分光滑，在点 $x$ 处分别向右、向左展开步长 $h$：
              $$f(x+h) = f(x) + hf'(x) + \frac{h^2}{2!}f''(x) + \frac{h^3}{3!}f'''(x) + \frac{h^4}{4!}f^{(4)}(x) + \frac{h^5}{5!}f^{(5)}(x) + O(h^6)$$
              $$f(x-h) = f(x) - hf'(x) + \frac{h^2}{2!}f''(x) - \frac{h^3}{3!}f'''(x) + \frac{h^4}{4!}f^{(4)}(x) - \frac{h^5}{5!}f^{(5)}(x) + O(h^6)$$`
            },
            {
              label: '第 2 步 · 两式相减并除以 2h：偶次导数项抵消，导出中心差分误差级数',
              body: R`两式相减，所有偶次导数项 $f, f'', f^{(4)}$ 全部抵消，奇次导数项翻倍：
              $$D(h) \triangleq \frac{f(x+h)-f(x-h)}{2h} = f'(x) + \underbrace{\frac{f'''(x)}{6}}_{c_1} h^2 + \underbrace{\frac{f^{(5)}(x)}{120}}_{c_2} h^4 + O(h^6)$$
              移项即得中心差分截断误差：$f'(x) - D(h) = -\dfrac{h^2}{6}f'''(x) - \dfrac{h^4}{120}f^{(5)}(x) + O(h^6)$，误差级数<strong>仅含 $h$ 的偶次幂</strong>。`
            },
            {
              label: '第 3 步 · 步长折半写出 D(h/2)，构造消元方程组',
              body: R`将步长 $h$ 替换为 $h/2$，写出半步长中心差分公式的误差展开（注意 $(h/2)^2 = h^2/4$，$(h/2)^4 = h^4/16$）：
              $$\begin{cases} D(h) = f'(x) + c_1 h^2 + c_2 h^4 + O(h^6) \\ D(h/2) = f'(x) + \dfrac{1}{4} c_1 h^2 + \dfrac{1}{16} c_2 h^4 + O(h^6) \end{cases}$$`
            },
            {
              label: '第 4 步 · 消去 h² 主误差项，精度跃升至 O(h⁴)',
              body: R`计算 $4D(h/2) - D(h)$，消去 $c_1 h^2$ 主误差项：
              $$4D(h/2) - D(h) = 3 f'(x) + \left(\frac{1}{4} - 1\right)c_2 h^4 + O(h^6) = 3 f'(x) - \frac{3}{4}c_2 h^4 + O(h^6)$$
              两边除以 $3$，即得 <strong>Richardson 外推求导公式</strong>：
              $$\bar{D}(h) = \frac{4D(h/2) - D(h)}{3} = f'(x) - \frac{h^4}{480}f^{(5)}(x) + O(h^6)$$
              在不将步长缩入舍入误差主导区的前提下，截断误差直接由 $O(h^2)$ 提升至 $O(h^4)$（继续作 $\frac{16\bar{D}(h/2)-\bar{D}(h)}{15}$ 还可进一步提升至 $O(h^6)$）。`
            }
          ]
        },
        examples: [
          {
            id: 'ex-ch6-diff-taylor',
            title: '总结 P22 经典题：Taylor 展开求单侧二阶导数值微分公式',
            source: '总结 P22',
            tier: 'core',
            question: R`确定数值微分公式 $f''(x_0) \approx A_0 f(x_0) + A_1 f(x_0+h) + A_2 f(x_0+2h)$ 的系数使其对尽可能高次多项式精确成立，并给出截断误差表达式。`,
            hint: R`在 $x_0$ 处将 $f(x_0+h)$ 和 $f(x_0+2h)$ Taylor 展开到 $h^3$ 项，比较 $f(x_0), f'(x_0), f''(x_0)$ 系数！`,
            solution: R`
              <p>展开相加：</p>
              $$A_0f_0 + A_1\left(f_0+hf'_0+\frac{h^2}{2}f''_0+\frac{h^3}{6}f'''_0+\cdots\right) + A_2\left(f_0+2hf'_0+2h^2f''_0+\frac{4h^3}{3}f'''_0+\cdots\right)$$
              <p>令 $f_0, f'_0$ 系数为 $0$、$f''_0$ 系数为 $1$：
              $$\begin{cases}A_0+A_1+A_2=0\\ A_1+2A_2=0\\ \frac{1}{2}A_1+2A_2=\frac{1}{h^2}\end{cases}\implies A_0=\frac{1}{h^2},\quad A_1=-\frac{2}{h^2},\quad A_2=\frac{1}{h^2}$$
              故 $f''(x_0)\approx \dfrac{f(x_0)-2f(x_0+h)+f(x_0+2h)}{h^2}$。<br/>
              回代 $h^3$ 项系数：$\left(\frac{1}{6}A_1+\frac{4}{3}A_2\right)h^3 = \frac{-2+8}{6}h = h$，故截断误差 $R[f] = f''(x_0) - Q[f] = \mathbf{-h f'''(\xi)}$（代数精度 $m=2$）。</p>`
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-ch6-1',
        type: 'fill',
        label: '自测 1（Gauss 求积误差秒杀 + 中心二阶导代数精度）',
        tags: ['Gauss求积', '数值微分'],
        question: R`用 3 点高斯型求积公式计算 $\displaystyle\int_0^1 (x^5 - 2x^3 + 7)\,dx$ 时，截断误差为 ______；公式 $f''(x)\approx\dfrac{f(x+h)-2f(x)+f(x-h)}{h^2}$ 的代数精度为 ______。`,
        answerDisplay: R`$0,\; 3$`,
        accept: ['0,3'],
        solution: R`3 点高斯求积最高代数精度为 $2\times 3 - 1 = 5$，被积多项式次数为 $5\le 5$，故截断误差严格为 <strong>$0$</strong>！<br/>中心二阶差分对 $1, x, x^2, x^3$ 均精确成立（$x^3$ 代入为 $\frac{6xh^2}{h^2}=6x=(x^3)''$），对 $x^4$ 误差为 $-2h^2\neq 0$，故代数精度为 <strong>$3$</strong>！`
      },
      {
        id: 'q-ch6-2',
        type: 'fill',
        label: '自测 2（Simpson 公式直接计算）',
        tags: ['Simpson公式'],
        question: R`已知 $f(0)=2,\; f(0.5)=1,\; f(1)=4$，用 Simpson 公式求得 $\displaystyle\int_0^1 f(x)dx \approx \underline{\qquad}$。`,
        answerDisplay: R`$\frac{5}{3}$（或 5/3）`,
        accept: ['5/3', '1.6667', '1.67'],
        solution: R`$S=\dfrac{1-0}{6}[f(0)+4f(0.5)+f(1)] = \dfrac{1}{6}(2+4\times 1+4) = \dfrac{10}{6} = \mathbf{\dfrac{5}{3}}$。（卷三填空原题！）`
      }
    ]
  };
})();

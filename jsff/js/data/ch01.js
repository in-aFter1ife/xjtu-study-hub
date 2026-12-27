/* ============================================================
   第 1 章：绪论（全 25 页 PPT + 参考书补充 + 总结例题全覆盖）
   循序渐进精讲版
   ============================================================ */
(function () {
  const R = String.raw;

  window.JSFF_COURSE.chapters[1] = {
    id: 1,
    title: '绪论',
    subtitle: '误差分析基础',
    pptPages: 25,
    examWeight: '填空 1 空（3分）· 全书误差语言基石',
    studyHours: '2 小时（Day 1）',
    handCalcWarning: '极简四则估算 + 有效数字计数，绝不能丢的 3 分送分题',
    summary: '建立数值计算的底层世界观：四大误差来源、有效数字严格判据、计算机浮点数系 F(β,t,L,U) 计数与溢出、浮点运算四原则（防相近数相减）、问题性态（条件数）与算法数值稳定性。',
    prereq: R`
      <p>本章前置知识要求较低，只需回顾以下 2 项高等数学基础：</p>
      <ul>
        <li><strong>多元函数全微分</strong>：$y=\varphi(x_1,\dots,x_n)$ 的微小增量 $\Delta y \approx \sum_{i=1}^n \frac{\partial\varphi}{\partial x_i}\Delta x_i$（用于推导多参数误差传播与条件数）。</li>
        <li><strong>分部积分与裂项技巧</strong>：$\int x^k e^x dx$ 的递推与分子有理化 $\sqrt{x+1}-\sqrt{x}=\frac{1}{\sqrt{x+1}+\sqrt{x}}$。</li>
      </ul>`,
    roadmap: [
      {
        step: '01 · 起点',
        title: '解析解走不通，改用数值算法',
        desc: '99% 的工程方程、积分和微分方程写不出闭式公式，只能交给计算机用加减乘除一步步逼近。',
        pain: '痛点：只要用近似，结果就一定带“误差”——怎么量化准不准？'
      },
      {
        step: '02 · 度量尺',
        title: '误差分类、误差限与有效数字',
        desc: '分清截断误差与舍入误差，用绝对/相对误差限和“半个末位单位”严格定义有效数字位数。',
        pain: '痛点：人脑可以无限位思考，但计算机内存有限，数字怎么存？'
      },
      {
        step: '03 · 硬件真相',
        title: '浮点数系 F(β,t,L,U) 与避坑四原则',
        desc: '有限尾数 $t$ 和有限指数 $[L,U]$ 会触发上溢/下溢、大数吃小数、相近数相减瞬间失真。',
        pain: '痛点：就算完全遵守四原则，为什么有的题稍微碰一下数据答案就狂飙？'
      },
      {
        step: '04 · 终极裁判',
        title: '问题性态（条件数）与算法稳定性',
        desc: R`分清“题目天生病态”与“算法设计脆弱”，用 $\mathrm{flop}$ 衡量快慢，守住“良态+稳定=可靠”铁律。`,
        pain: '通关：建立整门课通用的误差语言，正式进军第 2–9 章核心算法！'
      }
    ],
    sections: [
      {
        id: 'ch1-s1',
        title: '1.1 什么是计算方法与三大问题类型',
        tier: 'ppt',
        pptRange: 'PPT P1–P3',
        intuition: R`数学课教的是“解析解”（写出闭式公式），但真实工程里 99% 的高次方程、积分、微分方程<strong>根本写不出解析解</strong>。《计算方法》的任务就是：设计能交给计算机只用加减乘除算出来的<strong>数值算法</strong>，并严格分析它“准不准（可靠性）”和“快不快（效率）”。`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 问题引入：为何在高等数学与线性代数之后仍需学习《计算方法》？</div>
            <p>先考察两个形式极为简洁的数学问题：</p>
            <p style="margin:6px 0 6px 14px;">① 解方程 $e^x + x - 3 = 0$；&nbsp;&nbsp;&nbsp;&nbsp;② 算定积分 $\displaystyle\int_0^1 e^{-x^2}\,dx$。</p>
            <p>事实上，这两个问题都<strong>不存在初等函数形式的“解析解”</strong>，无法用有限步常规公式给出精确闭式结果。然而在航空航天、电力系统、气象预报与人工智能训练等实际工程场景中，每天需要求解的恰恰是成千上万个此类方程与积分。因此必须转换求解思路：<strong>既然无法直接求得完美闭式公式，就设计仅依赖加、减、乘、除四则运算的数值算法，交由计算机将结果逐步逼近至指定精度（例如小数点后 10 位）。</strong>这正是《计算方法》（亦称《数值分析》）诞生的根本原因。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 全局视角：本课程的核心任务框架</div>
            <p>初学时容易迷失在繁复的公式细节中，实际上全书 9 章、402 页课程 PPT 始终围绕 PPT P2 标红的<strong>三大核心任务</strong>展开：</p>
            <ol style="margin:6px 0 6px;padding-left:20px;">
              <li><strong>立规矩（基本概念）</strong>：首先建立衡量算法“精度、稳定性与效率”的标尺，即误差、范数、条件数、收敛阶、稳定性等贯穿全书的核心术语；</li>
              <li><strong>造工具（数值方法）</strong>：针对线性方程组、插值、函数逼近、数值微积分、非线性方程、特征值与常微分方程，设计一套套仅需四则运算即可执行的算法；</li>
              <li><strong>做质检（数值特性分析）</strong>：算法构造完成后不能盲目套用，必须严格检验两大核心指标——<strong>可靠性（收敛性、稳定性、误差界）</strong>与<strong>计算效率（时间复杂度与空间复杂度）</strong>。</li>
            </ol>
            <div class="lecture-analogy">
              <strong>🧭 直观类比</strong>：高等数学如同“理论食谱设计”，追求推导出精确封闭的解析公式；计算方法则如同“工业级中央厨房”，无论原始数学问题多复杂，都能仅凭切、炒、煮（加减乘除）稳定产出数值解，并精确给出误差上界与运算耗时。
            </div>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 串联全书：9 章内容如何归入“三大问题类型”？</div>
            <p>全书 9 章内容虽各具侧重，但本质上可归纳为三大问题类型，建立这一全局框架有助于在后续学习中准确定位每一章的角色：</p>
            <table class="data-table">
              <thead><tr><th>问题大类</th><th>本质特征</th><th>对应后续章节</th></tr></thead>
              <tbody>
                <tr><td><strong>① 离散问题</strong></td><td>未知量本身即为有限个数值（向量或方程的根），通过直接法或迭代法求解</td><td>线性方程组直接法（Ch2）、迭代法（Ch3）、非线性方程（Ch7）、矩阵特征值（Ch8）</td></tr>
                <tr><td><strong>② 连续问题的离散化</strong></td><td>原问题涉及连续的积分、导数或微分方程，计算机无法直接处理连续量，需离散化为有限节点计算</td><td>数值积分与数值微分（Ch6）、常微分方程数值解（Ch9）、偏微分方程数值解</td></tr>
                <tr><td><strong>③ 离散问题的连续化</strong></td><td>实验或观测仅获得离散数据表 $(x_i,y_i)$，需反过来构造连续函数曲线穿过或逼近这些数据点</td><td>插值法（Ch4）、函数逼近与最小二乘拟合（Ch5）</td></tr>
              </tbody>
            </table>
          </div>

          <details class="pause-think">
            <summary>💡 思考验证：数学上完全等价的公式，交由计算机求得的结果是否必然一致？</summary>
            <div class="pause-think-body">
              <strong>结论是否定的，结果甚至可能天差地别。</strong>在纯数学中，解线性方程组使用 Cramer 法则与 Gauss 消去法、计算 $\sqrt{10001}-\sqrt{10000}$ 直接相减与分子有理化、求二次方程实根直接相减与借助韦达定理，在理论上 100% 等价；但在计算机有限字长条件下，不同算法的数值表现差异悬殊——有的可在 1 毫秒内得到 16 位精确数字，有的则计算量过大无法完成，或直接导致 100% 的相对误差。<strong>这正是 1.2–1.4 节将要揭示的底层机理。</strong>
            </div>
          </details>

          <div class="callout theorem">
            <div class="callout-title">📌 课程三大核心任务收束（PPT P2 标红）</div>
            <ol style="margin:4px 0 0;padding-left:20px;">
              <li>介绍数值计算中的最基本<strong>概念</strong>（误差、范数、条件数、收敛阶、稳定性）；</li>
              <li>设计常见应用问题的<strong>数值处理方法</strong>（方程组、插值、逼近、微积分、ODE）；</li>
              <li>对数值方法的<strong>数值特性</strong>进行研究：重点分析方法的<strong>可靠性</strong>（收敛性、稳定性、误差界）与<strong>效率</strong>（时间/空间复杂度）。</li>
            </ol>
          </div>`,
        refSupplement: R`
          <p><strong>李乃成/梅立泉《数值分析》1.1 节补充：</strong>可行有效的计算机数值算法必须具备三大特点：</p>
          <ol>
            <li><strong>可执行性</strong>：面向计算机，只包含加、减、乘、除四则运算和逻辑判断；</li>
            <li><strong>理论可靠性</strong>：必须有严格的收敛性、稳定性与误差界分析；</li>
            <li><strong>良好的计算复杂度</strong>：兼顾时间复杂度（浮点运算量 $\mathrm{flop}$）与空间复杂度（内存占用）。</li>
          </ol>`
      },
      {
        id: 'ch1-s2',
        title: '1.2 误差分类、误差限与有效数字（★ 必考填空！）',
        tier: 'core',
        pptRange: 'PPT P4–P7 + 总结 P3, P6',
        intuition: R`近似值到底有几位“靠谱”的数字？不是数它写了几个小数位，而是看它和真实值的差距有没有超过<strong>最后一位的半个单位</strong>！这就是四舍五入背后的严格数学定义。`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 问题引入：同样相差 1 厘米，为何一次测量精度极高、另一次却彻底失真？</div>
            <p>考虑使用同一把皮尺进行的两次测量：第一次测量人体身高，真实值 $175\,\mathrm{cm}$，测得 $176\,\mathrm{cm}$，偏差 $1\,\mathrm{cm}$；第二次测量一只蚂蚁的身长，真实值 $0.5\,\mathrm{cm}$，偏差同样为 $1\,\mathrm{cm}$。两次测量的绝对偏差完全一致，但精确程度却截然不同。</p>
            <p>前者相对偏差仅为 $\frac{1}{175}\approx 0.57\%$，完全处于可接受范围；后者相对偏差高达 $200\%$，结果已完全失真。顺着这一直观现象，下面系统梳理误差的四大来源、绝对误差与相对误差的度量方式，以及<strong>高频必考（3 分填空）的有效数字严格判据</strong>。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 误差的四大来源与分工</div>
            <p>运用计算机求解实际工程问题时，误差会沿“现实问题 $\to$ 数学模型 $\to$ 输入数据 $\to$ 近似公式 $\to$ 计算机算术”逐级引入，对应四类误差：</p>
            <table class="data-table">
              <thead><tr><th>误差类型</th><th>产生原因与实例</th><th>课程关注度</th></tr></thead>
              <tbody>
                <tr><td>01 模型误差</td><td>建立数学模型时忽略空气阻力、摩擦等次要因素</td><td>物理/应用数学阶段</td></tr>
                <tr><td>02 数据误差（观测误差）</td><td>原始输入数据由尺子、传感器测量得到，固有观测噪声</td><td>输入扰动分析</td></tr>
                <tr><td><strong>03 截断误差（方法误差）</strong></td><td>用有限近似公式替代无限/复杂过程（如将 $e^x=\sum_{k=0}^\infty \frac{x^k}{k!}$ 截断到前 4 项、用梯形面积代替曲边积分）</td><td><span class="tier-tag tier-core">核心研究</span></td></tr>
                <tr><td><strong>04 舍入误差（计算误差）</strong></td><td>计算机字长有限，$\pi=3.1415926\dots$ 或 $\frac{1}{3}=0.3333\dots$ 无法精确存储，每步运算均被迫四舍五入</td><td><span class="tier-tag tier-core">核心研究</span></td></tr>
              </tbody>
            </table>
            <p>简言之：<strong>截断误差源于“数学公式本身截去无穷余项”，舍入误差源于“计算机存储位数有限”</strong>，后续各章的数值分析主要围绕这两类误差展开。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 绝对误差与相对误差：真值未知时的实用估计</div>
            <p>设真实值（准确值）为 $x$，计算得到的近似值为 $\tilde{x}$：</p>
            <ul>
              <li><strong>绝对误差</strong>直接取差值：$\Delta x = x - \tilde{x}$（带符号，有时亦直接指绝对值 $|x-\tilde{x}|$）。实际问题中通常无法确知精确差值，但可确定其<strong>绝不超过某一正数 $\varepsilon$</strong>，即 $|x-\tilde{x}|\le \varepsilon$，这一上界 $\varepsilon$ 称为<strong>绝对误差限（界）</strong>，记作 $x = \tilde{x}\pm \varepsilon$。</li>
              <li><strong>相对误差</strong>是将绝对误差除以真值大小：$\delta x = \dfrac{x-\tilde{x}}{x}$（由此即可准确区分前述“测身高差 $1\,\mathrm{cm}$”与“测蚂蚁差 $1\,\mathrm{cm}$”的精度差异）。同理，满足 $|\delta x|\le \varepsilon_r$ 的正数 $\varepsilon_r$ 称为<strong>相对误差限（界）</strong>，记作 $x=\tilde{x}(1\pm \varepsilon_r)$。</li>
            </ul>
            <p><strong>【核心要点 · PPT P6 红圈实用公式】</strong>：按定义计算相对误差需要除以真值 $x$，然而实际计算中真值 $x$ 往往未知。当近似值 $\tilde{x}$ 已具有较高精度（即 $\frac{|\Delta \tilde{x}|}{|\tilde{x}|}$ 很小）时，以 $\tilde{x}$ 替代分母中的 $x$ 所带来的差异属于高阶小量，因此工程与考试中普遍采用：</p>
            $$|\delta x| \approx \frac{|x - \tilde{x}|}{|\tilde{x}|}$$
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 有效数字的本质：从“半个末位单位”严格定义</div>
            <p>有效数字是本节<strong>最易设陷的 3 分填空考点</strong>。先考察一个典型案例：已知圆周率真值 $\pi = 3.1415926\dots$，若取近似值 $\tilde{x} = 3.1415$，仅因为表面写出了 5 个数字就认定其具有 5 位有效数字，这是<strong>完全错误的</strong>。</p>
            <p>原因在于：近似值 $3.1415$ 的末位在小数点后第 4 位（万分位 $10^{-4}$）。这一位数字若要真正“有效”，真值与近似值之间的偏差绝不能超过<strong>该末位的半个单位</strong>（即 $0.5\times 10^{-4} = 0.00005$，这正是四舍五入允许的最大误差）。</p>
            <p>直接计算偏差并检验：$|3.1415926 - 3.1415| = 0.0000926$。对比可知 $0.0000926 > 0.00005$，说明直接截断未进位使得末位 <code>5</code> 与正确的四舍五入值 <code>6</code> 偏离近一个单位，<strong>第 5 位并不可靠</strong>。退一步检验第 4 位（千分位，半个单位为 $0.0005$）：$0.0000926 \le 0.0005$ 严格成立。因此，$3.1415$ 仅具有 <strong>4 位</strong>有效数字。</p>
            <p>将上述检验标准提炼为普适的数学定义，首先将任意非零数统一写作<strong>规格化十进制浮点形式</strong>（小数点前为 $0$，小数点后第一位 $d_1$ 必须非零）：</p>
            $$\tilde{x} = \pm 0.d_1 d_2 \cdots d_t \times 10^l \qquad (1\le d_1 \le 9)$$
            <p>观察可知，第 $t$ 位数字 $d_t$ 的实际位权为 $10^{-t}\times 10^l = 10^{l-t}$，其<strong>“半个末位单位”</strong>即为 $0.5\times 10^{l-t}$。因此，只要满足：</p>
            $$|x - \tilde{x}| \le 0.5 \times 10^{l-t}$$
            <p>即可严格判定：$\tilde{x}$ 具有 <strong>$t$ 位有效数字</strong>。（注：许多参考书将有效位数记作 $n$、首数字记作 $a_1$、指数记作 $m$，写作 $|x-\tilde{x}|\le \frac{1}{2}\times 10^{m-n}$，二者完全等价。）</p>
          </div>

          <details class="pause-think">
            <summary>💡 思考验证：近似数 0.000100200 为何前导零不计入有效数字，而末尾零必须计入？</summary>
            <div class="pause-think-body">
              将 <code>0.000100200</code> 改写为规格化形式即可一目了然：$0.000100200 = 0.100200 \times 10^{-3}$。<br/>
              左侧的 <code>0.000</code> 仅用于确定小数点位置（决定指数 $l=-3$），改变计量单位（例如将米换算为毫米）时这些前导零即会消失，不携带任何精度信息；而右侧末尾的两个 <code>00</code> 实打实地占据了 $d_5=0, d_6=0$ 的数位，表明数值已精确到该位，且绝对误差不超过最末位的半个单位 $0.5\times 10^{-9}$。因此遵循<strong>“左零不算，右零全算”</strong>规则，共 6 位有效数字。
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 4 步 · 深入推导：有效数字位数与“相对误差限”的双向换算</div>
            <p>进一步思考：已知一个数具有 4 位有效数字，其相对误差限是否就等于 $10^{-4}$？实际上，它还取决于<strong>第一位非零数字 $a_1$（即 $d_1$）的大小</strong>。</p>
            <p>对比两个同为 3 位有效数字的数：$1.00$ 与 $9.99$。二者的绝对误差限均为 $0.005$，但换算为相对误差限时差异显著：</p>
            <ul>
              <li>$1.00$ 的相对误差限高达 $\dfrac{0.005}{1.00} = 0.5\%$；</li>
              <li>$9.99$ 的相对误差限仅为 $\dfrac{0.005}{9.99} \approx 0.05\%$——相对精度高出近 <strong>10 倍</strong>。</li>
            </ul>
            <p>这正是参考教材中经典互推定理的直观来源：有效数字位数越多，相对误差越小；而且<strong>首数字 $a_1$ 越大，相对误差限 $\dfrac{1}{2a_1}\times 10^{-(n-1)}$ 越紧</strong>。下方分步推导将用 4 个步骤完整证明该双向结论。</p>
          </div>

          <div class="callout theorem">
            <div class="callout-title">定义 1.2.1 &amp; 定义 1.2.2：绝对误差与相对误差（PPT P5–P6）</div>
            <p>设 $x$ 为准确值，$\tilde{x}$ 为其近似值：</p>
            <ul>
              <li><strong>绝对误差</strong>：$\Delta x = x - \tilde{x}$（或 $|\Delta x| = |x - \tilde{x}|$）。若 $|\Delta x| \le \varepsilon$，称 $\varepsilon$ 为<strong>绝对误差限（界）</strong>，记 $x = \tilde{x} \pm \varepsilon$。</li>
              <li><strong>相对误差</strong>：$\delta x = \dfrac{x - \tilde{x}}{x}$（或 $|\delta x| = \left|\dfrac{x - \tilde{x}}{x}\right|$）。若 $|\delta x| \le \varepsilon_r$，称 $\varepsilon_r$ 为<strong>相对误差限（界）</strong>，记 $x = \tilde{x}(1 \pm \varepsilon_r)$。</li>
              <li><strong>【红圈实用公式】</strong>实际中真值 $x$ 未知，当 $\frac{|\Delta \tilde{x}|}{|\tilde{x}|}$ 很小时，取 $|\delta x| \approx \dfrac{|x - \tilde{x}|}{|\tilde{x}|}$。</li>
            </ul>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 必考定义与考场秒杀口诀（PPT P7 红星 ★ + 总结 P3）</div>
            <p>1. <strong>准确到 $n$ 位小数</strong>：若 $|x - \tilde{x}| \le 0.5 \times 10^{-n} = \dfrac{1}{2} \times 10^{-n}$，称 $\tilde{x}$ 准确到小数点后第 $n$ 位。</p>
            <p>2. <strong>有效数字严格定义</strong>：将真值与近似值写成规格化十进制浮点形式：</p>
            $$x = \pm 0.d_1 d_2 \cdots d_t \cdots \times 10^l,\qquad \tilde{x} = \pm 0.d_1 d_2 \cdots \tilde{d}_t \times 10^l \quad (d_1 \neq 0)$$
            <p>如果满足 <strong>$|x - \tilde{x}| \le 0.5 \times 10^{l-t}$</strong>，则称近似值 $\tilde{x}$ 具有 <strong>$t$ 位有效数字</strong>。</p>
            <p style="margin-top:8px;"><strong>⚡ 闭卷填空两种问法秒杀口诀（3套真题全考过！）</strong>：</p>
            <ol style="margin:4px 0 0;padding-left:20px;">
              <li><strong>只给一个近似数问有几位有效数字</strong>（如 <code>0.000100200</code>）：默认它已按四舍五入截取，口诀<strong>“左零不算，右零全算”</strong>——从左边第一个非零数字 <code>1</code> 开始数到最末位：<code>1,0,0,2,0,0</code> $\implies$ <strong>6 位</strong>！</li>
              <li><strong>同时给准确值 $x^*$ 和近似值 $x$</strong>（如 $x^*=0.064831,\; x=0.064$）：<strong>千万别直接数 $x$ 的位数！</strong>必须严格三步走：<strong>① 规格化找指数 $l$ $\to$ ② 做差算 $|x^*-x|$ $\to$ ③ 对照 $0.5\times 10^{l-t}$ 试探最大 $t$</strong>：
                <ul>
                  <li>$0.064 = 0.64 \times 10^{-1} \implies l = -1$；</li>
                  <li>$|0.064831 - 0.064| = 0.000831 = 0.831 \times 10^{-3}$；</li>
                  <li>检验 $t=2$：$0.5\times 10^{-1-2} = 0.5\times 10^{-3} = 0.0005$，而 $0.000831 > 0.0005$，<strong>不满足 2 位！</strong></li>
                  <li>检验 $t=1$：$0.5\times 10^{-1-1} = 0.005$，$0.000831 \le 0.005$ 满足！所以只有 <strong>1 位</strong>有效数字！（超经典陷阱！）</li>
                </ul>
              </li>
            </ol>
          </div>`,
        derivation: {
          title: '分步逐行推导：有效数字位数 n 与相对误差限 1/(2a₁)·10^-(n-1) 双向互推（4步）',
          steps: [
            {
              label: '第 1 步 · 写出规格化形式与有效数字定义',
              body: R`<p>将近似值 $\tilde{x}$ 写成规格化十进制浮点形式（约定首非零数字为 $a_1$，指数为 $m$，有效数字位数为 $n$）：</p>
                $$\tilde{x} = \pm 0.a_1 a_2 \cdots a_n \times 10^m \qquad (1\le a_1 \le 9)$$
                <p>由有效数字的严格定义，$\tilde{x}$ 有 $n$ 位有效数字 $\iff$ 绝对误差不超过末位的半个单位：</p>
                $$|x - \tilde{x}| \le \frac{1}{2}\times 10^{m-n}$$
                <p>接下来需要将绝对误差 $|x-\tilde{x}|$ 与相对误差 $|\delta x|\approx \dfrac{|x-\tilde{x}|}{|\tilde{x}|}$ 建立联系，关键在于<strong>对分母 $|\tilde{x}|$ 给出上下界估计</strong>。</p>`
            },
            {
              label: '第 2 步 · 正向推导（由 n 位有效数字 → 相对误差限上界）',
              body: R`<p>要对分式 $\dfrac{|x-\tilde{x}|}{|\tilde{x}|}$ 求<strong>上界</strong>，分子需放大、分母需<strong>缩小</strong>。观察 $\tilde{x}$ 的结构，将 $a_2,\dots,a_n$ 全部置零，立即可得分母的下界：</p>
                $$|\tilde{x}| = 0.a_1 a_2 \cdots a_n \times 10^m \ge 0.a_1 \times 10^m = a_1 \times 10^{m-1}$$
                <p>分子以 $\frac{1}{2}\times 10^{m-n}$ 放大，分母以 $a_1\times 10^{m-1}$ 缩小，约去 $10^m$ 即得：</p>
                $$|\delta x| \approx \frac{|x - \tilde{x}|}{|\tilde{x}|} \le \frac{\frac{1}{2}\times 10^{m-n}}{a_1\times 10^{m-1}} = \mathbf{\frac{1}{2a_1}\times 10^{-(n-1)}}$$
                <p><strong>结论（正向）</strong>：只要具有 $n$ 位有效数字，其相对误差限就不超过 $\dfrac{1}{2a_1}\times 10^{-(n-1)}$。</p>`
            },
            {
              label: '第 3 步 · 逆向推导（由相对误差限 → 保证至少 n 位有效数字）',
              body: R`<p>反过来，已知 $|\delta x| \le \varepsilon_r$，欲反推绝对误差 $|x-\tilde{x}| \approx |\tilde{x}|\cdot|\delta x| \le \frac{1}{2}\times 10^{m-n}$，此时需对 $|\tilde{x}|$ 寻找<strong>上界</strong>。将首数字 $a_1$ 进 1，可得严格上界：</p>
                $$|\tilde{x}| = 0.a_1 a_2 \cdots a_n \times 10^m \lt 0.(a_1+1)\times 10^m = (a_1+1)\times 10^{m-1}$$
                <p>因此，只要相对误差限满足 $\varepsilon_r \le \dfrac{1}{2(a_1+1)}\times 10^{-(n-1)}$，就有：</p>
                $$|x - \tilde{x}| \approx |\tilde{x}|\cdot |\delta x| \lt (a_1+1)\times 10^{m-1} \cdot \frac{1}{2(a_1+1)}\times 10^{-(n-1)} = \frac{1}{2}\times 10^{m-n}$$
                <p><strong>结论（逆向）</strong>：满足 $\varepsilon_r \le \dfrac{1}{2(a_1+1)}\times 10^{-(n-1)}$，即可严格保证 $\tilde{x}$ <strong>至少具有 $n$ 位有效数字</strong>（注意分母为 $a_1+1$，较正向公式多加 1，正是为了抵消上界放缩）。</p>`
            },
            {
              label: '第 4 步 · 实战验算：为什么首数字 a₁ 决定了精度红利？',
              body: R`<p><strong>考题型示例</strong>：要使 $\sqrt{2} \approx 1.41421\dots$ 的近似值相对误差不超过 $10^{-4}$，至少要取几位有效数字？</p>
                <p>这里首数字 $a_1 = 1$。套用正向保证公式，要求上界 $\dfrac{1}{2a_1}\times 10^{-(n-1)} = \dfrac{1}{2}\times 10^{-(n-1)} \le 10^{-4}$：</p>
                <ul>
                  <li>试 $n=4$：$\frac{1}{2}\times 10^{-3} = 5\times 10^{-4} > 10^{-4}$（不够！）；</li>
                  <li>试 $n=5$：$\frac{1}{2}\times 10^{-4} = 5\times 10^{-5} \le 10^{-4}$（达标！）。故至少取 <strong>5 位</strong>有效数字（即 $1.4142$）。</li>
                </ul>
                <p>若是首数字 $a_1=9$ 的数（如 $\sqrt{98}\approx 9.899\dots$），$n=4$ 时上界为 $\frac{1}{18}\times 10^{-3}\approx 5.56\times 10^{-5}\le 10^{-4}$，<strong>4 位就够了</strong>——首数字越大，自带的“相对精度红利”越高！</p>`
            }
          ]
        },
        refSupplement: R`
          <p><strong>参考书补充定理（有效数字与相对误差限的互推关系）：</strong></p>
          <ul>
            <li>若 $\tilde{x} = \pm 0.d_1 d_2 \cdots d_t \times 10^l$（$d_1 \neq 0$，参考书常记作 $a_1, n$）有 $t$ 位有效数字，则其相对误差限满足：
              $$\varepsilon_r \le \frac{1}{2 d_1} \times 10^{-(t-1)}$$</li>
            <li>反之，若近似值 $\tilde{x}$ 的相对误差限满足 $\varepsilon_r \le \dfrac{1}{2(d_1+1)} \times 10^{-(t-1)}$，则 $\tilde{x}$ 至少有 $t$ 位有效数字。</li>
          </ul>`,
        examples: [
          {
            id: 'ex-ch1-sig1',
            title: '总结高频例题：直接数有效数字 vs 给定真值判有效数字',
            source: '总结 P6 / 卷二第1题 / 卷三第1题',
            tier: 'core',
            question: R`(1) 近似数 $0.000100200$ 有多少位有效数字？<br/>(2) 已知准确值 $x^*=0.064831$，其近似数 $x=0.064$ 有几位有效数字？<br/>(3) 近似数 $x^*=0.231$ 关于真数 $0.229$ 有几位有效数字？`,
            hint: R`第(1)问用“左零不算、右零全算”；第(2)(3)问绝对不能偷懒直接数位数！先写规格化指数 $l$，算出绝对误差 $|x-\tilde{x}|$ 后逐个试探 $0.5\times 10^{l-t}$。`,
            solution: R`
              <p><strong>(1)</strong> 先看清题干只给了一个近似数（默认四舍五入得来）。$0.000100200 = 0.100200\times 10^{-3}$，从左起第一个非零数字 <code>1</code> 到末尾依次为 <code>1,0,0,2,0,0</code>（左边 4 个 0 只管小数点位置，不算；右边 2 个 0 代表精度，必须算），共 <strong>6</strong> 位有效数字。</p>
              <p><strong>(2)</strong> 给定真值时必须严格按定义检验。先规格化近似值：$x=0.064=0.64\times 10^{-1}$，故指数 $l=-1$。计算绝对误差：$|0.064831-0.064|=0.000831 = 0.831\times 10^{-3}$。<br/>
              • 试探 $t=2$：门槛是 $0.5\times 10^{l-t} = 0.5\times 10^{-1-2} = 0.0005$，而 $0.000831 > 0.0005$（超标，说明 <code>4</code> 这一位不可靠，其实四舍五入应写成 $0.065$！）；<br/>
              • 试探 $t=1$：门槛是 $0.5\times 10^{-1-1} = 0.005$，$0.000831 \le 0.005$（过关！）。<br/>
              故 $t=1$，只有 <strong>1</strong> 位有效数字。</p>
              <p><strong>(3)</strong> 规格化近似值：$0.231=0.231\times 10^0$，故 $l=0$。绝对误差 $|0.231-0.229|=0.002$。<br/>
              • 试探 $t=3$：门槛 $0.5\times 10^{0-3}=0.0005 \lt 0.002$（不成立）；<br/>
              • 试探 $t=2$：门槛 $0.5\times 10^{0-2}=0.005 \ge 0.002$（成立！）。<br/>
              故有 <strong>2</strong> 位有效数字。（注意：尽管 $0.231$ 和 $0.229$ 的小数点后第 2 位长得不一样——一个是 3 一个是 2，但只要总差值没超过第 2 位的半个单位 $0.005$，它依然实打实有 2 位有效数字！）</p>`
          }
        ]
      },
      {
        id: 'ch1-s3',
        title: '1.3 浮点数系 F(β, t, L, U) 与浮点运算四原则',
        tier: 'core',
        pptRange: 'PPT P8–P16 + 总结 P3–P4, P6',
        intuition: R`计算机不能存无穷多个实数，只能用有限位尾数 $t$ 和有限范围指数 $[L,U]$ 来表示数字。这直接导致三个反直觉现象：<strong>运算不封闭（会溢出）、大数吃小数、以及相近数相减瞬间丢失有效数字</strong>！`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">🧭 直观切入：为何计算机算 $1234 + 0.3521$ 会等于 $1234$，某些简单运算甚至错到 100%？</div>
            <p>考察一台仅有 <strong>4 位有效数字</strong> 的十进制模型计算机 $F(10, 4, -10, 10)$，用它执行两项极为基础的算术运算：</p>
            <p style="margin:6px 0 6px 14px;">① 计算 $1234 + 0.3521$；&nbsp;&nbsp;&nbsp;&nbsp;② 计算 $\sqrt{10001} - \sqrt{10000}$。</p>
            <p>计算结果颇为反直觉：第一项结果为 $1234$（$0.3521$ 完全丢失）；第二项结果为 $0$（而真实值约为 $0.005$，<strong>相对误差高达 100%</strong>）。掌握计算机存储实数的底层结构——浮点数系 $F(\beta,t,L,U)$ 之后，这些看似反常的现象皆可迎刃而解。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 解析浮点数系结构：F(β, t, L, U) 的四个核心参数</div>
            <p>计算机采用<strong>规格化浮点表示</strong>（类似科学计数法，但约定小数点位于第一位非零数字左侧）：</p>
            $$fl(x) = \pm 0.x_1 x_2 \cdots x_t \times \beta^l = \pm\left(\frac{x_1}{\beta}+\frac{x_2}{\beta^2}+\cdots+\frac{x_t}{\beta^t}\right)\times \beta^l$$
            <p>四个参数各司其职：</p>
            <ul>
              <li>$\beta$（基数 / 进制）：常用二进制 $\beta=2$ 或手算分析用的十进制 $\beta=10$；</li>
              <li>$t$（尾数位数 / 字长）：决定<strong>精度</strong>。为保证表示唯一，规定首尾数 $1\le x_1 \lt \beta$（非零），其余 $t-1$ 位满足 $0\le x_j \lt \beta$；</li>
              <li>$[L, U]$（阶码/指数上下界）：$L\le l \le U$，决定可表示数值的<strong>动态范围</strong>。</li>
            </ul>
            <p>运用组合计数原理，可直接推导出以下两个高频考点公式（无需机械记忆）：</p>
            <ol style="margin:6px 0 6px;padding-left:20px;">
              <li><strong>该浮点数系总共能表示多少个不同的数？</strong><br/>
                由乘法原理：正负号有 <strong>$2$</strong> 种选法 $\times$ 首位非零数字 $x_1$ 有 <strong>$(\beta-1)$</strong> 种 $\times$ 后续 $t-1$ 位尾数每位有 $\beta$ 种共 <strong>$\beta^{t-1}$</strong> 种 $\times$ 指数 $l$ 从 $L$ 到 $U$ 有 <strong>$(U-L+1)$</strong> 种，最后<strong>不可遗漏单独表示的数字 $0$（$+1$）</strong>，合即得：
                $$N = 2(\beta-1)\beta^{t-1}(U-L+1) + 1$$</li>
              <li><strong>最大正数与最小正数分别是多少？</strong><br/>
                • <strong>最大正数 $fl_{\max}$</strong>：每位尾数均取最大值 $\beta-1$，指数取上限 $U$。$0.(\beta-1)(\beta-1)\cdots(\beta-1)_\beta$ 恰好比 $1$ 少一个末位单位 $\beta^{-t}$，故 $fl_{\max} = (1-\beta^{-t})\beta^U$。超出此界称为<strong>上溢（触发报错中断）</strong>。<br/>
                • <strong>最小正数 $fl_{\min}$</strong>：<strong>【易错提醒】</strong>首位不可为 $0$，最小只能取 $1$，其余尾数全 $0$，指数取下限 $L$，即 $0.10\cdots 0_\beta \times \beta^L = \beta^{-1}\cdot \beta^L = \mathbf{\beta^{L-1}}$（切忌遗漏指数中的 $-1$）。落入 $(0, fl_{\min})$ 称为<strong>下溢（通常自动置 $0$ 而不报错）</strong>。</li>
            </ol>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 机器精度与浮点运算的“三类典型误差失真”</div>
            <p>将任意实数 $x$ 存入 $F(\beta, t, L, U)$ 时，经四舍五入变为 $fl(x)$。套用 1.2 节的相对误差限公式，因首位最小为 $x_1=1$，故舍入产生的相对误差恒满足：</p>
            $$|\delta(x)| = \left|\frac{x - fl(x)}{x}\right| \le \frac{1}{2}\beta^{-(t-1)}$$
            <p>这一仅由硬件参数决定的上界 $\frac{1}{2}\beta^{-(t-1)}$ 称为<strong>计算机的相对精度（机器精度）</strong>。每次四则运算（$+,-,\times,/$）都会引入一次舍入扰动：$fl(x\circ y) = (1-\delta)(x\circ y)$，其中 $|\delta|\le \frac{1}{2}\beta^{-(t-1)}$。</p>
            <p>单步舍入误差虽极微小，但在以下三种情形下却可能引发严重失真（PPT P13–P15）：</p>
            <ol style="margin:6px 0 6px;padding-left:20px;">
              <li><strong>情形①：指数越界</strong>——结果大于 $fl_{\max}$ 发生上溢报错，小于 $fl_{\min}$ 发生下溢归零。</li>
              <li><strong>情形②：“大数吃小数”</strong>——回到开头的 $1234 + 0.3521$（4 位机）。浮点加法须先<strong>对阶</strong>（小阶向大阶对齐）：
                $$1234 = 0.1234\times 10^4,\qquad 0.3521 = 0.00003521\times 10^4$$
                相加得 $0.12343521\times 10^4$，而尾数仅能保留 4 位，后面的 <code>3521</code> 被截断舍去，结果仍为 $0.1234\times 10^4 = 1234$，$0.3521$ 被彻底“吞没”。</li>
              <li><strong>情形③：“相近数相减”导致有效数字锐减</strong>——再看 $\sqrt{10001}-\sqrt{10000}$（4 位机）：$\sqrt{10001}\approx 100.005$ 存入 4 位机舍入为 $100.0$，$\sqrt{10000}=100.0$，相减即得 $0.000$，<strong>全部 4 位有效数字瞬间归零</strong>。又如求解小主元方程组 $10^{-4}x_1 + x_2 = 1,\; x_1 + x_2 = 2$（3 位机），若直接以 $10^{-4}$ 作除数消元，乘数高达 $10^4$，第 2 个方程变为 $(1-10^4)x_2 = 2-10^4$，大数吞没小数 $1$ 和 $2$，得出 $x_2=1.00$，回代第 1 式 $10^{-4}x_1 = 1 - 1.00 = 0 \implies x_1=0$（真解为 $x_1\approx 1.0001$）——<strong>极小除数同时触发了“大数吃小数”与“相近数相减”双重灾难。</strong></li>
            </ol>
          </div>

          <details class="pause-think">
            <summary>💡 思考验证：在 4 位十进制浮点机上计算 10000 与 10000 个 0.1 之和，应先加大的还是先加小的？</summary>
            <div class="pause-think-body">
              <strong>必须先加小的（按绝对值从小到大累加）。</strong><br/>
              • 若从大到小加：$10000 + 0.1 = 10000$（小数被吞没），继续加 $0.1$ 仍为 $10000$……累加一万次结果仍停留在 $10000$，整整丢失 $1000$；<br/>
              • 若从小到大加：先将一万个 $0.1$ 累加为 $1000$，最后计算 $1000 + 10000 = 11000$，<strong>精确命中真值</strong>（这正是浮点运算第 2 原则的直接体现）。
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 对症施策：浮点运算“四大黄金原则”与常用恒等变形</div>
            <p>针对上述各类误差失真情形，数值分析总结出考试高频考查的<strong>四条基本原则（PPT P16 红框）</strong>及对应变形技巧：</p>
            <ol style="margin:6px 0 6px;padding-left:20px;">
              <li><strong>避免产生大结果的运算，尤其避免绝对值很小的数作除数</strong>（第 2 章列主元消去法即为此而设）；</li>
              <li><strong>避免“大数”与“小数”直接相加减</strong>（级数求和应坚持<strong>从小到大累加</strong>，或先裂项化简）；</li>
              <li><strong>坚决避免相近数相减</strong>。常用四大变形技巧如下：
                <ul>
                  <li><strong>分子有理化</strong>：$\sqrt{x+1}-\sqrt{x} = \dfrac{1}{\sqrt{x+1}+\sqrt{x}}$（前述 4 位机计算 $\frac{1}{100.0+100.0}=0.005000$，4 位有效数字全对）；</li>
                  <li><strong>三角恒等变形</strong>：$1-\cos x = 2\sin^2\frac{x}{2}$（适用于 $x\approx 0$）；</li>
                  <li><strong>泰勒展开</strong>：如 $e^x - 1 \approx x + \frac{x^2}{2} + \frac{x^3}{6}$（适用于 $x\approx 0$）；</li>
                  <li><strong>韦达定理求小根</strong>：解 $x^2 - 2bx + c = 0$（$b\gg \sqrt{c}$）时，先用加法求大根 $x_1 = b+\sqrt{b^2-c}$，再利用 $x_2 = c/x_1$ 求小根，彻底规避 $b-\sqrt{b^2-c}$。</li>
                </ul>
              </li>
              <li><strong>简化运算步骤、减少乘除法次数</strong>：多项式求值优先采用<strong>秦九韶（Horner）嵌套算法</strong>，将 $O(n^2)$ 次乘法降至 $n$ 次。</li>
            </ol>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 浮点数系 $F(\beta, t, L, U)$ 全套必背公式（PPT P9–P11 + 总结 P3–P4）</div>
            <p>规格化 $\beta$ 进制 $t$ 位有效数字浮点数：
              $$fl(x) = \pm\left(\frac{x_1}{\beta}+\frac{x_2}{\beta^2}+\cdots+\frac{x_t}{\beta^t}\right)\times \beta^l = \pm 0.x_1x_2\cdots x_t \times \beta^l$$
              其中首尾数 $1\le x_1 \lt \beta$，其余 $0\le x_j \lt \beta\;(j=2,\dots,t)$，指数 $L\le l \le U$。</p>
            <ul>
              <li><strong>集合中数的总个数</strong>（含 $0$）：$\mathbf{2(\beta-1)\beta^{t-1}(U-L+1) + 1}$</li>
              <li><strong>最大正数（上溢界）</strong>：$fl_{\max} = \beta^U(1 - \beta^{-t})$；若 $|x|>fl_{\max}$ 发生<strong>上溢（报错中断）</strong>。</li>
              <li><strong>最小正数（下溢界）</strong>：$fl_{\min} = 0.10\cdots 0_\beta \times \beta^L = \mathbf{\beta^{L-1}}$；若 $0 \lt |x| \lt fl_{\min}$ 发生<strong>下溢（变为 $0$）</strong>。</li>
              <li><strong>舍入误差界</strong>：绝对舍入误差 $|x-fl(x)|\le \dfrac{1}{2}\beta^{l-t}$；相对舍入误差 $|\delta(x)| \le \mathbf{\dfrac{1}{2}\beta^{-(t-1)}}$（<strong>计算机相对精度 / 机器精度</strong>）。</li>
              <li><strong>浮点运算性质</strong>：$fl(x\pm y)=(1-\delta_1)(x\pm y),\; fl(xy)=(1-\delta_2)(xy),\; fl(x/y)=(1-\delta_3)(x/y)$。</li>
            </ul>
          </div>

          <div class="callout warn">
            <div class="callout-title">⚠️ 浮点数运算三种误差情况 &amp; 四大黄金原则速记（PPT P13–P16）</div>
            <p><strong>三种误差情况</strong>：(1) 指数越界（上溢出错、下溢变 0）；(2) 尾数超 $t$ 位必须舍入；(3) <strong>“大数吃小数”</strong>（如 4 位有效数字下 $1234+0.3521=1234$）。</p>
            <p><strong>四原则口诀</strong>：<strong>① 拒小除数大结果；② 拒大数吃小数（从小往大加）；③ 拒相近数相减（有理化/三角/泰勒/韦达）；④ 简步骤减乘除（秦九韶嵌套）</strong>。</p>
          </div>`,
        demo: {
          id: 'demo-ch1-float',
          title: '浮点数系 F(β,t,L,U) 分布图 + 相近数相减灾难模拟器'
        },
        examples: [
          {
            id: 'ex-ch1-fl1',
            title: '总结高频例题：浮点数系个数与最小正数',
            source: '总结 P6',
            tier: 'core',
            question: R`使用浮点数系 $F(\beta, t, L, U)$ 可以表示计算机中所有的浮点数，则个数为 ______；在 $F(10, 8, -38, +38)$ 中，能表示的最小正数是 ______。`,
            hint: R`直接套用总数公式与最小正数公式 $fl_{\min} = \beta^{L-1}$（千万别忘了规格化首位 $0.1$ 自带一个 $\beta^{-1}$！）。`,
            solution: R`
              <p><strong>① 个数</strong>：符号 2 种 × 首位 $(\beta-1)$ 种 × 后 $t-1$ 位 $\beta^{t-1}$ 种 × 指数 $(U-L+1)$ 种 + 零 $1$ 个 $= \mathbf{2(\beta-1)\beta^{t-1}(U-L+1)+1}$。</p>
              <p><strong>② 最小正数</strong>：规格化形式下首位最小取 $1$，其余全 $0$，指数取下界 $L=-38$，即 $0.10000000 \times 10^{-38} = 10^{-1} \times 10^{-38} = \mathbf{10^{-39}}$（套公式 $\beta^{L-1}=10^{-38-1}=10^{-39}$）。</p>`
          },
          {
            id: 'ex-ch1-rewrite',
            title: '总结高频例题：四大经典算式改写（防有效数字损失 + 减乘除）',
            source: '总结 P6',
            tier: 'core',
            question: R`(1) 为使计算 $y = 10 + \dfrac{3}{x-1} + \dfrac{4}{(x-1)^2} - \dfrac{6}{(x-1)^3}$ 的乘除法次数尽可能少，应如何改写？<br/>
            (2) 在 $F(10,4,-10,10)$ 下，如何计算 $x^2 - 16x + 1 = 0$ 的两个根使精度较高？<br/>
            (3) 当 $x \gg 1$ 时，$\sqrt{x+1}-\sqrt{x}$ 如何变形计算？<br/>
            (4) 改写算式使结果更准确：$\dfrac{1}{1\times 3}+\dfrac{1}{2\times 4}+\dfrac{1}{3\times 5}+\cdots+\dfrac{1}{99\times 101}$。`,
            hint: R`(1) 令 $t=\frac{1}{x-1}$ 后用秦九韶嵌套；(2) 大根用加法，小根用韦达定理 $x_1x_2=1$；(3) 分子有理化；(4) 裂项相消或从后往前小项先加。`,
            solution: R`
              <p><strong>(1) 秦九韶嵌套</strong>：把重复出现的 $\dfrac{1}{x-1}$ 打包成 $t = \dfrac{1}{x-1}$（只做 1 次除法！），再逐层提公因子写成 $y = 10 + t\big(3 + t(4 - 6t)\big)$，总共只需 <strong>1 次除法 + 3 次乘法</strong>（原式直接算需 6 次以上乘除）。</p>
              <p><strong>(2) 韦达定理绕开相近数相减</strong>：$\sqrt{16^2-4}=\sqrt{252}\approx 15.87$，与 $16$ 极接近。先用加法算不损失精度的大根：$x_1 = \dfrac{16+\sqrt{252}}{2} = 8 + \sqrt{63} \approx 15.94$；再用韦达定理 $x_1 x_2 = 1$ 算小根：$x_2 = \dfrac{1}{x_1} \approx 0.06274$（若直接用 $8-\sqrt{63}=8.000-7.937=0.063$，会瞬间丢失 2 位有效数字！）。</p>
              <p><strong>(3) 分子有理化</strong>：分子分母同乘 $(\sqrt{x+1}+\sqrt{x})$，得 $\sqrt{x+1}-\sqrt{x} = \dfrac{1}{\sqrt{x+1}+\sqrt{x}}$，把致命的相近数相减彻底转化为安全的正数相加。</p>
              <p><strong>(4) 裂项相消（最优）+ 从小到大加</strong>：因 $\dfrac{1}{k(k+2)} = \dfrac{1}{2}\left(\dfrac{1}{k}-\dfrac{1}{k+2}\right)$，中间项首尾抵消，原式精确化简为：
              $$\frac{1}{2}\left(1 + \frac{1}{2} - \frac{1}{100} - \frac{1}{101}\right) = \frac{3}{4} - \frac{201}{20200}$$
              （若必须数值累加，则应<strong>按从后往前、从小到大的顺序相加</strong>，防止“大数吃小数”。）</p>`
          }
        ]
      },
      {
        id: 'ch1-s4',
        title: '1.4 问题的性态（条件数）与算法稳定性、浮点运算量',
        tier: 'ppt',
        pptRange: 'PPT P17–P25 + 总结 P5',
        intuition: R`要分清<strong>“题目本身难伺候（病态问题）”</strong>和<strong>“解题方法太脆弱（不稳定算法）”</strong>！哪怕一个非常好算的良态问题，如果用了不稳定的递推算法（比如正向递推 $I_k = 1 - k I_{k-1}$），微小的舍入误差也会像滚雪球一样把答案彻底冲毁。`,
        content: R`
          <div class="lecture-lead">
            <div class="lecture-lead-title">📖 核心动机：计算结果失真，究竟源于“问题本身敏感”还是“算法设计脆弱”？</div>
            <p>当数值计算结果与真解偏差悬殊时，首先应当区分误差的根本属性：这属于<strong>“问题固有的敏感性（病态问题）”</strong>，还是<strong>“算法放大了舍入误差（算法数值不稳定）”</strong>？</p>
            <div class="lecture-analogy">
              <strong>⚖️ 直观类比</strong>：将一枚针尖朝下竖立在光滑玻璃板上，极微小的气流扰动（输入扰动 0.001%）便会使其倾倒——这对应<strong>病态问题</strong>，问题本身天生敏感，与操作方式无关；相反，将一块砖头平放于地面是典型的<strong>良态问题</strong>，若偏要将其抛向空中旋转数圈再接住导致摔碎，则属于<strong>算法数值不稳定</strong>，完全源于方法设计不当。
            </div>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 1 步 · 量化问题的敏感度：由微积分推导条件数</div>
            <p>如何定量刻画问题 $y=f(x)$ 是“玻璃上的针”还是“地上的砖”？核心思路是考察：给输入 $x$ 施加微小相对扰动 $\frac{|x-\tilde{x}|}{|x|}$ 时，输出 $f(x)$ 的相对变化 $\frac{|f(x)-f(\tilde{x})|}{|f(x)|}$ 被放大了多少倍。</p>
            <p>回顾高等数学的一阶线性近似：$f(x)-f(\tilde{x}) \approx f'(x)(x-\tilde{x})$。两边同除以 $f(x)$，并在右侧配出输入相对扰动 $\frac{x-\tilde{x}}{x}$：</p>
            $$\frac{|f(x)-f(\tilde{x})|}{|f(x)|} \approx \left|\frac{f'(x)(x-\tilde{x})}{f(x)}\right| = \underbrace{\left|x\frac{f'(x)}{f(x)}\right|}_{\text{放大倍数 } \mathrm{cond}(f)} \cdot \frac{|x-\tilde{x}|}{|x|}$$
            <p>由此可见，前方仅由问题本身决定的放大倍数 $\mathrm{cond}(f) \approx \left|x\dfrac{f'(x)}{f(x)}\right|$，即为<strong>单变量条件数</strong>：</p>
            <ul>
              <li>若 $\mathrm{cond}(f)$ 较小（例如 $1$ 或 $2$），输入扰动 $1\%$ 仅引起输出约 $1\%$ 的变化，称为<strong>良态问题</strong>；</li>
              <li>若 $\mathrm{cond}(f)$ 巨大（例如 $10^6$），输入微小扰动 $10^{-6}$ 即导致输出严重失真，称为<strong>病态问题</strong>；</li>
              <li><strong>【判别病态的经验法则（PPT P18）】</strong>：观察分母中的 $f(x)$——<strong>凡是问题的解 $f(x)$ 非常接近 $0$（而导数不接近 $0$）时，条件数将趋于无穷大，此类问题往往是病态的</strong>（例如求 $\cos x$ 在 $x\approx \frac{\pi}{2}$ 附近的值）。</li>
            </ul>
            <p>推广至多变量函数 $y=\varphi(x_1,\dots,x_n)$，直接利用全微分 $\Delta y \approx \sum_{i=1}^n \frac{\partial\varphi}{\partial x_i}\Delta x_i$，两边除以 $y$ 并配出 $\delta x_i = \frac{\Delta x_i}{x_i}$：</p>
            $$\delta y = \frac{\Delta y}{y} \approx \sum_{i=1}^n \left(\frac{\partial\varphi}{\partial x_i}\frac{x_i}{y}\right)\delta x_i$$
            <p>由此立得各分量对应的<strong>绝对条件数</strong>为 $\left|\dfrac{\partial\varphi}{\partial x_i}\right|$，<strong>相对条件数</strong>为 $\left|\dfrac{\partial\varphi}{\partial x_i}\dfrac{x_i}{y}\right|$。</p>
          </div>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 2 步 · 量化算法稳定性：正向递推误差雪崩 vs 逆向递推误差衰减</div>
            <p>即便问题本身良态，若算法每一步都将上一步的舍入误差乘以大于 $1$ 的因子，经过若干步后误差就会呈雪崩式发散。</p>
            <p>考察 PPT P24 的经典范例——计算定积分 $I_k = e^{-1}\int_0^1 x^k e^x dx$。利用分部积分可直接得到精确递推关系 $I_k = 1 - k I_{k-1}$。该式在数学上完全精确，但在 4 位小数计算机上运行时却呈现截然不同的两种结果：</p>
            <ul>
              <li><strong>正向递推（$I_0 \to I_1 \to \cdots \to I_7$）</strong>：即便初始值 $I_0$ 仅有微小的 $0.00002$ 舍入误差，每前进一步误差就会被乘以 $k$，推至 $I_7$ 时误差被放大 $7! = 5040$ 倍，算得 $0.2160$，与真值 $0.1124$ 偏差近一倍——<strong>算法数值不稳定</strong>。</li>
              <li><strong>逆向递推（改写为 $I_{k-1} = \dfrac{1-I_k}{k}$）</strong>：每倒推一步，误差反而被<strong>除以 $k$ 迅速衰减</strong>。即便从粗糙初值 $I_{10}=0$ 出发反向递推，推至 $I_7$ 时初始误差已被缩小 $10\times 9\times 8 = 720$ 倍，全表精确命中真值——<strong>算法数值稳定</strong>。</li>
            </ul>
          </div>

          <details class="pause-think">
            <summary>💡 思考验证：面对“病态问题”，仅依靠更换高稳定性算法能否彻底消除计算误差？</summary>
            <div class="pause-think-body">
              <strong>无法彻底消除，只能防止误差被进一步放大。</strong><br/>
              条件数是问题本身固有的数学属性，只要输入数据存在哪怕末位的测量或存储误差，病态问题本身就会将其放大 $\mathrm{cond}$ 倍。稳定算法只能保证“不额外引入灾难性误差”；要真正改善病态问题的求解精度，还需结合提高计算字长（如双精度/四精度）或改进数学模型。因此 PPT P25 红字给出全书总纲：<strong>良态问题 + 稳定的计算方法 $\longrightarrow$ 可靠的计算结果</strong>。
            </div>
          </details>

          <div class="lecture-step">
            <div class="lecture-step-badge">第 3 步 · 量化算法效率：浮点运算量 $\mathrm{flop}$ 与算法八大特征</div>
            <p>在计算方法中，算法效率并非以“代码行数”衡量，而是统计其执行的<strong>浮点运算量 $\mathrm{flop}$</strong>——经典教材（包括课程 PPT P22）定义：将完成<strong>一次浮点加与一次浮点乘（$a + b\times c$）</strong>的时间记作 $1\,\mathrm{flop}$。直观来看，一个 $m\times k$ 矩阵乘以 $k\times n$ 矩阵，输出包含 $m\times n$ 个元素，每个元素需做 $k$ 次乘加，总运算量即为 $m\cdot k\cdot n\,\mathrm{flop}$。下方例题直观展示了仅改变矩阵连乘的结合顺序，运算量便可相差近 <strong>60 倍</strong>。</p>
          </div>

          <div class="callout theorem">
            <div class="callout-title">问题性态、条件数、数值稳定性与 $\mathrm{flop}$ 速记（PPT P17–P22）</div>
            <ul>
              <li><strong>良态 vs 病态</strong>：输入相对微小扰动不引起解的相对大变化称<strong>良态</strong>；否则称<strong>病态</strong>（经验：<strong>解接近 0 时往往病态</strong>）。</li>
              <li><strong>条件数</strong>：单变量 $\mathrm{cond}(f) \approx \left|x\dfrac{f'(x)}{f(x)}\right|$；多变量 $y=\varphi(x_1,\dots,x_n)$ 的绝对条件数 $\left|\dfrac{\partial\varphi}{\partial x_i}\right|$，相对条件数 $\left|\dfrac{\partial\varphi}{\partial x_i}\dfrac{x_i}{y}\right|$。</li>
              <li><strong>定义 1.3.1（数值稳定）</strong>：若算法运算中舍入误差能被有效控制、不至于淹没真解，称算法<strong>数值稳定</strong>；否则不稳定。</li>
              <li><strong>算法八大特征</strong>：正确性、有穷性、适用范围广、运算工作量少、使用资源少、逻辑结构简单、便于实现、<strong>计算结果可靠（标红强调）</strong>。</li>
              <li><strong>浮点运算 $\mathrm{flop}$</strong>：完成一次 $a + b\times c$（一次浮点加 + 一次浮点乘）的时间单位。</li>
            </ul>
          </div>

          <div class="callout core-box">
            <div class="callout-title">🔥 全章总纲结论（PPT P25 红字）</div>
            $$\text{良态问题} \;+\; \text{稳定的计算方法} \;\longrightarrow\; \text{可靠的计算结果}$$
          </div>`,
        examples: [
          {
            id: 'ex-ch1-flop',
            title: 'PPT 例题：矩阵连乘顺序对浮点运算量 (flop) 的巨大影响',
            source: 'PPT P23',
            tier: 'ppt',
            question: R`设 $A_1, A_2, A_3, A_4$ 分别为 $10\times 20,\; 20\times 50,\; 50\times 1,\; 1\times 100$ 的矩阵，比较以下三种结合顺序计算 $P=A_1A_2A_3A_4$ 的浮点运算量：<br/>
            (1) $[(A_1A_2)A_3]A_4$；(2) $A_1[A_2(A_3A_4)]$；(3) $[A_1(A_2A_3)]A_4$。`,
            hint: R`一个 $m\times k$ 矩阵乘以 $k\times n$ 矩阵需要 $m\cdot k\cdot n$ 次 $\mathrm{flop}$。优先把维度“压瘦”（比如乘上 $50\times 1$）通常最省算量！`,
            solution: R`
              <ul>
                <li>(1) $[(A_1A_2)A_3]A_4$：先算 $10\times 20$ 乘 $20\times 50$ 得 $10\times 50$，再依次乘：$10\times 20\times 50 + 10\times 50\times 1 + 10\times 1\times 100 = 10000 + 500 + 1000 = \mathbf{11500\,\mathrm{flop}}$</li>
                <li>(2) $A_1[A_2(A_3A_4)]$：先把 $50\times 1$ 和 $1\times 100$ 乘成了庞大的 $50\times 100$ 矩阵，后面步步巨重：$50\times 1\times 100 + 20\times 50\times 100 + 10\times 20\times 100 = 5000 + 100000 + 20000 = \mathbf{125000\,\mathrm{flop}}$</li>
                <li>(3) $[A_1(A_2A_3)]A_4$：先让 $A_2A_3$ 把中间维压成瘦长的 $20\times 1$ 向量，再压成 $10\times 1$，最后一步才展开：$20\times 50\times 1 + 10\times 20\times 1 + 10\times 1\times 100 = 1000 + 200 + 1000 = \mathbf{2200\,\mathrm{flop}}$</li>
              </ul>
              <p><strong>启示</strong>：数学上矩阵乘法满足结合律，但算法顺序不同，计算效率竟能相差近 <strong>57 倍</strong>！</p>`
          },
          {
            id: 'ex-ch1-stab',
            title: 'PPT 经典例题：积分递推的正向（不稳定）vs 逆向（稳定）对比',
            source: 'PPT P24',
            tier: 'ppt',
            question: R`计算积分 $I_k = e^{-1}\int_0^1 x^k e^x dx\;(k=0,1,\dots,7)$。由分部积分得递推式 $I_k = 1 - k I_{k-1}$。对比正向递推（从 $I_0 = 1-e^{-1}\approx 0.6321$ 算到 $I_7$）与逆向递推 $I_{k-1}=\frac{1-I_k}{k}$（从某估计 $I_7$ 倒推到 $I_0$）的数值稳定性。`,
            hint: R`设 $\tilde{I}_k = I_k + \varepsilon_k$，代入递推式追踪误差 $\varepsilon_k$ 每经过一步被乘上了什么因子！`,
            solution: R`
              <ul>
                <li><strong>正向算法（数值不稳定）</strong>：将 $\tilde{I}_k = I_k + \varepsilon_k$ 代入 $\tilde{I}_k = 1 - k\tilde{I}_{k-1}$，与真式相减得 $\varepsilon_k = -k\varepsilon_{k-1}$，于是 $|\varepsilon_k| = k|\varepsilon_{k-1}| = k!|\varepsilon_0|$。算到 $I_7$ 时，初始 $I_0$ 的微小舍入误差被放大了 $7! = 5040$ 倍！在 4 位小数下算得 $I_7=0.2160$（准确值 $0.1124$），完全失真。</li>
                <li><strong>逆向算法（数值稳定）</strong>：同理代入 $\tilde{I}_{k-1}=\frac{1-\tilde{I}_k}{k}$，得误差传播 $|\varepsilon_{k-1}| = \dfrac{1}{k}|\varepsilon_k|$，每倒推一步误差就被迅速<strong>压小 $k$ 倍</strong>！即使从高阶粗糙初估 $I_N$ 出发，倒推几步后误差立刻趋近于 0，全表精确命中真值。</li>
              </ul>`
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-ch1-1',
        type: 'fill',
        label: '自测 1（有效数字陷阱）',
        tags: ['有效数字'],
        question: R`已知准确值 $x^* = 3.1415926$，其近似值 $\tilde{x} = 3.1415$ 有 ______ 位有效数字。`,
        answerDisplay: '$4$（或 4 位）',
        accept: ['4', '4位'],
        solution: R`$3.1415 = 0.31415\times 10^1 \implies l=1$。绝对误差 $|3.1415926-3.1415|=0.0000926 = 0.926\times 10^{-4}$。<br/>检验 $t=5$：$0.5\times 10^{1-5}=0.00005 \lt 0.0000926$（不满足！）；检验 $t=4$：$0.5\times 10^{1-4}=0.0005 \ge 0.0000926$（满足！）。故只有 <strong>4</strong> 位有效数字。`
      },
      {
        id: 'q-ch1-2',
        type: 'fill',
        label: '自测 2（浮点数系计数）',
        tags: ['浮点数系'],
        question: R`在二进制浮点数系 $F(2, 3, -1, 2)$ 中，共有 ______ 个浮点数，最小的正数是 ______。`,
        answerDisplay: '$33$，$0.25$（即 $2^{-2}$ 或 $1/4$）',
        accept: ['33,0.25', '33,1/4', '33,2^-2'],
        solution: R`个数 $= 2(2-1)\cdot 2^{3-1}\cdot (2-(-1)+1)+1 = 2\times 1\times 4\times 4 + 1 = \mathbf{33}$。<br/>最小正数 $fl_{\min} = \beta^{L-1} = 2^{-1-1} = \mathbf{1/4 = 0.25}$。`
      }
    ]
  };
})();

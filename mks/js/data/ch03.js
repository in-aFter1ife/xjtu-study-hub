/* ============================================================
   第3章：马克思主义科学技术方法论与科学精神 (js/data/ch03.js)
   覆盖：四大辩证思维方法（含历史与逻辑统一）、创造性思维方法、
         科学观察与实验（观察渗透理论/实验室四大作用/AI4Science）、
         科学问题与科学精神（五要素/三层次/默顿四规范/弘扬路径）
   ============================================================ */
(function () {
  window.MKS_COURSE.chapters.push({
    id: 3,
    badge: '第3章 · 方法与精神',
    shortTitle: '科技方法论与科学精神',
    title: '第三章 马克思主义科学技术方法论与科学精神',
    examWeight: '🔥 闭卷高频必考（辩证思维 / 历史与逻辑 / 科学问题与科学精神）',
    summary: '以辩证唯物主义为根本立场，系统阐释分析与综合、归纳与演绎、从抽象到具体、历史与逻辑的统一等四大辩证思维方法，剖析创造性思维中逻辑性与非逻辑性的协同机制、观察渗透理论与科学实验的双向互动，以及科学问题与科学精神的深层耦合。',
    sourceMap: '整合《考点总结》第3章 + 《复习题(2)》第3章两道大题 + 《自然辩证法最终》创造性思维与科学精神 + 《总结(1)(1)》科学问题与科学精神',
    essayFocus: '论述历史与逻辑的统一；创造性思维的特性及逻辑与非逻辑统一；观察渗透理论与实验作用；科学问题与科学精神的辩证关系',
    techLinks: '大科学装置（FAST/散裂中子源）、AlphaFold 与 AI4Science 第四科研范式、基础研究原始创新与科研诚信建设',
    roadmap: [
      {
        step: 'STEP 01',
        title: '四大辩证思维方法',
        desc: '掌握<span class="cloze">分析与综合</span>、<span class="cloze">归纳与演绎</span>、<span class="cloze">从抽象到具体</span>及<span class="cloze">历史与逻辑的统一</span>，建立科学认识的辩证框架。',
        hook: '高频大题：历史与逻辑的统一及两项思维要求'
      },
      {
        step: 'STEP 02',
        title: '创造性思维与创新突破',
        desc: '厘清创造性思维的五大特征，把握<span class="cloze">类比推理</span>与<span class="cloze">想象直觉顿悟</span>如何实现逻辑与非逻辑的辩证统一。',
        hook: '核心机制：逻辑铺垫 → 非逻辑突现 → 逻辑建构'
      },
      {
        step: 'STEP 03',
        title: '科学实践与第四科研范式',
        desc: '深入理解<span class="cloze">观察渗透理论</span>、实验与理论双向互动、实验室四大作用与机遇，并延伸至当代 <span class="cloze">AI4Science</span>。',
        hook: '方法演进：经验观察 → 可控实验 → 数据与智能驱动'
      },
      {
        step: 'STEP 04',
        title: '科学问题与科学精神',
        desc: '剖析科学问题五要素与科学精神三层次，背熟<span class="cloze">默顿四规范</span>、伦理核心地位与弘扬科学精神四大路径。',
        hook: '高频大题：科学问题与科学精神的辩证关系'
      }
    ],
    sections: [
      {
        id: 'ch3-s1',
        tier: 'core',
        tag: '每年必考 · 辩证思维核心',
        title: '一、马克思主义四大辩证思维方法（重点：历史与逻辑的统一）',
        intuition: '马克思主义科学技术方法论以辩证唯物主义为立场、以问题意识为导向，克服了形而上学孤立静止地看待科研方法的局限。四大辩证思维方法并非彼此割裂，而是共同构成科学认识从现象深入本质、再由抽象返回实践的完整逻辑链条。',
        content: `
          <div class="lecture-lead">
            <div class="lecture-lead-title">🧭 方法论总定位：为什么科研需要“成对”的辩证思维？</div>
            <p style="margin:0;">单纯依赖某一种形式逻辑方法，都会在复杂科研前沿陷入困境：只分析不综合会“只见树木不见森林”，只归纳不演绎会遭遇“归纳问题”，只抽象不具体会沦为空洞概念，只讲逻辑不讲历史则失去创新演进的坐标。因此，马克思主义方法论强调四对方法的<span class="cloze">相互渗透与辩证统一</span>。</p>
          </div>

          <div class="lecture-step">
            <div class="step-badge">01 · 分析与综合：部分与整体的辩证认知</div>
            <p><strong>1. 基本概念：</strong><span class="cloze">分析</span>是在思维中把对象分解为各个部分、侧面、属性以及阶段，分别加以研究考察的方法；<span class="cloze">综合</span>是在思维中把对象的各个部分、侧面、属性以及阶段按照内在联系有机地统一为整体，以掌握事物的全貌、本质和规律的方法。</p>
            <p><strong>2. 辩证联系：</strong>分析与综合有机结合，构成了认识事物<span class="cloze">部分与整体辩证关系</span>的完整过程。二者相互渗透、相互转化：分析的目的不仅在于深入对象内部，更是为了在思维中综合对象、在实践中变革对象；综合则必须以分析为基础，<span class="cloze">没有分析的综合不是深刻的综合</span>。在科研功能上，常概括为“<span class="cloze">分析是研究，综合是创造</span>”。</p>
          </div>

          <div class="lecture-step">
            <div class="step-badge">02 · 归纳与演绎：个别与一般的推理闭环</div>
            <p><strong>1. 基本概念与区别：</strong><span class="cloze">归纳</span>是<span class="cloze">从个别到一般</span>、寻求事物普遍特征的认识方法，属于<span class="cloze">或然性推理</span>，其结论与特定研究情境密切相关，推广至其他情境时须检验适用性；<span class="cloze">演绎</span>是从对事物概括的一般性前提推论出个别性结论的方法，属于<span class="cloze">必然性推理</span>（前提正确且推理有效，结论必然正确），常用于科学理论体系的建立与完善。</p>
            <p><strong>2. 各自局限性：</strong>单纯运用归纳会遇到著名的“<span class="cloze">归纳问题</span>”（有限经验无法保证全称命题的绝对必然性）；单纯运用演绎无法直接产生超出前提的新经验事实，因而<span class="cloze">无法推进新发现、新发明</span>。</p>
            <p><strong>3. 辩证统一：</strong><span class="cloze">归纳是演绎的基础</span>，为演绎提供一般性前提；<span class="cloze">演绎为归纳确定合理性和方向</span>，指导经验观察的边界与检验。二者相互渗透、相互转化。</p>
          </div>

          <div class="lecture-step">
            <div class="step-badge">03 · 从抽象到具体：科学认识的两次飞跃</div>
            <p><strong>1. 核心概念：</strong><span class="cloze">抽象</span>是从许多事物中舍弃个别的、非本质的属性，抽出共同的、本质的属性的过程，是形成科学概念的必要手段。<span class="cloze">具体</span>具有两层含义：第一层是<span class="cloze">感性具体</span>，即面对客观事物本身所获得的直观感性表象；第二层是<span class="cloze">理性具体</span>，即反映事物多方面本质规定、与科学实践相结合的系统理论内容。</p>
            <p><strong>2. 认识的两次飞跃（必背）：</strong>“从抽象到具体”是将内容相对贫乏的抽象概念和理论赋予丰富经验与实践内容的过程，完整辩证思维包含两次飞跃：</p>
            <ul>
              <li><strong>第一次飞跃：</strong>从<span class="cloze">感性的现实具体</span>上升到<span class="cloze">思维抽象</span>，这是建立在实践基础上的经验总结与本质提炼过程；</li>
              <li><strong>第二次飞跃：</strong>从<span class="cloze">科学的思维抽象</span>上升到与具体实践相结合的<span class="cloze">理性的思维具体</span>，即将抽象概念和理论返回科学实践，赋予理论丰富具体内容的过程。</li>
            </ul>
          </div>

          <div class="lecture-step">
            <div class="step-badge">04 · 历史与逻辑的统一（高频独立论述考点）</div>
            <p><strong>1. 历史方法与历史思维：</strong>历史思维和历史方法既是一种<span class="cloze">过程研究方法</span>，也是重视历史过程与事物演化的重要辩证思维。科学技术研究必须掌握具体的研究过程、<span class="cloze">概念演变史、学科史</span>和前人研究方法，从而构建创新性研究的学术背景。</p>
            <div class="lecture-quote">
              <strong>经典论断引用：</strong>习近平指出：“<span class="cloze">历史是最好的教科书</span>，也是<span class="cloze">最好的清醒剂</span>。”“历史、现实、未来是相通的。历史是过去的现实，现实是未来的历史。”
            </div>
            <p><strong>2. 逻辑与抽象思维：</strong><span class="cloze">逻辑</span>是按照理性要求制定的思维规则和形式，以抽象为基本特征，通过对事物具体形态和个别属性的分析思考，揭示本质特征，形成概念并运用概念进行判断和推理，从而概括地、间接地反映现实，常被称为“<span class="cloze">抽象思维</span>”。</p>
            <p><strong>3. 历史与逻辑统一的内涵：</strong>该唯物辩证方法要求把对事物历史过程的考察与对事物内部逻辑的分析有机结合起来——<span class="cloze">逻辑的分析以历史的考察为基础</span>，<span class="cloze">历史的考察以逻辑的分析为依据</span>，以客观、全面地揭示事物本质与规律。它不仅是两种方法的关系，更是构建科学技术理论体系和实践活动的<span class="cloze">规定性或原则</span>：科学技术历史实践是逻辑思维形成发展的基础，确定逻辑思维的任务和方向，并通过感性经验积累推动逻辑思维不断深化。</p>
            <p><strong>4. 坚持历史与逻辑统一的两项要求及科研价值：</strong></p>
            <ul>
              <li>在思维中必须坚持：（1）<span class="cloze">逻辑进程与客观历史相统一</span>；（2）<span class="cloze">逻辑进程与思维历史相统一</span>；</li>
              <li>在科研实践中，坚持历史与逻辑的统一能够使科学家和工程师站得更高、看得更远，兼具<span class="cloze">理性的缜密思维</span>与<span class="cloze">宏观开阔的全局视野</span>（例如梳理从经典力学到相对论与量子力学的概念演变史，才能准确把握现代物理的逻辑结构与突破口）。</li>
            </ul>
          </div>

          <table class="data-table">
            <thead>
              <tr>
                <th style="width:18%;">辩证思维方法</th>
                <th style="width:28%;">对立两极的功能分工</th>
                <th style="width:30%;">辩证统一关系</th>
                <th style="width:24%;">典型科研应用</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>分析与综合</strong></td>
                <td>分析分解要素与侧面；综合按内在联系重构整体</td>
                <td>相互渗透转化，分析是研究，综合是创造</td>
                <td>复杂系统拆解建模与跨学科集成创新</td>
              </tr>
              <tr>
                <td><strong>归纳与演绎</strong></td>
                <td>归纳个别→一般（或然）；演绎一般→个别（必然）</td>
                <td>归纳为演绎提供前提，演绎为归纳指明方向</td>
                <td>实验数据拟合定律 + 理论推导预言新现象</td>
              </tr>
              <tr>
                <td><strong>抽象与具体</strong></td>
                <td>抽象舍弃非本质提炼概念；具体分感性具体与理性具体</td>
                <td>经历“感性具体→思维抽象→理性具体”两次飞跃</td>
                <td>理想模型提炼（如质点、黑体）再回归工程实际</td>
              </tr>
              <tr>
                <td><strong>历史与逻辑</strong></td>
                <td>历史追踪演化过程；逻辑揭示内在必然联系</td>
                <td>逻辑以历史为基础，历史以逻辑为依据，去除偶然保留必然</td>
                <td>从学科史与技术路线演化中凝练前沿突破方向</td>
              </tr>
            </tbody>
          </table>

          <details class="pause-think">
            <summary>💡 思考验证：为什么说逻辑体系不是对历史过程的简单“照搬复述”？</summary>
            <div class="pause-think-body">
              历史过程往往夹杂着曲折、偶然性、试错弯路与次要干扰，而逻辑进程则是“修正过的历史”——它遵循客观历史演进的主脉络，但剥离了偶然性的干扰，以高度凝练的概念推演再现事物的内在必然规律。例如，元素周期表按原子序数展开的逻辑结构，与化学家历史上零散发现元素的先后顺序并不完全重合，却深刻浓缩了物质结构演化的客观规律。
            </div>
          </details>
        `,
        derivation: {
          title: '步进论证：四大辩证思维方法如何协同完成一项科学发现？',
          steps: [
            {
              label: '第 1 步 · 感性具体与历史背景扫描',
              body: '研究者首先面对纷繁复杂的客观现象（<span class="cloze">感性具体</span>），并运用<span class="cloze">历史方法</span>系统梳理前人实验记录、概念演变史与学科争论，明确既有理论的边界。'
            },
            {
              label: '第 2 步 · 分析与归纳实现第一次飞跃',
              body: '通过<span class="cloze">分析</span>将复杂对象拆解为可控变量，借助<span class="cloze">归纳</span>从大量个别实验样本中抽离出共同的本质属性，完成从感性具体到<span class="cloze">思维抽象</span>的第一次飞跃。'
            },
            {
              label: '第 3 步 · 综合与演绎构建逻辑体系',
              body: '以抽象概念为基石，运用<span class="cloze">综合</span>与<span class="cloze">演绎</span>建立严密的数学或理论模型，使理论内部的<span class="cloze">逻辑进程</span>与对象演化的客观<span class="cloze">历史进程</span>相统一，并推演出可检验的新预言。'
            },
            {
              label: '第 4 步 · 返回实践实现第二次飞跃',
              body: '将抽象模型重新置入真实工程与实验条件（加入摩擦、噪声、边界约束等丰富规定性），完成从思维抽象向<span class="cloze">理性具体</span>的第二次飞跃，指导技术改造并开启新一轮循环。'
            }
          ]
        }
      },
      {
        id: 'ch3-s2',
        tier: 'core',
        tag: '创新方法论 · 高频论述',
        title: '二、创造性思维方法：逻辑性与非逻辑性的辩证统一',
        intuition: '创造是科学研究和技术发明最核心的特征。创造性思维并非脱离辩证思维的神秘“玄学”，而是以灵活组合各种思维方法为特征，在逻辑思维的严谨铺垫与非逻辑思维的灵感飞跃之间实现动态协同的高阶认知活动。',
        content: `
          <div class="lecture-lead">
            <div class="lecture-lead-title">🧩 概念界定：什么是创造性思维与创造性思维方法？</div>
            <p style="margin:0;"><span class="cloze">创造性思维</span>是一切可能发现事物新规律、新用途，创造具有社会与经济价值的新产品（物质与精神）的开创性思维活动，常表现为发明新技术、形成新观念、提出新方案和创建新理论。它不是游离于辩证思维和科研方法之外的孤立方法，而是<span class="cloze">灵活组合并调用多种思维</span>、从而提出创见的思维品质。</p>
          </div>

          <div class="lecture-step">
            <div class="step-badge">01 · 创造性思维的核心特征（全面整合版）</div>
            <p>结合自然辩证法教材与核心讲义，创造性思维展现出相互关联的多维特性：</p>
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:24%;">核心特征维度</th>
                  <th>学术内涵与科研表现</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>思维方向的<span class="cloze">求异性</span></strong></td>
                  <td>不满足于既定结论与习惯路径，敢于逆向思考、多维发散，对习以为常的前提提出质疑。</td>
                </tr>
                <tr>
                  <td><strong>思维结构的<span class="cloze">灵活性</span></strong></td>
                  <td>没有固定刻板的程式框框约束，能在知识体系间自由切换思路与意境，多方位试探求解方案。</td>
                </tr>
                <tr>
                  <td><strong>思维进程的<span class="cloze">飞跃性</span></strong></td>
                  <td>往往越过常规的线性推理环节，借助直觉、顿悟与灵感实现认识的跨越式突变。</td>
                </tr>
                <tr>
                  <td><strong>思维效果的<span class="cloze">整体性</span></strong></td>
                  <td>能够从全局架构和系统关联出发把握复杂问题，形成具有内在统一性的原创方案。</td>
                </tr>
                <tr>
                  <td><strong>思维表达的<span class="cloze">新颖性</span></strong></td>
                  <td>在思路选择、技巧运用或最终成果上具有独到之处与首创性、开拓性，而非简单重复。</td>
                </tr>
                <tr>
                  <td><strong><span class="cloze">艺术性与非拟化</span></strong></td>
                  <td>伴随非逻辑、非规范思维，因人、因时、因问题对象而异，具有特殊性、随机性与技巧性，难以被机械模仿。</td>
                </tr>
                <tr>
                  <td><strong><span class="cloze">探索性与风险性</span></strong></td>
                  <td>直面未知领域（如宇宙暗物质、肿瘤致病机理等前沿难题），受客观暴露程度、实践条件和认识能力制约，探索可能失败或产生错误结论，需理性包容试错。</td>
                </tr>
              </tbody>
            </table>
            <p style="margin:6px 0 0;"><strong>方法论核心要义：</strong>创造性思维特别注重两个辩证统一——<span class="cloze">逻辑与非逻辑思维辩证统一</span>、<span class="cloze">抽象与形象思维辩证统一</span>。</p>
          </div>

          <div class="lecture-step">
            <div class="step-badge">02 · 创造性思维的逻辑性：类比推理的桥梁作用</div>
            <p>创造性思维的逻辑性体现为演绎、归纳与<span class="cloze">类比推理</span>等理性推理形式。其中，类比推理在科学发现与技术发明中具有不可替代的启发价值：</p>
            <ul>
              <li><strong>定义：</strong>根据两类对象在某些方面的类似或同一，推断它们在其他方面也可能类似或同一的逻辑思维方法。</li>
              <li><strong>性质与功能：</strong>类比推理属于<span class="cloze">或然性推理</span>（结论需经实践检验），但常常充当科学技术研究<span class="cloze">从已知跨越到未知的桥梁</span>（如卢瑟福将原子结构类比于太阳系行星模型，现代人工智能将人工神经网络类比于生物大脑神经元连接机制）。</li>
            </ul>
          </div>

          <div class="lecture-step">
            <div class="step-badge">03 · 创造性思维的非逻辑性：想象、直觉与顿悟</div>
            <p>创造性思维的非逻辑形式主要包括：<span class="cloze">联想、想象、隐喻</span>、<span class="cloze">灵感、直觉与顿悟</span>，以及实践中常用的<span class="cloze">逆向思维</span>与<span class="cloze">发散性思维</span>。</p>
            <ul>
              <li><strong><span class="cloze">想象</span>的重组作用：</strong>想象是对过去存储在大脑中的知识、经验、方法进行重新组合的思维活动。它打破原有表象界限，常常触发“<span class="cloze">灵感</span>”，帮助研究者实现重大发现与技术发明。</li>
              <li><strong><span class="cloze">直觉与顿悟</span>的突现作用：</strong>在长期潜心思考后，直觉与顿悟能够在创造成果的瞬间突现方面发挥决定性作用。</li>
              <li><strong>逻辑与非逻辑的双向协同（高频采分句）：</strong><span class="cloze">非逻辑思维开拓思路</span>，<span class="cloze">逻辑思维整理思路</span>，完成创新的理性建构；同时，在非逻辑思维爆发之前，也必然有<span class="cloze">逻辑思维的铺垫准备</span>（比较、分类、归纳等）所作的长期知识积淀。</li>
            </ul>
          </div>

          <div class="lecture-step">
            <div class="step-badge">04 · 数学与系统思维支撑 &amp; 科技创新的宏观价值</div>
            <p>在当代科研实践中，创造性思维还高度依赖<span class="cloze">数学思维方法</span>（将定性规律精确化、形式化、可计算化）与<span class="cloze">系统思维方法</span>（立足整体性、层次性、动态反馈和非线性关联处理复杂工程系统）。从宏观社会价值看，原创性科学研究与科技创新具有三大意义：（1）科学技术是<span class="cloze">民族兴旺和国家强盛的决定力量</span>；（2）深刻影响着<span class="cloze">人民生活福祉</span>；（3）是破解我国发展瓶颈、深层次矛盾和问题的<span class="cloze">关键力量</span>（可无缝衔接第5章习近平科技创新观）。</p>
          </div>

          <details class="pause-think">
            <summary>💡 思考验证：人工智能大模型能够生成新颖的文本和代码，是否意味着人类的创造性思维已失去不可替代性？</summary>
            <div class="pause-think-body">
              并非如此。当前大模型本质上依托海量数据统计概率进行组合与迁移，擅长形式化插值与模式复用；而人类创造性思维根植于社会实践、真实问题意识、价值判断以及具有高度“非拟化”特征的直觉、隐喻与范式重构能力。更重要的是，提出真正具有划时代意义的“科学问题”与伦理价值导向，依然取决于作为实践主体的人类研究者。
            </div>
          </details>
        `,
        derivation: {
          title: '步进论证：一次原创性科技突破中的“逻辑—非逻辑”协同链条',
          steps: [
            {
              label: '第 1 步 · 逻辑铺垫与问题聚焦',
              body: '研究者通过文献综述、实验比较、分类与归纳等<span class="cloze">逻辑思维</span>，发现既有理论或工程方案的瓶颈矛盾，在大脑中形成高度集中的“问题张力”。'
            },
            {
              label: '第 2 步 · 跨界类比与想象突现',
              body: '在持续钻研中，借助<span class="cloze">类比推理</span>、<span class="cloze">想象</span>、隐喻或偶然触发的<span class="cloze">直觉与顿悟</span>，将不同领域的知识模块重新组合，提出打破常规的求异性假说或技术构想。'
            },
            {
              label: '第 3 步 · 数学形式化与逻辑建构',
              body: '迅速回归<span class="cloze">逻辑思维</span>与数学推导，剔除直觉猜想中的模糊与矛盾成分，整理出严密的理论公式、算法架构或工程蓝图。'
            },
            {
              label: '第 4 步 · 实验检验与风险迭代',
              body: '正视创造性探索的<span class="cloze">风险性</span>，在可控实验或原型测试中反复试错修正，最终形成具备客观真理性与实用价值的创新成果。'
            }
          ]
        }
      },
      {
        id: 'ch3-s3',
        tier: 'frontier',
        tag: '科学实践 + 当代AI4Science',
        title: '三、科学观察、科学实验与当代第四科研范式拓展',
        intuition: '实践是科学认识的源泉与检验标准。从肉眼观察到精密实验室，再到当代大科学装置与数据智能驱动的 AI for Science，人类介入自然的方式不断升级，但“观察渗透理论”以及“实验与理论双向互动”的马克思主义方法论内核历久弥新。',
        content: `
          <div class="lecture-step">
            <div class="step-badge">01 · 科学观察与“观察渗透理论”（核心考点）</div>
            <p><strong>1. 科学观察的定义：</strong>人们有目的、有计划地感知和描述处于<span class="cloze">自然状态下</span>的客观事物、获取感性材料的基本手段。</p>
            <p><strong>2. 从“观察中性论”到“观察渗透理论”：</strong>早期<span class="cloze">逻辑经验主义</span>认为观察是完全中性的，理论依赖观察而观察不受理论制约。后来科学哲学界提出“<span class="cloze">观察渗透理论</span>”命题，成为主流观点并直接加速了逻辑实证主义的衰落。</p>
            <p><strong>3. “观察渗透理论”的两层核心论据：</strong></p>
            <ul>
              <li><strong>第一，理论决定观察的目的、对象与范围：</strong>科学观察绝非盲目记录，而是有目的、有计划地为做出新发现或检验已有理论/假说服务；用观察检验理论，实质上是检验能否观测到<span class="cloze">理论所预言的现象</span>。</li>
              <li><strong>第二，理论决定“观察到什么”并制约客观性：</strong>以反映事物本质的正确理论为指导，能在一定程度上保证观察的客观性，并<span class="cloze">纠正错误的感性错觉或误读</span>；反之，不完备甚至错误的理论渗透到观察中，则会导致错误观察（例如“燃素说”曾使化学家对氧化增重现象视而不见）。</li>
            </ul>
          </div>

          <div class="lecture-step">
            <div class="step-badge">02 · 科学实验、实验室四大作用与机遇</div>
            <p><strong>1. 科学实验的定义与本质：</strong>科学研究者依据一定科研目的，运用一定物质手段（科学仪器和设备），在<span class="cloze">人为控制或变革客观事物条件</span>下获得科学事实的基本方法。实验既包含观察任务，更包含介入自然对象的可控实践任务，是<span class="cloze">科学介入世界的重要手段和工具</span>。</p>
            <p><strong>2. 科学实验室的四大作用（必背四词）：</strong></p>
            <ul>
              <li>① <span class="cloze">建构特定的微观人工世界</span>（创造自然界罕见或不存在的极端条件，如超低温、强磁场、超高真空）；</li>
              <li>② <span class="cloze">隔离和突出研究对象</span>（屏蔽次要环境噪声干扰，纯化主要因果关系）；</li>
              <li>③ 以特定方式<span class="cloze">操纵与介入研究对象</span>（主动施加激励与变换参数，观测响应规律）；</li>
              <li>④ <span class="cloze">追踪微观世界</span>（借助高时空分辨探测仪器，记录瞬态微观演化过程）。</li>
            </ul>
            <p><strong>3. 实验与理论的双向互动（马克思主义立场）：</strong>针对极端“实验完全负载理论”的片面性，新近科学实验哲学提出“<span class="cloze">实验有自己独立的生命</span>”。马克思主义科学方法论进一步确立了<span class="cloze">实验与理论双向相互作用</span>的辩证观点：</p>
            <ul>
              <li>相比理论，<span class="cloze">实验实践性更强、地位更基础</span>；实践总是比理论更为积极和活跃，实验的新发现不断推动理论进步、修正旧理论、指引理论方向；</li>
              <li>理论一旦建立，又反过来<span class="cloze">规范实验</span>，为实验方案设计与仪器构建提供理论框架和理性指导。</li>
            </ul>
            <p><strong>4. 科学实践中的“<span class="cloze">机遇</span>”：</strong>指在观察与实验中通过意外事件把握机会、从而导致科学新发现的现象（如弗莱明发现青霉素、伦琴发现X射线）。把握机遇并非被动撞大运，而是一种建立在深厚理论准备与敏锐洞察力基础上的<span class="cloze">科学研究创造性能力</span>。</p>
          </div>

          <div class="lecture-step">
            <div class="step-badge">03 · 当代前沿拓展：第四科研范式与 AI for Science</div>
            <p>进入 21 世纪以来，科学研究经历了从经验归纳（第一范式）、理论推演（第二范式）、计算模拟（第三范式）向<span class="cloze">数据密集型科学（第四范式）</span>与<span class="cloze">AI4Science 科研范式</span>（人工智能驱动科研）的跃迁。这一当代变革生动印证了马克思主义科学技术方法论：</p>
            <ul>
              <li><strong>大科学装置拓展实验室边界：</strong>中国天眼 FAST、中国散裂中子源、东方超环（EAST）人造太阳等国家重大科技基础设施，将“建构人工世界、隔离操纵、追踪微观与宇观”的实验室能力提升至前所未有的尺度；</li>
              <li><strong>算法与数据的新型“观察渗透理论”：</strong>以 AlphaFold 精准预测蛋白质三维结构、AI 气象大模型和材料高通量筛选为代表，深度神经网络和物理约束方程深度嵌入数据观测与实验设计之中，极大压缩了试错周期；但与此同时，AI 发现的规律仍须经过<span class="cloze">真实物理与生物实验的检验</span>，实践的根本基础地位并未动摇。</li>
            </ul>
          </div>

          <details class="pause-think">
            <summary>💡 思考验证：在大数据与 AI4Science 时代，有人宣称“相关性取代因果性，理论已经终结”，如何用马克思主义方法论评析？</summary>
            <div class="pause-think-body">
              这一观点实质上是“经验归纳至上论”在数字时代的翻版，存在明显片面性。第一，数据采集、特征标注和模型架构本身就高度渗透着人类的先验理论与问题导向，不存在“纯中性”的大数据；第二，单纯的数据相关性属于或然性归纳，面对分布外（OOD）新情境极易失效，只有结合演绎推理与物理机制建模（理性具体），才能揭示客观本质规律并实现可靠的外推预测。
            </div>
          </details>
        `
      },
      {
        id: 'ch3-s4',
        tier: 'core',
        tag: '极高频大题 · 必背核心',
        title: '四、科学问题与科学精神（五要素 / 三层次 / 默顿规范 / 弘扬路径）',
        intuition: '“科学问题与科学精神的关系”是原自然辩证法资料中标注最高优先级的论述母题。作答时需做到“概念定义清晰 + 五要素/三层次/默顿四规范完整 + 二者辩证耦合透彻 + 弘扬路径与科学家精神落地”。',
        content: `
          <div class="lecture-lead">
            <div class="lecture-lead-title">🎯 科学问题：科学研究的真正起点</div>
            <p style="margin:0;"><span class="cloze">科学问题</span>是指一定时代的科学家在特定知识背景下提出的、关于科学知识和科学实践中需要解决而尚未解决的问题。它包含一定的求解目标和应答域，但尚无确定的答案。其构成包括五大要素：<span class="cloze">事实基础、理论背景</span>、<span class="cloze">问题指向、求解目标</span>与<span class="cloze">求解范围（应答域）</span>。</p>
          </div>

          <div class="lecture-step">
            <div class="step-badge">01 · 科学精神的内涵、四大支柱与七大综合素养</div>
            <p><strong>1. 定义与地位：</strong><span class="cloze">科学精神</span>是科学实现其社会文化职能的重要形式，是科学文化的主要内容之一，是自然科学发展所形成的<span class="cloze">优良传统、认知方式</span>与<span class="cloze">行为规范、价值取向</span>的总称；是由科学性质所决定并贯穿于科学活动之中的基本精神状态与思维方式。它是<span class="cloze">科学的灵魂</span>，是科学活动的理想原则，是判别科学与非科学的标准，也是科学知识客观性、思想合理性、方法有效性的根本保障。</p>
            <p><strong>2. 核心内涵集中表达：</strong><span class="cloze">追求真理、崇尚创新</span>、<span class="cloze">尊重实践、弘扬理性</span>。具体主张：科学认识来源于实践，实践是检验真理的标准和认识发展的动力；重视定性与定量分析结合；倡导科学无国界、科学是不断发展的开放体系、不承认终极真理；主张自由探索、真理面前人人平等、宽容不同意见、不迷信权威；提倡怀疑、批判和不断创新进取。</p>
            <p><strong>3. 四大认知与方法支柱：</strong></p>
            <ul>
              <li><span class="cloze">理性信念</span>：把自然界视为认识与改造客体，坚信客观世界可认识、人可凭借智慧与知识把握自然规律；</li>
              <li><span class="cloze">实证方法</span>：借助科学实验方法辨别猜测真伪，借助数学方法赋予知识以精确形式；</li>
              <li><span class="cloze">批判态度</span>：凡事追问为什么，摆事实、讲道理，明辨是非——没有批判就没有科学发展；</li>
              <li><span class="cloze">试错模式</span>：波普尔强调科学是可错的学问，遵循“实验检验 → 正视错误、发现问题 → 提出新方案 → 再实验推进”的不断试错路径。</li>
            </ul>
            <p><strong>4. 科学家的七大综合素养：</strong><span class="cloze">求实、批判、理性、民主</span>以及<span class="cloze">创新、协作、奉献精神</span>。其中，<span class="cloze">创新精神是常规要求</span>，<span class="cloze">奉献精神是高标准要求</span>。</p>
          </div>

          <div class="lecture-step">
            <div class="step-badge">02 · 科学精神的三个结构层次与伦理核心</div>
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:20%;">结构层次</th>
                  <th style="width:22%;">地位定位</th>
                  <th>核心规范与理论内容</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong><span class="cloze">认识论层次</span></strong></td>
                  <td>全部科学精神的基础</td>
                  <td>主要表现为科学认识的<span class="cloze">逻辑一致性</span>和<span class="cloze">实践的可检验性</span>，直接体现科学的本质特征。</td>
                </tr>
                <tr>
                  <td><strong><span class="cloze">社会关系层次</span></strong></td>
                  <td>科学共同体运行准则</td>
                  <td>美国科学社会学家默顿揭示的四条规范：<span class="cloze">普遍性（普遍主义）</span>、<span class="cloze">公有性（公有主义）</span>、<span class="cloze">无私利性</span>和<span class="cloze">有条理的怀疑论</span>。</td>
                </tr>
                <tr>
                  <td><strong><span class="cloze">价值观层次</span></strong></td>
                  <td>科学精神的最高层次</td>
                  <td>科学通过求真达到求美、求善，把追求<span class="cloze">真善美的统一</span>作为最高价值准则。</td>
                </tr>
              </tbody>
            </table>
            <div class="callout core-box" style="margin-bottom:0;">
              <div class="callout-title">伦理精神的核心地位</div>
              <p style="margin:4px 0 0;">理性精神与创造精神最终必然体现在人与自然、人与社会、人与人的关系调节之中。<span class="cloze">伦理精神是科学精神核心</span>，既内蕴于科学活动之中，又外化为对科技工作者行为的价值规范。</p>
            </div>
          </div>

          <div class="lecture-step">
            <div class="step-badge">03 · 科学问题与科学精神的辩证关系（论述必答）</div>
            <p>科学问题与科学精神在科学实践进程中<span class="cloze">相互依存、相互促进、辩证统一</span>：</p>
            <ul>
              <li><strong>第一，科学精神是提出和甄别“真科学问题”的前提保障：</strong>只有秉持<span class="cloze">求实精神与理性信念</span>，研究者才能立足客观事实基础与理论背景提出有根据的问题，避免陷入伪问题；只有具备<span class="cloze">怀疑与批判精神</span>，才敢于挑战既有权威范式，捕捉理论与实验之间的反常裂缝。</li>
              <li><strong>第二，科学精神是攻坚克难、求解科学问题的根本动力：</strong>前沿科学问题往往周期长、不确定性高，唯有依托<span class="cloze">创新精神、协作精神与奉献精神</span>，遵循实证与试错模式，才能在反复失败中坚持突破（如屠呦呦团队历经数百次筛选提取青蒿素、袁隆平深耕杂交水稻）。</li>
              <li><strong>第三，科学问题的不断涌现与解决反过来涵养和升华科学精神：</strong>科学精神不是抽象空洞的口号，而是在一代代科学家面对时代重大科学问题、不断试错与协同攻关的历史实践中凝练、检验并代代传承的。</li>
            </ul>
          </div>

          <div class="lecture-step">
            <div class="step-badge">04 · 新时代大力弘扬科学精神的四大路径</div>
            <ul>
              <li><strong>路径一：坚持<span class="cloze">马克思主义科学观的基本立场</span></strong>——深刻认识马克思“把科学首先看成是历史的有力的杠杆，看成是最高意义上的革命力量”的论断，把握科技推动历史进步的根本规律。</li>
              <li><strong>路径二：<span class="cloze">号准时代脉搏</span></strong>——立足我国经济社会发展与高水平科技自立自强的现实要求，把鼓励创新、勇于创新、大胆创新摆在突出位置，充分释放亿万人民的创新智慧。</li>
              <li><strong>路径三：营造<span class="cloze">宽容开放的氛围</span></strong>——承认科学是不断向错误学习的过程，宽容科研失败，允许多元学术观点自由争鸣、平等表达，在全社会形成讲科学、爱科学、学科学、用科学的良好风尚。</li>
              <li><strong>路径四：推动<span class="cloze">科学精神与人文精神的融合</span></strong>——单独强调科学精神易导致<span class="cloze">唯科学主义</span>泛滥、忽视人文价值；片面张扬人文精神而脱离科学理性限定，则会沦为空洞“自说自话”甚至陷入神秘主义。必须倡导对自然科学的深层人文思考，实现科学与人文良性互动。</li>
            </ul>
          </div>
        `,
        derivation: {
          title: '步进论证：闭卷考场如何写出高分“科学问题与科学精神”论述？',
          steps: [
            {
              label: '第 1 步 · 破题双界定',
              body: '先精准定义<span class="cloze">科学问题</span>（及其五要素：事实基础、理论背景、问题指向、求解目标、求解范围），再界定<span class="cloze">科学精神</span>（追求真理、崇尚创新、尊重实践、弘扬理性，是科学的灵魂）。'
            },
            {
              label: '第 2 步 · 展开科学精神三层次与核心支柱',
              body: '按“<span class="cloze">认识论层次</span>（逻辑一致+实践检验）→ <span class="cloze">社会关系层次</span>（默顿四规范）→ <span class="cloze">价值观层次</span>（真善美统一，伦理精神为核心）”搭起立体骨架，点出创新是常规要求、奉献是高标准要求。'
            },
            {
              label: '第 3 步 · 论证二者辩证耦合',
              body: '紧扣题眼分三层论证：科学精神指引真问题提出（求实+批判）、支撑难题持久求解（实证+试错+奉献）、而重大科学问题的破解实践又不断丰富和升华科学精神。'
            },
            {
              label: '第 4 步 · 当代案例与四大路径收束',
              body: '结合 FAST 中国天眼、基础研究“从 0 到 1”突破或科研诚信治理案例，最后落脚到弘扬科学精神的四大路径（马克思主义立场、号准时代脉搏、宽容开放氛围、科学与人文融合）。'
            }
          ]
        }
      }
    ]
  });
})();

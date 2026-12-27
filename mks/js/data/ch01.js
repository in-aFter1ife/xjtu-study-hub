/* ============================================================
   马克思主义与当代科技 · 第 1 章数据 (js/data/ch01.js)
   主题：马克思主义自然观与生态文明建设
   内容覆盖：自然观三阶段演变、辩证唯物主义自然观特征与作用、
   人与自然/社会与自然辩证关系、系统/人工/生态自然观、
   天然自然与人工自然辨析、“两山论”正反合逻辑与双碳绿色科技
   ============================================================ */
(function () {
  window.MKS_COURSE.chapters.push({
    id: 1,
    badge: '第 1 章 · 必考核心',
    shortTitle: '第1章：马克思主义自然观',
    title: '第1章：马克思主义自然观与生态文明建设',
    examWeight: '每年必考 · 极高频大题',
    summary: '系统解析唯物主义自然观从朴素、机械到辩证唯物主义的三阶段历史跃迁，阐明人与自然、社会与自然的辩证统一关系，精讲系统、人工、生态三大当代形态与“两山论”正反合逻辑。',
    sourceMap: '《2024考试范围》一、《自辩纲要整理》第一章、《自辩考试题目(1)》题1、《自然辩证法总结(1)》题1、《Eating_L》第一章、《复习题(2)》第一章',
    essayFocus: '唯物主义自然观三阶段辩证关系；人与自然及社会与自然的关系；系统/人工/生态自然观辩证关系；生态自然观与生态文明建设；“绿水青山就是金山银山”的辩证逻辑',
    techLinks: '双碳目标下的光伏/风电/特高压绿色科技、AI生态遥感监测、塞罕坝生态修复工程、构建生态型人工自然界',
    roadmap: [
      {
        step: '01 · 三阶演进',
        title: '朴素 → 机械 → 辩证唯物主义',
        desc: '掌握自然观的哲学定位，理解三大历史形态的科学基础、核心缺陷与<span class="cloze">辩证扬弃</span>关系。',
        hook: '核心标志：辩证唯物主义自然观的四大特征与六大作用'
      },
      {
        step: '02 · 主客统一',
        title: '人与自然、社会与自然的辩证关系',
        desc: '以<span class="cloze">实践</span>为分化与统一基础，贯通“自然先在性—自然史与人类史统一—改造自然与遵循规律统一”。',
        hook: '高频母题：如何看待人与自然及社会与自然的关系'
      },
      {
        step: '03 · 当代三态',
        title: '系统、人工与生态自然观',
        desc: '紧扣现代科技演进，理清<span class="cloze">天然自然与人工自然</span>的五大区别，把握三形态方法论、认识论与目标方向的协同。',
        hook: '进阶架构：系统思维 + 主体反思 + 生态导向'
      },
      {
        step: '04 · 两山辩证',
        title: '“两山论”正—反—合三阶段逻辑',
        desc: '运用唯物辩证法矛盾转化原理，透视保护生态环境就是<span class="cloze">保护生产力</span>、改善环境就是<span class="cloze">发展生产力</span>的深刻本质。',
        hook: '哲学升华：经济生态化与生态经济化双向转换'
      },
      {
        step: '05 · 生态文明',
        title: '五大体系与双碳绿色科技实践',
        desc: '将生态自然观落地于生态文明五大体系、代内/代际公平原则及当代<span class="cloze">双碳绿色技术创新</span>。',
        hook: '时代落脚：共建人与自然生命共同体'
      }
    ],
    sections: [
      {
        id: 'ch1-s1',
        tier: 'core',
        tag: '三阶段演进',
        title: '1.1 自然观的哲学定位与唯物主义自然观的三阶段演进',
        intuition: '理解三阶段自然观切忌孤立死记：古代朴素自然观“见森林不见树木”，近代机械自然观“见树木不见森林且静止孤立”，辩证唯物主义自然观则在19世纪科学革命基础上实现了既见树木又见演化森林的革命性综合。',
        content: `
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 核心概念界定：自然观与本体论、认识论、方法论的内在关联</div>
            <p style="margin:0 0 8px;"><strong>自然观</strong>是人们在实践中形成的关于<span class="cloze">自然界及其与人类关系</span>的总的观点，是人们认识和改造自然界的<span class="cloze">本体论基础和方法论前提</span>，也是自然辩证法的重要理论基础。</p>
            <p style="margin:0;">三者须联系把握：<strong>本体论</strong>是一元的，回答“世界中客观最真实的事实是什么”；<strong>认识论</strong>是二元化的，回答“人与客观真实事实之间是什么关系”；<strong>方法论</strong>回答“人如何去发现并把握最真实的事实”。</p>
          </div>

          <div class="lecture-step">
            <span class="step-badge">核心总表 · 唯物主义自然观发展的三大历史阶段（必考对比）</span>
            <p style="margin:6px 0 8px;">自然观在唯物主义与唯心主义、辩证法与形而上学的持续论争中向前推进（广义历史中亦曾历经古希腊有机自然观、中世纪神学自然观到近代机械自然观的曲折），在唯物主义脉络上呈现三大阶段：</p>
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:17%;">历史阶段</th>
                  <th style="width:22%;">渊源与科学/技术基础</th>
                  <th style="width:33%;">核心观点与基本特征</th>
                  <th style="width:28%;">局限性与历史作用</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>一、古代朴素唯物主义和自发辩证法自然观</strong></td>
                  <td>渊源：原始宗教神话；中国“天人合一、尊重自然”；古希腊阿里斯塔克“日心说”、德谟克里特<span class="cloze">“原子论”</span>、恩培多克勒“进化论”。</td>
                  <td><strong>观点</strong>：本原为某种/某几种具体物质或抽象物；自然界永恒产生与消灭、流动变化；生物进化并分化出人。<br/><strong>特征</strong>：①<span class="cloze">整体性和直观性</span>；②<span class="cloze">思辨性和臆测性</span>；③<span class="cloze">自发性和不彻底性</span>（夹杂神秘主义）。</td>
                  <td><strong>缺陷</strong>：缺乏实验科学依据，不能彻底坚持唯物主义（甚至为唯心主义留借口）、不能满足民众需求、不能科学说明自然。<br/><strong>作用</strong>：古希腊是马恩自然观与近代科学渊源；中国是辩证法、生态观与非逻辑思维渊源。</td>
                </tr>
                <tr>
                  <td><strong>二、近代机械唯物主义和形而上学自然观</strong></td>
                  <td>人物：毕达哥拉斯、亚里士多德；伽利略、笛卡尔、<span class="cloze">牛顿</span>、斯宾诺莎。<br/>科学：<span class="cloze">牛顿经典力学</span>（不可再分微粒、三定律、万有引力、质量不变、绝对时空）。<br/>技术：工场手工业；钟表、望远镜、显微镜。</td>
                  <td><strong>观点</strong>：自然界与时空<span class="cloze">绝对不变</span>；运动皆为受外力支配的因果机械运动；受上帝“目的性”（第一推动）支配；人与自然皆为机器且分立。<br/><strong>特征</strong>：①<span class="cloze">机械性</span>（机械决定论）；②<span class="cloze">不彻底性</span>（承认物质却认上帝目的）；③<span class="cloze">形而上学性</span>（孤立、静止、片面）。</td>
                  <td><strong>局限</strong>：机械决定论、因果决定论，孤立静止方法，不懂一般与个别、运动与静止辩证关系，不能把唯物主义坚持到底。<br/><strong>作用</strong>：在实证科学基础上继承朴素唯物主义，为辩证唯物主义自然观创造条件和前提。</td>
                </tr>
                <tr>
                  <td><strong>三、辩证唯物主义自然观</strong><br/>（核心与高级形态）</td>
                  <td>渊源：古希腊哲学、<span class="cloze">德国古典哲学</span>。<br/>科学：康德星云假说、赖尔地质渐变论、维勒合成尿素、门捷列夫<span class="cloze">元素周期律</span>、麦克斯韦电磁场、迈尔<span class="cloze">能量守恒</span>、细胞学说、达尔文<span class="cloze">生物进化论</span>。<br/>技术：蒸汽机与电力两次产业革命。</td>
                  <td><strong>观点</strong>：①先在的和历史的自然界（自然史与人类史统一）；②普遍联系和变化发展；③实践是认识改造自然活动，人是自然界一部分；④辩证思维认识自然。<br/><strong>四特征</strong>：<span class="cloze">实践性、历史性、辩证性、批判性</span>。</td>
                  <td><strong>定位</strong>：马克思主义自然观形成的重要标志，克服以往一切自然观缺陷，实现自然观发展史上的<span class="cloze">革命性变革</span>，强调关注<span class="cloze">现实的自然</span>而非抽象的自然。</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="lecture-step">
            <span class="step-badge">重点深化 · 辩证唯物主义自然观的“四大特征”与“六大作用”</span>
            <p style="margin:6px 0;"><strong>1. 四大基本特征（高频辨析与论述采分点）：</strong></p>
            <ul style="margin:4px 0 10px;padding-left:20px;">
              <li><strong>实践性</strong>：主张现实自然界是人类社会实践的产物，<span class="cloze">实践</span>对认识和改造自然界起决定作用。</li>
              <li><strong>历史性</strong>：自然界的历史是人类生成的历史与自然界对人生成作用的历史，认识自然界是以实践为基础的历史过程。</li>
              <li><strong>辩证性（四个统一）</strong>：以实践论为基础，实现①<span class="cloze">唯物论与辩证法</span>的统一、②<span class="cloze">自然史与人类史</span>的统一、③<span class="cloze">人的受动性与能动性</span>的统一、④<span class="cloze">天然自然与人工自然</span>的统一。</li>
              <li><strong>批判性</strong>：马克思恩格斯“唯一把自觉的辩证法从<span class="cloze">德国唯心主义哲学</span>中拯救出来并运用于唯物主义的自然观和历史观”。</li>
            </ul>
            <p style="margin:6px 0;"><strong>2. 六大历史作用（试论辩证唯物主义自然观的作用）：</strong></p>
            <ol style="margin:4px 0 0;padding-left:20px;">
              <li><strong>实现了自然观发展史上的革命性变革</strong>：扬弃机械自然观，批判吸收法国唯物主义经验反映论和德国辩证法，实现唯物性、辩证性、实践性和历史性统一。</li>
              <li><strong>为马克思主义自然观的形成奠定理论基础</strong>：确立<span class="cloze">实践</span>为自然史与人类史相统一的衔接点，证明自然史是社会史的基础，实现自然观与历史观统一。</li>
              <li><strong>为自然科学的发展提供方法论基础</strong>：为一个研究领域向另一领域过渡提供类比和科学说明方法。</li>
              <li><strong>为自然科学和社会科学的融合奠定基础</strong>：人兼具自然与社会双重属性，是两类科学的共同对象，印证马克思预言——“自然科学往后将包括关于人的科学，正像关于人的科学包括自然科学一样”。</li>
              <li><strong>为解决生态环境问题提供世界观和方法论</strong>：警示人类必须尊重自然、顺应自然、保护自然，否则必遭大自然的报复。</li>
              <li><strong>成为系统、人工和生态自然观的思想渊源</strong>：恩格斯“整个自然界构成一个体系”启迪系统自然观；“人化自然界”“人的现实的自然界”启迪人工自然观；自然主义、人道主义与共产主义相统一的思想奠基生态自然观。</li>
            </ol>
          </div>
        `,
        derivation: {
          title: '辩证逻辑拆解：朴素、机械与辩证唯物主义自然观如何构成否定之否定的螺旋跃迁？',
          steps: [
            {
              label: '阶段 1（正题 · 朴素整体）',
              body: '古代朴素唯物主义从整体和流变视角直观把握自然，方向上具有自发辩证法的合理性，但缺乏<span class="cloze">实验科学剖析</span>，依靠思辨猜测填补空白，因而经不起近代科学精细检验。'
            },
            {
              label: '阶段 2（反题 · 机械剖析）',
              body: '近代机械唯物主义依托牛顿力学和实证解剖，深入自然界局部细节，克服了古代臆测性；但将局部分析方法绝对化为<span class="cloze">孤立、静止、不变</span>的形而上学思维，丢失了自然界的整体性与演化性。'
            },
            {
              label: '阶段 3（合题 · 辩证综合）',
              body: '辩证唯物主义自然观依托19世纪自然科学重大发现（细胞、能量守恒、进化论等），既保留近代科学的<span class="cloze">唯物实证基础</span>，又在更高科学层次上恢复了自然界的<span class="cloze">普遍联系与历史演化</span>，并以人类实践打通自然与社会，完成革命性超越。'
            }
          ]
        }
      },
      {
        id: 'ch1-s2',
        tier: 'core',
        tag: '人与自然',
        title: '1.2 人与自然、社会与自然的辩证统一关系',
        intuition: '“如何看待人与自然的关系”与“论述社会本身与自然界的关系”是闭卷考场出现频率最高的大题群，答题时必须牢记“先在前提 + 两史统一 + 实践中介（规律与改造统一）”三大支柱。',
        content: `
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 总论立场：人与自然是相互依存又相互对立的辩证统一体</div>
            <p style="margin:0;">唯物辩证法认为，世间万物皆为矛盾统一体。人类既不能退回原始文明沦为自然的消极附属物，也不能沉溺工业霸权思维妄图凌驾于自然之上，而必须在<span class="cloze">社会实践</span>中实现人与自然的动态和谐统一。</p>
          </div>

          <div class="lecture-step">
            <span class="step-badge">支柱一 · 自然是人类生存与发展的前提（受动性与能动性统一）</span>
            <div class="lecture-quote">
              <strong>马克思、恩格斯经典原话：</strong>“人直接地是<span class="cloze">自然的存在物</span>，是有生命的自然存在物，人是自然界的一部分，我们连同我们的<span class="cloze">血、肉和头脑</span>都属于自然界。”
            </div>
            <p style="margin:6px 0 0;">自然界先于人类而存在。人“生活在自然界中”而非存在于自然之外或凌驾其上，必须通过生产劳动与外部自然界进行持续的<span class="cloze">物质和能量交换</span>以获取生产生活资料。人本身是自然界长期发展的产物，体现<span class="cloze">受动性与能动性的统一</span>：一方面受客观自然规律制约（受动性），另一方面又能通过有目的的实践活动改造生存环境并同步改变人自身（能动性）。</p>
          </div>

          <div class="lecture-step">
            <span class="step-badge">支柱二 · 自然史与人类史的相互制约与统一</span>
            <p style="margin:6px 0 0;">历史可划分为<span class="cloze">自然史和人类史</span>两个侧面，但“只要有人存在，自然史和人类史就彼此相互制约”、相互渗透、相互推动。人类社会发展史本质上是人与自然在社会实践中相互作用、共同演变的<span class="cloze">自然历史过程</span>。不同历史时代的人与自然关系呈现不同形态：</p>
            <ul style="margin:6px 0 0;padding-left:20px;">
              <li><strong>原始文明时代</strong>：生产力极低，人类几乎是自然的附属物；</li>
              <li><strong>工业革命时代</strong>：生产力空前增长，“人定胜天”征服观导致环境污染、资源枯竭等全球性<span class="cloze">生态危机</span>；</li>
              <li><strong>社会主义生态文明新时代</strong>：自觉“敬畏自然、尊重自然、顺应自然、保护自然”，走向人与自然<span class="cloze">生命共同体</span>。</li>
            </ul>
          </div>

          <div class="lecture-step">
            <span class="step-badge">支柱三 · 改造自然与遵循自然规律的统一（实践的枢纽作用）</span>
            <p style="margin:6px 0 8px;"><strong>实践</strong>既是使物质世界分化为人类社会和自然界的<span class="cloze">前提</span>，又是使人类社会和自然界统一起来的<span class="cloze">现实基础</span>。人类改造自然必须以尊重客观自然规律为边界——一旦违背规律，自然界必将反过来报复人类。正如“环境创造人，人也创造环境”，唯有合理调节人与自然之间的物质变换，才能实现永续和谐。</p>
            <div class="callout intuition" style="margin:10px 0 0;">
              <div class="callout-title">🔗 拓展对接：社会本身与自然界的三重辩证关系（复习题必背口径）</div>
              <ul style="margin:4px 0 0;padding-left:18px;">
                <li><strong>① 相互包含</strong>：自然界既提供生活资料，又作为人的生命活动对象与工具，构成人的<span class="cloze">类本质</span>；人的物质与精神生活丰富性皆以自然为基础。</li>
                <li><strong>② 相互转化</strong>：人类社会是物质自然运动的<span class="cloze">高级形态</span>，自然界能将人与社会再生产；反之，离开人的能动维系，有机的人化自然也会复归为无机自然界。</li>
                <li><strong>③ 相互作用</strong>：人类既受自然条件支配（如防灾建居、依时劳作），又能借认识自然规律能动改造自然（如掌握太阳辐射规律建设太阳能发电站，以清洁能源改善生活）。</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: 'ch1-s3',
        tier: 'core',
        tag: '当代三形态',
        title: '1.3 马克思主义自然观的当代形态：系统、人工与生态自然观',
        intuition: '当代科技与社会进步推动马克思主义自然观演化出三大形态：系统自然观提供“方法论视角”，人工自然观反思“主体实践创造”，生态自然观锚定“文明发展目标”，三者缺一不可。',
        content: `
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 核心脉络：三大当代形态如何共同拓展马克思主义自然观？</div>
            <p style="margin:0;">系统自然观、人工自然观与生态自然观均以<span class="cloze">当代科学技术发展和社会进步</span>为基础，是中国马克思主义自然观的重要组成部分，共同构成<span class="cloze">生态文明观</span>的理论基石。</p>
          </div>

          <div class="lecture-step">
            <span class="step-badge">一 · 三大当代形态核心内容与特征全景对比</span>
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:17%;">当代形态</th>
                  <th style="width:45%;">核心理论观点</th>
                  <th style="width:18%;">基本特征</th>
                  <th style="width:20%;">核心作用与定位</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. 系统自然观</strong></td>
                  <td>① 自然界以<span class="cloze">系统的方式</span>存在，是简单与复杂、构成与生成、确定与随机的统一；<br/>② 若干要素经<span class="cloze">非线性相互作用</span>构成整体，具开放性、动态性、整体性、层次性；<br/>③ 演化<span class="cloze">不可逆</span>，<span class="cloze">分叉和突现</span>是基本方式，开放性、远离平衡态、非线性作用与涨落构成演化机制；<br/>④ 经历“<span class="cloze">混沌—有序</span>—<span class="cloze">新的混沌—新的有序</span>”循环演进。</td>
                  <td>① <span class="cloze">系统性</span><br/>② <span class="cloze">复杂性</span><br/>③ <span class="cloze">演化性</span><br/>④ <span class="cloze">广义性</span></td>
                  <td>丰富发展马克思主义物质论、认识论与方法论（从实体转向<span class="cloze">系统关系</span>）、价值论、实践论；为后两者提供<span class="cloze">方法论基础</span>。</td>
                </tr>
                <tr>
                  <td><strong>2. 人工自然观</strong></td>
                  <td>① 人工自然界是人运用科技创造的系统自然界，具目的性、实践性、价值性；<br/>② 人工自然界与人化自然界皆源于天然自然界，三者经<span class="cloze">物质、能量、信息</span>交换不断演化；<br/>③ 通过<span class="cloze">“自复制”“自催化”“自反馈”</span>机制由简单到复杂螺旋式演化；<br/>④ 坚持节约优先、保护优先、自然恢复为主，创建<span class="cloze">生态型人工自然界</span>。</td>
                  <td>① <span class="cloze">主体性</span>（主客体对立转向和谐）<br/>② <span class="cloze">能动性</span>（能动与受动统一）<br/>③ <span class="cloze">价值性</span>（自然内在价值与人类价值统一）</td>
                  <td>凸显并批判反思人的主体性与实践创造性；为系统自然观和生态自然观提供<span class="cloze">认识论前提</span>。</td>
                </tr>
                <tr>
                  <td><strong>3. 生态自然观</strong></td>
                  <td>① 生态自然界系统具整体性、多样性、层次性、开放性、动态性、<span class="cloze">自适应性和自组织性</span>（多样性与整体性、平衡与非平衡、天然与人工统一）；<br/>② 从自然界人工化转向<span class="cloze">生态化</span>，从非生态型转向生态型人工自然界；<br/>③ 贯彻新发展理念，节能减排、发展低碳经济，建设生态文明。</td>
                  <td>① <span class="cloze">全球性</span><br/>② <span class="cloze">批判性</span><br/>③ <span class="cloze">和谐性</span></td>
                  <td>提供环境伦理学合理性证明与全球生态智慧；为系统与人工自然观指明<span class="cloze">发展方向和目标</span>。</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="lecture-step">
            <span class="step-badge">二 · 必考辨析：天然自然与人工自然的联系与五大区别</span>
            <p style="margin:6px 0;"><strong>概念界定</strong>：<strong>天然自然</strong>是大自然中已经存在且未经人类利用改造的自然；<strong>人工自然</strong>是人类利用或改造天然自然所创造的天然自然中原本不存在的人类文明形态，包括<strong>人工自然界</strong>（人工生态系统）与<strong>人工自然物</strong>两类。</p>
            <p style="margin:6px 0;"><strong>三点内在联系</strong>：① 人化自然界、人工自然界皆来源于天然自然界；② 天然自然界是二者演变的<span class="cloze">潜在领域</span>；③ 三者通过物质、能量与信息的持续交换相互关联并协同演化。</p>
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:22%;">比较维度</th>
                  <th style="width:36%;">天然自然</th>
                  <th style="width:42%;">人工自然</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>① 客体地位</strong></td>
                  <td><span class="cloze">第一性客体</span>（先在的自然基础）</td>
                  <td><span class="cloze">第二性客体</span>（人类实践再造的产物）</td>
                </tr>
                <tr>
                  <td><strong>② 规律作用方式</strong></td>
                  <td>遵循<span class="cloze">“自发性作用”</span>的自然规律</td>
                  <td>在自然规律基础上注入<span class="cloze">“应用性作用”</span>规律（含人类目的设计）</td>
                </tr>
                <tr>
                  <td><strong>③ 内在属性</strong></td>
                  <td>只具有<span class="cloze">自然属性</span></td>
                  <td>兼具<span class="cloze">自然属性和社会属性</span></td>
                </tr>
                <tr>
                  <td><strong>④ 演化节奏</strong></td>
                  <td>演化节奏相对<span class="cloze">缓慢</span>（漫长地质与生物演化）</td>
                  <td>受科技与社会需求驱动，演化是<span class="cloze">快节奏</span>的</td>
                </tr>
                <tr>
                  <td><strong>⑤ 中介功能</strong></td>
                  <td>人类实践作用的对象与前提</td>
                  <td>是<span class="cloze">科学技术的物化</span>，构成人与自然相互作用的中介</td>
                </tr>
              </tbody>
            </table>
          </div>

          <details class="pause-think">
            <summary>💡 思考验证：如何用一句话高度概括系统自然观、人工自然观与生态自然观的辩证统一关系？</summary>
            <div class="pause-think-body">
              三者均围绕“人与自然界关系”主题丰富了马克思主义自然观的本体论、认识论与方法论，且分工互补：<strong>系统自然观</strong>以系统思维提供<span class="cloze">方法论基础</span>，<strong>人工自然观</strong>以主体实践反思提供<span class="cloze">认识论前提</span>，<strong>生态自然观</strong>以人与自然协调共生指明<span class="cloze">发展方向与目标</span>。
            </div>
          </details>
        `
      },
      {
        id: 'ch1-s4',
        tier: 'frontier',
        tag: '生态文明与绿色科技',
        title: '1.4 生态文明建设、“两山论”辩证逻辑与双碳绿色科技',
        intuition: '“生态自然观与生态文明建设的关系”和“如何理解绿水青山就是金山银山”常以理论+现实综合大题形式出现，核心是把“两山论”讲成严谨的唯物辩证法正—反—合三步跃迁，并衔接当代双碳绿色科技实践。',
        content: `
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 战略与理论定位：生态自然观与生态文明建设的辩证互促</div>
            <p style="margin:0;">生态文明建设是“五位一体”总体布局和“四个全面”战略布局的重要内容，“功在当代、利在千秋”，是中华民族永续发展的<span class="cloze">千年大计</span>。生态文明以尊重和维护生态环境为主旨，以<span class="cloze">可持续发展</span>为根据，是生态自然观的应有之义；生态自然观则为生态文明建设提供科学世界观与方法论指导。</p>
          </div>

          <div class="lecture-step">
            <span class="step-badge">一 · 生态文明建设的公平原则与五大体系</span>
            <p style="margin:6px 0;"><strong>1. 三大原则与双重公平</strong>：生态文明要求遵守<span class="cloze">可持续性、共同性和公平性</span>原则，坚持以人类为主体的协调发展（既保护生态也防灾减灾、合理改造），不仅讲究同时代人之间的<span class="cloze">代内公平</span>，更强调不以牺牲子孙后代利益换取当代利益的<span class="cloze">代际公平</span>。</p>
            <p style="margin:6px 0;"><strong>2. 加快构建生态文明五大体系（弘扬塞罕坝精神）：</strong></p>
            <ul style="margin:4px 0 0;padding-left:20px;">
              <li>以生态价值观为准则的<span class="cloze">生态文化体系</span>；</li>
              <li>以<span class="cloze">产业生态化和生态产业化</span>为主体的生态经济体系；</li>
              <li>以改善生态环境质量为核心的<span class="cloze">目标责任体系</span>；</li>
              <li>以治理体系和治理能力现代化为保障的<span class="cloze">生态文明制度体系</span>；</li>
              <li>以生态系统良性循环和环境风险有效防控为重点的<span class="cloze">生态安全体系</span>。</li>
            </ul>
          </div>

          <div class="lecture-step">
            <span class="step-badge">二 · “绿水青山就是金山银山”的深刻内涵</span>
            <div class="lecture-quote">
              <strong>核心论断：</strong>“我们既要绿水青山，也要金山银山。宁要绿水青山，不要金山银山，而且绿水青山就是金山银山。”这一理念深刻揭示了<span class="cloze">保护生态环境就是保护生产力</span>、<span class="cloze">改善生态环境就是发展生产力</span>的客观规律。
            </div>
            <p style="margin:6px 0 0;">绿水青山与金山银山并非非此即彼的零和博弈：绿水青山既是自然财富、生态财富，又是社会财富、经济财富，本身蕴含无穷经济价值，更是人民幸福生活的重要内容。树立和践行“两山论”，本质上是借助<span class="cloze">经济生态化与生态经济化</span>的双向转化，走出一条“生产发展、生活富裕、生态良好”的文明发展道路。</p>
          </div>

          <div class="lecture-step">
            <span class="step-badge">三 · 当代科技衔接：双碳目标与生态型人工自然界构建</span>
            <p style="margin:6px 0 0;">在《马克思主义与当代科技》语境下，落实生态自然观不能仅靠行政限排，更须依托<span class="cloze">绿色科技创新</span>推动“非生态型人工自然界”向“生态型人工自然界”转型：</p>
            <ul style="margin:6px 0 0;padding-left:20px;">
              <li><strong>能源结构变革</strong>：依托高效光伏、海上风电、特高压输电与新型储能技术，破解化石能源高碳锁定，支撑“碳达峰、碳中和”战略；</li>
              <li><strong>数智生态治理</strong>：运用卫星遥感、物联网与 AI 气候气象大模型精准监测碳汇与生态风险，践行系统自然观的整体动态治理思维；</li>
              <li><strong>生态工程典范</strong>：如塞罕坝机械林场三代人依托科学育林把荒漠变绿洲，正是以科技实践实现自然修复、生态惠民与“两山”转化的生动写照。</li>
            </ul>
          </div>
        `,
        derivation: {
          title: '唯物辩证法三阶段论证链：如何把握“绿水青山就是金山银山”的正—反—合逻辑？',
          steps: [
            {
              label: '第一阶段（正题）：“既要绿水青山，又要金山银山”',
              body: '把生态保护与经济发展确立为社会主义建设母题下的矛盾统一体，同时驳斥两种极端机械思维——既反对以牺牲经济发展为代价的静态保护，也反对以透支环境换取增长的粗放发展，肯定二者均是人类发展的客观需要，能够<span class="cloze">并行不悖、和谐共存</span>。'
            },
            {
              label: '第二阶段（反题）：“宁要绿水青山，不要金山银山”',
              body: '当粗放增长导致资源过度索取、生态失衡时，矛盾尖锐展开。从人的全面发展与人类长远利益出发，必须抓住<span class="cloze">矛盾的主要方面</span>——因为“绿水青山可带来金山银山，但金山银山买不到绿水青山”，坚决否弃竭泽而渔的短视增长模式。'
            },
            {
              label: '第三阶段（合题）：“绿水青山就是金山银山”',
              body: '矛盾双方由对立走向统一的高级阶段。自然资源不再仅是被索取的外部客体，其本身就是核心财富；通过<span class="cloze">经济生态化与生态经济化</span>的转化机制（绿色科技与生态产业），保护与利用生态直接成为积蓄财富、发展<span class="cloze">绿色生产力</span>的源头活水，达成动态和谐统一。'
            }
          ]
        }
      }
    ]
  });
})();

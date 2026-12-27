/* ============================================================
   马克思主义与当代科技 · 绪论数据 (js/data/ch00.js)
   内容覆盖：学科内涵与性质、研究内容体系、历史发展四阶段与中国化、
   以及从《自然辩证法概论》到《马克思主义与当代科技》的课程演进
   ============================================================ */
(function () {
  window.MKS_COURSE.chapters.push({
    id: 0,
    badge: '绪论 · 学科总纲',
    shortTitle: '绪论：学科性质与演进',
    title: '绪论：自然辩证法的学科定位与当代科技课程转型',
    examWeight: '高频基础 · 必考整合题',
    summary: '界定自然辩证法的广义/狭义内涵与中介交叉学科性质，系统梳理五大研究板块与四时期历史演进脉络，阐明其中国化发展及向《马克思主义与当代科技》升级的内在逻辑。',
    sourceMap: '《自然辩证法总结(1)》《Eating_L考点总结》绪论、《自然辩证法概论复习题(2)》绪论',
    essayFocus: '结合自然辩证法的学科性质与历史发展阶段论述人与自然关系；自然辩证法的科学内涵与历史演进',
    techLinks: '以自然辩证法世界观和方法论为底座，统摄人工智能、双碳绿色科技、新质生产力与科技自立自强专题',
    roadmap: [
      {
        step: '01 · 学科界定',
        title: '哲学性质的中介与交叉学科',
        desc: '明确自然辩证法横跨<span class="cloze">自然科学、社会科学与思维科学</span>的交叉属性，定位其作为马克思主义哲学普遍原理与具体科技学科之间的<span class="cloze">纽带和桥梁</span>。',
        hook: '破题核心：综合性、交叉性、哲理性'
      },
      {
        step: '02 · 体系蓝图',
        title: '五大板块与相邻学科边界',
        desc: '厘清自然观、科技观、科技方法论、科技社会论与<span class="cloze">中国马克思主义科学技术观</span>五大模块的内在结构，并辨析其与西方科学哲学的原则性区别。',
        hook: '结构抓手：理论基石 → 中介方法 → 中国化形态'
      },
      {
        step: '03 · 历史脉络',
        title: '从前史、创立到当代四期演进',
        desc: '把握19世纪40年代一般规律形成与<span class="cloze">19世纪70年代</span>理论体系创立的关键节点，追溯恩格斯、列宁与中国马克思主义者的接力拓展。',
        hook: '高频考点：四时期划分 + 中国化三大特征'
      },
      {
        step: '04 · 当代转型',
        title: '迈向《马克思主义与当代科技》',
        desc: '理解新课程为何保留自然辩证法核心理论底座，同时把案例重心升级至<span class="cloze">人工智能、新质生产力与生态文明</span>等前沿议题。',
        hook: '考场策略：经典原理打底 + 前沿科技证理'
      }
    ],
    sections: [
      {
        id: 'ch0-s1',
        tier: 'core',
        tag: '学科性质',
        title: '0.1 自然辩证法的科学内涵与学科性质',
        intuition: '闭卷论述中若出现“结合自然辩证法的学科性质……”设问，必须精准展开“哲学分支 + 中间层次（中介学科）+ 交叉学科”三层定位，并点出综合性、交叉性、哲理性三大特征。',
        content: `
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 核心问题引入：自然辩证法究竟是一门自然科学，还是哲学学科？</div>
            <p style="margin:0;">自然辩证法既不取代物理学、生物学等具体自然科学对局部规律的实证研究，也不停留在高度抽象的一般哲学范畴内，而是以<span class="cloze">科学技术活动</span>为枢纽，连接马克思主义哲学普遍原理与具体科技实践的特殊理论学科。</p>
          </div>

          <div class="lecture-step">
            <span class="step-badge">层次一 · 科学内涵的三重界定</span>
            <p style="margin:6px 0;">在学术与考试口径中，自然辩证法的内涵可从广义、狭义与马克思主义理论体系三个维度把握：</p>
            <ul style="margin:6px 0 0;padding-left:20px;">
              <li><strong>广义内涵</strong>：指宇宙物质自然界自身存在的<span class="cloze">基本法则和运动发展方式</span>，涵盖包括人类社会与人类思维在内的一切特殊、个别自然界的普遍演化规律。</li>
              <li><strong>狭义内涵</strong>：指与人类社会相区别又相联系的自然界存在法则和运动方式；同时也是人与自然相互作用、发生发展的<span class="cloze">实践辩证法</span>。</li>
              <li><strong>学科定位内涵</strong>：作为马克思主义理论体系的重要组成部分，它是马克思主义关于<span class="cloze">自然和科学技术发展的一般规律</span>、人类认识和利用自然规律为自身服务的<span class="cloze">一般方法</span>，以及<span class="cloze">科技与社会相互作用的一般原理</span>的学说。</li>
            </ul>
          </div>

          <div class="lecture-step">
            <span class="step-badge">层次二 · 学科性质的核心界定（闭卷必背原句）</span>
            <div class="lecture-quote">
              <strong>标准学科定义：</strong>自然辩证法是一门<span class="cloze">自然科学、社会科学与思维科学</span>相交叉的<span class="cloze">哲学性质</span>的马克思主义理论学科，具有<span class="cloze">综合性、交叉性和哲理性</span>的鲜明特点。
            </div>
            <p style="margin:8px 0 6px;">从知识层级与学科关系切入，其性质集中体现为以下三个不可分割的维度：</p>
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:20%;">定位维度</th>
                  <th style="width:30%;">核心界定</th>
                  <th>理论展开与论述要点</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>① 哲学的分支</strong></td>
                  <td><span class="cloze">马克思主义哲学</span>的重要组成部分</td>
                  <td>在辩证唯物主义哲学体系中，自然辩证法与<span class="cloze">历史唯物论</span>相并列，站在世界观、认识论与方法论高度整体考察自然界与科技活动。</td>
                </tr>
                <tr>
                  <td><strong>② 中间层次</strong></td>
                  <td>具有<span class="cloze">中介学科</span>特点的哲学学科</td>
                  <td>在科学与哲学认识层次上，处于马克思主义哲学普遍原理与科学技术具体学科之间，是联系二者的<span class="cloze">纽带和桥梁</span>。</td>
                </tr>
                <tr>
                  <td><strong>③ 交叉学科</strong></td>
                  <td>多学科深度交汇的综合领域</td>
                  <td>其地位并非孤立，不仅反映哲学与自然科学的交叉，更反映自然科学、<span class="cloze">技术科学</span>、思维科学与社会科学的全面交叉。</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="lecture-step">
            <span class="step-badge">层次三 · 研究对象与考察范围</span>
            <p style="margin:6px 0 0;">自然辩证法站在世界观、认识论和方法论高度，系统考察三大对象域：（1）包括<span class="cloze">天然自然和人工自然</span>在内的自然界存在与演化规律，以及人通过科技认识与改造自然的普遍规律；（2）作为中介的科学技术的性质、发展规律与<span class="cloze">方法论</span>；（3）科学技术与<span class="cloze">人类社会之间相互作用</span>的普遍规律。</p>
          </div>

          <details class="pause-think">
            <summary>💡 思考验证：为什么大题常把“自然辩证法的学科性质”与“人与自然的关系”合并命题？</summary>
            <div class="pause-think-body">
              因为自然辩证法的<span class="cloze">中介学科</span>与<span class="cloze">交叉学科</span>属性，决定了它既不把自然界抽象成脱离人的纯客观实体，也不把人类社会看作凌驾于自然之上的孤岛，而是把<span class="cloze">人的科技实践</span>作为连接自然规律与社会规律的桥梁。因此，厘清其学科性质，正是论证“人与自然辩证统一”的逻辑起点。
            </div>
          </details>
        `,
        derivation: {
          title: '论证推导：为何自然辩证法兼具“哲学分支”“中介层次”与“交叉学科”三重性质？',
          steps: [
            {
              label: '步骤 1 · 哲学高度（世界观与方法论总括）',
              body: '具体自然科学各自研究局部物质运动形态（力学、电磁、生命等），而自然辩证法将各门科学成果上升到<span class="cloze">辩证唯物主义世界观</span>高度，揭示整个自然界与科技实践的一般规律，因而与<span class="cloze">历史唯物论</span>并列为马克思主义哲学分支。'
            },
            {
              label: '步骤 2 · 中介定位（连接普遍原理与具体学科）',
              body: '一般哲学原理难以直接操作具体科研，具体学科又易陷入局部狭隘视野；自然辩证法居于二者之间的<span class="cloze">中间层次</span>，既把哲学原则转化为科技方法论，又将前沿科技突破反馈给哲学以丰富其范畴，构成双向<span class="cloze">纽带和桥梁</span>。'
            },
            {
              label: '步骤 3 · 交叉属性（科技—自然—社会的复合耦合）',
              body: '现代科技实践同时涉及自然规律（自然科学）、工程改造（技术科学）、逻辑与创新（思维科学）及制度伦理（社会科学），决定了自然辩证法必然呈现<span class="cloze">综合性、交叉性和哲理性</span>的统一。'
            }
          ]
        }
      },
      {
        id: 'ch0-s2',
        tier: 'standard',
        tag: '体系结构',
        title: '0.2 自然辩证法的五大研究内容与相邻学科辨析',
        intuition: '全书五章并非零散拼盘，而是沿着“自然界本体 → 科学技术本身 → 科研方法路径 → 科技与社会互动 → 中国化当代形态”层层递进的严密逻辑架构。',
        content: `
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 核心问题引入：五大板块如何构成完整的理论闭环？</div>
            <p style="margin:0;">自然辩证法以<span class="cloze">马克思主义自然观</span>为本体论基石，经由科学技术观与方法论揭示认识改造自然的中介机制，再通过科学技术社会论阐明科技与社会的互动，最终落脚于<span class="cloze">中国马克思主义科学技术观</span>的时代创新。</p>
          </div>

          <div class="lecture-step">
            <span class="step-badge">一 · 五大核心研究内容总览</span>
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:24%;">理论板块</th>
                  <th style="width:20%;">体系地位</th>
                  <th>核心研究内容与关键词</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>① 马克思主义自然观</strong></td>
                  <td>重要<span class="cloze">理论基础</span></td>
                  <td>以朴素、机械自然观为思想渊源，以<span class="cloze">辩证唯物主义自然观</span>为核心，发展出系统自然观、人工自然观与生态自然观三大当代形态。</td>
                </tr>
                <tr>
                  <td><strong>② 马克思主义科学技术观</strong></td>
                  <td>科技本体论</td>
                  <td>总结马恩科技思想形成与内容，剖析科技本质特征、体系结构、发展模式与动力，并深刻批判资本主义条件下的<span class="cloze">科技异化</span>。</td>
                </tr>
                <tr>
                  <td><strong>③ 马克思主义科学技术方法论</strong></td>
                  <td>科研认识工具</td>
                  <td>立足辩证唯物主义与<span class="cloze">问题导向</span>，概括分析综合、归纳演绎、抽象具体、历史与逻辑统一等辩证思维，以及创新思维、数学系统方法与观察实验方法。</td>
                </tr>
                <tr>
                  <td><strong>④ 马克思主义科学技术社会论</strong></td>
                  <td>社会互动规律</td>
                  <td>探讨社会中科学技术的运行建制与规范、科学技术的<span class="cloze">社会功能</span>（经济转型、社会变迁、人类解放）以及新兴科技的伦理与<span class="cloze">社会治理</span>。</td>
                </tr>
                <tr>
                  <td><strong>⑤ 中国马克思主义科学技术观</strong></td>
                  <td><span class="cloze">中国化最新形态</span></td>
                  <td>中国马克思主义者对自然、科技、方法与社会一般规律的系统概括，以习近平科技创新观与新质生产力理论为当代典范。</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="lecture-step">
            <span class="step-badge">二 · 与相邻学科及西方科学哲学的区别</span>
            <ul style="margin:6px 0 0;padding-left:20px;">
              <li><strong>与自然哲学、科技史、科学学、科学社会学的关系</strong>：这些学科在研究领域、方法和目标上与自然辩证法相互联系、交叉，但学科定位不同；自然辩证法为上述科技研究提供了根本的<span class="cloze">思想理论基础</span>。</li>
              <li><strong>与中国科学技术哲学的关系</strong>：二者渊源最为紧密，中国的科学技术哲学<span class="cloze">源于自然辩证法</span>并在学科建制上具有先后承继关系，均以科学技术为研究对象，但在涵盖广度上中国科学技术哲学较自然辩证法<span class="cloze">相对窄小</span>。</li>
              <li><strong>与西方科学哲学、技术哲学的原则性区别</strong>：无论是自然辩证法还是中国科学技术哲学，都是在<span class="cloze">马克思主义指导</span>下、紧密结合<span class="cloze">中国社会发展的理论与实践</span>展开的；这与西方侧重逻辑语言分析或脱离社会制度抽象批判科技的流派存在<span class="cloze">原则性区别</span>。</li>
            </ul>
          </div>
        `
      },
      {
        id: 'ch0-s3',
        tier: 'core',
        tag: '历史演进',
        title: '0.3 自然辩证法的创立、四时期历史发展与中国化进程',
        intuition: '记忆自然辩证法发展史需抓住“两条主线”：一是宏观四时期（前史 → 创立 → 发展 → 近况与趋势），二是思想形态跃迁（朴素 → 机械 → 辩证唯物主义 → 中国化与当代形态）。',
        content: `
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 核心问题引入：自然辩证法是如何应运而生并不断演进的？</div>
            <p style="margin:0;">自然辩证法并非书斋中的纯粹思辨产物，而是<span class="cloze">19世纪自然科学革命</span>与<span class="cloze">无产阶级解放实践</span>共同催生的理论飞跃。其一般规律形成于<span class="cloze">19世纪40年代</span>，完整理论体系创立于<span class="cloze">19世纪70年代</span>。</p>
          </div>

          <div class="lecture-step">
            <span class="step-badge">阶段划分 · 自然辩证法发展的四个历史时期</span>
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:18%;">历史时期</th>
                  <th style="width:24%;">时间跨度</th>
                  <th>核心特征、标志成果与哲学跃迁</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>第一时期：前史</strong></td>
                  <td>古代自然哲学诞生 → 19世纪40年代（两千多年）</td>
                  <td>始于古希腊米利都学派创始人<span class="cloze">泰勒斯</span>提出自然哲学，至马克思写出首篇辩证自然观论文。历经古代<span class="cloze">朴素唯物主义</span>（直观、思辨、猜测）与近代<span class="cloze">机械唯物主义</span>（力学模式、形而上学与机械决定论）。</td>
                </tr>
                <tr>
                  <td><strong>第二时期：创立</strong></td>
                  <td>19世纪40年代初 → 19世纪末（约半个世纪）</td>
                  <td>经历<span class="cloze">酝酿和产生</span>两阶段。马恩概括19世纪自然科学新成果，批判德国古典哲学与形而上学思维、汲取辩证法合理内核，综合哲学、政治经济学与科学社会主义成果创立体系。恩格斯<span class="cloze">《自然辩证法》</span>是集中体现，首次系统阐述辩证唯物主义自然观。</td>
                </tr>
                <tr>
                  <td><strong>第三时期：发展</strong></td>
                  <td>19世纪末恩格斯逝世后 → 20世纪中叶新技术革命兴起</td>
                  <td>面对19世纪末20世纪初物理学新发现引发的唯心主义危机，列宁撰写<span class="cloze">《唯物主义和经验批判主义》</span>，及时总结自然科学新成果，捍卫并发展了辩证唯物主义自然观与认识论。</td>
                </tr>
                <tr>
                  <td><strong>第四时期：近况与趋势</strong></td>
                  <td>20世纪中叶 → 至今</td>
                  <td>随着现代系统科学、生态科学、信息与人工智能技术兴起，自然辩证法拓展出系统/人工/生态自然观与科技伦理治理等前沿分支，呈现高度综合化与时代化趋势。</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="lecture-step">
            <span class="step-badge">中国贡献 · 自然辩证法在中国传播与发展的三大特征</span>
            <p style="margin:6px 0;">中国不仅完整承继了自然辩证法传统，更在社会主义现代化实践中作出了重大原创性贡献：</p>
            <ol style="margin:6px 0 0;padding-left:20px;">
              <li><strong>历史同步性</strong>：自然辩证法在中国的传播和发展，始终同<span class="cloze">马克思主义在中国的传播和发展</span>相伴随。</li>
              <li><strong>实践导向性</strong>：紧密结合中国现代化建设实践，服务于推进科学技术现代化、实施<span class="cloze">科教兴国战略</span>、可持续发展战略、<span class="cloze">生态文明建设</span>、建设创新型国家与新时代中国特色社会主义伟大事业。</li>
              <li><strong>体系与育人功能</strong>：突出中国特色研究传统与价值取向，强化自然辩证法的<span class="cloze">意识形态特征和理论教育功能</span>，建构起系统完备的中国自然辩证法理论体系。</li>
            </ol>
          </div>
        `,
        derivation: {
          title: '演进逻辑链：自然辩证法如何回应不同时代的科学革命？',
          steps: [
            {
              label: '19世纪：三大发现击穿形而上学僵化自然观',
              body: '细胞学说、能量守恒与转化定律、达尔文进化论证明自然界普遍联系且处于历史演化之中，恩格斯借此在<span class="cloze">《自然辩证法》</span>中彻底克服了机械唯物主义的静止孤立缺陷。'
            },
            {
              label: '20世纪初：物理学革命冲击机械物质观',
              body: '电子与放射性发现使部分学者误称“物质消失了”；列宁在<span class="cloze">《唯物主义和经验批判主义》</span>中区分哲学物质范畴（客观实在性）与具体物质结构，推动自然辩证法跃上新台阶。'
            },
            {
              label: '20世纪中叶至今：系统、生态与智能科技催生当代形态',
              body: '系统论、生态危机与信息智能革命促使马克思主义自然观升级为<span class="cloze">系统、人工与生态自然观</span>，并发展出中国化时代化的创新驱动与新质生产力理论。'
            }
          ]
        }
      },
      {
        id: 'ch0-s4',
        tier: 'frontier',
        tag: '课程衔接',
        title: '0.4 从《自然辩证法》到《马克思主义与当代科技》的课程演进',
        intuition: '课程更名不是抛弃原《自然辩证法概论》的知识体系，而是以五大经典原理为“不变的理论底座”，以新一轮科技革命和产业变革为“升级的实战落脚点”。',
        content: `
          <div class="lecture-lead">
            <div class="lecture-lead-title">📌 考情与学科转型解析：如何用经典理论统摄当代前沿科技？</div>
            <p style="margin:0;">当前新一轮科技革命以<span class="cloze">人工智能</span>、<span class="cloze">量子信息</span>、<span class="cloze">合成生物</span>与<span class="cloze">新能源双碳</span>为代表，深刻重塑人类生产方式与社会关系。课程升级为《马克思主义与当代科技》，旨在增强理论对前沿科技的解释力、批判力与价值引领力。</p>
          </div>

          <div class="lecture-step">
            <span class="step-badge">映射矩阵 · 经典自然辩证法考点与当代科技议题精准对应</span>
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:24%;">原自然辩证法核心板块</th>
                  <th style="width:32%;">核心理论工具</th>
                  <th>当代科技前沿落脚点（闭卷论述嫁接方向）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>绪论 + 第1章 自然观</strong></td>
                  <td>辩证唯物主义自然观、系统/人工/生态自然观、“两山论”</td>
                  <td><span class="cloze">碳达峰与碳中和</span>、光伏/储能绿色科技、生态遥感治理与<span class="cloze">生态型人工自然界</span>建设。</td>
                </tr>
                <tr>
                  <td><strong>第2章 科学技术观</strong></td>
                  <td>科技是生产力、四大科学哲学流派、马克思<span class="cloze">技术异化</span>理论</td>
                  <td>生成式大模型（LLM）范式变革、算法推荐异化与<span class="cloze">新质生产力</span>的制度协同。</td>
                </tr>
                <tr>
                  <td><strong>第3章 科技方法论</strong></td>
                  <td>四大辩证思维、创造性思维、观察实验与理论、科学精神</td>
                  <td>“AI for Science”科研新范式、FAST/托卡马克等<span class="cloze">大科学装置</span>与原创攻关中的科学家精神。</td>
                </tr>
                <tr>
                  <td><strong>第4章 科技社会论</strong></td>
                  <td>第一生产力、社会变迁、默顿规范、科技伦理与社会治理</td>
                  <td>基因编辑伦理边界、深度伪造与数据安全、人工智能<span class="cloze">科技向善</span>与敏捷治理体系。</td>
                </tr>
                <tr>
                  <td><strong>第5章 中国科技观</strong></td>
                  <td>习近平科技创新观、<span class="cloze">四个面向</span>、自主创新、科技人才观</td>
                  <td>突破芯片/操作系统等“卡脖子”核心技术、高水平<span class="cloze">科技自立自强</span>与西迁精神传承。</td>
                </tr>
              </tbody>
            </table>
          </div>

          <details class="pause-think">
            <summary>💡 思考验证：闭卷 600+ 字论述题如何避免“纯背教材显空洞”或“纯谈科技缺高度”？</summary>
            <div class="pause-think-body">
              遵循<span class="cloze">“先理论分析、后案例说明”</span>的闭卷写作原则：前半部分严格使用自然辩证法标准术语与马恩/经典原话搭好理论骨架（约 450 字）；后半部分调用 1–2 个当代前沿科技实例逐项印证前述原理（约 200 字），最后升华至人与自然和谐共生、人的自由全面发展或高水平科技自立自强（约 100 字）。
            </div>
          </details>
        `
      }
    ]
  });
})();

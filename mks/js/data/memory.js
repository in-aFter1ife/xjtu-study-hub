/* ============================================================
   马克思主义与当代科技 · 闭卷速记与辨析中心 (js/data/memory.js)
   包含：40 张高频必背翻翻卡 + 9 组深度对比辨析总表
        + 20 条考场高分经典原话金句（强化三大考纲核心重点）
   ============================================================ */
(function () {
  window.MKS_COURSE = window.MKS_COURSE || {};

  window.MKS_COURSE.memory = {
    /* ===== 一、40 张高频必背互动翻翻卡 ===== */
    flashcards: [
      /* --- 分类 1：绪论与自然观（6 张） --- */
      {
        id: 'fc-01',
        category: '绪论与自然观',
        q: '自然辩证法的学科性质、核心定位与三大基本特点是什么？',
        a: `<p><strong>1. 学科性质：</strong>是一门<span class="cloze">自然科学、社会科学与思维科学</span>相交叉的哲学性质的马克思主义理论学科。</p>
            <p><strong>2. 核心定位：</strong>处于马克思主义哲学普遍原理与具体科学技术学科之间的<span class="cloze">中间层次（纽带和桥梁）</span>，与历史唯物论相并列。</p>
            <p><strong>3. 三大特点：</strong>具有<span class="cloze">综合性、交叉性和哲理性</span>；与西方科技哲学的原则性区别在于坚持马克思主义指导并紧密结合中国社会发展实践。</p>`
      },
      {
        id: 'fc-02',
        category: '绪论与自然观',
        q: '自然辩证法涵盖哪五大研究板块？它们之间的逻辑关系如何？',
        a: `<p><strong>五大板块：</strong>①<span class="cloze">马克思主义自然观</span>（理论基础）；②<span class="cloze">马克思主义科学技术观</span>（揭示科技本质、结构与发展动力）；③<span class="cloze">马克思主义科学技术方法论</span>（辩证思维、创新思维与科学实践方法）；④<span class="cloze">马克思主义科学技术社会论</span>（社会功能、建制规范与社会治理）；⑤<span class="cloze">中国马克思主义科学技术观</span>（自然辩证法中国化最新形态）。</p>
            <p><strong>逻辑关系：</strong>前四大板块构成重要理论基石，第五板块是其在中国革命、建设和改革实践中的概括总结与当代跃升。</p>`
      },
      {
        id: 'fc-03',
        category: '绪论与自然观',
        q: '辩证唯物主义自然观的主要观点与四大基本特征是什么？',
        a: `<p><strong>主要观点：</strong>①自然界是<span class="cloze">先在的和历史的</span>自然界；②自然界是<span class="cloze">相互联系和变化发展</span>的自然界；③<span class="cloze">实践</span>是人类认识和改造自然界的活动，人是自然界的一部分；④用<span class="cloze">辩证思维方式</span>认识自然界。</p>
            <p><strong>四大特征：</strong><span class="cloze">实践性、历史性、辩证性、批判性</span>。它实现了唯物论与辩证法、自然史与人类史、人的受动性与能动性、天然自然与人工自然的统一。</p>`
      },
      {
        id: 'fc-04',
        category: '绪论与自然观',
        q: '系统自然观的核心观点、演化机制与四大特征是什么？',
        a: `<p><strong>核心观点：</strong>自然界是以<span class="cloze">系统</span>方式存在的，是简单性与复杂性、构成性与生成性、确定性与随机性的统一；系统具有<span class="cloze">开放性、动态性、整体性和层次性</span>。</p>
            <p><strong>演化机制：</strong>演化不可逆，<span class="cloze">分叉和突现</span>是基本方式，<span class="cloze">开放性、远离平衡态、非线性作用和涨落</span>构成演化机制，经历“混沌—有序—新的混沌—新的有序”循环发展。</p>
            <p><strong>四大特征：</strong><span class="cloze">系统性、复杂性、演化性、广义性</span>。</p>`
      },
      {
        id: 'fc-05',
        category: '绪论与自然观',
        q: '人工自然观的核心观点、演化机制与三大特征是什么？',
        a: `<p><strong>核心观点：</strong>人工自然界是人类运用科学技术创造的系统自然界，具有<span class="cloze">目的性、实践性、价值性</span>；与人化自然界皆来源于天然自然界，三者通过<span class="cloze">物质、能量和信息</span>交换不断演化；应创建<span class="cloze">生态型人工自然界</span>。</p>
            <p><strong>演化机制：</strong>通过“<span class="cloze">自复制、自催化、自反馈</span>”等机制，从简单到复杂、从低级到高级螺旋式演化。</p>
            <p><strong>三大特征：</strong><span class="cloze">主体性、能动性、价值性</span>（强调通过反思实现主客体和谐统一）。</p>`
      },
      {
        id: 'fc-06',
        category: '绪论与自然观',
        q: '生态自然观的主要观点、特征及其对生态文明建设的理论支撑是什么？',
        a: `<p><strong>主要观点：</strong>①生态自然界是<span class="cloze">系统的自然界</span>（多样性与整体性、平衡与非平衡、天然自然与人工自然的统一）；②生态自然界是<span class="cloze">和谐的自然界</span>（推动从非生态型向生态型人工自然转向）；③生态自然界是<span class="cloze">演化的自然界</span>（发展低碳经济，建设生态文明）。</p>
            <p><strong>三大特征：</strong><span class="cloze">全球性、批判性、和谐性</span>。</p>
            <p><strong>理论支撑：</strong>阐明人与自然是<span class="cloze">生命共同体</span>，为“绿水青山就是金山银山”及美丽中国建设奠定理论基石。</p>`
      },

      /* --- 分类 2：科技观与流派（6 张） --- */
      {
        id: 'fc-07',
        category: '科技观与流派',
        q: '马克思、恩格斯如何界定科学与技术的本质？',
        a: `<p><strong>1. 科学的本质：</strong>是建立在实践基础之上对客观世界规律的<span class="cloze">理论化、系统化知识体系</span>，是探索发现规律的认识活动、现代社会的<span class="cloze">社会建制</span>与人类文化现象；本质上体现了人对自然的<span class="cloze">理论和实践关系</span>，属于<span class="cloze">一般生产力</span>。</p>
            <p><strong>2. 技术的本质：</strong>劳动资料延长了人的“<span class="cloze">自然的肢体</span>”，工艺学本质上揭示出人对自然的<span class="cloze">能动关系</span>；技术包括<span class="cloze">技术活动</span>与<span class="cloze">技术成果</span>，本质上体现了人对自然的<span class="cloze">实践关系</span>，属于<span class="cloze">直接生产力</span>。</p>`
      },
      {
        id: 'fc-08',
        category: '科技观与流派',
        q: '技术的五大基本特征（五对辩证统一）具体包含哪些内容？',
        a: `<p>马克思主义认为技术是以下五对矛盾的辩证统一：</p>
            <p>①固有属性上的<span class="cloze">自然性和社会性</span>；</p>
            <p>②存在形态上的<span class="cloze">物质性和精神性</span>；</p>
            <p>③价值负载上的<span class="cloze">中立性与价值性</span>；</p>
            <p>④外在体现上的<span class="cloze">主体性和客体性</span>；</p>
            <p>⑤演化变迁上的<span class="cloze">跃迁性和累积性</span>。</p>`
      },
      {
        id: 'fc-09',
        category: '科技观与流派',
        q: '现代科学的体系结构与现代技术的体系结构分别如何构成？',
        a: `<p><strong>1. 现代科学体系结构：</strong></p>
            <p>• 学科结构：<span class="cloze">基础科学 + 技术科学 + 工程科学</span>；</p>
            <p>• 知识结构：<span class="cloze">科学事实 + 科学概念 + 科学定律 + 科学假说 + 科学理论</span>。</p>
            <p><strong>2. 现代技术体系结构：</strong></p>
            <p>• 门类结构：<span class="cloze">实验技术 + 基本技术 + 产业技术</span>；</p>
            <p>• 形态结构：<span class="cloze">经验形态的技术 + 实体形态的技术 + 知识形态的技术</span>。</p>`
      },
      {
        id: 'fc-10',
        category: '科技观与流派',
        q: '马克思主义如何概括科学发展的横向、纵向与总体趋势及内外动力？',
        a: `<p><strong>三大发展模式统一：</strong>①横向上表现为<span class="cloze">分化与综合</span>的统一（由搜集分析转向整理综合，由简单运动转向复杂运动）；②纵向上表现为<span class="cloze">渐进性与飞跃性</span>的统一；③总体趋势上表现为<span class="cloze">继承与创新</span>的统一。</p>
            <p><strong>内外动力协同：</strong>外部动力是<span class="cloze">社会生产需要</span>及社会提供的实验物质手段；内部动力是<span class="cloze">科学实验水平提高</span>引发的理论争论以及理论与实验发展的不平衡。</p>`
      },
      {
        id: 'fc-11',
        category: '科技观与流派',
        q: '技术发展的三大动力是什么？如何评价国外“技术自主论”与“社会建构论”？',
        a: `<p><strong>三大动力：</strong>①<span class="cloze">社会需求与技术发展水平</span>之间的矛盾是<strong>基本动力</strong>；②<span class="cloze">技术目的和技术手段</span>之间的矛盾是<strong>直接动力</strong>；③<span class="cloze">科学技术的交叉融合</span>是<strong>重要推动力</strong>。</p>
            <p><strong>流派评价：</strong><span class="cloze">技术自主论</span>（埃吕尔、温纳）将技术视为独立自我扩展的力量；<span class="cloze">社会建构论</span>（比克、平齐）主张社会因素起决定性作用。二者均只看到单一方面动力，忽视内外协同，均具有<span class="cloze">片面性</span>。</p>`
      },
      {
        id: 'fc-12',
        category: '科技观与流派',
        q: '科技异化的实质、社会根源以及防止异化的四项根本措施是什么？',
        a: `<p><strong>实质：</strong>科学技术转化为外在的、敌对的独立力量反制人类，成为<span class="cloze">新的控制形式</span>。</p>
            <p><strong>社会根源：</strong>马克思指出不是技术本身，而是<span class="cloze">资本主义生产关系（制度）</span>导致技术异化。</p>
            <p><strong>四项根本措施：</strong>①<span class="cloze">以科学的态度面对</span>是前提；②<span class="cloze">大力发展科学技术</span>是保障；③<span class="cloze">科技理性与人文精神的融合</span>是价值支点；④<span class="cloze">科学发展</span>是必由之路。</p>`
      },

      /* --- 分类 3：方法论与科学精神（6 张） --- */
      {
        id: 'fc-13',
        category: '方法论与科学精神',
        q: '辩证思维中“分析与综合”“归纳与演绎”的辩证关系及各自局限是什么？',
        a: `<p><strong>1. 分析与综合：</strong>分析是分解对象分别研究，综合是按内在联系有机统一为整体；二者相互渗透转化，分析是综合的基础，综合是分析的目的（<span class="cloze">分析是研究，综合是创造</span>）。</p>
            <p><strong>2. 归纳与演绎：</strong>归纳从<span class="cloze">个别到一般</span>（结论具<span class="cloze">或然性</span>，单纯运用会遇“归纳问题”）；演绎从<span class="cloze">一般到个别</span>（结论具<span class="cloze">必然性</span>，但单纯运用无法产生新发现）。二者互为前提：归纳是演绎的基础，演绎为归纳指明方向。</p>`
      },
      {
        id: 'fc-14',
        category: '方法论与科学精神',
        q: '如何理解“从抽象到具体”的两次飞跃以及“历史与逻辑相统一”的原则？',
        a: `<p><strong>1. 从抽象到具体的两次飞跃：</strong>第一次飞跃是从<span class="cloze">感性具体</span>上升到<span class="cloze">思维抽象</span>（舍弃非本质属性、抽取共同本质）；第二次飞跃是从思维抽象上升到<span class="cloze">理性具体</span>（将抽象理论返回科学实践，赋予丰富具体规定）。</p>
            <p><strong>2. 历史与逻辑的统一：</strong><span class="cloze">逻辑分析以历史考察为基础</span>，<span class="cloze">历史考察以逻辑分析为依据</span>；科技历史实践决定逻辑思维的任务和方向，逻辑思维是对历史进程本质规律的提炼。</p>`
      },
      {
        id: 'fc-15',
        category: '方法论与科学精神',
        q: '创造性思维方法具有哪五大特征？常见的基本类型有哪些？',
        a: `<p><strong>五大特征：</strong>①<span class="cloze">新颖性</span>（首创性与开拓性）；②<span class="cloze">极大的灵活性</span>（无固定程式约束，多方位跃迁）；③<span class="cloze">艺术性和非拟化</span>（伴随非逻辑思维，难以完全模仿）；④<span class="cloze">探索性</span>（面向未知对象与新领域）；⑤<span class="cloze">风险性</span>（受客观条件与认识水平制约，可能失败）。</p>
            <p><strong>四种类型：</strong><span class="cloze">联想思维、直觉与灵感、逆向思维方法、发散性思维方法</span>。</p>`
      },
      {
        id: 'fc-16',
        category: '方法论与科学精神',
        q: '科学观察与科学实验的区别、机遇的作用以及科学实验室的四项实践功能是什么？',
        a: `<p><strong>1. 观察与实验：</strong>观察是在<span class="cloze">自然状态下</span>有目的感知对象；实验是用仪器设备在<span class="cloze">人为控制或变革条件</span>下介入自然、获取科学事实。</p>
            <p><strong>2. 机遇的作用：</strong>在观察实验中通过意外事件敏锐捕捉新发现的能力，属于科学创造力（机遇只偏爱有准备的头脑）。</p>
            <p><strong>3. 实验室实践四功能：</strong>①<span class="cloze">建构</span>特定的微观人工世界；②<span class="cloze">隔离和突出</span>研究对象；③以特定方式<span class="cloze">操纵与介入</span>研究对象；④<span class="cloze">追踪</span>微观世界。</p>`
      },
      {
        id: 'fc-17',
        category: '方法论与科学精神',
        q: '如何理解“观察渗透理论”及马克思主义关于观察、实验与理论的关系？',
        a: `<p><strong>1. 观察渗透理论：</strong>批判逻辑经验主义“中性观察论”，指出理论决定观察的<span class="cloze">目的、对象与范围</span>，并决定“观察到什么”；正确理论保障客观性，错误理论会导致误判。</p>
            <p><strong>2. 马克思主义双向互动观：</strong>①观察特别是<span class="cloze">实验与理论双向相互作用</span>；②<span class="cloze">实验实践性更强</span>，处于更为基础的地位，新发现不断推动、修正和指引理论发展；③理论一经建立又<span class="cloze">规范和指导实验设计</span>，赋予实验理性色彩。</p>`
      },
      {
        id: 'fc-18',
        category: '方法论与科学精神',
        q: '科学问题的构成要素、科学精神的三个层次及二者关系是什么？',
        a: `<p><strong>1. 科学问题要素：</strong><span class="cloze">事实基础、理论背景、问题指向、求解目标、求解范围</span>（科学认识始于问题）。</p>
            <p><strong>2. 科学精神三层次：</strong>①<span class="cloze">认识论层次</span>（逻辑一致性与实践可检验性）；②<span class="cloze">社会关系层次</span>（默顿四规范）；③<span class="cloze">价值观层次</span>（追求<span class="cloze">真善美统一</span>，伦理精神为核心）。其中<span class="cloze">创新精神</span>是常规要求，<span class="cloze">奉献精神</span>是高标准要求。</p>
            <p><strong>3. 二者关系：</strong>科学问题是激发和锤炼科学精神的实践载体，科学精神是发现、界定并攻克科学问题的价值灵魂与方法保障。</p>`
      },

      /* --- 分类 4：科技社会论与伦理（6 张） --- */
      {
        id: 'fc-19',
        category: '科技社会论与伦理',
        q: '马克思主义如何概括科学技术的四大社会功能？',
        a: `<p>①科学技术是<span class="cloze">历史发展的火车头</span>，是最高意义上的革命力量；</p>
            <p>②推动<span class="cloze">生产力内部各要素变革</span>，促进产业结构调整、经济形式变化与增长方式转变，实现<span class="cloze">经济转型</span>；</p>
            <p>③变革<span class="cloze">生产关系</span>，增进人类自由而全面的发展，推动社会迈向新阶段；</p>
            <p>④在特定社会制度下也可能产生<span class="cloze">劳动异化</span>、工具理性张扬及意识形态科技化等负面效应（双刃剑特征）。</p>`
      },
      {
        id: 'fc-20',
        category: '科技社会论与伦理',
        q: '科学技术对社会产生的三大积极影响（经济转型、社会变迁、人类解放）如何展开？',
        a: `<p><strong>1. 经济转型：</strong>科技是第一生产力，引发技术创新模式改变；推动生产力要素变革；促进<span class="cloze">产业结构升级、经济形式改变与经济增长方式转变</span>。</p>
            <p><strong>2. 社会变迁：</strong>引起生产方式变革进而<span class="cloze">变革和调整生产关系</span>；推动人类社会由农业、工业迈向信息与智能文明新阶段。</p>
            <p><strong>3. 人类解放：</strong>将人类从繁重体力与机械脑力劳动中解放出来，拓展自由时间，深刻改善人类物质与精神生活方式。</p>`
      },
      {
        id: 'fc-21',
        category: '科技社会论与伦理',
        q: '如何从马克思主义基本原理理解邓小平“科学技术是第一生产力”的论断？',
        a: `<p><strong>1. 理论渊源：</strong>继承和发展了马克思“<span class="cloze">生产力中也包括科学</span>”“一般社会知识变成直接生产力”的原理。</p>
            <p><strong>2. 渗透机制：</strong>科技被<span class="cloze">劳动者</span>掌握即成为劳动生产力；物化为<span class="cloze">劳动工具和劳动对象</span>即成为物质生产力；融入<span class="cloze">生产管理</span>则优化系统整体效能。</p>
            <p><strong>3. 倍增公式：</strong><span class="cloze">生产力 = 科学技术 ×（劳动力 + 劳动工具 + 劳动对象 + 生产管理）</span>，体现科技在现代生产力系统中的乘数倍增与核心引领作用。</p>`
      },
      {
        id: 'fc-22',
        category: '科技社会论与伦理',
        q: '科学共同体的默顿四规范及研究伦理的“公众利益优先原则”是什么？',
        a: `<p><strong>1. 默顿四规范：</strong><span class="cloze">普遍主义</span>（真理无国界、不论出身）、<span class="cloze">公有主义</span>（科学知识归人类共有）、<span class="cloze">无私利性</span>（不以私利扭曲真理）、<span class="cloze">有条理的怀疑主义</span>（理性批判与经验证据检验）。</p>
            <p><strong>2. 研究伦理（公众利益优先原则）：</strong>①人体试验须尊重<span class="cloze">人类尊严与伦理</span>；②动物实验须遵循<span class="cloze">动物实验伦理</span>；③科学研究应当<span class="cloze">增进人类福祉</span>。</p>`
      },
      {
        id: 'fc-23',
        category: '科技社会论与伦理',
        q: '技术共同体的四大伦理规范及新兴科技伦理冲击的应对思路是什么？',
        a: `<p><strong>1. 技术共同体四规范：</strong>①一切为了<span class="cloze">公众平安、健康和福祉</span>；②<span class="cloze">尊重环境</span>，友善对待环境和其他生命；③<span class="cloze">诚实公平</span>；④维护和增强职业的<span class="cloze">荣誉、正直和尊严</span>。</p>
            <p><strong>2. 新兴科技伦理应对：</strong>面对基因编辑、克隆、AI、网络与核技术等伦理冲击，须坚持<span class="cloze">伦理先行与法治保障</span>，结合科技现状与社会需求制定切实可行的分级分类伦理规范，引导科技向善。</p>`
      },
      {
        id: 'fc-24',
        category: '科技社会论与伦理',
        q: '马克思主义科学技术社会论提出哪四大科技社会治理路径？',
        a: `<p>①<strong>大力发展有关<span class="cloze">国计民生</span>的科学技术</strong>，确保科技成果惠及最广大人民群众；</p>
            <p>②<strong>以<span class="cloze">人文文化</span>引导科学技术文化</strong>，克服唯科学主义与工具理性膨胀；</p>
            <p>③<strong>建构有利于<span class="cloze">环境保护</span>的科学技术</strong>，推进绿色低碳技术替代；</p>
            <p>④<strong>建立科学技术的<span class="cloze">风险评价与决策</span>机制</strong>，推进科技决策科学化、民主化与法治化。</p>`
      },

      /* --- 分类 5：中国马克思主义科技观（6 张） --- */
      {
        id: 'fc-25',
        category: '中国马克思主义科技观',
        q: '习近平科学技术创新观包含哪些核心要点？',
        a: `<p>①<strong>战略目标：</strong>建成创新型国家，建设<span class="cloze">世界科技强国</span>；</p>
            <p>②<strong>核心地位：</strong><span class="cloze">创新是引领发展的第一动力</span>，是提高社会生产力和综合国力的战略支撑；</p>
            <p>③<strong>战略部署：</strong>实施<span class="cloze">创新驱动发展战略</span>，推进以科技创新为核心的全面创新；</p>
            <p>④<strong>根本原则：</strong>走<span class="cloze">中国特色自主创新道路</span>，同时深度参与全球科技治理；</p>
            <p>⑤<strong>路径与保障：</strong>加快<span class="cloze">科技体制改革</span>，加强科技文化与创新文化建设。</p>`
      },
      {
        id: 'fc-26',
        category: '中国马克思主义科技观',
        q: '新时代我国科技创新的“四个面向”是什么？其核心价值导向如何理解？',
        a: `<p><strong>四个面向：</strong>①<span class="cloze">面向世界科技前沿</span>（抢占基础研究与原始创新制高点）；②<span class="cloze">面向经济主战场</span>（推动科技成果转化与产业升级）；③<span class="cloze">面向国家重大需求</span>（攻克“卡脖子”核心技术、筑牢安全底线）；④<span class="cloze">面向人民生命健康</span>（坚持人民至上、生命至上）。</p>
            <p><strong>价值导向：</strong>将真理追求与国家利益、人民福祉高度统一，践行“<span class="cloze">把论文写在祖国的大地上</span>”。</p>`
      },
      {
        id: 'fc-27',
        category: '中国马克思主义科技观',
        q: '习近平科学技术人才观的核心要点有哪些？',
        a: `<p>①<strong>战略定位：</strong>坚持“<span class="cloze">人才是第一资源</span>”，把人才资源开发放在科技创新<span class="cloze">最优先的位置</span>；</p>
            <p>②<strong>结构要求：</strong>从多维度、多层次理解科技人才，建设规模宏大、结构合理、素质优良的<span class="cloze">战略人才力量</span>；</p>
            <p>③<strong>核心举措：</strong>牢牢把握集聚人才大举措，统筹<span class="cloze">培养、吸引、用好</span>各方面人才；</p>
            <p>④<strong>生态保障：</strong>营造优良人才环境，破除“唯论文、唯职称”弊端，放手使用青年人才并加强服务保障。</p>`
      },
      {
        id: 'fc-28',
        category: '中国马克思主义科技观',
        q: '习近平科学技术发展观的五大核心要点是什么？',
        a: `<p>①<strong>政治保证：</strong>坚持<span class="cloze">党对科技事业的全面领导</span>；</p>
            <p>②<strong>时代研判：</strong>准确把握新一轮科技革命和产业变革的<span class="cloze">交叉融合</span>态势与社会影响；</p>
            <p>③<strong>民生导向：</strong>坚持以人民为中心，大力发展与<span class="cloze">民生相关</span>的科学技术；</p>
            <p>④<strong>绿色导向：</strong>推动<span class="cloze">绿色科技创新</span>，促进经济社会发展全面绿色转型；</p>
            <p>⑤<strong>安全导向：</strong>发展国防科技，树立“<span class="cloze">科技是核心战斗力</span>”的思想。</p>`
      },
      {
        id: 'fc-29',
        category: '中国马克思主义科技观',
        q: '如何用马克思主义科技观阐释“新质生产力”的科学内涵与核心特征？',
        a: `<p><strong>科学内涵：</strong>创新起主导作用，摆脱传统经济增长方式和生产力发展路径，具有<span class="cloze">高科技、高效能、高质量</span>特征，符合新发展理念的先进生产力质态。</p>
            <p><strong>生成逻辑：</strong>由<span class="cloze">技术革命性突破、生产要素创新性配置、产业深度转型升级</span>而催生，以劳动者、劳动资料、劳动对象及其优化组合的跃升为基本内涵，以<span class="cloze">全要素生产率大幅提升</span>为核心标志。</p>
            <p><strong>理论意义：</strong>发展新质生产力本质上是<span class="cloze">科技创新驱动产业赋能与结构升级</span>，构成马克思主义生产力理论的中国化时代化新飞跃。</p>`
      },
      {
        id: 'fc-30',
        category: '中国马克思主义科技观',
        q: '新时代科学家精神的六大内涵与西迁精神的核心精髓分别是什么？',
        a: `<p><strong>1. 新时代科学家精神（六大内涵）：</strong>胸怀祖国、服务人民的<span class="cloze">爱国精神</span>；勇攀高峰、敢为人先的<span class="cloze">创新精神</span>；追求真理、严谨治学的<span class="cloze">求实精神</span>；淡泊名利、潜心研究的<span class="cloze">奉献精神</span>；集智攻关、团结协作的<span class="cloze">协同精神</span>；甘为人梯、奖掖后学的<span class="cloze">育人精神</span>。</p>
            <p><strong>2. 西迁精神：</strong>核心是<span class="cloze">爱国主义</span>，精髓是<span class="cloze">听党指挥跟党走</span>，与党和国家、与民族和人民同呼吸、共命运，深刻彰显“胸怀大局、无私奉献、弘扬传统、艰苦创业”的崇高品格。</p>`
      },

      /* --- 考纲核心强化卡：科技发展的社会影响与科技伦理治理（6 张） --- */
      {
        id: 'fc-31',
        category: '科技社会论与伦理',
        q: '当代新一轮科技革命（AI与数字技术）产生社会影响的五大维度是什么？',
        a: `<p>①<strong>经济与生产力维度：</strong>数据与算力成为新生产要素，催生<span class="cloze">新质生产力</span>与产业深度转型；</p>
            <p>②<strong>生产关系与分配维度：</strong>重塑平台零工与“<span class="cloze">数字劳动</span>”形态，调整按知识、技术、数据贡献分配格局；</p>
            <p>③<strong>生活与交往维度：</strong>压缩时空界限，重构数字化生活方式与<span class="cloze">公共交往空间</span>；</p>
            <p>④<strong>文化与意识形态维度：</strong>拓展精神文化载体，但也伴随算法“<span class="cloze">信息茧房</span>”与深度伪造冲击；</p>
            <p>⑤<strong>社会公平与安全维度：</strong>引发<span class="cloze">数字鸿沟</span>、算力垄断、就业结构替代与网络安全风险。</p>`
      },
      {
        id: 'fc-32',
        category: '科技社会论与伦理',
        q: '马克思主义如何辩证批判“技术决定论”与“反技术主义（技术悲观论）”？',
        a: `<p><strong>1. 批判“技术决定论”：</strong>该思潮将科技视为脱离社会关系、单向主宰历史演进的唯一力量，忽视了<span class="cloze">生产关系、社会制度与人的主体能动性</span>对科技方向和红利归属的决定性制约。</p>
            <p><strong>2. 批判“反技术主义”：</strong>该思潮将资本逐利与治理失范引发的异化、生态危机直接归咎于技术本身，陷入<span class="cloze">抽象否定科技进步</span>的浪漫保守误区。</p>
            <p><strong>3. 马克思主义立场：</strong>坚持唯物史观，在<span class="cloze">生产力与生产关系矛盾运动</span>中统筹科技创新与制度调适，扬长避短。</p>`
      },
      {
        id: 'fc-33',
        category: '科技社会论与伦理',
        q: '科学技术推动经济转型的“三大结构调整”具体包含哪些内容？',
        a: `<p>科学技术作为第一生产力，通过变革生产力诸要素直接驱动经济转型的“三大结构调整”：</p>
            <p>①<strong><span class="cloze">产业结构调整</span>：</strong>推动传统产业高端化、智能化、绿色化升级，催生人工智能、新能源等战略性新兴产业与未来产业；</p>
            <p>②<strong><span class="cloze">经济形式（形态）调整</span>：</strong>推动经济由农业经济、传统工业经济向知识经济、<span class="cloze">数字经济与智能经济</span>跃迁；</p>
            <p>③<strong><span class="cloze">经济增长方式转变</span>：</strong>推动增长由高投入、高耗能的粗放外延型转向依靠<span class="cloze">全要素生产率提升</span>的低碳集约内涵型。</p>`
      },
      {
        id: 'fc-34',
        category: '科技社会论与伦理',
        q: '我国《关于加强科技伦理治理的意见》确立的五大科技伦理基本原则是什么？',
        a: `<p>①<strong><span class="cloze">增进人类福祉</span>：</strong>科技活动应符合人类根本利益，促进社会进步与可持续发展；</p>
            <p>②<strong><span class="cloze">尊重生命权利</span>：</strong>维护人的尊严与人格独立，保障受试者知情同意、生物安全与生态平衡；</p>
            <p>③<strong><span class="cloze">坚持公平公正</span>：</strong>尊重科研主体与公众平等权益，消除算法偏见、技术歧视与不公垄断；</p>
            <p>④<strong><span class="cloze">合理控制风险</span>：</strong>审慎评估技术不确定性，防范潜在不可逆危害，严守伦理底线；</p>
            <p>⑤<strong><span class="cloze">保持公开透明</span>：</strong>增强研发与审查过程的可解释性、可追溯性，自觉接受社会监督。</p>`
      },
      {
        id: 'fc-35',
        category: '科技社会论与伦理',
        q: '什么是科技伦理“敏捷治理”与全流程审查机制？',
        a: `<p><strong>1. 敏捷治理（Agile Governance）：</strong>针对新兴科技迭代快于传统立法（科林格里奇困境）提出的柔性治理范式，强调用<span class="cloze">动态响应、多元共治、前瞻预警与审慎包容</span>的规则迭代机制，平衡鼓励创新与底线防控。</p>
            <p><strong>2. 治理总体要求：</strong>坚持“<span class="cloze">伦理先行、依法依规、敏捷治理、立足国情、开放合作</span>”。</p>
            <p><strong>3. 全流程审查机制：</strong>将伦理审查贯穿<span class="cloze">科研立项、实施过程、成果转化与市场应用</span>全周期，对AI、基因编辑、脑机接口等实行<span class="cloze">高风险清单分级分类管理</span>与动态追踪评估。</p>`
      },
      {
        id: 'fc-36',
        category: '科技社会论与伦理',
        q: '我国《全球人工智能治理倡议》的核心理念与基本主张是什么？',
        a: `<p><strong>1. 核心价值理念：</strong>坚持“<span class="cloze">以人为本、智能向善</span>”，确保人工智能始终朝着有利于人类文明进步的方向发展，保障社会安全与尊重人类权益。</p>
            <p><strong>2. 治理基本主张：</strong>①坚持<span class="cloze">发展与安全并重</span>，建立风险等级测试评估与敏捷治理体系；②主张各国权利平等、机会平等、规则平等，坚决反对以意识形态划线与“<span class="cloze">小院高墙</span>”式技术霸权；③秉持<span class="cloze">人类命运共同体</span>理念，加强面向发展中国家的AI能力建设合作，弥合全球“<span class="cloze">智能鸿沟</span>”。</p>`
      },

      /* --- 考纲核心强化卡：中国化时代化的马克思主义科技观（4 张） --- */
      {
        id: 'fc-37',
        category: '中国马克思主义科技观',
        q: '马克思主义科技观“中国化时代化”历经哪五代历史演进脉络？',
        a: `<p>①<strong>毛泽东：</strong>发出“<span class="cloze">向科学进军</span>”号召，提出“技术革命”与自力更生方针，奠定独立工业与“两弹一星”基石；</p>
            <p>②<strong>邓小平：</strong>提出“<span class="cloze">科学技术是第一生产力</span>”“尊重知识、尊重人才”，实施“863”计划，确立科技战略先导地位；</p>
            <p>③<strong>江泽民：</strong>提出实施“<span class="cloze">科教兴国战略</span>”和建设国家创新体系，强调“创新是一个民族进步的灵魂”；</p>
            <p>④<strong>胡锦涛：</strong>确立“<span class="cloze">提高自主创新能力、建设创新型国家</span>”与走中国特色自主创新道路战略；</p>
            <p>⑤<strong>习近平：</strong>形成新时代科技观（三大支柱、“四个面向”、<span class="cloze">新质生产力</span>与高水平科技自立自强），实现最新历史飞跃。</p>`
      },
      {
        id: 'fc-38',
        category: '中国马克思主义科技观',
        q: '如何理解“教育—科技—人才”一体推进中的“三个第一”内在逻辑？',
        a: `<p><strong>1. “三个第一”核心定位：</strong><span class="cloze">科技是第一生产力</span>（引领产业与生产力跃迁）、<span class="cloze">人才是第一资源</span>（创新活动最核心主体）、<span class="cloze">创新是第一动力</span>（现代化建设根本动能）。</p>
            <p><strong>2. 内在耦合逻辑：</strong>教育是人才培养的源头基础，科技是现代化战略支撑，人才是联结教育与科技的关键枢纽。三者作为中国式现代化的<span class="cloze">基础性、战略性支撑</span>，唯有统筹一体改革，才能打通“<span class="cloze">人才培养—科技创新—产业发展</span>”良性循环。</p>`
      },
      {
        id: 'fc-39',
        category: '中国马克思主义科技观',
        q: '健全新型举国体制的核心优势、运行机制与主攻方向是什么？',
        a: `<p><strong>1. 核心优势：</strong>坚持<span class="cloze">党中央集中统一领导</span>，充分发挥社会主义制度“集中力量办大事”的政治与组织优势。</p>
            <p><strong>2. 运行机制：</strong>将“<span class="cloze">有效市场</span>”的资源配置激励与“<span class="cloze">有为政府</span>”的顶层规划协同有机结合，统筹国家实验室、科研院所、高水平研究型大学与科技领军企业等<span class="cloze">国家战略科技力量</span>。</p>
            <p><strong>3. 主攻方向：</strong>聚焦<span class="cloze">关键核心技术“卡脖子”领域</span>（高端芯片、工业软件、基础材料等）与战略性前沿赛道，加快实现高水平科技自立自强。</p>`
      },
      {
        id: 'fc-40',
        category: '中国马克思主义科技观',
        q: '习近平总书记提出的建成世界科技强国的“五大基本要素”是什么？',
        a: `<p>面向2035年建成世界科技强国的战略目标，我国必须具备以下“五大基本要素”：</p>
            <p>①强大的<span class="cloze">基础研究和原始创新能力</span>（持续产出重大原创性、颠覆性科技成果）；</p>
            <p>②强大的<span class="cloze">关键核心技术攻关能力</span>（有力支撑高质量发展和高水平安全）；</p>
            <p>③强大的<span class="cloze">国际影响力和引领力</span>（成为世界重要科学中心和创新高地）；</p>
            <p>④强大的<span class="cloze">高水平科技人才培养和集聚能力</span>（不断壮大国际顶尖科技人才队伍）；</p>
            <p>⑤强大的<span class="cloze">科技治理体系和治理能力</span>（形成世界一流的创新生态和科研环境）。</p>`
      }
    ],

    /* ===== 二、9 组深度对比辨析总表 ===== */
    comparisons: [
      {
        id: 'cmp-nat3',
        shortTitle: '唯物主义自然观三大阶段',
        title: '辨析表 1：唯物主义自然观三大演进阶段对比',
        note: '闭卷高频必考：常结合“人与自然的关系”或“自然辩证法历史发展”综合命题，务必记清每一阶段的核心观点、基本特征与历史局限。',
        html: `<table class="data-table">
          <thead>
            <tr>
              <th style="width:14%;">演进阶段</th>
              <th style="width:20%;">科学/技术与思想背景</th>
              <th style="width:24%;">核心自然观与人与自然观</th>
              <th style="width:20%;">基本特征</th>
              <th style="width:22%;">局限与历史地位</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>朴素唯物主义自然观</strong><br/>（古代）</td>
              <td>古希腊原子论/日心说、古代中国“天人合一”与阴阳五行；直观生产实践。</td>
              <td>自然本原是某种物质；自然界永恒流动变化；<span class="cloze">生物进化并分化出人</span>，人来源于自然。</td>
              <td>①<span class="cloze">整体性和直观性</span>；<br/>②<span class="cloze">思辨性和臆测性</span>；<br/>③<span class="cloze">自发性和不彻底性</span>。</td>
              <td>缺乏科学实证，不能彻底坚持唯物主义；但构成马克思主义自然观与生态文明观的重要思想渊源。</td>
            </tr>
            <tr>
              <td><strong>机械唯物主义自然观</strong><br/>（近代）</td>
              <td>牛顿经典力学、万有引力、微粒说；工厂手工业、钟表与望远镜技术革命。</td>
              <td>物质由不可分微粒构成；自然界与时空<span class="cloze">绝对不变</span>；受外力机械运动支配；<span class="cloze">人与自然都是机器且分立</span>。</td>
              <td>①<span class="cloze">机械性</span>；<br/>②<span class="cloze">不彻底性</span>（诉诸上帝第一推动）；<br/>③<span class="cloze">形而上学性</span>。</td>
              <td>局限于机械决定论、因果决定论和孤立静止思维；但为辩证唯物主义自然观创造了条件和前提。</td>
            </tr>
            <tr>
              <td><strong>辩证唯物主义自然观</strong><br/>（19世纪中后期）</td>
              <td>星云假说、细胞学说、能量守恒与转化、进化论、元素周期律、电磁场理论；蒸汽机与电力革命。</td>
              <td>自然界是<span class="cloze">先在的和历史的</span>、相互联系变化发展的；<span class="cloze">实践</span>是认识和改造自然的基础，人是自然的一部分，自然史与人类史统一。</td>
              <td>①<span class="cloze">实践性</span>；<br/>②<span class="cloze">历史性</span>；<br/>③<span class="cloze">辩证性</span>；<br/>④<span class="cloze">批判性</span>。</td>
              <td>标志<span class="cloze">马克思主义自然观形成</span>，实现自然观史上的革命性变革，是当代系统/人工/生态自然观的思想源头。</td>
            </tr>
          </tbody>
        </table>`
      },
      {
        id: 'cmp-nat-modern',
        shortTitle: '马克思主义自然观当代三形态',
        title: '辨析表 2：马克思主义自然观当代三大形态对比',
        note: '当代科学技术与生态危机催生了系统、人工、生态三种当代形态，三者层层递进、共同构成生态文明观的理论基础。',
        html: `<table class="data-table">
          <thead>
            <tr>
              <th style="width:15%;">当代形态</th>
              <th style="width:28%;">核心观点与存在方式</th>
              <th style="width:21%;">核心演化机制</th>
              <th style="width:16%;">基本特征</th>
              <th style="width:20%;">理论意义与当代应用</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>系统自然观</strong></td>
              <td>自然界以<span class="cloze">系统</span>方式存在，是简单性与复杂性、构成性与生成性、确定性与随机性的统一；具开放性、动态性、整体性、层次性。</td>
              <td>演化不可逆，以<span class="cloze">分叉和突现</span>为方式，依托开放性、远离平衡态、非线性作用与涨落，经历“混沌—有序”循环。</td>
              <td><span class="cloze">系统性、复杂性、演化性、广义性</span>。</td>
              <td>丰富发展马克思主义物质论、认识论、价值论与实践论；指导复杂系统工程与数字孪生建模。</td>
            </tr>
            <tr>
              <td><strong>人工自然观</strong></td>
              <td>人工自然界是人类运用科技创造的系统自然界，具<span class="cloze">目的性、实践性、价值性</span>；与人化自然皆源于天然自然，三者交换物质、能量和信息。</td>
              <td>通过“<span class="cloze">自复制、自催化、自反馈</span>”机制，从简单到复杂、从低级到高级螺旋式演化。</td>
              <td><span class="cloze">主体性、能动性、价值性</span>（走向主客体和谐）。</td>
              <td>指导克服盲目人工化，遵循自然与社会规律，创建<span class="cloze">生态型人工自然界</span>（如绿色电网、塞罕坝林海）。</td>
            </tr>
            <tr>
              <td><strong>生态自然观</strong></td>
              <td>生态自然界是系统的、和谐的、演化的自然界，是多样性与整体性、平衡与非平衡、天然自然与人工自然的统一。</td>
              <td>推动自然界从<span class="cloze">人工化转向生态化</span>、从非生态型转向生态型人工自然，实现可持续发展。</td>
              <td><span class="cloze">全球性、批判性、和谐性</span>。</td>
              <td>践行“<span class="cloze">人与自然是生命共同体</span>”“绿水青山就是金山银山”，为“双碳”与生态文明建设奠定理论基础。</td>
            </tr>
          </tbody>
        </table>`
      },
      {
        id: 'cmp-nat-art',
        shortTitle: '天然自然与人工自然辨析',
        title: '辨析表 3：天然自然与人工自然的五点区别与三点联系',
        note: '论述“人与自然的关系”或“人工自然生态化”时的必杀得分框架，需严格区分二者的客体层次、规律机制与演化节律。',
        html: `<table class="data-table">
          <thead>
            <tr>
              <th style="width:18%;">比较维度</th>
              <th style="width:38%;">天然自然（未经人类利用的自然）</th>
              <th style="width:44%;">人工自然（人类利用或改造创造的人工生态系统与人工自然物）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>① 客体层次</strong></td>
              <td>属于<span class="cloze">第一性客体</span>，先于人类实践而客观存在。</td>
              <td>属于<span class="cloze">第二性客体</span>，是在天然自然基础上经人类实践创造的产物。</td>
            </tr>
            <tr>
              <td><strong>② 作用规律</strong></td>
              <td>存在的是“<span class="cloze">自发性作用</span>”的自然规律。</td>
              <td>存在的是融合人类目的与科技原理的“<span class="cloze">应用性作用</span>”规律。</td>
            </tr>
            <tr>
              <td><strong>③ 基本属性</strong></td>
              <td>仅具有<span class="cloze">自然属性</span>。</td>
              <td>同时具有<span class="cloze">自然属性和社会属性</span>（承载人类目的、制度与价值诉求）。</td>
            </tr>
            <tr>
              <td><strong>④ 演化节奏</strong></td>
              <td>演化节奏是<span class="cloze">缓慢的</span>（以地质与生物纪年计）。</td>
              <td>演化节奏是<span class="cloze">快节奏的</span>（随科技革命与迭代加速演进）。</td>
            </tr>
            <tr>
              <td><strong>⑤ 功能定位</strong></td>
              <td>人类生存与实践活动赖以展开的原生物质母体。</td>
              <td>是<span class="cloze">科学技术的物化</span>，是人与自然相互作用的<span class="cloze">中介</span>。</td>
            </tr>
            <tr>
              <td><strong>三点内在联系</strong></td>
              <td colspan="2">①人化自然界、人工自然界皆<span class="cloze">来源于天然自然界</span>；②天然自然界是人化自然界和人工自然界演变的<span class="cloze">潜在领域</span>；③三者通过<span class="cloze">物质、能量和信息的交换</span>发生关联并不断共同演化。</td>
            </tr>
          </tbody>
        </table>`
      },
      {
        id: 'cmp-sci-tech',
        shortTitle: '科学与技术的区别与联系',
        title: '辨析表 4：科学与技术的本质、四大区别与两大联系',
        note: '切忌在答卷中笼统混用“科学”与“技术”；先清晰界定二者本质差异，再阐释当代“科学技术一体化”的融合趋势。',
        html: `<table class="data-table">
          <thead>
            <tr>
              <th style="width:18%;">辨析维度</th>
              <th style="width:41%;">科学（Science）</th>
              <th style="width:41%;">技术（Technology）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>本质关系</strong></td>
              <td>本质上体现了人对自然的<span class="cloze">理论和实践关系</span>，是系统化、理论化的知识体系与认识活动。</td>
              <td>本质上体现了人对自然的<span class="cloze">实践关系</span>（能动改造关系），是延长人类“自然肢体”的方法、手段与成果总和。</td>
            </tr>
            <tr>
              <td><strong>区别① 核心任务</strong></td>
              <td>回答“<span class="cloze">是什么、为什么</span>”，旨在发现客观事实、揭示自然规律（认识世界）。</td>
              <td>回答“<span class="cloze">做什么、怎么做</span>”，旨在设计方案、制造产品与提供工艺服务（改造世界）。</td>
            </tr>
            <tr>
              <td><strong>区别② 成果形态</strong></td>
              <td>以科学概念、定律、假说、理论等<span class="cloze">精神与知识形态</span>为主，具有通用性与共享性。</td>
              <td>涵盖经验技能、知识工艺与<span class="cloze">实体物质设备</span>，常具专利性、商品性与保密性。</td>
            </tr>
            <tr>
              <td><strong>区别③ 评价标准</strong></td>
              <td>以<span class="cloze">真理性（客观性与可检验性）</span>为核心标准。</td>
              <td>以<span class="cloze">有效性、经济性、安全性与社会价值</span>为综合标准。</td>
            </tr>
            <tr>
              <td><strong>区别④ 生产力属性</strong></td>
              <td>属于知识形态的<span class="cloze">一般生产力</span>，须经技术转化并与直接生产过程结合才变为现实生产力。</td>
              <td>直接嵌入劳动资料与生产工艺，属于<span class="cloze">直接生产力</span>。</td>
            </tr>
            <tr>
              <td><strong>两大辩证联系</strong></td>
              <td colspan="2">①<strong>相互依存、双向推动：</strong>科学为技术提供<span class="cloze">理论先导</span>（基础研究是技术问题的总机关），技术为科学提供<span class="cloze">实验仪器、物质手段与新问题</span>；<br/>②<strong>当代融合趋势：</strong>呈现“<span class="cloze">科学的技术化</span>”与“<span class="cloze">技术的科学化</span>”，彼此靠拢、逐步走向<span class="cloze">科学技术一体化</span>。</td>
            </tr>
          </tbody>
        </table>`
      },
      {
        id: 'cmp-phil4',
        shortTitle: '西方四大科学哲学流派',
        title: '辨析表 5：西方四大科学哲学流派对比与马克思主义评价',
        note: '高频辨析考点：掌握各流派代表人物、科学发展模式与马克思主义辩证批判（均须对照“量变与质变、连续性与革命性、客观真理性”三把尺子）。',
        html: `<table class="data-table">
          <thead>
            <tr>
              <th style="width:16%;">流派与代表</th>
              <th style="width:24%;">核心原则与科学发展模式</th>
              <th style="width:24%;">合理内核</th>
              <th style="width:36%;">马克思主义批判与局限评价</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>逻辑实证主义</strong><br/>（维也纳学派）</td>
              <td>坚持<span class="cloze">证实原则</span>；提出<span class="cloze">线性积累模式</span>，认为科学发展是通过归纳不断累积真理的过程。</td>
              <td>重视经验实证、逻辑严密性与科学知识的累积延续性。</td>
              <td>从根本上忽视了科学发展中的<span class="cloze">革命性环节</span>，无法解释颠覆传统理论的新理论如何诞生，且“中性观察论”已被“观察渗透理论”证伪。</td>
            </tr>
            <tr>
              <td><strong>证伪主义 / 批判理性主义</strong><br/>（波普尔）</td>
              <td>坚持<span class="cloze">证伪原则</span>；提出<span class="cloze">试错模式</span>（P1→TT→EE→P2），认为科学发展即不断否定旧理论、创造新理论。</td>
              <td>突出科学的可错性、批判态度与大胆猜想、严格反驳的革命精神。</td>
              <td>否认科学知识的<span class="cloze">继承与积累</span>以及包含<span class="cloze">量变渐进</span>的过程，用间断证伪代替科学发展全貌，具有片面性。</td>
            </tr>
            <tr>
              <td><strong>历史主义 / 范式论</strong><br/>（库恩）</td>
              <td>以“<span class="cloze">范式</span>”转换为枢纽的动态历史模式：前科学→常规科学→反常与危机→科学革命→新常规科学。</td>
              <td>把科学置于历史与科学共同体中考察，兼顾常规积累与革命飞跃的交替。</td>
              <td>只承认知识相对性，否认<span class="cloze">客观真理性</span>，陷入<span class="cloze">相对主义和主观主义</span>；主张新旧范式“不可通约”，否认科学发展的前后<span class="cloze">连续性和继承性</span>。</td>
            </tr>
            <tr>
              <td><strong>科学研究纲领方法论</strong><br/>（拉卡托斯）</td>
              <td>研究纲领由<span class="cloze">硬核、保护带</span>及<span class="cloze">正、反启发法</span>构成；以进步与退步纲领竞争取代单一证伪。</td>
              <td>在一定程度上体现了<span class="cloze">量变与质变、连续性与革命性</span>的辩证统一。</td>
              <td>评判标准<span class="cloze">过于宽泛</span>，未能给出判定纲领进步或退步的真正合理客观标准，在实践中缺乏可操作性。</td>
            </tr>
          </tbody>
        </table>`
      },
      {
        id: 'cmp-alienation',
        shortTitle: '科技异化观与应对措施',
        title: '辨析表 6：科技异化观对比（马克思 vs 法兰克福学派）及应对四措施',
        note: '论述“AI 伦理与科技异化”大题时的核心理论基座：必须精准区隔“批判资本主义应用”与“否定科学技术本身”。',
        html: `<table class="data-table">
          <thead>
            <tr>
              <th style="width:18%;">比较维度</th>
              <th style="width:41%;">马克思劳动与技术异化理论</th>
              <th style="width:41%;">法兰克福学派科学技术社会批判理论</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>异化现象揭示</strong></td>
              <td>揭示资本主义条件下机器本可缩短工时、减轻劳动，但其资本主义应用却延长工作日、提高劳动强度、使人受自然力奴役。</td>
              <td>指出发达工业社会既是“富裕社会”又是“病态社会”，造成丧失批判力的“<span class="cloze">单向度的人</span>”，人沦为商品与消费的奴隶。</td>
            </tr>
            <tr>
              <td><strong>对技术属性的看法</strong></td>
              <td>充分肯定技术解放生产力的巨大积极作用，反对把<span class="cloze">技术本身</span>当作罪恶之源。</td>
              <td>否认现代科技价值中立，认为<span class="cloze">工具理性</span>成为唯一标准，科学技术本身成为<span class="cloze">新的控制形式</span>与意识形态独裁手段。</td>
            </tr>
            <tr>
              <td><strong>根源诊断与立场</strong></td>
              <td>认为<span class="cloze">资本主义生产关系</span>是技术异化的社会历史根源；把技术批判与制度批判有机结合（既非技术决定论，亦非社会决定论）。</td>
              <td>把对科技异化现象的批判转向对<span class="cloze">科学技术本身的批判和否定</span>，偏离了马克思<span class="cloze">历史唯物主义</span>的轨道。</td>
            </tr>
            <tr>
              <td><strong>防止科技异化的四项根本措施</strong></td>
              <td colspan="2">①<span class="cloze">以科学的态度面对</span>是前提（承认异化是特定历史阶段的必然现象，正视而非逃避）；<br/>②<span class="cloze">大力发展科学技术</span>是保障（决不因负效应而抛弃或回避科技，以更高水平科技化解旧弊端）；<br/>③<span class="cloze">科技理性与人文精神的融合</span>是价值支点（以人的自由全面发展校正工具理性）；<br/>④<span class="cloze">科学发展</span>是必由之路（完善社会主义制度与社会治理，创造良好制度环境）。</td>
            </tr>
          </tbody>
        </table>`
      },
      {
        id: 'cmp-dialectic',
        shortTitle: '辩证思维与默顿四规范',
        title: '辨析表 7：四大辩证思维方法与默顿科学共同体四规范速查表',
        note: '左半表用于解答“科技方法论”类论述，右半表用于解答“科学精神与科技伦理”类论述，成对记忆效率倍增。',
        html: `<table class="data-table">
          <thead>
            <tr>
              <th style="width:18%;">四大辩证思维方法</th>
              <th style="width:32%;">核心内涵与辩证统一要点</th>
              <th style="width:18%;">默顿科学共同体四规范</th>
              <th style="width:32%;">核心内涵与科研失范警示</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>① 分析与综合</strong></td>
              <td>分析分解部分深入研究，综合按内在联系把握整体；互为前提与转化（<span class="cloze">分析是研究，综合是创造</span>）。</td>
              <td><strong>① <span class="cloze">普遍主义</span></strong><br/>(Universalism)</td>
              <td>科学真理的评判只取决于客观事实与逻辑标准，不因研究者国籍、身份、权威地位而异。</td>
            </tr>
            <tr>
              <td><strong>② 归纳与演绎</strong></td>
              <td>归纳由<span class="cloze">个别到一般</span>（或然性），演绎由<span class="cloze">一般到个别</span>（必然性）；归纳为演绎提供基础，演绎为归纳指明方向。</td>
              <td><strong>② <span class="cloze">公有主义</span></strong><br/>(Communalism)</td>
              <td>基础科学发现是社会合作的产物，应当公开共享而非私人垄断（反对数据造假与隐匿关键细节）。</td>
            </tr>
            <tr>
              <td><strong>③ 从抽象到具体</strong></td>
              <td>经历<span class="cloze">感性具体→思维抽象→理性具体</span>两次飞跃，使抽象理论回到实践并获得丰富具体规定。</td>
              <td><strong>③ <span class="cloze">无私利性</span></strong><br/>(Disinterestedness)</td>
              <td>科学研究以探索真理、服务人类福祉为根本动机，不得为名利、商业利益篡改数据或迎合资本。</td>
            </tr>
            <tr>
              <td><strong>④ 历史与逻辑的统一</strong></td>
              <td><span class="cloze">逻辑分析以历史考察为基础，历史考察以逻辑分析为依据</span>，揭示事物演化内在规律。</td>
              <td><strong>④ <span class="cloze">有条理的怀疑主义</span></strong><br/>(Organized Skepticism)</td>
              <td>在未获充分经验与逻辑证据前保持审慎怀疑，通过同行评议与可重复实验检验一切假说。</td>
            </tr>
          </tbody>
        </table>`
      },
      {
        id: 'cmp-cn-tech-evo',
        shortTitle: '中国化时代化五代演进表',
        title: '辨析表 8：马克思主义科技观中国化时代化五代跃升总表',
        note: '2026考纲重点②核心总表：纵向贯通五代领导集体在“两个结合”中对马克思主义科技观的继承、突破与实践成就，论述中国马克思主义科技观必背。',
        html: `<table class="data-table">
          <thead>
            <tr>
              <th style="width:14%;">时期与代表</th>
              <th style="width:20%;">时代背景</th>
              <th style="width:32%;">标志性理论论断与战略</th>
              <th style="width:34%;">代表性实践成就与历史地位</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>奠基起步</strong><br/>（毛泽东）</td>
              <td>新中国成立初期一穷二白、外部封锁，亟待建立独立工业与国防体系。</td>
              <td>发出“<span class="cloze">向科学进军</span>”号召；提出“技术革命”、打破常规采用先进技术与<span class="cloze">自力更生</span>方针。</td>
              <td>制定“十二年科技规划”，成功研制“<span class="cloze">两弹一星</span>”、人工合成牛胰岛素，奠定中国化科技观理论与工业基石。</td>
            </tr>
            <tr>
              <td><strong>拨乱跨越</strong><br/>（邓小平）</td>
              <td>改革开放开启，第三次科技革命蓬勃兴起，亟需解放和发展生产力。</td>
              <td>创造性提出“<span class="cloze">科学技术是第一生产力</span>”“尊重知识、尊重人才”，提出“科技工作必须面向经济建设”。</td>
              <td>实施“<span class="cloze">863计划</span>”“火炬计划”与科技体制改革，确立科技在现代化建设中的战略先导地位。</td>
            </tr>
            <tr>
              <td><strong>战略深化</strong><br/>（江泽民）</td>
              <td>冷战结束、经济全球化与知识经济浪潮兴起，国际综合国力竞争加剧。</td>
              <td>正式提出实施“<span class="cloze">科教兴国战略</span>”与建设<span class="cloze">国家创新体系</span>；指出“创新是一个民族进步的灵魂”。</td>
              <td>启动“973计划”、推进载人航天工程与知识创新工程，推动科技全面融入国民经济社会发展。</td>
            </tr>
            <tr>
              <td><strong>自主转型</strong><br/>（胡锦涛）</td>
              <td>加入WTO后产业面临低端锁定，粗放增长难以为继，亟需提升核心竞争力。</td>
              <td>提出“<span class="cloze">提高自主创新能力，建设创新型国家</span>”与走<span class="cloze">中国特色自主创新道路</span>，强调科学发展观。</td>
              <td>实施中长期科技规划16项重大专项，神舟飞天、蛟龙深潜、高铁起步，实现向自主创新战略转型。</td>
            </tr>
            <tr>
              <td><strong>时代飞跃</strong><br/>（习近平）</td>
              <td>百年未有之大变局叠加新一轮科技革命，关键核心技术战略博弈白热化。</td>
              <td>构建科技创新观、人才观、发展观三大支柱；提出“<span class="cloze">四个面向</span>”、发展“<span class="cloze">新质生产力</span>”、教育科技人才一体推进、健全<span class="cloze">新型举国体制</span>与高水平科技自立自强。</td>
              <td>C919商飞、复兴号领跑、嫦娥六号月背采样、中国空间站建成、新能源与AI产业跃升，实现马克思主义科技观中国化时代化最新飞跃。</td>
            </tr>
          </tbody>
        </table>`
      },
      {
        id: 'cmp-ethics-gov',
        shortTitle: '前沿科技伦理与治理原则表',
        title: '辨析表 9：当代五大前沿科技伦理风险与治理原则速查表',
        note: '2026考纲重点③核心总表：将前沿伦理冲突精准映射到我国《关于加强科技伦理治理的意见》五大原则与“敏捷治理”举措，直接服务论述题案例与对策段。',
        html: `<table class="data-table">
          <thead>
            <tr>
              <th style="width:15%;">前沿科技领域</th>
              <th style="width:27%;">核心伦理风险与冲突</th>
              <th style="width:24%;">首要对应五大原则</th>
              <th style="width:34%;">核心治理机制与典型实践举措</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>生成式 AI<br/>（大模型）</strong></td>
              <td><span class="cloze">深度伪造</span>与虚假信息扩散、训练数据版权与隐私侵犯、算法偏见、责任归属模糊及自主失控隐忧。</td>
              <td><span class="cloze">增进人类福祉</span>、<br/><span class="cloze">保持公开透明</span>、<br/>合理控制风险。</td>
              <td>施行《生成式人工智能服务管理暂行办法》，建立<span class="cloze">算法备案、内容标识、安全评估</span>机制；落实《全球人工智能治理倡议》“以人为本、智能向善”。</td>
            </tr>
            <tr>
              <td><strong>基因编辑与<br/>生命科学</strong></td>
              <td>生殖系基因改造威胁<span class="cloze">人类基因库安全</span>、违背受试者知情同意、诱发“设计婴儿”等生命商品化与阶层分化。</td>
              <td><span class="cloze">尊重生命权利</span>、<br/>合理控制风险、<br/>增进人类福祉。</td>
              <td>严格落实《科技伦理审查办法（试行）》，实行<span class="cloze">高风险清单专家复核</span>与伦理红线禁令（严禁非医学生殖系编辑），完善生物安全法治。</td>
            </tr>
            <tr>
              <td><strong>脑机接口<br/>（BCI）</strong></td>
              <td><span class="cloze">神经隐私泄露</span>与意念被操控风险、非医疗“认知增强”加剧社会不公、损害人类主体自主性与身份认同。</td>
              <td><span class="cloze">尊重生命权利</span>、<br/><span class="cloze">坚持公平公正</span>、<br/>合理控制风险。</td>
              <td>坚持医疗康复优先原则，出台《脑机接口研究伦理指引》，实施临床前<span class="cloze">全流程伦理审查</span>与神经数据加密脱敏保护。</td>
            </tr>
            <tr>
              <td><strong>大数据与<br/>平台算法</strong></td>
              <td>大数据“杀熟”、派单算法加剧骑手<span class="cloze">劳动异化</span>、个性化推荐制造“<span class="cloze">信息茧房</span>”、数据垄断扩大数字鸿沟。</td>
              <td><span class="cloze">坚持公平公正</span>、<br/><span class="cloze">保持公开透明</span>、<br/>增进人类福祉。</td>
              <td>落实《个人信息保护法》《算法推荐管理规定》，推动<span class="cloze">算法透明与可解释性</span>，赋予用户关闭推荐权，强化新就业形态劳动权益保障。</td>
            </tr>
            <tr>
              <td><strong>核能与生态<br/>前沿科技</strong></td>
              <td>核辐射泄漏与核废水排放威胁全球海洋生态、地球工程气候干预存在不可逆风险，破坏<span class="cloze">代际公平</span>。</td>
              <td><span class="cloze">合理控制风险</span>、<br/><span class="cloze">增进人类福祉</span>、<br/>坚持公平公正。</td>
              <td>强化核安全全生命周期监管与国际原子能机构多边监督，坚持<span class="cloze">敏捷治理与环境风险前置评估</span>，推动绿色低碳替代与生态共治。</td>
            </tr>
          </tbody>
        </table>`
      }
    ],

    /* ===== 三、20 条考场必背经典原话金句 ===== */
    quotes: [
      {
        text: '人靠自然界生活，自然界就它自身不是人的身体而言，是人的<span class="cloze">无机的身体</span>。',
        source: '马克思《1844年经济学哲学手稿》',
        use: '人与自然的关系、辩证唯物主义自然观'
      },
      {
        text: '我们不要过分陶醉于我们人类对自然界的胜利。对于每一次这样的胜利，<span class="cloze">自然界都对我们进行报复</span>。',
        source: '恩格斯《自然辩证法》',
        use: '生态自然观、生态危机反思、“双碳”与绿色发展'
      },
      {
        text: '自然界处于永恒的产生和消灭中，处于不断的流动中，处于<span class="cloze">无休止的运动和变化</span>中。',
        source: '恩格斯《自然辩证法》',
        use: '自然观演变、批判机械唯物主义静止观'
      },
      {
        text: '在马克思看来，科学是一种在历史上起推动作用的、<span class="cloze">革命的力量</span>（最高意义上的革命力量）。',
        source: '恩格斯《在马克思墓前的讲话》',
        use: '科技的社会功能、科技与社会变迁、弘扬科学精神'
      },
      {
        text: '<span class="cloze">生产力中也包括科学</span>；固定资本的发展表明，一般社会知识，已经在多么大的程度上变成了<span class="cloze">直接的生产力</span>。',
        source: '马克思《政治经济学批判大纲》',
        use: '科技是第一生产力、新质生产力理论渊源'
      },
      {
        text: '社会一旦有<span class="cloze">技术上的需要</span>，这种需要就会比十所大学更能把科学推向前进。',
        source: '恩格斯致瓦·博尔吉乌斯的信（1894年）',
        use: '科学技术发展动力、社会需求与科技创新的互动'
      },
      {
        text: '工艺学揭示出人对自然的<span class="cloze">能动关系</span>，人的生活的直接生产过程，以及人的社会生活条件和由此产生的精神观念的直接生产过程。',
        source: '马克思《资本论》第一卷',
        use: '技术的本质特征、技术引发生产方式与社会关系变革'
      },
      {
        text: '机器就其本身来说缩短劳动时间，而它的<span class="cloze">资本主义应用</span>延长工作日；机器本身减轻劳动，而它的资本主义应用提高劳动强度；机器本身是人对自然力的胜利，而它的资本主义应用使人受自然力奴役。',
        source: '马克思《资本论》第一卷',
        use: '科技异化的社会根源、AI与算法治理、科技双刃剑'
      },
      {
        text: '马克思说过，科学技术是生产力，事实证明这话讲得很对。依我看，<span class="cloze">科学技术是第一生产力</span>。',
        source: '邓小平关于科学技术的重要论断（1988年）',
        use: '第一生产力论述、科技与经济转型、中国马克思主义科技观'
      },
      {
        text: '<span class="cloze">绿水青山就是金山银山</span>；人与自然是<span class="cloze">生命共同体</span>，人类必须敬畏自然、尊重自然、顺应自然、保护自然。',
        source: '习近平生态文明思想重要论述',
        use: '生态自然观、生态型人工自然、“双碳”目标与美丽中国'
      },
      {
        text: '科学研究既要追求知识和真理，也要服务于经济社会发展和广大人民群众。广大科技工作者要<span class="cloze">把论文写在祖国的大地上</span>，把科技成果应用在实现现代化的伟大事业中。',
        source: '习近平在全国科技创新大会上的讲话（2016年）',
        use: '科学的本质与价值导向、青年科技工作者使命、科学精神'
      },
      {
        text: '坚持<span class="cloze">面向世界科技前沿、面向经济主战场、面向国家重大需求、面向人民生命健康</span>，不断向科学技术广度和深度进军。',
        source: '习近平在科学家座谈会上的讲话（2020年）',
        use: '习近平科技创新观、“四个面向”、科技治理与生命伦理'
      },
      {
        text: '<span class="cloze">基础研究</span>是整个科学体系的源头，是所有技术问题的总机关；<span class="cloze">关键核心技术</span>是要不来、买不来、讨不来的。',
        source: '习近平关于高水平科技自立自强的重要论述',
        use: '科学与技术关系、大科学实验、新质生产力与科技自立自强'
      },
      {
        text: '必须坚持<span class="cloze">科技是第一生产力、人才是第一资源、创新是第一动力</span>；科学成就离不开精神支撑，要大力弘扬新时代<span class="cloze">科学家精神</span>。',
        source: '习近平在中国共产党第二十次全国代表大会上的报告及科学家座谈会讲话',
        use: '习近平科技人才观与创新观、西迁精神、全卷高分收尾升华'
      },
      {
        text: '<span class="cloze">新质生产力</span>是创新起主导作用，摆脱传统经济增长方式、生产力发展路径，具有<span class="cloze">高科技、高效能、高质量</span>特征，符合新发展理念的先进生产力质态。',
        source: '习近平在中共中央政治局第十一次集体学习时的讲话（2024年）',
        use: '第一生产力与新质生产力、科技推动经济转型、中国化时代化科技观'
      },
      {
        text: '教育、科技、人才是全面建设社会主义现代化国家的<span class="cloze">基础性、战略性支撑</span>，必须统筹推进<span class="cloze">教育科技人才体制机制一体改革</span>。',
        source: '党的二十大报告及二十届三中全会决定',
        use: '教育科技人才一体推进、国家创新体系建设、科技强国战略'
      },
      {
        text: '健全社会主义市场经济条件下关键核心技术攻关<span class="cloze">新型举国体制</span>，坚决打赢关键核心技术攻坚战，把<span class="cloze">科技命脉和发展主动权</span>牢牢掌握在自己手中。',
        source: '习近平关于加快实现高水平科技自立自强的重要论述',
        use: '新型举国体制、高端芯片与工业软件攻坚、中国马克思主义科技观'
      },
      {
        text: '我们要建成的科技强国，应当具有居于世界前列的科技实力和创新能力，具备强大的<span class="cloze">基础研究和原始创新能力、关键核心技术攻关能力、国际影响力和引领力、高水平科技人才培养和集聚能力、科技治理体系和治理能力</span>。',
        source: '习近平在全国科技大会、国家科学技术奖励大会、两院院士大会上的讲话（2024年）',
        use: '世界科技强国五大基本要素、新时代科技观压轴升华'
      },
      {
        text: '科技是发展的利器，也可能成为<span class="cloze">风险的源头</span>；要坚持<span class="cloze">增进人类福祉、尊重生命权利、坚持公平公正、合理控制风险、保持公开透明</span>，把科技伦理要求贯穿科技活动全过程。',
        source: '习近平关于科技伦理治理重要论述及《关于加强科技伦理治理的意见》',
        use: '科技双刃剑、新兴科技伦理冲突、五大原则与全流程伦理审查'
      },
      {
        text: '发展人工智能应坚持<span class="cloze">以人为本、智能向善</span>，坚持发展和安全并重，反对以意识形态划线或构建排他性集团，推动人工智能朝着<span class="cloze">有利于人类文明进步</span>的方向发展。',
        source: '《全球人工智能治理倡议》（2023年）',
        use: 'AI伦理治理、反对技术霸权、弥合智能鸿沟与全球科技治理'
      }
    ]
  };
})();

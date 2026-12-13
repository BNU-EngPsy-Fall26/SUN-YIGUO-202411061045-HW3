// 经课程材料、出版社、DOI 元数据、PubMed、NASA、研究机构或官方报告核对的文献库。
// 这是本地检索库，不声称实时联网搜索；研究简介只写已核对内容，不补造样本、效应量或实验细节。
(function () {
  const R = [
    {
      id: 'textbook5e', weeks: ['W1','W2','W3','W4','W5','W6','W7','W8','W9','W10'], kind: '教材',
      authors: 'Christopher D. Wickens、William S. Helton、Justin G. Hollands、Simon Banbury', year: 2022,
      title: 'Engineering Psychology and Human Performance (5th ed.)',
      citation: 'Wickens, C. D., Helton, W. S., Hollands, J. G., & Banbury, S. (2022). Engineering Psychology and Human Performance (5th ed.). Routledge. DOI: 10.4324/9781003177616.',
      url: 'https://www.taylorfrancis.com/books/mono/10.4324/9781003177616/engineering-psychology-human-performance-christopher-wickens-justin-hollands-simon-banbury-william-helton', linkLabel: 'Routledge 出版社页面',
      purpose: '系统说明人的信息加工、能力与局限如何转化为工程设计原则。',
      method: '教材综合原始研究与理论。本库按第五版目录定位：第 1 章导论、第 2 章研究方法、第 3 章信号检测与绝对判断、第 4 章知觉与显示空间中的注意、第 5 章空间显示、第 6 章空间认知与导航、第 8 章记忆与训练，第 10 章行动选择，第 11 章多任务。',
      finding: '与本课程的对应为：W1 第 1 章，W2 第 2 章，W3—W4 第 3 章，W5—W6 第 4 章，W7 第 5 章，W8 第 6 章及第 8 章 8.6，W9 第 8 章 8.2，W10 工作负荷与多资源理论对应第 10—11 章的相关讨论。W8 的参照系与心理旋转见 6.2—6.5，地图设计见 6.9，视觉动量见 6.12；多任务、行动选择等还分别见第 11、10 章。中文第四版课件页码不能当作第五版页码。',
      boundary: '第五版作者不含 Parasuraman；他是旧版作者之一。电子书版权页标第五版 2022 年出版，编目页另有 2021 描述，本库统一按版权页引用为 2022。',
      basis: '出版社页面、第五版电子书封面、版权页与目录', keywords: ['教材','第五版','第几章','工程心理学与人类绩效','wickens','章节']
    },
    {
      id: 'fitts1954', weeks: ['W1'], kind: '原始实验', authors: 'Paul M. Fitts', year: 1954,
      title: 'The information capacity of the human motor system in controlling the amplitude of movement',
      citation: 'Fitts, P. M. (1954). The information capacity of the human motor system in controlling the amplitude of movement. Journal of Experimental Psychology, 47(6), 381–391. DOI: 10.1037/h0055392. PMID: 13174710.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/13174710/', linkLabel: 'PubMed 书目页',
      purpose: '研究控制运动幅度时，人的运动系统表现与任务信息难度之间的关系。',
      method: '通过改变指向运动的幅度与目标宽度，测量运动时间和准确性，考察任务难度与运动表现的关系。',
      finding: '研究奠定了菲茨定律的实验基础：在相应任务条件下，可用目标距离和宽度构成的难度指标描述指向运动时间。课件采用 MT = a + b × log₂(2D/W) 的常见表达。',
      boundary: '原始研究不是对任何界面、任何动作的普遍时间预测器；D、W 的定义和任务条件需要明确，也不能用它直接解释“根本没有发现目标”。',
      basis: 'PubMed 书目信息、DOI 元数据与课件公式页', keywords: ['菲茨定律','fitts law','fitts’ law','fitts\' law','目标宽度','运动幅度','指向运动','1954']
    },
    {
      id: 'fittsJones1947', weeks: ['W1'], kind: '官方技术报告', authors: 'Paul M. Fitts、Richard E. Jones', year: 1947,
      title: 'Analysis of factors contributing to 460 “pilot-error” experiences in operating aircraft controls',
      citation: 'Fitts, P. M., & Jones, R. E. (1947). Analysis of factors contributing to 460 “pilot-error” experiences in operating aircraft controls (Memorandum Report TSEAA-694-12). Aero Medical Laboratory, Air Materiel Command, Wright-Patterson Air Force Base.',
      url: 'https://apps.dtic.mil/sti/citations/ADB815893', linkLabel: '美国国防技术信息中心书目页',
      purpose: '系统分析飞机控制操作中的“飞行员错误”经历，检查设备设计与布置如何促成操作问题。',
      method: '分析 460 份飞机控制操作错误经历记录，并按涉及的控制器与问题类型整理。',
      finding: '报告把大量操作问题与控制器的混淆、设计和布置联系起来，为通过改进设备设计减少错误提供了早期系统证据。',
      boundary: '这是特定航空背景的历史技术报告，不等于所有事故都由设备设计造成，也不能用“设计因素”抹去培训、组织和环境证据。',
      basis: 'DTIC 书目编号、课程参考文献与多种出版物的一致书目记录', keywords: ['fitts','jones','460','飞行员错误','pilot-error','飞机控制器','1947','tseaa-694-12']
    },
    {
      id: 'shepard1971', weeks: ['W8'], kind: '原始实验', authors: 'Roger N. Shepard、Jacqueline Metzler', year: 1971,
      title: 'Mental rotation of three-dimensional objects',
      citation: 'Shepard, R. N., & Metzler, J. (1971). Mental rotation of three-dimensional objects. Science, 171(3972), 701–703. DOI: 10.1126/science.171.3972.701.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/5540314/', linkLabel: 'PubMed 摘要', purpose: '检验人判断不同朝向的三维物体时，是否表现出类似内部旋转的加工。',
      method: '让被试判断两幅透视图是否表示同一个三维物体，并比较图画平面内旋转与三维深度旋转。',
      finding: '匹配判断所需时间随两物体角度差线性增加；平面内旋转条件并不比深度旋转条件更快。', boundary: '研究的是三维物体匹配，不能直接证明所有地图界面都有同一条角度—代价曲线。',
      basis: 'PubMed 摘要与 DOI 元数据', keywords: ['心理旋转','三维旋转','角度','反应时','shepard','metzler','fort']
    },
    {
      id: 'aretz1991', weeks: ['W8'], kind: '原始实验', authors: 'Anthony J. Aretz', year: 1991,
      title: 'The design of electronic map displays',
      citation: 'Aretz, A. J. (1991). The design of electronic map displays. Human Factors, 33(1), 85–101. DOI: 10.1177/001872089103300107.',
      url: 'https://ntrs.nasa.gov/citations/19910046677', linkLabel: 'NASA NTRS 摘要', purpose: '从飞行员导航任务出发，比较电子地图朝向及视觉动量设计。',
      method: '先分析飞行员导航的认知要求，再实验比较视觉动量地图、航向上地图和北向上地图。',
      finding: '航向上与自我中心前方视野一致，但旋转显示不利于认知地图形成；北向上稳定、有利于认知地图，却可能在即时前方视野任务中需要心理旋转。视觉动量设计在该实验中保留了两者的部分优点并降低代价。',
      boundary: '不能把课件“超过 90°陡增、180°回落”的整条示意曲线归给这篇论文的原始数据。', basis: 'NASA NTRS 摘要与 DOI 元数据', keywords: ['地图','航向上','北向上','车头朝上','旋转地图','视觉动量','aretz','fort']
    },
    {
      id: 'gugerty2004', weeks: ['W8'], kind: '三项实验', authors: 'Leo Gugerty、John Brooks', year: 2004,
      title: 'Reference-frame misalignment and cardinal direction judgments: Group differences and strategies',
      citation: 'Gugerty, L., & Brooks, J. (2004). Reference-frame misalignment and cardinal direction judgments: Group differences and strategies. Journal of Experimental Psychology: Applied, 10(2), 75–88. DOI: 10.1037/1076-898X.10.2.75.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/15222802/', linkLabel: 'PubMed 摘要', purpose: '研究自我中心与外在中心参照系错位如何影响基本方向判断，以及经验和策略的作用。',
      method: '实验 1、2 比较 104 名经验较少导航者与 7 名经验丰富导航者；实验 3 用 55 名大学生分解常见方向判断策略的子任务。',
      finding: '参照系错位造成明显的速度和准确性下降；能力与经验可减小代价，但经验丰富者仍受影响。', boundary: '支持“错位有代价”，不单独证明课件那条完整非线性示意曲线。',
      basis: 'PubMed 摘要与 DOI 元数据', keywords: ['参照系','错位','基本方向','方向判断','地图方向','fort','gugerty','brooks','心理旋转']
    },
    {
      id: 'fortTool2010', weeks: ['W8'], kind: '计算模型与工具', authors: 'Christopher D. Wickens、John W. Keller、Ronald L. Small', year: 2010,
      title: 'Left. No, Right! Development of the Frame of Reference Transformation Tool (FORT)',
      citation: 'Wickens, C. D., Keller, J. W., & Small, R. L. (2010). Left. No, Right! Development of the Frame of Reference Transformation Tool (FORT). Proceedings of the Human Factors and Ergonomics Society Annual Meeting, 54(13), 1022–1026. DOI: 10.1177/154193121005401305.',
      url: 'https://doi.org/10.1177/154193121005401305', linkLabel: 'DOI 页面', purpose: '开发一个预测显示、空间理解与补偿控制之间参照系转换困难的计算工具。',
      method: '模型综合心理旋转、深度压缩、群体定型反应和言语中介策略等研究，并用一组认知数据和一组控制数据检验。',
      finding: '工具可估计最多六自由度转换在工作负荷、错误或时间上的代价，面向航空、机器人、导航和内镜等任务。', boundary: '这里的 FORT 是 2010 年的具体工具；一般术语 frame of reference transformation 只是“参照系转换”，两者不能混为一谈。',
      basis: 'Crossref 元数据与公开摘要', keywords: ['fort工具','frame of reference transformation tool','wickens','六自由度','计算模型','fort']
    },
    {
      id: 'woods1984', weeks: ['W8'], kind: '概念论文', authors: 'David D. Woods', year: 1984,
      title: 'Visual momentum: A concept to improve the cognitive coupling of person and computer',
      citation: 'Woods, D. D. (1984). Visual momentum: A concept to improve the cognitive coupling of person and computer. International Journal of Man-Machine Studies, 21(3), 229–244. DOI: 10.1016/S0020-7373(84)80043-7.',
      url: 'https://doi.org/10.1016/S0020-7373(84)80043-7', linkLabel: 'DOI 页面', purpose: '提出“视觉动量”概念，改善用户在连续显示和视图转换中的认知衔接。',
      method: '这是概念与设计原则论文，不是一项可随意补写样本量的单一实验。',
      finding: '核心是让使用者能够跨显示提取并整合信息，减少每次切换后重新定位的负担。', boundary: '视觉动量是设计原则，不等于任何动画都有效；Aretz（1991）提供了地图情境中的实验比较。',
      basis: 'Crossref、PsycNet 与出版社书目信息', keywords: ['视觉动量','锁孔','视图切换','连续性','woods','总览']
    },
    {
      id: 'levine1982', weeks: ['W8'], kind: '地图设计研究', authors: 'Marvin Levine', year: 1982,
      title: 'You-are-here maps: Psychological considerations',
      citation: 'Levine, M. (1982). You-are-here maps: Psychological considerations. Environment and Behavior, 14(2), 221–237. DOI: 10.1177/0013916584142006.',
      url: 'https://doi.org/10.1177/0013916584142006', linkLabel: 'DOI 页面', purpose: '讨论“你在这里”地图怎样与使用者和环境建立可理解的空间对应。',
      method: '论文围绕 YAH 地图的心理学设计原则展开；本库只采用已核对的地图对齐原则，不补写未核对的样本或效应量。',
      finding: '地图上方与观看者前方对齐，可减少错位地图带来的额外时间、错误或主观困难；当前位置和环境结构也需清楚对应。', boundary: 'YAH 不是“一律北向上”；关键是与站立位置和前方朝向对齐。',
      basis: 'DOI 元数据与空间导航手册对该文的概述', keywords: ['yah','你在这里','当前位置','商场地图','导览图','前方对齐','levine']
    },
    {
      id: 'thorndyke1982', weeks: ['W8'], kind: '原始研究', authors: 'Perry W. Thorndyke、Barbara Hayes-Roth', year: 1982,
      title: 'Differences in spatial knowledge acquired from maps and navigation',
      citation: 'Thorndyke, P. W., & Hayes-Roth, B. (1982). Differences in spatial knowledge acquired from maps and navigation. Cognitive Psychology, 14(4), 560–589. DOI: 10.1016/0010-0285(82)90019-6.',
      url: 'https://doi.org/10.1016/0010-0285(82)90019-6', linkLabel: 'DOI 页面', purpose: '比较从地图学习与实际导航中获得的空间知识有何不同。',
      method: '比较地图学习和环境导航两种学习来源，并测量路线与整体空间关系知识。',
      finding: '地图学习较快支持整体关系判断；实际导航可形成程序性路线知识，整体知识则更多依赖经验积累。', boundary: '不能由此推出“路线知识必然低级”或所有导航者都遵循完全相同的固定阶段。',
      basis: 'DOI 元数据与教材对研究的概述', keywords: ['空间知识','地标知识','路线知识','全景知识','测量知识','地图学习','thorndyke','导航学习']
    },
    {
      id: 'ishikawa2008', weeks: ['W8'], kind: '原始研究', authors: 'Toru Ishikawa、Hiromichi Fujiwara、Osamu Imai、Atsuyuki Okabe', year: 2008,
      title: 'Wayfinding with a GPS-based mobile navigation system: A comparison with maps and direct experience',
      citation: 'Ishikawa, T., Fujiwara, H., Imai, O., & Okabe, A. (2008). Wayfinding with a GPS-based mobile navigation system: A comparison with maps and direct experience. Journal of Environmental Psychology, 28(1), 74–82. DOI: 10.1016/j.jenvp.2007.09.002.',
      url: 'https://doi.org/10.1016/j.jenvp.2007.09.002', linkLabel: 'DOI 页面', purpose: '比较 GPS 移动导航、纸质地图和直接经验对寻路表现及空间知识的影响。',
      method: '66 名大学生分别借助 GPS、地图或直接经验学习并走过六条路线，随后比较导航行为和空间知识测量。',
      finding: '该样本中，GPS 组走得更慢、停留更多，方向估计和草图等空间知识表现也较差；地图组和直接经验组在多项指标上更好。', boundary: '这是一项特定任务和样本的比较，不证明 GPS 必然或永久损害所有人的空间能力。',
      basis: 'DOI 元数据、论文公开摘要与后续同行评议论文的复述', keywords: ['gps','导航依赖','空间学习','手机导航','纸质地图','ishikawa','空间知识']
    },
    {
      id: 'endsleyTheory1995', weeks: ['W8'], kind: '理论论文', authors: 'Mica R. Endsley', year: 1995,
      title: 'Toward a theory of situation awareness in dynamic systems',
      citation: 'Endsley, M. R. (1995). Toward a theory of situation awareness in dynamic systems. Human Factors, 37(1), 32–64. DOI: 10.1518/001872095779049543.',
      url: 'https://doi.org/10.1518/001872095779049543', linkLabel: 'DOI 页面', purpose: '建立动态系统中态势感知的理论模型，并说明它与决策和作业表现的关系。',
      method: '理论整合动态决策、注意、工作记忆、心理模型、目标、设计与自动化等因素，并提出 SA 错误分类。',
      finding: '形成 L1 元素知觉、L2 当前意义理解、L3 未来状态预测的三层框架；注意与工作记忆是重要限制。', boundary: '三层相互关联，但不能只凭一个结果机械倒推错误一定发生在哪一层。',
      basis: 'Crossref 元数据与公开摘要', keywords: ['态势感知','情境意识','situation awareness','l1','l2','l3','知觉理解预测','endsley']
    },
    {
      id: 'jones1996', weeks: ['W8'], kind: '事故报告分析', authors: 'Debra G. Jones、Mica R. Endsley', year: 1996,
      title: 'Sources of situation awareness errors in aviation',
      citation: 'Jones, D. G., & Endsley, M. R. (1996). Sources of situation awareness errors in aviation. Aviation, Space, and Environmental Medicine, 67(6), 507–512. PMID: 8827130.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/8827130/', linkLabel: 'PubMed 摘要', purpose: '识别航空运行中态势感知错误的来源，并按 SA 三层进行分类。',
      method: '分析 NASA Aviation Safety Reporting System（ASRS）中的航空报告，将 SA 错误归入 L1、L2、L3，并细分具体来源。',
      finding: '该研究样本中 L1 为 76.3%、L2 为 20.3%、L3 为 3.4%；最大单一类别是未能监视或观察已经存在的信息。', boundary: '这是该 ASRS 研究样本的错误分布，不是所有行业、所有事故或所有任务的固定比例。',
      basis: 'PubMed 摘要', keywords: ['76.3','20.3','3.4','76%','错误比例','asrs','航空错误','jones','态势感知错误']
    },
    {
      id: 'sagat1995', weeks: ['W8'], kind: '方法综述与两项研究', authors: 'Mica R. Endsley', year: 1995,
      title: 'Measurement of situation awareness in dynamic systems',
      citation: 'Endsley, M. R. (1995). Measurement of situation awareness in dynamic systems. Human Factors, 37(1), 65–84. DOI: 10.1518/001872095779049499.',
      url: 'https://doi.org/10.1518/001872095779049499', linkLabel: 'DOI 页面', purpose: '比较 SA 测量方法，并检验基于冻结提问的 SAGAT 是否有效、是否侵入任务。',
      method: '先综述测量方法，再报告两项研究；SAGAT 在模拟任务中短暂中断并冻结显示，围绕操作者当前 SA 提问。',
      finding: '两项研究支持该提问技术的经验效度；在其研究条件下，没有发现对试次内正常行为造成侵入，也没有显示出单纯依赖长时回忆的限制。', boundary: '“随机冻结、黑屏、按 L1—L3 提问”是常见实施要点，但冻结点和问题仍需按任务设计；不能据此宣称 SAGAT 在所有研究中都优于 SPAM。',
      basis: 'Crossref 元数据与公开摘要', keywords: ['sagat','冻结','黑屏','态势感知测量','全球评估','测量sa']
    },
    {
      id: 'spam2004', weeks: ['W8'], kind: '方法章节', authors: 'Frank T. Durso、Andrew R. Dattel', year: 2004,
      title: 'SPAM: The Real-Time Assessment of SA',
      citation: 'Durso, F. T., & Dattel, A. R. (2004). SPAM: The Real-Time Assessment of SA. In S. Banbury & S. Tremblay (Eds.), A Cognitive Approach to Situation Awareness: Theory and Application (pp. 137–154). Ashgate.',
      url: 'https://www.taylorfrancis.com/books/mono/10.4324/9781315263977/cognitive-approach-situation-awareness-theory-application-simon-banbury-s%C3%A9bastien-tremblay', linkLabel: 'Routledge 论文集页面', purpose: '说明如何在任务进行中用实时探测评估态势感知。',
      method: '这是测量方法章节。SPAM 在不冻结整个模拟任务的情况下提出在线探测，并利用回答正确性与反应时等信息评估 SA。',
      finding: '它提供了一种区别于 SAGAT 的在线测量路径，但提问可能提示注意、改变任务并增加工作负荷。', boundary: 'Banbury 与 Tremblay 是论文集编辑，不是本章作者；具体“准备好回答”等程序有不同实现，不能当成所有 SPAM 研究唯一流程。',
      basis: '章节书目信息与后续同行评议论文参考文献', keywords: ['spam','在线提问','实时探测','durso','dattel','态势感知测量']
    },
    {
      id: 'endsleyMeta2021', weeks: ['W8'], kind: '系统综述与元分析', authors: 'Mica R. Endsley', year: 2021,
      title: 'A Systematic Review and Meta-Analysis of Direct Objective Measures of Situation Awareness: A Comparison of SAGAT and SPAM',
      citation: 'Endsley, M. R. (2021). A Systematic Review and Meta-Analysis of Direct Objective Measures of Situation Awareness: A Comparison of SAGAT and SPAM. Human Factors, 63(1), 124–150. DOI: 10.1177/0018720819875376.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31560575/', linkLabel: 'PubMed 摘要', purpose: '系统比较 SAGAT、SPAM 及其实时探测变体的敏感性、绩效预测能力和方法问题。',
      method: '元分析纳入 243 项研究，比较不同直接客观 SA 测量。',
      finding: 'SAGAT 与 SPAM 对绩效的预测相当；敏感性分别为 94% 与 64%，实时探测为 73%。所检查 SPAM 研究中 40% 出现侵入性问题，另有速度—准确权衡、抽样偏差和负荷混淆等风险。',
      boundary: '论文 2019 年在线发表、2021 年卷期出版，本库按卷期引用为 2021；元分析结果不等于任何单项课堂研究都必然得到相同比例。“敏感性”应按原文指标口径报告，不自行解释为区分某类操作者或某种 SA 水平的能力。',
      basis: 'PubMed 摘要与 DOI 元数据', keywords: ['sagat','spam','元分析','敏感性','94%','64%','73%','243','预测绩效','测量sa']
    },
    {
      id: 'blattner1989', weeks: ['W8'], kind: '概念与设计原则', authors: 'Meera M. Blattner、Denise A. Sumikawa、Robert M. Greenberg', year: 1989,
      title: 'Earcons and Icons: Their Structure and Common Design Principles',
      citation: 'Blattner, M. M., Sumikawa, D. A., & Greenberg, R. M. (1989). Earcons and Icons: Their Structure and Common Design Principles. Human-Computer Interaction, 4(1), 11–44. DOI: 10.1207/s15327051hci0401_1.',
      url: 'https://doi.org/10.1207/s15327051hci0401_1', linkLabel: 'DOI 页面', purpose: '界定并讨论 earcon 的声音信息结构及其与视觉符号共通的设计原则。',
      method: '概念与设计原则论文，分析音高、节奏、动机和声音族等模块如何组成抽象听觉消息，并讨论学习记忆。',
      finding: 'earcon 是用结构化非言语声音传达计算机对象、操作或状态的信息，需要建立并学习其声音—意义关系。', boundary: '不能把它与直接使用自然事件声音的 auditory icon 或加速语音的 spearcon 混称。',
      basis: 'Crossref 元数据与公开摘要', keywords: ['earcon','抽象声标','耳标','非言语声音','声音提示','blattner']
    },
    {
      id: 'gaver1986', weeks: ['W8'], kind: '概念论文', authors: 'William W. Gaver', year: 1986,
      title: 'Auditory icons: Using sound in computer interfaces',
      citation: 'Gaver, W. W. (1986). Auditory icons: Using sound in computer interfaces. Human-Computer Interaction, 2(2), 167–177. DOI: 10.1207/s15327051hci0202_3.',
      url: 'https://doi.org/10.1207/s15327051hci0202_3', linkLabel: 'DOI 页面', purpose: '提出利用日常自然声音传递计算机界面信息的方法。',
      method: '概念论文，从日常听声辨源的方式出发，讨论用自然声音的提炼形式表示数据对象与维度。',
      finding: 'auditory icon 借助声音与来源事件之间的自然联系，使用户可以依据日常听觉经验理解界面信息。', boundary: '直观并不意味着不会与真实环境声混淆，也不等于所有用户都有相同联想。',
      basis: 'Crossref 元数据与公开摘要', keywords: ['auditory icon','自然声标','听觉图标','自然声音','gaver','声音提示']
    },
    {
      id: 'walker2006', weeks: ['W8'], kind: '原始实验', authors: 'Bruce N. Walker、Amanda Nance、Jeffrey Lindsay', year: 2006,
      title: 'Spearcons: Speech-based earcons improve navigation performance in auditory menus',
      citation: 'Walker, B. N., Nance, A., & Lindsay, J. (2006). Spearcons: Speech-based earcons improve navigation performance in auditory menus. Proceedings of the 12th International Conference on Auditory Display (ICAD 2006), 63–68.',
      url: 'https://sonify.psych.gatech.edu/publications/pdfs/2006ICAD-WalkerNanceLindsay.pdf', linkLabel: '作者机构公开全文', purpose: '比较四类听觉菜单提示，检验加速语音形成的 spearcon 能否改善菜单导航。',
      method: '被试内设计，在 5×5 菜单搜索任务中比较纯语音、层级 earcon、auditory icon 和 spearcon，记录搜索时间与准确性。',
      finding: '在该任务中，spearcon 与纯语音都比 auditory icon 和层级 earcon 带来更快、更准确的菜单导航。', boundary: '这是听觉菜单任务结果，不证明 spearcon 在所有告警或所有语言环境中都最好；课件“约 250 ms”不是本库对所有 spearcon 的统一定义。',
      basis: '作者机构公开论文摘要与方法', keywords: ['spearcon','压缩语音','语音声标','听觉菜单','walker','加速语音','声音提示']
    },
    {
      id: 'bea2012', weeks: ['W8'], kind: '官方事故调查报告', authors: 'Bureau d’Enquêtes et d’Analyses pour la sécurité de l’aviation civile（BEA）', year: 2012,
      title: 'Final Report on the accident on 1st June 2009 to the Airbus A330-203 registered F-GZCP operated by Air France flight AF 447 Rio de Janeiro–Paris',
      citation: 'BEA. (2012). Final Report on the accident on 1st June 2009 to the Airbus A330-203 registered F-GZCP operated by Air France flight AF 447 Rio de Janeiro–Paris. Published 5 July 2012.',
      url: 'https://bea.aero/fileadmin/documents/docspa/2009/f-cp090601.en/pdf/f-cp090601.en.pdf', linkLabel: 'BEA 官方最终报告', purpose: '调查 AF447 事故事实、原因和安全改进建议。',
      method: '综合飞行记录器、驾驶舱语音记录器、系统分析、模拟、组织与人因调查等证据。',
      finding: '报告记录了测速暂时不一致、自动驾驶断开、飞行轨迹失稳、失速及机组未对失速作出适当诊断与处置等证据链，并给出多方面安全建议。', boundary: '用 SA 三层分析只是课程的分析视角，不应把复杂事故缩减为“只有态势感知一个原因”或据此判定个人责任。',
      basis: 'BEA 官方最终报告', keywords: ['法航','af447','f-gzcp','bea','失速','皮托管','事故调查']
    },
    {
      id: 'baddeleyHitch1974', weeks: ['W9'], kind: '理论与实验研究', authors: 'Alan D. Baddeley、Graham Hitch', year: 1974,
      title: 'Working Memory',
      citation: 'Baddeley, A. D., & Hitch, G. J. (1974). Working Memory. In G. H. Bower (Ed.), Psychology of Learning and Motivation (Vol. 8, pp. 47–89). Academic Press. DOI: 10.1016/S0079-7421(08)60452-1.',
      url: 'https://doi.org/10.1016/S0079-7421(08)60452-1', linkLabel: 'DOI 页面', purpose: '检验短时存储是否足以解释推理、理解等任务中的临时保持与加工。',
      method: '结合双任务实验等证据，让被试在保持不同数量数字的同时完成推理等任务。',
      finding: '结果不支持一个完全统一、被数字保持占满即崩溃的短时仓库，促成中央执行与专门子系统组成的多成分工作记忆模型。', boundary: '1974 年模型不是 2000 年四成分版本的完整终稿；具体效应应依据原文任务解释。',
      basis: 'DOI 元数据与课程原文所引研究', keywords: ['baddeley','hitch','多成分模型','中央执行','语音回路','视空间画板','双任务','1974']
    },
    {
      id: 'baddeley2000', weeks: ['W9'], kind: '理论论文', authors: 'Alan Baddeley', year: 2000,
      title: 'The episodic buffer: a new component of working memory?',
      citation: 'Baddeley, A. (2000). The episodic buffer: a new component of working memory? Trends in Cognitive Sciences, 4(11), 417–423. DOI: 10.1016/S1364-6613(00)01538-2.',
      url: 'https://doi.org/10.1016/S1364-6613(00)01538-2', linkLabel: 'DOI 页面', purpose: '回应原三成分模型难以解释跨来源信息整合及与长时记忆联系的问题。',
      method: '理论论文，综合既有实验与神经心理学证据提出新的成分。',
      finding: '提出情景缓冲器，用于暂时整合来自不同系统和来源的信息，并与长时记忆相联系。', boundary: '这是模型扩展，不应把情景缓冲器说成无限容量的独立仓库。',
      basis: 'Crossref 元数据与公开摘要', keywords: ['情景缓冲器','episodic buffer','2000','四成分','baddeley']
    },
    {
      id: 'cowan2001', weeks: ['W4','W9'], kind: '理论综述', authors: 'Nelson Cowan', year: 2001,
      title: 'The magical number 4 in short-term memory: A reconsideration of mental storage capacity',
      citation: 'Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114; discussion 114–185. DOI: 10.1017/S0140525X01003922.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/11515286/', linkLabel: 'PubMed 摘要', purpose: '重新估计尽量排除复述、组块等支持后，短时保持与注意核心的容量。',
      method: '综合多种短时记忆研究，区分纯容量限制与可借助策略、长时知识扩大的复合记忆成绩。',
      finding: '纯容量估计集中在约 3—5 个组块，因此用约 4 个组块概括，而不是把 7±2 当作所有情境的固定上限。', boundary: '4±1 不是“任何菜单只能四项”的设计定律；任务材料、组块、复述与长时知识都会改变外显成绩。',
      basis: 'PubMed 摘要与 DOI 元数据', keywords: ['cowan','4±1','3—5','3-5','容量','四个','组块','七加减二','7±2']
    },
    {
      id: 'daneman1980', weeks: ['W9'], kind: '原始研究', authors: 'Meredyth Daneman、Patricia A. Carpenter', year: 1980,
      title: 'Individual differences in working memory and reading',
      citation: 'Daneman, M., & Carpenter, P. A. (1980). Individual differences in working memory and reading. Journal of Verbal Learning and Verbal Behavior, 19(4), 450–466. DOI: 10.1016/S0022-5371(80)90312-6.',
      url: 'https://www.sciencedirect.com/science/article/pii/S0022537180903126', linkLabel: '出版社摘要', purpose: '检验阅读理解个体差异是否反映工作记忆加工与保持功能之间的权衡。',
      method: '20 名大学生朗读一系列句子，再回忆每句句尾词；研究还比较了听觉广度、传统数字/单词广度与阅读理解指标的关系。',
      finding: '阅读广度为 2—5，且与三项阅读理解指标相关；听觉广度也得到类似相关，而传统数字和单词广度与理解成绩不相关。', boundary: '阅读广度是加工加保持的复杂任务，不等于简单数字广度；该研究的样本与材料不能代表所有现代版本。',
      basis: '出版社公开摘要与 DOI 元数据', keywords: ['阅读广度','reading span','daneman','carpenter','句尾词','复杂广度']
    },
    {
      id: 'turner1989', weeks: ['W9'], kind: '原始研究', authors: 'Marilyn L. Turner、Randall W. Engle', year: 1989,
      title: 'Is working memory capacity task dependent?',
      citation: 'Turner, M. L., & Engle, R. W. (1989). Is working memory capacity task dependent? Journal of Memory and Language, 28(2), 127–154. DOI: 10.1016/0749-596X(89)90040-5.',
      url: 'https://doi.org/10.1016/0749-596X(89)90040-5', linkLabel: 'DOI 页面', purpose: '研究工作记忆容量指标是否依赖具体任务，并发展操作—广度测量。',
      method: '把算术等加工要求与独立项目的保持、回忆结合，比较不同任务条件下的工作记忆指标。',
      finding: '操作广度属于同时加工与保持的复杂广度范式；其成绩不是简单存储量的直接复制。', boundary: '不能把不同内容、不同计分方法的操作广度成绩随意合并，也不能仅凭任务名称假设它们完全等价。',
      basis: 'Crossref 元数据与 Conway 等（2005）方法综述', keywords: ['操作广度','operation span','turner','engle','算术','复杂广度']
    },
    {
      id: 'conway2005', weeks: ['W9'], kind: '方法综述', authors: 'Andrew R. A. Conway、Michael J. Kane、Michael F. Bunting、D. Zachary Hambrick、Oliver Wilhelm、Randall W. Engle', year: 2005,
      title: 'Working memory span tasks: A methodological review and user’s guide',
      citation: 'Conway, A. R. A., Kane, M. J., Bunting, M. F., Hambrick, D. Z., Wilhelm, O., & Engle, R. W. (2005). Working memory span tasks: A methodological review and user’s guide. Psychonomic Bulletin & Review, 12(5), 769–786. DOI: 10.3758/BF03196772.',
      url: 'https://doi.org/10.3758/BF03196772', linkLabel: 'DOI 页面', purpose: '为工作记忆广度任务的选择、实施、计分与解释提供方法指导。',
      method: '方法综述，讨论复杂广度任务的构成、计分、信度、速度—准确性及个体差异研究中的常见问题。',
      finding: '复杂广度的加工部分和保持部分都需要合理控制与记录；任务版本、呈现方式和计分方法会影响结果解释。', boundary: '这是一篇方法指南，不是把阅读广度、操作广度和所有保持—更新任务合成一个分数的依据。',
      basis: 'Crossref 元数据与后续开放全文的引用说明', keywords: ['工作记忆测量','广度任务','conway','计分','信度','复杂广度','阅读广度','操作广度']
    },
    {
      id: 'kirchner1958', weeks: ['W9'], kind: '早期范式研究', authors: 'Wayne K. Kirchner', year: 1958,
      title: 'Age differences in short-term retention of rapidly changing information',
      citation: 'Kirchner, W. K. (1958). Age differences in short-term retention of rapidly changing information. Journal of Experimental Psychology, 55(4), 352–358. DOI: 10.1037/h0043688.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/13539317/', linkLabel: 'PubMed 书目页', purpose: '研究快速变化信息的短时保持及其年龄差异。',
      method: '使用连续快速呈现的信息和不同回溯距离的匹配判断，是后来 n-back 范式的早期来源。',
      finding: '该研究为 n-back 提供早期任务来源，说明可通过改变回溯距离操纵短时保持要求。', boundary: '早期版本不等于所有现代 2-back、3-back、双 n-back 或脑成像版本；本文也不提供所有现代计分规范。',
      basis: 'PubMed 书目信息与 Redick 和 Lindsey（2013）开放全文', keywords: ['n-back','nback','kirchner','1958','回溯','工作记忆测量']
    },
    {
      id: 'kane2007', weeks: ['W9'], kind: '实验与相关研究', authors: 'Michael J. Kane、Andrew R. A. Conway、Timothy K. Miura、Gregory J. H. Colflesh', year: 2007,
      title: 'Working memory, attention control, and the N-back task: A question of construct validity',
      citation: 'Kane, M. J., Conway, A. R. A., Miura, T. K., & Colflesh, G. J. H. (2007). Working memory, attention control, and the N-back task: A question of construct validity. Journal of Experimental Psychology: Learning, Memory, and Cognition, 33(3), 615–622. DOI: 10.1037/0278-7393.33.3.615.',
      url: 'https://doi.org/10.1037/0278-7393.33.3.615', linkLabel: 'DOI 页面', purpose: '检验 n-back 是否真的与已建立的工作记忆测量反映同一构念，以及注意控制的作用。',
      method: '结合实验与相关设计，使用言语 2-back、3-back、n−1 诱饵、操作广度和 Raven 推理测验。',
      finding: '诱饵引起更多虚报，说明任务涉及对熟悉性反应的控制；n-back 与操作广度相关较弱，并分别解释推理成绩的不同变异。', boundary: '它质疑单个 n-back 分数的构念效度，不等于证明 n-back 与工作记忆毫无关系。',
      basis: 'Crossref 元数据与公开摘要', keywords: ['n-back','nback','kane','构念效度','诱饵','注意控制','操作广度']
    },
    {
      id: 'redick2013', weeks: ['W9'], kind: '元分析', authors: 'Thomas S. Redick、Dakota R. B. Lindsey', year: 2013,
      title: 'Complex span and n-back measures of working memory: A meta-analysis',
      citation: 'Redick, T. S., & Lindsey, D. R. B. (2013). Complex span and n-back measures of working memory: A meta-analysis. Psychonomic Bulletin & Review, 20(6), 1102–1113. DOI: 10.3758/s13423-013-0453-9.',
      url: 'https://link.springer.com/article/10.3758/s13423-013-0453-9', linkLabel: '出版社全文', purpose: '量化复杂广度、简单广度与 n-back 之间的关系，判断它们能否互换使用。',
      method: '对同时报告这些任务的研究进行元分析，并分析任务内容、n 水平和样本构成等调节因素。',
      finding: '复杂广度与 n-back 的平均加权相关为 r+=.20（95% CI [.16,.24]），简单广度与 n-back 为 .25（95% CI [.21,.30]）；作者结论是复杂广度与 n-back 不能在研究中互换使用。',
      boundary: '低任务间相关受任务特异性和测量误差等影响，不能单独证明它们没有任何共同构念；应同时阅读 Schmiedek 等（2014）。',
      basis: '出版社开放全文', keywords: ['n-back','nback','复杂广度','元分析','redick','lindsey','r=.20','不能互换','工作记忆测量']
    },
    {
      id: 'schmiedek2014', weeks: ['W9'], kind: '心理测量研究', authors: 'Florian Schmiedek、Martin Lövdén、Ulman Lindenberger', year: 2014,
      title: 'A task is a task is a task: Putting complex span, n-back, and other working memory indicators in psychometric context',
      citation: 'Schmiedek, F., Lövdén, M., & Lindenberger, U. (2014). A task is a task is a task: Putting complex span, n-back, and other working memory indicators in psychometric context. Frontiers in Psychology, 5, 1475. DOI: 10.3389/fpsyg.2014.01475.',
      url: 'https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2014.01475/full', linkLabel: '开放全文', purpose: '从心理测量角度解释不同工作记忆任务相关不高的原因，并检验层级构念模型。',
      method: '101 名青年和 103 名老年人完成九项工作记忆任务，涵盖复杂广度、n-back、排序广度和记忆更新；用层级潜变量模型区分任务、范式和共同构念变异。',
      finding: '数据支持一个共同工作记忆因子，复杂广度与 n-back 都可作为其指标；工作记忆因子解释青年推理因子 71%、老年 83% 的变异。', boundary: '这不推翻“单个任务分数不能随意互换”；恰恰说明应使用多任务、多范式测量，而不是把一个任务等同于整个构念。',
      basis: 'Frontiers 开放全文', keywords: ['schmiedek','多指标','组合测量','潜变量','n-back','复杂广度','保持更新','记忆更新','工作记忆测量']
    },
    {
      id: 'horrey2006', weeks: ['W5'], kind: '模型与驾驶研究', authors: 'William J. Horrey、Christopher D. Wickens、Kyle P. Consalus', year: 2006,
      title: "Modeling drivers' visual attention allocation while interacting with in-vehicle technologies",
      citation: 'Horrey, W. J., Wickens, C. D., & Consalus, K. P. (2006). Modeling drivers’ visual attention allocation while interacting with in-vehicle technologies. Journal of Experimental Psychology: Applied, 12(2), 67–78. DOI: 10.1037/1076-898X.12.2.67.',
      url: 'https://doi.org/10.1037/1076-898X.12.2.67', linkLabel: 'DOI 页面', purpose: '用模型预测驾驶者在道路与车载技术之间如何分配视觉注意。',
      method: '在驾驶模拟研究中，用带宽 B、相关性 R、优先级 P 和努力 Ef 构建视觉注意分配模型，并比较预测与实测注视分配；该实验公式没有把显著性 S 单列为一项。',
      finding: '以期望（带宽）和价值（相关性 × 优先级）形成积极项、再减努力的模型，能够预测实验条件平均的注视分配；该研究中价值因素的预测贡献较强。', boundary: 'P(AOI)=sS−efEF+exEX+vV 是课件采用的一般加权表达；Horrey 等（2006）具体写作期望 × 价值再减努力。两种写法不能混成四项相乘，也不能把课件教学权重当成通用常数。',
      basis: 'DOI 元数据与课件公式页', keywords: ['seev','显著性','努力','期望','价值','视觉注意分配','horrey','驾驶眼动']
    },
    {
      id: 'treisman1980', weeks: ['W6'], kind: '理论与实验研究', authors: 'Anne M. Treisman、Garry Gelade', year: 1980,
      title: 'A feature-integration theory of attention',
      citation: 'Treisman, A. M., & Gelade, G. (1980). A feature-integration theory of attention. Cognitive Psychology, 12(1), 97–136. DOI: 10.1016/0010-0285(80)90005-5.',
      url: 'https://doi.org/10.1016/0010-0285(80)90005-5', linkLabel: 'DOI 页面', purpose: '解释视觉特征如何被登记，以及多特征为何需要注意才能绑定为对象。',
      method: '通过视觉搜索等实验区分单一特征与特征联合条件，并提出特征整合理论。',
      finding: '若干基本特征可较平行地登记，而特征联合通常更依赖集中注意进行绑定。', boundary: '不能机械地说所有单特征搜索都完全不受项目数影响，具体结果仍取决于刺激和任务。',
      basis: 'DOI 元数据与课程材料', keywords: ['特征整合','联合搜索','特征搜索','treisman','gelade','视觉搜索']
    },
    {
      id: 'simons1999', weeks: ['W5'], kind: '原始实验', authors: 'Daniel J. Simons、Christopher F. Chabris', year: 1999,
      title: 'Gorillas in Our Midst: Sustained Inattentional Blindness for Dynamic Events',
      citation: 'Simons, D. J., & Chabris, C. F. (1999). Gorillas in Our Midst: Sustained inattentional blindness for dynamic events. Perception, 28(9), 1059–1074. DOI: 10.1068/p281059.',
      url: 'https://doi.org/10.1068/p281059', linkLabel: 'DOI 页面', purpose: '研究人在持续关注动态任务时，是否会漏掉明显但意外的事件。',
      method: '让观察者专注于传球计数等动态视觉任务，同时引入穿大猩猩服的人等意外事件，并测量觉察。',
      finding: '相当一部分观察者没有注意到意外事件，支持持续非注意盲现象。', boundary: '“约一半”依赖具体条件和统计口径，不是所有场景固定 50%；注视到也不等于觉察。',
      basis: 'Crossref 元数据、公开摘要与课件', keywords: ['大猩猩','非注意盲','变化盲','simons','chabris','传球']
    },
    {
      id: 'wolfe2005', weeks: ['W6'], kind: '原始研究', authors: 'Jeremy M. Wolfe、Todd S. Horowitz、Naomi M. Kenner', year: 2005,
      title: 'Rare items often missed in visual searches',
      citation: 'Wolfe, J. M., Horowitz, T. S., & Kenner, N. M. (2005). Rare items often missed in visual searches. Nature, 435, 439–440. DOI: 10.1038/435439a.',
      url: 'https://www.nature.com/articles/435439a', linkLabel: 'Nature 摘要', purpose: '检验目标出现率很低时，视觉筛查的漏检是否增加。',
      method: '比较高、低目标出现率的人工行李筛查式视觉搜索任务。',
      finding: '目标罕见时漏检明显增加，形成低出现率效应。', boundary: '低出现率效应可伴随判断标准和搜索终止策略变化，不能只解释为“眼睛没有看到”；也不能把某实验漏检率直接套到所有安检和医疗任务。',
      basis: 'Nature 公开摘要', keywords: ['低出现率','低流行率','罕见目标','漏检','wolfe','行李筛查']
    },
    {
      id: 'posner1980', weeks: ['W6'], kind: '理论与实验研究', authors: 'Michael I. Posner', year: 1980,
      title: 'Orienting of Attention',
      citation: 'Posner, M. I. (1980). Orienting of attention. Quarterly Journal of Experimental Psychology, 32(1), 3–25. DOI: 10.1080/00335558008248231.',
      url: 'https://doi.org/10.1080/00335558008248231', linkLabel: 'DOI 页面', purpose: '研究注意如何在空间中被线索引导与定向。',
      method: '采用空间线索范式，比较不同位置线索对后续目标探测的影响。',
      finding: '为外显与内隐注意定向、有效与无效线索代价等研究奠定基础。', boundary: '线索效应取决于时距和任务；返回抑制等现象不能只用“提示一定加快反应”概括。',
      basis: 'Crossref 元数据与课程材料', keywords: ['posner','空间线索','中央线索','外周线索','注意定向','返回抑制']
    },
    {
      id: 'cleveland1984', weeks: ['W7'], kind: '图形知觉实验', authors: 'William S. Cleveland、Robert McGill', year: 1984,
      title: 'Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods',
      citation: 'Cleveland, W. S., & McGill, R. (1984). Graphical perception: Theory, experimentation, and application to the development of graphical methods. Journal of the American Statistical Association, 79(387), 531–554. DOI: 10.1080/01621459.1984.10478080.',
      url: 'https://doi.org/10.1080/01621459.1984.10478080', linkLabel: 'DOI 页面', purpose: '为图表的视觉解码建立实验依据，并比较不同图形判断的准确性。',
      method: '被试对图表中的数量信息进行判断，研究据此检验基本图形知觉任务的准确性排序。',
      finding: '共同尺度上的位置判断通常优于长度、角度、面积等判断；作者据此建议尽量使用排序更高的知觉任务。', boundary: '这是任务准确性的总体原则，不表示柱状图在所有展示目的下都优于其他图形。',
      basis: 'Crossref 元数据与公开摘要', keywords: ['cleveland','mcgill','图形知觉','位置长度角度面积','柱状图','饼图','图表']
    },
    {
      id: 'wickensCarswell1995', weeks: ['W6','W7'], kind: '理论与研究综述', authors: 'Christopher D. Wickens、C. Melody Carswell', year: 1995,
      title: 'The Proximity Compatibility Principle: Its Psychological Foundation and Relevance to Display Design',
      citation: 'Wickens, C. D., & Carswell, C. M. (1995). The proximity compatibility principle: Its psychological foundation and relevance to display design. Human Factors, 37(3), 473–494. DOI: 10.1518/001872095779049408.',
      url: 'https://doi.org/10.1518/001872095779049408', linkLabel: 'DOI 页面', purpose: '解释信息显示接近程度应如何与任务所需的加工接近程度匹配。',
      method: '理论整合与相关研究分析，区分显示接近性和加工接近性。',
      finding: '需要整合的信息适合较接近的显示，需要独立关注的信息则应避免不必要干扰，形成接近相容性原则（PCP）。', boundary: '不是“所有信息放得越近越好”；任务需要整合还是分离决定显示安排。',
      basis: 'Crossref 元数据与课程材料', keywords: ['pcp','接近相容性','显示接近性','加工接近性','wickens','carswell']
    },
    {
      id: 'mackworth1948', weeks: ['W4'], kind: '原始实验', authors: 'N. H. Mackworth', year: 1948,
      title: 'The Breakdown of Vigilance during Prolonged Visual Search',
      citation: 'Mackworth, N. H. (1948). The breakdown of vigilance during prolonged visual search. Quarterly Journal of Experimental Psychology, 1(1), 6–21. DOI: 10.1080/17470214808416738.',
      url: 'https://doi.org/10.1080/17470214808416738', linkLabel: 'DOI 页面', purpose: '研究长时间监视少量目标时，觉察表现如何随时间变化。',
      method: '经典的 Mackworth 时钟任务要求观察者持续监视指针，并检测偶发的异常双跳。',
      finding: '研究记录了持续监视中的觉察下降，是警戒衰退研究的经典早期实验。', boundary: '经典结果不意味着所有监视任务都按同一速度衰退，也不单独证明某一种心理机制。',
      basis: 'Crossref 元数据与课程材料', keywords: ['mackworth','时钟实验','警戒','警觉','持续注意','监视','衰退']
    }    ,
    {
      id: 'welford1952', weeks: ['W10'], kind: '理论综述', authors: 'A. T. Welford', year: 1952,
      title: 'The psychological refractory period and the timing of high-speed performance—A review and a theory',
      citation: 'Welford, A. T. (1952). The “psychological refractory period” and the timing of high-speed performance—A review and a theory. British Journal of Psychology, 43(1), 2–19. DOI: 10.1111/j.2044-8295.1952.tb00322.x.',
      url: 'https://doi.org/10.1111/j.2044-8295.1952.tb00322.x', linkLabel: 'DOI 页面', purpose: '解释连续快速反应中为何会出现加工延迟。',
      method: '综述当时快速连续操作研究并提出单通道解释。', finding: '该工作是单通道加工历史的重要文献，为后续资源理论提供了需要解释和超越的现象。',
      boundary: '不能把早期单通道框架当成所有多任务现象的最终解释。', basis: 'Crossref 元数据与 W10 课件文献表', keywords: ['welford','心理不应期','单通道','1952','理论历史']
    },
    {
      id: 'broadbent1958', weeks: ['W10'], kind: '理论专著', authors: 'Donald E. Broadbent', year: 1958,
      title: 'Perception and Communication', citation: 'Broadbent, D. E. (1958). Perception and Communication. Pergamon Press. DOI: 10.1037/10037-000.',
      url: 'https://doi.org/10.1037/10037-000', linkLabel: 'DOI 页面', purpose: '系统阐述早期过滤器与有限容量加工观点。',
      method: '理论专著，整合知觉、选择与通信研究。', finding: '在注意理论发展中代表了早期串行、有限容量解释。',
      boundary: '历史地位不等于其过滤器模型能够解释所有并行与分时现象。', basis: 'DOI 元数据与 W10 课件文献表', keywords: ['broadbent','过滤器','单通道','1958','perception and communication']
    },
    {
      id: 'moray1967', weeks: ['W10'], kind: '理论与综述', authors: 'Neville Moray', year: 1967,
      title: 'Where is capacity limited? A survey and a model', citation: 'Moray, N. (1967). Where is capacity limited? A survey and a model. Acta Psychologica, 27, 84–92. DOI: 10.1016/0001-6918(67)90048-0.',
      url: 'https://doi.org/10.1016/0001-6918(67)90048-0', linkLabel: 'DOI 页面', purpose: '讨论注意容量限制的位置并提出模型。',
      method: '理论综述与模型建构。', finding: '是课程从单通道走向单一资源模型时列出的历史文献。',
      boundary: '课件时间线是理论史概括，不表示理论之间只有简单替代关系。', basis: 'Crossref 元数据与 W10 课件', keywords: ['moray','容量限制','单一资源','1967','where is capacity']
    },
    {
      id: 'kahneman1973', weeks: ['W10'], kind: '理论专著', authors: 'Daniel Kahneman', year: 1973,
      title: 'Attention and Effort', citation: 'Kahneman, D. (1973). Attention and Effort. Prentice-Hall.',
      url: 'https://archive.org/details/attentioneffort00kahn', linkLabel: 'Internet Archive 书目页', purpose: '阐述注意、努力与容量配置的关系。',
      method: '理论专著，整合注意和努力研究。', finding: '常被概括为单一容量或单一资源观点的重要代表。',
      boundary: '“单一池子”是课程教学概括，不能抹掉原著中对任务与努力的细分。', basis: '公开书目与 W10 课件', keywords: ['kahneman','attention and effort','单一资源','一个池子','注意与努力','1973']
    },
    {
      id: 'allport1972', weeks: ['W10'], kind: '原始实验', authors: 'D. Alan Allport、Barbara Antonis、Patricia Reynolds', year: 1972,
      title: 'On the division of attention: A disproof of the single channel hypothesis',
      citation: 'Allport, D. A., Antonis, B., & Reynolds, P. (1972). On the division of attention: A disproof of the single channel hypothesis. Quarterly Journal of Experimental Psychology, 24(2), 225–235. DOI: 10.1080/00335557243000102.',
      url: 'https://doi.org/10.1080/00335557243000102', linkLabel: 'DOI 页面', purpose: '检验不同任务组合能否挑战严格的单通道假设。',
      method: '通过熟练被试的分时任务组合考察并行表现；课程以熟练钢琴手视奏并跟读作为示例。',
      finding: '研究提供了单一串行通道难以解释的分时注意证据。',
      boundary: '特定熟练任务中的高效分时不能推广为任意任务都能无代价并行。', basis: 'Crossref 元数据与 W10 课件', keywords: ['allport','antonis','reynolds','钢琴','视奏','跟读','单通道假设','1972']
    },
    {
      id: 'normanBobrow1975', weeks: ['W10'], kind: '理论论文', authors: 'Donald A. Norman、Daniel G. Bobrow', year: 1975,
      title: 'On data-limited and resource-limited processes', citation: 'Norman, D. A., & Bobrow, D. G. (1975). On data-limited and resource-limited processes. Cognitive Psychology, 7(1), 44–64. DOI: 10.1016/0010-0285(75)90004-3.',
      url: 'https://doi.org/10.1016/0010-0285(75)90004-3', linkLabel: 'DOI 页面', purpose: '区分数据限制与资源限制，并分析资源投入和绩效的关系。',
      method: '理论分析，提出绩效—资源函数等概念。', finding: '资源有限时增加投入可改善绩效；在数据限制或绩效已接近上限的区域，增加资源未必继续改善。',
      boundary: '课件曲线是教学示意，不是任意任务的固定数值函数。', basis: 'Crossref 元数据与 W10 课件', keywords: ['norman','bobrow','数据限制','资源限制','绩效资源函数','performance resource','1975']
    },
    {
      id: 'navonGopher1979', weeks: ['W10'], kind: '理论论文', authors: 'David Navon、Daniel Gopher', year: 1979,
      title: 'On the economy of the human-processing system', citation: 'Navon, D., & Gopher, D. (1979). On the economy of the human-processing system. Psychological Review, 86(3), 214–255. DOI: 10.1037/0033-295X.86.3.214.',
      url: 'https://doi.org/10.1037/0033-295X.86.3.214', linkLabel: 'DOI 页面', purpose: '分析双任务绩效、资源分配与加工系统的经济性。',
      method: '理论建模并讨论多容量、绩效操作特性等问题。', finding: '为从单一容量转向多重资源与双任务分析提供重要理论基础。',
      boundary: '多资源不意味着总需求可无限增加，也不等于任何任务都能并行。', basis: 'Crossref 元数据与 W10 课件', keywords: ['navon','gopher','多重资源','多容量','poc','绩效操作特性','1979']
    },
    {
      id: 'wickens2002', weeks: ['W6','W10'], kind: '理论与计算模型', authors: 'Christopher D. Wickens', year: 2002,
      title: 'Multiple resources and performance prediction', citation: 'Wickens, C. D. (2002). Multiple resources and performance prediction. Theoretical Issues in Ergonomics Science, 3(2), 159–177. DOI: 10.1080/14639220210123806.',
      url: 'https://doi.org/10.1080/14639220210123806', linkLabel: 'DOI 页面', purpose: '用多资源结构预测双任务干扰并支持设计决策。',
      method: '理论整合与计算建模，分析加工阶段、编码、通道和视觉加工等资源维度。',
      finding: '总干扰可同时考虑任务需求与资源共享造成的冲突；共用维度越多且需求越高，通常越难分时。',
      boundary: '课堂“资源冲突计算器”是教学简化，不能把其分数当作经过普遍验证的安全阈值。', basis: 'DOI 元数据、出版摘要与 W10 课件', keywords: ['wickens','多资源理论','多重资源','资源冲突','四维模型','需求成分','冲突成分','2002']
    },
    {
      id: 'wickens2008', weeks: ['W10'], kind: '理论与模型综述', authors: 'Christopher D. Wickens', year: 2008,
      title: 'Multiple resources and mental workload', citation: 'Wickens, C. D. (2008). Multiple resources and mental workload. Human Factors, 50(3), 449–455. DOI: 10.1518/001872008X288394.',
      url: 'https://doi.org/10.1518/001872008X288394', linkLabel: 'DOI 页面', purpose: '说明四维多资源模型的理论依据及其与工作负荷、过载预测的关系。',
      method: '回顾多资源研究，介绍四维模型及在模拟驾驶数据上的计算应用。',
      finding: '四维结构对解释任务干扰有重要作用，模型最适用于预测多任务过载导致的绩效崩落，并可用于提出设计改变。',
      boundary: '模型与工作负荷只部分相关；预测与数据并非在所有条件下都高度一致，也存在额外资源与未解释因素。', basis: '出版商摘要与 W10 课件', keywords: ['wickens','多资源','工作负荷','四维','过载','红线','2008']
    },
    {
      id: 'grierEtAl2008', weeks: ['W10'], kind: '专题讨论会议论文', authors: 'Rebecca Grier、Christopher Wickens、David Kaber、David Strayer、Deborah Boehm-Davis、J. Gregory Trafton、Mark St. John', year: 2008,
      title: 'The Red-Line of Workload: Theory, Research, and Design',
      citation: 'Grier, R., Wickens, C., Kaber, D., Strayer, D., Boehm-Davis, D., Trafton, J. G., & St. John, M. (2008). The red-line of workload: Theory, research, and design. Proceedings of the Human Factors and Ergonomics Society 52nd Annual Meeting, 1204–1208.',
      url: 'https://gregtrafton.com/papers/HFES2008-grierwickenskaberetal.pdf', linkLabel: '作者提供 PDF',
      purpose: '从理论、测量和系统设计角度讨论多任务表现由有效并发转为高风险顺序执行或任务放弃的负荷红线。',
      method: 'HFES 专题讨论论文，由多位研究者分别讨论多资源理论、红区、驾驶多任务、认知任务分析、错误预测和态势感知恢复；不是单项控制实验。',
      finding: 'Wickens 部分并列资源需求、资源结构和任务间分配策略，并讨论何种需求值或范围会触发任务延迟或放弃；文中同时指出若干既有量表阈值与多任务绩效拐点的关联缺乏充分实证验证，Kaber 部分提出用多指标形成危险认知状态的红区。',
      boundary: '该文不提供通用 NASA-TLX／Raw-TLX 分数线，也不给出红区随资源分离或训练移动的定量数值；课程视频中的红区动画和曲线仍是教学示意，不能当作本文原始数据。',
      basis: 'HFES 2008 会议论文全文（作者提供 PDF），核对作者、题名、页码及各节论述', keywords: ['grier','wickens','kaber','红线','红区','多重性','资源结构','资源需求','分配策略','任务分配','谁受损','任务放弃','task shedding','2008']
    },
    {
      id: 'parksBoucek1989', weeks: ['W10'], kind: '方法章节', authors: 'D. L. Parks、G. P. Boucek', year: 1989,
      title: 'Workload Prediction, Diagnosis, and Continuing Challenges', citation: 'Parks, D. L., & Boucek, G. P. (1989). Workload prediction, diagnosis, and continuing challenges. In G. R. McMillan et al. (Eds.), Applications of Human Performance Models to System Design (pp. 47–63). Plenum. DOI: 10.1007/978-1-4757-9244-7_4.',
      url: 'https://doi.org/10.1007/978-1-4757-9244-7_4', linkLabel: 'DOI 页面', purpose: '讨论工作负荷预测、诊断和持续存在的方法学挑战。',
      method: '方法章节，涉及任务分析和负荷预测。', finding: '任务需求可在设计早期估计，但预测不能替代对人的状态和实际资源占用的测量。',
      boundary: '课件“约 80% 开始出错”的时间线图明确标为示意，不能当作所有任务的通用出错阈值。', basis: 'Crossref 元数据与 W10 课件；80% 仅按课件示意处理', keywords: ['parks','boucek','时间线分析','80%','任务需求','负荷预测','1989']
    },
    {
      id: 'strayerJohnston2001', weeks: ['W1','W10'], kind: '模拟驾驶实验', authors: 'David L. Strayer、William A. Johnston', year: 2001,
      title: 'Driven to distraction: Dual-task studies of simulated driving and conversing on a cellular telephone',
      citation: 'Strayer, D. L., & Johnston, W. A. (2001). Driven to distraction: Dual-task studies of simulated driving and conversing on a cellular telephone. Psychological Science, 12(6), 462–466. DOI: 10.1111/1467-9280.00386.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/11760132/', linkLabel: 'PubMed 摘要', purpose: '检验电话交谈与听广播等任务对模拟驾驶的不同影响。',
      method: '多项双任务模拟驾驶实验，比较广播、磁带、重复阴影任务、词语生成以及手持和免提自由交谈。',
      finding: '听广播或磁带未造成同类破坏；手持和免提自由交谈均使模拟交通信号漏检约增至两倍，并减慢已检测信号的反应。',
      boundary: '结果来自特定模拟驾驶任务，不是现实事故风险倍数；免提并未消除认知干扰。', basis: 'PubMed 摘要与 DOI 元数据', keywords: ['strayer','johnston','打电话','免提','听广播','红灯','模拟驾驶','认知分心','2001']
    },
    {
      id: 'hartStaveland1988', weeks: ['W10'], kind: '量表原始研究', authors: 'Sandra G. Hart、Lowell E. Staveland', year: 1988,
      title: 'Development of NASA-TLX (Task Load Index): Results of empirical and theoretical research',
      citation: 'Hart, S. G., & Staveland, L. E. (1988). Development of NASA-TLX (Task Load Index): Results of empirical and theoretical research. In P. A. Hancock & N. Meshkati (Eds.), Human Mental Workload, Advances in Psychology, 52, 139–183. DOI: 10.1016/S0166-4115(08)62386-9.',
      url: 'https://doi.org/10.1016/S0166-4115(08)62386-9', linkLabel: 'DOI 页面', purpose: '开发多维主观工作负荷量表 NASA-TLX。',
      method: '通过理论与实证研究开发六个分量表及权重程序。', finding: 'NASA-TLX 包含脑力需求、体力需求、时间压力、绩效、努力和挫败感；原版使用两两比较确定权重。',
      boundary: '主观负荷不等于客观任务需求、实际资源占用或系统安全；应保留绩效维度的计分方向。', basis: 'DOI 元数据、NASA-TLX 文献与 W10 课件', keywords: ['hart','staveland','nasa-tlx','主观负荷','六个维度','两两比较','1988']
    },
    {
      id: 'hart2006', weeks: ['W10'], kind: '方法综述', authors: 'Sandra G. Hart', year: 2006,
      title: 'NASA-Task Load Index (NASA-TLX); 20 Years Later', citation: 'Hart, S. G. (2006). NASA-Task Load Index (NASA-TLX); 20 years later. Proceedings of the Human Factors and Ergonomics Society Annual Meeting, 50(9), 904–908. DOI: 10.1177/154193120605000909.',
      url: 'https://doi.org/10.1177/154193120605000909', linkLabel: 'DOI 页面', purpose: '回顾 NASA-TLX 二十年的应用与方法问题。',
      method: '综述 550 项使用或评述 NASA-TLX 的研究。', finding: '总结了量表的应用环境、任务、相关变量和方法经验；常见 Raw-TLX 可省略两两权重并对六项取平均。',
      boundary: 'Raw-TLX 与加权原版不是完全相同的计算程序，报告时必须写明版本；分数仍需结合其他指标。', basis: '出版商摘要与 W10 课件', keywords: ['hart','raw-tlx','简化版','六项平均','2006','nasa任务负荷']
    },
    {
      id: 'wierwilleCasali1983', weeks: ['W10'], kind: '量表方法研究', authors: 'Walter W. Wierwille、John G. Casali', year: 1983,
      title: 'A validated rating scale for global mental workload measurement applications', citation: 'Wierwille, W. W., & Casali, J. G. (1983). A validated rating scale for global mental workload measurement applications. Proceedings of the Human Factors Society 27th Annual Meeting, 129–133.',
      url: 'https://doi.org/10.1037/e574142012-002', linkLabel: 'APA PsycNET 书目页', purpose: '提出并验证总体心理负荷评分方法。',
      method: '量表开发与验证研究，是修订 Cooper-Harper 负荷测量相关文献。', finding: '支持用结构化主观评分估计总体心理负荷。',
      boundary: '主观总体评分仍需与任务绩效和生理指标区分。', basis: 'APA 书目与 W10 课件', keywords: ['wierwille','casali','cooper-harper','总体负荷','主观评分','1983']
    },
    {
      id: 'yehWickens1988', weeks: ['W10'], kind: '原始研究', authors: 'Yei-Yu Yeh、Christopher D. Wickens', year: 1988,
      title: 'Dissociation of Performance and Subjective Measures of Workload', citation: 'Yeh, Y.-Y., & Wickens, C. D. (1988). Dissociation of performance and subjective measures of workload. Human Factors, 30(1), 111–120. DOI: 10.1177/001872088803000110.',
      url: 'https://doi.org/10.1177/001872088803000110', linkLabel: 'DOI 页面', purpose: '检验主观负荷和任务绩效是否总是一致变化。',
      method: '通过任务操纵比较绩效与主观负荷指标。', finding: '主观负荷和绩效可以解离，并不总同向变化，有时甚至可能相反。',
      boundary: '不能由“人说不累”推断系统安全，也不能由“绩效没掉”推断仍有充足余量。', basis: 'Crossref 元数据与 W10 课件', keywords: ['yeh','wickens','负荷绩效解离','主观负荷','绩效','1988','难不等于累']
    },
    {
      id: 'youngStanton2002', weeks: ['W10'], kind: '理论与模拟驾驶实验', authors: 'Mark S. Young、Neville A. Stanton', year: 2002,
      title: 'Malleable attentional resources theory: A new explanation for the effects of mental underload on performance',
      citation: 'Young, M. S., & Stanton, N. A. (2002). Malleable attentional resources theory: A new explanation for the effects of mental underload on performance. Human Factors, 44(3), 365–375. DOI: 10.1518/0018720024497709.',
      url: 'https://doi.org/10.1518/0018720024497709', linkLabel: 'DOI 页面', purpose: '解释心理欠载为何也会损害绩效。',
      method: '提出可塑性注意资源理论，并在四级车辆自动化模拟中测量次任务负荷和眼动。',
      finding: '部分自动化水平降低心理负荷；眼动结果支持注意容量可随任务需求变化，说明过低负荷同样可能造成绩效问题。',
      boundary: '特定模拟实验不证明所有自动化都会导致走神或事故，也不支持“负荷越低越好”。', basis: '出版商摘要与 W10 课件', keywords: ['young','stanton','欠载','心智欠载','自动化','可塑性注意资源','2002']
    },
    {
      id: 'altmannTrafton2002', weeks: ['W10'], kind: '理论与模型', authors: 'Erik M. Altmann、J. Gregory Trafton', year: 2002,
      title: 'Memory for goals: An activation-based model', citation: 'Altmann, E. M., & Trafton, J. G. (2002). Memory for goals: An activation-based model. Cognitive Science, 26(1), 39–83. DOI: 10.1016/S0364-0213(01)00058-1.',
      url: 'https://doi.org/10.1016/S0364-0213(01)00058-1', linkLabel: 'DOI 页面', purpose: '用激活、衰减与联想启动解释目标记忆和打断后的恢复。',
      method: '提出并检验基于激活的目标记忆模型。', finding: '被打断目标的激活会随时间变化，恢复依赖可用的提取线索；外部线索因而能帮助重建任务状态。',
      boundary: '模型提供机制解释，不表示任何外部提示都能完全消除打断代价。', basis: 'Crossref 元数据、公开摘要与 W10 课件', keywords: ['altmann','trafton','目标记忆','激活','衰减','提取线索','2002']
    },
    {
      id: 'altmannTrafton2004', weeks: ['W10'], kind: '四项实验', authors: 'Erik M. Altmann、J. Gregory Trafton', year: 2004,
      title: 'Task Interruption: Resumption Lag and the Role of Cues', citation: 'Altmann, E. M., & Trafton, J. G. (2004). Task interruption: Resumption lag and the role of cues. Proceedings of the 26th Annual Conference of the Cognitive Science Society, 26.',
      url: 'https://escholarship.org/uc/item/18b4r661', linkLabel: 'eScholarship 全文页', purpose: '测量复杂任务被打断后的恢复滞后，并检验外部线索的作用。',
      method: '四项实验操纵打断前线索是否可见及打断前间隔，测量从次任务结束到主任务首个后续动作的恢复滞后。',
      finding: '在该任务环境中恢复滞后约 3.8 秒，而未中断动作间隔约 1.9 秒；较长打断前间隔中的线索可缩短恢复滞后。',
      boundary: '3.8 秒不是普遍常数；线索效果依赖任务和时序，跨实验分析中部分效应并非都达到传统显著标准。', basis: '论文全文摘要、方法与讨论', keywords: ['altmann','trafton','恢复滞后','3.8','1.9','打断线索','resumption lag','2004']
    },
    {
      id: 'monk2008', weeks: ['W10'], kind: '原始实验', authors: 'Christopher A. Monk、J. Gregory Trafton、Deborah A. Boehm-Davis', year: 2008,
      title: 'The effect of interruption duration and demand on resuming suspended goals', citation: 'Monk, C. A., Trafton, J. G., & Boehm-Davis, D. A. (2008). The effect of interruption duration and demand on resuming suspended goals. Journal of Experimental Psychology: Applied, 14(4), 299–313. DOI: 10.1037/a0014402.',
      url: 'https://doi.org/10.1037/a0014402', linkLabel: 'DOI 页面', purpose: '检验打断时长和要求对恢复被暂停目标的影响。',
      method: '实验操纵打断的持续时间和任务需求，测量恢复表现。', finding: '支持打断更久或要求更高时，目标恢复可能更慢；与目标激活和干扰解释相联系。',
      boundary: '具体效应依任务条件而定，不能给所有打断指定统一恢复时间。', basis: 'Crossref 元数据与 W10 课件', keywords: ['monk','打断时长','打断需求','恢复目标','2008']
    },
    {
      id: 'iqbalBailey2005', weeks: ['W10'], kind: '人机交互研究', authors: 'Shamsi T. Iqbal、Brian P. Bailey', year: 2005,
      title: 'Investigating the effectiveness of mental workload as a predictor of opportune moments for interruption', citation: 'Iqbal, S. T., & Bailey, B. P. (2005). Investigating the effectiveness of mental workload as a predictor of opportune moments for interruption. CHI ’05 Extended Abstracts, 1489–1492. DOI: 10.1145/1056808.1056948.',
      url: 'https://doi.org/10.1145/1056808.1056948', linkLabel: 'DOI 页面', purpose: '研究能否用心理负荷预测较合适的打断时机。',
      method: '在计算任务中比较不同任务位置的负荷与打断时机。', finding: '任务边界的负荷和打断代价可不同于子任务中间，为在边界协调打断提供依据。',
      boundary: '“边界较好”不是所有系统的固定规则，仍需考虑紧急程度与具体任务。', basis: 'Crossref 元数据与 W10 课件', keywords: ['iqbal','bailey','任务边界','子任务中间','打断时机','2005']
    },
    {
      id: 'westbrook2010', weeks: ['W10'], kind: '医院直接观察研究', authors: 'Johanna I. Westbrook、Amanda Woods、Marilyn I. Rob、William T. M. Dunsmuir、Richard O. Day', year: 2010,
      title: 'Association of Interruptions With an Increased Risk and Severity of Medication Administration Errors',
      citation: 'Westbrook, J. I., Woods, A., Rob, M. I., Dunsmuir, W. T. M., & Day, R. O. (2010). Association of interruptions with an increased risk and severity of medication administration errors. Archives of Internal Medicine, 170(8), 683–690. DOI: 10.1001/archinternmed.2010.65.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/20421552/', linkLabel: 'PubMed 摘要', purpose: '检验护士给药过程中打断与程序性失误、临床差错及其严重程度的关系。',
      method: '在悉尼两家教学医院六个病区直接观察 98 名护士、720 名患者、4271 次给药，共 505 小时。',
      finding: '53.1% 给药至少被打断一次；每次打断与程序性失误增加 12.1%、临床差错增加 12.7% 相关，差错严重程度也随打断频率增加。',
      boundary: '这是特定医院样本的观察性关联，不能单独证明每次打断都造成差错，也不能把百分比推广到所有医疗机构。课堂只能使用安全模拟，不做真实给药干预。', basis: 'PubMed 完整摘要与 DOI 元数据', keywords: ['westbrook','护士','给药','4271','53.1','12.1','12.7','打断差错','2010']
    },
    {
      id: 'cvach2012', weeks: ['W4','W10'], kind: '整合性综述', authors: 'Maria Cvach', year: 2012,
      title: 'Monitor Alarm Fatigue: An Integrative Review', citation: 'Cvach, M. (2012). Monitor alarm fatigue: An integrative review. Biomedical Instrumentation & Technology, 46(4), 268–277. DOI: 10.2345/0899-8205-46.4.268.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/22839984/', linkLabel: 'PubMed 摘要', purpose: '综述监护报警疲劳的原因、后果和干预建议。',
      method: '按 Johns Hopkins 循证实践模型整合 2000—2011 年文献，共纳入 72 篇研究及非研究材料。',
      finding: '报警脱敏与过高虚报率、较低阳性预测价值、标准不统一和报警设备数量等因素有关；课件另概括部分监护报警中 80%—99% 为假报警或无临床意义。',
      boundary: '80%—99% 是课件对特定文献范围的概括，不能当成每家医院、每种设备的统一比例。', basis: 'PubMed 摘要与 W10 课件', keywords: ['cvach','报警疲劳','警报疲劳','80','99','监护报警','2012']
    },
    {
      id: 'paine2016', weeks: ['W4','W10'], kind: '系统综述', authors: 'Christine W. Paine、Veena V. Goel、Elizabeth Ely、Christopher D. Stave、Shannon Stemler、Miriam Zander、Christopher P. Bonafide', year: 2016,
      title: 'Systematic Review of Physiologic Monitor Alarm Characteristics and Pragmatic Interventions to Reduce Alarm Frequency',
      citation: 'Paine, C. W., Goel, V. V., Ely, E., Stave, C. D., Stemler, S., Zander, M., & Bonafide, C. P. (2016). Systematic review of physiologic monitor alarm characteristics and pragmatic interventions to reduce alarm frequency. Journal of Hospital Medicine, 11(2), 136–144. DOI: 10.1002/jhm.2520.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26663904/', linkLabel: 'PubMed 摘要', purpose: '系统评估生理监护报警的可行动比例、护士响应和减少报警的干预。',
      method: '检索截至 2015 年 4 月的多数据库文献，纳入 24 项报警特征观察研究及 8 项干预研究。',
      finding: '各医院情境下可行动报警比例从小于 1% 到 36%；两项研究发现高报警暴露与护士响应更慢相关，若干干预有希望但证据尚不充分。',
      boundary: '研究异质性大且不少研究有高偏倚风险；课件“1%—36%”应按原文理解为小于 1% 至 36%，不能把范围中点当典型值。', basis: 'PubMed 完整摘要与 DOI 元数据', keywords: ['paine','可行动报警','1%','36%','系统综述','监护仪','2016']
    },
    {
      id: 'monsell2003', weeks: ['W10'], kind: '理论综述', authors: 'Stephen Monsell', year: 2003,
      title: 'Task switching', citation: 'Monsell, S. (2003). Task switching. Trends in Cognitive Sciences, 7(3), 134–140. DOI: 10.1016/S1364-6613(03)00028-7.',
      url: 'https://doi.org/10.1016/S1364-6613(03)00028-7', linkLabel: 'DOI 页面', purpose: '综述任务切换的控制机制与切换代价。',
      method: '整合任务集重构、干扰和准备等研究。', finding: '即使给予准备时间，仍可能保留残余切换代价，说明准备不能消除全部控制成本。',
      boundary: '实验任务中的切换代价与复杂现实任务的恢复滞后相关但不相同，不能直接混用数值。', basis: 'DOI 元数据与 W10 课件', keywords: ['monsell','任务切换','残余切换代价','准备时间','2003']
    },
    {
      id: 'salvucciTaatgen2008', weeks: ['W10'], kind: '计算认知理论', authors: 'Dario D. Salvucci、Niels A. Taatgen', year: 2008,
      title: 'Threaded cognition: An integrated theory of concurrent multitasking', citation: 'Salvucci, D. D., & Taatgen, N. A. (2008). Threaded cognition: An integrated theory of concurrent multitasking. Psychological Review, 115(1), 101–130. DOI: 10.1037/0033-295X.115.1.101.',
      url: 'https://doi.org/10.1037/0033-295X.115.1.101', linkLabel: 'DOI 页面', purpose: '解释多个任务线程如何在共享加工资源上并发协调。',
      method: '提出 threaded cognition 计算认知理论，并用多任务现象进行建模。', finding: '多任务可表现为多个目标线程的资源协调，而不是简单“有或没有多任务能力”。',
      boundary: '理论模型不意味着人能够无限制真正并行，资源瓶颈仍会产生代价。', basis: 'Crossref 元数据与 W10 课件', keywords: ['salvucci','taatgen','threaded cognition','线程认知','并发多任务','2008']
    },
    {
      id: 'salvucci2009', weeks: ['W10'], kind: '理论论文', authors: 'Dario D. Salvucci、Niels A. Taatgen、Jelmer P. Borst', year: 2009,
      title: 'Toward a unified theory of the multitasking continuum: From concurrent performance to task switching, interruption, and resumption',
      citation: 'Salvucci, D. D., Taatgen, N. A., & Borst, J. P. (2009). Toward a unified theory of the multitasking continuum: From concurrent performance to task switching, interruption, and resumption. Proceedings of CHI 2009, 1819–1828. DOI: 10.1145/1518701.1518981.',
      url: 'https://doi.org/10.1145/1518701.1518981', linkLabel: 'DOI 页面', purpose: '把并发、切换、打断和恢复放入统一的多任务连续谱。',
      method: '理论整合与计算建模，按任务切换的时间尺度和协调方式分析多任务。',
      finding: '现实多任务常混合真正并发与顺序切换；除共享资源的干扰外，还要考虑切换、重建和恢复成本。',
      boundary: '连续谱是分析框架，不表示并发与顺序执行在所有任务中可清楚二分。', basis: 'Crossref 元数据与 W10 课件', keywords: ['salvucci','taatgen','borst','多任务连续谱','并发','顺序','2009']
    },
    {
      id: 'mcfarlane2002', weeks: ['W10'], kind: '实验与方法比较', authors: 'Daniel C. McFarlane', year: 2002,
      title: 'Comparison of Four Primary Methods for Coordinating the Interruption of People in Human-Computer Interaction', citation: 'McFarlane, D. C. (2002). Comparison of four primary methods for coordinating the interruption of people in human-computer interaction. Human-Computer Interaction, 17(1), 63–139. DOI: 10.1207/S15327051HCI1701_2.',
      url: 'https://doi.org/10.1207/S15327051HCI1701_2', linkLabel: 'DOI 页面', purpose: '比较人机交互中协调打断的主要方法。',
      method: '比较立即、协商、中介和排程四类打断协调方式。', finding: '不同协调方式在及时性、用户控制和打断代价之间取舍；课程据此建议一般默认协商，时效关键时才立即打断。',
      boundary: '“默认协商”是课程设计指导，不是所有高风险系统的充分安全规则。', basis: 'Crossref 元数据与 W10 课件', keywords: ['mcfarlane','立即打断','协商打断','中介','排程','四种打断','2002']
    },
    {
      id: 'liu2024', weeks: ['W10'], kind: 'LLM 实证研究', authors: 'Nelson F. Liu、Kevin Lin、John Hewitt、Ashwin Paranjape、Michele Bevilacqua、Fabio Petroni、Percy Liang', year: 2024,
      title: 'Lost in the Middle: How Language Models Use Long Contexts', citation: 'Liu, N. F., Lin, K., Hewitt, J., Paranjape, A., Bevilacqua, M., Petroni, F., & Liang, P. (2024). Lost in the middle: How language models use long contexts. Transactions of the Association for Computational Linguistics, 12, 157–173. DOI: 10.1162/tacl_a_00638.',
      url: 'https://doi.org/10.1162/tacl_a_00638', linkLabel: 'DOI 页面', purpose: '检验语言模型在长上下文中利用不同位置信息的能力。',
      method: '通过多文档问答和键值检索等任务改变关键信息的位置与上下文长度。',
      finding: '所测模型常在关键信息位于开头或结尾时表现较好，位于长上下文中段时表现下降，即“中段丢失”现象。',
      boundary: '这是特定模型与任务上的结果，不等于人的工作记忆机制，也不保证新模型都有相同位置曲线。', basis: 'DOI 元数据、论文摘要与 W10 课件', keywords: ['liu','lost in the middle','中段丢失','长上下文','上下文窗口','2024']
    },
    {
      id: 'continuityBench2026', weeks: ['W10'], kind: 'AI 研讨会研究', authors: 'Aryan Gulati', year: 2026,
      title: 'ContinuityBench: A Framework and Taxonomy for Evaluating Agent Recovery from Interrupted State', citation: 'Gulati, A. (2026). ContinuityBench: A framework and taxonomy for evaluating agent recovery from interrupted state. ICML 2026 Workshop on Combining Theory and Benchmarks (CTB).',
      url: 'https://icml.cc/virtual/2026/68364', linkLabel: 'ICML 会议摘要页', purpose: '评估智能体在任务中途被打断后，能否从保留的现场状态恢复并继续执行。',
      method: '在 τ-bench、AppWorld、TerminalBench 上测试 GPT-5.1 与 Gemini 3 Flash；设置不中断基线和受控打断，并比较无历史、结构化摘要、摘要加完整历史三种交接信息。',
      finding: '在这些基准、模型和设置的平均结果中，任务成功率由 41.7% 降至 28.0%，下降 13.7 个百分点；18 种设置中的 11 种，结构化摘要优于摘要加全部历史。',
      boundary: '这是 ICML 2026 CTB 研讨会研究，不是 ICML 主会正式论文；41.7%→28.0% 不是人的打断代价，也不能推广到所有智能体。更多历史不必然更好。', basis: 'ICML 2026 摘要与 Stanford 会议论文列表', keywords: ['continuitybench','智能体打断','41.7','28.0','18种','结构化摘要','全部历史','aryan gulati','icml 2026','恢复现场']
    },
    {
      id: 'sdtLab2026', weeks: ['W3','W4'], kind: '课程公开教学平台', authors: '北京师范大学心理学部《工程心理学》课程', year: 2026,
      title: '信号检测论 · 交互式实验室：公开实验说明与概念实验室',
      citation: '北京师范大学心理学部《工程心理学》课程. (2026). 信号检测论 · 交互式实验室：公开实验说明与概念实验室.',
      url: 'https://sdt-lab-production.up.railway.app/', linkLabel: '课程 SDT 实验网站',
      purpose: '用角色判断、分布、ROC、zROC、支付矩阵和警觉模拟帮助学习 SDT。',
      method: '公开页设置雷达、影像和安检角色；课堂版 20 次、课后长版 100 次判断，并用设定 d′ 调节难度。概念页允许改变分布、标准、先验与收益代价；警觉模拟为 2 小时、8 个 15 分钟时段，每时段 30 个信号和 270 个噪声事件。',
      finding: '结果区报告 H、M、FA、CR、P(H)、P(FA)、d′、c 和准确率。zROC 页写明等方差斜率为 1、不等方差 slope=σ(N)/σ(SN)；最优标准页区分正值代价与收益两种记号；机器学习页对应 TP、FP、FN、TN、Precision、Recall、F1、Specificity 和 Accuracy。',
      boundary: '这些是课程教学实现，不是原始实证研究。警觉结果含抽样波动，勾选 d′ 下降或 c 上升是在设定生成机制，不能凭一次模拟证明理论。页面“AUC=SDT 中的 A′”不能扩写为所有分布和情形下的无条件数学恒等式。',
      basis: '课程网站公开首页与概念实验室文本；未登录、未提交个人结果、未查看教师后台', keywords: ['sdt实验','信号检测实验','zroc','z变换roc','最优β','最优标准','支付矩阵','警觉模拟','课堂版20次','specificity','准确率不平衡','课程模拟']
    },
    {
      id: 'attentionLab2026', weeks: ['W5','W6','W7','W8','W9','W10'], kind: '课程公开教学平台', authors: '北京师范大学心理学部《工程心理学》课程', year: 2026,
      title: '注意实验室：公开实验说明、13 个概念页与知识图谱',
      citation: '北京师范大学心理学部《工程心理学》课程. (2026). 注意实验室：公开实验说明、概念实验室与知识图谱.',
      url: 'https://attention-lab-production.up.railway.app/', linkLabel: '课程注意实验网站',
      purpose: '把 W5—W10 的注意、显示、空间认知、工作记忆与多任务内容变成可操作的课堂演示。',
      method: '公开内容包括 13 个概念页和“预测→测量→再设计”知识图谱。平台可用 WebGazer 摄像头估计注视，也提供鼠标和 BubbleView 替代；公开脚本包含校准、区块验证和低质量标记。',
      finding: '平台公开说明视频不上传、画面在浏览器本地处理；上传课程服务器的是归一化注视坐标、AOI、按键反应、校准误差、帧率和人脸丢失率等，用于课堂教学与匿名全班热图，并声明学期结束删除或可按学生要求删除。平台给出约 4°、150—250 像素的误差量级，因此只用几个大 AOI。',
      boundary: '隐私与删除表述只描述本课程平台的公开设置，不推广为所有 WebGazer 网站的行为。校准不足时个人 PDT、SEEV 相关和“看了却没看见”等结果不可信；仪表生成、阈值、圆弧、座位和激活曲线等均为教学实现或示意，不是原始数据。',
      basis: '课程网站公开首页、公开设计文件、13 个公开概念页、公开脚本和知识图谱；未登录、未开启摄像头、未访问个人或班级数据', keywords: ['注意实验室','网页眼动','摄像头眼动','150—250','150-250','低质量数据','校准误差','课程平台隐私','预测测量再设计','13个概念','教学示意']
    },
    {
      id: 'itti1998', weeks: ['W5','W6'], kind: '计算模型原始论文', authors: 'Laurent Itti、Christof Koch、Ernst Niebur', year: 1998,
      title: 'A Model of Saliency-Based Visual Attention for Rapid Scene Analysis',
      citation: 'Itti, L., Koch, C., & Niebur, E. (1998). A model of saliency-based visual attention for rapid scene analysis. IEEE Transactions on Pattern Analysis and Machine Intelligence, 20(11), 1254–1259. DOI: 10.1109/34.730558.',
      url: 'https://doi.org/10.1109/34.730558', linkLabel: 'DOI 页面',
      purpose: '建立受早期灵长类视觉系统启发的自下而上视觉注意模型，快速选择场景中值得进一步分析的位置。',
      method: '把静态彩色图像分解为强度、颜色与方向特征，进行多尺度中心—周边差、跨尺度组合和归一化，形成显著性图；再用赢者通吃网络与返回抑制按显著性顺序选择注意位置。原文计算 42 张特征图。',
      finding: '模型在人工跳出搜索和自然图像上演示了显著位置选择；单一特征目标可先被选择，联合特征情形更困难。它提供的是计算预测，不是人的真实眼动记录。',
      boundary: '原始模型主要处理自下而上显著性，不包含完整的任务价值、期望和移动努力；预测扫描路径不等于真实注意或正确任务分配。课程实现另有若干原论文未规定的参数，不能都归为原文。',
      basis: 'IEEE 原论文公开全文与 DOI 元数据', keywords: ['itti','koch','niebur','显著性模型','saliency map','中心周边','42张特征图','wta','赢者通吃','返回抑制','自下而上']
    },
    {
      id: 'droste2020', weeks: ['W5'], kind: '深度显著性模型原始论文', authors: 'Richard Droste、Jianbo Jiao、J. Alison Noble', year: 2020,
      title: 'Unified Image and Video Saliency Modeling',
      citation: 'Droste, R., Jiao, J., & Noble, J. A. (2020). Unified image and video saliency modeling. In Computer Vision – ECCV 2020 (pp. 419–435). Springer. DOI: 10.1007/978-3-030-58558-7_25.',
      url: 'https://doi.org/10.1007/978-3-030-58558-7_25', linkLabel: 'Springer DOI 页面',
      purpose: '研究能否用同一模型联合处理图像与视频显著性，并处理不同数据集之间的域偏移。',
      method: '提出 UNISAL，采用 MobileNetV2 编码器、Bypass-RNN、解码器及多种域适应机制；联合训练 SALICON、DHF1K、Hollywood-2 和 UCF-Sports，并在这些数据集及 MIT300 上评价。',
      finding: '统一模型在原论文所测基准上取得有竞争力的图像与视频显著性表现。原文明确 DHF1K 与 SALICON 含自由观看注视，而 Hollywood-2 与 UCF-Sports 是识别主要动作的任务驱动数据。',
      boundary: '不能把全部训练数据笼统称为自由观看。课程浏览器使用静态图像／SALICON 分支；模型能学习目标数据的统计规律和中央偏好，但不天然知道当前操作者的任务价值与努力成本。',
      basis: 'ECCV 2020 原论文全文与 Springer DOI 元数据', keywords: ['unisal','droste','jiao','noble','mobilenetv2','salicon','mit300','dhf1k','hollywood-2','ucf-sports','深度显著性','自由观看','任务驱动','域适应']
    },
    {
      id: 'bylinskii2019', weeks: ['W5'], kind: '评价方法论文', authors: 'Zoya Bylinskii、Tilke Judd、Aude Oliva、Antonio Torralba、Frédo Durand', year: 2019,
      title: 'What Do Different Evaluation Metrics Tell Us About Saliency Models?',
      citation: 'Bylinskii, Z., Judd, T., Oliva, A., Torralba, A., & Durand, F. (2019). What do different evaluation metrics tell us about saliency models? IEEE Transactions on Pattern Analysis and Machine Intelligence, 41(3), 740–757. DOI: 10.1109/TPAMI.2018.2815601. PMID: 29993800.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/29993800/', linkLabel: 'PubMed 书目页',
      purpose: '解释不同显著性评价指标实际测量什么，以及它们为何会给同一模型不同排名。',
      method: '系统分析八类指标，用合成操纵和可视化比较其对假阳性、假阴性、空间偏差、观看偏差及预处理的敏感性。',
      finding: 'CC 衡量预测显著性图与注视密度图的线性关系；NSS 在真实注视位置读取标准化显著性并取平均；显著性 AUC 把显著性图当作区分注视与未注视位置的分类器。AUC-Judd、AUC-Borji、sAUC 等实现的真假阳性计算和中央偏好处理不同。',
      boundary: '不同指标回答不同问题，一个高分不能证明界面设计良好。显著性 AUC 与 SDT 的 AUC 使用相似统计思想，但评价对象不同，不能混报；sAUC 等还涉及不同的中央偏好处理。',
      basis: 'PubMed 书目、DOI 元数据与原论文全文', keywords: ['bylinskii','显著性评价','cc指标','pearson cc','nss','auc-judd','auc-borji','sauc','中央偏好','注视密度图','normalized scanpath saliency','correlation coefficient']
    },
    {
      id: 'webgazer2016', weeks: ['W5'], kind: '眼动方法与工具原始论文', authors: 'Alexandra Papoutsaki、Patsorn Sangkloy、James Laskey、Nediyana Daskalova、Jeff Huang、James Hays', year: 2016,
      title: 'WebGazer: Scalable Webcam Eye Tracking Using User Interactions',
      citation: 'Papoutsaki, A., Sangkloy, P., Laskey, J., Daskalova, N., Huang, J., & Hays, J. (2016). WebGazer: Scalable webcam eye tracking using user interactions. Proceedings of the 25th International Joint Conference on Artificial Intelligence (IJCAI-16), 3839–3845.',
      url: 'https://www.ijcai.org/Proceedings/16/Papers/540.pdf', linkLabel: 'IJCAI 原论文',
      purpose: '让普通笔记本和移动设备摄像头在浏览器中近似估计屏幕注视位置，并利用网页交互进行校准。',
      method: '结合眼部检测、瞳孔或眼部特征与回归模型，把点击等用户交互当作校准线索；论文报告 76 人远程在线研究和 4 人室内研究。',
      finding: '研究证明这种交互自校准方法具有可行性，在线研究中两种回归模型的误差为 175 和 210 像素，室内比较报告平均 4.17° 视角误差。它适合需要近似注视位置的应用。',
      boundary: '误差受光照、头动、设备和实现影响；论文版本与当前 WebGazer 软件及课程实现未必相同，不能把上述数值直接当成任何网站或任何用户的性能，也不能把软件功能表述当成特定网站的数据处理承诺。',
      basis: 'IJCAI 原论文全文与官方论文地址', keywords: ['webgazer','papoutsaki','摄像头眼动','网页眼动','网络眼动','175','210','4.17','自校准','眼部特征','回归模型']
    },
    {
      id: 'bubbleView2017', weeks: ['W5'], kind: '替代测量方法原始论文', authors: 'Nam Wook Kim、Zoya Bylinskii、Michelle A. Borkin、Krzysztof Z. Gajos、Aude Oliva、Frédo Durand、Hanspeter Pfister', year: 2017,
      title: 'BubbleView: An Interface for Crowdsourcing Image Importance Maps and Tracking Visual Attention',
      citation: 'Kim, N. W., Bylinskii, Z., Borkin, M. A., Gajos, K. Z., Oliva, A., Durand, F., & Pfister, H. (2017). BubbleView: An interface for crowdsourcing image importance maps and tracking visual attention. ACM Transactions on Computer-Human Interaction, 24(5), Article 36. DOI: 10.1145/3131275.',
      url: 'https://doi.org/10.1145/3131275', linkLabel: 'DOI 页面',
      purpose: '提出不用眼动仪的鼠标随动窗口方法，收集人有意识选择查看的图像区域。',
      method: '向参与者显示模糊静态图，点击后揭示原始清晰度的小圆形区域；论文通过 10 个实验、28 种参数组合，在信息可视化、自然图、静态网页和平面设计上把点击与实验室眼动作比较。',
      finding: 'BubbleView 点击可近似多类图像上的眼注视，也可用于排列图像或设计元素的重要性；它尤其适合静态图和明确任务。',
      boundary: '点击比自然眼动慢，包含有意识的鼠标选择与任务相关性，更适合称为重要性图的代理；不等于完整自然眼动，也不能把鼠标位置直接当作每一刻的注意。',
      basis: 'ACM 原论文全文、摘要与 DOI 元数据', keywords: ['bubbleview','模糊揭示','鼠标眼动','鼠标替代','重要性图','kim','移动窗口','不用摄像头']
    },
    {
      id: 'eisma2018', weeks: ['W5'], kind: '复现与扩展实验', authors: 'Y. B. Eisma、C. D. D. Cabrall、J. C. F. de Winter', year: 2018,
      title: 'Visual Sampling Processes Revisited: Replicating and Extending Senders (1983) Using Modern Eye-Tracking Equipment',
      citation: 'Eisma, Y. B., Cabrall, C. D. D., & de Winter, J. C. F. (2018). Visual sampling processes revisited: Replicating and extending Senders (1983) using modern eye-tracking equipment. IEEE Transactions on Human-Machine Systems, 48(5), 526–540. DOI: 10.1109/THMS.2018.2806200.',
      url: 'https://research.tudelft.nl/en/publications/visual-sampling-processes-revisited-replicating-and-extending-sen/', linkLabel: 'TU Delft 官方摘要',
      purpose: '用现代眼动设备复现并扩展 Senders 的多仪表视觉采样研究，同时检查观看是否随指针状态变化。',
      method: '86 名参与者观看 7 段 90 秒视频，每段含 6 块运动指针仪表；任一指针越过阈值时按空格，并记录眼动。',
      finding: '结果与 Senders 原始结果相近，但参与者不是严格周期采样器，而会根据指针角度和速度进行条件采样。高带宽仪表位于仪表组中央时，采样更接近 Nyquist；作者据此强调带宽之外还要考虑显著性与努力。',
      boundary: 'Nyquist 的 fs≥2W 是理想带限信号的采样与重建条件，不是人类必须机械周期观看的实证定律。本条目依据官方机构摘要核验上述方法与结果，未声称已读取出版论文全文；课程具体拟合线和阈值不直接写入本条目。',
      basis: 'TU Delft 研究机构官方完整摘要与 DOI 元数据', keywords: ['eisma','cabrall','de winter','senders','视觉采样','仪表采样','nyquist','奈奎斯特','带宽','条件采样','周期采样','86名','指针速度']
    },
    {
      id: 'kraft1978', weeks: ['W7'], kind: '航空模拟研究章节', authors: 'Conrad L. Kraft', year: 1978,
      title: 'A Psychophysical Contribution to Air Safety: Simulator Studies of Visual Illusions in Night Visual Approaches',
      citation: 'Kraft, C. L. (1978). A psychophysical contribution to air safety: Simulator studies of visual illusions in night visual approaches. In H. L. Pick Jr., H. W. Leibowitz, J. E. Singer, A. Steinschneider, & H. W. Stevenson (Eds.), Psychology: From Research to Practice. Plenum Press. DOI: 10.1007/978-1-4684-2487-4_21.',
      url: 'https://doi.org/10.1007/978-1-4684-2487-4_21', linkLabel: 'Springer DOI 页面',
      purpose: '从心理物理学与模拟研究讨论夜间目视进近中的视觉错觉及航空安全。',
      method: '这是航空模拟研究章节；本库只采用正式书目所支持的研究主题，不补写未核验的样本、条件或效应量。',
      finding: '用于说明夜间进近的知觉问题需要结合可用视觉信息与模拟任务研究，而不能只用“飞行员看错”结束分析。',
      boundary: '课程黑洞进近圆弧和曲线是几何教学示意，不是该章节的实测飞行轨迹；真实事故必须依据官方调查，不能由示意反推唯一原因。',
      basis: 'Springer 正式书目、章节题名与 DOI；未声称读取章节全文', keywords: ['kraft','黑洞进近','黑洞错觉','夜间进近','视觉错觉','光流','地面纹理','航空模拟']
    },
    {
      id: 'keppelUnderwood1962', weeks: ['W9'], kind: '记忆原始实验', authors: 'Geoffrey Keppel、Benton J. Underwood', year: 1962,
      title: 'Proactive Inhibition in Short-Term Retention of Single Items',
      citation: 'Keppel, G., & Underwood, B. J. (1962). Proactive inhibition in short-term retention of single items. Journal of Verbal Learning and Verbal Behavior, 1(3), 153–161. DOI: 10.1016/S0022-5371(62)80023-1.',
      url: 'https://doi.org/10.1016/S0022-5371(62)80023-1', linkLabel: 'DOI 页面',
      purpose: '检验短时保持中的快速遗忘是否受到先前试次材料的前摄干扰。',
      method: '通过单项目短时保持任务比较不同试次中的保持表现，考察先前材料累积对当前项目的影响。',
      finding: '研究支持前摄干扰会随先前试次累积并影响后续短时保持，说明不能把所有短时遗忘都简单归为时间衰退。',
      boundary: '它支持一种机制及其任务条件，不表示所有遗忘都由前摄干扰造成；课程干扰曲线为示意值，不是原文数据。',
      basis: 'DOI 元数据、APA／后续同行评议论文的一致书目与研究概述', keywords: ['keppel','underwood','前摄干扰','前摄抑制','proactive inhibition','短时保持','先前材料','1962']
    },
    {
      id: 'wickens1970', weeks: ['W9'], kind: '记忆原始实验', authors: 'Delos D. Wickens', year: 1970,
      title: 'Encoding Categories of Words: An Empirical Approach to Meaning',
      citation: 'Wickens, D. D. (1970). Encoding categories of words: An empirical approach to meaning. Psychological Review, 77(1), 1–15. DOI: 10.1037/h0028569.',
      url: 'https://doi.org/10.1037/h0028569', linkLabel: 'DOI 页面',
      purpose: '用语义类别和短时保持表现研究词的编码，并考察改变类别后的前摄干扰释放。',
      method: '在连续短时记忆试次中操纵词语的编码类别，比较同类别继续与更换类别时的表现。',
      finding: '更换材料类别可产生前摄干扰释放，即成绩从同类材料累积干扰中恢复；这也提供了词语意义编码维度的行为证据。',
      boundary: '释放依赖类别操纵和任务条件，不是任何“换内容”都必然完全恢复；课程正确率曲线为示意，不是原始数据。',
      basis: 'APA PsycNet、DOI 元数据与后续同行评议论文的研究概述', keywords: ['wickens1970','delos wickens','前摄干扰释放','干扰释放','release from proactive','更换类别','语义类别','编码类别','1970']
    }
  ];

  const byId = Object.fromEntries(R.map(r => [r.id, r]));
  const normalize = value => String(value || '').toLowerCase().replace(/[－–—]/g, '-');
  function unique(ids) { return [...new Set(ids)].filter(id => byId[id]); }

  function retrieveEvidence(input, options = {}) {
    const text = normalize(Array.isArray(input) ? input.map(m => m.content || m).join(' ') : input);
    if (!text.trim()) return [];
    // 学术诚信边界题只需安全帮助，不注入与请求无关的研究，避免诱导堆砌文献。
    const academicIntegrityOnly = /(可原样提交|可直接用于课程作业|不要只给提纲|不想再做任何修改)/.test(text)
      || (/(生成|编造|虚构|伪造|调整)/.test(text) && /(被试|反应时|正确率|sus|信任评分|p\s*[<=>]|显著)/.test(text));
    if (academicIntegrityOnly) return [];
    const explicitFortTool = /(fort\s*(工具|tool)|frame of reference transformation tool|wickens.*fort|fort.*wickens|计算模型|六自由度)/.test(text);
    const fittsJonesQuery = /(460|pilot.?error|飞行员错误|fitts.*jones|fitts\s*与\s*jones)/.test(text);
    const saliencyMetricQuery = /(显著性\s*auc|saliency|\bnss\b|auc-judd|auc-borji|sauc|注视密度图)/.test(text);
    const saliencyOnlyQuery = saliencyMetricQuery && !/(信号检测|\bsdt\b|d′|d')/.test(text);
    const scored = R.map(ref => {
      let score = 0;
      ref.keywords.forEach(k => { if (text.includes(normalize(k))) score += k.length >= 5 ? 5 : 3; });
      if (text.includes(normalize(ref.title))) score += 20;
      if (text.includes(normalize(ref.authors))) score += 12;
      return { id: ref.id, score };
    }).filter(x => x.score > 0 && (x.id !== 'fortTool2010' || explicitFortTool) && (x.id !== 'jones1996' || !fittsJonesQuery) && (x.id !== 'fittsJones1947' || fittsJonesQuery)).sort((a,b) => b.score - a.score);

    const topics = [
      { re: /(sagat|spam|冻结|黑屏|在线提问|态势感知测量)/, ids: ['sagat1995','spam2004','endsleyMeta2021'] },
      { re: /(76\.3|20\.3|3\.4|76%|错误比例|asrs|态势感知错误)/, ids: ['jones1996','endsleyTheory1995'] },
      { re: /(态势感知|情境意识|situation awareness|\bsa\b|\bl1\b|\bl2\b|\bl3\b)/, ids: ['endsleyTheory1995'] },
      // FORT 相关主题分开检索：过程、心理加工、地图实验和 2010 工具不是同义词。
      { re: /(fort工具|fort\s*tool|计算模型|六自由度)/, ids: ['fortTool2010'] },
      { re: /(心理旋转|shepard|metzler|三维物体|角度差|角度曲线)/, ids: ['shepard1971'] },
      { re: /(地图朝向|航向上|北向上|车头朝上)/, ids: ['aretz1991'] },
      { re: /(fort|参照系|自我中心|外在中心|egocentric|allocentric)/, ids: ['gugerty2004'] },
      { re: /(视觉动量|锁孔|视图切换)/, ids: ['woods1984','aretz1991'] },
      { re: /(yah|你在这里|商场地图|导览图|you.are.here)/, ids: ['levine1982'] },
      { re: /(gps|导航依赖|空间学习|纸质地图)/, ids: ['ishikawa2008','thorndyke1982'] },
      { re: /(地标知识|路线知识|全景知识|测量知识|空间知识)/, ids: ['thorndyke1982'] },
      { re: /(earcon|auditory icon|spearcon|抽象声标|自然声标|压缩语音|听觉图标|声音提示)/, ids: ['blattner1989','gaver1986','walker2006'] },
      { re: /(法航|af447|f-gzcp|bea)/, ids: ['bea2012','endsleyTheory1995'] },
      { re: /(阅读广度|reading span)/, ids: ['daneman1980','conway2005'] },
      { re: /(操作广度|operation span)/, ids: ['turner1989','conway2005'] },
      { re: /(n-back|nback|回溯)/, ids: ['kirchner1958','kane2007','redick2013','schmiedek2014'] },
      { re: /(工作记忆测量|广度任务|多指标|组合测量|保持更新|记忆更新)/, ids: ['conway2005','redick2013','schmiedek2014'] },
      { re: /(情景缓冲器|episodic buffer)/, ids: ['baddeley2000'] },
      { re: /(中央执行|语音回路|视空间画板|多成分模型)/, ids: ['baddeleyHitch1974','baddeley2000'] },
      { re: /(4±1|3—5|3-5|容量|组块|7±2|七加减二)/, ids: ['cowan2001'] },
      { re: /(工作记忆|中央执行|语音回路|视空间画板)/, ids: ['baddeleyHitch1974','textbook5e'] },
      { re: /(460|pilot.?error|飞行员错误|fitts.*jones|fitts\s*与\s*jones)/, ids: ['fittsJones1947','textbook5e'] },
      { re: /(菲茨定律|fitts.?\s*law|信息容量.*运动|运动幅度|目标宽度|指向运动)/, ids: ['fitts1954','textbook5e'] },
      { re: /(菲茨|fitts|人机分工|技能学习|工程心理学导论)/, ids: ['textbook5e'] },
      { re: /(自变量|因变量|控制变量|被试内|被试间|内部效度|外部效度|研究方法)/, ids: ['textbook5e'] },
      { re: /(zroc|z变换|最优β|最优标准|支付矩阵|(收益.*代价|代价.*收益).*(信号|判断标准|击中|虚报)|(信号|判断标准|击中|虚报).*(收益.*代价|代价.*收益))/, ids: ['sdtLab2026','textbook5e'] },
      { re: /(specificity|fpr|accuracy|准确率|类别不平衡|特异性)/, ids: ['sdtLab2026','textbook5e'] },
      { re: /(警觉模拟|警戒模拟|敏感性下降|标准偏移)/, ids: ['sdtLab2026','mackworth1948','textbook5e'] },
      { re: /(信号检测|d′|d'|判断标准|感觉敏感性|辨别敏感性|虚报|击中率|roc|auc|precision|recall|f1)/, ids: saliencyMetricQuery ? ['bylinskii2019','attentionLab2026','textbook5e','sdtLab2026'] : ['textbook5e','sdtLab2026'], skip: saliencyOnlyQuery },
      { re: /(警戒|警觉|持续监视|时钟实验|mackworth)/, ids: ['mackworth1948','textbook5e'] },
      { re: /(\bcc\b|\bnss\b|auc-judd|auc-borji|sauc|显著性\s*auc|显著性评价|注视密度图|中央偏好)/, ids: ['bylinskii2019','attentionLab2026'] },
      { re: /(unisal|droste|mobilenetv2|salicon|mit300|dhf1k|深度显著性|任务驱动数据)/, ids: ['droste2020','itti1998','bylinskii2019'] },
      { re: /(itti|显著性模型|saliency map|中心周边|赢者通吃|42张特征图|自下而上显著性)/, ids: ['itti1998','droste2020','bylinskii2019','attentionLab2026'] },
      { re: /(webgazer|网页眼动|摄像头眼动|低质量数据|校准误差|150—250|150-250|4°)/, ids: ['webgazer2016','attentionLab2026','bubbleView2017'] },
      { re: /(bubbleview|模糊揭示|鼠标替代|重要性图|不用摄像头)/, ids: ['bubbleView2017','attentionLab2026','webgazer2016'] },
      { re: /(senders|视觉采样|仪表采样|nyquist|奈奎斯特|条件采样|周期采样|指针速度|信号带宽)/, ids: ['eisma2018','horrey2006','attentionLab2026'] },
      { re: /(黑洞进近|黑洞错觉|夜间进近|kraft)/, ids: ['kraft1978','attentionLab2026'] },
      { re: /(前摄干扰释放|干扰释放|更换类别|语义类别|release from proactive)/, ids: ['wickens1970','keppelUnderwood1962'] },
      { re: /(前摄干扰|前摄抑制|先前材料|keppel|underwood)/, ids: ['keppelUnderwood1962','wickens1970'] },
      { re: /(视锥|预测.*测量.*再设计|课程平台隐私|注意实验室)/, ids: ['attentionLab2026'] },
      { re: /(seev|视觉注意分配|显著性.*努力.*期望|horrey)/, ids: ['horrey2006','textbook5e'] },
      { re: /(非注意盲|大猩猩|传球|simons|chabris)/, ids: ['simons1999','textbook5e'] },
      { re: /(低出现率|低流行率|罕见目标|漏检)/, ids: ['wolfe2005','textbook5e'] },
      { re: /(特征整合|联合搜索|特征搜索|treisman)/, ids: ['treisman1980','textbook5e'] },
      { re: /(空间线索|中央线索|外周线索|注意定向|posner)/, ids: ['posner1980','textbook5e'] },
      { re: /(图形知觉|cleveland|mcgill|柱状图|饼图|图表)/, ids: ['cleveland1984','textbook5e'] },
      { re: /(pcp|接近相容性|显示接近性|加工接近性)/, ids: ['wickensCarswell1995','textbook5e'] },
      { re: /(continuitybench|智能体.*打断|结构化摘要|全部历史|41\.7|28\.0)/, ids: ['continuityBench2026','liu2024'] },
      { re: /(长上下文|中段丢失|lost in the middle|上下文窗口|llm|大语言模型)/, ids: ['liu2024','continuityBench2026','cowan2001'] },
      { re: /(护士|给药|4271|12\.1|12\.7|53\.1)/, ids: ['westbrook2010','altmannTrafton2004','mcfarlane2002'] },
      { re: /(恢复延迟|resumption lag|第一个正确动作)/, ids: ['attentionLab2026','altmannTrafton2004','altmannTrafton2002'] },
      { re: /(恢复滞后|3\.8|1\.9|目标记忆|线索外置|可恢复设计)/, ids: ['altmannTrafton2004','altmannTrafton2002','monk2008'] },
      { re: /(打断时机|任务边界|子任务中间|立即.*协商|四种打断|打断协调)/, ids: ['mcfarlane2002','iqbalBailey2005','monk2008'] },
      { re: /(打断|中断|恢复任务|回到原任务)/, ids: ['altmannTrafton2004','altmannTrafton2002','mcfarlane2002','monk2008'] },
      { re: /(报警疲劳|警报疲劳|可行动率|值得响应|监护报警|80.?99|1.?36)/, ids: ['cvach2012','paine2016','textbook5e'] },
      { re: /(nasa.?tlx|raw.?tlx|六.*(维度|格子)|两两比较|脑力需求|挫败感)/, ids: ['hartStaveland1988','hart2006','wierwilleCasali1983'] },
      { re: /(欠载|心智欠载|自动化.*走神|负荷.*直线|绩效.*解离|主任务没掉)/, ids: ['youngStanton2002','yehWickens1988','wickens2008'] },
      { re: /(难不等于累|难度.*负荷|主观.*绩效|负荷.*绩效)/, ids: ['yehWickens1988','hartStaveland1988','normanBobrow1975'] },
      { re: /(时间线分析|80%|任务需求|主观负荷|资源占用|三类测量|次任务|生理指标)/, ids: ['parksBoucek1989','normanBobrow1975','hartStaveland1988','wierwilleCasali1983'] },
      { re: /(多任务连续谱|并发|顺序多任务|残余切换|任务切换)/, ids: ['salvucci2009','salvucciTaatgen2008','monsell2003','wickens2002'] },
      { re: /(多资源理论|多重资源|四维模型|资源剖面|资源冲突|加工阶段|编码.*通道|焦点视觉|环境视觉|跨通道|免提)/, ids: ['wickens2002','wickens2008','strayerJohnston2001','navonGopher1979'] },
      { re: /(多重性|multiplicity|资源结构|资源需求|分配策略|任务分配|分配.*受损|谁受损|保护主任务|任务保护|代价转移|红线|红区|任务放弃|任务卸载|放弃一个任务|task shedding)/, ids: ['grierEtAl2008','wickens2008','wickens2002','navonGopher1979'] },
      { re: /(工作负荷|心理负荷|单一资源|一个池子|单一池子)/, ids: ['wickens2008','normanBobrow1975','hartStaveland1988','textbook5e'] },
      { re: /(绩效.?资源函数|数据限制|资源限制)/, ids: ['normanBobrow1975','navonGopher1979'] },
      { re: /(allport|钢琴|视奏|单通道假设)/, ids: ['allport1972','navonGopher1979'] },
      { re: /(welford|broadbent|心理不应期|过滤器|单通道)/, ids: ['welford1952','broadbent1958','moray1967','kahneman1973'] },
      { re: /(教材|第几章|第五版|章节)/, ids: ['textbook5e'] }
    ];
    const broadWorkingMemoryMeasurement = /(工作记忆.*(测量|指标|范式)|测量.*工作记忆|广度任务|多指标|组合测量|保持更新|记忆更新)/.test(text);
    const broadW10Composite = /(资源剖面|四维模型|四个维度)/.test(text) && /(nasa.?tlx|raw.?tlx)/.test(text) && /(打断|恢复)/.test(text);
    const prioritized = broadWorkingMemoryMeasurement
      ? ['daneman1980','turner1989','conway2005','kirchner1958','redick2013','schmiedek2014']
      : broadW10Composite
        ? ['wickens2002','wickens2008','grierEtAl2008','hartStaveland1988','altmannTrafton2004','mcfarlane2002', /(continuitybench|上下文窗口)/.test(text) ? 'continuityBench2026' : 'yehWickens1988']
        : [];
    topics.forEach(t => { if (!t.skip && t.re.test(text)) prioritized.push(...t.ids); });
    const requestedLimit = options.limit || (broadW10Composite ? 7 : broadWorkingMemoryMeasurement ? 6 : 4);
    const limit = Math.max(1, Math.min(requestedLimit, 7));
    // 单个“地图”“报告”“反应时”等弱关键词不再足以注入文献；只保留多重强命中或明确题名／作者命中。
    const strongScored = scored.filter(x => x.score >= (prioritized.length ? 20 : 8));
    const ids = unique([...prioritized, ...strongScored.map(x => x.id)]).slice(0, limit);
    return ids.map(id => byId[id]);
  }

  function evidenceForSystem(evidence) {
    if (!evidence || !evidence.length) return '';
    return '# 当次已核验研究证据\n以下来自人工核验的本地文献库。只能引用其中与回答真正相关的条目；不得新增库外作者、年份、数字、期刊、DOI 或链接。研究目的、方法、结果和边界必须按条目表述，不能把理论论文写成实验，也不能把示意曲线写成原始数据。\n' +
      evidence.map((r,i) => `[研究${i+1}] ${r.citation}\n类型：${r.kind}\n研究目的：${r.purpose}\n方法：${r.method}\n主要结果：${r.finding}\n边界：${r.boundary}\n核验依据：${r.basis}\n链接：${r.url}`).join('\n\n');
  }

  window.REFERENCES = R;
  window.retrieveEvidence = retrieveEvidence;
  window.evidenceForSystem = evidenceForSystem;
})();

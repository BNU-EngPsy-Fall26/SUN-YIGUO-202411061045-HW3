const TASK_GUIDES = {
  concept: {
    placeholder: '输入一个概念，或说出你具体分不清的地方……',
    text: '当然可以。你可以直接输入一个听说过、但没弄懂的概念，例如“工作记忆”或“信号检测论”。也可以直接说你的困惑，比如“我知道 d′ 和判断标准不一样，但说不清区别”。\n如果你还没想到具体概念，可以打开“课程内容”，从某一章的介绍和示例问题开始。',
  },
  life: {
    placeholder: '说说在哪里、使用什么、想做什么、哪一步不顺利……',
    text: '先不用判断是谁的问题，也不用使用专业术语。请告诉我：你在哪里、正在使用什么、当时想完成什么，以及哪一步让你费劲或困惑。\n例如：“我在商场停车场看导航屏时，总要转几次手机才能判断电梯方向。”你可以完全换成自己的经历。',
  },
  research: {
    placeholder: '先说一个让你好奇、想进一步了解的设计问题……',
    text: '你可以先只说一个让你好奇的问题，不必懂实验设计。比如：“商场地图的方向如果跟着人转，会不会更容易找路？”\n再告诉我你想了解谁的使用情况、通常在什么场景发生。我会帮你一步步整理成可以观察或比较的小研究，并说明需要记录什么。',
  },
};

const EXAMPLES = [
  {
    scene: '商场找路',
    color: 'coral',
    text: '我在商场地下停车场看导航屏时，总要围着屏幕走几步、转几次手机，才能判断电梯该往哪走。可能有哪些设计原因？',
  },
  {
    scene: '驾驶时使用语音',
    color: 'mint',
    text: '我开车时用语音回复消息，眼睛仍然看着前方。这是否就代表它不会影响驾驶？应该从哪些方面判断？',
  },
  {
    scene: '候诊区提示音',
    color: 'blue',
    text: '我在候诊区听到很多设备提示音，经常不知道哪一个需要自己响应。可以从哪些方面分析这个现象？',
  },
  {
    scene: '多页表单',
    color: 'gold',
    text: '我填写多页报名表时，进到下一页就忘了上一页填过的信息。页面可以怎样减少这种负担？',
  },
];

const CHAPTERS = [
  {
    id: 'W1',
    title: '工程心理学导论与起源',
    intro: '为什么产品难用不能简单怪用户；人的能力和局限怎样影响操作；还涉及按钮大小与点击难度、操作怎样变熟练、分心以及产品的反馈。',
    questions: ['我在自助机上总找不到确认按钮，可能是哪些设计问题？', '为什么长时间练习后，有些操作会变熟练？'],
    attachments: [{ label: '查看 W1 原始课件（W1—W4 合并 PDF，179 页）', url: 'assets/course/W01-04.pdf' }],
  },
  {
    id: 'W2',
    title: '研究方法与人因评估',
    intro: '怎样把“我觉得不好用”变成可以观察和检验的问题；怎样比较设计，并同时考虑速度、错误、是否完成和用起来有多费力。',
    questions: ['我想比较两种手机验证码输入方式，应该记录什么？', '只问用户喜不喜欢，能说明设计更好吗？'],
    attachments: [{ label: '查看 W2 原始课件（W1—W4 合并 PDF，179 页）', url: 'assets/course/W01-04.pdf' }],
  },
  {
    id: 'W3',
    title: '信号检测论基础',
    intro: '当人需要判断“有没有信号”时，为什么会漏报或误报；人的辨别能力和判断倾向有什么区别。',
    questions: ['为什么烟雾报警器太敏感和不够敏感都会带来问题？', 'd′ 和判断标准有什么区别？'],
    attachments: [
      { label: '查看 W3 原始课件（W1—W4 合并 PDF，179 页）', url: 'assets/course/W01-04.pdf' },
      { label: '打开课堂资源：信号检测论交互式实验室', url: 'https://sdt-lab-production.up.railway.app/' },
    ],
  },
  {
    id: 'W4',
    title: 'SDT 的工程与 AI 应用、警戒和信息',
    intro: '警报什么时候该响、误报与漏报各有什么代价、长时间监视为什么容易漏看，以及怎样让重要信息更容易辨认。',
    questions: ['提示音很多时，人为什么可能不再及时响应？', '如何判断一个警报应该更敏感还是更保守？'],
    attachments: [
      { label: '查看 W4 原始课件（W1—W4 合并 PDF，179 页）', url: 'assets/course/W01-04.pdf' },
      { label: '打开课堂资源：信号检测论交互式实验室', url: 'https://sdt-lab-production.up.railway.app/' },
    ],
  },
  {
    id: 'W5',
    title: '选择性注意与视觉注意',
    intro: '人会选择看什么，也可能没看到眼前的重要变化；眼睛看向哪里、内容是否显眼、它与当前任务有什么关系，需要分开分析。',
    questions: ['我明明看着屏幕，却没注意到提示，这能从哪些方面分析？', '眼睛看向哪里，是否等于注意就在哪里？'],
    attachments: [{ label: '查看 W5 原始课件（W5—W8 合并 PDF，222 页）', url: 'assets/course/W05-08.pdf' },
      { label: '打开课堂资源：注意实验室与概念实验室', url: 'https://attention-lab-production.up.railway.app/' }],
  },
  {
    id: 'W6',
    title: '视觉搜索、并行加工与多重资源',
    intro: '为什么有些目标一眼能找到，有些要逐个搜索；多任务、信息位置、颜色形状，以及视觉和声音信息怎样相互影响。',
    questions: ['我在手机设置里总要找很久，怎样让目标更容易被找到？', '一边导航一边回语音消息，需要关注哪些干扰？'],
    attachments: [{ label: '查看 W6 原始课件（W5—W8 合并 PDF，222 页）', url: 'assets/course/W05-08.pdf' },
      { label: '打开课堂资源：注意实验室与概念实验室', url: 'https://attention-lab-production.up.railway.app/' }],
  },
  {
    id: 'W7',
    title: '显示设计与直接知觉',
    intro: '图表、仪表和控制显示怎样配合人的任务；为什么有些图形更容易比较，2D 与 3D 又该怎样选择。',
    questions: ['比较几个月的数据时，选柱状图还是饼图更合适？', '为什么有些 3D 显示看起来更直观，却不好判断距离？'],
    attachments: [{ label: '查看 W7 原始课件（W5—W8 合并 PDF，222 页）', url: 'assets/course/W05-08.pdf' },
      { label: '打开课堂资源：注意实验室与概念实验室', url: 'https://attention-lab-production.up.railway.app/' }],
  },
  {
    id: 'W8',
    title: '空间认知与态势感知',
    intro: '地图方向、心理旋转、空间知识和视角切换，以及人怎样发现当前信息、理解它意味着什么，并预测接下来可能发生的事。',
    questions: ['我看商场地图时总要转手机才能辨认方向，可以从哪些原因分析？', '只看眼前路况和预测接下来的风险有什么区别？'],
    attachments: [{ label: '查看 W8 原始课件（W5—W8 合并 PDF，222 页）', url: 'assets/course/W05-08.pdf' },
      { label: '打开课堂资源：注意实验室与概念实验室', url: 'https://attention-lab-production.up.railway.app/' }],
  },
  {
    id: 'W9',
    title: '工作记忆',
    intro: '为什么步骤一多就容易忘；信息怎样被组织、为什么会受到干扰；界面与学习安排怎样减轻记忆负担。',
    questions: ['多页表单怎样减少用户忘记前面信息的情况？', '菜单是不是绝对不能超过七项？'],
    attachments: [
      { label: '查看 W9 原始课件（PDF，31 页）', url: 'assets/course/W09.pdf' },
      { label: '打开课堂资源：注意实验室与概念实验室', url: 'https://attention-lab-production.up.railway.app/' },
    ],
  },
  {
    id: 'W10',
    title: '工作负荷与多资源理论',
    intro: '用多重性、需求和分配理解任务干扰；用阶段、编码、通道和视觉两画画资源剖面；理解负荷红线为何是一段会移动的红区，并学习测量、打断恢复与报警治理。',
    questions: ['视觉追踪任务同时加入视觉文字报警或听觉语音报警，资源冲突有什么不同？', '主任务绩效没有下降，为什么代价可能转移到次任务？', '为什么不能用一个 NASA-TLX 分数画出所有人的负荷红线？'],
    attachments: [
      { label: '查看 W10 原始课件（PDF，30 页）', url: 'assets/course/W10.pdf' },
      { label: '观看 W10 补充视频（MP4，5 分 35 秒）', url: 'assets/course/W10-supplement.mp4' },
      { label: '打开课堂资源：注意实验室与概念实验室', url: 'https://attention-lab-production.up.railway.app/' },
    ],
  },
];

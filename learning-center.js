// 公开学习中心：每周知识图谱、原理图、概念、示例、真实来源与 W8 技能。
(function () {
  const dialog = document.getElementById('learningDialog');
  const nav = document.getElementById('learningNav');
  const main = document.getElementById('learningMain');
  let activeWeek = 'W1';

  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const refById = (id) => (window.REFERENCES || []).find((ref) => ref.id === id);
  const refLabel = (id) => {
    const ref = refById(id);
    if (!ref) return id;
    const first = String(ref.authors).split('、')[0];
    return `${first}（${ref.year}）`;
  };
  const lines = (text, size = 7) => {
    const tokens = String(text).match(/[A-Za-z0-9]+(?:[—–-][A-Za-z0-9]+)*|\s+|./gu) || [];
    const out = [];
    let line = '', width = 0;
    const push = () => { if (line.trim()) out.push(line.trim()); line=''; width=0; };
    tokens.forEach((token) => {
      const tokenWidth = /^\s+$/.test(token) ? .25 : (/^[A-Za-z0-9—–-]+$/.test(token) ? Array.from(token).length * .56 : Array.from(token).length);
      if (width + tokenWidth > size && line) push();
      line += token; width += tokenWidth;
    });
    push();
    return out;
  };

  function graphSVG(card) {
    const count = card.concepts.length;
    const cx = 380, cy = 205;
    const nodes = card.concepts.map((concept, index) => {
      const angle = -Math.PI / 2 + index * Math.PI * 2 / count;
      const rx = count > 6 ? 275 : 265;
      const ry = count > 6 ? 150 : 142;
      return { concept, x: cx + Math.cos(angle) * rx, y: cy + Math.sin(angle) * ry };
    });
    const edges = nodes.map(({ x, y }) => `<path d="M${cx} ${cy} Q${(cx + x) / 2 + (y - cy) * .07} ${(cy + y) / 2 - (x - cx) * .07} ${x} ${y}" fill="none" stroke="${card.color}" stroke-opacity=".42" stroke-width="2.5"/>`).join('');
    const labels = nodes.map(({ concept, x, y }, index) => {
      const textLines = lines(concept.name, 8).slice(0, 2);
      const tspans = textLines.map((line, i) => `<tspan x="${x}" dy="${i ? 18 : 0}">${esc(line)}</tspan>`).join('');
      return `<g class="graph-node"><rect x="${x - 70}" y="${y - 29}" width="140" height="58" rx="18" fill="#fff" stroke="${card.color}" stroke-width="2"/><circle cx="${x - 52}" cy="${y}" r="11" fill="${card.color}"/><text x="${x - 52}" y="${y + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">${index + 1}</text><text x="${x + 18}" y="${y - (textLines.length - 1) * 8 + 4}" text-anchor="middle" fill="#293c47" font-size="13" font-weight="650">${tspans}</text></g>`;
    }).join('');
    return `<svg class="knowledge-graph" viewBox="0 0 760 410" role="img" aria-label="${esc(card.id + ' ' + card.title)}知识图谱">${edges}<rect x="288" y="159" width="184" height="92" rx="28" fill="${card.color}"/><text x="380" y="188" text-anchor="middle" fill="#fff" font-size="15" font-weight="700">${esc(card.id)}</text>${lines(card.question.replace(/[？?]$/, ''), 10).slice(0, 2).map((line, i) => `<text x="380" y="${213 + i * 19}" text-anchor="middle" fill="#fff" font-size="14" font-weight="650">${esc(line)}</text>`).join('')}${labels}</svg>`;
  }

  function visualSVG(type, color) {
    const start = `<svg class="concept-visual" viewBox="0 0 720 320" role="img" aria-label="本周原理教学示意">`;
    const end = '</svg>';
    const common = '<rect x="1" y="1" width="718" height="318" rx="24" fill="#fffdf8" stroke="#eadfd2"/>';
    const visuals = {
      fitts: `${common}<path d="M120 160H590" stroke="#bcc9cb" stroke-width="3" stroke-dasharray="7 8"/><circle cx="120" cy="160" r="18" fill="#334e5c"/><text x="120" y="205" text-anchor="middle" font-size="15">起点</text><rect x="450" y="72" width="140" height="76" rx="18" fill="${color}"/><rect x="510" y="196" width="80" height="58" rx="14" fill="${color}" fill-opacity=".55"/><text x="520" y="62" text-anchor="middle" font-size="16" font-weight="700">较宽：更易点中</text><text x="550" y="278" text-anchor="middle" font-size="16" font-weight="700">较窄：难度更高</text><text x="315" y="142" text-anchor="middle" font-size="15" fill="#60747d">相同距离 D</text><text x="360" y="300" text-anchor="middle" font-size="17" fill="#334e5c">MT = a + b × log₂(2D/W)</text>`,
      experiment: `${common}<text x="180" y="55" text-anchor="middle" font-size="18" font-weight="700">固定顺序</text><rect x="70" y="85" width="90" height="55" rx="12" fill="#efb0a8"/><path d="M165 112H205" stroke="#6c7c82" stroke-width="3"/><rect x="210" y="85" width="90" height="55" rx="12" fill="#f3cd6a"/><text x="115" y="119" text-anchor="middle">A</text><text x="255" y="119" text-anchor="middle">B</text><text x="180" y="175" text-anchor="middle" font-size="15" fill="#a14d47">布局与练习完全重合</text><path d="M320 35V280" stroke="#e1d8cf"/><text x="510" y="55" text-anchor="middle" font-size="18" font-weight="700">顺序平衡</text><text x="400" y="98" font-size="16">第一组</text><rect x="480" y="68" width="65" height="46" rx="10" fill="#efb0a8"/><rect x="555" y="68" width="65" height="46" rx="10" fill="#f3cd6a"/><text x="512" y="97" text-anchor="middle">A</text><text x="587" y="97" text-anchor="middle">B</text><text x="400" y="174" font-size="16">第二组</text><rect x="480" y="144" width="65" height="46" rx="10" fill="#f3cd6a"/><rect x="555" y="144" width="65" height="46" rx="10" fill="#efb0a8"/><text x="512" y="173" text-anchor="middle">B</text><text x="587" y="173" text-anchor="middle">A</text><text x="510" y="238" text-anchor="middle" font-size="15" fill="#41766b">顺序不再与条件完全重合</text>`,
      sdt: `${common}<path d="M65 258H655M360 45V270" stroke="#9eb0b4"/><path d="M110 250 C150 245 150 85 275 85 C400 85 390 245 440 250" fill="${color}" fill-opacity=".18" stroke="${color}" stroke-width="3"/><path d="M260 250 C300 245 310 65 440 65 C570 65 555 245 615 250" fill="#e6a756" fill-opacity=".18" stroke="#d68c2f" stroke-width="3"/><path d="M445 65V258" stroke="#445f6c" stroke-width="3" stroke-dasharray="7 5"/><text x="270" y="285" text-anchor="middle" font-size="16">噪声 N</text><text x="455" y="285" text-anchor="middle" font-size="16">信号 S</text><text x="445" y="45" text-anchor="middle" font-size="15">判断标准</text><text x="360" y="305" text-anchor="middle" font-size="15" fill="#5a6d73">分布分离 = d′；竖线位置 = 判断标准</text>`,
      criterion: `${common}<path d="M80 250H645M90 45V260" stroke="#a6b5b8"/><path d="M100 245 C145 235 150 85 275 85 C395 85 400 235 440 245" fill="#62a8c7" fill-opacity=".17" stroke="#4e91b9" stroke-width="3"/><path d="M255 245 C300 235 315 70 445 70 C565 70 565 235 615 245" fill="#ef8c7e" fill-opacity=".15" stroke="#df7264" stroke-width="3"/><path d="M465 70V252" stroke="#344e5a" stroke-width="3"/><path d="M375 300H555" stroke="#344e5a" stroke-width="2"/><path d="m545 292 12 8-12 8" fill="none" stroke="#344e5a" stroke-width="2"/><text x="465" y="52" text-anchor="middle" font-size="16" font-weight="700">标准更保守 →</text><text x="545" y="142" text-anchor="middle" font-size="15">虚报减少</text><text x="365" y="175" text-anchor="middle" font-size="15">漏报增加</text>`,
      attention: `${common}<rect x="55" y="45" width="610" height="220" rx="20" fill="#f4efe7"/><rect x="85" y="80" width="250" height="55" rx="10" fill="#ef7c6f"/><text x="210" y="114" text-anchor="middle" fill="#fff" font-size="18" font-weight="700">醒目促销：S 高</text><rect x="390" y="82" width="220" height="46" rx="9" fill="#fff" stroke="#acb9b8"/><text x="500" y="111" text-anchor="middle" font-size="16">任务说明：V 高</text><circle cx="205" cy="195" r="37" fill="#f5c75b"/><text x="205" y="201" text-anchor="middle" font-size="16">期望 EX</text><circle cx="495" cy="195" r="37" fill="#76bbae"/><text x="495" y="201" text-anchor="middle" font-size="16">努力 EF</text><text x="360" y="297" text-anchor="middle" font-size="16" fill="#526a72">最抢眼 ≠ 对当前任务最重要</text>`,
      search: `${common}<text x="185" y="44" text-anchor="middle" font-size="18" font-weight="700">单一颜色目标</text><text x="535" y="44" text-anchor="middle" font-size="18" font-weight="700">颜色＋形状联合目标</text>${[[105,95,'#5798c5'],[190,95,'#5798c5'],[275,95,'#5798c5'],[105,180,'#5798c5'],[275,180,'#5798c5']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="25" fill="${c}"/>`).join('')}<circle cx="190" cy="180" r="25" fill="#e96d62"/><circle cx="190" cy="255" r="14" fill="none" stroke="#e96d62" stroke-width="3"/><path d="M200 265l16 16" stroke="#e96d62" stroke-width="3"/>${[[445,95],[620,95],[445,190]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="24" fill="#5798c5"/>`).join('')}<rect x="510" y="70" width="48" height="48" rx="5" fill="#e96d62"/><rect x="510" y="165" width="48" height="48" rx="5" fill="#5798c5"/><rect x="595" y="165" width="48" height="48" rx="5" fill="#e96d62"/><circle cx="535" cy="255" r="24" fill="#e96d62"/><path d="M360 45V275" stroke="#e3d9cf"/>`,
      graph: `${common}<path d="M100 55V260H650" stroke="#799097" stroke-width="2"/><path d="M100 215H650M100 160H650M100 105H650" stroke="#e2e8e7"/>${[[170,190,'-20'],[315,130,'+10'],[460,80,'+40']].map(([x,y,t],i)=>`<rect x="${x}" y="${y}" width="70" height="${260-y}" rx="5" fill="${i===1?'#e9a74d':color}"/><text x="${x+35}" y="${y-13}" text-anchor="middle" font-size="18" font-weight="700">${t}</text><text x="${x+35}" y="286" text-anchor="middle" font-size="15">${['一月','二月','三月'][i]}</text>`).join('')}<text x="375" y="35" text-anchor="middle" font-size="18" font-weight="700">实际 − 目标（同一基线）</text>`,
      fort: `${common}<rect x="45" y="45" width="285" height="225" rx="20" fill="#f5f1e9"/><rect x="390" y="45" width="285" height="225" rx="20" fill="#edf5f2"/><text x="187" y="75" text-anchor="middle" font-size="18" font-weight="700">北向上：外部稳定</text><text x="532" y="75" text-anchor="middle" font-size="18" font-weight="700">航向上：前方对齐</text><path d="M185 240V115M185 155H275" fill="none" stroke="#8ba0a4" stroke-width="14" stroke-linecap="round"/><path d="M185 240V115" stroke="${color}" stroke-width="5" marker-end="none"/><path d="M185 155H275" stroke="${color}" stroke-width="5"/><circle cx="185" cy="200" r="12" fill="#e56e62"/><text x="185" y="110" text-anchor="middle" font-size="15">北</text><g transform="rotate(-65 532 175)"><path d="M532 240V115M532 155H622" fill="none" stroke="#8ba0a4" stroke-width="14" stroke-linecap="round"/><path d="M532 240V115M532 155H622" fill="none" stroke="${color}" stroke-width="5"/></g><path d="M532 240V125" stroke="#e56e62" stroke-width="4"/><path d="m524 139 8-16 8 16" fill="#e56e62"/><text x="360" y="303" text-anchor="middle" font-size="15" fill="#526a72">即时转弯与全局规划需要不同支持</text>`,
      memory: `${common}<text x="170" y="48" text-anchor="middle" font-size="17" font-weight="700">未组织</text><text x="530" y="48" text-anchor="middle" font-size="17" font-weight="700">熟悉结构形成组块</text>${['B','C','I','A','F','B','I'].map((t,i)=>`<rect x="${75+(i%4)*58}" y="${85+Math.floor(i/4)*62}" width="46" height="46" rx="9" fill="#f1b0a7"/><text x="${98+(i%4)*58}" y="${115+Math.floor(i/4)*62}" text-anchor="middle" font-size="18">${t}</text>`).join('')}<path d="M325 145H395" stroke="#799097" stroke-width="3"/><path d="m383 135 14 10-14 10" fill="none" stroke="#799097" stroke-width="3"/><rect x="425" y="85" width="190" height="55" rx="14" fill="#a8d2bf"/><rect x="425" y="160" width="190" height="55" rx="14" fill="#f2cf72"/><text x="520" y="120" text-anchor="middle" font-size="20" font-weight="700">BCI</text><text x="520" y="195" text-anchor="middle" font-size="20" font-weight="700">AFBI</text><text x="360" y="280" text-anchor="middle" font-size="15" fill="#5d7075">任意分组不一定有意义；熟悉知识决定能否压缩</text>`,
      dual: `${common}<path d="M80 50V260H650" stroke="#849a9f" stroke-width="2"/><text x="40" y="60" font-size="15">绩效</text><text x="570" y="290" font-size="15">任务需求</text><path d="M90 80 C220 75 290 80 370 110 C470 150 520 220 630 235" fill="none" stroke="${color}" stroke-width="5"/><path d="M90 95 C210 95 260 120 330 155 C410 195 450 238 530 245" fill="none" stroke="#5a94c6" stroke-width="5" stroke-dasharray="8 5"/><text x="525" y="205" font-size="16" fill="${color}">主任务</text><text x="440" y="268" font-size="16" fill="#5a94c6">次任务</text><rect x="360" y="52" width="175" height="30" rx="15" fill="#f5c4bc"/><text x="447" y="73" text-anchor="middle" font-size="14">红区需实测，不是固定分数</text>`
    };
    return start + (visuals[type] || visuals.fort) + end;
  }

  function sourcesHTML(ids) {
    return ids.map((id) => {
      const ref = refById(id);
      if (!ref) return '';
      return `<details class="learning-source" id="source-${esc(id)}"><summary><span>${esc(ref.kind)}</span><strong>${esc(ref.authors)}（${ref.year}）</strong></summary><div><p class="source-title">${esc(ref.title)}</p><p>${esc(ref.citation)}</p><dl><dt>研究／资料内容</dt><dd>${esc(ref.method)}</dd><dt>主要结论</dt><dd>${esc(ref.finding)}</dd><dt>结论边界</dt><dd>${esc(ref.boundary)}</dd><dt>核验依据</dt><dd>${esc(ref.basis)}</dd></dl><a href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer">${esc(ref.linkLabel || '查看真实出处')} ↗</a></div></details>`;
    }).join('');
  }

  function skillHTML() {
    const steps = [
      ['定义任务', '区分即时行动、整体规划、空间学习和失效恢复。'],
      ['标出参照系', '列出身体、设备、局部图、总览图和真实环境的朝向。'],
      ['预测取舍', '分析地图朝向、锁孔、视觉动量、声音和 AR 的收益与代价。'],
      ['分层测量', '区分地标／路线／整体知识，以及 SA 的 L1／L2／L3。'],
      ['选择方法', '比较 SAGAT、SPAM、绩效和恢复指标，检查侵入与负荷。'],
      ['核对证据', '区分原始研究、元分析、教材、官方报告与教学示意。'],
      ['再设计复测', '同时检查收益、新增代价、速度—准确性和结论边界。']
    ];
    return `<section class="w8-skill" id="w8Skill"><p class="eyebrow">W8 DEEP-DIVE SKILL</p><h3>深挖技能文件：不只是“更多知识”</h3><p>它是一套面对空间认知与态势感知问题时的公开工作流程：何时触发、怎样拆解任务、如何选测量、怎样引用证据，以及交付前检查哪些错误。智能体使用相应分析流程；你也可以直接阅读完整文件。</p><ol class="skill-steps">${steps.map((s,i)=>`<li><span>${String(i+1).padStart(2,'0')}</span><div><strong>${s[0]}</strong><p>${s[1]}</p></div></li>`).join('')}</ol><div class="skill-actions"><button class="primary-button" id="toggleSkillFile" type="button">在网页中阅读完整技能文件</button><a class="secondary-link" href="skills/w8-spatial-cognition/SKILL.md" target="_blank" rel="noopener">打开原始 SKILL.md ↗</a></div><pre class="skill-file" id="skillFile" hidden tabindex="0"></pre></section>`;
  }

  function labsHTML() {
    return `<section class="w8-labs"><p class="eyebrow">LOCAL LEARNING LABS</p><h3>W8 本地教学体验</h3><p>三项都在当前浏览器内运行，记录只来自你的点击与选择，不上传课程服务器、不开启摄像头。它们是教学简化，不是原始实验的严格复刻，也不生成正式研究证据。</p><div id="w8LabsMount"></div></section>`;
  }

  function renderCard(id) {
    const card = (window.WEEK_CARDS || []).find((item) => item.id === id) || window.WEEK_CARDS[0];
    activeWeek = card.id;
    if (typeof window.resetW8Labs === 'function') window.resetW8Labs();
    nav.querySelectorAll('button').forEach((button) => {
      const selected = button.dataset.week === card.id;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-current', selected ? 'page' : 'false');
    });
    const ids = [...new Set(card.concepts.flatMap((concept) => concept.refs))];
    main.innerHTML = `<article class="learning-card" style="--week-color:${card.color}"><header class="learning-hero"><div><p class="eyebrow">${card.id} WEEKLY KNOWLEDGE CARD</p><h2>${esc(card.title)}</h2><p class="learning-question">${esc(card.question)}</p><p>${esc(card.summary)}</p></div><span class="week-stamp">${card.id}</span></header><section class="graph-section"><div class="section-heading"><h3>本周知识图谱</h3><span>${card.concepts.length} 个核心节点</span></div>${graphSVG(card)}<div class="mobile-graph" role="img" aria-label="${esc(card.id)}知识图谱"><div class="mobile-graph-center"><strong>${card.id}</strong><span>${esc(card.question)}</span></div><div class="mobile-graph-nodes">${card.concepts.map((concept,index)=>`<div><span>${index+1}</span><strong>${esc(concept.name)}</strong></div>`).join('')}</div></div><p class="figure-note">图谱展示概念之间的关系；节点细节与逐条出处见下方。</p></section><section class="visual-section"><div class="section-heading"><h3>${esc(card.visualTitle)}</h3><span>直观原理图</span></div>${visualSVG(card.visual, card.color)}<p class="figure-note">${esc(card.caption)}</p></section><section class="concept-section"><div class="section-heading"><h3>概念讲解与具体例子</h3><span>每条附来源</span></div>${card.concepts.map((concept,index)=>`<section class="concept-item"><span class="concept-number">${String(index+1).padStart(2,'0')}</span><div><h4>${esc(concept.name)}</h4><p>${esc(concept.detail)}</p><p class="concept-example">${esc(concept.example)}</p><div class="concept-refs">${concept.refs.map((ref)=>`<span>${esc(refLabel(ref))}</span>`).join('')}</div></div></section>`).join('')}</section>${card.id==='W8'?skillHTML()+labsHTML():''}<section class="source-section"><div class="section-heading"><h3>本周真实出处</h3><span>${ids.length} 条已核验来源</span></div><p>这里展示完整书目信息、研究内容、结论边界和核验依据；课程周次不替代研究出处。</p>${sourcesHTML(ids)}</section></article>`;
    main.scrollTop = 0;
    const skillButton = document.getElementById('toggleSkillFile');
    if (skillButton) skillButton.addEventListener('click', toggleSkillFile);
    if (card.id === 'W8' && typeof window.mountW8Labs === 'function') {
      window.mountW8Labs(document.getElementById('w8LabsMount'));
    }
  }

  async function toggleSkillFile() {
    const pre = document.getElementById('skillFile');
    const button = document.getElementById('toggleSkillFile');
    if (!pre.hidden) {
      pre.hidden = true;
      button.textContent = '在网页中阅读完整技能文件';
      return;
    }
    pre.hidden = false;
    button.textContent = '收起技能文件';
    if (pre.textContent) return;
    pre.textContent = '正在读取本地技能文件……';
    try {
      const response = await fetch('skills/w8-spatial-cognition/SKILL.md');
      if (!response.ok) throw new Error('读取失败');
      pre.textContent = await response.text();
    } catch (error) {
      pre.textContent = '当前打开方式未能直接读取文件。请点击上方“打开原始 SKILL.md”，或打开完整项目中的该文件。';
    }
  }

  function openLearningCard(id = activeWeek) {
    renderCard(id);
    if (!dialog.open) dialog.showModal();
  }

  function init() {
    window.WEEK_CARDS.forEach((card) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.week = card.id;
      button.innerHTML = `<span>${card.id}</span><strong>${esc(card.title)}</strong>`;
      button.addEventListener('click', () => renderCard(card.id));
      nav.appendChild(button);
    });
    document.getElementById('openLearning').addEventListener('click', () => openLearningCard('W1'));
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
      if (outside) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (typeof window.resetW8Labs === 'function') window.resetW8Labs();
    });
  }

  window.openLearningCard = openLearningCard;
  window.initLearningCenter = init;
})();

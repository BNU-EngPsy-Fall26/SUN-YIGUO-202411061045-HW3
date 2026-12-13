// W8 本地教学体验：不联网、不上传、不生成虚构结果。
(function () {
  let timers = [];
  let mounted = false;

  const later = (fn, ms) => {
    const id = window.setTimeout(fn, ms);
    timers.push(id);
    return id;
  };
  const clearTimers = () => {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
  };

  function rotationLab(root) {
    const trials = [
      { angle: 0, mirror: false }, { angle: 60, mirror: true },
      { angle: 120, mirror: false }, { angle: 180, mirror: true },
      { angle: 240, mirror: false }, { angle: 300, mirror: true }
    ];
    let index = 0, started = 0, answered = false, records = [];
    const base = [[0,-46],[24,-8],[10,-5],[30,35],[8,25],[-9,44],[-14,8],[-37,20],[-25,-8]];
    const pointString = (mirror) => base.map(([x,y]) => `${mirror ? -x : x},${y}`).join(' ');

    function draw() {
      const trial = trials[index];
      const done = index >= trials.length;
      if (done) {
        const correct = records.filter((r) => r.correct);
        const mean = correct.length ? Math.round(correct.reduce((sum,r) => sum + r.ms, 0) / correct.length) : 0;
        root.innerHTML = `<div class="lab-heading"><span>体验 1</span><h4>二维心理旋转：同一图形还是镜像？</h4></div><p>本次完成 ${records.length} 题，答对 ${correct.length} 题。答对题的平均反应时为 ${mean || '—'} ms。</p><div class="lab-result-table"><div><strong>角度差</strong><strong>正误</strong><strong>反应时</strong></div>${records.map(r=>`<div><span>${r.angle}°</span><span>${r.correct?'正确':'错误'}</span><span>${r.ms} ms</span></div>`).join('')}</div><p class="lab-boundary">这是本次六次操作的描述，不估计总体心理旋转斜率，也不证明任何个体差异。图形是二维教学材料，不是 Shepard–Metzler 三维原始实验复刻。</p><button class="lab-primary" id="rotationRestart" type="button">再做一轮</button>`;
        root.querySelector('#rotationRestart').addEventListener('click', () => { index=0; records=[]; draw(); });
        return;
      }
      root.innerHTML = `<div class="lab-heading"><span>体验 1 · ${index+1}/${trials.length}</span><h4>二维心理旋转：同一图形还是镜像？</h4></div><p>判断右图能否只通过平面旋转与左图重合。镜像翻转不算“仅旋转相同”。</p><svg class="rotation-stage" viewBox="0 0 600 250" role="img" aria-label="两个待比较的二维非对称图形"><path d="M300 35V215" stroke="#e0d8ce" stroke-dasharray="5 6"/><g transform="translate(150 125)"><polygon points="${pointString(false)}" fill="#ef786d" stroke="#a84742" stroke-width="2"/></g><g transform="translate(450 125) rotate(${trial.angle})"><polygon points="${pointString(trial.mirror)}" fill="#5ea9a0" stroke="#32766f" stroke-width="2"/></g><text x="150" y="225" text-anchor="middle" font-size="15">左图</text><text x="450" y="225" text-anchor="middle" font-size="15">右图</text></svg><div class="lab-actions"><button class="lab-primary" id="rotationStart" type="button">${index===0?'开始并计时':'开始本题'}</button><button class="lab-choice" data-answer="same" type="button" disabled>仅旋转相同</button><button class="lab-choice" data-answer="mirror" type="button" disabled>镜像不同</button></div><p class="lab-feedback" aria-live="polite"></p><p class="lab-boundary">点击开始后，以你实际作出选择的时间计反应时。页面不会预先替你作答。</p>`;
      const startButton = root.querySelector('#rotationStart');
      const choices = [...root.querySelectorAll('[data-answer]')];
      startButton.addEventListener('click', () => {
        started = performance.now(); answered = false;
        startButton.disabled = true; startButton.textContent = '计时中';
        choices.forEach((button) => { button.disabled = false; });
        root.querySelector('.lab-feedback').textContent = '现在作出判断。';
      });
      choices.forEach((button) => button.addEventListener('click', () => {
        if (!started || answered) return;
        answered = true;
        const ms = Math.max(0, Math.round(performance.now() - started));
        const answer = button.dataset.answer;
        const expected = trial.mirror ? 'mirror' : 'same';
        const correct = answer === expected;
        records.push({ angle: trial.angle, mirror: trial.mirror, answer, correct, ms });
        choices.forEach((b) => { b.disabled = true; });
        startButton.hidden = true;
        const feedback = root.querySelector('.lab-feedback');
        feedback.textContent = `${correct ? '回答正确' : '回答错误'}。本题是“${expected === 'same' ? '仅旋转相同' : '镜像不同'}”，反应时 ${ms} ms。`;
        const next = document.createElement('button');
        next.type = 'button'; next.className = 'lab-primary'; next.textContent = index === trials.length-1 ? '查看本次结果' : '下一题';
        next.addEventListener('click', () => { index += 1; started = 0; draw(); });
        root.querySelector('.lab-actions').appendChild(next);
      }));
    }
    draw();
  }

  function mapLab(root) {
    let heading = 0, mode = 'north';
    root.innerHTML = `<div class="lab-heading"><span>体验 2</span><h4>地图朝向与视觉动量</h4></div><p>调整行进朝向，再切换北向上、航向上和总览支持。观察当前位置、前方与目的地关系如何变化。</p><div class="map-controls"><label>行进朝向 <output id="headingOut">北 · 0°</output><input id="headingRange" type="range" min="0" max="315" step="45" value="0" aria-label="行进朝向角度"></label><div class="segmented" role="group" aria-label="地图显示模式"><button type="button" data-mode="north" aria-pressed="true">北向上</button><button type="button" data-mode="track" aria-pressed="false">航向上</button><button type="button" data-mode="overview" aria-pressed="false">总览＋视锥</button></div></div><svg class="map-stage" viewBox="0 0 500 350" role="img" aria-label="可切换朝向的教学地图"><rect x="1" y="1" width="498" height="348" rx="22" fill="#f5f0e7"/><g id="mapWorld"><path d="M250 300V180H390V65" fill="none" stroke="#c5ceca" stroke-width="42" stroke-linecap="round" stroke-linejoin="round"/><path d="M250 300V180H390V65" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="9 8"/><path d="M250 300V180H390V65" fill="none" stroke="#e97968" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="80" y="70" width="75" height="58" rx="8" fill="#edca6c"/><text x="117" y="104" text-anchor="middle" font-size="14">图书馆</text><rect x="345" y="235" width="90" height="55" rx="8" fill="#a9d2c2"/><text x="390" y="267" text-anchor="middle" font-size="14">宿舍</text><circle cx="390" cy="65" r="18" fill="#4d8fc4"/><text x="390" y="43" text-anchor="middle" font-size="14" font-weight="700">目的地</text><g id="viewCone"><path d="M250 220 L180 115 L320 115 Z" fill="#f4c95e" fill-opacity=".22" stroke="#d4a63c" stroke-dasharray="5 4"/></g><g id="vehicle"><circle cx="250" cy="220" r="16" fill="#334f5d"/><path d="M250 196l-10 20h20z" fill="#fff"/></g></g><g id="fixedVehicle" visibility="hidden"><circle cx="250" cy="220" r="16" fill="#334f5d"/><path d="M250 196l-10 20h20z" fill="#fff"/></g><g transform="translate(40 45)"><path d="M0 22V0" stroke="#334f5d" stroke-width="3"/><path d="m-6 8 6-10 6 10" fill="#334f5d"/><text x="0" y="40" text-anchor="middle" font-size="13">北</text></g></svg><p class="map-explanation" id="mapExplanation" aria-live="polite"></p><p class="lab-boundary">这是确定性的教学演示，不采集导航成绩，也不代表某种地图在所有任务中最佳。总览中的视锥用于维持局部—全局对应，是视觉动量的一种具体支持。</p>`;
    const world = root.querySelector('#mapWorld');
    const vehicle = root.querySelector('#vehicle');
    const cone = root.querySelector('#viewCone');
    const fixed = root.querySelector('#fixedVehicle');
    const output = root.querySelector('#headingOut');
    const explanation = root.querySelector('#mapExplanation');
    const dirs = ['北','东北','东','东南','南','西南','西','西北'];
    function update() {
      output.textContent = `${dirs[heading/45]} · ${heading}°`;
      root.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
      const rotating = mode === 'track';
      world.setAttribute('transform', rotating ? `rotate(${-heading} 250 220)` : '');
      vehicle.setAttribute('transform', rotating ? '' : `rotate(${heading} 250 220)`);
      fixed.setAttribute('visibility', rotating ? 'visible' : 'hidden');
      cone.setAttribute('visibility', mode === 'overview' ? 'visible' : 'hidden');
      cone.setAttribute('transform', `rotate(${heading} 250 220)`);
      explanation.textContent = mode === 'north'
        ? '北向上：地图上方始终是北。当前朝向若不是北，车辆箭头与地图上方错位，即时左右判断可能需要参照系转换；全局方向保持稳定。'
        : mode === 'track'
          ? '航向上：整个地图旋转，使当前行进方向始终朝上。即时前方更直观，但外部地标和道路会随朝向转动。'
          : '总览＋视锥：地图保持北向上，同时显示当前位置与前方视锥。它保留稳定全局关系，并明确局部视野在总览中的位置。';
    }
    root.querySelector('#headingRange').addEventListener('input', (event) => { heading = Number(event.target.value); update(); });
    root.querySelectorAll('[data-mode]').forEach((button) => button.addEventListener('click', () => { mode = button.dataset.mode; update(); }));
    update();
  }

  function sagatLab(root) {
    let phase = 'idle', qIndex = 0, answers = [];
    const questions = [
      { level: 'L1 · 知觉', q: '冻结前，车辆位于哪条道路、朝向哪里？', options: ['中央南北路，向北','中央南北路，向南','右侧东西路，向东'], correct: 0, why: '车辆在中央南北路上，车头向上，即向北。' },
      { level: 'L2 · 理解', q: '车辆当前状态与规划路线的关系是什么？', options: ['已经偏航，必须掉头','仍在规划路线上，可继续向北','已到目的地'], correct: 1, why: '当前位置与朝向均与红色规划路线一致，尚未偏航。' },
      { level: 'L3 · 预测', q: '若保持当前状态，到达前方路口后按路线应怎样走？', options: ['右转，随后向北到目的地','左转，远离目的地','一直直行，不用转弯'], correct: 0, why: '规划路线在前方路口向右，再向北到达蓝色目的地。' }
    ];
    function sceneSVG() {
      return `<svg class="sagat-scene" viewBox="0 0 500 300" role="img" aria-label="SAGAT 式冻结前的路线场景"><rect width="500" height="300" rx="20" fill="#f4f0e8"/><path d="M210 280V120H390V45" fill="none" stroke="#bdc9c6" stroke-width="52" stroke-linejoin="round"/><path d="M210 280V120H390V45" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/><path d="M210 260V120H390V45" fill="none" stroke="#e67467" stroke-width="7" stroke-linejoin="round"/><circle cx="390" cy="45" r="18" fill="#4c91c5"/><text x="390" y="23" text-anchor="middle" font-size="14">目的地</text><g transform="translate(210 210)"><circle r="17" fill="#334f5d"/><path d="M0-27l-10 20h20z" fill="#fff"/></g><rect x="45" y="45" width="100" height="55" rx="8" fill="#efcc74"/><text x="95" y="78" text-anchor="middle" font-size="14">地标 A</text></svg>`;
    }
    function draw() {
      if (phase === 'idle') {
        root.innerHTML = `<div class="lab-heading"><span>体验 3</span><h4>SAGAT 式冻结提问</h4></div><p>先观察路线场景 5 秒。显示冻结后，依次回答 L1、L2、L3 三题；答案只根据刚才的场景。</p>${sceneSVG()}<button class="lab-primary" id="sagatStart" type="button">开始 5 秒观察</button><p class="lab-boundary">这是 SAGAT 式教学体验：保留“冻结—隐藏—分层提问”的核心思路，但不声称复制 Endsley 的完整任务、抽样和计分程序。</p>`;
        root.querySelector('#sagatStart').addEventListener('click', start);
        return;
      }
      if (phase === 'observing') return;
      if (phase === 'done') {
        const correct = answers.filter((a) => a.correct).length;
        root.innerHTML = `<div class="lab-heading"><span>体验 3</span><h4>SAGAT 式冻结提问</h4></div><p>本次三题答对 ${correct}/3。</p><div class="sagat-review">${answers.map((a,i)=>`<section><strong>${questions[i].level} · ${a.correct?'正确':'错误'}</strong><p>${questions[i].why}</p></section>`).join('')}</div><p class="lab-boundary">三题结果只描述你这一次对教学场景的回答，不能用来推断一般态势感知能力，也不能与正式 SAGAT 研究分数直接比较。</p><button class="lab-primary" id="sagatRestart" type="button">重新体验</button>`;
        root.querySelector('#sagatRestart').addEventListener('click', () => { phase='idle'; qIndex=0; answers=[]; draw(); });
        return;
      }
      const item = questions[qIndex];
      root.innerHTML = `<div class="lab-heading"><span>体验 3 · ${qIndex+1}/3</span><h4>显示已冻结并隐藏</h4></div><div class="frozen-screen"><strong>${item.level}</strong><p>${item.q}</p><div class="sagat-options">${item.options.map((text,i)=>`<button type="button" data-choice="${i}">${text}</button>`).join('')}</div><p class="lab-feedback" aria-live="polite"></p></div><p class="lab-boundary">问题与场景一一对应，分别测当前元素、当前意义和后续状态；不是只问一个笼统的“你理解了吗”。</p>`;
      root.querySelectorAll('[data-choice]').forEach((button) => button.addEventListener('click', () => {
        if (root.querySelector('.sagat-options').dataset.answered) return;
        root.querySelector('.sagat-options').dataset.answered = 'true';
        const choice = Number(button.dataset.choice);
        const correct = choice === item.correct;
        answers.push({ choice, correct });
        root.querySelectorAll('[data-choice]').forEach((b) => { b.disabled = true; if (Number(b.dataset.choice)===item.correct) b.classList.add('correct'); });
        root.querySelector('.lab-feedback').textContent = `${correct?'回答正确':'回答错误'}。${item.why}`;
        const next = document.createElement('button'); next.type='button'; next.className='lab-primary';
        next.textContent = qIndex===questions.length-1?'查看本次结果':'下一层问题';
        next.addEventListener('click', () => { if(qIndex===questions.length-1){phase='done';}else{qIndex+=1;} draw(); });
        root.querySelector('.frozen-screen').appendChild(next);
      }));
    }
    function start() {
      phase = 'observing';
      root.querySelector('#sagatStart').disabled = true;
      root.querySelector('#sagatStart').textContent = '观察中 · 5 秒';
      let remaining = 4;
      const tick = () => {
        if (phase !== 'observing') return;
        if (remaining <= 0) { phase = 'asking'; draw(); return; }
        const button = root.querySelector('#sagatStart');
        if (button) button.textContent = `观察中 · ${remaining} 秒`;
        remaining -= 1;
        later(tick, 1000);
      };
      later(tick, 1000);
    }
    draw();
  }

  function mountW8Labs(root) {
    if (!root || mounted) return;
    mounted = true;
    root.innerHTML = `<details class="lab-panel" open><summary><span>01</span><strong>心理旋转</strong><small>真实记录正误与反应时</small></summary><div id="rotationLab"></div></details><details class="lab-panel"><summary><span>02</span><strong>地图与视觉动量</strong><small>切换朝向和总览支持</small></summary><div id="mapLab"></div></details><details class="lab-panel"><summary><span>03</span><strong>SAGAT 式冻结</strong><small>L1／L2／L3 分层提问</small></summary><div id="sagatLab"></div></details>`;
    rotationLab(root.querySelector('#rotationLab'));
    mapLab(root.querySelector('#mapLab'));
    sagatLab(root.querySelector('#sagatLab'));
  }

  window.resetW8Labs = function () { clearTimers(); mounted = false; };
  window.mountW8Labs = mountW8Labs;
})();

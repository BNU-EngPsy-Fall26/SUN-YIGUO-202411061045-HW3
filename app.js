const log = document.getElementById('log');
const logInner = document.getElementById('logInner');
const welcome = document.getElementById('welcome');
const question = document.getElementById('question');
const send = document.getElementById('send');
const form = document.getElementById('chatForm');
const draftHint = document.getElementById('draftHint');
const taskButtons = Array.from(document.querySelectorAll('[data-task]'));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const defaultPlaceholder = '输入问题、体验或疑问……';
let messages = [];
let session = newSession();
let busy = false;

function scrollLog() {
  requestAnimationFrame(() => log.scrollTo({ top: log.scrollHeight, behavior: reduceMotion ? 'auto' : 'smooth' }));
}

function setBusy(value) {
  busy = value;
  send.disabled = value;
  send.textContent = value ? '思考中' : '发送';
  document.getElementById('reset').disabled = value;
  taskButtons.forEach((button) => { button.disabled = value; });
}

function fillExample(text) {
  question.value = text;
  question.setCustomValidity('');
  resizeQuestion();
  draftHint.textContent = '示例已填入。请按你的实际情况修改，再点击发送。';
  if (courseDialog.open) courseDialog.close();
  question.focus();
}

function buildContent() {
  const chapterList = document.getElementById('chapterList');
  const accordion = document.getElementById('courseAccordion');
  const quickList = document.getElementById('quickList');

  EXAMPLES.forEach((example) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `quick-button ${example.color}`;
    const scene = document.createElement('span');
    scene.className = 'scene-label';
    scene.textContent = example.scene;
    const text = document.createElement('span');
    text.className = 'example-text';
    text.textContent = example.text;
    button.append(scene, text);
    button.addEventListener('click', () => fillExample(example.text));
    quickList.appendChild(button);
  });

  CHAPTERS.forEach((chapter) => {
    const chapterButton = document.createElement('button');
    chapterButton.type = 'button';
    chapterButton.className = 'chapter-button';
    const week = document.createElement('span');
    week.className = 'chapter-week';
    week.textContent = chapter.id;
    const title = document.createElement('span');
    title.textContent = chapter.title;
    chapterButton.append(week, title);
    chapterButton.addEventListener('click', () => openCourse(chapter.id));
    chapterList.appendChild(chapterButton);

    const details = document.createElement('details');
    details.className = 'course-entry';
    details.id = `course-${chapter.id}`;
    const summary = document.createElement('summary');
    const summaryWeek = document.createElement('span');
    summaryWeek.className = 'course-week';
    summaryWeek.textContent = chapter.id;
    const summaryTitle = document.createElement('span');
    summaryTitle.className = 'course-title';
    summaryTitle.textContent = chapter.title;
    const chevron = document.createElement('span');
    chevron.className = 'course-chevron';
    chevron.textContent = '›';
    chevron.setAttribute('aria-hidden', 'true');
    summary.append(summaryWeek, summaryTitle, chevron);

    const body = document.createElement('div');
    body.className = 'course-body';
    const intro = document.createElement('p');
    intro.textContent = chapter.intro;
    const questionLabel = document.createElement('p');
    questionLabel.className = 'course-question-label';
    questionLabel.textContent = '你可以这样开始问：';
    const questions = document.createElement('div');
    questions.className = 'course-questions';
    chapter.questions.forEach((text) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'course-question';
      button.textContent = text;
      button.addEventListener('click', () => fillExample(text));
      questions.appendChild(button);
    });
    const knowledgeButton = document.createElement('button');
    knowledgeButton.type = 'button';
    knowledgeButton.className = 'open-knowledge-card';
    knowledgeButton.textContent = chapter.id === 'W8'
      ? '打开 W8 深挖知识卡、技能文件与本地体验'
      : `打开 ${chapter.id} 知识图谱与本周知识卡`;
    knowledgeButton.addEventListener('click', () => window.openLearningCard(chapter.id));
    body.append(intro, knowledgeButton, questionLabel, questions);
    const attachments = chapter.attachments
      || (chapter.attachment ? [chapter.attachment] : []);
    if (attachments.length) {
      const attachmentList = document.createElement('div');
      attachmentList.className = 'course-attachments';
      attachments.forEach((attachment) => {
        const link = document.createElement('a');
        link.className = 'course-attachment';
        link.href = attachment.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = attachment.label + ' ↗';
        attachmentList.appendChild(link);
      });
      body.appendChild(attachmentList);
    }
    details.append(summary, body);
    accordion.appendChild(details);
  });
}

function makeMessage(role, extraClass = '') {
  const row = document.createElement('div');
  row.className = `message ${role} ${extraClass}`.trim();
  if (role === 'bot' || role === 'error') {
    const avatar = document.createElement('img');
    avatar.className = 'message-avatar';
    avatar.src = 'assets/rabbit-avatar.png';
    avatar.alt = '';
    row.appendChild(avatar);
  }
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  row.appendChild(bubble);
  logInner.appendChild(row);
  welcome.hidden = true;
  scrollLog();
  return { row, bubble };
}

function addUser(text) {
  const { bubble } = makeMessage('user');
  bubble.innerHTML = renderReply(text);
}

function addLocalGuide(text) {
  messages.push({ role: 'assistant', content: text });
  const { bubble } = makeMessage('bot', 'guide');
  bubble.innerHTML = renderReply(text);
}

function addWaiting() {
  const { row, bubble } = makeMessage('bot');
  const waitingText = document.createElement('span');
  waitingText.className = 'waiting-text';
  waitingText.textContent = '小兔正在思考，请稍候…';
  const typing = document.createElement('span');
  typing.className = 'typing';
  typing.setAttribute('aria-hidden', 'true');
  typing.innerHTML = '<i></i><i></i><i></i>';
  bubble.append(waitingText, typing);
  return { row, bubble };
}

function appendEvidence(bubble, evidence) {
  if (!Array.isArray(evidence) || !evidence.length) return;

  const block = document.createElement('details');
  block.className = 'evidence-block';
  block.open = evidence.some((ref) => ref.weeks.includes('W8'));

  const summary = document.createElement('summary');
  summary.className = 'evidence-summary';
  const title = document.createElement('span');
  title.textContent = `研究依据（${evidence.length}）`;
  const source = document.createElement('small');
  source.textContent = '已核验文献库检索 · 非实时联网';
  summary.append(title, source);
  block.appendChild(summary);

  const intro = document.createElement('p');
  intro.className = 'evidence-intro';
  intro.textContent = '展开每条可查看研究目的、方法、主要结果、结论边界和原始链接。课件周次只用于课程定位，不能替代研究出处。';
  block.appendChild(intro);

  evidence.forEach((ref) => {
    const card = document.createElement('details');
    card.className = 'evidence-card';
    card.dataset.referenceId = ref.id;

    const cardSummary = document.createElement('summary');
    const heading = document.createElement('span');
    heading.className = 'evidence-heading';
    const badge = document.createElement('span');
    badge.className = 'evidence-badge';
    badge.textContent = ref.kind;
    const authorYear = document.createElement('strong');
    authorYear.textContent = `${ref.authors}（${ref.year}）`;
    const refTitle = document.createElement('span');
    refTitle.className = 'evidence-title';
    refTitle.textContent = ref.title;
    heading.append(badge, authorYear, refTitle);
    cardSummary.appendChild(heading);
    card.appendChild(cardSummary);

    const body = document.createElement('div');
    body.className = 'evidence-body';
    const citation = document.createElement('p');
    citation.className = 'evidence-citation';
    citation.textContent = ref.citation;
    body.appendChild(citation);

    if (ref.url) {
      const link = document.createElement('a');
      link.className = 'evidence-link';
      link.href = ref.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = `${ref.linkLabel || '查看来源'} ↗`;
      body.appendChild(link);
    }

    const list = document.createElement('dl');
    [
      ['研究目的', ref.purpose],
      ['做了什么', ref.method],
      ['主要结果', ref.finding],
      ['结论边界', ref.boundary],
      ['核验依据', ref.basis],
      ['课程对应', ref.weeks.join('、')]
    ].forEach(([label, value]) => {
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.textContent = value;
      list.append(dt, dd);
    });
    body.appendChild(list);
    card.appendChild(body);
    block.appendChild(card);
  });

  bubble.appendChild(block);
}

function addAssistant(reply, result, evidence = []) {
  const { bubble } = makeMessage('bot');
  const meta = document.createElement('div');
  meta.className = 'meta';
  const diagnostics = result.diagnostics || {};
  const metaParts = [`用时 ${(Number(result.latency_ms || 0) / 1000).toFixed(1)} 秒`];
  if (result.quota && Number.isFinite(Number(result.quota.calls_left))) metaParts.push(`今天还可提问 ${result.quota.calls_left} 次`);
  if (diagnostics.completionTokens !== null && diagnostics.completionTokens !== undefined) metaParts.push(`输出 ${diagnostics.completionTokens} tokens`);
  meta.textContent = metaParts.join(' · ');
  bubble.innerHTML = renderReply(reply);
  if (['length_limit', 'suspected_length_limit', 'suspected_truncated'].includes(diagnostics.completionFlag)) {
    const warning = document.createElement('div');
    warning.className = 'completion-warning';
    warning.setAttribute('role', 'alert');
    const prefix = diagnostics.completionFlag === 'length_limit' ? '服务器报告回答达到生成长度上限。' : '回答可能未完整结束（客户端检查，非服务器确认）。';
    warning.textContent = `${prefix}原始回答已保留；可将问题拆小后另发。${diagnostics.reasons && diagnostics.reasons.length ? '检查线索：' + diagnostics.reasons.join('；') + '。' : ''}`;
    bubble.appendChild(warning);
  }
  appendEvidence(bubble, evidence);
  bubble.appendChild(meta);
  scrollLog();
}

function addError(error, retryText = '') {
  const { bubble } = makeMessage('error');
  const text = document.createElement('div');
  text.textContent = `这次没有发送成功：${error.message}`;
  bubble.appendChild(text);
  if (retryText) {
    const retry = document.createElement('button');
    retry.className = 'retry-button';
    retry.type = 'button';
    retry.textContent = '重试刚才的问题';
    retry.addEventListener('click', () => {
      if (!busy) ask(retryText);
    });
    bubble.appendChild(retry);
  }
  scrollLog();
}

function startTask(taskId) {
  if (busy) return;
  const guide = TASK_GUIDES[taskId];
  if (!guide) return;
  taskButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.task === taskId)));
  question.placeholder = guide.placeholder;
  draftHint.textContent = '';
  addLocalGuide(guide.text);
  question.focus();
}

function findEvidence(clean) {
  if (typeof window.retrieveEvidence !== 'function') return [];
  const previousUsers = messages
    .filter((message) => message.role === 'user')
    .slice(-1);
  const isFollowUp = clean.length <= 24 || /^(那|那么|它|它们|这|这个|这些|后者|前者|为什么|所以呢)/.test(clean);
  const current = [{ role: 'user', content: clean }];
  const directEvidence = window.retrieveEvidence(current);
  if (directEvidence.length || !isFollowUp || !previousUsers.length) return directEvidence;
  return window.retrieveEvidence([...previousUsers, ...current]);
}

async function ask(text) {
  const clean = String(text || '').trim();
  if (!clean || busy) return;
  setBusy(true);
  const evidence = findEvidence(clean);
  messages.push({ role: 'user', content: clean });
  addUser(clean);
  const waiting = addWaiting();
  try {
    const result = await askAgent(messages, { session, evidence });
    messages.push({ role: 'assistant', content: result.reply });
    waiting.row.remove();
    addAssistant(result.reply, result, evidence);
  } catch (error) {
    messages.pop();
    waiting.row.remove();
    addError(error, clean);
  } finally {
    setBusy(false);
    question.focus();
  }
}

function resizeQuestion() {
  question.style.height = 'auto';
  question.style.height = `${Math.min(question.scrollHeight, 150)}px`;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = question.value.trim();
  if (!text) {
    question.setCustomValidity('请输入一个问题、一段经历或一个好奇的事情。');
    question.reportValidity();
    return;
  }
  question.setCustomValidity('');
  if (busy) return;
  question.value = '';
  draftHint.textContent = '';
  resizeQuestion();
  ask(text);
});

question.addEventListener('input', () => {
  question.setCustomValidity('');
  draftHint.textContent = '';
  resizeQuestion();
});

question.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    form.requestSubmit();
  }
});

taskButtons.forEach((button) => button.addEventListener('click', () => startTask(button.dataset.task)));

const helpDialog = document.getElementById('helpDialog');
const principlesDialog = document.getElementById('principlesDialog');
const resetDialog = document.getElementById('resetDialog');
const courseDialog = document.getElementById('courseDialog');

function openCourse(chapterId = '') {
  const entries = Array.from(document.querySelectorAll('.course-entry'));
  entries.forEach((entry) => { entry.open = Boolean(chapterId && entry.id === `course-${chapterId}`); });
  courseDialog.showModal();
  if (chapterId) {
    requestAnimationFrame(() => document.getElementById(`course-${chapterId}`).scrollIntoView({ block: 'start' }));
  }
}

document.getElementById('openCourse').addEventListener('click', () => openCourse());
document.getElementById('help').addEventListener('click', () => helpDialog.showModal());
document.getElementById('openPrinciples').addEventListener('click', () => principlesDialog.showModal());
document.getElementById('openPrinciplesFromHelp').addEventListener('click', () => {
  helpDialog.close();
  principlesDialog.showModal();
});
document.querySelectorAll('[data-close]').forEach((button) => {
  button.addEventListener('click', () => document.getElementById(button.dataset.close).close());
});

[courseDialog, helpDialog, principlesDialog, resetDialog].forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
    if (outside) dialog.close();
  });
});

function resetConversation() {
  messages = [];
  session = newSession();
  question.value = '';
  question.placeholder = defaultPlaceholder;
  draftHint.textContent = '';
  taskButtons.forEach((button) => button.setAttribute('aria-pressed', 'false'));
  resizeQuestion();
  logInner.querySelectorAll('.message').forEach((node) => node.remove());
  welcome.hidden = false;
  log.scrollTop = 0;
  question.focus();
}

document.getElementById('reset').addEventListener('click', () => {
  if (logInner.querySelector('.message')) resetDialog.showModal();
  else resetConversation();
});
document.getElementById('confirmReset').addEventListener('click', () => {
  resetDialog.close();
  resetConversation();
});

buildContent();
if (typeof window.initLearningCenter === 'function') window.initLearningCenter();
if (CONFIG.PROJECT === 'ABC234') {
  addError(new Error('请先在 config.js 中填写六位项目码。'));
}

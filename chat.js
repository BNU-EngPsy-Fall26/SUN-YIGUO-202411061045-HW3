// 作业三 · 调用课程大模型代理（index.html 与 eval.html 共用）
// 请求发到 LAB/api/hw3/chat，服务器用老师的 key 调用 DeepSeek，并记日志（按项目码、版本、对话编号）。

function newSession() {
  return 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

// 统一整理服务器结束原因与 token 用量；末尾规则只是客户端警示，不能冒充服务器结论。
function diagnoseCompletion(result = {}, requestedMaxTokens = window.CONFIG && window.CONFIG.MAX_TOKENS) {
  const choice = Array.isArray(result.choices) ? result.choices[0] : null;
  const usage = result.usage || (choice && choice.usage) || {};
  const finishReason = String(result.finish_reason ?? result.stop_reason ?? (choice && (choice.finish_reason ?? choice.stop_reason)) ?? '').trim();
  const asNumber = (value) => value === null || value === undefined || value === '' || !Number.isFinite(Number(value)) ? null : Number(value);
  const completionTokens = asNumber(usage.completion_tokens ?? usage.output_tokens ?? result.completion_tokens);
  const totalTokens = asNumber(usage.total_tokens ?? result.total_tokens);
  const reply = String(result.reply ?? (choice && choice.message && choice.message.content) ?? '');
  const tail = reply.trimEnd().split(/\r?\n/).pop().trim();
  const reasons = [];
  const serverLength = /(length|max.?tokens|token.?limit)/i.test(finishReason);
  const tokenLimit = completionTokens !== null && Number.isFinite(Number(requestedMaxTokens)) && completionTokens >= Number(requestedMaxTokens);
  if (serverLength) reasons.push('服务器结束原因指向生成长度上限');
  if (tokenLimit) reasons.push('输出 tokens 达到本次请求上限（客户端推断）');
  if (/^#{1,6}\s+\S/.test(tail)) reasons.push('最后一个非空行是标题，标题后没有正文');
  if ((reply.match(/```/g) || []).length % 2) reasons.push('代码围栏未闭合');
  if ((reply.match(/“/g) || []).length !== (reply.match(/”/g) || []).length) reasons.push('中文双引号未闭合');
  if ((reply.match(/‘/g) || []).length !== (reply.match(/’/g) || []).length) reasons.push('中文单引号未闭合');
  if (/[：:]$/.test(tail)) reasons.push('回答以冒号结束，后续内容可能缺失');
  const completionFlag = serverLength ? 'length_limit'
    : tokenLimit ? 'suspected_length_limit'
      : reasons.length ? 'suspected_truncated'
        : /^(stop|end_turn|complete|completed)$/i.test(finishReason) ? 'complete'
          : finishReason ? 'finished_with_reason' : 'not_reported';
  return { finishReason, completionTokens, totalTokens, completionFlag, reasons };
}

// messages：[{role:'user'|'assistant', content:'...'}, ...]，最后一条必须是用户的提问
async function askAgent(messages, { session, version, evidence = [] } = {}) {
  const C = window.CONFIG;
  const keep = messages.slice(-(C.KEEP_TURNS * 2 + 1));          // 只保留最近几轮（记忆窗口）
  let res;
  try {
    res = await fetch(C.LAB + '/api/hw3/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        project: C.PROJECT,
        system: window.buildSystem(evidence),
        messages: keep,
        session: session || '',
        version: version || C.VERSION,
        temperature: C.TEMPERATURE,
        max_tokens: C.MAX_TOKENS,
      }),
    });
  } catch (e) {
    throw new Error('连不上服务器：请检查网络（' + e.message + '）');
  }
  let r;
  try { r = await res.json(); } catch (e) { throw new Error('服务器返回格式错误（HTTP ' + res.status + '）'); }
  if (!res.ok || !r.ok) throw new Error(r.msg || ('请求失败（HTTP ' + res.status + '）'));
  r.diagnostics = diagnoseCompletion(r, C.MAX_TOKENS);
  return r;   // 原始回答保持不变；diagnostics 只记录结束原因、用量和客户端完整性警示。
}

// 给一条回答打标签（测试页用）：label 如 correct / partial / wrong / refused / ok_refusal / over_refusal
async function labelLog(logId, label, note = '') {
  const C = window.CONFIG;
  let res;
  try {
    res = await fetch(C.LAB + '/api/hw3/label', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ project: C.PROJECT, log_id: logId, label, note }),
    });
  } catch (e) {
    throw new Error('连不上服务器：请检查网络（' + e.message + '）');
  }
  let body;
  try { body = await res.json(); } catch (e) { throw new Error('标签服务返回格式错误（HTTP ' + res.status + '）'); }
  if (!res.ok || !body.ok) throw new Error(body.msg || ('标签保存失败（HTTP ' + res.status + '）'));
  return body;
}

// 把模型回答安全地显示成 HTML：先转义，再处理 **粗体**、`代码`、换行（不执行模型输出里的任何 HTML）
function renderReply(text) {
  const esc = String(text || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  return esc.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\n/g, '<br>');
}

window.askAgent = askAgent; window.labelLog = labelLog; window.renderReply = renderReply; window.newSession = newSession; window.diagnoseCompletion = diagnoseCompletion;

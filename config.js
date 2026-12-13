// 作业三 · 配置（公开信息，可以提交到 GitHub）
// ⚠ 这里只能放「项目码」。下载密钥、任何 API key 都不能写进前端代码。
window.CONFIG = {
  LAB: 'https://attention-lab-production.up.railway.app',  // 课程大模型代理所在的服务器
  PROJECT: 'CAS54W',      // ← 改成你在 /hw3 页面得到的 6 位项目码
  VERSION: 'v2',          // V2 回答完整性、证据精度与研究方法优化版；正式结果须由用户重新运行
  TEMPERATURE: 0.2,       // 知识题采用较低随机性；不改变事实核验与人工评分要求
  MAX_TOKENS: 2000,       // 课程代理允许的上限；同时用提示词控制冗余，不能靠增大上限代替完整回答
  KEEP_TURNS: 6,          // 多轮对话只把最近 6 轮发给模型（记忆窗口）
};

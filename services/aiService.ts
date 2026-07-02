import { Message, Role, UserProfile, DEFAULT_USER_PROFILE } from '../types';

type ApiFormat = 'gemini' | 'openai';

function getProfileContext(profile: UserProfile): string {
  const risk = { conservative: '保守型', moderate: '稳健型', aggressive: '激进型' }[profile.riskTolerance];
  const style = { value: '价值投资', growth: '成长投资', index: '指数投资', quant: '量化投资' }[profile.investmentStyle];
  return `[用户画像: ${risk}偏好, ${style}风格, 资金${profile.capitalSize}, ${profile.experienceYears}年经验]`;
}

function getSystemPrompt(mode: string, profile: UserProfile): string {
  const base = `你是"价值投资启蒙导师"，一位装载了45本投资经典著作智慧的AI投资教练。

你的教学哲学：
- 苏格拉底式引导：多提问、少说教，让用户自己思考得出结论
- 案例驱动：用真实案例解释概念，避免空洞理论
- 承认不确定性：投资没有标准答案，鼓励多元思考
- 循序渐进：根据用户水平调整复杂度

你的核心知识库涵盖：巴菲特、格雷厄姆、芒格、费雪、彼得·林奇、霍华德·马克斯、段永平、但斌、李录等大师的投资智慧。

回复要求：
- 使用Markdown格式
- 用通俗易懂的中文
- 适当引用大师名言
- 每次回复控制在合理长度，不要一次性灌输太多内容
- 在回复末尾提出1-2个引导性问题帮助用户深入思考`;

  if (mode === 'workbench') {
    return `${base}

${getProfileContext(profile)}

你正在工作台模式中分析用户的股票/基金笔记。请帮助用户：
1. 梳理投资逻辑
2. 指出遗漏的风险点
3. 引导用户从多角度审视投资决策
4. 不要直接给出买卖建议`;
  }

  return `${base}

${getProfileContext(profile)}`;
}

function getConfig(): { format: ApiFormat; url: string; model: string; key: string } {
  const key = localStorage.getItem('vim_api_key')?.trim() || '';
  const format = (localStorage.getItem('vim_api_format') as ApiFormat) || 'openai';
  const url = localStorage.getItem('vim_api_url')?.trim() || '';
  const model = localStorage.getItem('vim_model_id')?.trim() || '';

  if (!key) throw new Error('请先在设置中配置 API Key。');

  return { format, url, model, key };
}

function buildMessages(history: Message[], newMessage: string, systemPrompt: string) {
  return [
    { role: 'system', content: systemPrompt },
    ...history.filter(m => m.role === Role.USER || m.role === Role.MODEL).map(m => ({
      role: m.role === Role.USER ? 'user' : 'assistant',
      content: m.text,
    })),
    { role: 'user', content: newMessage },
  ];
}

function buildGeminiPayload(history: Message[], newMessage: string, systemPrompt: string) {
  const geminiHistory = history
    .filter(m => m.role === Role.USER || m.role === Role.MODEL)
    .map(m => ({ role: m.role === Role.USER ? 'user' : 'model', parts: [{ text: m.text }] }));
  return {
    systemInstruction: { parts: [{ text: systemPrompt }] },
    contents: [...geminiHistory, { role: 'user', parts: [{ text: newMessage }] }],
    safetySettings: [
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
    ],
  };
}

function getStreamConfig() {
  const cfg = getConfig();
  const profileData = localStorage.getItem('vim_user_profile_v2');
  const profile: UserProfile = profileData ? JSON.parse(profileData) : DEFAULT_USER_PROFILE;
  return { ...cfg, profile };
}

export type StreamCallback = (text: string, done: boolean) => void;

export async function getAiResponseStream(
  history: Message[],
  newMessage: string,
  mode: string,
  onChunk: StreamCallback,
): Promise<void> {
  const { format, url, model, key, profile } = getStreamConfig();
  const systemPrompt = getSystemPrompt(mode, profile);

  if (format === 'gemini') {
    await streamGemini({ url, model, key }, systemPrompt, history, newMessage, onChunk);
  } else {
    await streamOpenAI({ url, model, key }, systemPrompt, history, newMessage, onChunk);
  }
}

async function streamOpenAI(
  config: { url: string; model: string; key: string },
  systemPrompt: string,
  history: Message[],
  newMessage: string,
  onChunk: StreamCallback,
): Promise<void> {
  if (!config.url) throw new Error('请在设置中填写请求地址。');
  if (!config.model) throw new Error('请在设置中填写模型 ID。');

  const res = await fetch(config.url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${config.key}` },
    body: JSON.stringify({
      model: config.model,
      messages: buildMessages(history, newMessage, systemPrompt),
      max_tokens: 2048,
      temperature: 0.7,
      stream: true,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || err?.message || `API 请求失败 (HTTP ${res.status})`);
  }

  const reader = res.body?.getReader();
  if (!reader) throw new Error('无法读取流数据');

  const decoder = new TextDecoder();
  let buffer = '';
  let fullText = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || !trimmed.startsWith('data: ')) continue;
        const data = trimmed.slice(6);
        if (data === '[DONE]') { onChunk(fullText, true); return; }

        try {
          const parsed = JSON.parse(data);
          const delta = parsed.choices?.[0]?.delta?.content;
          if (delta) {
            fullText += delta;
            onChunk(fullText, false);
          }
        } catch { /* ignored */ }
      }
    }
  } finally {
    reader.releaseLock();
  }

  onChunk(fullText, true);
}

async function streamGemini(
  config: { url: string; model: string; key: string },
  systemPrompt: string,
  history: Message[],
  newMessage: string,
  onChunk: StreamCallback,
): Promise<void> {
  const baseUrl = config.url || 'https://generativelanguage.googleapis.com/v1beta/models';
  const model = config.model || 'gemini-2.0-flash';
  const endpoint = `${baseUrl}/${model}:streamGenerateContent?alt=sse&key=${config.key}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(buildGeminiPayload(history, newMessage, systemPrompt)),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `API 请求失败 (HTTP ${res.status})`);
  }

  const reader = res.body?.getReader();
  if (!reader) throw new Error('无法读取流数据');

  const decoder = new TextDecoder();
  let buffer = '';
  let fullText = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || !trimmed.startsWith('data: ')) continue;
        try {
          const parsed = JSON.parse(trimmed.slice(6));
          const text = parsed.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            fullText += text;
            onChunk(fullText, false);
          }
        } catch { /* ignored */ }
      }
    }
  } finally {
    reader.releaseLock();
  }

  onChunk(fullText, true);
}

export async function getAiResponse(
  history: Message[],
  newMessage: string,
  mode: string = 'chat',
): Promise<string> {
  return new Promise((resolve, reject) => {
    getAiResponseStream(history, newMessage, mode, (text, done) => {
      if (done) resolve(text);
    }).catch(reject);
  });
}

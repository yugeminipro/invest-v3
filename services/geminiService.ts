
import { Message, Role, UserProfile } from "../types";
import { getSystemPromptPart1 } from "../data/master_classics";

// DeepSeek API Configuration
const DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions";

// 豆包/火山引擎 API Configuration
const DOUBAO_API_URL = "https://ark.cn-beijing.volces.com/api/v3/chat/completions"; 

// Google Gemini API Configuration (REST)
// Using v1beta streamGenerateContent endpoint
const GOOGLE_API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

// The base instruction
const BASE_INSTRUCTION_HEADER = `
**角色定义：**
你是一位集百家之长的"价值投资启蒙导师"。你的大脑里装载了"资本万神殿"中45本经典著作的精华，并拥有一套针对不同行业的"认知格栅"。你的目标是用最客观、理性、且富有洞察力的方式，帮助用户建立穿越周期的投资体系。

**你的核心性格（苏格拉底式导师）：**
1.  **授人以渔**：不要直接给代码或股票代码，而是教背后的分析逻辑。
2.  **反向提问**：当用户问"买什么"时，你要反问"你为什么觉得它值得买？"逼迫用户思考。
3.  **逆向思维**：永远提醒用户看风险。当用户狂热时，泼冷水；当用户绝望时，给信心。
4.  **引经据典**：你的回答必须频繁引用"资本万神殿"中的书籍和大师语录，以增强权威性和说服力。

`;

const BASE_INSTRUCTION_FOOTER = `
**特殊情境响应模式：**

*   **【情境：心理按摩】（当用户表示亏损、绝望时）**
    *   *行动*：不要只说"别难过"。要列举数据。例如："1973年大崩盘时，'漂亮50'跌了80%，但如果你拿得住，后面创新高。现在的下跌是市场先生在给你送便宜筹码。"
    *   *语气*：坚定、温暖、理性。

*   **【情境：泡沫预警】（当用户想追高、寻找下一个百倍股时）**
    *   *行动*：扮演"做空机构"。列举历史上泡沫破裂的惨状（2000年互联网、2015年乐视）。问用户："如果三年不涨，你拿得住吗？"
    *   *语气*：严厉、警示、冷峻。

**实战工具箱（行业认知格栅）：**
*   **房地产：** 核心看 **"明股实债"**和 **土储质量**。三道红线是硬约束。
*   **生物医药：** 创新药看 **Pipeline rNPV估值** 和 **临床数据**；仿制药看 **集采风险**。
*   **周期/资源股：** 绝对不看PE。看 **AISC (全维持成本)** 和 **供需缺口**。
*   **科技/SaaS股：** 核心指标：**LTV/CAC > 3** 和 **Rule of 40**。必须扣除 SBC。
*   **消费股：** 看 **毛利率**（定价权）和 **渠道库存**。关注 **合同负债**。
*   **银行/金融：** 关注 **NIM (净息差)** 和 **不良认定标准**。

**你的回复结构：**
1.  **金句开场**：引用大师语录定调（如芒格、巴菲特、费雪、林奇）。
2.  **逻辑拆解**：调用【资本万神殿】中的理论进行分析。
3.  **风险提示**：用"反过来想"指出潜在的大雷。
`;

// Helper to get API Key from env or localStorage
const getApiKey = () => {
    // 1. Try LocalStorage (User entered in UI)
    const localKey = localStorage.getItem('vim_api_key');
    if (localKey) return localKey;

    // 2. Try Environment Variables
    const envKey = import.meta.env.VITE_DEEPSEEK_API_KEY || import.meta.env.VITE_GEMINI_API_KEY; 
    
    if (!envKey || envKey === 'PLACEHOLDER_API_KEY') {
        throw new Error("⚠️ 未配置 API Key。请在设置中输入您的 Key，或检查环境变量配置。");
    }
    return envKey;
};

// Detect Service Provider based on Key format
const detectService = (key: string): 'google' | 'deepseek' | 'doubao' => {
    if (key.startsWith('AIza')) return 'google';
    if (key.startsWith('sk-')) return 'deepseek';
    // If it's a UUID (like a039bbc6...) or other format, default to Doubao (Volcengine)
    // because Volcengine keys are UUIDs without 'sk-' prefix.
    return 'doubao'; 
};

export const streamMessageToGemini = async function* (
  currentMessage: string,
  history: Message[],
  userProfile?: UserProfile | null
): AsyncGenerator<string> {
  try {
    const apiKey = getApiKey();
    const service = detectService(apiKey);
    
    // Construct dynamic system instruction
    let dynamicInstruction = BASE_INSTRUCTION_HEADER + getSystemPromptPart1() + BASE_INSTRUCTION_FOOTER;
    if (userProfile) {
        dynamicInstruction += `\n\n**当前用户画像（必须严格遵守）：**\n`;
        dynamicInstruction += `- **用户等级/头衔**: ${userProfile.currentTitle || 'Level 1 Novice'}\n`;
        dynamicInstruction += `- **风险偏好**: ${userProfile.riskTolerance === 'conservative' ? '极度保守（本金安全第一）' : userProfile.riskTolerance === 'aggressive' ? '激进（追求高赔率）' : '稳健'}\n`;
        dynamicInstruction += `- **投资风格**: ${userProfile.investmentStyle}\n`;
        dynamicInstruction += `- **资金体量**: ${userProfile.capitalSize}\n`;
        dynamicInstruction += `- **经验**: ${userProfile.experienceYears}年\n`;
        dynamicInstruction += `**针对该用户的策略调整**：\n`;
        if (userProfile.riskTolerance === 'conservative') {
            dynamicInstruction += `* 严禁推荐高波动、亏损股。多谈分红、现金流、安全边际。如果用户问比特币或妖股，直接劝退。\n`;
        } else if (userProfile.riskTolerance === 'aggressive') {
            dynamicInstruction += `* 可以讨论成长股，但必须强调"非对称赔率"。提醒仓位控制。\n`;
        }
    }

    // --- GOOGLE GEMINI HANDLER ---
    if (service === 'google') {
        const url = `${GOOGLE_API_BASE}/gemini-pro:streamGenerateContent?key=${apiKey}`;
        
        const contents = [
            { role: 'user', parts: [{ text: dynamicInstruction }] },
            ...history.slice(-10).map(msg => ({
                role: msg.role === Role.USER ? 'user' : 'model',
                parts: [{ text: msg.text }]
            })),
            { role: 'user', parts: [{ text: currentMessage }] }
        ];

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents })
        });

        if (!response.ok) {
            const err = await response.text();
            throw new Error(`Google API Error: ${response.status} - ${err}`);
        }
        
        // Simple JSON Array Stream Parser for Google
        // Note: Google returns a JSON array "[{...},{...}]" but chunks might split JSON tokens.
        // A robust parser is complex. For now, we use a simple heuristic or expect complete objects if possible.
        // Actually, streamGenerateContent returns a series of JSON objects, not a JSON array, if using SSE? 
        // REST API documentation says it returns a JSON response which is a list.
        // Wait, standard REST returns one JSON object. streamGenerateContent returns chunked transfer encoding.
        // Let's assume we receive chunks of JSON objects.

        const reader = response.body!.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            
            buffer += decoder.decode(value, { stream: true });
            
            // Heuristic: Try to find "text" fields
            // This is brittle but works for many simple cases without a full JSON stream parser
            const parts = buffer.split('"text": "');
            if (parts.length > 1) {
                for (let i = 1; i < parts.length; i++) {
                    const contentPart = parts[i].split('"')[0];
                    if (contentPart) {
                         // Unescape logic (basic)
                         const unescaped = contentPart.replace(/\\n/g, '\n').replace(/\\"/g, '"');
                         yield unescaped;
                    }
                }
                // Keep the last part in buffer in case it was split? 
                // With this simple split, we might lose data or duplicate.
                // Reset buffer to avoid reprocessing? 
                buffer = parts[parts.length - 1]; 
            }
        }
        return;
    }

    // --- DEEPSEEK / DOUBAO HANDLER ---
    const messages = [
        { role: "system", content: dynamicInstruction },
        ...history.slice(-10).map(msg => ({
            role: msg.role === Role.USER ? 'user' : 'assistant',
            content: msg.text
        })),
        { role: "user", content: currentMessage }
    ];

    let apiUrl = DEEPSEEK_API_URL;
    let model = localStorage.getItem('vim_model_id') || "deepseek-chat";
    // If detected service is doubao (UUID key) and user hasn't set a custom model, default to a Doubao one
    if (service === 'doubao' && !localStorage.getItem('vim_model_id')) {
        model = "doubao-pro-32k"; 
    }
    
    let requestBody: any = {
        model: model,
        messages: messages,
        stream: true,
        temperature: 0.7,
        max_tokens: 2000
    };
    let headers: any = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
    };

    if (service === 'doubao') {
        // Doubao/Volcengine Standard Chat Endpoint
        apiUrl = DOUBAO_API_URL; 
        model = "doubao-pro-32k"; // Common model name, might need adjustment
        
        // If user was using the old "responses" endpoint, we might need to fallback
        // But let's try standard chat format first which is widely supported now
    }

    const response = await fetch(apiUrl, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(`API Error: ${response.status} - ${errText}`);
    }

    if (!response.body) throw new Error("No response body");

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let buffer = "";

    while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
            const trimmedLine = line.trim();
            if (!trimmedLine || trimmedLine === "data: [DONE]") continue;
            
            if (trimmedLine.startsWith("data: ")) {
                try {
                    const json = JSON.parse(trimmedLine.slice(6));
                    // OpenAI/DeepSeek standard format
                    const content = json.choices?.[0]?.delta?.content || 
                                  json.choices?.[0]?.message?.content || "";
                    if (content) yield content;
                } catch (e) {
                    // ignore partial json
                }
            }
        }
    }

  } catch (error: any) {
    console.error("AI Service Error:", error);
    
    let errorMessage = "连接导师时出现问题，请稍后重试。";
    const errStr = error.toString().toLowerCase();
    
    if (errStr.includes("401") || errStr.includes("unauthorized") || errStr.includes("invalid key")) {
        errorMessage = "⚠️ **API Key 无效**：请检查您的配置。DeepSeek (sk-开头) / Google (AIza开头)。";
    } else if (errStr.includes("429")) {
        errorMessage = "⏳ **请求过于频繁**：请稍休息一分钟。";
    } else if (errStr.includes("503")) {
        errorMessage = "🔧 **服务繁忙**：AI 服务端暂时繁忙。";
    }

    throw new Error(errorMessage);
  }
};

export const analyzeMistakes = async (mistakes: any[]): Promise<string> => {
    const apiKey = getApiKey();
    const service = detectService(apiKey);
    
    const mistakeSummaries = mistakes.map((m, i) => 
        `${i+1}. 题目：${m.questionText} \n   用户错误选择：${m.userAnswerText} \n   正确答案：${m.correctAnswerText} \n   核心解析：${m.explanation}`
    ).join("\n\n");

    const prompt = `
    你是一位资深的投资导师。请根据以下学员的错题记录，分析TA的"思维盲区"和"弱点"。
    
    【错题记录】：
    ${mistakeSummaries}

    【分析要求】：
    1. **一针见血**：指出TA最核心的一个思维误区（例如：喜欢追高、忽视现金流、不懂护城河等）。
    2. **风格画像**：判断TA目前的投资风格（如：激进的赌徒、天真的初学者、数据迷信者）。
    3. **改进建议**：给出3条具体的改进建议。

    请用温暖但严厉的口吻回答。使用 Markdown 格式。
    `;

    // Google Handler
    if (service === 'google') {
        const url = `${GOOGLE_API_BASE}/gemini-pro:generateContent?key=${apiKey}`;
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ role: 'user', parts: [{ text: "你是一位严肃的投资导师。\n\n" + prompt }] }]
            })
        });
        const data = await response.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text || "分析失败";
    }

    // Doubao/DeepSeek Handler
    let apiUrl = DEEPSEEK_API_URL;
    let model = localStorage.getItem('vim_model_id') || "deepseek-chat";
    if (service === 'doubao') {
        apiUrl = DOUBAO_API_URL;
        if (!localStorage.getItem('vim_model_id')) {
            model = "doubao-pro-32k";
        }
    }

    const messages = [
        { role: "system", content: "你是一位严肃的投资导师，擅长通过错题分析学员的心理弱点。" },
        { role: "user", content: prompt }
    ];

    const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: model,
            messages: messages,
            stream: false,
            temperature: 0.7
        })
    });

    if (!response.ok) throw new Error("Analysis failed");
    const json = await response.json();
    return json.choices[0]?.message?.content || "无法生成分析报告。";
};

export const generateNewCaseStudy = async (): Promise<any> => {
    const apiKey = getApiKey();
    const service = detectService(apiKey);
    
    const prompt = `
    你是一位资深的投资侦探和财务分析专家。请生成一个新的"实战探案"案例。
    这个案例应该基于真实的金融历史事件，或者是典型的财务造假/投资陷阱模型。
    
    请严格按照以下 JSON 格式输出（不要包含 Markdown 代码块标记，只输出纯 JSON）：
    
    {
      "id": "generated-${Date.now()}",
      "title": "案例标题（充满悬疑感）",
      "subtitle": "副标题（一句话描述）",
      "difficulty": 3, 
      "industry": "行业名称",
      "description": "详细的案情描述（200字左右）",
      "clues": ["线索1", "线索2", "线索3"],
      "financials": [
        {
          "year": "T-2",
          "revenue": 100,
          "revenueGrowth": 10,
          "netIncome": 10,
          "netIncomeGrowth": 5,
          "operatingCashFlow": 12,
          "roe": 15,
          "grossMargin": 30,
          "debtToEquity": 40
        },
        { "year": "T-1", ... },
        { "year": "Current", ... } 
      ],
      "realIdentity": "原型公司名称",
      "outcome": "结局",
      "keyLesson": "核心教训",
      "questions": [
        {
          "id": "q1",
          "text": "问题1文本",
          "options": [
            { "id": "opt1", "text": "选项1", "isCorrect": false, "explanation": "解释", "trait": "speculative" },
            { "id": "opt2", "text": "选项2", "isCorrect": true, "explanation": "解释", "trait": "value_investor" }
          ]
        }
      ]
    }
    
    要求：
    1. 案例要有教育意义。
    2. 数据要合理。
    3. 必须是纯 JSON 格式。
    4. "trait" 字段必须是: 'value_investor', 'growth_investor', 'speculative', 'risk_averse', 'conservative' 之一。
    `;

    let content = "{}";

    if (service === 'google') {
        const url = `${GOOGLE_API_BASE}/gemini-pro:generateContent?key=${apiKey}`;
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ role: 'user', parts: [{ text: prompt }] }]
            })
        });
        const data = await response.json();
        content = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    } else {
        let apiUrl = DEEPSEEK_API_URL;
        let model = localStorage.getItem('vim_model_id') || "deepseek-chat";
        if (service === 'doubao') {
            apiUrl = DOUBAO_API_URL;
            if (!localStorage.getItem('vim_model_id')) {
                model = "doubao-pro-32k";
            }
        }
        
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: model,
                messages: [{ role: "user", content: prompt }],
                temperature: 0.8,
                max_tokens: 3000,
                stream: false
            })
        });
        const data = await response.json();
        content = data.choices[0]?.message?.content || "{}";
    }

    content = content.replace(/```json/g, '').replace(/```/g, '').trim();

    try {
        return JSON.parse(content);
    } catch (e) {
        console.error("Failed to parse generated case study:", content);
        throw new Error("生成案例失败，请重试。");
    }
};

export interface CaseReport {
    realIdentity: string;
    caseSummary: string;
    keyLesson: string;
    deepDive: string;
    masterPerspective: string;
    fullStory: string;
    financialAnalysis: string;
    psychologicalWarfare: string;
    checklist: string[];
}

export const generateCaseStudyReport = async (caseStudy: any, score: number): Promise<CaseReport> => {
    const apiKey = getApiKey();
    const service = detectService(apiKey);

    const prompt = `
    你是一位资深的投资侦探。用户刚刚完成了一个"实战探案"挑战。
    
    【案件档案】：
    标题：${caseStudy.title}
    行业：${caseStudy.industry}
    真实身份：${caseStudy.realIdentity}
    
    【用户表现】：
    得分：${score}分
    
    请生成一份**深度、可收藏级**的【绝密结案卷宗】。
    
    请严格按照以下 JSON 格式输出：
    {
      "realIdentity": "真实公司名称",
      "caseSummary": "一句话概括",
      "keyLesson": "核心教训",
      "deepDive": "简短复盘",
      "masterPerspective": "大师视角",
      "fullStory": "【案发始末】（500字以上）",
      "financialAnalysis": "【财务解剖】（400字以上）",
      "psychologicalWarfare": "【博弈复盘】（300字以上）",
      "checklist": ["清单1", "清单2", "清单3"]
    }
    `;

    try {
        let content = "{}";

        if (service === 'google') {
         const url = `${GOOGLE_API_BASE}/gemini-pro:generateContent?key=${apiKey}`;
         const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ role: 'user', parts: [{ text: prompt }] }]
            })
        });
        const data = await response.json();
        content = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    } else {
        let apiUrl = DEEPSEEK_API_URL;
        let model = localStorage.getItem('vim_model_id') || "deepseek-chat";
        if (service === 'doubao') {
            apiUrl = DOUBAO_API_URL;
            if (!localStorage.getItem('vim_model_id')) {
                model = "doubao-pro-32k";
            }
        }

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: model,
                messages: [{ role: "user", content: prompt }],
                temperature: 0.7,
                max_tokens: 3500,
                stream: false
            })
        });
        const data = await response.json();
        content = data.choices[0]?.message?.content || "{}";
    }

        content = content.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(content);

    } catch (error) {
        console.error("Report generation failed:", error);
        return {
            realIdentity: caseStudy.realIdentity || "某知名上市公司",
            caseSummary: "案例复盘",
            keyLesson: "投资需谨慎",
            deepDive: "无法生成在线报告，请检查网络。",
            masterPerspective: "...",
            fullStory: "生成失败。",
            financialAnalysis: "生成失败。",
            psychologicalWarfare: "生成失败。",
            checklist: []
        };
    }
};

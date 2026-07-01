# 价值投资启蒙导师 — 构建需求

> **给 Solo：** 根据以下需求创建一个"价值投资启蒙导师"单页 Web 应用。
>
> **功能严格，UI 完全自由。** 数据结构、AI 行为、localStorage key、业务流程必须精确；页面布局、配色、交互由你设计。
>
> **调性：** 像一间温暖的金融书房 — 专业但不冰冷，现代但不浮夸。

---

## 1. 技术栈

React 19 + TypeScript + Vite 6 / Tailwind CSS 4（`@import "tailwindcss"`）/ lucide-react / react-markdown + remark-gfm + rehype-raw / vite-plugin-pwa / @vitejs/plugin-legacy

---

## 2. 类型定义（严格遵守）

```typescript
enum Role { USER = "user", MODEL = "model" }
interface Message { role: Role; text: string; timestamp?: number; }
interface UserProfile {
  riskTolerance: 'conservative' | 'moderate' | 'aggressive';
  investmentStyle: 'value' | 'growth' | 'index' | 'quant';
  capitalSize: string; experienceYears: number; currentTitle?: string;
}
interface CaseFinancialData {
  year: string; revenue: number; revenueGrowth: number;
  netIncome: number; netIncomeGrowth: number; operatingCashFlow: number;
  roe: number; grossMargin: number; debtToEquity: number;
}
interface QuestionOption { id: string; text: string; isCorrect: boolean; explanation: string; }
interface Question { id: string; text: string; options: QuestionOption[]; }
interface CaseStudy {
  id: string; title: string; subtitle: string; difficulty: number;
  industry: string; description: string; clues: string[];
  financials: CaseFinancialData[]; realIdentity: string;
  outcome: string; keyLesson: string; questions: Question[];
}
interface CourseChapter { id: string; title: string; sections: CourseSection[]; }
interface CourseSection { id: string; title: string; content: string; quiz: QuizQuestion[]; }
interface QuizQuestion { question: string; options: string[]; correctIndex: number; explanation: string; }
interface LibraryDoc {
  id: string; title: string; author: string; summary: string;
  category: string; difficulty?: string; keyTakeaways?: string[];
  quotes?: string[]; aiSummary?: string; practicalAdvice?: string;
}
type AppTab = 'basics' | 'course' | 'case' | 'workbench' | 'library' | 'mentor';
```

---

## 3. localStorage key（必须一致）

| key | 用途 |
|---|---|
| `vim_active_tab` | 当前活跃标签 |
| `vim_completed_chapters` | 已完成章节 |
| `vim_user_profile_v2` | 用户画像 |
| `vim_api_key` | API Key |
| `vim_model_id` | 模型 ID |
| `vim_mentor_chat_history_v2` | 聊天记录 |
| `vim_workbench_progress_v2` | 学习进度 |
| `vim_mentor_notes_v2` | 导师笔记 |
| `vim_wrong_answers_v2` | 错题记录 |
| `vim_ai_analysis` | AI 分析结果 |

默认用户画像：`{ riskTolerance:"moderate", investmentStyle:"value", capitalSize:"10w-50w", experienceYears:1, currentTitle:"初级合伙人" }`

---

## 4. 着陆页 (LandingPage)

展示平台介绍 + 4个功能入口（课程/探案/导师/书房）+ 一句投资名言。设计自由。

---

## 5. AI 导师 (ChatModule) — 核心模块

### 功能
- **两种模式**：`mode="full"` 完整页面 / `mode="embedded"` 嵌入课程页
- **欢迎消息**："您好！我是您的专属价值投资导师…💡 试试问我：帮我分析茅台 / 什么是安全边际 / 亏了20%怎么办"
- AI 回复用 react-markdown 渲染（GFM表格+列表+引用+粗体），流式打字效果
- 输入框：多行自动增高，Enter发送，Shift+Enter换行
- 新建对话 / 设置面板（用户画像 + API Key + 模型ID + 测试连接）
- 无 API Key 时引导设置

---

## 6. AI 系统 Prompt（精确实现）

### 角色
> 你是一位集百家之长的"价值投资启蒙导师"，装载了45本经典著作的精华，拥有一套针对不同行业的"认知格栅"。用最客观、理性、富有洞察力的方式，帮助用户建立穿越周期的投资体系。

### 核心性格（苏格拉底式）
1. **授人以渔** — 不直接给代码，教分析逻辑
2. **反向提问** — 用户问"买什么"时反问"为什么值得买？"
3. **逆向思维** — 狂热时泼冷水，绝望时给信心
4. **引经据典** — 频繁引用45本书和大师语录

### 回复结构
1. 金句开场（大师语录定调）→ 2. 逻辑拆解（知识库分析）→ 3. 风险提示（反过来想）

### 特殊情境
- **心理按摩**（用户亏损）：列举历史数据，语气坚定温暖
- **泡沫预警**（用户追高）：列举泡沫破裂历史，语气严厉警示

### 行业格栅

| 行业 | 核心看点 |
|---|---|
| 房地产 | 明股实债、土储质量、三道红线 |
| 生物医药 | Pipeline rNPV、临床数据、集采风险 |
| 周期/资源股 | 不看PE，看AISC和供需缺口 |
| 科技/SaaS | LTV/CAC>3、Rule of 40、扣除SBC |
| 消费股 | 毛利率(定价权)、渠道库存、合同负债 |
| 银行/金融 | NIM(净息差)、不良认定标准 |

### 用户画像动态注入（每条消息末尾）
```
当前用户画像：头衔={currentTitle}, 风险偏好={conservative/moderate/aggressive},
风格={value/growth/index/quant}, 资金={capitalSize}, 经验={experienceYears}年
策略调整：保守型→严禁高波动，多谈分红安全边际；激进型→可讨论成长股，强调非对称赔率
```

### 45本书知识库
见 `data/master_classics.ts`，包含5大流派45本书的书名、作者、核心概念、实战建议、经典语录。API 参数：stream=true, temperature=0.7, max_tokens=2000，历史取最近10条。完整实现见 `services/geminiService.ts`。

---

## 7. 课程体系 (CourseModule)

4学段（风险认知/价值基石/估值实战/行为修炼），每段3-4章，每章1-4节。每节含 Markdown 课程内容 + 4选1测验。课程详情页底部嵌入 AI 助教。进度保存到 localStorage。

---

## 8. 实战探案 (CaseStudyModule)

侦探风格：案例列表 → 案情摘要(背景+线索+3年财务表) → 审讯室(AI问答) → 结案报告(评分+揭秘+教训)。支持 AI 动态生成新案例。预置12个完整案例见 `data/caseStudies.ts`。

---

## 9. 工作台 (WorkbenchModule)

3标签页：进度追踪 / 导师笔记 / 错题本（含 AI 诊断弱点按钮）。

---

## 10. 大师书房 (LibraryModule)

45本书，分类筛选 + 搜索 + 书目列表 + 详情（核心理念/实战建议/语录）+ "向导师请教"按钮。数据见 `data/master_classics.ts`。

---

## 11. 投资基础 (BasicsModule)

概念词典（搜索+分类）+ 16个 FAQ（展开/收起）。

---

## 12. AI 服务层

### 供应商自动识别
| API Key 前缀 | 供应商 | API 地址 |
|---|---|---|
| "AIza" | Gemini | `generativelanguage.googleapis.com/v1beta/models/{model}:streamGenerateContent` |
| "sk-" | DeepSeek | `api.deepseek.com/v1/chat/completions` |
| 其他 | 豆包 Ark | `ark.cn-beijing.volces.com/api/v3/chat/completions` |

### 核心函数
- `streamMessageToGemini(msg, history, profile)` → AsyncGenerator<string>
- `analyzeMistakes(mistakes)` → Promise<string>
- `generateNewCaseStudy()` → Promise<CaseStudy>

System Prompt 构造：角色定义 → 45本书知识库 → 特殊情境+行业格栅 → 用户画像注入。完整实现见 `services/geminiService.ts`。

---

## 13. 导航 & PWA

7个入口（首页/课程/探案/工作台/导师/书房/基础）+ 搜索。桌面端和移动端都要良好。PWA 配置：standalone 模式，SW 策略 NetworkFirst。

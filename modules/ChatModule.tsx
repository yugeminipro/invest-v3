import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Loader2, Trash2, ChevronDown, Sparkles, Download, Plus, MessageSquare, MoreVertical } from 'lucide-react';
import { Message, Role } from '../types';
import { getAiResponseStream } from '../services/aiService';
import { loadChatHistory, saveChatHistory } from '../services/dataService';
import MarkdownRenderer from '../components/MarkdownRenderer';

interface Props {
  mode?: 'full' | 'workbench';
  externalMessage?: string;
  onExternalMessageSent?: () => void;
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
}

const WELCOME_MSG: Message = {
  role: Role.MODEL,
  text: `你好！我是你的**价值投资启蒙导师** 🎓

我装载了45本投资经典著作的智慧，可以和你聊：

- 📖 投资基础概念（安全边际、护城河、ROE…）
- 🧠 大师投资哲学（巴菲特、芒格、格雷厄姆…）
- 📊 财务分析方法（三大报表、估值模型…）
- 🎯 投资心态修炼（认知偏差、知行合一…）

你可以直接问我任何投资问题，或者试试：
- "什么是安全边际？"
- "巴菲特和芒格的投资理念有什么区别？"
- "帮我分析一下ROE这个指标"`,
  timestamp: Date.now(),
};

function loadConversations(): Conversation[] {
  try {
    const raw = localStorage.getItem('vim_conversations');
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function saveConversations(convs: Conversation[]) {
  try { localStorage.setItem('vim_conversations', JSON.stringify(convs.slice(-20))); } catch {}
}

function generateId() { return `conv_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`; }

function summarize(messages: Message[]): string {
  const userMsgs = messages.filter(m => m.role === Role.USER);
  if (userMsgs.length === 0) return '新对话';
  const first = userMsgs[0].text.slice(0, 30);
  return first + (userMsgs[0].text.length > 30 ? '…' : '');
}

const ChatModule: React.FC<Props> = ({ mode = 'full', externalMessage, onExternalMessageSent }) => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConvId, setActiveConvId] = useState<string>('');
  const [loaded, setLoaded] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [showConvList, setShowConvList] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const activeConv = conversations.find(c => c.id === activeConvId);
  const messages = activeConv?.messages || [];

  useEffect(() => {
    const convs = loadConversations();
    if (convs.length === 0) {
      const newConv: Conversation = { id: generateId(), title: '新对话', messages: [WELCOME_MSG], createdAt: Date.now() };
      setConversations([newConv]);
      setActiveConvId(newConv.id);
    } else {
      setConversations(convs);
      setActiveConvId(convs[convs.length - 1].id);
    }
    setLoaded(true);
  }, []);

  const updateConv = useCallback((id: string, updates: Partial<Conversation>) => {
    setConversations(prev => {
      const next = prev.map(c => c.id === id ? { ...c, ...updates } : c);
      saveConversations(next);
      return next;
    });
  }, []);

  const scrollToBottom = useCallback((smooth = true) => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
    }
  }, []);

  useEffect(() => { if (loaded) scrollToBottom(false); }, [loaded, scrollToBottom]);
  useEffect(() => { if (loaded) scrollToBottom(); }, [messages, loading, streamingText, scrollToBottom, loaded]);

  const handleSend = useCallback(async (text?: string) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;

    const apiKey = localStorage.getItem('vim_api_key');
    if (!apiKey) {
      const errMsg: Message = { role: Role.MODEL, text: '⚠️ 请先在**设置**中配置 API 才能使用 AI 对话功能。', timestamp: Date.now() };
      const newMsgs: Message[] = [...messages, { role: Role.USER, text: msg, timestamp: Date.now() }, errMsg];
      updateConv(activeConvId, { messages: newMsgs, title: summarize(newMsgs) });
      setInput('');
      return;
    }

    const userMsg: Message = { role: Role.USER, text: msg, timestamp: Date.now() };
    const afterUser = [...messages, userMsg];
    updateConv(activeConvId, { messages: afterUser, title: summarize(afterUser) });
    setInput('');
    setLoading(true);
    setStreamingText('');

    try {
      const chatMode = mode === 'workbench' ? 'workbench' : 'chat';
      await getAiResponseStream(messages, msg, chatMode, (text, done) => {
        setStreamingText(text);
        if (done) {
          const modelMsg: Message = { role: Role.MODEL, text, timestamp: Date.now() };
          updateConv(activeConvId, { messages: [...afterUser, modelMsg] });
          setStreamingText('');
        }
      });
    } catch (err: any) {
      const errMsg: Message = { role: Role.MODEL, text: `❌ ${err.message || '请求失败，请检查 API Key 和网络。'}`, timestamp: Date.now() };
      updateConv(activeConvId, { messages: [...afterUser, errMsg] });
      setStreamingText('');
    } finally {
      setLoading(false);
    }
  }, [input, loading, mode, messages, activeConvId, updateConv]);

  const externalMessageRef = useRef<string | undefined>(undefined);
  useEffect(() => {
    if (externalMessage && externalMessage.trim() && externalMessage !== externalMessageRef.current) {
      externalMessageRef.current = externalMessage;
      handleSend(externalMessage);
      onExternalMessageSent?.();
    }
  }, [externalMessage, handleSend, onExternalMessageSent]);

  const handleNewConv = () => {
    const newConv: Conversation = { id: generateId(), title: '新对话', messages: [WELCOME_MSG], createdAt: Date.now() };
    setConversations(prev => { const next = [...prev, newConv]; saveConversations(next); return next; });
    setActiveConvId(newConv.id);
    setShowConvList(false);
  };

  const handleClear = () => {
    updateConv(activeConvId, { messages: [WELCOME_MSG], title: '新对话' });
  };

  const handleDeleteConv = (id: string) => {
    setConversations(prev => {
      const next = prev.filter(c => c.id !== id);
      saveConversations(next);
      if (id === activeConvId && next.length > 0) setActiveConvId(next[next.length - 1].id);
      return next;
    });
  };

  const handleExport = () => {
    const lines = messages.map(m => {
      const prefix = m.role === Role.USER ? '## 👤 用户' : '## 🎓 导师';
      return `${prefix}\n\n${m.text}`;
    });
    const md = `# 价值投资导师 - 对话记录\n\n导出时间：${new Date().toLocaleString('zh-CN')}\n\n---\n\n${lines.join('\n\n---\n\n')}`;
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `对话记录_${new Date().toISOString().slice(0, 10)}.md`;
    a.click(); URL.revokeObjectURL(url);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    setShowScrollBtn(scrollHeight - scrollTop - clientHeight > 100);
  };

  const displayMessages = streamingText
    ? [...messages, { role: Role.MODEL, text: streamingText, timestamp: Date.now() }]
    : messages;

  return (
    <div className="h-full flex flex-col">
      {mode === 'full' && (
        <div className="shrink-0 px-4 md:px-6 py-3 border-b border-stone-200 dark:border-stone-800
          bg-white/80 dark:bg-stone-900/80 glass flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
              <Sparkles size={16} className="text-white" />
            </div>
            <div>
              <h2 className="text-sm font-serif font-bold text-stone-800 dark:text-stone-100">AI 导师</h2>
              <p className="text-[10px] text-stone-400">装载45本经典的投资智囊</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={handleNewConv} className="p-2 rounded-lg text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors" title="新对话">
              <Plus size={15} />
            </button>
            <button onClick={handleExport} className="p-2 rounded-lg text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors" title="导出对话">
              <Download size={15} />
            </button>
            <div className="relative">
              <button onClick={() => setShowConvList(!showConvList)} className="p-2 rounded-lg text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors" title="历史对话">
                <MessageSquare size={15} />
              </button>
              {showConvList && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowConvList(false)} />
                  <div className="absolute right-0 top-full mt-1 z-50 w-64 max-h-72 overflow-y-auto py-2 rounded-2xl
                    bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 shadow-xl animate-fade-in">
                    {conversations.length === 0 ? (
                      <p className="px-4 py-3 text-xs text-stone-400">暂无对话</p>
                    ) : conversations.slice().reverse().map(conv => (
                      <div key={conv.id} className="flex items-center group">
                        <button
                          onClick={() => { setActiveConvId(conv.id); setShowConvList(false); }}
                          className={`flex-1 text-left px-4 py-2.5 text-sm truncate transition-colors ${
                            conv.id === activeConvId ? 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20' : 'text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-700'
                          }`}
                        >
                          {conv.title}
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleDeleteConv(conv.id); }}
                          className="p-1.5 mr-2 rounded opacity-0 group-hover:opacity-100 text-stone-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
            <button onClick={handleClear} className="p-2 rounded-lg text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors" title="清空对话">
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      )}

      <div ref={scrollRef} onScroll={handleScroll} className="flex-1 overflow-y-auto px-4 md:px-6 py-4 space-y-4">
        {displayMessages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === Role.USER ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] md:max-w-[70%] rounded-2xl px-4 py-3 ${
              msg.role === Role.USER
                ? 'bg-amber-500 text-white rounded-br-md'
                : 'bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 rounded-bl-md shadow-sm'
            }`}>
              {msg.role === Role.USER ? (
                <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.text}</p>
              ) : (
                <div className="text-sm">
                  <MarkdownRenderer content={msg.text} />
                  {streamingText && i === displayMessages.length - 1 && (
                    <span className="inline-block w-1.5 h-4 ml-0.5 bg-amber-500 animate-pulse rounded-sm" />
                  )}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && !streamingText && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
              <div className="flex items-center gap-2">
                <Loader2 size={14} className="animate-spin text-amber-500" />
                <span className="text-xs text-stone-400">导师正在思考…</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {showScrollBtn && (
        <button onClick={() => scrollToBottom()} className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10
          p-2 rounded-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 shadow-lg hover:scale-105 transition-transform">
          <ChevronDown size={16} className="text-stone-500" />
        </button>
      )}

      <div className="shrink-0 px-4 md:px-6 py-3 border-t border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-stone-900/80 glass">
        <div className="flex items-end gap-2 max-w-3xl mx-auto">
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="向导师提问…"
            rows={1}
            className="flex-1 resize-none px-4 py-2.5 rounded-xl text-sm
              bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700
              text-stone-800 dark:text-stone-100 placeholder-stone-400
              focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500
              transition-all max-h-32"
            style={{ height: 'auto', minHeight: '40px' }}
            onInput={e => {
              const t = e.currentTarget;
              t.style.height = 'auto';
              t.style.height = Math.min(t.scrollHeight, 128) + 'px';
            }}
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center
              bg-amber-500 hover:bg-amber-600 text-white
              disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatModule;

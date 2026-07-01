import React, { useState, useEffect, useRef } from 'react';
import { Briefcase, Save, Sparkles, FileText, TrendingUp, ArrowLeft, Trash2, Plus, Loader2 } from 'lucide-react';
import { getAiResponse } from '../services/aiService';
import MarkdownRenderer from '../components/MarkdownRenderer';
import { loadWorkbenchNotes, saveWorkbenchNote, updateWorkbenchNote, deleteWorkbenchNote, WorkbenchNote } from '../services/dataService';
import { Message, Role } from '../types';

const WorkbenchModule: React.FC = () => {
  const [notes, setNotes] = useState<WorkbenchNote[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [activeNote, setActiveNote] = useState<WorkbenchNote | null>(null);
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    loadWorkbenchNotes().then(n => {
      setNotes(n);
      setLoaded(true);
    });
  }, []);

  const createNote = async () => {
    const t = title.trim() || `笔记 ${notes.length + 1}`;
    const saved = await saveWorkbenchNote({ title: t, content: content.trim() });
    if (saved) {
      setNotes(prev => [saved, ...prev]);
      setActiveNote(saved);
    }
    setTitle('');
    setContent('');
    setShowNew(false);
  };

  const handleUpdate = async () => {
    if (!activeNote) return;
    await updateWorkbenchNote(activeNote.id, { content });
    setNotes(prev =>
      prev.map(n => n.id === activeNote.id ? { ...n, content, updated_at: new Date().toISOString() } : n)
    );
  };

  const handleDelete = async (id: string) => {
    await deleteWorkbenchNote(id);
    setNotes(prev => prev.filter(n => n.id !== id));
    if (activeNote?.id === id) {
      setActiveNote(null);
    }
  };

  const openNote = (n: WorkbenchNote) => {
    setActiveNote(n);
    setContent(n.content);
    setTitle(n.title);
    setAiResponse(n.ai_analysis || null);
  };

  const askAi = async () => {
    if (!content.trim()) return;
    setAiLoading(true);
    setAiResponse(null);
    try {
      const prompt = `请分析以下投资笔记，帮助我：\n1. 梳理投资逻辑是否清晰\n2. 指出可能遗漏的风险点\n3. 给出改进建议\n\n我的笔记：\n\n${content}`;
      const reply = await getAiResponse([], prompt, 'workbench');
      setAiResponse(reply);
      if (activeNote) {
        await updateWorkbenchNote(activeNote.id, { ai_analysis: reply });
      }
    } catch (err: any) {
      setAiResponse(`❌ ${err.message || 'AI 分析失败，请检查 API Key。'}`);
    } finally {
      setAiLoading(false);
    }
  };

  // Editing a note
  if (activeNote || showNew) {
    return (
      <div className="h-full flex flex-col">
        <div className="shrink-0 px-4 md:px-6 py-3 border-b border-stone-200 dark:border-stone-800
          bg-white/80 dark:bg-stone-900/80 glass flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <button onClick={() => { setActiveNote(null); setShowNew(false); setAiResponse(null); }} className="p-1.5 rounded-lg text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors">
              <ArrowLeft size={18} />
            </button>
            <h2 className="text-sm font-serif font-bold text-stone-800 dark:text-stone-100">
              {activeNote ? '编辑笔记' : '新建笔记'}
            </h2>
          </div>
          <div className="flex items-center gap-1">
            {activeNote && (
              <button onClick={handleUpdate} className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-500 hover:bg-amber-600 text-white transition-colors">
                <Save size={12} /> 保存
              </button>
            )}
            {!activeNote && (
              <button onClick={createNote} className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-500 hover:bg-amber-600 text-white transition-colors">
                <Save size={12} /> 创建
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 md:px-6 py-4 space-y-4">
          {!activeNote && (
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="笔记标题（如：茅台分析、比亚迪调研…）"
              className="w-full px-4 py-2.5 rounded-xl text-sm
                bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700
                text-stone-800 dark:text-stone-100 placeholder-stone-400
                focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
            />
          )}

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-stone-500 dark:text-stone-400">投资笔记</label>
              <span className="text-[10px] text-stone-400">{content.length} 字</span>
            </div>
            <textarea
              ref={textareaRef}
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder="在这里记录你的投资分析、调研笔记、思考…

例如：
- 公司名称和代码
- 商业模式分析
- 财务数据要点
- 估值思考
- 风险因素
- 你的初步结论"
              className="w-full min-h-[200px] px-4 py-3 rounded-xl text-sm resize-y
                bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700
                text-stone-800 dark:text-stone-100 placeholder-stone-400
                focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
            />
          </div>

          <button
            onClick={askAi}
            disabled={!content.trim() || aiLoading}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-medium
              bg-gradient-to-r from-amber-500 to-amber-600 text-white
              disabled:opacity-40 disabled:cursor-not-allowed hover:from-amber-600 hover:to-amber-700 transition-all"
          >
            {aiLoading ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
            {aiLoading ? 'AI 正在分析…' : '请 AI 导师分析'}
          </button>

          {aiResponse && (
            <div className="p-5 rounded-2xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 shadow-sm animate-fade-in">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={14} className="text-amber-500" />
                <span className="text-xs font-medium text-amber-600 dark:text-amber-400">AI 导师分析</span>
              </div>
              <MarkdownRenderer content={aiResponse} />
            </div>
          )}
        </div>
      </div>
    );
  }

  // Note list view
  return (
    <div className="h-full overflow-y-auto pb-20 md:pb-8">
      <div className="max-w-3xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <Briefcase size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-serif font-bold text-stone-900 dark:text-white">工作台</h1>
              <p className="text-xs text-stone-500 dark:text-stone-400">记录你的投资笔记，AI 帮你分析</p>
            </div>
          </div>
          <button
            onClick={() => setShowNew(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium
              bg-amber-500 hover:bg-amber-600 text-white transition-colors"
          >
            <Plus size={14} /> 新建笔记
          </button>
        </div>

        {notes.length === 0 ? (
          <div className="text-center py-16">
            <FileText size={40} className="mx-auto text-stone-300 dark:text-stone-600 mb-4" />
            <h3 className="text-sm font-medium text-stone-500 dark:text-stone-400 mb-1">还没有笔记</h3>
            <p className="text-xs text-stone-400 mb-6">记录你的投资分析，让 AI 导师帮你梳理思路</p>
            <button
              onClick={() => setShowNew(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium
                bg-amber-500 hover:bg-amber-600 text-white transition-colors"
            >
              <Plus size={14} /> 创建第一篇笔记
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {notes.map((n, i) => (
              <div
                key={n.id}
                className="group flex items-center gap-4 p-4 rounded-xl
                  bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800
                  hover:border-amber-300 dark:hover:border-amber-700
                  card-hover animate-slide-up cursor-pointer"
                style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'backwards' }}
                onClick={() => openNote(n)}
              >
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-stone-800 dark:text-stone-100 truncate">{n.title}</h3>
                  <p className="text-xs text-stone-400 mt-0.5 truncate">{n.content.slice(0, 60) || '空笔记'}</p>
                  <span className="text-[10px] text-stone-400 mt-1 block">
                    {new Date(n.updated_at).toLocaleDateString('zh-CN')}
                  </span>
                </div>
                <button
                  onClick={e => { e.stopPropagation(); handleDelete(n.id); }}
                  className="p-2 rounded-lg text-stone-300 dark:text-stone-600 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkbenchModule;

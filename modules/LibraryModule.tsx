import React, { useState, useEffect, useMemo } from 'react';
import { Library, BookOpen, ArrowLeft, ChevronRight, Star, Quote, Lightbulb, Bookmark } from 'lucide-react';
import { masterClassics, ClassicBook } from '../data/master_classics';
import MarkdownRenderer from '../components/MarkdownRenderer';
import { loadBookmarks, toggleBookmark as toggleBookmarkService } from '../services/dataService';

const schoolLabels: Record<string, { label: string; color: string }> = {
  value: { label: '价值投资', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
  growth: { label: '成长投资', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
  cycle: { label: '周期投资', color: 'bg-sky-500/10 text-sky-600 dark:text-sky-400' },
  psychology: { label: '投资心理', color: 'bg-violet-500/10 text-violet-600 dark:text-violet-400' },
  special: { label: '特殊策略', color: 'bg-rose-500/10 text-rose-600 dark:text-rose-400' },
  china: { label: '中国智慧', color: 'bg-orange-500/10 text-orange-600 dark:text-orange-400' },
};

const LibraryModule: React.FC = () => {
  const [activeBook, setActiveBook] = useState<ClassicBook | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  useEffect(() => {
    loadBookmarks().then(ids => setBookmarks(ids));
  }, []);

  const schools = useMemo(() => {
    const s = new Set(masterClassics.map(b => b.school));
    return ['all', ...Array.from(s)];
  }, []);

  const filtered = filter === 'all' ? masterClassics : masterClassics.filter(b => b.school === filter);

  const handleToggleBookmark = async (id: string) => {
    const isNowBookmarked = await toggleBookmarkService(id);
    setBookmarks(prev =>
      isNowBookmarked ? [...prev, id] : prev.filter(x => x !== id)
    );
  };

  if (activeBook) {
    const isBookmarked = bookmarks.includes(activeBook.id);
    return (
      <div className="h-full overflow-y-auto pb-20 md:pb-8">
        <div className="max-w-3xl mx-auto px-6 py-8">
          <button
            onClick={() => setActiveBook(null)}
            className="flex items-center gap-1.5 text-sm text-stone-500 hover:text-amber-600 dark:hover:text-amber-400 mb-6 transition-colors"
          >
            <ArrowLeft size={16} /> 返回书房
          </button>

          <div className="flex items-start justify-between mb-6">
            <div>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${schoolLabels[activeBook.school]?.color || ''}`}>
                {schoolLabels[activeBook.school]?.label || activeBook.school}
              </span>
              <h1 className="text-2xl font-serif font-bold text-stone-900 dark:text-white mt-2">{activeBook.title}</h1>
              <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">{activeBook.author}</p>
            </div>
            <button
              onClick={() => handleToggleBookmark(activeBook.id)}
              className={`p-2 rounded-lg transition-colors ${
                isBookmarked ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/20' : 'text-stone-400 hover:text-amber-500 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              <Bookmark size={18} fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="space-y-6">
            {activeBook.description && (
              <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/30">
                <p className="text-sm text-amber-800 dark:text-amber-300 leading-relaxed">{activeBook.description}</p>
              </div>
            )}

            <div className="p-5 rounded-2xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb size={16} className="text-amber-500" />
                <h3 className="text-sm font-bold text-stone-800 dark:text-stone-100">核心概念</h3>
              </div>
              <div className="space-y-4">
                {activeBook.core_concepts.map((c, i) => (
                  <div key={i}>
                    <h4 className="text-sm font-medium text-amber-600 dark:text-amber-400 mb-1">{c.name}</h4>
                    <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">{c.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {activeBook.practical_advice.length > 0 && (
              <div className="p-5 rounded-2xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen size={16} className="text-emerald-500" />
                  <h3 className="text-sm font-bold text-stone-800 dark:text-stone-100">实践建议</h3>
                </div>
                <ul className="space-y-3">
                  {activeBook.practical_advice.map((a, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-[10px] font-bold mt-0.5">{i + 1}</span>
                      <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">{a}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeBook.quotes.length > 0 && (
              <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/30">
                <div className="flex items-center gap-2 mb-4">
                  <Quote size={16} className="text-amber-500" />
                  <h3 className="text-sm font-bold text-amber-800 dark:text-amber-300">经典语录</h3>
                </div>
                <div className="space-y-3">
                  {activeBook.quotes.map((q, i) => (
                    <blockquote key={i} className="pl-4 border-l-2 border-amber-300 dark:border-amber-700">
                      <p className="text-sm text-amber-700 dark:text-amber-400 italic leading-relaxed">"{q}"</p>
                    </blockquote>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto pb-20 md:pb-8">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
              <Library size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-serif font-bold text-stone-900 dark:text-white">大师书房</h1>
              <p className="text-xs text-stone-500 dark:text-stone-400">{masterClassics.length}本投资经典 · 6大流派</p>
            </div>
          </div>
          {bookmarks.length > 0 && (
            <span className="text-xs text-amber-500">⭐ {bookmarks.length} 本收藏</span>
          )}
        </div>

        <div className="flex gap-2 mt-4 mb-6 overflow-x-auto scrollbar-hide pb-1">
          {schools.map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === s
                  ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                  : 'text-stone-500 hover:text-stone-700 dark:hover:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800/60'
              }`}
            >
              {s === 'all' ? '全部' : (schoolLabels[s]?.label || s)}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((book, i) => {
            const isBookmarked = bookmarks.includes(book.id);
            const label = schoolLabels[book.school];
            return (
              <button
                key={book.id}
                onClick={() => setActiveBook(book)}
                className="group text-left p-4 rounded-2xl
                  bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800
                  hover:border-amber-300 dark:hover:border-amber-700
                  card-hover animate-slide-up"
                style={{ animationDelay: `${i * 40}ms`, animationFillMode: 'backwards' }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${label?.color || ''}`}>
                    {label?.label || book.school}
                  </span>
                  {isBookmarked && <Star size={12} className="text-amber-500 fill-amber-500" />}
                </div>
                <h3 className="text-sm font-serif font-bold text-stone-800 dark:text-stone-100 mb-0.5
                  group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-1">
                  {book.title}
                </h3>
                <p className="text-[11px] text-stone-400 mb-3">{book.author}</p>
                <p className="text-xs text-stone-500 dark:text-stone-400 line-clamp-2 leading-relaxed">
                  {book.description || book.core_concepts[0]?.description || ''}
                </p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-[10px] text-stone-400">{book.core_concepts.length} 个核心概念</span>
                  <ChevronRight size={14} className="text-stone-300 dark:text-stone-600 group-hover:text-amber-500 transition-colors" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LibraryModule;
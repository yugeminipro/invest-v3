import React, { useState } from 'react';
import { BookOpen, ChevronRight, ArrowLeft } from 'lucide-react';
import { BASICS_TOPICS } from '../constants/basicsContent';
import MarkdownRenderer from '../components/MarkdownRenderer';

const BasicsModule: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = BASICS_TOPICS.find(t => t.id === selectedId);

  if (selected) {
    return (
      <div className="h-full overflow-y-auto pb-20 md:pb-8">
        <div className="max-w-3xl mx-auto px-6 py-8">
          <button
            onClick={() => setSelectedId(null)}
            className="flex items-center gap-1.5 text-sm text-stone-500 dark:text-stone-400 hover:text-amber-600 dark:hover:text-amber-400 mb-6 transition-colors"
          >
            <ArrowLeft size={16} />
            返回目录
          </button>
          <h1 className="text-2xl font-serif font-bold text-stone-900 dark:text-white mb-8">
            {selected.icon} {selected.title}
          </h1>
          <div className="p-6 rounded-2xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800">
            <MarkdownRenderer content={selected.content} />
          </div>
          <div className="flex justify-between mt-8">
            {(() => {
              const idx = BASICS_TOPICS.findIndex(t => t.id === selectedId);
              const prev = idx > 0 ? BASICS_TOPICS[idx - 1] : null;
              const next = idx < BASICS_TOPICS.length - 1 ? BASICS_TOPICS[idx + 1] : null;
              return (
                <>
                  {prev ? (
                    <button
                      onClick={() => setSelectedId(prev.id)}
                      className="flex items-center gap-1.5 text-sm text-stone-500 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                    >
                      <ArrowLeft size={14} />
                      {prev.title}
                    </button>
                  ) : <div />}
                  {next ? (
                    <button
                      onClick={() => setSelectedId(next.id)}
                      className="flex items-center gap-1.5 text-sm text-stone-500 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                    >
                      {next.title}
                      <ChevronRight size={14} />
                    </button>
                  ) : <div />}
                </>
              );
            })()}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto pb-20 md:pb-8">
      <div className="max-w-3xl mx-auto px-6 py-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center">
            <BookOpen size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-serif font-bold text-stone-900 dark:text-white">投资基础</h1>
            <p className="text-xs text-stone-500 dark:text-stone-400">9个核心概念，建立投资认知地基</p>
          </div>
        </div>

        <div className="mt-6 grid gap-3">
          {BASICS_TOPICS.map((topic, i) => (
            <button
              key={topic.id}
              onClick={() => setSelectedId(topic.id)}
              className="group flex items-center gap-4 p-4 rounded-xl text-left
                bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800
                hover:border-amber-300 dark:hover:border-amber-700
                card-hover animate-slide-up"
              style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'backwards' }}
            >
              <span className="text-2xl">{topic.icon}</span>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-stone-800 dark:text-stone-100 text-sm">{topic.title}</h3>
                <p className="text-xs text-stone-400 mt-0.5 truncate">
                  {topic.content.split('\n').find(l => l.startsWith('##'))?.replace('## ', '') || '点击查看'}
                </p>
              </div>
              <ChevronRight size={16} className="text-stone-300 dark:text-stone-600 group-hover:text-amber-500 transition-colors" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BasicsModule;

import React, { useState, useEffect, useMemo } from 'react';
import { Search, Star, ArrowLeft, BarChart3, CheckCircle, XCircle, ChevronRight, Eye, EyeOff } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/caseStudies';
import { loadCompletedCases, saveCompletedCase } from '../services/dataService';

type CaseView = 'list' | 'investigate' | 'result';

const difficultyLabels = ['', '入门', '初级', '中级', '高级', '专家'];

const CaseStudyModule: React.FC = () => {
  const [view, setView] = useState<CaseView>('list');
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);
  const [step, setStep] = useState(0);
  const [showClue, setShowClue] = useState(0);
  const [answers, setAnswers] = useState<{ qid: string; selected: string }[]>([]);
  const [revealIdentity, setRevealIdentity] = useState(false);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    loadCompletedCases().then(ids => setCompleted(ids));
  }, []);

  const industries = useMemo(() => {
    const s = new Set(CASE_STUDIES.map(c => c.industry));
    return ['all', ...Array.from(s)];
  }, []);

  const filtered = filter === 'all' ? CASE_STUDIES : CASE_STUDIES.filter(c => c.industry === filter);

  const startCase = (c: CaseStudy) => {
    setActiveCase(c);
    setStep(0);
    setShowClue(0);
    setAnswers([]);
    setRevealIdentity(false);
    setView('investigate');
  };

  const handleAnswer = (qid: string, optionId: string) => {
    if (answers.find(a => a.qid === qid)) return;
    setAnswers(prev => [...prev, { qid, selected: optionId }]);
  };

  const finishCase = () => {
    if (!activeCase) return;
    if (!completed.includes(activeCase.id)) {
      setCompleted(prev => [...prev, activeCase.id]);
      saveCompletedCase(activeCase.id);
    }
    setView('result');
  };

  // Result view
  if (view === 'result' && activeCase) {
    const correctCount = answers.filter(a => {
      const q = activeCase.questions.find(q => q.id === a.qid);
      return q?.options.find(o => o.id === a.selected)?.isCorrect;
    }).length;

    return (
      <div className="h-full overflow-y-auto pb-20 md:pb-8">
        <div className="max-w-3xl mx-auto px-6 py-8">
          <div className="text-center mb-8 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-emerald-500" />
            </div>
            <h2 className="text-xl font-serif font-bold text-stone-900 dark:text-white mb-2">案件总结</h2>
            <p className="text-sm text-stone-500">{activeCase.title}</p>
          </div>

          <div className="space-y-4 mb-6">
            <div className="p-5 rounded-2xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800">
              <h3 className="text-sm font-bold text-stone-800 dark:text-stone-100 mb-2">🔍 真实身份</h3>
              <p className="text-sm text-amber-600 dark:text-amber-400 font-medium">{activeCase.realIdentity}</p>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800">
              <h3 className="text-sm font-bold text-stone-800 dark:text-stone-100 mb-2">📖 最终结局</h3>
              <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">{activeCase.outcome}</p>
            </div>
            <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/30">
              <h3 className="text-sm font-bold text-amber-800 dark:text-amber-300 mb-2">💡 核心教训</h3>
              <p className="text-sm text-amber-700 dark:text-amber-400 leading-relaxed">{activeCase.keyLesson}</p>
            </div>
          </div>

          {answers.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-bold text-stone-800 dark:text-stone-100 mb-3">
                答题结果：{correctCount}/{answers.length} 正确
              </h3>
              <div className="space-y-3">
                {answers.map((a, i) => {
                  const q = activeCase.questions.find(q => q.id === a.qid);
                  if (!q) return null;
                  const selectedOpt = q.options.find(o => o.id === a.selected);
                  const isCorrect = selectedOpt?.isCorrect;
                  return (
                    <div key={i} className="p-4 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700">
                      <div className="flex items-start gap-2 mb-2">
                        {isCorrect ? <CheckCircle size={14} className="text-emerald-500 mt-0.5 shrink-0" /> : <XCircle size={14} className="text-red-500 mt-0.5 shrink-0" />}
                        <p className="text-xs font-medium text-stone-700 dark:text-stone-200">{q.text}</p>
                      </div>
                      <p className="text-xs text-stone-400 ml-5">{selectedOpt?.explanation}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <button
            onClick={() => { setView('list'); setActiveCase(null); }}
            className="w-full py-3 rounded-xl text-sm font-medium bg-stone-800 dark:bg-stone-200 text-white dark:text-stone-900 hover:opacity-90 transition-opacity"
          >
            返回案件列表
          </button>
        </div>
      </div>
    );
  }

  // Investigate view
  if (view === 'investigate' && activeCase) {
    const tabs = ['案件背景', '财务数据', '线索', '推理问答'];

    return (
      <div className="h-full overflow-y-auto pb-20 md:pb-8">
        <div className="max-w-3xl mx-auto px-6 py-8">
          <button onClick={() => { setView('list'); setActiveCase(null); }} className="flex items-center gap-1.5 text-sm text-stone-500 hover:text-amber-600 dark:hover:text-amber-400 mb-4 transition-colors">
            <ArrowLeft size={16} /> 返回列表
          </button>

          <div className="mb-6">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500 font-medium">{activeCase.industry}</span>
              <span className="text-xs text-stone-400">难度：{'⭐'.repeat(activeCase.difficulty)}</span>
            </div>
            <h1 className="text-xl font-serif font-bold text-stone-900 dark:text-white">{activeCase.title}</h1>
            <p className="text-sm text-stone-500 mt-1">{activeCase.subtitle}</p>
          </div>

          {/* Step tabs */}
          <div className="flex gap-1 mb-6 overflow-x-auto scrollbar-hide">
            {tabs.map((t, i) => (
              <button
                key={i}
                onClick={() => setStep(i)}
                className={`shrink-0 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                  step === i
                    ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                    : 'text-stone-500 hover:text-stone-700 dark:hover:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800/60'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Step 0: Background */}
          {step === 0 && (
            <div className="animate-fade-in">
              <div className="p-5 rounded-2xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800">
                <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">{activeCase.description}</p>
              </div>
              <button onClick={() => setStep(1)} className="mt-4 flex items-center gap-1.5 text-sm text-amber-600 dark:text-amber-400 hover:underline">
                查看财务数据 <ChevronRight size={14} />
              </button>
            </div>
          )}

          {/* Step 1: Financials */}
          {step === 1 && (
            <div className="animate-fade-in">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-stone-200 dark:border-stone-700">
                      <th className="text-left py-2 pr-3 font-medium text-stone-500">年度</th>
                      <th className="text-right py-2 px-2 font-medium text-stone-500">营收(亿)</th>
                      <th className="text-right py-2 px-2 font-medium text-stone-500">增长%</th>
                      <th className="text-right py-2 px-2 font-medium text-stone-500">净利润(亿)</th>
                      <th className="text-right py-2 px-2 font-medium text-stone-500">增长%</th>
                      <th className="text-right py-2 px-2 font-medium text-stone-500">现金流(亿)</th>
                      <th className="text-right py-2 px-2 font-medium text-stone-500">ROE%</th>
                      <th className="text-right py-2 px-2 font-medium text-stone-500">毛利率%</th>
                      <th className="text-right py-2 pl-2 font-medium text-stone-500">负债率</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeCase.financials.map((f, i) => (
                      <tr key={i} className="border-b border-stone-100 dark:border-stone-800 hover:bg-stone-50 dark:hover:bg-stone-800/30">
                        <td className="py-2.5 pr-3 font-medium text-stone-700 dark:text-stone-200">{f.year}</td>
                        <td className="text-right py-2.5 px-2 text-stone-600 dark:text-stone-300">{f.revenue.toFixed(1)}</td>
                        <td className={`text-right py-2.5 px-2 ${f.revenueGrowth >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>{f.revenueGrowth >= 0 ? '+' : ''}{f.revenueGrowth.toFixed(1)}</td>
                        <td className="text-right py-2.5 px-2 text-stone-600 dark:text-stone-300">{f.netIncome.toFixed(1)}</td>
                        <td className={`text-right py-2.5 px-2 ${f.netIncomeGrowth >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>{f.netIncomeGrowth >= 0 ? '+' : ''}{f.netIncomeGrowth.toFixed(1)}</td>
                        <td className="text-right py-2.5 px-2 text-stone-600 dark:text-stone-300">{f.operatingCashFlow.toFixed(1)}</td>
                        <td className="text-right py-2.5 px-2 text-stone-600 dark:text-stone-300">{f.roe.toFixed(1)}</td>
                        <td className="text-right py-2.5 px-2 text-stone-600 dark:text-stone-300">{f.grossMargin.toFixed(1)}</td>
                        <td className="text-right py-2.5 pl-2 text-stone-600 dark:text-stone-300">{f.debtToEquity.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button onClick={() => setStep(2)} className="mt-4 flex items-center gap-1.5 text-sm text-amber-600 dark:text-amber-400 hover:underline">
                查看线索 <ChevronRight size={14} />
              </button>
            </div>
          )}

          {/* Step 2: Clues */}
          {step === 2 && (
            <div className="animate-fade-in space-y-3">
              {activeCase.clues.map((clue, i) => (
                <div key={i} className="p-4 rounded-xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800">
                  {i <= showClue ? (
                    <div className="flex items-start gap-3">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center text-xs font-bold">{i + 1}</span>
                      <p className="text-sm text-stone-600 dark:text-stone-300">{clue}</p>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowClue(i)}
                      className="flex items-center gap-2 text-sm text-stone-400 hover:text-amber-500 transition-colors"
                    >
                      <EyeOff size={14} />
                      点击查看线索 {i + 1}
                    </button>
                  )}
                </div>
              ))}
              {showClue < activeCase.clues.length - 1 && (
                <button
                  onClick={() => setShowClue(activeCase.clues.length - 1)}
                  className="text-xs text-amber-500 hover:underline"
                >
                  显示所有线索
                </button>
              )}
              <button onClick={() => setStep(3)} className="mt-2 flex items-center gap-1.5 text-sm text-amber-600 dark:text-amber-400 hover:underline">
                开始推理问答 <ChevronRight size={14} />
              </button>
            </div>
          )}

          {/* Step 3: Questions */}
          {step === 3 && (
            <div className="animate-fade-in space-y-6">
              {activeCase.questions.map((q, qi) => {
                const answered = answers.find(a => a.qid === q.id);
                return (
                  <div key={q.id} className="p-5 rounded-2xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800">
                    <p className="text-sm font-medium text-stone-800 dark:text-stone-100 mb-4">{q.text}</p>
                    <div className="space-y-2">
                      {q.options.map((opt) => {
                        const isSelected = answered?.selected === opt.id;
                        const showFeedback = !!answered;
                        return (
                          <button
                            key={opt.id}
                            onClick={() => handleAnswer(q.id, opt.id)}
                            disabled={!!answered}
                            className={`w-full text-left p-3 rounded-xl text-sm border transition-all ${
                              showFeedback && isSelected
                                ? opt.isCorrect
                                  ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300'
                                  : 'border-red-400 bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-300'
                                : showFeedback && opt.isCorrect
                                  ? 'border-emerald-300 bg-emerald-50/50 dark:bg-emerald-950/10 text-emerald-600 dark:text-emerald-400'
                                  : 'border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:border-amber-300 dark:hover:border-amber-700'
                            }`}
                          >
                            {opt.text}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div className="mt-3 p-3 rounded-lg bg-stone-50 dark:bg-stone-800/50 text-xs text-stone-500 dark:text-stone-400">
                        {q.options.find(o => o.id === answered.selected)?.explanation}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Identity reveal */}
              {!revealIdentity ? (
                <button
                  onClick={() => setRevealIdentity(true)}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-semibold
                    bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-lg shadow-rose-500/20 transition-all"
                >
                  <Eye size={16} /> 揭晓真相
                </button>
              ) : (
                <div className="space-y-4 animate-fade-in">
                  <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/30">
                    <h3 className="text-sm font-bold text-amber-800 dark:text-amber-300 mb-1">🔍 真实身份</h3>
                    <p className="text-sm text-amber-700 dark:text-amber-400">{activeCase.realIdentity}</p>
                  </div>
                  <div className="p-5 rounded-2xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800">
                    <h3 className="text-sm font-bold text-stone-800 dark:text-stone-100 mb-1">📖 最终结局</h3>
                    <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">{activeCase.outcome}</p>
                  </div>
                  <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/30">
                    <h3 className="text-sm font-bold text-amber-800 dark:text-amber-300 mb-1">💡 核心教训</h3>
                    <p className="text-sm text-amber-700 dark:text-amber-400 leading-relaxed">{activeCase.keyLesson}</p>
                  </div>
                  <button
                    onClick={finishCase}
                    className="w-full py-3 rounded-xl text-sm font-medium bg-stone-800 dark:bg-stone-200 text-white dark:text-stone-900 hover:opacity-90 transition-opacity"
                  >
                    完成本案
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // List view
  return (
    <div className="h-full overflow-y-auto pb-20 md:pb-8">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center">
            <Search size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-serif font-bold text-stone-900 dark:text-white">实战探案</h1>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {CASE_STUDIES.length}个经典案例 · 已完成{completed.length}个
            </p>
          </div>
        </div>

        {/* Filter */}
        <div className="flex gap-2 mt-4 mb-6 overflow-x-auto scrollbar-hide pb-1">
          {industries.map(ind => (
            <button
              key={ind}
              onClick={() => setFilter(ind)}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === ind
                  ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                  : 'text-stone-500 hover:text-stone-700 dark:hover:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800/60'
              }`}
            >
              {ind === 'all' ? '全部' : ind}
            </button>
          ))}
        </div>

        {/* Case cards */}
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((c, i) => {
            const done = completed.includes(c.id);
            return (
              <button
                key={c.id}
                onClick={() => startCase(c)}
                className="group text-left p-5 rounded-2xl
                  bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800
                  hover:border-amber-300 dark:hover:border-amber-700
                  card-hover animate-slide-up"
                style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'backwards' }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500 font-medium">{c.industry}</span>
                  {done && <CheckCircle size={16} className="text-emerald-500" />}
                </div>
                <h3 className="font-serif font-bold text-stone-800 dark:text-stone-100 mb-1 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  {c.title}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 mb-3 line-clamp-2">{c.subtitle}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-stone-400">难度：{'⭐'.repeat(c.difficulty)}</span>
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

export default CaseStudyModule;

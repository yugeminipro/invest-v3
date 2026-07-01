import React, { useState, useEffect } from 'react';
import { GraduationCap, ChevronRight, ChevronDown, CheckCircle, Lock, ArrowLeft, BookOpen, Award } from 'lucide-react';
import { COURSE_CHAPTERS } from '../constants/courseContent';
import MarkdownRenderer from '../components/MarkdownRenderer';
import { loadCompletedSections, saveCompletedSection } from '../services/dataService';
import type { CourseChapter, CourseSection, QuizQuestion } from '../types';

const CourseModule: React.FC = () => {
  const [view, setView] = useState<'overview' | 'section' | 'quiz'>('overview');
  const [activeSection, setActiveSection] = useState<CourseSection | null>(null);
  const [activeChapter, setActiveChapter] = useState<CourseChapter | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [expandedChapters, setExpandedChapters] = useState<Set<string>>(new Set(['s1-risks']));
  const [quizState, setQuizState] = useState<{
    current: number;
    answers: number[];
    showResult: boolean;
  }>({ current: 0, answers: [], showResult: false });

  useEffect(() => {
    loadCompletedSections().then(ids => {
      setCompleted(ids);
      setLoaded(true);
    });
  }, []);

  const toggleChapter = (id: string) => {
    setExpandedChapters(prev => {
      const s = new Set(prev);
      s.has(id) ? s.delete(id) : s.add(id);
      return s;
    });
  };

  const startSection = (chapter: CourseChapter, section: CourseSection) => {
    setActiveChapter(chapter);
    setActiveSection(section);
    setView('section');
  };

  const startQuiz = () => {
    if (!activeSection) return;
    setQuizState({ current: 0, answers: [], showResult: false });
    setView('quiz');
  };

  const answerQuiz = (choiceIndex: number) => {
    if (!activeSection) return;
    const newAnswers = [...quizState.answers, choiceIndex];
    const isLast = quizState.current >= activeSection.quiz.length - 1;
    if (isLast) {
      const allCorrect = newAnswers.every((a, i) => a === activeSection.quiz[i].correctIndex);
      if (allCorrect && !completed.includes(activeSection.id)) {
        setCompleted(prev => [...prev, activeSection.id]);
        saveCompletedSection(activeSection.id);
      }
      setQuizState(prev => ({ ...prev, answers: newAnswers, showResult: true }));
    } else {
      setQuizState(prev => ({ ...prev, answers: newAnswers, current: prev.current + 1 }));
    }
  };

  const getTotalProgress = () => {
    const total = COURSE_CHAPTERS.reduce((s, c) => s + c.sections.length, 0);
    return total > 0 ? Math.round((completed.length / total) * 100) : 0;
  };

  // Quiz view
  if (view === 'quiz' && activeSection) {
    const quiz = activeSection.quiz;
    if (quizState.showResult) {
      const correct = quizState.answers.filter((a, i) => a === quiz[i].correctIndex).length;
      return (
        <div className="h-full overflow-y-auto pb-20 md:pb-8">
          <div className="max-w-2xl mx-auto px-6 py-8">
            <div className="text-center mb-8 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-4">
                <Award size={32} className="text-amber-500" />
              </div>
              <h2 className="text-xl font-serif font-bold text-stone-900 dark:text-white mb-2">
                {correct === quiz.length ? '全部答对！🎉' : `答对 ${correct}/${quiz.length}`}
              </h2>
              <p className="text-sm text-stone-500 dark:text-stone-400">
                {correct === quiz.length ? '你已经掌握了这部分内容' : '回顾一下知识点，再试一次'}
              </p>
            </div>
            <div className="space-y-4">
              {quiz.map((q, qi) => (
                <div key={qi} className="p-4 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700">
                  <p className="text-sm font-medium text-stone-800 dark:text-stone-100 mb-2">{q.question}</p>
                  <p className="text-xs text-stone-500 mb-1">
                    你的答案：<span className={quizState.answers[qi] === q.correctIndex ? 'text-emerald-500' : 'text-red-500'}>{q.options[quizState.answers[qi]]}</span>
                  </p>
                  {quizState.answers[qi] !== q.correctIndex && (
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 mb-1">正确答案：{q.options[q.correctIndex]}</p>
                  )}
                  <p className="text-xs text-stone-400 mt-2">{q.explanation}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-8">
              <button
                onClick={() => { setView('section'); }}
                className="flex-1 py-3 rounded-xl text-sm font-medium border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors"
              >
                返回阅读
              </button>
              {correct < quiz.length && (
                <button
                  onClick={startQuiz}
                  className="flex-1 py-3 rounded-xl text-sm font-medium bg-amber-500 hover:bg-amber-600 text-white transition-colors"
                >
                  重新测验
                </button>
              )}
              <button
                onClick={() => { setView('overview'); setActiveSection(null); }}
                className="flex-1 py-3 rounded-xl text-sm font-medium bg-stone-800 dark:bg-stone-200 text-white dark:text-stone-900 hover:opacity-90 transition-opacity"
              >
                返回目录
              </button>
            </div>
          </div>
        </div>
      );
    }

    const q = quiz[quizState.current];
    return (
      <div className="h-full overflow-y-auto pb-20 md:pb-8">
        <div className="max-w-2xl mx-auto px-6 py-8">
          <button onClick={() => setView('section')} className="flex items-center gap-1.5 text-sm text-stone-500 hover:text-amber-600 dark:hover:text-amber-400 mb-6 transition-colors">
            <ArrowLeft size={16} /> 返回阅读
          </button>
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-stone-400">题目 {quizState.current + 1}/{quiz.length}</span>
              <span className="text-xs text-amber-500 font-medium">{activeSection.title}</span>
            </div>
            <div className="h-1 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full transition-all" style={{ width: `${((quizState.current + 1) / quiz.length) * 100}%` }} />
            </div>
          </div>
          <div className="animate-fade-in">
            <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-white mb-6">{q.question}</h3>
            <div className="space-y-3">
              {q.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => answerQuiz(i)}
                  className="w-full text-left p-4 rounded-xl border border-stone-200 dark:border-stone-700
                    hover:border-amber-400 dark:hover:border-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950/20
                    transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <span className="shrink-0 w-6 h-6 rounded-full border-2 border-stone-300 dark:border-stone-600
                      group-hover:border-amber-500 flex items-center justify-center text-xs font-medium text-stone-400 group-hover:text-amber-500 transition-colors">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="text-sm text-stone-700 dark:text-stone-200">{opt}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Section reading view
  if (view === 'section' && activeSection && activeChapter) {
    const isCompleted = completed.includes(activeSection.id);
    const sectionIdx = activeChapter.sections.findIndex(s => s.id === activeSection.id);
    const nextSection = sectionIdx < activeChapter.sections.length - 1 ? activeChapter.sections[sectionIdx + 1] : null;
    const nextChapter = !nextSection ? COURSE_CHAPTERS[COURSE_CHAPTERS.findIndex(c => c.id === activeChapter.id) + 1] : null;

    return (
      <div className="h-full overflow-y-auto pb-20 md:pb-8">
        <div className="max-w-3xl mx-auto px-6 py-8">
          <button onClick={() => setView('overview')} className="flex items-center gap-1.5 text-sm text-stone-500 hover:text-amber-600 dark:hover:text-amber-400 mb-6 transition-colors">
            <ArrowLeft size={16} /> 返回课程目录
          </button>
          <div className="mb-8">
            <span className="text-xs text-amber-500 font-medium">{activeChapter.title}</span>
            <h1 className="text-2xl font-serif font-bold text-stone-900 dark:text-white mt-1">{activeSection.title}</h1>
          </div>
          <div className="p-6 md:p-8 rounded-2xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 mb-8">
            <MarkdownRenderer content={activeSection.content} />
          </div>
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button
              onClick={startQuiz}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold
                bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700
                text-white shadow-lg shadow-amber-500/20 transition-all"
            >
              {isCompleted ? <><CheckCircle size={16} /> 重新测验</> : <><BookOpen size={16} /> 完成测验</>}
            </button>
          </div>
          {(nextSection || nextChapter) && (
            <button
              onClick={() => {
                if (nextSection) { setActiveSection(nextSection); }
                else if (nextChapter) { setActiveChapter(nextChapter); setActiveSection(nextChapter.sections[0]); }
              }}
              className="w-full flex items-center justify-between p-4 rounded-xl
                bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700
                hover:border-amber-400 dark:hover:border-amber-600 transition-colors"
            >
              <div className="text-left">
                <span className="text-[10px] text-stone-400">下一节</span>
                <p className="text-sm font-medium text-stone-800 dark:text-stone-100">
                  {nextSection ? nextSection.title : nextChapter?.sections[0]?.title}
                </p>
              </div>
              <ChevronRight size={16} className="text-stone-400" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // Overview
  const progress = getTotalProgress();
  return (
    <div className="h-full overflow-y-auto pb-20 md:pb-8">
      <div className="max-w-3xl mx-auto px-6 py-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
            <GraduationCap size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-serif font-bold text-stone-900 dark:text-white">系统课程</h1>
            <p className="text-xs text-stone-500 dark:text-stone-400">4大学段 · 12章 · 系统化学习价值投资</p>
          </div>
        </div>

        <div className="mt-4 mb-6 p-4 rounded-xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-stone-600 dark:text-stone-300">学习进度</span>
            <span className="text-xs font-bold text-amber-500">{progress}%</span>
          </div>
          <div className="h-2 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-[10px] text-stone-400 mt-1.5">
            已完成 {completed.length} / {COURSE_CHAPTERS.reduce((s, c) => s + c.sections.length, 0)} 节
          </p>
        </div>

        <div className="space-y-4">
          {COURSE_CHAPTERS.map((chapter, ci) => {
            const isExpanded = expandedChapters.has(chapter.id);
            const chapterCompleted = chapter.sections.filter(s => completed.includes(s.id)).length;
            return (
              <div key={chapter.id} className="rounded-2xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 overflow-hidden animate-slide-up" style={{ animationDelay: `${ci * 100}ms`, animationFillMode: 'backwards' }}>
                <button
                  onClick={() => toggleChapter(chapter.id)}
                  className="w-full flex items-center justify-between px-5 py-4 hover:bg-stone-50 dark:hover:bg-stone-800/40 transition-colors"
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                      chapterCompleted === chapter.sections.length ? 'bg-emerald-500/10 text-emerald-500' : 'bg-stone-100 dark:bg-stone-800 text-stone-500'
                    }`}>
                      {ci + 1}
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-stone-800 dark:text-stone-100">{chapter.title}</h3>
                      <p className="text-[10px] text-stone-400">{chapterCompleted}/{chapter.sections.length} 已完成</p>
                    </div>
                  </div>
                  {isExpanded ? <ChevronDown size={16} className="text-stone-400" /> : <ChevronRight size={16} className="text-stone-400" />}
                </button>
                {isExpanded && (
                  <div className="border-t border-stone-100 dark:border-stone-800 px-5 py-2">
                    {chapter.sections.map(section => {
                      const done = completed.includes(section.id);
                      return (
                        <button
                          key={section.id}
                          onClick={() => startSection(chapter, section)}
                          className="w-full flex items-center gap-3 py-3 group hover:bg-stone-50 dark:hover:bg-stone-800/30 -mx-2 px-2 rounded-lg transition-colors"
                        >
                          {done ? (
                            <CheckCircle size={16} className="text-emerald-500 shrink-0" />
                          ) : (
                            <div className="w-4 h-4 rounded-full border-2 border-stone-300 dark:border-stone-600 shrink-0" />
                          )}
                          <span className={`text-sm text-left ${done ? 'text-stone-400' : 'text-stone-700 dark:text-stone-200 group-hover:text-amber-600 dark:group-hover:text-amber-400'} transition-colors`}>
                            {section.title}
                          </span>
                          <ChevronRight size={14} className="ml-auto text-stone-300 dark:text-stone-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CourseModule;

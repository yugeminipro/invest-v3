import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Sparkles, BookOpen, TrendingUp, Target, CheckCircle } from 'lucide-react';
import { UserProfile, DEFAULT_USER_PROFILE } from '../types';

interface Props {
  onComplete: (profile: UserProfile, interests: string[]) => void;
}

const levels = [
  { id: 'beginner', label: '零基础', desc: '刚开始了解投资', icon: '🌱' },
  { id: 'intermediate', label: '有一定基础', desc: '读过一些投资书籍', icon: '📗' },
  { id: 'advanced', label: '有实战经验', desc: '已在市场中有操作', icon: '🎯' },
];

const interests = [
  { id: 'basics', label: '投资基础', icon: '📘' },
  { id: 'value', label: '价值投资', icon: '💎' },
  { id: 'growth', label: '成长投资', icon: '📈' },
  { id: 'index', label: '指数基金', icon: '🏛️' },
  { id: 'psychology', label: '投资心理', icon: '🧠' },
  { id: 'financial', label: '财务分析', icon: '📊' },
  { id: 'cases', label: '实战案例', icon: '🔍' },
  { id: 'masters', label: '大师智慧', icon: '📚' },
];

const OnboardingPage: React.FC<Props> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [level, setLevel] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const toggleInterest = (id: string) => {
    setSelectedInterests(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleComplete = () => {
    const profile: UserProfile = {
      ...DEFAULT_USER_PROFILE,
      riskTolerance: level === 'beginner' ? 'conservative' : level === 'intermediate' ? 'moderate' : 'aggressive',
      experienceYears: level === 'beginner' ? 0 : level === 'intermediate' ? 2 : 5,
    };
    localStorage.setItem('vim_onboarding_done', '1');
    localStorage.setItem('vim_user_interests', JSON.stringify(selectedInterests));
    onComplete(profile, selectedInterests);
  };

  const steps = [
    // Step 1: 投资水平
    <div key="level" className="space-y-6">
      <div className="text-center">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mx-auto mb-4">
          <TrendingUp size={24} className="text-white" />
        </div>
        <h2 className="text-xl font-serif font-bold text-stone-900 dark:text-white mb-2">你的投资水平是？</h2>
        <p className="text-sm text-stone-500 dark:text-stone-400">帮你匹配最合适的学习内容</p>
      </div>
      <div className="space-y-3">
        {levels.map(l => (
          <button
            key={l.id}
            onClick={() => setLevel(l.id)}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
              level === l.id
                ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/20'
                : 'border-stone-200 dark:border-stone-700 hover:border-stone-300 dark:hover:border-stone-600'
            }`}
          >
            <span className="text-2xl">{l.icon}</span>
            <div className="text-left">
              <p className={`text-sm font-medium ${level === l.id ? 'text-amber-700 dark:text-amber-300' : 'text-stone-800 dark:text-stone-200'}`}>{l.label}</p>
              <p className="text-xs text-stone-500 dark:text-stone-400">{l.desc}</p>
            </div>
            {level === l.id && <CheckCircle size={20} className="ml-auto text-amber-500" />}
          </button>
        ))}
      </div>
    </div>,

    // Step 2: 兴趣方向
    <div key="interests" className="space-y-6">
      <div className="text-center">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mx-auto mb-4">
          <Target size={24} className="text-white" />
        </div>
        <h2 className="text-xl font-serif font-bold text-stone-900 dark:text-white mb-2">你对哪些方向感兴趣？</h2>
        <p className="text-sm text-stone-500 dark:text-stone-400">可多选，我们会优先推荐相关内容</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {interests.map(i => {
          const selected = selectedInterests.includes(i.id);
          return (
            <button
              key={i.id}
              onClick={() => toggleInterest(i.id)}
              className={`flex items-center gap-2.5 p-3.5 rounded-xl border-2 transition-all text-left ${
                selected
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/20'
                  : 'border-stone-200 dark:border-stone-700 hover:border-stone-300 dark:hover:border-stone-600'
              }`}
            >
              <span className="text-lg">{i.icon}</span>
              <span className={`text-sm font-medium ${selected ? 'text-amber-700 dark:text-amber-300' : 'text-stone-700 dark:text-stone-300'}`}>{i.label}</span>
            </button>
          );
        })}
      </div>
    </div>,

    // Step 3: 完成
    <div key="complete" className="space-y-6 text-center">
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mx-auto mb-4">
        <Sparkles size={24} className="text-white" />
      </div>
      <h2 className="text-xl font-serif font-bold text-stone-900 dark:text-white mb-2">准备就绪！</h2>
      <p className="text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
        根据你的选择，我们为你生成了个性化学习路径。<br />
        你可以随时在设置中调整偏好。
      </p>
      <div className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 text-left">
        <p className="text-xs text-stone-400 mb-2">你的配置</p>
        <p className="text-sm text-stone-700 dark:text-stone-300">
          水平：{levels.find(l => l.id === level)?.label}
        </p>
        <p className="text-sm text-stone-700 dark:text-stone-300">
          兴趣：{selectedInterests.length > 0 ? selectedInterests.map(id => interests.find(i => i.id === id)?.label).join('、') : '全部'}
        </p>
      </div>
    </div>,
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-stone-50 dark:bg-[#0f1117]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[100px]" />
      </div>
      <div className="relative w-full max-w-md animate-fade-in">
        {/* Progress */}
        <div className="flex items-center gap-2 mb-8 justify-center">
          {[0, 1, 2].map(i => (
            <div key={i} className={`h-1 rounded-full transition-all duration-300 ${
              i <= step ? 'w-12 bg-amber-500' : 'w-8 bg-stone-200 dark:bg-stone-700'
            }`} />
          ))}
        </div>

        <div className="bg-white dark:bg-stone-900/80 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-lg mb-6">
          {steps[step]}
        </div>

        <div className="flex gap-3">
          {step > 0 && (
            <button
              onClick={() => setStep(step - 1)}
              className="flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl text-sm font-medium
                border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300
                hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors"
            >
              <ArrowLeft size={14} /> 上一步
            </button>
          )}
          <button
            onClick={() => {
              if (step < 2) setStep(step + 1);
              else handleComplete();
            }}
            disabled={step === 0 && !level}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold
              bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700
              text-white shadow-lg shadow-amber-500/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            {step < 2 ? '下一步' : '开始学习'}
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;

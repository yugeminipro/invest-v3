import React, { useState, useEffect } from 'react';
import { BookOpen, Search, MessageCircle, Library, ArrowRight, Sparkles, GraduationCap, TrendingUp, Flame, BookMarked } from 'lucide-react';
import { AppTab } from '../types';
import { loadCompletedSections, loadCompletedCases, loadBookmarks } from '../services/dataService';

interface Props {
  onNavigate: (tab: AppTab) => void;
}

const quotes = [
  { text: '在别人恐惧时贪婪，在别人贪婪时恐惧。', author: '沃伦·巴菲特' },
  { text: '投资是一种通过详尽分析，保证本金安全并获取满意回报的行为。', author: '本杰明·格雷厄姆' },
  { text: '如果我知道我会死在哪里，我就永远不去那个地方。', author: '查理·芒格' },
  { text: '时间是优秀企业的朋友，是平庸企业的敌人。', author: '但斌' },
  { text: '赚大钱的从来不是我的思考，而是我的坐功。', author: '杰西·利弗莫尔' },
];

const features = [
  {
    id: 'course' as AppTab,
    title: '系统课程',
    desc: '从风险认知到行为修炼，4大学段系统化学习',
    icon: BookOpen,
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'case' as AppTab,
    title: '实战探案',
    desc: '12个经典案例，化身投资侦探破解财务迷局',
    icon: Search,
    gradient: 'from-rose-500 to-pink-600',
  },
  {
    id: 'mentor' as AppTab,
    title: 'AI 导师',
    desc: '苏格拉底式对话，装载45本经典的投资智囊',
    icon: MessageCircle,
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 'library' as AppTab,
    title: '大师书房',
    desc: '45本投资经典，6大流派，浓缩核心精华',
    icon: Library,
    gradient: 'from-violet-500 to-purple-600',
  },
];

const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

const LandingPage: React.FC<Props> = ({ onNavigate }) => {
  const [stats, setStats] = useState({ courses: 0, cases: 0, bookmarks: 0, streak: 0 });

  useEffect(() => {
    Promise.all([loadCompletedSections(), loadCompletedCases(), loadBookmarks()]).then(([s, c, b]) => {
      const lastVisit = localStorage.getItem('vim_last_visit');
      const today = new Date().toDateString();
      let streak = parseInt(localStorage.getItem('vim_streak') || '0');
      if (lastVisit !== today) {
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        streak = lastVisit === yesterday ? streak + 1 : 1;
        localStorage.setItem('vim_streak', String(streak));
        localStorage.setItem('vim_last_visit', today);
      }
      setStats({ courses: s.length, cases: c.length, bookmarks: b.length, streak });
    }).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen overflow-y-auto pb-20 md:pb-8">
      {/* Hero */}
      <section className="relative px-6 pt-12 pb-8 md:pt-20 md:pb-12 max-w-4xl mx-auto text-center">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[120px]" />
        </div>

        <div className="relative animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-5">
            <Sparkles size={14} className="text-amber-500" />
            <span className="text-xs font-medium text-amber-600 dark:text-amber-400">AI 驱动的投资学习平台</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-stone-900 dark:text-white leading-tight mb-3">
            价值投资<br />
            <span className="bg-gradient-to-r from-amber-500 to-amber-700 bg-clip-text text-transparent">
              启蒙导师
            </span>
          </h1>

          <p className="text-base md:text-xl text-stone-500 dark:text-stone-400 max-w-2xl mx-auto mb-6 leading-relaxed">
            装载45本经典著作的AI导师，陪你在案例中磨砺眼光，<br className="hidden md:block" />
            在对话中建立穿越周期的投资体系。
          </p>

          <button
            onClick={() => onNavigate('mentor')}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl text-sm font-semibold
              bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700
              text-white shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40
              transition-all duration-300 hover:-translate-y-0.5"
          >
            开始学习
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* Learning Dashboard */}
      <section className="px-6 max-w-5xl mx-auto mb-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: '已完成课程', value: stats.courses, total: 12, icon: GraduationCap, color: 'from-emerald-500 to-teal-600' },
            { label: '案例已完成', value: stats.cases, total: 4, icon: Search, color: 'from-rose-500 to-pink-600' },
            { label: '收藏书籍', value: stats.bookmarks, total: 45, icon: BookMarked, color: 'from-violet-500 to-purple-600' },
            { label: '连续学习', value: stats.streak, total: null, icon: Flame, color: 'from-orange-500 to-amber-600', suffix: '天' },
          ].map((item, i) => {
            const Icon = item.icon;
            const pct = item.total ? Math.round((item.value / item.total) * 100) : null;
            return (
              <div
                key={item.label}
                className="p-4 rounded-2xl bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 animate-slide-up"
                style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'backwards' }}
              >
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center mb-3`}>
                  <Icon size={14} className="text-white" />
                </div>
                <p className="text-2xl font-bold text-stone-800 dark:text-stone-100">
                  {item.value}{item.suffix || ''}
                </p>
                <p className="text-[11px] text-stone-400 mt-0.5">{item.label}</p>
                {pct !== null && (
                  <div className="mt-2 h-1 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-700`}
                      style={{ width: `${Math.min(pct, 100)}%` }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Feature Cards */}
      <section className="px-6 max-w-5xl mx-auto mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <button
                key={feat.id}
                onClick={() => onNavigate(feat.id)}
                className="group text-left p-5 rounded-2xl
                  bg-white dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800
                  hover:border-stone-300 dark:hover:border-stone-700
                  card-hover animate-slide-up"
                style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'backwards' }}
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feat.gradient} flex items-center justify-center mb-4
                  group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon size={18} className="text-white" />
                </div>
                <h3 className="font-serif font-bold text-stone-800 dark:text-stone-100 mb-1">{feat.title}</h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">{feat.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quote */}
      <section className="px-6 max-w-2xl mx-auto text-center mb-8">
        <div className="p-6 rounded-2xl bg-stone-50 dark:bg-stone-900/40 border border-stone-100 dark:border-stone-800/60">
          <p className="font-serif text-base md:text-lg text-stone-600 dark:text-stone-300 italic leading-relaxed mb-3">
            "{randomQuote.text}"
          </p>
          <p className="text-xs text-stone-400">—— {randomQuote.author}</p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;

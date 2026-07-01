import React, { useState } from 'react';
import {
  Home, BookOpen, GraduationCap, Search, Briefcase,
  Library, MessageCircle, Sun, Moon, Settings, LogOut, MoreHorizontal
} from 'lucide-react';
import { AppTab } from '../types';
import { useTheme } from './ThemeProvider';
import { useAuth } from '../contexts/AuthContext';

interface Props {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  onOpenSettings: () => void;
}

const tabs: { id: AppTab; label: string; icon: React.ElementType }[] = [
  { id: 'home', label: '首页', icon: Home },
  { id: 'course', label: '课程', icon: GraduationCap },
  { id: 'case', label: '探案', icon: Search },
  { id: 'workbench', label: '工作台', icon: Briefcase },
  { id: 'mentor', label: '导师', icon: MessageCircle },
  { id: 'library', label: '书房', icon: Library },
  { id: 'basics', label: '基础', icon: BookOpen },
];

const mobileTabs = tabs.filter(t => ['home', 'course', 'mentor', 'library'].includes(t.id));
const moreTabs = tabs.filter(t => !['home', 'course', 'mentor', 'library'].includes(t.id));

const Navigation: React.FC<Props> = ({ activeTab, onTabChange, onOpenSettings }) => {
  const { theme, toggleTheme } = useTheme();
  const { signOut, user } = useAuth();
  const [showMore, setShowMore] = useState(false);

  return (
    <>
      {/* Desktop: Top bar */}
      <header className="hidden md:flex items-center justify-between px-6 h-14 border-b
        bg-white/80 dark:bg-stone-900/80 glass border-stone-200 dark:border-stone-800
        sticky top-0 z-50"
      >
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center">
            <span className="text-white text-xs font-bold">V</span>
          </div>
          <span className="font-serif font-bold text-stone-800 dark:text-stone-100 text-sm">
            价值投资启蒙导师
          </span>
        </div>

        <nav className="flex items-center gap-1">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`
                  flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200
                  ${isActive
                    ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                    : 'text-stone-500 dark:text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800/60'
                  }
                `}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          {user?.email && (
            <span className="text-[11px] text-stone-400 mr-2 hidden lg:inline max-w-[120px] truncate">
              {user.email}
            </span>
          )}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
            title={theme === 'dark' ? '切换亮色' : '切换暗色'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={onOpenSettings}
            className="p-2 rounded-lg text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
            title="设置"
          >
            <Settings size={16} />
          </button>
          <button
            onClick={signOut}
            className="p-2 rounded-lg text-stone-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
            title="退出登录"
          >
            <LogOut size={16} />
          </button>
        </div>
      </header>

      {/* Mobile: Bottom tab bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50
        bg-white/90 dark:bg-stone-900/90 glass border-t border-stone-200 dark:border-stone-800
        pb-[env(safe-area-inset-bottom)]
      ">
        <div className="flex items-center justify-around px-1 py-1.5">
          {mobileTabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all duration-200 min-w-[48px] ${
                  isActive ? 'text-amber-600 dark:text-amber-400' : 'text-stone-400 dark:text-stone-500'
                }`}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 1.5} />
                <span className="text-[10px] font-medium">{tab.label}</span>
              </button>
            );
          })}
          <button
            onClick={() => setShowMore(!showMore)}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all duration-200 min-w-[48px] ${
              showMore || moreTabs.some(t => t.id === activeTab) ? 'text-amber-600 dark:text-amber-400' : 'text-stone-400 dark:text-stone-500'
            }`}
          >
            <MoreHorizontal size={20} />
            <span className="text-[10px] font-medium">更多</span>
          </button>
        </div>

        {showMore && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setShowMore(false)} />
            <div className="absolute bottom-full right-3 mb-2 z-50 w-48 py-2 rounded-2xl
              bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 shadow-xl animate-slide-up">
              {moreTabs.map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => { onTabChange(tab.id); setShowMore(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                      isActive ? 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20' : 'text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-700'
                    }`}
                  >
                    <Icon size={16} />
                    {tab.label}
                  </button>
                );
              })}
              <div className="border-t border-stone-100 dark:border-stone-700 mt-1 pt-1">
                <button
                  onClick={() => { onOpenSettings(); setShowMore(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-700 transition-colors"
                >
                  <Settings size={16} />
                  设置
                </button>
                <button
                  onClick={toggleTheme}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-700 transition-colors"
                >
                  {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                  {theme === 'dark' ? '亮色模式' : '暗色模式'}
                </button>
                <button
                  onClick={signOut}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
                >
                  <LogOut size={16} />
                  退出登录
                </button>
              </div>
            </div>
          </>
        )}
      </nav>
    </>
  );
};

export default Navigation;

import React, { Suspense, lazy, useState, useEffect } from 'react';
import { ThemeProvider } from './components/ThemeProvider';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navigation from './components/Navigation';
import LandingPage from './components/LandingPage';
import SettingsPanel from './components/SettingsPanel';
import AuthPage from './components/AuthPage';
import OnboardingPage from './components/OnboardingPage';
import { AppTab, UserProfile, DEFAULT_USER_PROFILE } from './types';

const ChatModule = lazy(() => import('./modules/ChatModule'));
const CourseModule = lazy(() => import('./modules/CourseModule'));
const CaseStudyModule = lazy(() => import('./modules/CaseStudyModule'));
const WorkbenchModule = lazy(() => import('./modules/WorkbenchModule'));
const LibraryModule = lazy(() => import('./modules/LibraryModule'));
const BasicsModule = lazy(() => import('./modules/BasicsModule'));

function safeGet(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}
function safeSet(key: string, val: string) {
  try { localStorage.setItem(key, val); } catch {}
}

const Loading = () => (
  <div className="h-full w-full flex items-center justify-center">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 border-2 border-amber-500/30 border-t-amber-500 rounded-full animate-spin" />
      <span className="text-xs text-stone-400">正在加载…</span>
    </div>
  </div>
);

const AppContent: React.FC = () => {
  const { status } = useAuth();
  const [activeTab, setActiveTab] = useState<AppTab>(() => (safeGet('vim_active_tab') as AppTab) || 'home');
  const [showSettings, setShowSettings] = useState(false);
  const [onboardingDone, setOnboardingDone] = useState(() => safeGet('vim_onboarding_done') === '1');

  useEffect(() => {
    safeSet('vim_active_tab', activeTab);
  }, [activeTab]);

  const handleNavigate = (tab: AppTab) => {
    setActiveTab(tab);
  };

  if (status !== 'authenticated') {
    return <AuthPage />;
  }

  if (!onboardingDone) {
    return (
      <OnboardingPage
        onComplete={(profile) => {
          try { localStorage.setItem('vim_user_profile_v2', JSON.stringify(profile)); } catch {}
          setOnboardingDone(true);
        }}
      />
    );
  }

  const renderModule = () => {
    switch (activeTab) {
      case 'home':
        return <LandingPage onNavigate={handleNavigate} />;
      case 'mentor':
        return <ChatModule mode="full" />;
      case 'course':
        return <CourseModule />;
      case 'case':
        return <CaseStudyModule />;
      case 'workbench':
        return <WorkbenchModule />;
      case 'library':
        return <LibraryModule />;
      case 'basics':
        return <BasicsModule />;
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="h-[100dvh] flex flex-col overflow-hidden
      bg-stone-50 dark:bg-[#0f1117] text-stone-800 dark:text-stone-200 transition-colors duration-300"
    >
      <Navigation
        activeTab={activeTab}
        onTabChange={handleNavigate}
        onOpenSettings={() => setShowSettings(true)}
      />

      <main className="flex-1 overflow-hidden relative">
        <Suspense fallback={<Loading />}>
          {renderModule()}
        </Suspense>
      </main>

      <SettingsPanel isOpen={showSettings} onClose={() => setShowSettings(false)} />

      <div className="md:hidden h-16" />
    </div>
  );
};

const App: React.FC = () => (
  <ThemeProvider>
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  </ThemeProvider>
);

export default App;

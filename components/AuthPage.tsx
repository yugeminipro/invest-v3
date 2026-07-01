import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, Loader2, AlertCircle, UserPlus, LogIn } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const AuthPage: React.FC = () => {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (mode === 'signup' && password !== confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }

    if (password.length < 6) {
      setError('密码至少需要6位');
      return;
    }

    setLoading(true);
    const fn = mode === 'login' ? signIn : signUp;
    const { error: err } = await fn(email, password);
    if (err) {
      const msg = err.message || '操作失败，请重试';
      if (msg.includes('Invalid login credentials')) {
        setError('邮箱或密码错误');
      } else if (msg.includes('already registered')) {
        setError('该邮箱已注册，请直接登录');
      } else if (msg.includes('valid email')) {
        setError('请输入有效的邮箱地址');
      } else {
        setError(msg);
      }
    } else if (mode === 'signup') {
      setSuccess('注册成功！请检查邮箱完成验证，或直接登录。');
      setMode('login');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-stone-50 dark:bg-[#0f1117]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-amber-500/3 rounded-full blur-[80px]" />
      </div>

      <div className="relative w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center mx-auto mb-5 shadow-xl shadow-amber-500/20">
            <span className="text-white text-2xl font-bold font-serif">V</span>
          </div>
          <h1 className="text-2xl font-serif font-bold text-stone-900 dark:text-white mb-2">
            价值投资启蒙导师
          </h1>
          <p className="text-sm text-stone-500 dark:text-stone-400">
            {mode === 'login' ? '登录您的账号继续学习' : '创建账号，开启投资学习之旅'}
          </p>
        </div>

        <div className="bg-white dark:bg-stone-900/80 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-lg shadow-stone-200/50 dark:shadow-black/20">
          <div className="flex mb-6 bg-stone-100 dark:bg-stone-800 rounded-xl p-1">
            <button
              onClick={() => { setMode('login'); setError(''); setSuccess(''); }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                mode === 'login'
                  ? 'bg-white dark:bg-stone-700 text-amber-600 dark:text-amber-400 shadow-sm'
                  : 'text-stone-500 dark:text-stone-400 hover:text-stone-700 dark:hover:text-stone-300'
              }`}
            >
              <LogIn size={14} /> 登录
            </button>
            <button
              onClick={() => { setMode('signup'); setError(''); setSuccess(''); }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                mode === 'signup'
                  ? 'bg-white dark:bg-stone-700 text-amber-600 dark:text-amber-400 shadow-sm'
                  : 'text-stone-500 dark:text-stone-400 hover:text-stone-700 dark:hover:text-stone-300'
              }`}
            >
              <UserPlus size={14} /> 注册
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="邮箱地址"
                required
                autoComplete="email"
                className="w-full pl-10 pr-4 py-3 rounded-xl text-sm
                  bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700
                  text-stone-800 dark:text-stone-100 placeholder-stone-400
                  focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
              />
            </div>

            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="密码（至少6位）"
                required
                minLength={6}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                className="w-full pl-10 pr-4 py-3 rounded-xl text-sm
                  bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700
                  text-stone-800 dark:text-stone-100 placeholder-stone-400
                  focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
              />
            </div>

            {mode === 'signup' && (
              <div className="relative animate-fade-in">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="确认密码"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-sm
                    bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700
                    text-stone-800 dark:text-stone-100 placeholder-stone-400
                    focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                />
              </div>
            )}

            {error && (
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/40 animate-fade-in">
                <AlertCircle size={14} className="text-red-500 shrink-0" />
                <span className="text-xs text-red-600 dark:text-red-400">{error}</span>
              </div>
            )}

            {success && (
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 animate-fade-in">
                <AlertCircle size={14} className="text-emerald-500 shrink-0" />
                <span className="text-xs text-emerald-600 dark:text-emerald-400">{success}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold
                bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700
                text-white shadow-lg shadow-amber-500/20 disabled:opacity-60 transition-all"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
              {mode === 'login' ? '登录' : '注册'}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-[11px] text-stone-400 leading-relaxed">
          注册后可跨设备同步学习进度、AI 对话记录和投资笔记<br />
          所有数据通过 Supabase 安全加密存储
        </p>
      </div>
    </div>
  );
};

export default AuthPage;

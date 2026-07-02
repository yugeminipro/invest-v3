import React, { useState, useEffect } from 'react';
import { X, Key, Cpu, User, CheckCircle, AlertCircle, Loader2, Globe, ChevronDown, ExternalLink } from 'lucide-react';
import { UserProfile, DEFAULT_USER_PROFILE } from '../types';
import { loadAiConfig, saveAiConfig } from '../services/dataService';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

type ApiFormat = 'gemini' | 'openai';

interface Preset {
  id: string;
  name: string;
  format: ApiFormat;
  url: string;
  defaultModel: string;
  keyPlaceholder: string;
  docsUrl: string;
}

const PRESETS: Preset[] = [
  {
    id: 'mimo',
    name: 'MiMo',
    format: 'openai',
    url: 'https://api.xiaomimimo.com/v1/chat/completions',
    defaultModel: 'mimo-v2.5-pro',
    keyPlaceholder: 'sk-...',
    docsUrl: 'https://platform.xiaomimimo.com/docs',
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    format: 'openai',
    url: 'https://api.deepseek.com/v1/chat/completions',
    defaultModel: 'deepseek-chat',
    keyPlaceholder: 'sk-...',
    docsUrl: 'https://platform.deepseek.com/api-docs',
  },
  {
    id: 'doubao',
    name: '豆包 Ark',
    format: 'openai',
    url: 'https://ark.cn-beijing.volces.com/api/v3/chat/completions',
    defaultModel: 'doubao-pro-32k',
    keyPlaceholder: '粘贴 API Key',
    docsUrl: 'https://www.volcengine.com/docs/82379/1298454',
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    format: 'gemini',
    url: 'https://generativelanguage.googleapis.com/v1beta/models',
    defaultModel: 'gemini-2.0-flash',
    keyPlaceholder: 'AIza...',
    docsUrl: 'https://ai.google.dev/gemini-api/docs',
  },
  {
    id: 'moonshot',
    name: '月之暗面 Kimi',
    format: 'openai',
    url: 'https://api.moonshot.cn/v1/chat/completions',
    defaultModel: 'moonshot-v1-8k',
    keyPlaceholder: 'sk-...',
    docsUrl: 'https://platform.moonshot.cn/docs/intro',
  },
  {
    id: 'qwen',
    name: '通义千问',
    format: 'openai',
    url: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
    defaultModel: 'qwen-plus',
    keyPlaceholder: 'sk-...',
    docsUrl: 'https://help.aliyun.com/zh/dashscope/developer-reference/api-details',
  },
  {
    id: 'zhipu',
    name: '智谱 GLM',
    format: 'openai',
    url: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
    defaultModel: 'glm-4-flash',
    keyPlaceholder: '粘贴 API Key',
    docsUrl: 'https://open.bigmodel.cn/dev/api/normal-model/glm-4',
  },
  {
    id: 'siliconflow',
    name: '硅基流动',
    format: 'openai',
    url: 'https://api.siliconflow.cn/v1/chat/completions',
    defaultModel: 'deepseek-ai/DeepSeek-V3',
    keyPlaceholder: 'sk-...',
    docsUrl: 'https://docs.siliconflow.cn/api-reference/chat-completions/chat-completions',
  },
  {
    id: 'custom',
    name: '自定义',
    format: 'openai',
    url: '',
    defaultModel: '',
    keyPlaceholder: '粘贴 API Key',
    docsUrl: '',
  },
];

const SettingsPanel: React.FC<Props> = ({ isOpen, onClose }) => {
  const [apiKey, setApiKey] = useState('');
  const [apiFormat, setApiFormat] = useState<ApiFormat>('openai');
  const [apiUrl, setApiUrl] = useState('');
  const [modelId, setModelId] = useState('');
  const [activePreset, setActivePreset] = useState('deepseek');
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'ok' | 'fail'>('idle');
  const [testMsg, setTestMsg] = useState('');
  const [activeSection, setActiveSection] = useState<'api' | 'profile'>('api');
  const [showPresets, setShowPresets] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadAiConfig().then(config => {
        setApiKey(config.api_key);
        setApiFormat(config.api_format as ApiFormat);
        setApiUrl(config.api_url);
        setModelId(config.model_id);
        setActivePreset(config.api_preset);
      }).catch(() => {});
      try {
        const savedProfile = localStorage.getItem('vim_user_profile_v2');
        if (savedProfile) setProfile({ ...DEFAULT_USER_PROFILE, ...JSON.parse(savedProfile) });
      } catch { /* ignored */ }
    }
  }, [isOpen]);

  const handlePresetSelect = (preset: Preset) => {
    setActivePreset(preset.id);
    setApiFormat(preset.format);
    setApiUrl(preset.url);
    setModelId(preset.defaultModel);
    setShowPresets(false);
  };

  const handleSaveApi = () => {
    saveAiConfig({
      api_format: apiFormat,
      api_url: apiUrl.trim(),
      model_id: modelId.trim(),
      api_key: apiKey.trim(),
      api_preset: activePreset,
    });
  };

  const handleSaveProfile = () => {
    try {
      localStorage.setItem('vim_user_profile_v2', JSON.stringify(profile));
    } catch { /* ignored */ }
  };

  const handleTest = async () => {
    if (!apiKey.trim()) return;
    setTestStatus('testing');
    setTestMsg('');

    try {
      if (apiFormat === 'gemini') {
        const base = apiUrl.trim() || 'https://generativelanguage.googleapis.com/v1beta/models';
        const model = modelId.trim() || 'gemini-2.0-flash';
        const res = await fetch(`${base}/${model}:generateContent?key=${apiKey.trim()}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: 'hi' }] }] }),
        });
        if (res.ok) {
          setTestStatus('ok');
          setTestMsg('连接成功！');
        } else {
          const err = await res.json().catch(() => ({}));
          setTestStatus('fail');
          setTestMsg(err?.error?.message || `HTTP ${res.status}`);
        }
      } else {
        const url = apiUrl.trim();
        if (!url) {
          setTestStatus('fail');
          setTestMsg('请填写请求地址');
          setTimeout(() => { setTestStatus('idle'); setTestMsg(''); }, 3000);
          return;
        }
        const model = modelId.trim();
        if (!model) {
          setTestStatus('fail');
          setTestMsg('请填写模型 ID');
          setTimeout(() => { setTestStatus('idle'); setTestMsg(''); }, 3000);
          return;
        }
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey.trim()}` },
          body: JSON.stringify({ model, messages: [{ role: 'user', content: 'hi' }], max_tokens: 5 }),
        });
        if (res.ok) {
          setTestStatus('ok');
          setTestMsg('连接成功！');
        } else {
          const err = await res.json().catch(() => ({}));
          setTestStatus('fail');
          setTestMsg(err?.error?.message || `HTTP ${res.status}`);
        }
      }
    } catch (e: any) {
      setTestStatus('fail');
      setTestMsg(e?.message || '网络错误');
    }
    setTimeout(() => { setTestStatus('idle'); setTestMsg(''); }, 4000);
  };

  const currentPreset = PRESETS.find(p => p.id === activePreset) || PRESETS[0];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto
        bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700
        shadow-2xl animate-slide-up"
      >
        <div className="sticky top-0 bg-white dark:bg-stone-900 px-6 pt-5 pb-3 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between z-10">
          <h2 className="font-serif font-bold text-lg text-stone-800 dark:text-stone-100">设置</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-400 transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="flex border-b border-stone-100 dark:border-stone-800 px-6">
          <button
            onClick={() => setActiveSection('api')}
            className={`flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              activeSection === 'api' ? 'border-amber-500 text-amber-600 dark:text-amber-400' : 'border-transparent text-stone-400 hover:text-stone-600 dark:hover:text-stone-300'
            }`}
          >
            <Key size={14} /> AI 配置
          </button>
          <button
            onClick={() => setActiveSection('profile')}
            className={`flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              activeSection === 'profile' ? 'border-amber-500 text-amber-600 dark:text-amber-400' : 'border-transparent text-stone-400 hover:text-stone-600 dark:hover:text-stone-300'
            }`}
          >
            <User size={14} /> 用户画像
          </button>
        </div>

        <div className="p-6 space-y-5">
          {activeSection === 'api' && (
            <>
              {/* Preset selector */}
              <div>
                <label className="block text-xs font-medium text-stone-500 dark:text-stone-400 mb-2">
                  预设供应商
                </label>
                <div className="relative">
                  <button
                    onClick={() => setShowPresets(!showPresets)}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm
                      bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700
                      text-stone-800 dark:text-stone-100 hover:border-stone-300 dark:hover:border-stone-600 transition-colors"
                  >
                    <span>{currentPreset.name}</span>
                    <ChevronDown size={14} className={`text-stone-400 transition-transform ${showPresets ? 'rotate-180' : ''}`} />
                  </button>
                  {showPresets && (
                    <div className="absolute top-full left-0 right-0 mt-1 z-20
                      bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700
                      rounded-xl shadow-xl overflow-hidden animate-fade-in"
                    >
                      <div className="max-h-64 overflow-y-auto">
                        {PRESETS.map(preset => (
                          <button
                            key={preset.id}
                            onClick={() => handlePresetSelect(preset)}
                            className={`w-full flex items-center justify-between px-3 py-2.5 text-sm text-left hover:bg-stone-50 dark:hover:bg-stone-700 transition-colors ${
                              activePreset === preset.id ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400' : 'text-stone-700 dark:text-stone-200'
                            }`}
                          >
                            <span>{preset.name}</span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-700 text-stone-400">
                              {preset.format === 'gemini' ? 'Gemini' : 'OpenAI'}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* API Format */}
              <div>
                <label className="block text-xs font-medium text-stone-500 dark:text-stone-400 mb-2">
                  API 格式
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setApiFormat('openai')}
                    className={`py-2.5 rounded-xl text-xs font-medium border transition-all ${
                      apiFormat === 'openai'
                        ? 'bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-400'
                        : 'border-stone-200 dark:border-stone-700 text-stone-500 hover:border-stone-300 dark:hover:border-stone-600'
                    }`}
                  >
                    OpenAI 兼容
                  </button>
                  <button
                    onClick={() => setApiFormat('gemini')}
                    className={`py-2.5 rounded-xl text-xs font-medium border transition-all ${
                      apiFormat === 'gemini'
                        ? 'bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-400'
                        : 'border-stone-200 dark:border-stone-700 text-stone-500 hover:border-stone-300 dark:hover:border-stone-600'
                    }`}
                  >
                    Google Gemini
                  </button>
                </div>
              </div>

              {/* Request URL */}
              <div>
                <label className="block text-xs font-medium text-stone-500 dark:text-stone-400 mb-1.5">
                  <Globe size={12} className="inline mr-1" />
                  请求地址
                  {currentPreset.docsUrl && (
                    <a
                      href={currentPreset.docsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-2 text-amber-500 hover:text-amber-400 inline-flex items-center gap-0.5"
                    >
                      文档 <ExternalLink size={10} />
                    </a>
                  )}
                </label>
                <input
                  type="text"
                  value={apiUrl}
                  onChange={e => setApiUrl(e.target.value)}
                  placeholder={
                    apiFormat === 'gemini'
                      ? 'https://generativelanguage.googleapis.com/v1beta/models'
                      : 'https://api.example.com/v1/chat/completions'
                  }
                  className="w-full px-3 py-2.5 rounded-xl text-sm font-mono
                    bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700
                    text-stone-800 dark:text-stone-100 placeholder-stone-400
                    focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                />
                <p className="mt-1 text-[10px] text-stone-400">
                  {apiFormat === 'gemini'
                    ? 'Gemini API 的 models 基础地址，不包含模型名和查询参数'
                    : 'OpenAI 兼容格式的 chat/completions 完整地址'}
                </p>
              </div>

              {/* Model ID */}
              <div>
                <label className="block text-xs font-medium text-stone-500 dark:text-stone-400 mb-1.5">
                  <Cpu size={12} className="inline mr-1" />
                  模型 ID
                </label>
                <input
                  type="text"
                  value={modelId}
                  onChange={e => setModelId(e.target.value)}
                  placeholder={currentPreset.defaultModel || '如 deepseek-chat'}
                  className="w-full px-3 py-2.5 rounded-xl text-sm font-mono
                    bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700
                    text-stone-800 dark:text-stone-100 placeholder-stone-400
                    focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                />
              </div>

              {/* API Key */}
              <div>
                <label className="block text-xs font-medium text-stone-500 dark:text-stone-400 mb-1.5">
                  <Key size={12} className="inline mr-1" />
                  API Key
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={e => setApiKey(e.target.value)}
                  placeholder={currentPreset.keyPlaceholder || '粘贴您的 API Key'}
                  className="w-full px-3 py-2.5 rounded-xl text-sm
                    bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700
                    text-stone-800 dark:text-stone-100 placeholder-stone-400
                    focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                />
              </div>

              {/* Config summary */}
              <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-800/50 border border-stone-100 dark:border-stone-800">
                <p className="text-[10px] text-stone-400 mb-1">当前配置摘要</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
                  <span className="text-stone-500 dark:text-stone-400">
                    格式：<span className="text-stone-700 dark:text-stone-200 font-mono">{apiFormat}</span>
                  </span>
                  <span className="text-stone-500 dark:text-stone-400">
                    模型：<span className="text-stone-700 dark:text-stone-200 font-mono">{modelId || '未设置'}</span>
                  </span>
                  <span className="text-stone-500 dark:text-stone-400">
                    Key：<span className="text-stone-700 dark:text-stone-200 font-mono">{apiKey ? '已填写' : '未设置'}</span>
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={handleSaveApi}
                  className="flex-1 py-2.5 rounded-xl text-sm font-medium
                    bg-amber-500 hover:bg-amber-600 text-white transition-colors"
                >
                  保存配置
                </button>
                <button
                  onClick={handleTest}
                  disabled={!apiKey.trim() || testStatus === 'testing'}
                  className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium
                    border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300
                    hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors disabled:opacity-50"
                >
                  {testStatus === 'testing' && <Loader2 size={14} className="animate-spin" />}
                  {testStatus === 'ok' && <CheckCircle size={14} className="text-emerald-500" />}
                  {testStatus === 'fail' && <AlertCircle size={14} className="text-red-500" />}
                  {testStatus === 'idle' && '测试连接'}
                  {testStatus === 'testing' && '测试中…'}
                  {testStatus === 'ok' && '成功'}
                  {testStatus === 'fail' && '失败'}
                </button>
              </div>

              {/* Test message */}
              {testMsg && testStatus !== 'idle' && (
                <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs ${
                  testStatus === 'ok'
                    ? 'bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/30 text-emerald-600 dark:text-emerald-400'
                    : 'bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800/30 text-red-600 dark:text-red-400'
                }`}>
                  {testStatus === 'ok' ? <CheckCircle size={12} /> : <AlertCircle size={12} />}
                  {testMsg}
                </div>
              )}
            </>
          )}

          {activeSection === 'profile' && (
            <>
              <div>
                <label className="block text-xs font-medium text-stone-500 dark:text-stone-400 mb-2">风险偏好</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['conservative', 'moderate', 'aggressive'] as const).map(v => (
                    <button
                      key={v}
                      onClick={() => setProfile(p => ({ ...p, riskTolerance: v }))}
                      className={`py-2 rounded-xl text-xs font-medium border transition-all ${
                        profile.riskTolerance === v
                          ? 'bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-400'
                          : 'border-stone-200 dark:border-stone-700 text-stone-500 hover:border-stone-300 dark:hover:border-stone-600'
                      }`}
                    >
                      {v === 'conservative' ? '保守' : v === 'moderate' ? '稳健' : '激进'}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-500 dark:text-stone-400 mb-2">投资风格</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['value', 'growth', 'index', 'quant'] as const).map(v => (
                    <button
                      key={v}
                      onClick={() => setProfile(p => ({ ...p, investmentStyle: v }))}
                      className={`py-2 rounded-xl text-xs font-medium border transition-all ${
                        profile.investmentStyle === v
                          ? 'bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-400'
                          : 'border-stone-200 dark:border-stone-700 text-stone-500 hover:border-stone-300 dark:hover:border-stone-600'
                      }`}
                    >
                      {v === 'value' ? '价值' : v === 'growth' ? '成长' : v === 'index' ? '指数' : '量化'}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-500 dark:text-stone-400 mb-1.5">资金体量</label>
                <select
                  value={profile.capitalSize}
                  onChange={e => setProfile(p => ({ ...p, capitalSize: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl text-sm
                    bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700
                    text-stone-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                >
                  <option value="<1w">1万以下</option>
                  <option value="1w-10w">1万-10万</option>
                  <option value="10w-50w">10万-50万</option>
                  <option value="50w-100w">50万-100万</option>
                  <option value="100w+">100万以上</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-500 dark:text-stone-400 mb-1.5">投资经验 (年)</label>
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={profile.experienceYears}
                  onChange={e => setProfile(p => ({ ...p, experienceYears: parseInt(e.target.value) || 0 }))}
                  className="w-full px-3 py-2.5 rounded-xl text-sm
                    bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700
                    text-stone-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                />
              </div>
              <button
                onClick={handleSaveProfile}
                className="w-full py-2.5 rounded-xl text-sm font-medium
                  bg-amber-500 hover:bg-amber-600 text-white transition-colors"
              >
                保存画像
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;

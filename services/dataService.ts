import { supabase } from './supabase';
import { Message } from '../types';

function safeGet(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}
function safeSet(key: string, val: string) {
  try { localStorage.setItem(key, val); } catch { /* ignored */ }
}

async function getUserId(): Promise<string | null> {
  if (!supabase) return null;
  const { data: { session } } = await supabase.auth.getSession();
  return session?.user?.id || null;
}

const LS_KEYS = {
  CHAT_HISTORY: 'vim_chat_history_v3',
  COMPLETED_SECTIONS: 'vim_completed_sections_v3',
  COMPLETED_CASES: 'vim_completed_cases_v3',
  WORKBENCH_DRAFTS: 'vim_workbench_drafts_v3',
  BOOKMARKS: 'vim_bookmarked_books_v3',
};

// ========== Chat History ==========

export async function loadChatHistory(): Promise<Message[]> {
  const userId = await getUserId();
  
  if (userId && supabase) {
    const { data, error } = await supabase
      .from('chat_history')
      .select('messages')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false })
      .limit(1)
      .single();
    
    if (!error && data?.messages) {
      return data.messages as Message[];
    }
    return [];
  }
  
  try {
    const raw = safeGet(LS_KEYS.CHAT_HISTORY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function saveChatHistory(messages: Message[]): Promise<void> {
  const toSave = messages.slice(-100);
  const userId = await getUserId();
  
  if (userId && supabase) {
    const { data: existing } = await supabase
      .from('chat_history')
      .select('id')
      .eq('user_id', userId)
      .limit(1)
      .single();
    
    if (existing) {
      await supabase
        .from('chat_history')
        .update({ messages: toSave, updated_at: new Date().toISOString() })
        .eq('id', existing.id);
    } else {
      await supabase
        .from('chat_history')
        .insert({ user_id: userId, messages: toSave });
    }
    return;
  }
  
  safeSet(LS_KEYS.CHAT_HISTORY, JSON.stringify(toSave));
}

// ========== Course Progress ==========

export async function loadCompletedSections(): Promise<string[]> {
  const userId = await getUserId();
  
  if (userId && supabase) {
    const { data, error } = await supabase
      .from('user_progress')
      .select('chapter_id')
      .eq('user_id', userId);
    
    if (!error && data) {
      return data.map(r => r.chapter_id);
    }
    return [];
  }
  
  try {
    const raw = safeGet(LS_KEYS.COMPLETED_SECTIONS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function saveCompletedSection(sectionId: string): Promise<void> {
  const userId = await getUserId();
  
  if (userId && supabase) {
    const { data: existing } = await supabase
      .from('user_progress')
      .select('id')
      .eq('user_id', userId)
      .eq('chapter_id', sectionId)
      .limit(1)
      .single();
    
    if (!existing) {
      await supabase
        .from('user_progress')
        .insert({ user_id: userId, chapter_id: sectionId });
    }
    return;
  }
  
  try {
    const raw = safeGet(LS_KEYS.COMPLETED_SECTIONS);
    const arr: string[] = raw ? JSON.parse(raw) : [];
    if (!arr.includes(sectionId)) {
      arr.push(sectionId);
      safeSet(LS_KEYS.COMPLETED_SECTIONS, JSON.stringify(arr));
    }
  } catch { /* ignored */ }
}

// ========== Case Progress ==========

export async function loadCompletedCases(): Promise<string[]> {
  const userId = await getUserId();
  
  if (userId && supabase) {
    const { data, error } = await supabase
      .from('case_progress')
      .select('case_id')
      .eq('user_id', userId);
    
    if (!error && data) {
      return data.map(r => r.case_id);
    }
    return [];
  }
  
  try {
    const raw = safeGet(LS_KEYS.COMPLETED_CASES);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function saveCompletedCase(caseId: string): Promise<void> {
  const userId = await getUserId();
  
  if (userId && supabase) {
    await supabase
      .from('case_progress')
      .upsert(
        { user_id: userId, case_id: caseId },
        { onConflict: 'user_id,case_id' }
      );
    return;
  }
  
  try {
    const raw = safeGet(LS_KEYS.COMPLETED_CASES);
    const arr: string[] = raw ? JSON.parse(raw) : [];
    if (!arr.includes(caseId)) {
      arr.push(caseId);
      safeSet(LS_KEYS.COMPLETED_CASES, JSON.stringify(arr));
    }
  } catch { /* ignored */ }
}

// ========== Workbench Notes ==========

export interface WorkbenchNote {
  id: string;
  title: string;
  content: string;
  ai_analysis?: string;
  created_at: string;
  updated_at: string;
}

export async function loadWorkbenchNotes(): Promise<WorkbenchNote[]> {
  const userId = await getUserId();
  
  if (userId && supabase) {
    const { data, error } = await supabase
      .from('workbench_notes')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });
    
    if (!error && data) {
      return data;
    }
    return [];
  }
  
  try {
    const raw = safeGet(LS_KEYS.WORKBENCH_DRAFTS);
    const drafts = raw ? JSON.parse(raw) : [];
    return drafts.map((d: any) => ({
      id: d.id,
      title: d.title,
      content: d.content,
      ai_analysis: d.aiResponse || null,
      created_at: new Date(d.createdAt).toISOString(),
      updated_at: new Date(d.updatedAt).toISOString(),
    }));
  } catch {
    return [];
  }
}

export async function saveWorkbenchNote(note: { title: string; content: string; ai_analysis?: string }): Promise<WorkbenchNote | null> {
  const userId = await getUserId();
  
  if (userId && supabase) {
    const { data, error } = await supabase
      .from('workbench_notes')
      .insert({ user_id: userId, ...note })
      .select()
      .single();
    
    if (!error) return data;
    return null;
  }
  
  const id = `draft_${Date.now()}`;
  const now = Date.now();
  const localNote: WorkbenchNote = {
    id,
    title: note.title,
    content: note.content,
    ai_analysis: note.ai_analysis,
    created_at: new Date(now).toISOString(),
    updated_at: new Date(now).toISOString(),
  };
  
  try {
    const raw = safeGet(LS_KEYS.WORKBENCH_DRAFTS);
    const drafts = raw ? JSON.parse(raw) : [];
    drafts.unshift({
      id,
      title: note.title,
      content: note.content,
      aiResponse: note.ai_analysis,
      createdAt: now,
      updatedAt: now,
    });
    safeSet(LS_KEYS.WORKBENCH_DRAFTS, JSON.stringify(drafts));
  } catch { /* ignored */ }

  return localNote;
}

export async function updateWorkbenchNote(id: string, updates: { title?: string; content?: string; ai_analysis?: string }): Promise<void> {
  const userId = await getUserId();
  
  if (userId && supabase) {
    await supabase
      .from('workbench_notes')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .eq('user_id', userId);
    return;
  }
  
  try {
    const raw = safeGet(LS_KEYS.WORKBENCH_DRAFTS);
    const drafts = raw ? JSON.parse(raw) : [];
    const idx = drafts.findIndex((d: any) => d.id === id);
    if (idx >= 0) {
      if (updates.title !== undefined) drafts[idx].title = updates.title;
      if (updates.content !== undefined) drafts[idx].content = updates.content;
      if (updates.ai_analysis !== undefined) drafts[idx].aiResponse = updates.ai_analysis;
      drafts[idx].updatedAt = Date.now();
      safeSet(LS_KEYS.WORKBENCH_DRAFTS, JSON.stringify(drafts));
    }
  } catch { /* ignored */ }
}

export async function deleteWorkbenchNote(id: string): Promise<void> {
  const userId = await getUserId();
  
  if (userId && supabase) {
    await supabase
      .from('workbench_notes')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);
    return;
  }
  
  try {
    const raw = safeGet(LS_KEYS.WORKBENCH_DRAFTS);
    const drafts = raw ? JSON.parse(raw) : [];
    safeSet(LS_KEYS.WORKBENCH_DRAFTS, JSON.stringify(drafts.filter((d: any) => d.id !== id)));
  } catch { /* ignored */ }
}

// ========== Bookmarks ==========

export async function loadBookmarks(): Promise<string[]> {
  const userId = await getUserId();
  
  if (userId && supabase) {
    const { data, error } = await supabase
      .from('bookmarks')
      .select('item_id')
      .eq('user_id', userId)
      .eq('item_type', 'book');
    
    if (!error && data) {
      return data.map(r => r.item_id);
    }
    return [];
  }
  
  try {
    const raw = safeGet(LS_KEYS.BOOKMARKS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function toggleBookmark(itemId: string, itemType: string = 'book'): Promise<boolean> {
  const userId = await getUserId();
  
  if (userId && supabase) {
    const { data: existing } = await supabase
      .from('bookmarks')
      .select('id')
      .eq('user_id', userId)
      .eq('item_id', itemId)
      .eq('item_type', itemType)
      .limit(1)
      .single();
    
    if (existing) {
      await supabase
        .from('bookmarks')
        .delete()
        .eq('id', existing.id);
      return false;
    } else {
      await supabase
        .from('bookmarks')
        .insert({ user_id: userId, item_id: itemId, item_type: itemType });
      return true;
    }
  }
  
  try {
    const raw = safeGet(LS_KEYS.BOOKMARKS);
    const arr: string[] = raw ? JSON.parse(raw) : [];
    const idx = arr.indexOf(itemId);
    if (idx >= 0) {
      arr.splice(idx, 1);
      safeSet(LS_KEYS.BOOKMARKS, JSON.stringify(arr));
      return false;
    } else {
      arr.push(itemId);
      safeSet(LS_KEYS.BOOKMARKS, JSON.stringify(arr));
      return true;
    }
  } catch {
    return false;
  }
}

export async function isBookmarked(itemId: string, itemType: string = 'book'): Promise<boolean> {
  const userId = await getUserId();
  
  if (userId && supabase) {
    const { data } = await supabase
      .from('bookmarks')
      .select('id')
      .eq('user_id', userId)
      .eq('item_id', itemId)
      .eq('item_type', itemType)
      .limit(1)
      .single();
    
    return !!data;
  }
  
  try {
    const raw = safeGet(LS_KEYS.BOOKMARKS);
    const arr: string[] = raw ? JSON.parse(raw) : [];
    return arr.includes(itemId);
  } catch {
    return false;
  }
}

// ========== AI Config ==========

export interface AiConfig {
  api_format: string;
  api_url: string;
  model_id: string;
  api_key: string;
  api_preset: string;
}

const AI_LS_KEYS = {
  FORMAT: 'vim_api_format',
  URL: 'vim_api_url',
  MODEL: 'vim_model_id',
  KEY: 'vim_api_key',
  PRESET: 'vim_api_preset',
};

function loadAiConfigFromLocal(): AiConfig {
  return {
    api_format: safeGet(AI_LS_KEYS.FORMAT) || 'openai',
    api_url: safeGet(AI_LS_KEYS.URL) || '',
    model_id: safeGet(AI_LS_KEYS.MODEL) || '',
    api_key: safeGet(AI_LS_KEYS.KEY) || '',
    api_preset: safeGet(AI_LS_KEYS.PRESET) || 'deepseek',
  };
}

function saveAiConfigToLocal(config: AiConfig): void {
  safeSet(AI_LS_KEYS.FORMAT, config.api_format);
  safeSet(AI_LS_KEYS.URL, config.api_url);
  safeSet(AI_LS_KEYS.MODEL, config.model_id);
  safeSet(AI_LS_KEYS.KEY, config.api_key);
  safeSet(AI_LS_KEYS.PRESET, config.api_preset);
}

export async function loadAiConfig(): Promise<AiConfig> {
  const userId = await getUserId();
  
  if (userId && supabase) {
    const { data, error } = await supabase
      .from('ai_config')
      .select('api_format, api_url, model_id, api_key, api_preset')
      .eq('user_id', userId)
      .limit(1)
      .single();
    
    if (!error && data) {
      saveAiConfigToLocal(data);
      return data;
    }
    return loadAiConfigFromLocal();
  }
  
  return loadAiConfigFromLocal();
}

export async function saveAiConfig(config: AiConfig): Promise<void> {
  saveAiConfigToLocal(config);
  
  const userId = await getUserId();
  
  if (userId && supabase) {
    await supabase
      .from('ai_config')
      .upsert(
        { user_id: userId, ...config, updated_at: new Date().toISOString() },
        { onConflict: 'user_id' }
      );
  }
}

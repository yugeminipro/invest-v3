CREATE TABLE IF NOT EXISTS ai_config (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  api_format TEXT NOT NULL DEFAULT 'openai',
  api_url TEXT NOT NULL DEFAULT '',
  model_id TEXT NOT NULL DEFAULT '',
  api_key TEXT NOT NULL DEFAULT '',
  api_preset TEXT NOT NULL DEFAULT 'deepseek',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE ai_config ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own ai_config" ON ai_config
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own ai_config" ON ai_config
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own ai_config" ON ai_config
  FOR UPDATE USING (auth.uid() = user_id);

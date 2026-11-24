CREATE TABLE IF NOT EXISTS feedback_entries (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('feedback', 'waiting_list')),
  email TEXT,
  message TEXT,
  features_json TEXT,
  custom_feature TEXT,
  source TEXT,
  locale TEXT,
  page_url TEXT,
  user_agent TEXT,
  ip_hash TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_feedback_entries_type_created
ON feedback_entries (type, created_at);

CREATE INDEX IF NOT EXISTS idx_feedback_entries_email
ON feedback_entries (email);

CREATE INDEX IF NOT EXISTS idx_feedback_entries_ip_created
ON feedback_entries (ip_hash, created_at);

-- Quick tool ratings. Keep existing feedback and waiting-list entries unchanged.
CREATE TABLE IF NOT EXISTS tool_ratings (
  id TEXT PRIMARY KEY,
  rating TEXT NOT NULL CHECK (rating IN ('good', 'not_so_good')),
  locale TEXT NOT NULL CHECK (locale IN ('en', 'zh', 'ja', 'ko', 'de', 'fr')),
  surface TEXT NOT NULL CHECK (surface IN ('website', 'app')),
  page TEXT NOT NULL,
  ip_hash TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_tool_ratings_created ON tool_ratings (created_at);
CREATE INDEX IF NOT EXISTS idx_tool_ratings_ip_created ON tool_ratings (ip_hash, created_at);

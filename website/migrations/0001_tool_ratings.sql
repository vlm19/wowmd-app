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

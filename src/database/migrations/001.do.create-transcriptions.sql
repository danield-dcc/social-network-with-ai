CREATE TABLE IF NOT EXISTS transcriptions (
  id          TEXT PRIMARY KEY,
  youtube_url TEXT NOT NULL,
  youtube_id  TEXT NOT NULL,
  content     TEXT NOT NULL,
  created_by  TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS investors (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  investor_type TEXT NOT NULL CHECK (investor_type IN ('Individual', 'Institution', 'Family Office')),
  email         TEXT NOT NULL,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

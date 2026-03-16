CREATE TABLE IF NOT EXISTS funds (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            TEXT NOT NULL UNIQUE,
  vintage_year    INTEGER NOT NULL,
  target_size_usd NUMERIC(15,2) NOT NULL CHECK (target_size_usd > 0),
  status          TEXT NOT NULL CHECK (status IN ('Fundraising', 'Investing', 'Closed')),
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS investments (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  investor_id     UUID NOT NULL REFERENCES investors(id) ON DELETE RESTRICT,
  fund_id         UUID NOT NULL REFERENCES funds(id) ON DELETE RESTRICT,
  amount_usd      NUMERIC(15,2) NOT NULL CHECK (amount_usd > 0),
  investment_date DATE NOT NULL,
  UNIQUE (investor_id, fund_id, investment_date)
);

CREATE INDEX fund_investment ON investments (fund_id);
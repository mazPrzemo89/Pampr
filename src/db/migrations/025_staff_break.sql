CREATE TABLE staff_break (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  staff_id UUID NOT NULL REFERENCES staff(id) ON DELETE CASCADE,
  duration TSTZRANGE NOT NULL
);

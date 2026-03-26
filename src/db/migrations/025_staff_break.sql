ALTER TABLE booking
  ALTER COLUMN user_id DROP NOT NULL,
  ALTER COLUMN treatment_id DROP NOT NULL,
  ADD COLUMN is_break BOOLEAN NOT NULL DEFAULT FALSE,
  ADD CONSTRAINT booking_integrity CHECK (
    (is_break = false AND user_id IS NOT NULL AND treatment_id IS NOT NULL) OR
    (is_break = true AND user_id IS NULL AND treatment_id IS NULL)
  );

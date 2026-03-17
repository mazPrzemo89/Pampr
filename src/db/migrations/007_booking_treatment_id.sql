-- Replace the treatment_type text column with a proper FK to treatment.

ALTER TABLE booking
  ADD COLUMN treatment_id UUID NOT NULL REFERENCES treatment(id) ON DELETE RESTRICT;

ALTER TABLE booking
  DROP COLUMN treatment_type;

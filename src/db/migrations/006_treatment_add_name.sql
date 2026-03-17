-- Replace the dropped type column with a name column on treatment.

ALTER TABLE treatment
  ADD COLUMN name TEXT NOT NULL;

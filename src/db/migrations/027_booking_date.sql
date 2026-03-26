ALTER TABLE booking ADD COLUMN date DATE;
UPDATE booking SET date = lower(duration)::date;
ALTER TABLE booking ALTER COLUMN date SET NOT NULL;

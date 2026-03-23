ALTER TABLE booking ADD COLUMN "duration" TSTZRANGE NOT NULL;

-- ALTER TABLE bookings
-- ADD CONSTRAINT no_overlap EXCLUDE USING gist (
--   staff_id WITH =,
--   duration WITH &&
-- ) WHERE (cancelled = false);
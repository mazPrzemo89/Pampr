ALTER TABLE booking
    ADD CONSTRAINT no_overlap EXCLUDE USING gist (
    staff_id WITH =,
    duration WITH &&
) WHERE (cancelled = false);
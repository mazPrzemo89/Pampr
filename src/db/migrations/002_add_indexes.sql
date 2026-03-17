-- Add indexes on business_id for booking and staff tables

CREATE INDEX IF NOT EXISTS idx_booking_business_id ON booking(business_id);

CREATE INDEX IF NOT EXISTS idx_staff_business_id ON staff(business_id);
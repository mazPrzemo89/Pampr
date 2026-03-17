-- Create a join table between admins and businesses and migrate existing links.
-- This allows admins to be associated with multiple businesses in the future.

CREATE TABLE IF NOT EXISTS business_admin (
  admin_id UUID NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
  business_id UUID NOT NULL REFERENCES business(id) ON DELETE CASCADE,
  PRIMARY KEY (admin_id, business_id)
);

-- Migrate existing admin -> business links into the join table.
INSERT INTO business_admin (admin_id, business_id)
SELECT id, business_id FROM admins
WHERE business_id IS NOT NULL
ON CONFLICT DO NOTHING;

-- Remove the old business_id column from admins now that we have the join table.
ALTER TABLE admins
  DROP COLUMN IF EXISTS business_id;
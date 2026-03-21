-- Step 1: add as nullable so existing rows are not rejected
ALTER TABLE admins
  ADD COLUMN business_limit INT;

-- Step 2: back-fill all existing admins with the default of 1
UPDATE admins SET business_limit = 1;

-- Step 3: enforce NOT NULL with a default going forward
ALTER TABLE admins
  ALTER COLUMN business_limit SET NOT NULL,
  ALTER COLUMN business_limit SET DEFAULT 1;

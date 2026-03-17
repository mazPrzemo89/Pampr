-- New schema

CREATE TABLE IF NOT EXISTS business (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  address TEXT
);

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT
);

CREATE TABLE IF NOT EXISTS admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  business_id UUID NOT NULL REFERENCES business(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS staff (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  business_id UUID NOT NULL REFERENCES business(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS treatment_category (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  business_id UUID NOT NULL REFERENCES business(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS treatment (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL,
  business_id UUID NOT NULL REFERENCES business(id) ON DELETE CASCADE,
  price NUMERIC(15,2) NOT NULL CHECK (price >= 0),
  duration INTEGER NOT NULL CHECK (duration > 0),
  category_id UUID NOT NULL REFERENCES treatment_category(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS booking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  business_id UUID NOT NULL REFERENCES business(id) ON DELETE CASCADE,
  staff_id UUID NOT NULL REFERENCES staff(id) ON DELETE RESTRICT,
  treatment_type TEXT NOT NULL,
  date DATE NOT NULL,
  time TIME NOT NULL,
  cancelled BOOLEAN NOT NULL DEFAULT FALSE,
  cancellation_time TIMESTAMPTZ,
  cancellation_reason TEXT
);

CREATE TABLE IF NOT EXISTS migrations (
  name TEXT PRIMARY KEY,
  query TEXT NOT NULL
);
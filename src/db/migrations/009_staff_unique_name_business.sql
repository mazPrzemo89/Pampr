ALTER TABLE staff
  ADD CONSTRAINT staff_business_id_name_unique UNIQUE (business_id, name);

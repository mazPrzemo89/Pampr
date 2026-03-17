-- Ensure treatment category names are unique per business.

ALTER TABLE treatment_category
  ADD CONSTRAINT treatment_category_name_business_unique UNIQUE (name, business_id);

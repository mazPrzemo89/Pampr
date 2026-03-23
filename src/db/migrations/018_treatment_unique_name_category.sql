ALTER TABLE treatment
  ADD CONSTRAINT treatment_category_id_name_unique UNIQUE (category_id, name);

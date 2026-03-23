ALTER TABLE staff
ALTER COLUMN "days" TYPE JSON USING "days"::JSON,
ALTER COLUMN "times" TYPE JSON USING "times"::JSON,
ALTER COLUMN "breaks" TYPE JSON USING "breaks"::JSON,
ALTER COLUMN "extra_availability" TYPE JSON USING "extra_availability"::JSON;
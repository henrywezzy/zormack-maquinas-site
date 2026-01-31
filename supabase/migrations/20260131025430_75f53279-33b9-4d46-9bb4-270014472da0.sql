-- Add specification_models column to store model names (e.g., "FENIX", "FENIX PLUS")
ALTER TABLE products ADD COLUMN specification_models text[] DEFAULT '{}';

-- Add translations column for model names
ALTER TABLE products ADD COLUMN specification_models_translations jsonb;
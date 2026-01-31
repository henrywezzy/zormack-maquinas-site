-- Add specifications_translations column to products table
ALTER TABLE public.products 
ADD COLUMN IF NOT EXISTS specifications_translations JSONB DEFAULT NULL;
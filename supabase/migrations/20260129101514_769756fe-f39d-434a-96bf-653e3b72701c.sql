-- Add optionals column to products table
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS optionals TEXT[] DEFAULT '{}'::text[];
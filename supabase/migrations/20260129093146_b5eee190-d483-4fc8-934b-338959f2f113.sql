-- Add icon column to product_categories table
ALTER TABLE public.product_categories 
ADD COLUMN IF NOT EXISTS icon_name TEXT DEFAULT 'Package';
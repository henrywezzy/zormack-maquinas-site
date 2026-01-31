-- Add translation columns to products table
ALTER TABLE public.products
ADD COLUMN IF NOT EXISTS name_translations JSONB DEFAULT NULL,
ADD COLUMN IF NOT EXISTS short_description_translations JSONB DEFAULT NULL,
ADD COLUMN IF NOT EXISTS full_description_translations JSONB DEFAULT NULL,
ADD COLUMN IF NOT EXISTS features_translations JSONB DEFAULT NULL,
ADD COLUMN IF NOT EXISTS optionals_translations JSONB DEFAULT NULL;

-- Add translation columns to product_categories table
ALTER TABLE public.product_categories
ADD COLUMN IF NOT EXISTS name_translations JSONB DEFAULT NULL,
ADD COLUMN IF NOT EXISTS description_translations JSONB DEFAULT NULL;

-- Add translation columns to site_menus table
ALTER TABLE public.site_menus
ADD COLUMN IF NOT EXISTS label_translations JSONB DEFAULT NULL;

-- Add translation columns to site_content table
ALTER TABLE public.site_content
ADD COLUMN IF NOT EXISTS value_translations JSONB DEFAULT NULL;

-- Add translation columns to portfolio table
ALTER TABLE public.portfolio
ADD COLUMN IF NOT EXISTS title_translations JSONB DEFAULT NULL,
ADD COLUMN IF NOT EXISTS description_translations JSONB DEFAULT NULL;

-- Add comments for documentation
COMMENT ON COLUMN public.products.name_translations IS 'Auto-generated translations: {"en": "...", "es": "...", "fr": "..."}';
COMMENT ON COLUMN public.product_categories.name_translations IS 'Auto-generated translations: {"en": "...", "es": "...", "fr": "..."}';
COMMENT ON COLUMN public.site_menus.label_translations IS 'Auto-generated translations: {"en": "...", "es": "...", "fr": "..."}';
COMMENT ON COLUMN public.site_content.value_translations IS 'Auto-generated translations: {"en": "...", "es": "...", "fr": "..."}';
COMMENT ON COLUMN public.portfolio.title_translations IS 'Auto-generated translations: {"en": "...", "es": "...", "fr": "..."}';
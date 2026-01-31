-- Add icon_name column to site_menus for social media icons
ALTER TABLE public.site_menus 
ADD COLUMN IF NOT EXISTS icon_name TEXT DEFAULT NULL;
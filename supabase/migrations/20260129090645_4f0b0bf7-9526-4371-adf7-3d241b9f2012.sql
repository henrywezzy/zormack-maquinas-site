-- Add menu_type column to site_menus to support multiple menus (navbar, footer, etc.)
ALTER TABLE public.site_menus 
ADD COLUMN menu_type TEXT NOT NULL DEFAULT 'navbar';

-- Add parent_id for submenu support
ALTER TABLE public.site_menus 
ADD COLUMN parent_id UUID REFERENCES public.site_menus(id) ON DELETE CASCADE;

-- Create index for better performance
CREATE INDEX idx_site_menus_menu_type ON public.site_menus(menu_type);
CREATE INDEX idx_site_menus_parent_id ON public.site_menus(parent_id);
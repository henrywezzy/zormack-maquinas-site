-- Add video_urls column to products table for YouTube videos
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS video_urls TEXT[] DEFAULT '{}'::text[];
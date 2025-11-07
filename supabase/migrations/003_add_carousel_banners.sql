/*
  # Add Carousel Banner Support

  1. Changes
    - Modify homepage_banner table to support multiple active banners
    - Add sort_order for carousel sequence
    - Update RLS policies to allow multiple active banners

  2. Security
    - Maintain existing admin-only write access
    - Public read access for active banners
*/

-- Add sort_order column to homepage_banner if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'homepage_banner' AND column_name = 'sort_order'
  ) THEN
    ALTER TABLE homepage_banner ADD COLUMN sort_order integer DEFAULT 0;
  END IF;
END $$;

-- Drop existing policy that restricts to single active banner
DROP POLICY IF EXISTS "Anyone can view active banner" ON homepage_banner;

-- Create new policy that allows multiple active banners
CREATE POLICY "Anyone can view active banners"
  ON homepage_banner FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

-- Create index for efficient sorting
CREATE INDEX IF NOT EXISTS idx_homepage_banner_active_sort
  ON homepage_banner(is_active, sort_order);

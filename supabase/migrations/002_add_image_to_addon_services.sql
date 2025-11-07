/*
  # Add Image URL to Add-on Services

  This migration adds an image_url column to the addon_services table to support
  visual representation of add-on services in the UI.

  ## Changes

  1. **addon_services table modifications:**
     - Add `image_url` (text) column for storing add-on service images
     - Column is optional (nullable) to maintain backward compatibility
     - Existing add-on records will have NULL image_url initially

  ## Notes
  - No data loss - purely additive change
  - Existing RLS policies remain unchanged
  - Admin panel will need to be updated to support image uploads
  - Frontend UI will display images when available
*/

-- Add image_url column to addon_services table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'addon_services' AND column_name = 'image_url'
  ) THEN
    ALTER TABLE addon_services ADD COLUMN image_url text;
  END IF;
END $$;

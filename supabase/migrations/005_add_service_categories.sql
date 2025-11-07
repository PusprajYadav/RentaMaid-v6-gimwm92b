/*
  # Add Service Categories

  1. New Tables
    - `service_categories`
      - `id` (uuid, primary key)
      - `name` (text, unique) - Category name
      - `description` (text) - Category description
      - `image_url` (text) - Category image
      - `is_active` (boolean) - Active status
      - `sort_order` (integer) - Display order
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Schema Modifications
    - Add `category_id` column to `services` table
    - Create foreign key relationship from services to service_categories
    - Create index for faster category-based queries

  3. Data Migration
    - Create a default "General Services" category
    - Assign all existing services to the default category

  4. Security
    - Enable RLS on `service_categories` table
    - Public read access for active categories
    - Admin-only write access for all operations

  5. Important Notes
    - All existing services will be assigned to default category
    - RLS policies maintain backward compatibility
    - Indexes optimize category-based service queries
*/

-- Create service_categories table
CREATE TABLE IF NOT EXISTS service_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  description text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  is_active boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE service_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active categories"
  ON service_categories FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Admins can insert categories"
  ON service_categories FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can update categories"
  ON service_categories FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can delete categories"
  ON service_categories FOR DELETE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- Add category_id to services table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'services' AND column_name = 'category_id'
  ) THEN
    ALTER TABLE services ADD COLUMN category_id uuid REFERENCES service_categories(id) ON DELETE SET NULL;
  END IF;
END $$;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_service_categories_active_sort ON service_categories(is_active, sort_order);
CREATE INDEX IF NOT EXISTS idx_services_category_id ON services(category_id);
CREATE INDEX IF NOT EXISTS idx_services_category_active ON services(category_id, is_active);

-- Insert default category
INSERT INTO service_categories (name, description, image_url, is_active, sort_order)
VALUES (
  'General Services',
  'Our collection of professional cleaning services',
  'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=1920',
  true,
  0
)
ON CONFLICT (name) DO NOTHING;

-- Assign all existing services to the default category if they don't have one
DO $$
DECLARE
  default_category_id uuid;
BEGIN
  SELECT id INTO default_category_id FROM service_categories WHERE name = 'General Services' LIMIT 1;

  IF default_category_id IS NOT NULL THEN
    UPDATE services SET category_id = default_category_id WHERE category_id IS NULL;
  END IF;
END $$;

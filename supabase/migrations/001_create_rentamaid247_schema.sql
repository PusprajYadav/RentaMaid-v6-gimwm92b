/*
  # RentaMaid247 Database Schema

  1. New Tables
    - `admin_users`
      - `id` (uuid, primary key, references auth.users)
      - `email` (text, not null)
      - `full_name` (text)
      - `created_at` (timestamptz)

    - `homepage_banner`
      - `id` (uuid, primary key)
      - `image_url` (text) - Banner image URL
      - `title` (text) - Banner title
      - `description` (text) - Banner description
      - `is_active` (boolean) - Active status
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `services`
      - `id` (uuid, primary key)
      - `name` (text) - Service name
      - `short_description` (text) - Brief description for card
      - `full_description` (text) - Detailed description
      - `price` (decimal) - Base price
      - `monthly_fee` (decimal) - Monthly recurring fee
      - `setup_fee` (decimal) - One-time setup fee
      - `main_image` (text) - Primary service image
      - `features` (jsonb) - Array of feature strings
      - `benefits` (jsonb) - Array of benefit strings
      - `gallery_images` (jsonb) - Array of gallery image URLs
      - `is_active` (boolean)
      - `sort_order` (integer)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `addon_services`
      - `id` (uuid, primary key)
      - `name` (text)
      - `description` (text)
      - `price` (decimal)
      - `is_active` (boolean)
      - `sort_order` (integer)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `addon_settings`
      - `id` (uuid, primary key)
      - `free_addons_count` (integer) - Number of free add-ons per booking
      - `updated_at` (timestamptz)

    - `form_fields`
      - `id` (uuid, primary key)
      - `field_name` (text)
      - `field_label` (text)
      - `field_type` (text) - text, number, mobile, email, dropdown, multiselect, paragraph, address
      - `is_required` (boolean)
      - `options` (jsonb) - For dropdown/multiselect
      - `placeholder` (text)
      - `sort_order` (integer)
      - `is_active` (boolean)
      - `created_at` (timestamptz)

    - `bookings`
      - `id` (uuid, primary key)
      - `service_id` (uuid, foreign key)
      - `form_data` (jsonb) - All form field responses
      - `selected_addons` (jsonb) - Array of selected addon IDs
      - `total_amount` (decimal)
      - `status` (text) - pending, confirmed, completed, cancelled
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `contact_submissions`
      - `id` (uuid, primary key)
      - `name` (text)
      - `email` (text)
      - `phone` (text)
      - `message` (text)
      - `status` (text) - new, read, responded
      - `created_at` (timestamptz)

    - `static_pages`
      - `id` (uuid, primary key)
      - `page_key` (text, unique) - about, contact
      - `title` (text)
      - `content` (text)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Public read access for homepage_banner, services, addon_services, addon_settings, form_fields, static_pages
    - Public insert access for bookings and contact_submissions
    - Admin-only access for all management operations
    - Restrictive policies with proper authentication checks

  3. Important Notes
    - All tables have RLS enabled with restrictive defaults
    - Admin users table created first to avoid circular dependencies
    - Status fields have CHECK constraints for data integrity
    - Field type validation ensures only valid types are stored
    - Default values set for all appropriate fields
*/

-- Admin Users Table (MUST BE FIRST to avoid circular dependencies)
CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view own profile"
  ON admin_users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Homepage Banner Table
CREATE TABLE IF NOT EXISTS homepage_banner (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url text NOT NULL DEFAULT '',
  title text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE homepage_banner ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active banner"
  ON homepage_banner FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Admins can insert banner"
  ON homepage_banner FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can update banner"
  ON homepage_banner FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can delete banner"
  ON homepage_banner FOR DELETE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- Services Table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  short_description text NOT NULL DEFAULT '',
  full_description text NOT NULL DEFAULT '',
  price decimal(10,2) NOT NULL DEFAULT 0,
  monthly_fee decimal(10,2) DEFAULT 0,
  setup_fee decimal(10,2) DEFAULT 0,
  main_image text NOT NULL DEFAULT '',
  features jsonb DEFAULT '[]'::jsonb,
  benefits jsonb DEFAULT '[]'::jsonb,
  gallery_images jsonb DEFAULT '[]'::jsonb,
  is_active boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT positive_price CHECK (price >= 0),
  CONSTRAINT positive_monthly_fee CHECK (monthly_fee >= 0),
  CONSTRAINT positive_setup_fee CHECK (setup_fee >= 0)
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active services"
  ON services FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Admins can insert services"
  ON services FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can update services"
  ON services FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can delete services"
  ON services FOR DELETE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- Add-on Services Table
CREATE TABLE IF NOT EXISTS addon_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  price decimal(10,2) NOT NULL DEFAULT 0,
  is_active boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT positive_addon_price CHECK (price >= 0)
);

ALTER TABLE addon_services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active addons"
  ON addon_services FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Admins can insert addons"
  ON addon_services FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can update addons"
  ON addon_services FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can delete addons"
  ON addon_services FOR DELETE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- Add-on Settings Table
CREATE TABLE IF NOT EXISTS addon_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  free_addons_count integer NOT NULL DEFAULT 0,
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT non_negative_free_count CHECK (free_addons_count >= 0)
);

ALTER TABLE addon_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view addon settings"
  ON addon_settings FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can insert addon settings"
  ON addon_settings FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can update addon settings"
  ON addon_settings FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can delete addon settings"
  ON addon_settings FOR DELETE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- Form Fields Table
CREATE TABLE IF NOT EXISTS form_fields (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  field_name text NOT NULL,
  field_label text NOT NULL,
  field_type text NOT NULL,
  is_required boolean DEFAULT false,
  options jsonb DEFAULT '[]'::jsonb,
  placeholder text DEFAULT '',
  sort_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  CONSTRAINT valid_field_type CHECK (
    field_type IN ('text', 'number', 'mobile', 'email', 'dropdown', 'multiselect', 'paragraph', 'address')
  )
);

ALTER TABLE form_fields ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active form fields"
  ON form_fields FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Admins can insert form fields"
  ON form_fields FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can update form fields"
  ON form_fields FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can delete form fields"
  ON form_fields FOR DELETE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id uuid REFERENCES services(id) ON DELETE SET NULL,
  form_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  selected_addons jsonb DEFAULT '[]'::jsonb,
  total_amount decimal(10,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT valid_status CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  CONSTRAINT positive_total CHECK (total_amount >= 0)
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create bookings"
  ON bookings FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can view all bookings"
  ON bookings FOR SELECT
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can update bookings"
  ON bookings FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can delete bookings"
  ON bookings FOR DELETE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- Contact Submissions Table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text DEFAULT '',
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now(),
  CONSTRAINT valid_contact_status CHECK (status IN ('new', 'read', 'responded'))
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact form"
  ON contact_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can view contact submissions"
  ON contact_submissions FOR SELECT
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can update contact submissions"
  ON contact_submissions FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can delete contact submissions"
  ON contact_submissions FOR DELETE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- Static Pages Table
CREATE TABLE IF NOT EXISTS static_pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_key text UNIQUE NOT NULL,
  title text NOT NULL,
  content text NOT NULL DEFAULT '',
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE static_pages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view static pages"
  ON static_pages FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can insert static pages"
  ON static_pages FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can update static pages"
  ON static_pages FOR UPDATE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can delete static pages"
  ON static_pages FOR DELETE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_services_active_sort ON services(is_active, sort_order);
CREATE INDEX IF NOT EXISTS idx_addon_services_active_sort ON addon_services(is_active, sort_order);
CREATE INDEX IF NOT EXISTS idx_form_fields_active_sort ON form_fields(is_active, sort_order);
CREATE INDEX IF NOT EXISTS idx_bookings_service_id ON bookings(service_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON bookings(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_status ON contact_submissions(status);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at ON contact_submissions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_static_pages_page_key ON static_pages(page_key);

-- Insert default data
INSERT INTO addon_settings (free_addons_count)
VALUES (2)
ON CONFLICT DO NOTHING;

INSERT INTO static_pages (page_key, title, content)
VALUES
  ('about', 'About Us', 'Welcome to RentaMaid247, your trusted partner in professional home cleaning services. We provide top-quality cleaning services 24/7 to ensure your home is always spotless and comfortable.

Our team of experienced professionals is dedicated to delivering exceptional results with every visit. We use eco-friendly products and state-of-the-art equipment to provide the best cleaning experience for our customers.

With years of experience in the industry, we understand that every home is unique. That''s why we offer customizable cleaning packages to meet your specific needs and preferences.'),
  ('contact', 'Contact Us', 'Get in touch with us for any inquiries, questions, or to schedule a cleaning service. We are available 24/7 to assist you.

Phone: +1 (555) 123-4567
Email: info@rentamaid247.com
Address: 123 Cleaning Street, City, State 12345

Business Hours:
Monday - Friday: 8:00 AM - 8:00 PM
Saturday: 9:00 AM - 6:00 PM
Sunday: 10:00 AM - 4:00 PM

Feel free to fill out our contact form and we will get back to you within 24 hours.')
ON CONFLICT (page_key) DO NOTHING;

INSERT INTO homepage_banner (title, description, image_url, is_active)
VALUES
  ('Professional Cleaning Services', 'Experience the best cleaning services available 24/7. We bring cleanliness and comfort to your home with our expert team and eco-friendly products.', 'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=1920', true)
ON CONFLICT DO NOTHING;

-- Insert dummy services
INSERT INTO services (name, short_description, full_description, price, monthly_fee, setup_fee, main_image, features, benefits, gallery_images, is_active, sort_order)
VALUES
  (
    'Standard Cleaning',
    'Comprehensive home cleaning service',
    'Our Standard Cleaning package includes deep cleaning of all rooms, bathrooms, and kitchens. We use eco-friendly products and professional equipment to ensure your home is spotless. Service includes dusting, vacuuming, mopping, bathroom sanitization, and kitchen cleaning.',
    49.99,
    199.99,
    0,
    'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=1920',
    '["Deep cleaning of all rooms", "Bathroom sanitization", "Kitchen cleaning", "Dusting and vacuuming", "Eco-friendly products"]'::jsonb,
    '["Save time on household chores", "Professional quality results", "Eco-friendly and safe", "Flexible scheduling", "Trusted cleaning experts"]'::jsonb,
    '["https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=600", "https://images.pexels.com/photos/3735857/pexels-photo-3735857.jpeg?auto=compress&cs=tinysrgb&w=600"]'::jsonb,
    true,
    1
  ),
  (
    'Deep Cleaning',
    'Intensive cleaning service for stubborn dirt',
    'Our Deep Cleaning service goes beyond standard cleaning to tackle stubborn dirt, grime, and hard-to-reach areas. Includes carpet shampooing, window cleaning, baseboard scrubbing, and thorough sanitization. Perfect for quarterly or bi-annual cleaning needs.',
    89.99,
    349.99,
    50,
    'https://images.pexels.com/photos/3735857/pexels-photo-3735857.jpeg?auto=compress&cs=tinysrgb&w=1920',
    '["Carpet shampooing", "Window cleaning", "Baseboard scrubbing", "Deep sanitization", "Grout cleaning"]'::jsonb,
    '["Remove years of buildup", "Like-new appearance", "Improve air quality", "Extended carpet life", "Professional results"]'::jsonb,
    '["https://images.pexels.com/photos/3735857/pexels-photo-3735857.jpeg?auto=compress&cs=tinysrgb&w=600", "https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=600"]'::jsonb,
    true,
    2
  ),
  (
    'Move-In/Move-Out Cleaning',
    'Complete property cleaning for transitions',
    'Professional cleaning service for move-ins and move-outs. We clean every corner, inside cabinets, behind appliances, and all surfaces to ensure the property is ready for new occupants or lease compliance. This comprehensive service includes carpet cleaning and sanitization.',
    129.99,
    0,
    75,
    'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1920',
    '["Complete property cleaning", "Appliance interior cleaning", "Carpet and floor treatment", "Wall and ceiling cleaning", "Quality inspection"]'::jsonb,
    '["Meet lease requirements", "Deposit recovery", "Ready for new tenants", "Professional certification", "Guaranteed satisfaction"]'::jsonb,
    '["https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600"]'::jsonb,
    true,
    3
  ),
  (
    'Office Cleaning',
    'Professional cleaning for commercial spaces',
    'Keep your office fresh and productive with our professional office cleaning service. We work around your schedule with flexible timing to minimize disruption. Includes desk cleaning, break room sanitation, floor care, and waste management.',
    159.99,
    599.99,
    100,
    'https://images.pexels.com/photos/3862632/pexels-photo-3862632.jpeg?auto=compress&cs=tinysrgb&w=1920',
    '["Desk and workspace cleaning", "Break room sanitation", "Floor care and maintenance", "Waste removal", "Flexible scheduling"]'::jsonb,
    '["Boost employee morale", "Create healthy workspace", "Reduce sick days", "Professional appearance", "Flexible contract terms"]'::jsonb,
    '["https://images.pexels.com/photos/3862632/pexels-photo-3862632.jpeg?auto=compress&cs=tinysrgb&w=600"]'::jsonb,
    true,
    4
  )
ON CONFLICT DO NOTHING;

-- Insert dummy addon services
INSERT INTO addon_services (name, description, price, is_active, sort_order)
VALUES
  ('Carpet Shampooing', 'Professional carpet cleaning and stain removal', 29.99, true, 1),
  ('Window Cleaning', 'Interior and exterior window cleaning', 19.99, true, 2),
  ('Refrigerator Deep Clean', 'Complete refrigerator interior cleaning and organization', 39.99, true, 3),
  ('Oven Cleaning', 'Deep cleaning of oven interior and racks', 34.99, true, 4),
  ('Laundry Service', 'Wash, dry, and fold laundry', 24.99, true, 5),
  ('Pressure Washing', 'Exterior surface pressure washing', 49.99, true, 6)
ON CONFLICT DO NOTHING;

-- Insert dummy form fields for booking
INSERT INTO form_fields (field_name, field_label, field_type, is_required, options, placeholder, sort_order, is_active)
VALUES
  ('name', 'Full Name', 'text', true, '[]'::jsonb, 'Enter your full name', 1, true),
  ('email', 'Email Address', 'email', true, '[]'::jsonb, 'Enter your email', 2, true),
  ('phone', 'Phone Number', 'mobile', true, '[]'::jsonb, '(555) 000-0000', 3, true),
  ('address', 'Service Address', 'address', true, '[]'::jsonb, 'Enter your home address', 4, true),
  ('service_date', 'Preferred Service Date', 'text', true, '[]'::jsonb, 'Select a date', 5, true),
  ('service_time', 'Preferred Time', 'dropdown', true, '["Morning (8AM-12PM)", "Afternoon (12PM-5PM)", "Evening (5PM-8PM)"]'::jsonb, 'Select time slot', 6, true),
  ('special_instructions', 'Special Instructions', 'paragraph', false, '[]'::jsonb, 'Any special requests or instructions?', 7, true)
ON CONFLICT DO NOTHING;

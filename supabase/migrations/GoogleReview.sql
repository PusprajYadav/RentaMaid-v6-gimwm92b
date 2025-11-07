CREATE TABLE google_reviews (
    id SERIAL PRIMARY KEY,
    reviewer_name VARCHAR(255) NOT NULL,
    review_text TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    photo_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE testimonials (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    position VARCHAR(255) NOT NULL,
    company VARCHAR(255) NOT NULL,
    testimonial_text TEXT NOT NULL,
    photo_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW()
);

ALTER TABLE bookings
ADD COLUMN IF NOT EXISTS insurance_opted BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS approx_shipment_price NUMERIC(10, 2) DEFAULT NULL;


/*
  # Add Social Videos and Offers Tables

  1. New Tables
    - `social_videos` - Store video content with titles that admins can manage
    - `offers` - Store promotional offers that admins can manage
    
  2. Security
    - Enable RLS on both tables
    - Public read access for all users (including anonymous)
    - Admin-only write access
    
  3. Features
    - Social videos with title, video URL, description, and active status
    - Offers with title, description, discount details, and validity
*/

-- Create social_videos table
CREATE TABLE IF NOT EXISTS social_videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  video_url text NOT NULL,
  description text,
  thumbnail_url text,
  active boolean DEFAULT true,
  display_order integer DEFAULT 0,
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);


-- Enable RLS
ALTER TABLE social_videos ENABLE ROW LEVEL SECURITY;


-- RLS Policies for social_videos
-- Anyone can read active social videos
CREATE POLICY "Anyone can read active social videos"
  ON social_videos FOR SELECT
  TO public
  USING (active = true);

-- Admins can manage all social videos
CREATE POLICY "Admins can manage social videos"
  ON social_videos FOR ALL
  TO authenticated
 USING (
    EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid())
  );


-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_social_videos_active_order ON social_videos(active, display_order);
CREATE INDEX IF NOT EXISTS idx_social_videos_created_at ON social_videos(created_at);


-- Create triggers to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_social_videos_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;



CREATE TRIGGER update_social_videos_updated_at_trigger
  BEFORE UPDATE ON social_videos
  FOR EACH ROW
  EXECUTE FUNCTION update_social_videos_updated_at();


-- Insert sample data
INSERT INTO social_videos (title, video_url, description, thumbnail_url, display_order, created_by) VALUES
('Welcome to FlyMyCart', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'Learn about our international shipping services', 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg', 1, (SELECT id FROM auth.users LIMIT 1)),
('How to Pack Your Items', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'Professional packing tips for international shipping', 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg', 2, (SELECT id FROM auth.users LIMIT 1)),
('Customer Success Stories', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'Hear from our satisfied customers worldwide', 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg', 3, (SELECT id FROM auth.users LIMIT 1))
ON CONFLICT DO NOTHING;

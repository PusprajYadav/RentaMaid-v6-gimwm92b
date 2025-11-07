/*
  # Add Date Field Type Support

  1. Changes
    - Update form_fields table to accept 'date' as a valid field_type
    - Drop and recreate the CHECK constraint with updated values

  2. Security
    - No changes to RLS policies
*/

-- Drop existing constraint
ALTER TABLE form_fields DROP CONSTRAINT IF EXISTS valid_field_type;

-- Add new constraint with 'date' included
ALTER TABLE form_fields ADD CONSTRAINT valid_field_type CHECK (
  field_type IN ('text', 'number', 'mobile', 'email', 'dropdown', 'multiselect', 'paragraph', 'address', 'date')
);

-- Migration: Add gender field to children table
-- Run this in Supabase SQL Editor

-- Add gender column to children table
ALTER TABLE children 
ADD COLUMN gender TEXT CHECK (gender IN ('laki-laki', 'perempuan'));

-- Add comment to explain the column
COMMENT ON COLUMN children.gender IS 'Gender anak: laki-laki atau perempuan';

-- Update existing records with default value (optional - you may want to set this manually)
-- UPDATE children SET gender = 'laki-laki' WHERE gender IS NULL;

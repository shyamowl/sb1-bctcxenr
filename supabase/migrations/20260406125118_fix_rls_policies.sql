/*
  # Fix RLS Policy Security Issues

  1. Security Changes
    - Replace overly permissive "Anyone can register for the event" policy with proper validation
    - Add constraint to ensure email format is valid before insertion
    - Add constraint to ensure required fields are not empty
    - Keep SELECT policy public for admin dashboard access

  2. Rationale
    - WITH CHECK clause that is always true bypasses RLS entirely
    - New policy validates that all required fields are provided and properly formatted
    - This prevents malformed or empty data from being inserted while still allowing public registration
    - Email and mobile number validation ensures data quality
*/

DROP POLICY IF EXISTS "Anyone can register for the event" ON student_registrations;

CREATE POLICY "Validate and allow student registration"
  ON student_registrations
  FOR INSERT
  TO anon
  WITH CHECK (
    branch IS NOT NULL
    AND branch != ''
    AND division IS NOT NULL
    AND division != ''
    AND prn_number IS NOT NULL
    AND prn_number != ''
    AND email IS NOT NULL
    AND email ~ '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    AND mobile_number IS NOT NULL
    AND mobile_number ~ '^\d{10}$'
    AND interests IS NOT NULL
    AND array_length(interests, 1) > 0
  );
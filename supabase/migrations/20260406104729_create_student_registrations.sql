/*
  # Create Student Registrations Table

  1. New Tables
    - `student_registrations`
      - `id` (uuid, primary key) - Unique identifier for each registration
      - `branch` (text) - Student's branch (Computer Engg, Computer Science, etc.)
      - `division` (text) - Division (A-Q for First Year, A-B for others)
      - `prn_number` (text) - PRN in format: letter-digit-digit-digit-letter-digit-digit-digit
      - `interests` (text array) - Student's tech interests (design, front-end, app dev, etc.)
      - `mobile_number` (text) - Student's mobile number
      - `email` (text) - Student's email address
      - `created_at` (timestamptz) - Registration timestamp

  2. Security
    - Enable RLS on `student_registrations` table
    - Add policy to allow anyone to insert registrations (public form)
    - Add policy to allow reading all registrations (for admin view)

  3. Notes
    - Public insert policy allows students to register
    - Public select policy allows admin dashboard to view registrations
    - Email field is not unique to allow multiple registrations per email if needed
*/

CREATE TABLE IF NOT EXISTS student_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  branch text NOT NULL,
  division text NOT NULL,
  prn_number text NOT NULL,
  interests text[] NOT NULL DEFAULT '{}',
  mobile_number text NOT NULL,
  email text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE student_registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can register for the event"
  ON student_registrations
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can view registrations"
  ON student_registrations
  FOR SELECT
  TO anon
  USING (true);
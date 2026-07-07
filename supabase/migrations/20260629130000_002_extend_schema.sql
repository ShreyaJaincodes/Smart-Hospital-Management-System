/*
# Extend Patients Schema & Add Doctors Table

Adds extended patient fields and doctors table for the hospital management system.
*/

ALTER TABLE patients ADD COLUMN IF NOT EXISTS email text;
ALTER TABLE patients ADD COLUMN IF NOT EXISTS blood_group text;
ALTER TABLE patients ADD COLUMN IF NOT EXISTS address text;
ALTER TABLE patients ADD COLUMN IF NOT EXISTS department text;
ALTER TABLE patients ADD COLUMN IF NOT EXISTS assigned_doctor text;
ALTER TABLE patients ADD COLUMN IF NOT EXISTS appointment_date date;
ALTER TABLE patients ADD COLUMN IF NOT EXISTS priority text DEFAULT 'medium';
ALTER TABLE patients ADD COLUMN IF NOT EXISTS medical_history text;
ALTER TABLE patients ADD COLUMN IF NOT EXISTS notes text;

CREATE TABLE IF NOT EXISTS doctors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  department text NOT NULL,
  specialization text,
  email text,
  phone text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_doctors_select" ON doctors;
CREATE POLICY "anon_doctors_select" ON doctors FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_doctors_insert" ON doctors;
CREATE POLICY "anon_doctors_insert" ON doctors FOR INSERT
  TO anon, authenticated WITH CHECK (true);

INSERT INTO doctors (name, department, specialization, email, phone) VALUES
  ('Dr. Sarah Mitchell', 'Cardiology', 'Interventional Cardiology', 's.mitchell@hospital.com', '+1 555-0101'),
  ('Dr. James Chen', 'Neurology', 'Neurosurgeon', 'j.chen@hospital.com', '+1 555-0102'),
  ('Dr. Emily Rodriguez', 'Pediatrics', 'Pediatrician', 'e.rodriguez@hospital.com', '+1 555-0103'),
  ('Dr. Michael Park', 'Orthopedics', 'Orthopedic Surgeon', 'm.park@hospital.com', '+1 555-0104'),
  ('Dr. Lisa Thompson', 'Emergency', 'Emergency Medicine', 'l.thompson@hospital.com', '+1 555-0105'),
  ('Dr. David Kumar', 'General Medicine', 'Internal Medicine', 'd.kumar@hospital.com', '+1 555-0106'),
  ('Dr. Anna Williams', 'Oncology', 'Medical Oncologist', 'a.williams@hospital.com', '+1 555-0107'),
  ('Dr. Robert Singh', 'Radiology', 'Radiologist', 'r.singh@hospital.com', '+1 555-0108')
ON CONFLICT DO NOTHING;

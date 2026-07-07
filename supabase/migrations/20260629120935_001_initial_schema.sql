/*
# Create Patients and Related Tables

1. New Tables
- `patients` - stores patient information
  - id (uuid, primary key)
  - name (text) - patient name
  - age (integer) - patient age
  - gender (text) - male/female/other
  - phone (text) - contact number
  - problem (text) - chief complaint
  - urgency (text) - urgent/moderate/normal
  - status (text) - waiting/in-progress/completed
  - created_at (timestamp)
  
- `beds` - tracks bed occupancy
  - id (uuid, primary key)
  - ward_name (text) - ICU/Emergency/General/Kids
  - total_beds (integer)
  - occupied_beds (integer)
  - updated_at (timestamp)

2. Security
- Enable RLS on all tables
- Allow anon + authenticated full access (single-tenant app, no login required)
*/

CREATE TABLE IF NOT EXISTS patients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  age integer,
  gender text,
  phone text,
  problem text,
  urgency text DEFAULT 'normal',
  status text DEFAULT 'waiting',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS beds (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ward_name text UNIQUE NOT NULL,
  total_beds integer NOT NULL,
  occupied_beds integer NOT NULL DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE beds ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_patients_select" ON patients;
CREATE POLICY "anon_patients_select" ON patients FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_patients_insert" ON patients;
CREATE POLICY "anon_patients_insert" ON patients FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_patients_update" ON patients;
CREATE POLICY "anon_patients_update" ON patients FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_patients_delete" ON patients;
CREATE POLICY "anon_patients_delete" ON patients FOR DELETE
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_beds_select" ON beds;
CREATE POLICY "anon_beds_select" ON beds FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_beds_insert" ON beds;
CREATE POLICY "anon_beds_insert" ON beds FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_beds_update" ON beds;
CREATE POLICY "anon_beds_update" ON beds FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

INSERT INTO beds (ward_name, total_beds, occupied_beds) VALUES
  ('ICU', 12, 11),
  ('Emergency', 20, 16),
  ('General', 50, 38),
  ('Kids', 15, 9)
ON CONFLICT (ward_name) DO NOTHING;
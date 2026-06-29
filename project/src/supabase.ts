import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Patient = {
  id: string;
  name: string;
  age: number | null;
  gender: string | null;
  phone: string | null;
  problem: string | null;
  urgency: 'urgent' | 'moderate' | 'normal';
  status: 'waiting' | 'in-progress' | 'completed';
  created_at: string;
};

export type Bed = {
  id: string;
  ward_name: string;
  total_beds: number;
  occupied_beds: number;
  updated_at: string;
};

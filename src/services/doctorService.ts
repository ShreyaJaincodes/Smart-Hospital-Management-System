import type { Doctor } from '../types';
import { supabase } from './supabase';
import { DEPARTMENTS } from '../utils/constants';

const FALLBACK_DOCTORS: Doctor[] = [
  { id: '1', name: 'Dr. Sarah Mitchell', department: 'Cardiology', specialization: 'Interventional Cardiology', email: 's.mitchell@hospital.com', phone: '+1 555-0101' },
  { id: '2', name: 'Dr. James Chen', department: 'Neurology', specialization: 'Neurosurgeon', email: 'j.chen@hospital.com', phone: '+1 555-0102' },
  { id: '3', name: 'Dr. Emily Rodriguez', department: 'Pediatrics', specialization: 'Pediatrician', email: 'e.rodriguez@hospital.com', phone: '+1 555-0103' },
  { id: '4', name: 'Dr. Michael Park', department: 'Orthopedics', specialization: 'Orthopedic Surgeon', email: 'm.park@hospital.com', phone: '+1 555-0104' },
  { id: '5', name: 'Dr. Lisa Thompson', department: 'Emergency', specialization: 'Emergency Medicine', email: 'l.thompson@hospital.com', phone: '+1 555-0105' },
  { id: '6', name: 'Dr. David Kumar', department: 'General Medicine', specialization: 'Internal Medicine', email: 'd.kumar@hospital.com', phone: '+1 555-0106' },
  { id: '7', name: 'Dr. Anna Williams', department: 'Oncology', specialization: 'Medical Oncologist', email: 'a.williams@hospital.com', phone: '+1 555-0107' },
  { id: '8', name: 'Dr. Robert Singh', department: 'Radiology', specialization: 'Radiologist', email: 'r.singh@hospital.com', phone: '+1 555-0108' },
];

export async function fetchDoctors(): Promise<Doctor[]> {
  const { data, error } = await supabase.from('doctors').select('*').order('name');
  if (error || !data?.length) return FALLBACK_DOCTORS;
  return data as Doctor[];
}

export { DEPARTMENTS };

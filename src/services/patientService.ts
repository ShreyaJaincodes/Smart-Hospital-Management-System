import type { Patient, PatientFormData } from '../types';
import { supabase } from './supabase';
import { normalizePatient } from '../utils/formatters';

function formToPayload(data: PatientFormData) {
  return {
    name: data.name.trim(),
    age: parseInt(data.age, 10),
    gender: data.gender,
    phone: data.phone.trim(),
    email: data.email.trim() || null,
    blood_group: data.blood_group,
    address: data.address.trim(),
    department: data.department,
    assigned_doctor: data.assigned_doctor,
    appointment_date: data.appointment_date,
    priority: data.priority,
    status: data.status,
    problem: data.problem.trim() || null,
    medical_history: data.medical_history.trim() || null,
    notes: data.notes.trim() || null,
    urgency: data.priority === 'high' ? 'urgent' : data.priority === 'medium' ? 'moderate' : 'normal',
  };
}

export async function fetchPatients(): Promise<Patient[]> {
  const { data, error } = await supabase
    .from('patients')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data || []).map(normalizePatient);
}

export async function fetchPatientById(id: string): Promise<Patient | null> {
  const { data, error } = await supabase.from('patients').select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data ? normalizePatient(data) : null;
}

export async function createPatient(form: PatientFormData): Promise<void> {
  const { error } = await supabase.from('patients').insert(formToPayload(form));
  if (error) throw error;
}

export async function updatePatient(id: string, form: PatientFormData): Promise<void> {
  const { error } = await supabase.from('patients').update(formToPayload(form)).eq('id', id);
  if (error) throw error;
}

export async function deletePatient(id: string): Promise<void> {
  const { error } = await supabase.from('patients').delete().eq('id', id);
  if (error) throw error;
}

export async function updatePatientStatus(id: string, status: string): Promise<void> {
  const { error } = await supabase.from('patients').update({ status }).eq('id', id);
  if (error) throw error;
}

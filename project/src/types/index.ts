export type Priority = 'high' | 'medium' | 'low';
export type PatientStatus =
  | 'waiting'
  | 'active'
  | 'in-progress'
  | 'discharged'
  | 'critical'
  | 'completed';

export type Patient = {
  id: string;
  name: string;
  age: number | null;
  gender: string | null;
  phone: string | null;
  email: string | null;
  blood_group: string | null;
  address: string | null;
  department: string | null;
  assigned_doctor: string | null;
  appointment_date: string | null;
  priority: Priority;
  status: PatientStatus;
  problem: string | null;
  medical_history: string | null;
  notes: string | null;
  created_at: string;
};

export type PatientFormData = {
  name: string;
  age: string;
  gender: string;
  phone: string;
  email: string;
  blood_group: string;
  address: string;
  department: string;
  assigned_doctor: string;
  appointment_date: string;
  priority: Priority;
  status: PatientStatus;
  problem: string;
  medical_history: string;
  notes: string;
};

export type Bed = {
  id: string;
  ward_name: string;
  total_beds: number;
  occupied_beds: number;
  updated_at: string;
};

export type Doctor = {
  id: string;
  name: string;
  department: string;
  specialization: string | null;
  email: string | null;
  phone: string | null;
};

export type SortField = 'name' | 'age' | 'created_at' | 'priority';
export type SortOrder = 'asc' | 'desc';

export type PatientFilters = {
  department: string;
  priority: string;
  status: string;
  gender: string;
};

export type UserProfile = {
  id: string;
  email: string;
  full_name: string;
};

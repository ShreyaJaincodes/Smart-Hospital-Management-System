import type { PatientFormData, Priority, PatientStatus } from '../types';

export const DEPARTMENTS = [
  'Cardiology',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'Emergency',
  'General Medicine',
  'Oncology',
  'Radiology',
] as const;

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;

export const PRIORITIES: Priority[] = ['high', 'medium', 'low'];

export const STATUSES: PatientStatus[] = [
  'waiting',
  'active',
  'in-progress',
  'discharged',
  'critical',
  'completed',
];

export const DEFAULT_PATIENT_FORM: PatientFormData = {
  name: '',
  age: '',
  gender: 'male',
  phone: '',
  email: '',
  blood_group: '',
  address: '',
  department: '',
  assigned_doctor: '',
  appointment_date: '',
  priority: 'medium',
  status: 'waiting',
  problem: '',
  medical_history: '',
  notes: '',
};

export const PRIORITY_WEIGHT: Record<Priority, number> = {
  high: 3,
  medium: 2,
  low: 1,
};

export const STATUS_COLORS: Record<string, string> = {
  waiting: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  'in-progress': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  discharged: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
  critical: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  completed: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
};

export const PRIORITY_COLORS: Record<Priority, string> = {
  high: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  medium: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  low: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
};

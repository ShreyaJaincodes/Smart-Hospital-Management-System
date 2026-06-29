import type { Patient, Priority } from '../types';
import { PRIORITY_WEIGHT } from './constants';

export function formatDate(date: string | null): string {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDateTime(date: string | null): string {
  if (!date) return '—';
  return new Date(date).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function getPatientId(id: string): string {
  return `PAT-${id.slice(0, 8).toUpperCase()}`;
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).replace('-', ' ');
}

export function mapLegacyUrgency(urgency?: string): Priority {
  if (urgency === 'urgent') return 'high';
  if (urgency === 'moderate') return 'medium';
  return 'low';
}

export function normalizePatient(raw: Record<string, unknown>): Patient {
  const priority =
    (raw.priority as Priority) ||
    mapLegacyUrgency(raw.urgency as string | undefined);

  return {
    id: raw.id as string,
    name: raw.name as string,
    age: raw.age as number | null,
    gender: (raw.gender as string) || null,
    phone: (raw.phone as string) || null,
    email: (raw.email as string) || null,
    blood_group: (raw.blood_group as string) || null,
    address: (raw.address as string) || null,
    department: (raw.department as string) || null,
    assigned_doctor: (raw.assigned_doctor as string) || null,
    appointment_date: (raw.appointment_date as string) || null,
    priority,
    status: (raw.status as Patient['status']) || 'waiting',
    problem: (raw.problem as string) || null,
    medical_history: (raw.medical_history as string) || null,
    notes: (raw.notes as string) || null,
    created_at: raw.created_at as string,
  };
}

export function comparePriority(a: Priority, b: Priority): number {
  return PRIORITY_WEIGHT[b] - PRIORITY_WEIGHT[a];
}

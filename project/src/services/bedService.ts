import type { Bed } from '../types';
import { supabase } from './supabase';

export async function fetchBeds(): Promise<Bed[]> {
  const { data, error } = await supabase.from('beds').select('*').order('ward_name');
  if (error) throw error;
  return data || [];
}

export async function updateBedOccupancy(id: string, change: number, beds: Bed[]): Promise<void> {
  const bed = beds.find((b) => b.id === id);
  if (!bed) return;

  const newVal = Math.max(0, Math.min(bed.total_beds, bed.occupied_beds + change));
  const { error } = await supabase.from('beds').update({ occupied_beds: newVal }).eq('id', id);
  if (error) throw error;
}

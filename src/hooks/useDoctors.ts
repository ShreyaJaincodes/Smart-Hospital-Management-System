import { useState, useEffect, useCallback } from 'react';
import type { Doctor } from '../types';
import { fetchDoctors } from '../services/doctorService';

export function useDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchDoctors();
      setDoctors(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { doctors, loading };
}

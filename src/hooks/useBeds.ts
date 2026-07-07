import { useState, useEffect, useCallback } from 'react';
import type { Bed } from '../types';
import { fetchBeds, updateBedOccupancy } from '../services/bedService';

export function useBeds() {
  const [beds, setBeds] = useState<Bed[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchBeds();
      setBeds(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const updateBed = async (id: string, change: number) => {
    await updateBedOccupancy(id, change, beds);
    await load();
  };

  return { beds, loading, refetch: load, updateBed };
}

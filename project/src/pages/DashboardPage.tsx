import { HiOutlineRefresh } from 'react-icons/hi';
import { usePatients } from '../hooks/usePatients';
import { useDoctors } from '../hooks/useDoctors';
import { useBeds } from '../hooks/useBeds';
import { DashboardStats } from '../components/dashboard/DashboardStats';
import { DashboardCharts } from '../components/dashboard/DashboardCharts';
import { DashboardSkeleton } from '../components/ui/Skeleton';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const { patients, loading, refetch } = usePatients();
  const { doctors } = useDoctors();
  const { beds, loading: bedsLoading, updateBed, refetch: refetchBeds } = useBeds();

  const today = new Date().toISOString().split('T')[0];
  const todayAppointments = patients.filter((p) => p.appointment_date?.startsWith(today)).length;

  const handleRefresh = async () => {
    await Promise.all([refetch(), refetchBeds()]);
    toast.success('Dashboard refreshed');
  };

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-slate-500">Overview of hospital operations and patient metrics</p>
        </div>
        <Button variant="outline" onClick={handleRefresh}>
          <HiOutlineRefresh className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      <DashboardStats
        totalPatients={patients.length}
        activePatients={patients.filter((p) => p.status === 'active' || p.status === 'in-progress').length}
        dischargedPatients={patients.filter((p) => p.status === 'discharged' || p.status === 'completed').length}
        criticalPatients={patients.filter((p) => p.status === 'critical').length}
        totalDoctors={doctors.length}
        todayAppointments={todayAppointments}
      />

      <DashboardCharts patients={patients} />

      <Card>
        <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">Bed Occupancy</h3>
        {bedsLoading ? (
          <p className="text-sm text-slate-500">Loading beds...</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {beds.map((bed) => {
              const pct = Math.round((bed.occupied_beds / bed.total_beds) * 100);
              return (
                <div
                  key={bed.id}
                  className="rounded-xl border border-slate-100 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{bed.ward_name}</p>
                  <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                    {bed.occupied_beds}/{bed.total_beds}
                  </p>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        pct >= 90 ? 'bg-red-500' : pct >= 70 ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => updateBed(bed.id, 1)}
                      className="rounded-lg bg-red-100 px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-300"
                    >
                      + Occupy
                    </button>
                    <button
                      onClick={() => updateBed(bed.id, -1)}
                      className="rounded-lg bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300"
                    >
                      − Release
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}

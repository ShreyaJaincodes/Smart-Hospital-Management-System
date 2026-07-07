import { useState } from 'react';
import { HiOutlineDownload, HiOutlineDocumentReport } from 'react-icons/hi';
import toast from 'react-hot-toast';
import { usePatients } from '../hooks/usePatients';
import { exportPatientsPDF } from '../services/reportService';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Select';
import { TableSkeleton } from '../components/ui/Skeleton';
import { DEPARTMENTS, STATUSES } from '../utils/constants';

export default function ReportsPage() {
  const { patients, loading } = usePatients();
  const [filterDept, setFilterDept] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const filtered = patients.filter((p) => {
    if (filterDept && p.department !== filterDept) return false;
    if (filterStatus && p.status !== filterStatus) return false;
    return true;
  });

  const handleExport = () => {
    if (filtered.length === 0) {
      toast.error('No patients to export');
      return;
    }
    exportPatientsPDF(filtered, 'Hospital Patient Report');
    toast.success(`Exported ${filtered.length} patient records`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Reports</h1>
        <p className="text-sm text-slate-500">Generate and export patient reports as PDF</p>
      </div>

      <Card>
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600">
            <HiOutlineDocumentReport className="h-7 w-7 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Patient Report Export</h3>
            <p className="mt-1 text-sm text-slate-500">
              Export filtered patient data as a professional PDF document
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Select
            label="Filter by Department"
            value={filterDept}
            onChange={(e) => setFilterDept(e.target.value)}
            placeholder="All Departments"
            options={DEPARTMENTS.map((d) => ({ value: d, label: d }))}
          />
          <Select
            label="Filter by Status"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            placeholder="All Statuses"
            options={STATUSES.map((s) => ({
              value: s,
              label: s.charAt(0).toUpperCase() + s.slice(1).replace('-', ' '),
            }))}
          />
        </div>

        <div className="mt-6 flex items-center justify-between rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              {loading ? 'Loading...' : `${filtered.length} patients selected`}
            </p>
            <p className="text-xs text-slate-500">PDF includes ID, name, department, doctor, status, and priority</p>
          </div>
          <Button onClick={handleExport} disabled={loading || filtered.length === 0}>
            <HiOutlineDownload className="h-4 w-4" />
            Export PDF
          </Button>
        </div>
      </Card>

      {loading ? (
        <TableSkeleton rows={5} />
      ) : (
        <Card>
          <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">Preview</h3>
          <div className="max-h-64 overflow-y-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-left text-xs uppercase text-slate-500 dark:border-slate-800">
                  <th className="pb-2">Name</th>
                  <th className="pb-2">Department</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                {filtered.slice(0, 10).map((p) => (
                  <tr key={p.id}>
                    <td className="py-2 text-slate-900 dark:text-white">{p.name}</td>
                    <td className="py-2 text-slate-500">{p.department || '—'}</td>
                    <td className="py-2 text-slate-500">{p.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length > 10 && (
              <p className="mt-2 text-xs text-slate-400">+ {filtered.length - 10} more records</p>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}

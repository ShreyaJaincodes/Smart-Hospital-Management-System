import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { HiOutlineArrowLeft, HiOutlinePencil, HiOutlineDownload } from 'react-icons/hi';
import toast from 'react-hot-toast';
import { fetchPatientById } from '../services/patientService';
import { exportSinglePatientPDF } from '../services/reportService';
import type { Patient } from '../types';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { DashboardSkeleton } from '../components/ui/Skeleton';
import { STATUS_COLORS, PRIORITY_COLORS } from '../utils/constants';
import { formatDate, formatDateTime, getPatientId, capitalize } from '../utils/formatters';

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="text-sm font-medium text-slate-900 dark:text-white">{value || '—'}</span>
    </div>
  );
}

export default function PatientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetchPatientById(id)
      .then(setPatient)
      .catch(() => toast.error('Failed to load patient'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <DashboardSkeleton />;

  if (!patient) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-500">Patient not found</p>
        <Button variant="outline" className="mt-4" onClick={() => navigate('/patients')}>
          Back to Patients
        </Button>
      </div>
    );
  }

  const handleExport = () => {
    exportSinglePatientPDF(patient);
    toast.success('PDF exported successfully');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Link
            to="/patients"
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          >
            <HiOutlineArrowLeft className="h-5 w-5" />
          </Link>
          <Avatar name={patient.name} size="lg" />
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{patient.name}</h1>
            <p className="font-mono text-sm text-slate-500">{getPatientId(patient.id)}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport}>
            <HiOutlineDownload className="h-4 w-4" />
            Export PDF
          </Button>
          <Button variant="secondary" onClick={() => navigate('/patients')}>
            <HiOutlinePencil className="h-4 w-4" />
            Edit
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Badge className={STATUS_COLORS[patient.status]}>{capitalize(patient.status)}</Badge>
        <Badge className={PRIORITY_COLORS[patient.priority]}>{capitalize(patient.priority)} Priority</Badge>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">Personal Information</h3>
          <div className="space-y-3">
            <InfoRow label="Age" value={patient.age?.toString() || '—'} />
            <InfoRow label="Gender" value={capitalize(patient.gender || '—')} />
            <InfoRow label="Phone" value={patient.phone || '—'} />
            <InfoRow label="Email" value={patient.email || '—'} />
            <InfoRow label="Blood Group" value={patient.blood_group || '—'} />
            <InfoRow label="Address" value={patient.address || '—'} />
          </div>
        </Card>

        <Card>
          <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">Current Status</h3>
          <div className="space-y-3">
            <InfoRow label="Department" value={patient.department || '—'} />
            <InfoRow label="Assigned Doctor" value={patient.assigned_doctor || '—'} />
            <InfoRow label="Appointment Date" value={formatDate(patient.appointment_date)} />
            <InfoRow label="Chief Complaint" value={patient.problem || '—'} />
            <InfoRow label="Date Added" value={formatDateTime(patient.created_at)} />
          </div>
        </Card>

        <Card>
          <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">Medical History</h3>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {patient.medical_history || 'No medical history recorded.'}
          </p>
        </Card>

        <Card>
          <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">Appointment History</h3>
          <div className="space-y-3">
            <div className="rounded-lg border border-slate-100 p-3 dark:border-slate-800">
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                {formatDate(patient.appointment_date)}
              </p>
              <p className="text-xs text-slate-500">
                {patient.department} · {patient.assigned_doctor}
              </p>
              <Badge className={`mt-2 ${STATUS_COLORS[patient.status]}`}>
                {capitalize(patient.status)}
              </Badge>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">Notes</h3>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {patient.notes || 'No notes added.'}
          </p>
        </Card>
      </div>
    </div>
  );
}

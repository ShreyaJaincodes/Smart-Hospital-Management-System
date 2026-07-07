import { Link } from 'react-router-dom';
import { HiOutlineEye, HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi';
import type { Patient } from '../../types';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { STATUS_COLORS, PRIORITY_COLORS } from '../../utils/constants';
import { formatDate, getPatientId, capitalize } from '../../utils/formatters';

interface PatientTableProps {
  patients: Patient[];
  onEdit: (patient: Patient) => void;
  onDelete: (patient: Patient) => void;
}

export function PatientTable({ patients, onEdit, onDelete }: PatientTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-800">
      <table className="w-full min-w-[900px]">
        <thead>
          <tr className="border-b border-slate-100 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-800/50">
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              Patient
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              ID
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              Department
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              Doctor
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              Status
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              Priority
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              Appointment
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {patients.map((patient) => (
            <tr
              key={patient.id}
              className="bg-white transition-colors hover:bg-slate-50/50 dark:bg-slate-900 dark:hover:bg-slate-800/50"
            >
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <Avatar name={patient.name} size="sm" />
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{patient.name}</p>
                    <p className="text-xs text-slate-500">
                      {patient.age ? `${patient.age} yrs` : '—'} · {capitalize(patient.gender || '—')}
                    </p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                  {getPatientId(patient.id)}
                </span>
              </td>
              <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                {patient.department || '—'}
              </td>
              <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                {patient.assigned_doctor || '—'}
              </td>
              <td className="px-4 py-3">
                <Badge className={STATUS_COLORS[patient.status] || STATUS_COLORS.waiting}>
                  {capitalize(patient.status)}
                </Badge>
              </td>
              <td className="px-4 py-3">
                <Badge className={PRIORITY_COLORS[patient.priority]}>
                  {capitalize(patient.priority)}
                </Badge>
              </td>
              <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                {formatDate(patient.appointment_date)}
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-1">
                  <Link
                    to={`/patients/${patient.id}`}
                    className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-emerald-50 hover:text-emerald-600 dark:hover:bg-emerald-900/20"
                    title="View"
                  >
                    <HiOutlineEye className="h-4 w-4" />
                  </Link>
                  <button
                    onClick={() => onEdit(patient)}
                    className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-900/20"
                    title="Edit"
                  >
                    <HiOutlinePencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDelete(patient)}
                    className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20"
                    title="Delete"
                  >
                    <HiOutlineTrash className="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

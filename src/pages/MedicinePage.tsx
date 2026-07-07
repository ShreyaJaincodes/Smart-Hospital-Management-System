import { useState } from 'react';
import { HiOutlineCheckCircle, HiOutlineExclamation, HiOutlineXCircle } from 'react-icons/hi';
import { usePatients } from '../hooks/usePatients';
import { Card } from '../components/ui/Card';
import { Select } from '../components/ui/Select';
import { Input } from '../components/ui/Input';

export default function MedicinePage() {
  const { patients } = usePatients();
  const [selectedPatient, setSelectedPatient] = useState('');
  const [medicineName, setMedicineName] = useState('');
  const [warning, setWarning] = useState<string | null>(null);

  const patient = patients.find((p) => p.id === selectedPatient);

  const checkMedicine = (patientId: string, medicine: string) => {
    const p = patients.find((x) => x.id === patientId);
    if (!p || medicine.length < 3) {
      setWarning(null);
      return;
    }

    const problem = p.problem?.toLowerCase() || '';
    if (problem.includes('pressure') || problem.includes('bp')) {
      if (medicine.toLowerCase().includes('ibuprofen')) {
        setWarning('WARNING: This patient has blood pressure issues. Ibuprofen can cause kidney problems. Try Paracetamol instead.');
      } else if (medicine.toLowerCase().includes('aspirin')) {
        setWarning('Caution: Aspirin may cause dizziness with BP medicine.');
      } else {
        setWarning('OK — No known problems.');
      }
    } else {
      setWarning('OK — No known problems.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Medicine Checker</h1>
        <p className="text-sm text-slate-500">Verify medicine safety before prescribing to patients</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="mb-4 font-medium text-slate-900 dark:text-white">Check Medicine</h3>
          <div className="space-y-4">
            <Select
              label="Select Patient"
              value={selectedPatient}
              onChange={(e) => setSelectedPatient(e.target.value)}
              placeholder="Choose patient..."
              options={patients.map((p) => ({ value: p.id, label: p.name }))}
            />
            <Input
              label="Medicine Name"
              value={medicineName}
              onChange={(e) => {
                setMedicineName(e.target.value);
                checkMedicine(selectedPatient, e.target.value);
              }}
              placeholder="Type medicine name..."
            />
          </div>
        </Card>

        <div className="space-y-4">
          <Card>
            <h3 className="mb-3 font-medium text-slate-900 dark:text-white">Patient Info</h3>
            {patient ? (
              <div className="space-y-1 text-sm">
                <p><span className="text-slate-500">Name:</span> <strong>{patient.name}</strong></p>
                <p><span className="text-slate-500">Problem:</span> {patient.problem || 'Not specified'}</p>
                <p><span className="text-slate-500">Department:</span> {patient.department || '—'}</p>
              </div>
            ) : (
              <p className="text-sm text-slate-500">Select a patient to view their information</p>
            )}
          </Card>

          {warning && (
            <div
              className={`rounded-xl border p-4 ${
                warning.includes('WARNING')
                  ? 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20'
                  : warning.includes('Caution')
                  ? 'border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/20'
                  : 'border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/20'
              }`}
            >
              <div className="flex items-start gap-3">
                {warning.includes('WARNING') ? (
                  <HiOutlineXCircle className="h-5 w-5 shrink-0 text-red-600" />
                ) : warning.includes('Caution') ? (
                  <HiOutlineExclamation className="h-5 w-5 shrink-0 text-amber-600" />
                ) : (
                  <HiOutlineCheckCircle className="h-5 w-5 shrink-0 text-emerald-600" />
                )}
                <p className="text-sm text-slate-700 dark:text-slate-300">{warning}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

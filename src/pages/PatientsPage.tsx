import { useState, useMemo } from 'react';
import { HiOutlinePlus, HiOutlineUserGroup } from 'react-icons/hi';
import toast from 'react-hot-toast';
import { usePatients } from '../hooks/usePatients';
import { useDoctors } from '../hooks/useDoctors';
import { createPatient, updatePatient, deletePatient } from '../services/patientService';
import { PatientTable } from '../components/patients/PatientTable';
import { PatientFiltersBar } from '../components/patients/PatientFiltersBar';
import { PatientForm } from '../components/patients/PatientForm';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { TableSkeleton } from '../components/ui/Skeleton';
import { DEFAULT_PATIENT_FORM } from '../utils/constants';
import type { Patient, PatientFormData, PatientFilters, SortField, SortOrder } from '../types';
import { comparePriority } from '../utils/formatters';

function patientToForm(p: Patient): PatientFormData {
  return {
    name: p.name,
    age: p.age?.toString() || '',
    gender: p.gender || 'male',
    phone: p.phone || '',
    email: p.email || '',
    blood_group: p.blood_group || '',
    address: p.address || '',
    department: p.department || '',
    assigned_doctor: p.assigned_doctor || '',
    appointment_date: p.appointment_date?.split('T')[0] || '',
    priority: p.priority,
    status: p.status,
    problem: p.problem || '',
    medical_history: p.medical_history || '',
    notes: p.notes || '',
  };
}

export default function PatientsPage() {
  const { patients, loading, refetch } = usePatients();
  const { doctors } = useDoctors();

  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<PatientFilters>({
    department: '',
    priority: '',
    status: '',
    gender: '',
  });
  const [sortField, setSortField] = useState<SortField>('created_at');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const [showForm, setShowForm] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [formData, setFormData] = useState<PatientFormData>(DEFAULT_PATIENT_FORM);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<Patient | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filteredPatients = useMemo(() => {
    let result = [...patients];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.phone?.toLowerCase().includes(q) ||
          p.email?.toLowerCase().includes(q)
      );
    }

    if (filters.department) result = result.filter((p) => p.department === filters.department);
    if (filters.priority) result = result.filter((p) => p.priority === filters.priority);
    if (filters.status) result = result.filter((p) => p.status === filters.status);
    if (filters.gender) result = result.filter((p) => p.gender === filters.gender);

    result.sort((a, b) => {
      let cmp = 0;
      switch (sortField) {
        case 'name':
          cmp = a.name.localeCompare(b.name);
          break;
        case 'age':
          cmp = (a.age || 0) - (b.age || 0);
          break;
        case 'priority':
          cmp = comparePriority(a.priority, b.priority);
          break;
        case 'created_at':
          cmp = new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
          break;
      }
      return sortOrder === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [patients, search, filters, sortField, sortOrder]);

  const openAdd = () => {
    setEditingPatient(null);
    setFormData(DEFAULT_PATIENT_FORM);
    setShowForm(true);
  };

  const openEdit = (patient: Patient) => {
    setEditingPatient(patient);
    setFormData(patientToForm(patient));
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingPatient) {
        await updatePatient(editingPatient.id, formData);
        toast.success('Patient updated successfully');
      } else {
        await createPatient(formData);
        toast.success('Patient added successfully');
      }
      setShowForm(false);
      refetch();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save patient');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deletePatient(deleteTarget.id);
      toast.success('Patient deleted');
      setDeleteTarget(null);
      refetch();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete patient');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Patient Management</h1>
          <p className="text-sm text-slate-500">{patients.length} total patients registered</p>
        </div>
        <Button onClick={openAdd}>
          <HiOutlinePlus className="h-4 w-4" />
          Add Patient
        </Button>
      </div>

      <PatientFiltersBar
        search={search}
        onSearchChange={setSearch}
        filters={filters}
        onFilterChange={setFilters}
        sortField={sortField}
        sortOrder={sortOrder}
        onSortChange={(field, order) => {
          setSortField(field);
          setSortOrder(order);
        }}
      />

      {loading ? (
        <TableSkeleton rows={8} />
      ) : filteredPatients.length === 0 ? (
        <EmptyState
          icon={<HiOutlineUserGroup className="h-8 w-8" />}
          title="No patients found"
          description={search || Object.values(filters).some(Boolean) ? 'Try adjusting your search or filters' : 'Get started by adding your first patient'}
          action={
            !search && !Object.values(filters).some(Boolean) ? (
              <Button onClick={openAdd}>
                <HiOutlinePlus className="h-4 w-4" />
                Add Patient
              </Button>
            ) : undefined
          }
        />
      ) : (
        <PatientTable patients={filteredPatients} onEdit={openEdit} onDelete={setDeleteTarget} />
      )}

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title={editingPatient ? 'Edit Patient' : 'Add New Patient'}
        size="xl"
      >
        <PatientForm
          data={formData}
          onChange={setFormData}
          onSubmit={handleSubmit}
          onCancel={() => setShowForm(false)}
          doctors={doctors}
          loading={saving}
          submitLabel={editingPatient ? 'Update Patient' : 'Save Patient'}
        />
      </Modal>

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Patient" size="sm">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Are you sure you want to delete <strong>{deleteTarget?.name}</strong>? This action cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={() => setDeleteTarget(null)}>
            Cancel
          </Button>
          <Button variant="danger" loading={deleting} onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}

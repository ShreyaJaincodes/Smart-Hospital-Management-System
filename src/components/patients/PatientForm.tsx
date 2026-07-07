import { useState } from 'react';
import type { PatientFormData } from '../../types';
import { validatePatientForm, hasValidationErrors } from '../../utils/validation';
import { DEPARTMENTS, BLOOD_GROUPS, PRIORITIES, STATUSES } from '../../utils/constants';
import type { Doctor } from '../../types';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';

interface PatientFormProps {
  data: PatientFormData;
  onChange: (data: PatientFormData) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  doctors: Doctor[];
  loading?: boolean;
  submitLabel?: string;
}

export function PatientForm({
  data,
  onChange,
  onSubmit,
  onCancel,
  doctors,
  loading,
  submitLabel = 'Save Patient',
}: PatientFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const allErrors = validatePatientForm(data);
  const errors = submitted ? allErrors : {};

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (hasValidationErrors(allErrors)) return;
    onSubmit(e);
  };

  const set = (field: keyof PatientFormData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const doctorOptions = doctors.map((d) => ({ value: d.name, label: `${d.name} — ${d.department}` }));

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
          Personal Information
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Input
            id="name"
            label="Full Name *"
            value={data.name}
            onChange={(e) => set('name', e.target.value)}
            error={errors.name}
            placeholder="John Doe"
          />
          <Input
            id="age"
            label="Age *"
            type="number"
            value={data.age}
            onChange={(e) => set('age', e.target.value)}
            error={errors.age}
            placeholder="35"
          />
          <Select
            id="gender"
            label="Gender *"
            value={data.gender}
            onChange={(e) => set('gender', e.target.value)}
            error={errors.gender}
            options={[
              { value: 'male', label: 'Male' },
              { value: 'female', label: 'Female' },
              { value: 'other', label: 'Other' },
            ]}
          />
          <Input
            id="phone"
            label="Phone Number *"
            value={data.phone}
            onChange={(e) => set('phone', e.target.value)}
            error={errors.phone}
            placeholder="+1 555-0123"
          />
          <Input
            id="email"
            label="Email"
            type="email"
            value={data.email}
            onChange={(e) => set('email', e.target.value)}
            error={errors.email}
            placeholder="john@email.com"
          />
          <Select
            id="blood_group"
            label="Blood Group *"
            value={data.blood_group}
            onChange={(e) => set('blood_group', e.target.value)}
            error={errors.blood_group}
            placeholder="Select blood group"
            options={BLOOD_GROUPS.map((bg) => ({ value: bg, label: bg }))}
          />
          <div className="sm:col-span-2 lg:col-span-3">
            <Input
              id="address"
              label="Address *"
              value={data.address}
              onChange={(e) => set('address', e.target.value)}
              error={errors.address}
              placeholder="123 Main Street, City"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
          Medical & Assignment
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Select
            id="department"
            label="Department *"
            value={data.department}
            onChange={(e) => set('department', e.target.value)}
            error={errors.department}
            placeholder="Select department"
            options={DEPARTMENTS.map((d) => ({ value: d, label: d }))}
          />
          <Select
            id="assigned_doctor"
            label="Assigned Doctor *"
            value={data.assigned_doctor}
            onChange={(e) => set('assigned_doctor', e.target.value)}
            error={errors.assigned_doctor}
            placeholder="Select doctor"
            options={doctorOptions}
          />
          <Input
            id="appointment_date"
            label="Appointment Date *"
            type="date"
            value={data.appointment_date}
            onChange={(e) => set('appointment_date', e.target.value)}
            error={errors.appointment_date}
          />
          <Select
            id="priority"
            label="Priority *"
            value={data.priority}
            onChange={(e) => set('priority', e.target.value)}
            options={PRIORITIES.map((p) => ({
              value: p,
              label: p.charAt(0).toUpperCase() + p.slice(1),
            }))}
          />
          <Select
            id="status"
            label="Status *"
            value={data.status}
            onChange={(e) => set('status', e.target.value)}
            options={STATUSES.map((s) => ({
              value: s,
              label: s.charAt(0).toUpperCase() + s.slice(1).replace('-', ' '),
            }))}
          />
          <Input
            id="problem"
            label="Chief Complaint"
            value={data.problem}
            onChange={(e) => set('problem', e.target.value)}
            placeholder="Describe the problem"
          />
          <div className="sm:col-span-2">
            <label htmlFor="medical_history" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Medical History
            </label>
            <textarea
              id="medical_history"
              value={data.medical_history}
              onChange={(e) => set('medical_history', e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              placeholder="Previous conditions, surgeries, allergies..."
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="notes" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Notes
            </label>
            <textarea
              id="notes"
              value={data.notes}
              onChange={(e) => set('notes', e.target.value)}
              rows={2}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              placeholder="Additional notes..."
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

import type { PatientFormData } from '../types';

export type ValidationErrors = Partial<Record<keyof PatientFormData, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[\d\s+\-()]{7,15}$/;

export function validatePatientForm(data: PatientFormData): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.name.trim()) {
    errors.name = 'Full name is required';
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  if (!data.age.trim()) {
    errors.age = 'Age is required';
  } else {
    const age = parseInt(data.age, 10);
    if (isNaN(age) || age < 0 || age > 150) {
      errors.age = 'Enter a valid age (0–150)';
    }
  }

  if (!data.gender) {
    errors.gender = 'Gender is required';
  }

  if (!data.phone.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!PHONE_REGEX.test(data.phone.trim())) {
    errors.phone = 'Enter a valid phone number';
  }

  if (data.email.trim() && !EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Enter a valid email address';
  }

  if (!data.blood_group) {
    errors.blood_group = 'Blood group is required';
  }

  if (!data.address.trim()) {
    errors.address = 'Address is required';
  }

  if (!data.department) {
    errors.department = 'Department is required';
  }

  if (!data.assigned_doctor) {
    errors.assigned_doctor = 'Assigned doctor is required';
  }

  if (!data.appointment_date) {
    errors.appointment_date = 'Appointment date is required';
  }

  return errors;
}

export function hasValidationErrors(errors: ValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

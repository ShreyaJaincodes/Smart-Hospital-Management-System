import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { Patient } from '../types';
import { formatDate, getPatientId, capitalize } from '../utils/formatters';

export function exportPatientsPDF(patients: Patient[], title = 'Patient Report') {
  const doc = new jsPDF();
  const date = new Date().toLocaleDateString();

  doc.setFontSize(20);
  doc.setTextColor(16, 185, 129);
  doc.text('MediCare Hospital', 14, 22);

  doc.setFontSize(12);
  doc.setTextColor(71, 85, 105);
  doc.text(title, 14, 32);
  doc.text(`Generated: ${date}`, 14, 40);
  doc.text(`Total Records: ${patients.length}`, 14, 48);

  autoTable(doc, {
    startY: 56,
    head: [['ID', 'Name', 'Age', 'Department', 'Doctor', 'Status', 'Priority']],
    body: patients.map((p) => [
      getPatientId(p.id),
      p.name,
      p.age?.toString() || '—',
      p.department || '—',
      p.assigned_doctor || '—',
      capitalize(p.status),
      capitalize(p.priority),
    ]),
    headStyles: { fillColor: [16, 185, 129], textColor: 255 },
    alternateRowStyles: { fillColor: [240, 253, 250] },
    styles: { fontSize: 9 },
  });

  doc.save(`patient-report-${Date.now()}.pdf`);
}

export function exportSinglePatientPDF(patient: Patient) {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.setTextColor(16, 185, 129);
  doc.text('Patient Medical Record', 14, 22);

  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);

  const lines = [
    `Patient ID: ${getPatientId(patient.id)}`,
    `Name: ${patient.name}`,
    `Age: ${patient.age ?? '—'} | Gender: ${capitalize(patient.gender || '—')}`,
    `Phone: ${patient.phone || '—'} | Email: ${patient.email || '—'}`,
    `Blood Group: ${patient.blood_group || '—'}`,
    `Address: ${patient.address || '—'}`,
    `Department: ${patient.department || '—'}`,
    `Assigned Doctor: ${patient.assigned_doctor || '—'}`,
    `Status: ${capitalize(patient.status)} | Priority: ${capitalize(patient.priority)}`,
    `Appointment: ${formatDate(patient.appointment_date)}`,
    `Chief Complaint: ${patient.problem || '—'}`,
    `Medical History: ${patient.medical_history || '—'}`,
    `Notes: ${patient.notes || '—'}`,
  ];

  lines.forEach((line, i) => doc.text(line, 14, 40 + i * 10));

  doc.save(`patient-${patient.name.replace(/\s+/g, '-').toLowerCase()}.pdf`);
}

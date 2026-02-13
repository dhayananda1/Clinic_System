
import { Patient, Appointment, Bill } from './types';

export const MOCK_PATIENTS: Patient[] = [
  {
    id: 'P001',
    name: 'Sarah Johnson',
    dob: '1985-05-12',
    gender: 'Female',
    phone: '(555) 123-4567',
    email: 'sarah.j@example.com',
    bloodType: 'A+',
    lastVisit: '2023-11-20',
    medicalHistory: ['Hypertension', 'Seasonal Allergy']
  },
  {
    id: 'P002',
    name: 'Michael Chen',
    dob: '1992-08-24',
    gender: 'Male',
    phone: '(555) 987-6543',
    email: 'mchen@example.com',
    bloodType: 'O-',
    lastVisit: '2023-12-15',
    medicalHistory: ['Asthma']
  },
  {
    id: 'P003',
    name: 'Emily Davis',
    dob: '1978-02-03',
    gender: 'Female',
    phone: '(555) 456-7890',
    email: 'emilyd@example.com',
    bloodType: 'B+',
    lastVisit: '2024-01-05',
    medicalHistory: ['Diabetes Type II']
  }
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'A001',
    patientId: 'P001',
    patientName: 'Sarah Johnson',
    doctorName: 'Dr. Smith',
    date: '2024-05-20',
    time: '09:00 AM',
    reason: 'Routine Checkup',
    status: 'Scheduled'
  },
  {
    id: 'A002',
    patientId: 'P002',
    patientName: 'Michael Chen',
    doctorName: 'Dr. Garcia',
    date: '2024-05-20',
    time: '11:30 AM',
    reason: 'Follow-up on Asthma',
    status: 'Scheduled'
  }
];

export const MOCK_BILLS: Bill[] = [
  {
    id: 'B001',
    patientId: 'P001',
    patientName: 'Sarah Johnson',
    amount: 150.00,
    date: '2024-05-15',
    status: 'Paid',
    description: 'Consultation + Blood Test'
  },
  {
    id: 'B002',
    patientId: 'P002',
    patientName: 'Michael Chen',
    amount: 85.50,
    date: '2024-05-18',
    status: 'Unpaid',
    description: 'General Checkup'
  }
];

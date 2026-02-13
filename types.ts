
export interface Patient {
  id: string;
  name: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  email: string;
  bloodType: string;
  lastVisit: string;
  medicalHistory: string[];
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  reason: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
}

export interface Bill {
  id: string;
  patientId: string;
  patientName: string;
  amount: number;
  date: string;
  status: 'Paid' | 'Unpaid';
  description: string;
}

export interface ClinicStats {
  totalPatients: number;
  appointmentsToday: number;
  revenueThisMonth: number;
  averageWaitTime: number;
}

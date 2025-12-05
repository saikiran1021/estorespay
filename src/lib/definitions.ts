export type Role = 'Super Admin' | 'Admin' | 'Employee' | 'User' | 'Industry' | 'College';
export type AttendanceStatus = 'Present' | 'Absent' | 'Not Marked';

export type User = {
  id: string;
  employeeId?: string;
  name: string;
  surname: string;
  phone: string;
  email: string;
  role: Role;
  lastLogin: string | null;
  attendance: AttendanceStatus;
  collegeName?: string;
  authorizedPerson?: string;
  // passwordHash is no longer needed on the client, it's handled by Firebase Auth
};

export type Email = {
  id: string;
  to: string;
  subject: string;
  body: string;
  sentAt: string;
};

export type Industry = {
    id: string;
    name: string;
    type: string;
    studentCapacity: number;
    availableDate: string;
    contactName: string;
    contactEmail: string;
    contactPhone: string;
};

export type College = {
    id: string;
    name: string;
    authorizedPerson: string;
    email: string;
    phone: string;
};

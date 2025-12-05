export type Role = 'Employee' | 'Admin' | 'College' | 'Industry';

export type User = {
  id: string;
  name: string;
  surname: string;
  phone: string;
  email: string;
  passwordHash: string;
  role: Role;
  lastLogin: string | null;
};

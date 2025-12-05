// This file mocks a database connection and its operations.
import type { User, Role, AttendanceStatus } from './definitions';

const generateEmployeeId = (name: string, surname: string, joinDate: Date): string => {
  const year = joinDate.getFullYear();
  const month = String(joinDate.getMonth() + 1).padStart(2, '0');
  const nameInitial = name.charAt(0).toUpperCase();
  const surnameInitial = surname.charAt(0).toUpperCase();
  return `ESG${year}${month}${nameInitial}${surnameInitial}`;
};

let users: User[] = [
  { id: '0', name: 'Super', surname: 'Admin', phone: '1234567890', email: 'superadmin@estores.com', passwordHash: 'superadmin123', role: 'Super Admin', lastLogin: null, attendance: 'Not Marked' },
  { id: '4', name: 'Super', surname: 'Admin2', phone: '1234567890', email: 'superadmin2@estores.com', passwordHash: 'superadmin123', role: 'Super Admin', lastLogin: null, attendance: 'Not Marked' },
  { id: '1', name: 'Admin', surname: 'User', phone: '1234567890', email: 'admin@estores.com', passwordHash: 'admin123', role: 'Admin', lastLogin: null, attendance: 'Not Marked' },
  { id: '2', name: 'Employee', surname: 'User', phone: '0987654321', email: 'employee@estores.com', passwordHash: 'password123', role: 'Employee', lastLogin: null, attendance: 'Not Marked', employeeId: generateEmployeeId('Employee', 'User', new Date()) },
  { id: '3', name: 'Generic', surname: 'User', phone: '1122334455', email: 'user@estores.com', passwordHash: 'password123', role: 'User', lastLogin: null, attendance: 'Not Marked' },
  { id: '5', name: 'Industry', surname: 'Partner', phone: '5566778899', email: 'industry@estores.com', passwordHash: 'password123', role: 'Industry', lastLogin: null, attendance: 'Not Marked' },
  { id: '6', name: 'Some', surname: 'College', phone: '2233445566', email: 'college@estores.com', passwordHash: 'password123', role: 'College', lastLogin: null, attendance: 'Not Marked', collegeName: 'State University', authorizedPerson: 'Jane Doe' },
];

// In a real app, you'd use a library like 'bcrypt' to hash and verify passwords.
// For this scaffold, we'll do a simple string comparison.
const verifyPassword = (password: string, hash: string) => password === hash;

export async function findUserByEmailAndRole(email: string, role: Role): Promise<User | undefined> {
  return users.find(user => user.email === email && user.role === role);
}

export async function findUserById(id: string): Promise<User | undefined> {
  return users.find(user => user.id === id);
}

export async function createUser(data: Omit<User, 'id' | 'lastLogin' | 'passwordHash' | 'attendance' | 'employeeId'> & { password: string }): Promise<User> {
  const newUser: User = {
    id: String(users.length + 1),
    name: data.name,
    surname: data.surname,
    phone: data.phone,
    email: data.email,
    role: data.role,
    passwordHash: data.password, // In a real app, hash this password
    lastLogin: null,
    attendance: 'Not Marked',
  };

  if (newUser.role === 'Employee') {
    newUser.employeeId = generateEmployeeId(newUser.name, newUser.surname, new Date());
  }

  users.push(newUser);
  return newUser;
}

export async function updateUserLoginTimestamp(userId: string): Promise<User | undefined> {
  const userIndex = users.findIndex(user => user.id === userId);
  if (userIndex > -1) {
    users[userIndex].lastLogin = new Date().toISOString();
    return users[userIndex];
  }
  return undefined;
}

export async function getAllUsers(): Promise<User[]> {
  return users;
}

export async function deleteUserById(userId: string): Promise<boolean> {
  const initialLength = users.length;
  users = users.filter(user => user.id !== userId);
  return users.length < initialLength;
}

export const authenticateUser = async (email: string, password: string, role: Role): Promise<User | null> => {
  const user = await findUserByEmailAndRole(email, role);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return null;
  }
  return user;
};

// In a real app, this would be a database operation.
export async function updateUserAttendance(userId: string, status: AttendanceStatus): Promise<User | undefined> {
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex > -1) {
        users[userIndex].attendance = status;
        return users[userIndex];
    }
    return undefined;
}

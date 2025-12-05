import { z } from 'zod';
import type { Role } from './definitions';

const roles: [Role, ...Role[]] = ['Super Admin', 'Admin', 'Employee', 'User', 'Industry', 'College'];

export const LoginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(1, { message: "Password is required." }),
  role: z.enum(roles, { required_error: "You must select a role." }),
});

export const SignupSchema = z.object({
  name: z.string().min(1, { message: "Name is required." }),
  surname: z.string().min(1, { message: "Surname is required." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(8, { message: "Password must be at least 8 characters long." }),
  confirmPassword: z.string(),
  role: z.enum(roles, { required_error: "You must select a role." }),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

export type LoginFormData = z.infer<typeof LoginSchema>;
export type SignupFormData = z.infer<typeof SignupSchema>;

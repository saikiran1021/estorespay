'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { LoginSchema, SignupSchema } from '@/lib/schemas';
import { authenticateUser, createUser, deleteUserById, updateUserLoginTimestamp, updateUserAttendance } from '@/lib/data';
import { createSession, deleteSession, getSession } from '@/lib/session';
import { revalidatePath } from 'next/cache';
import type { AttendanceStatus } from './definitions';

export type FormState = {
  message: string;
  success: boolean;
};

export async function login(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = LoginSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data. Please check your inputs.',
      success: false,
    };
  }

  const { email, password, role } = validatedFields.data;

  try {
    const user = await authenticateUser(email, password, role);

    if (!user) {
      return { message: 'Invalid credentials. Please try again.', success: false };
    }

    await updateUserLoginTimestamp(user.id);
    const updatedUser = { ...user, lastLogin: new Date().toISOString() };

    await createSession(updatedUser);
  } catch (error) {
    console.error(error);
    return { message: 'An unexpected error occurred.', success: false };
  }
  
  redirect('/dashboard');
}

export async function signup(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = SignupSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    console.log(validatedFields.error.flatten().fieldErrors)
    return {
      message: 'Invalid form data. Please check your inputs.',
      success: false,
    };
  }
  
  const { role, email, ...userData } = validatedFields.data;

  try {
    await createUser({ ...userData, email, role });
  } catch (error) {
    console.error(error);
    return { message: 'An unexpected error occurred during signup.', success: false };
  }

  // On successful signup, redirect to login page with a success message
  redirect('/login?signup=success');
}

export async function logout() {
  await deleteSession();
  redirect('/login');
}


export async function deleteMyAccount() {
    const session = await getSession();
    if (!session || (session.role !== 'Admin' && session.role !== 'Super Admin')) {
        throw new Error("Unauthorized");
    }

    try {
        await deleteUserById(session.id);
        await deleteSession();
    } catch (error) {
        console.error(error);
        throw new Error("Failed to delete account.");
    }
    redirect('/login?accountDeleted=true');
}

export async function markAttendance(status: AttendanceStatus) {
  'use server';
  const session = await getSession();
  if (!session || session.role !== 'Employee') {
    throw new Error('Unauthorized');
  }
  await updateUserAttendance(session.id, status);

  // In a real app, you would also update the session cookie if it contains attendance data
  // For this mock implementation, we revalidate the path to refetch data on the client.
  revalidatePath('/dashboard');
  
  // Return the new status to optimistically update the UI if needed
  return { success: true, newStatus: status };
}

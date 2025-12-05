'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { LoginSchema, SignupSchema } from '@/lib/schemas';
import { authenticateUser, createUser, deleteUserById, updateUserLoginTimestamp } from '@/lib/data';
import { createSession, deleteSession, getSession } from '@/lib/session';

export type FormState = {
  message: string;
  success: boolean;
};

const ALLOWED_ADMIN_EMAILS = [
  'admin1@estores.com',
  'admin2@estores.com',
  'admin3@estores.com',
  'admin4@estores.com',
  'admin@estores.com', // For the demo account
];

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

  if (role === 'Admin' && !ALLOWED_ADMIN_EMAILS.includes(email)) {
    return {
      message: 'This email is not authorized for Admin registration.',
      success: false,
    };
  }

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
    if (!session || session.role !== 'Admin') {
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

'use server';

import { redirect } from 'next/navigation';
import { LoginSchema, SignupSchema } from '@/lib/schemas';
import { 
  getFirestore, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection, 
  getDocs,
  query,
  where,
  deleteDoc
} from 'firebase/firestore';
import { 
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import { initializeFirebase } from '@/firebase';
import { createSession, deleteSession, getSession } from '@/lib/session';
import { revalidatePath } from 'next/cache';
import type { AttendanceStatus, Role, User } from './definitions';
import { findUserByEmailAndRole, getAllUsers as fetchAllUsers, deleteUserFromFirestore } from './data';

export type FormState = {
  message: string;
  success: boolean;
};

const generateEmployeeId = (name: string, surname: string, joinDate: Date): string => {
  const year = joinDate.getFullYear();
  const month = String(joinDate.getMonth() + 1).padStart(2, '0');
  const nameInitial = name.charAt(0).toUpperCase();
  const surnameInitial = surname.charAt(0).toUpperCase();
  return `ESG${year}${month}${nameInitial}${surnameInitial}`;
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
    const { auth } = initializeFirebase();
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;

    // After successful Firebase Auth login, verify the role in Firestore
    const user = await findUserByEmailAndRole(email, role);

    if (!user || user.id !== firebaseUser.uid) {
       await signOut(auth); // Sign out if role doesn't match
      return { message: 'Invalid credentials or role for this user.', success: false };
    }
    
    const { firestore } = initializeFirebase();
    const collectionName = `${role.toLowerCase().replace(' ', '')}s`;
    const userDocRef = doc(firestore, collectionName, user.id);
    await updateDoc(userDocRef, { lastLogin: new Date().toISOString() });

    const updatedUser = { ...user, lastLogin: new Date().toISOString() };

    await createSession(updatedUser);
  } catch (error: any) {
    console.error(error);
    let message = 'An unexpected error occurred.';
    if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
      message = 'Invalid credentials. Please try again.';
    }
    return { message, success: false };
  }
  
  redirect('/dashboard');
}

export async function signup(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = SignupSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data: ' + validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }
  
  const { name, surname, phone, email, password, role } = validatedFields.data;

  const superAdminEmails = ["superadmin@estores.com", "superadmin2@estores.com"];
  if (role === 'Super Admin' && !superAdminEmails.includes(email)) {
    return {
        message: 'This email is not authorized for Super Admin signup.',
        success: false,
    };
  }

  try {
    const { auth, firestore } = initializeFirebase();
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;

    const userPayload: Omit<User, 'passwordHash'> = {
      id: firebaseUser.uid,
      name,
      surname,
      phone,
      email,
      role,
      lastLogin: null,
      attendance: 'Not Marked',
    };
    
    if (role === 'Employee') {
      userPayload.employeeId = generateEmployeeId(name, surname, new Date());
    }

    const collectionName = `${role.toLowerCase().replace(' ', '')}s`;
    await setDoc(doc(firestore, collectionName, firebaseUser.uid), userPayload);

  } catch (error: any) {
    console.error(error);
     let message = 'An unexpected error occurred during signup.';
    if (error.code === 'auth/email-already-in-use') {
      message = 'This email is already registered.';
    }
    return { message, success: false };
  }

  redirect('/login?signup=success');
}

export async function logout() {
  const { auth } = initializeFirebase();
  await signOut(auth);
  await deleteSession();
  redirect('/login');
}


export async function deleteMyAccount() {
    const session = await getSession();
    if (!session || (session.role !== 'Admin' && session.role !== 'Super Admin')) {
        throw new Error("Unauthorized");
    }

    try {
        await deleteUserFromFirestore(session.id, session.role);
        // Note: Deleting from Firebase Auth requires special handling (e.g., re-authentication)
        // and is often done via Admin SDK, so we'll skip it in this client-side action for now.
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
  
  const { firestore } = initializeFirebase();
  const collectionName = `${session.role.toLowerCase().replace(' ', '')}s`;
  const userDocRef = doc(firestore, collectionName, session.id);

  await updateDoc(userDocRef, {
      attendance: status
  });

  revalidatePath('/dashboard');
  
  return { success: true, newStatus: status };
}

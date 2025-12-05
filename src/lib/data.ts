'use server';
import { getFirestore, doc, getDoc, setDoc, updateDoc, collection, getDocs, query, where, deleteDoc } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';
import type { User, Role, AttendanceStatus } from './definitions';

const getCollectionName = (role: Role) => {
    let roleString = role.toLowerCase().replace(/\s/g, '');
    // Correctly pluralize roles like 'industry' and 'college'
    if (roleString === 'industry') return 'industries';
    if (roleString === 'college') return 'colleges';
    if (roleString.endsWith('y')) {
      // e.g., 'company' -> 'companies'
      return roleString.slice(0, -1) + 'ies';
    }
    if (roleString.endsWith('s')) {
       // e.g., 'super admin' -> 'super admins'
      return `${roleString}es`; 
    }
    return `${roleString}s`;
};


export async function findUserByEmailAndRole(email: string, role: Role): Promise<User | undefined> {
  const { firestore } = initializeFirebase();
  const collectionName = getCollectionName(role);
  const q = query(collection(firestore, collectionName), where("email", "==", email));
  
  const querySnapshot = await getDocs(q);
  if (querySnapshot.empty) {
    return undefined;
  }
  
  const userDoc = querySnapshot.docs[0];
  return { id: userDoc.id, ...userDoc.data() } as User;
}

export async function findUserById(id: string, role: Role): Promise<User | undefined> {
    const { firestore } = initializeFirebase();
    const collectionName = getCollectionName(role);
    const docRef = doc(firestore, collectionName, id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as User;
    }
    return undefined;
}


export async function getAllUsers(): Promise<User[]> {
  const { firestore } = initializeFirebase();
  const roles: Role[] = ['Super Admin', 'Admin', 'Employee', 'User', 'Industry', 'College'];
  const allUsers: User[] = [];

  for (const role of roles) {
    const collectionName = getCollectionName(role);
    try {
        const querySnapshot = await getDocs(collection(firestore, collectionName));
        querySnapshot.forEach((doc) => {
        allUsers.push({ id: doc.id, ...doc.data() } as User);
        });
    } catch(e) {
        console.error(`Could not fetch users for role ${role} from collection ${collectionName}`, e);
    }
  }

  return allUsers;
}

export async function deleteUserFromFirestore(userId: string, role: Role): Promise<void> {
    const { firestore } = initializeFirebase();
    const collectionName = getCollectionName(role);
    const userDocRef = doc(firestore, collectionName, userId);
    await deleteDoc(userDocRef);
}


// These functions below are now handled in actions.ts directly or are no longer needed
// in the same way with Firebase. They are kept here for reference during transition
// and can be removed later.

export async function updateUserLoginTimestamp(userId: string, role: Role): Promise<User | undefined> {
  const { firestore } = initializeFirebase();
  const collectionName = getCollectionName(role);
  const docRef = doc(firestore, collectionName, userId);
  await updateDoc(docRef, { lastLogin: new Date().toISOString() });
  return findUserById(userId, role);
}

export async function updateUserAttendance(userId: string, role: Role, status: AttendanceStatus): Promise<User | undefined> {
    const { firestore } = initializeFirebase();
    const collectionName = getCollectionName(role);
    const docRef = doc(firestore, collectionName, userId);
    await updateDoc(docRef, { attendance: status });
    return findUserById(userId, role);
}

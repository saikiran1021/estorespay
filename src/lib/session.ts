'use server';
import { cookies } from 'next/headers';
import type { User } from '@/lib/definitions';

// For a real app, you'd use a library like 'jose' to sign/encrypt the session data.
// For this scaffold, we'll just stringify and parse.
const SESSION_COOKIE_NAME = 'estores_workhub_session';

export async function createSession(user: User) {
  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
  const sessionData = JSON.stringify(user);

  cookies().set(SESSION_COOKIE_NAME, sessionData, {
    expires,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  });
}

export async function getSession(): Promise<User | null> {
  const session = cookies().get(SESSION_COOKIE_NAME)?.value;
  if (!session) return null;
  try {
    return JSON.parse(session) as User;
  } catch (error) {
    console.error('Failed to parse session cookie:', error);
    return null;
  }
}

export async function deleteSession() {
  cookies().set(SESSION_COOKIE_NAME, '', { expires: new Date(0), path: '/' });
}

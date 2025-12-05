// This file mocks email data and operations.
import type { Email } from './definitions';

// Start with some mock emails for demonstration
let emails: Email[] = [
    {
        id: '1',
        to: 'admin@estores.com',
        subject: 'Welcome to the Team!',
        body: 'Hi Admin,\n\nWelcome to eStores WorkHub. We are excited to have you on board.',
        sentAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    },
    {
        id: '2',
        to: 'employee@estores.com',
        subject: 'Your Onboarding Documents',
        body: 'Hi Employee,\n\nPlease find your onboarding documents in the dashboard. Complete them by the end of the week.',
        sentAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    },
];

export function getSentEmails(): Email[] {
  // Return emails sorted by most recent
  return [...emails].sort((a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime());
}

export function sendEmail(data: Omit<Email, 'id' | 'sentAt'>): Email {
  const newEmail: Email = {
    id: String(emails.length + 1),
    to: data.to,
    subject: data.subject,
    body: data.body,
    sentAt: new Date().toISOString(),
  };
  emails.push(newEmail);
  return newEmail;
}

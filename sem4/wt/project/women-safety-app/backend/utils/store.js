/**
 * In-memory arrays; cleared on server restart. No database.
 */
import { randomUUID } from 'crypto';

export const users = [];

export const contacts = [];

export const reports = [];

function nowIso() {
  return new Date().toISOString();
}

export function seedSampleData() {
  const t = nowIso();
  if (users.length === 0) {
    users.push({
      id: randomUUID(),
      name: 'Demo User',
      email: 'demo@example.com',
      password: 'demo123',
      createdAt: t,
    });
  }
  if (contacts.length === 0) {
    contacts.push(
      {
        id: randomUUID(),
        name: 'Emergency (sample)',
        phone: '911',
        createdAt: t,
        updatedAt: t,
      },
      {
        id: randomUUID(),
        name: 'Trusted contact (sample)',
        phone: '+1-555-0100',
        createdAt: t,
        updatedAt: t,
      }
    );
  }
  if (reports.length === 0) {
    reports.push({
      id: randomUUID(),
      description: 'Sample report — replace with real API data from the app.',
      location: 'Demo location',
      createdAt: t,
    });
  }
}

export { randomUUID, nowIso };

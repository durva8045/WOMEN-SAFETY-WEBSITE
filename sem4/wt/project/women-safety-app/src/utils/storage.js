/**
 * LocalStorage keys and helpers for the Women Safety app.
 * No backend — auth and app data persist in the browser.
 */

export const STORAGE_KEYS = {
  REGISTERED_USER: 'ws_registered_user',
  SESSION: 'ws_session',
  CONTACTS: 'ws_contacts',
  REPORTS: 'ws_reports',
  THEME: 'ws_theme',
};

function safeParse(json, fallback) {
  try {
    return json ? JSON.parse(json) : fallback;
  } catch {
    return fallback;
  }
}

/** @returns {{ email: string, password: string } | null} */
export function getRegisteredUser() {
  return safeParse(localStorage.getItem(STORAGE_KEYS.REGISTERED_USER), null);
}

export function setRegisteredUser(email, password) {
  localStorage.setItem(
    STORAGE_KEYS.REGISTERED_USER,
    JSON.stringify({ email, password })
  );
}

/** @returns {{ email: string, loggedIn: boolean, at?: number } | null} */
export function getSession() {
  return safeParse(localStorage.getItem(STORAGE_KEYS.SESSION), null);
}

export function setSession(email) {
  localStorage.setItem(
    STORAGE_KEYS.SESSION,
    JSON.stringify({ email, loggedIn: true, at: Date.now() })
  );
}

export function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
}

/** @returns {Array<{ id: string, name: string, phone: string, relation?: string }>} */
export function getContacts() {
  return safeParse(localStorage.getItem(STORAGE_KEYS.CONTACTS), []);
}

export function saveContacts(contacts) {
  localStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify(contacts));
}

/** @returns {Array<{ id: string, description: string, location: string, createdAt: string }>} */
export function getReports() {
  return safeParse(localStorage.getItem(STORAGE_KEYS.REPORTS), []);
}

export function saveReports(reports) {
  localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));
}

export function addReport(report) {
  const list = getReports();
  list.unshift(report);
  saveReports(list);
}

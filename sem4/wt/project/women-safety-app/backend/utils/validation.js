/**
 * Returns { ok: true } or { ok: false, error: string }.
 */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function validateEmail(email) {
  if (!isNonEmptyString(email)) return { ok: false, error: 'Email is required.' };
  if (!EMAIL_RE.test(email.trim())) return { ok: false, error: 'Invalid email format.' };
  return { ok: true };
}

export function validatePassword(password) {
  if (password == null || typeof password !== 'string') {
    return { ok: false, error: 'Password is required.' };
  }
  if (password.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters.' };
  }
  return { ok: true };
}

export function validateRegisterBody(body) {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'JSON body required.' };
  }
  const { name, email, password } = body;
  if (!isNonEmptyString(name)) {
    return { ok: false, error: 'Name is required.' };
  }
  const e = validateEmail(email);
  if (!e.ok) return e;
  const p = validatePassword(password);
  if (!p.ok) return p;
  return { ok: true };
}

export function validateLoginBody(body) {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'JSON body required.' };
  }
  const { email, password } = body;
  const e = validateEmail(email);
  if (!e.ok) return e;
  if (password == null || typeof password !== 'string' || password.length === 0) {
    return { ok: false, error: 'Password is required.' };
  }
  return { ok: true };
}

export function validateCoordinates(body) {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'JSON body required.' };
  }
  const lat = body.latitude;
  const lng = body.longitude;
  if (typeof lat !== 'number' || Number.isNaN(lat)) {
    return { ok: false, error: 'latitude must be a number.' };
  }
  if (typeof lng !== 'number' || Number.isNaN(lng)) {
    return { ok: false, error: 'longitude must be a number.' };
  }
  if (lat < -90 || lat > 90) {
    return { ok: false, error: 'latitude must be between -90 and 90.' };
  }
  if (lng < -180 || lng > 180) {
    return { ok: false, error: 'longitude must be between -180 and 180.' };
  }
  return { ok: true };
}

export function validateContactBody(body, partial = false) {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'JSON body required.' };
  }
  const { name, phone } = body;
  if (!partial || name !== undefined) {
    if (!isNonEmptyString(name)) {
      return { ok: false, error: 'name is required.' };
    }
  }
  if (!partial || phone !== undefined) {
    if (!isNonEmptyString(phone)) {
      return { ok: false, error: 'phone is required.' };
    }
  }
  return { ok: true };
}

export function validateReportBody(body) {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'JSON body required.' };
  }
  const { description, location } = body;
  if (!isNonEmptyString(description)) {
    return { ok: false, error: 'description is required.' };
  }
  if (location != null && typeof location !== 'string') {
    return { ok: false, error: 'location must be a string if provided.' };
  }
  return { ok: true };
}

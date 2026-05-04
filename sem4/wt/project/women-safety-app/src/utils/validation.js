/**
 * Simple client-side validation for login/register forms.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  return typeof email === 'string' && EMAIL_RE.test(email.trim());
}

/** Minimum length for demo password */
export function isValidPassword(password) {
  return typeof password === 'string' && password.length >= 6;
}

export function validateAuthForm(email, password) {
  const errors = {};
  if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';
  if (!isValidPassword(password))
    errors.password = 'Password must be at least 6 characters.';
  return { valid: Object.keys(errors).length === 0, errors };
}

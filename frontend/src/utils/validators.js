// utils/validators.js
// Small, dependency-free validation helpers shared across forms.

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isRequired(value) {
  return String(value ?? '').trim().length > 0;
}

export function isEmail(value) {
  return EMAIL_RE.test(String(value ?? '').trim());
}

/**
 * Password policy (mirrors backend/utils/password.js): 8-72 characters with
 * a lowercase letter, an uppercase letter, a number, a special character, and
 * no spaces. Returns an error message, or null when acceptable.
 */
export function passwordPolicyError(value) {
  const v = String(value ?? '');
  if (v.length < 8)  return 'Password must be at least 8 characters.';
  if (v.length > 72) return 'Password must be at most 72 characters.';
  if (!/[a-z]/.test(v)) return 'Password must include a lowercase letter.';
  if (!/[A-Z]/.test(v)) return 'Password must include an uppercase letter.';
  if (!/[0-9]/.test(v)) return 'Password must include a number.';
  if (!/[^A-Za-z0-9\s]/.test(v)) return 'Password must include a special character.';
  if (/\s/.test(v)) return 'Password must not contain spaces.';
  return null;
}

export function isStrongPassword(value) {
  return passwordPolicyError(value) === null;
}

export function passwordsMatch(a, b) {
  return String(a ?? '') === String(b ?? '');
}
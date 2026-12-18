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
 * at least one uppercase letter. Returns an error message, or null when acceptable.
 */
export function passwordPolicyError(value) {
  const v = String(value ?? '');
  if (v.length < 8)  return 'Password must be at least 8 characters.';
  if (v.length > 72) return 'Password must be at most 72 characters.';
  if (!/[A-Z]/.test(v)) return 'Password must include an uppercase letter.';
  return null;
}

export function isStrongPassword(value) {
  return passwordPolicyError(value) === null;
}

export function passwordsMatch(a, b) {
  return String(a ?? '') === String(b ?? '');
}
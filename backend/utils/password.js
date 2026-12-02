// backend/utils/password.js
// Single password policy for every password the system accepts.
// frontend/src/utils/validators.js mirrors this — keep in sync.
const HttpError = require('./http-error');

const MIN_LENGTH = 8;
const MAX_LENGTH = 72; // bcrypt ignores bytes past 72

// Returns an error message, or null when the password is acceptable.
function passwordPolicyError(pw) {
  const v = String(pw ?? '');
  if (v.length < MIN_LENGTH) return `must be at least ${MIN_LENGTH} characters`;
  if (v.length > MAX_LENGTH) return `must be at most ${MAX_LENGTH} characters`;
  if (!/[a-z]/.test(v))        return 'must include a lowercase letter';
  if (!/[A-Z]/.test(v))        return 'must include an uppercase letter';
  if (!/[0-9]/.test(v))        return 'must include a number';
  if (!/[^A-Za-z0-9\s]/.test(v)) return 'must include a special character';
  if (/\s/.test(v))            return 'must not contain spaces';
  return null;
}

function assertStrongPassword(pw, label = 'Password') {
  const err = passwordPolicyError(pw);
  if (err) throw new HttpError(400, `${label} ${err}.`);
}

module.exports = { passwordPolicyError, assertStrongPassword, MIN_LENGTH, MAX_LENGTH };

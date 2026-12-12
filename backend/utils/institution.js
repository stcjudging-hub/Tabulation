// Validation for user-supplied institution data. Names are free text (no
// predefined list); logos are small raster data-URIs only (never SVG).
const HttpError = require('./http-error');

const NAME_MIN = 2;
const NAME_MAX = 150;
const LOGO_MAX_CHARS = 700 * 1024;           // data-URI length cap (~500 KB image)
const LOGO_RE = /^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/;

// Trim + collapse whitespace. Throws 400 if empty, too short/long, or contains
// control characters or angle brackets (which have no place in a name).
function normalizeInstitutionName(value, field = 'Institution name') {
  const name = String(value ?? '').replace(/\s+/g, ' ').trim();
  if (name.length < NAME_MIN || name.length > NAME_MAX) {
    throw new HttpError(400, `${field} must be ${NAME_MIN}-${NAME_MAX} characters.`);
  }
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f<>]/.test(name)) {
    throw new HttpError(400, `${field} contains invalid characters.`);
  }
  return name;
}

// Optional logo: empty is fine. Otherwise it must be a raster data-URI of
// bounded size. SVG (scriptable) and remote URLs are rejected.
function assertValidLogo(value, field = 'Logo') {
  if (value === undefined || value === null || value === '') return null;
  const s = String(value);
  if (s.length > LOGO_MAX_CHARS) throw new HttpError(400, `${field} is too large (max ~500 KB).`);
  if (!LOGO_RE.test(s)) throw new HttpError(400, `${field} must be a PNG, JPG, WebP or GIF image.`);
  return s;
}

module.exports = { normalizeInstitutionName, assertValidLogo, NAME_MAX, LOGO_MAX_CHARS };

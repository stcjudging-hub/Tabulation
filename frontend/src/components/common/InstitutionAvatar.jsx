// Shows an institution's own uploaded logo, or its initials when none exists.
// Never falls back to another institution's (or the platform's) logo.
function initials(name) {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '';
  return parts.slice(0, 2).map((w) => w[0].toUpperCase()).join('');
}

export default function InstitutionAvatar({ logo, name, size = 36, className = '' }) {
  const style = { width: size, height: size };
  if (logo) {
    return (
      <img
        src={logo}
        alt={name ? `${name} logo` : 'Institution logo'}
        loading="lazy"
        style={style}
        className={`shrink-0 rounded-full border border-white/20 object-cover ${className}`}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      style={style}
      className={`shrink-0 inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 text-xs font-semibold text-white ${className}`}
    >
      {initials(name) || '•'}
    </span>
  );
}

/**
 * Reusable button mapped to the existing btn-primary / btn-ghost styles in
 * index.css, plus danger / outline variants. Disabled and loading states are
 * visually distinct and announced to assistive tech.
 */
export default function Button({
  variant = 'primary',
  full = false,
  loading = false,
  loadingText,
  disabled = false,
  className = '',
  children,
  type = 'button',
  ...rest
}) {
  const base = {
    primary: 'btn-primary flex items-center justify-center gap-2 text-sm',
    ghost: 'btn-ghost flex items-center justify-center gap-2 text-sm',
    danger:
      'flex items-center justify-center gap-2 px-4 min-h-[38px] rounded-[var(--radius)] text-xs font-semibold border border-[var(--red-bd)] bg-[var(--red-lt)] text-[var(--red)] hover:bg-[var(--red-bd)] transition-colors',
    outline:
      'flex items-center justify-center gap-2 px-4 min-h-[38px] rounded-[var(--radius)] text-xs font-semibold border border-[var(--border)] bg-[var(--surface)] text-[var(--text2)] hover:bg-[var(--surface2)] transition-colors',
  }[variant];

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`${base} ${full ? 'w-full' : ''} ${loading ? 'opacity-70' : ''} disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      {...rest}
    >
      {loading && <span className="loading-spinner" aria-hidden="true" style={{ width: 14, height: 14 }} />}
      {loading ? (loadingText ?? 'Loading…') : children}
    </button>
  );
}

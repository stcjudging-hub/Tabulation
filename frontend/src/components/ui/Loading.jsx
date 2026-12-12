import React from 'react';

/**
 * Standard loading indicators.
 *
 *  - <Spinner />       small circular spinner (inline / buttons / sections)
 *  - <PageLoader />    centred spinner with optional message (page / section)
 *  - <InlineLoader />  spinner + short label for local refresh states
 *
 * Uses the theme's `--green` / `--border` tokens, Tailwind's `animate-spin`,
 * and is frozen by the global prefers-reduced-motion rule in index.css.
 */

const SIZES = { xs: 'h-3 w-3 border', sm: 'h-4 w-4 border-2', md: 'h-6 w-6 border-2', lg: 'h-9 w-9 border-[3px]' };

export function Spinner({ size = 'md', className = '', label }) {
  return (
    <span
      role={label ? 'status' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`inline-block shrink-0 rounded-full animate-spin border-solid ${SIZES[size] || SIZES.md} ${className}`}
      style={{ borderColor: 'var(--border)', borderTopColor: 'var(--green, #1B4332)' }}
    />
  );
}

export function PageLoader({
  fullScreen = false,
  prompt = 'Loading…',
  background = 'transparent',
  dark,
  size = 'lg',
}) {
  const color = dark === undefined ? 'var(--text3)' : dark ? '#9ca3af' : '#6c7a71';
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex w-full flex-col items-center justify-center gap-3 ${fullScreen ? 'min-h-screen' : 'py-10'}`}
      style={{ background }}
    >
      <Spinner size={size} />
      {prompt ? (
        <span className="text-sm font-medium" style={{ color }}>
          {prompt}
        </span>
      ) : (
        <span className="sr-only">Loading</span>
      )}
    </div>
  );
}

export function InlineLoader({ label, size = 'sm', className = '' }) {
  return (
    <span role="status" className={`inline-flex items-center gap-2 text-sm ${className}`} style={{ color: 'var(--text3)' }}>
      <Spinner size={size} />
      {label ? <span>{label}</span> : <span className="sr-only">Loading</span>}
    </span>
  );
}

/**
 * Backwards-compatible entry point used across the app.
 * Default `fullScreen = true` is preserved for existing callers.
 */
export default function USALoader({
  fullScreen = true,
  prompt = 'Loading…',
  background = fullScreen ? 'var(--bg)' : 'transparent',
  dark,
}) {
  return <PageLoader fullScreen={fullScreen} prompt={prompt} background={background} dark={dark} />;
}

export { USALoader };

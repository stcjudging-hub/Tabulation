/**
 * Placeholder block that preserves layout while data loads.
 *   <Skeleton className="h-4 w-32" />   or   <Skeleton rows={5} /> for lists.
 */
export default function Skeleton({ className = 'h-4 w-full', rows = 1, gap = 'gap-2.5' }) {
  if (rows <= 1) return <div className={`skeleton ${className}`} aria-hidden="true" />;
  return (
    <div className={`flex flex-col ${gap}`} role="status" aria-label="Loading">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className={`skeleton ${className}`} aria-hidden="true" />
      ))}
    </div>
  );
}

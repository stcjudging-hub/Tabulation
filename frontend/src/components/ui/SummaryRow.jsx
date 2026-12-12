// One label/value line of a compact summary list. Labels stay on one line,
// long values wrap instead of overflowing.
export default function SummaryRow({ label, children }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <dt className="shrink-0 text-[13px] text-[var(--text3)]">{label}</dt>
      <dd className="m-0 min-w-0 text-right text-[15px] font-medium text-[var(--text1)] [overflow-wrap:anywhere] tabular-nums">
        {children}
      </dd>
    </div>
  );
}

// Wrapper that adds the hairline dividers between rows.
export function SummaryList({ children, className = '' }) {
  return (
    <dl className={`m-0 divide-y divide-[var(--border)] border-y border-[var(--border)] ${className}`}>
      {children}
    </dl>
  );
}

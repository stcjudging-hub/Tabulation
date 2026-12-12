// Section heading. `number` is accepted for backwards compatibility but not shown.
export default function SectionLabel({ id, label, description, count }) {
  return (
    <div className="min-w-0">
      <h2 id={id} className="text-lg sm:text-xl font-semibold leading-snug text-[var(--text1)]">
        {label}
        {count != null && <span className="ml-2 text-sm font-normal text-[var(--text3)]">{count}</span>}
      </h2>
      {description && <p className="mt-0.5 text-sm text-[var(--text3)]">{description}</p>}
    </div>
  );
}

// Segmented Average / Rank Sum selector for the Final Result page.
// `value` is what the admin picked; `displayMode` is what the tables currently
// show. They differ only while a request is in flight.
const OPTIONS = [
  { id: 'average', label: 'Average', hint: 'Higher is better' },
  { id: 'rank',    label: 'Rank Sum', hint: 'Lower is better' },
];

export default function CalculationSwitch({
  value, displayMode, configuredMode, isOfficial, switching, error, confirming,
  onChange, onMakeOfficial, onOpenAgreement,
}) {
  const label = (m) => (m === 'rank' ? 'Rank Sum' : 'Average');

  const onKeyDown = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const next = value === 'rank' ? 'average' : 'rank';
    onChange(next);
  };

  return (
    <div className="space-y-2">
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-sm px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] sm:text-[11px] font-bold text-[var(--text2)] uppercase tracking-wider">Calculation Method</p>
          <p className="text-[10px] sm:text-xs text-[var(--text3)] mt-0.5">
            Switch to preview the same submitted scores either way. Judges do not need to re-score.
          </p>
          {onOpenAgreement && (
            <button type="button" onClick={onOpenAgreement} className="mt-1 text-[10px] sm:text-xs font-semibold text-[var(--accent)] hover:underline">
              Judge Agreement Analysis →
            </button>
          )}
        </div>

        <div
          role="radiogroup"
          aria-label="Calculation method"
          aria-busy={switching}
          onKeyDown={onKeyDown}
          className="inline-flex shrink-0 self-start sm:self-auto border border-[var(--border)] rounded-sm overflow-hidden"
        >
          {OPTIONS.map((o) => {
            const active = value === o.id;
            return (
              <button
                key={o.id}
                type="button"
                role="radio"
                aria-checked={active}
                tabIndex={active ? 0 : -1}
                disabled={switching && !active}
                onClick={() => onChange(o.id)}
                className={`px-3 sm:px-5 py-2 text-xs sm:text-sm font-semibold transition-colors disabled:cursor-wait focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--gold)] ${
                  active
                    ? 'bg-[var(--accent)] text-white'
                    : 'bg-[var(--surface)] text-[var(--text2)] hover:bg-[var(--accent-lt)]'
                }`}
              >
                {o.label}
                {active && switching && <span className="ml-1.5 inline-block w-2.5 h-2.5 rounded-full border-2 border-white/40 border-t-white animate-spin align-[-1px]" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-sm px-3 py-2">
          {error}
        </p>
      )}

      {!isOfficial && displayMode && (
        <div role="status" className="bg-[var(--amber-lt)] border border-[var(--border)] rounded-sm px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-xs text-[var(--text1)]">
            <span className="font-bold">Preview — {label(displayMode)}.</span>{' '}
            Official results still use <span className="font-bold">{label(configuredMode)}</span>. Nothing is saved until you confirm.
          </p>
          <button
            type="button"
            onClick={onMakeOfficial}
            disabled={confirming || switching}
            className="shrink-0 self-start sm:self-auto text-xs font-semibold px-3 py-1.5 rounded-sm border border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-colors disabled:opacity-50"
          >
            Set {label(displayMode)} as official
          </button>
        </div>
      )}
    </div>
  );
}

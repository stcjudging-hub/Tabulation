import { Spinner, InlineLoader } from '../../../components/ui/Loading';

// Page toolbar: Average / Rank Sum segmented control + page-level actions.
// `value` is what the admin picked; `displayMode` is what the tables currently
// show. They differ only while a request is in flight. Extra actions (export,
// refresh) are passed as children so they sit in the same row.
const OPTIONS = [
  { id: 'average', label: 'Average' },
  { id: 'rank',    label: 'Rank Sum' },
];

export default function CalculationSwitch({
  value, displayMode, configuredMode, isOfficial, switching, error, confirming,
  onChange, onMakeOfficial, onCancelPreview, onOpenAgreement, notice, children,
}) {
  const label = (m) => (m === 'rank' ? 'Rank Sum' : 'Average');

  const onKeyDown = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    onChange(value === 'rank' ? 'average' : 'rank');
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="text-sm font-medium text-[var(--text2)]" id="calc-method-label">Calculation method</span>
          <div
            role="radiogroup"
            aria-labelledby="calc-method-label"
            aria-busy={switching}
            onKeyDown={onKeyDown}
            title="Switch between calculation methods without changing submitted scores."
            className="inline-flex shrink-0 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface2)] p-0.5"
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
                  className={`inline-flex items-center gap-1.5 min-h-[34px] px-4 rounded-[calc(var(--radius)-2px)] text-sm font-medium transition-colors disabled:cursor-wait ${
                    active
                      ? 'bg-[var(--accent)] text-white shadow-[var(--shadow-sm)]'
                      : 'text-[var(--text2)] hover:bg-[var(--accent-lt)]'
                  }`}
                >
                  {o.label}
                  {active && switching && <Spinner size="xs" className="!border-white/40 !border-t-white" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onOpenAgreement && (
            <button
              type="button"
              onClick={onOpenAgreement}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-sm font-medium text-[var(--accent)] hover:bg-[var(--accent-lt)] transition-colors"
            >
              Judge Agreement
            </button>
          )}
          {children}
        </div>
      </div>

      {switching && <InlineLoader label="Updating results… showing the previous method until ready" />}

      {notice && (
        <p role="status" className="text-sm text-[var(--green)] bg-[var(--green-lt)] border border-[var(--accent-bd)] rounded-[var(--radius)] px-3 py-2">
          {notice}
        </p>
      )}

      {error && (
        <p role="alert" className="text-sm text-[var(--red-strong)] bg-[var(--red-lt)] border border-[var(--red-bd)] rounded-[var(--radius)] px-3 py-2">
          {error}
        </p>
      )}

      {!isOfficial && displayMode && (
        <div role="status" className="bg-[var(--amber-lt)] border border-[var(--amber-bd)] rounded-[var(--radius)] px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-sm text-[var(--text1)]">
            <span className="font-semibold">Preview: {label(displayMode)}.</span>{' '}
            Official results still use <span className="font-semibold">{label(configuredMode)}</span>. Nothing is saved until you confirm.
          </p>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={onCancelPreview}
              disabled={confirming || switching}
              className="text-sm font-medium px-3 min-h-[34px] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--text2)] hover:bg-[var(--surface2)] transition-colors disabled:opacity-50"
            >
              Cancel preview
            </button>
            <button
              type="button"
              onClick={onMakeOfficial}
              disabled={confirming || switching}
              className="inline-flex items-center gap-1.5 text-sm font-medium px-3 min-h-[34px] rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--accent)] text-white hover:bg-[var(--accent-mid)] transition-colors disabled:opacity-50"
            >
              {confirming && <Spinner size="xs" className="!border-white/40 !border-t-white" />}
              Apply Calculation Method
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

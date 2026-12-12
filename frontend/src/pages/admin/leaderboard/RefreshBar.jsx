import { Spinner } from '../../../components/ui/Loading';

// Refresh button + "last updated" text. Existing data stays on screen while
// refreshing; only the button shows a spinner.
export default function RefreshBar({ onRefresh, lastRefresh, refreshing = false }) {
  return (
    <div className="flex items-center gap-3">
      {lastRefresh && (
        <span className="hidden text-xs text-[var(--text3)] sm:inline">
          Updated {lastRefresh.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </span>
      )}
      <button
        type="button"
        onClick={onRefresh}
        disabled={refreshing}
        aria-busy={refreshing}
        className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-sm font-medium text-[var(--text1)] hover:bg-[var(--accent-lt)] transition-colors disabled:opacity-60 disabled:cursor-wait"
      >
        {refreshing ? (
          <Spinner size="sm" />
        ) : (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-3-6.7L21 8" /><path d="M21 3v5h-5" />
          </svg>
        )}
        {refreshing ? 'Refreshing…' : 'Refresh'}
      </button>
    </div>
  );
}

import { useState } from 'react';
import apiClient from '../../../services/api';
import { Spinner } from '../../../components/ui/Loading';

const SparkIcon = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
  </svg>
);

const Chip = ({ tone = 'default', children }) => {
  const tones = {
    default: 'bg-[var(--surface2)] text-[var(--text2)] border-[var(--border)]',
    good:    'bg-[var(--accent-lt)] text-[var(--accent)] border-[var(--accent-bd)]',
    warn:    'bg-[#fff7ed] text-[#b45309] border-[#fed7aa]',
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
};

// ── AI results summary ───────────────────────────────────────────────────────
// Generates a plain-language report from the computed standings on demand.
// The backend computes all facts (winners, margin, ties, inconsistent judges)
// and only asks the LLM to narrate them, so nothing here is fabricated.
export default function AiResultsSummary({ mode, snapshot }) {
  const [loading, setLoading] = useState(false);
  const [report, setReport]   = useState(null);
  const [error, setError]     = useState('');
  const [at, setAt]           = useState(null);

  const generate = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await apiClient.post('/results-summary', { mode });
      if (!res?.summary) throw new Error('The AI returned an empty summary.');
      setReport(res);
      setAt(new Date());
    } catch (err) {
      setError(err.message || 'Could not generate the summary.');
    } finally {
      setLoading(false);
    }
  };

  const facts = report?.facts || {};
  const label = (m) => (m === 'rank' ? 'Rank Sum' : 'Average');
  // A summary describes ONE result set; flag it when the page now shows another.
  const outdated = !!report && (
    (report.mode && mode && report.mode !== mode) ||
    (report.snapshot && snapshot && report.snapshot !== snapshot)
  );
  const hasIssues = (facts.inconsistent?.judgeOutliers?.length || 0) > 0
    || (facts.inconsistent?.judgeBias?.length || 0) > 0;

  return (
    <section className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden shadow-[var(--shadow-sm)]">
      <div className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 flex-wrap">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-[var(--text1)]">AI Results Summary</h2>
          <p className="text-sm text-[var(--text3)]">Generate a summary of the competition results.</p>
        </div>
        <button
          type="button"
          onClick={generate}
          disabled={loading}
          aria-busy={loading}
          className="shrink-0 inline-flex items-center gap-2 min-h-[36px] px-4 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--accent)] text-sm font-medium text-white hover:bg-[var(--accent-mid)] transition-colors disabled:opacity-70 disabled:cursor-wait"
        >
          {loading && <Spinner size="sm" className="!border-white/40 !border-t-white" />}
          {loading ? 'Generating summary…' : report ? 'Regenerate' : 'Generate Summary'}
        </button>
      </div>

      {error && (
        <div role="alert" className="px-4 sm:px-5 py-3 text-sm text-[var(--red-strong)] bg-[var(--red-lt)] border-t border-[var(--red-bd)] flex items-center justify-between gap-3 flex-wrap">
          <span>{error}</span>
          <button type="button" onClick={generate} disabled={loading} className="font-medium underline underline-offset-2 disabled:opacity-60">Retry</button>
        </div>
      )}

      {report && (
        <div className="px-4 sm:px-5 py-4 border-t border-[var(--border)] flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface2)] px-2.5 py-1 font-medium text-[var(--text2)]">
              {label(report.mode)}{report.isOfficial === false ? ' (preview)' : ' (official)'}
            </span>
            {outdated && (
              <span role="status" className="rounded-full border border-[var(--amber-bd)] bg-[var(--amber-lt)] px-2.5 py-1 font-medium text-[var(--amber)]">
                Outdated: results changed since this was generated. Regenerate to update.
              </span>
            )}
          </div>
          <p className="text-sm leading-relaxed text-[var(--text1)] whitespace-pre-wrap">{report.summary}</p>

          <div className="flex flex-wrap gap-2 pt-1">
            {(facts.winners || []).map((w) => (
              <Chip key={`w-${w.name}`} tone="good">Winner: {w.name}</Chip>
            ))}
            {facts.margin != null && (
              <Chip tone="default">Top margin: {facts.margin}</Chip>
            )}
            {(facts.ties || []).map((t, i) => (
              <Chip key={`t-${i}`} tone="default">Tie @ {t.rank}: {t.names.join(', ')}</Chip>
            ))}
            {!hasIssues && <Chip tone="good">No inconsistent scoring detected</Chip>}
            {(facts.inconsistent?.judgeBias || []).map((b, i) => (
              <Chip key={`jb-${i}`} tone="warn">
                Judge {b.judgeId} averaged {b.average} ({b.direction} vs panel {b.panelAverage})
              </Chip>
            ))}
            {(facts.inconsistent?.judgeOutliers || []).map((o, i) => (
              <Chip key={`jo-${i}`} tone="warn">
                Judge {o.judgeId} on {o.contestant}: {o.score} ({o.direction} than peers ~{o.peerAverage})
              </Chip>
            ))}
          </div>

          {at && (
            <div className="text-xs text-[var(--text3)]">
              Generated at {at.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })} — regenerate after new scores arrive.
            </div>
          )}
        </div>
      )}
    </section>
  );
}

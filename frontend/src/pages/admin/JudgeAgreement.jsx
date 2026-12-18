// Judge Agreement Analysis - read-only statistics (Kendall's W + per-judge Spearman).
// Shows coefficients only: no raw scores and no per-contestant ranks are ever
// requested or rendered here, and nothing on this page affects official placements.
import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../../services/api';
import { usePresence } from '../../hooks/usePresence';
import { NavBar, HeroBanner, LoadingState, ErrorState, SectionLabel } from './leaderboard/index';
import Table from '../../components/ui/Table';

// Presentation only. Thresholds, rounding, level and descriptions all come from the
// backend (report.kendall.scale / .rounded / .level) — nothing is classified here.
const LEVEL_COLORS = {
  'Very Weak': '#C0392B',
  'Weak': '#D68910',
  'Moderate': '#9AA13A',
  'Strong': '#52A675',
  'Very Strong': '#1B4332',
};

const fmt = (v, d = 2) => (typeof v === 'number' && Number.isFinite(v) ? v.toFixed(d) : '—');

function StatCard({ label, children, sub }) {
  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-sm px-4 py-3 sm:py-4 min-w-0">
      <p className="text-[10px] font-bold text-[var(--text3)] uppercase tracking-wider">{label}</p>
      <div className="mt-1 text-xl sm:text-2xl font-bold text-[var(--text1)] font-mono truncate">{children}</div>
      {sub && <p className="text-[10px] sm:text-xs text-[var(--text3)] mt-0.5">{sub}</p>}
    </div>
  );
}

// 0..1 scale: five equal agreement bands, a marker at the rounded W, and the current
// band emphasised by label weight + underline (not by color alone). W is a measure of
// ranking concordance, not a share of judges who agree.
function WScale({ scale, rounded, level }) {
  const bands = Array.isArray(scale) ? scale : [];
  const pct = typeof rounded === 'number' ? Math.max(0, Math.min(1, rounded)) * 100 : null;
  return (
    <div
      role="img"
      aria-label={pct === null
        ? "Kendall's W is unavailable"
        : `Kendall's W is ${fmt(rounded)} on a scale from 0 to 1: ${level} Agreement`}
      className="pt-1"
    >
      <div className="relative h-3 rounded-sm overflow-hidden flex gap-px">
        {bands.map((b) => (
          <div
            key={b.level}
            className="flex-1"
            style={{ background: LEVEL_COLORS[b.level], opacity: pct === null || b.level === level ? 0.95 : 0.35 }}
          />
        ))}
      </div>
      <div className="relative h-5">
        {pct !== null && (
          <span
            className="absolute -top-1 w-0.5 h-5 bg-[var(--text1)]"
            style={{ left: `calc(${pct}% - 1px)` }}
            aria-hidden="true"
          />
        )}
      </div>
      <ol className="flex text-[9px] sm:text-[10px] text-[var(--text3)]">
        {bands.map((b) => {
          const current = b.level === level;
          return (
            <li
              key={b.level}
              aria-current={current ? 'true' : undefined}
              className={`flex-1 min-w-0 pr-1 leading-tight ${current ? 'font-bold text-[var(--text1)] underline underline-offset-2' : ''}`}
            >
              <span className="block">{b.level}</span>
              <span className="block font-mono">{fmt(b.min)}–{fmt(b.max)}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// Diverging -1..+1 bar anchored at 0, so negative coefficients read correctly.
function RhoBar({ rho }) {
  if (typeof rho !== 'number') return <span className="text-[var(--text3)] text-xs">—</span>;
  const half = Math.min(1, Math.abs(rho)) * 50;
  const left = rho < 0 ? 50 - half : 50;
  return (
    <div
      role="img"
      aria-label={`Spearman correlation ${fmt(rho)} on a scale from -1 to +1`}
      className="relative h-2 w-full min-w-[120px] bg-[var(--border)] rounded-sm"
    >
      <span className="absolute inset-y-0 left-1/2 w-px bg-[var(--text3)]" aria-hidden="true" />
      <span
        className="absolute inset-y-0 rounded-sm"
        style={{ left: `${left}%`, width: `${half}%`, background: rho < 0 ? '#C0392B' : 'var(--accent-mid)' }}
      />
    </div>
  );
}

export default function JudgeAgreement() {
  usePresence('admin');
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [report, setReport] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setReport(await apiClient.get('/agreement'));
    } catch (err) {
      setError(err.message || 'Failed to load the agreement analysis.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  const k = report?.kendall;
  const ind = report?.individual;
  const empty = !report || report.judges === 0 || report.contestants === 0;
  const lowestIds = new Set(ind?.lowest || []);
  const lowestRho = (ind?.results || []).filter((r) => lowestIds.has(r.judge)).map((r) => r.rho)[0];

  const columns = [
    {
      key: 'judge', header: 'Judge',
      headerClass: 'px-3 sm:px-4 py-2.5 sm:py-3 text-left',
      cellClass: 'px-3 sm:px-4 py-2.5 sm:py-3 font-bold text-[var(--text1)] whitespace-nowrap',
      render: (r) => `Judge ${r.judge}`,
    },
    {
      key: 'rho', header: 'Spearman ρ',
      headerClass: 'px-3 sm:px-4 py-2.5 sm:py-3 text-right',
      cellClass: 'px-3 sm:px-4 py-2.5 sm:py-3 text-right font-mono font-bold text-[var(--accent-mid)]',
      render: (r) => fmt(r.rho),
    },
    {
      key: 'bar', header: 'Scale −1 → +1',
      headerClass: 'px-3 sm:px-4 py-2.5 sm:py-3 text-left w-[28%]',
      cellClass: 'px-3 sm:px-4 py-2.5 sm:py-3',
      render: (r) => <RhoBar rho={r.rho} />,
    },
    {
      key: 'direction', header: 'Direction',
      headerClass: 'px-3 sm:px-4 py-2.5 sm:py-3 text-left',
      cellClass: 'px-3 sm:px-4 py-2.5 sm:py-3 text-xs',
      render: (r) => (r.status === 'ok' ? `${r.direction} correlation` : <span className="text-[var(--text3)]">Not available</span>),
    },
    {
      key: 'flag', header: 'Note',
      headerClass: 'px-3 sm:px-4 py-2.5 sm:py-3 text-left',
      cellClass: 'px-3 sm:px-4 py-2.5 sm:py-3 text-xs',
      render: (r) => {
        if (r.status !== 'ok') return <span className="text-[var(--text3)]">{r.reason || 'Unavailable'}</span>;
        return lowestIds.has(r.judge)
          ? <span className="inline-block font-bold px-1.5 py-0.5 rounded bg-[var(--amber-lt)] text-[var(--amber)]">Lowest agreement</span>
          : null;
      },
    },
  ];

  return (
    <div className="bg-[var(--bg)] min-h-screen font-['Inter',sans-serif] text-[var(--text1)]">
      <NavBar />
      <HeroBanner
        contestName={report?.contestName || 'Competition'}
        subtitle="Judge Agreement Analysis · Admin View"
      />

      <div className="max-w-5xl xl:max-w-[1440px] 2xl:max-w-[1920px] mx-auto px-4 sm:px-8 py-6 sm:py-10 space-y-6 sm:space-y-8">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => navigate('/admin/leaderboard')}
            className="text-xs font-semibold text-[var(--text2)] hover:text-[var(--text1)] border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--surface)] px-3 py-1.5 rounded-sm"
          >
            ← Back to Final Results
          </button>
          <button
            type="button"
            onClick={load}
            className="text-xs font-semibold text-[var(--accent)] border border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white px-3 py-1.5 rounded-sm transition-colors"
          >
            Refresh
          </button>
        </div>

        {empty ? (
          <div className="bg-[var(--surface)] border border-[var(--border)] rounded-sm px-4 py-10 text-center text-sm text-[var(--text3)]">
            No scores have been submitted yet, so there is nothing to analyze.
          </div>
        ) : (
          <>
            <section aria-labelledby="agreement-summary">
              <div className="mb-3"><SectionLabel number="01" label="Overall Agreement (Kendall's W)" /></div>
              <h2 id="agreement-summary" className="sr-only">Overall agreement</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <StatCard label="Kendall's W" sub={k.status === 'ok' ? (k.hasTies ? 'Rounded to 2 decimals · tie-corrected' : 'Rounded to 2 decimals') : undefined}>
                  {k.status === 'ok' ? fmt(k.rounded) : 'Unavailable'}
                </StatCard>
                <StatCard label="Agreement level">
                  <span className="block whitespace-normal leading-tight text-base sm:text-xl">{k.status === 'ok' ? k.label : '—'}</span>
                </StatCard>
                <StatCard label="Eligible judges">{report.judges}</StatCard>
                <StatCard label="Eligible contestants" sub={report.excludedContestants > 0 ? `${report.excludedContestants} excluded (not scored by every judge)` : undefined}>
                  {report.contestants}
                </StatCard>
              </div>

              <div className="mt-3 sm:mt-4 bg-[var(--surface)] border border-[var(--border)] rounded-sm px-4 sm:px-6 py-4">
                <WScale
                  scale={k.scale}
                  rounded={k.status === 'ok' ? k.rounded : null}
                  level={k.status === 'ok' ? k.level : null}
                />
                <p role="status" className="text-xs sm:text-sm text-[var(--text2)] mt-3 leading-relaxed">
                  {k.status === 'ok'
                    ? k.description
                    : (k.reason || 'Analysis unavailable.')}
                </p>
              </div>
            </section>

            <section aria-labelledby="agreement-judges">
              <div className="mb-3"><SectionLabel number="02" label="Individual Judge Agreement (Spearman)" /></div>
              <h2 id="agreement-judges" className="sr-only">Individual judge agreement</h2>
              {ind.status !== 'ok' && ind.reason && (
                <p role="status" className="text-xs text-[var(--text2)] bg-[var(--surface)] border border-[var(--border)] rounded-sm px-3 py-2 mb-3">
                  {ind.reason}
                </p>
              )}
              <Table
                id="table-agreement"
                columns={columns}
                rows={ind.results}
                rowKey={(r) => r.judge}
                minWidth={640}
                emptyMessage="No judges to compare."
              />
              {ind.status === 'ok' && typeof lowestRho === 'number' && (
                <p className="text-[10px] sm:text-xs text-[var(--text3)] mt-2">
                  The lowest coefficient is only a relative comparison between judges; it does not by itself indicate bias.
                </p>
              )}
            </section>

            <section className="bg-[var(--surface)] border border-[var(--border)] rounded-sm px-4 sm:px-6 py-4 text-xs sm:text-sm text-[var(--text2)] leading-relaxed">
              <p>
                Kendall's W measures the overall consistency of contestant rankings among judges. Individual agreement
                coefficients compare each judge's rankings with the combined rankings of the remaining judges. These
                statistics support institutional review and do not independently establish bias or misconduct. They do not
                change scores or official placements.
              </p>
              <p className="mt-2 text-[10px] sm:text-xs text-[var(--text3)]">
                Kendall's W ranges from 0 to 1. It is rounded to two decimals (half-up) before its agreement level is
                assigned. The five-level scale is adapted from the Landis &amp; Koch (1977) benchmarks, which were published for
                kappa-type statistics; it is one commonly used interpretation of W, not the only one. W measures agreement,
                not fairness: high agreement does not prove the result is accurate, and low agreement does not show that any
                judge is biased.
              </p>
              <p className="mt-2 text-[10px] sm:text-xs text-[var(--text3)]">
                Spearman ρ ranges from −1 (opposite order) to +1 (identical order) and is a separate measure, so the Kendall
                scale is not applied to it.
              </p>
            </section>
          </>
        )}
      </div>
    </div>
  );
}

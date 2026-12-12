// Current competition + institution, read-only. The system has one competition
// per institution, so there is nothing to switch; this is context, not a menu.
export default function CompetitionContext({ contestName, institutionName }) {
  const name = (contestName || '').trim();
  const inst = (institutionName || '').trim();
  if (!name && !inst) return null;
  return (
    <div className="mx-3 mt-3 rounded-md border border-[var(--border)] bg-[var(--surface2)] px-3 py-2">
      <div className="text-[11px] text-[var(--text3)]">Current competition</div>
      <div className="truncate text-[13px] font-medium text-[var(--text1)]" title={name || undefined}>
        {name || 'Not set'}
      </div>
      {inst && (
        <div className="truncate text-[11px] text-[var(--text3)]" title={inst}>{inst}</div>
      )}
    </div>
  );
}

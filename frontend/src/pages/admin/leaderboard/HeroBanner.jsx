// Compact page header: the competition name is the primary focus.
export default function HeroBanner({ contestName, isRankMode, subtitle, logo }) {
  const sub = subtitle ?? (isRankMode ? 'Rank-Based Scoring' : 'Average-Based Scoring');
  return (
    <header className="bg-[var(--surface)] border-b border-[var(--border)]">
      <div className="mx-auto flex max-w-5xl xl:max-w-[1440px] 2xl:max-w-[1920px] 3xl:max-w-[2560px] 4xl:max-w-[3200px] items-center gap-4 px-4 sm:px-8 py-5 sm:py-6">
        {logo && (
          <img
            src={logo}
            alt=""
            loading="lazy"
            className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-[var(--radius)] border border-[var(--border)] bg-white object-contain"
          />
        )}
        <div className="min-w-0">
          <h1 className="break-words text-2xl sm:text-3xl font-semibold leading-tight tracking-tight text-[var(--text1)]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            {contestName || 'Competition Results'}
          </h1>
          <p className="mt-1 text-sm text-[var(--text3)]">{sub}</p>
        </div>
      </div>
    </header>
  );
}

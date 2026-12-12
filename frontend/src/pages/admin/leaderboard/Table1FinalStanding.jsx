import {SectionLabel,ExportButton,FullscreenIcon, getMedalClass, getOrdinal} from './index'
import { formatRank, medalIndex } from '../../../utils/ranks'
import Table from '../../../components/ui/Table'

// Primary result section. Display only: ranks, ties and scores come from the server.
export default function Table1FinalStandings({ standings, isRankMode, onFullscreen, onCSV, onPNG, onXLSX }) {
  const columns = [
    {
      key: 'rank',
      header: 'Rank',
      headerClass: 'px-3 sm:px-5 py-3 text-center w-16 sm:w-24',
      cellClass: 'px-3 sm:px-5 py-3 text-center',
      render: (c, idx) => (
        <div className={`h-8 w-8 rounded-[var(--radius)] flex items-center justify-center font-semibold tabular-nums text-sm mx-auto ${getMedalClass(medalIndex(c.rank ?? idx + 1))}`}>
          {formatRank(c.rank ?? idx + 1)}
        </div>
      ),
    },
    {
      key: 'name',
      header: 'Contestant',
      headerClass: 'px-3 sm:px-5 py-3 text-left',
      cellClass: 'px-3 sm:px-5 py-3 min-w-[160px]',
      render: (c, idx) => {
        const rank = c.rank ?? idx + 1;
        return (
          <div>
            <div className="font-medium text-[var(--text1)] text-base leading-snug break-words">{c.name}</div>
            {c.tied && (
              <div className="text-xs font-medium text-[var(--text3)] mt-0.5">
                Tied for {getOrdinal(rank)} place
              </div>
            )}
            {c.tie_break && (
              <div className="text-xs text-[var(--text3)] mt-0.5">{c.tie_break}</div>
            )}
          </div>
        );
      },
    },
    {
      key: 'score',
      header: isRankMode ? 'Rank Sum' : 'Final Average',
      headerClass: 'px-3 sm:px-5 py-3 text-right',
      cellClass: 'px-3 sm:px-5 py-3 text-right',
      render: (c, idx) => (
        <span className={`font-mono tabular-nums font-medium text-base ${medalIndex(c.rank ?? idx + 1) === 0 ? 'text-[var(--accent-mid)]' : 'text-[var(--text1)]'}`}>
          {isRankMode ? c.total_rank : parseFloat(c.final_score).toFixed(2)}
        </span>
      ),
    },
  ];

  return (
    <section aria-labelledby="standings-heading">
      <div className="flex items-start justify-between mb-3 gap-3 flex-wrap">
        <SectionLabel
          id="standings-heading"
          label="Official Final Standings"
          count={`${standings.length} contestant${standings.length !== 1 ? 's' : ''}`}
          description={isRankMode ? 'Ranked by rank sum. Lowest total wins.' : 'Ranked by average score. Highest average wins.'}
        />
        <div className="flex items-center gap-2 shrink-0">
          <ExportButton
            onExport={(key) => {
              if (key === 'csv') onCSV?.();
              else if (key === 'png') onPNG?.();
              else if (key === 'xlsx') onXLSX?.();
            }}
          />
          <button
            type="button"
            onClick={onFullscreen}
            aria-label="Open fullscreen standings"
            title="Fullscreen"
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-sm font-medium text-[var(--text1)] hover:bg-[var(--accent-lt)] transition-colors"
          >
            <FullscreenIcon />
            <span className="hidden sm:inline">Fullscreen</span>
          </button>
        </div>
      </div>

      <Table
        id="table-standings"
        columns={columns}
        rows={standings}
        rowKey={(c) => c.id ?? c.name}
        minWidth="320px"
        emptyMessage="No scores submitted yet."
        rowClassName={(c, idx) => (medalIndex(c.rank ?? idx + 1) === 0 ? 'bg-[var(--amber-lt)] hover:bg-[var(--amber-lt)]' : '')}
      />
    </section>
  );
}

import {SectionLabel,ExportButton,getMedalClass} from './index'
import { formatRank, medalIndex } from '../../../utils/ranks'
import Table from '../../../components/ui/Table'

// Display only: judge columns are generated from `judgeIds`, so any number of
// judges/contestants works. The table scrolls inside its own container.
export default function Table2JudgeSummary({ standings, judgeIds, isRankMode, getJudgeScore, getJudgeRank, onCSV, onPNG, onXLSX }) {
  const judgeColumns = judgeIds.map((judgeId) => ({
    key: `judge-${judgeId}`,
    header: `Judge ${judgeId}`,
    headerClass: 'px-3 sm:px-4 py-3 text-right min-w-[88px]',
    cellClass: 'px-3 sm:px-4 py-3 text-right',
    render: (c) => {
      // Rank Sum shows each judge's RANK only - raw scores are never rendered.
      if (isRankMode) {
        const rankPos = getJudgeRank(c.name, judgeId);
        return rankPos !== null
          ? <span className="font-mono tabular-nums text-base font-medium text-[var(--text1)]">{formatRank(rankPos)}</span>
          : <span className="text-[var(--text3)] font-mono text-base" aria-label="No score">—</span>;
      }
      const score = getJudgeScore(c.name, judgeId);
      return score !== null
        ? <span className="font-mono tabular-nums text-base text-[var(--text1)]">{score.toFixed(2)}</span>
        : <span className="text-[var(--text3)] font-mono text-base" aria-label="No score">—</span>;
    },
  }));

  const columns = [
    {
      key: 'place',
      header: 'Place',
      headerClass: 'px-3 sm:px-4 py-3 text-center w-16',
      cellClass: 'px-3 sm:px-4 py-3 text-center',
      render: (c, idx) => (
        <div className={`h-7 w-7 rounded-[var(--radius)] flex items-center justify-center font-semibold tabular-nums text-sm mx-auto ${getMedalClass(medalIndex(c.rank ?? idx + 1))}`}>
          {formatRank(c.rank ?? idx + 1)}
        </div>
      ),
    },
    {
      key: 'name',
      header: 'Contestant',
      headerClass: 'px-3 sm:px-4 py-3 text-left min-w-[160px]',
      cellClass: 'px-3 sm:px-4 py-3 font-medium text-[var(--text1)] text-base min-w-[160px]',
      value: (c) => c.name,
    },
    ...judgeColumns,
    {
      key: 'final',
      header: isRankMode ? 'Rank Sum' : 'Final Avg',
      headerClass: 'px-3 sm:px-4 py-3 text-right min-w-[96px]',
      cellClass: 'px-3 sm:px-4 py-3 text-right font-mono tabular-nums font-medium text-[var(--accent-mid)] text-base',
      render: (c) => (isRankMode ? c.total_rank : parseFloat(c.final_score).toFixed(2)),
    },
  ];

  return (
    <section aria-labelledby="summary-heading">
      <div className="flex items-start justify-between mb-3 gap-3 flex-wrap">
        <SectionLabel
          id="summary-heading"
          label="Judge Summary"
          description={isRankMode
            ? 'Rank each judge gave each contestant. The last column is the sum of those ranks.'
            : 'Score each judge gave each contestant. The last column is the average.'}
        />
        <ExportButton
          onExport={(key) => {
            if (key === 'csv') onCSV?.();
            else if (key === 'png') onPNG?.();
            else if (key === 'xlsx') onXLSX?.();
          }}
        />
      </div>

      <Table
        id="table-summary"
        columns={columns}
        rows={standings}
        rowKey={(c) => c.name}
        minWidth={Math.max(380, 280 + Math.max(judgeIds.length, 1) * 96)}
        emptyMessage="No scores submitted yet."
        rowClassName={(c, idx) => (medalIndex(c.rank ?? idx + 1) === 0 ? 'bg-[var(--amber-lt)] hover:bg-[var(--amber-lt)]' : '')}
      />
    </section>
  );
}

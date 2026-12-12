import { formatRank } from '../../../utils/ranks'

// One judge's own ranking/scores. Judge label is the actual judge id from the DB.
export default function SingleJudgeCard({ judgeId, scores, isRankMode = false }) {
  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden shadow-[var(--shadow-sm)]">
      <h3 className="px-4 py-3 text-lg font-semibold text-[var(--text1)] border-b border-[var(--border)] bg-[var(--surface2)]">
        Judge {judgeId}
      </h3>
      <div className="overflow-x-auto max-h-[420px] overflow-y-auto">
        <table className="w-full text-base">
          <thead className="bg-[var(--accent)] text-white sticky top-0">
            <tr>
              <th scope="col" className="px-3 py-2.5 text-center w-14 text-sm font-medium">Rank</th>
              <th scope="col" className="px-3 py-2.5 text-left text-sm font-medium">Contestant</th>
              {!isRankMode && (
                <th scope="col" className="px-3 py-2.5 text-right text-sm font-medium">Total</th>
              )}
            </tr>
          </thead>
          <tbody>
            {scores.length === 0 ? (
              <tr>
                <td colSpan={isRankMode ? 2 : 3} className="px-3 py-5 text-center text-[var(--text3)] text-base">
                  No scores from Judge {judgeId} yet.
                </td>
              </tr>
            ) : scores.map((row, rIdx) => (
              <tr key={row.name} className="border-b border-[var(--border)] last:border-b-0 hover:bg-[var(--accent-lt)] transition-colors">
                <td className="px-3 py-2.5 text-center font-mono tabular-nums text-base text-[var(--text2)]">
                  {formatRank(row.rank ?? rIdx + 1)}
                </td>
                <td className="px-3 py-2.5 font-medium text-[var(--text1)] break-words">{row.name}</td>
                {!isRankMode && (
                  <td className="px-3 py-2.5 text-right font-mono tabular-nums text-[var(--text1)]">
                    {parseFloat(row.total).toFixed(2)}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import {SectionLabel,ExportButton,SingleJudgeCard} from './index'
export default function Table3JudgeBreakdowns({ judgeIds, judgeScores, isRankMode = false, onCSV, onPNG, onXLSX }) {
  return (
    <section aria-labelledby="breakdowns-heading">
      <div className="flex items-start justify-between mb-3 gap-3 flex-wrap">
        <SectionLabel
          id="breakdowns-heading"
          label="Individual Judge Breakdowns"
          description={isRankMode ? "Each judge's own ranking." : "Each judge's total score per contestant."}
        />
        <ExportButton
          onExport={(key) => {
            if (key === 'csv') onCSV?.();
            else if (key === 'png') onPNG?.();
            else if (key === 'xlsx') onXLSX?.();
          }}
        />
      </div>
      <div id="table-judges" className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))] items-start">
        {judgeIds.map((judgeId) => {
          // Order by the judge's own rank (works whether or not totals are present).
          const scores = [...(judgeScores[judgeId] || [])].sort(
            (a, b) => (Number(a.rank) - Number(b.rank)) || String(a.name).localeCompare(String(b.name))
          );
          return (
            <SingleJudgeCard
              key={judgeId}
              judgeId={judgeId}
              scores={scores}
              isRankMode={isRankMode}
            />
          );
        })}
      </div>
    </section>
  );
}

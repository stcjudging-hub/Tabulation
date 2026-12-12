import { ConfirmationDialog, InlineAlert, SummaryRow, SummaryList } from '../../../components/ui';

const judgeLabel = (judge) => {
  if (!judge) return '—';
  return /^judge\b/i.test(String(judge)) ? String(judge) : `Judge ${judge}`;
};

/**
 * Confirmation step before a judge's score sheet is submitted. Presentation
 * only: every value is passed in from the live scoring state, and the
 * submit/validation logic stays in useJudgeSystem.
 */
export default function SubmitConfirmModal({
  isOpen,
  onConfirm,
  onCancel,
  judge,
  contestName,
  contestantCount = 0,
  criteriaCount = 0,
  completedCount = 0,
  totalCount = 0,
  submitting = false,
  error = '',
}) {
  // Never claim a sheet is complete when it isn't.
  const incomplete = totalCount > 0 && completedCount < totalCount;

  return (
    <ConfirmationDialog
      isOpen={isOpen}
      title="Confirm Score Submission"
      description="Review your scoring information before submitting your scores."
      confirmLabel="Submit Scores"
      cancelLabel="Cancel"
      loading={submitting}
      loadingLabel="Submitting…"
      confirmDisabled={incomplete}
      error={error}
      onConfirm={onConfirm}
      onCancel={onCancel}
    >
      <SummaryList>
        <SummaryRow label="Judge">{judgeLabel(judge)}</SummaryRow>
        <SummaryRow label="Competition">{contestName || '—'}</SummaryRow>
        <SummaryRow label="Contestants">{contestantCount}</SummaryRow>
        <SummaryRow label="Criteria">{criteriaCount}</SummaryRow>
        <SummaryRow label="Completed Scores">{completedCount} of {totalCount}</SummaryRow>
      </SummaryList>

      {incomplete ? (
        <InlineAlert tone="warning">
          {totalCount - completedCount} score{totalCount - completedCount === 1 ? ' is' : 's are'} still missing.
          Close this dialog and complete the sheet first.
        </InlineAlert>
      ) : (
        <p className="m-0 text-[13px] leading-relaxed text-[var(--text2)]">
          Your scores will be saved to the official results and reflected on the leaderboard.
        </p>
      )}
    </ConfirmationDialog>
  );
}

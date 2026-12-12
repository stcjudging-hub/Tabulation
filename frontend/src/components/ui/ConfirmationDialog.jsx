import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import Button from './Button';
import InlineAlert from './InlineAlert';

const FOCUSABLE = 'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Compact, accessible confirmation dialog. Pure presentation — the caller owns
 * all business logic (validation, submitting, API calls).
 *
 *   title / description   header copy
 *   children              body (e.g. a SummaryList)
 *   error                 inline error message; dialog stays open for a retry
 *   loading               confirm button shows a spinner + loadingLabel; Cancel,
 *                         Escape and backdrop clicks are blocked meanwhile
 *   confirmDisabled       disables confirm without the loading state
 *
 * Focus moves into the dialog on open, is trapped inside, and returns to the
 * element that opened it on close. Background scrolling is locked while open.
 */
export default function ConfirmationDialog({
  isOpen,
  title,
  description,
  children,
  error,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  loading = false,
  loadingLabel = 'Submitting…',
  confirmDisabled = false,
  onConfirm,
  onCancel,
}) {
  const titleId = useId();
  const descId = useId();
  const dialogRef = useRef(null);
  const cancelRef = useRef(onCancel);
  const loadingRef = useRef(loading);
  useEffect(() => { cancelRef.current = onCancel; loadingRef.current = loading; });

  useEffect(() => {
    if (!isOpen) return undefined;
    const opener = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (!loadingRef.current) { e.preventDefault(); cancelRef.current?.(); }
        return;
      }
      if (e.key !== 'Tab') return;
      const els = dialogRef.current?.querySelectorAll(FOCUSABLE);
      if (!els?.length) { e.preventDefault(); return; }
      const first = els[0];
      const last = els[els.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === dialogRef.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      if (opener instanceof HTMLElement && document.contains(opener)) opener.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto p-4">
      <div
        className="absolute inset-0 bg-[#14201A]/60"
        aria-hidden="true"
        onClick={() => { if (!loading) onCancel?.(); }}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        aria-busy={loading || undefined}
        tabIndex={-1}
        className="modal-in relative my-auto w-full max-w-[480px] rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-md)] outline-none sm:p-6"
      >
        <header>
          <h2 id={titleId} className="m-0 text-[19px] font-semibold leading-snug text-[var(--text1)]">{title}</h2>
          {description && (
            <p id={descId} className="m-0 mt-1 text-[13.5px] leading-relaxed text-[var(--text2)]">{description}</p>
          )}
        </header>

        <div className="mt-4 space-y-4">
          {children}
          {error && <InlineAlert tone="error">{error}</InlineAlert>}
        </div>

        <footer className="mt-5 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={onCancel} disabled={loading} className="min-h-[42px] px-5">
            {cancelLabel}
          </Button>
          <Button
            variant="primary"
            onClick={onConfirm}
            loading={loading}
            loadingText={loadingLabel}
            disabled={confirmDisabled}
            className="min-h-[42px] px-5"
          >
            {confirmLabel}
          </Button>
        </footer>
      </div>
    </div>,
    document.body
  );
}

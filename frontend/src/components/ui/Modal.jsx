import { useEffect, useId, useRef } from 'react';
import { AlertTriangle, Info, X } from 'lucide-react';

export const Modal = ({ isOpen, title, message, onConfirm, onCancel, type = 'danger', confirmLabel, cancelLabel = 'Cancel' }) => {
  const titleId = useId();
  const descId = useId();
  const dialogRef = useRef(null);
  const cancelRef = useRef(onCancel);
  useEffect(() => { cancelRef.current = onCancel; });

  // Escape closes; focus moves into the dialog and returns to the opener.
  // Depends only on isOpen so an inline onCancel can't re-run it mid-session.
  useEffect(() => {
    if (!isOpen) return undefined;
    const opener = document.activeElement;
    dialogRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') cancelRef.current?.(); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#14201A]/60 backdrop-blur-sm" onClick={onCancel} aria-hidden="true" />
      <div
        ref={dialogRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        tabIndex={-1}
        className="modal-in relative w-full max-w-md overflow-hidden rounded-[var(--radius-lg)] bg-[var(--surface)] p-5 sm:p-6 shadow-[var(--shadow-md)] border border-[var(--border)] outline-none"
      >
        <button onClick={onCancel} aria-label="Close dialog" className="absolute right-3 top-3 grid place-items-center w-9 h-9 rounded-[var(--radius)] text-[var(--text3)] hover:text-[var(--text1)] hover:bg-[var(--surface2)] transition-colors">
          <X size={18} />
        </button>
        <div className="flex items-start gap-4 pr-8">
          <div className={`flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-[var(--radius)] ${type === 'danger' ? 'bg-[var(--red-lt)] text-[var(--red)]' : 'bg-[var(--accent-lt)] text-[var(--accent)]'}`}>
            {type === 'danger' ? <AlertTriangle size={22} aria-hidden="true" /> : <Info size={22} aria-hidden="true" />}
          </div>
          <div className="flex-1 min-w-0">
            <h3 id={titleId} className="text-lg sm:text-xl font-bold text-[var(--text1)] leading-snug heading-serif">{title}</h3>
            <p id={descId} className="mt-2 text-sm leading-relaxed text-[var(--text2)]">{message}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
          <button onClick={onCancel} className="min-h-[40px] px-5 text-sm font-semibold text-[var(--text2)] bg-[var(--surface2)] border border-[var(--border)] rounded-[var(--radius)] hover:bg-[var(--border)] transition-colors">
            {cancelLabel}
          </button>
          <button onClick={onConfirm} className={`min-h-[40px] px-5 text-sm font-semibold text-white rounded-[var(--radius)] transition-colors ${type === 'danger' ? 'bg-[var(--red)] hover:opacity-90' : 'bg-[var(--accent)] hover:bg-[var(--accent-mid)]'}`}>
            {confirmLabel ?? (type === 'danger' ? 'Confirm Reset' : 'Confirm')}
          </button>
        </div>
      </div>
    </div>
  );
};

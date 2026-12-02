import { useId } from 'react';

/**
 * Labeled input built on the .field-label / .field-input styles.
 * The label is programmatically tied to the control; errors are announced.
 */
export default function Input({
  label,
  hint,
  error,
  className = '',
  id,
  ...rest
}) {
  const autoId = useId();
  const inputId = id || autoId;
  const noteId = `${inputId}-note`;
  return (
    <div className={className}>
      {label && <label htmlFor={inputId} className="field-label">{label}</label>}
      <input
        id={inputId}
        className="field-input"
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? noteId : undefined}
        {...rest}
      />
      {(error || hint) && (
        <p id={noteId} role={error ? 'alert' : undefined} className={`text-[11px] mt-1 ${error ? 'text-[var(--red)]' : 'text-[var(--text3)]'}`}>
          {error || hint}
        </p>
      )}
    </div>
  );
}

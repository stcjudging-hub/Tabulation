import { Check } from 'lucide-react';

// Same rules as passwordPolicyError() in utils/validators.js and the backend.
const PASSWORD_RULES = [
  { id: 'len',     label: '8+ characters',     test: (p) => p.length >= 8 },
  { id: 'upper',   label: 'uppercase letter',  test: (p) => /[A-Z]/.test(p) },
];

/**
 * Concise live checklist: lists only what is still missing, in words (not just
 * colour), and switches to a check mark once every rule is met.
 */
export default function PasswordRequirements({ pw = '' }) {
  const value = String(pw ?? '');
  const missing = PASSWORD_RULES.filter((r) => !r.test(value));
  const done = value.length > 0 && missing.length === 0;

  return (
    <p aria-live="polite" className={`mt-1.5 flex items-start gap-1.5 text-xs ${done ? 'text-[#1B4332] font-medium' : 'text-[#4B5A4D]'}`}>
      {done ? (
        <><Check size={13} aria-hidden="true" className="mt-px shrink-0" /> All password requirements met</>
      ) : (
        <span>Needs: {missing.map((r) => r.label).join(', ')}</span>
      )}
    </p>
  );
}

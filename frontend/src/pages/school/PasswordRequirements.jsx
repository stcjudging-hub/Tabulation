import { Check, Circle } from 'lucide-react';

// Same rules as passwordPolicyError() in utils/validators.js and the backend.
const RULES = [
  { id: 'len',     label: 'At least 8 characters',            test: (p) => p.length >= 8 },
  { id: 'upper',   label: 'One uppercase letter (A-Z)',       test: (p) => /[A-Z]/.test(p) },
  { id: 'lower',   label: 'One lowercase letter (a-z)',       test: (p) => /[a-z]/.test(p) },
  { id: 'number',  label: 'One number (0-9)',                 test: (p) => /[0-9]/.test(p) },
  { id: 'special', label: 'One special character (!@#$%…)',   test: (p) => /[^A-Za-z0-9\s]/.test(p) },
  { id: 'space',   label: 'No spaces',                        test: (p) => !/\s/.test(p) },
];

/**
 * Live checklist shown under a password field. Each rule shows a check icon
 * and green text when met, so status never relies on color alone.
 */
export default function PasswordRequirements({ pw = '' }) {
  const value = String(pw ?? '');
  const started = value.length > 0;

  return (
    <div className="mt-2" aria-live="polite">
      <p className="text-[11px] font-semibold text-slate-500 mb-1">Password must contain:</p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5">
        {RULES.map((r) => {
          const ok = started && r.test(value);
          return (
            <li
              key={r.id}
              className={`flex items-center gap-1.5 text-[11px] ${ok ? 'text-emerald-700 font-semibold' : 'text-slate-500'}`}
            >
              {ok ? <Check size={12} aria-hidden="true" /> : <Circle size={8} aria-hidden="true" />}
              <span>{r.label}</span>
              <span className="sr-only">{ok ? ' (met)' : ' (not met yet)'}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

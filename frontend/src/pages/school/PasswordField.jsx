import { useState } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { Field, inputCls, StrengthBar, PasswordRequirements } from './index';

// Password input with show/hide toggle, strength bar and requirement checklist.
// Shared by the judge password and the administrator password.
export default function PasswordField({
  label, value, onChange, error, placeholder = 'Create a password', hint, showChecklist = true,
}) {
  const [show, setShow] = useState(false);
  return (
    <Field label={label} icon={Lock} error={error}>
      {hint && <p className="text-xs text-[#6C7A71] -mt-0.5">{hint}</p>}
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          autoComplete="new-password"
          className={`${inputCls(error)} pr-10`}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? 'Hide password' : 'Show password'}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer p-0 flex items-center text-[#6C7A71] hover:text-[#1B4332] transition-colors"
        >
          {show ? <EyeOff size={15} /> : <Eye size={15} />}
        </button>
      </div>
      {showChecklist && (<><StrengthBar pw={value} /><PasswordRequirements pw={value} /></>)}
    </Field>
  );
}

import { useState } from 'react';
import { Mail, Check, User, Lock, Eye, EyeOff } from 'lucide-react';
import { inputCls, Field, FormSection, PasswordField } from './index';

export default function AdminAccountSection({ form, setField, errors }) {
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <FormSection
      number="03"
      title="Administrator Account"
      icon={User}
      description="Create the primary administrator account for your institution's judging portal."
      last
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Administrator Name *" icon={User} error={errors.admin_name}>
          <input
            className={inputCls(errors.admin_name)}
            placeholder="e.g. Juan dela Cruz"
            autoComplete="name"
            value={form.admin_name}
            onChange={(e) => setField('admin_name', e.target.value)}
          />
        </Field>
        <Field label="Administrator Email *" icon={Mail} error={errors.admin_email}>
          <input
            className={inputCls(errors.admin_email)}
            placeholder="admin@institution.edu"
            type="email"
            autoComplete="email"
            value={form.admin_email}
            onChange={(e) => setField('admin_email', e.target.value)}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        <PasswordField
          label="Password *"
          value={form.admin_password}
          onChange={(v) => setField('admin_password', v)}
          error={errors.admin_password}
        />
        <Field label="Confirm Password *" icon={Lock} error={errors.admin_confirm}>
          <div className="relative">
            <input
              type={showConfirm ? 'text' : 'password'}
              autoComplete="new-password"
              className={`${inputCls(errors.admin_confirm)} pr-10`}
              placeholder="Re-enter password"
              value={form.admin_confirm}
              onChange={(e) => setField('admin_confirm', e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              aria-label={showConfirm ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer p-0 flex items-center text-[#6C7A71] hover:text-[#1B4332] transition-colors"
            >
              {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          {form.admin_confirm && form.admin_password === form.admin_confirm && (
            <span className="text-xs text-[#1B4332] flex items-center gap-1 mt-1">
              <Check size={11} aria-hidden="true" /> Passwords match
            </span>
          )}
        </Field>
      </div>
    </FormSection>
  );
}

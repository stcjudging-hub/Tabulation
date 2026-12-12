import { Building2, Mail, Phone, KeyRound } from 'lucide-react';
import { Field, AddressSection, inputCls, FormSection, PasswordField, InstitutionLogoUpload } from './index';

// Sections 01 (institution details + optional logo) and 02 (judge access).
// Institution name is free text: there is no predefined institution list.
export default function SchoolInfoSection({ form, setField, errors, setErrors, logoRef, handleLogo, clearLogo, loc }) {
  return (
    <>
      <FormSection number="01" title="Institution Information" icon={Building2}>
        <Field label="Institution / Organization Name *" icon={Building2} error={errors.school_name}>
          <input
            className={inputCls(errors.school_name)}
            placeholder="Enter your institution or organization name"
            maxLength={150}
            autoComplete="organization"
            value={form.school_name}
            onChange={(e) => setField('school_name', e.target.value)}
          />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Institution Email *" icon={Mail} error={errors.school_email}>
            <input
              className={inputCls(errors.school_email)}
              placeholder="info@institution.edu"
              type="email"
              autoComplete="email"
              value={form.school_email}
              onChange={(e) => setField('school_email', e.target.value)}
            />
          </Field>
          <Field label="Phone Number" icon={Phone}>
            <input
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              className={inputCls(false)}
              placeholder="+63 912 345 6789"
              value={form.school_phone}
              onChange={(e) => setField('school_phone', e.target.value)}
            />
          </Field>
        </div>

        <AddressSection loc={loc} errors={errors} setErrors={setErrors} />

        <Field label="Institution Logo (optional)">
          <InstitutionLogoUpload value={form.school_logo} onPick={handleLogo} onClear={clearLogo} inputRef={logoRef} error={errors.school_logo} />
        </Field>
      </FormSection>

      <FormSection
        number="02"
        title="Judge Access"
        icon={KeyRound}
        description="Judges will use the institution email and this password to access the judging portal."
      >
        <div className="sm:max-w-md">
          <PasswordField
            label="Judge Password *"
            value={form.judge_password}
            onChange={(v) => setField('judge_password', v)}
            error={errors.judge_password}
          />
        </div>
      </FormSection>
    </>
  );
}

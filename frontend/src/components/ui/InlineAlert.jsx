import { AlertCircle, Info } from 'lucide-react';

// Compact in-flow notice. `error` is announced immediately (role="alert");
// `info`/`warning` are polite status messages.
const TONES = {
  info:    { box: 'bg-[var(--surface2)] border-[var(--border)] text-[var(--text2)]', icon: Info },
  warning: { box: 'bg-[var(--gold-lt)] border-[var(--gold-bd)] text-[var(--text1)]', icon: AlertCircle },
  error:   { box: 'bg-[var(--red-lt)] border-[var(--red-bd)] text-[var(--red)]', icon: AlertCircle },
};

export default function InlineAlert({ tone = 'info', children, className = '' }) {
  const { box, icon: Icon } = TONES[tone] || TONES.info;
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-2 rounded-[var(--radius)] border px-3 py-2.5 text-[13px] leading-snug ${box} ${className}`}
    >
      <Icon size={15} strokeWidth={1.9} aria-hidden="true" className="mt-px shrink-0" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}

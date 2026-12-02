// Semantic rank chips. Tinted surface + border + strong text keeps WCAG AA
// contrast in light and dark mode (the old white-on-pastel chips did not).
// Rank is conveyed by the number itself, never by color alone.
export default function getMedalClass(idx) {
  if (idx === 0) return 'bg-[var(--gold-lt)] text-[var(--amber)] border border-[var(--gold-bd)]';
  if (idx === 1) return 'bg-[color-mix(in_srgb,var(--silver)_18%,transparent)] text-[var(--text1)] border border-[var(--silver)]';
  if (idx === 2) return 'bg-[color-mix(in_srgb,var(--bronze)_16%,transparent)] text-[var(--bronze)] border border-[var(--bronze)]';
  return 'bg-[var(--surface2)] text-[var(--text2)] border border-[var(--border)]';
}

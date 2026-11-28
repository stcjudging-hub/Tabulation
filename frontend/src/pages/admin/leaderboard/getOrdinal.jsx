export default function getOrdinal(n) {
  if (!n) return '—';
  // Midranks (e.g. 2.5) have no ordinal suffix — show the number as-is.
  if (!Number.isInteger(Number(n))) return String(parseFloat(Number(n).toFixed(2)));
  const s = ['th', 'st', 'nd', 'rd'], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

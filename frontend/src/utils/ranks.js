// frontend/src/utils/ranks.js
// Mirror of backend/utils/ranks.js — one source of truth for ranking on both
// sides of the app. See the backend file for the full algorithm description.
// The official final standings (with the criteria tie-breaker) are always
// computed on the server; these helpers are for live previews and display.
//
//   'shared'     → 1, 1, 3, 4       (competition ranking — default)
//   'midrank'    → 1, 2.5, 2.5, 4   (average of occupied positions)
//   'sequential' → 1, 2, 3, 4       (consecutive distinct positions)

const EPSILON = 1e-9;
const VALID_METHODS = new Set(['shared', 'midrank', 'sequential']);

export function numeric(v) {
  const n = typeof v === 'number' ? v : Number(v == null ? 0 : v);
  return Number.isFinite(n) ? n : 0;
}

// Values are compared at the 2-decimal precision the UI displays.
export function round2(v) {
  return Math.round((numeric(v) + Number.EPSILON) * 100) / 100;
}

export function valuesEqual(a, b) {
  return Math.abs(numeric(a) - numeric(b)) < EPSILON;
}

export function assignRanks(entries, method = 'shared') {
  if (!Array.isArray(entries) || entries.length === 0) return entries;
  const m = VALID_METHODS.has(method) ? method : 'shared';

  let i = 0;
  while (i < entries.length) {
    let j = i;
    while (j + 1 < entries.length && valuesEqual(entries[j + 1].value, entries[i].value)) {
      j += 1;
    }

    const firstPosition = i + 1;
    const lastPosition  = j + 1;

    for (let k = i; k <= j; k++) {
      if (m === 'sequential')   entries[k].rank = firstPosition + (k - i);
      else if (m === 'midrank') entries[k].rank = (firstPosition + lastPosition) / 2;
      else                      entries[k].rank = firstPosition;
    }
    i = j + 1;
  }

  return entries;
}

export function rankValues(entries, { method = 'shared', ascending = false } = {}) {
  if (!Array.isArray(entries) || entries.length === 0) return entries;
  entries.forEach((e) => { e.value = round2(e.value); });
  entries.sort((a, b) => (ascending ? a.value - b.value : b.value - a.value));
  return assignRanks(entries, method);
}

// Same rules as the backend's tieMethodsFor(): which numbering applies to the
// final standings vs. a single judge's own ranking.
export function tieMethodsFor(settings = {}) {
  const isCustom = settings.computation_type === 'custom';
  const base = isCustom ? (settings.custom_base || 'average') : (settings.computation_type || 'average');
  if (isCustom) {
    const m = VALID_METHODS.has(settings.tie_break_method) ? settings.tie_break_method : 'shared';
    return { base, final: m, judge: m };
  }
  return { base, final: 'shared', judge: base === 'rank' ? 'midrank' : 'shared' };
}

// Medal slot for a rank: 0 = gold, 1 = silver, 2 = bronze, ≥3 = none.
// Based on the RANK, not the row position, so two contestants tied for 1st
// both get gold. Midranks round down (tied for 1st–2nd → 1.5 → gold).
export function medalIndex(rank) {
  const n = numeric(rank);
  return n >= 1 ? Math.floor(n) - 1 : 99;
}

// Display helper: 1 → "1", 2.5 → "2.5", 3.333 → "3.33".
export function formatRank(r) {
  const n = Number(r);
  if (r == null || !Number.isFinite(n)) return '--';
  if (Number.isInteger(n)) return String(n);
  return String(parseFloat(n.toFixed(2)));
}

export default { assignRanks, rankValues, valuesEqual, numeric, round2, tieMethodsFor, medalIndex, formatRank };

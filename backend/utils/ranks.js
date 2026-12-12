// backend/utils/ranks.js
// Single source of truth for all ranking in the tabulation system.
// frontend/src/utils/ranks.js mirrors the pure helpers below — keep in sync.
//
// Three numbering methods for TRUE ties (ties that survive every tie-breaker):
//   'shared'     — competition ranking: every tied contestant gets the first
//                  occupied position                            → 1, 1, 3, 4
//                  (DEFAULT for the final standings)
//   'midrank'    — tied contestants share the average of the positions they
//                  occupy: (firstPosition + lastPosition) / 2   → 1, 2.5, 2.5, 4
//                  (used per judge in rank-sum mode so the sums stay fair)
//   'sequential' — tied contestants receive consecutive distinct positions
//                                                               → 1, 2, 3, 4
//
// Final standings additionally go through a CRITERIA CASCADE before any of the
// above applies: contestants equal on the main value are separated by their
// average on the highest-weight criterion, then the next-highest, and so on.
// See rankWithTieBreakers().

const HttpError = require('./http-error');

const EPSILON = 1e-9;
const VALID_METHODS = new Set(['shared', 'midrank', 'sequential']);

function numeric(v) {
  const n = typeof v === 'number' ? v : Number(v == null ? 0 : v);
  return Number.isFinite(n) ? n : 0;
}

// Round to the 2-decimal precision shown everywhere in the UI, so two values
// that are displayed identically are also ranked identically.
function round2(v) {
  return Math.round((numeric(v) + Number.EPSILON) * 100) / 100;
}

function valuesEqual(a, b) {
  return Math.abs(numeric(a) - numeric(b)) < EPSILON;
}

function normalizeMethod(method, fallback = 'shared') {
  return VALID_METHODS.has(method) ? method : fallback;
}

// Number the members of one tie group [i..j] (0-based, inclusive).
function numberGroup(entries, i, j, method) {
  const firstPosition = i + 1;
  const lastPosition  = j + 1;
  for (let k = i; k <= j; k++) {
    if (method === 'sequential')   entries[k].rank = firstPosition + (k - i);
    else if (method === 'midrank') entries[k].rank = (firstPosition + lastPosition) / 2;
    else                           entries[k].rank = firstPosition; // shared
  }
}

// Assigns a `.rank` to every entry in place. `entries` MUST already be sorted
// best → worst. Equality is judged on `.value`.
function assignRanks(entries, method = 'shared') {
  if (!Array.isArray(entries) || entries.length === 0) return entries;
  const m = normalizeMethod(method);
  let i = 0;
  while (i < entries.length) {
    let j = i;
    while (j + 1 < entries.length && valuesEqual(entries[j + 1].value, entries[i].value)) j += 1;
    numberGroup(entries, i, j, m);
    i = j + 1;
  }
  return entries;
}

// Sorts (best → worst) then assigns ranks.
//   { method: 'shared' | 'midrank' | 'sequential', ascending: boolean }
// `ascending: true`  → lower `.value` is better  (e.g. total rank-sum).
// `ascending: false` → higher `.value` is better (e.g. final average).
// Values are compared at display precision (2 decimals).
function rankValues(entries, { method = 'shared', ascending = false } = {}) {
  if (!Array.isArray(entries) || entries.length === 0) return entries;
  entries.forEach((e) => { e.value = round2(e.value); });
  entries.sort((a, b) => (ascending ? a.value - b.value : b.value - a.value));
  return assignRanks(entries, method);
}

// Deterministic display order for true ties: entry number, then name.
function fallbackOrder(a, b) {
  const ea = Number(a.entry_number);
  const eb = Number(b.entry_number);
  const ha = Number.isFinite(ea);
  const hb = Number.isFinite(eb);
  if (ha && hb && ea !== eb) return ea - eb;
  if (ha !== hb) return ha ? -1 : 1;
  return String(a.name || '').localeCompare(String(b.name || ''));
}

// Final-standings ranking with a criteria cascade.
//
//   entries[i].value        main value (final average, or rank-sum)
//   entries[i].tieBreakers  number[] — higher is better, in cascade order
//                           (e.g. avg on 40% criterion, then 35%, then 25%)
//   options.ascending       true when a LOWER main value wins (rank-sum)
//   options.method          numbering for ties that survive every tie-breaker
//   options.labels          tie-breaker names, used for the explanation text
//
// Each entry gets:
//   .rank       final position
//   .tied       true when it shares its final position with someone (true tie)
//   .tie_break  null, or a human-readable note when it was level on the main
//               value with someone and a criterion decided the order
function rankWithTieBreakers(entries, { ascending = false, method = 'shared', labels = [] } = {}) {
  if (!Array.isArray(entries) || entries.length === 0) return entries;
  const m = normalizeMethod(method);

  entries.forEach((e) => {
    e.value = round2(e.value);
    e.tieBreakers = (e.tieBreakers || []).map(round2);
  });
  const depth = Math.max(0, ...entries.map((e) => e.tieBreakers.length));
  const tbAt = (e, k) => (k < e.tieBreakers.length ? e.tieBreakers[k] : 0);

  // Returns { cmp, level } — level -1 = decided by main value,
  // 0..depth-1 = decided by that tie-breaker, depth = fully equal.
  const compare = (a, b) => {
    if (a.value !== b.value) {
      return { cmp: ascending ? a.value - b.value : b.value - a.value, level: -1 };
    }
    for (let k = 0; k < depth; k++) {
      const d = tbAt(b, k) - tbAt(a, k);
      if (d !== 0) return { cmp: d, level: k };
    }
    return { cmp: 0, level: depth };
  };

  entries.sort((a, b) => compare(a, b).cmp || fallbackOrder(a, b));

  // Number groups that are equal on main value AND every tie-breaker.
  let i = 0;
  while (i < entries.length) {
    let j = i;
    while (j + 1 < entries.length && compare(entries[i], entries[j + 1]).cmp === 0) j += 1;
    numberGroup(entries, i, j, m);
    for (let k = i; k <= j; k++) entries[k].tied = j > i;
    i = j + 1;
  }

  // Explain tie-breaks: for each contestant that shares its main value with a
  // neighbour but was separated by a criterion, say which criterion did it.
  entries.forEach((e, idx) => {
    e.tie_break = null;
    const neighbours = [entries[idx - 1], entries[idx + 1]].filter(Boolean);
    for (const n of neighbours) {
      const { level } = compare(e, n);
      if (level >= 0 && level < depth) {
        const label = labels[level] || `tie-breaker ${level + 1}`;
        e.tie_break = `Tie on ${e.value.toFixed(2)} broken by ${label}`;
        break;
      }
    }
  });

  return entries;
}

// Which numbering method applies where, given a settings row.
//   final → final standings (after the criteria cascade)
//   judge → one judge's own ranking of contestants
// Non-custom contests: shared ranking for the standings; per-judge ranks use
// midrank in rank-sum mode (the standard, so tied contestants are neither
// rewarded nor penalised in the sum) and shared otherwise. Custom contests use
// the admin's chosen tie_break_method for both.
function tieMethodsFor(settings = {}, modeOverride) {
  const isCustom = settings.computation_type === 'custom';
  const configured = isCustom ? (settings.custom_base || 'average') : (settings.computation_type || 'average');
  // A preview override ('average' | 'rank') only swaps the BASE calculation; the
  // tie-numbering policy configured for custom contests is preserved.
  const base = modeOverride === 'rank' || modeOverride === 'average' ? modeOverride : configured;
  if (isCustom) {
    const m = normalizeMethod(settings.tie_break_method, 'shared');
    return { base, final: m, judge: m };
  }
  return { base, final: 'shared', judge: base === 'rank' ? 'midrank' : 'shared' };
}

// Validates a calculation-type value from a request. Accepts the project's
// stored names ('average' | 'rank') and the short alias 'avg'.
// Returns 'average' | 'rank', or null when absent; throws on anything else.
function parseCalcMode(value) {
  if (value === undefined || value === null || value === '') return null;
  const v = String(value).toLowerCase();
  if (v === 'avg' || v === 'average') return 'average';
  if (v === 'rank' || v === 'ranksum') return 'rank';
  throw new HttpError(400, "Unsupported calculation type. Use 'average' or 'rank'.");
}

module.exports = {
  assignRanks,
  rankValues,
  rankWithTieBreakers,
  tieMethodsFor,
  parseCalcMode,
  normalizeMethod,
  valuesEqual,
  numeric,
  round2,
};

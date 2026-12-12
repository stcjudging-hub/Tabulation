// backend/utils/stats.js
// Pure, deterministic judge-agreement statistics. READ-ONLY analytics: nothing
// here touches scores, placements or settings.
//
// Inputs are RANK MATRICES: { judgeId: Map<contestantId, rank> } where rank 1 is
// the judge's best contestant and tied contestants share an average (fractional)
// rank. Callers build the matrix with rankValues(..., { method: 'midrank' }) from
// utils/ranks.js so these statistics use the same per-judge ranks as the official
// Rank Sum. Contestants are matched by ID, never by array position.
//
//   Kendall's W   = 12S / [m²(n³ − n) − m·Σ(t³ − t)]     (no ties → Σ term = 0)
//   Spearman ρ    = Pearson correlation of the two rank vectors (tie-safe)

const REL_TOL = 1e-9;

// Agreement scale from the revision document. The document's ranges overlap at
// exactly 0.50; convention adopted here (flagged for institutional review):
//   [0.00, 0.30) Weak · [0.30, 0.50) Moderate · [0.50, 0.70] Strong · (0.70, 1] Very Strong
function classifyAgreement(value) {
  if (!Number.isFinite(value)) return null;
  if (value < 0) return 'Opposing';          // Spearman only; W is never < 0
  if (value < 0.3) return 'Weak';
  if (value < 0.5) return 'Moderate';
  if (value <= 0.7) return 'Strong';
  return 'Very Strong';
}

// Sorted-unique contestant IDs shared by every judge (the eligible set).
function commonContestantIds(matrix) {
  const judges = Object.keys(matrix);
  if (judges.length === 0) return [];
  let ids = [...matrix[judges[0]].keys()];
  for (const j of judges.slice(1)) ids = ids.filter((id) => matrix[j].has(id));
  return ids.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
}

function validateMatrix(matrix, contestantIds) {
  for (const [j, ranks] of Object.entries(matrix)) {
    for (const id of contestantIds) {
      const r = ranks.get(id);
      if (typeof r !== 'number' || !Number.isFinite(r)) {
        return `Judge ${j} has an invalid rank for contestant ${id}.`;
      }
    }
  }
  return null;
}

// Σ(t³ − t) over every tie group of one rank vector.
function tieTerm(ranks) {
  const counts = new Map();
  for (const r of ranks) counts.set(r, (counts.get(r) || 0) + 1);
  let sum = 0;
  for (const t of counts.values()) if (t > 1) sum += t ** 3 - t;
  return sum;
}

function undefinedResult(reason, extra = {}) {
  return { status: 'unavailable', value: null, reason, ...extra };
}

// ── Kendall's coefficient of concordance ─────────────────────────────────────
function kendallW(matrix) {
  const judges = Object.keys(matrix);
  const m = judges.length;
  const ids = commonContestantIds(matrix);
  const n = ids.length;

  if (m < 2) return undefinedResult('At least two judges are required.', { m, n });
  if (n < 2) return undefinedResult('At least two contestants are required.', { m, n });
  const invalid = validateMatrix(matrix, ids);
  if (invalid) return undefinedResult(invalid, { m, n });

  const rankSums = ids.map((id) => judges.reduce((acc, j) => acc + matrix[j].get(id), 0));
  const mean = (m * (n + 1)) / 2;
  const S = rankSums.reduce((acc, r) => acc + (r - mean) ** 2, 0);

  const tieSum = judges.reduce(
    (acc, j) => acc + tieTerm(ids.map((id) => matrix[j].get(id))), 0
  );
  const denominator = m * m * (n ** 3 - n) - m * tieSum;

  if (!(denominator > REL_TOL)) {
    return undefinedResult(
      'Every judge ranked all contestants equally, so agreement cannot be measured.',
      { m, n, S, tieSum }
    );
  }

  const w = (12 * S) / denominator;
  if (!Number.isFinite(w) || w < -REL_TOL || w > 1 + 1e-6) {
    // Out-of-range means a computation/data fault — never silently clamp it.
    return { status: 'error', value: null, reason: 'Computed Kendall\'s W was outside 0–1.', m, n, S, tieSum };
  }
  const value = Math.min(1, Math.max(0, w)); // only absorbs floating-point dust (|err| < 1e-6)
  return {
    status: 'ok', value, level: classifyAgreement(value),
    m, n, S, tieSum, hasTies: tieSum > 0,
  };
}

// ── Spearman correlation (Pearson on rank vectors) ───────────────────────────
function pearson(a, b) {
  const n = a.length;
  if (n < 2 || b.length !== n) return null;
  const ma = a.reduce((x, y) => x + y, 0) / n;
  const mb = b.reduce((x, y) => x + y, 0) / n;
  let sab = 0; let saa = 0; let sbb = 0;
  for (let i = 0; i < n; i += 1) {
    const da = a[i] - ma; const db = b[i] - mb;
    sab += da * db; saa += da * da; sbb += db * db;
  }
  if (saa <= REL_TOL || sbb <= REL_TOL) return null; // zero variance → undefined
  const r = sab / Math.sqrt(saa * sbb);
  if (!Number.isFinite(r)) return null;
  return Math.max(-1, Math.min(1, r)); // floating-point dust only (|r| ≤ 1 mathematically)
}

function spearman(ranksA, ranksB) {
  const rho = pearson(ranksA, ranksB);
  return rho;
}

// Average (fractional) ranks of `values`, ascending: smallest value → rank 1.
function fractionalRanksAscending(values) {
  const order = values.map((v, i) => ({ v, i })).sort((x, y) => x.v - y.v || x.i - y.i);
  const out = new Array(values.length);
  let i = 0;
  while (i < order.length) {
    let j = i;
    while (j + 1 < order.length && Math.abs(order[j + 1].v - order[i].v) < REL_TOL) j += 1;
    const avg = (i + 1 + j + 1) / 2;
    for (let k = i; k <= j; k += 1) out[order[k].i] = avg;
    i = j + 1;
  }
  return out;
}

// Leave-one-judge-out: each judge vs the consensus of ALL OTHER judges.
// Consensus = rank sum of the others → fractional rank (lowest sum = rank 1).
function judgeAgreement(matrix) {
  const judges = Object.keys(matrix);
  const ids = commonContestantIds(matrix);
  const n = ids.length;
  const base = { judges: judges.length, contestants: n };

  if (judges.length < 3) {
    return { status: 'unavailable', reason: 'At least three eligible judges are required for individual agreement analysis.', ...base, results: [] };
  }
  if (n < 2) {
    return { status: 'unavailable', reason: 'At least two eligible contestants are required.', ...base, results: [] };
  }
  const invalid = validateMatrix(matrix, ids);
  if (invalid) return { status: 'unavailable', reason: invalid, ...base, results: [] };

  const results = judges.map((judge) => {
    const own = ids.map((id) => matrix[judge].get(id));
    const sums = ids.map((id) => judges.reduce(
      (acc, j) => (j === judge ? acc : acc + matrix[j].get(id)), 0
    ));
    const consensus = fractionalRanksAscending(sums);
    const rho = spearman(own, consensus);
    return rho === null
      ? { judge, status: 'unavailable', rho: null, level: null,
          reason: 'Rankings have no variation to compare (all tied).' }
      : { judge, status: 'ok', rho, level: classifyAgreement(rho) };
  });

  const valid = results.filter((r) => r.status === 'ok');
  let lowest = [];
  if (valid.length > 0) {
    const min = Math.min(...valid.map((r) => r.rho));
    lowest = valid.filter((r) => Math.abs(r.rho - min) < REL_TOL).map((r) => r.judge);
  }
  return { status: valid.length ? 'ok' : 'unavailable', ...base, results, lowest,
    reason: valid.length ? null : 'No judge had a computable correlation.' };
}

module.exports = {
  classifyAgreement, commonContestantIds, tieTerm,
  kendallW, pearson, spearman, fractionalRanksAscending, judgeAgreement,
};

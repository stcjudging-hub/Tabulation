// Statistics + calculation-switch tests. Expected values are derived BY HAND in the
// comments (not copied from the implementation's output).
const assert = require('node:assert/strict');
const { test } = require('node:test');

// ── in-memory fake DB ────────────────────────────────────────────────────────
let db;
let writes;
const resetDb = (settings, sheet) => {
  const n = Object.values(sheet)[0].length;
  const contestants = Array.from({ length: n }, (_, i) => ({ id: i + 1, name: `C${i + 1}`, entry_number: i + 1 }));
  const scores = [];
  for (const [judge, vals] of Object.entries(sheet)) {
    vals.forEach((v, i) => {
      if (v !== null) scores.push({ judge_id: judge, contestant_id: i + 1, criterion_id: 1, score_value: v });
    });
  }
  db = { settings: { judge_count: Object.keys(sheet).length, ...settings }, criteria: [{ id: 1, name: 'Only', percentage: 100 }], contestants, scores };
  writes = [];
};

const fakeExecute = async (sql, params) => {
  const q = sql.replace(/\s+/g, ' ').trim();
  if (q.startsWith('SELECT computation_type')) return [[db.settings]];
  if (q.startsWith('SELECT contest_name')) return [[{ contest_name: 'Demo' }]];
  if (q.startsWith('SELECT id, computation_type, custom_base')) return [[{ id: 1, ...db.settings }]];
  if (q.startsWith('SELECT id, name, percentage FROM criteria')) return [db.criteria];
  if (q.startsWith('SELECT s.judge_id, s.contestant_id, s.criterion_id')) {
    return [db.scores.map((s) => {
      const c = db.contestants.find((x) => x.id === s.contestant_id);
      return { ...s, name: c.name, entry_number: c.entry_number };
    })];
  }
  if (q.startsWith('UPDATE settings') || q.startsWith('INSERT INTO calculation_audit')) {
    writes.push({ q, params });
    return [{ affectedRows: 1 }];
  }
  throw new Error(`unexpected SQL: ${q.slice(0, 70)}`);
};

const dbPath = require.resolve('../config/db');
require.cache[dbPath] = {
  id: dbPath, filename: dbPath, loaded: true,
  exports: {
    execute: fakeExecute,
    async getConnection() {
      return {
        execute: fakeExecute,
        async beginTransaction() { writes.push({ q: 'BEGIN' }); },
        async commit() { writes.push({ q: 'COMMIT' }); },
        async rollback() { writes.push({ q: 'ROLLBACK' }); },
        release() {},
      };
    },
  },
};
const historyPath = require.resolve('../services/history.service');
require.cache[historyPath] = { id: historyPath, filename: historyPath, loaded: true, exports: { addHistory: async () => ({ id: 1 }) } };

const stats = require('../utils/stats');
const { parseCalcMode, tieMethodsFor } = require('../utils/ranks');
const dataService = require('../services/data.service');
const { analyze } = require('../services/agreement.service');

const matrix = (obj) => Object.fromEntries(
  Object.entries(obj).map(([j, ranks]) => [j, new Map(ranks.map((r, i) => [i + 1, r]))])
);
const close = (a, b, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `expected ${b}, got ${a}`);

// ── Kendall's W ──────────────────────────────────────────────────────────────
test('W = 1 when all judges give identical non-constant rankings', () => {
  const r = stats.kendallW(matrix({ a: [1, 2, 3, 4], b: [1, 2, 3, 4], c: [1, 2, 3, 4] }));
  assert.equal(r.status, 'ok');
  close(r.value, 1);
  assert.equal(r.level, 'Very Strong');
});

test('W = 0 when two judges rank 3 contestants in exactly opposite order', () => {
  // rank sums 4,4,4 → mean 4 → S = 0
  const r = stats.kendallW(matrix({ a: [1, 2, 3], b: [3, 2, 1] }));
  close(r.value, 0);
  assert.equal(r.rounded, 0);
  assert.equal(r.level, 'Very Weak');
});

test('W without ties, hand-computed: m=3, n=3 → 96/216', () => {
  // J1 1,2,3  J2 1,3,2  J3 2,1,3 → sums 4,6,8; mean 6; S = 4+0+4 = 8; W = 12·8 / (9·24)
  const r = stats.kendallW(matrix({ a: [1, 2, 3], b: [1, 3, 2], c: [2, 1, 3] }));
  close(r.value, 96 / 216);          // full precision preserved (0.4444…)
  assert.equal(r.rounded, 0.44);     // 96/216 = 0.4444 → 0.44
  assert.equal(r.level, 'Moderate');
  assert.equal(r.hasTies, false);
});

test('tie-corrected W: two judges both rank 1.5, 1.5, 3 → exactly 1', () => {
  // sums 3,3,6; mean 4; S = 6; tieSum = 6+6 = 12; denom = 4·24 − 2·12 = 72; W = 72/72
  const r = stats.kendallW(matrix({ a: [1.5, 1.5, 3], b: [1.5, 1.5, 3] }));
  close(r.value, 1);
  assert.equal(r.hasTies, true);
});

test('tie-corrected W, hand-computed: m=2, n=4 → 222/228', () => {
  // J1 1,2.5,2.5,4  J2 1,2,3,4 → sums 2,4.5,5.5,8; mean 5; S = 9+.25+.25+9 = 18.5
  // tieSum = (2³−2) = 6; denom = 4·60 − 2·6 = 228; W = 12·18.5/228
  const r = stats.kendallW(matrix({ a: [1, 2.5, 2.5, 4], b: [1, 2, 3, 4] }));
  close(r.value, 222 / 228);
});

test('W is undefined (not 0) when every judge ties every contestant', () => {
  const r = stats.kendallW(matrix({ a: [2, 2, 2], b: [2, 2, 2], c: [2, 2, 2] }));
  assert.equal(r.status, 'unavailable');
  assert.equal(r.value, null);
  assert.match(r.reason, /equally/);
});

test('W unavailable with < 2 judges or < 2 contestants; invalid rank rejected', () => {
  assert.equal(stats.kendallW(matrix({ a: [1, 2, 3] })).status, 'unavailable');
  assert.equal(stats.kendallW(matrix({ a: [1], b: [1] })).status, 'unavailable');
  const bad = { a: new Map([[1, 1], [2, NaN]]), b: new Map([[1, 1], [2, 2]]) };
  assert.equal(stats.kendallW(bad).status, 'unavailable');
});

test('W matches contestants by id, not array order', () => {
  const a = new Map([[1, 1], [2, 2], [3, 3]]);
  const b = new Map([[3, 3], [2, 2], [1, 1]]); // same ranking, different insertion order
  close(stats.kendallW({ a, b }).value, 1);
});

// ── classification boundaries ────────────────────────────────────────────────
// Expected rows are the institutional reference table, written out by hand.
test('Kendall W: required reference examples (round half-up to 2 dp, then classify)', () => {
  const table = [
    [0.000, 0.00, 'Very Weak'],
    [0.204, 0.20, 'Very Weak'],
    [0.205, 0.21, 'Weak'],
    [0.404, 0.40, 'Weak'],
    [0.405, 0.41, 'Moderate'],
    [0.604, 0.60, 'Moderate'],
    [0.605, 0.61, 'Strong'],
    [0.740, 0.74, 'Strong'],
    [0.804, 0.80, 'Strong'],
    [0.805, 0.81, 'Very Strong'],
    [0.995, 1.00, 'Very Strong'],
    [1.000, 1.00, 'Very Strong'],
  ];
  for (const [orig, rounded, level] of table) {
    const r = stats.classifyKendallW(orig);
    assert.equal(r.status, 'ok', `W=${orig}`);
    assert.equal(r.rounded, rounded, `rounded(${orig})`);
    assert.equal(r.level, level, `level(${orig})`);
    assert.equal(r.value, orig, 'original coefficient is preserved');
    assert.equal(r.label, `${level} Agreement`);
  }
});

test('Kendall W: band transitions at 0.20/0.21, 0.40/0.41, 0.60/0.61, 0.80/0.81', () => {
  const lvl = (v) => stats.classifyKendallW(v).level;
  assert.equal(lvl(0.20), 'Very Weak');   assert.equal(lvl(0.21), 'Weak');
  assert.equal(lvl(0.40), 'Weak');        assert.equal(lvl(0.41), 'Moderate');
  assert.equal(lvl(0.60), 'Moderate');    assert.equal(lvl(0.61), 'Strong');
  assert.equal(lvl(0.80), 'Strong');      assert.equal(lvl(0.81), 'Very Strong');
  // just below the rounding threshold stays in the lower band
  assert.equal(lvl(0.2049), 'Very Weak'); assert.equal(lvl(0.4049), 'Weak');
  assert.equal(lvl(0.6049), 'Moderate');  assert.equal(lvl(0.8049), 'Strong');
});

test('roundHalfUp2 is exact at .xx5 boundaries where naive Math.round(x*100)/100 is not', () => {
  // 1.005*100 = 100.49999999999999 in IEEE-754 → naive rounding gives 1; decimal half-up gives 1.01 (> W range, so
  // check the same effect inside 0..1 with values whose binary expansion sits just below .xx5)
  const cases = [[0.285, 0.29], [0.575, 0.58], [0.145, 0.15], [0.995, 1], [0.015, 0.02], [0.2049999999999999, 0.21], [0.2, 0.2]];
  for (const [x, want] of cases) assert.equal(stats.roundHalfUp2(x), want, `roundHalfUp2(${x})`);
  assert.equal(stats.roundHalfUp2(NaN), null);
  assert.equal(stats.roundHalfUp2(-0.1), null);
});

test('Kendall W: undefined / invalid values are never classified (not "Very Weak")', () => {
  for (const bad of [NaN, Infinity, -Infinity, null, undefined]) {
    const r = stats.classifyKendallW(bad);
    assert.equal(r.status, 'unavailable');
    assert.equal(r.level, null);
    assert.equal(r.rounded, null);
  }
  for (const out of [-0.01, 1.01, 2]) {
    const r = stats.classifyKendallW(out);   // significantly out of range: error, not clamped
    assert.equal(r.status, 'error');
    assert.equal(r.level, null);
  }
});

test('KENDALL_SCALE: five contiguous bands covering 0.00–1.00 with the required descriptions', () => {
  const s = stats.KENDALL_SCALE;
  assert.deepEqual(s.map((b) => b.level), ['Very Weak', 'Weak', 'Moderate', 'Strong', 'Very Strong']);
  assert.deepEqual(s.map((b) => [b.min, b.max]), [[0, 0.2], [0.21, 0.4], [0.41, 0.6], [0.61, 0.8], [0.81, 1]]);
  s.forEach((b) => assert.ok(b.description.length > 20));
  // the scale never claims fairness/bias
  assert.ok(!s.some((b) => /fair|bias|honest|misconduct/i.test(b.description)));
  assert.ok(!('classifyAgreement' in stats), 'old four-level classifier removed');
});

test('kendallW(): returns full-precision value plus rounded W and matching level', () => {
  // m=2,n=4 hand-computed above → 222/228 = 0.97368… → 0.97 Very Strong
  const r = stats.kendallW(matrix({ a: [1, 2.5, 2.5, 4], b: [1, 2, 3, 4] }));
  close(r.value, 222 / 228);
  assert.equal(r.rounded, 0.97);
  assert.equal(r.level, 'Very Strong');
  assert.equal(r.description, stats.KENDALL_SCALE[4].description);
});

test('Spearman direction labels do not use the Kendall scale', () => {
  assert.equal(stats.spearmanDirection(-0.2), 'Negative');
  assert.equal(stats.spearmanDirection(0.95), 'Positive');
  assert.equal(stats.spearmanDirection(0), 'None');
  assert.equal(stats.spearmanDirection(NaN), null);
});

// ── Spearman ─────────────────────────────────────────────────────────────────
test('Spearman +1 for identical, −1 for reversed rankings', () => {
  close(stats.spearman([1, 2, 3, 4], [1, 2, 3, 4]), 1);
  close(stats.spearman([1, 2, 3, 4], [4, 3, 2, 1]), -1);
});

test('Spearman undefined (null) when either vector has zero variance', () => {
  assert.equal(stats.spearman([2, 2, 2], [1, 2, 3]), null);
  assert.equal(stats.spearman([1, 2, 3], [2, 2, 2]), null);
});

test('Spearman with ties uses Pearson on ranks: x=[1,2.5,2.5,4], y=[1,2,3,4] → 4.5/√22.5', () => {
  // dx = −1.5,0,0,1.5  dy = −1.5,−.5,.5,1.5 → Sxy = 4.5, Sxx = 4.5, Syy = 5
  close(stats.spearman([1, 2.5, 2.5, 4], [1, 2, 3, 4]), 4.5 / Math.sqrt(22.5));
  // the no-ties shortcut 1 − 6Σd²/(n(n²−1)) would give 1 − 6·0.5/60 = 0.95 — a different (wrong) value
  assert.ok(Math.abs(stats.spearman([1, 2.5, 2.5, 4], [1, 2, 3, 4]) - 0.95) > 1e-3);
});

test('fractional ranks: two-way, three-way, multiple groups, all tied', () => {
  const f = stats.fractionalRanksAscending;
  assert.deepEqual(f([10, 20, 20, 30]), [1, 2.5, 2.5, 4]);
  assert.deepEqual(f([5, 5, 5, 9]), [2, 2, 2, 4]);
  assert.deepEqual(f([1, 1, 2, 2]), [1.5, 1.5, 3.5, 3.5]);
  assert.deepEqual(f([7, 7, 7]), [2, 2, 2]);
});

// ── leave-one-judge-out ──────────────────────────────────────────────────────
test('leave-one-out: judge who reverses everyone else is the lowest at −1', () => {
  // others' sums for judge 4 = 3,6,9,12 → consensus 1,2,3,4 vs own 4,3,2,1 → −1
  // for judge 1: others' sums 1+1+4, 2+2+3, 3+3+2, 4+4+1 = 6,7,8,9 → consensus 1..4 → +1
  const r = stats.judgeAgreement(matrix({
    '1': [1, 2, 3, 4], '2': [1, 2, 3, 4], '3': [1, 2, 3, 4], '4': [4, 3, 2, 1],
  }));
  assert.equal(r.status, 'ok');
  close(r.results.find((x) => x.judge === '1').rho, 1);
  close(r.results.find((x) => x.judge === '4').rho, -1);
  assert.deepEqual(r.lowest, ['4']);
  assert.equal(r.results.find((x) => x.judge === '4').direction, 'Negative');
  assert.equal(r.results.find((x) => x.judge === '1').direction, 'Positive');
});

test('the evaluated judge is excluded from their own consensus', () => {
  // If judge 1 were (wrongly) included, its consensus would match itself better.
  // Others (2,3) sum to 4,4,4... judge 2 and 3 both [2,1,3] vs [3,2,1]: crafted below.
  const r = stats.judgeAgreement(matrix({ '1': [1, 2, 3], '2': [1, 2, 3], '3': [3, 2, 1] }));
  // judge 1: others sums 1+3, 2+2, 3+1 = 4,4,4 → constant consensus → undefined
  assert.equal(r.results.find((x) => x.judge === '1').status, 'unavailable');
  assert.equal(r.results.find((x) => x.judge === '1').rho, null);
});

test('multiple judges sharing the lowest coefficient are all reported', () => {
  const r = stats.judgeAgreement(matrix({
    a: [1, 2, 3, 4], b: [1, 2, 3, 4], c: [4, 3, 2, 1], d: [4, 3, 2, 1],
  }));
  // a: others b,c,d sums 9,8,7... → 9,8,7,6? compute: b+c+d = 1+4+4, 2+3+3, 3+2+2, 4+1+1 = 9,8,7,6 → consensus 4,3,2,1 → ρ(a)=−1
  close(r.results.find((x) => x.judge === 'a').rho, -1);
  assert.equal(r.lowest.length, 4);
});

test('individual analysis unavailable with fewer than three judges', () => {
  const r = stats.judgeAgreement(matrix({ a: [1, 2, 3], b: [3, 2, 1] }));
  assert.equal(r.status, 'unavailable');
  assert.match(r.reason, /three/);
  assert.deepEqual(r.results, []);
});

// ── calculation type parsing ─────────────────────────────────────────────────
test('parseCalcMode accepts avg/average/rank and rejects everything else', () => {
  assert.equal(parseCalcMode('avg'), 'average');
  assert.equal(parseCalcMode('average'), 'average');
  assert.equal(parseCalcMode('RANK'), 'rank');
  assert.equal(parseCalcMode(undefined), null);
  assert.equal(parseCalcMode(''), null);
  assert.throws(() => parseCalcMode('median'), (e) => e.status === 400);
  assert.throws(() => parseCalcMode('custom'), (e) => e.status === 400);
});

test('tieMethodsFor override swaps only the base; custom tie policy preserved', () => {
  const custom = { computation_type: 'custom', custom_base: 'average', tie_break_method: 'sequential' };
  assert.deepEqual(tieMethodsFor(custom, 'rank'), { base: 'rank', final: 'sequential', judge: 'sequential' });
  assert.deepEqual(tieMethodsFor({ computation_type: 'average' }, 'rank'), { base: 'rank', final: 'shared', judge: 'midrank' });
  assert.deepEqual(tieMethodsFor({ computation_type: 'rank' }), { base: 'rank', final: 'shared', judge: 'midrank' });
});

// ── mode switching through the real service ──────────────────────────────────
// 3 judges, 3 contestants (one criterion → score = judge total).
//   J1: 90,80,70   J2: 70,90,80   J3: 80,70,90
// Averages: C1 80, C2 80, C3 80 → all level on main value; ranks per judge:
//   J1 1,2,3  J2 3,1,2  J3 2,3,1 → rank sums 6,6,6.
const SHEET = { 1: [90, 80, 70], 2: [70, 90, 80], 3: [80, 70, 90] };

test('Average and Rank Sum previews run on the same scores without changing settings', async () => {
  resetDb({ computation_type: 'average' }, SHEET);
  const before = JSON.stringify(db);
  const avg = await dataService.computeLeaderboard(1, 'average');
  const rank = await dataService.computeLeaderboard(1, 'rank');
  assert.ok(avg.every((r) => 'final_score' in r && !('total_rank' in r)));
  assert.ok(rank.every((r) => 'total_rank' in r && !('final_score' in r)), 'rank mode must not leak final_score');
  rank.forEach((r) => close(r.total_rank, 6));
  assert.equal(JSON.stringify(db), before, 'scores/settings untouched by previews');
  assert.equal(writes.length, 0, 'previews never write');
});

test('omitting the mode uses the configured calculation (backward compatible)', async () => {
  resetDb({ computation_type: 'rank' }, SHEET);
  const r = await dataService.computeLeaderboard(1);
  assert.ok('total_rank' in r[0]);
  resetDb({ computation_type: 'average' }, SHEET);
  assert.ok('final_score' in (await dataService.computeLeaderboard(1))[0]);
});

test('invalid calculation type is rejected with 400', async () => {
  resetDb({ computation_type: 'average' }, SHEET);
  await assert.rejects(() => dataService.computeLeaderboard(1, 'median'), (e) => e.status === 400);
  await assert.rejects(() => dataService.getResults(1, 'bogus'), (e) => e.status === 400);
});

test('rank-mode results expose ranks only — no raw totals or averages anywhere', async () => {
  resetDb({ computation_type: 'average' }, SHEET);
  const res = await dataService.getResults(1, 'rank');
  assert.equal(res.mode, 'rank');
  assert.equal(res.configuredMode, 'average');
  assert.equal(res.isOfficial, false);
  assert.deepEqual(res.judgeIds, ['1', '2', '3']);
  const json = JSON.stringify(res);
  assert.ok(!/"total":/.test(json) && !/final_score/.test(json), 'no raw score fields in rank mode');
  assert.deepEqual(res.judges['2'].map((e) => e.rank).sort(), [1, 2, 3]);
  // contestant 1: judge ranks 1,3,2
  assert.equal(res.judges['1'].find((e) => e.id === 1).rank, 1);
  assert.equal(res.judges['2'].find((e) => e.id === 1).rank, 3);
  assert.equal(res.judges['3'].find((e) => e.id === 1).rank, 2);
});

test('average-mode results include totals and a matching snapshot id', async () => {
  resetDb({ computation_type: 'rank' }, SHEET);
  const avg = await dataService.getResults(1, 'average');
  const rank = await dataService.getResults(1, 'rank');
  assert.equal(avg.mode, 'average');
  assert.equal(avg.judges['1'].find((e) => e.id === 1).total, 90);
  assert.equal(avg.snapshot, rank.snapshot, 'same score data → same snapshot id');
  resetDb({ computation_type: 'rank' }, { ...SHEET, 3: [80, 70, 91] });
  assert.notEqual((await dataService.getResults(1, 'rank')).snapshot, avg.snapshot);
});

test('per-judge rank ties use average ranks inside Rank Sum', async () => {
  // J1 scores 95, 90, 90, 85 → ranks 1, 2.5, 2.5, 4
  resetDb({ computation_type: 'rank' }, { 1: [95, 90, 90, 85], 2: [95, 90, 80, 85], 3: [95, 90, 80, 85] });
  const res = await dataService.getResults(1, 'rank');
  const j1 = Object.fromEntries(res.judges['1'].map((e) => [e.name, e.rank]));
  assert.deepEqual(j1, { C1: 1, C2: 2.5, C3: 2.5, C4: 4 });
});

// ── official method change (audited) ─────────────────────────────────────────
test('setOfficialMode writes settings + audit row in one transaction, then reports the change', async () => {
  resetDb({ computation_type: 'average' }, SHEET);
  const r = await dataService.setOfficialMode(1, 42, 'rank', 'panel decision');
  assert.equal(r.changed, true);
  assert.equal(r.previous, 'average');
  const kinds = writes.map((w) => w.q.split(' ').slice(0, 2).join(' '));
  assert.deepEqual(kinds, ['BEGIN', 'UPDATE settings', 'INSERT INTO', 'COMMIT']);
  const audit = writes.find((w) => w.q.startsWith('INSERT INTO calculation_audit'));
  assert.deepEqual(audit.params.slice(0, 5).map(String).slice(0, 4), ['1', '42', 'average', 'rank']);
  assert.equal(audit.params[5], 'panel decision');
  assert.ok(!JSON.stringify(audit.params).includes('90'), 'no raw scores in audit');
});

test('setOfficialMode on a custom contest changes only custom_base', async () => {
  resetDb({ computation_type: 'custom', custom_base: 'average', tie_break_method: 'sequential' }, SHEET);
  await dataService.setOfficialMode(1, 7, 'rank');
  assert.match(writes.find((w) => w.q.startsWith('UPDATE settings')).q, /custom_base/);
});

test('setOfficialMode is a no-op (rolled back, unaudited) when nothing changes; rejects bad input', async () => {
  resetDb({ computation_type: 'rank' }, SHEET);
  const r = await dataService.setOfficialMode(1, 7, 'rank');
  assert.equal(r.changed, false);
  assert.ok(!writes.some((w) => w.q.startsWith('INSERT INTO calculation_audit')));
  await assert.rejects(() => dataService.setOfficialMode(1, 7, 'nonsense'), (e) => e.status === 400);
  await assert.rejects(() => dataService.setOfficialMode(1, 7, undefined), (e) => e.status === 400);
});

// ── agreement pipeline ───────────────────────────────────────────────────────
test('analyze(): coefficients only (no scores/ranks), unavailable with < 3 judges', () => {
  const rows = [];
  Object.entries({ 1: [90, 80, 70], 2: [70, 90, 80] }).forEach(([j, vals]) =>
    vals.forEach((v, i) => rows.push({ judge_id: j, contestant_id: i + 1, criterion_id: 1, score_value: v, name: `C${i + 1}`, entry_number: i + 1 })));
  const out = analyze(rows, []);
  assert.equal(out.individual.status, 'unavailable');
  assert.equal(out.judges, 2);
  const json = JSON.stringify(out);
  assert.ok(!/score_value|"total"|"rank"/.test(json));
});

test('analyze(): excludes incompletely-scored contestants consistently and reports them', () => {
  const mk = (j, c, v) => ({ judge_id: j, contestant_id: c, criterion_id: 1, score_value: v, name: `C${c}`, entry_number: c });
  const rows = [
    mk('1', 1, 90), mk('1', 2, 80), mk('1', 3, 70),
    mk('2', 1, 90), mk('2', 2, 80), mk('2', 3, 70),
    mk('3', 1, 90), mk('3', 2, 80), // judge 3 skipped contestant 3
  ];
  const out = analyze(rows, []);
  assert.equal(out.contestants, 2);
  assert.equal(out.excludedContestants, 1);
  close(out.kendall.value, 1);
});

test('analyze(): all judges identical scores → Kendall unavailable with explanation', () => {
  const rows = [];
  for (const j of ['1', '2', '3']) for (const c of [1, 2, 3]) {
    rows.push({ judge_id: j, contestant_id: c, criterion_id: 1, score_value: 80, name: `C${c}`, entry_number: c });
  }
  const out = analyze(rows, []);
  assert.equal(out.kendall.status, 'unavailable');
  assert.equal(out.kendall.value, null);
  assert.equal(out.kendall.rounded, null);
  assert.equal(out.kendall.level, null);
  assert.ok(out.kendall.reason);
});

test('analyze(): API payload carries original, rounded, level, description and scale', () => {
  // 3 judges, 3 contestants: sums 4,6,8 → W = 96/216 = 0.4444 → 0.44 → Moderate
  const sheet = { 1: [90, 80, 70], 2: [90, 70, 80], 3: [80, 90, 70] };
  const rows = [];
  Object.entries(sheet).forEach(([j, vals]) => vals.forEach((v, i) =>
    rows.push({ judge_id: j, contestant_id: i + 1, criterion_id: 1, score_value: v, name: `C${i + 1}`, entry_number: i + 1 })));
  const k = analyze(rows, []).kendall;
  assert.equal(k.status, 'ok');
  close(k.value, 96 / 216);
  assert.equal(k.rounded, 0.44);
  assert.equal(k.level, 'Moderate');
  assert.equal(k.label, 'Moderate Agreement');
  assert.match(k.description, /moderate agreement/);
  assert.equal(k.scale.length, 5);
});

test('analyze(): Spearman rows expose direction, not a Kendall-scale level', () => {
  const rows = [];
  Object.entries({ 1: [90, 80, 70, 60], 2: [90, 80, 70, 60], 3: [90, 80, 70, 60], 4: [60, 70, 80, 90] }).forEach(([j, vals]) =>
    vals.forEach((v, i) => rows.push({ judge_id: j, contestant_id: i + 1, criterion_id: 1, score_value: v, name: `C${i + 1}`, entry_number: i + 1 })));
  const out = analyze(rows, []);
  for (const r of out.individual.results) {
    assert.ok(['Positive', 'Negative'].includes(r.direction));
    assert.ok(!('level' in r));
  }
});

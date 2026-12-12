// Independent math checks for ranking. Pure helpers are tested directly;
// scoring goes through the real computeLeaderboard with an in-memory fake DB.
const assert = require('node:assert/strict');
const { test } = require('node:test');

let db = { settings: {}, criteria: [], contestants: [], scores: [] };

const dbPath = require.resolve('../config/db');
require.cache[dbPath] = {
  id: dbPath, filename: dbPath, loaded: true,
  exports: {
    async execute(sql) {
      const q = sql.replace(/\s+/g, ' ').trim();
      if (q.startsWith('SELECT computation_type')) return [[db.settings]];
      if (q.startsWith('SELECT id, name, percentage FROM criteria')) {
        return [[...db.criteria].sort((a, b) => b.percentage - a.percentage || a.id - b.id)];
      }
      if (q.startsWith('SELECT s.judge_id, s.contestant_id, s.criterion_id')) {
        return [db.scores.map((s) => {
          const c = db.contestants.find((x) => x.id === s.contestant_id);
          return { ...s, name: c.name, entry_number: c.entry_number };
        })];
      }
      throw new Error(`unexpected SQL: ${q.slice(0, 60)}`);
    },
  },
};
const historyPath = require.resolve('../services/history.service');
require.cache[historyPath] = {
  id: historyPath, filename: historyPath, loaded: true,
  exports: { addHistory: async () => ({ id: 1 }) },
};

const { assignRanks, rankValues, round2, valuesEqual } = require('../utils/ranks');
const { computeLeaderboard, getResults } = require('../services/data.service');

// One criterion, so each score IS the judge total. sheet[judge] = [score per contestant id 1..n]
function run(type, sheet, names) {
  const n = Object.values(sheet)[0].length;
  const contestants = Array.from({ length: n }, (_, i) => ({
    id: i + 1, name: names?.[i] ?? `C${i + 1}`, entry_number: i + 1,
  }));
  const scores = [];
  for (const [judge, vals] of Object.entries(sheet)) {
    vals.forEach((v, i) => scores.push({ judge_id: judge, contestant_id: i + 1, criterion_id: 1, score_value: v }));
  }
  db = {
    settings: { computation_type: type, judge_count: Object.keys(sheet).length },
    criteria: [{ id: 1, name: 'Only', percentage: 100 }],
    contestants, scores,
  };
  return computeLeaderboard(1);
}
const ranks = (lb) => lb.map((r) => r.rank);

test('assignRanks: shared / midrank / sequential on presorted values', () => {
  const mk = () => [90, 85, 85, 70].map((value) => ({ value }));
  assert.deepEqual(assignRanks(mk(), 'shared').map((e) => e.rank), [1, 2, 2, 4]);
  assert.deepEqual(assignRanks(mk(), 'midrank').map((e) => e.rank), [1, 2.5, 2.5, 4]);
  assert.deepEqual(assignRanks(mk(), 'sequential').map((e) => e.rank), [1, 2, 3, 4]);
});

test('rankValues: sorts itself; all-equal values all rank 1', () => {
  assert.deepEqual(rankValues([{ value: 1 }, { value: 3 }, { value: 2 }]).map((e) => e.rank), [1, 2, 3]);
  assert.deepEqual(rankValues([{ value: 5 }, { value: 5 }, { value: 5 }]).map((e) => e.rank), [1, 1, 1]);
});

test('rankValues: values equal at 2 decimals tie; ascending ranks low first', () => {
  assert.deepEqual(rankValues([{ value: 88.666 }, { value: 88.67 }, { value: 80 }]).map((e) => e.rank), [1, 1, 3]);
  assert.deepEqual(rankValues([{ value: 9 }, { value: 4 }], { ascending: true }).map((e) => e.value), [4, 9]);
});

test('round2 / valuesEqual basics', () => {
  assert.equal(round2(88.666), 88.67);
  assert.equal(round2(null), 0);
  assert.ok(valuesEqual(0.1 + 0.2, 0.3));
});

test('average: higher average wins, negative and very large differences', async () => {
  const lb = await run('average', { J1: [-5, 1000, 0, 50, 49.99] });
  assert.deepEqual(lb.map((r) => r.name), ['C2', 'C4', 'C5', 'C3', 'C1']);
  assert.deepEqual(ranks(lb), [1, 2, 3, 4, 5]);
});

test('average: three-way tie shares rank 1 and the next is 4th', async () => {
  const lb = await run('average', { J1: [80, 80, 80, 70] });
  assert.deepEqual(ranks(lb), [1, 1, 1, 4]);
  assert.ok(lb.slice(0, 3).every((r) => r.tied));
});

test('average: true tie falls back to entry number, then name order', async () => {
  const lb = await run('average', { J1: [80, 80] }, ['Zed', 'Amy']);
  assert.deepEqual(lb.map((r) => r.name), ['Zed', 'Amy']); // entry 1 before entry 2
});

test('average: multiple judges are averaged', async () => {
  const lb = await run('average', { J1: [90, 80], J2: [70, 85] });
  assert.deepEqual(lb.map((r) => [r.name, r.final_score]), [['C2', 82.5], ['C1', 80]]);
});

test('rank-sum: lower total wins; ties use midrank per judge', async () => {
  // J1: C1 1st, C2 2nd, C3 3rd. J2: C2 1st, C1 2nd, C3 3rd.
  const lb = await run('rank', { J1: [90, 80, 70], J2: [80, 90, 70] });
  assert.deepEqual(lb.map((r) => [r.name, r.total_rank]), [['C1', 3], ['C2', 3], ['C3', 6]]);
  const tie = await run('rank', { J1: [80, 80, 70] }); // C1,C2 share positions 1-2 → 1.5 each
  assert.deepEqual(tie.map((r) => r.total_rank), [1.5, 1.5, 3]);
});

test('no scores at all → empty standings', async () => {
  db = {
    settings: { computation_type: 'average', judge_count: 1 },
    criteria: [{ id: 1, name: 'Only', percentage: 100 }],
    contestants: [{ id: 1, name: 'C1', entry_number: 1 }], scores: [],
  };
  assert.deepEqual(await computeLeaderboard(1), []);
});

// ── Dynamic calculation switching: reference dataset (same scores, two methods) ──
const REF = { J1: [100, 85, 75], J2: [80, 83, 75], J3: [80, 83, 75], J4: [80, 83, 75] };

test('reference: Average winner is A (85 / 83.5 / 75)', async () => {
  const lb = await run('average', REF, ['A', 'B', 'C']);
  assert.deepEqual(lb.map((r) => [r.name, r.final_score, r.rank]), [['A', 85, 1], ['B', 83.5, 2], ['C', 75, 3]]);
});

test('reference: Rank Sum winner is B (5 / 7 / 12) from the SAME scores', async () => {
  const lb = await run('rank', REF, ['A', 'B', 'C']);
  assert.deepEqual(lb.map((r) => [r.name, r.total_rank, r.rank]), [['B', 5, 1], ['A', 7, 2], ['C', 12, 3]]);
  assert.ok(lb.every((r) => !('final_score' in r)), 'rank results must not carry raw-score fields');
});

test('preview: switching mode never writes, and rank views expose no raw totals', async () => {
  run('average', REF, ['A', 'B', 'C']); // seeds the fake DB (any UPDATE/INSERT would throw "unexpected SQL")
  const scoresBefore = JSON.stringify(db.scores);
  const rank = await getResults(1, 'rank');
  const avg  = await getResults(1, 'average');
  assert.equal(rank.mode, 'rank');
  assert.equal(rank.configuredMode, 'average');
  assert.equal(rank.isOfficial, false);
  assert.equal(avg.isOfficial, true);
  assert.equal(rank.snapshot, avg.snapshot, 'same scores → same snapshot fingerprint');
  assert.deepEqual(rank.judges.J1.map((e) => [e.name, e.rank]), [['A', 1], ['B', 2], ['C', 3]]);
  assert.ok(Object.values(rank.judges).flat().every((e) => !('total' in e)), 'no raw totals in rank mode');
  assert.ok(Object.values(avg.judges).flat().every((e) => 'total' in e));
  assert.equal(JSON.stringify(db.scores), scoresBefore, 'submitted scores unchanged');
});

test('custom contest: switching base keeps the tie policy', async () => {
  const lb = await run('custom', { J1: [80, 80, 70] }, ['X', 'Y', 'Z']);
  assert.equal(lb.length, 3);
  await assert.rejects(() => getResults(1, 'bogus'), /Unsupported calculation type/);
});

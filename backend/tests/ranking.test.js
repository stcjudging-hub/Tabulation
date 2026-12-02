// Ranking + tie-break tests. No real database: config/db is replaced with an
// in-memory fake that answers the three SELECTs computeLeaderboard issues.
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
        const sorted = [...db.criteria].sort((a, b) => b.percentage - a.percentage || a.id - b.id);
        return [sorted];
      }
      if (q.startsWith('SELECT s.judge_id, s.contestant_id, s.criterion_id')) {
        return [db.scores.map((s) => {
          const c = db.contestants.find((x) => x.id === s.contestant_id);
          return { ...s, name: c.name, entry_number: c.entry_number };
        })];
      }
      throw new Error(`unexpected SQL in test: ${q.slice(0, 60)}`);
    },
  },
};
const historyPath = require.resolve('../services/history.service');
require.cache[historyPath] = {
  id: historyPath, filename: historyPath, loaded: true,
  exports: { addHistory: async () => ({ id: 1 }) },
};

const { assignRanks, rankValues, rankWithTieBreakers, tieMethodsFor } = require('../utils/ranks');
const { computeLeaderboard } = require('../services/data.service');

// Build a score set: sheet[judge][contestantId] = [score per criterion, in criteria order]
function load({ settings, criteria, contestants, sheet }) {
  const scores = [];
  for (const [judge, byContestant] of Object.entries(sheet)) {
    for (const [cid, values] of Object.entries(byContestant)) {
      values.forEach((v, i) => scores.push({
        judge_id: judge, contestant_id: Number(cid), criterion_id: criteria[i].id, score_value: v,
      }));
    }
  }
  db = { settings, criteria, contestants, scores };
}

const CRITERIA = [
  { id: 11, name: 'Talent',    percentage: 40 },
  { id: 12, name: 'Interview', percentage: 35 },
  { id: 13, name: 'Poise',     percentage: 25 },
];
const PEOPLE = [
  { id: 1, name: 'Contestant 1', entry_number: 1 },
  { id: 2, name: 'Contestant 2', entry_number: 2 },
  { id: 3, name: 'Contestant 3', entry_number: 3 },
];

// ── pure helpers ────────────────────────────────────────────────────────────

test('numbering methods', () => {
  const mk = () => [{ value: 90 }, { value: 85 }, { value: 85 }, { value: 70 }];
  assert.deepEqual(assignRanks(mk(), 'shared').map((e) => e.rank),     [1, 2, 2, 4]);
  assert.deepEqual(assignRanks(mk(), 'midrank').map((e) => e.rank),    [1, 2.5, 2.5, 4]);
  assert.deepEqual(assignRanks(mk(), 'sequential').map((e) => e.rank), [1, 2, 3, 4]);
  assert.deepEqual(assignRanks(mk(), 'bogus').map((e) => e.rank),      [1, 2, 2, 4], 'unknown → shared');
});

test('values equal at 2-decimal display precision rank together', () => {
  const r = rankValues([{ value: 88.6666666 }, { value: 88.67 }, { value: 80 }]);
  assert.deepEqual(r.map((e) => e.rank), [1, 1, 3]);
});

test('criteria cascade breaks a tie on the main value', () => {
  const r = rankWithTieBreakers([
    { name: 'A', entry_number: 1, value: 88, tieBreakers: [34, 30, 24] },
    { name: 'B', entry_number: 2, value: 88, tieBreakers: [36, 28, 24] },
    { name: 'C', entry_number: 3, value: 80, tieBreakers: [32, 28, 20] },
  ], { labels: ['Talent (40%)', 'Interview (35%)', 'Poise (25%)'] });
  assert.deepEqual(r.map((e) => [e.name, e.rank]), [['B', 1], ['A', 2], ['C', 3]]);
  assert.match(r[0].tie_break, /Talent \(40%\)/);
  assert.match(r[1].tie_break, /Talent \(40%\)/);
  assert.equal(r[2].tie_break, null);
  assert.ok(r.every((e) => e.tied === false));
});

test('cascade falls through to the next criterion', () => {
  const r = rankWithTieBreakers([
    { name: 'A', entry_number: 1, value: 88, tieBreakers: [36, 28, 24] },
    { name: 'B', entry_number: 2, value: 88, tieBreakers: [36, 30, 22] },
  ], { labels: ['Talent', 'Interview', 'Poise'] });
  assert.deepEqual(r.map((e) => e.name), ['B', 'A']);
  assert.match(r[0].tie_break, /Interview/);
});

test('true tie (all criteria equal) shares the rank: 1, 1, 3', () => {
  const r = rankWithTieBreakers([
    { name: 'B', entry_number: 2, value: 88, tieBreakers: [36, 28, 24] },
    { name: 'A', entry_number: 1, value: 88, tieBreakers: [36, 28, 24] },
    { name: 'C', entry_number: 3, value: 80, tieBreakers: [32, 28, 20] },
  ]);
  assert.deepEqual(r.map((e) => [e.name, e.rank, e.tied]), [['A', 1, true], ['B', 1, true], ['C', 3, false]]);
});

test('ascending main value (rank-sum: lower wins) still uses higher-is-better criteria', () => {
  const r = rankWithTieBreakers([
    { name: 'A', entry_number: 1, value: 4, tieBreakers: [30] },
    { name: 'B', entry_number: 2, value: 4, tieBreakers: [35] },
    { name: 'C', entry_number: 3, value: 6, tieBreakers: [40] },
  ], { ascending: true });
  assert.deepEqual(r.map((e) => [e.name, e.rank]), [['B', 1], ['A', 2], ['C', 3]]);
});

test('tieMethodsFor', () => {
  assert.deepEqual(tieMethodsFor({ computation_type: 'average' }), { base: 'average', final: 'shared', judge: 'shared' });
  assert.deepEqual(tieMethodsFor({ computation_type: 'rank' }),    { base: 'rank', final: 'shared', judge: 'midrank' });
  assert.deepEqual(tieMethodsFor({ computation_type: 'custom', custom_base: 'rank', tie_break_method: 'sequential' }),
    { base: 'rank', final: 'sequential', judge: 'sequential' });
  assert.deepEqual(tieMethodsFor({}), { base: 'average', final: 'shared', judge: 'shared' });
});

// ── full leaderboard ────────────────────────────────────────────────────────

test('average mode: the reported bug — equal averages are no longer 1st/2nd by row order', async () => {
  // Both total 88 from each judge → final average 88.00 each.
  // Contestant 2 scored higher on Talent (40%), so Contestant 2 wins the tie.
  load({
    settings: { computation_type: 'average' },
    criteria: CRITERIA, contestants: PEOPLE,
    sheet: {
      J1: { 1: [34, 30, 24], 2: [36, 28, 24], 3: [30, 28, 20] },
      J2: { 1: [34, 30, 24], 2: [36, 28, 24], 3: [34, 28, 20] },
    },
  });
  const lb = await computeLeaderboard(1);
  assert.deepEqual(lb.map((r) => [r.name, r.final_score, r.rank]), [
    ['Contestant 2', 88, 1],
    ['Contestant 1', 88, 2],
    ['Contestant 3', 80, 3],
  ]);
  assert.match(lb[0].tie_break, /Talent \(40%\)/);
});

test('average mode: identical score sheets are a true tie — both 1st, next is 3rd', async () => {
  load({
    settings: { computation_type: 'average' },
    criteria: CRITERIA, contestants: PEOPLE,
    sheet: {
      J1: { 1: [36, 28, 24], 2: [36, 28, 24], 3: [30, 28, 20] },
      J2: { 1: [36, 28, 24], 2: [36, 28, 24], 3: [34, 28, 20] },
    },
  });
  const lb = await computeLeaderboard(1);
  assert.deepEqual(lb.map((r) => [r.name, r.rank, r.tied]), [
    ['Contestant 1', 1, true],
    ['Contestant 2', 1, true],
    ['Contestant 3', 3, false],
  ]);
});

test('average mode: average = total / judges who scored that contestant, accurate to 2dp', async () => {
  load({
    settings: { computation_type: 'average' },
    criteria: CRITERIA, contestants: PEOPLE,
    sheet: {
      J1: { 1: [40, 35, 25], 2: [30, 30, 20] },
      J2: { 1: [39, 34, 25], 2: [31, 30, 20] },
      J3: { 1: [38, 35, 24], 2: [30, 29, 21] },
    },
  });
  const lb = await computeLeaderboard(1);
  // C1: (100 + 98 + 97) / 3 = 98.333 → 98.33 ; C2: (80 + 81 + 80) / 3 = 80.333 → 80.33
  assert.deepEqual(lb.map((r) => [r.name, r.final_score, r.rank]), [
    ['Contestant 1', 98.33, 1],
    ['Contestant 2', 80.33, 2],
  ]);
});

test('rank-sum mode: per-judge midrank, lowest sum wins, ties broken by criteria', async () => {
  // J1: C1 90, C2 85, C3 85 → ranks 1, 2.5, 2.5
  // J2: C2 92, C1 80, C3 70 → ranks 2, 1, 3
  // Sums: C1 3, C2 3.5, C3 5.5
  load({
    settings: { computation_type: 'rank' },
    criteria: CRITERIA, contestants: PEOPLE,
    sheet: {
      J1: { 1: [36, 30, 24], 2: [34, 30, 21], 3: [35, 30, 20] },
      J2: { 1: [32, 28, 20], 2: [38, 32, 22], 3: [30, 25, 15] },
    },
  });
  const lb = await computeLeaderboard(1);
  assert.deepEqual(lb.map((r) => [r.name, r.total_rank, r.rank]), [
    ['Contestant 1', 3, 1],
    ['Contestant 2', 3.5, 2],
    ['Contestant 3', 5.5, 3],
  ]);

  // Now make C1 and C2 level on rank-sum: C2 wins on Talent average.
  load({
    settings: { computation_type: 'rank' },
    criteria: CRITERIA, contestants: PEOPLE,
    sheet: {
      J1: { 1: [36, 30, 24], 2: [34, 30, 21], 3: [30, 25, 20] }, // C1 1, C2 2, C3 3
      J2: { 1: [32, 28, 20], 2: [38, 32, 22], 3: [30, 25, 15] }, // C2 1, C1 2, C3 3
    },
  });
  const lb2 = await computeLeaderboard(1);
  // C1 talent avg 34, C2 talent avg 36 → C2 first.
  assert.deepEqual(lb2.map((r) => [r.name, r.total_rank, r.rank]), [
    ['Contestant 2', 3, 1],
    ['Contestant 1', 3, 2],
    ['Contestant 3', 6, 3],
  ]);
  assert.match(lb2[0].tie_break, /Talent/);
});

test('custom mode respects the chosen numbering for true ties', async () => {
  const sheet = {
    J1: { 1: [36, 28, 24], 2: [36, 28, 24], 3: [30, 28, 20] },
  };
  load({ settings: { computation_type: 'custom', custom_base: 'average', tie_break_method: 'midrank' }, criteria: CRITERIA, contestants: PEOPLE, sheet });
  assert.deepEqual((await computeLeaderboard(1)).map((r) => r.rank), [1.5, 1.5, 3]);
  load({ settings: { computation_type: 'custom', custom_base: 'average', tie_break_method: 'sequential' }, criteria: CRITERIA, contestants: PEOPLE, sheet });
  assert.deepEqual((await computeLeaderboard(1)).map((r) => [r.name, r.rank]), [['Contestant 1', 1], ['Contestant 2', 2], ['Contestant 3', 3]]);
});

test('no settings row → null', async () => {
  db = { settings: undefined, criteria: [], contestants: [], scores: [] };
  assert.equal(await computeLeaderboard(1), null);
});

test('rank-sum: contestants not scored by every judge are not ranked yet', async () => {
  // C1 was judged by J1 only (and was last there). C3 was 2nd on all sheets.
  load({
    settings: { computation_type: 'rank' },
    criteria: CRITERIA, contestants: PEOPLE,
    sheet: {
      J1: { 1: [10, 10, 10], 2: [36, 30, 24], 3: [34, 30, 21] },
      J2: { 2: [36, 30, 24], 3: [34, 30, 21] },
      J3: { 2: [36, 30, 24], 3: [34, 30, 21] },
    },
  });
  const lb = await computeLeaderboard(1);
  assert.deepEqual(lb.map((r) => [r.name, r.total_rank, r.rank]), [
    ['Contestant 2', 3, 1],
    ['Contestant 3', 6, 2],
  ]);
});

test('average: contestants missing a judge are not ranked; denominator is judge_count', async () => {
  load({
    settings: { computation_type: 'average', judge_count: 2 },
    criteria: CRITERIA, contestants: PEOPLE,
    sheet: {
      J1: { 1: [40, 35, 25], 2: [36, 30, 24], 3: [34, 30, 21] },
      J2: { 2: [36, 30, 24], 3: [34, 30, 21] },
    },
  });
  const lb = await computeLeaderboard(1);
  assert.deepEqual(lb.map((r) => [r.name, r.final_score]), [['Contestant 2', 90], ['Contestant 3', 85]]);
});

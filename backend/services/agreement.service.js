// Judge agreement analysis (Kendall's W + leave-one-judge-out Spearman).
// READ-ONLY: derives everything from the existing validated scores, stores
// nothing, and never feeds back into official placements.
// Privacy: the response carries coefficients only — no raw scores, no ranks.
const pool = require('../config/db');
const { readScoreSnapshot, judgeRankMatrix, snapshotId } = require('./data.service');
const { kendallW, judgeAgreement, KENDALL_SCALE } = require('../utils/stats');

// Pure: rows → agreement report. Uses the SAME eligibility rule as the official
// Rank Sum (only contestants scored by every judge) and the same midrank per-judge
// ranks, so the analysis describes exactly the rankings behind Rank Sum.
function analyze(rows, criteria = []) {
  const judgeIds = new Set(rows.map((r) => String(r.judge_id)));
  const perContestant = new Map();
  for (const r of rows) {
    if (!perContestant.has(r.contestant_id)) perContestant.set(r.contestant_id, new Set());
    perContestant.get(r.contestant_id).add(String(r.judge_id));
  }
  const complete = new Set(
    [...perContestant].filter(([, js]) => js.size === judgeIds.size).map(([id]) => id)
  );
  const eligibleRows = rows.filter((r) => complete.has(r.contestant_id));

  const ranked = judgeRankMatrix(eligibleRows, 'midrank');
  const matrix = {};
  for (const [jid, list] of ranked) matrix[jid] = new Map(list.map((e) => [e.id, e.rank]));

  const names = Object.keys(matrix).sort((a, b) => (Number(a) - Number(b)) || a.localeCompare(b));
  const kendall = kendallW(matrix);
  const individual = judgeAgreement(matrix);

  return {
    snapshot: snapshotId(rows, criteria),
    judges: judgeIds.size,
    contestants: complete.size,
    excludedContestants: perContestant.size - complete.size,
    kendall: {
      status: kendall.status,
      value: kendall.value ?? null,          // original full-precision W
      rounded: kendall.rounded ?? null,      // W to 2 decimals (half-up) — displayed + classified
      level: kendall.level ?? null,
      label: kendall.label ?? null,
      description: kendall.description ?? null,
      reason: kendall.reason ?? null,
      hasTies: kendall.hasTies ?? false,
      scale: KENDALL_SCALE,                  // authoritative bands for the UI legend
    },
    individual: {
      status: individual.status,
      reason: individual.reason ?? null,
      lowest: individual.lowest ?? [],
      results: names.map((judge) => {
        const r = (individual.results || []).find((x) => x.judge === judge);
        return r
          ? { judge, status: r.status, rho: r.rho, direction: r.direction, reason: r.reason ?? null }
          : { judge, status: 'unavailable', rho: null, direction: null, reason: individual.reason ?? null };
      }),
    },
  };
}

async function getAgreement(schoolId) {
  const [settings] = await pool.execute(
    'SELECT contest_name FROM settings WHERE school_id = ? LIMIT 1', [schoolId]
  );
  if (!settings[0]) return null;
  const [criteria, rows] = await readScoreSnapshot(schoolId);
  return { contestName: settings[0].contest_name || '', ...analyze(rows, criteria) };
}

module.exports = { analyze, getAgreement };

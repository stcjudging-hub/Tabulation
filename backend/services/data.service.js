const pool = require('../config/db');
const HttpError = require('../utils/http-error');
const aiModels = require('../ai/ai-models');
const crypto = require('crypto');
const { rankValues, rankWithTieBreakers, tieMethodsFor, parseCalcMode, numeric, round2 } = require('../utils/ranks');
const { PRESENCE_WINDOW_HOURS } = require('./session.service');
const { DEFAULT_PROVIDER, DEFAULT_MODEL, coalesceProvider, coalesceModel } = aiModels;
const { cacheGetJson, cacheSetJson, cacheDel, cacheDelPattern, CACHE_TTL_SECONDS } = require('../utils/mem-cache');
const { addHistory } = require('./history.service');
const { assertValidLogo } = require('../utils/institution');

const allDataKey      = (schoolId) => `public:get-all-data:${schoolId}`;
const systemConfigKey = (schoolId) => `public:system-config:${schoolId}`;
const schoolUiKey     = (schoolId) => `ui:html:${schoolId}:*`;

// ── ACTIVE SCHOOLS (presence-based) ──
// A school counts as ONLINE when at least one device session is alive: not
// logged out, its refresh is unexpired, and its last presence heartbeat is
// within the 24-hour inactivity window. A school with no such session (users
// closed the browser without signing out) is correctly reported as offline.
async function getActiveSchools() {
  const [rows] = await pool.execute(
    `SELECT s.id, s.school_name, s.school_logo, MAX(ss.last_seen) AS last_active_at
       FROM schools s
       JOIN sessions ss
         ON ss.school_id     = s.id
        AND ss.logged_out_at IS NULL
        AND ss.expires_at    > NOW()
        AND ss.last_seen     >= NOW() - INTERVAL 24 HOUR
      WHERE s.status = 'active'
      GROUP BY s.id, s.school_name, s.school_logo
      ORDER BY last_active_at DESC, s.id DESC
      LIMIT 100`
  );

  return {
    count:           rows.length,
    windowMinutes:   PRESENCE_WINDOW_HOURS * 60,
    schools:         rows.map((s) => ({
      id:             s.id,
      school_name:    s.school_name,
      school_logo:    s.school_logo || null,
      last_active_at: s.last_active_at,
    })),
  };
}

// ── SYSTEM CONFIG ──
async function getSystemConfig(schoolId) {
  const key = systemConfigKey(schoolId);
  const cached = await cacheGetJson(key);
  if (cached) return cached;

  const [config] = await pool.execute(
    'SELECT * FROM system_config WHERE school_id = ? ORDER BY id DESC LIMIT 1',
    [schoolId]
  );
  const result = config[0] || {};
  await cacheSetJson(key, result, CACHE_TTL_SECONDS.PUBLIC_SYSTEM_CONFIG);
  return result;
}

// ── ALL CONTEST DATA (settings + contestants + criteria) ──
async function getAllData(schoolId) {
  const key = allDataKey(schoolId);
  const cached = await cacheGetJson(key);
  if (cached) return cached;

  const [settings] = await pool.execute('SELECT * FROM settings WHERE school_id = ? LIMIT 1', [schoolId]);
  const [contestants] = await pool.execute('SELECT * FROM contestants WHERE school_id = ? ORDER BY entry_number ASC', [schoolId]);
  const [criteria] = await pool.execute('SELECT * FROM criteria WHERE school_id = ?', [schoolId]);

  const result = {
    // Coalesce legacy pre-Groq ids ('unorouter'/'codestral-latest') stored in
    // old settings rows so the Admin UI and render paths always see valid ones.
    settings: settings[0]
      ? {
          ...settings[0],
          ai_provider: aiModels.coalesceProvider(settings[0]?.ai_provider) || aiModels.DEFAULT_PROVIDER,
          ai_model:    aiModels.coalesceModel(settings[0]?.ai_model)    || aiModels.DEFAULT_MODEL,
        }
      : { contest_name: 'Event', judge_count: 3 },
    contestants,
    criteria,
  };
  await cacheSetJson(key, result, CACHE_TTL_SECONDS.PUBLIC_ALL_DATA);
  return result;
}

// Invalidates the Redis entries that mirror data written by the writes below.
async function invalidateSchoolCaches(schoolId, { system = false, ui = true } = {}) {
  await cacheDel(allDataKey(schoolId));
  if (system) await cacheDel(systemConfigKey(schoolId));
  if (ui)     await cacheDelPattern(schoolUiKey(schoolId));
}

// ── LEADERBOARD (average or rank-sum) ──
// Returns null when the school has no settings row yet, so callers decide
// how to respond (public route → empty array, protected route → 404).
//
// Main value:
//   'average' → final_score = (sum of all criterion scores) / (judges who
//               scored this contestant). Higher wins.
//   'rank'    → each judge ranks contestants by their total; total_rank is the
//               sum of those ranks. Lower wins.
//   'custom'  → base calc = custom_base ('average' | 'rank').
//
// Tie-breaking (all modes): contestants level on the main value are separated
// by a CRITERIA CASCADE — their average on the highest-weight criterion, then
// the next, and so on (equal weights → criterion created first). Only if every
// criterion is also equal is it a true tie, numbered with the active method
// (shared 1,1,3 by default; custom contests use tie_break_method).
//
// All comparisons happen at the 2-decimal precision the UI displays.
async function computeLeaderboard(schoolId, mode) {
  const calcMode = parseCalcMode(mode);
  const [settings] = await pool.execute(
    `SELECT computation_type, custom_base, tie_break_method, judge_count
       FROM settings
      WHERE school_id = ? LIMIT 1`,
    [schoolId]
  );

  if (!settings[0]) return null;

  const [criteria, rows] = await readScoreSnapshot(schoolId);
  return leaderboardFromRows(settings[0], criteria, rows, calcMode);
}

// One criteria read + one raw scores read. Everything the Final Result page
// shows is derived from this snapshot in JS, so the standings, judge summary
// and judge breakdowns can never disagree.
async function readScoreSnapshot(schoolId) {
  const [criteria] = await pool.execute(
    `SELECT id, name, percentage
       FROM criteria
      WHERE school_id = ?
      ORDER BY percentage DESC, id ASC`,
    [schoolId]
  );
  const [rows] = await pool.execute(
    `SELECT s.judge_id, s.contestant_id, s.criterion_id, s.score_value,
            c.name, c.entry_number
       FROM scores      s
       JOIN contestants c  ON c.id  = s.contestant_id AND c.school_id  = ?
       JOIN criteria    cr ON cr.id = s.criterion_id  AND cr.school_id = ?
      WHERE s.school_id = ?`,
    [schoolId, schoolId, schoolId]
  );
  return [criteria, rows];
}

// Pure: settings + snapshot → ranked standings. `calcMode` ('average' | 'rank' |
// null) overrides the configured base calculation WITHOUT touching settings.
// In rank mode the result carries no raw-score-derived field (final_score).
function leaderboardFromRows(settingsRow, criteria, rows, calcMode = null) {
  const methods = tieMethodsFor(settingsRow, calcMode);
  const settings = [settingsRow];

  const byContestant = new Map();
  for (const r of rows) {
    let t = byContestant.get(r.contestant_id);
    if (!t) {
      t = {
        id: r.contestant_id,
        name: r.name,
        entry_number: r.entry_number,
        judges: new Set(),
        total: 0,
        perCriterion: new Map(),   // criterion_id → summed score
        perJudge: new Map(),       // judge_id     → summed score
      };
      byContestant.set(r.contestant_id, t);
    }
    const v = numeric(r.score_value);
    const jid = String(r.judge_id);
    t.judges.add(jid);
    t.total += v;
    t.perCriterion.set(r.criterion_id, (t.perCriterion.get(r.criterion_id) || 0) + v);
    t.perJudge.set(jid, (t.perJudge.get(jid) || 0) + v);
  }

  // Average mode divides by the configured judge count (when set) so a missing
  // judge counts against the contestant instead of shrinking the denominator.
  const configuredJudges = Number(settings[0].judge_count) || 0;
  const useConfigured = methods.base === 'average' && configuredJudges > 0;

  const tallies = [...byContestant.values()].map((t) => {
    const n = useConfigured ? configuredJudges : (t.judges.size || 1);
    return {
      ...t,
      final_score: round2(t.total / n),
      criterion_averages: criteria.map((cr) => round2((t.perCriterion.get(cr.id) || 0) / n)),
    };
  });

  const labels = criteria.map((cr) => `${cr.name} (${numeric(cr.percentage)}%)`);

  // ── AVERAGE MODE ─────────────────────────────────────────────────────────
  if (methods.base === 'average') {
    // Only contestants scored by every judge are ranked (see rank-sum note).
    const allJudges = new Set();
    tallies.forEach((t) => t.judges.forEach((j) => allJudges.add(j)));
    const needed = useConfigured ? configuredJudges : allJudges.size;
    const complete = tallies.filter((t) => t.judges.size >= needed);

    const ranked = rankWithTieBreakers(
      complete.map((t) => ({ ...t, value: t.final_score, tieBreakers: t.criterion_averages })),
      { ascending: false, method: methods.final, labels }
    );

    return ranked.map((r) => ({
      id:           r.id,
      name:         r.name,
      entry_number: r.entry_number,
      final_score:  r.final_score,
      rank:         r.rank,
      tied:         r.tied,
      tie_break:    r.tie_break,
    }));
  }

  // ── RANK-SUM MODE ─────────────────────────────────────────────────────────
  // Only contestants scored by EVERY participating judge are ranked. A judge
  // who skipped a contestant would otherwise add 0 to their rank-sum and make
  // them look better than fully-judged contestants. Incomplete contestants
  // appear once the remaining judges have scored them.
  const judgeIds = new Set();
  tallies.forEach((t) => t.perJudge.forEach((_, jid) => judgeIds.add(jid)));

  const complete = tallies.filter((t) => t.perJudge.size === judgeIds.size);

  // Per judge: rank every complete contestant by that judge's total.
  const rankSum = new Map(complete.map((t) => [t.id, 0]));
  for (const jid of judgeIds) {
    const list = complete.map((t) => ({ id: t.id, value: t.perJudge.get(jid) }));
    rankValues(list, { method: methods.judge, ascending: false });
    list.forEach((e) => rankSum.set(e.id, rankSum.get(e.id) + e.rank));
  }

  const final = rankWithTieBreakers(
    complete.map((t) => ({
      ...t,
      total_rank: round2(rankSum.get(t.id)),
      value: rankSum.get(t.id),
      tieBreakers: t.criterion_averages,
    })),
    { ascending: true, method: methods.final, labels }
  );

  return final.map((t) => ({
    id:           t.id,
    name:         t.name,
    entry_number: t.entry_number,
    total_rank:   t.total_rank,
    rank:         t.rank,
    tied:         t.tied,
    tie_break:    t.tie_break,
  }));
}

// ── JUDGE IDS ──
async function getJudgeIds(schoolId) {
  const [rows] = await pool.execute(
    `SELECT DISTINCT judge_id
     FROM   scores
     WHERE  school_id = ?
     ORDER  BY judge_id ASC`,
    [schoolId]
  );
  return rows.map(r => r.judge_id);
}

// `mode` ('average' | 'rank') is optional: null → configured mode. In rank mode
// the raw `total` is withheld (rank only), so rank-mode responses never expose
// raw scores. Callers that need the judge's own totals (my-scores) pass 'average'
// explicitly via { includeTotal: true }.
async function getJudgeScores(schoolId, judgeId, mode, { includeTotal } = {}) {
  const calcMode = parseCalcMode(mode);
  const [settings] = await pool.execute(
    `SELECT computation_type, custom_base, tie_break_method FROM settings WHERE school_id = ? LIMIT 1`,
    [schoolId]
  );
  const methods = tieMethodsFor(settings[0] || {}, calcMode);

  const [scores] = await pool.execute(
    `SELECT c.id, c.name, c.entry_number, SUM(s.score_value) AS total
     FROM   scores      s
     JOIN   contestants c ON c.id = s.contestant_id AND c.school_id = ?
     WHERE  s.judge_id  = ? AND s.school_id = ?
     GROUP  BY c.id`,
    [schoolId, judgeId, schoolId]
  );

  const ranked = rankValues(
    scores.map(r => ({ ...r, total: numeric(r.total), value: numeric(r.total) })),
    { method: methods.judge, ascending: false }
  );

  const hideTotal = methods.base === 'rank' && !includeTotal;
  return ranked.map(r => ({
    id:           r.id,
    name:         r.name,
    entry_number: r.entry_number,
    ...(hideTotal ? {} : { total: r.total }),
    rank:         r.rank,
  }));
}

// ── FINAL RESULT SNAPSHOT (one read → standings + every judge's view) ──
// Authenticated, mode-aware replacement for the per-judge request fan-out.
async function getResults(schoolId, mode) {
  const calcMode = parseCalcMode(mode);
  const [settings] = await pool.execute(
    `SELECT computation_type, custom_base, tie_break_method, judge_count
       FROM settings WHERE school_id = ? LIMIT 1`,
    [schoolId]
  );
  if (!settings[0]) return null;

  const methods = tieMethodsFor(settings[0], calcMode);
  const configured = tieMethodsFor(settings[0]).base;
  const [criteria, rows] = await readScoreSnapshot(schoolId);

  const standings = leaderboardFromRows(settings[0], criteria, rows, calcMode);
  const matrix = judgeRankMatrix(rows, methods.judge);

  const judgeIds = [...matrix.keys()].sort((a, b) => (Number(a) - Number(b)) || String(a).localeCompare(String(b)));
  const hideTotal = methods.base === 'rank';
  const judges = {};
  for (const jid of judgeIds) {
    judges[jid] = matrix.get(jid).map((e) => ({
      id: e.id, name: e.name, entry_number: e.entry_number,
      ...(hideTotal ? {} : { total: e.total }),
      rank: e.rank,
    }));
  }

  return {
    mode: methods.base,
    configuredMode: configured,
    isOfficial: methods.base === configured,
    snapshot: snapshotId(rows, criteria),
    judgeIds,
    standings,
    judges,
  };
}

// judge_id → ranked [{ id, name, entry_number, total, rank }] from raw rows.
function judgeRankMatrix(rows, method = 'midrank') {
  const per = new Map(); // judge → Map(contestant → entry)
  for (const r of rows) {
    const jid = String(r.judge_id);
    if (!per.has(jid)) per.set(jid, new Map());
    const m = per.get(jid);
    const e = m.get(r.contestant_id) || { id: r.contestant_id, name: r.name, entry_number: r.entry_number, total: 0 };
    e.total += numeric(r.score_value);
    m.set(r.contestant_id, e);
  }
  const out = new Map();
  for (const [jid, m] of per) {
    out.set(jid, rankValues(
      [...m.values()].map((e) => ({ ...e, value: e.total })),
      { method, ascending: false }
    ));
  }
  return out;
}

// Stable fingerprint of the score data + weights a result was computed from.
function snapshotId(rows, criteria) {
  const h = crypto.createHash('sha256');
  rows
    .map((r) => `${r.judge_id}|${r.contestant_id}|${r.criterion_id}|${numeric(r.score_value)}`)
    .sort()
    .forEach((line) => h.update(line + '|'));
  criteria.forEach((c) => h.update(`c${c.id}:${numeric(c.percentage)}|`));
  return h.digest('hex').slice(0, 16);
}

// ── OFFICIAL CALCULATION METHOD (audited) ──
// Previews never persist. This is the ONLY path that changes the method the
// school's official results use. Custom contests keep their tie policy: only
// custom_base changes. Original scores are never touched.
async function setOfficialMode(schoolId, adminId, mode, reason, expectedPrevious) {
  const calcMode = parseCalcMode(mode);
  const expected = parseCalcMode(expectedPrevious); // null when omitted; throws 400 if invalid
  if (!calcMode) throw new HttpError(400, "calculation type is required ('average' or 'rank').");
  const note = reason == null ? null : String(reason).trim().slice(0, 255) || null;

  const connection = await pool.getConnection();
  let previous;
  let snapshot;
  try {
    await connection.beginTransaction();
    const [rows] = await connection.execute(
      'SELECT id, computation_type, custom_base FROM settings WHERE school_id = ? LIMIT 1 FOR UPDATE',
      [schoolId]
    );
    if (!rows[0]) throw new HttpError(404, 'No settings found for this school.');
    const isCustom = rows[0].computation_type === 'custom';
    previous = isCustom ? (rows[0].custom_base || 'average') : (rows[0].computation_type || 'average');

    // Stale-write guard: the admin decided based on the method they SAW as
    // official. If another admin changed it meanwhile, refuse instead of overwriting.
    if (expected && expected !== previous) {
      throw new HttpError(409, 'The official calculation method was changed by someone else. Refresh and review before applying.');
    }

    if (previous === calcMode) {
      await connection.rollback();
      return { changed: false, mode: calcMode, previous };
    }

    if (isCustom) {
      await connection.execute('UPDATE settings SET custom_base = ? WHERE school_id = ?', [calcMode, schoolId]);
    } else {
      await connection.execute('UPDATE settings SET computation_type = ? WHERE school_id = ?', [calcMode, schoolId]);
    }

    const [criteria, scoreRows] = await readScoreSnapshot(schoolId);
    snapshot = snapshotId(scoreRows, criteria);
    await connection.execute(
      `INSERT INTO calculation_audit
         (school_id, admin_id, action, previous_type, new_type, snapshot_id, reason)
       VALUES (?, ?, 'set_official', ?, ?, ?, ?)`,
      [schoolId, adminId || null, previous, calcMode, snapshot, note]
    );
    await connection.commit();
  } catch (err) {
    try { await connection.rollback(); } catch { /* already rolled back */ }
    if (err instanceof HttpError) throw err;
    throw new HttpError(500, 'Failed to update the official calculation method: ' + err.message);
  } finally {
    connection.release();
  }

  await invalidateSchoolCaches(schoolId, { system: true, ui: false });
  try { await addHistory(schoolId); } catch (e) { console.warn('history entry failed:', e.message); }
  return { changed: true, mode: calcMode, previous, snapshot };
}

async function getCalculationAudit(schoolId, limit = 50) {
  const n = Math.min(200, Math.max(1, Number(limit) || 50));
  const [rows] = await pool.query(
    `SELECT id, admin_id, action, previous_type, new_type, snapshot_id, reason, created_at
       FROM calculation_audit WHERE school_id = ? ORDER BY id DESC LIMIT ?`,
    [schoolId, n]
  );
  return rows;
}

// ── RESET ALL DATA FOR A SCHOOL (transaction) ──
async function resetData(schoolId) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    await connection.execute('DELETE FROM scores       WHERE school_id = ?', [schoolId]);
    await connection.execute('DELETE FROM ui_cache     WHERE school_id = ?', [schoolId]);
    await connection.execute('DELETE FROM contestants  WHERE school_id = ?', [schoolId]);
    await connection.execute('DELETE FROM criteria     WHERE school_id = ?', [schoolId]);
    await connection.execute('DELETE FROM generations  WHERE school_id = ?', [schoolId]);
    await connection.execute(
      `UPDATE settings SET contest_name = '', judge_count = 3, ai_prompt = 'Modern and Professional',
       ai_model = ?, ai_provider = ?,
       computation_type = 'average', custom_base = 'average', tie_break_method = 'shared',
       contest_type = 'pageant', is_judge_locked = 0, ui_mode = 'ai'
       WHERE school_id = ?`,
      [DEFAULT_MODEL, DEFAULT_PROVIDER, schoolId]
    );
    await connection.commit();
    await invalidateSchoolCaches(schoolId);
    return { success: true, message: 'All data for your school has been cleared.' };
  } catch (err) {
    await connection.rollback();
    throw new HttpError(500, 'Failed to reset database: ' + err.message);
  } finally {
    connection.release();
  }
}

// ── SAVE CONTEST CONFIG (transaction) ──
async function saveConfig(schoolId, body) {
  const {
    contest_name, judge_count, ai_prompt, contestants: incomingContestants,
    criteria, computation_type, contest_type, is_judge_locked,
    custom_base, tie_break_method, ai_model, ai_provider, ui_mode,
  } = body;

  // Validate the complete incoming roster before any settings/scores are changed.
  let contestants;
  if (incomingContestants !== undefined) {
    if (!Array.isArray(incomingContestants)) {
      throw new HttpError(400, 'Contestants must be a list.');
    }
    const names = [];
    const compareNames = new Intl.Collator('en', { sensitivity: 'base' });
    contestants = incomingContestants.map((contestant) => {
      const name = typeof contestant?.name === 'string' ? contestant.name.trim() : '';
      if (!name || [...name].length > 255) {
        throw new HttpError(400, 'Each contestant needs a name between 1 and 255 characters.');
      }
      if (names.some((existing) => compareNames.compare(existing, name) === 0)) {
        throw new HttpError(409, `Contestant "${name}" already exists in this contest. Use a different name.`);
      }
      names.push(name);
      return { ...contestant, name };
    });
  }

  console.log(`💾 [saveConfig] school=${schoolId} provider=${ai_provider} prompt="${ai_prompt?.slice(0,60)}..." model=${ai_model} ui_mode=${ui_mode} contestants=${contestants?.length} criteria=${criteria?.length}`);

  // Diff helpers — skip delete/re-insert (and the score wipe + judge UI
  // refresh that follows) when the incoming row set already matches the DB
  // exactly. Saving the same config repeatedly must be a true no-op.
  const rowsEqual = (dbRows, incoming) => {
    if (incoming.length !== dbRows.length) return false;
    return incoming.every((row, i) => {
      const db = dbRows[i];
      const a = String(row.name || '').trim();
      const b = String(db.name || '').trim();
      if (a !== b) return false;
      const av = row.entry_number !== undefined ? Number(row.entry_number) : 0;
      const bv = db.entry_number !== undefined ? Number(db.entry_number) : db.entry_number;
      return av === Number(bv) || Number.isNaN(bv);
    });
  };
  const criteriaEqual = (dbRows, incoming) => {
    if (incoming.length !== dbRows.length) return false;
    return incoming.every((row, i) => {
      const db = dbRows[i];
      const a = String(row.name || '').trim();
      const b = String(db.name || '').trim();
      if (a !== b) return false;
      const av = row.percentage !== undefined ? Number(row.percentage) : 0;
      const bv = Number(db.percentage) || 0;
      return av === bv;
    });
  };

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    // Track whether anything the judge table renders on actually changed.
    let promptChanged = false;
    let modelChanged = false;
    let providerChanged = false;
    let modeChanged = false;

    // Use explicit UPDATE instead of INSERT ... ON DUPLICATE KEY UPDATE VALUES()
    // VALUES() is deprecated in MySQL 8+ and causes unpredictable multi-row updates
    const [existing] = await connection.execute(
      'SELECT id, ai_prompt, ai_model, ai_provider, ui_mode FROM settings WHERE school_id = ? LIMIT 1',
      [schoolId]
    );

    // Partial updates (e.g. lock/unlock sends ONLY is_judge_locked) must not
    // wipe the other stored settings, so only include fields the client
    // actually supplied in the UPDATE.
    const scalarFields = {
      contest_name:     () => contest_name ?? '',
      contest_type:     () => contest_type ?? 'pageant',
      judge_count:      () => judge_count ?? 3,
      ai_prompt:        () => ai_prompt ?? '',
      ai_model:         () => ai_model ?? DEFAULT_MODEL,
      ai_provider:      () => ai_provider ?? DEFAULT_PROVIDER,
      ui_mode:          () => ui_mode ?? 'ai',
      computation_type: () => computation_type ?? 'average',
      custom_base:      () => custom_base ?? 'average',
      tie_break_method: () => tie_break_method ?? 'shared',
      is_judge_locked:  () => is_judge_locked ?? 0,
    };

    // Backend validation — never trust frontend values. When the admin saves an
    // AI provider and/or model, the resulting combination MUST be one of the
    // allowed ones from the centralized config (Groq/Gemini + their
    // configured model ids). Invalid pairs are rejected outright. Legacy
    // pre-Groq 'unorouter'/'codestral-latest' values from old DB rows are
    // coalesced first so those rows validate + save under the new names.
    if (Object.prototype.hasOwnProperty.call(body, 'ai_provider') ||
        Object.prototype.hasOwnProperty.call(body, 'ai_model')) {
      const currentProvider = aiModels.coalesceProvider(ai_provider || existing[0]?.ai_provider) || DEFAULT_PROVIDER;
      const currentModel = aiModels.coalesceModel(ai_model || existing[0]?.ai_model) || DEFAULT_MODEL;
      try {
        aiModels.assertValidProviderModel(currentProvider, currentModel);
      } catch (err) {
        throw new HttpError(400, err.message);
      }
    }

    if (existing.length > 0) {
      // Row exists — UPDATE only this school's row, and only the columns
      // present in the request body so sparse saves can't wipe other settings.
      const updates = Object.keys(scalarFields)
        .filter((field) => Object.prototype.hasOwnProperty.call(body, field));
      const assignments = updates.map((field) => `${field} = ?`).join(', ');

      if (updates.length === 0) {
        throw new HttpError(400, 'No settings fields provided.');
      }

      if (updates.includes('ai_prompt')) {
        promptChanged = (ai_prompt ?? '') !== (existing[0]?.ai_prompt ?? '');
      }
      if (updates.includes('ai_model')) {
        modelChanged = (ai_model ?? DEFAULT_MODEL) !== (aiModels.coalesceModel(existing[0]?.ai_model) || DEFAULT_MODEL);
      }
      if (updates.includes('ai_provider')) {
        providerChanged = (ai_provider ?? DEFAULT_PROVIDER) !== (aiModels.coalesceProvider(existing[0]?.ai_provider) || DEFAULT_PROVIDER);
      }
      if (updates.includes('ui_mode')) {
        modeChanged = (ui_mode ?? 'ai') !== (existing[0]?.ui_mode || 'ai');
      }

      console.log(`📝 [saveConfig] UPDATE fields=${updates.join(',')} promptChanged=${promptChanged} modelChanged=${modelChanged} providerChanged=${providerChanged} modeChanged=${modeChanged}`);

      await connection.execute(
        `UPDATE settings SET ${assignments} WHERE school_id = ?`,
        [...updates.map((field) => scalarFields[field]()), schoolId]
      );
    } else {
      // No row yet — INSERT a fresh one
      if (ai_prompt)   promptChanged = true;
      if (ai_model)    modelChanged = true;
      if (ai_provider) providerChanged = true;
      if (ui_mode)     modeChanged = true;
      console.log(`📝 [saveConfig] INSERT new row promptChanged=${promptChanged} modelChanged=${modelChanged} providerChanged=${providerChanged} modeChanged=${modeChanged}`);
      await connection.execute(
        `INSERT INTO settings
           (school_id, contest_name, contest_type, judge_count, ai_prompt, ai_model, ai_provider, ui_mode,
            computation_type, custom_base, tie_break_method, is_judge_locked)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          schoolId,
          contest_name     ?? '',
          contest_type     ?? 'pageant',
          judge_count      ?? 3,
          ai_prompt        ?? '',
          ai_model         ?? DEFAULT_MODEL,
          ai_provider      ?? DEFAULT_PROVIDER,
          ui_mode          ?? 'ai',
          computation_type ?? 'average',
          custom_base      ?? 'average',
          tie_break_method ?? 'shared',
          is_judge_locked  ?? 0,
        ]
      );
    }

    const [readback] = await connection.execute(
      'SELECT ui_mode, ai_prompt FROM settings WHERE school_id = ?',
      [schoolId]
    );
    console.log(`🔎 [saveConfig] post-write readback school=${schoolId} rows=${readback.length} ui_mode=${readback[0]?.ui_mode} ai_prompt="${String(readback[0]?.ai_prompt ?? '').slice(0, 60)}"`);

    const waiting = [];

    if (contestants !== undefined && criteria !== undefined) {
      const [existingContestants] = await connection.execute(
        'SELECT id, name, entry_number FROM contestants WHERE school_id = ? ORDER BY entry_number ASC, id ASC',
        [schoolId]
      );
      const [existingCriteria] = await connection.execute(
        'SELECT id, name, percentage FROM criteria WHERE school_id = ? ORDER BY id ASC',
        [schoolId]
      );
      const contestantsChanged = !rowsEqual(existingContestants, contestants);
      const criteriaChanged    = !criteriaEqual(existingCriteria, criteria);

      // Contestants/criteria are deleted and re-inserted below with NEW ids,
      // so any existing scores (which reference the old ids) must be wiped
      // ONLY when those lists actually change — otherwise the foreign keys
      // fk_scores_contestant / fk_scores_criteria reject fresh submissions
      // with "Cannot add or update a child row".
      //
      // Rendering-only changes (ai_prompt, ai_model, ai_provider, ui_mode,
      // computation_type, lock toggle…) keep the exact same contestant and
      // criterion ids, so the judges' submitted scores remain valid. They
      // must NOT be wiped or the leaderboard instantly shows empty standings
      // ("No scores submitted yet") right after a prompt tweak.
      if (contestantsChanged || criteriaChanged) {
        await connection.execute('DELETE FROM scores WHERE school_id = ?', [schoolId]);
      }

      // NOTE: ui_cache is intentionally NOT cleared here. It acts as an
      // archive/debug log of every generated design (AI and Default-mode
      // saves alike) so old layouts can be inspected later. The judge always
      // fetches the LATEST single row, so stale rows never surface.

      if (contestantsChanged) {
        await connection.execute('DELETE FROM contestants WHERE school_id = ?', [schoolId]);
        for (const c of contestants) {
          waiting.push([
            'INSERT INTO contestants (school_id, name, entry_number) VALUES (?, ?, ?)',
            [schoolId, c.name || 'Unnamed', c.entry_number || 0],
          ]);
        }
      }

      if (criteriaChanged) {
        await connection.execute('DELETE FROM criteria WHERE school_id = ?', [schoolId]);
        for (const cr of criteria) {
          waiting.push([
            'INSERT INTO criteria (school_id, name, percentage) VALUES (?, ?, ?)',
            [schoolId, cr.name || 'New Criteria', cr.percentage || 0],
          ]);
        }
      }
    } else {
      // Single-list saves (e.g. partial payloads) — keep legacy behavior:
      // clear scores and rebuild whichever list was supplied.
      if (contestants !== undefined || criteria !== undefined) {
        await connection.execute('DELETE FROM scores WHERE school_id = ?', [schoolId]);
      }

      if (contestants !== undefined) {
        await connection.execute('DELETE FROM contestants WHERE school_id = ?', [schoolId]);
        for (const c of contestants) {
          waiting.push([
            'INSERT INTO contestants (school_id, name, entry_number) VALUES (?, ?, ?)',
            [schoolId, c.name || 'Unnamed', c.entry_number || 0],
          ]);
        }
      }

      if (criteria !== undefined) {
        await connection.execute('DELETE FROM criteria WHERE school_id = ?', [schoolId]);
        for (const cr of criteria) {
          waiting.push([
            'INSERT INTO criteria (school_id, name, percentage) VALUES (?, ?, ?)',
            [schoolId, cr.name || 'New Criteria', cr.percentage || 0],
          ]);
        }
      }
    }

    for (const [sql, vals] of waiting) {
      try {
        await connection.execute(sql, vals);
      } catch (error) {
        // MySQL is authoritative (including its collation rules and concurrent writes).
        if (error.code === 'ER_DUP_ENTRY' && sql.startsWith('INSERT INTO contestants ')) {
          throw new HttpError(409, 'A contestant with this name already exists in this contest. Use a different name.');
        }
        throw error;
      }
    }

    await connection.commit();
    await invalidateSchoolCaches(schoolId);

    // Every admin save gets one config_history row — a full post-save snapshot.
    // Logged here (outside the transaction) so a history write failure can
    // never roll back an otherwise-valid save; it is only surfaced as a warn.
    try {
      const entry = await addHistory(schoolId);
      console.log(`📜 [saveConfig] history entry #${entry.id} logged school=${schoolId}`);
    } catch (historyErr) {
      console.warn(`⚠️  [saveConfig] failed to log history school=${schoolId}:`, historyErr.message);
    }

    return { success: true, message: 'Configuration saved!' };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

// ── SAVE SYSTEM CONFIG ──
async function saveSystemConfig(schoolId, body) {
  const {
    school_name, portal_name, school_logo, background_logo,
    primary_color, secondary_color, footer_text, logo_radius,
    header_template,
  } = body;
  assertValidLogo(school_logo, 'Institution logo');
  assertValidLogo(background_logo, 'Background logo');

  await pool.execute(
    `INSERT INTO system_config
       (school_id, school_name, portal_name, school_logo, background_logo,
        primary_color, secondary_color, footer_text, logo_radius, header_template)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       school_name     = VALUES(school_name),
       portal_name     = VALUES(portal_name),
       school_logo     = VALUES(school_logo),
       background_logo = VALUES(background_logo),
       primary_color   = VALUES(primary_color),
       secondary_color = VALUES(secondary_color),
       footer_text     = VALUES(footer_text),
       logo_radius     = VALUES(logo_radius),
       header_template = VALUES(header_template)`,
    [
      schoolId,
      school_name     || null,
      portal_name     || null,
      school_logo     || null,
      background_logo || null,
      primary_color   || '#22c55e',
      secondary_color || '#0f172a',
      footer_text     || null,
      logo_radius     != null ? Number(logo_radius) : 12,
      header_template || 'structured',
    ]
  );

  await invalidateSchoolCaches(schoolId, { system: true, ui: false });

  return { success: true, message: 'System configuration updated.' };
}

module.exports = {
  getSystemConfig,
  getAllData,
  getActiveSchools,
  computeLeaderboard,
  getJudgeIds,
  getJudgeScores,
  getResults,
  readScoreSnapshot,
  judgeRankMatrix,
  snapshotId,
  setOfficialMode,
  getCalculationAudit,
  resetData,
  saveConfig,
  saveSystemConfig,
};

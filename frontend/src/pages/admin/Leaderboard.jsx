// pages/LeaderBoard.jsx
import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../../services/api';
import { getSchoolId } from '../../utils/getSchoolId';
import { usePresence } from '../../hooks/usePresence';
import { useConfigChange } from '../../context/ConfigChangeContext';
import {
  ExportAllPanel,
  ErrorState, FullscreenView, HeroBanner, LoadingState, NavBar, RefreshBar,
  Table1FinalStandings, Table2JudgeSummary, Table3JudgeBreakdowns,
  exportToCSV, exportToXLSX, exportToPNG,
  AiResultsSummary, CalculationSwitch
} from './leaderboard/index';
import ConfirmDialog from '../../components/ui/ConfirmDialog';

const DEFAULT_FS_CONFIG = {
  bgColor:      '#1B4332',
  accentColor:  '#1B4332',
  textColor:    '#ffffff',
  titleText:    '',
  subtitleText: '',
};

const LeaderBoard = () => {
  usePresence('admin');
  const navigate = useNavigate();
  const { changeCount: configChangeCount } = useConfigChange();
  const [loading,      setLoading]      = useState(true);
  const [error,        setError]        = useState(null);
  const [data,         setData]         = useState({ contestants: [], criteria: [], settings: {} });
  const [standings,    setStandings]    = useState([]);
  const [judgeScores,  setJudgeScores]  = useState({});
  const [judgeIds,     setJudgeIds]     = useState([]);
  // Calculation preview state. `meta` describes the data CURRENTLY displayed
  // (single source of truth for every table/export); `selectedMode` is only the
  // admin's pick while a request is in flight.
  const [meta,         setMeta]         = useState({ mode: null, configuredMode: null, isOfficial: true, snapshot: null });
  const [selectedMode, setSelectedMode] = useState(null);
  const [switching,    setSwitching]    = useState(false);
  const [switchError,  setSwitchError]  = useState(null);
  const [confirmOpen,  setConfirmOpen]  = useState(false);
  const [confirming,   setConfirming]   = useState(false);
  const modeRef = useRef(null);   // null -> follow the configured method
  const reqSeq  = useRef(0);      // only the newest request may update the page
  const shownRef = useRef(null);  // mode currently on screen
  const [lastRefresh,  setLastRefresh]  = useState(null);
  const [refreshing,   setRefreshing]   = useState(false);
  const [notice,       setNotice]       = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fsConfig,     setFsConfig]     = useState(DEFAULT_FS_CONFIG);
  const [fsSaving,     setFsSaving]     = useState(false);
  const [fsSaved,      setFsSaved]      = useState(false);

  // ── Load fullscreen config from backend ──────────────────────
  const loadFsConfig = useCallback(async () => {
    const schoolId = getSchoolId();
    if (!schoolId) return;
    try {
      const res = await apiClient.get(`/leaderboard/fullscreen-config?school_id=${schoolId}`);
      if (res && !res.error) {
        setFsConfig({
          bgColor:      res.bg_color      || DEFAULT_FS_CONFIG.bgColor,
          accentColor:  res.accent_color  || DEFAULT_FS_CONFIG.accentColor,
          textColor:    res.text_color    || DEFAULT_FS_CONFIG.textColor,
          titleText:    res.title_text    || DEFAULT_FS_CONFIG.titleText,
          subtitleText: res.subtitle_text || DEFAULT_FS_CONFIG.subtitleText,
        });
      }
    } catch {
      // silent — just use defaults
    }
  }, []);

  // ── Save fullscreen config to backend ────────────────────────
  const saveFsConfig = useCallback(async () => {
    const schoolId = getSchoolId();
    if (!schoolId) return;
    setFsSaving(true);
    try {
      await apiClient.post('/leaderboard/fullscreen-config', {
        school_id:    schoolId,
        bg_color:     fsConfig.bgColor,
        accent_color: fsConfig.accentColor,
        text_color:   fsConfig.textColor,
        title_text:   fsConfig.titleText,
        subtitle_text: fsConfig.subtitleText,
      });
      setFsSaved(true);
      setTimeout(() => setFsSaved(false), 2000);
    } catch (err) {
      console.error('[LeaderBoard] save fsConfig failed:', err.message);
    } finally {
      setFsSaving(false);
    }
  }, [fsConfig]);

  // silent=true skips the full-page <LoadingState> - background refreshes (live
  // config signal, the 15s poll) must swap the numbers in place, never flicker.
  // One authenticated /results call returns standings + every judge's view from
  // a single score snapshot (no per-judge request fan-out). A response is applied
  // only if it belongs to the newest request, so a slow older reply can never
  // overwrite a newer selection.
  const fetchResults = useCallback(async (silent = false) => {
    const seq = ++reqSeq.current;
    if (!silent) setLoading(true);
    setError(null);
    try {
      const schoolId = getSchoolId();
      if (!schoolId) throw new Error('Could not determine school ID from session. Please log in again.');

      const query = modeRef.current ? `?mode=${modeRef.current}` : '';
      const [configData, res] = await Promise.all([
        apiClient.get(`/public/get-all-data?school_id=${schoolId}`),
        apiClient.get(`/results${query}`),
      ]);
      if (seq !== reqSeq.current) return;   // superseded by a newer request

      const safeConfig = configData || { contestants: [], criteria: [], settings: {} };
      setData(safeConfig);

      const lbArray = Array.isArray(res?.standings) ? res.standings : [];
      setStandings(lbArray.map((item, idx) => ({ ...item, rank: item.rank ?? idx + 1 })));

      const judgeCount = Number(safeConfig?.settings?.judge_count) || 0;
      const ids = Array.isArray(res?.judgeIds) && res.judgeIds.length > 0
        ? res.judgeIds
        : Array.from({ length: judgeCount }, (_, i) => i + 1);
      setJudgeIds(ids);
      setJudgeScores(res?.judges || {});
      shownRef.current = res?.mode || null;
      setMeta({
        mode: res?.mode || null,
        configuredMode: res?.configuredMode || null,
        isOfficial: res?.isOfficial !== false,
        snapshot: res?.snapshot || null,
      });
      setSelectedMode(res?.mode || null);
      setSwitchError(null);
      setLastRefresh(new Date());
    } catch (err) {
      if (seq !== reqSeq.current) return;
      console.error('[LeaderBoard] Fetch error:', err);
      if (silent) {
        // Keep showing the last good data; surface the failure only for a switch.
        if (modeRef.current && modeRef.current !== shownRef.current) {
          setSwitchError('Could not load that calculation. Showing the previous results.');
          modeRef.current = shownRef.current;
          setSelectedMode(shownRef.current);
        }
      } else {
        setError(err.message || 'Failed to load results.');
      }
    } finally {
      if (seq === reqSeq.current) { setLoading(false); setSwitching(false); }
    }
  }, []);

  const handleModeChange = useCallback((next) => {
    const current = modeRef.current || shownRef.current;
    if (next === current && !switching) return;
    modeRef.current = next;
    setSelectedMode(next);
    setSwitchError(null);
    setSwitching(true);
    fetchResults(true);
  }, [fetchResults, switching]);

  const makeOfficial = useCallback(async () => {
    setConfirming(true);
    try {
      const applied = shownRef.current;
      await apiClient.post('/results/official', { mode: applied, expected_previous: meta.configuredMode });
      setConfirmOpen(false);
      modeRef.current = null;               // follow the (new) saved method
      await fetchResults(true);
      setNotice(`${applied === 'rank' ? 'Rank Sum' : 'Average'} is now the official calculation method.`);
      setTimeout(() => setNotice(null), 5000);
    } catch (err) {
      setConfirmOpen(false);
      setSwitchError(err.message || 'Could not update the official calculation method.');
      fetchResults(true);                   // re-sync with whatever is actually saved
    } finally {
      setConfirming(false);
    }
  }, [fetchResults, meta.configuredMode]);

  // Drop the preview and go back to the saved (official) method.
  const cancelPreview = useCallback(() => {
    modeRef.current = null;
    setSwitchError(null);
    setSwitching(true);
    fetchResults(true);
  }, [fetchResults]);

  // Manual refresh keeps the current tables on screen and only spins the button.
  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    try { await fetchResults(true); } finally { setRefreshing(false); }
  }, [fetchResults]);

  useEffect(() => {
    fetchResults();
    loadFsConfig();
  }, [fetchResults, loadFsConfig]);

  // Real-time: judges' submitted scores and admin saves broadcast a config-change
  // signal (ConfigChangeContext). Refetch immediately so the standings reflect
  // new submissions without waiting for the poll or the manual Refresh button.
  const prevConfigChange = useRef(configChangeCount);
  useEffect(() => {
    if (prevConfigChange.current === configChangeCount) return;
    prevConfigChange.current = configChangeCount;
    fetchResults(true);
  }, [configChangeCount, fetchResults]);

  // Light background poll as a cross-device fallback (BroadcastChannel is
  // same-browser only — a judge scoring from another device is still picked up).
  const fullscreenRef = useRef(isFullscreen);
  useEffect(() => { fullscreenRef.current = isFullscreen; }, [isFullscreen]);
  useEffect(() => {
    const id = setInterval(() => {
      if (!fullscreenRef.current) fetchResults(true);
    }, 15000);
    return () => clearInterval(id);
  }, [fetchResults]);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setIsFullscreen(false); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  // The mode of the data actually on screen (from the server response), so the
  // tables, hero, fullscreen view and every export always agree.
  const isRankMode = meta.mode === 'rank';
  const modeLabel  = isRankMode ? 'Rank Sum' : 'Average';
  const modeSlug   = isRankMode ? 'rank_sum' : 'average';
  const judgeCount  = judgeIds.length || Number(data.settings?.judge_count) || 0;
  const contestName = data.settings?.contest_name || 'Competition';

  const getJudgeScore = (name, judgeId) => {
    const found = (judgeScores[judgeId] || []).find(s => s.name === name);
    return found && found.total != null ? parseFloat(found.total) : null;
  };

  const getJudgeRank = (name, judgeId) => {
    const found = (judgeScores[judgeId] || []).find(s => s.name === name);
    return found && found.rank != null ? found.rank : null;
  };

  // Every export states the calculation type, whether it is the official method
  // or a preview, and the export date.
  const exportMeta = () => [
    ['Contest', contestName],
    ['Calculation', modeLabel],
    ['Status', meta.isOfficial ? 'Official' : 'Preview (not the official method)'],
    ['Exported', new Date().toISOString().slice(0, 10)],
  ];
  const fileBase = (suffix) => `${contestName}_${suffix}_${modeSlug}${meta.isOfficial ? '' : '_preview'}`;
  const tieNote  = (c) => c.tie_break || (c.tied ? 'True tie (all criteria equal)' : '');
  const finalCell = (c) => (isRankMode ? c.total_rank : parseFloat(c.final_score).toFixed(2));

  const standingsSheet = () => ({
    name: 'Final Standings',
    meta: exportMeta(),
    headers: ['Rank', 'Contestant', isRankMode ? 'Rank Sum' : 'Final Average', 'Tie Note'],
    rows: standings.map((c) => [c.rank, c.name, finalCell(c), tieNote(c)]),
  });

  // Rank Sum: ranks only (never raw scores). Average: scores only.
  const summarySheet = () => {
    const judgeHeaders = judgeIds.map((jId) => (isRankMode ? `Judge ${jId} Rank` : `Judge ${jId} Score`));
    return {
      name: 'Judge Summary',
      meta: exportMeta(),
      headers: ['Place', 'Contestant', ...judgeHeaders, isRankMode ? 'Rank Sum' : 'Final Avg'],
      rows: standings.map((c) => [
        c.rank, c.name,
        ...judgeIds.map((jId) => {
          if (isRankMode) return getJudgeRank(c.name, jId) ?? '-';
          const score = getJudgeScore(c.name, jId);
          return score !== null ? score.toFixed(2) : '-';
        }),
        finalCell(c),
      ]),
    };
  };

  const byRank = (a, b) => (Number(a.rank) - Number(b.rank)) || String(a.name).localeCompare(String(b.name));
  const judgeSheet = (judgeId) => ({
    name: `Judge ${judgeId}`,
    meta: exportMeta(),
    headers: isRankMode ? ['Rank', 'Contestant'] : ['Rank', 'Contestant', 'Total'],
    rows: [...(judgeScores[judgeId] || [])].sort(byRank).map((row, rIdx) => (
      isRankMode
        ? [row.rank ?? rIdx + 1, row.name]
        : [row.rank ?? rIdx + 1, row.name, parseFloat(row.total).toFixed(2)]
    )),
  });

  const exportStandingsCSV  = () => { const sh = standingsSheet(); exportToCSV(`${fileBase('standings')}.csv`, sh.headers, sh.rows, sh.meta); };
  const exportStandingsXLSX = () => exportToXLSX(`${fileBase('standings')}.xlsx`, standingsSheet());
  const exportSummaryCSV    = () => { const sh = summarySheet(); exportToCSV(`${fileBase('judge_summary')}.csv`, sh.headers, sh.rows, sh.meta); };
  const exportSummaryXLSX   = () => exportToXLSX(`${fileBase('judge_summary')}.xlsx`, summarySheet());

  const exportJudgesCSV = () => {
    const esc = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
    const lines = exportMeta().map((m) => m.map(esc).join(','));
    lines.push('');
    for (const judgeId of judgeIds) {
      const sheet = judgeSheet(judgeId);
      lines.push(`Judge ${judgeId}`);
      lines.push(sheet.headers.join(','));
      sheet.rows.forEach((r) => lines.push(r.map(esc).join(',')));
      lines.push('');
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = `${fileBase('judge_breakdowns')}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const exportJudgesXLSX = () => exportToXLSX(`${fileBase('judge_breakdowns')}.xlsx`, judgeIds.map(judgeSheet));

  const exportStandingsPNG = () => exportToPNG('table-standings', `${fileBase('standings')}.png`);
  const exportSummaryPNG   = () => exportToPNG('table-summary',   `${fileBase('judge_summary')}.png`);
  const exportJudgesPNG    = () => exportToPNG('table-judges',    `${fileBase('judge_breakdowns')}.png`);

  const handleExportAll = (selected, format) => {
    const batch = [];
    if (selected.standings) {
      batch.push(format === 'csv' ? exportStandingsCSV : format === 'xlsx' ? exportStandingsXLSX : exportStandingsPNG);
    }
    if (selected.summary) {
      batch.push(format === 'csv' ? exportSummaryCSV : format === 'xlsx' ? exportSummaryXLSX : exportSummaryPNG);
    }
    if (selected.judges) {
      batch.push(format === 'csv' ? exportJudgesCSV : format === 'xlsx' ? exportJudgesXLSX : exportJudgesPNG);
    }
    // Spread file downloads out slightly so the browser never feels a bulk save
    batch.forEach((fn, idx) => setTimeout(fn, idx * (format === 'png' ? 600 : 60)));
  };

  if (loading) return <LoadingState />;
  if (error)   return <ErrorState message={error} onRetry={() => fetchResults(false)} />;

  if (isFullscreen) {
    return (
      <FullscreenView
        data={data}
        standings={standings}
        isRankMode={isRankMode}
        onExit={() => setIsFullscreen(false)}
        onExportCSV={exportStandingsCSV}
        fsConfig={fsConfig}
        onFsConfigChange={setFsConfig}
        onSave={saveFsConfig}
        isSaving={fsSaving}
        isSaved={fsSaved}
      />
    );
  }

  return (
    <div className="bg-[var(--bg)] min-h-screen font-['Inter',sans-serif] text-[var(--text1)]">
      <NavBar />
      <HeroBanner contestName={contestName} isRankMode={isRankMode} logo={data.settings?.school_logo} />

      <main className="max-w-5xl xl:max-w-[1440px] 2xl:max-w-[1920px] 3xl:max-w-[2560px] 4xl:max-w-[3200px] mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        <CalculationSwitch
          value={selectedMode || meta.mode}
          displayMode={meta.mode}
          configuredMode={meta.configuredMode}
          isOfficial={meta.isOfficial}
          switching={switching}
          error={switchError}
          confirming={confirming}
          onChange={handleModeChange}
          onMakeOfficial={() => setConfirmOpen(true)}
          onCancelPreview={cancelPreview}
          notice={notice}
          onOpenAgreement={() => navigate('/admin/agreement')}
        >
          <ExportAllPanel onExportAll={handleExportAll} />
          <RefreshBar onRefresh={handleRefresh} refreshing={refreshing} lastRefresh={lastRefresh} />
        </CalculationSwitch>

        <div aria-busy={switching} className={`space-y-6 sm:space-y-8 transition-opacity ${switching ? 'opacity-60 pointer-events-none' : ''}`}>
          <Table1FinalStandings
            standings={standings}
            isRankMode={isRankMode}
            onFullscreen={() => setIsFullscreen(true)}
            onCSV={exportStandingsCSV}
            onPNG={exportStandingsPNG}
            onXLSX={exportStandingsXLSX}
          />

          <Table2JudgeSummary
            standings={standings}
            judgeIds={judgeIds}
            isRankMode={isRankMode}
            judgeCount={judgeCount}
            getJudgeScore={getJudgeScore}
            getJudgeRank={getJudgeRank}
            onCSV={exportSummaryCSV}
            onPNG={exportSummaryPNG}
            onXLSX={exportSummaryXLSX}
          />

          <Table3JudgeBreakdowns
            judgeIds={judgeIds}
            judgeScores={judgeScores}
            isRankMode={isRankMode}
            onCSV={exportJudgesCSV}
            onPNG={exportJudgesPNG}
            onXLSX={exportJudgesXLSX}
          />
        </div>

        <AiResultsSummary mode={meta.mode} snapshot={meta.snapshot} />
      </main>

      <ConfirmDialog
        isOpen={confirmOpen}
        danger={false}
        title={`Set ${modeLabel} as the official method?`}
        message={`Changing the calculation method may change contestant placements. Previously submitted judge scores will remain unchanged. Official standings, the public scoreboard and exports will use ${modeLabel}, and the change is recorded in the audit log.`}
        confirmLabel={confirming ? 'Saving...' : 'Set as official'}
        onConfirm={makeOfficial}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};

export default LeaderBoard;
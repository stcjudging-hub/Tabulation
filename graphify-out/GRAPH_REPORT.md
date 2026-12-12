# Graph Report - tabulation-system  (2026-12-12)

## Corpus Check
- 269 files · ~113,215 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .css 2, .example 1)

## Summary
- 1127 nodes · 2732 edges · 56 communities (47 shown, 9 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 165 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e48e5ce2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- SidebarContent.jsx
- Leaderboard.jsx
- Dashboard.jsx
- db.js
- judge.service.js
- Table1FinalStanding.jsx
- frontend/package.json
- data.service.js
- lucide-react
- ai-models.js
- ranking.test.js
- lucide-react
- useJudgeSystem.js
- project.yml
- server.js
- backend/package.json
- data.controller.js
- auth.service.js
- school.service.js
- auth.js
- backend/utils/ranks.js
- session.service.js
- school.controller.js
- location.service.js
- TODO — Admin Criteria redesign
- scripts
- React + Vite
- vercel.json
- exportService.js
- InstitutionAvatar.jsx
- Loading.jsx
- history.service.js
- src/utils/ranks.js
- Leaderboard.jsx
- FullscreenView.jsx
- useJudgeSystem.js
- api.js
- agreement.test.js
- stats.js
- email.js
- math-validation.test.js
- agreement.service.js
- results-summary.service.js
- AIConfigSection.jsx
- sectionRender.jsx
- ContestInfoSection.jsx
- JudgeSection.jsx
- sections/index.js
- ExportAllPanel.jsx
- feedback.routes.js
- CriteriaHeader.jsx
- AiDebugConsole.jsx

## God Nodes (most connected - your core abstractions)
1. `HttpError` - 75 edges
2. `react` - 66 edges
3. `lucide-react` - 56 edges
4. `getSchoolId()` - 33 edges
5. `pool` - 27 edges
6. `react-router-dom` - 24 edges
7. `LeaderBoard()` - 22 edges
8. `useJudgeSystem()` - 22 edges
9. `USALoader()` - 21 edges
10. `APP_NAME` - 21 edges

## Surprising Connections (you probably didn't know these)
- `SectionRender()` --calls--> `AiCriteriaSuggest()`  [EXTRACTED]
  frontend/src/pages/admin/sections/sectionRender.jsx → frontend/src/pages/admin/sections/AiCriteriaSuggest.jsx
- `agreement()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js
- `historyDetail()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js
- `judgeMyScores()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js
- `leaderboard()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js

## Import Cycles
- 2-file cycle: `frontend/src/pages/judge/components/HeadeerElevated.jsx -> frontend/src/pages/judge/components/index.js -> frontend/src/pages/judge/components/HeadeerElevated.jsx`
- 2-file cycle: `frontend/src/pages/judge/components/DynamicHeaderContent.jsx -> frontend/src/pages/judge/components/index.js -> frontend/src/pages/judge/components/DynamicHeaderContent.jsx`
- 2-file cycle: `frontend/src/pages/judge/components/HeaderCompact.jsx -> frontend/src/pages/judge/components/index.js -> frontend/src/pages/judge/components/HeaderCompact.jsx`
- 2-file cycle: `frontend/src/pages/judge/components/HeaderStuctured.jsx -> frontend/src/pages/judge/components/index.js -> frontend/src/pages/judge/components/HeaderStuctured.jsx`
- 2-file cycle: `frontend/src/pages/school/AddressSection.jsx -> frontend/src/pages/school/index.js -> frontend/src/pages/school/AddressSection.jsx`
- 2-file cycle: `frontend/src/pages/school/AdminAccountSection.jsx -> frontend/src/pages/school/index.js -> frontend/src/pages/school/AdminAccountSection.jsx`
- 2-file cycle: `frontend/src/pages/admin/leaderboard/ErrorState.jsx -> frontend/src/pages/admin/leaderboard/index.js -> frontend/src/pages/admin/leaderboard/ErrorState.jsx`
- 2-file cycle: `frontend/src/pages/admin/leaderboard/ExportAllPanel.jsx -> frontend/src/pages/admin/leaderboard/index.js -> frontend/src/pages/admin/leaderboard/ExportAllPanel.jsx`

## Communities (56 total, 9 thin omitted)

### Community 0 - "SidebarContent.jsx"
Cohesion: 0.14
Nodes (21): AdminSidebar(), CompetitionContext(), ICON_PROPS, MobileSidebar(), findActive(), flatItems, isItemActive(), NAV (+13 more)

### Community 1 - "Leaderboard.jsx"
Cohesion: 0.42
Nodes (7): BANDS, fmt(), JudgeAgreement(), RhoBar(), StatCard(), WScale(), HeroBanner()

### Community 2 - "Dashboard.jsx"
Cohesion: 0.28
Nodes (9): Button(), useConfigChange(), CONFIG, GenerationProgress(), Dashboard(), SectionRender(), findDuplicateContestant(), nameComparer (+1 more)

### Community 3 - "db.js"
Cohesion: 0.05
Nodes (45): caCert, caSource, dns, fs, mysql, normalizePem(), pool, readCaCert() (+37 more)

### Community 4 - "judge.service.js"
Cohesion: 0.07
Nodes (42): generate(), generationStatus(), waitForGeneration(), stream(), myScores(), myScoresRaw(), renderUICached(), submit() (+34 more)

### Community 5 - "Table1FinalStanding.jsx"
Cohesion: 0.15
Nodes (5): EXPORT_FORMATS, ExportButton(), SectionLabel(), SingleJudgeCard(), Table3JudgeBreakdowns()

### Community 6 - "frontend/package.json"
Cohesion: 0.05
Nodes (49): dependencies, axios@^1.13.6, firebase@^12.11.0, lucide-react@^1.0.1, react@^19.2.4, react-dom@^19.2.4, react-icons@^5.6.0, react-router-dom@^7.13.2 (+41 more)

### Community 7 - "data.service.js"
Cohesion: 0.15
Nodes (18): allDataKey(), crypto, getAllData(), getSystemConfig(), invalidateSchoolCaches(), resetData(), saveSystemConfig(), schoolUiKey() (+10 more)

### Community 8 - "lucide-react"
Cohesion: 0.07
Nodes (31): APP_NAME, ContactUsModal(), FeedbackSection(), Footer(), Header(), HeroSection(), ModalShell(), PrivacyPolicyModal() (+23 more)

### Community 9 - "ai-models.js"
Cohesion: 0.11
Nodes (35): assertValidProviderModel(), DEFAULT_MODEL, defaultModelFor(), getProvider(), hasModel(), listModels(), PROVIDER_NAMES, providerLabel() (+27 more)

### Community 10 - "ranking.test.js"
Cohesion: 0.10
Nodes (13): assert, dbPath, historyPath, { test }, assert, { test }, assert, CRITERIA (+5 more)

### Community 11 - "lucide-react"
Cohesion: 0.08
Nodes (35): SettingsPage(), compressImage(), CreateSchoolForm(), clearLogo(), handleLogo(), handleSubmit(), setField(), validate() (+27 more)

### Community 12 - "useJudgeSystem.js"
Cohesion: 0.05
Nodes (71): App(), EmptyState(), MobileTopBar(), USALoader(), ConfirmModal(), ErrorModal(), ModalShell(), SuccessModal() (+63 more)

### Community 13 - "project.yml"
Cohesion: 0.08
Nodes (25): activation_command, activation_command_timeout, added_modes, agent_interface, default_modes, encoding, excluded_apis, excluded_tools (+17 more)

### Community 14 - "server.js"
Cohesion: 0.13
Nodes (15): express, router, express, router, express, router, express, router (+7 more)

### Community 15 - "backend/package.json"
Cohesion: 0.11
Nodes (23): author, dependencies, bcrypt@^6.0.0, cors@^2.8.6, dotenv@^17.3.1, emailjs@^5.0.3, express@^5.2.1, jsonwebtoken@^9.0.3 (+15 more)

### Community 16 - "data.controller.js"
Cohesion: 0.08
Nodes (10): agreement(), historyDetail(), judgeMyScores(), leaderboard(), publicGetAllData(), publicJudgeIds(), publicJudgeScores(), publicLeaderboard() (+2 more)

### Community 17 - "auth.service.js"
Cohesion: 0.18
Nodes (9): bcrypt, generateResetCode(), judgeLogin(), jwt, login(), refreshSession(), requestPasswordReset(), touchPresence() (+1 more)

### Community 18 - "school.service.js"
Cohesion: 0.20
Nodes (19): resetPassword(), getFullscreenConfig(), saveFullscreenConfig(), bcrypt, createSchool(), deleteSchool(), getSchoolById(), getSchoolProfile() (+11 more)

### Community 19 - "auth.js"
Cohesion: 0.18
Nodes (10): jwt, requireAdmin(), requireAuth(), requireJudge(), requireOwnSchool(), express, router, express (+2 more)

### Community 20 - "backend/utils/ranks.js"
Cohesion: 0.32
Nodes (14): getJudgeScores(), leaderboardFromRows(), getMyScores(), assignRanks(), fallbackOrder(), normalizeMethod(), numberGroup(), numeric() (+6 more)

### Community 21 - "session.service.js"
Cohesion: 0.24
Nodes (7): createSession(), crypto, findSessionByRefresh(), generateDeviceId(), generateRefreshToken(), hashRefreshToken(), revokeSession()

### Community 22 - "school.controller.js"
Cohesion: 0.18
Nodes (4): getById(), remove(), update(), updateJudgePassword()

### Community 24 - "location.service.js"
Cohesion: 0.36
Nodes (6): getBarangays(), getCities(), getProvinces(), getRegions(), fetchPSGC(), https

### Community 25 - "TODO — Admin Criteria redesign"
Cohesion: 0.25
Nodes (7): AI tab (`?tab=ai`) layout pass, Earlier pass (visual redesign), Files touched, Layout pass (current), Open questions / follow-ups, Remaining sections — responsive/two-column pass, TODO — Admin Criteria redesign

### Community 28 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, migrate, server, start, test

### Community 29 - "React + Vite"
Cohesion: 0.50
Nodes (3): Expanding the ESLint configuration, React Compiler, React + Vite

### Community 32 - "exportService.js"
Cohesion: 0.24
Nodes (11): csvEscape(), exportToCSV(), exportToPNG(), exportToXLSX(), loadHtml2Canvas(), normalizeSheets(), resolveColor(), sanitizeElementForCapture() (+3 more)

### Community 34 - "Loading.jsx"
Cohesion: 0.32
Nodes (8): InlineLoader(), PageLoader(), SIZES, Spinner(), CalculationSwitch(), OPTIONS, LoadingState(), RefreshBar()

### Community 35 - "history.service.js"
Cohesion: 0.25
Nodes (7): saveConfig(), addHistory(), buildSnapshot(), getHistory(), getHistoryById(), latestUiCache(), parseSnapshot()

### Community 36 - "src/utils/ranks.js"
Cohesion: 0.11
Nodes (26): Table(), Confetti(), CONFETTI_PIECES, CONFETTI_COLORS, MEDAL_ICONS, MEDAL_LABEL, PODIUM_HEIGHT, PODIUM_ORDER (+18 more)

### Community 37 - "Leaderboard.jsx"
Cohesion: 0.33
Nodes (6): ConfirmDialog(), Modal(), DEFAULT_FS_CONFIG, ErrorState(), LeaderBoard(), NavBar()

### Community 38 - "FullscreenView.jsx"
Cohesion: 0.29
Nodes (7): CustomizePanel(), ColorField(), TextField(), FullscreenView(), useDebounced(), react, react-icons

### Community 39 - "useJudgeSystem.js"
Cohesion: 0.07
Nodes (26): getHydra_and_Calcu(), sanitizeAiHtml(), stripDuplicateSelects(), syncRichDisplay(), handleDeleteAllData(), handleSaveData(), loadAllData(), useConnectivity() (+18 more)

### Community 40 - "api.js"
Cohesion: 0.21
Nodes (10): handleLogout(), AiResultsSummary(), Chip(), AiCriteriaSuggest(), apiClient, getToken(), handleUnauthorized(), request() (+2 more)

### Community 41 - "agreement.test.js"
Cohesion: 0.20
Nodes (7): assert, dbPath, fakeExecute(), getConnection(), historyPath, SHEET, { test }

### Community 42 - "stats.js"
Cohesion: 0.38
Nodes (10): classifyAgreement(), commonContestantIds(), fractionalRanksAscending(), judgeAgreement(), kendallW(), pearson(), spearman(), tieTerm() (+2 more)

### Community 43 - "email.js"
Cohesion: 0.50
Nodes (6): sendFeedback(), emailShell(), escapeHtml(), sendEmail(), sendFeedbackEmail(), sendPasswordResetEmail()

### Community 44 - "math-validation.test.js"
Cohesion: 0.20
Nodes (8): computeLeaderboard(), assert, db, dbPath, historyPath, REF, run(), { test }

### Community 45 - "agreement.service.js"
Cohesion: 0.44
Nodes (8): analyze(), getAgreement(), getResults(), judgeRankMatrix(), readScoreSnapshot(), setOfficialMode(), snapshotId(), parseCalcMode()

### Community 46 - "results-summary.service.js"
Cohesion: 0.29
Nodes (10): resolveAiConfig(), buildPrompt(), extractJson(), normalizeWeights(), suggestCriteria(), buildPrompt(), gatherFacts(), round2() (+2 more)

### Community 47 - "AIConfigSection.jsx"
Cohesion: 0.25
Nodes (8): AIConfigSection(), MODE_OPTIONS, QUICK_TAGS, THEME_PRESETS, DefaultJudgeUIPreview(), SAMPLE_CONTESTANTS, SAMPLE_CRITERIA, buildStaticJudgeTable()

### Community 50 - "JudgeSection.jsx"
Cohesion: 0.39
Nodes (6): useContestContext(), ExplanationModal(), helpContent, JudgesSection(), OptionCard(), seeMoreBtnStyle

### Community 51 - "sections/index.js"
Cohesion: 0.43
Nodes (3): LogoUploadField(), HEADER_TEMPLATES, SystemConfigSection()

### Community 52 - "ExportAllPanel.jsx"
Cohesion: 0.40
Nodes (4): DownloadIcon(), ExportAllPanel(), FORMATS, TABLES

### Community 54 - "CriteriaHeader.jsx"
Cohesion: 0.50
Nodes (4): CriteriaHeader(), fmt(), TD, TH

### Community 55 - "AiDebugConsole.jsx"
Cohesion: 0.67
Nodes (3): AiDebugConsole(), Row(), STATUS_COLORS

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `FullscreenView.jsx` to `SidebarContent.jsx`, `Leaderboard.jsx`, `Dashboard.jsx`, `Table1FinalStanding.jsx`, `frontend/package.json`, `lucide-react`, `lucide-react`, `useJudgeSystem.js`, `Loading.jsx`, `Leaderboard.jsx`, `useJudgeSystem.js`, `api.js`, `AIConfigSection.jsx`, `sectionRender.jsx`, `ContestInfoSection.jsx`, `JudgeSection.jsx`, `sections/index.js`, `ExportAllPanel.jsx`, `CriteriaHeader.jsx`, `AiDebugConsole.jsx`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `SidebarContent.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `HttpError` connect `school.service.js` to `history.service.js`, `judge.service.js`, `data.service.js`, `ai-models.js`, `email.js`, `agreement.service.js`, `server.js`, `results-summary.service.js`, `data.controller.js`, `auth.service.js`, `backend/utils/ranks.js`, `school.controller.js`, `location.service.js`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `db.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05109126984126984 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `SidebarContent.jsx`, `Table1FinalStanding.jsx`, `frontend/package.json`, `Leaderboard.jsx`, `api.js`, `lucide-react`, `useJudgeSystem.js`, `useJudgeSystem.js`, `sectionRender.jsx`, `ContestInfoSection.jsx`, `JudgeSection.jsx`, `sections/index.js`, `CriteriaHeader.jsx`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `judge.service.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06766917293233082 - nodes in this community are weakly interconnected._
- **Should `frontend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05380852550663871 - nodes in this community are weakly interconnected._
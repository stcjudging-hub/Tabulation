# Graph Report - tabulation-system  (2026-12-02)

## Corpus Check
- 243 files · ~105,504 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .css 2, .example 1)

## Summary
- 992 nodes · 2424 edges · 40 communities (35 shown, 5 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 139 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2f51bad8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useJudgeSystem.js
- math-validation.test.js
- react
- db.js
- judge.service.js
- Leaderboard.jsx
- frontend/package.json
- data.service.js
- ui/index.js
- ai-models.js
- Home.jsx
- lucide-react
- components/index.js
- project.yml
- server.js
- backend/package.json
- data.controller.js
- auth.service.js
- HttpError
- auth.js
- math-validation.test.js
- session.service.js
- school.controller.js
- location.service.js
- TODO — Admin Criteria redesign
- leaderboard.routes.js
- scripts
- React + Vite
- vercel.json
- Table1FinalStanding.jsx
- ranking.test.js
- history.service.js
- CustomizePanel.jsx
- src/utils/ranks.js
- exportService.js
- Podium.jsx
- criteria-ai.service.js

## God Nodes (most connected - your core abstractions)
1. `HttpError` - 67 edges
2. `react` - 61 edges
3. `lucide-react` - 52 edges
4. `getSchoolId()` - 33 edges
5. `pool` - 25 edges
6. `USALoader()` - 24 edges
7. `LeaderBoard()` - 23 edges
8. `useJudgeSystem()` - 22 edges
9. `react-router-dom` - 22 edges
10. `JudgeTable()` - 21 edges

## Surprising Connections (you probably didn't know these)
- `historyDetail()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js
- `judgeMyScores()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js
- `leaderboard()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js
- `publicGetAllData()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js
- `publicJudgeIds()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js

## Import Cycles
- 2-file cycle: `frontend/src/pages/judge/components/HeadeerElevated.jsx -> frontend/src/pages/judge/components/index.js -> frontend/src/pages/judge/components/HeadeerElevated.jsx`
- 2-file cycle: `frontend/src/pages/judge/components/DynamicHeaderContent.jsx -> frontend/src/pages/judge/components/index.js -> frontend/src/pages/judge/components/DynamicHeaderContent.jsx`
- 2-file cycle: `frontend/src/pages/judge/components/HeaderCompact.jsx -> frontend/src/pages/judge/components/index.js -> frontend/src/pages/judge/components/HeaderCompact.jsx`
- 2-file cycle: `frontend/src/pages/judge/components/HeaderStuctured.jsx -> frontend/src/pages/judge/components/index.js -> frontend/src/pages/judge/components/HeaderStuctured.jsx`
- 2-file cycle: `frontend/src/pages/admin/leaderboard/ErrorState.jsx -> frontend/src/pages/admin/leaderboard/index.js -> frontend/src/pages/admin/leaderboard/ErrorState.jsx`
- 2-file cycle: `frontend/src/pages/admin/leaderboard/ExportAllPanel.jsx -> frontend/src/pages/admin/leaderboard/index.js -> frontend/src/pages/admin/leaderboard/ExportAllPanel.jsx`
- 2-file cycle: `frontend/src/pages/school/AddressSection.jsx -> frontend/src/pages/school/index.js -> frontend/src/pages/school/AddressSection.jsx`
- 2-file cycle: `frontend/src/pages/school/AdminAccountSection.jsx -> frontend/src/pages/school/index.js -> frontend/src/pages/school/AdminAccountSection.jsx`

## Communities (40 total, 5 thin omitted)

### Community 0 - "useJudgeSystem.js"
Cohesion: 0.06
Nodes (66): ConfigChangeContext, ConfigChangeProvider(), useConfigChange(), authFetch(), ContestContext, ContestProvider(), getAuthToken(), getHydra_and_Calcu() (+58 more)

### Community 1 - "math-validation.test.js"
Cohesion: 0.23
Nodes (18): computeLeaderboard(), getJudgeScores(), getMyScores(), submitScores(), gatherFacts(), round2(), stddev(), assignRanks() (+10 more)

### Community 2 - "react"
Cohesion: 0.05
Nodes (62): App(), LogoUploadField(), MobileTopBar(), navItems, Sidebar(), Button(), AuthContext, AuthProvider() (+54 more)

### Community 3 - "db.js"
Cohesion: 0.05
Nodes (48): caCert, caSource, dns, fs, mysql, normalizePem(), pool, readCaCert() (+40 more)

### Community 4 - "judge.service.js"
Cohesion: 0.07
Nodes (41): generate(), generationStatus(), waitForGeneration(), stream(), myScores(), myScoresRaw(), renderUICached(), submit() (+33 more)

### Community 5 - "Leaderboard.jsx"
Cohesion: 0.12
Nodes (16): EXPORT_FORMATS, AiResultsSummary(), Chip(), SparkIcon(), CheckIcon(), DEFAULT_FS_CONFIG, DownloadIcon(), ErrorState() (+8 more)

### Community 6 - "frontend/package.json"
Cohesion: 0.06
Nodes (48): dependencies, axios@^1.13.6, firebase@^12.11.0, lucide-react@^1.0.1, react@^19.2.4, react-dom@^19.2.4, react-router-dom@^7.13.2, xlsx@^0.18.5 (+40 more)

### Community 7 - "data.service.js"
Cohesion: 0.17
Nodes (17): allDataKey(), getAllData(), getSystemConfig(), invalidateSchoolCaches(), resetData(), saveSystemConfig(), schoolUiKey(), systemConfigKey() (+9 more)

### Community 8 - "ui/index.js"
Cohesion: 0.10
Nodes (25): EmptyState(), ConfirmDialog(), USALoader(), Modal(), ConfirmModal(), ErrorModal(), ModalShell(), SuccessModal() (+17 more)

### Community 9 - "ai-models.js"
Cohesion: 0.11
Nodes (35): assertValidProviderModel(), DEFAULT_MODEL, defaultModelFor(), getProvider(), hasModel(), listModels(), PROVIDER_NAMES, providerLabel() (+27 more)

### Community 10 - "Home.jsx"
Cohesion: 0.14
Nodes (17): ContactUsModal(), FeedbackSection(), Footer(), Header(), HeroSection(), ModalShell(), PrivacyPolicyModal(), RoleCard() (+9 more)

### Community 11 - "lucide-react"
Cohesion: 0.09
Nodes (25): compressImage(), CreateSchoolForm(), handleLogo(), handleSubmit(), setField(), validate(), useLocationData(), AddressSection() (+17 more)

### Community 12 - "components/index.js"
Cohesion: 0.14
Nodes (17): AiDebugConsole(), Row(), STATUS_COLORS, DynamicHeaderContent(), HeaderElevated(), HeaderCompact(), HeaderStructured(), JudgeHeader() (+9 more)

### Community 13 - "project.yml"
Cohesion: 0.08
Nodes (25): activation_command, activation_command_timeout, added_modes, agent_interface, default_modes, encoding, excluded_apis, excluded_tools (+17 more)

### Community 14 - "server.js"
Cohesion: 0.12
Nodes (15): express, router, express, router, express, router, express, router (+7 more)

### Community 15 - "backend/package.json"
Cohesion: 0.11
Nodes (23): author, dependencies, bcrypt@^6.0.0, cors@^2.8.6, dotenv@^17.3.1, emailjs@^5.0.3, express@^5.2.1, jsonwebtoken@^9.0.3 (+15 more)

### Community 16 - "data.controller.js"
Cohesion: 0.09
Nodes (8): historyDetail(), judgeMyScores(), leaderboard(), publicGetAllData(), publicJudgeIds(), publicJudgeScores(), publicLeaderboard(), publicSystemConfig()

### Community 17 - "auth.service.js"
Cohesion: 0.15
Nodes (15): bcrypt, generateResetCode(), judgeLogin(), jwt, login(), refreshSession(), requestPasswordReset(), touchPresence() (+7 more)

### Community 18 - "HttpError"
Cohesion: 0.20
Nodes (15): resetPassword(), getFullscreenConfig(), saveFullscreenConfig(), bcrypt, createSchool(), deleteSchool(), getSchoolById(), getSchoolProfile() (+7 more)

### Community 19 - "auth.js"
Cohesion: 0.19
Nodes (8): jwt, requireAuth(), requireJudge(), express, router, express, router, isSessionActive()

### Community 20 - "math-validation.test.js"
Cohesion: 0.12
Nodes (10): assert, dbPath, historyPath, { test }, assert, db, dbPath, historyPath (+2 more)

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

### Community 32 - "Table1FinalStanding.jsx"
Cohesion: 0.19
Nodes (7): ExportButton(), Table(), getMedalClass(), SectionLabel(), SingleJudgeCard(), Table2JudgeSummary(), Table3JudgeBreakdowns()

### Community 33 - "ranking.test.js"
Cohesion: 0.20
Nodes (7): assert, CRITERIA, db, dbPath, historyPath, PEOPLE, { test }

### Community 35 - "history.service.js"
Cohesion: 0.25
Nodes (7): saveConfig(), addHistory(), buildSnapshot(), getHistory(), getHistoryById(), latestUiCache(), parseSnapshot()

### Community 36 - "CustomizePanel.jsx"
Cohesion: 0.57
Nodes (4): CustomizePanel(), ColorField(), TextField(), useDebounced()

### Community 39 - "src/utils/ranks.js"
Cohesion: 0.18
Nodes (17): Table1FinalStandings(), FooterInfo(), Hero(), IdentityMissing(), RankingsCards(), RankingsTable(), JudgeScoreboard(), JudgeRoutes() (+9 more)

### Community 41 - "exportService.js"
Cohesion: 0.28
Nodes (10): csvEscape(), exportToCSV(), exportToPNG(), exportToXLSX(), loadHtml2Canvas(), normalizeSheets(), resolveColor(), sanitizeElementForCapture() (+2 more)

### Community 48 - "Podium.jsx"
Cohesion: 0.19
Nodes (15): react-icons@^5.6.0, Confetti(), CONFETTI_PIECES, CONFETTI_COLORS, MEDAL_ICONS, MEDAL_LABEL, PODIUM_HEIGHT, PODIUM_ORDER (+7 more)

### Community 52 - "criteria-ai.service.js"
Cohesion: 0.70
Nodes (4): buildPrompt(), extractJson(), normalizeWeights(), suggestCriteria()

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `useJudgeSystem.js`, `CustomizePanel.jsx`, `Leaderboard.jsx`, `frontend/package.json`, `src/utils/ranks.js`, `ui/index.js`, `Home.jsx`, `lucide-react`, `components/index.js`, `Podium.jsx`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `useJudgeSystem.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06367041198501873 - nodes in this community are weakly interconnected._
- **Why does `HttpError` connect `HttpError` to `math-validation.test.js`, `history.service.js`, `judge.service.js`, `db.js`, `data.service.js`, `ai-models.js`, `server.js`, `data.controller.js`, `auth.service.js`, `criteria-ai.service.js`, `school.controller.js`, `location.service.js`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.050505050505050504 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `components/index.js` to `useJudgeSystem.js`, `react`, `Leaderboard.jsx`, `frontend/package.json`, `ui/index.js`, `Home.jsx`, `lucide-react`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `db.js` be split into smaller, more focused modules?**
  _Cohesion score 0.050203527815468114 - nodes in this community are weakly interconnected._
- **Should `judge.service.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06948051948051948 - nodes in this community are weakly interconnected._
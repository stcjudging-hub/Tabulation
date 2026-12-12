# Graph Report - tabulation-system  (2026-12-12)

## Corpus Check
- 255 files · ~112,153 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .css 2, .example 1)

## Summary
- 1062 nodes · 2692 edges · 46 communities (41 shown, 5 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 164 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fcf1935b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- react-router-dom
- sectionRender.jsx
- db.js
- judge.service.js
- leaderboard/index.js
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
- HttpError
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
- api.js
- Loading.jsx
- history.service.js
- main.jsx
- History.jsx
- AIConfigSection.jsx
- useJudgeSystem.js
- agreement.test.js
- stats.js
- email.js
- agreement.service.js
- results-summary.service.js
- results-summary.service.js

## God Nodes (most connected - your core abstractions)
1. `HttpError` - 75 edges
2. `react` - 61 edges
3. `lucide-react` - 55 edges
4. `getSchoolId()` - 33 edges
5. `pool` - 27 edges
6. `react-router-dom` - 24 edges
7. `USALoader()` - 23 edges
8. `APP_NAME` - 22 edges
9. `useJudgeSystem()` - 22 edges
10. `LeaderBoard()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `publicSystemConfig()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js
- `publicGetAllData()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js
- `publicLeaderboard()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js
- `publicJudgeIds()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js
- `publicJudgeScores()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js

## Import Cycles
- 2-file cycle: `frontend/src/pages/admin/leaderboard/ErrorState.jsx -> frontend/src/pages/admin/leaderboard/index.js -> frontend/src/pages/admin/leaderboard/ErrorState.jsx`
- 2-file cycle: `frontend/src/pages/admin/leaderboard/ExportAllPanel.jsx -> frontend/src/pages/admin/leaderboard/index.js -> frontend/src/pages/admin/leaderboard/ExportAllPanel.jsx`
- 2-file cycle: `frontend/src/pages/judge/components/HeadeerElevated.jsx -> frontend/src/pages/judge/components/index.js -> frontend/src/pages/judge/components/HeadeerElevated.jsx`
- 2-file cycle: `frontend/src/pages/judge/components/DynamicHeaderContent.jsx -> frontend/src/pages/judge/components/index.js -> frontend/src/pages/judge/components/DynamicHeaderContent.jsx`
- 2-file cycle: `frontend/src/pages/judge/components/HeaderCompact.jsx -> frontend/src/pages/judge/components/index.js -> frontend/src/pages/judge/components/HeaderCompact.jsx`
- 2-file cycle: `frontend/src/pages/judge/components/HeaderStuctured.jsx -> frontend/src/pages/judge/components/index.js -> frontend/src/pages/judge/components/HeaderStuctured.jsx`
- 2-file cycle: `frontend/src/pages/school/AddressSection.jsx -> frontend/src/pages/school/index.js -> frontend/src/pages/school/AddressSection.jsx`
- 2-file cycle: `frontend/src/pages/school/AdminAccountSection.jsx -> frontend/src/pages/school/index.js -> frontend/src/pages/school/AdminAccountSection.jsx`

## Communities (46 total, 5 thin omitted)

### Community 0 - "react"
Cohesion: 0.23
Nodes (14): LogoUploadField(), MobileTopBar(), Sidebar(), ThemeContext, useTheme(), AdminLayout(), MobileNavDrawer(), SettingsPage() (+6 more)

### Community 1 - "react-router-dom"
Cohesion: 0.18
Nodes (15): Button(), ConfigChangeContext, useConfigChange(), authFetch(), ContestContext, ContestProvider(), getAuthToken(), ThemeProvider() (+7 more)

### Community 2 - "sectionRender.jsx"
Cohesion: 0.16
Nodes (17): useContestContext(), ExplanationModal(), AiCriteriaSuggest(), card, ContestantsSection(), ContestInfoSection(), PRESET_TYPES, CriteriaManager() (+9 more)

### Community 3 - "db.js"
Cohesion: 0.05
Nodes (45): caCert, caSource, dns, fs, mysql, normalizePem(), pool, readCaCert() (+37 more)

### Community 4 - "judge.service.js"
Cohesion: 0.07
Nodes (41): generate(), generationStatus(), waitForGeneration(), stream(), myScores(), myScoresRaw(), renderUICached(), submit() (+33 more)

### Community 5 - "leaderboard/index.js"
Cohesion: 0.06
Nodes (46): EXPORT_FORMATS, ExportButton(), Table(), BANDS, fmt(), JudgeAgreement(), RhoBar(), StatCard() (+38 more)

### Community 6 - "frontend/package.json"
Cohesion: 0.06
Nodes (47): dependencies, axios@^1.13.6, firebase@^12.11.0, lucide-react@^1.0.1, react@^19.2.4, react-icons@^5.6.0, react-router-dom@^7.13.2, xlsx@^0.18.5 (+39 more)

### Community 7 - "data.service.js"
Cohesion: 0.14
Nodes (19): allDataKey(), crypto, getAllData(), getSystemConfig(), invalidateSchoolCaches(), resetData(), saveConfig(), saveSystemConfig() (+11 more)

### Community 8 - "lucide-react"
Cohesion: 0.07
Nodes (36): react-dom@^19.2.4, APP_NAME, HEADER_TEMPLATES, ContactUsModal(), FeedbackSection(), Footer(), Header(), HeroSection() (+28 more)

### Community 9 - "ai-models.js"
Cohesion: 0.11
Nodes (35): assertValidProviderModel(), DEFAULT_MODEL, defaultModelFor(), getProvider(), hasModel(), listModels(), PROVIDER_NAMES, providerLabel() (+27 more)

### Community 10 - "ranking.test.js"
Cohesion: 0.12
Nodes (11): assert, dbPath, historyPath, { test }, assert, CRITERIA, db, dbPath (+3 more)

### Community 11 - "lucide-react"
Cohesion: 0.09
Nodes (29): compressImage(), CreateSchoolForm(), clearLogo(), handleLogo(), handleSubmit(), setField(), validate(), LOGO_TYPES (+21 more)

### Community 12 - "useJudgeSystem.js"
Cohesion: 0.07
Nodes (60): USALoader(), ConfirmModal(), ErrorModal(), ModalShell(), SuccessModal(), themes, WarningModal(), usePresence() (+52 more)

### Community 13 - "project.yml"
Cohesion: 0.08
Nodes (25): activation_command, activation_command_timeout, added_modes, agent_interface, default_modes, encoding, excluded_apis, excluded_tools (+17 more)

### Community 14 - "server.js"
Cohesion: 0.12
Nodes (17): express, router, express, router, express, router, express, router (+9 more)

### Community 15 - "backend/package.json"
Cohesion: 0.11
Nodes (23): author, dependencies, bcrypt@^6.0.0, cors@^2.8.6, dotenv@^17.3.1, emailjs@^5.0.3, express@^5.2.1, jsonwebtoken@^9.0.3 (+15 more)

### Community 16 - "data.controller.js"
Cohesion: 0.08
Nodes (10): agreement(), historyDetail(), judgeMyScores(), leaderboard(), publicGetAllData(), publicJudgeIds(), publicJudgeScores(), publicLeaderboard() (+2 more)

### Community 17 - "HttpError"
Cohesion: 0.16
Nodes (17): bcrypt, generateResetCode(), judgeLogin(), jwt, login(), refreshSession(), requestPasswordReset(), resetPassword() (+9 more)

### Community 18 - "school.service.js"
Cohesion: 0.28
Nodes (11): bcrypt, createSchool(), deleteSchool(), getSchoolById(), getSchoolProfile(), listSchools(), publicSchool(), updateSchool() (+3 more)

### Community 19 - "auth.js"
Cohesion: 0.15
Nodes (12): jwt, requireAdmin(), requireAuth(), requireJudge(), requireOwnSchool(), express, router, express (+4 more)

### Community 20 - "backend/utils/ranks.js"
Cohesion: 0.16
Nodes (20): computeLeaderboard(), leaderboardFromRows(), getMyScores(), assert, db, dbPath, historyPath, REF (+12 more)

### Community 21 - "session.service.js"
Cohesion: 0.22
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

### Community 33 - "api.js"
Cohesion: 0.24
Nodes (9): initials(), InstitutionAvatar(), navItems, apiClient, getToken(), handleUnauthorized(), request(), clearAdminSession() (+1 more)

### Community 34 - "Loading.jsx"
Cohesion: 0.21
Nodes (13): InlineLoader(), PageLoader(), SIZES, Spinner(), AiResultsSummary(), Chip(), CalculationSwitch(), OPTIONS (+5 more)

### Community 35 - "history.service.js"
Cohesion: 0.29
Nodes (6): addHistory(), buildSnapshot(), getHistory(), getHistoryById(), latestUiCache(), parseSnapshot()

### Community 36 - "main.jsx"
Cohesion: 0.25
Nodes (5): App(), AuthContext, AuthProvider(), ConfigChangeProvider(), patchHistoryForSchoolSync()

### Community 37 - "History.jsx"
Cohesion: 0.31
Nodes (6): EmptyState(), ConfirmDialog(), Modal(), DesignBadge(), formatWhen(), History()

### Community 38 - "AIConfigSection.jsx"
Cohesion: 0.32
Nodes (6): CONFIG, GenerationProgress(), AIConfigSection(), MODE_OPTIONS, QUICK_TAGS, THEME_PRESETS

### Community 39 - "useJudgeSystem.js"
Cohesion: 0.09
Nodes (33): getHydra_and_Calcu(), sanitizeAiHtml(), stripDuplicateSelects(), syncRichDisplay(), handleDeleteAllData(), handleSaveData(), loadAllData(), useConnectivity() (+25 more)

### Community 41 - "agreement.test.js"
Cohesion: 0.20
Nodes (7): assert, dbPath, fakeExecute(), getConnection(), historyPath, SHEET, { test }

### Community 42 - "stats.js"
Cohesion: 0.38
Nodes (10): classifyAgreement(), commonContestantIds(), fractionalRanksAscending(), judgeAgreement(), kendallW(), pearson(), spearman(), tieTerm() (+2 more)

### Community 43 - "email.js"
Cohesion: 0.36
Nodes (6): sendFeedback(), emailShell(), escapeHtml(), sendEmail(), sendFeedbackEmail(), sendPasswordResetEmail()

### Community 45 - "agreement.service.js"
Cohesion: 0.50
Nodes (7): analyze(), getAgreement(), getResults(), judgeRankMatrix(), readScoreSnapshot(), setOfficialMode(), snapshotId()

### Community 46 - "results-summary.service.js"
Cohesion: 0.38
Nodes (9): getJudgeScores(), submitScores(), buildPrompt(), gatherFacts(), round2(), stddev(), summarize(), numeric() (+1 more)

### Community 52 - "results-summary.service.js"
Cohesion: 0.52
Nodes (5): resolveAiConfig(), buildPrompt(), extractJson(), normalizeWeights(), suggestCriteria()

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `api.js`, `Loading.jsx`, `react-router-dom`, `main.jsx`, `leaderboard/index.js`, `frontend/package.json`, `History.jsx`, `useJudgeSystem.js`, `sectionRender.jsx`, `AIConfigSection.jsx`, `lucide-react`, `useJudgeSystem.js`, `lucide-react`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `db.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05109126984126984 - nodes in this community are weakly interconnected._
- **Why does `HttpError` connect `HttpError` to `judge.service.js`, `data.service.js`, `ai-models.js`, `email.js`, `agreement.service.js`, `server.js`, `results-summary.service.js`, `data.controller.js`, `school.service.js`, `results-summary.service.js`, `backend/utils/ranks.js`, `school.controller.js`, `location.service.js`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `judge.service.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06948051948051948 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `react`, `api.js`, `sectionRender.jsx`, `History.jsx`, `leaderboard/index.js`, `frontend/package.json`, `useJudgeSystem.js`, `lucide-react`, `useJudgeSystem.js`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `leaderboard/index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06185919343814081 - nodes in this community are weakly interconnected._
- **Should `frontend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05877551020408163 - nodes in this community are weakly interconnected._
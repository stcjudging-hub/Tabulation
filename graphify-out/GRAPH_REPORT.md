# Graph Report - tabulation-system  (2026-12-18)

## Corpus Check
- 272 files · ~114,327 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .css 2, .example 1)

## Summary
- 1163 nodes · 2745 edges · 52 communities (46 shown, 6 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 167 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7932dc52`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- SidebarContent.jsx
- ConfigChangeContext.jsx
- AIConfigSection.jsx
- db.js
- judge.service.js
- SchoolRegistration.jsx
- frontend/package.json
- data.service.js
- lucide-react
- ai-models.js
- ranking.test.js
- lucide-react
- getSchoolId.js
- project.yml
- server.js
- backend/package.json
- data.controller.js
- HttpError
- HttpError
- auth.js
- backend/utils/ranks.js
- session.service.js
- school.controller.js
- location.service.js
- TODO — Admin Criteria redesign
- scripts
- React + Vite
- vercel.json
- leaderboard/index.js
- InstitutionAvatar.jsx
- ui/index.js
- history.service.js
- formatRank
- Leaderboard.jsx
- getSchoolId
- useJudgeSystem.js
- JudgeAgreement.jsx
- AdminRoutes.jsx
- agreement.test.js
- email.js
- math-validation.test.js
- FullscreenView.jsx
- results-summary.service.js
- react
- Podium.jsx
- criteria-ai.service.js
- contestant-names.test.js
- src/utils/ranks.js

## God Nodes (most connected - your core abstractions)
1. `HttpError` - 74 edges
2. `react` - 66 edges
3. `lucide-react` - 56 edges
4. `getSchoolId()` - 30 edges
5. `pool` - 26 edges
6. `react-router-dom` - 24 edges
7. `LeaderBoard()` - 22 edges
8. `useJudgeSystem()` - 21 edges
9. `APP_NAME` - 21 edges
10. `USALoader()` - 19 edges

## Surprising Connections (you probably didn't know these)
- `agreement()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js
- `historyDetail()` --calls--> `HttpError`  [EXTRACTED]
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

## Communities (52 total, 6 thin omitted)

### Community 0 - "SidebarContent.jsx"
Cohesion: 0.13
Nodes (23): AdminSidebar(), CompetitionContext(), ICON_PROPS, MobileSidebar(), findActive(), flatItems, isItemActive(), NAV (+15 more)

### Community 1 - "ConfigChangeContext.jsx"
Cohesion: 0.23
Nodes (6): App(), AuthContext, AuthProvider(), ConfigChangeContext, ConfigChangeProvider(), patchHistoryForSchoolSync()

### Community 2 - "AIConfigSection.jsx"
Cohesion: 0.11
Nodes (14): CONFIG, GenerationProgress(), AIConfigSection(), MODE_OPTIONS, QUICK_TAGS, THEME_PRESETS, card, PRESET_TYPES (+6 more)

### Community 3 - "db.js"
Cohesion: 0.05
Nodes (45): caCert, caSource, dns, fs, mysql, normalizePem(), pool, readCaCert() (+37 more)

### Community 4 - "judge.service.js"
Cohesion: 0.07
Nodes (42): generate(), generationStatus(), waitForGeneration(), stream(), myScores(), myScoresRaw(), renderUICached(), submit() (+34 more)

### Community 5 - "SchoolRegistration.jsx"
Cohesion: 0.11
Nodes (15): SettingsPage(), compressImage(), CreateSchoolForm(), clearLogo(), handleLogo(), handleSubmit(), setField(), validate() (+7 more)

### Community 6 - "frontend/package.json"
Cohesion: 0.06
Nodes (49): dependencies, axios@^1.13.6, firebase@^12.11.0, lucide-react@^1.0.1, react@^19.2.4, react-dom@^19.2.4, react-icons@^5.6.0, react-router-dom@^7.13.2 (+41 more)

### Community 7 - "data.service.js"
Cohesion: 0.15
Nodes (18): allDataKey(), crypto, getAllData(), getSystemConfig(), invalidateSchoolCaches(), resetData(), saveSystemConfig(), schoolUiKey() (+10 more)

### Community 8 - "lucide-react"
Cohesion: 0.06
Nodes (43): LogoUploadField(), APP_NAME, HEADER_TEMPLATES, SystemConfigSection(), ContactUsModal(), FeedbackSection(), Footer(), Header() (+35 more)

### Community 9 - "ai-models.js"
Cohesion: 0.11
Nodes (35): assertValidProviderModel(), DEFAULT_MODEL, defaultModelFor(), getProvider(), hasModel(), listModels(), PROVIDER_NAMES, providerLabel() (+27 more)

### Community 10 - "ranking.test.js"
Cohesion: 0.20
Nodes (7): assert, CRITERIA, db, dbPath, historyPath, PEOPLE, { test }

### Community 11 - "lucide-react"
Cohesion: 0.07
Nodes (11): AddressSection(), AdminAccountSection(), Field(), FormSection(), inputCls(), LocationSelect(), PasswordField(), PASSWORD_RULES (+3 more)

### Community 12 - "getSchoolId.js"
Cohesion: 0.14
Nodes (28): USALoader(), ForgotPassword(), JudgeLoginPage(), AdminLogin(), LoadingSpinner(), ContestScope(), AppRoutes(), JudgeRoutes() (+20 more)

### Community 13 - "project.yml"
Cohesion: 0.08
Nodes (25): activation_command, activation_command_timeout, added_modes, agent_interface, default_modes, encoding, excluded_apis, excluded_tools (+17 more)

### Community 14 - "server.js"
Cohesion: 0.11
Nodes (17): express, router, express, router, express, router, express, router (+9 more)

### Community 15 - "backend/package.json"
Cohesion: 0.11
Nodes (23): author, dependencies, bcrypt@^6.0.0, cors@^2.8.6, dotenv@^17.3.1, emailjs@^5.0.3, express@^5.2.1, jsonwebtoken@^9.0.3 (+15 more)

### Community 16 - "data.controller.js"
Cohesion: 0.08
Nodes (9): agreement(), historyDetail(), leaderboard(), publicGetAllData(), publicJudgeIds(), publicJudgeScores(), publicLeaderboard(), publicSystemConfig() (+1 more)

### Community 17 - "HttpError"
Cohesion: 0.18
Nodes (9): bcrypt, generateResetCode(), judgeLogin(), jwt, login(), refreshSession(), requestPasswordReset(), touchPresence() (+1 more)

### Community 18 - "HttpError"
Cohesion: 0.18
Nodes (20): judgeMyScores(), resetPassword(), getFullscreenConfig(), saveFullscreenConfig(), bcrypt, createSchool(), deleteSchool(), getSchoolById() (+12 more)

### Community 19 - "auth.js"
Cohesion: 0.15
Nodes (12): jwt, requireAdmin(), requireAuth(), requireJudge(), requireOwnSchool(), express, router, express (+4 more)

### Community 20 - "backend/utils/ranks.js"
Cohesion: 0.27
Nodes (17): getJudgeScores(), getResults(), judgeRankMatrix(), leaderboardFromRows(), snapshotId(), getMyScores(), assignRanks(), fallbackOrder() (+9 more)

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

### Community 32 - "leaderboard/index.js"
Cohesion: 0.11
Nodes (8): EXPORT_FORMATS, ExportButton(), DownloadIcon(), FORMATS, TABLES, SectionLabel(), SingleJudgeCard(), Table3JudgeBreakdowns()

### Community 34 - "ui/index.js"
Cohesion: 0.07
Nodes (24): ConfirmationDialog(), InlineAlert(), TONES, InlineLoader(), PageLoader(), SIZES, Spinner(), ConfirmModal() (+16 more)

### Community 35 - "history.service.js"
Cohesion: 0.25
Nodes (7): saveConfig(), addHistory(), buildSnapshot(), getHistory(), getHistoryById(), latestUiCache(), parseSnapshot()

### Community 36 - "formatRank"
Cohesion: 0.19
Nodes (8): Table(), Table1FinalStandings(), Table2JudgeSummary(), RankingsCards(), RankingsTable(), rankBadgeColor(), formatRank(), medalIndex()

### Community 37 - "Leaderboard.jsx"
Cohesion: 0.14
Nodes (20): ConfirmDialog(), Modal(), DEFAULT_FS_CONFIG, ErrorState(), ExportAllPanel(), HeroBanner(), LeaderBoard(), NavBar() (+12 more)

### Community 38 - "getSchoolId"
Cohesion: 0.19
Nodes (23): authFetch(), ContestContext, ContestProvider(), getAuthToken(), usePresence(), useSystemConfig(), FooterInfo(), Hero() (+15 more)

### Community 39 - "useJudgeSystem.js"
Cohesion: 0.12
Nodes (23): getHydra_and_Calcu(), sanitizeAiHtml(), stripDuplicateSelects(), syncRichDisplay(), handleDeleteAllData(), handleSaveData(), loadAllData(), useConnectivity() (+15 more)

### Community 40 - "JudgeAgreement.jsx"
Cohesion: 0.29
Nodes (6): fmt(), JudgeAgreement(), LEVEL_COLORS, RhoBar(), StatCard(), WScale()

### Community 41 - "AdminRoutes.jsx"
Cohesion: 0.16
Nodes (12): EmptyState(), MobileTopBar(), ThemeContext, ThemeProvider(), useTheme(), AdminLayout(), DesignBadge(), formatWhen() (+4 more)

### Community 42 - "agreement.test.js"
Cohesion: 0.10
Nodes (22): analyze(), getAgreement(), assert, dbPath, fakeExecute(), getConnection(), historyPath, SHEET (+14 more)

### Community 43 - "email.js"
Cohesion: 0.50
Nodes (6): sendFeedback(), emailShell(), escapeHtml(), sendEmail(), sendFeedbackEmail(), sendPasswordResetEmail()

### Community 44 - "math-validation.test.js"
Cohesion: 0.22
Nodes (6): assert, db, dbPath, historyPath, REF, { test }

### Community 45 - "FullscreenView.jsx"
Cohesion: 0.25
Nodes (10): MEDAL_ICONS, CustomizePanel(), ColorField(), TextField(), FullscreenView(), Podium(), RankingsTable(), useDebounced() (+2 more)

### Community 46 - "results-summary.service.js"
Cohesion: 0.29
Nodes (10): computeLeaderboard(), readScoreSnapshot(), setOfficialMode(), buildPrompt(), gatherFacts(), round2(), stddev(), summarize() (+2 more)

### Community 47 - "react"
Cohesion: 0.12
Nodes (16): Button(), useConfigChange(), useContestContext(), ExplanationModal(), Dashboard(), AiCriteriaSuggest(), helpContent, JudgesSection() (+8 more)

### Community 48 - "Podium.jsx"
Cohesion: 0.30
Nodes (8): Confetti(), CONFETTI_PIECES, CONFETTI_COLORS, MEDAL_LABEL, PODIUM_HEIGHT, PODIUM_ORDER, STAGE_DEPTH, StageBlock()

### Community 49 - "criteria-ai.service.js"
Cohesion: 0.52
Nodes (5): resolveAiConfig(), buildPrompt(), extractJson(), normalizeWeights(), suggestCriteria()

### Community 50 - "contestant-names.test.js"
Cohesion: 0.29
Nodes (4): assert, dbPath, historyPath, { test }

### Community 51 - "src/utils/ranks.js"
Cohesion: 0.52
Nodes (6): assignRanks(), numeric(), rankValues(), round2(), VALID_METHODS, valuesEqual()

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `SidebarContent.jsx`, `leaderboard/index.js`, `ui/index.js`, `ConfigChangeContext.jsx`, `AIConfigSection.jsx`, `Leaderboard.jsx`, `frontend/package.json`, `getSchoolId`, `lucide-react`, `AdminRoutes.jsx`, `useJudgeSystem.js`, `JudgeAgreement.jsx`, `SchoolRegistration.jsx`, `FullscreenView.jsx`, `getSchoolId.js`, `lucide-react`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `SidebarContent.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13229018492176386 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `SidebarContent.jsx`, `leaderboard/index.js`, `ui/index.js`, `AIConfigSection.jsx`, `Leaderboard.jsx`, `frontend/package.json`, `SchoolRegistration.jsx`, `useJudgeSystem.js`, `AdminRoutes.jsx`, `lucide-react`, `getSchoolId.js`, `react`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `AIConfigSection.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10582010582010581 - nodes in this community are weakly interconnected._
- **Why does `HttpError` connect `HttpError` to `history.service.js`, `judge.service.js`, `data.service.js`, `ai-models.js`, `email.js`, `server.js`, `results-summary.service.js`, `data.controller.js`, `HttpError`, `criteria-ai.service.js`, `backend/utils/ranks.js`, `school.controller.js`, `location.service.js`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `db.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05109126984126984 - nodes in this community are weakly interconnected._
- **Should `judge.service.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06766917293233082 - nodes in this community are weakly interconnected._
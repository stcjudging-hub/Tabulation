# Graph Report - tabulation-system  (2026-12-11)

## Corpus Check
- 250 files · ~112,727 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .css 2, .example 1)

## Summary
- 1042 nodes · 2577 edges · 56 communities (50 shown, 6 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 159 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `46cdf7f1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useJudgeSystem.js
- math-validation.test.js
- JudgeSection.jsx
- db.js
- judge.service.js
- Leaderboard.jsx
- frontend/package.json
- data.service.js
- ui/index.js
- ai-models.js
- Home.jsx
- lucide-react
- getSchoolId.js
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
- location.controller.js
- scripts
- React + Vite
- vercel.json
- getSchoolId
- ranking.test.js
- ai.controller.js
- history.service.js
- react
- sectionRender.jsx
- Settings.jsx
- Scores.jsx
- AdminRoutes.jsx
- agreement.test.js
- stats.js
- email.js
- AdminLayout.jsx
- agreement.service.js
- ai-generation.service.js
- ai-generator.service.js
- migrate-add-ai-provider.js
- migrate-add-ai-model.js
- migrate-add-config-history.js
- migrate-add-ui-cache-design-type.js
- results-summary.service.js
- migrate-add-ui-mode.js
- migrate-add-generations.js
- migrate-add-presence-sessions.js

## God Nodes (most connected - your core abstractions)
1. `HttpError` - 72 edges
2. `react` - 62 edges
3. `lucide-react` - 53 edges
4. `getSchoolId()` - 33 edges
5. `pool` - 27 edges
6. `react-router-dom` - 24 edges
7. `USALoader()` - 24 edges
8. `useJudgeSystem()` - 22 edges
9. `LeaderBoard()` - 22 edges
10. `JudgeTable()` - 21 edges

## Surprising Connections (you probably didn't know these)
- `publicSystemConfig()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js
- `publicLeaderboard()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js
- `publicJudgeIds()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js
- `publicJudgeScores()` --calls--> `HttpError`  [EXTRACTED]
  backend/controllers/data.controller.js → backend/utils/http-error.js
- `leaderboard()` --calls--> `HttpError`  [EXTRACTED]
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

## Communities (56 total, 6 thin omitted)

### Community 0 - "useJudgeSystem.js"
Cohesion: 0.12
Nodes (25): getHydra_and_Calcu(), sanitizeAiHtml(), stripDuplicateSelects(), syncRichDisplay(), handleDeleteAllData(), handleSaveData(), loadAllData(), useConnectivity() (+17 more)

### Community 1 - "math-validation.test.js"
Cohesion: 0.32
Nodes (14): getJudgeScores(), leaderboardFromRows(), getMyScores(), assignRanks(), fallbackOrder(), normalizeMethod(), numberGroup(), numeric() (+6 more)

### Community 2 - "JudgeSection.jsx"
Cohesion: 0.19
Nodes (9): useContestContext(), ExplanationModal(), card, PRESET_TYPES, HEADER_TEMPLATES, helpContent, JudgesSection(), OptionCard() (+1 more)

### Community 3 - "db.js"
Cohesion: 0.11
Nodes (11): caCert, caSource, dns, fs, mysql, normalizePem(), pool, readCaCert() (+3 more)

### Community 4 - "judge.service.js"
Cohesion: 0.21
Nodes (19): buildAiInstruction(), buildOptions(), buildScoreRows(), buildScoreTableHtml(), crypto, ensureScoreRows(), finalizeAiHtml(), getCachedUI() (+11 more)

### Community 5 - "Leaderboard.jsx"
Cohesion: 0.07
Nodes (42): EXPORT_FORMATS, ExportButton(), Table(), BANDS, fmt(), JudgeAgreement(), RhoBar(), StatCard() (+34 more)

### Community 6 - "frontend/package.json"
Cohesion: 0.06
Nodes (49): dependencies, axios@^1.13.6, firebase@^12.11.0, lucide-react@^1.0.1, react@^19.2.4, react-dom@^19.2.4, react-icons@^5.6.0, react-router-dom@^7.13.2 (+41 more)

### Community 7 - "data.service.js"
Cohesion: 0.15
Nodes (18): allDataKey(), crypto, getAllData(), getSystemConfig(), invalidateSchoolCaches(), resetData(), saveSystemConfig(), schoolUiKey() (+10 more)

### Community 8 - "ui/index.js"
Cohesion: 0.07
Nodes (37): ConfirmDialog(), Modal(), ConfirmModal(), ErrorModal(), ModalShell(), SuccessModal(), themes, WarningModal() (+29 more)

### Community 9 - "ai-models.js"
Cohesion: 0.11
Nodes (35): assertValidProviderModel(), DEFAULT_MODEL, defaultModelFor(), getProvider(), hasModel(), listModels(), PROVIDER_NAMES, providerLabel() (+27 more)

### Community 10 - "Home.jsx"
Cohesion: 0.14
Nodes (17): ContactUsModal(), FeedbackSection(), Footer(), Header(), HeroSection(), ModalShell(), PrivacyPolicyModal(), RoleCard() (+9 more)

### Community 11 - "lucide-react"
Cohesion: 0.09
Nodes (28): compressImage(), CreateSchoolForm(), handleLogo(), handleSubmit(), setField(), validate(), useLocationData(), AddressSection() (+20 more)

### Community 12 - "getSchoolId.js"
Cohesion: 0.10
Nodes (31): App(), USALoader(), AuthContext, AuthProvider(), ConfigChangeProvider(), JudgeLoginPage(), AdminLogin(), ContestScope() (+23 more)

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
Nodes (9): agreement(), historyDetail(), judgeMyScores(), leaderboard(), publicJudgeIds(), publicJudgeScores(), publicLeaderboard(), publicSystemConfig() (+1 more)

### Community 17 - "auth.service.js"
Cohesion: 0.18
Nodes (9): bcrypt, generateResetCode(), judgeLogin(), jwt, login(), refreshSession(), requestPasswordReset(), touchPresence() (+1 more)

### Community 18 - "HttpError"
Cohesion: 0.15
Nodes (19): publicGetAllData(), getGeneration(), resetPassword(), getMyScoresRaw(), submitScores(), getFullscreenConfig(), saveFullscreenConfig(), bcrypt (+11 more)

### Community 19 - "auth.js"
Cohesion: 0.18
Nodes (9): jwt, requireAdmin(), requireAuth(), requireJudge(), express, router, express, router (+1 more)

### Community 20 - "math-validation.test.js"
Cohesion: 0.22
Nodes (7): computeLeaderboard(), assert, db, dbPath, historyPath, run(), { test }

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

### Community 32 - "getSchoolId"
Cohesion: 0.20
Nodes (20): ConfigChangeContext, useConfigChange(), authFetch(), ContestContext, ContestProvider(), getAuthToken(), usePresence(), getToken() (+12 more)

### Community 33 - "ranking.test.js"
Cohesion: 0.12
Nodes (11): assert, dbPath, historyPath, { test }, assert, CRITERIA, db, dbPath (+3 more)

### Community 34 - "ai.controller.js"
Cohesion: 0.22
Nodes (11): generate(), generationStatus(), waitForGeneration(), stream(), myScores(), myScoresRaw(), renderUICached(), submit() (+3 more)

### Community 35 - "history.service.js"
Cohesion: 0.25
Nodes (7): saveConfig(), addHistory(), buildSnapshot(), getHistory(), getHistoryById(), latestUiCache(), parseSnapshot()

### Community 36 - "react"
Cohesion: 0.20
Nodes (10): CONFIG, GenerationProgress(), MODE_OPTIONS, QUICK_TAGS, THEME_PRESETS, DefaultJudgeUIPreview(), SAMPLE_CONTESTANTS, SAMPLE_CRITERIA (+2 more)

### Community 37 - "sectionRender.jsx"
Cohesion: 0.22
Nodes (13): AIConfigSection(), AiCriteriaSuggest(), ContestantsSection(), ContestInfoSection(), CriteriaManager(), PRESETS, SINGLE_SUGGESTIONS, OverviewSection() (+5 more)

### Community 38 - "Settings.jsx"
Cohesion: 0.28
Nodes (9): LogoUploadField(), Button(), SettingsPage(), ForgotPassword(), EMAIL_RE, isRequired(), isStrongPassword(), passwordPolicyError() (+1 more)

### Community 39 - "Scores.jsx"
Cohesion: 0.09
Nodes (34): Confetti(), CONFETTI_PIECES, CONFETTI_COLORS, MEDAL_ICONS, MEDAL_LABEL, PODIUM_HEIGHT, PODIUM_ORDER, STAGE_DEPTH (+26 more)

### Community 40 - "AdminRoutes.jsx"
Cohesion: 0.28
Nodes (9): EmptyState(), ThemeContext, ThemeProvider(), Dashboard(), DesignBadge(), formatWhen(), History(), AdminRoutes() (+1 more)

### Community 41 - "agreement.test.js"
Cohesion: 0.20
Nodes (7): assert, dbPath, fakeExecute(), getConnection(), historyPath, SHEET, { test }

### Community 42 - "stats.js"
Cohesion: 0.38
Nodes (10): classifyAgreement(), commonContestantIds(), fractionalRanksAscending(), judgeAgreement(), kendallW(), pearson(), spearman(), tieTerm() (+2 more)

### Community 43 - "email.js"
Cohesion: 0.36
Nodes (6): sendFeedback(), emailShell(), escapeHtml(), sendEmail(), sendFeedbackEmail(), sendPasswordResetEmail()

### Community 44 - "AdminLayout.jsx"
Cohesion: 0.38
Nodes (7): MobileTopBar(), navItems, Sidebar(), useTheme(), AdminLayout(), MobileNavDrawer(), clearAdminSession()

### Community 45 - "agreement.service.js"
Cohesion: 0.44
Nodes (8): analyze(), getAgreement(), getResults(), judgeRankMatrix(), readScoreSnapshot(), setOfficialMode(), snapshotId(), parseCalcMode()

### Community 47 - "ai-generator.service.js"
Cohesion: 0.39
Nodes (7): generateFor(), inFlight, isRetryable(), RETRYABLE_HTTP, runWithRetry(), startGeneration(), withTimeout()

### Community 48 - "migrate-add-ai-provider.js"
Cohesion: 0.48
Nodes (6): columnExists(), main(), migrate(), sleep(), VALID_MODELS, withRetry()

### Community 49 - "migrate-add-ai-model.js"
Cohesion: 0.60
Nodes (5): columnExists(), main(), migrate(), sleep(), withRetry()

### Community 50 - "migrate-add-config-history.js"
Cohesion: 0.60
Nodes (5): main(), migrate(), sleep(), tableExists(), withRetry()

### Community 51 - "migrate-add-ui-cache-design-type.js"
Cohesion: 0.60
Nodes (5): columnExists(), main(), migrate(), sleep(), withRetry()

### Community 52 - "results-summary.service.js"
Cohesion: 0.29
Nodes (10): resolveAiConfig(), buildPrompt(), extractJson(), normalizeWeights(), suggestCriteria(), buildPrompt(), gatherFacts(), round2() (+2 more)

### Community 53 - "migrate-add-ui-mode.js"
Cohesion: 0.60
Nodes (5): columnExists(), main(), migrate(), sleep(), withRetry()

### Community 54 - "migrate-add-generations.js"
Cohesion: 0.70
Nodes (4): main(), migrate(), sleep(), withRetry()

### Community 55 - "migrate-add-presence-sessions.js"
Cohesion: 0.70
Nodes (4): main(), migrate(), sleep(), withRetry()

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `getSchoolId`, `useJudgeSystem.js`, `JudgeSection.jsx`, `Leaderboard.jsx`, `Settings.jsx`, `frontend/package.json`, `ui/index.js`, `AdminRoutes.jsx`, `Scores.jsx`, `sectionRender.jsx`, `AdminLayout.jsx`, `getSchoolId.js`, `Home.jsx`, `lucide-react`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `useJudgeSystem.js` be split into smaller, more focused modules?**
  _Cohesion score 0.11561561561561562 - nodes in this community are weakly interconnected._
- **Why does `HttpError` connect `HttpError` to `math-validation.test.js`, `ai.controller.js`, `history.service.js`, `judge.service.js`, `data.service.js`, `ai-models.js`, `email.js`, `agreement.service.js`, `server.js`, `ai-generation.service.js`, `data.controller.js`, `ai-generator.service.js`, `auth.service.js`, `results-summary.service.js`, `school.controller.js`, `location.service.js`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `db.js` be split into smaller, more focused modules?**
  _Cohesion score 0.11462450592885376 - nodes in this community are weakly interconnected._
- **Why does `pool` connect `db.js` to `ai.controller.js`, `history.service.js`, `judge.service.js`, `data.service.js`, `agreement.service.js`, `ai-generation.service.js`, `ai-generator.service.js`, `migrate-add-ai-provider.js`, `migrate-add-ai-model.js`, `migrate-add-config-history.js`, `migrate-add-ui-cache-design-type.js`, `results-summary.service.js`, `migrate-add-ui-mode.js`, `migrate-add-generations.js`, `migrate-add-presence-sessions.js`, `auth.service.js`, `HttpError`, `session.service.js`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `Leaderboard.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07111501316944688 - nodes in this community are weakly interconnected._
- **Should `frontend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.055152394775036286 - nodes in this community are weakly interconnected._
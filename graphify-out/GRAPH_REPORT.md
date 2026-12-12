# Graph Report - tabulation-system  (2026-12-12)

## Corpus Check
- 249 files · ~112,330 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .css 2, .example 1)

## Summary
- 1087 nodes · 2540 edges · 55 communities (48 shown, 7 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 159 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `920b83c8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Table1FinalStanding.jsx
- ai.controller.js
- react
- db.js
- judge.service.js
- leaderboard/index.js
- frontend/package.json
- data.service.js
- ui/index.js
- ai-models.js
- Home.jsx
- lucide-react
- useJudgeSystem.js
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
- exportService.js
- mem-cache.js
- Loading.jsx
- history.service.js
- ai-generation.service.js
- JudgeAgreement.jsx
- ai-generator.service.js
- useJudgeSystem.js
- migrate-add-ai-provider.js
- agreement.test.js
- stats.js
- email.js
- ai-stream.service.js
- agreement.service.js
- results-summary.service.js
- migrate-add-ai-model.js
- ExportAllPanel.jsx
- migrate-add-config-history.js
- migrate-add-ui-cache-design-type.js
- migrate-add-ui-mode.js
- results-summary.service.js
- migrate-add-generations.js
- migrate-add-presence-sessions.js

## God Nodes (most connected - your core abstractions)
1. `HttpError` - 69 edges
2. `react` - 61 edges
3. `lucide-react` - 53 edges
4. `getSchoolId()` - 33 edges
5. `pool` - 25 edges
6. `react-router-dom` - 24 edges
7. `USALoader()` - 23 edges
8. `useJudgeSystem()` - 22 edges
9. `JudgeTable()` - 21 edges
10. `refreshAccessToken()` - 19 edges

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
- 2-file cycle: `frontend/src/pages/judge/components/HeadeerElevated.jsx -> frontend/src/pages/judge/components/index.js -> frontend/src/pages/judge/components/HeadeerElevated.jsx`
- 2-file cycle: `frontend/src/pages/judge/components/DynamicHeaderContent.jsx -> frontend/src/pages/judge/components/index.js -> frontend/src/pages/judge/components/DynamicHeaderContent.jsx`
- 2-file cycle: `frontend/src/pages/judge/components/HeaderCompact.jsx -> frontend/src/pages/judge/components/index.js -> frontend/src/pages/judge/components/HeaderCompact.jsx`
- 2-file cycle: `frontend/src/pages/judge/components/HeaderStuctured.jsx -> frontend/src/pages/judge/components/index.js -> frontend/src/pages/judge/components/HeaderStuctured.jsx`
- 2-file cycle: `frontend/src/pages/school/AddressSection.jsx -> frontend/src/pages/school/index.js -> frontend/src/pages/school/AddressSection.jsx`
- 2-file cycle: `frontend/src/pages/school/AdminAccountSection.jsx -> frontend/src/pages/school/index.js -> frontend/src/pages/school/AdminAccountSection.jsx`

## Communities (55 total, 7 thin omitted)

### Community 0 - "Table1FinalStanding.jsx"
Cohesion: 0.23
Nodes (3): Table(), Table1FinalStandings(), Table2JudgeSummary()

### Community 1 - "ai.controller.js"
Cohesion: 0.35
Nodes (8): generate(), generationStatus(), waitForGeneration(), myScores(), myScoresRaw(), renderUICached(), submit(), touchSchoolActivity()

### Community 2 - "react"
Cohesion: 0.06
Nodes (48): LogoUploadField(), MobileTopBar(), navItems, Sidebar(), Button(), useContestContext(), ThemeContext, useTheme() (+40 more)

### Community 3 - "db.js"
Cohesion: 0.11
Nodes (11): caCert, caSource, dns, fs, mysql, normalizePem(), pool, readCaCert() (+3 more)

### Community 4 - "judge.service.js"
Cohesion: 0.09
Nodes (40): buildAiInstruction(), buildOptions(), buildScoreRows(), buildScoreTableHtml(), crypto, ensureScoreRows(), finalizeAiHtml(), getCachedUI() (+32 more)

### Community 6 - "frontend/package.json"
Cohesion: 0.06
Nodes (48): dependencies, axios@^1.13.6, firebase@^12.11.0, lucide-react@^1.0.1, react@^19.2.4, react-dom@^19.2.4, react-router-dom@^7.13.2, xlsx@^0.18.5 (+40 more)

### Community 7 - "data.service.js"
Cohesion: 0.11
Nodes (9): crypto, getJudgeScores(), getSystemConfig(), invalidateSchoolCaches(), resetData(), saveSystemConfig(), schoolUiKey(), systemConfigKey() (+1 more)

### Community 8 - "ui/index.js"
Cohesion: 0.06
Nodes (43): EmptyState(), ConfirmDialog(), USALoader(), Modal(), ConfirmModal(), ErrorModal(), ModalShell(), SuccessModal() (+35 more)

### Community 9 - "ai-models.js"
Cohesion: 0.11
Nodes (35): assertValidProviderModel(), DEFAULT_MODEL, defaultModelFor(), getProvider(), hasModel(), listModels(), PROVIDER_NAMES, providerLabel() (+27 more)

### Community 10 - "Home.jsx"
Cohesion: 0.13
Nodes (14): ContactUsModal(), Footer(), Header(), HeroSection(), ModalShell(), PrivacyPolicyModal(), RoleCard(), RoleCardsSection() (+6 more)

### Community 11 - "lucide-react"
Cohesion: 0.09
Nodes (27): compressImage(), CreateSchoolForm(), handleLogo(), handleSubmit(), setField(), validate(), useLocationData(), AddressSection() (+19 more)

### Community 12 - "useJudgeSystem.js"
Cohesion: 0.05
Nodes (60): App(), AuthContext, AuthProvider(), ConfigChangeContext, ConfigChangeProvider(), useConfigChange(), authFetch(), ContestContext (+52 more)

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
Cohesion: 0.08
Nodes (9): agreement(), judgeMyScores(), leaderboard(), publicGetAllData(), publicJudgeIds(), publicJudgeScores(), publicLeaderboard(), publicSystemConfig() (+1 more)

### Community 17 - "auth.service.js"
Cohesion: 0.18
Nodes (9): bcrypt, generateResetCode(), judgeLogin(), jwt, login(), refreshSession(), requestPasswordReset(), touchPresence() (+1 more)

### Community 18 - "HttpError"
Cohesion: 0.18
Nodes (16): historyDetail(), resetPassword(), getFullscreenConfig(), saveFullscreenConfig(), bcrypt, createSchool(), deleteSchool(), getSchoolById() (+8 more)

### Community 19 - "auth.js"
Cohesion: 0.18
Nodes (9): jwt, requireAdmin(), requireAuth(), requireJudge(), express, router, express, router (+1 more)

### Community 20 - "math-validation.test.js"
Cohesion: 0.15
Nodes (6): assert, db, dbPath, historyPath, REF, { test }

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

### Community 33 - "mem-cache.js"
Cohesion: 0.25
Nodes (10): allDataKey(), getAllData(), CACHE_TTL_SECONDS, cacheDelPattern(), cacheGet(), cacheGetJson(), cacheSet(), cacheSetJson() (+2 more)

### Community 34 - "Loading.jsx"
Cohesion: 0.23
Nodes (10): InlineLoader(), PageLoader(), SIZES, Spinner(), AiResultsSummary(), Chip(), CalculationSwitch(), OPTIONS (+2 more)

### Community 35 - "history.service.js"
Cohesion: 0.25
Nodes (7): saveConfig(), addHistory(), buildSnapshot(), getHistory(), getHistoryById(), latestUiCache(), parseSnapshot()

### Community 36 - "ai-generation.service.js"
Cohesion: 0.22
Nodes (3): crypto, getGeneration(), STATUS

### Community 37 - "JudgeAgreement.jsx"
Cohesion: 0.36
Nodes (10): BANDS, fmt(), JudgeAgreement(), RhoBar(), StatCard(), WScale(), ErrorState(), HeroBanner() (+2 more)

### Community 38 - "ai-generator.service.js"
Cohesion: 0.39
Nodes (7): generateFor(), inFlight, isRetryable(), RETRYABLE_HTTP, runWithRetry(), startGeneration(), withTimeout()

### Community 39 - "useJudgeSystem.js"
Cohesion: 0.05
Nodes (58): react-icons@^5.6.0, getHydra_and_Calcu(), sanitizeAiHtml(), stripDuplicateSelects(), syncRichDisplay(), handleDeleteAllData(), handleSaveData(), loadAllData() (+50 more)

### Community 40 - "migrate-add-ai-provider.js"
Cohesion: 0.48
Nodes (6): columnExists(), main(), migrate(), sleep(), VALID_MODELS, withRetry()

### Community 41 - "agreement.test.js"
Cohesion: 0.12
Nodes (11): assert, dbPath, fakeExecute(), getConnection(), historyPath, SHEET, { test }, assert (+3 more)

### Community 42 - "stats.js"
Cohesion: 0.38
Nodes (10): classifyAgreement(), commonContestantIds(), fractionalRanksAscending(), judgeAgreement(), kendallW(), pearson(), spearman(), tieTerm() (+2 more)

### Community 43 - "email.js"
Cohesion: 0.50
Nodes (6): sendFeedback(), emailShell(), escapeHtml(), sendEmail(), sendFeedbackEmail(), sendPasswordResetEmail()

### Community 44 - "ai-stream.service.js"
Cohesion: 0.53
Nodes (3): stream(), backfillHistory(), streamJudgeUI()

### Community 45 - "agreement.service.js"
Cohesion: 0.32
Nodes (11): analyze(), getAgreement(), computeLeaderboard(), getResults(), judgeRankMatrix(), leaderboardFromRows(), readScoreSnapshot(), setOfficialMode() (+3 more)

### Community 46 - "results-summary.service.js"
Cohesion: 0.33
Nodes (5): buildPrompt(), gatherFacts(), round2(), stddev(), summarize()

### Community 47 - "migrate-add-ai-model.js"
Cohesion: 0.60
Nodes (5): columnExists(), main(), migrate(), sleep(), withRetry()

### Community 49 - "migrate-add-config-history.js"
Cohesion: 0.60
Nodes (5): main(), migrate(), sleep(), tableExists(), withRetry()

### Community 50 - "migrate-add-ui-cache-design-type.js"
Cohesion: 0.60
Nodes (5): columnExists(), main(), migrate(), sleep(), withRetry()

### Community 51 - "migrate-add-ui-mode.js"
Cohesion: 0.60
Nodes (5): columnExists(), main(), migrate(), sleep(), withRetry()

### Community 52 - "results-summary.service.js"
Cohesion: 0.52
Nodes (5): resolveAiConfig(), buildPrompt(), extractJson(), normalizeWeights(), suggestCriteria()

### Community 53 - "migrate-add-generations.js"
Cohesion: 0.70
Nodes (4): main(), migrate(), sleep(), withRetry()

### Community 54 - "migrate-add-presence-sessions.js"
Cohesion: 0.70
Nodes (4): main(), migrate(), sleep(), withRetry()

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `Loading.jsx`, `leaderboard/index.js`, `frontend/package.json`, `useJudgeSystem.js`, `ui/index.js`, `JudgeAgreement.jsx`, `Home.jsx`, `lucide-react`, `useJudgeSystem.js`, `ExportAllPanel.jsx`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.0645933014354067 - nodes in this community are weakly interconnected._
- **Why does `HttpError` connect `HttpError` to `ai.controller.js`, `history.service.js`, `ai-generation.service.js`, `judge.service.js`, `ai-generator.service.js`, `data.service.js`, `ai-models.js`, `email.js`, `agreement.service.js`, `server.js`, `results-summary.service.js`, `data.controller.js`, `auth.service.js`, `results-summary.service.js`, `school.controller.js`, `location.service.js`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `db.js` be split into smaller, more focused modules?**
  _Cohesion score 0.11462450592885376 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `ui/index.js` to `react`, `leaderboard/index.js`, `frontend/package.json`, `useJudgeSystem.js`, `Home.jsx`, `lucide-react`, `useJudgeSystem.js`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `judge.service.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08985507246376812 - nodes in this community are weakly interconnected._
- **Should `leaderboard/index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
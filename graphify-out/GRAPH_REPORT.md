# Graph Report - tabulation-system  (2026-11-28)

## Corpus Check
- 240 files · ~103,872 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .css 2, .example 1)

## Summary
- 973 nodes · 2379 edges · 37 communities (32 shown, 5 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 137 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dab46c88`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getSchoolId
- fullscreen/constants.jsx
- react
- db.js
- judge.service.js
- leaderboard/index.js
- frontend/package.json
- data.service.js
- lucide-react
- ai-models.js
- useJudgeSystem.js
- Home.jsx
- components/index.js
- project.yml
- server.js
- backend/package.json
- data.controller.js
- auth.service.js
- HttpError
- auth.js
- criteria-ai.service.js
- session.service.js
- school.controller.js
- location.service.js
- TODO — Admin Criteria redesign
- leaderboard.routes.js
- scripts
- React + Vite
- vercel.json
- email.js
- Table1FinalStanding.jsx
- src/utils/ranks.js
- exportService.js
- main.jsx

## God Nodes (most connected - your core abstractions)
1. `HttpError` - 65 edges
2. `react` - 59 edges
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
- 2-file cycle: `frontend/src/pages/school/AddressSection.jsx -> frontend/src/pages/school/index.js -> frontend/src/pages/school/AddressSection.jsx`
- 2-file cycle: `frontend/src/pages/school/AdminAccountSection.jsx -> frontend/src/pages/school/index.js -> frontend/src/pages/school/AdminAccountSection.jsx`
- 2-file cycle: `frontend/src/pages/admin/leaderboard/ErrorState.jsx -> frontend/src/pages/admin/leaderboard/index.js -> frontend/src/pages/admin/leaderboard/ErrorState.jsx`
- 2-file cycle: `frontend/src/pages/admin/leaderboard/ExportAllPanel.jsx -> frontend/src/pages/admin/leaderboard/index.js -> frontend/src/pages/admin/leaderboard/ExportAllPanel.jsx`

## Communities (37 total, 5 thin omitted)

### Community 0 - "getSchoolId"
Cohesion: 0.06
Nodes (61): USALoader(), ConfirmModal(), ErrorModal(), ModalShell(), SuccessModal(), themes, WarningModal(), usePresence() (+53 more)

### Community 1 - "fullscreen/constants.jsx"
Cohesion: 0.15
Nodes (18): Confetti(), CONFETTI_PIECES, CONFETTI_COLORS, MEDAL_ICONS, MEDAL_LABEL, PODIUM_HEIGHT, PODIUM_ORDER, STAGE_DEPTH (+10 more)

### Community 2 - "react"
Cohesion: 0.05
Nodes (65): EmptyState(), LogoUploadField(), MobileTopBar(), navItems, Sidebar(), Button(), ConfirmDialog(), Modal() (+57 more)

### Community 3 - "db.js"
Cohesion: 0.05
Nodes (48): caCert, caSource, dns, fs, mysql, normalizePem(), pool, readCaCert() (+40 more)

### Community 4 - "judge.service.js"
Cohesion: 0.07
Nodes (41): generate(), generationStatus(), waitForGeneration(), stream(), myScores(), myScoresRaw(), renderUICached(), submit() (+33 more)

### Community 5 - "leaderboard/index.js"
Cohesion: 0.15
Nodes (12): AiResultsSummary(), Chip(), SparkIcon(), CheckIcon(), DownloadIcon(), ErrorState(), ExportAllPanel(), getOrdinal() (+4 more)

### Community 6 - "frontend/package.json"
Cohesion: 0.06
Nodes (49): dependencies, axios@^1.13.6, firebase@^12.11.0, lucide-react@^1.0.1, react@^19.2.4, react-dom@^19.2.4, react-icons@^5.6.0, react-router-dom@^7.13.2 (+41 more)

### Community 7 - "data.service.js"
Cohesion: 0.05
Nodes (53): allDataKey(), computeLeaderboard(), getAllData(), getJudgeScores(), getSystemConfig(), invalidateSchoolCaches(), resetData(), saveConfig() (+45 more)

### Community 8 - "lucide-react"
Cohesion: 0.09
Nodes (25): compressImage(), CreateSchoolForm(), handleLogo(), handleSubmit(), setField(), validate(), useLocationData(), AddressSection() (+17 more)

### Community 9 - "ai-models.js"
Cohesion: 0.11
Nodes (35): assertValidProviderModel(), DEFAULT_MODEL, defaultModelFor(), getProvider(), hasModel(), listModels(), PROVIDER_NAMES, providerLabel() (+27 more)

### Community 10 - "useJudgeSystem.js"
Cohesion: 0.10
Nodes (27): getHydra_and_Calcu(), sanitizeAiHtml(), stripDuplicateSelects(), syncRichDisplay(), handleDeleteAllData(), handleSaveData(), loadAllData(), useConnectivity() (+19 more)

### Community 11 - "Home.jsx"
Cohesion: 0.14
Nodes (17): ContactUsModal(), FeedbackSection(), Footer(), Header(), HeroSection(), ModalShell(), PrivacyPolicyModal(), RoleCard() (+9 more)

### Community 12 - "components/index.js"
Cohesion: 0.16
Nodes (18): AiDebugConsole(), Row(), STATUS_COLORS, DynamicHeaderContent(), HeaderElevated(), HeaderCompact(), HeaderStructured(), JudgeHeader() (+10 more)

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
Cohesion: 0.17
Nodes (10): bcrypt, generateResetCode(), judgeLogin(), jwt, login(), refreshSession(), requestPasswordReset(), resetPassword() (+2 more)

### Community 18 - "HttpError"
Cohesion: 0.21
Nodes (12): getFullscreenConfig(), saveFullscreenConfig(), bcrypt, createSchool(), deleteSchool(), getSchoolById(), getSchoolProfile(), updateAdminPassword() (+4 more)

### Community 19 - "auth.js"
Cohesion: 0.19
Nodes (8): jwt, requireAuth(), requireJudge(), express, router, express, router, isSessionActive()

### Community 20 - "criteria-ai.service.js"
Cohesion: 0.70
Nodes (4): buildPrompt(), extractJson(), normalizeWeights(), suggestCriteria()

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

### Community 32 - "email.js"
Cohesion: 0.50
Nodes (6): sendFeedback(), emailShell(), escapeHtml(), sendEmail(), sendFeedbackEmail(), sendPasswordResetEmail()

### Community 33 - "Table1FinalStanding.jsx"
Cohesion: 0.23
Nodes (10): EXPORT_FORMATS, ExportButton(), Table(), FullscreenIcon(), getMedalClass(), SectionLabel(), SingleJudgeCard(), Table1FinalStandings() (+2 more)

### Community 34 - "src/utils/ranks.js"
Cohesion: 0.31
Nodes (11): RankingsCards(), RankingsTable(), rankBadgeColor(), assignRanks(), formatRank(), medalIndex(), numeric(), rankValues() (+3 more)

### Community 35 - "exportService.js"
Cohesion: 0.24
Nodes (11): csvEscape(), exportToCSV(), exportToPNG(), exportToXLSX(), loadHtml2Canvas(), normalizeSheets(), resolveColor(), sanitizeElementForCapture() (+3 more)

### Community 36 - "main.jsx"
Cohesion: 0.25
Nodes (5): App(), AuthContext, AuthProvider(), ConfigChangeProvider(), patchHistoryForSchoolSync()

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `getSchoolId`, `Table1FinalStanding.jsx`, `fullscreen/constants.jsx`, `main.jsx`, `leaderboard/index.js`, `frontend/package.json`, `lucide-react`, `useJudgeSystem.js`, `Home.jsx`, `components/index.js`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `getSchoolId` be split into smaller, more focused modules?**
  _Cohesion score 0.06404862085086489 - nodes in this community are weakly interconnected._
- **Why does `HttpError` connect `HttpError` to `email.js`, `db.js`, `judge.service.js`, `data.service.js`, `ai-models.js`, `server.js`, `data.controller.js`, `auth.service.js`, `criteria-ai.service.js`, `school.controller.js`, `location.service.js`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `fullscreen/constants.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14814814814814814 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `components/index.js` to `getSchoolId`, `Table1FinalStanding.jsx`, `react`, `frontend/package.json`, `lucide-react`, `useJudgeSystem.js`, `Home.jsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.05222286934575811 - nodes in this community are weakly interconnected._
- **Should `db.js` be split into smaller, more focused modules?**
  _Cohesion score 0.050203527815468114 - nodes in this community are weakly interconnected._
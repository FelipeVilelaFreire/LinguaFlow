# Parity Audit Execution

Progress: functional coverage exists for the main learner surfaces, but visual/product parity is not complete.

Real speech product checkpoint: 2026-05-26

- Decision draft: the adventure should evolve toward "Real Speech AI
  Adventure", where AI helps transform rough learner intention into natural
  speech for the target context instead of only presenting textbook
  translations.
- Product note recorded in `docs/product/real-speech-ai-adventure.md`.
- Product overview updated in `docs/architecture/product-system-overview.md`.
- First proposed target flavor for Spanish real-speech moments: Spain Spanish.
- Character register is a product pillar: Miguel teaches close-friend casual
  speech, merchants teach practical street negotiation, guards teach polite or
  formal speech, and bosses teach tense/dramatic phrasing.

Admin strategy checkpoint: 2026-05-20

- Decision: do not restart LinguaFlow from `_TEMPLATESHARED`.
- `_TEMPLATESHARED` is now a planning/admin/spec/quality standard, not a
  replacement for LinguaFlow's existing backend, shared-core, adventure content,
  language tokens, inventory/chest mechanics or parity work.
- React admin is the approved surface for aggressive TemplateShared-style
  rebuild and expansion.
- Web/mobile/shared-core changes must continue through audited parity slices:
  keep, polish, extract, rewrite or delete based on evidence from
  `frontend-web/`, backend contracts and shared-core ownership.
- Admin rebuild spec lives in `docs/ADMIN-SPEC.md`.

Render-only/BFF checkpoint: 2026-05-22

- Audit recorded in `docs/RENDER-ONLY-BFF-AUDIT.md`.
- Decision: keep Django as the source of truth, `shared-core` as the
  cross-platform brain, and web/mobile as render-only surfaces.
- Current status: no broad Next.js BFF layer owns product rules; direct `fetch`
  is isolated to platform API adapters.
- Change: adventure collection actions for inventory/chests moved from
  web/mobile modals into `packages/shared-core/src/hooks/adventure/useAdventureCollectionAction.ts`.
- Change: study favorite phrase action moved from web/mobile scenario cards into
  `packages/shared-core/src/hooks/study/useFavoritePhraseAction.ts`.
- Change: `item_moment` item use now receives backend `hero_reward` from
  `POST /adventure/inventory/use-by-tag/`, so consumable healing items recover
  HP in story moments as well as in the mochila detail action.
- Change: adventure runner now shows the current hero HP/level HUD during
  sections on web and mobile, sourced from `useAdventurePhaseRunner` and updated
  only from backend `hero-stats`/`hero_reward` responses.
- Change: browser TTS/Piper playback controls and setup prompts were removed
  from the active adventure runner and backend setup flow; audio remains out of
  the current product parity target.
- Change: hero HP now passively recovers `+50 HP` every `4 hours` in Django,
  section HP loss receives the max consecutive mistake streak, and web/mobile
  show a blocking exhausted-state prompt when section completion leaves the hero
  at `0 HP`.
- Change: the adventure section HUD now shows a live projected HP decrease and
  pending `-X Vida` while the learner makes mistakes; persistence remains
  backend-owned at section completion.
- Change: adventure hero screen now shows HP and passive recovery timing on both
  web and mobile, closing the previous mobile gap where only XP/streak surfaced.
- Change: hero stats now expose a backend-derived global rank from lifetime hero
  XP (`Bronze` through `Lendario`, with divisions before top tiers). Web and
  mobile profile surfaces render a simple HP/XP/Rank hero card from the shared
  `HeroStats` payload.
- Change: shared progression visual tokens were added for hero ranks and future
  mission grades in `packages/shared-core/src/theme/progressionTheme.ts`; web
  and mobile profile rank UI now consume the shared rank token instead of local
  rank colors.
- Change: adventure progression/rank/mission rules are now documented in
  `docs/architecture/adventure-progression-rank-missions.md`; Django now
  returns backend-owned `section_result` and `phase_grade`, and phase XP is
  weighted by grade to reduce low-quality XP farming.
- Change: adventure section completion now has a backend-owned 50 percent
  minimum gate. Sections below the threshold keep HP loss and grade feedback,
  but do not advance `completed_sections`; web/mobile show a retry action and
  restart the same section.
- Change: `docs/architecture/README.md` now separates product contracts from
  platform architecture, and `docs/architecture/product-system-overview.md`
  documents the full learner/product loop for future agents before they edit
  adventure progression, rank, missions or renderer surfaces.
- Change: the product overview now explicitly defines Adventure and Study as
  separate modules that follow one learning progression: Adventure owns story,
  HP pressure and rewards; Study owns focused practice/SRS reinforcement; Django
  keeps shared truth between them.
- Change: daily routine/streak/history now has a backend-owned cross-module
  foundation. Study completions update the daily streak, adventure section
  completions create `DailyGoalActivity` records for the active goal, and the
  monthly history endpoint merges study completions with adventure learning
  activity days.
- Remaining gap: guided study surface still has too much shared orchestration in
  web/mobile screens and should be extracted into a shared study hook.

Visual parity reset: 2026-05-18

Legacy gap audit: 2026-05-19

Detailed parity gaps between legacy `frontend-web/` and the new `web/` +
`mobile/` apps are recorded in
[`docs/FRONTEND-WEB-PARITY-GAP-AUDIT.md`](FRONTEND-WEB-PARITY-GAP-AUDIT.md).
Use that audit as the execution backlog before marking any learner surface as
complete.

The previous `13/13 pairs` number meant that the main routes existed and loaded data in both `web` and `mobile`. It did not mean that the migrated product matched `frontend-web`.

From this point forward, a screen can be marked complete only when it passes both gates:

- Functional parity: route exists, data loads from `shared-core` services/hooks, no direct fetch from render components, no domain rules in web/mobile.
- Visual/product parity: layout order, information hierarchy, labels, icons/assets, colors/tokens, spacing, states, interactions and transitions match the legacy `frontend-web` reference as closely as the target platform allows.

Do not mark a pair as `[x]` for visual parity just because it is usable. Use `[~]` for a functional migration that still needs visual/product parity.

Current visual parity status:

| Area | Functional | Visual/Product | Notes |
|---|---:|---:|---|
| App shell/navigation | [~] | [ ] | Sidebar and tabs exist, but add-area/switch-area modal, locale chips and transitions are incomplete. |
| Home `/` | [~] | [~] | Main block now follows the accepted legacy order; shell/add-area/switch-area QA is still pending before `[x]`. |
| Auth/onboarding | [~] | [~] | Onboarding now uses the legacy `lang-plus.svg`, two-step card flow, flag cards, level/routine controls, progress bar and shared strings; manual browser/device QA still pending. |
| Guided study `/estudo-guiado` | [~] | [~] | Web/mobile now include tabs, current lesson, phrase runner, SRS review and study trail; full legacy guided exercise/scenario parity still pending. |
| Adventure entry/map | [~] | [~] | `/aventura` and mobile adventure tab render a hub; map now has legacy-style winding path, phase states, season headers and adventure menu. Rich map interactions still need QA. |
| Adventure runner | [~] | [~] | Shared runner now uses shared strings, NPC/character UI, answer/section animations, HP HUD and richer trophy/reward stages; deeper character UX still pending. |
| Inventory/chests/words/hero/characters | [~] | [~] | Collection tabs share the adventure shell; inventory, chests, words and characters open details, with item use, chest open/claim, slots/timers and reward states wired. Hero polish still pending. |
| Vocabulary | [~] | [~] | Web/mobile now follow the legacy saved-phrases structure with shared strings, simple scenario filters, empty states, skeleton loading and compact phrase cards; manual QA still pending. |
| Profile/account | [~] | [~] | Account surface now follows the legacy profile hierarchy; edit-profile/locale switch and manual QA still pending. |
| History | [~] | [~] | Web/mobile now follow the legacy month calendar, stats, all/by-area toggle, legends and shared strings; manual QA still pending. |

Checkpoint: 2026-05-17

Visual identity checkpoint: 2026-05-18

Current update:

- Legacy language/study colors were moved into `packages/shared-core/src/theme/studyAreaTheme.ts`.
- Legacy adventure color palettes were moved into `packages/shared-core/src/theme/adventureTheme.ts`.
- Flag CDN metadata and character image candidate helpers now live in `packages/shared-core/src/theme/languageAssets.ts`.
- Character avatar slug lookup now lives in `packages/shared-core/src/theme/characterAssets.ts`.
- Legacy public assets (`lang-plus.svg` and `de/es/it/characters`) were copied into `web/public/` and `mobile/assets/`.
- `web` adventure map, collection screens and phase runner now consume shared adventure theme variables.
- `mobile` adventure map, collection styles and runner styles now consume shared adventure theme tokens.
- `web/src` and `mobile/src` now follow the same top-level organization contract: `components`, `config`, `contexts`, `hooks`, `lib`, `screens`, `setup`, `styles`, and `utils`.
- `web/src/components` and `mobile/src/components` now follow the same component organization contract: `cards`, `features`, `layout`, `modals`, `shared`, and `ui`.
- New platform files must respect this structure by default. Do not add new top-level `src` folders or loose component folders unless the architecture section below is updated first.

Interpretation:

- This is not full visual parity yet. It is the shared visual foundation needed before migrating the richer legacy renderers.
- Next parity slices should replace the generic collection screen with per-tab renderers and migrate the legacy map/runner interactions.

## Visual Parity Contract

Every parity slice must start by inspecting the matching legacy files under `frontend-web/**`.

For each screen, record the legacy source and target files before editing:

| Requirement | Expected proof |
|---|---|
| Legacy reference inspected | Exact `frontend-web/**` file path listed in this doc or the PR notes. |
| Web target | Exact `web/**` route/screen/components listed. |
| Mobile target | Exact `mobile/**` route/screen/components listed, or a documented platform exception. |
| Shared owner | Hook/service/type/string/token path listed under `packages/shared-core/**`. |
| Text contract | New visible labels added to `pt-BR`, `en`, and `de-DE`; no new hardcoded visible copy in JSX/config/CSS. |
| Token contract | Colors/assets come from shared tokens/theme helpers or copied legacy assets; no new arbitrary palette. |
| Render-only contract | Web/mobile render only; business rules stay in backend/shared-core. |
| Visual order | The order of visible blocks matches the legacy screen unless a platform exception is documented. |
| States | Loading, empty, error, disabled, active/current/completed/locked states match legacy intent. |
| Validation | Required typecheck/build commands listed with pass/fail result. |

Completion labels:

- `[ ]`: not migrated or not checked.
- `[~]`: functional migration exists, visual/product parity still incomplete.
- `[x]`: functional and visual/product parity accepted after manual comparison.

Do not use `[x]` until the screen has been manually compared against `frontend-web` with seeded backend data.

## Responsive Shell Contract

The logged-in learner app has one shell rule across web and mobile:

- Web desktop keeps the normal learner sidebar/menu for stable top-level surfaces.
- Web mobile may hide the normal header/footer only for focused internal flows where the shell harms usable space or breaks legacy parity.
- Expo mobile uses tabs/header for root tab surfaces and may use fullscreen or screen-owned headers for focused internal flows.
- Shell exceptions are layout decisions only. They must not move domain rules, fetching or shared state into render components.

Shell modes:

| Mode | Meaning | Examples |
|---|---|---|
| `default` | Normal app frame. Web desktop keeps sidebar/menu; web mobile keeps the app mobile chrome; Expo root screens keep tabs/header. | Home, adventure entry, study home, vocabulary, profile overview, history overview. |
| `immersive-mobile` | Keep web desktop sidebar/menu, but hide mobile web chrome and use a focused screen header/footer on web mobile and Expo mobile. | Edit profile, add/edit study area, edit routine, history detail/month drilldown, focused study detail flows. |
| `immersive-all` | Hide the normal app frame on every platform because the feature owns the entire experience. | Adventure runner, study/exercise runner, cinematic/transition flows, blocking onboarding/auth flows. |

Rules for future screens:

- Do not make a top-level learner route immersive on desktop unless it is a true runner/cinematic/blocking flow.
- Do not remove desktop sidebar/menu from profile, history, study, vocabulary, home or adventure entry/list surfaces.
- If a route needs `immersive-mobile` or `immersive-all`, document the route and reason in this file before or with the implementation.
- Prefer central shell metadata in `web/src/components/layout/AppBoot/**` or the matching mobile route wrapper instead of per-screen shell hacks.
- Mobile/web-mobile focused screens should provide their own compact back action and primary footer only when the workflow needs it.

Responsive shell/mobile area menu checkpoint: 2026-05-22

- Legacy reference inspected: `frontend-web/src/components/layout/AppLayout.tsx` and the profile/course selector behavior used by the legacy learner shell.
- Web target: `web/src/components/layout/AppShell/AppShell.tsx` and `web/src/components/layout/AppShell/AppShell.module.css`.
- Mobile target: platform exception for this slice; Expo mobile already owns root tab/header behavior, while this checkpoint fixes the web mobile shell dropdown that was visually present but inactive.
- Shared owner: `packages/shared-core/src/services/contentService.ts`, `packages/shared-core/src/hooks/useActiveGoal.ts`, `packages/shared-core/src/theme/studyAreaTheme.ts`, and `packages/shared-core/src/constants/strings/**`.
- Change: web mobile header now opens a study-area switcher modal, activates goals through `contentService.activateGoal`, broadcasts the active goal through `notifyActiveGoalChanged`, shows the legacy-style area-switch transition, and links to profile for adding/managing areas.
- Change: the same web area switcher is now shared by the desktop sidebar active-area control and the mobile header, matching the legacy `AppLayout` pattern where both entry points open the same sheet/modal before the fullscreen area transition.
- Change: Expo root tabs now have a shared active-area header/switcher in `mobile/app/(tabs)/_layout.tsx`, so native mobile also opens a global area modal and fullscreen transition instead of requiring the profile screen as the only switching entry point.
- Change: Expo API fallback now derives the backend host from the Expo runtime host when `EXPO_PUBLIC_API_URL` is not set, avoiding `localhost` failures on physical devices; the mobile Home/Auth surfaces now use the Lang+ logo/branding and active course theme.
- Change: web shell mode is centralized as `default`, `immersive-mobile`, or `immersive-all`; current adventure internal routes remain `immersive-all`, while top-level learner routes keep the shell.
- Change: `/historico` now uses `immersive-mobile` on web mobile to match the focused legacy history surface and remove the mobile header/bottom navigation while keeping the desktop sidebar.
- Change: desktop content widths are now route-aware for home, study, vocabulary, profile and history, keeping the sidebar while reducing cramped desktop layouts.
- Remaining gaps: exact `immersive-mobile` route mapping for edit-profile, add/edit area, routine edit and history drilldown still needs route-level implementation when those flows become separate routes.

## Immediate Slice: Home

Legacy reference:

- `frontend-web/src/pages/HomePage.tsx` or the matching legacy home feature/component files if the route delegates.
- `frontend-web/src/components/layout/AppLayout.tsx` for the sidebar/mobile shell around the home route.
- Legacy strings/constants used by the home card and area selector.

Targets:

- Web: `web/app/page.tsx`, `web/src/screens/HomeScreen/**`, `web/src/components/layout/AppShell/**`.
- Mobile: matching `mobile/app/(tabs)` home route and `mobile/src/screens/HomeScreen/**` if present.
- Shared: `packages/shared-core/src/constants/strings/**`, `packages/shared-core/src/theme/**`, `packages/shared-core/src/services/**` or hooks if reusable state is needed.

Acceptance criteria for the main home block:

- Visible order matches legacy: area/course badge, progress percent, flag, target language name, language path, series/season/phase, phrase progress, continue adventure CTA, stats, next session/routine.
- Text comes from `STRINGS.*` or backend/seed content; no hardcoded visible labels in web/mobile renderers.
- Course/area colors come from shared study-area theme tokens.
- Flag and logo assets use the shared language asset helpers or copied legacy assets.
- Web desktop keeps the sidebar text on the left and uses the same primary layout width/density as legacy.
- Mobile keeps the current bottom-tab/header direction unless the legacy mobile reference proves otherwise.
- Any data mismatch, such as `30 min` vs `60 min`, must be traced to backend/seed/current goal data rather than patched in render code.

Home parity example accepted on 2026-05-18:

The correct migration pattern is the one used for the main home block after comparison with `http://localhost:5173/`.

Expected legacy order:

1. Course badge: `ES · NONE → A1`.
2. Progress percent: `0%`.
3. Flag plus target language name.
4. Language path: `Portugues para Espanhol - A1`.
5. Adventure position: `Serie NONE · NONE · T2 · F3`.
6. Phrase progress: `0 / 104 frases`.
7. Primary CTA: `Continuar Aventura`.
8. Stats block: `Sequencia`, `Palavras`, `Nivel`.
9. Next session card: title, computed next session date, routine days and minutes.

Implementation rules from this example:

- Do not add a new top banner or dashboard block if the legacy screen does not have it in that position.
- Do not replace the legacy hierarchy with a new "today dashboard" hierarchy unless the user explicitly approves that product change.
- Keep backend/seed values as the source of truth. For example, `30 min` vs `60 min` must come from `goal.session_minutes`, not from hardcoded render fixes.
- Move visible formatting such as `home.levelBadge`, `home.nextSession`, and `home.adventurePosition` into `STRINGS.*`.
- Use shared theme helpers such as `getStudyAreaThemeVars` and language asset helpers instead of arbitrary local colors/assets.
- Web and mobile should consume the same data and copy, but platform layout may adapt only for ergonomics, not to change the product order.
- When a slice looks good, document the accepted visible order here so the next slice can follow the same standard.

Home/layout checkpoint: 2026-05-18

- `web/src/components/layout/AppShell/**` now restores the logged-in app frame: desktop sidebar, mobile header and bottom navigation.
- `web/src/components/layout/AppBoot/AppBoot.tsx` wraps authenticated routes with `AppShell` while leaving auth/onboarding and chapter runner immersive.
- `web/src/screens/HomeScreen/**` now loads the active goal and renders the language area, flag, progress, routine and action cards instead of a landing-style placeholder.
- `web/src/screens/HomeScreen/HomeScreen.tsx` now mirrors the legacy home block order from `frontend-web/src/features/home/screens/HomeScreen.tsx`: course badge, percent, flag/language, language path, series/season/phase, phrase progress, CTA, stats, next session/routine.
- `mobile/src/screens/HomeScreen/**` now uses the same data and visible order for the mobile home surface.
- Shared-core strings added for `home.nextSession` and `home.allDays`; `home.adventurePosition` was restored to the legacy middle-dot format.
- Validation: `packages/shared-core npm run typecheck`, `packages/shared-core npm run build`, `web npm run typecheck`, `web npm run build`, and `mobile npm run typecheck` passed.
- Remaining gap: the shell is a first CSS Modules migration of the legacy layout. It still needs the full add-area/switch-area modal, locale chips and exact transition overlay parity from `frontend-web/src/components/layout/AppLayout.tsx`.

Guided study checkpoint: 2026-05-18

- Legacy references inspected: `frontend-web/src/features/study/screens/StudyScreen.tsx`, `StudySessionScreen.tsx`, `GuidedLessonRunner.tsx`, `ScenariosScreen.tsx`, and `TodayScreen.tsx`.
- Web target updated: `web/src/screens/StudyScreen/StudyScreen.tsx` and `web/src/screens/StudyScreen/StudyScreen.module.css`.
- Mobile target updated: `mobile/src/screens/StudyScreen/StudyScreen.tsx` and `mobile/src/screens/StudyScreen/StudyScreen.styles.ts`.
- Shared owner: `packages/shared-core/src/constants/strings/**`, `adventureService.getStudySession`, `adventureService.listChapters`, `contentService.listStudyModules`, `contentService.listPhrases`, `contentService.getCurrentGoal`, and `useStudySessionRunner`.
- Shared strings added in `pt-BR`, `en`, and `de-DE` for the phrase runner title, progress, source/target labels, translation reveal, next phrase and finish action.
- Web now opens a phrase lesson runner from the hero/current lesson CTA, keeps the guided/modules tabs, and preserves the current lesson, SRS review and module trail structure.
- Mobile now follows the same study hierarchy: session/modules tabs, adventure context hero, current lesson phrase previews, SRS review card, module/lesson trail, SRS review runner and phrase runner.
- Validation: `packages/shared-core npm.cmd run typecheck`, `packages/shared-core npm.cmd run build`, `web npm.cmd run typecheck`, `web npm.cmd run build`, and `mobile npm.cmd run typecheck` passed.
- Remaining gaps: this is not full legacy `GuidedLessonRunner` parity yet. Audio speak controls, full exercise renderer, answer feedback animations, richer scenario tab content and the old `TodayScreen` lesson-card flow still need dedicated parity slices.

Guided study parity checkpoint: 2026-05-19

- Legacy reference inspected again: `frontend-web/src/features/study/screens/StudyScreen.tsx` and `frontend-web/src/features/study/screens/ScenariosScreen.tsx`.
- Web target updated: `web/src/screens/StudyScreen/StudyScreen.tsx` and `web/src/screens/StudyScreen/StudyScreen.module.css`.
- Mobile target updated: `mobile/src/screens/StudyScreen/StudyScreen.tsx` and `mobile/src/screens/StudyScreen/StudyScreen.styles.ts`.
- Shared owner: `packages/shared-core/src/constants/strings/**`, `contentService.listScenarios`, `contentService.listPhrases`, `contentService.favoritePhrase`, `adventureService.getStudySession`, `adventureService.listChapters`, and `contentService.listStudyModules`.
- Web/mobile guided study now follow the legacy main order: two tabs (`Estudo Guiado` and `Cenarios`), continue-adventure card, current lesson phrase preview, rich A1 study trail grouped by module with step chips, and SRS review card.
- Web/mobile scenarios tab now loads scenario cards and phrase lists from shared services, with favorite action wired through `contentService.favoritePhrase`.

Adventure map dev checkpoint: 2026-05-19

- Legacy reference inspected: `frontend-web/src/features/adventure/screens/adventure/AdventureModule.tsx` and `frontend-web/src/features/adventure/screens/adventure/components/DevJumpToPhaseModal.tsx`.
- Web target updated: `web/src/components/features/adventure/AdventureModuleShell/**`, `web/src/components/features/adventure/DevJumpToPhaseModal/**`, and `web/src/screens/AdventureMapScreen/AdventureMapScreen.tsx`.
- Shared owner: `packages/shared-core/src/services/adventureService.ts`, `packages/shared-core/src/hooks/adventure/useAdventureChapters.ts`, and `packages/shared-core/src/constants/strings/**`.
- The web adventure map now exposes the legacy development-only jump control in the module rail, using the existing backend `/adventure/dev/jump-to-phase/` rule through shared-core.
- Remaining gap: the legacy voice lab route/button is still not ported to the Next web app.
- Shared strings added/realigned in `pt-BR`, `en`, and `de-DE` for legacy study path labels, lesson step labels, locked hint, extra phrase count, scenarios copy and favorite action.
- Validation: `packages/shared-core npm run typecheck` passed; `packages/shared-core npm run build` passed; `web npm run typecheck` passed; `web npm run build` passed with Turbopack; `mobile npm run typecheck` passed.
- Remaining gaps: the in-lesson guided runner still needs the full legacy exercise/audio/feedback polish; scenario phrase favorite feedback/toast can be improved in a later slice.

Adventure section flow checkpoint: 2026-05-19

- Legacy references inspected: `frontend-web/src/features/adventure/screens/adventure/AdventureModule.tsx`, `frontend-web/src/features/adventure/screens/adventure/abas/mapa/AdventureMapScreen.tsx`, `frontend-web/src/features/adventure/screens/adventure/abas/mapa/components/AdventureChapterScreen.tsx`, and `frontend-web/src/features/adventure/screens/adventure/abas/mapa/components/AdventurePhaseRunner/AdventurePhaseRunner.tsx`.
- Web target updated: `web/src/screens/AdventureMapScreen/AdventureMapScreen.tsx`, `web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx`, and `web/src/components/modals/AdventurePhaseModal.tsx`.
- Mobile target updated: `mobile/src/screens/AdventureMapScreen/AdventureMapScreen.tsx`, `mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx`, and `mobile/src/components/modals/AdventurePhaseModal.tsx`.
- Shared owner: `packages/shared-core/src/hooks/adventure/useAdventurePhaseRunner.ts` and `packages/shared-core/src/constants/strings/**`.
- Web/mobile now pass the next playable section index from the map/modal into the chapter runner, matching the legacy `startSectionIdx` behavior derived from `completed_sections`.
- The shared phase runner can now return to the map after each non-final section, matching the legacy section-by-section loop instead of forcing all sections through a single uninterrupted runner session.
- Mobile adventure map now derives the target/source language from the active goal instead of hardcoding Spanish, matching the web active-goal behavior.
- Item moments now check `adventureService.listInventoryByTag` before showing the use-item option, then call backend `useByTag` before rendering the used-item reward; if no matching item exists, web/mobile only show the skip/no-item path.
- Shared section runner now loads `adventureService.listSkillMastery` for `skill_check` steps, so success/fallback narrative follows the hero's real skill level instead of always rendering fallback.
- Mobile adventure hub, collection data loads, collection character modal and runner avatars now use the active goal language/chapter instead of hardcoded Spanish references.
- Web/mobile runner NPC avatars and recap character chips now open the shared character modal, while web keeps NPC speech replay as a separate audio control.
- Web/mobile phase completion now surfaces chest tier/score and multi-item reward progress during trophy, chest and item stages; mobile reward badges now include the concrete earned item title like web.
- Change: the phase completion runner bypasses the "words" (practiced words) screen, transitioning directly from trophy to chest/item reveals.
- Change: hero max HP is capped at 100 on the Django backend (HeroProfile.save) and add_xp methods.
- Change: web completion runner grade card is styled as a glowing glassmorphic emblem with pop and breathe animations, and the continue button is styled as a solid gold CTA pill.
- Change: backend chest tier reward algorithm is updated to be probabilistic (luck + score), keeping Legendary chest drops extremely rare (10% chance at perfect score) and giving no chest for scores below 60%.
- Chest detail actions in web/mobile now match backend state: stored chests can start opening, ready chests can be claimed, opening chests remain disabled until ready, and claimed chests remain disabled.
- Completion chest stage no longer labels the stored-chest transition as an immediate open action when no item is being revealed in that step.
- Validation: `packages/shared-core npm.cmd run typecheck` passed; `packages/shared-core npm.cmd run build` passed; `web npm.cmd run typecheck` passed; `web npm.cmd run build` passed with Turbopack; `mobile npm.cmd run typecheck` passed.
- Remaining gaps: runner visual richness is still partial; item moment availability UI, voice dev lab and collection polish still need dedicated slices before marking adventure `[x]`.

Adventure desktop runner shell checkpoint: 2026-05-21

- Legacy references inspected: `frontend-web/src/features/adventure/screens/adventure/AdventureModule.tsx` and `frontend-web/src/features/adventure/screens/adventure/abas/mapa/components/AdventurePhaseRunner/AdventurePhaseRunner.tsx`.
- Web target updated: `web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx` and `web/src/components/features/adventure/AdventureModuleShell/AdventureModuleShell.tsx`.
- Shared owner: `packages/shared-core/src/hooks/adventure/useAdventurePhaseRunner.ts`, `packages/shared-core/src/hooks/adventure/useAdventureSectionRunner.ts`, `packages/shared-core/src/hooks/adventure/useAdventureChapters.ts`, and shared adventure strings/theme tokens.
- Superseded by the fullscreen runner checkpoint below: the adventure module shell remains available to map/collection screens, but the active section runner is again detached from the adventure rail to keep the task focused.
- Text contract: no new visible labels were added; the shell continues to use existing `STRINGS.adventure.*` labels.
- Remaining gaps: the runner's inner task cards/chat remain less rich than the legacy `AdventureChapterSections` renderer, and mobile runner shell behavior still needs manual QA.

Adventure task renderer visual checkpoint: 2026-05-21

- Legacy reference inspected: `frontend-web/src/features/adventure/screens/adventure/abas/mapa/components/AdventurePhaseRunner/components/AdventureChapterSections.tsx`.
- Web target updated: `web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx` and `web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.module.css`.
- Mobile target updated: `mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.styles.ts`.
- Shared owner: unchanged, still `packages/shared-core/src/hooks/adventure/useAdventureSectionRunner.ts` and `packages/shared-core/src/hooks/adventure/useAdventurePhaseRunner.ts`.
- Web/mobile task renderer now moves away from a plain chat look toward the legacy runner hierarchy: compact bordered header, separated NPC/player/narrative cards, stronger situation cards, larger choice buttons, elevated footer, and more distinct correct/wrong answer states.
- Text contract: no new visible labels were added.
- Remaining gaps: legacy-only details such as full floating combo badges, richer time-of-day header icon logic, item moment flyout and the complete section summary reward grid still need deeper parity work.

Adventure runner legacy shell parity checkpoint: 2026-05-22

- Legacy reference inspected again: `frontend-web/src/features/adventure/screens/adventure/abas/mapa/components/AdventurePhaseRunner/components/AdventureChapterSections.tsx`.
- Web target updated: `web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx` and `web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.module.css`.
- Mobile target updated: `mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx` and `mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.styles.ts`.
- Shared owner: unchanged, still `packages/shared-core/src/hooks/adventure/useAdventureSectionRunner.ts` and `packages/shared-core/src/hooks/adventure/useAdventurePhaseRunner.ts`; no runner domain logic was moved into web or mobile.
- Web runner now detaches from the adventure module rail and renders as an immersive fullscreen phase surface, matching the legacy runner direction more closely.
- Web/mobile headers now follow the legacy hierarchy more closely: circular back affordance, centered section pill, and recap action in the top bar instead of a separate block above the chat.
- Web/mobile footer CTA copy and placement now use the existing shared strings for `Continuar` / `Concluir`, keeping the legacy fixed-bottom continue/conclude behavior.
- Web/mobile chat styling moved closer to legacy: narrative text is no longer boxed like a generic card, NPC dialogue has avatar plus speech bubble, and the bottom CTA/summary overlays are stronger and lower on the screen.
- Section completion parity update: `packages/shared-core/src/hooks/adventure/useAdventureSectionRunner.ts` now carries section reward data for new characters, word tier progress/promotions and earned items; `web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx` and `mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx` render the legacy-style completion reward groups instead of a plain word chip list.
- Story item reward correction: backend word-recording now supports validated `reward_item_slug` rewards for story beats, and ES F1 now awards `pan_fresco`, `manzana_del_campo` and `agua_del_pozo` at the exact story answers that give those items so they appear in the answer reward, section summary and mochila.
- Text contract: new completion reward labels were added to `pt-BR`, `en` and `de-DE`.
- Validation: `web npm.cmd run typecheck` passed; `web npm.cmd run build` passed with Turbopack; `mobile npm.cmd run typecheck` passed.
- Remaining gaps: item moment flyout, floating combo badges, animated XP count and time-of-day header icon logic still need a deeper parity slice before marking adventure runner `[x]`.

Active language theme checkpoint: 2026-05-22

- Shared owner updated: `packages/shared-core/src/hooks/useActiveGoal.ts`.
- Web targets updated: `web/src/screens/AdventureScreen/AdventureScreen.tsx`, `web/src/screens/AdventureMapScreen/AdventureMapScreen.tsx`, `web/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.tsx`, and `web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx`.
- Profile targets updated: `web/src/screens/ProfileScreen/ProfileScreen.tsx` and `mobile/src/screens/ProfileScreen/ProfileScreen.tsx`.
- Mobile targets updated: `mobile/src/screens/AdventureScreen/AdventureScreen.tsx`, `mobile/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.tsx`, `mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx`, and `mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.styles.ts`.
- `useActiveGoal` now keeps the current goal in a shared in-memory cache, deduplicates concurrent `/goals/current/` requests, and updates every mounted listener when the active area changes.
- Profile add/switch/delete area flows now update that shared active-goal cache immediately when the active area changes.
- Adventure web screens now wait for the active goal before rendering a language-derived adventure surface when no explicit `lang` query param is present, preventing the first render from locking to the Spanish fallback until refresh.
- Mobile adventure runner styles are now generated from the current `langCode` instead of being frozen at `ES`; adventure hub and collection root backgrounds also derive from the current language.
- Text contract: no new visible labels were added.
- Validation: `packages/shared-core npm.cmd run typecheck` passed; `packages/shared-core npm.cmd run build` passed; `web npm.cmd run typecheck` passed; `web npm.cmd run build` passed with Turbopack; `mobile npm.cmd run typecheck` passed.
- Remaining gaps: broader mobile adventure subcomponents still have some static ES-toned inner controls and should be converted to dynamic style factories in a follow-up polish slice.

Onboarding checkpoint: 2026-05-18

- Legacy reference inspected: `frontend-web/src/features/auth/screens/OnboardingScreen.tsx` and `frontend-web/src/styles/globals.css` `onb-*` / `auth-*` rules.
- Web target inspected/updated: `web/src/screens/OnboardingScreen/OnboardingScreen.tsx` and `web/src/screens/OnboardingScreen/OnboardingScreen.module.css`.
- Mobile target updated: `mobile/src/screens/OnboardingScreen/OnboardingScreen.tsx` and `mobile/src/screens/OnboardingScreen/OnboardingScreen.styles.ts`.
- Shared owner: `packages/shared-core/src/constants/strings/**`, `packages/shared-core/src/theme/languageAssets.ts`, `adventureService.listAvailableLanguages`, and `contentService.createGoal`.
- `lang-plus.svg` is present with the same hash in `frontend-web/public/`, `web/public/`, and `mobile/assets/`; onboarding web/mobile now render that asset.
- Mobile onboarding now mirrors the legacy/web structure: centered shell, logo plus step counter, 4px progress bar, card panel, language flag cards with check state, A1 level pill, weekday pills, session duration pills, estimate card, back button and primary CTA.
- Web onboarding visual tokens were realigned with the legacy reference: teal glow, 4px progress bar, 2px select-card/pill borders, rounded day pills and shared-string logo alt.
- Text contract: visible labels and alt text come from `STRINGS.*` or backend language metadata; removed mobile hardcoded `Portugues`, `Voltar`, and `Carregando...`.
- Validation: `mobile npm.cmd run typecheck` passed; `web npm.cmd run typecheck` passed.
- Remaining gaps: manual browser/device QA with seeded backend data is still required before marking onboarding `[x]`; auth/login visual parity is a separate slice.

Profile/account checkpoint: 2026-05-18

- Legacy reference inspected: `frontend-web/src/features/account/screens/AccountScreen.tsx`, `frontend-web/src/features/account/screens/EditProfileScreen.tsx`, and legacy profile/add-area/routine styles.
- Web target updated: `web/src/screens/ProfileScreen/ProfileScreen.tsx` and `web/src/screens/ProfileScreen/ProfileScreen.module.css`.
- Mobile target updated: `mobile/src/screens/ProfileScreen/ProfileScreen.tsx` and `mobile/src/screens/ProfileScreen/ProfileScreen.styles.ts`.
- Shared owner: `packages/shared-core/src/constants/strings/**`, `contentService.listGoals`, `contentService.activateGoal`, `contentService.updateGoal`, `contentService.deleteGoal`, `contentService.getHistory`, `authService.me`, and `authService.logout`.
- Shared strings added for `STRINGS.profile.*` and `STRINGS.actions.delete` in `pt-BR`, `en`, and `de-DE`; Profile renderers no longer hardcode the main labels, modal labels, loading state, delete copy or routine actions.
- Web/mobile Profile now follow the legacy account hierarchy: user card, active course card with flag and routine, week activity preview, other areas list with use/delete actions, add-area card, plan card and sign-out action.
- Add-area and edit-routine modals now use shared copy, shared language metadata, weekday/session controls and backend services on both web and mobile.
- Mobile profile add/edit/delete modals now live in `mobile/src/components/modals/ProfileModals.tsx`; `ProfileScreen` keeps only modal state and goal callbacks.
- Validation: `packages/shared-core npm.cmd run typecheck` passed; `packages/shared-core npm.cmd run build` passed; `web npm.cmd run typecheck` passed; `web npm.cmd run build` passed; `mobile npm.cmd run typecheck` passed.
- Remaining gaps: the separate legacy `EditProfileScreen` account settings/locale switch surface is not fully recreated yet; manual browser/device QA with seeded backend data is still required before marking Profile `[x]`.

Profile/account parity checkpoint: 2026-05-19

- Legacy reference inspected again: `frontend-web/src/features/account/screens/AccountScreen.tsx` and `frontend-web/src/features/account/screens/EditProfileScreen.tsx`.
- Web target updated: `web/src/screens/ProfileScreen/ProfileScreen.tsx` and `web/src/screens/ProfileScreen/ProfileScreen.module.css`.
- Mobile target updated: `mobile/src/screens/ProfileScreen/ProfileScreen.tsx` and `mobile/src/screens/ProfileScreen/ProfileScreen.styles.ts`.
- Shared owner: `packages/shared-core/src/constants/strings/**`, `authService.me`, `authService.logout`, `contentService.listGoals`, `contentService.activateGoal`, `contentService.deleteGoal`, `contentService.updateGoal`, and `contentService.getHistory`.
- Web/mobile profile user card now opens the legacy-style account settings surface with back topbar, user card, interface language segmented control, account rows and sign-out action.
- Profile visual tokens were realigned toward the legacy `area-*` palette for avatar, active course badge, completed week days, add-area icon, plan upgrade and modal selections.
- Shared strings added in `pt-BR`, `en`, and `de-DE` for interface language labels and the generic use action.
- Validation: `packages/shared-core npm run typecheck` passed; `packages/shared-core npm run build` passed; `web npm run typecheck` passed; `web npm run build` passed with Turbopack; `mobile npm run typecheck` passed.
- Remaining gaps: the interface-language segmented control is visually present but full runtime app-locale switching still needs the global locale provider parity slice.

Vocabulary checkpoint: 2026-05-18

- Legacy reference inspected: `frontend-web/src/features/study/screens/VocabularyScreen.tsx`.
- Web target updated: `web/src/screens/VocabularyScreen/VocabularyScreen.tsx` and `web/src/screens/VocabularyScreen/VocabularyScreen.module.css`.
- Mobile target updated: `mobile/src/screens/VocabularyScreen/VocabularyScreen.tsx` and `mobile/src/screens/VocabularyScreen/VocabularyScreen.styles.ts`.
- Shared owner: `packages/shared-core/src/constants/strings/**`, `contentService.listFavorites`, and `contentService.removeFavorite`.
- Shared strings added for `STRINGS.vocabulary.*` in `pt-BR`, `en`, and `de-DE`; loading, error, header, filters, empty states, remove label and metadata fallback copy now come from shared-core.
- Web/mobile now render the same vocabulary hierarchy: header, saved/scenario/category counters, horizontal scenario filters, empty/filter-empty states, phrase cards, source/target text, scenario/category/difficulty metadata and remove action.
- Validation: `packages/shared-core npm.cmd run typecheck` passed; `packages/shared-core npm.cmd run build` passed; `web npm.cmd run typecheck` passed; `web npm.cmd run build` passed; `mobile npm.cmd run typecheck` passed.
- Remaining gaps: manual browser/device QA with seeded favorites is still required before marking Vocabulary `[x]`; any future richer search/sort mastery controls should remain shared-string driven.

Vocabulary legacy correction checkpoint: 2026-05-19

- Legacy reference inspected again: `frontend-web/src/features/study/screens/VocabularyScreen.tsx`.
- Web target updated: `web/src/screens/VocabularyScreen/VocabularyScreen.tsx` and `web/src/screens/VocabularyScreen/VocabularyScreen.module.css`.
- Mobile target updated: `mobile/src/screens/VocabularyScreen/VocabularyScreen.tsx` and `mobile/src/screens/VocabularyScreen/VocabularyScreen.styles.ts`.
- Shared owner: `packages/shared-core/src/constants/strings/**`, `contentService.listFavorites`, and `contentService.removeFavorite`.
- Web/mobile vocabulary now matches the legacy simpler layout: header, scenario chips only when scenarios exist, dashed empty state, compact saved phrase cards, scenario pill and icon-only remove action.
- Removed the non-legacy dashboard counters, category/difficulty metadata badges, large per-card bookmark icon and text-heavy remove button.
- Loading now uses legacy-style header/card skeletons on web and matching native skeleton blocks on mobile.
- Shared strings were realigned in `pt-BR`, `en`, and `de-DE` for the legacy title, eyebrow, subtitle and empty/filter copy.
- Validation: `packages/shared-core npm run typecheck` passed; `packages/shared-core npm run build` passed; `web npm run typecheck` passed; `web npm run build` passed with Turbopack; `mobile npm run typecheck` passed.
- Remaining gaps: manual browser/device QA with seeded favorites is still required before marking Vocabulary `[x]`.

History checkpoint: 2026-05-18

- Legacy reference inspected: `frontend-web/src/features/history/screens/HistoryScreen.tsx`.
- Web target updated: `web/src/screens/HistoryScreen/HistoryScreen.tsx` and `web/src/screens/HistoryScreen/HistoryScreen.module.css`.
- Mobile target updated: `mobile/src/screens/HistoryScreen/HistoryScreen.tsx` and `mobile/src/screens/HistoryScreen/HistoryScreen.styles.ts`.
- Shared owner: `packages/shared-core/src/constants/strings/**`, `contentService.getHistory`, `HistoryMonth`, `GoalHistory`, `HistoryDay`, and `getStudyAreaTheme`.
- Shared strings added for `STRINGS.history.*` in `pt-BR`, `en`, and `de-DE`; loading, error, month nav, stats, segmented view, legends, active badge and empty states now come from shared-core.
- Web/mobile now render the same legacy-aligned structure: month navigation, best streak/completed days/session stats, all/by-area toggle, merged monthly calendar, per-area calendars, completed/planned/open legend, active-area badge and empty/error states.
- Validation: `packages/shared-core npm.cmd run typecheck` passed; `packages/shared-core npm.cmd run build` passed; `web npm.cmd run typecheck` passed; `web npm.cmd run build` passed; `mobile npm.cmd run typecheck` passed.
- Remaining gaps: manual browser/device QA with seeded history data is still required before marking History `[x]`; if lesson-level drilldown returns, it should be added as a dedicated parity slice.

Adventure entry checkpoint: 2026-05-18

- User decision: Aventura must have its own entry screen first; navigation must not jump directly to the map.
- Web updated: `web/src/components/layout/AppShell/AppShell.tsx`, `web/src/screens/HomeScreen/HomeScreen.tsx`, `web/src/screens/StudyScreen/StudyScreen.tsx`, and `web/src/screens/AdventureScreen/**`.
- Mobile updated: `mobile/app/(tabs)/adventure.tsx`, `mobile/app/adventure/map.tsx`, `mobile/src/screens/AdventureScreen/**`, `mobile/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.tsx`, and `mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx`.
- Shared strings added for the adventure hub and collection shortcut labels in `pt-BR`, `en`, and `de-DE`.
- Web now routes shell/Home/Study adventure entry actions to `ROUTES.adventure`; `/aventura` renders the hub and only then links to `ROUTES.adventureMap`.
- Web `/aventura` now uses the same product shape as the legacy adventure entry inside the normal app shell: sidebar/bottom-nav remain visible, while the adventure panel itself is full-width within the shell and only the primary CTA transitions into the adventure module.
- 2026-05-19 correction: `/aventura` is not an immersive route; only `/aventura/*` routes bypass the normal app shell. The entry screen also dropped the non-legacy shortcut grid so it stays focused on the hero/progress panel and season list.
- Mobile tab `/(tabs)/adventure` now renders the hub; the map moved to `/adventure/map`, and collection/runner return links target that map route.
- Validation: `packages/shared-core npm.cmd run typecheck` passed; `packages/shared-core npm.cmd run build` passed; `web npm.cmd run typecheck` passed; `web npm.cmd run build` passed; `mobile npm.cmd run typecheck` passed.
- Remaining gaps: this only fixes the entry point. Map parity, collection tabs and runner richness still need separate Aventura slices.

Adventure transition checkpoint: 2026-05-18

- Legacy reference inspected: `frontend-web/src/components/navigation/ImmersiveTransitionOverlay.tsx` and `frontend-web/src/hooks/useImmersiveNav.tsx`.
- Web added `web/src/components/features/adventure/AdventureTransitionLink/**`; Home, Study and the Adventure hub primary CTA now show an immersive overlay before navigating to `ROUTES.adventureMap`.
- Mobile added `mobile/src/components/features/adventure/AdventureTransitionButton.tsx`; Home, Study and the Adventure hub primary CTA now show the native transition modal before navigating to `/adventure/map`.
- 2026-05-19 correction: Web transition now mirrors the legacy full-screen circular wipe timing, amber/brown gradient, flag image, title and subtitle when opening the adventure map from `/aventura`.
- 2026-05-19 correction: Web transition now mounts directly on `document.body`, matching the legacy `useImmersiveNav` behavior so the wipe covers the sidebar/bottom-nav and survives the route change until its fade-out completes.
- 2026-05-19 correction: Mobile transition now mirrors the same content hierarchy in its native full-screen modal when opening the adventure map from the adventure tab.
- Product rule clarified: navigation/tab entry can land on the `/aventura` hub, but explicit “continue/open adventure” CTAs transition directly into the map.
- Validation: `web npm.cmd run typecheck` passed; `web npm.cmd run build` passed; `mobile npm.cmd run typecheck` passed.
- Latest validation: `web npm run typecheck` passed; `web npm run build` passed with Turbopack; `mobile npm run typecheck` passed.

Adventure map checkpoint: 2026-05-18

- Legacy reference inspected: `frontend-web/src/features/adventure/screens/adventure/abas/mapa/AdventureMapScreen.tsx`.
- Follow-up reference inspected: `frontend-web/src/components/layout/AppLayout.tsx`, `frontend-web/src/features/adventure/screens/AdventureScreen.tsx`, and `frontend-web/src/features/adventure/screens/adventure/AdventureModule.tsx`.
- Web target updated: `web/src/screens/AdventureMapScreen/AdventureMapScreen.tsx` and `web/src/screens/AdventureMapScreen/AdventureMapScreen.module.css`.
- Mobile target updated: `mobile/src/screens/AdventureMapScreen/AdventureMapScreen.tsx` and `mobile/src/screens/AdventureMapScreen/AdventureMapScreen.styles.ts`.
- Shared strings expanded for map labels, phase states, section labels, phase detail labels and season progress in `pt-BR`, `en`, and `de-DE`.
- Web map now renders the legacy-style adventure shell: adventure menu, season header, winding SVG path, phase nodes, completed/current/locked states, boss/review styling, section progress ring and embedded phase detail before entering the runner.
- Web app shell treats `/aventura/*` as immersive content, and `/aventura/mapa` has an internal adventure rail/menu with story progress and vertical adventure navigation instead of inheriting the normal constrained page container.
- 2026-05-19 correction: Web adventure module routes now share `web/src/components/features/adventure/AdventureModuleShell/**`; map, inventory, chests, words, characters and hero keep the same always-visible legacy rail with exit, story header, progress, active tab, seasons and day/night toggle.
- 2026-05-19 correction: Web adventure rail is menu-only and has no visible sidebar scrollbar; the phase detail/start panel was removed from the rail because phase details belong outside the side menu.
- 2026-05-19 correction: Web mobile adventure module now mirrors the legacy mobile shell with a compact top header and bottom tab bar for map, inventory, chests, words, characters and hero.
- 2026-05-19 correction: Web map content no longer uses the narrow migrated `680px` cap; the winding path, season header and phase labels now use the full adventure content column like the legacy map.
- 2026-05-19 correction: Web map nodes now keep only the day marker inline; clicking the current node opens a legacy-style floating phase entry card below the node instead of showing title/section text permanently on the map.
- 2026-05-19 correction: Mobile map now follows the same node behavior: no permanent phase title/status labels, and tapping the current node opens a native floating entry card below the marker.
- Mobile map now mirrors the same product structure with a native horizontal menu, season cards, absolute winding path segments, positioned phase nodes and embedded phase detail before entering the runner.
- Web/mobile maps now auto-open the current phase detail on entry, matching the legacy map behavior, and section labels use each phase's `section_count` instead of a fixed fallback when backend data is present.
- Web/mobile maps now include decorative season dividers inspired by the legacy Roman/cypress/amphora/column separators; phase modals also use the backend `section_count` in their section labels.
- 2026-05-19 correction: only `/aventura/*` bypasses the normal Home/Aventura/Study app shell. The exact `/aventura` entry remains inside the learner sidebar/bottom-nav frame like the legacy app.
- 2026-05-19 correction: the map phase detail is no longer a modal/sheet on web or mobile. Selecting a phase updates an embedded adventure panel, and entering the runner happens from that panel.
- Validation: `packages/shared-core npm.cmd run typecheck` passed; `packages/shared-core npm.cmd run build` passed; `web npm.cmd run typecheck` passed; `web npm.cmd run build` passed; `mobile npm.cmd run typecheck` passed.
- Latest validation: `web npm run typecheck` passed; `web npm run build` passed with Turbopack; `mobile npm run typecheck` passed.
- Latest validation: `packages/shared-core npm run typecheck` passed; `packages/shared-core npm run build` passed; `web npm run typecheck` passed; `web npm run build` passed with Turbopack; `mobile npm run typecheck` passed.
- Remaining gaps: manual browser/device QA is needed for exact path spacing and touch behavior; finer non-modal panel/transition polish can be a follow-up map polish slice.

Adventure collection checkpoint: 2026-05-18

- Web target updated: `web/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.tsx`.
- Mobile target updated: `mobile/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.tsx`.
- Web modal structure updated: Aventura detail/character modals now live in `web/src/components/modals/**` and use the shared `BaseModal` wrapper instead of being embedded in the screen file.
- Mobile modal structure updated: Aventura detail/character sheets now live in `mobile/src/components/modals/**`, with `AdventureCollectionScreen` keeping only selected state and refresh callbacks.
- Shared strings expanded for collection tab titles, subtitles, empty states, load error, item status, chest labels and hero metrics in `pt-BR`, `en`, and `de-DE`.
- Collection tabs now include the same top-level adventure menu structure as the map: hub, map, mochila, baus, palavras, heroi and personagens.
- Web/mobile collection renderers now use `STRINGS.adventure.*` for visible UI copy while keeping backend-owned content such as item names, lore, character descriptions and word data unchanged.
- Validation: `packages/shared-core npm.cmd run typecheck` passed; `packages/shared-core npm.cmd run build` passed; `web npm.cmd run typecheck` passed; `web npm.cmd run build` passed; `mobile npm.cmd run typecheck` passed.
- Web/mobile collection renderers now open detail modals/sheets for inventory items, chests, learned words and characters. Inventory uses `adventureService.useInventoryItem`, while chests use `startChest`/`claimChest` and refresh the tab after the action.
- Remaining gaps: hero progression remains metric-first and still needs legacy animation/achievement polish; character art/details are functional but can be enriched with the full legacy presentation.

Adventure runner checkpoint: 2026-05-18

- Web target updated: `web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx`.
- Mobile target updated: `mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx`.
- Web phase modal structure updated: the map phase modal now lives in `web/src/components/modals/AdventurePhaseModal.tsx` and uses the same `BaseModal` wrapper as collection modals.
- Mobile phase modal structure updated: the native map phase sheet now lives in `mobile/src/components/modals/AdventurePhaseModal.tsx`, and `AdventureMapScreen` keeps only the selected phase state.
- Web audio adapter added: `web/src/lib/audioService.ts`, porting the legacy browser TTS/audio-url fallback, NPC voice profile matching, muted state, speed storage and correct/wrong/complete tones.
- Shared hook updated: `packages/shared-core/src/hooks/adventure/useAdventureSectionRunner.ts` now preserves NPC `pace`, `speech_rate`, `voice`, `audio_url` and NPC reactions so clients can render/play richer section beats.
- Shared phase completion flow now preserves the legacy reward order: trophy, practiced words, chest opening prompt, item reveal, then return to map. The chest stage is render-only and does not move reward/claim truth out of Django.
- Shared strings expanded for runner loading, empty section, recap, answer feedback, section completion, counters and completion stages in `pt-BR`, `en`, and `de-DE`.
- Runner visible copy now uses `STRINGS.adventure.*` / `STRINGS.actions.*` on both web and mobile instead of hardcoded Portuguese labels.
- Web/mobile runner screens now render a dedicated chest-found/open-chest step before the final earned-item reveal, restoring the important legacy "open the chest" moment.
- Web/mobile section renderers now move closer to legacy phase presentation: scene beats render as full-screen tap-to-continue overlays, recap opens from a compact reminder button into an overlay, and section completion uses a dedicated success overlay instead of only an inline chat card.
- Shared section runner now emits legacy-style wrong-hint and reward badge entries. Web/mobile render correct-form hints after wrong answers, word/item reward chips on answers, and item-moment use/skip copy from shared strings instead of hardcoded renderer text.
- Web runner now auto-plays/replays NPC lines with audio-url fallback/TTS, plays answer/complete cues, and has animated answer cards, section summary, trophy stars and chest/item reveal.
- Mobile runner now has richer trophy/reward completion presentation matching the same product moments without adding native audio dependencies.
- Mobile runner NPC dialogue now renders copied legacy character avatars through `mobile/src/components/shared/CharacterAvatar/**`, bringing it closer to the web/legacy character presentation during phases.
- Mobile practiced-word completion now uses a wrapped chip group instead of a plain vertical list.
- Validation after this slice: `packages/shared-core npm.cmd run typecheck`, `packages/shared-core npm.cmd run build`, `web npm.cmd run typecheck`, `web npm.cmd run build`, and `mobile npm.cmd run typecheck` passed.
- 2026-05-19 runner correction: Web audio playback was moved out of chat-entry render effects and guarded against duplicate browser/StrictMode calls; `web/src/lib/audioService.ts` was realigned with the legacy voice profile scoring, NPC volume, audio-url fallback and stale playback cancellation.
- 2026-05-19 runner correction: Shared section flow now emits legacy-style NPC situation prompt cards for NPC multiple-choice questions, keeps obstacle/gated wrong answers on the same choice instead of advancing, and preserves optional skip reaction audio on item moments. Web/mobile render the new situation card and gated shake state.
- Validation after runner correction: `packages/shared-core npm.cmd run typecheck` passed; `packages/shared-core npm.cmd run build` passed; `web npm.cmd run typecheck` passed; `web npm.cmd run build` passed with Turbopack; `mobile npm.cmd run typecheck` passed.
- 2026-05-19 reward correction: Phase completion now treats backend `earned_items[]` as the source of truth for concrete story gifts, not only the legacy-compatible singular `earned_item`. Web/mobile runner completion now steps through every earned item so phase 1 can visibly award items like `Pan Fresco`, `Manzana del Campo`, `Agua del Pozo` and `Moneda de Cobre`, all already persisted to the mochila by Django.
- 2026-05-19 reward correction: Backend phase completion now serializes earned source-phase items through `AdventureItemSerializer`, preserving source character metadata for reveal copy. The ES seed maps `pan_fresco` to `Rosa la Panadera` instead of leaving it anonymous.
- Validation after reward correction: `packages/shared-core npm.cmd run typecheck` passed; `packages/shared-core npm.cmd run build` passed; `web npm.cmd run typecheck` passed; `web npm.cmd run build` passed with Turbopack; `mobile npm.cmd run typecheck` passed; `backend .venv\\Scripts\\python.exe manage.py check` passed.

- Remaining gaps: the standalone legacy `AdventureVoiceDevScreen` voice lab is not yet routed in the new apps; full parity still needs that dev surface, richer recap/character profile overlays and native mobile voice playback if we choose to add an Expo audio/speech dependency.

Adventure chests rich checkpoint: 2026-05-18

- Web/mobile collection chests now render opening slots, stored chests, claimed history, ready/opening/stored labels, countdown text and progress bars instead of one flat list.
- Shared strings expanded for chest slot labels, summary metrics, ready-to-claim and stored-for-later states in `pt-BR`, `en`, and `de-DE`.
- Chest cards now keep the detail modal/action path from the previous slice, so clicking a slot or stored chest still opens the same start/claim flow.
- Web/mobile chest timers now refresh every second while the chests tab is mounted, and opening chests become visually ready when `unlock_at` passes, matching the legacy countdown behavior without moving claim rules into the client.
- 2026-05-19 correction: Web/mobile chest surfaces were realigned toward the legacy screen: aligned header inherited from the collection shell, compact summary, emphasized opening slots, empty-slot icon treatment, richer chest status/timer blocks and stronger arrival/hover/elevation polish.
- 2026-05-27 correction: Web/mobile real chest cards now use tier-colored chest visuals instead of generic icons, with ready/opening animations driven by existing backend state (`status`, `is_ready`, `started_at`, `unlock_at`) and the current two-slot opening layout. Stored, opening and ready chests still use the shared collection action path for `startChest`/`claimChest`; after `claimChest`, the modal briefly shows the returned backend `earned_item` before closing.

- Remaining gaps: claimed reward confetti can be a focused follow-up if we want complete chest parity.

Adventure hero rich checkpoint: 2026-05-18

- Legacy reference inspected: `frontend-web/src/features/adventure/screens/adventure/abas/AdventureHeroScreen.tsx`.
- Web target updated: `web/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.tsx` and `web/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.module.css`.
- Mobile target updated: `mobile/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.tsx` and `mobile/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.styles.ts`.
- Shared owner: `packages/shared-core/src/types/adventure/index.ts` for `HeroStats` and `packages/shared-core/src/constants/strings/**` for hero section labels.
- Web/mobile hero collection now moves beyond metric cards: identity avatar with level, XP progress, stat row, attribute bars, skill/power cards, journey item unlock marks and achievement cards.
- 2026-05-19 hero alignment correction: Web hero panel now uses the same `1180px` content width as the collection header and richer adventure tabs, with attributes/skills/achievements distributing across the wider desktop column; mobile hero section padding was tightened to keep the same visual weight.
- Mobile shared components now include `mobile/src/components/shared/CharacterAvatar/**`; the characters collection, character modal and runner dialogue use copied legacy character images instead of emoji-only presentation when an ES/DE/IT asset exists.
- Web/mobile words collection now follows the richer legacy card treatment with search, highlighted target word, translation, optional hint and tier badge instead of a flat row list.
- Web collection cards now have legacy-style entrance/pop/glow motion for hero, words, metrics and chest slots; mobile collection cards now use stronger shadow/elevation and reward glow treatment within native StyleSheet constraints.
- New visible labels were added to `pt-BR`, `en`, and `de-DE`; backend-owned skill names, categories and achievement labels remain data-driven.
- Validation: `packages/shared-core npm.cmd run typecheck`, `packages/shared-core npm.cmd run build`, `web npm.cmd run typecheck`, `web npm.cmd run build`, and `mobile npm.cmd run typecheck` passed.
- Validation after hero alignment correction: `web npm run typecheck` passed; `web npm run build` passed with Turbopack; `mobile npm run typecheck` passed.

- Remaining gaps: hero avatar is still a styled initial rather than a full legacy/profile illustration, and hero/word unlock cards do not yet have the legacy pop/count-up animation polish.

Adventure mochila parity checkpoint: 2026-05-19

- Legacy reference inspected: `frontend-web/src/features/adventure/screens/adventure/abas/AdventureMochilaScreen.tsx`.
- Web target updated: `web/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.tsx` and `web/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.module.css`.
- Mobile target updated: `mobile/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.tsx` and `mobile/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.styles.ts`.
- Shared owner: `adventureService.listInventory`, `adventureService.listLockedItems`, `ApiAdventureItem`, `ApiUserInventoryItem`, `ItemRarity`, and `packages/shared-core/src/constants/strings/**`.
- Web/mobile mochila now render legacy-style rarity item cards with glow, compact grid, item skill chip, used/rarity state and a locked-items discovery section tied to the active chapter slug.
- Shared strings added in `pt-BR`, `en`, and `de-DE` for inventory loading, collected count, empty bag, locked hint, discover section, action labels and rarity labels.
- Validation: `packages/shared-core npm run typecheck` passed; `packages/shared-core npm run build` passed; `web npm run typecheck` passed; `web npm run build` passed with Turbopack; `mobile npm run typecheck` passed.
- Remaining gaps: the item detail overlay still uses the shared collection modal instead of the exact legacy full-screen narrative item overlay; that can be the next mochila polish slice.

Adventure palavras parity checkpoint: 2026-05-19

- Legacy reference inspected: `frontend-web/src/features/adventure/screens/adventure/abas/AdventureWordsScreen.tsx`.
- Legacy character reference inspected: `frontend-web/src/features/adventure/components/CharacterAvatar.tsx` and `frontend-web/src/features/adventure/components/CharacterProfileModal.tsx`.
- Web target updated: `web/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.tsx` and `web/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.module.css`.
- Mobile target updated: `mobile/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.tsx`, `mobile/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.styles.ts`, and `mobile/src/components/shared/CharacterAvatar/CharacterAvatar.tsx`.
- Shared owner: `adventureService.listLearnedWords`, `adventureService.listCharacters`, `WordMasterySerializer`, `AdventureCharacterSerializer.is_met`, `getCharacterImageCandidates`, `LearnedWord` modal detail type, and `packages/shared-core/src/constants/strings/**`.
- Web/mobile palavras now follow the legacy vocabulary collection hierarchy: learned-words title, search only when words exist, clear search control, empty/no-results cards, target/translation/hint card body and tier-colored badges for bronze, prata, ouro, diamante and esmeralda.
- Web/mobile palavras now additionally guard against incomplete records by rendering only learned word records with `word_id`, `target` and `native`, preserving `WordMastery` as the source of truth.
- Web/mobile personagens now render only characters with backend `is_met === true`; undiscovered characters no longer appear as collection cards. Character cards were upgraded with larger image portraits, role/type badges, description, quote and met status, and mobile now includes the `.jpg` ES character assets used by the legacy avatar fallback chain.
- Shared strings added in `pt-BR`, `en`, and `de-DE` for learned-words title, word count, no-words empty state, clear search and tier labels.
- Validation: `packages/shared-core npm run typecheck` passed; `packages/shared-core npm run build` passed; `web npm run typecheck` passed; `web npm run build` passed with Turbopack; `mobile npm run typecheck` passed.
- Additional validation after personagens correction: `web npm run typecheck` passed; `web npm run build` passed with Turbopack; `mobile npm run typecheck` passed.
- 2026-05-19 character design correction: Web/mobile personagens were realigned to the legacy visible hierarchy: `Elenco`, `Personagens`, `{n} encontrados`, compact found-character cards with portrait/name/role and `Fala sua lingua` only when `lang_bridge` is true, plus a simplified character modal with name, role, description and quote only.
- Validation after character design correction: `packages/shared-core npm run typecheck` passed; `packages/shared-core npm run build` passed; `web npm run typecheck` passed; `web npm run build` passed with Turbopack; `mobile npm run typecheck` passed.
- Remaining gaps: the shared word/character detail modals still show a simple facts panel; legacy-style mastery animation/count-up and a richer full-screen character profile overlay remain future polish.

## Current Decision

The active target is the local shared architecture:

- `backend/` is the source of truth.
- `packages/shared-core/` owns domain logic, types, services, strings, tokens and cross-platform hooks.
- `web/` and `mobile/` are render-only consumers.
- `frontend-web/` is now a frozen legacy reference. It must not receive new product work and must only be deleted after QA confirms parity.

## Primary Architecture Rules

The main contract is architectural. Strings are important, but they are only one part of the larger rule set.

```txt
backend     = SOURCE OF TRUTH
shared-core = BRAIN
web/mobile  = RENDER ONLY
admin       = CONFIG DRIVEN
```

Required ownership:

- `backend/` owns business rules, authorization, validation, persistence, seeds, content truth, rewards and progress integrity.
- `packages/shared-core/` owns hooks, services, domain types, strings, tokens, validation helpers, mappers and cross-platform state machines.
- `web/` owns Next.js routes, CSS Modules, browser UX, route guards and render-only screens/components.
- `mobile/` owns Expo routes, StyleSheet, native UX, mobile guards and render-only screens/components.
- `admin/` owns config-driven admin apps, operational views and business-plan dashboards.
- Web and mobile modal/sheet components must be centralized under `*/src/components/modals/**`. Screen files hold selection state and pass data/actions into modal components; shared modal shell behavior goes through the platform modal base such as `BaseModal`.

Folder structure rule:

- `web/src` and `mobile/src` must keep the same top-level folders listed below.
- `web/src/components` and `mobile/src/components` must keep the same component category folders listed below.
- New platform code should go into an existing category. If a new category is genuinely needed, update this audit first with the ownership rule and reason.
- Avoid recreating loose root component folders such as `web/src/components/AppShell` or `mobile/src/components/AdventureTransitionButton.tsx`; use `layout`, `features`, `shared`, `modals`, `cards`, or `ui`.
- Avoid adding platform-only services under `*/src/services`; platform adapters belong in `*/src/lib`, while HTTP/domain services belong in `packages/shared-core/src/services`.

Component organization target for both `web/src/components` and `mobile/src/components`:

- `cards/`: reusable card primitives and future card families.
- `features/`: domain-specific components, grouped by feature such as `features/adventure`.
- `layout/`: app shells, boot wrappers, navigation frames and layout-only components.
- `modals/`: modal/sheet components and shared modal wrappers.
- `shared/`: small cross-screen components such as flags and avatars.
- `ui/`: low-level UI primitives.

Top-level `src/` organization target for both `web` and `mobile`:

- `components/`: organized as above.
- `config/`: platform config values and constants.
- `contexts/`: React providers/contexts owned by the platform.
- `hooks/`: platform-only hooks.
- `lib/`: platform adapters and client-side utilities such as storage/audio adapters.
- `screens/`: render-only route screens for this app.
- `setup/`: platform bootstrap/setup helpers.
- `styles/`: global styles or style entry points.
- `utils/`: platform-only helpers.

Current structure examples:

- `web/src/components/layout/AppShell/**`
- `web/src/components/layout/AppBoot/**`
- `web/src/components/shared/CharacterAvatar/**`
- `web/src/components/shared/LangFlag/**`
- `web/src/components/features/adventure/AdventureTransitionLink/**`
- `web/src/components/modals/BaseModal.tsx`
- `web/src/components/modals/AdventurePhaseModal.tsx`
- `mobile/src/components/modals/BaseModal.tsx`
- `mobile/src/components/modals/AdventurePhaseModal.tsx`
- `mobile/src/components/modals/AdventureCollectionModals.tsx`
- `mobile/src/components/modals/ProfileModals.tsx`
- `web/src/lib/audioService.ts`
- `web/src/styles/globals.css`
- `mobile/src/components/features/adventure/AdventureTransitionButton.tsx`

BFF rule:

- Next.js server actions or API routes may exist only as a thin orchestration layer.
- BFF may compose Django calls, attach session/cookies, adapt response shape or cache server-side.
- BFF must not own rules for authorization, payment, progress, rewards, SRS, item use, phase completion, content integrity or admin permissions.
- If a rule appears in web/mobile/admin, Django must enforce it too.

Render-only rule:

- Platform components may render, style, animate, route, show toasts/alerts, and hold local UI-only state.
- Platform components must not decide progression, correctness, rewards, pricing, permissions, item behavior, SRS scheduling or content rules.
- Shared behavior goes to `packages/shared-core/src/hooks/**`.
- HTTP goes to `packages/shared-core/src/services/**`.
- Durable truth goes to Django.

## Non-Negotiable String Rule

All visible UI text must come from `packages/shared-core/src/constants/strings/{pt-BR,en,de-DE}.ts`.

This includes:

- button labels;
- page titles and subtitles;
- placeholders;
- aria labels;
- table columns;
- admin config labels;
- modal text;
- empty states;
- errors;
- badges/status labels;
- toast/alert text.

Required pattern:

- user app text uses `STRINGS.app`, `STRINGS.actions`, `STRINGS.nav`, `STRINGS.adventure`, or the matching feature namespace;
- admin text uses `STRINGS.admin.*`;
- every new key is added to `pt-BR`, `en`, and `de-DE`;
- after string changes, run `npm run typecheck` and `npm run build` in `packages/shared-core`.

Hardcoded visible strings are allowed only in seed/story/content data owned by backend or docs. Renderer UI must not hardcode copy.

## Current Platform Status

The new `web/` and `mobile/` apps now have the main functional coverage that existed as the central product surface in `frontend-web/`.

Covered in both new platforms:

- Login.
- Onboarding.
- App shell and navigation.
- Adventure map.
- Adventure chapter/phase runner.
- Adventure inventory.
- Adventure chests.
- Adventure learned words.
- Adventure hero.
- Adventure characters.
- Guided study / study session.
- Vocabulary.
- Profile.
- History.
- Session/route guards.
- Shared adventure and study hooks in `packages/shared-core`.

Not covered yet by the new shared architecture migration:

- Full admin CRUD/form builder per entity.
- Admin trash/history apps.
- Backend soft-delete/audit endpoints for universal admin apps.

Current interpretation:

- `frontend-web/` is legacy and should be treated as read-only reference.
- `web/` is the official new web frontend.
- `mobile/` is the official new mobile app.
- `packages/shared-core/` is the shared brain for types, services, strings, tokens and cross-platform hooks.
- `backend/` remains the source of truth for business rules and content.
- `admin/` exists as the dedicated admin app. It replaces the old `frontend-admin/` folder name and must follow the local config-driven admin architecture.

Deletion rule:

`frontend-web/` can be removed only after manual QA proves that `web/` and `mobile/` cover the required flows with real backend and seeded data. Until then, keep it for comparison against legacy behavior and visual parity.

## Admin And Business Model Status

The repository currently has two admin surfaces:

- Django Admin at `/admin/`.
- React admin in `admin/`.

Current React admin coverage:

- Dashboard.
- Users.
- Goals/areas.
- Content catalog.
- Study/learning overview.
- Adventure overview.
- Progress overview.
- System/Django app map.
- Business model / business-plan scenario table.
- Backend endpoints under `/api/admin-dashboard/*`.
- Config-driven app registry under `admin/src/admin/apps/*`.
- Admin copy under `STRINGS.admin.*`.
- Admin CSS variables under `--admin-*`.

Important gap:

`admin/` now follows the local folder/name direction and is separated from `web/`, but it is not a full CRUD admin yet.

Required target for admin parity:

- Keep admin separate from `web/`; do not put admin routes inside the learner-facing Next app.
- Keep upgrading `admin/` as a config-driven admin architecture.
- Maintain `admin/src/admin/apps/business-plan/`.
- Move all visible admin labels to `STRINGS.admin.*` in `packages/shared-core/src/constants/strings/{pt-BR,en,de-DE}.ts`.
- Use admin-specific CSS variables with `--admin-*`.
- Add shared admin primitives: layout, sidebar, topbar, list page, detail page, tabs, form builder, cards, badges, modal, toast.
- Add universal admin apps for trash and history if backend support exists.
- Keep backend admin endpoints protected by `IsAdminUser`.

Business model status:

- `docs/BUSINESS-MODEL.md` must exist before serious launch or heavy feature expansion.
- The admin should eventually expose the same model as a `business-plan` app with pessimistic, realistic and optimistic scenarios.
- The business model must separate registered users, active users and paying customers.
- The business model must separate revenue, infra cost, AI/API cost, storage, payment fees, taxes, marketing, support and runway.
- Every major financial assumption must map to a validation action.

## Folder Matrix

| Status | Area | Web | Mobile | Result |
|---|---|---|---|---|
| [~] | initial shell | `web/app`, `web/src/screens` | `mobile/app`, `mobile/src/screens` | Functional with limited scope; visual parity still pending |
| [~] | adventure entry/map | `web/app/aventura`, `web/src/screens/AdventureMapScreen` | `mobile/app/(tabs)/adventure`, `mobile/app/adventure/map` | Entry hub plus winding map visual pass; manual QA/popup polish pending |
| [~] | adventure phase runner | `web/app/aventura/capitulo/[phaseId]` | `mobile/app/adventure/chapter/[phaseId]` | Shared runner with shared strings, web TTS/audio cues and richer completion/reward animations; voice dev lab pending |
| [~] | adventure inventory | `web/app/aventura/mochila` | `mobile/app/adventure/inventory` | Shared adventure menu/strings, dark surface, detail modal and use-item action |
| [~] | adventure characters | `web/app/aventura/personagens` | `mobile/app/adventure/characters` | Shared adventure menu/strings and modal; richer art/details pending |
| [~] | adventure words | `web/app/aventura/palavras` | `mobile/app/adventure/words` | Shared adventure menu/strings, list surface and word detail modal; filters/mastery pending |
| [~] | adventure chests | `web/app/aventura/baus` | `mobile/app/adventure/chests` | Shared adventure menu/strings, slots/timers, detail modal and start/claim actions |
| [~] | adventure hero | `web/app/aventura/heroi` | `mobile/app/adventure/hero` | Shared adventure menu/strings and metric surface; progression polish pending |
| [~] | study home | `web/app/estudo-guiado` | `mobile/app/(tabs)/study` | Better visual pass with phrase runner; full legacy guided runner/scenarios pending |
| [~] | study session | `web/src/screens/StudyScreen` | `mobile/src/screens/StudyScreen` | Shared SRS runner plus phrase runner; rich feedback/audio pending |
| [~] | vocabulary | `web/app/vocabulario` | `mobile/app/(tabs)/vocabulary` | Legacy-aligned saved phrases surface; manual QA pending |
| [~] | auth | `web/app/login` | `mobile/app/login` | Basic functional parity; visual QA pending |
| [~] | onboarding | `web/app/onboarding` | `mobile/app/onboarding` | Legacy-aligned visual pass applied; manual browser/device QA pending |
| [~] | profile/account | `web/app/perfil` | `mobile/app/(tabs)/profile` | Legacy-aligned account surface with add-area/edit-routine; edit profile/locale QA pending |
| [~] | history | `web/app/historico` | `mobile/app/history` | Legacy-aligned monthly calendar and per-area views; manual QA pending |
| [x] | admin strings | `packages/shared-core/src/constants/strings/*` | not applicable | `STRINGS.admin.*` namespace exists; keep expanding as admin grows |

## Shared-Core Ownership

Already moved:

- `packages/shared-core/src/types/adventure`
- `packages/shared-core/src/types/content`
- `packages/shared-core/src/types/sections`
- `packages/shared-core/src/services/adventureService`
- `packages/shared-core/src/services/authService`
- `packages/shared-core/src/services/contentService`
- `packages/shared-core/src/hooks/adventure/useAdventureChapters`
- `packages/shared-core/src/constants/strings`
- `packages/shared-core/src/constants/routes`
- `packages/shared-core/src/theme`
- `packages/shared-core/src/theme/adventureTheme`
- `packages/shared-core/src/theme/studyAreaTheme`
- `packages/shared-core/src/theme/languageAssets`
- `packages/shared-core/src/theme/characterAssets`
- `packages/shared-core/src/lib/apiClient`
- `packages/shared-core/src/lib/storage`

Still outside shared-core:

- Auth/account screen hooks and renderers.
- Study screen hooks and renderers.
- Phase runner state machine.
- Section chat state machine.
- Audio/browser TTS behavior.
- Full app router/session boot logic.
- Full string tree from legacy `frontend-web/src/constants/strings.ts`.

## Pair Matrix

| Status | Pair | Web | Mobile | Shared Hook | Result | Issues |
|---|---|---|---|---|---|---|
| [~] | Adventure map loader | `web/src/screens/AdventureMapScreen` | `mobile/src/screens/AdventureMapScreen` | `useAdventureChapters`, shared strings/theme | Functional plus visual pass | Manual path/touch QA and non-modal panel/transition polish pending |
| [~] | Adventure inventory | `web/src/screens/AdventureCollectionScreen` | `mobile/src/screens/AdventureCollectionScreen` | shared services, shared strings/theme | Functional plus visual pass | Detail modal and use action wired; manual QA with real items pending |
| [~] | Adventure chests | `web/src/screens/AdventureCollectionScreen` | `mobile/src/screens/AdventureCollectionScreen` | shared services, shared strings/theme | Functional plus rich visual pass | Slots/timers and actions wired; 1-second live timer refresh/confetti pending |
| [~] | Adventure words | `web/src/screens/AdventureCollectionScreen` | `mobile/src/screens/AdventureCollectionScreen` | shared services, shared strings/theme | Functional plus visual pass | Word detail modal wired; search/filter/rich mastery visuals still need parity |
| [~] | Adventure hero | `web/src/screens/AdventureCollectionScreen` | `mobile/src/screens/AdventureCollectionScreen` | shared services, shared strings/theme | Functional plus visual pass | Achievements/powers rich layout still need parity |
| [~] | Adventure characters | `web/src/screens/AdventureCollectionScreen` | `mobile/src/screens/AdventureCollectionScreen` | shared services, shared strings/theme | Functional plus visual pass | Character images/richer details still need parity |
| [~] | Auth/login | `web/src/screens/AuthScreen` | `mobile/src/screens/AuthScreen` | shared services | Functional only | Global route guard and visual QA pending |
| [~] | Onboarding | `web/src/screens/OnboardingScreen` | `mobile/src/screens/OnboardingScreen` | shared services, shared strings/assets | Functional plus visual pass | Manual browser/device QA pending before `[x]`; full app boot flow still needs QA |
| [~] | Study home | `web/src/screens/StudyScreen` | `mobile/src/screens/StudyScreen` | shared services, shared strings | Functional plus visual pass | Full legacy scenario richness and TodayScreen flow pending |
| [~] | Vocabulary | `web/src/screens/VocabularyScreen` | `mobile/src/screens/VocabularyScreen` | shared services, shared strings | Functional plus visual pass | Manual browser/device QA with seeded favorites pending |
| [~] | Profile | `web/src/screens/ProfileScreen` | `mobile/src/screens/ProfileScreen` | shared services, shared strings/assets | Functional plus visual pass | Edit profile/locale switch surface and manual QA pending before `[x]` |
| [~] | History | `web/src/screens/HistoryScreen` | `mobile/src/screens/HistoryScreen` | shared services, shared strings/theme | Functional plus visual pass | Manual browser/device QA with seeded history pending |
| [~] | Adventure phase runner | `web/src/screens/AdventureChapterRunnerScreen` | `mobile/src/screens/AdventureChapterRunnerScreen` | `useAdventurePhaseRunner`, `useAdventureSectionRunner`, shared strings, web audio service | Functional shared runner plus rich completion/audio pass | Voice dev lab, richer recap and character modals pending |
| [~] | Study SRS/phrase runners | `web/src/screens/StudyScreen` | `mobile/src/screens/StudyScreen` | `useStudySessionRunner`, shared services | SRS runner plus phrase runner | Audio, rich feedback animations and full GuidedLessonRunner parity pending |

## Findings

| Severity | File | Problem | Recommendation |
|---|---|---|---|
| Major | `frontend-web/src/features/adventure/**` | Legacy web still owns full adventure UX and much local state | Migrate feature-by-feature into `web/` + `mobile/`, extracting hooks first |
| Major | `frontend-web/src/features/adventure/.../AdventureChapterSections.tsx` | Large section state machine still inside a render component | Extract section runner hook/model into shared-core |
| Major | `frontend-web/src/constants/strings.ts` | Full i18n still lives in legacy web | Move strings by namespace into shared-core |
| Medium | `web/` | New web is a scaffold, not full product parity | Continue migrating Aventura before retiring legacy |
| Medium | `mobile/` | New mobile is a scaffold, not full product parity | Build native renderers against shared hooks |
| Medium | `web/package.json` | Turbopack is enabled with repo-relative aliases in `web/next.config.ts` | Keep `dev:webpack`/`build:webpack` fallback scripts available if Turbopack regresses on Windows paths |

## Decisions

- Do not delete `frontend-web/` until `web/` reaches feature parity.
- Keep migrating logic into shared-core before recreating rich UI on web/mobile.
- Web uses CSS Modules and tokens from now on.
- Mobile uses StyleSheet and shared-core tokens from now on.
- Tailwind remains only in legacy `frontend-web/` during migration.
- Keep `web/src` and `mobile/src` aligned with the shared top-level folder contract.
- Keep `web/src/components` and `mobile/src/components` aligned with the shared component category contract.
- Put platform adapters in `*/src/lib`; put domain HTTP services in `packages/shared-core/src/services`.
- Put modal/sheet components in `*/src/components/modals`; screens should not keep large inline modal implementations.

## Latest Checkpoint

- Adventure QA seed catalog checkpoint: 2026-05-27.
- Backend path updated:
  `backend/apps/adventure/qa.py` and `backend/config/urls.py`.
- Shared/web paths updated:
  `packages/shared-core/src/types/adventure/index.ts`,
  `packages/shared-core/src/services/adventureService.ts`,
  `packages/shared-core/src/hooks/adventure/useAdventureQACatalog.ts`,
  `packages/shared-core/src/constants/strings/**`,
  `packages/shared-core/src/constants/routes.ts`,
  `web/app/aventura/qa/page.tsx`, and
  `web/src/screens/AdventureQAScreen/**`.
- Change: `/aventura/qa` now exposes a read-only Adventure seed QA surface for
  ES/DE/IT, summarizing phases, sections, boss markers, chest slots,
  `item_moment`, `skill_check`, word reward item slugs, seed warnings and
  spoiler display modes without mutating real learner progress. The web QA now
  prioritizes a visual simulation panel that reuses the active Adventure theme
  colors and runner reward styles to preview phase completion, chest gain and
  item gain for a selected seed phase.
- Shell mode: `/aventura/qa` stays `immersive-all` because it is an internal QA
  tool with its own focused header and should not be mistaken for the normal
  learner flow.
- Remaining gaps: simulated state application such as "passed boss", "opened
  chest", "has item", "low HP" and no-save runner preview still need a later
  backend/shared-core simulation endpoint. Current simulator is web-only by
  design and does not add a mobile QA screen.

- Adventure grade feedback pass: 2026-05-26.
- Web path updated:
  `web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx` and
  `web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.module.css`.
- Mobile path updated:
  `mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx` and
  `mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.styles.ts`.
- Shared-core paths updated:
  `packages/shared-core/src/constants/strings/**`.
- Shared hook/token used: `useAdventurePhaseRunner`,
  `useAdventureSectionRunner` and `getMissionGradeTheme`.
- Change: section summaries now render the backend-owned `section_result`
  score/grade, question count and max mistake streak; phase trophy completion
  now renders the backend-owned `phase_grade`. Web/mobile only render the
  returned grade and shared progression tokens.
- Remaining gaps: manual browser/device QA against seeded backend, mission
  system design/implementation, and later rank promotion gates based on quality.

- Adventure word mastery architecture checkpoint: 2026-05-25.
- New product/domain contract added:
  `docs/architecture/adventure-word-mastery.md`.
- Decision: current `WordMastery` promotion by consecutive answers is usable
  but too simple for a 25-phase season. Future implementation should use
  combined evidence: total correct answers, streak, due reviews, distinct
  contexts, typed recall, review days and season caps.
- Seed audit covered `backend/apps/adventure/seeds/es/phases/f01.py` through
  `f25.py`: 646 word answer events, 179 unique words and three explicit item
  rewards in f01.
- Seed architecture updated to point vocabulary/tier changes to the new mastery
  document before changing backend or seed rules.
- Remaining gaps: no runtime rule was changed in this checkpoint; backend
  migrations/services, shared-core response types and web/mobile progress UI
  still need implementation after the product rules are accepted.
- Backend word catalog foundation: 2026-05-25.
- Backend path updated: `backend/apps/progress/models.py`,
  `backend/apps/progress/migrations/0009_vocabularyword_wordmastery_word.py`,
  `backend/apps/adventure/vocabulary.py`, `backend/apps/adventure/views.py`,
  `backend/apps/adventure/rewards.py`, `backend/apps/adventure/chests.py`,
  `backend/apps/accounts/admin_api.py`, and `backend/apps/progress/admin.py`.
- Change: `VocabularyWord` is now the canonical word table, while
  `WordMastery` stores per-user progress through `vocabulary_word`; public
  response fields remain compatible as `word_id`, `target`, `native` and
  `lang_code`.
- Validation: `backend .venv manage.py check`, `makemigrations --check
  --dry-run`, and `migrate progress` passed.
- Remaining gaps: richer mastery evidence fields, seed curriculum metadata,
  XP awards and tier requirement changes are still pending.
- Hero XP/HP foundation: 2026-05-25.
- Backend path updated: `backend/apps/adventure/models.py`,
  `backend/apps/adventure/hero.py`,
  `backend/apps/adventure/migrations/0014_heroprofile_heroxpevent.py`,
  `backend/apps/adventure/migrations/0015_backfill_hero_xp.py`,
  `backend/apps/adventure/vocabulary.py`, `backend/apps/adventure/services.py`,
  `backend/apps/adventure/stats.py`, `backend/apps/adventure/views.py`.
- Shared/web paths updated:
  `packages/shared-core/src/types/adventure/index.ts`,
  `packages/shared-core/src/services/adventureService.ts`,
  `packages/shared-core/src/constants/strings/**`,
  `web/src/screens/ProfileScreen/**`, and
  `web/src/screens/AdventureCollectionScreen/**`.
- Change: hero progress is now persisted in `HeroProfile` and deduplicated
  through `HeroXPEvent`; word bronze/promotion, phase completion, boss
  completion, item earning and chest claiming can award backend-owned hero XP.
  Hero stats now include `hp_current` and `hp_max`; web profile and adventure
  hero render XP and HP bars.
- Validation: backend `manage.py check`, backend `makemigrations --check
  --dry-run`, backend `migrate adventure`, shared-core `npm.cmd run
  typecheck`, shared-core `npm.cmd run build`, web `npm.cmd run typecheck`,
  web `npm.cmd run build`, and mobile `npm.cmd run typecheck` passed.
- Remaining gaps: HP loss/recovery gameplay is not active yet; mobile has the
  shared response type but still needs a visual HP pass matching the web hero
  card.
- Hero conclusion reward pass: 2026-05-25.
- Backend paths updated: `backend/apps/adventure/hero.py`,
  `backend/apps/adventure/vocabulary.py`, `backend/apps/adventure/services.py`,
  and `backend/apps/adventure/views.py`.
- Shared/web/mobile paths updated:
  `packages/shared-core/src/types/adventure/index.ts`,
  `packages/shared-core/src/services/adventureService.ts`,
  `packages/shared-core/src/hooks/adventure/useAdventureSectionRunner.ts`,
  `packages/shared-core/src/hooks/adventure/useAdventurePhaseRunner.ts`,
  `packages/shared-core/src/constants/strings/**`,
  `web/src/screens/AdventureChapterRunnerScreen/**`, and
  `mobile/src/screens/AdventureChapterRunnerScreen/**`.
- Change: word answers and final phase completion now return a backend-owned
  `hero_reward` payload. Shared-core aggregates same-section word XP, and
  web/mobile render hero XP, level, HP and level-up feedback inside the
  existing section/phase conclusion surfaces instead of creating another
  conclusion screen.
- Validation: backend `manage.py check`, backend `makemigrations --check
  --dry-run`, shared-core `npm.cmd run typecheck`, shared-core `npm.cmd run
  build`, web `npm.cmd run typecheck`, web `npm.cmd run build`, and mobile
  `npm.cmd run typecheck` passed.
- Remaining gaps: manual browser/device QA should confirm the level-up motion
  against real seeded accounts and later HP-loss gameplay.
- Hero HP gameplay pass: 2026-05-25.
- Backend paths updated: `backend/apps/adventure/models.py`,
  `backend/apps/adventure/hero.py`,
  `backend/apps/adventure/migrations/0016_adventureitem_hp_effect_herohpevent.py`,
  `backend/apps/adventure/views.py`, `backend/apps/adventure/serializers.py`,
  `backend/apps/adventure/admin.py`, and
  `backend/apps/adventure/seeds/skills.py`.
- Shared/web/mobile paths updated:
  `packages/shared-core/src/types/adventure/index.ts`,
  `packages/shared-core/src/services/adventureService.ts`,
  `packages/shared-core/src/hooks/adventure/useAdventurePhaseRunner.ts`,
  `packages/shared-core/src/hooks/adventure/useAdventureSectionRunner.ts`,
  `packages/shared-core/src/hooks/adventure/useAdventureCollectionAction.ts`,
  `packages/shared-core/src/constants/strings/**`,
  `web/src/screens/AdventureChapterRunnerScreen/**`,
  `web/src/screens/AdventureCollectionScreen/**`,
  `web/src/components/modals/AdventureCollectionDetailModal.tsx`,
  `mobile/src/screens/AdventureChapterRunnerScreen/**`,
  `mobile/src/screens/AdventureCollectionScreen/**`, and
  `mobile/src/components/modals/AdventureCollectionModals.tsx`.
- Change: section completion now applies backend-owned HP loss from mistakes
  with dynamic caps: normal sections lose less, obstacle/boss sections lose
  more, low-HP users lose less, each section is capped, and each phase is
  capped. Inventory items now carry `hp_effect`; using food/drink/remedy from
  the mochila heals the hero and consumes the item only when HP is actually
  recovered. Web/mobile render HP loss in the existing conclusion and HP
  recovery in inventory details.
- Validation: backend `manage.py check`, backend `makemigrations --check
  --dry-run`, backend `migrate adventure`, shared-core `npm.cmd run
  typecheck`, shared-core `npm.cmd run build`, web `npm.cmd run typecheck`,
  web `npm.cmd run build`, and mobile `npm.cmd run typecheck` passed.
- Remaining gaps: boss-entry gating by minimum HP and dedicated review-to-heal
  flows are intentionally not active yet.
- Documentation: the section runner, conclusion reward, hero HP loss and item
  healing loop is now documented in
  `docs/architecture/adventure-section-runner-and-hero-loop.md`, with a link
  from `docs/architecture/adventure-seeds.md`.

- Adventure runner visual parity polish continued against
  `frontend-web/src/features/adventure/screens/adventure/abas/mapa/components/AdventurePhaseRunner/AdventurePhaseRunner.tsx`
  and
  `frontend-web/src/features/adventure/screens/adventure/abas/mapa/components/AdventurePhaseRunner/components/AdventureChapterSections.tsx`.
- Web path updated: `web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx` and
  `web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.module.css`.
- Mobile path updated: `mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx` and
  `mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.styles.ts`.
- Shared hook used: `useAdventurePhaseRunner` and `useAdventureSectionRunner`.
- Change: scene, pattern and vocabulary separators no longer render mojibake; mobile summary/reward symbols now use existing Expo vector icons; recap story rendering is closer to the legacy overlay instead of a giant title block.
- Remaining gaps: manual browser/device QA against seeded backend, richer mobile audio controls, and a deeper reward/character animation pass.
- Adventure section runner now opens from short phase URLs, keeping only `?section=` when the resumed section is not the first one; phase number, words and language metadata are derived from shared adventure chapter data and the active goal.
- Web path updated: `web/src/screens/AdventureChapterRunnerScreen`, `web/src/screens/AdventureMapScreen`, `web/src/components/modals/AdventurePhaseModal`.
- Mobile path updated: `mobile/src/screens/AdventureChapterRunnerScreen`, `mobile/src/screens/AdventureMapScreen`, `mobile/src/components/modals/AdventurePhaseModal`.
- Shared hook used: `useAdventureChapters`, `useAdventurePhaseRunner`, `useAdventureSectionRunner`, `getAdventurePhaseStartSectionIndex`.
- Remaining gaps: manual browser/device QA against seeded backend and a later pass for richer mobile audio controls.
- Profile and history now apply active study-area theme variables from `packages/shared-core/src/theme/studyAreaTheme.ts`.
- Web paths updated: `web/src/screens/ProfileScreen`, `web/src/screens/HistoryScreen`, `web/src/screens/AdventureScreen`, `web/src/screens/AdventureMapScreen`, `web/src/screens/AdventureCollectionScreen`, `web/src/screens/AdventureChapterRunnerScreen`.
- Shared-core paths updated: `packages/shared-core/src/hooks/useActiveGoal.ts`, `packages/shared-core/src/services/adventureService.ts`, `packages/shared-core/src/hooks/adventure/useAdventureChapters.ts`.
- Adventure web routes now derive chapter/theme/word/character language from the active goal instead of hardcoding Spanish, with Spanish only as fallback.
- Switching study areas now has a web/mobile transition surface and broadcasts the new active goal through shared-core so shell/menu colors update with the destination area.
- Adventure chest economy now awards a backend-created stored chest for every completed ES/DE/IT phase, with two stored chest slots on phases 5/10/15/20 and four stored chest slots on phase 25; web/mobile completion surfaces display the returned multi-chest count instead of deciding rewards in render code.
- Backend paths updated: `backend/apps/adventure/models.py`, `backend/apps/adventure/views.py`, `backend/apps/adventure/serializers.py`, `backend/apps/adventure/migrations/0011_userchest_reward_slot.py`, `backend/apps/adventure/migrations/0012_mark_t1_phase_chests.py`, `backend/apps/adventure/seeds/es/chapter.py`, `backend/apps/adventure/seeds/de/content.py`, `backend/apps/adventure/seeds/it/content.py`.
- Shared/web/mobile paths updated: `packages/shared-core/src/types/adventure/index.ts`, `packages/shared-core/src/services/adventureService.ts`, `packages/shared-core/src/hooks/adventure/useAdventurePhaseRunner.ts`, `web/src/screens/AdventureChapterRunnerScreen`, `mobile/src/screens/AdventureChapterRunnerScreen`.
- Remaining gaps: manual QA against seeded backend, mobile parity pass for the same active-language adventure selection, and broader token cleanup in specialized rarity/reward visuals.

## Remaining Polish Before Retiring Legacy

- Match the rich legacy animations, audio controls, character images and reward visuals in the new renderers.
- Add/profile routine flows now exist in web and mobile; profile edit remains pending.
- Route guards/boot session logic now exists in web and mobile; manual QA is still needed on device/browser.
- Run manual QA against real seeded backend data before deleting `frontend-web/`.

# Frontend-Web Parity Gap Audit

Audit date: 2026-05-19

Purpose: identify what still exists in legacy `frontend-web/` and is missing,
partial, or architecturally misplaced in the new `web/` and `mobile/` apps.

This audit follows the repository contract:

- `backend/` remains the source of truth for rules, rewards, persistence,
  progress integrity, permissions and content truth.
- `frontend/packages/shared-core/` owns shared services, hooks, types, strings, tokens,
  mappers and cross-platform flow state.
- `web/` and `mobile/` are render-only consumers. They may render, animate,
  route and hold UI-only state, but must not own domain decisions.
- `frontend-web/` is legacy reference only. Do not add new product work there.

## Executive Summary

The new `web/` and `mobile/` apps have functional route coverage for the main
learner product. The remaining work is product parity, not basic page creation.

Highest impact gaps:

1. Rich adventure runner parity.
2. Full guided study runner parity.
3. Adventure collections polish: hero, chests, inventory, words and characters.
4. Opening cinematic and dev voice lab.
5. App shell/profile/locale polish and manual QA.

Do not port legacy files by copying them into `web/` or `mobile/`. Several
legacy screens hold business-ish flow state inside render components. Those
parts need extraction into backend/shared-core before both platforms consume
them.

## Route Coverage

| Surface | Legacy source | New web | New mobile | Status |
|---|---|---|---|---|
| Home | `frontend-web/src/features/home/screens/HomeScreen.tsx` | `frontend/web/app/page.tsx` | `frontend/mobile/app/(tabs)/home.tsx` | Functional, visual QA pending |
| Auth/login | `frontend-web/src/features/auth/screens/AuthScreen.tsx` | `frontend/web/app/login/page.tsx` | `frontend/mobile/app/login.tsx` | Functional, visual parity partial |
| Onboarding | `frontend-web/src/features/auth/screens/OnboardingScreen.tsx` | `frontend/web/app/onboarding/page.tsx` | `frontend/mobile/app/onboarding.tsx` | Nearer parity, manual QA pending |
| Adventure entry | `frontend-web/src/features/adventure/screens/AdventureScreen.tsx` | `frontend/web/app/aventura/page.tsx` | `frontend/mobile/app/(tabs)/adventure.tsx` | Functional, visual polish pending |
| Adventure map | `frontend-web/src/features/adventure/screens/adventure/abas/mapa/AdventureMapScreen.tsx` | `frontend/web/app/aventura/mapa/page.tsx` | `frontend/mobile/app/adventure/map.tsx` | Functional plus visual pass, QA pending |
| Adventure runner | `frontend-web/src/features/adventure/screens/adventure/abas/mapa/components/AdventurePhaseRunner/**` | `frontend/web/app/aventura/capitulo/[phaseId]/page.tsx` | `frontend/mobile/app/adventure/chapter/[phaseId].tsx` | Partial rich parity |
| Inventory | `frontend-web/src/features/adventure/screens/adventure/abas/AdventureMochilaScreen.tsx` | `frontend/web/app/aventura/mochila/page.tsx` | `frontend/mobile/app/adventure/inventory.tsx` | Functional, polish partial |
| Chests | `frontend-web/src/features/adventure/screens/adventure/abas/AdventureChestsScreen.tsx` | `frontend/web/app/aventura/baus/page.tsx` | `frontend/mobile/app/adventure/chests.tsx` | Functional, reveal/animation polish partial |
| Words | `frontend-web/src/features/adventure/screens/adventure/abas/AdventureWordsScreen.tsx` | `frontend/web/app/aventura/palavras/page.tsx` | `frontend/mobile/app/adventure/words.tsx` | Functional, filters/mastery polish partial |
| Hero | `frontend-web/src/features/adventure/screens/adventure/abas/AdventureHeroScreen.tsx` | `frontend/web/app/aventura/heroi/page.tsx` | `frontend/mobile/app/adventure/hero.tsx` | Functional, rich hero parity pending |
| Characters | `frontend-web/src/features/adventure/screens/adventure/abas/AdventurePersonagensScreen.tsx` | `frontend/web/app/aventura/personagens/page.tsx` | `frontend/mobile/app/adventure/characters.tsx` | Functional, profile depth partial |
| Study | `frontend-web/src/features/study/screens/StudyScreen.tsx` | `frontend/web/app/estudo-guiado/page.tsx` | `frontend/mobile/app/(tabs)/study.tsx` | Functional, runner parity partial |
| Vocabulary | `frontend-web/src/features/study/screens/VocabularyScreen.tsx` | `frontend/web/app/vocabulario/page.tsx` | `frontend/mobile/app/(tabs)/vocabulary.tsx` | Functional, manual QA pending |
| Profile | `frontend-web/src/features/account/screens/AccountScreen.tsx` | `frontend/web/app/perfil/page.tsx` | `frontend/mobile/app/(tabs)/profile.tsx` | Functional, polish/locale persistence pending |
| History | `frontend-web/src/features/history/screens/HistoryScreen.tsx` | `frontend/web/app/historico/page.tsx` | `frontend/mobile/app/history.tsx` | Functional, manual QA pending |

## Detailed Gap Matrix

### P0 - Adventure Runner Flow

Legacy references:

- `frontend-web/src/features/adventure/screens/adventure/abas/mapa/components/AdventurePhaseRunner/AdventurePhaseRunner.tsx`
- `frontend-web/src/features/adventure/screens/adventure/abas/mapa/components/AdventurePhaseRunner/components/AdventureChapterSections.tsx`

New targets:

- `frontend/packages/shared-core/src/hooks/adventure/**`
- `frontend/packages/shared-core/src/types/sections/**`
- `frontend/packages/shared-core/src/services/adventureService.ts`
- `frontend/web/src/screens/AdventureChapterRunnerScreen/**`
- `frontend/mobile/src/screens/AdventureChapterRunnerScreen/**`
- backend enforcement in `backend/apps/adventure/**` where rules affect progress, rewards, item use or gates.

Missing or partial:

- Full section runner state machine parity.
- Item moment UX: available item, degraded item use, skip path, NPC reaction and inventory refresh.
- Rich reward stack: new word, combo, XP, item, new character and animated summary.
- Gated obstacle/retry behavior and strict backend-backed completion gates.
- Scene/recap overlays.
- NPC profile opening from runner dialogue.
- TTS speed/voice controls and replay controls on every relevant dialogue.
- Progress summary with animated XP count and character/item reveal.

Architecture note:

- Legacy `AdventureChapterSections.tsx` owns too much flow state locally:
  cursor, mistakes, combo, skill levels, item moment decisions, reward badges,
  timers and summary. Do not copy this into `web` or `mobile`.
- Extract reusable runner decisions to `shared-core` hooks.
- Any rule that grants progress, XP, item use, character unlock or gates a
  section must be enforced by backend.

Acceptance:

- Web and mobile render the same shared runner view model.
- Backend remains authoritative for completion/rewards/item state.
- Platform files only render dialogue, controls, animations and native/browser audio adapters.

### P0 - Guided Study Runner

Legacy references:

- `frontend-web/src/features/study/screens/GuidedLessonRunner.tsx`
- `frontend-web/src/features/study/screens/StudySessionScreen.tsx`
- `frontend-web/src/features/study/screens/TodayScreen.tsx`
- `frontend-web/src/features/study/components/learning/LessonCard.tsx`
- `frontend-web/src/features/study/components/learning/VideoCard.tsx`

New targets:

- `frontend/packages/shared-core/src/hooks/**`
- `frontend/packages/shared-core/src/services/contentService.ts`
- `frontend/packages/shared-core/src/types/content/**`
- `frontend/web/src/screens/StudyScreen/**`
- `frontend/mobile/src/screens/StudyScreen/**`

Missing or partial:

- Full guided lesson step builder: intro, learn, practice, outro.
- Multiple-choice practice with distractors generated consistently.
- Write-answer exercise flow with normalized answer checking.
- Speak/replay controls for phrases.
- Correct/wrong feedback states and motion.
- Score/completion summary and confetti-like completion moment.
- Today lesson flow with lesson card, video card and phrase practice.
- Better scenario phrase feedback after favorite action.

Architecture note:

- The current new study screens still hold a lot of local state. Before richer
  parity, move shared step construction and exercise flow into `shared-core`.
- Answer correctness rules should not live only in render. If correctness
  affects progress, backend/shared-core must own the rule.

Acceptance:

- `web` and `mobile` use the same study runner hook/view model.
- Visible text comes from `STRINGS.*`.
- Browser/mobile audio remains platform adapter only.

### P1 - Adventure Opening Cinematic

Legacy reference:

- `frontend-web/src/features/adventure/screens/adventure/AdventureOpeningCinematic.tsx`

New targets:

- Content truth: backend seed/story data if this remains product content.
- Shared view model: `packages/shared-core` if both platforms need the same sequence.
- Renderers: `frontend/web/src/screens/AdventureScreen/**` and `frontend/mobile/src/screens/AdventureScreen/**`, or a dedicated adventure intro component under `*/src/components/features/adventure/**`.

Missing:

- Multi-scene narrative intro.
- Scene progress dots.
- Back/continue narrative controls.
- NPC line and first player reply moment.

Architecture note:

- The legacy cinematic contains hardcoded story content in a render file. For
  new architecture, story content should be backend/seed owned or shared-core
  data if it is static product copy.

Acceptance:

- No new hardcoded story/copy in platform renderers.
- If localized visible copy is UI, use `STRINGS.*`; if story content, seed/backend owns it.

### P1 - Adventure Voice Dev Lab

Legacy reference:

- `frontend-web/src/features/adventure/screens/adventure/AdventureVoiceDevScreen.tsx`

New target:

- Web only unless mobile dev tooling is intentionally required.
- `frontend/web/src/components/features/adventure/**` or a dev-only route under `frontend/web/app/aventura/**`.
- Shared service calls remain in `frontend/packages/shared-core/src/services/adventureService.ts`.
- Backend dev endpoints remain under `backend/apps/adventure/**`.

Missing:

- Dev voice route/screen.
- Sample text editor.
- Character list with avatar/role.
- Model option buttons.
- Per-character generated sample playback.

Architecture note:

- This is dev tooling. Keep it development-only in `web`.
- Do not expose it in production navigation.
- Do not place domain rules in Next BFF routes.

Acceptance:

- Visible labels added to all string locales if user-facing/dev UI is retained.
- Uses existing backend dev voice endpoints.

### P1 - Character Profile Depth

Legacy references:

- `frontend-web/src/features/adventure/components/CharacterProfileModal.tsx`
- `frontend-web/src/features/adventure/constants/characterProfiles.ts`
- `frontend-web/src/features/adventure/components/CharacterAvatar.tsx`

New targets:

- Character asset helpers already live in `frontend/packages/shared-core/src/theme/characterAssets.ts`.
- Character renderers live in `frontend/web/src/components/shared/CharacterAvatar/**` and `frontend/mobile/src/components/shared/CharacterAvatar/**`.
- Modals live in `frontend/web/src/components/modals/**` and `frontend/mobile/src/components/modals/**`.

Missing or partial:

- Rich profile copy: description, quote, role presentation and richer modal layout.
- Consistent character profile data source across web/mobile.
- Runner dialogue entry should be able to open the same profile modal.

Architecture note:

- `characterProfiles.ts` in legacy is local render data. If this is content
  truth, move it to backend seeds/models or expose it through existing character
  API fields. If it is display-only helper data, move shared shape/helpers into
  `shared-core`.

Acceptance:

- Characters page and runner use one shared profile model.
- Web modal centers on desktop and mobile uses bottom sheet behavior.
- Mobile uses platform modal components under `frontend/mobile/src/components/modals/**`.

### P1 - Adventure Collections Polish

Legacy references:

- `frontend-web/src/features/adventure/screens/adventure/abas/AdventureMochilaScreen.tsx`
- `frontend-web/src/features/adventure/screens/adventure/abas/AdventureChestsScreen.tsx`
- `frontend-web/src/features/adventure/screens/adventure/abas/AdventureWordsScreen.tsx`
- `frontend-web/src/features/adventure/screens/adventure/abas/AdventureHeroScreen.tsx`
- `frontend-web/src/features/adventure/screens/adventure/abas/AdventurePersonagensScreen.tsx`

New targets:

- `frontend/web/src/screens/AdventureCollectionScreen/**`
- `frontend/mobile/src/screens/AdventureCollectionScreen/**`
- shared services/types in `packages/shared-core`.

Missing or partial:

- Inventory: closer item card density, used/locked state polish, item-use feedback.
- Chests: opening slots, live timer polish, claim/open reward reveal animation.
- Words: richer mastery filters/tier presentation and detail polish.
- Hero: power/achievement progression, richer stat blocks and journey visuals.
- Characters: grid/profile polish and unlocked/new character states.

Architecture note:

- Item use, chest claim, reward availability and hero progression belong to backend/shared-core, not platform render files.
- Platform files should only render cards, modals, animations and local selected state.

Acceptance:

- Each collection tab has web/mobile parity or a documented platform exception.
- All visible labels use `STRINGS.*`.
- All colors use shared tokens/theme helpers.

### P1 - App Shell, Area Switching and Locale UX

Legacy references:

- `frontend-web/src/components/layout/AppLayout.tsx`
- `frontend-web/src/features/account/screens/AccountScreen.tsx`
- `frontend-web/src/features/account/screens/EditProfileScreen.tsx`

New targets:

- `frontend/web/src/components/layout/AppShell/**`
- `frontend/mobile/app/(tabs)/_layout.tsx`
- `frontend/web/src/screens/ProfileScreen/**`
- `frontend/mobile/src/screens/ProfileScreen/**`
- shared auth/goal/locale hooks if reused.

Missing or partial:

- Shell-level add-area/switch-area modal parity.
- Locale chips/switching persistence parity.
- Route transition/overlay polish.
- Profile edit/account settings polish and persistence.

Architecture note:

- Locale persistence should go through shared storage/service patterns, not local-only render state.
- Goal switching/creation uses shared service/backend.

Acceptance:

- Web and mobile share goal/locale behavior through shared-core services/hooks.
- Platform-specific shell only handles layout and navigation.

### P2 - Auth and Onboarding Polish

Legacy references:

- `frontend-web/src/features/auth/screens/AuthScreen.tsx`
- `frontend-web/src/features/auth/screens/OnboardingScreen.tsx`

New targets:

- `frontend/web/src/screens/AuthScreen/**`
- `frontend/web/src/screens/OnboardingScreen/**`
- `frontend/mobile/src/screens/AuthScreen/**`
- `frontend/mobile/src/screens/OnboardingScreen/**`

Missing or partial:

- Login visual parity and error/loading polish.
- Manual route guard QA after login/logout/onboarding.
- Device QA for onboarding card sizing and keyboard behavior.

Acceptance:

- Manual browser and device QA with seeded backend.
- No hardcoded visible labels.

### P2 - Vocabulary and History Manual QA

Legacy references:

- `frontend-web/src/features/study/screens/VocabularyScreen.tsx`
- `frontend-web/src/features/history/screens/HistoryScreen.tsx`

New targets:

- `frontend/web/src/screens/VocabularyScreen/**`
- `frontend/mobile/src/screens/VocabularyScreen/**`
- `frontend/web/src/screens/HistoryScreen/**`
- `frontend/mobile/src/screens/HistoryScreen/**`

Missing or partial:

- Mainly QA and small polish, not major missing routes.
- Favorite remove/favorite feedback can be improved.
- Month navigation and empty-state comparison needs seeded-data QA.

Acceptance:

- Manual comparison with legacy and seeded data.
- Loading/empty/error states match expected behavior.

## Architecture Risks Found During Audit

1. Legacy runner components own domain-heavy state.
   - Do not copy `AdventureChapterSections.tsx` into new apps.
   - Extract runner state/view model to shared-core and keep backend authoritative.

2. Legacy cinematic and voice lab contain hardcoded visible/product copy.
   - New migration must use backend story content or `STRINGS.*`, depending on content type.

3. Some new platform screens still own duplicated flow state.
   - Study and collection screens are functional but should gradually move shared flow logic into hooks/services.

4. Mobile modal profile implementation is separate from `BaseModal`.
   - `frontend/mobile/src/components/modals/ProfileModals.tsx` currently has its own shell. Align with platform modal base when polishing profile modals.

5. Some platform styles still need token cleanup.
   - Continue avoiding arbitrary hardcoded colors in `web/` CSS and mobile StyleSheets.

## Recommended Execution Order

### Slice 1 - Shared Adventure Runner Model

Owner:

- `frontend/packages/shared-core/src/hooks/adventure/**`
- `frontend/packages/shared-core/src/types/sections/**`
- backend only if missing rule enforcement is discovered.

Deliver:

- Shared runner view model for section cursor, dialogue entries, pending choice, pending item moment, answer feedback, reward summaries and completion state.
- Web/mobile renderers consume the same model.

Validation:

- `packages/shared-core npm.cmd run typecheck`
- `packages/shared-core npm.cmd run build`
- `web npm.cmd run typecheck`
- `web npm.cmd run build`
- `mobile npm.cmd run typecheck`

### Slice 2 - Item Moment, Rewards and Gated Retry

Owner:

- backend for item-use/progress/reward truth.
- shared-core for runner view model.
- web/mobile for UX only.

Deliver:

- Item moment use/skip UX.
- Reward badge stack and summary.
- Gated answer/retry behavior matching backend rules.

### Slice 3 - Study Runner Shared Model

Owner:

- `frontend/packages/shared-core/src/hooks/**`
- `frontend/packages/shared-core/src/types/content/**`
- web/mobile renderers.

Deliver:

- Guided lesson steps, options/distractors, write answer, speak/replay hooks, feedback and completion summary.

### Slice 4 - Character Profiles and Runner NPC Modal

Owner:

- backend if profile data is content truth.
- shared-core if profile mapping is display helper.
- web/mobile modals.

Deliver:

- Rich character profile modal from characters page and runner dialogue.

### Slice 5 - Collections Polish

Owner:

- shared-core services/types.
- web/mobile render-only collection cards/modals.

Deliver:

- Chests reveal, hero achievements, word mastery filters, inventory use polish.

### Slice 6 - Shell/Profile/Locale QA

Owner:

- shared-core for locale/goal behavior.
- web/mobile shell/profile renderers.

Deliver:

- Area switch/add modal parity, locale persistence, profile polish.

## Definition Of Done For Each Slice

- Legacy source files inspected and listed.
- New web and mobile target files listed.
- Shared/backend owner identified before editing.
- Visible strings added to `pt-BR`, `en`, and `de-DE` before use.
- Tokens/theme helpers used for colors.
- No direct fetch from render components.
- No progression/reward/item/correctness/gate rules owned only in render.
- `docs/PARITY-AUDIT-EXECUTION.md` updated with what changed, targets and remaining gaps.
- Required validation commands run for changed packages.


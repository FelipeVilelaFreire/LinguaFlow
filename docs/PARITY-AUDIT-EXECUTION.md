# Parity Audit Execution Log

This log tracks implemented parity slices, their files, hooks/services, and remaining gaps.

## Slice: Adventure Summary XP Source Alignment

- **What Changed**:
  - Aligned the completion summary XP metric with the authoritative backend hero reward XP.
  - Removed the local synthetic summary formula that could show values like `38 XP` while the hero card correctly awarded only `+10 XP`.
  - Kept performance, correct answers, mistakes, word rewards, and hero level progress as separate concepts.

- **Web Paths**:
  - Inherits the corrected summary XP from `useAdventureSectionRunner`.

- **Mobile Paths**:
  - Inherits the corrected summary XP from `useAdventureSectionRunner`.

- **Shared-core Hooks/Services**:
  - `frontend/packages/shared-core/src/hooks/adventure/useAdventureSectionRunner.ts`

- **Remaining Gaps**:
  - Manual QA should confirm repeated-word sections can display `0 XP` when no backend hero XP milestone is awarded.

## Slice: Adventure Multiple-Choice Option Shuffle

- **What Changed**:
  - Added stable seeded shuffling for Adventure `multiple_choice` options in the shared runner.
  - Kept correction based on the original option `id`, so seeds can still declare `correct: "a"` while web/mobile render the correct answer in varied visual positions.
  - Verified sample distribution across 30 generated questions placed the correct answer in all four positions.

- **Web Paths**:
  - Inherits behavior through `useAdventureSectionRunner`.

- **Mobile Paths**:
  - Inherits behavior through `useAdventureSectionRunner`.

- **Shared-core Hooks/Services**:
  - `frontend/packages/shared-core/src/hooks/adventure/useAdventureSectionRunner.ts`

- **Remaining Gaps**:
  - Manual QA should confirm the visual answer position varies across live seeded phases.

## Slice: Adventure Runner Opening Scene & Recap Polish

- **What Changed**:
  - Prevented the runner from flashing a generic Continue footer before the first section beat is processed.
  - Kept long prose scene text out of the compact header context so opening narration no longer collides visually with the HP HUD.
  - Added an ES F02/S1 recap and moved the opening scene before the water skill check, so the phase opens directly with "A luz da manha..." and the "Me relembre" action is available.
  - Added a web/mobile fallback recap from the opening scene when backend content has no stored recap, and made the mobile recap button show the visible label instead of only an icon.

- **Web Paths**:
  - `frontend/web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx`

- **Mobile Paths**:
  - `frontend/mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx`

- **Shared-core Hooks/Services**:
  - `useAdventureSectionRunner` from `frontend/packages/shared-core/src/hooks/adventure/useAdventureSectionRunner.ts`

- **Remaining Gaps**:
  - Re-run the ES adventure section seed so the authored F02/S1 recap and scene ordering are stored in the database before manual QA; the UI fallback covers older stored sections until then.

## Slice: Chapter Completion Summary & Word Reward Feedback

- **What Changed**: 
  - Overhauled dialogue word reward badges to stack status above the bolded word, with customized metallic tier gradients.
  - Redesigned the completion summary page to fit on a single screen by removing the standalone `GradeCard`, integrating the Grade emblem in the centered header, displaying the performance percentage directly below, compacting margins/paddings, and using 62px horizontal word cards.
  - Brought the React Native runner screen into visual and feature parity.
  - Limited word tier feedback to real mastery milestones: new word unlocks and backend-reported promotions. Promotion badges now use an up-arrow treatment in both the answer feedback and summary.
  - Removed generic phase-completion item gifts, kept completion chests as stored-only rewards for manual opening, and lowered default item HP recovery balance.
  - Rebalanced chest tier odds so normal perfect phases have a 4% legendary chance, while boss/final perfect phases use a 10% legendary table. Unclaimed non-final legendary chests are downgraded by migration.

- **Web Paths**:
  - [AdventureChapterRunnerScreen.tsx](file:///c:/Users/felip_x6n9d9e/OneDrive/Documentos/FELIPE/PROGRAMA%C3%87%C3%83O/LinguaFlow/frontend/web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx)
  - [AdventureChapterRunnerScreen.module.css](file:///c:/Users/felip_x6n9d9e/OneDrive/Documentos/FELIPE/PROGRAMA%C3%87%C3%83O/LinguaFlow/frontend/web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.module.css)

- **Mobile Paths**:
  - [AdventureChapterRunnerScreen.tsx](file:///c:/Users/felip_x6n9d9e/OneDrive/Documentos/FELIPE/PROGRAMA%C3%87%C3%83O/LinguaFlow/frontend/mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx)
  - [AdventureChapterRunnerScreen.styles.ts](file:///c:/Users/felip_x6n9d9e/OneDrive/Documentos/FELIPE/PROGRAMA%C3%87%C3%83O/LinguaFlow/frontend/mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.styles.ts)

- **Shared-core Hooks/Services**:
  - `getMissionGradeTheme` from `@linguaflow/shared-core` (theme token generator)
  - `STRINGS` from `@linguaflow/shared-core` (localization strings)

- **Remaining Gaps**:
  - Rich transition animations on the mobile summary overlays (to match CSS keyframe parity if needed in the future).

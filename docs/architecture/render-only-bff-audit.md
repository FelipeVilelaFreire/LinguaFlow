# Render-Only and BFF Audit

Audit date: 2026-05-22

## Decision

The current learner architecture should remain:

```txt
backend = source of truth
shared-core = cross-platform brain
web/mobile = render only
web BFF/API routes = thin orchestration only when needed
```

Do not move product rules into Next.js route handlers. If a rule protects
progress, rewards, correctness, inventory, chests, auth, content integrity or
payments, it belongs in Django. If web and mobile need the same client behavior,
it belongs in `frontend/packages/shared-core`.

## Current Status

Overall render-only score: 7/10.

What is already good:

- `frontend/web` has no broad `app/api` BFF layer owning product rules.
- Direct `fetch` in `frontend/web` and `frontend/mobile` is isolated to platform API adapters:
  `frontend/web/src/lib/apiClient.ts` and `frontend/mobile/src/lib/apiClient.ts`.
- Product API calls mostly go through shared services in
  `frontend/packages/shared-core/src/services/**`.
- Adventure runner state is shared in
  `frontend/packages/shared-core/src/hooks/adventure/**`.
- Study review runner state is shared in
  `frontend/packages/shared-core/src/hooks/study/**`.

## BFF Rule

Allowed in `frontend/web/app/api/**`:

- session/cookie forwarding;
- adapting request/response shape for Next.js runtime needs;
- composing multiple backend calls without changing product rules;
- proxying auth-sensitive calls when browser cookie/session constraints require it.

Not allowed in `frontend/web/app/api/**`:

- deciding rewards, chests, item drops, correctness or progression;
- deciding permissions or data visibility;
- calculating SRS/mastery outcomes;
- validating business constraints that Django must enforce;
- replacing backend endpoints because it is quicker.

## Findings

### 1. Study screen still owns too much cross-platform orchestration

Files:

- `frontend/web/src/screens/StudyScreen/StudyScreen.tsx`
- `frontend/mobile/src/screens/StudyScreen/StudyScreen.tsx`

Issue:

The screens still load sessions, chapters, modules, scenarios and phrases
directly through shared services and derive current lesson/status locally.
This is not a direct-fetch violation, but it is too much shared flow logic inside
render files.

Target:

Create a shared hook such as `useGuidedStudySurface` in
`frontend/packages/shared-core/src/hooks/study/` that returns:

- loading/error state;
- selected tab/scenario;
- current adventure phase;
- current lesson;
- phrase lists;
- module trail status;
- handlers for selecting scenario and opening runners.

Then web/mobile should render only.

### 2. Collection modal action logic has been moved to shared-core

Files changed:

- `frontend/packages/shared-core/src/hooks/adventure/useAdventureCollectionAction.ts`
- `frontend/web/src/components/modals/AdventureCollectionDetailModal.tsx`
- `frontend/mobile/src/components/modals/AdventureCollectionModals.tsx`

Status:

Fixed in this slice. Web/mobile no longer choose the chest/inventory endpoint
inside the modal. They ask shared-core for action label/disabled state and run
the shared action.

### 3. Favorite phrase action has been moved to shared-core

Files changed:

- `frontend/packages/shared-core/src/hooks/study/useFavoritePhraseAction.ts`
- `frontend/web/src/screens/StudyScreen/StudyScreen.tsx`
- `frontend/mobile/src/screens/StudyScreen/StudyScreen.tsx`

Status:

Fixed in this slice. The screens still render the favorite button, but the
action lives in shared-core.

### 4. Adventure section runner contains client scoring and answer checks

File:

- `frontend/packages/shared-core/src/hooks/adventure/useAdventureSectionRunner.ts`

Issue:

The hook normalizes answers, increments local correct/mistake counts and records
word answers. This is acceptable for immediate UX, but backend must remain the
authority for persistent outcomes. The backend already records vocabulary,
items, characters and phase completion.

Target:

Keep local answer checks only as UI feedback. Any persistent reward, SRS,
inventory, character unlock or phase completion must keep going through backend
endpoints.

### 5. API adapter ownership is acceptable

Files:

- `frontend/web/src/lib/apiClient.ts`
- `frontend/mobile/src/lib/apiClient.ts`
- `frontend/packages/shared-core/src/lib/apiClient.ts`

Status:

Acceptable. Platform adapters own token/storage/runtime differences; shared-core
services own endpoint names. This is the right split unless the web app needs a
thin Next BFF for cookie/session orchestration.

## Priority Backlog

1. Extract `useGuidedStudySurface` from the web/mobile Study screens.
2. Extract shared collection screen state into an Adventure collection hook if
   inventory/chest/word/character tabs keep growing.
3. Audit map/home/profile/history for local derived domain state, not only
   direct fetch.
4. Add a lightweight CI check that blocks `fetch(` outside platform API
   adapters and blocks `app/api` product rules.

## Validation Used

Light audit commands:

```powershell
rg -n "fetch\(|axios|apiClient|useQuery|useMutation|localStorage|AsyncStorage|reward|chest|inventory|progress|correct|score|complete|BFF|route\.ts|NextResponse|NextRequest" frontend\web frontend\mobile frontend\frontend\packages\shared-core -g "*.ts" -g "*.tsx"
rg -n "fetch\(|axios|api\(\)|request<|completePhase|updateSectionProgress|recordVocabulary|claimChest|startChest|useInventoryItem|favoritePhrase|markProgress|completeStudyDay" frontend\web frontend\mobile -g "*.ts" -g "*.tsx"
rg --files frontend\web\app | rg "route\.ts$"
```

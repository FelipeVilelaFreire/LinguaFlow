# NEXTAUDIT

Goal: finish structural/code cleanup that is not primarily seed-content work.

This file is intended for the next AI/coding agent. Read `AGENTS.md`,
`CLAUDE.md`, `docs/architecture/backend.md`, and
`docs/PARITY-AUDIT-EXECUTION.md` before editing.

## Current Direction

Do not restart the project. Do not replace LinguaFlow with `_TEMPLATESHARED`.

Architecture contract:

```txt
backend = source of truth
shared-core = cross-platform brain
web/mobile = render only
admin = config-driven separate app
frontend-web = legacy reference only
```

For this audit, avoid broad seed rewrites. Adventure seed structure is already
documented in `docs/architecture/adventure-seeds.md`. Work below should focus on
runtime backend organization and shared-core/render-only cleanup.

## Current Score

Approximate structure/code score: 8/10.

Main remaining structural debt:

- Adventure `views.py` is still too large.
- Some backend actions still own domain mutations instead of delegating to
  services.
- Adventure lacks a clean `selectors.py`.
- Dev-only progress manipulation still lives inside a ViewSet.
- Web/mobile Study screens still orchestrate too much shared state.
- Error handling is not fully consistent across services/views.

## Priority 1: Finish Adventure Runtime Cleanup

### 1. Move inventory use logic into service

Current area:

- `backend/apps/adventure/views.py`
- `UserInventoryViewSet.use`

Target:

- Add `use_inventory_item(user, inventory_item)` to
  `backend/apps/adventure/services.py`.
- The service should:
  - reject already-used items;
  - set `is_used=True`;
  - set `used_at`;
  - call `award_skill_xp(..., used=True, bonus=12)`;
  - return the inventory item.
- The ViewSet action should only call the service and serialize.

### 2. Move Adventure dev jump logic out of ViewSet

Current area:

- `backend/apps/adventure/views.py`
- `AdventureDevViewSet.jump_to_phase`

Target:

- Create `backend/apps/adventure/dev_services.py` or add a clearly named
  service function in `services.py`.
- Suggested function:

```python
def jump_user_to_phase(user, *, chapter_slug: str, phase_number: int, section_number: int) -> dict:
    ...
```

Rules:

- Keep the endpoint response shape unchanged.
- Keep dev-only behavior dev-only; do not move it into frontend/shared-core.
- The ViewSet should parse request input, call the service, and return response.

### 3. Add Adventure selectors

Create:

- `backend/apps/adventure/selectors.py`

Move reusable query logic there, for example:

- active adventure chapters for language/goal;
- available adventure languages;
- phase sections for a phase;
- user section progress;
- user inventory;
- user chests;
- user vocabulary/mastery;
- characters for a chapter;
- active goal source/target language helpers if used only by Adventure.

Do not move mutations into selectors.

### 4. Reduce `views.py` responsibility

After services/selectors exist, `backend/apps/adventure/views.py` should mostly:

- get request params/body;
- call selector/service;
- choose serializer;
- return `Response`.

Avoid adding new business logic to `views.py`.

## Priority 2: Standardize Backend Error Handling

Current issue:

- Some actions return `Response({"detail": ...}, status=400)`.
- Some services raise DRF `ValidationError`.
- Some code catches broad exceptions.

Target:

- Services should raise `rest_framework.exceptions.ValidationError` or the
  existing `apps.core.exceptions.DomainError` if it is expanded.
- Views should not duplicate domain validation once a service owns it.
- Keep API response shape compatible: `{ "detail": "..." }` is fine.

Suggested cleanup areas:

- `backend/apps/adventure/services.py`
- `backend/apps/adventure/views.py`
- `backend/apps/goals/services.py`
- `backend/apps/progress/services.py`

Do this incrementally. Do not perform a broad exception refactor without
validation.

## Priority 3: Extract Guided Study Surface From Web/Mobile

Current issue:

- `web/src/screens/StudyScreen/StudyScreen.tsx`
- `mobile/src/screens/StudyScreen/StudyScreen.tsx`

These screens still load and derive too much shared state directly.

Target:

- Create a shared hook:

```txt
packages/shared-core/src/hooks/study/useGuidedStudySurface.ts
```

The hook should own:

- loading/error state;
- current tab;
- session load;
- chapters/modules/scenarios load;
- selected scenario;
- phrase loading;
- current adventure phase;
- current lesson;
- lesson status map/trail data;
- favorite phrase action integration if useful.

Web/mobile should render returned data and call returned handlers.

Rules:

- No direct `fetch` from web/mobile components.
- No duplicated orchestration between web and mobile.
- Keep platform layout/animation local.
- Keep backend as source of truth for progress/rewards/correctness.

Validation after this work:

```bat
cd packages\shared-core
npm run typecheck
npm run build

cd ..\..\web
npm run typecheck

cd ..\mobile
npm run typecheck
```

Avoid running dev servers unless explicitly needed.

## Priority 4: Review Render-Only Gaps

Use:

- `docs/RENDER-ONLY-BFF-AUDIT.md`
- `docs/PARITY-AUDIT-EXECUTION.md`

Look for:

- service calls directly inside render components that should become hooks;
- duplicated web/mobile flow state;
- local domain rules in screens/modals;
- direct `fetch(` outside platform API adapters.

Allowed direct fetch locations:

- `web/src/lib/apiClient.ts`
- `mobile/src/lib/apiClient.ts`

Everything else should go through shared-core services/hooks unless there is a
documented platform exception.

## Priority 5: Encoding/Mojibake Cleanup Plan

There is visible mojibake in several backend seed/story files and comments.

Do not do a blind global replacement.

Safe approach:

1. Identify one file or one language slice.
2. Confirm whether the bad text is only comments/log output or actual product
   story text.
3. For product text, compare against expected legacy/reference wording before
   changing.
4. Keep files UTF-8.
5. Run `python -m py_compile` and relevant seed validation after edits.

This is not first priority unless mojibake is visible to users.

## Do Not

- Do not move Adventure story copy to `STRINGS.*`.
- Do not put reward/chest/SRS/progress rules in web/mobile.
- Do not put runtime rules in seed files.
- Do not add BFF product rules in Next.js route handlers.
- Do not remove `frontend-web/`.
- Do not run heavy npm/build/dev-server commands unless needed for the specific
  change.
- Do not revert unrelated dirty worktree changes.

## Recommended First Slice

Start with this small safe slice:

1. Add `use_inventory_item` service.
2. Update `UserInventoryViewSet.use`.
3. Run:

```bat
python -m py_compile backend\apps\adventure\views.py backend\apps\adventure\services.py
cd backend
python manage.py check
```

Then move to `jump_to_phase`.

## Completion Definition

This audit is complete when:

- Adventure runtime mutations are in services, not ViewSet bodies.
- Adventure read querysets are in selectors where reusable.
- `AdventureDevViewSet.jump_to_phase` is service-backed.
- Web/mobile Study orchestration is shared through `shared-core`.
- Render-only audit has no major direct service/domain leaks in components.
- Docs are updated if boundaries change.

# Agent Operating Guide

This file mirrors `CLAUDE.md` for any coding agent working in this repo. If there is a conflict, follow the stricter rule.

## Prime Directive

Follow this repository's canonical architecture docs. Do not invent a new architecture or reintroduce external template folders.

## Current Strategic Decision

Do not restart LinguaFlow from a generic scaffold.

The project already has product-specific domain value in `backend/`,
`frontend/packages/shared-core/`, seeded adventure content, language-specific tokens,
inventory/chest rules, character/NPC data, SRS/progress rules and copied legacy
assets. These are project assets, not disposable scaffold output.

Use `_TEMPLATESHARED` and `docs/_TEMPLATESHARED` as quality standards for
planning, admin, specs, polish patterns, quality gates and agent workflow. Do
not copy them over the product architecture or use them to erase existing
LinguaFlow domain logic.

The approved direction is hybrid:

- preserve `backend/` as the source of truth;
- preserve and strengthen `frontend/packages/shared-core/` as the cross-platform brain;
- rebuild or heavily upgrade `frontend/admin/` using the TemplateShared admin/spec
  standard;
- improve `frontend/web/` and `frontend/mobile/` only through audited parity slices, not a full
  restart;
- keep `frontend-web/` as legacy reference until manual QA accepts parity;
- document every broad product/admin decision before implementation.

The target is:

- `backend/` is the source of truth.
- `frontend/packages/shared-core/` is the single brain.
- `frontend/web/` is render-only Next.js.
- `frontend/mobile/` is render-only Expo.
- `frontend/admin/` is the separate config-driven admin app.
- `frontend-web/` is legacy reference only.

## Architecture Contract

These are the primary rules. String/i18n rules support this contract, but they do not replace it.

```txt
backend     = SOURCE OF TRUTH
  Owns business rules, authorization, validation, persistence, seeds and content truth.

shared-core = BRAIN
  Owns hooks, services, types, strings, tokens, validation, mappers and flow state.

web/mobile  = RENDER ONLY
  Own platform JSX/TSX, styling and platform UX only. No domain rules. No direct fetch.

admin       = CONFIG DRIVEN
  Owns admin render/config under frontend/admin/src/admin/**. Labels come from STRINGS.admin.*.
```

BFF rule:

- Next.js/API routes may be used only as thin orchestration if needed.
- BFF code may compose backend calls, add session/cookies or adapt response shape.
- BFF code must not own business rules. If a rule protects data, progress, payment, auth, content integrity or rewards, it belongs in Django.

Render-only rule:

- Platform components may branch for layout, animation, native alerts, routing and local UI-only state.
- Platform components must not decide progression, rewards, correctness, permissions, pricing, item logic, SRS logic or content rules.
- If web and mobile need the same behavior, put it in `frontend/packages/shared-core/src/hooks/**` or `frontend/packages/shared-core/src/services/**`.

## Before Editing

1. Read `CLAUDE.md`.
2. Check `docs/PARITY-AUDIT-EXECUTION.md`.
3. Check the matching doc under `docs/architecture/**` when changing backend, web, mobile, admin or shared-core boundaries.
4. Identify whether the change is domain logic, platform render, backend rule or documentation.
5. If the behavior already exists in `frontend-web/`, inspect it first.
6. If adding visible text, add it to all string locale files first.

Adventure seed exception: narrative/story copy inside
`backend/apps/adventure/seeds/**` is product content and stays in the seed data.
Before editing Adventure seeds, read
`docs/architecture/adventure-seeds.md`; do not move seed story copy to
`STRINGS.*`, and do not put reward/chest/SRS/runtime rules inside seed files.

## Where Code Goes

| Kind of change | Location |
|---|---|
| Business rules, authz, persistence, seeds | `backend/apps/**` |
| Adventure seed architecture | `docs/architecture/adventure-seeds.md` |
| Domain types | `frontend/packages/shared-core/src/types/**` |
| API services | `frontend/packages/shared-core/src/services/**` |
| Cross-platform state/flow/form logic | `frontend/packages/shared-core/src/hooks/**` |
| Validation/mappers/formatters shared by platforms | `frontend/packages/shared-core/src/**` |
| Strings | `frontend/packages/shared-core/src/constants/strings/**` |
| Tokens | `frontend/packages/shared-core/src/theme/**` and mirrored in `frontend/web/src/theme/globals.css` |
| Web render | `frontend/web/app/**`, `frontend/web/src/screens/**`, `frontend/web/src/components/**` |
| Mobile render | `frontend/mobile/app/**`, `frontend/mobile/src/screens/**`, `frontend/mobile/src/components/**` |
| Admin render/config | `frontend/admin/src/admin/**` |
| Legacy reference | `frontend-web/**` |

## Responsive Shell Contract

Logged-in learner screens must preserve navigation context unless the route is a focused internal flow.

Use these shell modes:

| Mode | Meaning | Examples |
|---|---|---|
| `default` | Normal app frame. Web desktop keeps sidebar/menu; web mobile keeps the app mobile chrome; Expo root screens keep tabs/header. | Home, adventure entry, study home, vocabulary, profile overview, history overview. |
| `immersive-mobile` | Keep web desktop sidebar/menu, but hide mobile web chrome and use a focused screen header/footer on web mobile and Expo mobile. | Edit profile, add/edit study area, edit routine, history detail/month drilldown, focused study detail flows. |
| `immersive-all` | Hide the normal app frame on every platform because the feature owns the whole experience. | Adventure runner, study/exercise runner, cinematic/transition flows, blocking onboarding/auth flows. |

Rules:

- Do not remove the desktop sidebar/menu from top-level learner routes.
- Do not make profile, history, study, vocabulary, home or adventure entry/list surfaces immersive on desktop.
- If a route needs `immersive-mobile` or `immersive-all`, document the route and reason in `docs/PARITY-AUDIT-EXECUTION.md`.
- Prefer central shell metadata in `frontend/web/src/components/layout/AppBoot/**` or the matching mobile route wrapper instead of per-screen shell hacks.

## Do Not

- Do not add new architecture to `frontend-web/`.
- Do not duplicate services, hooks or types between `frontend/web/` and `frontend/mobile/`.
- Do not fetch directly from components.
- Do not put domain state machines, reward logic, gates, validation, permissions, pricing or SRS logic inside render components.
- Do not use Next.js BFF/API routes to bypass or replace Django rules.
- Do not hardcode visible UI text.
- Do not create local label maps for visible copy.
- Do not put visible text inside configs, constants, JSX, CSS pseudo-content, alerts, placeholders, aria labels, table columns, buttons, empty states or errors unless it comes from `STRINGS.*`.
- Do not use Tailwind in `frontend/web/`.
- Do not use NativeWind/styled-components in `frontend/mobile/`.
- Do not put admin routes inside `frontend/web/`; admin belongs in `frontend/admin/`.
- Do not use Tailwind in `frontend/admin/`; use `--admin-*` variables.
- Do not delete `frontend-web/` until the audit says manual QA passed.

## String Contract

All visible UI text must live in `frontend/packages/shared-core/src/constants/strings/{pt-BR,en,de-DE}.ts`.

Use these namespaces:

| Surface | Namespace |
|---|---|
| User app shared text | `STRINGS.app`, `STRINGS.actions`, `STRINGS.nav`, etc. |
| Adventure | `STRINGS.adventure.*` |
| Auth/onboarding/profile/study/vocabulary | matching feature namespace |
| Admin | `STRINGS.admin.*` |

Rules:

- Add the same key to `pt-BR`, `en`, and `de-DE` before using it.
- Import `STRINGS` from `@linguaflow/shared-core`.
- Admin configs must store `STRINGS.admin.*` references, not literal labels.
- Do not add new visible text to only one locale.
- After editing strings, run shared-core typecheck and build.

## Required Validation

After shared-core changes:

```bat
cd frontend\frontend\packages\shared-core
npm run typecheck
npm run build
```

After web changes:

```bat
cd frontend\web
npm run typecheck
npm run build
```

After mobile changes:

```bat
cd frontend\mobile
npm run typecheck
```

After admin changes:

```bat
cd frontend\admin
npm run build
```

## Task Tracking

Every parity slice must update `docs/PARITY-AUDIT-EXECUTION.md` with:

- what changed
- web path
- mobile path
- shared-core hook/service used
- remaining gaps

## Current Migration Priority

1. Finish rich adventure runner parity.
2. Finish map, inventory, chest, hero and character interactions.
3. Finish guided study runner and scenario polish.
4. Finish profile edit and locale switching.
5. Run manual QA against seeded backend.
6. Only then remove `frontend-web/`.

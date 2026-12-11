# Admin Rebuild Architecture Handoff

Status: planning only. Await user approval before implementation.

## Executive Decision

The current React admin should be treated as a replaceable prototype. It should
not be incrementally polished into the final admin.

Approved target: rebuild `frontend/admin/src/admin/**` into a TemplateShared-quality
operations console while preserving backend/shared-core truth and useful admin
contracts.

## Current State

Current structure:

```txt
frontend/admin/src/
  App.tsx
  main.tsx
  admin/
    AdminApp.tsx
    apps/*/config.tsx
    ini/config/endpoints.ts
    shared/components/*
    shared/services/api.ts
    shared/types.ts
  styles/index.css
  types/admin.ts
```

Current backend source:

- `backend/apps/accounts/admin_api.py`
- `backend/config/urls.py`
- staff-only `AdminDashboardViewSet`

Current backend domains:

- `accounts`
- `goals`
- `learning`
- `progress`
- `adventure`

Current shared-core sources:

- `frontend/packages/shared-core/src/constants/strings/**`
- `frontend/packages/shared-core/src/services/**`
- `frontend/packages/shared-core/src/types/**`
- `frontend/packages/shared-core/src/theme/**`

## Preserve/Adapt

Preserve:

- `frontend/admin/package.json`
- `frontend/admin/vite.config.ts`
- `frontend/admin/tsconfig*.json`
- `frontend/admin/src/main.tsx`
- `frontend/admin/src/App.tsx`, if it remains a thin root wrapper
- `frontend/admin/src/admin/ini/config/endpoints.ts`, expanded
- `frontend/admin/src/admin/shared/services/api.ts`, split and strengthened
- `frontend/admin/src/types/admin.ts`, migrated into better module DTO files
- current backend endpoints and `IsAdminUser` guard

Adapt:

- Existing module configs can inform entity columns, but should not survive as
  the main page model.
- Current `Badge`, `DataTable`, `MetricCard`, `Panel` can inspire primitives,
  but should be replaced by a more complete shared admin component set.
- Current CSS variables are a useful start, but global CSS should become token
  definitions plus base reset, with CSS Modules for shell/pages.

Remove/Replace:

- `AdminApp.tsx` root orchestration.
- Local `activeKey` navigation.
- Generic `AdminAppPage`.
- Single table per module as the only experience.
- Monolithic global `.admin-*` styling as the primary implementation.
- Static financial table in `business-plan/config.tsx`.

## Target Structure

Use TypeScript equivalents of the template examples:

```txt
frontend/admin/src/admin/
  AdminApp.tsx
  routes/
    adminRoutes.tsx
    routeConfig.ts
  apps/
    command-center/
      CommandCenterPage.tsx
      CommandCenterPage.module.css
      useCommandCenterController.ts
    learners/
      config.ts
      pages/
        LearnersListPage.tsx
        LearnerDetailPage.tsx
      tabs/
        LearnerProfileTab.tsx
        LearnerGoalsTab.tsx
        LearnerProgressTab.tsx
        LearnerAdventureTab.tsx
        LearnerSystemTab.tsx
      hooks/
    study-areas/
    catalog/
    guided-study/
    adventure-content/
    reward-economy/
    progress/
    content-integrity/
    business-model/
      BusinessModelPage.tsx
      BusinessModelPage.module.css
      businessModel.config.ts
      businessModel.engine.ts
      useBusinessModelController.ts
      components/
    system-health/
  shared/
    layout/
      AdminShell/
      AdminSidebar/
      AdminTopBar/
      AdminBreadcrumbs/
    components/
      AdminTable/
      Badge/
      Button/
      Card/
      ConfirmDialog/
      EmptyState/
      Field/
      MetricCard/
      QuickInfo/
      Spinner/
      StatusChip/
      Tabs/
    hooks/
      useAdminAuth.ts
      useAdminListController.ts
      useAdminDetailController.ts
      useAdminPermissionGate.ts
      useAdminTransition.ts
    services/
      adminApiClient.ts
      adminDashboardApi.ts
    utils/
      format.ts
      routeHelpers.ts
  styles/
    tokens.css
    base.css
```

## Routing Model

Recommended routes:

```txt
/login
/
/learners
/learners/:id
/study-areas
/study-areas/:id
/catalog
/catalog/scenarios/:id
/guided-study
/guided-study/lessons/:id
/adventure
/adventure/phases/:id
/adventure/characters/:id
/adventure/items/:id
/rewards
/rewards/items/:id
/progress
/progress/:id
/integrity
/integrity/:id
/business-model
/system
/account
```

If `react-router-dom` is not installed, implementation can either install it or
use a small internal route-state adapter. Preferred long-term architecture is
real browser routes.

## Backend Contract

Use current read endpoints first:

```txt
GET /api/admin-dashboard/summary/
GET /api/admin-dashboard/users/
GET /api/admin-dashboard/goals/
GET /api/admin-dashboard/content/
GET /api/admin-dashboard/learning-detail/
GET /api/admin-dashboard/adventure/
GET /api/admin-dashboard/progress/
```

Do not fake writes. If a module needs create/edit/delete:

- render the planned action as disabled with a backend-missing reason; or
- add a documented backend endpoint in a later backend slice.

Future backend admin endpoints may be added only when Django owns the rule:

- content integrity checks;
- reward economy rollups;
- user support actions;
- goal correction actions;
- billing/subscription entities;
- audit logs.

## Permission Model

Minimum now:

- backend `IsAdminUser` protects all admin endpoints;
- frontend handles unauthorized state when 403 occurs;
- login must not assume admin rights until a protected endpoint succeeds.

Target:

- backend eventually returns `capabilities` or per-module permissions;
- UI shows/hides or disables actions based on backend-confirmed capabilities;
- destructive actions always require `ConfirmDialog`;
- high-risk actions use warning context before confirm.

Do not infer capabilities from local role strings in JSX.

## State And Controllers

Root shell owns:

- sidebar collapsed/drawer state;
- account menu state;
- global search query;
- current route context;
- auth/session state.

Controllers own:

- loading, error, empty state;
- fetch/retry;
- filters, sorting, search;
- selected rows;
- form draft and dirty state;
- save/delete confirmations;
- transition screens after meaningful operational handoffs.

Render components own:

- JSX layout;
- CSS module classes;
- UI-only open/closed state for local controls when not shared.

## String Contract

All visible copy must be added to:

- `frontend/packages/shared-core/src/constants/strings/pt-BR.ts`
- `frontend/packages/shared-core/src/constants/strings/en.ts`
- `frontend/packages/shared-core/src/constants/strings/de-DE.ts`

Use namespaces under `STRINGS.admin.*`, for example:

- `STRINGS.admin.layout.*`
- `STRINGS.admin.common.*`
- `STRINGS.admin.commandCenter.*`
- `STRINGS.admin.learners.*`
- `STRINGS.admin.studyAreas.*`
- `STRINGS.admin.catalog.*`
- `STRINGS.admin.guidedStudy.*`
- `STRINGS.admin.adventureOps.*`
- `STRINGS.admin.rewardEconomy.*`
- `STRINGS.admin.progressOps.*`
- `STRINGS.admin.contentIntegrity.*`
- `STRINGS.admin.businessModel.*`
- `STRINGS.admin.systemHealth.*`
- `STRINGS.admin.states.*`
- `STRINGS.admin.permissions.*`

Admin configs must store string references/values from `STRINGS.admin.*`, not
literal visible labels.

## Design System

Global CSS should define:

- `--admin-*` color tokens;
- spacing, radius, font size, shadow and transition tokens;
- base body/reset styles only.

CSS Modules should define:

- shell layout;
- sidebar behavior;
- topbar;
- breadcrumbs;
- list pages;
- detail pages;
- tabs;
- modals;
- business model sheet.

No Tailwind. No one-off inline styles. No fixed colors in JSX.

## Implementation Strategy

Use a replace-with-compatibility approach:

1. Keep current `frontend/admin/src/types/admin.ts` and API service during first pass.
2. Add new shell/routes/components/controllers beside current files.
3. Move `AdminApp.tsx` to render new router/shell.
4. Port dashboard and one module first to prove structure.
5. Port remaining modules.
6. Replace old generic configs and components after new pages cover them.
7. Run build/typecheck after each major slice.

Do not delete all old files at the start. Delete only after their replacement
compiles and is wired.

## Files Likely Changed

Likely changed:

- `frontend/admin/src/admin/AdminApp.tsx`
- `frontend/admin/src/App.tsx`
- `frontend/admin/src/styles/index.css`
- `frontend/admin/src/admin/shared/services/api.ts`
- `frontend/admin/src/admin/ini/config/endpoints.ts`
- `frontend/admin/src/types/admin.ts`
- `frontend/packages/shared-core/src/constants/strings/{pt-BR,en,de-DE}.ts`
- `docs/ADMIN-SPEC.md`
- `docs/architecture/admin.md`
- `docs/PARITY-AUDIT-EXECUTION.md`

Likely removed after replacement:

- `frontend/admin/src/admin/apps/*/config.tsx` as flat-only modules
- `frontend/admin/src/admin/shared/components/DataTable.tsx`
- `frontend/admin/src/admin/shared/components/MetricCard.tsx`
- `frontend/admin/src/admin/shared/components/Panel.tsx`
- `frontend/admin/src/admin/shared/types.ts` if superseded by route/module contracts

Likely created:

- `frontend/admin/src/admin/routes/**`
- `frontend/admin/src/admin/shared/layout/**`
- `frontend/admin/src/admin/shared/hooks/**`
- `frontend/admin/src/admin/shared/components/AdminTable/**`
- `frontend/admin/src/admin/shared/components/ConfirmDialog/**`
- `frontend/admin/src/admin/shared/components/EmptyState/**`
- `frontend/admin/src/admin/shared/components/Tabs/**`
- `frontend/admin/src/admin/apps/*/pages/**`
- `frontend/admin/src/admin/apps/*/tabs/**`
- `frontend/admin/src/admin/apps/*/hooks/**`
- `frontend/admin/src/admin/apps/business-model/**`

## Risks Of Deleting Everything Directly

- Losing working JWT login and token storage details.
- Losing endpoint paths and DTO knowledge.
- Losing build-stable TypeScript contracts.
- Recreating generic modules that do not map to LinguaFlow.
- Accidentally introducing fake write actions unsupported by Django.
- Breaking `STRINGS.admin.*` coverage across three locales.
- Creating route dependencies without updating package dependencies.
- Replacing a small but working admin with a large incomplete scaffold.

Mitigation:

- preserve contracts first;
- introduce new architecture beside old code;
- swap root after first module proves the pattern;
- delete old files only after replacement builds;
- document all backend gaps as planned, not mocked.

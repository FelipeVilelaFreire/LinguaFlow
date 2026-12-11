# Admin Rebuild Product Spec

Status: planning only. Do not implement until approved.

## Goal

Rebuild the React admin as a LinguaFlow command center, using
`_TEMPLATESHARED/setup/frontend-admin` as the quality reference.

This is not a visual cleanup of the current admin. The current admin is a useful
data spike, but it is the wrong product experience and the wrong long-term
organization.

## Non-Goals

- Do not restart `backend/`, `frontend/packages/shared-core/`, `frontend/web/` or `frontend/mobile/`.
- Do not replace Django business rules with admin frontend logic.
- Do not invent fake backend writes or billing rules.
- Do not build generic admin modules such as random `settings` pages unless
  they map to real LinguaFlow operations.
- Do not implement this rebuild from this document until the user approves.

## Sources Read

- `AGENTS.md`
- `CODEX.md`
- `docs/ADMIN-SPEC.md`
- `docs/architecture/admin.md`
- `docs/PARITY-AUDIT-EXECUTION.md`
- `_TEMPLATESHARED/setup/frontend-admin/README.md`
- `_TEMPLATESHARED/setup/frontend-admin/ADMIN-REFERENCE-IMPLEMENTATION.md`
- `_TEMPLATESHARED/setup/frontend-admin/ADMIN-PERMISSIONS-MODALS-TRANSITIONS.md`
- `_TEMPLATESHARED/setup/frontend-admin/ADMIN-VISUAL-QUALITY-CHECKLIST.md`
- `_TEMPLATESHARED/setup/frontend-admin/examples/**`

Not present in this repo:

- `docs/AGENT_DOC_ROUTER.md`
- `docs/FEATURE_IMPLEMENTATION_WORKFLOW.md`

## Current Admin Diagnosis

The current admin has some valuable contracts but the experience is too shallow.

What works:

- Vite/React/TypeScript app exists under `admin/`.
- JWT login reads the real backend auth endpoint.
- Staff-only backend endpoints exist under `/api/admin-dashboard/**`.
- TypeScript DTOs exist for summary, users, goals, content, learning,
  adventure and progress.
- Existing admin configs show the intended product domains.
- Existing build passes after recent string/shared-core alignment.

What is wrong structurally:

- `AdminApp.tsx` owns too much: auth, shell, data loading, navigation, page
  rendering, search and logout.
- Navigation is local state, not route-based. There are no list/detail URLs.
- There is no real admin route model, breadcrumbs, account page, or protected
  nested shell.
- Every module is flattened into one generic table plus optional metrics.
- There are no detail pages, entity identity headers, tabs, related records,
  audit/system panels or edit flows.
- There are no controller hooks per workflow. Data orchestration lives inside
  the root component.
- Permission handling is coarse: authenticated token plus backend endpoint
  failure. There are no capability flags, disabled reasons or per-action gates.
- Loading/error/empty states exist only at a generic table/error level.
- There are no confirm/warning modals for destructive or operational actions.
- The financial/business model is a static scenario table, not a real decision
  model with config, engine, editable assumptions and scenario modals.
- CSS is global and monolithic. Template quality expects dedicated shell/page
  modules and token-based admin primitives.
- The admin does not yet feel like an operations console for a language RPG
  product; it feels like a compact database summary.

## Preserve

Preserve these as useful contracts or references:

- `frontend/admin/package.json`, Vite config, TypeScript config and app entry wiring.
- JWT token names if no better migration is required.
- `frontend/admin/src/admin/ini/config/endpoints.ts`, expanded as needed.
- `frontend/admin/src/admin/shared/services/api.ts`, but split into an admin API client
  and domain-specific methods/controllers.
- `frontend/admin/src/types/admin.ts`, but reorganize into module DTO files when the
  rebuild starts.
- Existing backend read endpoints:
  - `GET /api/admin-dashboard/summary/`
  - `GET /api/admin-dashboard/users/`
  - `GET /api/admin-dashboard/goals/`
  - `GET /api/admin-dashboard/content/`
  - `GET /api/admin-dashboard/learning-detail/`
  - `GET /api/admin-dashboard/adventure/`
  - `GET /api/admin-dashboard/progress/`
- Existing `STRINGS.admin.*` namespace, expanded in all locales.
- The current module list as a rough domain inventory, not as final UX.

## Rebuild

Rebuild these areas:

- `frontend/admin/src/admin/AdminApp.tsx`
- `frontend/admin/src/admin/apps/**`
- `frontend/admin/src/admin/shared/components/**`
- `frontend/admin/src/admin/shared/layout/**`
- `frontend/admin/src/admin/shared/hooks/**`
- `frontend/admin/src/admin/shared/services/**`
- `frontend/admin/src/styles/**`

Target experience:

- Dedicated login and protected shell.
- Fixed/collapsible sidebar on desktop, mobile drawer/backdrop on narrow views.
- Topbar with search slot, refresh/status, account menu and admin context.
- Breadcrumbs for every nested screen.
- Route-backed modules, list pages and detail pages.
- Module configs that define entity labels, routes, permissions, fields, table
  columns, filters, detail tabs, quick info and modals.
- Controller hooks for list/detail/create/edit/decision-model flows.
- Loading, empty, error and unauthorized states per page.
- Confirmation modals for destructive or high-risk actions.
- CSS Modules per shell/page/component where practical; global CSS only for
  tokens/base reset.

## Remove Or Replace

Likely remove/replace during implementation:

- Single-root state navigation inside `AdminApp.tsx`.
- Generic `AdminAppPage` as the only page renderer.
- Generic one-table-per-module experience.
- Global-only `.admin-*` CSS as the main styling mechanism.
- Static business plan table embedded directly in `config.tsx`.
- Hardcoded route-less module switching.

Do not remove useful DTOs/endpoints until replacements are in place.

## Product Modules

The admin modules must reflect LinguaFlow itself:

1. Command Center
2. Learners
3. Study Areas
4. Learning Catalog
5. Guided Study
6. Adventure Content
7. Reward Economy
8. Learner Progress
9. Content Integrity
10. Business Model
11. System And Admin Health

## Module Requirements

### Command Center

Purpose: first screen for daily operation.

- Dashboard: KPIs, content health, learner health, adventure readiness, reward
  economy summary, recent progress, system/API status.
- List: not required; dashboard module is a dashboard-first surface.
- Detail: drilldowns should route into the relevant module.
- Tabs: operations, content health, learner health, system.
- Forms: none until backend supports operational settings.
- Modals: refresh failure details, data source explanations.
- Permissions: read staff dashboard.
- Strings: `STRINGS.admin.commandCenter.*`.

### Learners

Purpose: inspect real accounts and support issues.

- Dashboard: new users, active users, staff users, inactive users.
- List: users with search, role/status filters, joined date, goal count,
  completion count.
- Detail: identity, account status, study areas, completions, SRS/favorites,
  adventure progress summary.
- Tabs: profile, goals, progress, adventure, system.
- Forms: no user mutation until backend exposes safe admin actions.
- Modals: suspend/reactivate/reset password only after backend endpoints exist.
- Permissions: backend staff read; future per-action capabilities for role
  changes and support actions.
- Strings: `STRINGS.admin.learners.*`.

### Study Areas

Purpose: inspect user language goals and routines.

- Dashboard: active goals, total goals, average streak, language pairs.
- List: goals with source/target language, level path, routine, phrase progress,
  lesson progress and active state.
- Detail: routine, language path, phrase/lesson progress, linked user, history.
- Tabs: overview, routine, progress, linked content, system.
- Forms: later edit routine only if backend admin endpoint exists.
- Modals: activate/deactivate goal only with backend support.
- Permissions: read goals; future goal management capabilities.
- Strings: `STRINGS.admin.studyAreas.*`.

### Learning Catalog

Purpose: inspect language/scenario/phrase coverage.

- Dashboard: languages, scenarios, phrases, lesson count, phrase counts by pair.
- List: scenarios and phrase groups.
- Detail: scenario identity, lessons, phrases, difficulty distribution.
- Tabs: overview, lessons, phrases, coverage, system.
- Forms: future content editing/import if backend supports it.
- Modals: import/seed warnings, content gap explanations.
- Permissions: read content; future content edit/publish/import permissions.
- Strings: `STRINGS.admin.catalog.*`.

### Guided Study

Purpose: inspect modules, lessons, study days and study parity.

- Dashboard: modules, lessons, study days, video/content readiness.
- List: lessons and study days with module/scenario/day/phrase counts.
- Detail: lesson identity, objective, phrases, study day status, scenario.
- Tabs: overview, phrases, study days, parity, system.
- Forms: future lesson metadata editing only through backend endpoints.
- Modals: parity warnings for missing phrase/study-day coverage.
- Permissions: read study content; future content edit capabilities.
- Strings: `STRINGS.admin.guidedStudy.*`.

### Adventure Content

Purpose: inspect the RPG domain: chapters, phases, sections, characters, skills
and items.

- Dashboard: chapters, phases, sections, characters, skills, items, chest phase
  count.
- List: phases by language/chapter with type, section count, chest tier and
  phrase count; secondary views for characters, skills and items.
- Detail: phase/chapter/detail pages with section steps, linked scenario,
  characters, skills, items and reward data.
- Tabs: overview, sections, narrative, rewards, linked study, system.
- Forms: future content editing/import only if backend supports it.
- Modals: content integrity findings, missing linked scenario, chest/reward
  warnings.
- Permissions: read adventure; future content edit/import/publish.
- Strings: `STRINGS.admin.adventureOps.*`.

### Reward Economy

Purpose: inspect chests, inventory, item tags, skill mastery and balance.

- Dashboard: user chests, inventory items, skill mastery, section progress,
  rarity distribution.
- List: items, item tags, skill links, source phases and user reward counts.
- Detail: item identity, rarity/action/tag, skill source, phase source, user
  usage summary when backend exposes it.
- Tabs: overview, chests, items, skills, user state, system.
- Forms: none until backend reward admin endpoints exist.
- Modals: balance warnings, missing tag/skill/source-phase warnings.
- Permissions: read reward economy; future reward correction capabilities.
- Strings: `STRINGS.admin.rewardEconomy.*`.

### Learner Progress

Purpose: inspect study completions, SRS, favorites, word mastery and streaks.

- Dashboard: completions, SRS entries, favorites, word mastery, streaks.
- List: progress entries with user, phrase, status, correct/incorrect count and
  review due date.
- Detail: progress entry detail and user rollup if backend exposes enough data.
- Tabs: SRS, completions, favorites, word mastery, streaks.
- Forms: future manual correction only through backend permissioned actions.
- Modals: reset/correction warnings only after backend actions exist.
- Permissions: read progress; future correction capabilities.
- Strings: `STRINGS.admin.progressOps.*`.

### Content Integrity

Purpose: make product gaps visible before QA.

- Dashboard: language coverage, study/adventure parity, missing scenarios,
  sections without steps, phases without rewards, phrases without linked study.
- List: integrity findings, severity, affected module, owner and status.
- Detail: finding explanation, linked records, recommended fix path.
- Tabs: adventure, guided study, vocabulary, reward economy, seeds.
- Forms: no direct fixes until backend validation/import endpoints exist.
- Modals: severity explanation, re-run check confirmation.
- Permissions: read admin dashboard; future content validation action.
- Strings: `STRINGS.admin.contentIntegrity.*`.

### Business Model

Purpose: first-class decision model for pricing, costs, conversion, runway and
validation.

- Dashboard: MRR, net monthly, runway, CAC, LTV, payback, gross margin.
- List: not required; this is a model surface.
- Detail: scenario sheet and assumptions panels.
- Tabs: revenue, acquisition, infrastructure, capital, scenarios.
- Forms: editable assumptions stored locally with a versioned key until backend
  finance models exist.
- Modals: scenario selection, assumptions editor, reset/export confirmation.
- Permissions: read strategy; future finance permissions.
- Strings: `STRINGS.admin.businessModel.*`.

### System And Admin Health

Purpose: inspect backend app map, endpoint maturity and admin operational risk.

- Dashboard: endpoint status, API base URL, current auth/session state, backend
  modules, planned gaps.
- List: Django apps/endpoints with connected/planned/missing status.
- Detail: endpoint/module detail, source file, permissions, data shape.
- Tabs: apps, endpoints, permissions, frontend contracts, system.
- Forms: none.
- Modals: logout, token/session expiry, endpoint failure details.
- Permissions: staff read.
- Strings: `STRINGS.admin.systemHealth.*`.

## Success Criteria

- Admin has route-backed shell/list/detail patterns, not local tab switching.
- Every real module maps to current backend/shared-core product domains.
- All visible copy comes from `STRINGS.admin.*`.
- Backend remains authoritative for permissions and data truth.
- Dashboard and module pages work with current read endpoints.
- Missing write capabilities are presented as planned gaps, not fake controls.
- `cd frontend\admin && npm run build` passes.
- Shared-core typecheck/build pass after string edits.

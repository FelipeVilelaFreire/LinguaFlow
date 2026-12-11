# Admin Rebuild Implementation Checklist

Status: planning only. Do not execute until user approves.

## Gate 0 - Approval

- [ ] User explicitly approves implementation.
- [ ] Confirm whether to add `react-router-dom` or use internal route state.
- [ ] Confirm whether current untracked `_TEMPLATESHARED/` should remain local
  reference only or be committed separately.
- [ ] Confirm whether previous incremental admin changes should be kept as
  stepping stones or replaced during the rebuild.

## Gate 1 - Baseline Safety

- [ ] Run `git status --short`.
- [ ] Record current admin files before replacement.
- [ ] Run `cd frontend\admin && npm run build`.
- [ ] Confirm `frontend/packages/shared-core` builds if strings were changed.
- [ ] Do not delete current admin files before the new shell compiles.

## Gate 2 - Strings And Tokens

- [ ] Create/expand `STRINGS.admin.layout.*`.
- [ ] Create/expand `STRINGS.admin.common.*`.
- [ ] Create/expand `STRINGS.admin.states.*`.
- [ ] Create/expand `STRINGS.admin.permissions.*`.
- [ ] Create module namespaces:
  - [ ] `commandCenter`
  - [ ] `learners`
  - [ ] `studyAreas`
  - [ ] `catalog`
  - [ ] `guidedStudy`
  - [ ] `adventureOps`
  - [ ] `rewardEconomy`
  - [ ] `progressOps`
  - [ ] `contentIntegrity`
  - [ ] `businessModel`
  - [ ] `systemHealth`
- [ ] Add every key to `pt-BR`, `en`, and `de-DE`.
- [ ] Move admin global CSS toward token/base-only files.

## Gate 3 - Core Admin Shell

- [ ] Implement protected admin root.
- [ ] Implement login route/screen using current JWT endpoint.
- [ ] Implement `AdminShell`.
- [ ] Implement `AdminSidebar` with grouped navigation:
  - [ ] Overview
  - [ ] Operations
  - [ ] Content
  - [ ] Economy
  - [ ] Strategy
  - [ ] System
- [ ] Implement sidebar collapsed state.
- [ ] Implement mobile drawer/backdrop.
- [ ] Implement `AdminTopBar` with search/status/account/logout slots.
- [ ] Implement `AdminBreadcrumbs`.
- [ ] Implement account/profile screen shell.
- [ ] Add loading/error/unauthorized shell states.

## Gate 4 - Shared Components And Controllers

- [ ] `Button`
- [ ] `Badge`/`StatusChip`
- [ ] `Card`
- [ ] `MetricCard`
- [ ] `AdminTable`
- [ ] `EmptyState`
- [ ] `Spinner`
- [ ] `ConfirmDialog`
- [ ] `Tabs`
- [ ] `QuickInfo`
- [ ] `Field`
- [ ] `useAdminAuth`
- [ ] `useAdminListController`
- [ ] `useAdminDetailController`
- [ ] `useAdminPermissionGate`
- [ ] `useAdminTransition`
- [ ] `adminApiClient`
- [ ] `adminDashboardApi`

## Gate 5 - Command Center

- [ ] Route `/`.
- [ ] Real KPIs from current admin endpoints.
- [ ] Content health panel.
- [ ] Learner health panel.
- [ ] Adventure readiness panel.
- [ ] Reward economy panel.
- [ ] API/system status panel.
- [ ] Empty/loading/error states.

## Gate 6 - Learners

- [ ] Route `/learners`.
- [ ] Route `/learners/:id`.
- [ ] List page with search/filter/sort.
- [ ] Detail identity header.
- [ ] Tabs: profile, goals, progress, adventure, system.
- [ ] Unsupported write actions disabled or omitted.
- [ ] Permission/unauthorized state.

## Gate 7 - Study Areas

- [ ] Route `/study-areas`.
- [ ] Route `/study-areas/:id`.
- [ ] List page with language path, routine and progress.
- [ ] Detail with routine and linked user/content/progress.
- [ ] Tabs: overview, routine, progress, linked content, system.

## Gate 8 - Catalog And Guided Study

- [ ] Route `/catalog`.
- [ ] Route `/catalog/scenarios/:id`.
- [ ] Route `/guided-study`.
- [ ] Route `/guided-study/lessons/:id`.
- [ ] Catalog dashboard/list/detail.
- [ ] Guided study lesson/study-day list/detail.
- [ ] Coverage/parity panels.
- [ ] Missing content warnings.

## Gate 9 - Adventure And Rewards

- [ ] Route `/adventure`.
- [ ] Route `/adventure/phases/:id`.
- [ ] Route `/adventure/characters/:id`.
- [ ] Route `/adventure/items/:id`.
- [ ] Route `/rewards`.
- [ ] Route `/rewards/items/:id`.
- [ ] Adventure dashboard/list/detail/tabs.
- [ ] Reward economy dashboard/list/detail/tabs.
- [ ] Chest/item/skill integrity warnings.
- [ ] No fake reward corrections without backend action.

## Gate 10 - Progress And Integrity

- [ ] Route `/progress`.
- [ ] Route `/progress/:id`.
- [ ] Route `/integrity`.
- [ ] Route `/integrity/:id`.
- [ ] Progress list/detail/tabs.
- [ ] Integrity findings generated from current read data.
- [ ] Severity chips and linked records.
- [ ] Re-run check action only if backed by real logic, otherwise documented.

## Gate 11 - Business Model

- [ ] Route `/business-model`.
- [ ] Split config, engine, controller and UI.
- [ ] Scenario presets.
- [ ] Editable assumptions modal.
- [ ] Spreadsheet-like projection table.
- [ ] KPI cards: MRR, net monthly, runway, CAC, LTV, payback, gross margin.
- [ ] Local versioned persistence.
- [ ] Clear copy that billing is projection-only until Django billing exists.

## Gate 12 - System Health

- [ ] Route `/system`.
- [ ] Endpoint/app status list.
- [ ] Module detail sections.
- [ ] Permission/audit gap documentation.
- [ ] API failure modal/details.

## Gate 13 - Removal Of Old Admin

Only after replacement pages compile:

- [ ] Remove old flat app configs or convert them into new module configs.
- [ ] Remove old generic `AdminAppPage`.
- [ ] Remove obsolete global CSS classes.
- [ ] Remove obsolete components superseded by shared components.
- [ ] Keep endpoint/type contracts that still serve the new admin.

## Gate 14 - Validation

- [ ] `cd frontend\frontend\packages\shared-core && npm run typecheck`
- [ ] `cd frontend\frontend\packages\shared-core && npm run build`
- [ ] `cd frontend\admin && npm run build`
- [ ] Static check for visible hardcoded admin copy.
- [ ] Static check for fixed colors outside token files.
- [ ] Manual review of:
  - [ ] login
  - [ ] shell/sidebar collapsed
  - [ ] mobile drawer
  - [ ] command center
  - [ ] one list page
  - [ ] one detail page
  - [ ] business model
  - [ ] error/empty/loading state

## Stop Conditions

Stop and ask before continuing if:

- backend data is insufficient for a promised admin workflow;
- a write action would require inventing business rules in React;
- adding a package is required and package install fails;
- string coverage across all locales becomes ambiguous;
- old admin deletion would remove the only working auth/API contract.

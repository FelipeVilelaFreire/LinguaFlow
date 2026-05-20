# Admin Reference Implementation

This reference distills the current HobbyMap admin pattern into a reusable
template standard. It should guide generated admin apps without copying
HobbyMap-specific product logic.

## Source Pattern

The reference comes from these HobbyMap concepts:

- modular admin apps by entity;
- `config.jsx` per entity;
- shared `ListPage`;
- shared `DetailPage`;
- shared `TabsView`;
- entity-specific tabs;
- sidebar/topbar protected shell.

For new projects, keep the architecture and UX pattern, but remove
domain-specific branches, fixed colors, hardcoded labels, and direct product
rules in render components.

## Entity App Contract

```text
apps/{entity}/
  config.jsx
  constants.js
  pages/
    {Entity}List.jsx
    {Entity}Detail.jsx
    {Entity}Add.jsx
    index.js
  tabs/
    InfoTab/
      InfoTab.jsx
      InfoTab.module.css
    RelationshipsTab/
    ModerationTab/
    SystemTab/
    index.js
  components/
  hooks/
```

## Shell Contract

```text
shared/layout/AdminShell/
  AdminShell.jsx
  AdminShell.module.css
shared/layout/AdminSidebar/
  AdminSidebarMenu.jsx
  AdminSidebarMenu.module.css
shared/layout/AdminTopBar/
  AdminTopBar.jsx
  AdminTopBar.module.css
shared/layout/AdminBreadcrumbs/
  AdminBreadcrumbs.jsx
  AdminBreadcrumbs.module.css
```

The shell is responsible for navigation and orientation only. Entity rules stay
in backend/shared-core and entity-specific view models/configs.

### Sidebar Design

The sidebar should follow this structure:

- full-height fixed rail on desktop;
- brand header with logo/mark and wordmark;
- grouped navigation sections;
- active item based on route;
- icon plus label when expanded;
- icon-only with accessible `title`/`aria-label` when collapsed;
- collapse control in the footer;
- custom scrollbar;
- mobile slide-in drawer with backdrop controlled by `AdminShell`.

Group labels must describe operational phases, not internal folder names.

### Topbar Design

The topbar should include:

- sidebar toggle;
- global admin search when defined by `ADMIN-SPEC.md`;
- notification/review queue entry when relevant;
- theme and language controls when the product supports them;
- help/docs shortcut when useful;
- account menu with avatar or initials, role, profile link, and logout.

Avatar and brand images should use real assets when available. Fallbacks are
initials, compact icons, or project mark placeholders.

## Config Contract

Each entity config defines:

- `entity`;
- `title`;
- `singularTitle`;
- `icon`;
- `apiEndpoint`;
- `listParams` if needed;
- `tableColumns`;
- `filters`;
- `formFields`;
- `quickInfo`;
- `detailTabs`;
- `getStatusBadges`;
- optional `permissions`.

All visible labels come from `STRINGS.admin.{module}` or
`STRINGS.admin.common`.

## List Behavior

- Header shows icon, title, count, and primary action.
- Filter card contains search and filters.
- Table rows are clickable and navigate to detail.
- The actions column uses icon buttons.
- Delete/bulk delete use confirmation dialogs.
- Empty state offers the primary create action when allowed.
- Loading and error states are visible in the content area.

## Detail Behavior

- Back button returns to the entity list.
- Identity header shows image/avatar/icon when relevant.
- Title uses the entity display name and stable ID metadata.
- Status badges appear below identity.
- Quick info cards link to tabs when useful.
- Edit mode keeps the same tab structure as view mode.
- Save submits one mapped payload through the admin service.
- After save, refresh detail data from backend.
- Delete requires confirmation and returns to list after success.

## Tabs

Use operational categories, not random field buckets:

- `Info`: identity, contact, public-facing basics.
- `Relationships`: owners, memberships, linked records.
- `Commercial`: pricing, plans, orders, payments when relevant.
- `Media`: uploads, gallery, attachments.
- `Moderation`: review state, flags, reports, verification.
- `Metrics`: usage, activity, outcomes.
- `System`: IDs, timestamps, audit history, technical metadata.

Tabs can be hidden with `shouldShowTab(data)` when a tab is not relevant for
the current record.

## What Not To Copy From Existing Projects

- Domain-specific image upload switch statements in generic shells.
- Direct browser-native alert API for production admin feedback.
- Hardcoded visible strings.
- Inline static styles.
- Fixed palette values in JSX.
- Product-rule decisions in React components.
- One-off row buttons that do not navigate correctly.

## Required Examples

Use the files in `examples/` as the implementation starting point:

- `useAdminListController.example.js`
- `useAdminDetailController.example.js`
- `useAdminCreateController.example.js`
- `useAdminDashboardController.example.js`
- `useAdminAccountProfileController.example.js`
- `useAdminPermissionGate.example.js`
- `useAdminTransitionController.example.js`
- `adminPermissionHelpers.example.js`
- `AdminShell.example.jsx`
- `AdminSidebarMenu.example.jsx`
- `AdminSidebarMenu.module.css`
- `AdminTopBar.example.jsx`
- `AdminTopBar.module.css`
- `AdminDashboard.example.jsx`
- `AdminDashboard.module.css`
- `AdminAccountProfile.example.jsx`
- `AdminAccountProfile.module.css`
- `AdminEntityConfig.example.jsx`
- `AdminListPage.example.jsx`
- `AdminListPage.module.css`
- `AdminDetailPage.example.jsx`
- `AdminDetailPage.module.css`
- `AdminTabsView.example.jsx`
- `AdminTabsView.module.css`
- `AdminFormPage.example.jsx`
- `AdminFormPage.module.css`
- `AdminWarningDialog.example.jsx`
- `AdminWarningDialog.module.css`
- `AdminTransitionScreen.example.jsx`
- `AdminTransitionScreen.module.css`
- `adminApi.example.js`
- `AdminStrings.example.ts`
- `AdminInfoTab.example.jsx`

Use `examples/decision-model/` for non-CRUD admin tools such as financial
models, strategic planning, scenario simulators, and spreadsheet-like decision
consoles. Keep scenario state, assumptions, projections, and format helpers in
the decision-model controller hook, with the JSX focused on rendering the sheet,
cards, and panels.

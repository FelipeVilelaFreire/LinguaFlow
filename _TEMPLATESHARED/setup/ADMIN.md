# Admin Standard

Admin must feel like a real operations console, not a placeholder.

## Auth

Admin has its own login screen, but uses the same backend auth endpoints.

Rules:

- login through backend `/users/login/`;
- store token through shared-core storage adapter;
- fetch `/users/me/`;
- allow only `admin` for full admin;
- allow `organization_admin` only if project blueprint defines limited organization admin features;
- deny all other roles.
- admin create-user/reset-password forms follow the shared password checklist
  and confirm-password validation.

Backend must enforce admin permissions on admin endpoints.

## Required Admin Layout

Admin app must include:

- login page;
- brand/logo on login and sidebar/topbar;
- protected shell;
- left sidebar;
- topbar with search, theme toggle, language selector, account menu;
- breadcrumb or page context;
- responsive collapsed navigation;
- logout.
- calm, dense, low-noise visual hierarchy.

Admin base shells should follow `COMPONENT-SHELL-BLUEPRINTS.md`:

- `AdminShell`;
- `AdminEntityShell`;
- `AdminFormShell`.

For implementation examples, read:

- `frontend-admin/README.md`;
- `frontend-admin/ADMIN-REFERENCE-IMPLEMENTATION.md`;
- `frontend-admin/ADMIN-VISUAL-QUALITY-CHECKLIST.md`;
- `frontend-admin/examples/AdminShell.example.jsx`;
- `frontend-admin/examples/AdminSidebarMenu.example.jsx`;
- `frontend-admin/examples/AdminSidebarMenu.module.css`;
- `frontend-admin/examples/AdminTopBar.example.jsx`;
- `frontend-admin/examples/AdminEntityConfig.example.jsx`;
- `frontend-admin/examples/AdminListPage.example.jsx`;
- `frontend-admin/examples/AdminDetailPage.example.jsx`;
- `frontend-admin/examples/AdminTabsView.example.jsx`;
- `frontend-admin/examples/AdminDashboard.example.jsx`;
- `frontend-admin/examples/AdminFormPage.example.jsx`;
- `frontend-admin/examples/adminApi.example.js`;
- `frontend-admin/examples/decision-model/AdminDecisionModel.README.md`.

## Required Admin Pages

For YoungTalent:

- dashboard;
- users;
- athletes;
- professionals;
- organizations;
- verification;
- moderation;
- media;
- posts/feed;
- marketplace services;
- marketplace orders;
- reports;
- shortlists;
- taxonomy;
- audit/history;
- trash/recovery where backend supports soft delete.

## Page Pattern

Every admin list page must include:

- page header;
- primary action if allowed;
- search;
- filters;
- status chips;
- table with realistic columns;
- row actions;
- row click navigation to the detail route;
- empty state;
- loading state;
- error state.

Every admin detail page must include:

- identity header;
- status controls;
- metadata;
- tabs or sections;
- audit trail;
- related records;
- destructive actions behind confirmation.

Admin create/edit/reset-password flows that open on mobile viewport must use
BottomModal/bottom-sheet behavior unless the dialog is a short warning or
confirmation.

When an admin edits an entity that users can see publicly, the form should align
with the public/detail sections and field names. Admin-only technical metadata
may live in separate tabs.

## Admin Dashboard

Admin dashboard must include:

- operational metrics;
- pending verification queue;
- moderation queue;
- marketplace order snapshot;
- recent audit activity;
- user growth/activity cards;
- alerts for incomplete setup.

## Strategic Admin Tools

Some admin screens are core decision tools rather than CRUD pages: financial
models, pricing calculators, capacity planners, runway tools, marketplace
simulators, and operational scorecards.

These screens must follow the decision-model pattern:

- constants and presets in `*.config.js`;
- pure calculations in `*.engine.js`;
- React page renders only UI/state/modals;
- every visible label in `STRINGS.admin.*`;
- assumptions editable through explicit controls;
- spreadsheet-like tables grouped by business meaning;
- scenario presets and versioned local persistence;
- documented source for every number.

## Visual Requirement

Admin must look distinct from the public app:

- denser information architecture;
- utilitarian but polished;
- tables and side panels;
- compact cards;
- no landing-page hero treatment.
- no loose "Ver detalhe" / "View details" primary row buttons. Detail
  navigation belongs to row click and clear icon actions.

## Project-Specific Admin Spec

For new projects, create `docs/ADMIN-SPEC.md` from
`ADMIN-SPEC-TEMPLATE.md` before implementation. It must define:

- admin roles and access boundaries;
- dashboard metrics;
- navigation groups;
- list/detail pages;
- filters, actions, bulk actions, and destructive confirmations;
- audit/history expectations;
- seeded first-run data.

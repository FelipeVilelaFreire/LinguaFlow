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

## Visual Requirement

Admin must look distinct from the public app:

- denser information architecture;
- utilitarian but polished;
- tables and side panels;
- compact cards;
- no landing-page hero treatment.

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

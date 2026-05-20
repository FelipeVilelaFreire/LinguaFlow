# Frontend Admin Template

Admin is an operations console. It must be dense, calm, navigable, and useful
on first run. It is not a marketing site and not a generic CRUD placeholder.

## Canonical Documents

- `../ADMIN.md`
- `../ADMIN-SPEC-TEMPLATE.md`
- `ADMIN-REFERENCE-IMPLEMENTATION.md`
- `ADMIN-PERMISSIONS-MODALS-TRANSITIONS.md`
- `ADMIN-VISUAL-QUALITY-CHECKLIST.md`
- `examples/`
- `../I18N.md`
- `../THEME.md`
- `../TEMPLATE-QUALITY-GATE.md`

## Required Admin Structure

```text
frontend-admin/
  src/
    admin/
      AdminApp.jsx
      routes/
      apps/
        dashboard/
        auth/
        {entity}/
          config.jsx
          constants.js
          pages/
          tabs/
          components/
          hooks/
      shared/
        layout/
          AdminShell/
          AdminSidebar/
          AdminTopBar/
          AdminBreadcrumbs/
        components/
        services/
        hooks/
        i18n/
      styles/
```

Use local folder names if the generated project differs, but preserve the same
responsibilities.

## Required Admin Screens

- login;
- protected shell;
- dashboard;
- admin account/profile screen;
- list/detail pages for admin entities in `ADMIN-SPEC.md`;
- create/edit forms where the admin workflow requires them;
- audit/history or system tab for risky entities;
- trash/recovery when backend supports soft delete.

## Required Admin Shell Design

Admin shell must be generated before entity pages. It is part of the product
standard, not decoration.

The shell includes:

- fixed left sidebar on desktop;
- collapsible sidebar state;
- mobile backdrop and slide-in sidebar;
- brand block with logo/mark and product name;
- navigation grouped by operational phase;
- topbar with menu toggle, search, notifications/help slots, theme/language
  controls when the project supports them, and account menu with avatar;
- breadcrumbs above page content;
- content wrapper with stable admin background and compact spacing.

Sidebar groups should be semantic operational groups, for example:

- `Overview`: dashboard and setup health;
- `Operations`: daily entity management;
- `Review`: moderation, verification, queues, reports;
- `Commerce`: plans, orders, payments, payouts when relevant;
- `System`: audit, database, trash, settings.

Do not flatten all admin routes into one long menu. Do not make the admin
sidebar look like a marketing navbar.

## Page Standard

List pages include:

- page header and primary action;
- search, filters, sort;
- status chips;
- table with realistic columns;
- clickable rows that navigate to detail;
- icon row actions for edit/delete/secondary operations;
- bulk actions where useful;
- loading, empty, error, unauthorized, and populated states.

Detail pages include:

- back navigation to the list;
- identity header;
- status badges and key metadata;
- edit/save/cancel/delete actions;
- tabs or sections using operational categories;
- related records;
- audit/system information;
- dangerous actions behind confirmation.

## Copy First, Then Adapt

When generating a new admin, copy the example structure from
`examples/AdminShell.example.jsx`, `examples/AdminSidebarMenu.example.jsx`,
`examples/AdminTopBar.example.jsx`, `examples/AdminEntityConfig.example.jsx`,
`examples/AdminListPage.example.jsx`, `examples/AdminDetailPage.example.jsx`,
`examples/AdminDashboard.example.jsx`, `examples/AdminFormPage.example.jsx`,
`examples/AdminAccountProfile.example.jsx`, and
`examples/AdminTabsView.example.jsx`.
Adapt names, fields, endpoints, STRINGS keys, and tokens to the project spec.

Keep page JSX render-focused. Put API calls, retry behavior, table sorting,
form mutation, save/delete flows, and complex tool state in `useAdmin*Controller`
hooks or equivalent shared admin hooks, following the controller examples.

Do not create a loose "View details" text button as the primary row behavior.
Rows should navigate to detail, and row actions should be compact icon buttons
with accessible labels.

For strategic admin tools such as financial models, pricing calculators,
capacity plans, or runway simulators, start from
`examples/decision-model/AdminDecisionModel.README.md`.

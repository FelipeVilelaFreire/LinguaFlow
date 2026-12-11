# Admin Visual Quality Checklist

Run this checklist before considering an admin scaffold complete.

## Shell

- Sidebar has brand mark/name, grouped navigation, active state, collapsed state,
  and mobile drawer behavior.
- Topbar has menu toggle, search where defined, account menu, avatar or initials,
  profile link, logout, and optional notification/help entries.
- Breadcrumbs or page context appear above content.
- Page shell uses admin background tokens, not white page chrome.

## Pages

- Dashboard shows real operational modules: KPIs, queues, alerts, recent activity.
- List pages have search, filters, realistic columns, row click detail navigation,
  compact icon actions, loading, empty, error, and populated states.
- Detail pages have identity header, status badges, quick info, edit/save/cancel,
  tabs, related records, system/audit info, and destructive confirmations.
- Form pages have structured fields, inline errors, backend error banner, sticky
  footer actions, and post-save navigation.

## Decision Models

- Config, engine, and UI are split.
- Every number has a source, benchmark, measurement, or explicit assumption.
- Visible labels come from `STRINGS.admin.*`.
- Spreadsheet/table rows are grouped by meaning, not by implementation.
- Scenarios and assumptions are editable through dedicated controls/modals.
- The model persists state with a versioned key and documents when to bump it.

## Responsive And Theme

- Desktop, tablet, mobile, collapsed sidebar, and mobile drawer are inspected.
- Dark mode or alternate theme does not break contrast.
- Text does not overflow buttons, cards, table headers, or sidebar labels.
- Tables scroll horizontally inside their container on narrow screens.
- Static colors do not appear in JSX or CSS except as documented token values.

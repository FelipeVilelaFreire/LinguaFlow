# LinguaFlow Admin Spec

Status: active admin rebuild plan.

This spec applies the `_TEMPLATESHARED` admin standard to LinguaFlow without
restarting the learner product.

## Decision

The React admin is allowed to be rebuilt aggressively. The learner product is
not.

Design checkpoint: 2026-05-21

- Reference inspected: `docs/DESIGN_REFERENCE/ADMIN_REFERENCE/01_ADMIN_VISUAL_STYLE_AND_INTERFACE.md`.
- Decision: the React admin shell should follow the operational admin visual standard: fixed dark desktop sidebar, white sticky topbar, light content background, dense cards/tables, orange primary action, teal/purple/green/yellow/blue semantic accents, visible borders, compact typography and drawer sidebar on mobile.
- Palette adjustment: keep the same operational structure, but use calmer desaturated accents, lighter semantic fills and reduced shadows so the admin reads as a focused work tool instead of a high-saturation product page.
- Current implementation target: apply the visual system through `frontend/admin/src/styles/index.css` first, without changing backend contracts, app routing, admin permissions or config-driven module ownership.

Preserve:

- backend business rules, permissions, persistence and seeds;
- shared-core services, hooks, strings, types, tokens and view models;
- adventure-specific content: chapters, phases, sections, NPCs, items, chests,
  skills, rewards, language tokens and assets;
- legacy `frontend-web/` as visual/product reference until parity QA passes.

Upgrade:

- `frontend/admin/` shell, dashboard, operations modules and strategy modules;
- admin specs and docs;
- admin quality gates;
- backend admin endpoints only when the admin needs real operational data that
  Django already owns.

## Admin Purpose

The React admin is the operational command center for LinguaFlow.

It must help an operator answer:

- Are users, goals and study progress healthy?
- Is language/adventure content complete enough to ship?
- Are phases, sections, skills, items and chests wired correctly?
- Where are users blocked?
- Which content or rewards need inspection?
- What does the business model look like under pessimistic, realistic and
  optimistic assumptions?
- Which backend endpoints are live, planned or missing?

The Django admin remains the emergency raw database editor.

## Architecture Rules

- Admin render/config lives under `frontend/admin/src/admin/**`.
- Labels and visible copy come from `STRINGS.admin.*`.
- Admin CSS uses `--admin-*` variables.
- No Tailwind in `admin/`.
- Admin frontend does not own business rules.
- Admin permissions are backend enforced with staff/superuser checks.
- Admin may display projections, but billing, subscriptions and entitlements
  must later be enforced in Django.
- Static assumptions are allowed only as clearly labeled planning/projection
  data until backend financial models exist.

## Module Plan

Current foundation:

- Dashboard: product command center.
- Users: accounts, staff state, active state and activity.
- Areas/goals: study areas, routine, language path and progress.
- Catalog: languages, scenarios, phrases and lesson coverage.
- Study: modules, lessons, study days and video/content readiness.
- Adventure: chapters, phases, sections, characters, skills and items.
- Progress: completions, SRS, favorites, word mastery and streaks.
- Business model: scenarios, pricing, MRR, costs, gross margin, CAC, LTV,
  payback, runway and validation next steps.
- System: Django app map and endpoint maturity.

Sidebar decision: 2026-05-22

- The sidebar is an operational map, not a raw database table of contents.
- Keep five persistent groups: Overview, Operations, Content, Strategy and
  System.
- Top-level items must be modules an admin would intentionally open during
  daily work: dashboard, learners, areas/goals, progress, catalog, study,
  adventure, business model, system and account.
- Entity-level concepts such as lessons, phrases, chapters, phases, sections,
  characters, skills, items, chests, SRS rows and favorites belong inside their
  parent module as tabs, tables, detail drawers or CRUD flows.
- The sidebar may show future modules only when the page clearly labels missing
  backend endpoints as planned. Do not make unfinished operational powers look
  complete.

Approved sidebar:

| Group | Items | Purpose |
|---|---|---|
| Overview | Dashboard | Command center for product health and next actions. |
| Operations | Users, Areas/goals, Progress | Support learners, inspect routines and diagnose blocked progress. |
| Content | Catalog, Study, Adventure | Manage the language content, study structure and adventure content graph. |
| Strategy | Business model | Inspect assumptions, runway, pricing and validation signals. |
| System | System, Account | Check backend maturity, endpoint health and admin session/access. |

Admin action backlog:

| Module | Useful admin actions | Backend owner |
|---|---|---|
| Users | inspect user, create staff user, deactivate/reactivate, reset password, view support context | `backend/apps/accounts/**` |
| Areas/goals | inspect active goal, edit routine, switch active state, review language path coverage | `backend/apps/goals/**` |
| Catalog | create/edit language, scenario and phrase records; inspect phrase coverage and missing translations | `backend/apps/learning/**` |
| Study | create/edit modules, lessons and study days; attach phrases/video readiness; reorder lessons | `backend/apps/learning/**` |
| Adventure | create/edit chapters, phases, sections, NPCs, skills, items and chests; inspect rewards and gates | `backend/apps/adventure/**` |
| Progress | inspect completions, SRS, favorites, mastery and streaks; identify blocked learners | `backend/apps/progress/**` |
| Business model | edit assumptions, compare pessimistic/realistic/optimistic scenarios, track validation evidence | Django billing/finance models when they exist |
| System | inspect endpoint maturity, seed health, content integrity and audit events | owning Django app per endpoint |

CRUD boundary:

- Admin forms can orchestrate create/edit flows, but Django owns validation,
  permissions and persistence.
- A future form builder should be config-driven under `frontend/admin/src/admin/apps/**`
  and must not encode content integrity rules only in React.
- Until write endpoints exist, action buttons should be disabled or labeled as
  planned instead of silently faking mutations.

Future modules:

- Content integrity checks.
- Seed health and language coverage.
- Reward economy/chest balance.
- Cohort retention.
- Payment/subscription operations after backend billing exists.
- Support investigation detail pages.
- Editable config flows when backend endpoints exist.

## Financial Model Boundary

The first admin business model is a projection surface, not a billing system.

It may show:

- active users;
- conversion rate;
- paying users;
- average monthly price;
- MRR;
- monthly costs;
- gross margin;
- CAC;
- LTV;
- payback period;
- runway estimate;
- validation status.

It must not pretend that billing exists. When real billing is added, Django must
own subscriptions, invoices, payment webhooks, entitlements and access rules.

## Quality Gate

Before marking the admin as production-ready:

- `cd frontend\admin && npm run build` passes;
- shared-core typecheck/build pass after string edits;
- no visible admin copy is hardcoded in config or JSX when it belongs in
  `STRINGS.admin.*`;
- protected routes require backend admin permissions;
- empty/loading/error states are visible;
- dashboard works with seeded backend data;
- business model clearly labels assumptions/projections;
- every future placeholder is documented as planned, not hidden as a fake
  finished feature.

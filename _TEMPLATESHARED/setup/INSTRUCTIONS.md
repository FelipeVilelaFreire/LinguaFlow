# Instructions

Read this file first. Follow it exactly.

## Mission

Generate a first usable product, not a placeholder scaffold.

The initial delivery must target a 7.5/10 product-start quality:

- The app must look intentional and polished on first open.
- Primary screens must be complete first-pass screens, not "coming soon" placeholders.
- Data-heavy screens must show seeded or mocked data until real API data exists.
- Auth, theme switching, language switching, navigation, error states, loading states, and empty states must work.
- Admin must include login, protected layout, sidebar navigation, dashboard, and at least first-pass list/detail screens for blueprint-defined admin entities.
- When admin exists, generate it from the `frontend-admin/examples/` reference
  pattern before adding entity-specific custom screens.

## Read Order

Before coding, read every document in this order:

1. `STRUCTURE.md`
2. `core/START-HERE.md`
3. `core/AGENT-WORKFLOW.md`
4. `core/ARCHITECT-CODEX.md` for planning or `core/IMPLEMENTER-CODEX.md` for implementation
5. `core/COPY-MAP.md`
6. `core/FLOW-RECIPES.md`
7. `core/LAYER-DONE-CHECKLISTS.md`
8. `core/WRITING-AND-STRINGS.md`
9. `core/RENDER-ONLY-AND-BFF.md`
10. `core/THEME-AND-TOKENS.md`
11. `core/STITCH-PROMPT-TEMPLATE.md`
12. `core/ARCHITECTURE-HANDOFF-TEMPLATE.md`
13. `core/FINAL-STOP.md`
14. `general/README.md`
15. `general/PLANNING-GATE.md`
16. `general/NOTIFICATIONS-STANDARD.md`
17. `PROJECT-SPEC.md` if present, otherwise create it from `PROJECT-SPEC-TEMPLATE.md`
18. `APP-BLUEPRINT.md`
19. `PRODUCT-EXPERIENCE-STANDARD.md`
20. `PRODUCT-POLISH-PATTERNS.md`
21. `COMPONENT-SHELL-BLUEPRINTS.md`
22. `DESIGN-SYSTEM.md`
23. `INTERACTION-PATTERNS.md`
24. `SCREEN-SPEC.md`
25. `ADMIN.md`
26. `frontend-admin/README.md`, `frontend-admin/ADMIN-REFERENCE-IMPLEMENTATION.md`, and `frontend-admin/ADMIN-PERMISSIONS-MODALS-TRANSITIONS.md` when admin exists
27. `ADMIN-SPEC.md` if present, otherwise create it from `ADMIN-SPEC-TEMPLATE.md` when admin exists
28. screen specs created from `SCREEN-SPEC-TEMPLATE.md`
29. `backend/README.md`
30. `backend/BACKEND-REFERENCE-IMPLEMENTATION.md`
31. `BACKEND-DJANGO.md`
32. `frontend-application/README.md`
33. `frontend-application/APP-REFERENCE-IMPLEMENTATION.md`
34. `frontend-application/WEB-MOBILE-PARITY-STANDARD.md`
35. `frontend-application/REUSABLE-UI-STANDARD.md`
36. `frontend-application/AUTH-ONBOARDING-PERMISSIONS.md`
37. `SHARED-CORE.md`
38. `FRONTEND-WEB.md`
39. `FRONTEND-MOBILE.md`
40. `I18N.md`
41. `THEME.md`
42. `DATA-SEEDING.md`
43. `PARITY-AUDIT.md`
44. `bats/README.md`
45. `env/README.md`
46. `TEMPLATE-QUALITY-GATE.md`
47. `SCRIPTS/README.md`

If the project has project-specific docs, read them after these shared docs and let them override only product content, not architecture rules.

## Planning Gate

Do not code from a one-line idea.

Before implementation, the planner must complete:

- `PROJECT-SPEC.md`;
- `APP-BLUEPRINT.md`;
- `ADMIN-SPEC.md` when admin exists;
- screen specs for every primary route;
- calm design, login, onboarding, and core create/edit/detail loop decisions;
- required component shells for auth, onboarding, BottomModal, wizard trails,
  entity detail/create/edit, modes, and admin;
- persona/mode model when one account can act in multiple contexts;
- local runtime/data-store profile;
- first-run seed plan;
- route protection and role matrix;
- notification model when relevant: backend app, categories, unread badges,
  push/device-token needs, and web/mobile/admin surfaces;
- theme/i18n controls;
- expected first-run routes/screenshots to inspect.

If those docs are missing or vague, use `CODEX-PLANNER-PROMPT.md` first. Use
`CODEX-EXECUTOR-PROMPT.md` only after the planning gate is complete.

For new projects, prefer the two-pass workflow from `core/AGENT-WORKFLOW.md`:
Codex Architect first, Stitch/visual exploration when useful, then Codex
Implementer after `ARCHITECTURE-HANDOFF.md` is ready.

## Non-Negotiable Architecture

- Backend first: Django/DRF is the source of truth for permissions, validation, verification, marketplace, scoring, metrics, matching, moderation, and admin authority.
- Shared-core owns types, API contracts, services, hooks, strings, routes, validation, mappers, and view models.
- Web, mobile, and admin are render-only. They may hold local UI state, but no domain rules.
- BFF/API-route code is only a bridge for sessions, cookies, proxies,
  response shape, and framework integration. It must not decide product truth.
- Notifications are backend truth plus shared-core view models. Web/mobile/admin
  may render badges, lists, toasts, and prompts, but they do not create product
  notification truth locally.
- All visible text must come from STRINGS for `pt-BR`, `en`, and `de-DE`.
- Theme-sensitive UI must use tokens and CSS variables. Do not use fixed colors in components.
- Web and admin use CSS Modules per screen/component.
- Mobile uses theme adapters from shared-core.
- Do not invent roles, screens, entities, rules, or flows outside `APP-BLUEPRINT.md`.
- Bottom sheets and modal behavior follow `INTERACTION-PATTERNS.md`.
- Calm design, onboarding, context/orientation, persona modes, and
  create/edit/detail mirror behavior follow `PRODUCT-POLISH-PATTERNS.md`.
- Component shells follow `COMPONENT-SHELL-BLUEPRINTS.md`.
- Password forms follow the shared password policy: minimum 8 characters, one
  uppercase letter, one lowercase letter, one number, and matching confirm
  password.
- Local Django setup defaults to SQLite and uses `ensure_dev_superuser`; never
  use interactive `createsuperuser`.
- Django backend structure is always split as `backend/config/` for project
  configuration and `backend/apps/` for product/domain apps. Do not create
  entity apps directly under `backend/`.

## Delivery Rule

Every primary route must be one of:

- implemented with realistic UI and seeded/API data;
- intentionally omitted because it is outside the blueprint;
- blocked by a clearly reported dependency.

Do not create generic empty pages to satisfy route count.

## Required Generated Support

Generated projects should include:

- `bats/setup.bat`, `bats/dev.bat`, and `bats/README.md`;
- committed `.env.example` files for each generated runtime surface;
- `docs/PROJECT-SPEC.md`;
- `docs/APP-BLUEPRINT.md`;
- `docs/SCREEN-SPECS/` or equivalent screen-spec sections;
- `docs/ADMIN-SPEC.md` when admin exists;
- generated base shells for every included feature family: auth, onboarding,
  BottomModal, wizard trail, entity detail/create/edit, mode switcher, and admin;
- Django backend with `backend/config/` for settings/URLs/ASGI/WSGI and
  `backend/apps/` for `core`, `users`, optional `audit`/`admin_api`, and one
  app per domain entity;
- `backend/README.md` explaining the Django `config/` vs `apps/` split and
  local commands;
- a documented primary create/edit/detail loop for the main entity when the
  product has profiles, listings, catalog items, services, or content;
- `docs/PARITY-AUDIT.md` and `docs/PARITY-AUDIT-EXECUTION.md` when web/mobile
  feature parity is reviewed.

## Completion

At the end, run all practical checks from `TEMPLATE-QUALITY-GATE.md` and report:

Before final response, answer `core/FINAL-STOP.md`.

- created/changed files;
- assumptions made;
- commands run;
- checks passed/failed;
- exact commands the user should run next.

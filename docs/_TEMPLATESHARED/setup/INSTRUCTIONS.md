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

## Read Order

Before coding, read every document in this order:

1. `PROJECT-SPEC.md` if present, otherwise create it from `PROJECT-SPEC-TEMPLATE.md`
2. `APP-BLUEPRINT.md`
3. `PRODUCT-EXPERIENCE-STANDARD.md`
4. `PRODUCT-POLISH-PATTERNS.md`
5. `COMPONENT-SHELL-BLUEPRINTS.md`
6. `DESIGN-SYSTEM.md`
7. `INTERACTION-PATTERNS.md`
8. `SCREEN-SPEC.md`
9. `ADMIN.md`
10. `ADMIN-SPEC.md` if present, otherwise create it from `ADMIN-SPEC-TEMPLATE.md` when admin exists
11. screen specs created from `SCREEN-SPEC-TEMPLATE.md`
12. `BACKEND-DJANGO.md`
13. `SHARED-CORE.md`
14. `FRONTEND-WEB.md`
15. `FRONTEND-MOBILE.md`
16. `I18N.md`
17. `THEME.md`
18. `DATA-SEEDING.md`
19. `PARITY-AUDIT.md`
20. `TEMPLATE-QUALITY-GATE.md`
21. `SCRIPTS/README.md`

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
- theme/i18n controls;
- expected first-run routes/screenshots to inspect.

If those docs are missing or vague, use `CODEX-PLANNER-PROMPT.md` first. Use
`CODEX-EXECUTOR-PROMPT.md` only after the planning gate is complete.

## Non-Negotiable Architecture

- Backend first: Django/DRF is the source of truth for permissions, validation, verification, marketplace, scoring, metrics, matching, moderation, and admin authority.
- Shared-core owns types, API contracts, services, hooks, strings, routes, validation, mappers, and view models.
- Web, mobile, and admin are render-only. They may hold local UI state, but no domain rules.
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

## Delivery Rule

Every primary route must be one of:

- implemented with realistic UI and seeded/API data;
- intentionally omitted because it is outside the blueprint;
- blocked by a clearly reported dependency.

Do not create generic empty pages to satisfy route count.

## Required Generated Support

Generated projects should include:

- `bats/setup.bat`, `bats/dev.bat`, and `bats/README.md`;
- `docs/PROJECT-SPEC.md`;
- `docs/APP-BLUEPRINT.md`;
- `docs/SCREEN-SPECS/` or equivalent screen-spec sections;
- `docs/ADMIN-SPEC.md` when admin exists;
- generated base shells for every included feature family: auth, onboarding,
  BottomModal, wizard trail, entity detail/create/edit, mode switcher, and admin;
- a documented primary create/edit/detail loop for the main entity when the
  product has profiles, listings, catalog items, services, or content;
- `docs/PARITY-AUDIT.md` and `docs/PARITY-AUDIT-EXECUTION.md` when web/mobile
  feature parity is reviewed.

## Completion

At the end, run all practical checks from `TEMPLATE-QUALITY-GATE.md` and report:

- created/changed files;
- assumptions made;
- commands run;
- checks passed/failed;
- exact commands the user should run next.

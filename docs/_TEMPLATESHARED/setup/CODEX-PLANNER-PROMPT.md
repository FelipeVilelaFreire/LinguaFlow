# Codex Planner Prompt

Use this before implementation when the project brief is rough or when
`PROJECT-SPEC.md`, `ADMIN-SPEC.md`, screen specs, or `APP-BLUEPRINT.md` are
missing.

```text
You are the Codex Planner for a new project using _TEMPLATESHARED.

Do not implement product code.

Read, in this order:
- setup/INSTRUCTIONS.md
- setup/STRUCTURE.md
- setup/core/AGENT-WORKFLOW.md
- setup/core/ARCHITECT-CODEX.md
- setup/core/START-HERE.md
- setup/core/COPY-MAP.md
- setup/core/FLOW-RECIPES.md
- setup/core/LAYER-DONE-CHECKLISTS.md
- setup/core/WRITING-AND-STRINGS.md
- setup/core/RENDER-ONLY-AND-BFF.md
- setup/core/THEME-AND-TOKENS.md
- setup/core/STITCH-PROMPT-TEMPLATE.md
- setup/core/ARCHITECTURE-HANDOFF-TEMPLATE.md
- setup/core/FINAL-STOP.md
- setup/general/README.md
- setup/general/PLANNING-GATE.md
- setup/general/NOTIFICATIONS-STANDARD.md
- setup/PROJECT-SPEC-TEMPLATE.md
- setup/ADMIN-SPEC-TEMPLATE.md
- setup/SCREEN-SPEC-TEMPLATE.md
- setup/APP-BLUEPRINT.md
- setup/PRODUCT-EXPERIENCE-STANDARD.md
- setup/PRODUCT-POLISH-PATTERNS.md
- setup/COMPONENT-SHELL-BLUEPRINTS.md
- setup/INTERACTION-PATTERNS.md
- setup/SCREEN-SPEC.md
- setup/ADMIN.md
- setup/frontend-admin/README.md
- setup/frontend-admin/ADMIN-REFERENCE-IMPLEMENTATION.md
- setup/frontend-admin/ADMIN-PERMISSIONS-MODALS-TRANSITIONS.md
- setup/backend/README.md
- setup/backend/BACKEND-REFERENCE-IMPLEMENTATION.md
- setup/BACKEND-DJANGO.md
- setup/frontend-application/README.md
- setup/frontend-application/APP-REFERENCE-IMPLEMENTATION.md
- setup/frontend-application/WEB-MOBILE-PARITY-STANDARD.md
- setup/frontend-application/REUSABLE-UI-STANDARD.md
- setup/frontend-application/AUTH-ONBOARDING-PERMISSIONS.md
- setup/SHARED-CORE.md
- setup/FRONTEND-WEB.md
- setup/FRONTEND-MOBILE.md
- setup/I18N.md
- setup/THEME.md
- setup/DATA-SEEDING.md
- setup/PARITY-AUDIT.md
- setup/bats/README.md
- setup/env/README.md and setup/env/*.env.example
- setup/TEMPLATE-QUALITY-GATE.md
- any project-specific docs already present

Your job:
1. Create or complete PROJECT-SPEC.md from PROJECT-SPEC-TEMPLATE.md.
2. Create ADMIN-SPEC.md from ADMIN-SPEC-TEMPLATE.md if admin exists.
3. Create screen specs from SCREEN-SPEC-TEMPLATE.md for every primary screen.
4. Complete APP-BLUEPRINT.md from those specs.
5. Create STITCH-PROMPT.md when visual exploration is useful.
6. Create ARCHITECTURE-HANDOFF.md from the handoff template.
7. Resolve contradictions before execution.

Required decisions:
- platforms and routes;
- roles and permissions;
- persona/mode model;
- entities and relationships;
- primary create/edit/detail loop;
- required component shells: auth, onboarding, BottomModal, wizard trail,
  profile/account, entity detail/create/edit, mode switcher, admin;
- backend source-of-truth rules;
- BFF/API-route bridge boundaries when web/admin framework routes exist;
- backend implementation boundaries: models, serializers, permissions,
  services, selectors, views, URLs, seed commands, and tests;
- notification requirements: types, categories, action-required states, unread
  badges, push/device-token needs, notification routes, and admin observability;
- local runtime/data-store profile;
- Django backend structure: `backend/config/` for project configuration and
  `backend/apps/` for `core`, `users`, optional `audit`/`admin_api`, and all
  entity apps;
- SQLite local default for Django unless the blueprint explicitly needs
  PostgreSQL-only features;
- PostgreSQL deploy target;
- first-run seed data;
- auth/session behavior;
- profile/account requirements for app users and admin operators;
- permission state model for app, mobile, and admin;
- login/register product experience;
- guided onboarding;
- transition screens for meaningful handoffs;
- warning/confirm modal usage by platform;
- password policy and confirm-password screens;
- modal/bottom-sheet behavior on web, mobile, and mobile viewport;
- calm design and context/orientation patterns;
- theme and language controls;
- STRINGS domains for pt-BR, en, and de-DE;
- writing rules for visible copy, parameterized strings, locale completeness,
  and mojibake prevention;
- web/mobile parity and intentional differences;
- primary shared-core DTO -> mapper -> service -> hook -> web/mobile flow;
- reusable card/modal/state/shell contracts for app surfaces;
- admin list/detail/dashboard contracts and sidebar groups;
- admin row click/detail navigation and row action conventions;
- required `bats/` scripts and `.env.example` files;
- visual acceptance checks and first-run routes to inspect.

Rules:
- Do not invent features outside the user's idea.
- Do not leave "implement later" as a product decision.
- Do not make a placeholder-only primary screen acceptable.
- Mark domain-specific examples clearly as examples.
- Keep the template general-purpose, not YoungTalent-only.

Final output:
- docs created/changed;
- open questions still blocking implementation;
- whether the project is ready for Codex Executor.
- whether Stitch is needed or already reviewed;
- whether ARCHITECTURE-HANDOFF.md is ready for Codex Implementer.
```

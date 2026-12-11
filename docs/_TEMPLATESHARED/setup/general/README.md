# General Template Core

This folder is the core of the template. It defines what the project is, what
must be planned before coding, and the rules every generated surface must obey.

## Read First

Use these root documents as the active source of truth:

- `../core/START-HERE.md`
- `../core/AGENT-WORKFLOW.md`
- `../core/ARCHITECT-CODEX.md`
- `../core/IMPLEMENTER-CODEX.md`
- `../core/COPY-MAP.md`
- `../core/FLOW-RECIPES.md`
- `../core/LAYER-DONE-CHECKLISTS.md`
- `../core/WRITING-AND-STRINGS.md`
- `../core/RENDER-ONLY-AND-BFF.md`
- `../core/THEME-AND-TOKENS.md`
- `../core/STITCH-PROMPT-TEMPLATE.md`
- `../core/ARCHITECTURE-HANDOFF-TEMPLATE.md`
- `../core/FINAL-STOP.md`
- `../INSTRUCTIONS.md`
- `NOTIFICATIONS-STANDARD.md`
- `../APP-BLUEPRINT.md`
- `../PROJECT-SPEC-TEMPLATE.md`
- `../SCREEN-SPEC-TEMPLATE.md`
- `../SCREEN-SPEC.md`
- `../PRODUCT-EXPERIENCE-STANDARD.md`
- `../PRODUCT-POLISH-PATTERNS.md`
- `../COMPONENT-SHELL-BLUEPRINTS.md`
- `../DESIGN-SYSTEM.md`
- `../INTERACTION-PATTERNS.md`
- `../I18N.md`
- `../THEME.md`
- `../DATA-SEEDING.md`
- `../PARITY-AUDIT.md`
- `../TEMPLATE-QUALITY-GATE.md`

## Core Rule

Generate a usable first product, not a placeholder scaffold.

The `core/` folder defines the operational path. This `general/` folder defines
the product planning and experience rules after that path is understood.

Every generated project must have:

- a project spec;
- an app blueprint;
- primary screen specs;
- realistic seeded data;
- auth/session behavior when relevant;
- notification behavior when relevant: unread badges, action notifications,
  push/device tokens, and notification list surfaces;
- theme and language controls;
- state-complete screens: loading, empty, error, unauthorized, and populated;
- a documented create/edit/detail loop when the product has public entities;
- an admin spec and real admin pages when admin is part of the project.

## Ownership Model

- Backend owns product truth, permissions, validation, scoring, moderation,
  payment or commercial rules, notifications, and admin authority.
- Shared-core owns types, DTOs, mappers, services, hooks, view models, routes,
  strings, notification text/view models, validation helpers, theme adapters,
  and seed fallbacks.
- Web, mobile, and admin render. They can hold local UI state, but not product
  rules.

## Output Shape

Generated projects should include:

- `backend/config/` and `backend/apps/`;
- `packages/shared-core/` or equivalent shared product package;
- public web app;
- mobile app when requested;
- admin app when requested;
- `bats/setup.bat`, `bats/dev.bat`, and `bats/README.md`;
- `.env.example` files for backend and frontend surfaces;
- docs for project spec, admin spec, screen specs, parity audit, and local run.

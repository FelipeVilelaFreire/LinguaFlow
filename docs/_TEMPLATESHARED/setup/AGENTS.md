# Agent Instructions

Agents must read `INSTRUCTIONS.md` first.

## Behavior

- Build the product, not just the folder tree.
- Keep backend-first/shared-core/render-only architecture.
- Use CSS Modules and theme tokens.
- Use STRINGS in all locales.
- Seed data so primary screens are populated.
- Follow `PRODUCT-POLISH-PATTERNS.md` for calm design, strong login,
  onboarding, persona modes, and create/edit/detail parity.
- Generate component shells from `COMPONENT-SHELL-BLUEPRINTS.md` before
  feature-specific screens when the project includes those flows.
- Follow `INTERACTION-PATTERNS.md` for modals, bottom sheets, and password forms.
- Use local SQLite for Django development unless the project explicitly requires PostgreSQL locally.
- Keep Django split as `backend/config/` for project configuration and
  `backend/apps/` for product/domain apps. Never create entity apps directly
  under `backend/`.
- Create/update a dev superuser through a repeatable seed/management command, not manual `createsuperuser`.
- Run the quality gate.

## Review Standard

Reject work that:

- creates placeholder-only primary screens;
- has admin without login/protection;
- lacks theme/language controls;
- hardcodes visible text;
- puts business rules in screens;
- implements mobile/mobile-viewport forms in tiny centered modals instead of bottom sheets;
- duplicates password validation in screens instead of shared-core/backend;
- ships generic login/onboarding or leaves users unsure where they are;
- builds create/edit flows that do not resemble the final detail/public page;
- leaves builds unchecked.

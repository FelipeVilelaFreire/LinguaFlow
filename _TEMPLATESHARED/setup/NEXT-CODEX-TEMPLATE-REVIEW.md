# Next Codex Template Review

This document is for a future Codex session whose job is to improve `_TEMPLATESHARED` as a reusable product-generation template.

## Context

The current project started with a technically broad scaffold, but the first browser experience was disappointing: pages were too skeletal, the admin was not a polished operations console, and core UX features like theme/language switching and seeded visual data were not enforced strongly enough.

The new `_TEMPLATESHARED` was rewritten to fix that direction. It should now push future agents to generate a product-like first pass, not just architecture.

Since this review file was first written, the template added planner/executor
prompts, project/admin/screen spec templates, interaction patterns, Django local
SQLite guidance, repeatable dev superuser guidance, parity audit, and concrete
quality-gate searches. It also added product polish rules for calm design,
strong login, guided onboarding, context/orientation, persona modes, and
create/edit/detail parity, plus component shell blueprints for auth,
onboarding, BottomModal, wizard trails, entity detail/create/edit, modes, and
admin. Treat those as baseline rules, not optional suggestions.

## Goal

Improve this template even further so that future projects can start at a 7.5/10 or 8/10 first version:

- polished public home;
- polished auth;
- strong admin with login and real dashboard;
- route protection;
- light/dark theme;
- language switcher;
- seeded data;
- complete primary screens;
- backend-first architecture;
- shared-core contracts/view models;
- render-only web/mobile/admin apps.

## What Must Stay

Do not remove these rules:

- Backend is the source of truth.
- Shared-core owns types, routes, strings, services, hooks, validation, mappers, and view models.
- Web, mobile, and admin are render-only.
- Web/admin use CSS Modules.
- All visible text comes from STRINGS for `pt-BR`, `en`, `de-DE`.
- Theme-sensitive UI uses semantic tokens, not fixed colors.
- Local dev defaults to SQLite.
- Dev superuser creation is repeatable and non-interactive.
- Content-heavy mobile/mobile-viewport overlays use BottomModal/bottom-sheet behavior.
- Password forms show minimum 8, uppercase, lowercase, number, and
  confirm-password validation.
- Calm design is the default visual standard.
- Login/register/onboarding must feel designed, not generic.
- Users must always know where they are and what happens next.
- User-facing create/edit flows mirror the final detail/public page.
- Persona/mode flows are explicit when one account has multiple contexts.
- Required component shells exist before feature-specific screens depend on
  them.
- Admin endpoints are protected by backend permissions.
- Primary screens must not be placeholder-only.

## What To Improve

Look for missing or weak areas in:

- `INSTRUCTIONS.md`
- `PRODUCT-EXPERIENCE-STANDARD.md`
- `SCREEN-SPEC.md`
- `ADMIN.md`
- `DESIGN-SYSTEM.md`
- `SHARED-CORE.md`
- `TEMPLATE-QUALITY-GATE.md`
- prompts in `setup/PROMPTS`

Specifically strengthen:

- how screens are specified;
- how admin list/detail pages are generated;
- how seed data/view models are required;
- how theme and i18n are wired;
- how backend DTOs map to frontend models;
- how quality gate catches placeholder UI;
- how a new project should provide its own `PROJECT-SPEC.md`;
- how the generated product proves modal/bottom-sheet behavior visually;
- how auth/password rules stay synchronized across backend and shared-core;
- how generated apps prove the core create/edit/detail loop;
- how calm design is evaluated beyond subjective "looks nice".

## Expected Output

Return an improved `_TEMPLATESHARED` that remains general-purpose, not YoungTalent-only.

It can include examples, but project-specific content should be clearly marked as examples or placeholders.

Already added:

- `PROJECT-SPEC-TEMPLATE.md`
- `ADMIN-SPEC-TEMPLATE.md`
- `SCREEN-SPEC-TEMPLATE.md`
- stronger prompt examples;
- checklist for visual review;
- explicit expected first-run screenshots/routes.
- `INTERACTION-PATTERNS.md`
- `PRODUCT-POLISH-PATTERNS.md`
- `COMPONENT-SHELL-BLUEPRINTS.md`
- `PARITY-AUDIT.md`
- `BACKEND-DJANGO.md`
- `setup/SCRIPTS/setup.bat` and `setup/SCRIPTS/dev.bat`

Future improvements should now focus on testing these rules against a real new
project generation and tightening anything that still produces ambiguous output.

## Do Not Do

- Do not generate the YoungTalent app itself in this review task.
- Do not remove architectural rules for the sake of visual polish.
- Do not make the template depend on one specific product domain.
- Do not leave ambiguous instructions like "make it nice" without concrete requirements.

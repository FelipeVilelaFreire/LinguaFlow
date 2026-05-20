# Frontend Application Template

This folder covers the user-facing product application: public web, mobile, and
shared-core.

## Canonical Documents

- `../SHARED-CORE.md`
- `../FRONTEND-WEB.md`
- `../FRONTEND-MOBILE.md`
- `../COMPONENT-SHELL-BLUEPRINTS.md`
- `../PRODUCT-POLISH-PATTERNS.md`
- `../INTERACTION-PATTERNS.md`
- `../I18N.md`
- `../THEME.md`
- `../PARITY-AUDIT.md`
- `../general/NOTIFICATIONS-STANDARD.md`
- `APP-REFERENCE-IMPLEMENTATION.md`
- `WEB-MOBILE-PARITY-STANDARD.md`
- `REUSABLE-UI-STANDARD.md`
- `AUTH-ONBOARDING-PERMISSIONS.md`
- `examples/`

## Responsibilities

Shared-core owns:

- domain types and DTOs;
- API services;
- mappers;
- hooks and view models;
- validation helpers;
- route helpers;
- STRINGS in `pt-BR`, `en`, and `de-DE`;
- theme tokens and adapters;
- seed/demo fallbacks when the project requires first-run populated screens.
- notification DTOs, services, text resolution, unread badge hooks, screen view
  models, and toast queues when notifications exist.

Web owns:

- Next.js routes;
- render-only feature components;
- CSS Modules;
- responsive web layout and browser interactions.

Mobile owns:

- Expo/React Native screens;
- render-only components;
- `.styles.ts` files using theme tokens;
- native navigation and mobile interactions.

## Required Shells

Generate these when the matching feature exists:

- `AuthShell`
- `PasswordChecklist`
- `OnboardingShell`
- `BottomModal`
- `WizardTrail`
- `EntityDetailShell`
- `ModeSwitcher`

## Reference Examples

Before building feature screens, copy/adapt the examples in:

- `examples/shared-core/` for DTOs, mappers, services, routes, strings,
  validation, auth/session models, onboarding, permissions, transition state,
  notification models, local screen state, and hooks/view models;
- `examples/web/` for Next.js list/detail rendering with CSS Modules;
- `examples/mobile/` for Expo list/detail rendering with `.styles.ts`;
- `examples/ui/` for reusable BottomModal, warning dialogs, states, card
  contracts, app shell contracts, and filter modal contracts.

Generated projects should demonstrate one complete entity flow from backend DTO
to shared-core view model to web and mobile render.

When auth exists, generate a profile/account screen for web and mobile using
the profile examples. Profile should include identity, avatar, visibility,
modes/roles, stats/shortcuts, edit entry point, loading, error, and populated
states.

When notifications exist, generate shared-core notification types, service,
text resolver, unread bell hook, notification screen hook, and web/mobile
render surfaces for bell, list items, empty/loading states, and push prompts
when supported.

Search state, modal state, section labels, status labels, and card labels should
come from shared-core hooks/view models. Web and mobile examples should consume
those values instead of duplicating state or rendering backend enums directly.

## Create/Edit/Detail Rule

For public profiles, catalog items, services, posts, listings, and similar
entities, create/edit must mirror the final detail page. Do not generate a
generic CRUD form that has no visual relationship to what users see later.

## Parity Rule

When web and mobile both exist, define which features must match and which are
platform-specific. Record the result in the parity audit.

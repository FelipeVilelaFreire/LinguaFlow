# Shared Core Standard

Shared-core is the contract and product logic layer for frontends.

## Owns

- TypeScript domain types;
- API DTO types;
- mappers;
- routes;
- permissions helpers;
- persona/mode state and route helpers when the product has modes;
- strings;
- brand metadata;
- theme tokens;
- validation;
- services;
- hooks;
- view models;
- seeded demo data;
- loading/error/empty state models;
- password policy constants and structured validators;
- auth form hooks/view models including confirm-password status;
- create/edit/detail view models for primary entities.
- shell contracts/view models for auth, onboarding, modes, and admin when
  those shells exist.

## Does Not Own

- React DOM layout;
- React Native layout;
- CSS modules;
- platform-specific storage implementation;
- platform-specific HTTP client implementation.

## Required Entry Points

Use explicit entry points:

- `@project/shared-core/server` for server-safe constants/types/services without React hooks;
- `@project/shared-core/client` for hooks/view models requiring React;
- root export only when safe for the platform.

This prevents React Server Component boundary errors.

## Mappers

All backend DTO shape differences must be mapped in shared-core.

Example:

- API: `display_name`
- App model: `displayName`

Frontend screens must not manually transform API DTOs.

## View Models

Each complex screen should have a shared-core view model/hook:

- dashboard;
- profile;
- discovery;
- marketplace;
- admin dashboard;
- admin list pages;
- admin detail pages;
- guided onboarding;
- primary entity create/edit/detail;
- persona/mode switching.

View models may use seed data until API endpoints exist.

## Persona Modes

When the product has multiple modes for one account, shared-core owns:

- mode type definitions;
- allowed-mode helpers;
- route helpers;
- selected entity model;
- storage adapter contract;
- labels/icons/strings keys;
- mode-aware navigation view models;
- transition state only when shared across platforms.

Web/mobile provide platform storage and render mode switchers/transitions.
Backend remains authoritative for whether a user can enter a mode.

## Create/Edit/Detail Parity

For primary user-facing entities, shared-core should expose one app model used
by create, edit, and detail screens. It should also own:

- DTO mappers;
- form initializers;
- validation;
- dirty/changed state;
- save payload mapping;
- post-save result mapping;
- section-level view models when reused across platforms.

Screens should not maintain separate create-only data shapes that drift away
from the detail/public model.

## Component Shell Contracts

When generated projects include component shells from
`COMPONENT-SHELL-BLUEPRINTS.md`, shared-core owns the reusable state and
contracts behind them:

- AuthShell: auth form state, errors, submit state, password checklist.
- OnboardingShell: step state, completion state, save state, route decisions.
- WizardTrail: step ids, labels, status, and safe navigation rules.
- EntityDetailShell: app model, create/update mapping, validation, dirty state.
- ModeSwitcher: allowed modes, selected entity, labels, route helpers.
- AdminShell/AdminEntityShell: admin contracts, permissions helpers, list/detail
  view models where reusable.
- BrandIdentity: display name, tagline/welcome string keys, and logo alt string
  key. Platform apps own actual asset imports.

Platform apps render shells and animation only.

## Password Policy

Shared-core must expose one reusable password contract used by web, mobile, and
admin:

- minimum 8 characters;
- one uppercase letter;
- one lowercase letter;
- one number;
- confirm password matching state;
- structured requirement status for checklist UI;
- localized string keys for labels, helper text, requirements, and errors.

Screens must not duplicate password regexes or local rule arrays. Backend
serializers must enforce the same policy.

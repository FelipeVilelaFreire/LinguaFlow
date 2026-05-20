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
- notification DTOs, text resolution, services, unread badge hooks, screen
  hooks, and toast queues when notifications exist.
- shell contracts/view models for auth, onboarding, modes, and admin when
  those shells exist.
- reusable card/list/detail/filter contracts for web and mobile render surfaces.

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
- notifications list/bell/toast;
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

## Notifications

When the product has notifications, shared-core owns the full client contract:

- `NotificationType` and `NotificationCategory` matching backend choices;
- API DTOs for list, unread count, mark-read, and action responses;
- `notificationsService` using the shared HTTP client;
- `resolveNotificationText(notification)` using `STRINGS.notifications.*`;
- `useNotificationBell` with disabled polling when logged out;
- `useNotificationsScreen` for tabs, read/unread grouping, optimistic
  mark-read, and action responses;
- `useNewNotificationsToast` for web/desktop toast queues when useful.

Web/mobile/admin render notification UI only. They do not invent notification
types, transform backend DTOs locally, or decide product action results.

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

## Reference Examples

Use `frontend-application/examples/shared-core/` as the default shape for new
features:

- `entityTypes.example.ts`;
- `entityMappers.example.ts`;
- `entityService.example.ts`;
- `entityValidation.example.ts`;
- `entityRoutes.example.ts`;
- `entityStrings.example.ts`;
- `useEntityList.example.ts`;
- `useEntityDetail.example.ts`.

Use the auth, onboarding, permission, and transition examples in the same folder
for access flows. Web and mobile should consume those view models instead of
recreating labels, permission checks, transition copy, or modal state locally.

Every primary feature should have the same chain: DTO type, app model, mapper,
service, route helpers, strings, validation when applicable, and hooks/view
models consumed by web and mobile.

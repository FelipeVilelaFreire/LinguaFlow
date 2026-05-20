# Layer Done Checklists

A layer is not complete until its checklist passes. These are blocking checks,
not suggestions.

## Backend Done

- Django uses `backend/config/` for project configuration.
- Product apps live under `backend/apps/`.
- Models represent product state without frontend-only shortcuts.
- Serializers validate API input/output shape.
- Permissions protect list, retrieve, create, update, delete, and admin actions.
- User-owned querysets filter by `request.user` or authorized organization.
- Services own create/update/delete/state transitions.
- Selectors own complex reads/query composition.
- Viewsets/views stay thin and delegate rules.
- Seeds are idempotent and local/dev-safe.
- `ensure_dev_superuser` exists when auth/admin exists.
- Tests cover at least one allowed path and one denied path for risky behavior.

## BFF/API Route Done

- BFF exists only for session bridging, cookies, proxying, server-safe request
  shaping, or framework integration.
- BFF does not decide permissions, payments, progress, rewards, correctness,
  moderation, matching, notifications, or admin authority.
- If BFF transforms data, shared-core still owns the documented DTO/app model
  mapping used by screens.
- BFF errors preserve backend meaning enough for shared-core hooks to render
  correct states.

## Shared-Core Done

- Domain types live in shared-core.
- API DTO types live in shared-core.
- Mappers convert backend DTOs to app models.
- Services use the shared HTTP client only.
- Hooks/view models own screen flow, loading, error, empty, permission, and
  modal state.
- Routes/helpers live in shared-core when shared by web and mobile.
- Validation lives in shared-core when used by UI and mirrors backend rules.
- STRINGS keys exist for all visible text in `pt-BR`, `en`, and `de-DE`.
- No platform-specific React DOM/React Native layout is introduced.
- `src` and built/dist outputs stay in sync when the project imports dist.

## Web Done

- Routes are thin wrappers.
- Feature UI lives in feature/shared/ui component folders.
- Screens consume shared-core services/hooks/view models.
- No product rules are implemented in JSX.
- No direct `fetch()` or local axios in components.
- CSS Modules are used for static styles.
- Static visible text comes from STRINGS.
- Theme-sensitive styles use CSS variables/tokens.
- Page shell backgrounds use background/surface tokens, not plain white by
  habit.

## Mobile Done

- Screens consume shared-core services/hooks/view models.
- Static styles live in `.styles.ts`.
- Static visible text comes from STRINGS.
- Theme-sensitive styles use shared theme tokens.
- Native navigation is platform-specific, but route decisions come from
  shared-core when shared.
- No product rules are implemented in screen components.
- No `fontWeight: 'bold'`; use font tokens/families.
- Fullscreen shells use background/surface tokens, not white by habit.

## Admin Done

- Admin is protected by backend-authenticated access.
- Admin shell, sidebar, topbar, dashboard, list, detail, tabs, and form patterns
  start from `frontend-admin/examples/`.
- Admin controllers own UI flow; backend owns authority.
- Rows navigate to detail by default.
- Row actions are compact icon actions with accessible labels.
- Admin text uses `STRINGS.admin.*` or `STRINGS.admin.common.*`.
- Admin colors and spacing use tokens/CSS variables.
- Strategic tools split config, pure engine, controller, render, CSS, and
  STRINGS.

## Notifications Done

- Backend owns notification creation, recipient, type, category, read state,
  action-required state, related IDs, device tokens, and push delivery state.
- Shared-core owns notification types, service, text resolver, bell hook, screen
  hook, and toast queue.
- Web/mobile/admin render bells, badges, lists, toasts, prompts, and action
  controls only.
- Every backend notification type is represented in shared-core types,
  STRINGS, resolver, route/deep-link mapping when relevant, and UI variant
  mapping when relevant.
- Polling is disabled when logged out.

## Env/Scripts Done

- Every generated runtime surface has a committed `.env.example`.
- Real `.env` files are ignored.
- Public frontend variables use the correct public prefix.
- Backend secrets never use public prefixes.
- Push/maps/storage/email/payment env keys exist only when the feature exists
  or is explicitly planned.
- `bats/setup.bat` and `bats/dev.bat` match the generated project shape.

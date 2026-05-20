# Frontend Application Reference Implementation

This reference defines the user-facing application pattern for web, mobile, and
shared-core.

## Goal

The first generated app should feel like a real product, not a set of empty
routes. Web and mobile should share behavior through shared-core and render
platform-specific UI.

## Reference Flow

Use the examples in `examples/` as the starting pattern:

```text
Backend DTO
  -> shared-core type
  -> shared-core mapper
  -> shared-core service
  -> shared-core hook/view model
  -> web page/components
  -> mobile screen/components
```

## Required Example Families

- `examples/shared-core/`: types, mapper, service, hooks, routes, strings,
  validation, auth/session, onboarding, permissions, transitions, and view
  models, including profile/account view models.
- `examples/web/`: Next.js route wrapper, feature page, CSS Modules, cards,
  detail/create/edit shell, BottomModal.
- `examples/mobile/`: Expo screen, `.styles.ts`, render-only components,
  BottomModal usage.
- `examples/ui/`: reusable cross-surface patterns: cards, empty/error/loading,
  action footers, warning dialogs, filter modal contract, shell contracts.

## Render Rule

Web/mobile components should render shared-core view models. Keep auth,
onboarding, permission decisions, search/filter state, modal state, DTO mapping,
validation, and save payload construction in shared-core hooks unless the state
is purely platform chrome such as a native navigation gesture.

## UX Rule

Generated screens must include:

- populated seeded/API state;
- loading, empty, error, unauthorized, and populated states;
- auth, onboarding, permissions, warning/confirm, and transition states;
- profile/account screens for authenticated users;
- responsive layout;
- theme tokens;
- visible text from `STRINGS`;
- reusable cards and sections;
- mobile-specific overlays and sticky action footers where appropriate.

# Reusable UI Standard

Reusable UI must make product screens easier to build without hiding product
rules in components.

## Reusable Components To Generate

- `AppShell`: authenticated navigation, account menu, theme/language controls.
- `PublicShell`: public navigation and brand.
- `AuthShell`: login/register/reset layouts.
- `EntityCard`: reusable summary card for list/search surfaces.
- `EntitySection`: reusable detail section wrapper.
- `BottomModal`: mobile/mobile-viewport overlays.
- `WarningDialog`: short warning, confirm, and destructive confirmations.
- `EmptyState`, `ErrorState`, `LoadingState`.
- `StickyActionFooter`: save/continue/create actions on mobile.
- `FilterModal`: filter/sort/picker UI backed by shared-core state.

## Rules

- Components receive already-mapped app models and callbacks.
- No component performs direct HTTP calls.
- No component maps DTO shape.
- No component owns business permission rules.
- All visible labels come from caller props or `STRINGS`.
- Web styles use CSS Modules and tokens.
- Mobile styles use `.styles.ts` and theme tokens.

## Cards

Cards are for repeated items or compact summaries. They should include:

- stable media/avatar area;
- title and concise status;
- one short description;
- 2-3 metadata chips at most;
- clear press/click target;
- no nested cards.

## Modals

Content-heavy modals become BottomModal on mobile/mobile viewport. Use centered
dialogs only for short confirmations. Use warning dialogs for destructive,
irreversible, discard, sign-out, or permission-warning actions. Labels and tone
come from shared-core view models or `STRINGS`.

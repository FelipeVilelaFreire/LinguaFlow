# Web/Mobile/Admin Parity Audit

Use this when a feature exists on more than one platform.

Parity does not mean identical UI. It means identical product responsibility,
shared domain contracts, and intentional platform differences.

Product parity includes interaction and visual behavior, not only feature names.

## Required Checks

For each shared feature, verify:

- backend endpoint and permission source are shared;
- shared-core owns types, DTOs, mappers, services, hooks, routes, STRINGS, and
  view models;
- web and mobile screens render from shared-core contracts;
- admin uses shared-core contracts where applicable, but keeps admin-specific
  operations and density;
- visible text uses the same semantic STRINGS keys or documented platform
  variants;
- theme tokens are semantic on every platform;
- onboarding, mode switching, modal/bottom-sheet behavior, and
  create/edit/detail parity are aligned where the feature exists;
- calm design/context cues are present on every platform, even when the layout
  differs;
- loading, empty, error, unauthorized, offline, and populated states exist where
  relevant;
- seed/demo data is consistent with backend types;
- intentional differences are documented in the feature spec.

## Folder Responsibility

Expected conceptual shape:

```text
frontend/shared-core/src/features/{feature}/
  types.ts
  dto.ts
  mappers.ts
  service.ts
  hooks.ts
  viewModel.ts
  seeds.ts

frontend/web/src/features/{feature}/
  {Feature}Screen.tsx
  {Feature}Screen.module.css

frontend/mobile/src/features/{feature}/
  {Feature}Screen.tsx
  {Feature}Screen.styles.ts

frontend/admin/src/apps/{feature}/
  config.tsx
  screens/
```

Different folders are allowed only when the project documents why.

## Audit Output

Create `docs/PARITY-AUDIT-EXECUTION.md` in the generated project when parity is
reviewed.

Include:

- feature name;
- platforms covered;
- shared-core contracts found;
- platform differences;
- onboarding/mode/create-edit-detail parity;
- BottomModal/mobile overlay parity;
- theme/light-dark parity;
- context/orientation gaps;
- missing states/strings/tokens;
- follow-up fixes.

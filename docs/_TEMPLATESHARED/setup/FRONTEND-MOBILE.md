# Frontend Mobile Standard

Use Expo for mobile.

## Rules

- Expo Router.
- Render-only screens.
- Shared-core hooks/services/types.
- Theme adapter from shared-core tokens.
- STRINGS for all visible text.
- No duplicate domain rules.
- Content-heavy overlays use the BottomModal pattern.
- Calm design and product polish follow `PRODUCT-POLISH-PATTERNS.md`.
- Base shells follow `COMPONENT-SHELL-BLUEPRINTS.md`.
- Feature screens should start from
  `frontend-application/examples/mobile/` and shared behavior from
  `frontend-application/examples/shared-core/`.
- Auth, onboarding, transition, and warning/confirm screens should start from
  `AuthGateScreen.example.tsx`, `OnboardingFlowScreen.example.tsx`,
  `TransitionScreen.example.tsx`, and `WarningDialog.example.tsx`.

## Required Mobile Experience

Mobile must include:

- auth flow;
- brand/logo rendering in auth, onboarding, and app chrome where appropriate;
- tab or stack navigation suitable for the product;
- dashboard/home;
- profile;
- primary list/detail flow;
- settings with language/theme controls.
- reusable cards, loading states, empty/error states, and BottomModal from the
  frontend-application reference examples.

When matching features exist, mobile should also generate:

- `AuthShell`;
- `PasswordChecklist`;
- `OnboardingShell`;
- `BottomModal`;
- `WizardTrail` or compact step progress;
- `EntityDetailShell`;
- `ModeSwitcher`.

Do not leave mobile as a single placeholder screen when the project asks for a mobile app.

## BottomModal

Mobile must provide a reusable BottomModal for forms, filters, pickers,
multi-step auth, profile edits, scheduling, detail actions, and scrollable
overlays.

Required behavior:

- portal/absolute layer above the app;
- backdrop;
- sheet slides up from the bottom and slides down when closed;
- preserve mounted state until the close animation finishes;
- internal scroll;
- drag-to-close only when scroll content is at top and the drag is downward;
- close threshold and velocity threshold;
- fixed/sticky action footer when needed;
- safe-area bottom padding;
- semantic theme tokens;
- all visible text from STRINGS.

Small centered modals are only for short blocking warning/confirm decisions.

The optional card-stack effect belongs in mobile UI infrastructure:

- provider tracks open sheet count;
- app wrapper scales/translates the background for the first/root sheet;
- drag progress can sync the scale;
- nested sheets must not double-scale the background;
- expose escape hatches such as `disableSheetScale` and `disableDrag`.

## Password Forms

Register, reset-password, change-password, and credential onboarding forms must
show the shared password checklist:

- minimum 8 characters;
- one uppercase letter;
- one lowercase letter;
- one number;
- confirm password matches.

Validation comes from shared-core and backend, not screen-local regexes.

## Onboarding, Modes, And Detail Editing

Mobile onboarding should feel like a guided flow:

- welcome step;
- brand identity on the welcome step;
- progress indicator or step count;
- back/skip/next/finalize controls;
- sticky footer for primary actions;
- success state with next action.

When persona modes exist:

- current mode must be visible in navigation or header;
- mode switch should be explicit;
- selected entity picker is required when one user owns multiple entities;
- transition overlays must be short and help orientation.

For user-facing entities, mobile create/edit should mirror the detail/public
view:

- reuse the same sections where practical;
- edit media/location/schedule/pricing/contact where those details appear;
- use sticky save/continue footer;
- route to the saved detail/profile screen after success.

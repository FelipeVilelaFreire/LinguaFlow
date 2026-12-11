# Frontend Web Standard

Use Next.js for the web app.

## Rules

- App Router.
- CSS Modules.
- Render-only screens.
- No domain rules in components.
- Import server-safe shared-core entry points from server components.
- Import client shared-core entry points from client components/hooks.
- All visible text from STRINGS.
- Theme via CSS variables.
- Language selector required.
- General modals on mobile viewport must render as BottomModal/bottom sheet.
- Simple one-message warning/confirm dialogs may stay centered.
- Calm design and product polish follow `PRODUCT-POLISH-PATTERNS.md`.
- Base shells follow `COMPONENT-SHELL-BLUEPRINTS.md`.
- Feature screens should start from
  `frontend-application/examples/web/` and reusable UI from
  `frontend-application/examples/ui/`.
- Auth, onboarding, transition, and warning/confirm screens should start from
  `AuthGatePage.example.tsx`, `OnboardingFlowPage.example.tsx`,
  `TransitionScreen.example.tsx`, and `WarningDialog.example.tsx`.

## Required Web Shell

Web must include:

- public shell;
- authenticated app shell;
- brand/logo rendering in public, auth, onboarding, and app chrome;
- route protection;
- account menu;
- theme toggle;
- language switcher;
- responsive navigation.
- reusable cards, loading states, empty/error states, and BottomModal from the
  frontend-application reference examples.

When matching features exist, web should also generate:

- `AuthShell`;
- `PasswordChecklist`;
- `OnboardingShell`;
- `BottomModal`;
- `WizardTrail`;
- `EntityDetailShell`;
- `ModeSwitcher`.

## Public Home

Public home must be a polished product landing page with seeded content.
The product name/logo must be visible in the first viewport.

Do not create a one-button homepage.

## Auth

Auth pages must be visually complete and wired to shared-core auth services.
Register, reset-password, change-password, and admin-created password forms must
show the shared password checklist and confirm-password validation.

Login/register must include brand signal, concise product copy, field affordances,
show/hide password, inline errors, loading state, and theme-safe surfaces.
Use the BrandIdentity shell for logo/wordmark and welcome copy.

## Onboarding And Modes

When onboarding exists:

- build a guided flow with welcome step, progress/wizard trail, persistent
  footer actions, success state, and responsive mobile behavior;
- route or modal behavior must be defined in the screen spec;
- save state and step state should come from shared-core where reusable.

When persona modes exist:

- render active mode clearly in navigation;
- provide mode switcher/selected-entity picker when applicable;
- keep URL and nav mode-aware;
- show a short transition only if it improves orientation.

## Create/Edit/Detail Parity

For public profiles, listings, services, products, posts, catalog items, and
similar entities, web should prefer a single detail component or shared section
set that supports `view`, `create`, and `edit` modes.

Required:

- create/edit fields appear where the final detail page will show them;
- desktop may use a sidebar/sidecard for persistent actions;
- mobile viewport uses sticky footer actions;
- after save, route to detail/profile/management view;
- expose preview or view-public-profile action when relevant.

## Modals And Bottom Sheets

Web must provide a reusable BottomModal/bottom-sheet component for responsive
overlays.

Required behavior:

- desktop can use centered modal, drawer, or panel when appropriate;
- `isMobile`/mobile breakpoint converts content-heavy modals to bottom sheets;
- portal to `document.body`;
- CSS Modules only;
- body scroll lock while open;
- backdrop and Escape close when allowed;
- slide up on open and slide down on close;
- internal scroll with `overscroll-behavior: contain`;
- semantic tokens for background, text, border, overlay, and shadow;
- all labels and aria text from STRINGS.

Do not render forms, filters, pickers, or multi-step flows as tiny centered
dialogs on mobile viewport.

## Screens

Every screen listed in `SCREEN-SPEC.md` must be built as a first-pass product screen.

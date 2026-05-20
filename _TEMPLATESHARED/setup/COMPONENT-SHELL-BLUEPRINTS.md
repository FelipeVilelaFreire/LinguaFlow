# Component Shell Blueprints

These are reusable component contracts that every generated product should
produce when the matching feature exists.

They are not domain-specific. The generated implementation should adapt names,
routes, strings, fields, and tokens to `PROJECT-SPEC.md`, but preserve the
behavior and UX structure.

## Why This Exists

Documentation rules alone can still produce inconsistent UI. These shell
blueprints make the first version stronger by forcing Codex to generate proven
product scaffolds:

- auth shell;
- brand identity shell;
- password checklist;
- onboarding shell;
- BottomModal;
- wizard trail;
- detail/create/edit shell;
- mode switcher;
- admin operations shell.

The goal is not to create decorative components. The goal is to make common
product flows polished, consistent, theme-safe, and easy to extend.

## File Placement

Recommended generated structure:

```text
frontend/shared-core/src/features/{feature}/
  types.ts
  mappers.ts
  validators.ts
  viewModel.ts
  hooks.ts
  strings.ts

frontend/web/src/components/shells/
  AuthShell/
  BrandIdentity/
  OnboardingShell/
  BottomModal/
  WizardTrail/
  EntityDetailShell/
  ModeSwitcher/

frontend/mobile/src/components/shells/
  AuthShell/
  BrandIdentity/
  OnboardingShell/
  BottomModal/
  WizardTrail/
  EntityDetailShell/
  ModeSwitcher/

frontend/admin/src/shared/shells/
  AdminShell/
  AdminEntityShell/
  AdminFormShell/
```

Use local project folder names if different, but keep the same responsibilities.

## Brand Identity Shell

Use anywhere the product needs a consistent brand signal.

### Required Structure

- logo/mark slot;
- optional wordmark;
- display name;
- optional tagline;
- optional welcome phrase;
- alt/aria label;
- size variants: `compact`, `default`, `hero`;
- theme variants: `light`, `dark`, `auto`.

### Shared-Core Contract

Shared-core owns the brand metadata:

```ts
type BrandIdentity = {
  slug: string;
  displayName: string;
  taglineKey?: string;
  welcomeKey?: string;
  logoAltKey: string;
};
```

Platform apps own asset imports/paths because web, mobile, and admin bundle
assets differently.

### Usage Rules

- AuthShell and OnboardingShell must include the brand identity.
- AdminShell must include compact brand identity in login/sidebar/topbar.
- Public home should use the strongest brand treatment in the first viewport.
- Internal app shells should use compact brand identity only where it helps
  orientation.
- Visible brand phrases still use STRINGS, except the project display name may
  come from the brand config.

## Auth Shell

Use for login, register, forgot password, reset password, and change password.

### Required Structure

- brand/product area;
- logo/wordmark through BrandIdentity;
- title and short subtitle;
- form area;
- inline field errors;
- backend/general error slot;
- primary submit button;
- secondary navigation/toggle area;
- optional social login slot;
- theme/language controls visible or reachable;
- responsive behavior: full route or BottomModal depending on product spec.

### Shared-Core Contract

Shared-core owns:

- auth form state hook/view model;
- validation;
- field errors;
- backend error mapping;
- password policy/checklist state;
- submit loading state;
- strings keys.

### Web Contract

```ts
type AuthShellProps = {
  variant: 'login' | 'register' | 'forgot' | 'reset' | 'change';
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  primaryAction: React.ReactNode;
  secondaryAction?: React.ReactNode;
  error?: string | null;
  socialSlot?: React.ReactNode;
  footerSlot?: React.ReactNode;
};
```

Web uses CSS Modules and semantic tokens only.

### Mobile Contract

Mobile should provide the same slots using React Native components and theme
objects. If auth opens inside another flow, use BottomModal unless the auth flow
is a dedicated screen route.

## Password Checklist

Use in register, reset, change, admin create user, admin reset password, and
credential onboarding.

### Required Requirements

- minimum 8 characters;
- at least one uppercase letter;
- at least one lowercase letter;
- at least one number;
- confirm password matches.

### Required UX

- visible checklist while typing;
- each item shows met/unmet state;
- confirm mismatch appears inline;
- submit disabled until valid;
- backend errors shown inline;
- labels and errors from STRINGS.

### Shared-Core Contract

```ts
type PasswordRequirementKey =
  | 'minLength'
  | 'uppercase'
  | 'lowercase'
  | 'number'
  | 'matches';

type PasswordRequirementState = {
  key: PasswordRequirementKey;
  met: boolean;
  labelKey: string;
};

type PasswordValidationState = {
  valid: boolean;
  requirements: PasswordRequirementState[];
  mismatch: boolean;
};
```

Backend serializers must enforce the same rules.

## Onboarding Shell

Use when the project needs first-run setup, role selection, preferences,
profile basics, entity creation, or guided activation.

### Required Structure

- welcome step;
- brand identity on welcome step;
- progress indicator or wizard trail;
- step content slot;
- persistent footer actions;
- skip/back/next/finalize behavior;
- loading and error state;
- completion/success state;
- mobile behavior defined as BottomModal, full-screen wizard, or route.

### Shared-Core Contract

Shared-core owns:

- step ids;
- current step;
- step completion status;
- canContinue/canSkip/canGoBack;
- submit/save state;
- persisted onboarding completion;
- strings keys;
- backend service calls and optimistic/seed fallback where appropriate.

### Shell Props

```ts
type OnboardingShellProps<StepId extends string> = {
  steps: Array<{
    id: StepId;
    label: string;
    description?: string;
    status: 'completed' | 'current' | 'upcoming';
  }>;
  currentStep: StepId;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer: React.ReactNode;
  error?: string | null;
  loading?: boolean;
};
```

## BottomModal Shell

Use for content-heavy overlays on mobile and mobile viewport.

### Required Structure

- portal/root layer above app;
- backdrop;
- sheet surface;
- handle;
- header slot;
- content scroll area;
- sticky footer slot;
- close button when allowed;
- preserve mounted state until close animation ends.

### Required Behavior

- open animation: `translateY(100%)` to `translateY(0)`;
- close animation slides down;
- body/background scroll lock;
- Escape/backdrop/back close only when allowed;
- drag-to-close only when internal scroll is at top and gesture moves downward;
- safe-area bottom padding;
- semantic tokens only.

### Shell Props

```ts
type BottomModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  disableDrag?: boolean;
  disableSheetScale?: boolean;
  size?: 'content' | 'large' | 'fullscreen';
};
```

Small centered modal is allowed only for short warning/confirm decisions.

## Wizard Trail

Use for multi-step create flows, onboarding, library/catalog selection, and
complex setup.

### Required Structure

- ordered steps;
- current/completed/upcoming status;
- optional icon/color per step;
- click/back only when safe;
- mobile equivalent as compact progress bar or step count;
- all labels from STRINGS.

### Shell Props

```ts
type WizardTrailStep = {
  id: string;
  label: string;
  sublabel?: string;
  icon?: string;
  status: 'completed' | 'current' | 'upcoming';
  disabled?: boolean;
};

type WizardTrailProps = {
  steps: WizardTrailStep[];
  onStepClick?: (stepId: string) => void;
};
```

## Entity Detail Shell

Use for public profiles, provider pages, instructor pages, services, products,
catalog items, posts, exercises, and similar user-facing entities.

This shell enforces the create/edit/detail mirror rule.

### Required Modes

- `view`: final user-facing representation;
- `create`: same visual structure, editable fields;
- `edit`: same visual structure, pre-filled editable fields.

### Required Structure

- responsive header/back/action area;
- hero/media area when relevant;
- title/identity section;
- status/verification section when relevant;
- main sections in the same order users will see them;
- sidebar/sidecard on desktop when useful;
- sticky action footer on mobile create/edit;
- preview/view-public action when relevant;
- save/cancel/loading/error states;
- post-save route to the saved detail/profile/management page.

### Shared-Core Contract

Shared-core owns:

- entity app model;
- DTO mapper;
- create/update payload mapper;
- form initializer;
- validation;
- dirty state;
- save hook/view model;
- section-level view models when reused.

### Shell Props

```ts
type EntityMode = 'view' | 'create' | 'edit';

type EntityDetailShellProps = {
  mode: EntityMode;
  title: string;
  subtitle?: string;
  heroSlot?: React.ReactNode;
  sections: React.ReactNode;
  sideSlot?: React.ReactNode;
  actionSlot?: React.ReactNode;
  mobileFooter?: React.ReactNode;
  onBack?: () => void;
  loading?: boolean;
  error?: string | null;
};
```

### Section Contract

Reusable detail sections should accept:

```ts
type EditableSectionProps<T> = {
  value: T;
  isEditing?: boolean;
  onChange?: (value: T) => void;
  error?: string;
};
```

Do not create a separate generic CRUD form that ignores the final detail layout
unless the entity is admin-only and has no user-facing representation.

## Mode Switcher Shell

Use when one account can act in multiple product contexts.

### Required Structure

- current mode label/badge;
- mode switch action;
- selected entity picker when a mode has multiple owned entities;
- transition state if switching changes navigation context;
- route sync;
- persisted last mode only after backend confirms eligibility.

Shared-core owns mode types, labels, permission helpers, route helpers, selected
entity model, and storage adapter contract. Backend owns eligibility.

## Admin Operations Shell

Use for admin dashboard, list pages, detail pages, and admin forms.

### AdminShell Required Structure

- protected layout;
- compact brand identity in login/sidebar/topbar;
- sidebar with active state;
- topbar with search/theme/language/account;
- breadcrumbs;
- content wrapper;
- mobile sidebar behavior;
- logout.

### AdminEntityShell Required Structure

- identity header;
- list/detail tabs or sections;
- filters/search/sort for list pages;
- status chips;
- row actions;
- dangerous actions behind confirmation;
- audit/history section where relevant;
- dense but calm layout.

Admin create/edit should align with public/detail sections when the entity is
user-facing. Admin-only metadata can live in a separate system tab.

## Generation Rule

When a new generated project includes auth, onboarding, overlays, multi-step
flows, persona modes, user-facing entities, or admin, Codex should create these
shells before building feature-specific screens.

If a shell is intentionally omitted, document the reason in `PROJECT-SPEC.md`
or the relevant screen spec.

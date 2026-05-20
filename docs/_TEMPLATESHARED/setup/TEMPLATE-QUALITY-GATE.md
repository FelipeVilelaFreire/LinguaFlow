# Template Quality Gate

Run every practical check before final response.

The goal is to catch template failures that make a generated product feel
unfinished: placeholder screens, hardcoded copy, static colors that break dark
mode, missing password rules, modal behavior that does not work on mobile, and
manual local setup. Also catch generic login/onboarding, missing orientation,
create/edit screens that do not match the final detail experience, and missing
base shells.

## Build Checks

Backend:

- install requirements if allowed;
- `python manage.py check`;
- `python manage.py makemigrations --check --dry-run` when migrations exist;
- `python manage.py migrate` for local SQLite/dev setup;
- `python manage.py ensure_dev_superuser` or equivalent repeatable seed command;
- seed command if created.

Shared-core:

- install dependencies if needed;
- typecheck/build;
- verify server/client entry points.

Web:

- install dependencies if needed;
- build/typecheck;
- verify no RSC import boundary errors;
- verify public home/admin/auth routes render.

Mobile:

- install dependencies if feasible;
- typecheck.

Admin:

- install dependencies if needed;
- build/typecheck;
- verify auth guard, dashboard, and list pages compile.

## Static Checks

Use `rg` and adapt paths to the generated repo.

Hardcoded visible text:

```powershell
rg -n ">([A-Za-zÀ-ÿ][^<{]+)<|placeholder=['\"]|title=['\"]|aria-label=['\"]" web mobile frontend packages
```

Fixed/static colors outside theme files:

```powershell
rg -n "#[0-9a-fA-F]{3,8}|rgb\\(|rgba\\(|hsl\\(|hsla\\(|\\bwhite\\b|\\bblack\\b" web mobile frontend packages
```

Theme-unsafe shared color usage:

```powershell
rg -n "color=\\{(colors|COLORS)\\.|style=\\{\\{[^}]*color:\\s*(colors|COLORS)\\.|backgroundColor:\\s*(colors|COLORS)\\.(white|gray[0-9]+|secondary)" web mobile frontend packages
```

Placeholder-only product:

```powershell
rg -n "coming soon|lorem|TODO|TBD|placeholder-only|implement later|not implemented" web mobile frontend backend docs
```

Responsive modal/bottom-sheet coverage:

```powershell
rg -n "BottomModal|bottom sheet|isMobile|useMedia|createPortal|role=['\"]dialog|<Modal" web mobile frontend packages
```

Password policy and confirm-password coverage:

```powershell
rg -n "PASSWORD_RULES|validatePassword|confirmPassword|passwordConfirmation|minimum 8|Mínimo 8|uppercase|lowercase|number|maiúscula|minúscula|número" backend packages web mobile frontend docs
```

Login/onboarding/context coverage:

```powershell
rg -n "onboarding|Onboarding|welcome|Welcome|step|Step|progress|wizard|Wizard|breadcrumb|Breadcrumb|active nav|mode switch|selected entity|view public|preview" web mobile frontend packages docs
```

Create/edit/detail parity coverage:

```powershell
rg -n "isCreating|isEditing|mode=['\"]create|mode=['\"]edit|create.*detail|edit.*detail|view public|preview|Detail.*Create|Create.*Detail|use.*Edit" web mobile frontend packages
```

Required component shell coverage:

```powershell
rg -n "BrandIdentity|AuthShell|PasswordChecklist|OnboardingShell|BottomModal|WizardTrail|EntityDetailShell|ModeSwitcher|AdminShell|AdminEntityShell|AdminFormShell" web mobile frontend packages docs
```

Brand presence coverage:

```powershell
rg -n "BrandIdentity|displayName|logoAlt|welcome.*brand|Bem-vindo|Welcome to|Willkommen|favicon|app icon|wordmark|logo" web mobile frontend packages docs
```

Manual local setup mistakes:

```powershell
rg -n "createsuperuser|psql -U postgres|createdb" bats docs README.md backend
```

Direct DTO mapping in screens:

```powershell
rg -n "display_name|created_at|updated_at|snake_case|\\bDTO\\b" web mobile frontend
```

Shared-core RSC boundary risk:

```powershell
rg -n "from ['\"]@project/shared-core['\"]|from ['\"]@/shared-core['\"]|from ['\"].*shared-core['\"]" web/app web/src
```

Strings locales changed together:

```powershell
rg -n "password|confirm|modal|sheet|close|cancel|error|empty|loading" packages/shared-core/src/constants/strings
```

Review findings manually. Some hits can be valid in theme definition files,
tests, docs, or intentionally generated examples, but every hit must be
understood.

## Visual Checks

When practical, run the app and inspect:

- public home first viewport;
- auth screens;
- dashboard;
- admin login;
- admin dashboard;
- one admin list page;
- light/dark mode;
- language switcher;
- mobile viewport.
- register/reset/change-password form with requirement checklist;
- login/register visual quality in light and dark mode;
- brand/logo visible on public home, auth, onboarding, and admin login/sidebar;
- onboarding welcome step, progress/trail, one middle step, and success state;
- required shells: auth, password checklist, onboarding, BottomModal, wizard,
  entity detail/create/edit, mode switcher, admin shell when applicable;
- active navigation, breadcrumb, mode badge, or step trail on nested flows;
- primary create/edit flow and saved detail/public view;
- content-heavy overlay on desktop and mobile viewport;
- BottomModal drag/scroll behavior on mobile when implemented.

If Playwright/screenshot tooling exists, use it.

## Final Report

Report:

- files created/changed;
- assumptions;
- commands run;
- checks passed/failed;
- known gaps;
- commands for the user to run next.

# Template Quality Gate

Run every practical check before final response.

The goal is to catch template failures that make a generated product feel
unfinished: placeholder screens, hardcoded copy, static colors that break dark
mode, missing password rules, modal behavior that does not work on mobile, and
manual local setup. Also catch generic login/onboarding, missing orientation,
create/edit screens that do not match the final detail experience, and missing
base shells.

Before running project-specific checks, confirm the generated work followed:

- `core/START-HERE.md`;
- `core/AGENT-WORKFLOW.md`;
- `core/ARCHITECT-CODEX.md` or `core/IMPLEMENTER-CODEX.md`;
- `core/COPY-MAP.md`;
- `core/FLOW-RECIPES.md`;
- `core/LAYER-DONE-CHECKLISTS.md`;
- `core/WRITING-AND-STRINGS.md`;
- `core/RENDER-ONLY-AND-BFF.md`;
- `core/THEME-AND-TOKENS.md`;
- `core/STITCH-PROMPT-TEMPLATE.md` when Stitch is used;
- `core/ARCHITECTURE-HANDOFF-TEMPLATE.md`;
- `core/FINAL-STOP.md`.

## Build Checks

Backend:

- verify Django structure: `backend/config/` for project configuration and
  `backend/apps/` for product/domain apps;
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
rg -n ">([^<{]+)<|placeholder=['\"]|title=['\"]|aria-label=['\"]" web mobile frontend packages
```

Fixed/static colors outside theme files:

```powershell
rg -n "#[0-9a-fA-F]{3,8}|rgb\\(|rgba\\(|hsl\\(|hsla\\(|\\bwhite\\b|\\bblack\\b" web mobile frontend packages
```

Arbitrary inline style and font-weight risks:

```powershell
rg -n "style=\\{\\{|fontWeight:\\s*['\"]bold['\"]|fontWeight:\\s*[0-9]|borderRadius:\\s*[0-9]|padding:\\s*[0-9]|margin:\\s*[0-9]" web mobile frontend packages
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

Auth, permissions, warning modal, and transition coverage:

```powershell
rg -n "useAuthGate|createAuthService|PermissionKey|hasPermission|canAccess|useOnboardingFlow|WarningDialog|AdminWarningDialog|useTransitionState|TransitionScreen|useAdminPermissionGate|useAdminTransitionController" packages web mobile frontend docs/_TEMPLATESHARED/setup
```

Profile/account coverage:

```powershell
rg -n "useProfileScreen|createProfileService|ProfilePage|ProfileScreen|AdminAccountProfile|useAdminAccountProfileController|profile/account|Profile" packages web mobile frontend docs/_TEMPLATESHARED/setup
```

Notification coverage when notifications exist:

```powershell
rg -n "Notification|DeviceToken|unread-count|mark-all-read|mark-read|push token|FIREBASE_SERVICE_ACCOUNT_JSON|useNotificationBell|useNotificationsScreen|useNewNotificationsToast|resolveNotificationText|NotificationBell|NotificationItem|NotificationToast" backend packages web mobile frontend docs/_TEMPLATESHARED/setup
```

Create/edit/detail parity coverage:

```powershell
rg -n "isCreating|isEditing|mode=['\"]create|mode=['\"]edit|create.*detail|edit.*detail|view public|preview|Detail.*Create|Create.*Detail|use.*Edit" web mobile frontend packages
```

Shared-core application flow coverage:

```powershell
rg -n "Dto|map.*Dto|create.*Service|use.*List|use.*Detail|ViewModel|routes|validate.*Form" packages web mobile docs/_TEMPLATESHARED/setup/frontend-application
```

Web/mobile parity reference coverage:

```powershell
rg -n "EntityListPage|EntityDetailPage|EntityListScreen|EntityDetailScreen|BottomModal|EntityCard|EmptyState|LoadingState|WEB-MOBILE-PARITY" web mobile docs
```

Required component shell coverage:

```powershell
rg -n "BrandIdentity|AuthShell|PasswordChecklist|OnboardingShell|BottomModal|WizardTrail|EntityDetailShell|ModeSwitcher|AdminShell|AdminEntityShell|AdminFormShell" web mobile frontend packages docs
```

Admin reference implementation present when admin exists:

```powershell
rg -n "AdminShell|AdminSidebarMenu|AdminTopBar|AdminDashboard|AdminListPage|AdminDetailPage|AdminFormPage|AdminTabsView|adminApi|detailTabs|onRowClick|rowActions" frontend docs
```

Strategic admin model structure when financial/planning tools exist:

```powershell
rg -n "DecisionModel|computeProjection|SCENARIOS|ASSUMPTION_GROUPS|SHEET_SECTIONS|LS_KEY|STRINGS.admin" frontend docs
```

Brand presence coverage:

```powershell
rg -n "BrandIdentity|displayName|logoAlt|welcome.*brand|Bem-vindo|Welcome to|Willkommen|favicon|app icon|wordmark|logo" web mobile frontend packages docs
```

Manual local setup mistakes:

```powershell
rg -n "createsuperuser|psql -U postgres|createdb" bats docs README.md backend
```

Environment coverage:

```powershell
rg -n "SECRET_KEY|DATABASE_ENGINE|DATABASE_URL|CORS_ALLOWED_ORIGINS|CSRF_TRUSTED_ORIGINS|DJANGO_SUPERUSER|NEXT_PUBLIC_API_URL|VITE_API_URL|VITE_WS_URL|EXPO_PUBLIC_API_URL|FIREBASE_SERVICE_ACCOUNT_JSON|NEXT_PUBLIC_FIREBASE|EXPO_PUBLIC_ENABLE_PUSH_NOTIFICATIONS" .env.example backend/.env.example web/.env.example frontend/.env.example mobile/.env.example docs/_TEMPLATESHARED/setup/env
```

Django backend structure:

```powershell
Test-Path backend/config
Test-Path backend/apps
rg -n "backend/(orders|providers|instructors|users)|backend\\\\(orders|providers|instructors|users)" docs README.md README.pt-BR.md bats
Get-ChildItem backend -Directory | Where-Object { $_.Name -notin @('config','apps','venv','.venv','__pycache__') }
```

For Django projects, both `Test-Path` checks must return `True`. Any generated
instruction pointing to `backend/{entity}/` instead of `backend/apps/{entity}/`
is a structure failure. The `Get-ChildItem` command should return no product app
directories at backend root.

Backend implementation coverage:

```powershell
rg -n "class .*Serializer|class .*ViewSet|permission_classes|def create_.*|def update_.*|entity_queryset_for_user|BaseCommand|pytest.mark.django_db|ensure_dev_superuser" backend docs/_TEMPLATESHARED/setup/backend
```

Backend thin-view/service boundary:

```powershell
rg -n "services.py|selectors.py|permissions.py|serializers.py|tests" backend/apps docs/_TEMPLATESHARED/setup/backend/examples
```

Direct DTO mapping in screens:

```powershell
rg -n "display_name|created_at|updated_at|snake_case|\\bDTO\\b" web mobile frontend
```

Shared-core RSC boundary risk:

```powershell
rg -n "from ['\"]@project/shared-core['\"]|from ['\"]@/shared-core['\"]|from ['\"].*shared-core['\"]" web/app web/src
```

BFF product-truth risk:

```powershell
rg -n "canAccess|hasPermission|calculate|reward|score|progress|payment|moderation|Notification\\.objects|create_notification|is_correct|complete|approve|reject" web/app frontend/src backend
```

Review BFF/API-route hits manually. Bridge code is allowed; product truth in
BFF/frontend routes is not.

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
- final stop answers or any blocker from `core/FINAL-STOP.md`;
- Template Status from `docs/IMPLEMENTATION-REPORT.md`, confirming the setup
  template is consumed and future Codex sessions should read project docs first;
- known gaps;
- commands for the user to run next.

# Copy Map

Use this map before implementation. It tells the agent which reference examples
to copy/adapt for each project capability.

## Always

- `backend/examples/core/*`
- `frontend-application/examples/ui/EmptyState.*`
- `frontend-application/examples/ui/LoadingState.*`
- `frontend-application/examples/ui/Card.contract.md`
- `env/*.env.example`
- `bats/*.example.bat`

## Auth And Session

Use when the project has login, registration, protected routes, or accounts.

- `backend/examples/users/password_validation.example.py`
- `backend/examples/users/session_serializers.example.py`
- `backend/examples/users/session_views.example.py`
- `backend/examples/users/ensure_dev_superuser.example.py`
- `frontend-application/examples/shared-core/authTypes.example.ts`
- `frontend-application/examples/shared-core/authMappers.example.ts`
- `frontend-application/examples/shared-core/authService.example.ts`
- `frontend-application/examples/shared-core/authStrings.example.ts`
- `frontend-application/examples/shared-core/useAuthGate.example.ts`
- `frontend-application/examples/web/AuthGatePage.example.tsx`
- `frontend-application/examples/mobile/AuthGateScreen.example.tsx`

## Profile And Account

Use when authenticated users or admin operators exist.

- `frontend-application/examples/shared-core/profileTypes.example.ts`
- `frontend-application/examples/shared-core/profileMappers.example.ts`
- `frontend-application/examples/shared-core/profileService.example.ts`
- `frontend-application/examples/shared-core/profileStrings.example.ts`
- `frontend-application/examples/shared-core/useProfileScreen.example.ts`
- `frontend-application/examples/web/ProfilePage.example.tsx`
- `frontend-application/examples/mobile/ProfileScreen.example.tsx`
- `frontend-admin/examples/useAdminAccountProfileController.example.js`
- `frontend-admin/examples/AdminAccountProfile.example.jsx`

## Primary Entity Flow

Use for the main product object such as listing, provider, project, task,
course, class, post, service, or profile.

- `backend/examples/entity/*`
- `frontend-application/examples/shared-core/entityTypes.example.ts`
- `frontend-application/examples/shared-core/entityMappers.example.ts`
- `frontend-application/examples/shared-core/entityService.example.ts`
- `frontend-application/examples/shared-core/entityRoutes.example.ts`
- `frontend-application/examples/shared-core/entityStrings.example.ts`
- `frontend-application/examples/shared-core/entityValidation.example.ts`
- `frontend-application/examples/shared-core/useEntityList.example.ts`
- `frontend-application/examples/shared-core/useEntityDetail.example.ts`
- `frontend-application/examples/web/EntityListPage.example.tsx`
- `frontend-application/examples/web/EntityDetailPage.example.tsx`
- `frontend-application/examples/web/EntityCard.example.tsx`
- `frontend-application/examples/mobile/EntityListScreen.example.tsx`
- `frontend-application/examples/mobile/EntityDetailScreen.example.tsx`
- `frontend-application/examples/mobile/EntityCard.example.tsx`

## Notifications

Use when the product has unread badges, invites, approvals, messages, payment
reminders, assignments, scheduling, moderation, or push.

- `general/NOTIFICATIONS-STANDARD.md`
- `backend/examples/notifications/*`
- `frontend-application/examples/shared-core/notificationTypes.example.ts`
- `frontend-application/examples/shared-core/notificationService.example.ts`
- `frontend-application/examples/shared-core/notificationText.example.ts`
- `frontend-application/examples/shared-core/notificationStrings.example.ts`
- `frontend-application/examples/shared-core/useNotificationBell.example.ts`
- `env/backend.env.example`
- `env/web.env.example`
- `env/mobile.env.example`

## Reusable UI

Use for modals, confirmations, loading, empty states, cards, and filter sheets.

- `frontend-application/REUSABLE-UI-STANDARD.md`
- `frontend-application/examples/ui/BottomModal.example.tsx`
- `frontend-application/examples/ui/WarningDialog.example.tsx`
- `frontend-application/examples/ui/FilterModal.contract.md`
- `frontend-application/examples/ui/AppShell.contract.md`
- `frontend-application/examples/mobile/BottomModal.example.tsx`
- `frontend-application/examples/mobile/WarningDialog.example.tsx`

## Onboarding, Permissions, Transitions

- `frontend-application/AUTH-ONBOARDING-PERMISSIONS.md`
- `frontend-application/examples/shared-core/permissionHelpers.example.ts`
- `frontend-application/examples/shared-core/onboardingTypes.example.ts`
- `frontend-application/examples/shared-core/useOnboardingFlow.example.ts`
- `frontend-application/examples/shared-core/useTransitionState.example.ts`
- `frontend-application/examples/web/OnboardingFlowPage.example.tsx`
- `frontend-application/examples/web/TransitionScreen.example.tsx`
- `frontend-application/examples/mobile/OnboardingFlowScreen.example.tsx`
- `frontend-application/examples/mobile/TransitionScreen.example.tsx`

## Admin

Use when the project has a React/Vite admin surface.

- `frontend-admin/ADMIN-REFERENCE-IMPLEMENTATION.md`
- `frontend-admin/ADMIN-PERMISSIONS-MODALS-TRANSITIONS.md`
- `frontend-admin/examples/AdminShell.example.jsx`
- `frontend-admin/examples/AdminSidebarMenu.example.jsx`
- `frontend-admin/examples/AdminTopBar.example.jsx`
- `frontend-admin/examples/AdminDashboard.example.jsx`
- `frontend-admin/examples/AdminListPage.example.jsx`
- `frontend-admin/examples/AdminDetailPage.example.jsx`
- `frontend-admin/examples/AdminTabsView.example.jsx`
- `frontend-admin/examples/AdminFormPage.example.jsx`
- `frontend-admin/examples/AdminWarningDialog.example.jsx`
- `frontend-admin/examples/AdminTransitionScreen.example.jsx`
- `frontend-admin/examples/adminApi.example.js`
- `frontend-admin/examples/AdminStrings.example.ts`

## Strategic Admin Decision Models

Use for financial models, planning models, operations simulators, capacity
planning, pricing, or projections.

- `frontend-admin/examples/decision-model/*`

The generated implementation must split config, engine, controller, render
component, CSS module, and STRINGS.

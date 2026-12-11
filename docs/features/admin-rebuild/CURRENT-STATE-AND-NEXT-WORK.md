# React Admin Rebuild - Current State And Next Work

Status: first functional MVP, not the full architecture handoff.

## What Exists Now

- Real JWT login through `POST /api/auth/login/`.
- Real staff permission validation by reading protected admin endpoints.
- Repeatable dev superuser command:
  - `python manage.py ensure_dev_superuser`
  - `bats\backend\admin-superuser.bat`
- Protected admin shell with:
  - sidebar;
  - topbar;
  - breadcrumbs;
  - internal route-state adapter;
  - mobile drawer;
  - collapsed sidebar state.
- Functional first pages:
  - `/` Command Center;
  - `/learners` learners list;
  - `/learners/:id` learner detail;
  - `/adventure` adventure phase list;
  - `/adventure/phases/:id` adventure phase detail;
  - `/business-model` projection-only business model;
  - `/account` admin session context.
- Current read endpoints are still used:
  - `/api/admin-dashboard/summary/`
  - `/api/admin-dashboard/users/`
  - `/api/admin-dashboard/goals/`
  - `/api/admin-dashboard/content/`
  - `/api/admin-dashboard/learning-detail/`
  - `/api/admin-dashboard/adventure/`
  - `/api/admin-dashboard/progress/`

## Important Correction

The current implementation is not the full handoff architecture yet.

Most page logic still lives inside `frontend/admin/src/admin/AdminApp.tsx`. It works and
builds, but the next implementation pass must split it into the target module
structure from `ARCHITECTURE-HANDOFF.md`.

## Next Required Work

Refactor the current MVP into real module files:

```txt
frontend/admin/src/admin/apps/command-center/
frontend/admin/src/admin/apps/learners/
frontend/admin/src/admin/apps/adventure-content/
frontend/admin/src/admin/apps/business-model/
frontend/admin/src/admin/shared/layout/
frontend/admin/src/admin/shared/components/
frontend/admin/src/admin/shared/hooks/
frontend/admin/src/admin/routes/
```

Create proper pages and tabs:

- `apps/learners/pages/LearnersListPage.tsx`
- `apps/learners/pages/LearnerDetailPage.tsx`
- `apps/learners/tabs/LearnerProfileTab.tsx`
- `apps/learners/tabs/LearnerGoalsTab.tsx`
- `apps/learners/tabs/LearnerProgressTab.tsx`
- `apps/learners/tabs/LearnerAdventureTab.tsx`
- `apps/learners/tabs/LearnerSystemTab.tsx`
- `apps/adventure-content/pages/AdventureContentListPage.tsx`
- `apps/adventure-content/pages/AdventurePhaseDetailPage.tsx`
- `apps/adventure-content/tabs/*`
- `apps/business-model/*`
- `apps/command-center/*`

Then implement the remaining gates:

- Study Areas;
- Catalog;
- Guided Study;
- Reward Economy;
- Learner Progress;
- Content Integrity;
- System Health.

## Write Action Boundary

Do not add fake write actions.

Until Django exposes real admin endpoints, keep actions such as suspend user,
reset progress, edit content, publish phase, grant item, or rebalance rewards
disabled, omitted, or explicitly marked as a planned backend gap.

## Local Admin Login

The local dev superuser can be created or updated with:

```bat
bats\backend\admin-superuser.bat
```

Default local credentials:

```txt
username: admin
password: admin123
email: admin@localhost.test
```

To override before running the bat:

```bat
set DJANGO_SUPERUSER_USERNAME=admin
set DJANGO_SUPERUSER_EMAIL=admin@localhost.test
set DJANGO_SUPERUSER_PASSWORD=YourLocalPassword123!
set DJANGO_SUPERUSER_RESET_PASSWORD=true
bats\backend\admin-superuser.bat
```

The command is intentionally repeatable and non-interactive. It should be used
instead of manual `createsuperuser` for local setup.

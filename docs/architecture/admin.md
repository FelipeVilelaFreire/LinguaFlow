# Admin Architecture

LinguaFlow now has two admin surfaces.

Strategic decision: the React admin is the only surface approved for aggressive
TemplateShared-style rebuilding. Do not use the admin rebuild as permission to
restart `backend/`, `frontend/packages/shared-core/`, `frontend/web/` or `frontend/mobile/`.

## 1. Django Admin

URL:

```txt
http://localhost:8001/admin/
```

Purpose:

- direct database maintenance
- content inspection
- user and permission management
- emergency edits

Admin registrations are split by app:

```txt
backend/apps/accounts/admin.py
backend/apps/learning/admin.py
backend/apps/goals/admin.py
backend/apps/progress/admin.py
```

## 2. React Admin

Folder:

```txt
frontend/admin/
```

URL:

```txt
http://localhost:5178
```

Purpose:

- operational dashboard
- user and goal operations
- content and adventure coverage overview
- progress/SRS investigation
- business model projections
- system endpoint maturity

It authenticates through the normal JWT login endpoint:

```txt
POST /api/auth/login/
```

Then it reads staff-only endpoints:

```txt
GET /api/admin-dashboard/summary/
GET /api/admin-dashboard/users/
GET /api/admin-dashboard/goals/
GET /api/admin-dashboard/content/
```

The backend class is:

```txt
backend/apps/accounts/admin_api.py
```

All React Admin endpoints require:

```py
IsAdminUser
```

So the user must be staff/superuser.

## Why This Split

Django Admin is best for direct model management.

React Admin is best for product-facing operations: metrics, monitoring, support, and quick investigation without exposing raw model forms as the primary experience.

## Rebuild Contract

The React admin follows `docs/ADMIN-SPEC.md`.

- `frontend/admin/src/admin/apps/**` owns config-driven modules.
- `frontend/admin/src/admin/shared/**` owns reusable admin render helpers.
- Visible labels come from `STRINGS.admin.*`.
- Backend admin APIs remain staff-only and must enforce permissions.
- Financial views are projection/planning surfaces until backend billing models
  exist.

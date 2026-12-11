# Backend Django Standard

Django/DRF is the backend source of truth.

## Required Stack

- Django
- Django REST Framework
- Simple JWT
- django-filter
- drf-spectacular
- corsheaders
- SQLite default for local development
- PostgreSQL-ready configuration for staging/production

## Project Structure

Django projects must keep project configuration and product apps separated:

- `backend/config/` is project-level Django configuration only: settings,
  root URLs, ASGI, WSGI, CORS, DRF, JWT, database, static/media, logging, and
  global URL includes.
- `backend/apps/` is the product/domain layer: `core`, `users`, `audit`,
  `admin_api`, and one app per domain entity.
- Domain apps must never be created directly under `backend/`. Do not create
  `backend/orders/`, `backend/providers/`, or `backend/users/`; create
  `backend/apps/orders/`, `backend/apps/providers/`, and
  `backend/apps/users/`.
- `apps/core/` is shared backend infrastructure, not product-specific business
  logic: base models, managers, base permissions, pagination, exceptions, and
  small backend utilities.
- `apps/users/` always owns custom user, auth serializers/views, JWT-related
  user endpoints, and `ensure_dev_superuser`.
- Entity apps start simple. Add `services.py` for write/domain operations and
  `selectors.py` for complex read/query code only when the app has enough
  logic to justify the split.

Canonical shape:

```text
backend/
|-- manage.py
|-- requirements.txt
|-- .env.example
|-- .gitignore
|-- README.md
|-- config/
|   |-- __init__.py
|   |-- urls.py
|   |-- asgi.py
|   |-- wsgi.py
|   `-- settings/
|       |-- __init__.py
|       |-- base.py
|       |-- development.py
|       `-- production.py
`-- apps/
    |-- core/
    |   |-- __init__.py
    |   |-- apps.py
    |   |-- models.py
    |   |-- permissions.py
    |   |-- pagination.py
    |   |-- exceptions.py
    |   `-- utils.py
    |-- users/
    |   |-- __init__.py
    |   |-- apps.py
    |   |-- models.py
    |   |-- serializers.py
    |   |-- views.py
    |   |-- urls.py
    |   |-- admin.py
    |   `-- management/
    |       `-- commands/
    |           `-- ensure_dev_superuser.py
    `-- {entity}/
        |-- __init__.py
        |-- apps.py
        |-- models.py
        |-- serializers.py
        |-- views.py
        |-- urls.py
        |-- admin.py
        |-- permissions.py
        |-- services.py      # add when domain writes grow
        |-- selectors.py     # add when read/query logic grows
        `-- tests/
```

## Local Environment

Generated projects must commit `.env.example` and gitignore `.env`,
`db.sqlite3`, and `db.sqlite3-journal`.

Local Django development defaults to SQLite:

```env
SECRET_KEY=unsafe-local-dev-key-change-me
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

DATABASE_ENGINE=sqlite
DATABASE_NAME=db.sqlite3

DJANGO_SUPERUSER_EMAIL=admin@localhost.test
DJANGO_SUPERUSER_USERNAME=admin
DJANGO_SUPERUSER_PASSWORD=ChangeMeLocal123!
DJANGO_SUPERUSER_RESET_PASSWORD=false
```

Staging/production switch to PostgreSQL with env vars:

```env
DATABASE_ENGINE=postgresql
DATABASE_NAME=...
DATABASE_USER=...
DATABASE_PASSWORD=...
DATABASE_HOST=...
DATABASE_PORT=5432
```

Settings should default to SQLite only when `DEBUG=True`; when `DEBUG=False`,
default to PostgreSQL so deploys fail fast if database env vars are missing.

## Dev Superuser

Create `apps/users/management/commands/ensure_dev_superuser.py` and the required
`__init__.py` package files. It must:

- read credentials from `.env`;
- create the local admin if missing;
- make the user staff/superuser;
- optionally reset password only when `DJANGO_SUPERUSER_RESET_PASSWORD=true`;
- be idempotent;
- never be treated as production provisioning.

Do not use interactive `createsuperuser` in setup scripts or README commands.

## Backend Responsibilities

Backend owns:

- auth and session authority;
- permissions and role checks;
- validation and state transitions;
- admin access;
- verification workflow;
- marketplace/payment/order rules when present;
- scoring, matching, metrics, moderation, and audit logs when present;
- soft delete/recovery when applicable.

## Password Policy

Backend serializers/services must enforce the same password policy exposed by
shared-core:

- minimum 8 characters;
- at least one uppercase letter;
- at least one lowercase letter;
- at least one number;
- confirm-password match when the endpoint receives confirmation.

Applies to register, reset password, change password, admin create user, admin
reset password, and onboarding flows that create credentials. Return structured
errors that frontends can render inline.

## API Contract

Use DRF serializers as the external API contract. Shared-core may expose
camelCase app models, but API serializers may expose snake_case. Shared-core
must own mappers between API DTOs and app models.

Frontend screens must not manually transform API DTOs.

## Apps

Create Django apps according to `PROJECT-SPEC.md` and `APP-BLUEPRINT.md`.

Generic required apps:

- `core`
- `users`
- one app per domain entity
- `admin_api` only when the admin surface needs dedicated endpoints

Domain-specific app lists are examples only and must not be copied into an
unrelated product.

## Permissions

All admin endpoints require backend permissions. Do not rely on frontend route
guards as security.

Every queryset that returns user-owned data must filter by the current user or
authorized organization.

## Migrations

Generated local setup may run `python manage.py makemigrations` for the first
pass, then `python manage.py migrate`.

Keep generated models database-portable by default. If the blueprint requires
PostgreSQL-only features such as PostGIS, GIN/GiST indexes, or
PostgreSQL-specific fields, document that decision and switch local setup to
PostgreSQL for that project.

## Seeds

Include safe local seed commands for:

- local demo users and roles;
- dev superuser from `.env`;
- taxonomy/reference data;
- realistic dashboard/list data;
- admin demo queues;
- audit/activity records when useful.

Seed data must be documented, local-only by default, and aligned with backend
types and shared-core view models.


# Backend Template

Backend is the product authority. Build it before shared-core and render
surfaces.

## Canonical Documents

- `../BACKEND-DJANGO.md`
- `BACKEND-REFERENCE-IMPLEMENTATION.md`
- `../BACKEND.md`
- `../DATA-SEEDING.md`
- `../I18N.md`
- `../TEMPLATE-QUALITY-GATE.md`

## Required Django Shape

```text
backend/
  config/
    settings.py
    urls.py
    asgi.py
    wsgi.py
  apps/
    core/
    users/
    audit/              # when admin/audit is required
    admin_api/          # when admin needs dedicated operation endpoints
    {domain_app}/
  manage.py
  README.md
```

Do not create domain apps directly under `backend/`.

## Reference Examples

Before implementing backend code, copy/adapt the examples in:

- `examples/core/` for shared models, permissions, and pagination;
- `examples/users/` for session/profile/password/dev-superuser flows;
- `examples/entity/` for the default app shape: model, serializer, permission,
  selector, service, viewset, URL, seed command, and tests;
- `examples/notifications/` for notification models, device tokens,
  serializers, services, and endpoints when authenticated users need badges,
  action notifications, or push;
- `examples/admin_api/` for admin operational endpoints.

These examples are intentionally generic. Rename apps, models, fields, and
permissions from the project spec, but keep the same ownership boundaries.

## Backend Must Own

- permissions and roles;
- serializer validation;
- business state transitions;
- create/update/delete authorization;
- admin access boundaries;
- moderation/review decisions;
- scoring, progress, rewards, payments, and matching;
- notifications, unread counts, action-required state, device tokens, and push
  delivery state when notifications exist;
- seed commands and demo data;
- audit events for risky admin actions.

## Required Local Defaults

- SQLite for local first run unless the project specifically requires another
  database.
- `ensure_dev_superuser` command instead of interactive `createsuperuser`.
- `.env.example` committed; local `.env`, `db.sqlite3`, and journals ignored.

## Handoff To Shared-Core

After endpoints exist, define DTOs and app models in shared-core. UI surfaces
must consume backend through shared-core services, not direct ad hoc calls.

# Backend Reference Implementation

Use these examples as the default Django/DRF shape for new projects. The goal is
to make backend product truth concrete enough that shared-core and UI layers do
not invent rules.

## Example Families

- `examples/core/`: reusable backend infrastructure such as base models,
  permissions, pagination, and exceptions.
- `examples/users/`: session/profile/auth examples, password validation,
  and `ensure_dev_superuser`.
- `examples/entity/`: a complete entity app with model, serializer, service,
  permission, viewset, URL, seed command, and focused tests.
- `examples/admin_api/`: admin dashboard/profile/action examples when admin
  needs dedicated operational endpoints.

## Default App Contract

A real domain app should include:

- `models.py`: database shape and portable constraints;
- `serializers.py`: API contract and serializer validation;
- `permissions.py`: object and action permissions;
- `services.py`: create/update/delete/state transition rules;
- `selectors.py`: complex query/read behavior only when needed;
- `views.py`: thin viewsets that call serializers/services/selectors;
- `urls.py`: router registration;
- `management/commands/seed_{app}.py`: safe local demo data;
- `tests/`: serializer, service, permission, and endpoint tests.

## Rules

- Viewsets are adapters. They do not decide product truth.
- Serializers validate API shape. Services execute product-changing actions.
- Permissions must exist for list, retrieve, create, update, delete, and admin
  actions.
- Every user-owned queryset filters by the current user or authorized
  organization.
- Seeds must be idempotent and safe for local/dev.
- Tests must cover at least one allowed path and one denied path.


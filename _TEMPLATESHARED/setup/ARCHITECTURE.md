# Architecture

This template uses a layered product architecture:

1. Backend: source of truth.
2. Shared-core: contracts, view models, hooks, mappers, strings, routes, validation, theme tokens.
3. Web/mobile/admin: render-only platform apps.

## Dependency Direction

Allowed:

- web -> shared-core
- mobile -> shared-core
- admin -> shared-core
- shared-core -> API contract/types only
- backend -> database/storage/services

Forbidden:

- screens owning business rules;
- admin bypassing backend permission rules;
- duplicated validation across apps;
- visible copy outside STRINGS;
- direct API DTO transformation in screens.
- duplicated auth/password validation inside screens.

## Product-First Rule

Architecture must support a polished first product experience. Do not sacrifice visual completeness just because the backend is incomplete. Use seeded view models where needed, while keeping contracts aligned with backend models.

## Interaction Ownership

- Shared-core owns password policy constants, validators, auth form hooks, and
  view models.
- Backend enforces the same password policy in serializers/services.
- Web/mobile/admin own only the rendering of modals, sheets, forms, and
  animations.
- BottomModal/card-stack effects are platform UI infrastructure, not domain
  logic.

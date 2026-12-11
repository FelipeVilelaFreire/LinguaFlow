# Planning Gate

Do not code from a one-line idea. Planning must produce enough detail that the
executor can build complete first-pass screens without inventing product scope.

## Required Artifacts

- `docs/PROJECT-SPEC.md`
- `docs/APP-BLUEPRINT.md`
- `docs/SCREEN-SPECS/` or a complete `docs/SCREEN-SPEC.md`
- `docs/ADMIN-SPEC.md` when admin exists
- `docs/PARITY-AUDIT.md` when web and mobile both exist
- `docs/LOCAL-RUNTIME.md` or equivalent local setup notes

## Required Decisions

- platforms: backend, web, mobile, admin;
- roles and permission matrix;
- primary entities and relationships;
- primary routes/screens;
- admin navigation and daily workflows;
- create/edit/detail loop for the main entity;
- onboarding and first-run completion;
- seeded/demo data;
- backend source-of-truth rules;
- shared-core contracts;
- theme and language controls;
- `.env.example` variables and local database profile;
- screenshots/routes to inspect before completion.

## Blocker Rule

If a route, role, entity, action, or state is not in the blueprint, do not build
it. Update the spec first.

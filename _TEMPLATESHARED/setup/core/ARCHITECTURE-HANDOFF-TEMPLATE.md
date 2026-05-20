# Architecture Handoff Template

The Architect creates `ARCHITECTURE-HANDOFF.md` from this template. The
Implementer reads it before coding.

```md
# Architecture Handoff

## Status

- Ready for implementation: yes/no
- Stitch reviewed: yes/no/not used
- Open blockers:

## Product Summary

## Platforms

- Backend:
- Shared-core:
- Web:
- Mobile:
- Admin:

## Routes

## Roles And Permissions

## Entities And Relationships

## Backend Truth

List every rule the backend must own.

## BFF Boundaries

List any API routes/BFF bridges and what they are allowed to do.

## Shared-Core Contracts

- DTOs:
- Mappers:
- Services:
- Hooks/view models:
- Routes:
- Validation:
- STRINGS domains:
- Theme contracts:

## Flow Recipes Used

- Primary Entity Flow:
- Auth And Account Flow:
- Notifications Flow:
- Admin Operations Flow:
- Strategic Admin Model Flow:

## Examples To Copy

Copy/adapt these from `COPY-MAP.md`:

## Screens

For each screen:

- route:
- purpose:
- view model:
- visible states:
- primary actions:
- empty state:
- error state:
- permissions:
- strings domain:
- design notes:

## Admin

- sidebar groups:
- dashboard cards:
- list pages:
- detail tabs:
- forms:
- modals:
- profile/account:

## Notifications

- types:
- categories:
- action-required flows:
- push needed:
- env needed:

## Env

- backend:
- web:
- mobile:
- admin:

## Seeds

## Visual References

Link or describe Stitch/screenshots and any Architect adjustments.

## Quality Gates

Checks the Implementer must run:

## Notes For Implementer

Do not change architecture decisions silently. If implementation reveals a
missing decision, update this handoff or the relevant spec before coding the
decision.

After initial implementation, create `docs/IMPLEMENTATION-REPORT.md` with a
Template Status section. The section must state that the initial template has
been consumed and future Codex sessions should read project docs first:

- `AGENTS.md`;
- `CODEX.md`;
- `docs/PROJECT-SPEC.md`;
- `docs/APP-BLUEPRINT.md`;
- `docs/ARCHITECTURE-HANDOFF.md`;
- `docs/IMPLEMENTATION-REPORT.md`.
```

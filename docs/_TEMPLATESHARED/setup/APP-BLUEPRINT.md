# App Blueprint

This file defines the product boundary. Do not invent outside it.

Before implementation, generate a project-specific `docs/PROJECT-SPEC.md` from
`PROJECT-SPEC-TEMPLATE.md`. That spec must define:

- product idea, audience, and first-run promise;
- platforms to build: web, mobile, admin, backend;
- roles and permissions;
- primary entities;
- primary routes/screens;
- admin scope;
- persona/mode model when one account can act in multiple contexts;
- primary create/edit/detail loop;
- onboarding path and completion behavior;
- local runtime profile;
- Django backend structure: `backend/config/` for project configuration and
  `backend/apps/` for product/domain apps;
- seed/demo data;
- auth, onboarding, and password requirements;
- theme/i18n requirements;
- non-goals and open decisions.

For every primary screen, create a screen spec from
`SCREEN-SPEC-TEMPLATE.md`. If admin exists, also create `docs/ADMIN-SPEC.md`
from `ADMIN-SPEC-TEMPLATE.md`.

## Required Product Domains

The template must support projects with these common domains when specified by the project:

- Public marketing/home experience
- Authentication and onboarding
- User profile and account settings
- Domain dashboard
- Discovery/search/listing surfaces
- Detail pages
- Media/content surfaces
- Marketplace or transaction surfaces when specified
- Notifications
- Admin operations

## YoungTalent Reference Domain

This section is an example domain only. Replace it for new products.

When the product is YoungTalent, the allowed product surface is:

- Public home / landing page
- Auth: login, register, forgot password, logout, session restore
- Onboarding: role selection, athlete profile start, professional profile start, completion checklist
- Athlete profile/dossier
- Professional profile
- Tactical quiz and archetype result
- Media upload and media library
- Professional feed
- Discover athletes
- Athlete detail
- Shortlists and saved athletes
- Scout reports
- Marketplace services, orders, deliverables, reviews
- Verification requests, evidence, decisions, badges
- Notifications
- Settings
- Admin dashboard and operational modules

## Allowed Roles

Use only roles specified by the project. Example roles for YoungTalent:

- `athlete`
- `scout`
- `analyst`
- `agent`
- `club_recruiter`
- `organization_admin`
- `admin`

## Multi-Modality Taxonomy

Taxonomy must start multi-modality:

`Category -> Sport/Modality -> positions/archetypes/skills/metrics`

Seed only football for MVP unless project-specific docs say otherwise.

## Product Rule

If a page is listed in `SCREEN-SPEC.md`, build it as a real first pass. If a page is not in the blueprint, do not add it without an explicit project doc update.

For products with public/user-facing profiles, listings, catalog items,
services, posts, or similar entities, the blueprint must identify the primary
create/edit/detail loop. The create/edit screen should mirror the final detail
or public page unless the entity is admin-only.

If the same account can act in multiple contexts, the blueprint must define
persona modes, allowed roles, mode-aware routes, and the default post-login
destination.

Any auth/password screen must follow `INTERACTION-PATTERNS.md`:

- minimum 8 characters;
- at least one uppercase letter;
- at least one lowercase letter;
- at least one number;
- confirm password must match.

# Project Spec Template

Copy this file to `PROJECT-SPEC.md` for each new project before implementation.
The planner may ask short questions to complete missing fields, but the executor
must not invent product scope.

## Product Identity

- Project slug:
- Display name:
- One-sentence product:
- Target users:
- Primary problem:
- Primary success metric:
- Brand direction:
- Logo/mark source:
- Wordmark needed: yes/no
- Light logo asset:
- Dark logo asset:
- App icon/favicon asset:
- Brand welcome phrase:
- Short tagline:
- Calm design direction:
- First-run "this feels real" moment:

## Platforms

- Web public app: yes/no
- Authenticated web app: yes/no
- Native mobile app: yes/no
- Admin app: yes/no
- Public marketing site: yes/no

## Roles

List every role and what it can do.

| Role | Purpose | Can access web | Can access mobile | Can access admin | Notes |
|------|---------|----------------|-------------------|------------------|-------|
| user | | | | | |
| admin | | | | | |

## Persona Modes

Complete this when one account can act in multiple contexts.

| Mode | Who can enter | Default route | Primary nav | Selected entity | Notes |
|------|---------------|---------------|-------------|-----------------|-------|
| user | | | | | |
| creator/provider/instructor | | | | | |

## Entities

List domain entities. Include relationships and ownership rules.

| Entity | Key fields | Relationships | Owner | Backend rules |
|--------|------------|---------------|-------|---------------|
| | | | | |

## Primary Routes

Every route must have a purpose. Do not add routes just to fill navigation.

| Platform | Route | Screen | Auth | Roles | Purpose |
|----------|-------|--------|------|-------|---------|
| web | / | PublicHome | public | all | |
| web | /dashboard | Dashboard | required | | |
| mobile | /(tabs)/home | Home | required | | |
| admin | /admin | AdminDashboard | admin | admin | |

## Core Create/Edit/Detail Loop

For the main profile/listing/catalog/content entity:

- Primary entity:
- Create route:
- Edit route:
- Detail/public route:
- Admin list/detail route:
- Does create/edit mirror public detail: yes/no
- Preview/view-public-profile action:
- Post-save destination:
- Seeded demo entity:

## Screens

For each primary screen, create or reference a screen spec using
`SCREEN-SPEC-TEMPLATE.md`.

| Screen | Platform | Primary data | Empty state | Main action |
|--------|----------|--------------|-------------|-------------|
| | | | | |

## Admin Scope

If admin exists, complete `ADMIN-SPEC.md` from `ADMIN-SPEC-TEMPLATE.md`.

- Admin roles:
- Admin entities:
- Dashboard metrics:
- Moderation/review queues:
- Audit needs:
- Dangerous actions requiring confirmation:

## Data And Seeds

- Required local demo users:
- Required taxonomy/reference data:
- Required list/table demo data:
- Required dashboard metrics:
- Seed source of truth: backend seed command / shared-core demo view models / both

## Auth And Permissions

- Auth method:
- Session persistence:
- Route guard rules:
- Backend permission rules:
- Admin permission rules:
- Password policy: minimum 8 characters, uppercase, lowercase, number
- Confirm password required on: register/reset/change/admin create-user

## Login And Onboarding

- Login visual tone:
- Register visual tone:
- Onboarding required: yes/no
- Onboarding steps:
- Welcome step benefits:
- Progress indicator style:
- Completion/success action:
- Skip allowed: yes/no
- Mobile behavior: BottomModal / full-screen wizard / route

## Theme And I18N

- Default locale:
- Required locales: `pt-BR`, `en`, `de-DE`
- Theme modes: light/dark/system
- Product visual tone:
- Imagery/domain assets needed:

## Interaction Patterns

- General mobile/mobile-viewport modals use BottomModal: yes
- Simple warning/confirm exception allowed: yes
- Forms/filters/pickers/multi-step overlays require bottom sheet: yes
- Mobile card-stack sheet effect desired: yes/no
- Any project-specific overlay exceptions:

## Context And Orientation

- Active nav required: yes
- Breadcrumbs required: admin yes, app yes/no
- Step/wizard trail required:
- Mode switcher/badge required:
- Unsaved-change behavior:
- Success state behavior:

## Local Runtime

- Django local database: SQLite by default
- PostgreSQL local exception needed: yes/no
- If yes, explain the PostgreSQL-only feature:
- Dev admin credentials come from `.env`: yes
- Local seed command required: yes/no

## Business Model

- Revenue model:
- Pricing assumptions:
- Cost drivers:
- Admin financial model needed: yes/no

## Integrations

| Integration | Purpose | Required for first pass | Mock/seed fallback |
|-------------|---------|-------------------------|--------------------|
| | | | |

## Explicit Non-Goals

List what must not be built in the first pass.

- 

## Open Questions

The planner must resolve these before execution or mark the project as blocked.

- 

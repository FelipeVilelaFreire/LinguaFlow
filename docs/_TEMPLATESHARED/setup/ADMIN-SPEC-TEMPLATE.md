# Admin Spec Template

Copy this file to `ADMIN-SPEC.md` when the project includes an admin app.
Admin exists to operate the product. It is not a second marketing site.

## Admin Purpose

- Who uses admin:
- Main daily admin job:
- Highest-risk admin action:
- Backend permission model:
- Calm admin design direction:

## Admin Roles

| Role | Scope | Allowed sections | Forbidden actions |
|------|-------|------------------|-------------------|
| admin | global | all | |
| organization_admin | limited | | |

## Navigation

| Sidebar group | Page | Route | Roles | Purpose |
|---------------|------|-------|-------|---------|
| Overview | Dashboard | /admin | admin | |
| Operations | | | | |

## Dashboard

Required dashboard modules:

- Operational KPIs:
- Pending review queues:
- Risk/alert cards:
- Recent activity:
- Setup completeness:
- Business/financial readout if required:

## Entity Pages

Every admin entity needs list and detail behavior.

| Entity | List route | Detail route | Primary action | Dangerous actions |
|--------|------------|--------------|----------------|-------------------|
| | | | | |

## List Page Contract

For each list page define:

- Columns:
- Search fields:
- Filters:
- Sorts:
- Status chips:
- Row actions:
- Row click detail navigation:
- Bulk actions:
- Empty state:
- Error state:

## Detail Page Contract

Detail pages should use tabs or sections. Use real operational categories.

| Tab/section | Purpose | Data source | Editable | Roles |
|-------------|---------|-------------|----------|-------|
| Info | identity and metadata | | | |
| Permissions | access and roles | | | |
| Relationships | related records | | | |
| Commercial | pricing/orders/payments | | | |
| Media | uploads/content | | | |
| Moderation | review state | | | |
| Metrics | activity and outcomes | | | |
| System | audit/history | | | |

## Admin Forms And Overlays

- Create-user password rules visible:
- Reset-password confirm field:
- Mobile viewport modal behavior:
- BottomModal required for forms/filters:
- Confirmation-only modal exceptions:
- Dangerous action confirmation copy keys:

## Admin Auth

- Login route:
- Backend endpoint:
- `/me` endpoint:
- Token storage:
- Forbidden role destination:
- Expired session behavior:

## Context And Navigation

- Breadcrumbs:
- Active sidebar state:
- Topbar search:
- Theme/language/account controls:
- Mobile sidebar behavior:
- Detail page back behavior:
- Sidebar groups and icon choices:

## Audit And Safety

- Actions requiring confirmation:
- Actions requiring reason/comment:
- Audit events:
- Soft-delete/recovery behavior:

## Seeds

Admin first run must have realistic data:

- Dashboard metrics:
- Queues:
- List rows:
- Detail records:
- Audit events:

## Visual Standard

- Dense operations UI:
- Tables and filters:
- Compact cards:
- No landing-page hero treatment:
- Theme/language controls present:

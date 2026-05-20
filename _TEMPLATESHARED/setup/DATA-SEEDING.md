# Data Seeding Standard

The first product pass must look populated.

## Backend Seeds

Add management commands for local demo data:

- users and roles;
- dev superuser from `.env` through an idempotent command;
- taxonomy;
- domain entities;
- admin queues;
- activity/audit data.

## Shared-Core Seeds

When backend endpoints are not complete, shared-core may expose seed-backed view models.

Seeds must:

- match real domain types;
- be clearly named as demo data;
- be easy to replace with API services;
- never contain fake product rules outside the blueprint.

## UI Requirement

Public home, dashboards, discovery, admin tables, and marketplace/list pages must show meaningful data in the first run.

Seeded users must use passwords that satisfy the shared password policy:
minimum 8 characters, uppercase, lowercase, and number.

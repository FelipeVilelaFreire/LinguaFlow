# Render-Only And BFF Boundaries

This file prevents the most expensive architecture drift: product truth moving
from backend/shared-core into screens or API-route bridges.

## Backend Source Of Truth

Backend decides:

- authorization and role checks;
- object ownership;
- payments and plan access;
- progress, completion, rewards, scoring, and correctness;
- verification, moderation, matching, and ranking;
- invite/accept/reject state;
- notification creation and read/action state;
- admin authority;
- important validation and state transitions.

## BFF Boundary

BFF/API routes may:

- bridge framework sessions/cookies;
- proxy backend requests;
- normalize response envelope shape;
- protect server-only tokens;
- handle SSR/RSC integration;
- set cache headers when the backend contract allows it.

BFF/API routes must not:

- decide whether a user can access a product feature;
- calculate prices, rewards, correctness, progress, or moderation results;
- create product notification truth locally;
- bypass backend permissions;
- invent DTOs that screens consume without shared-core types/mappers;
- hide backend errors in generic success/failure states.

## Shared-Core Boundary

Shared-core owns client-side orchestration:

- DTO/app model types;
- mappers;
- services;
- hooks/view models;
- route helpers;
- validation helpers that mirror backend rules;
- permission display helpers;
- modal/open/close state;
- loading/error/empty/populated state;
- optimistic UI state when backed by a real backend mutation.

Shared-core must not become a second backend. It can prepare payloads and
orchestrate UI flow, but backend confirms product results.

## Render Surface Boundary

Web, mobile, and admin may:

- render view model fields;
- call hook handlers;
- hold local ephemeral UI state such as focused input or expanded section;
- perform platform navigation using shared route decisions;
- render CSS Modules or `.styles.ts` token-based styles.

Web, mobile, and admin must not:

- call backend directly outside shared-core/admin service patterns;
- transform backend DTOs inside components;
- duplicate business validation that belongs in shared-core/backend;
- decide permissions from local-only state;
- create hardcoded labels, colors, or route constants;
- use browser `alert()`/`confirm()` for product actions.

## Screen Review Questions

Before finishing a screen, answer:

- Is every visible string from STRINGS?
- Is every static style from CSS Module/`.styles.ts` and tokens?
- Does the component consume a service/hook/view model instead of owning rules?
- Are backend DTO fields mapped before rendering?
- Does the backend still decide product truth?
- If this route uses a BFF, is the BFF only a bridge?

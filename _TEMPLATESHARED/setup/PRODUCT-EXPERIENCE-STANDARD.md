# Product Experience Standard

The first generated version must feel like a real product.

Use `PRODUCT-POLISH-PATTERNS.md` for the detailed standard on calm design,
login, onboarding, persona modes, context/orientation, and create/edit/detail
parity.

## First Open Standard

When the user opens the web app, they should see:

- a polished public home or authenticated dashboard;
- a strong login/register experience when auth exists;
- a guided onboarding experience when the product needs first-run setup;
- complete layout with nav;
- theme toggle;
- language switcher;
- realistic seeded content;
- clear CTAs;
- no placeholder-only sections.

## Visual Completeness

Every primary screen must include:

- purposeful header/title;
- useful body content;
- realistic data, cards, tables, forms, charts, or lists;
- loading state;
- empty state;
- error state;
- responsive layout;
- keyboard-accessible controls;
- mobile layout behavior;
- correct overlay behavior: bottom sheets for content-heavy mobile flows;
- polished form feedback, including password requirement checklists where relevant.
- clear orientation: where the user is, what step they are on, and what happens next.

## Seeded Reality

If the backend is not fully integrated yet, shared-core must expose seed-backed view models so UI still looks populated. Seed data must match backend types.

## No Placeholder Rule

Forbidden:

- pages that only say "coming soon";
- dashboards with only one empty state;
- admin pages with no data table;
- public home with only title and button;
- unused routes just to satisfy navigation;
- hardcoded visible text in components;
- auth forms that hide password requirements until backend failure;
- mobile forms/filters/pickers squeezed into desktop-style centered modals.
- create/edit flows that feel unrelated to the final public/detail page;
- onboarding that is only a long undirected form.

## Required App-Level Controls

Web and admin must include:

- light/dark mode toggle;
- language selector for `pt-BR`, `en`, `de-DE`;
- session-aware navigation;
- user/account menu;
- clear logout flow.

Mobile must include:

- theme-aware components;
- language-aware strings;
- first-pass tab/navigation shell where applicable;
- real screens for the primary mobile flows.

Auth/password flows must include:

- minimum 8 characters;
- uppercase/lowercase/number checklist;
- confirm-password field where credentials are created or changed;
- inline mismatch and backend errors;
- disabled/loading submit states.

## Core Loop Standard

For SaaS, marketplace, profile, catalog, and content products, the first pass
should prove the core loop:

- login/register;
- guided onboarding or first-run setup;
- create/edit the primary entity;
- view the saved entity as a real detail/profile page;
- admin can inspect/manage that same entity.

If the blueprint omits creation, document why.

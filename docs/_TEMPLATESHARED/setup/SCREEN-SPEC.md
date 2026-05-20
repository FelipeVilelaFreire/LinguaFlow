# Screen Spec

This document defines the expected first-pass screens. Project-specific docs may add details, but must preserve the completeness standard.

## Public Home

Purpose: explain the product and drive signup/discovery.

Required sections:

- hero with product name, clear value proposition, primary CTA, secondary CTA;
- featured entity grid/cards based on project domain;
- how it works;
- trust/verification or quality signals;
- marketplace/professional preview when applicable;
- final CTA.

For YoungTalent featured athlete cards:

- photo/avatar or generated placeholder image;
- name;
- age;
- position;
- city/state;
- archetype;
- verification badge;
- profile completion;
- metric highlights;
- CTA to view profile.

## Auth

Screens:

- login;
- register;
- forgot password;
- route guard behavior.

Auth screens must include:

- product/brand signal;
- short value-oriented subtitle;
- polished form layout;
- icons or clear affordances for fields when the design system supports them;
- show/hide password action where password is entered;
- inline validation;
- password checklist on register/reset/change forms;
- confirm password field where a password is created or changed;
- backend error display;
- disabled/loading submit state;
- links between login/register/forgot;
- language/theme controls visible or reachable.

## Onboarding

When onboarding exists, it must be a guided experience:

- welcome step with concrete benefits;
- progress indicator or wizard trail;
- back/skip/next/finalize behavior;
- sticky or persistent footer actions;
- loading/error states for save;
- success/completion screen with next action;
- mobile BottomModal or full-screen wizard behavior defined in the screen spec.

Do not replace onboarding with one long generic form unless the product is
explicitly a simple admin-only tool.

Password checklist requirements:

- minimum 8 characters;
- at least one uppercase letter;
- at least one lowercase letter;
- at least one number;
- confirmation must match.

## Dashboard

Dashboard must not be empty.

Required:

- summary metrics;
- action checklist;
- recent activity;
- recommended next steps;
- domain-specific cards.

For YoungTalent athlete dashboard:

- profile completion;
- verification status;
- tactical quiz status;
- latest media;
- dossier visibility;
- suggested actions.

## Detail Pages

Detail pages must include:

- header with identity and status;
- primary facts;
- tabs or sections;
- related activity;
- CTA/actions;
- loading/error/empty states.

For entities that users create or edit, detail pages should share sections with
create/edit mode so the saved result matches what users configured.

## Discovery/List Pages

List pages must include:

- filters;
- search;
- sort;
- cards/table;
- selected filters display;
- empty state;
- pagination or "load more" placeholder if needed.

## Marketplace

Marketplace first pass must include:

- service listing cards;
- seller/professional info;
- price or commercial status if blueprint allows;
- order status list;
- order detail page;
- review/deliverable sections.

## Admin

Admin requirements are in `ADMIN.md` and are mandatory.

## Modal/Sheet Notes

Every screen spec that opens an overlay must state:

- overlay type on desktop;
- mobile viewport behavior;
- whether BottomModal is required;
- close/backdrop/Escape behavior;
- sticky footer actions;
- loading/empty/error state inside the overlay.

Content-heavy mobile overlays use BottomModal. Short warning/confirm dialogs may
remain centered.

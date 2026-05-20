# Product Polish Patterns

This document defines the product-quality patterns that make a generated app
feel above a basic scaffold from the first run.

The template should let a user give only a clear idea and still receive a calm,
well-composed, navigable product with strong auth, onboarding, admin, and
create/edit/detail flows.

Use `COMPONENT-SHELL-BLUEPRINTS.md` to turn these standards into actual base
shells before building feature-specific screens.

## Calm Design Standard

Calm design is the default visual strategy.

Build interfaces that feel clear, grounded, and easy to trust:

- one obvious primary action per screen;
- restrained color accents tied to semantic tokens;
- quiet surfaces with strong spacing and hierarchy;
- clear page titles, subtitles, and section labels;
- compact but breathable cards, tables, and forms;
- low-noise motion that helps orientation;
- no decorative blobs/orbs/bokeh;
- no visual overload from too many CTAs, badges, gradients, or icons;
- no empty screens when seeded data can show the intended product;
- no marketing hero treatment inside operational dashboards.

Calm does not mean plain. The app should still look polished:

- login and onboarding should feel intentional;
- admin should feel like a real operations console;
- public/detail pages should show real domain content;
- dark mode and light mode should both look designed, not just inverted.

## Brand Presence Standard

Every generated product must feel like a named product, not a generic scaffold.

Define the brand in `PROJECT-SPEC.md` before implementation:

- display name;
- logo/mark;
- wordmark if needed;
- favicon/app icon;
- light and dark logo variants or a token-safe single-color mark;
- short tagline;
- localized welcome phrase such as `Bem-vindo ao {displayName}`;
- alt/aria text for brand assets.

Required brand placement:

- public home first viewport;
- auth shell: login/register/forgot/reset;
- onboarding welcome step;
- app shell navigation/header where appropriate;
- mobile app header/splash-equivalent surface where appropriate;
- admin login;
- admin sidebar/topbar.

Brand presence should be calm:

- use a small logo/wordmark in app chrome;
- use the full welcome phrase only on entry moments like login, register,
  onboarding, and first-run screens;
- do not repeat oversized logos on every internal screen;
- do not hardcode brand copy directly in components;
- brand colors still go through theme tokens.

If a real logo asset is not provided, generate a simple text/initials mark and
document it as temporary in the project spec.

## Strong Login Standard

Login/register should never be a generic form dropped on a blank page.

Required:

- product/brand signal;
- logo or wordmark;
- localized welcome/title copy using the product display name;
- short value-oriented subtitle;
- email/username field with icon;
- password field with show/hide action;
- forgot-password path when auth supports it;
- register/login toggle;
- inline field errors and backend errors;
- disabled/loading submit state;
- optional social login section only if the project supports it;
- theme-aware surfaces and text;
- language/theme controls visible or reachable.

Generate this through the AuthShell and PasswordChecklist blueprints when the
project has auth.

On mobile viewport, auth forms that appear inside an overlay should use the
BottomModal pattern unless they are part of a dedicated full-screen auth route.

Register/reset/change password forms must show the shared password checklist:
minimum 8 characters, uppercase, lowercase, number, and confirm-password match.

## Guided Onboarding Standard

If the product needs onboarding, build it as a guided product experience, not a
long raw form.

Required:

- welcome step that explains the outcome and shows 2 to 4 concrete benefits;
- product logo/mark and welcome phrase;
- clear start CTA;
- skip/back behavior where allowed by the product;
- progress indicator or wizard trail;
- persistent footer with back/next/finalize actions;
- disabled/loading states;
- graceful save behavior and inline errors;
- success/completion screen with the next best action;
- seeded choices so the first run is meaningful;
- mobile behavior using BottomModal or full-screen wizard depending on flow
  complexity.

Generate this through the OnboardingShell and WizardTrail blueprints.

Good onboarding steps are usually:

- role/persona selection;
- profile basics;
- preferences/interests/categories;
- location or availability when relevant;
- media/profile image when relevant;
- final success and next action.

Avoid asking for everything at once. Collect enough to make the first session
useful, then let profile/detail edit flows complete the rest later.

## Context And Orientation

Users should always understand where they are, what they are doing, and what
happens next.

Required patterns:

- active navigation state;
- route/page title;
- section title for each major content block;
- breadcrumbs in admin and dense operational apps;
- back button on nested detail/create/edit flows;
- step count or wizard trail in multi-step flows;
- mode/persona badge or switcher when the product supports multiple modes;
- clear unsaved-change behavior for edit flows;
- success screens or toast plus navigation after create/update;
- empty states that explain the next action.

For mobile, the top header or sheet header must carry the same orientation
information: title, back/close, step count when applicable, and primary action
placement.

## Persona/Mode Pattern

When a product has multiple ways for the same account to use the app, define
modes explicitly. Examples:

- user mode;
- creator mode;
- instructor mode;
- provider mode;
- organization/admin mode.

Rules:

- Modes must be defined in `PROJECT-SPEC.md` and `APP-BLUEPRINT.md`.
- Backend owns which modes a user can enter.
- Shared-core owns mode state, route helpers, labels, permissions helpers, and
  view models.
- Web/mobile render the switcher, transition, and mode-specific navigation.
- Persist the last selected mode only after backend/user state allows it.
- URL/route should reflect mode when the mode changes the navigation context.
- If the user owns multiple entities for a mode, provide an entity picker and
  persist the selected entity locally.
- Use a short transition overlay only if it helps orientation.

Do not duplicate the same feature in separate mode folders unless the product
really has different behavior. Prefer mode-aware routes and shared view models.

## Create/Edit Mirrors Public Detail

This is a core template rule for SaaS, marketplaces, profile apps, catalogs,
and demo products:

What the user creates should look like what other users will see.

For public profiles, provider pages, instructor pages, listings, exercises,
services, products, posts, and similar entities:

- create mode, edit mode, and view mode should reuse the same detail sections
  whenever practical;
- the create/edit UI should appear in the same visual structure as the final
  public/detail page;
- fields should map directly to visible sections in the detail page;
- media, hero, map/location, title, description, categories, schedule, pricing,
  contact, amenities, and visibility should be edited where they appear;
- desktop can use a side panel/sidebar for persistent actions;
- mobile should use a fixed/sticky footer for save/continue actions;
- after save, route to the real detail/profile/management page;
- include a "view public profile" or preview action when relevant.

Avoid separate CRUD forms that do not resemble the final result. They are
acceptable only for admin-only technical records.

Implementation pattern:

- a single `EntityDetail` component supports `view`, `create`, and `edit` modes;
- shared-core owns `useEntityEdit` or equivalent form/view model;
- platform components own only rendering and UI-only modal state;
- section components accept `isEditing`, `value`, and `onChange` props;
- validation and mapping live in shared-core/backend;
- backend returns the saved entity and shared-core maps it to the same model the
  detail page uses.

Generate this through the EntityDetailShell blueprint unless the entity is
admin-only.

## Preview-First Demo Rule

For demo/SaaS-first projects, the first generated app should prove the core
loop:

1. User logs in or registers.
2. User completes a short guided onboarding.
3. User creates or edits the main profile/listing/entity.
4. The result appears immediately in the same shape other users/admin will see.
5. Admin can inspect/manage the same entity with real list/detail pages.

If the project includes marketplace, profile, content, or catalog concepts, the
first pass must include at least one create/edit/detail loop for the primary
entity unless the blueprint explicitly postpones creation.

## Admin Polish Standard

Admin should be calm, dense, and operational:

- protected login;
- sidebar with active section;
- topbar with search, theme, language, account;
- breadcrumbs;
- dashboard with real metrics and queues;
- list pages with filters, search, sort, status chips, row actions;
- detail pages with identity header, tabs/sections, metadata, related records,
  audit/history, and dangerous actions behind confirmation;
- compact cards and tables;
- no public landing-page hero treatment.

Admin create/edit flows should also follow the create/edit/detail mirror rule
when the entity has a public or user-facing representation.

## Visual Acceptance

Before finishing a generated project, inspect:

- login/register in light and dark mode;
- onboarding first step, middle step, and success state;
- primary dashboard/home;
- primary create flow;
- saved entity detail/public profile;
- admin dashboard;
- admin list and detail page;
- mobile viewport for any modal/form-heavy flow.

The app is not 10/10 if these screens are technically present but visually
generic, confusing, or disconnected from the product's core loop.

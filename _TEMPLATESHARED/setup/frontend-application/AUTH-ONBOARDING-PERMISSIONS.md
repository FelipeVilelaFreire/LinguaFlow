# Auth, Onboarding, Permissions, And Transitions

These flows are core product infrastructure. They must be generated early, not
added as generic placeholder screens after feature work.

## Ownership

Backend owns:

- session truth and token/cookie validity;
- account status, roles, permissions, plan entitlements, and onboarding
  completion;
- redirects that depend on protected product access.

Shared-core owns:

- session DTOs, mappers, services, hooks, and view models;
- login/register/password form validation;
- onboarding step view models and progress;
- permission helper functions based on backend-confirmed capability flags;
- transition state labels and destinations.

Web, mobile, and admin own rendering:

- shell layout;
- buttons, forms, modals, and alerts;
- platform navigation;
- loading/transition animation.

## Required States

Every generated app with auth must implement:

- checking session;
- unauthenticated;
- authenticated;
- unauthorized;
- onboarding required;
- onboarding in progress;
- onboarding complete transition;
- expired session;
- blocked/suspended account if the backend supports it.

## Modal Rules

Use BottomModal for content-heavy flows on mobile or mobile viewport:

- filters;
- onboarding choices;
- account switcher;
- long warning content;
- multi-option pickers.

Use centered confirm/warning dialogs only for short decisions:

- delete;
- discard changes;
- leave onboarding;
- sign out;
- irreversible admin action;
- permission warning with one clear action.

Never use browser-native alert or confirm APIs in generated apps.

## Transition Screens

Use transition screens when a user is moving between product modes or an async
state has meaningful product context:

- auth success -> dashboard;
- onboarding completed -> first useful screen;
- role changed -> admin/dashboard refresh;
- create/update completed -> detail screen;
- payment/plan confirmed -> unlocked area.

Do not use transition screens for every small loading state. Normal fetches use
inline loading/skeleton states.

# Flow Recipes

Use these recipes to assemble complete flows without duplicating example files.
They are intentionally short. The source examples still live in each area
folder and are listed in `COPY-MAP.md`.

## Primary Entity Flow

Build this for the main product object.

1. Backend:
   - model;
   - serializer;
   - permission;
   - selector;
   - service;
   - viewset;
   - URL;
   - seed command;
   - allowed/denied tests.
2. Shared-core:
   - DTO type;
   - app model type;
   - mapper;
   - service;
   - routes;
   - validation;
   - strings;
   - list/detail/create/edit hooks or view models.
3. Web:
   - route wrapper;
   - list page;
   - detail page;
   - card;
   - create/edit entry using the same detail model.
4. Mobile:
   - list screen;
   - detail screen;
   - card;
   - create/edit entry using the same detail model.
5. Admin, when present:
   - list;
   - detail;
   - tabs;
   - form;
   - row click to detail;
   - compact row actions.

Done only when backend DTO maps through shared-core before any screen renders
the data.

## Auth And Account Flow

1. Backend:
   - password policy;
   - session/profile serializer;
   - auth/session endpoint;
   - dev superuser command.
2. Shared-core:
   - auth DTOs;
   - mapper;
   - service;
   - auth gate hook;
   - password checklist strings and validators;
   - profile/account view model.
3. Web/mobile:
   - auth gate;
   - designed login/register/reset screens;
   - profile/account screen;
   - unauthorized state.
4. Admin:
   - protected shell;
   - account/profile screen for the operator.

Done only when password rules match backend and shared-core, and visible auth
copy is in STRINGS.

## Notifications Flow

1. Backend:
   - notification model;
   - device token model when push exists;
   - notification creation service;
   - unread count endpoint;
   - mark-read and mark-all-read endpoints;
   - action endpoint when notifications can be accepted/rejected;
   - push service only when the blueprint requires push.
2. Shared-core:
   - notification type unions;
   - DTOs;
   - service;
   - text resolver using STRINGS;
   - bell hook;
   - notification screen hook;
   - toast queue hook when useful.
3. Web/mobile/admin:
   - bell;
   - badge;
   - list;
   - action cards;
   - empty/loading/error states;
   - push prompt only where supported.

Done only when every backend notification type exists in shared-core types,
STRINGS, resolver, and UI mapping.

## Admin Operations Flow

1. Backend:
   - admin permissions;
   - admin-safe queryset filtering;
   - admin endpoints only for operational needs;
   - audit events for risky actions.
2. Admin controller:
   - list/detail/form state;
   - filters;
   - selected tab;
   - modal state;
   - permission gate;
   - transition state.
3. Admin render:
   - shell;
   - sidebar;
   - topbar;
   - dashboard;
   - list;
   - detail;
   - tabs;
   - form;
   - warning dialog.

Done only when rows navigate to detail by default and admin copy uses
`STRINGS.admin.*`.

## Strategic Admin Model Flow

Use for financial/planning/simulation tools.

1. Config file owns assumptions, scenarios, sections, and defaults.
2. Pure engine computes outputs.
3. Controller hook owns UI state and persistence.
4. Render component displays the model.
5. CSS module owns styling.
6. STRINGS owns all visible labels.

Done only when business numbers and visible labels are not buried inside one
large JSX file.

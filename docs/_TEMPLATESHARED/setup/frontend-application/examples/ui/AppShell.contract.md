# App Shell Contract

Use this contract for web and mobile app shells.

## Shared-Core Owns

- current user/account view model;
- allowed modes;
- selected entity;
- navigation item labels and route helpers;
- theme/language option labels;
- logout action contract.

## Web Renders

- desktop/sidebar or top navigation;
- responsive mobile nav;
- account menu;
- language/theme controls;
- content outlet.

## Mobile Renders

- tab/stack navigator;
- compact header;
- mode badge or picker;
- account/settings entry;
- safe-area aware content.

## Required State

- loading session;
- authenticated;
- unauthenticated;
- unauthorized;
- switching mode/entity;
- offline or failed session restore when applicable.

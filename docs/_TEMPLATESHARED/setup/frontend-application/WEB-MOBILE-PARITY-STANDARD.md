# Web Mobile Parity Standard

When both web and mobile exist, parity must be designed explicitly.

## Same Behavior

Web and mobile must share:

- backend DTO contracts;
- app model types;
- mappers;
- services;
- permission helpers;
- auth gate and session states;
- onboarding steps and completion transitions;
- warning/confirm modal copy and decisions;
- transition screen copy for meaningful handoffs;
- validation;
- create/update payload mapping;
- strings;
- route/action semantics;
- empty/loading/error state models;
- primary create/edit/detail section order.

## Platform Differences

Web may differ in:

- desktop sidebars;
- table density;
- hover states;
- multi-column detail layouts;
- URL route depth.

Mobile may differ in:

- stack/tab navigation;
- BottomModal instead of desktop modal/drawer;
- sticky bottom action footer;
- compact cards instead of wide tables;
- gesture affordances.

## Required Audit

For each primary feature, record:

| Feature | Shared-core hook | Web route | Mobile screen | Same sections | Intentional differences |
|---|---|---|---|---|---|
| | | | | | |

If mobile is intentionally omitted, say why in the blueprint. Do not silently
leave it as a placeholder.

## Acceptance

- Same entity data appears in the same semantic order on both platforms.
- Create/edit saves through the same shared-core service and mapper.
- Both platforms route to the saved detail after successful save.
- Modal-heavy workflows use BottomModal on mobile/mobile viewport.
- Text is localized in all supported locales.

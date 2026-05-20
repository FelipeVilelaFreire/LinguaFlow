# New Feature Prompt

```text
Read _TEMPLATESHARED/setup/INSTRUCTIONS.md first.

Implement this feature end to end.

Order:
1. verify it is allowed by APP-BLUEPRINT;
2. add backend model/serializer/view/permission/seed if needed;
3. update shared-core types/services/hooks/view models/routes/strings/mappers;
4. check INTERACTION-PATTERNS for modal/sheet/password-form behavior;
5. check PRODUCT-POLISH-PATTERNS for onboarding, modes, context, and create/edit/detail parity;
6. add or reuse component shells from COMPONENT-SHELL-BLUEPRINTS;
7. render it in web/mobile/admin as applicable;
8. add admin visibility if operationally relevant;
9. run quality gate.

Do not put domain rules in screens.
Do not hardcode visible text.
Do not create placeholder-only pages.
Do not duplicate password validation in screens.
Do not use centered desktop modals for content-heavy mobile/mobile-viewport flows.
Do not build a create/edit flow that feels unrelated to the final detail page.
Do not rebuild ad hoc auth/onboarding/wizard/detail shells when a reusable shell should exist.
```

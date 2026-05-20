# New Screen Prompt

```text
Read _TEMPLATESHARED/setup/INSTRUCTIONS.md, SCREEN-SPEC.md,
PRODUCT-POLISH-PATTERNS.md, COMPONENT-SHELL-BLUEPRINTS.md, and
INTERACTION-PATTERNS.md first.

Add the requested screen as a complete first-pass product screen.

Rules:
- confirm the screen exists in APP-BLUEPRINT before implementing;
- backend owns any required rules/permissions;
- shared-core owns types/routes/strings/view model/service/hook/mappers;
- web/admin/mobile render only;
- include loading, empty, error, and populated states;
- update STRINGS in pt-BR, en, de-DE;
- use CSS Modules and theme tokens;
- if the screen opens content-heavy overlays, use BottomModal on mobile/mobile viewport;
- if the screen creates/changes credentials, show password checklist and confirm-password validation;
- if the screen is create/edit for a user-facing entity, mirror the final detail/public screen;
- reuse or generate the relevant shell before implementing screen-specific layout;
- include brand identity on entry screens: public home, auth, onboarding, admin login;
- include page context: active nav, title, breadcrumb, mode badge, or wizard trail as applicable;
- no hardcoded visible text;
- run practical checks.
```

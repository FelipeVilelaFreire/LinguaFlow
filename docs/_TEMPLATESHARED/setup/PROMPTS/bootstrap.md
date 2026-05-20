# Bootstrap Prompt

Use this after adding project-specific idea/design docs.

```text
Read _TEMPLATESHARED/setup/INSTRUCTIONS.md first and follow it exactly.

Build the complete first product pass, not a placeholder scaffold.

Before writing code, read all referenced docs, especially:
- PROJECT-SPEC-TEMPLATE.md
- ADMIN-SPEC-TEMPLATE.md
- SCREEN-SPEC-TEMPLATE.md
- INTERACTION-PATTERNS.md
- APP-BLUEPRINT.md
- PRODUCT-EXPERIENCE-STANDARD.md
- PRODUCT-POLISH-PATTERNS.md
- COMPONENT-SHELL-BLUEPRINTS.md
- DESIGN-SYSTEM.md
- SCREEN-SPEC.md
- ADMIN.md
- BACKEND-DJANGO.md
- SHARED-CORE.md
- TEMPLATE-QUALITY-GATE.md

Requirements:
- backend first;
- shared-core owns contracts/view models/strings/routes/hooks/mappers;
- web/mobile/admin are render-only;
- public home must be visually polished and populated;
- login/register must be visually strong;
- logo/brand identity must appear on public home, auth, onboarding, and admin;
- onboarding must be guided and interactive when the product needs first-run setup;
- generate required base shells before feature-specific screens;
- users must always know where they are through active nav, breadcrumbs, mode labels, or step trails;
- primary create/edit flows must mirror the final detail/public view when applicable;
- persona/mode flows must be explicit when one account can act in multiple contexts;
- admin must include login, protected shell, dashboard, and operational list/detail pages;
- light/dark mode required;
- language switcher required for pt-BR, en, de-DE;
- CSS Modules for web/admin;
- semantic theme tokens only for theme-sensitive UI;
- content-heavy mobile/mobile-viewport modals must be BottomModal/bottom sheets;
- password forms must show minimum 8, uppercase, lowercase, number, and confirm-password rules;
- SQLite local dev by default;
- create a repeatable dev superuser command;
- seed/demo data for first run;
- no placeholder-only primary screens.

At the end, run all practical checks and report changed files, assumptions, commands run, and next commands.
```

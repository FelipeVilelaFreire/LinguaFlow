# TemplateShared v2

This template is a product-first scaffold standard for new projects.

The goal is not to generate an empty technical skeleton. The goal is to generate a working first product pass that feels real when opened in the browser: polished screens, real navigation, seeded data, theme switching, language switching, auth flow, and an admin app with useful pages.

Use `_TEMPLATESHARED/setup/INSTRUCTIONS.md` as the first file for every project.

The previous version is preserved in `_TEMPLATESHAREDOLD`.

Recommended project flow:

1. Use `setup/CODEX-PLANNER-PROMPT.md` to turn the idea into `docs/PROJECT-SPEC.md`,
   `docs/ADMIN-SPEC.md`, screen specs, and `docs/APP-BLUEPRINT.md`.
2. Use `setup/CODEX-EXECUTOR-PROMPT.md` to build from those specs.
3. Keep `setup/PRODUCT-POLISH-PATTERNS.md` active during implementation for
   calm design, strong login, guided onboarding, persona modes, and
   create/edit/detail parity.
4. Keep `setup/COMPONENT-SHELL-BLUEPRINTS.md` active during implementation for
   reusable auth, onboarding, BottomModal, wizard, detail/edit, mode, and admin
   shells.
5. Keep `setup/INTERACTION-PATTERNS.md` active during implementation for
   bottom sheets, modal behavior, and password forms.
6. Run `setup/TEMPLATE-QUALITY-GATE.md` before considering the scaffold done.

# TemplateShared v2

This template is a product-first scaffold standard for new projects.

The goal is not to generate an empty technical skeleton. The goal is to generate a working first product pass that feels real when opened in the browser: polished screens, real navigation, seeded data, theme switching, language switching, auth flow, and an admin app with useful pages.

Use `_TEMPLATESHARED/setup/INSTRUCTIONS.md` as the first file for every project.
Then use `_TEMPLATESHARED/setup/STRUCTURE.md` to pick the area docs for the
surface being built.

The previous version is preserved in `_TEMPLATESHAREDOLD`.

Recommended project flow:

1. Read `setup/STRUCTURE.md` and `setup/general/README.md`.
2. Use `setup/CODEX-PLANNER-PROMPT.md` to turn the idea into `docs/PROJECT-SPEC.md`,
   `docs/ADMIN-SPEC.md`, screen specs, and `docs/APP-BLUEPRINT.md`.
3. Use `setup/CODEX-EXECUTOR-PROMPT.md` to build from those specs.
4. Keep `setup/PRODUCT-POLISH-PATTERNS.md` active during implementation for
   calm design, strong login, guided onboarding, persona modes, and
   create/edit/detail parity.
5. Keep `setup/COMPONENT-SHELL-BLUEPRINTS.md` active during implementation for
   reusable auth, onboarding, BottomModal, wizard, detail/edit, mode, and admin
   shells.
6. For backend, use `setup/backend/README.md`.
7. For public web/mobile/shared-core, use `setup/frontend-application/README.md`.
8. For admin, use `setup/frontend-admin/README.md` and copy/adapt the examples
   in `setup/frontend-admin/examples/`.
9. Keep `setup/INTERACTION-PATTERNS.md` active during implementation for
   bottom sheets, modal behavior, and password forms.
10. Run `setup/TEMPLATE-QUALITY-GATE.md` before considering the scaffold done.

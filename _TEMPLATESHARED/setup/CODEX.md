# Codex Instructions

Use this template as a product bootstrap standard.

Before coding:

1. Read `INSTRUCTIONS.md`.
2. Read every document referenced there.
3. Identify primary screens and first-run data needs.
4. Identify product polish requirements from `PRODUCT-POLISH-PATTERNS.md`.
5. Identify required component shells from `COMPONENT-SHELL-BLUEPRINTS.md`.
6. Identify modal/sheet and password-form requirements from `INTERACTION-PATTERNS.md`.
7. Implement the complete first pass.

During coding:

- Prefer existing patterns.
- Keep changes scoped.
- Use apply_patch for manual edits.
- Keep general mobile/mobile-viewport modals as bottom sheets unless they are simple warnings/confirmations.
- Keep password policy centralized in shared-core and backend.
- Keep Django split as `backend/config/` for project configuration and
  `backend/apps/` for product/domain apps. Never place entity apps directly
  under `backend/`.
- Keep login, onboarding, mode switching, and create/edit/detail loops polished and contextual.
- Run checks before final answer.

Final answer must include:

- what was built;
- what is still seeded/demo;
- commands run;
- commands to run next.

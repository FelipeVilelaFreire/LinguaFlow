# Template Structure

`_TEMPLATESHARED` is organized by implementation area. Start with `core/`,
then `general/`, then use the area folder for the surface being built.

## Folders

- `core/`: operational start path, copy map, layer-done checklists, writing and
  STRINGS rules, render-only/BFF boundaries, theme/token rules, flow recipes,
  two-Codex workflow, Stitch prompt template, architecture handoff, and final
  stop checklist.
- `general/`: product rules, planning gate, blueprint, specs, quality gates,
  design baseline, i18n, theme, seeding, and parity expectations.
- `backend/`: Django/DRF structure, source-of-truth rules, permissions,
  serializers, services, endpoints, seed commands, and backend examples.
- `frontend-application/`: public web app, mobile app, and shared-core rules.
  This is the user-facing product application layer.
- `frontend-admin/`: admin React/Vite app rules and reference implementation
  examples for shell, sidebar, list, detail, tabs, forms, and states.
- `bats/`: required Windows helper scripts for generated projects.
- `env/`: `.env.example` expectations and local runtime profiles.
- `PROMPTS/`: reusable planner/executor prompts.
- `SCRIPTS/`: legacy script examples kept for compatibility.

## Compatibility

The root `setup/*.md` files remain valid entrypoints because existing prompts
already reference them. New work should prefer the area folders and use the root
files as canonical source documents until the template is fully migrated.

## Implementation Order

1. Read `core/START-HERE.md`.
2. Read `core/AGENT-WORKFLOW.md`.
3. For planning, use `core/ARCHITECT-CODEX.md`. For implementation, use
   `core/IMPLEMENTER-CODEX.md`.
4. Read `core/COPY-MAP.md`, `core/FLOW-RECIPES.md`,
   `core/LAYER-DONE-CHECKLISTS.md`, `core/WRITING-AND-STRINGS.md`,
   `core/RENDER-ONLY-AND-BFF.md`, `core/THEME-AND-TOKENS.md`,
   `core/STITCH-PROMPT-TEMPLATE.md`,
   `core/ARCHITECTURE-HANDOFF-TEMPLATE.md`, and `core/FINAL-STOP.md`.
5. Read `general/README.md`.
6. Complete the planning artifacts from `general/PLANNING-GATE.md`.
7. Build backend from `backend/README.md`.
8. Build shared-core, web, and mobile from `frontend-application/README.md`.
9. Build admin from `frontend-admin/README.md` and copy/adapt the examples in
   `frontend-admin/examples/`.
10. Add `bats/` scripts and `.env.example` from `bats/README.md` and
   `env/README.md`.
11. Run the quality gate.

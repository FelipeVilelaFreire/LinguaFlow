# Start Here

This is the operational entrypoint for generating a project from
`_TEMPLATESHARED`.

The goal is to make the next agent follow one path and avoid interpreting the
template as loose inspiration.

## Execution Path

1. Read `INSTRUCTIONS.md`.
2. Read `AGENT-WORKFLOW.md`.
3. Use `ARCHITECT-CODEX.md` for planning or `IMPLEMENTER-CODEX.md` for coding.
4. Create or complete `PROJECT-SPEC.md`.
5. Create or complete `APP-BLUEPRINT.md`.
6. Create screen specs for every primary route.
7. Decide which surfaces exist: backend, shared-core, web, mobile, admin.
8. Use `COPY-MAP.md` to choose the reference examples.
9. Use `FLOW-RECIPES.md` to assemble complete end-to-end flows without
   duplicating example code.
10. Use `STITCH-PROMPT-TEMPLATE.md` when visual exploration is useful.
11. Create `ARCHITECTURE-HANDOFF.md` from
    `ARCHITECTURE-HANDOFF-TEMPLATE.md` before implementation.
12. Implement in this order:
   - backend;
   - shared-core;
   - web/mobile application render surfaces;
   - admin render surfaces;
   - env files and bats scripts;
   - quality gate.
13. Run `LAYER-DONE-CHECKLISTS.md`.
14. Run `TEMPLATE-QUALITY-GATE.md`.
15. Answer `FINAL-STOP.md`.

## Blocking Rules

Do not start product implementation until the blueprint answers:

- platforms and routes;
- roles and permissions;
- entities and relationships;
- backend source-of-truth rules;
- shared-core contracts;
- auth/session behavior;
- onboarding behavior when relevant;
- profile/account behavior when users exist;
- notification behavior when relevant;
- admin behavior when admin exists;
- env/runtime profile;
- seed/demo data plan;
- visual acceptance routes.

## Non-Negotiables

- Backend owns product truth.
- BFF/API routes are bridges only, never product authority.
- Shared-core owns DTOs, mappers, services, hooks, routes, STRINGS, validation,
  permissions helpers, notification view models, and screen view models.
- Web, mobile, and admin render only.
- Visible text always uses STRINGS.
- Theme-sensitive values always use tokens.
- Examples are starting points to copy/adapt, not optional reading.
- A primary screen is not done unless it has loading, error, empty,
  unauthorized when relevant, and populated states.

If any rule conflicts with a project-specific doc, follow the stricter
architecture rule and adjust the project doc.

# Agent Workflow

Use two Codex passes for new projects:

1. **Codex Architect**: plans, asks questions, adapts the template architecture,
   prepares specs, and creates the implementation handoff.
2. **Codex Implementer**: reads the finalized docs and implements without
   inventing product architecture.

This split is intentional. Most template failures happen when an agent plans
and implements at the same time.

## Phase 1: Codex Architect

The Architect does not implement production code.

It receives:

- the user's rough product idea;
- existing project architecture docs;
- `_TEMPLATESHARED` docs;
- Stitch screenshots/links/prompts when available;
- any business rules, roles, entities, pricing, permissions, admin needs,
  notifications, or integration notes.

It produces or updates:

- `PROJECT-SPEC.md`;
- `APP-BLUEPRINT.md`;
- `ADMIN-SPEC.md` when admin exists;
- screen specs for every primary route;
- route map;
- entity and relationship map;
- backend source-of-truth rules;
- BFF boundaries when framework API routes exist;
- shared-core DTO/service/hook/view-model contracts;
- admin contracts;
- notification contract when relevant;
- env/runtime plan;
- seed/demo plan;
- `STITCH-PROMPT.md` when visual exploration is needed;
- `ARCHITECTURE-HANDOFF.md` for the Implementer.

The Architect must use:

- `core/START-HERE.md`;
- `core/COPY-MAP.md`;
- `core/FLOW-RECIPES.md`;
- `core/LAYER-DONE-CHECKLISTS.md`;
- `core/WRITING-AND-STRINGS.md`;
- `core/RENDER-ONLY-AND-BFF.md`;
- `core/THEME-AND-TOKENS.md`;
- `core/STITCH-PROMPT-TEMPLATE.md`;
- `core/ARCHITECTURE-HANDOFF-TEMPLATE.md`.

## Phase 2: Stitch / Visual Exploration

Use Stitch before implementation when:

- the product has important public screens;
- admin workflows are dense;
- the visual hierarchy is not obvious;
- the user wants to compare layout directions;
- there are multiple screen states or flows that should be clarified visually.

Stitch should not decide architecture. Stitch helps explore screens, hierarchy,
component composition, and UX flow.

After Stitch outputs screens, the Architect reviews them and updates:

- screen specs;
- component shells;
- navigation map;
- required states;
- design notes;
- STRINGS domains;
- admin/sidebar/list/detail/tabs structure;
- implementation handoff.

Do not send Stitch directly to the Implementer without an Architect review.

## Phase 3: Codex Implementer

The Implementer starts only when the Architect handoff says the project is
ready.

It receives:

- `ARCHITECTURE-HANDOFF.md`;
- `PROJECT-SPEC.md`;
- `APP-BLUEPRINT.md`;
- screen specs;
- `ADMIN-SPEC.md` when admin exists;
- Stitch references after Architect review;
- all required `_TEMPLATESHARED` docs.

It must:

- follow `core/COPY-MAP.md`;
- assemble flows from `core/FLOW-RECIPES.md`;
- implement backend first;
- implement shared-core second;
- implement web/mobile/admin render surfaces after contracts exist;
- add env files and bats scripts;
- run quality gates;
- answer `core/FINAL-STOP.md`.

It must not:

- invent product features;
- change architecture decisions without updating the planning docs;
- move product truth into BFF/frontend;
- bypass STRINGS or tokens;
- create placeholder primary screens.

## Conversation Model

Expect more time in Phase 1 than usual. That is good.

The Architect should ask focused questions and keep updating docs until the
project is implementable. The Implementer should be comparatively mechanical:
read the docs, apply examples, code, verify, and report.

If a missing decision appears during implementation, the Implementer stops,
updates the relevant spec or handoff, then continues. It should not silently
invent the answer in code.

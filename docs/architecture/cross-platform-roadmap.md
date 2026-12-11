# Cross-Platform Roadmap Checkpoint

Checkpoint date: 2026-05-17

This document records the current checkpoint for the local shared frontend architecture.

## Current State

The project currently has:

- `backend/`: Django + DRF, already split by domain apps.
- `frontend/`: active client workspace.
- `frontend/packages/shared-core/`: shared client brain.
- `frontend/web/`: Next.js render-only learner app.
- `frontend/mobile/`: Expo render-only learner app.
- `frontend/admin/`: separate config-driven React admin.
- `frontend-web/`: legacy Vite + React reference kept only for migration QA.
- `docs/`: product, content, design, architecture and feature docs.
- `docs/architecture/`: target architecture docs for this project.

The backend remains the source of truth. The active frontend apps now live under
`frontend/`; the old `frontend-web/` folder is no longer the target product
surface.

## Target Architecture

The target is to move toward this repository shape:

```txt
backend/                source of truth
frontend/packages/shared-core/   shared brain: types, services, hooks, strings, tokens
frontend/mobile/                 Expo app, render-only consumer
frontend/admin/                  admin app
frontend/web/                    Next.js app, render-only consumer
frontend-web/                    legacy reference only
docs/                   canonical decisions and audits
```

Important adaptation: `frontend-web/` remains available while manual QA checks
parity, but no new product architecture should be added there.

## Folder Consolidation

The client-side projects have been consolidated under a single `frontend/`
folder:

```txt
backend/
frontend/
  frontend/packages/shared-core/
  web/
  mobile/
  admin/
frontend-web/
docs/
bats/
```

This is cleaner for new templates and future projects because it separates the
Django source of truth from all client consumers. It also makes it clear that
`frontend/packages/shared-core` is the shared client brain while `backend/` remains the
authoritative source of business rules, persistence, permissions, rewards and
content integrity.

## Checkpoint Decision

We are preserving the current working product while finishing parity.

From this point forward:

- New cross-platform domain contracts should start in `frontend/packages/shared-core`.
- Active web work belongs in `frontend/web/`, not `frontend-web/`.
- Mobile work belongs in `frontend/mobile/`.
- Admin work belongs in `frontend/admin/`.
- Generated TTS audio, Piper models and local tool binaries must not be committed. They are local/dev artifacts and should be recreated by setup scripts when needed.

## Tailwind Status

The legacy `frontend-web` does use Tailwind:

- `frontend-web/tailwind.config.js` exists.
- `frontend-web/package.json` includes `tailwindcss`, `postcss` and `autoprefixer`.
- Many components use utility classes through `className`.

The target architecture says web should use CSS Modules + design tokens, not Tailwind. That is a large UI migration and should happen after shared-core extraction, otherwise we would be changing architecture and visual implementation at the same time.

## Migration Phases

### Phase 1 - Checkpoint and Guardrails

- Add this checkpoint document.
- Add generated TTS/media/tool folders to `.gitignore`.
- Scaffold `frontend/packages/shared-core` with the first domain contracts.
- Stage the current work in Git after excluding local generated artifacts.

### Phase 2 - Shared-Core Foundation

- Move stable API types into `frontend/packages/shared-core/src/types`.
- Move API client abstraction into `frontend/packages/shared-core/src/lib`.
- Move adventure service contracts into `frontend/packages/shared-core/src/services`.
- Add shared strings/tokens only after the service/type layer is stable.

### Phase 3 - Web Consumes Shared-Core

- Replace duplicated `frontend-web/src/types/*` imports with shared-core imports.
- Replace direct adventure service implementation with a web adapter around shared-core.
- Keep Tailwind during this phase to avoid mixing logic migration and visual migration.

### Phase 4 - Mobile MVP

- Create `frontend/mobile/` with Expo.
- Register storage and API adapters at boot.
- Build the first Adventure MVP: map, phase runner, section completion and inventory basics.

### Phase 5 - Render-Only + Design Alignment

- Audit web/mobile feature parity.
- Move domain hooks into shared-core.
- Gradually replace Tailwind-heavy web screens with CSS Modules and tokens.
- Record intentional web/mobile differences in a parity audit execution doc.

## First Shared-Core Scope

The first shared-core slice should include:

- Adventure types.
- Section types.
- Minimal study content types used by adventure.
- API client interface.
- Adventure service factory.

This is enough to start mobile without duplicating API contracts.

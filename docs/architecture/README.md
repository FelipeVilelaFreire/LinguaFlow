# Architecture And Product Contracts

This folder is the canonical reference for how LinguaFlow works.

Use these docs before changing backend rules, shared-core contracts, frontend/web/mobile
renderers, admin surfaces, adventure content or progression systems.

## Product Contracts

Read these when changing what the learner experiences.

- [Product System Overview](product-system-overview.md): high-level product map,
  source-of-truth rules, Adventure/Study separation and current learner loop.
- [Adventure Progression, Rank And Missions](adventure-progression-rank-missions.md):
  HP, XP, level, section score, phase grade, global rank, missions and anti-farm
  rules.
- [Adventure Section Runner And Hero Loop](adventure-section-runner-and-hero-loop.md):
  runner flow, HP loss, passive recovery, item healing, hero rewards and
  exhaustion behavior.
- [Adventure Word Mastery](adventure-word-mastery.md): vocabulary mastery,
  SRS evidence, word tiers, XP and item reward intent.
- [Adventure Seeds](adventure-seeds.md): what seed files may define and what
  must stay in runtime backend rules.

## Platform Architecture

Read these when changing where code belongs.

- [Backend](backend.md): Django apps, APIs, commands and domain ownership.
- [Cross-Platform Roadmap](cross-platform-roadmap.md): migration direction and
  shared ownership between backend, shared-core, web, mobile and admin.
- [Frontend Web](frontend-web.md): web app structure and conventions.
- [Admin](frontend-admin.md): legacy/admin React structure notes.
- [Admin Split](admin.md): Django Admin versus React Admin responsibilities.

## Reading Order For Agents

For adventure/progression work:

1. `product-system-overview.md`
2. `adventure-progression-rank-missions.md`
3. `adventure-section-runner-and-hero-loop.md`
4. `adventure-word-mastery.md`
5. `adventure-seeds.md` if changing seed content
6. `backend.md` plus the platform doc for any touched renderer

For platform-only work:

1. `backend.md` or the matching frontend/admin doc
2. `cross-platform-roadmap.md`
3. `../PARITY-AUDIT-EXECUTION.md`

## Hard Rule

Backend owns truth. Shared-core owns shared contracts. Web/mobile render.

If a rule affects progress, rewards, HP, XP, rank, mission completion, item
ownership, vocabulary mastery, permissions or content integrity, it belongs in
Django first.

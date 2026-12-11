# Adventure Section Runner And Hero Loop

This document records the current architecture and product rules for the
Adventure section runner, section completion, hero XP/HP feedback, item rewards
and inventory healing.

Status: implemented foundation as of 2026-05-25. The system is usable, but
boss HP gating, review-to-heal and deeper manual QA remain next steps.

Progression/rank/mission grading rules are defined in
[`adventure-progression-rank-missions.md`](adventure-progression-rank-missions.md).

## Goal

The adventure runner should feel like a small RPG loop without making language
practice frustrating.

The intended cycle is:

```txt
answer questions -> gain words/items/XP -> mistakes cost HP -> use earned items
to recover HP -> continue the adventure with visible progress
```

The key product rule is that HP creates light pressure, not hard punishment.
The user should feel that mistakes matter, but the app should not constantly
block learning.

## Ownership

Runtime truth belongs in Django:

- HP loss and healing;
- XP awards;
- item consumption;
- inventory ownership;
- section progress;
- phase completion;
- word mastery and item rewards.

Shared-core owns cross-platform orchestration:

- runner hooks;
- service response types;
- reward aggregation;
- collection actions;
- shared strings.

Web and mobile render only:

- chat/runner layout;
- section and phase conclusion UI;
- inventory detail modal;
- visual reward cards;
- platform-specific styling.

Web/mobile must not decide HP loss, item healing, XP, promotion, inventory
consumption or progression.

## Main Backend Models

### `HeroProfile`

Location: `backend/apps/adventure/models.py`

One row per user. Stores:

| Field | Purpose |
|---|---|
| `xp_total` | Lifetime hero XP. |
| `level` | Current hero level derived from XP thresholds. |
| `max_hp` | Maximum HP, increased by level. |
| `current_hp` | Current usable HP. |

Current rule:

- XP can increase level and `max_hp`.
- XP does not heal `current_hp`.
- `current_hp` only changes through HP events such as mistakes or item healing.

This was intentional: level increases the ceiling, but items/recovery own the
actual health loop.

### `HeroXPEvent`

Location: `backend/apps/adventure/models.py`

Deduplicated XP ledger. It prevents repeated API calls from granting the same
XP twice.

Current XP reasons:

| Reason | Meaning |
|---|---|
| `word_bronze` | First correct answer that creates a Bronze word. |
| `word_promotion` | Word tier promotion. |
| `phase_complete` | Normal phase completion. |
| `boss_complete` | Boss phase completion. |
| `item_earned` | New/reactivated item reward. |
| `chest_claimed` | Chest claim with item. |

### `HeroHPEvent`

Location: `backend/apps/adventure/models.py`

Deduplicated HP ledger. It records HP loss and healing so repeated requests do
not drain or heal the hero twice.

Current HP reasons:

| Reason | Meaning |
|---|---|
| `section_mistakes` | HP lost when a section is completed with mistakes. |
| `item_heal` | HP recovered by using a healing inventory item. |

Source keys are scoped:

- section mistakes: `phase:{phase_id}:section:{section_number}`;
- item healing: `inventory:{user_inventory_item_id}`.

### `AdventureItem.hp_effect`

Location: `backend/apps/adventure/models.py`

Items now have `hp_effect`, the HP amount recovered when used from the mochila.

Current default values are backfilled and synced from item metadata:

| Item tag | Base HP |
|---|---:|
| `bebida` | 4 |
| `comida` | 5 |
| `remedio` | 5 |

Rarity bonus:

| Rarity | Bonus HP |
|---|---:|
| `comum` | 0 |
| `raro` | 3 |
| `epico` | 7 |
| `lendario` | 12 |

Degraded items recover `0 HP`.

The default effect can be overridden per item by setting `hp_effect` directly.

## HP Loss Rules

HP loss is applied when a section is completed, not on every click.

Reason:

- the backend can cap loss per section and phase;
- the runner can show a clear summary in the conclusion screen;
- repeated wrong attempts in a gated question do not instantly destroy the HP
  bar;
- the UI stays render-only.

During the section, shared-core exposes a visual HP preview using the same
current balance constants. Web/mobile render the projected HP and pending loss
near the top HUD so the learner feels the consequence immediately, but Django
still applies and persists the real HP loss only when section progress is
recorded.

Current rule:

| Situation | Loss |
|---|---:|
| Normal section mistake | `4 HP` per mistake |
| Obstacle section mistake | `6 HP` per mistake |
| Boss phase mistake | `6 HP` per mistake |
| Third consecutive mistake and later | the repeated-mistake part is doubled |
| User below `20 HP` | loss is reduced, minimum `2 HP` per mistake |

Caps:

| Scope | Cap |
|---|---:|
| Per section | `20 HP` |
| Per normal phase | `35 HP` |
| Per boss phase | `60 HP` |

There is no HP loss for skipping, because the current runner does not have a
general skip mechanic.

If HP reaches `0`, the user becomes exhausted. Web/mobile render a blocking
section-summary prompt that lets the user open the mochila to use a healing item
or leave the section.

## Passive Recovery

The hero recovers `+50 HP` every `4 hours` while below max HP. Django applies
this recovery when hero stats or HP-changing endpoints are read, then returns
the next recovery timestamp in `hero_reward`/hero stats. Clients render the
timer but do not calculate or grant HP locally.

## Healing Rules

Healing happens through inventory item use.

Endpoint:

```txt
POST /adventure/inventory/{id}/use/
```

Current behavior:

1. Backend confirms the item belongs to the user and is unused.
2. Backend reads the item `hp_effect`.
3. If the item can heal and the hero is already full, the backend rejects the
   action so the item is not wasted.
4. If healing applies, backend creates a `HeroHPEvent`.
5. The hero HP is increased up to `max_hp`.
6. The inventory item is marked used.
7. The response returns the used item and `hero_reward`.

Items with no healing value can still be used through the existing item action
rules, but they do not recover HP.

## Hero Reward Payload

Backend responses now return a shared reward shape named `hero_reward`.

Type:

```ts
interface HeroReward {
  xp_awarded: number;
  hp_delta: number;
  level: number;
  level_up: boolean;
  xp_total: number;
  xp_current_level: number;
  xp_next_level: number | null;
  hp_current: number;
  hp_max: number;
}
```

`xp_awarded` is positive when XP was granted.

`hp_delta` is:

- negative for HP loss;
- positive for healing;
- zero for XP-only rewards.

The frontend renders based on the payload:

| Payload state | UI label |
|---|---|
| `level_up = true` | `Subiu de nivel` |
| `hp_delta < 0` | `Vida perdida` |
| `hp_delta > 0` | `Vida recuperada` |
| otherwise | `Heroi fortalecido` |

The payload also includes the backend-derived hero rank when XP changes. Rank
is based on lifetime hero XP for now, while mission grades remain separate.

Current global ranks:

```txt
Bronze -> Prata -> Ouro -> Platina -> Diamante -> Mestre -> Lendario
```

Ranks from Bronze through Diamante use divisions `III`, `II` and `I`. This
keeps the profile identity game-like without confusing it with future mission
grades such as `A`, `S` and `S+`.

Shared visual tokens for ranks and mission grades live in:

```txt
frontend/packages/shared-core/src/theme/progressionTheme.ts
```

Web and mobile must consume these tokens instead of defining local rank or grade
colors. Future section/mission grades should be calculated by Django from
backend-known data, then rendered with `getMissionGradeTheme`.

Recommended future grading shape:

```ts
type MissionGradeKey = "F" | "E" | "D" | "C" | "B" | "A" | "S" | "S+";
```

For a section, the backend can calculate grade from completion quality:

| Signal | Meaning |
|---|---|
| Mistakes | Main penalty. |
| Max consecutive mistakes | Extra penalty because streak mistakes show struggle. |
| Section type | Obstacle/boss sections can be stricter. |
| Exhausted result | Usually caps the grade low. |
| Optional future time/effort | Useful for missions, but should not punish reading story too much. |

The UI should not infer grades locally because grades will later affect rewards,
mission objectives and rank progression.

## Section Runner Flow

Core hook:

```txt
frontend/packages/shared-core/src/hooks/adventure/useAdventureSectionRunner.ts
```

Phase hook:

```txt
frontend/packages/shared-core/src/hooks/adventure/useAdventurePhaseRunner.ts
```

Flow:

1. Web/mobile load phase sections from Django through shared-core.
2. `useAdventureSectionRunner` renders one section at a time as chat entries.
3. Word answers call `adventureService.recordWordAnswer`.
4. Correct word answers may return:
   - word tier updates;
   - item rewards;
   - hero XP reward.
5. The hook aggregates same-section `hero_reward` values so the conclusion does
   not show only the last word reward.
6. When the section reaches `readyComplete`, the runner calls
   `recordSectionResult`.
7. `recordSectionResult` posts section progress, mistakes, section number and
   section type to Django.
8. Django applies HP loss if needed and returns `hero_reward`.
9. The hook merges that HP reward with any word XP reward.
10. Web/mobile render the existing section conclusion with XP, level, HP and
    any level-up or HP-loss feedback.

No separate conclusion route or screen was added.

## Phase Completion Flow

Core hook:

```txt
frontend/packages/shared-core/src/hooks/adventure/useAdventurePhaseRunner.ts
```

Flow:

1. When the last section finishes, shared-core calls
   `adventureService.completePhase`.
2. Django records phase completion and awards phase/boss XP once.
3. Django awards eligible chests as stored chests only.
4. Django returns:
   - score;
   - earned chests;
   - key words;
   - `hero_reward`.
5. Web/mobile render the existing phase completion stages:
   - trophy;
   - practiced words;
   - chest;
   - item only when a future backend response represents a real in-run item
     reward, not a generic phase-completion gift.
6. The trophy stage can show the hero reward card inline.

Phase completion must not grant generic character gifts or inventory items.
Items belong to explicit in-run moments, such as a correct word answer with a
`reward_item_slug` or an `item_moment` interaction. A phase-completion chest is
stored in the chest area first; the player starts an opening slot manually and
claims the item only after the backend says the timer is ready.

Chest tier odds are quality-weighted but intentionally conservative. A normal
phase with 95-100 score has only a 4 percent legendary chance. Boss/final
phases use a stronger table, with 10 percent legendary at 95-100. Do not make
ordinary early phases commonly award legendary chests.

## Inventory Healing Flow

Shared hook:

```txt
frontend/packages/shared-core/src/hooks/adventure/useAdventureCollectionAction.ts
```

Web:

```txt
frontend/web/src/components/modals/AdventureCollectionDetailModal.tsx
frontend/web/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.tsx
```

Mobile:

```txt
frontend/mobile/src/components/modals/AdventureCollectionModals.tsx
frontend/mobile/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.tsx
```

Flow:

1. Inventory lists unused items.
2. Healing items display `Recupera +X Vida`.
3. The detail modal action uses `adventureService.useInventoryItem`.
4. Backend heals and consumes only if healing actually applies.
5. Shared-core keeps the modal open when healing feedback exists.
6. Web/mobile show `Vida recuperada: +X Vida`.
7. The collection refreshes after the action.

## Item Moment Healing Flow

Endpoint:

```txt
POST /adventure/inventory/use-by-tag/
```

When a consumable item is used inside an `item_moment`, Django now applies the
same `hp_effect` healing rule used by the inventory detail action and returns
`hero_reward` with the response. Shared-core merges that reward into the section
summary so frontend/web/mobile render the HP recovery without calculating it locally.

## Implemented Files

Backend:

- `backend/apps/adventure/models.py`
- `backend/apps/adventure/hero.py`
- `backend/apps/adventure/migrations/0014_heroprofile_heroxpevent.py`
- `backend/apps/adventure/migrations/0015_backfill_hero_xp.py`
- `backend/apps/adventure/migrations/0016_adventureitem_hp_effect_herohpevent.py`
- `backend/apps/adventure/vocabulary.py`
- `backend/apps/adventure/services.py`
- `backend/apps/adventure/views.py`
- `backend/apps/adventure/serializers.py`
- `backend/apps/adventure/admin.py`
- `backend/apps/adventure/seeds/skills.py`
- `backend/apps/adventure/stats.py`

Progress word catalog:

- `backend/apps/progress/models.py`
- `backend/apps/progress/migrations/0009_vocabularyword_wordmastery_word.py`
- `backend/apps/progress/admin.py`

Shared-core:

- `frontend/packages/shared-core/src/types/adventure/index.ts`
- `frontend/packages/shared-core/src/services/adventureService.ts`
- `frontend/packages/shared-core/src/hooks/adventure/useAdventureSectionRunner.ts`
- `frontend/packages/shared-core/src/hooks/adventure/useAdventurePhaseRunner.ts`
- `frontend/packages/shared-core/src/hooks/adventure/useAdventureCollectionAction.ts`
- `frontend/packages/shared-core/src/constants/strings/pt-BR.ts`
- `frontend/packages/shared-core/src/constants/strings/en.ts`
- `frontend/packages/shared-core/src/constants/strings/de-DE.ts`

Web:

- `frontend/web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx`
- `frontend/web/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.module.css`
- `frontend/web/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.tsx`
- `frontend/web/src/components/modals/AdventureCollectionDetailModal.tsx`
- `frontend/web/src/components/modals/AdventureModal.module.css`
- `frontend/web/src/screens/ProfileScreen/**`
- `frontend/web/src/screens/AdventureCollectionScreen/**`

Mobile:

- `frontend/mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.tsx`
- `frontend/mobile/src/screens/AdventureChapterRunnerScreen/AdventureChapterRunnerScreen.styles.ts`
- `frontend/mobile/src/screens/AdventureCollectionScreen/AdventureCollectionScreen.tsx`
- `frontend/mobile/src/components/modals/AdventureCollectionModals.tsx`
- `frontend/mobile/src/components/modals/AdventureCollectionModals.styles.ts`

Docs:

- `docs/architecture/adventure-word-mastery.md`
- `docs/architecture/adventure-seeds.md`
- `docs/PARITY-AUDIT-EXECUTION.md`
- this document

## Validation Already Run

After the implemented slice, these checks passed:

```bat
cd backend
.\.venv\Scripts\python.exe manage.py check
.\.venv\Scripts\python.exe manage.py makemigrations --check --dry-run
.\.venv\Scripts\python.exe manage.py migrate adventure

cd frontend\frontend\packages\shared-core
npm.cmd run typecheck
npm.cmd run build

cd frontend\web
npm.cmd run typecheck
npm.cmd run build

cd frontend\mobile
npm.cmd run typecheck
```

## Current Gaps

### Boss HP Gate

Not active yet.

Recommended rule:

- normal sections can be attempted even with low HP;
- boss entry requires at least `20 HP`;
- if HP is below the minimum, show a focused prompt to use item or review.

Backend should enforce the gate. Web/mobile should only render the returned
state.

### Review-To-Heal

Not active yet.

Recommended future loop:

- short SRS review can recover a small amount of HP;
- only due words or weak words should count;
- backend should cap review healing per day/session.

Example:

| Action | Suggested heal |
|---|---:|
| 5-word review with 80 percent or more | `+8 HP` |
| 10-word review with no mistakes | `+15 HP` |

### Better Item Balance

Current item healing is derived from tag and rarity. Later, important items
should set `hp_effect` explicitly in seed item catalogs.

Examples:

| Item | Suggested explicit HP |
|---|---:|
| `Pan Fresco` | `+10 HP` |
| `Manzana del Campo` | `+10 HP` |
| `Agua del Pozo` | `+6 HP` |
| `Sopa/Refeicao` style item | `+18 HP` |
| `Remedio/Hierba` style item | `+22 HP` or more |

### HP Timeline UI

The hero profile can later show recent HP events:

- lost HP by section;
- recovered HP by item;
- current HP trend.

This should read from backend data, not infer from local UI state.

### Manual QA

Manual QA still needs to confirm:

- wrong section answers show HP loss in web;
- wrong section answers show HP loss in mobile;
- repeated section completion does not drain HP twice;
- using a healing item recovers HP and consumes the item;
- full HP rejects healing item consumption;
- item `hp_effect` appears in inventory cards and detail modals;
- phase completion XP still appears correctly with HP changes nearby.

## Next Implementation Order

1. Add boss-entry HP gate in Django and expose a clear response shape.
2. Add frontend/web/mobile gate UI on phase detail/start action.
3. Add SRS review-to-heal endpoint/rule in backend.
4. Add frontend/web/mobile review-to-heal CTA when HP is low.
5. Add explicit `hp_effect` values to ES/DE/IT item seed catalogs where product
   design wants hand-tuned balance.
6. Add admin visibility/editing for `hp_effect` and HP events if needed.
7. QA the full loop with seeded data from phase 1 through at least phase 3.


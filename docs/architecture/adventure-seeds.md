# Adventure Seeds Architecture

This document is a binding guide for humans and AI agents editing LinguaFlow
Adventure seed content.

## Prime Rule

Seeds are product content, not business logic.

They may define chapters, phases, characters, items, voice metadata, phrases,
and section content. They must not decide runtime rules for progress, rewards,
chests, SRS, item ownership, permissions or user state.

Runtime rules belong in:

- `backend/apps/adventure/services.py`
- `backend/apps/adventure/chests.py`
- `backend/apps/adventure/rewards.py`
- `backend/apps/adventure/vocabulary.py`
- `backend/apps/adventure/flags.py`
- `backend/apps/progress/**`

## Current Layout

```txt
backend/apps/adventure/seeds/
|-- runner.py
|-- skills.py
|-- es/
|   |-- chapter.py
|   |-- scenarios.py
|   |-- phrases.py
|   |-- phases_meta.py
|   |-- characters.py
|   |-- items.py
|   |-- voice.py
|   `-- phases/
|       |-- f01.py
|       |-- ...
|       `-- f25.py
|-- de/
|   |-- chapter.py
|   |-- content.py
|   |-- meta.py
|   |-- scenarios.py
|   |-- phrases.py
|   |-- phases_meta.py
|   |-- characters.py
|   |-- items.py
|   |-- voice.py
|   `-- phases/
|       |-- f01.py
|       |-- ...
|       `-- f25.py
`-- it/
    |-- chapter.py
    |-- content.py
    |-- meta.py
    |-- scenarios.py
    |-- phrases.py
    |-- phases_meta.py
    |-- characters.py
    |-- items.py
    |-- voice.py
    `-- phases/
        |-- f01.py
        |-- ...
        `-- f25.py
```

`de/content.py` and `it/content.py` are compatibility aggregators. They should
only re-export constants from the split modules so existing commands keep
working.

## File Ownership

### `seeds/runner.py`

Owns reusable seed execution helpers only.

Allowed:

- idempotent upsert helpers;
- shared import/discovery of phase files;
- common validation helpers for seed shape.

Not allowed:

- phase-specific story content;
- reward/chest/SRS rules;
- user progress mutations.

### `seeds/skills.py`

Owns reusable Adventure skill seed helpers and the canonical chapter skill
catalog.

Allowed:

- `AdventureSkill` definitions;
- skill-to-item sync helpers.

Not allowed:

- per-phase story sections;
- user skill XP rules. Runtime XP belongs in `rewards.py`.

### `{lang}/chapter.py`

Owns the seed command or acts as a compatibility aggregator for the language.
For new catalog content, prefer the split modules below.

Allowed:

- command orchestration for idempotent upserts;
- imports/re-exports from split catalog modules;
- language-specific chapter creation flow.

Not allowed:

- adding new large catalog lists directly if a split module exists.

### `{lang}/meta.py`

Owns source/target language metadata and chapter metadata when the language uses
the split catalog pattern.

Allowed:

- `SOURCE_LANGUAGE`;
- `TARGET_LANGUAGE`;
- `CHAPTER`.

### `{lang}/scenarios.py`

Owns scenario catalog data.

Allowed:

- `SCENARIOS`.

### `{lang}/phrases.py`

Owns phrase catalog data.

Allowed:

- `PHRASES`.

### `{lang}/phases_meta.py`

Owns phase metadata only.

Allowed:

- phase metadata: number, title, type, intro/outro, key words, scenario slug,
  phrase count and `has_chest`;

Not allowed:

- section `beats`, `steps` or `exercises`.

### `{lang}/characters.py`

Owns character catalog data.

Allowed:

- character catalog;

### `{lang}/items.py`

Owns item catalog data.

Allowed:

- item catalog.

Not allowed:

- section `beats`, `steps` or `exercises`;
- runtime chest count rules;
- runtime item drop rules;
- user inventory/progress state.

### `{lang}/voice.py`

Owns voice metadata for that language.

Allowed:

- character voice profile data;
- voice aliases/candidates used by audio generation.

Not allowed:

- story progression or exercise content.

### `{lang}/phases/fXX.py`

Owns only the six sections for one phase.

Allowed:

- `SECTIONS`;
- section `recap`;
- `beats`, `steps`, `exercises`;
- `word_id`, `target`, `native`, `reward_item_slug` references;
- optional branch metadata such as `skill_check`, `item_moment`, `if_flag` and
  `if_not_flag`.

Not allowed:

- defining `AdventureItem`, `AdventureCharacter`, `AdventurePhase` or `Phrase`
  rows directly;
- changing chest economy;
- writing migrations;
- making progress, inventory or SRS decisions.

## Section Contract

Every phase file should export:

```python
SECTIONS = [
    {
        "section_number": 1,
        "section_type": "narrativa",
        "content": {...},
    },
    ...
]
```

Rules:

- A phase should have six sections unless a product decision explicitly says
  otherwise.
- `section_number` is 1-based and stable.
- `section_type` must match renderer/backend expectations.
- Story beats and exercises must remain JSON-serializable dict/list data.
- Do not insert Python functions, lambdas or runtime queries inside section
  content.

## Vocabulary And Rewards

Use stable word ids:

```python
"word_id": "es_pan"
```

Vocabulary mastery and season caps are specified in
[`docs/architecture/adventure-word-mastery.md`](adventure-word-mastery.md).
Read that document before changing broad word progression, tier requirements,
XP rewards, SRS scheduling or season-level mastery caps.

Section completion, hero XP/HP feedback and item healing are specified in
[`docs/architecture/adventure-section-runner-and-hero-loop.md`](adventure-section-runner-and-hero-loop.md).
Read that document before changing section runner rewards, HP loss, item
healing, `hp_effect` balance or conclusion feedback.

If a story moment should award a specific item when the word is answered
correctly, reference the item by slug:

```python
"reward_item_slug": "pan_fresco"
```

The seed only declares the reference. The backend decides whether the item is
actually awarded through `record_word_answer` and reward services.

Do not manually add inventory rows from seed section content.

## Chests

`has_chest` is phase metadata. The current economy rule is runtime-owned:

- normal chest phase: 1 chest;
- phases 5, 10, 15 and 20: 2 chests;
- phase 25: 4 chests.

Do not duplicate this count in seed section files. If the economy changes, edit
`backend/apps/adventure/chests.py` and migrations/seed sync as needed.

## Flags And Optional Branches

Section content may declare:

```python
"if_flag": "phase_1_perfect"
"if_not_flag": "has_pan_fresco"
```

The seed may declare these conditions, but filtering is runtime-owned by
`backend/apps/adventure/flags.py` and the sections endpoint.

Do not fetch user state inside seed files.

## AI Editing Rules

Before editing any Adventure seed:

1. Read this file.
2. Identify whether the change belongs to chapter metadata, phase sections,
   voice metadata, skills or runtime backend logic.
3. Edit the smallest file that owns the change.
4. Keep language-specific content inside its language folder.
5. Preserve stable slugs and word ids unless a migration/backfill is included.
6. When adding visible story text, keep it in seed content; do not move narrative
   copy into `STRINGS`.
7. When adding UI labels or generic app text, use shared-core `STRINGS`.
8. Do not copy `_TEMPLATESHARED` seed patterns over this product content.

## Validation

Light validation after seed edits:

```powershell
python -m py_compile backend\apps\adventure\seeds\runner.py backend\apps\adventure\seeds\skills.py
python -m py_compile backend\apps\adventure\seeds\es\chapter.py backend\apps\adventure\seeds\es\phases\f01.py
python backend\manage.py check
```

For full language validation, use the existing management command:

```powershell
cd backend
python manage.py validate_adventure_seed_language --language ES
```

Use the matching language code for DE or IT.

## Migration Direction

The preferred gradual cleanup is:

1. Keep current files working.
2. Make F1 the best reference phase for structure and comments.
3. Apply the same shape to F2-F25 in small language-specific slices.
4. Reduce or remove compatibility `content.py` usage only after commands and QA
   confirm the language seed still recreates the same product content.

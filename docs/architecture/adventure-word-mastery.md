# Adventure Word Mastery

This document defines the planned mastery model for Adventure vocabulary.
It is a product/domain contract, not a renderer spec.

Status: foundation implemented for vocabulary catalog separation; advanced
promotion rules remain proposed, based on the current ES A1 T1 seed audit.

## Why Change

The current backend promotes words only by consecutive correct answers:

| Current tier | Consecutive correct answers to advance |
|---|---:|
| bronze | 3 |
| prata | 5 |
| ouro | 5 |
| diamante | 5 |
| esmeralda | final tier |

This works as a minimal SRS rule, but it is too easy to over-promote words when
the same word appears several times near itself inside the same phase or nearby
phases. A player can feel progress quickly, but the system does not yet prove:

- recall across time;
- recall across different contexts;
- harder production tasks such as typing;
- season-level curriculum intent;
- XP balance tied to real mastery instead of repetition.

The goal is to make each tier feel earned without making early learning feel
slow.

## Ownership

Runtime rules belong in Django:

- `backend/apps/progress/models.py`
- `backend/apps/adventure/vocabulary.py`
- `backend/apps/adventure/hero.py`
- `backend/apps/adventure/rewards.py`
- migrations for any persistent fields

Shared-core may expose helper types, mappers and hooks for renderers:

- `frontend/packages/shared-core/src/types/**`
- `frontend/packages/shared-core/src/hooks/adventure/**`
- `frontend/packages/shared-core/src/services/adventureService.ts`

Web/mobile render only:

- they may display tier colors, progress bars, promotion animations and XP;
- they must not decide promotion, caps, SRS due state, XP awards or item rewards.

Seeds may declare curriculum intent:

- word appears in a phase;
- word is key for a phase;
- word has a seasonal cap;
- word has a reward item reference;
- word is introduced, practiced, reviewed or boss-tested.

Seeds must not write user mastery state.

## Proposed Data Model

The backend now separates the canonical word catalog from user progress:

| Model | Purpose |
|---|---|
| `VocabularyWord` | Canonical word entry: `word_id`, language, target text, native text, level and introduction metadata. |
| `WordMastery` | Per-user progress for one `VocabularyWord`: tier, streak, errors, first-correct state and last review timestamp. |

The API still exposes `word_id`, `target`, `native` and `lang_code` for
compatibility, but those values now come from `VocabularyWord`.

`WordMastery` should next move from only `tier + streak` to a richer state:

| Field | Purpose |
|---|---|
| `tier` | Current visible mastery tier. |
| `streak` | Consecutive correct answers since last mistake or promotion. |
| `correct_total` | Lifetime correct answers for this word. |
| `wrong_total` | Lifetime wrong answers for this word. |
| `typed_correct_total` | Correct active recall/write answers. |
| `context_count` | Number of distinct contexts/phases where the word was answered correctly. |
| `review_day_count` | Number of distinct calendar days where the word was reviewed correctly. |
| `last_promoted_at` | Last promotion timestamp. |
| `last_wrong_at` | Last wrong answer timestamp. |
| `season_cap` | Maximum tier allowed by the active season/curriculum. |

The first implementation can add fewer fields if needed, but the architecture
should preserve these concepts.

## Tier Requirements

Promotion should require combined evidence. Numbers below are the proposed
baseline for ES A1 T1 and should be configurable by backend constants.

| Target tier | Requirements |
|---|---|
| Bronze | First correct answer. |
| Prata | At least 3 correct total, 2 correct streak, at least 1 due review, season cap allows `prata`. |
| Ouro | At least 7 correct total, 4 correct streak, correct in at least 2 contexts, at least 2 review days, season cap allows `ouro`. |
| Diamante | At least 12 correct total, 5 correct streak, at least 1 typed correct answer, correct in at least 3 contexts, no recent mistake, season cap allows `diamante`. |
| Esmeralda | At least 20 correct total, 5 correct streak, at least 3 typed correct answers, at least 5 review days, boss/final review pass, season cap allows `esmeralda`. |

Wrong answers should reset `streak`. They should not delete lifetime evidence.
Recent mistakes should delay high-tier promotion.

## SRS Intervals

The existing interval idea is good and should remain, but promotion should
prefer due reviews instead of immediate repeated answers.

| Tier | Review interval | Typical exercise mode |
|---|---:|---|
| Bronze | 1 day | Recognition from native meaning to target word. |
| Prata | 3 days | Recognition plus distractors from same theme. |
| Ouro | 7 days | Meaning recognition and reverse direction. |
| Diamante | 14 days | Typed recall with hint. |
| Esmeralda | 30 days | Typed recall, mixed context, boss/final review. |

Same-session repeats can still grant small practice feedback, but they should
not count as full promotion evidence for high tiers unless they satisfy a new
context or active recall requirement.

## XP Economy

XP should reward real mastery events, not every repeat equally.

Hero XP is now persisted through:

| Model | Purpose |
|---|---|
| `HeroProfile` | One profile per user with `xp_total`, `level`, `current_hp` and `max_hp`. |
| `HeroXPEvent` | Deduplicated XP ledger by user, reason and source key. |

Current implemented XP events:

| Event | XP |
|---|---:|
| New Bronze word | 5 |
| Promotion to Prata | 10 |
| Promotion to Ouro | 18 |
| Promotion to Diamante | 30 |
| Promotion to Esmeralda | 50 |
| Phase completed | 80 |
| Boss completed | 200 |
| Item earned | 15 |
| Chest claimed with item | 25 |

Proposed later balance additions:

| Event | XP |
|---|---:|
| New Bronze word | 5 |
| Promotion to Prata | 10 |
| Promotion to Ouro | 18 |
| Promotion to Diamante | 30 |
| Promotion to Esmeralda | 50 |
| Correct due review without promotion | 2 |
| Correct same-session repeat | 0 or 1 |
| Typed correct answer bonus | +2 |
| Perfect section bonus | Existing section bonus may remain separate. |

XP should be returned by backend responses so web/mobile can display it without
calculating it.

## Season Caps

A season may decide the maximum tier each word can reach. This prevents early
common words from reaching `esmeralda` only because they appear many times in
one season without enough meaningful difficulty.

Recommended caps:

| Word type | Default cap in one A1 season |
|---|---|
| Survival/high-frequency core words | Diamante |
| Main social phrases | Diamante |
| Grammar anchors repeated across arcs | Ouro or Diamante |
| Local story nouns used briefly | Prata or Ouro |
| One-off narrative words | Bronze or Prata |
| Boss/final season words | Esmeralda only if explicitly final-tested |

ES A1 T1 should probably allow `esmeralda` only for a very small set of final
season anchors after phase 25, not for every repeated word.

Candidate ES A1 T1 `esmeralda` anchors:

- `es_gracias`
- `es_me_llamo`
- `es_buenos_dias`
- `es_estoy_bien`
- `es_tengo_anos`
- `es_voy_a` / `es_vamos_a` if final writing checks are added

Candidate `diamante` caps:

- `es_bien`
- `es_forastero`
- `es_pan`
- `es_agua`
- `es_hambre`
- `es_sed`
- `es_yo_voy`
- `es_me_gusta`
- `es_no_me_acuerdo`
- `es_tengo_que`

Candidate `ouro` or lower caps:

- local objects and story nouns that appear in only one small arc;
- vocabulary introduced late without enough review opportunities;
- phase-specific clue words that should be recognized but not mastered yet.

## Seed Metadata Contract

Future seed files may add curriculum metadata to exercises or phase metadata.
Do not add runtime promotion rules inside seeds.

Suggested optional fields:

```python
{
    "word_id": "es_gracias",
    "target": "gracias",
    "native": "obrigado/a",
    "mastery_role": "core",
    "season_cap": "esmeralda",
    "mastery_context": "social-thanks",
}
```

Allowed `mastery_role` values:

| Role | Meaning |
|---|---|
| `core` | High-frequency word/phrase expected across the season. |
| `survival` | Food, water, health, danger or navigation language. |
| `grammar` | Conjugation, pronoun or structure anchor. |
| `story` | Story noun/clue/person/place vocabulary. |
| `boss` | Final review or season climax vocabulary. |

Allowed `season_cap` values:

- `bronze`
- `prata`
- `ouro`
- `diamante`
- `esmeralda`

`mastery_context` should be stable and domain-readable, not a sentence.
Examples:

- `social-greeting`
- `social-identity`
- `food-market`
- `health-symptom`
- `movement-intent`
- `story-testimony`
- `boss-judgement`

## ES A1 T1 Seed Audit

Current audit of `backend/apps/adventure/seeds/es/phases/f01.py` through
`f25.py`:

- 25 phases.
- 646 word answer events.
- 179 unique `word_id` values.
- 3 explicit `reward_item_slug` events, all in phase 1.
- All extracted answer events currently use `multiple_choice`.
- High-tier active recall currently comes from SRS generation, not from the
  static phase seed files.

### Phase Table

| Phase | Title | Type | Events | Unique words | New words | New word examples | Review examples | Explicit item rewards |
|---|---|---|---:|---:|---:|---|---|---|
| f01 | O Despertar no Campo | story | 24 | 13 | 13 | `es_forastero`, `es_pan`, `es_me_llamo`, `es_buenos_dias`, `es_gracias`, `es_bien`, `es_mal`, `es_como_te_llamas` | - | `gracias -> pan_fresco`, `manzana -> manzana_del_campo`, `agua -> agua_del_pozo` |
| f02 | El Pueblo Despierta | story | 33 | 13 | 5 | `es_hambre`, `es_sed`, `es_hola`, `es_campesino`, `es_buenas_tardes` | `es_agua`, `es_pan`, `es_buenos_dias`, `es_me_llamo`, `es_gracias`, `es_de_nada`, `es_bien`, `es_forastero` | - |
| f03 | El Camino de Tierra | story | 24 | 13 | 4 | `es_arbol`, `es_piedra`, `es_rio`, `es_flor` | `es_sed`, `es_bien`, `es_buenos_dias`, `es_forastero`, `es_campesino`, `es_agua`, `es_pan`, `es_hambre` | - |
| f04 | El Mercado | story | 26 | 14 | 7 | `es_naranja`, `es_mucho`, `es_poco`, `es_tres`, `es_uno`, `es_dos`, `es_cinco` | `es_buenos_dias`, `es_hambre`, `es_pan`, `es_arbol`, `es_forastero`, `es_bien`, `es_gracias` | - |
| f05 | La Primera Chispa | story | 23 | 8 | 3 | `es_fuego`, `es_correr`, `es_miedo` | `es_buenas_tardes`, `es_me_llamo`, `es_arbol`, `es_uno`, `es_mucho` | - |
| f06 | Lo que vio Sofia | story | 32 | 17 | 7 | `es_luz`, `es_soy`, `es_chispa`, `es_lampara`, `es_yo_voy`, `es_el_va`, `es_ella_va` | `es_hola`, `es_mal`, `es_pan`, `es_hambre`, `es_sed`, `es_miedo`, `es_fuego`, `es_me_llamo` | - |
| f07 | El dia normal | story | 32 | 18 | 7 | `es_hoy`, `es_vecino`, `es_es`, `es_manana`, `es_tengo_anos`, `es_cuantos_anos`, `es_como_se_llama` | `es_gracias`, `es_yo_voy`, `es_buenos_dias`, `es_me_llamo`, `es_bien`, `es_hola`, `es_forastero`, `es_sed` | - |
| f08 | La curandera | story | 36 | 20 | 8 | `es_cabeza`, `es_fiebre`, `es_manos`, `es_mejor`, `es_amigo`, `es_estoy_mejor`, `es_estoy_enfermo`, `es_estoy_cansado` | `es_me_llamo`, `es_forastero`, `es_tengo_anos`, `es_bien`, `es_yo_voy`, `es_luz`, `es_de_nada`, `es_gracias` | - |
| f09 | Cuatro a la mesa | story | 33 | 22 | 10 | `es_comida`, `es_cafe`, `es_numeros`, `es_cuanto_cuesta`, `es_quiero`, `es_me_gusta`, `es_no_me_gusta`, `es_me_gustan` | `es_naranja`, `es_bien`, `es_poco`, `es_buenos_dias`, `es_mejor`, `es_hola`, `es_sed`, `es_lampara` | - |
| f10 | La sombra del Vigilante | story | 32 | 22 | 9 | `es_pase`, `es_alcalde`, `es_para`, `es_ven`, `es_vamos`, `es_van`, `es_donde_estas`, `es_si` | `es_yo_voy`, `es_me_llamo`, `es_tengo_anos`, `es_mejor`, `es_buenos_dias`, `es_vecino`, `es_bien`, `es_me_gusta` | - |
| f11 | El Ayuntamiento | story | 26 | 15 | 7 | `es_testigo`, `es_no_me_acuerdo`, `es_voy_a`, `es_vamos_a`, `es_vas_a`, `es_vale`, `es_estoy_bien` | `es_buenos_dias`, `es_soy`, `es_me_llamo`, `es_tengo_anos`, `es_bien`, `es_me_gusta`, `es_gracias`, `es_yo_voy` | - |
| f12 | Tres dias | story | 26 | 16 | 6 | `es_ayer`, `es_vi`, `es_hable`, `es_va_a`, `es_vio`, `es_oi` | `es_estoy_bien`, `es_me_llamo`, `es_soy`, `es_tengo_anos`, `es_me_gusta`, `es_voy_a`, `es_no`, `es_buenas_noches` | - |
| f13 | La familia de Miguel | story | 28 | 20 | 9 | `es_madre`, `es_hermana`, `es_comi`, `es_mi`, `es_tu`, `es_su`, `es_nuestra`, `es_fue` | `es_buenas_noches`, `es_me_llamo`, `es_tengo_anos`, `es_vi`, `es_estoy_bien`, `es_vamos_a`, `es_no_me_acuerdo`, `es_me_gusta` | - |
| f14 | La cena de Maria | review | 24 | 20 | 12 | `es_la`, `es_el`, `es_los`, `es_hablo`, `es_aprendi`, `es_tuve`, `es_pidio`, `es_dijo` | `es_su`, `es_oi`, `es_me_gusta`, `es_tengo_anos`, `es_no_me_acuerdo`, `es_no`, `es_vamos_a`, `es_estoy_bien` | - |
| f15 | El primer testigo | story | 25 | 22 | 10 | `es_alto`, `es_joven`, `es_bajo`, `es_alta`, `es_delgada`, `es_viejo`, `es_bajos`, `es_jovenes` | `es_vi`, `es_hable`, `es_me_llamo`, `es_tengo_anos`, `es_estoy_bien`, `es_me_gusta`, `es_gracias`, `es_estoy_mejor` | - |
| f16 | Lo que Carmen no conto | story | 29 | 23 | 11 | `es_queria`, `es_novio`, `es_era`, `es_amaba`, `es_dije`, `es_paso`, `es_llore`, `es_quieres` | `es_buenas_tardes`, `es_estoy_bien`, `es_mi`, `es_tengo_anos`, `es_no`, `es_vamos_a`, `es_gracias`, `es_quiero` | - |
| f17 | Eduardo y la marca | story | 27 | 18 | 6 | `es_espalda`, `es_marca`, `es_reconoci`, `es_familia`, `es_ya`, `es_todavia_no` | `es_buenos_dias`, `es_mal`, `es_oi`, `es_vamos_a`, `es_estoy_bien`, `es_tengo_anos`, `es_joven`, `es_gracias` | - |
| f18 | Don Miguel se entera | story | 29 | 21 | 10 | `es_verdad`, `es_mentir`, `es_confiar`, `es_conto`, `es_tengo_miedo`, `es_podemos`, `es_no_podemos`, `es_puedo` | `es_buenos_dias`, `es_oi`, `es_ya`, `es_no`, `es_si`, `es_todavia_no`, `es_tu`, `es_alta` | - |
| f19 | La carta | review | 30 | 27 | 12 | `es_carta`, `es_abrir`, `es_llegue`, `es_viniste`, `es_estoy_nervioso`, `es_vuelves`, `es_siento`, `es_estoy_mareado` | `es_buenos_dias`, `es_tengo_miedo`, `es_vi`, `es_vio`, `es_todavia_no`, `es_puedo`, `es_no_me_acuerdo`, `es_quiero` | - |
| f20 | La visita inesperada | story | 29 | 23 | 8 | `es_viste`, `es_llego`, `es_espera`, `es_llamo`, `es_tienes_que`, `es_tengo_que`, `es_tenemos_que`, `es_estoy_mal` | `es_buenos_dias`, `es_dijo`, `es_alto`, `es_estoy_bien`, `es_todavia_no`, `es_vamos_a`, `es_quiero`, `es_quien` | - |
| f21 | El confronto a Maria | story | 15 | 12 | 2 | `es_cual`, `es_cuando` | `es_buenos_dias`, `es_todavia_no`, `es_me_llamo`, `es_tengo_anos`, `es_vi`, `es_vuelves`, `es_estoy_bien`, `es_oi` | - |
| f22 | La verdad parcial | story | 15 | 13 | 4 | `es_lei`, `es_contar`, `es_cuento`, `es_cuentas` | `es_buenos_dias`, `es_gracias`, `es_soy`, `es_llegue`, `es_estoy_nervioso`, `es_si`, `es_voy_a`, `es_tengo_que` | - |
| f23 | El plan del Alcalde | story | 14 | 12 | 3 | `es_si_condicional`, `es_si_cuando`, `es_estoy_listo` | `es_buenos_dias`, `es_orden`, `es_me_llamo`, `es_tengo_anos`, `es_yo_voy`, `es_tengo_miedo`, `es_si`, `es_voy_a` | - |
| f24 | La vispera del juicio | story | 16 | 14 | 3 | `es_juicio`, `es_debe`, `es_debo` | `es_buenas_noches`, `es_me_llamo`, `es_tengo_anos`, `es_no_me_acuerdo`, `es_es`, `es_tengo_miedo`, `es_gracias`, `es_cuando` | - |
| f25 | El Jefe del Pueblo | boss | 18 | 17 | 3 | `es_entre`, `es_sabia`, `es_entiendo` | `es_buenos_dias`, `es_me_llamo`, `es_tengo_anos`, `es_no_me_acuerdo`, `es_estoy_bien`, `es_me_gusta`, `es_es`, `es_va_a` | - |

## Phase Bands For ES A1 T1

The 25 phases naturally split into five curriculum bands.

### Band 1: Arrival And Survival, f01-f05

Purpose:

- introduce identity, greetings, food/water and the first danger words;
- let the player earn early everyday items;
- keep promotion mostly to Bronze/Prata, with only key survival words eligible
  for Ouro later.

Candidate caps:

- `diamante`: `es_gracias`, `es_me_llamo`, `es_buenos_dias`;
- `ouro`: `es_pan`, `es_agua`, `es_bien`, `es_forastero`, `es_hambre`,
  `es_sed`, `es_fuego`, `es_miedo`;
- `prata`: counting words and one-off object words unless they return later.

### Band 2: Group Formation And Daily Life, f06-f10

Purpose:

- reinforce early words in new contexts;
- introduce movement/intent grammar;
- introduce health, market and authority vocabulary.

Candidate caps:

- `diamante`: `es_yo_voy`, `es_me_gusta`, `es_bien`, `es_gracias`;
- `ouro`: `es_luz`, `es_miedo`, `es_mejor`, `es_cuanto_cuesta`,
  `es_no_me_gusta`, `es_pase`, `es_alcalde`;
- `prata`: story-specific nouns that do not reappear after the band.

### Band 3: Testimony And Memory, f11-f15

Purpose:

- use repeated identity/social words as stable review anchors;
- introduce testimony, memory and past-tense fragments;
- add first deliberate review phase at f14.

Candidate caps:

- `diamante`: `es_estoy_bien`, `es_tengo_anos`, `es_voy_a`, `es_vamos_a`;
- `ouro`: `es_no_me_acuerdo`, `es_vi`, `es_oi`, `es_hable`, `es_testigo`,
  family pronouns and adjectives;
- `prata`: one-off testimony objects unless reused later.

### Band 4: Secrets And Investigation, f16-f20

Purpose:

- introduce emotional/story verbs;
- strengthen recall through investigation and second review phase at f19;
- prepare high-tier progression for boss-critical expressions.

Candidate caps:

- `diamante`: `es_todavia_no`, `es_puedo`, `es_tengo_miedo`,
  `es_no_me_acuerdo`;
- `ouro`: `es_queria`, `es_dijo`, `es_carta`, `es_llegue`, `es_vuelves`,
  `es_tengo_que`, `es_tenemos_que`;
- `prata`: local clues used only inside one investigation scene.

### Band 5: Final Confrontation, f21-f25

Purpose:

- reduce new vocabulary load;
- use old words as final proof;
- add final/boss checks that can unlock `esmeralda` for a small set of season
  anchors.

Candidate caps:

- `esmeralda`: selected anchors only if final typed or boss checks are added;
- `diamante`: repeated social/identity/intent anchors;
- `ouro`: late judgement/legal words such as `es_juicio`, `es_debe`,
  `es_debo`, `es_entiendo`, unless they continue in T2.

## Item And Reward Observations

Current explicit item rewards:

| Phase | Section | Word | Item |
|---|---:|---|---|
| f01 | 2 | `es_gracias` | `pan_fresco` |
| f01 | 3 | `es_manzana` | `manzana_del_campo` |
| f01 | 4 | `es_agua` | `agua_del_pozo` |

Current boss rewards:

- `sello_del_pueblo`, linked to `es_sello`;
- `carta_fragmento_2`, linked to `es_hermano`.

Recommendation:

- Keep early item rewards simple and concrete.
- Add later reward hooks only at narrative milestones, not every phase.
- Consider linking rare/epic chest pool items to `season_cap` and mastery role,
  but keep chest drop rules in backend services.

## Implementation Plan

### Step 1: Separate word catalog from user mastery

Backend:

- added `VocabularyWord` as the canonical vocabulary table;
- changed `WordMastery` to reference `VocabularyWord`;
- kept `word_id`, `target`, `native` and `lang_code` API compatibility through
  `WordMastery` properties and serializers;
- migrated existing `WordMastery` rows into catalog entries.

Status: implemented in `progress.0009_vocabularyword_wordmastery_word`.

### Step 2: Persist richer mastery state

Backend:

- add fields for total correct/wrong, typed correct, context count, review day
  count and seasonal cap;
- backfill current users conservatively from existing tier/streak;
- keep old tier values stable.

### Step 3: Add curriculum metadata to seed content

Seed:

- add optional `mastery_role`, `season_cap` and `mastery_context` to exercises;
- start with f01-f05, validate, then continue by band;
- do not alter story copy while adding metadata.

### Step 4: Update promotion service

Backend:

- calculate promotion from combined requirements;
- return `tier`, `streak`, `progress_to_next`, `xp_awarded`, `promoted`,
  `created`, `season_cap` and `next_tier`;
- ensure Django remains the only place that awards XP.

### Step 5: Update shared-core and renderers

Shared-core:

- expose new response fields in `adventureService.recordWordAnswer`;
- expose a small formatter/hook for mastery progress display if web/mobile
  share the same behavior.

Web/mobile:

- display `2/3 para Prata`, due review status, XP awarded and promotion moments;
- do not calculate promotion locally.

### Step 6: Validate with ES A1 T1

Validation:

- run seed validation;
- run backend checks/tests;
- QA a fresh user through f01-f05;
- QA an existing user with existing `WordMastery` rows;
- compare web/mobile summary behavior.

## Open Decisions

1. Should same-day repeated answers count fully for Bronze to Prata?
2. Should `esmeralda` require a boss/final phase check for every season?
3. Should `season_cap` live in phase exercise data, a separate catalog, or both?
4. Should chest odds depend on word tier, hero level, phase score, or all three?
5. Should XP for word promotion count toward the same hero XP bar as adventure
   phase XP, or a separate language mastery XP bucket?

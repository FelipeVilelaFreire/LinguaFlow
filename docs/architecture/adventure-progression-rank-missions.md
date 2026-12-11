# Adventure Progression, Rank And Missions

Status: product/architecture contract as of 2026-05-26.

This document defines how LinguaFlow's adventure progression should work from
now on. Backend remains the source of truth, shared-core owns shared types and
visual tokens, and web/mobile only render returned state.

## Core Principle

The system separates volume from quality.

```txt
XP      = how much the learner played
Level   = long-term volume progression
HP      = current session pressure
Section = immediate accuracy feedback
Phase   = quality grade for a content unit
Mission = larger objective with rewards
Rank    = player identity, driven by quality-weighted progression
```

This prevents an XP-farm user from looking stronger than a careful learner.
A high-volume user can gain XP and levels, but global rank should move best
when the learner keeps good phase grades and completes harder missions.

## New User Defaults

A new learner starts as:

```txt
HP:          100 / 100
XP:          0
Level:       1
Global rank: Bronze III
```

`HeroProfile` stores HP, XP and level. Global rank is currently derived by
Django from hero XP and returned in `HeroStats.rank`.

## Section Result

A section is a short chunk inside a phase. It should not own the global rank.

Section feedback:

```txt
score: 0-100 percent
grade: F, E, D, C, B, A, S, S+
mistakes
question_count
max_consecutive_mistakes
```

Implemented backend payload:

```txt
POST /api/adventure/phases/{id}/section-progress/
-> section_result
```

Section score is calculated by Django from mistakes and the number of
multiple-choice questions in the section. Consecutive mistakes can reduce the
grade because they signal struggle, not just one isolated miss.

Web/mobile may show the section percent/grade, but must not calculate it.

## Phase Grade

A phase is the real quality unit.

Phase completion returns:

```txt
score: 0-100 percent
phase_grade: F, E, D, C, B, A, S, S+
hero_reward
earned_items
earned_chests
```

Implemented backend payload:

```txt
POST /api/adventure/phases/{id}/complete/
-> phase_grade
```

Recommended grade thresholds:

| Grade | Meaning |
|---|---|
| `S+` | 98-100, excellent execution |
| `S` | 94-97 |
| `A` | 86-93 |
| `B` | 76-85 |
| `C` | 66-75 |
| `D` | 50-65 |
| `E` | 30-49 |
| `F` | below 30 |

HP exhaustion and large mistake streaks may cap or reduce the effective grade.

## XP And Quality

Phase XP is quality-weighted.

Current normal phase XP:

| Grade | XP |
|---|---:|
| `F` | 10 |
| `E` | 20 |
| `D` | 35 |
| `C` | 55 |
| `B` | 80 |
| `A` | 120 |
| `S` | 155 |
| `S+` | 190 |

Boss phase XP uses a multiplier.

This means:

```txt
High volume + low grade  -> some XP, slow rank movement
Lower volume + high grade -> stronger progression per phase
```

## Global Rank

Global rank is the player's identity.

Current rank ladder:

```txt
Bronze III -> Bronze II -> Bronze I
Prata III  -> Prata II  -> Prata I
Ouro III   -> Ouro II   -> Ouro I
Platina III -> Platina II -> Platina I
Diamante III -> Diamante II -> Diamante I
Mestre
Lendario
```

The current implementation derives rank from lifetime hero XP. Because phase XP
is quality-weighted, bad farming is already less efficient.

Future hard gate recommendation:

```txt
Rank promotion = XP minimum + recent quality minimum
```

Examples:

```txt
Bronze III -> Bronze II:
- enough rank XP
- recent phase average at least B

Prata promotion:
- enough rank XP
- at least 3 recent phases with A or better
- no recent F

Diamante promotion:
- enough rank XP
- consistent A/S
- weekly mission quality objectives completed
```

Do not make one good phase instantly promote the player to a high global rank.
A phase grade should improve rank progress, not replace the rank ladder.

## Missions

Missions are larger objectives. They should use backend-known facts, not local
UI guesses.

Mission categories:

```txt
Daily mission   = at least meaningful daily work, not a 2-minute checklist
Weekly mission  = should require repeated effort across the week
Adventure mission = tied to story, phases, items, bosses or characters
```

Example missions:

```txt
Complete 3 sections with 85%+ accuracy
Complete 1 phase with grade A or better
Complete 2 phases with grade S this week
Complete a boss phase without reaching 0 HP
Complete 3 adventure missions with S+ grade
Use a healing item and finish the next section with B or better
```

Daily missions should usually represent about 40 minutes of meaningful work.
Weekly missions should not be finishable in a single short burst.

## Anti-Farm Rules

To separate farm from learning quality:

- XP can reward volume, but high XP rewards require high phase grades.
- Rank should eventually require recent quality gates.
- Repeating easy content should have reduced mission/rank value.
- Consecutive mistakes reduce HP and can reduce grade.
- Getting exhausted should never be hidden; it should affect the result.
- Mission objectives should prefer quality and consistency over raw count.

## Shared-Core Ownership

Shared visual tokens:

```txt
frontend/packages/shared-core/src/theme/progressionTheme.ts
```

Exports:

```ts
HERO_RANK_THEME
MISSION_GRADE_THEME
getHeroRankTheme(rank)
getMissionGradeTheme(grade)
```

Shared types:

```txt
frontend/packages/shared-core/src/types/adventure/index.ts
```

Important types:

```ts
HeroRankKey
HeroRank
MissionGradeKey
AdventureSectionResult
```

Web and mobile must use these tokens/types instead of local grade/rank maps.

## Backend Ownership

Backend modules:

```txt
backend/apps/adventure/grading.py
backend/apps/adventure/hero.py
backend/apps/adventure/services.py
backend/apps/adventure/views.py
backend/apps/adventure/stats.py
```

Django owns:

- section score and section grade;
- phase score and phase grade;
- phase XP by grade;
- HP loss and recovery;
- hero XP, level and rank payload;
- future mission completion and rewards.

Web/mobile must not decide grades, XP rewards, rank promotions or mission
completion.

## Current Gaps

Implemented foundation:

- global rank payload in hero stats;
- shared rank and mission-grade visual tokens;
- section result payload;
- phase grade payload;
- phase XP weighted by grade.

Still future work:

- mission tables/models/endpoints;
- rank promotion hard gates based on recent quality;
- mission reward payloads;
- UI surfaces for phase grade and mission progress;
- admin configuration for mission definitions and grade/rank balancing.

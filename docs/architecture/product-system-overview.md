# LinguaFlow Product System Overview

Status: canonical product overview as of 2026-05-26.

This document explains the product system at a high level so humans and coding
agents can understand how the pieces fit before editing code.

## Product Goal

LinguaFlow is a language-learning product with an RPG adventure loop.

The learner should feel that they are:

- progressing through a story;
- learning vocabulary and phrases in context;
- improving through repeated practice;
- earning items, chests, XP and rank through quality;
- managing HP pressure without being blocked from learning too aggressively.
- learning how people actually speak in real situations, not only how textbook
  sentences translate.

The product must avoid becoming a simple XP farm. XP is useful, but quality,
accuracy, retention and mission performance should matter more for prestige.

Product direction note:

- `docs/product/real-speech-ai-adventure.md` defines the "Real Speech AI
  Adventure" thesis: AI should translate the learner's intention, character
  relationship and scene context into natural target-language speech.
- For the first Spanish adventure pass, prefer one consistent target flavor
  before adding regional variants. Current draft target: Spain Spanish.
- Character register is core: Miguel can teach close-friend casual speech, a
  merchant can teach street negotiation, and a guard can teach polite/formal
  speech.

## Architecture Rule

```txt
backend     = source of truth
shared-core = shared brain/contracts
frontend/web/mobile  = render-only clients
admin       = configuration/operations surface
```

Runtime truth belongs in Django:

- HP loss and recovery;
- XP awards;
- section scores and phase grades;
- rank payloads and future promotion gates;
- mission completion and rewards;
- vocabulary mastery and SRS;
- inventory, items and chests;
- phase/story progression;
- permissions and user state.

Shared-core owns:

- TypeScript types;
- API services;
- reusable hooks;
- cross-platform flow state;
- strings;
- design tokens for product states such as rank and grades.

Web/mobile own:

- layout;
- platform interaction;
- animation;
- rendering the returned state.

They must not decide rewards, correctness, progression, rank, grades, mission
completion or item ownership.

## Current Learner Loop

```txt
Choose active study area
-> enter adventure
-> complete sections
-> answer vocabulary/story prompts
-> mistakes reduce HP
-> section returns score/grade feedback
-> phase completion returns phase grade, XP, items and chests
-> hero profile updates HP, XP, level and rank progress
-> missions will later reward sustained quality
```

## Adventure And Study Separation

LinguaFlow has two learner modules:

```txt
Adventure = story, phases, sections, HP pressure, items, chests, hero loop
Study     = guided study, SRS review, lessons, phrases, routine reinforcement
```

They are separate product surfaces and should not become the same screen.

Adventure should feel like playing through a narrative RPG. Study should feel
like focused practice and review. Their UI, pacing and interaction patterns can
be different.

They still follow the same learning line:

- the active study area defines the source/target language context;
- vocabulary learned in adventure can feed review and mastery;
- SRS and study review should reinforce words/phrases encountered in adventure;
- profile identity, XP, rank, streak/history and mission progress belong to the
  same learner, not to isolated apps;
- rewards and progression must remain backend-owned even when surfaced in both
  modules.

Important boundary:

```txt
Adventure may create pressure and rewards.
Study may reinforce and recover learning.
Neither module should duplicate the other's business rules in the frontend.
```

Example:

```txt
The learner meets "agua" in Adventure.
Adventure records the word/mastery event in Django.
Study can later review "agua" through SRS.
If review-to-heal is added, Django decides the HP recovery.
Web/mobile only render the study or adventure flow.
```

This keeps the product coherent: two modes, one learning progression.

## Hero System

The hero is the learner's game identity.

Current hero state:

```txt
HP: current session resource
XP: total accumulated adventure progress
Level: long-term volume progression
Rank: global player identity
```

New learner baseline:

```txt
HP: 100 / 100
XP: 0
Level: 1
Rank: Bronze III
```

HP and XP are not the same:

- HP changes through mistakes, passive recovery and healing items.
- XP increases through correct learning, phase completion, items and chests.
- Level follows XP.
- Rank is a prestige layer. It should represent quality over time, not just raw
  play volume.

Detailed rules live in
[`adventure-progression-rank-missions.md`](adventure-progression-rank-missions.md)
and
[`adventure-section-runner-and-hero-loop.md`](adventure-section-runner-and-hero-loop.md).

## Quality System

The product uses multiple layers of feedback:

```txt
Section score = immediate percent/grade for a small chunk
Phase grade   = main quality result for a content unit
Mission grade = future result for larger objectives
Global rank   = long-term identity and prestige
```

Do not collapse these into one concept.

Important distinction:

- A phase grade of `A` means the learner performed well on that phase.
- Global rank `Ouro II` means the learner has sustained enough progress and
  quality over time.

One good phase should improve rank progress, not instantly replace the global
rank ladder.

## Routine, Streak And History

Routine, streak and history are cross-module learner systems.

They are not owned only by Study and they are not owned only by Adventure.

```txt
Routine = planned study days/minutes on the active Goal
Streak  = one counted learning activity per calendar day
History = per-goal calendar showing planned days and completed activity days
```

The backend owns this truth.

Current rule:

- completing a study day records the normal `StudyDayCompletion`;
- completing an adventure section records a `DailyGoalActivity`;
- completing an adventure phase also records a daily activity as a fallback;
- both Study and Adventure call the shared backend daily activity service;
- `DailyStreak` counts at most once per local calendar day.

This means the first meaningful adventure section of the day can keep the
learner's streak alive and mark the active goal's history day, even if the
learner did not open the Study module that day.

Important boundary:

```txt
Study completion is still a lesson completion.
Adventure section completion is a learning activity.
Both can count for daily routine/streak/history.
They must not pretend to be the same domain event.
```

Backend files:

```txt
backend/apps/progress/models.py          -> DailyStreak, StudyDayCompletion, DailyGoalActivity
backend/apps/progress/services.py        -> record_daily_activity
backend/apps/goals/selectors.py          -> monthly history aggregation
backend/apps/learning/services.py        -> study completion records streak
backend/apps/adventure/views.py          -> section completion records daily activity
backend/apps/adventure/services.py       -> phase completion records fallback activity
```

## Anti-Farm Direction

The system should support high engagement without rewarding low-quality rushing
too much.

Product direction:

- XP can reward volume.
- Phase XP is weighted by grade.
- Future rank promotion should require XP plus recent quality.
- Future missions should reward meaningful daily/weekly effort.
- Repeated easy content should have reduced mission/rank value.
- Consecutive mistakes should affect HP and grade.
- Exhaustion should be visible and meaningful.

The desired split:

```txt
High-volume low-quality learner:
  gains XP and level, but rank moves slowly.

Lower-volume high-quality learner:
  gains strong grades, completes quality missions and ranks up better.
```

## Adventure Content

Adventure content is story-driven product content.

Seed files may define:

- chapters;
- phases;
- section content;
- characters;
- items;
- phrases;
- vocabulary appearances;
- narrative beats.

Seed files must not define runtime rules for user progress, rewards, chests,
HP, XP, rank, missions, permissions or SRS. Those rules belong in Django.

Seed rules live in [`adventure-seeds.md`](adventure-seeds.md).

## Vocabulary Mastery

Vocabulary mastery is not just repeated correct answers.

The future direction is to consider:

- total correct answers;
- streak;
- time-spaced review;
- distinct contexts;
- typed recall;
- due reviews;
- season caps and curriculum intent.

Detailed rules live in [`adventure-word-mastery.md`](adventure-word-mastery.md).

## Visual Language

Shared-core owns product visual tokens for cross-platform consistency.

Current progression tokens:

```txt
frontend/packages/shared-core/src/theme/progressionTheme.ts
```

Includes:

- hero rank themes;
- mission/phase grade themes;
- helpers such as `getHeroRankTheme` and `getMissionGradeTheme`.

Web/mobile should consume these tokens instead of defining local rank or grade
colors.

## Current Product Gaps

Implemented foundation:

- hero HP/XP/level;
- global rank payload;
- HP loss, passive recovery and item healing;
- section result payload;
- phase grade payload;
- grade-weighted phase XP;
- shared visual tokens for ranks and grades;
- profile card with HP, XP and rank on frontend/web/mobile.

Planned next systems:

- mission models and endpoints;
- daily/weekly/adventure mission reward loop;
- rank promotion gates based on recent quality;
- UI for section and phase grades;
- UI for mission progress and rewards;
- admin configuration for mission definitions and balance tables.

## Agent Checklist

Before changing a product rule:

1. Find the matching architecture doc in this folder.
2. Confirm the rule belongs in backend, shared-core, frontend/web/mobile or admin.
3. If visible text is needed, add strings to all locales.
4. If a visual product state is shared, add/consume shared-core tokens.
5. Update the matching architecture doc and `docs/PARITY-AUDIT-EXECUTION.md`.
6. Run the required backend/shared/frontend/web/mobile validation for touched areas.

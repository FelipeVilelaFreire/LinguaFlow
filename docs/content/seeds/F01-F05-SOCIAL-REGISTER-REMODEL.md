# F01-F05 Social Register And Spacing Remodel

This document captures the current editorial direction for improving the first
five Adventure phases in Spanish and German.

It complements:

- `docs/content/seeds/ES_CANON_ADAPTATION.md`
- `docs/content/seeds/DAILY_SPEECH_REGISTER.md`
- `docs/content/es-a1/story.md`
- `docs/content/es-a1/characters.md`

The goal is not to restart the seed. The goal is to remodel the existing F01 to
F05 experience so it feels more natural, less repetitive, and more useful for
real daily speech while preserving the canonical story.

## Current User Workflow

The learner is moving day by day through the Adventure seed and using each day
as practical language training.

Because of that, the first five phases matter a lot. They are the learner's
first impression of the world, the characters, and the teaching style.

The seed should feel like:

- a story the learner is inside;
- a friendship forming with the bridge character;
- practical phrases the learner would actually use;
- repetition with spacing, not mechanical repetition;
- Spanish first as the canon matrix;
- German second as a faithful adaptation with German social logic.

## Scope

Immediate scope:

- `backend/apps/adventure/seeds/es/phases/f01.py`
- `backend/apps/adventure/seeds/es/phases/f02.py`
- `backend/apps/adventure/seeds/es/phases/f03.py`
- `backend/apps/adventure/seeds/es/phases/f04.py`
- `backend/apps/adventure/seeds/es/phases/f05.py`
- `backend/apps/adventure/seeds/de/phases/f01.py`
- `backend/apps/adventure/seeds/de/phases/f02.py`
- `backend/apps/adventure/seeds/de/phases/f03.py`
- `backend/apps/adventure/seeds/de/phases/f04.py`
- `backend/apps/adventure/seeds/de/phases/f05.py`

Do not touch Italian in this slice.

Do not redesign phases 6 to 25 yet. The first five phases should become the
quality model before the rest of the season is reviewed.

## Core Direction

### 1. Spanish Is The First Pass

Spanish F01 to F05 should be reviewed and improved first.

German should not be independently invented. German should copy the Spanish
story shape, section intention, pacing, item purpose, character function, and
exercise rhythm, while adapting:

- source/help text to English;
- NPC dialogue and answer text to German;
- social register to German norms;
- vocabulary and `word_id` values to German;
- grammar pacing to German A1.

### 2. Preserve The Story

F01 to F05 already cover the correct early-season territory:

- arrival and first contact;
- first food and survival needs;
- first ally/bridge relationship;
- the village/pueblo becoming socially legible;
- market and transaction language;
- rising suspicion and danger;
- emergency language and the first strange sign of word power in the current
  implementation.

Do not replace this with modern roleplay or generic textbook lessons.

### 3. Make The Bridge Friend Sound Like A Friend

When the learner talks with Miguel in Spanish or Otto in German, the language
should feel like talking to a young friend or close partner, not like talking to
an official or textbook narrator.

Spanish friend register examples:

```text
Que tal?
Todo bien?
Vamos.
Te apuntas?
Tranqui.
Vale.
Venga.
```

German friend register examples:

```text
Hey, alles gut?
Na, alles klar?
Was geht?
Komm mit.
Hast du Bock?
Passt.
Kein Ding.
```

Use stronger slang sparingly:

```text
DE: Alter
DE: Digga
DE: Bro
ES: tio / tia
ES: que onda
```

These can appear as contextual notes or occasional character color, but they
should not become the default voice of the whole seed.

### 4. Formality Must Belong To The Scene

The same intent can have several valid expressions. The seed should teach which
one fits the relationship.

Friend:

```text
ES: Que tal?
DE: Hey, alles gut?
```

Older mentor:

```text
ES: Buenos dias, senor.
DE: Guten Morgen, Herr Elias.
```

Seller/baker:

```text
ES: Hola. Cuanto cuesta?
DE: Hallo. Wie viel kostet das?
```

Guard/authority:

```text
ES: Alto. Quien es usted?
DE: Halt. Wer sind Sie?
```

The bridge character should explain this briefly inside the scene.

Good pattern:

```python
{
    "kind": "npc_speak",
    "npc": "Miguel",
    "line": "Com Rosa, vai seguro: buenos dias. Comigo, que tal? fica mais de amigo.",
    "translation": "Miguel explains the difference between polite and friendly speech.",
}
```

German equivalent:

```python
{
    "kind": "npc_speak",
    "npc": "Otto",
    "line": "With Elias, say Guten Morgen. With me, just say Hey, alles gut?",
    "translation": "Otto explains respectful speech versus friend speech.",
}
```

## Exercise Rule

Register can become an exercise, but do not create traps where two answers are
reasonably correct.

Bad:

```text
Question: Miguel is your young friend. What do you say?
A: Que tal?
B: Buenos dias.
```

This is bad because `Buenos dias` can still be valid. It is less casual, but
not wrong.

Good:

```text
Question: Miguel greets you casually. Which answer keeps the same friendly tone?
A: Que tal?
B: Cuanto cuesta?
C: Tengo hambre.
D: Alto!
```

Good German equivalent:

```text
Question: Otto says "Hey, alles gut?" in a friendly way. Which answer matches?
A: Hey, alles gut.
B: Wie viel kostet das?
C: Ich habe Hunger.
D: Halt!
```

Distractors should usually be wrong by:

- intent;
- situation;
- relationship;
- vocabulary;
- urgency.

They should not be wrong only because they are slightly less casual.

## Spacing Problem

The current F01 to F05 content often repeats a useful phrase many times in a
single phase. This can help recognition, but it can also feel flat.

Examples observed in the current F01 to F05 shape:

- F01 repeats `me llamo`, `bien`, greetings, thanks, and farewell many times.
- F02 repeats food/need words such as `pan`, `agua`, `tengo hambre`, `tengo sed`
  across many immediate prompts.
- F04 repeats market numbers and quantity words such as `uno`, `dos`, `tres`,
  `mucho`, `poco`, `naranja` in tight clusters.
- F05 repeats danger words such as `fuego`, `miedo`, `correr`, commands, and
  authority language very densely.

The issue is not repetition itself. The issue is repetition without enough
change in social purpose, story pressure, or time gap.

## New Spacing Model

Use this rhythm when remodeling F01 to F05:

### New Phrase

Introduce the phrase in a real scene.

Example:

```text
Rosa gives bread.
Target: gracias / Danke.
```

### Immediate Use

Ask one simple recognition or production question soon after introduction.

### Short Gap

Let the story continue for at least one beat or one different phrase before
asking for the same target again.

### Changed Social Context

When the phrase returns, change the person or situation.

Example:

```text
First: thank Rosa for bread.
Later: thank Miguel/Otto for help.
Later: recognize how someone answers "de nada" / "bitte".
```

### Next-Phase Retrieval

Bring important phrases back in the next phase, but with a new purpose.

Example:

```text
F01: me llamo / ich heisse to introduce yourself.
F02: use the same phrase with a stranger, child, baker, or worker.
F03: use it when you are alone outside the safe group.
```

### Avoid Same-Section Overuse

As a practical target:

- a new word can appear 2 to 3 times in the section where it is introduced;
- a review word should usually appear 1 to 2 times in a section;
- if a word appears more than that, each use must have a clearly different
  scene purpose.

## F01 Spanish Remodel Notes

Current strength:

- Strong first-contact structure.
- Miguel starts becoming a real guide.
- Rosa/Carmen add social texture.
- Existing `que tal?` friend-register moment is a good direction.

Potential improvements:

- Make Miguel's friend voice more consistent.
- Contrast Miguel versus Carmen/Rosa more clearly.
- Reduce repeated `me llamo` and `bien` prompts unless the social situation
  changes meaningfully.
- Keep a final review, but make it feel like a practical check before the inn,
  not a flat quiz.

Desired additions:

- Miguel explains: with him, casual is okay; with Carmen/Rosa, polite is safer.
- Exercises ask for matching tone, not just translating a phrase.
- One modern-use bridge can appear lightly: "This is the phrase you would also
  use when meeting someone young."

## F02 Spanish Remodel Notes

Current strength:

- Food and need vocabulary is useful.
- Rosa/posada/fountain scenes give physical context.
- Day 2 is exactly where the learner is currently practicing, so this phase
  should feel practical.

Potential improvements:

- Space `pan`, `agua`, `tengo hambre`, and `tengo sed` more deliberately.
- Add friend-style micro-dialogue with Miguel when walking through the pueblo.
- Add polite everyday speech with Rosa.
- Avoid making every need prompt feel like the same stomach/throat question.

Desired additions:

- Miguel says something close to: "Com Rosa, por favor. Comigo, fala direto."
- Rosa uses practical seller/host speech.
- A review prompt later asks the learner to choose based on who is being
  addressed.

## F03 Spanish Remodel Notes

Current strength:

- The road/field/river setting naturally changes the pace.
- Place vocabulary has strong physical anchors.
- Meeting a less familiar person allows polite opening practice.

Potential improvements:

- Use `disculpe` as polite default with a stranger.
- Let Miguel explain that this is not how he talks with close friends.
- Space `arbol`, `piedra`, `rio`, `sed` across movement rather than stacking
  them as simple object identification.

Desired additions:

- A friend register beat while walking with Miguel.
- A respectful/neutral register beat when asking a stranger for help.
- A later retrieval where the learner handles a short exchange without Miguel.

## F04 Spanish Remodel Notes

Current strength:

- Market language is highly useful.
- Numbers, quantity, price, and transaction language belong naturally here.
- This is a perfect phase for polite everyday speech.

Potential improvements:

- Avoid too many immediate number/quantity drills with the same fruit.
- Add phrases that sound like real buying:
  - `Cuanto cuesta?`
  - `Me llevo esto.`
  - `Esta caro.`
  - `Esta bien.`
- Keep `mucho` and `poco`, but attach them to price, quantity, and suspicion in
  different moments.

Desired additions:

- Miguel explains bargaining tone: casual with him, polite with seller.
- The merchant should sound practical, not like a grammar prompt.
- A later suspicion beat can reuse market words for story tension.

## F05 Spanish Remodel Notes

Current strength:

- Danger language has narrative pressure.
- Commands and fear words are memorable.
- Authority register is already starting to appear.

Potential improvements:

- Reduce repeated `miedo` and `fuego` unless the emotional stakes escalate.
- Separate command recognition (`corre`, `para`, `mira`) from emotional naming
  (`miedo`) and from power manifestation (`fuego`).
- Make the authority register more explicit:
  - a guard does not talk like a friend;
  - the learner should hear distance and danger in the pronouns/titles.

Desired additions:

- Miguel/Don Miguel warns: "Nao responde como amigo quando for guarda."
- Exercises distinguish:
  - friend response;
  - emergency command;
  - authority question;
  - honest emotional response.
- Final section should feel like the accumulated language becomes survival, not
  just another review.

## German Adaptation Model

After Spanish F01 to F05 are remodeled, German should follow the same matrix.

German should preserve:

- same section count;
- same story purpose;
- same character entry timing;
- same item/reward moments;
- same review spacing;
- same social-register intention.

German should adapt:

- Miguel -> Otto;
- Don Miguel / older mentor -> Elias or the appropriate German mentor figure;
- Rosa -> Hanna;
- Carmen -> Greta or the matching local figure;
- Spanish friend register -> German friend register;
- Spanish polite/authority register -> German `Sie`, titles, and command forms.

## German Register Notes

Friend with Otto:

```text
Hey, alles gut?
Na, alles klar?
Komm mit.
Passt.
Kein Ding.
```

Polite everyday:

```text
Hallo.
Guten Morgen.
Danke.
Bitte.
Wie viel kostet das?
```

Older/mentor or respectful stranger:

```text
Guten Morgen, Herr Elias.
Entschuldigung.
Darf ich fragen?
```

Authority:

```text
Halt!
Wer sind Sie?
Kommen Sie mit.
```

Use `du` with Otto and young friends. Use `Sie` with guards, officials, and
older adults when the scene calls for respect or distance.

## Implementation Order

1. Audit Spanish F01 to F05 section by section.
2. Mark each step as:
   - new phrase;
   - immediate use;
   - spaced review;
   - register contrast;
   - story beat;
   - over-repetition candidate.
3. Remodel Spanish F01 first.
4. Remodel Spanish F02 next, because the learner is currently testing Day 2.
5. Continue Spanish F03 to F05.
6. Validate Spanish seed imports and language validator.
7. Copy the improved matrix into German F01 to F05.
8. Adapt German language naturally instead of literal translation.
9. Validate German seed imports and language validator.
10. Only after F01 to F05 feel good, decide whether to apply the same approach
    gradually to F06 to F25.

## Acceptance Checklist

For each remodeled phase:

- The story still matches the ES canon.
- The phase has enough narrative space between repeated phrases.
- The bridge friend sounds like a young friend.
- Older adults, sellers, and guards have distinct registers.
- Register explanations happen inside the scene.
- Multiple-choice options do not punish another plausible correct phrase.
- Repeated words return with changed context.
- The phase still teaches A1 survival language.
- German follows Spanish meaning and pacing while sounding like German.
- Italian remains untouched.

## Current Checkpoint

First implementation slice completed:

- ES F01/F02 started the friend-versus-polite register remodel through Miguel,
  Rosa, and Don Miguel.
- DE F01/F02 mirrors the same idea through Otto, Hanna, and Elias.
- ES F03/F04/F05 had NPC `line` values cleaned so characters speak Spanish,
  while player-facing explanations can still remain Portuguese in
  `translation`, `question`, recap, and narrative text.
- DE F03/F04/F05 now have an initial remodel pass: German NPCs keep German
  lines, Otto's bridge English is used deliberately, social-register contrast
  appears inside the scene, and invalid `pattern` steps were corrected to the
  runner contract.
- DE F03/F04 cast balance was adjusted: F03 remains an Elias-led field day but
  Otto appears as the young bridge friend; from F04 onward Otto should carry
  most daily-life practical help, while Elias appears only when his adult mentor
  role matters.

Next passes should continue in this order:

1. Review whether each phase repeats one target phrase too tightly.
2. Keep the phrase, but move repeated checks into different social purposes.
3. Avoid register traps where two answers are both acceptable.
4. If answer placement still appears always first in the UI, inspect the runner
   shuffle path before mechanically reordering all seed files.

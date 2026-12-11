# Daily Speech And Social Register In Adventure Seeds

This document defines how LinguaFlow Adventure seeds should teach real daily
speech inside the story.

The goal is not to add a separate post-phase chat mode. The goal is to remodel
the seed content itself so that natural speech, formality, slang, and social
context are part of the phase narrative, character dialogue, exercises, and
bridge-character explanations.

## Core Principle

Teach what the learner would actually say in the situation.

Adventure seeds should not sound like a phrasebook where everyone says the same
neutral textbook sentence. A useful seed teaches:

- what the sentence means;
- who would say it;
- when it sounds natural;
- when it sounds too formal, too casual, or socially wrong;
- how the same intent changes between a friend, an adult, a seller, a guard, a
  teacher, a student, or a stranger.

This belongs inside the story.

Examples:

```text
Textbook intent:
Hello, good morning. How are you?

Daily speech with a young friend:
Hey, alles gut?
Que onda?
E ai, mano, tranquilo?

Polite speech with an older adult or official:
Guten Morgen. Wie geht es Ihnen?
Buenos dias, senor. Como esta?
```

The learner should understand that all of these may express greeting or social
opening, but they do not belong to the same social situation.

## Scope

This rule applies first to:

- Spanish Adventure seeds;
- German Adventure seeds.

Italian should follow later after ES and DE establish the standard.

This rule applies to:

- `backend/apps/adventure/seeds/{lang}/phases/fXX.py`;
- `backend/apps/adventure/seeds/{lang}/phases_meta.py` when the phase focus
  needs to name social register;
- future study/conversation seed docs when they reuse Adventure phrasing.

This rule does not move story copy into `STRINGS.*`. Adventure narrative and
dialogue stay in backend seed content.

## Not A Separate After-Phase Mode

Do not implement this as only a summary after the phase.

Daily speech and social register must appear during the phase:

- in scene beats;
- in NPC dialogue;
- in `npc_reaction`;
- in bridge-character explanations;
- in multiple-choice prompts;
- in contrast pairs inside grammar/narrative sections;
- in item moments when the item exchange changes the social tone.

Post-phase summaries may reinforce the idea later, but they are not the primary
teaching mechanism.

## Character-Owned Register

Every recurring character should have a social voice. Characters do not all
teach or speak with the same register.

Use the character's role, age, relationship, and scene pressure to decide the
language.

| Character relationship | Expected register | Teaching use |
|---|---|---|
| Bridge friend, such as Miguel or Otto | casual, young, helpful | Explains what people actually say with friends. |
| Older parent/mentor, such as Don Miguel or Elias | polite, grounded, slightly formal | Teaches respectful forms and careful speech. |
| Seller/baker/market NPC | practical everyday politeness | Teaches transaction speech, not academic grammar. |
| Guard/authority | formal, sharp, command-heavy | Teaches commands, respect, danger words and titles. |
| Peer/student/sport partner | casual daily speech | Teaches real social entry: joining, inviting, reacting. |
| Stranger | neutral polite | Teaches safe default speech before relationship is known. |

The same intent should often appear in more than one register when the scene
supports it.

Example:

```python
{
    "kind": "npc_speak",
    "npc": "Otto",
    "line": "With Elias, say Guten Morgen. With me, just say Hey, alles gut?",
    "translation": "Otto explains the social difference without pausing the story.",
}
```

## Bridge Character Responsibility

The bridge character is the main in-story teacher of register.

The bridge character should occasionally explain:

- what sounds natural with friends;
- what sounds respectful with older adults or officials;
- which phrase is a safe default with strangers;
- which phrase is too stiff for a young peer;
- which casual phrase should not be used with authority;
- which slang/local expression is useful but context-bound.

This should be short and attached to the current scene.

Good:

```python
{
    "kind": "npc_speak",
    "npc": "Miguel",
    "line": "Com meu pai, fala mais respeitoso: buenos dias, senor. Comigo, pode mandar um que onda? E jeito de amigo.",
    "translation": "Miguel explains the register difference in the player's language, keeping the target phrases in Spanish.",
}
```

Good:

```python
{
    "kind": "npc_speak",
    "npc": "Otto",
    "line": "Elias likes clear words: Guten Morgen. Friends say shorter: Hey, alles gut?",
    "translation": "Elias likes clear words. Friends speak shorter.",
}
```

Bad:

```text
Here is a grammar lecture about formal and informal registers.
```

Bad:

```text
After this phase, open a separate conversation mode to learn natural speech.
```

## Scene-Integrated Explanations

Micro-explanations are allowed and encouraged, but they must stay inside the
scene.

They should be:

- short;
- concrete;
- tied to the character being addressed;
- immediately followed by use or recognition;
- phrased as advice, pressure, or social observation.

Example:

```python
{
    "kind": "npc_speak",
    "npc": "Otto",
    "line": "Say Sie to Elias. He is older. With me, du is fine.",
    "translation": "Use the formal 'you' with Elias. Use informal 'you' with Otto.",
}
```

The exercise should then check the social choice, not only the translation:

```python
{
    "kind": "multiple_choice",
    "npc": "Otto",
    "question": "You are greeting Elias respectfully. Which opening fits best?",
    "options": [
        {"id": "a", "text": "Guten Morgen, Herr Elias."},
        {"id": "b", "text": "Was geht, Elias?"},
        {"id": "c", "text": "Yo, Bruder."},
        {"id": "d", "text": "Lauf!"}
    ],
    "correct": "a",
    "npc_reaction": "Good. That sounds respectful enough for Elias."
}
```

## Register Levels

Use these editorial levels when writing seed dialogue.

### Formal / Authority

Used with:

- guards;
- officials;
- teachers;
- older adults when respect is expected;
- unknown adults in tense situations.

Examples:

```text
DE: Guten Morgen. Wie geht es Ihnen?
DE: Entschuldigung. Darf ich fragen?
ES: Buenos dias, senor. Disculpe.
ES: Puedo preguntar?
```

Teaching goal:

- respect;
- safe public speech;
- official commands;
- titles and distance.

### Polite Everyday

Used with:

- bakers;
- sellers;
- neighbors;
- adults who are not direct authority;
- strangers in ordinary situations.

Examples:

```text
DE: Hallo. Wie viel kostet das?
DE: Danke. Einen Moment, bitte.
ES: Hola. Cuanto cuesta?
ES: Gracias. Un momento, por favor.
```

Teaching goal:

- daily transactions;
- polite requests;
- asking prices;
- entering a conversation safely.

### Casual Friend

Used with:

- Miguel/Otto/Nico equivalents;
- young peers;
- classmates;
- roommates;
- sport partners once the relationship is friendly.

Examples:

```text
DE: Hey, alles gut?
DE: Komm mit.
DE: Hast du Bock?
ES: Que onda?
ES: Vamos?
ES: Te apuntas?
```

Teaching goal:

- natural peer speech;
- short phrases;
- invitations;
- quick reactions.

### Local / Slang / Context-Bound

Used sparingly and only with explanation.

Examples:

```text
PT-BR Rio: E ai, irmao, tranquilo?
PT-BR Rio: Posso jogar tambem?
PT-BR Rio: A rede ta livre?

DE campus/sport: Kann ich mitspielen?
DE campus/sport: Ist der Platz frei?
DE casual: Was geht?

ES casual: Que onda?
ES casual: Me puedo sumar?
ES casual: Esta libre la cancha?
```

Teaching goal:

- make the learner sound socially present;
- explain where a phrase works;
- avoid overusing slang as if it were universal.

## Daily Speech Must Be Useful

Prefer phrases the learner would actually need.

Examples by context:

### University / Dorm

```text
DE: Hey, wohnst du auch hier?
DE: Ich studiere Informatik.
DE: Kennst du die Mensa?
ES: Estudias aqui?
ES: Vivo en la residencia.
```

### Sports / Gym / Court

```text
DE: Kann ich mitspielen?
DE: Ist der Platz frei?
DE: Trainierst du oft?
ES: Me puedo sumar?
ES: Esta libre la cancha?
ES: Entrenas seguido?
```

### Food / Market / Cafe

```text
DE: Was empfiehlst du?
DE: Ich nehme das.
DE: Wie viel kostet das?
ES: Que recomiendas?
ES: Me llevo esto.
ES: Cuanto cuesta?
```

### Meeting Young People

```text
DE: Hey, alles gut?
DE: Woher kommst du?
DE: Hast du Lust mitzukommen?
ES: Que tal?
ES: De donde eres?
ES: Te vienes?
```

## How To Use In Phase Sections

Each phase should include at least one register-aware moment when natural for
the story.

Do not force slang into every phase. Use it when the social relationship or
scene calls for it.

Recommended phase pattern:

1. Introduce the scene and the target phrase.
2. Let an NPC use the phrase in their natural register.
3. Let the bridge character explain the social difference briefly.
4. Ask the learner to choose the phrase that fits the person/context.
5. Use `npc_reaction` to reinforce why the choice worked socially.
6. Reuse the phrase later under pressure or in a different relationship.

`npc_reaction` is displayed as the named NPC's answer. Write it as direct speech
from that NPC. If the text is an outside observation, put it in a narrative or
player beat instead.

Example:

```python
{
    "kind": "npc_speak",
    "npc": "Miguel",
    "line": "Com Rosa, melhor ir seguro: buenos dias. Comigo, que tal? fica mais de amigo.",
    "translation": "With Rosa, use the safer polite greeting. With Miguel, the casual phrase fits.",
}
```

```python
{
    "kind": "multiple_choice",
    "npc": "Miguel",
    "question": "Rosa is older and you barely know her. Which greeting fits?",
    "options": [
        {"id": "a", "text": "Buenos dias."},
        {"id": "b", "text": "Que onda?"},
        {"id": "c", "text": "Ey, bro."},
        {"id": "d", "text": "Corre!"}
    ],
    "correct": "a",
    "npc_reaction": "Buenos dias. Isso soa respeitoso com Rosa: seguro e natural."
}
```

## Exercise Design Rule

Register can and should become exercise content, but exercises must never make
the learner choose between two answers that are both reasonably correct.

If the point is "how would you speak with Miguel?", do not offer both a formal
correct greeting and a casual correct greeting as competing answers. Both may
work in real life, so marking one wrong would teach the learner that natural
language is narrower than it really is.

Bad:

```python
{
    "kind": "multiple_choice",
    "npc": "Miguel",
    "question": "Miguel is your young friend. What do you say?",
    "options": [
        {"id": "a", "text": "Que tal?"},
        {"id": "b", "text": "Buenos dias."},
        {"id": "c", "text": "Corre!"},
        {"id": "d", "text": "Cuanto cuesta?"}
    ],
    "correct": "a"
}
```

This is bad because `Buenos dias` is not impossible or grammatically wrong with
Miguel. It is only less casual. The learner may feel punished for a valid
phrase.

Good:

```python
{
    "kind": "multiple_choice",
    "npc": "Miguel",
    "question": "Miguel is your young friend and greets you casually. Which answer keeps the same friendly tone?",
    "options": [
        {"id": "a", "text": "Que tal?"},
        {"id": "b", "text": "Cuanto cuesta?"},
        {"id": "c", "text": "Tengo hambre."},
        {"id": "d", "text": "Alto!"}
    ],
    "correct": "a",
    "npc_reaction": "Eso, que tal? Conmigo fica natural: curto, jovem, de amigo."
}
```

Good:

```python
{
    "kind": "multiple_choice",
    "npc": "Otto",
    "question": "Otto says 'Hey, alles gut?' in a friendly way. Which answer matches that casual greeting?",
    "options": [
        {"id": "a", "text": "Hey, alles gut."},
        {"id": "b", "text": "Wie viel kostet das?"},
        {"id": "c", "text": "Ich habe Hunger."},
        {"id": "d", "text": "Halt!"}
    ],
    "correct": "a",
    "npc_reaction": "That fits with me. Short, friendly, and not too formal."
}
```

Acceptable alternative:

If two valid register choices must be shown, do not structure the question as
one-right-answer multiple choice. Use a narrative explanation or contrast beat
instead.

Example:

```python
{
    "kind": "npc_speak",
    "npc": "Otto",
    "line": "Guten Morgen works with me too. But if we are friends, Hey, alles gut? sounds more natural.",
    "translation": "Both work, but one is more natural for a friend."
}
```

Multiple-choice distractors should usually be wrong by intent, situation, or
meaning, not merely less perfect style.

Good distractor types:

- wrong intent: price question when the scene needs a greeting;
- wrong situation: command when the scene needs thanks;
- wrong relationship: authority command in a friend greeting;
- wrong vocabulary: food word when the scene needs direction.

Avoid distractors that are:

- grammatically correct and socially plausible;
- only slightly more formal or less casual;
- regional variants that could be valid elsewhere;
- phrases the learner was previously told are acceptable in the same context.

## Word IDs And Vocabulary

If a casual phrase becomes a tracked vocabulary item, use a stable `word_id`.

Examples:

```text
de_alles_gut
de_kann_ich_mitspielen
de_platz_frei
es_que_onda
es_me_puedo_sumar
es_cancha_libre
```

If a phrase is only a contextual explanation and should not be tracked for
mastery yet, it can appear in narrative/dialogue without `word_id`.

Do not overload the early A1 vocabulary list with too many slang variants. Use
one natural main phrase and one contrast phrase when needed.

## Spanish Direction

Spanish should keep the canon story and item system, but the dialogue should
teach social variation.

Examples:

```text
Don Miguel / older mentor:
Buenos dias, senor.
Gracias.
Con permiso.

Miguel / young bridge friend:
Que tal?
Vamos.
Te apuntas?

Rosa / baker:
Hola, quiere pan?
Cuanto va a llevar?

Guard / authority:
Alto.
Documentos.
Quien es usted?
```

Miguel should explicitly explain casual vs polite speech when the scene makes
it useful.

Example:

```python
{
    "kind": "npc_speak",
    "npc": "Miguel",
    "line": "Com meu pai, fala mais respeitoso: buenos dias, senor. Comigo, pode mandar um que tal? E jeito de amigo, tranquilo.",
    "translation": "With my dad, use a respectful greeting. With me, que tal? sounds casual and friendly.",
}
```

## German Direction

German should teach daily German for the player's likely real contexts:

- university;
- dorm life;
- students and international friends;
- gym/sport;
- food/cafe;
- travel;
- polite public interactions.

Keep the medieval/adventure setting, but let Otto bridge to real-life usefulness.

Examples:

```text
Elias / older mentor:
Guten Morgen.
Danke.
Entschuldigung.

Otto / young bridge friend:
Hey, alles gut?
Komm mit.
Nicht stressen.

Seller:
Wie viel kostet das?
Ich nehme das.

Guard:
Halt!
Wer sind Sie?
Kommen Sie mit.

Student/sport transfer examples through Otto:
Kann ich mitspielen?
Ist der Platz frei?
Trainierst du oft?
```

Otto may compare the story phrase to a modern situation if it is short and
useful.

Example:

```python
{
    "kind": "npc_speak",
    "npc": "Otto",
    "line": "Here, say Darf ich? In your university gym, same idea: Kann ich mitspielen?",
    "translation": "Here, say 'May I?' In a university gym, same idea: 'Can I join?'",
}
```

Use this sparingly. The Adventure scene should remain the primary reality, but
the bridge can show why the phrase matters in real daily life.

## Avoid

Do not:

- teach only textbook forms;
- make every character speak with the same register;
- put all daily-speech coaching after the phase;
- add long grammar lectures that stop the story;
- use slang without explaining when it fits;
- make early A1 phases carry too many variants at once;
- make casual phrases sound universal across all countries or regions;
- replace the canon story with modern roleplay scenes.

## Checklist For Seed Review

When reviewing a phase, ask:

- Does at least one phrase sound like something someone would really say?
- Does the phase show who can say it and to whom?
- Does the bridge character explain register inside the scene when useful?
- Does the learner choose between socially different options at least once when
  the phase calls for it?
- Does `npc_reaction` explain social fit, not only translation correctness?
- Does the phase avoid sounding like a textbook quiz?
- Does the daily-speech layer preserve the ES canon story and item structure?
- Are slang or local phrases limited, contextual, and useful?

## Implementation Priority

1. Use this document to remodel Spanish and German first.
2. Start with the first five phases because they define the learner's first
   impression and relationship with the bridge character.
3. Apply the same standard gradually to phases 6-25.
4. Return to Italian only after ES and DE have a stable daily-speech pattern.

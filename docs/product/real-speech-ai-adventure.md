# Real Speech AI Adventure

Status: product direction draft as of 2026-05-26.

This document captures a core LinguaFlow product idea: the adventure should not
feel like a textbook with RPG decoration. It should teach the learner how people
actually speak in everyday situations, using AI to translate intention, tone and
context into natural target-language speech.

## Product Thesis

LinguaFlow should teach:

```txt
Not only "what is the correct translation?"
But "how would a real person say this here, to this person, in this situation?"
```

The learner may not know the slang, register or natural phrasing in Portuguese
or in the target language. That is expected. The AI's job is to help transform
the learner's rough idea into useful real speech.

Example:

```txt
Learner idea:
Vou andar de bicicleta.

More natural PT-BR intention:
Vou dar um role de bike.

Natural Spain Spanish:
Voy a dar una vuelta en bici.

Short explanation:
"Dar una vuelta" is commonly used for going out for a casual ride/walk.
"Bici" is the everyday short form of bicicleta.
```

The key is not slang for its own sake. The key is social fit.

## Single Flavor First

To avoid confusion, Spanish adventure content should start with one primary
variant:

```txt
Spanish target flavor: Spain Spanish
```

This gives the product a consistent voice. Later, the system can show optional
regional notes, but the main path should not overload the learner with Mexico,
Argentina, Spain and neutral Latin America at the same time.

## AI Role

The AI should act as an intention translator.

Input may be:

- a rough Portuguese sentence;
- a literal learner attempt;
- a messy phrase with missing grammar;
- a social intention such as "I want to sound friendly";
- a scene context such as "I am talking to a street seller";
- a character relationship such as "Miguel is my close friend".

Output should be:

- the natural target-language phrase;
- a short explanation of why it is natural;
- the social register: casual, friendly, street, polite, formal, tense;
- optionally, a more textbook version for comparison;
- a compact practice prompt that keeps the scene moving.

The AI should avoid long lectures during the adventure. The main loop should
feel automatic and alive:

```txt
Scene happens
-> learner or character has a real intention
-> AI gives natural speech for that context
-> short explanation
-> learner practices or chooses a response
-> story continues
```

## Character Register Is Core

Different characters should teach different social registers. This is the core
of the idea.

```txt
Miguel        = close friend, casual speech, jokes, everyday slang
Merchant      = street negotiation, prices, food, quick practical requests
Guard         = formal/polite speech, authority, directions, rules
Young NPC     = modern casual speech, reactions, invitations
Boss/Villain  = tension, irony, threats, dramatic phrasing
Mentor/Guide  = clear explanations and safer phrasing
```

The same learner intention can produce different Spanish depending on who they
are talking to.

Example: asking about fruit.

```txt
PT-BR intention:
Fala, irmao. Quanto ta essa fruta?
Faz uma promocao pra mim, nao?

Spain Spanish with a street merchant:
Buenas, tio. A cuanto esta esta fruta?
Me lo dejas un pelin mas barato?

More polite/textbook version:
Hola. Cuanto cuesta esta fruta?
Puede hacerme un descuento?

Short explanation:
"Un pelin" means "a little bit" and works naturally in Spain.
"Me lo dejas..." sounds like a real negotiation with a seller.
```

Example: close friend Miguel.

```txt
PT-BR intention:
Fala, mano. Sumiu, hein?

Spain Spanish:
Ey, tio. Donde te habias metido?

Short explanation:
"Tio" can work like "cara/mano" in Spain when speaking casually with friends.
```

Example: guard.

```txt
PT-BR intention:
Com licenca, eu estou procurando a estacao.

Spain Spanish:
Disculpe, estoy buscando la estacion.

Short explanation:
With a guard, the learner should sound polite. This is not the moment for "tio"
or street slang.
```

Example: tired after walking.

```txt
PT-BR intention:
Estou muito cansado.

Real PT-BR feel:
To quebrado.

Spain Spanish:
Estoy reventado.

Short explanation:
"Reventado" is a common colloquial way to say you are exhausted.
```

## Gameplay Pattern

The adventure should integrate this without becoming a static lesson.

Recommended pattern:

```txt
1. Character speaks naturally in context.
2. Learner sees the target phrase.
3. A compact "why this sounds real" note appears.
4. Learner responds in the same social register.
5. Correctness checks meaning, tone and context.
6. The phrase can become a saved real-speech card for later review.
```

This can coexist with normal vocabulary learning. A word like fruta is still
learned, but it appears inside usable speech:

```txt
Not only:
fruta = fruit

But:
A cuanto esta esta fruta?
Me lo dejas un pelin mas barato?
```

## Product Difference

This is the product edge:

```txt
Textbook apps teach correct sentences.
LinguaFlow should teach speakable sentences.
```

The learner should feel:

- "I can say this to a friend."
- "I can ask this in a shop."
- "I know when to be polite."
- "I know when a literal translation would sound weird."
- "The game understands what I meant and helps me sound natural."

## Architecture Notes

This idea must still respect the LinguaFlow architecture contract.

Backend owns:

- saved real-speech cards;
- generated phrase records if persisted;
- review/SRS state;
- reward and progress rules;
- any AI-generated content that becomes canonical user learning data.

Shared-core owns:

- TypeScript types for real-speech cards and scene prompts;
- services for requesting or saving AI-assisted phrase transformations;
- hooks for cross-platform practice flows;
- strings and shared UI state.

Web/mobile own:

- rendering the explanation;
- animation and interaction;
- platform-specific input;
- showing character tone and scene context.

Seeds own:

- baseline story scenes;
- character personality and register hints;
- hand-authored examples that should exist even without AI.

Seeds must not own runtime AI rules, reward rules or user-specific phrase
generation state.

## Implementation Direction

Suggested future slice:

```txt
Name: Real Speech Moment
Surface: Adventure runner
First target: Spanish A1 phase 1 with Miguel and a merchant scene
```

Minimal data shape:

```txt
source_intention: learner's rough PT-BR idea
natural_source: optional real PT-BR phrasing
target_phrase: natural Spain Spanish phrase
textbook_phrase: optional safer/literal comparison
register: casual | street | polite | formal | tense
character_slug: Miguel/merchant/guard/etc.
explanation: one short note
practice_prompt: what the learner should do next
```

First useful examples:

```txt
Vou andar de bicicleta.
-> Vou dar um role de bike.
-> Voy a dar una vuelta en bici.

Fala, mano. Sumiu, hein?
-> Ey, tio. Donde te habias metido?

Quanto ta essa fruta? Faz uma promocao?
-> A cuanto esta esta fruta? Me lo dejas un pelin mas barato?

To quebrado.
-> Estoy reventado.
```

## Open Questions

- Should AI generation happen live during the adventure, or should the backend
  pre-generate approved real-speech variants?
- Should learners be allowed to type their own rough Portuguese intention in
  every scene, or only in selected "real speech moments"?
- How much slang is safe for A1 without making the learner feel lost?
- Should Study review real-speech cards separately from vocabulary cards?
- Should admin have a review queue for AI-generated real-speech examples before
  they become canonical content?


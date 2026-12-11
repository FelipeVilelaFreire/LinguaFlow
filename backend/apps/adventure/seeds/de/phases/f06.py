"""
EN -> DE A1 T1 Phase 6 - What Lina Saw.

The morning after the first spark, Lina stops pretending it was only candlelight.
New load is small: Licht, Lampe, Funke. Older words return because the scene
needs them.
"""


def mc(npc, question, options, correct, word_id, target, native, reaction, gated=False):
    data = {
        "kind": "multiple_choice",
        "npc": npc,
        "question": question,
        "options": options,
        "correct": correct,
        "word_id": word_id,
        "target": target,
        "native": native,
        "npc_reaction": reaction,
    }
    if gated:
        data["gated"] = True
    return data


SECTIONS = [
    {
        "section_number": 1,
        "section_type": "narrativa",
        "content": {
            "beats": [
                {"kind": "skill_check", "skill": "memoria", "min_level": 1, "uses_item_tag": "luz", "success": "You remember the spark before fear rewrites it.", "fallback": "The memory comes back slowly, but Lina sees enough to keep listening."},
                {"kind": "scene", "text": "Morning at the inn. The corridor smells of smoke, wet wood, and old candle wax. Otto keeps looking at the place where the light answered you last night."},
                {"kind": "npc", "npc": "Otto", "line": "Last night was not normal. You said Feuer. Then light moved.", "pace": "slow"},
                {"kind": "npc", "npc": "Lina", "line": "Ich habe es gesehen.", "translation": "I saw it.", "is_new_npc": True},
                {"kind": "player", "text": "Lina stands beside the wall lamp with ink on her fingers and a folded page under one arm. She is young, but she looks at you like a witness, not a child."},
                {"kind": "npc", "npc": "Lina", "line": "Licht. Lampe. Funke. Drei kleine Woerter. Sag sie langsam.", "translation": "Light. Lamp. Spark. Three small words. Say them slowly.", "pace": "slow"},
                {"kind": "npc_speak", "npc": "Otto", "line": "With Lina, you can speak almost like with me. She is young. But careful. People hear walls here.", "translation": "Otto marks the friendly-but-careful register.", "pace": "slow"},
                {"kind": "narrative", "text": "The lamp does not move now. Still, the word Feuer sits in the air between you, warmer than it should."},
            ],
            "exercises": [
                {"kind": "vocab_list", "items": [{"target": "Licht", "native": "light"}, {"target": "Lampe", "native": "lamp"}, {"target": "Funke", "native": "spark"}]},
                mc("Lina", "Lina points to the brightness on the wall. What is 'light'?", [{"id": "a", "text": "Wasser"}, {"id": "b", "text": "Licht"}, {"id": "c", "text": "Brot"}, {"id": "d", "text": "Wald"}], "b", "de_licht", "Licht", "light", "Licht. Not fire yet, but close."),
                mc("Lina", "The metal thing on the wall holds the flame. What is it?", [{"id": "a", "text": "Lampe"}, {"id": "b", "text": "Muenze"}, {"id": "c", "text": "Apfel"}, {"id": "d", "text": "Stein"}], "a", "de_lampe", "Lampe", "lamp", "Lampe. Good. Name the object before the magic."),
                mc("Otto", "Last night the flame jumped for one second. Which word fits that small flash?", [{"id": "a", "text": "Hunger"}, {"id": "b", "text": "Tor"}, {"id": "c", "text": "Funke"}, {"id": "d", "text": "Danke"}], "c", "de_funke", "Funke", "spark", "Funke. Small word. Big problem."),
            ],
        },
    },
    {
        "section_number": 2,
        "section_type": "revisao_srs",
        "content": {
            "recap": {"characters": ["Lina", "Otto"], "story": "Lina saw the light move and now believes you did something real.", "now": "Old fire and fear words return inside the same corridor."},
            "steps": [
                {"kind": "narrative", "text": "Otto tests the old words in a low voice. Lina listens more than she speaks."},
                {"kind": "npc_speak", "npc": "Otto", "line": "If guard asks, not panic. If friend asks, honest. What happened last night?", "pace": "slow"},
                mc("Otto", "The word that made the corridor answer was:", [{"id": "a", "text": "Feuer"}, {"id": "b", "text": "Brot"}, {"id": "c", "text": "Drei"}, {"id": "d", "text": "Guten Morgen"}], "a", "de_feuer", "Feuer", "fire", "Feuer. You remember the dangerous word."),
                mc("Lina", "Lina asks how you felt when the corridor went dark. Honest answer:", [{"id": "a", "text": "Ich habe Hunger"}, {"id": "b", "text": "Ich habe Angst"}, {"id": "c", "text": "Wie viel kostet das?"}, {"id": "d", "text": "Drei Aepfel"}], "b", "de_angst", "Angst", "fear", "Angst. Lina writes that down without laughing."),
                mc("Otto", "A guard voice comes from downstairs: 'Halt!' What do you do?", [{"id": "a", "text": "Run"}, {"id": "b", "text": "Buy bread"}, {"id": "c", "text": "Stop"}, {"id": "d", "text": "Sleep"}], "c", "de_halt", "Halt", "stop", "Stop first. Then breathe."),
                mc("Lina", "Lina taps the wall lamp. Which new word belongs here?", [{"id": "a", "text": "Lampe"}, {"id": "b", "text": "Wasser"}, {"id": "c", "text": "Apfel"}, {"id": "d", "text": "Weg"}], "a", "de_lampe", "Lampe", "lamp", "Lampe returns because it is still in front of you."),
            ],
        },
    },
    {
        "section_number": 3,
        "section_type": "pratica_aplicada",
        "content": {
            "recap": {"characters": ["Lina", "Otto"], "story": "Lina believes the spark, but belief is risky in a village full of ears.", "now": "Ask for help and decide when to leave."},
            "steps": [
                {"kind": "npc_speak", "npc": "Lina", "line": "Ich kann helfen. Aber nicht laut.", "translation": "I can help. But not loudly.", "pace": "slow"},
                {"kind": "pattern", "parts": [{"text": "Ich kann ", "isKey": False}, {"text": "helfen", "isKey": True}], "example": "Ich kann helfen.", "translation": "I can help.", "note": "A useful phrase when someone offers help."},
                mc("Lina", "Lina wants to say she can help. Which phrase fits?", [{"id": "a", "text": "Ich muss gehen"}, {"id": "b", "text": "Ich kann helfen"}, {"id": "c", "text": "Ich habe Durst"}, {"id": "d", "text": "Ich heisse Lina"}], "b", "de_kann_helfen", "Ich kann helfen", "I can help", "Good. Lina is not just watching now."),
                {"kind": "npc_speak", "npc": "Otto", "line": "Too many steps downstairs. If people come, say: Ich muss gehen.", "translation": "I must go.", "pace": "slow"},
                mc("Otto", "You hear the guard below. You need to leave, politely but quickly:", [{"id": "a", "text": "Ich muss gehen"}, {"id": "b", "text": "Ich moechte Suppe"}, {"id": "c", "text": "Das ist teuer"}, {"id": "d", "text": "Gute Nacht"}], "a", "de_muss_gehen", "Ich muss gehen", "I must go", "Exactly. Short, useful, urgent."),
                mc("Lina", "Lina asks what she saw last night: not the whole fire, only one small flash.", [{"id": "a", "text": "Funke"}, {"id": "b", "text": "Wald"}, {"id": "c", "text": "Hunger"}, {"id": "d", "text": "Muenze"}], "a", "de_funke", "Funke", "spark", "Funke. She underlines the word twice."),
            ],
        },
    },
    {
        "section_number": 4,
        "section_type": "gramatica_narrativa",
        "content": {
            "recap": {"characters": ["Lina", "Otto"], "story": "The words are getting longer, but the pattern stays usable.", "now": "Tiny German word order: I can help / I must go."},
            "steps": [
                {"kind": "narrative", "text": "Lina writes two lines, then points at the second word each time: kann, muss. The action comes after it."},
                {"kind": "reveal", "phrase": "Ich kann helfen. / Ich muss gehen.", "meaning": "I can help. / I must go.", "note": "In these phrases, helfen and gehen stay at the end."},
                mc("Lina", "Which phrase means 'I can help'?", [{"id": "a", "text": "Ich helfen kann"}, {"id": "b", "text": "Ich kann helfen"}, {"id": "c", "text": "Kann ich Feuer"}, {"id": "d", "text": "Helfen ich muss"}], "b", "de_kann_helfen", "Ich kann helfen", "I can help", "Yes. Lina circles kann, then helfen."),
                mc("Otto", "Which phrase means 'I must go'?", [{"id": "a", "text": "Ich muss gehen"}, {"id": "b", "text": "Ich gehen muss"}, {"id": "c", "text": "Gehen ich kann"}, {"id": "d", "text": "Muss ich Lampe"}], "a", "de_muss_gehen", "Ich muss gehen", "I must go", "Good. Otto already has one foot toward the stairs."),
                mc("Lina", "You want to describe the wall object, not the light itself:", [{"id": "a", "text": "Licht"}, {"id": "b", "text": "Funke"}, {"id": "c", "text": "Lampe"}, {"id": "d", "text": "Feuer"}], "c", "de_lampe", "Lampe", "lamp", "Lampe is the object. Licht is what it gives."),
            ],
        },
    },
    {
        "section_number": 5,
        "section_type": "reforco",
        "content": {
            "recap": {"characters": ["Lina", "Otto", "Der Waechter"], "story": "Lina can help, but the guard is close enough to hear the wrong answer.", "now": "Quiet answers under pressure."},
            "steps": [
                {"kind": "scene", "text": "The stairs creak. Otto stops moving. Lina folds her page and hides it under her sleeve."},
                {"kind": "npc", "npc": "Der Waechter", "line": "Wer ist da oben?", "translation": "Who is up there?", "pace": "normal"},
                mc("Otto", "Otto mouths one word: light. Choose German.", [{"id": "a", "text": "Brot"}, {"id": "b", "text": "Licht"}, {"id": "c", "text": "Hunger"}, {"id": "d", "text": "Baum"}], "b", "de_licht", "Licht", "light", "Licht. Quiet enough."),
                mc("Lina", "Lina whispers that she can help. What did she say?", [{"id": "a", "text": "Ich kann helfen"}, {"id": "b", "text": "Ich habe Angst"}, {"id": "c", "text": "Wie viel kostet das?"}, {"id": "d", "text": "Ich nehme das"}], "a", "de_kann_helfen", "Ich kann helfen", "I can help", "She nods once."),
                mc("Otto", "The guard gets closer. You need to leave now:", [{"id": "a", "text": "Ich habe Hunger"}, {"id": "b", "text": "Ich muss gehen"}, {"id": "c", "text": "Guten Morgen"}, {"id": "d", "text": "Drei Muenzen"}], "b", "de_muss_gehen", "Ich muss gehen", "I must go", "Otto points to the back stairs."),
            ],
        },
    },
    {
        "section_number": 6,
        "section_type": "obstaculo",
        "content": {
            "recap": {"characters": ["Lina", "Otto", "Der Waechter"], "story": "The guard almost catches the conversation about the living light.", "now": "Escape the corridor without losing Lina's trust."},
            "steps": [
                {"kind": "scene", "text": "The back door opens to cold air. Lina stays inside, but her eyes follow you."},
                mc("Der Waechter", "A lamp swings behind the guard. Name the object.", [{"id": "a", "text": "Lampe"}, {"id": "b", "text": "Apfel"}, {"id": "c", "text": "Wasser"}, {"id": "d", "text": "Stein"}], "a", "de_lampe", "Lampe", "lamp", "The guard looks at the lamp, not at your face.", True),
                mc("Lina", "Lina lifts two fingers, meaning the small flash from last night:", [{"id": "a", "text": "Feuer"}, {"id": "b", "text": "Funke"}, {"id": "c", "text": "Wald"}, {"id": "d", "text": "Brot"}], "b", "de_funke", "Funke", "spark", "She remembers the spark with you.", True),
                mc("Otto", "Otto pushes you toward the alley. What phrase gets you out?", [{"id": "a", "text": "Ich muss gehen"}, {"id": "b", "text": "Ich moechte Brot"}, {"id": "c", "text": "Ich heisse Otto"}, {"id": "d", "text": "Es gibt Aepfel"}], "a", "de_muss_gehen", "Ich muss gehen", "I must go", "You leave before the guard turns.", True),
                {"kind": "narrative", "text": "Behind you, Lina relights the lamp by hand. No magic this time. That almost makes it stranger."},
            ],
        },
    },
]

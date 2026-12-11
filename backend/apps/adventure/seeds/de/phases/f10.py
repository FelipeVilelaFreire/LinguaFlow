"""
EN -> DE A1 T1 Phase 10 - The Watchman's Shadow.

The guard turns background suspicion into formal pressure. New load is narrow:
Waechter, Arbeit, Erlaubnis. Negation appears only as living speech.
"""


def mc(npc, question, options, correct, word_id, target, native, reaction, gated=False):
    data = {"kind": "multiple_choice", "npc": npc, "question": question, "options": options, "correct": correct, "word_id": word_id, "target": target, "native": native, "npc_reaction": reaction}
    if gated:
        data["gated"] = True
    return data


SECTIONS = [
    {
        "section_number": 1,
        "section_type": "narrativa",
        "content": {
            "beats": [
                {"kind": "skill_check", "skill": "ueberzeugung", "min_level": 2, "uses_item_tag": "moneda", "success": "You keep your voice steady before the guard turns suspicion into arrest.", "fallback": "Your answer shakes, but Lina steps in before the guard closes the space."},
                {"kind": "scene", "text": "The road narrows beside the gate. The watchman steps out as if he had been waiting inside the wall."},
                {"kind": "npc", "npc": "Der Waechter", "line": "Halt. Keine Arbeit, keine Erlaubnis, kein Tor.", "translation": "Stop. No work, no permission, no gate.", "pace": "slow"},
                {"kind": "npc", "npc": "Otto", "line": "Careful. Guard language is not friend language.", "pace": "slow"},
                {"kind": "npc", "npc": "Lina", "line": "Waechter. Arbeit. Erlaubnis. Drei Woerter, dann atmen.", "translation": "Guard. Work. Permission. Three words, then breathe.", "pace": "slow"},
                {"kind": "narrative", "text": "Marta stays a step behind everyone. Otto notices that too."},
            ],
            "exercises": [
                {"kind": "vocab_list", "items": [{"target": "Waechter", "native": "guard"}, {"target": "Arbeit", "native": "work"}, {"target": "Erlaubnis", "native": "permission"}]},
                mc("Der Waechter", "The man blocking the road is the guard:", [{"id": "a", "text": "Waechter"}, {"id": "b", "text": "Baeckerin"}, {"id": "c", "text": "Orange"}, {"id": "d", "text": "Lampe"}], "a", "de_waechter", "Waechter", "guard", "Waechter. He likes the word too much."),
                mc("Lina", "The word for work is:", [{"id": "a", "text": "Arbeit"}, {"id": "b", "text": "Angst"}, {"id": "c", "text": "Apfel"}, {"id": "d", "text": "Alles gut"}], "a", "de_arbeit", "Arbeit", "work", "Arbeit. The guard turns it into a requirement."),
                mc("Otto", "The paper or approval he demands is:", [{"id": "a", "text": "Muenze"}, {"id": "b", "text": "Erlaubnis"}, {"id": "c", "text": "Medizin"}, {"id": "d", "text": "Kaffee"}], "b", "de_erlaubnis", "Erlaubnis", "permission", "Erlaubnis. The word is bigger than your pockets."),
            ],
        },
    },
    {
        "section_number": 2,
        "section_type": "revisao_srs",
        "content": {
            "recap": {"characters": ["Der Waechter", "Otto", "Lina"], "story": "The watchman blocks the road and demands formal permission.", "now": "Old road, gate, and polite words return under authority."},
            "steps": [
                mc("Der Waechter", "He points at the village exit. The place is the:", [{"id": "a", "text": "Tor"}, {"id": "b", "text": "Hand"}, {"id": "c", "text": "Suppe"}, {"id": "d", "text": "Orange"}], "a", "de_tor", "Tor", "gate", "The gate is close and still impossible."),
                mc("Lina", "Lina tells you to be polite, not casual. Which opener fits a guard?", [{"id": "a", "text": "Entschuldigung"}, {"id": "b", "text": "Hey, alles gut?"}, {"id": "c", "text": "Lauf!"}, {"id": "d", "text": "Bruder!"}], "a", "de_entschuldigung", "Entschuldigung", "excuse me", "Correct. Not friendly, not weak."),
                mc("Otto", "Otto whispers that you need the road beyond the gate:", [{"id": "a", "text": "Der Weg"}, {"id": "b", "text": "Kaffee"}, {"id": "c", "text": "Medizin"}, {"id": "d", "text": "Essen"}], "a", "de_weg", "Der Weg", "the road", "Der Weg is what the guard controls."),
                mc("Der Waechter", "The guard says stop. Which command did he use?", [{"id": "a", "text": "Halt"}, {"id": "b", "text": "Danke"}, {"id": "c", "text": "Orange"}, {"id": "d", "text": "links"}], "a", "de_halt", "Halt", "stop", "Halt still means stop, even when you hate it."),
            ],
        },
    },
    {
        "section_number": 3,
        "section_type": "pratica_aplicada",
        "content": {
            "recap": {"characters": ["Der Waechter", "Lina", "Otto"], "story": "The guard wants one thing: proof that you belong somewhere.", "now": "Ask for permission without sounding like a friend."},
            "steps": [
                {"kind": "npc_speak", "npc": "Lina", "line": "Ich brauche Erlaubnis.", "translation": "I need permission.", "pace": "slow"},
                {"kind": "pattern", "parts": [{"text": "Ich brauche ", "isKey": True}, {"text": "Erlaubnis", "isKey": False}], "example": "Entschuldigung, ich brauche Erlaubnis.", "translation": "Excuse me, I need permission.", "note": "Formal enough for a guard."},
                mc("Der Waechter", "You need permission. Which phrase fits the guard situation?", [{"id": "a", "text": "Ich brauche Erlaubnis"}, {"id": "b", "text": "Ich mag Orange"}, {"id": "c", "text": "Die Hand tut weh"}, {"id": "d", "text": "Hey, alles gut?"}], "a", "de_erlaubnis", "Ich brauche Erlaubnis", "I need permission", "The guard hears the useful word."),
                mc("Otto", "Otto says you are not here to steal, you can work. Which word matters?", [{"id": "a", "text": "Arbeit"}, {"id": "b", "text": "Kaffee"}, {"id": "c", "text": "Funke"}, {"id": "d", "text": "Brot"}], "a", "de_arbeit", "Arbeit", "work", "Arbeit gives the guard something ordinary to understand."),
                mc("Lina", "The guard himself is the:", [{"id": "a", "text": "Waechter"}, {"id": "b", "text": "Heilerin"}, {"id": "c", "text": "Schreiberin"}, {"id": "d", "text": "Baeckerin"}], "a", "de_waechter", "Waechter", "guard", "Name the role, not the fear."),
            ],
        },
    },
    {
        "section_number": 4,
        "section_type": "gramatica_narrativa",
        "content": {
            "recap": {"characters": ["Der Waechter", "Otto"], "story": "The guard's power is made of no: no work, no permission, no gate.", "now": "Negation as speech: kein / nicht."},
            "steps": [
                {"kind": "narrative", "text": "The guard does not explain grammar. He repeats denial until everyone understands it."},
                {"kind": "reveal", "phrase": "keine Arbeit / keine Erlaubnis / nicht jetzt", "meaning": "no work / no permission / not now", "note": "Recognize these as blocks in conversation."},
                mc("Der Waechter", "The guard says 'no permission.' Which phrase is it?", [{"id": "a", "text": "keine Erlaubnis"}, {"id": "b", "text": "viel Erlaubnis"}, {"id": "c", "text": "gute Erlaubnis"}, {"id": "d", "text": "Erlaubnis rechts"}], "a", "de_keine_erlaubnis", "keine Erlaubnis", "no permission", "That is the closed door in words."),
                mc("Der Waechter", "He says 'no work.' Choose it.", [{"id": "a", "text": "keine Arbeit"}, {"id": "b", "text": "Arbeit bitte"}, {"id": "c", "text": "Arbeit links"}, {"id": "d", "text": "Ich mag Arbeit"}], "a", "de_keine_arbeit", "keine Arbeit", "no work", "Another block."),
                mc("Otto", "Otto whispers: not now. Which phrase fits?", [{"id": "a", "text": "nicht jetzt"}, {"id": "b", "text": "sehr jetzt"}, {"id": "c", "text": "jetzt Kaffee"}, {"id": "d", "text": "jetzt Tor"}], "a", "de_nicht_jetzt", "nicht jetzt", "not now", "Otto knows when silence is useful."),
            ],
        },
    },
    {
        "section_number": 5,
        "section_type": "reforco",
        "content": {
            "recap": {"characters": ["Der Waechter", "Marta die Heilerin", "Otto", "Lina"], "story": "The watchman has turned a road into a rule.", "now": "Marta steps in, and Otto likes it even less."},
            "steps": [
                {"kind": "scene", "text": "Marta moves forward only after the guard has said no three times."},
                {"kind": "npc", "npc": "Marta die Heilerin", "line": "Er kann arbeiten. Ich buerge fuer ihn.", "translation": "He can work. I vouch for him.", "pace": "normal"},
                {"kind": "narrative", "text": "The guard studies Marta, then you. Otto's jaw tightens."},
                mc("Marta die Heilerin", "Marta says you can work. Which word is work?", [{"id": "a", "text": "Arbeit"}, {"id": "b", "text": "Orange"}, {"id": "c", "text": "Lampe"}, {"id": "d", "text": "Hand"}], "a", "de_arbeit", "Arbeit", "work", "Marta makes the word sound like protection."),
                mc("Der Waechter", "The guard still wants permission. Choose the word.", [{"id": "a", "text": "Erlaubnis"}, {"id": "b", "text": "Kaffee"}, {"id": "c", "text": "Medizin"}, {"id": "d", "text": "Brot"}], "a", "de_erlaubnis", "Erlaubnis", "permission", "The guard taps his ledger."),
                mc("Otto", "Otto does not like Marta speaking for you. Which phrase from breakfast fits?", [{"id": "a", "text": "Ich mag das nicht"}, {"id": "b", "text": "Ich mag Orange"}, {"id": "c", "text": "Ich habe Hunger"}, {"id": "d", "text": "Guten Morgen"}], "a", "de_ich_mag_nicht", "Ich mag das nicht", "I do not like that", "Otto says it without moving his lips."),
            ],
        },
    },
    {
        "section_number": 6,
        "section_type": "obstaculo",
        "content": {
            "recap": {"characters": ["Der Waechter", "Otto", "Lina", "Marta die Heilerin"], "story": "The guard blocks the road and pushes the group toward the Vogt's formal permission.", "now": "Pass the checkpoint, but not freely."},
            "steps": [
                {"kind": "scene", "text": "The guard does not open the gate. He opens a smaller path toward the administrative house."},
                mc("Der Waechter", "He asks who is blocking you. Name him.", [{"id": "a", "text": "Waechter"}, {"id": "b", "text": "Brot"}, {"id": "c", "text": "Orange"}, {"id": "d", "text": "Funke"}], "a", "de_waechter", "Waechter", "guard", "The role is now impossible to ignore.", True),
                mc("Lina", "Lina says the next problem is permission:", [{"id": "a", "text": "Erlaubnis"}, {"id": "b", "text": "Kaffee"}, {"id": "c", "text": "Wald"}, {"id": "d", "text": "Hand"}], "a", "de_erlaubnis", "Erlaubnis", "permission", "The word points to phase 11.", True),
                mc("Otto", "Otto says there is no gate for you now. Choose 'not now.'", [{"id": "a", "text": "nicht jetzt"}, {"id": "b", "text": "sehr gut"}, {"id": "c", "text": "geradeaus"}, {"id": "d", "text": "Ich mag Kaffee"}], "a", "de_nicht_jetzt", "nicht jetzt", "not now", "Not closed forever. Closed for now.", True),
                {"kind": "narrative", "text": "You leave the gate behind without passing through it. The watchman's shadow follows anyway."},
            ],
        },
    },
]

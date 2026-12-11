"""
EN -> DE A1 T1 Phase 8 - The Healer.

Marta enters as healer. Her touch confirms more than she says. The phase keeps
the new load narrow: krank, Medizin, Hand, with Bruder planted softly.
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
                {"kind": "skill_check", "skill": "heilung", "min_level": 1, "uses_item_tag": "remedio", "success": "You keep still long enough for the healer to work.", "fallback": "You flinch, but Marta catches your wrist before the moment breaks."},
                {"kind": "scene", "text": "By the edge of the market, your hand still aches from the night before. Otto notices first; Lina notices that Otto noticed."},
                {"kind": "npc", "npc": "Otto", "line": "Your hand. Not good. We need Marta.", "pace": "slow"},
                {"kind": "npc", "npc": "Marta die Heilerin", "line": "Zeig mir die Hand.", "translation": "Show me the hand.", "is_new_npc": True, "pace": "slow"},
                {"kind": "player", "text": "Marta smells of herbs, smoke, and rain. When she takes your hand, her face changes for half a second."},
                {"kind": "npc", "npc": "Marta die Heilerin", "line": "Nicht schlimm. Aber nicht normal.", "translation": "Not bad. But not normal."},
                {"kind": "npc_speak", "npc": "Lina", "line": "She says krank when someone is sick. Medizin when she gives remedy. Hand is your hand.", "translation": "Lina gives the practical words."},
                {"kind": "narrative", "text": "Marta wraps your hand slowly. She does not ask about the spark. That silence feels chosen."},
            ],
            "exercises": [
                {"kind": "vocab_list", "items": [{"target": "krank", "native": "sick"}, {"target": "Medizin", "native": "medicine / remedy"}, {"target": "Hand", "native": "hand"}]},
                mc("Marta die Heilerin", "Marta checks someone with fever. Which word means sick?", [{"id": "a", "text": "krank"}, {"id": "b", "text": "links"}, {"id": "c", "text": "billig"}, {"id": "d", "text": "Tor"}], "a", "de_krank", "krank", "sick", "Krank. Marta says it without drama."),
                mc("Marta die Heilerin", "The bitter herb drink she gives is:", [{"id": "a", "text": "Lampe"}, {"id": "b", "text": "Medizin"}, {"id": "c", "text": "Muenze"}, {"id": "d", "text": "Wald"}], "b", "de_medizin", "Medizin", "medicine", "Medizin. It smells worse than it sounds."),
                mc("Lina", "Marta points to your palm and says the word for hand:", [{"id": "a", "text": "Brot"}, {"id": "b", "text": "Feuer"}, {"id": "c", "text": "Hand"}, {"id": "d", "text": "Suppe"}], "c", "de_hand", "Hand", "hand", "Hand. This word is now personal."),
            ],
        },
    },
    {
        "section_number": 2,
        "section_type": "revisao_srs",
        "content": {
            "recap": {"characters": ["Marta die Heilerin", "Otto", "Lina"], "story": "Marta saw something in your hand and chose not to say it aloud.", "now": "Care words pull old body needs back into the scene."},
            "steps": [
                {"kind": "narrative", "text": "Marta works like someone who has treated secrets before. Otto stays close, openly suspicious."},
                mc("Marta die Heilerin", "She asks if you need water. Choose the old word.", [{"id": "a", "text": "Wasser"}, {"id": "b", "text": "Tor"}, {"id": "c", "text": "rechts"}, {"id": "d", "text": "Funke"}], "a", "de_wasser", "Wasser", "water", "Water first. Medicine second."),
                mc("Otto", "Your stomach answers too. You tell Otto:", [{"id": "a", "text": "Ich habe Hunger"}, {"id": "b", "text": "Ich bin Tor"}, {"id": "c", "text": "Das ist Lampe"}, {"id": "d", "text": "Rechts"}], "a", "de_hunger", "Ich habe Hunger", "I am hungry", "Otto almost smiles. Almost."),
                mc("Lina", "Lina points to your wrapped hand. Name it again.", [{"id": "a", "text": "Hand"}, {"id": "b", "text": "Wald"}, {"id": "c", "text": "Muenze"}, {"id": "d", "text": "Brot"}], "a", "de_hand", "Hand", "hand", "The bandage makes the word easy to remember."),
                mc("Marta die Heilerin", "Marta says the remedy is not food. It is:", [{"id": "a", "text": "Medizin"}, {"id": "b", "text": "Suppe"}, {"id": "c", "text": "Apfel"}, {"id": "d", "text": "Brot"}], "a", "de_medizin", "Medizin", "medicine", "Marta gives one sharp nod."),
            ],
        },
    },
    {
        "section_number": 3,
        "section_type": "pratica_aplicada",
        "content": {
            "recap": {"characters": ["Marta die Heilerin", "Otto"], "story": "Marta helps, but Otto does not trust how quickly she understood.", "now": "Say what hurts without overexplaining."},
            "steps": [
                {"kind": "npc_speak", "npc": "Marta die Heilerin", "line": "Tut die Hand weh?", "translation": "Does the hand hurt?", "pace": "slow"},
                {"kind": "pattern", "parts": [{"text": "Die Hand ", "isKey": False}, {"text": "tut weh", "isKey": True}], "example": "Die Hand tut weh.", "translation": "The hand hurts.", "note": "A useful health phrase; no grammar lecture needed."},
                mc("Marta die Heilerin", "Your hand hurts. Which answer fits?", [{"id": "a", "text": "Die Hand tut weh"}, {"id": "b", "text": "Die Hand kostet zwei"}, {"id": "c", "text": "Ich bin Lampe"}, {"id": "d", "text": "Rechts zum Tor"}], "a", "de_hand_tut_weh", "Die Hand tut weh", "The hand hurts", "Good. Marta can treat a clear answer."),
                mc("Otto", "Otto asks if Marta's herbs are medicine. You answer:", [{"id": "a", "text": "Ja, Medizin"}, {"id": "b", "text": "Nein, Feuer"}, {"id": "c", "text": "Ja, Tor"}, {"id": "d", "text": "Nein, Apfel"}], "a", "de_medizin", "Medizin", "medicine", "Otto still looks unconvinced."),
                mc("Marta die Heilerin", "Marta asks if you are sick or only hurt. Choose 'sick'.", [{"id": "a", "text": "krank"}, {"id": "b", "text": "geradeaus"}, {"id": "c", "text": "billig"}, {"id": "d", "text": "drei"}], "a", "de_krank", "krank", "sick", "She watches your face when you say it."),
            ],
        },
    },
    {
        "section_number": 4,
        "section_type": "gramatica_narrativa",
        "content": {
            "recap": {"characters": ["Lina", "Marta die Heilerin"], "story": "The healer's words are concrete: the hand, the medicine, the sick person.", "now": "Light exposure to der/die/das through real objects."},
            "steps": [
                {"kind": "narrative", "text": "Lina quietly names the objects on Marta's table. She does not explain cases; she points."},
                {"kind": "reveal", "phrase": "die Hand / die Medizin / der Fremde", "meaning": "the hand / the medicine / the stranger", "note": "For now, recognize the little words as part of the phrase."},
                mc("Lina", "Which phrase means 'the hand'?", [{"id": "a", "text": "die Hand"}, {"id": "b", "text": "der Hand"}, {"id": "c", "text": "das Hand"}, {"id": "d", "text": "ein Tor"}], "a", "de_hand", "die Hand", "the hand", "Die Hand. Lina taps the bandage."),
                mc("Marta die Heilerin", "Which phrase means 'the medicine'?", [{"id": "a", "text": "die Medizin"}, {"id": "b", "text": "der Medizin"}, {"id": "c", "text": "das Medizin"}, {"id": "d", "text": "ein Wald"}], "a", "de_medizin", "die Medizin", "the medicine", "Marta lifts the cup."),
                mc("Lina", "People still call you the stranger. Which phrase is it?", [{"id": "a", "text": "der Fremde"}, {"id": "b", "text": "die Fremde Hand"}, {"id": "c", "text": "das Fremde Brot"}, {"id": "d", "text": "ein Licht"}], "a", "de_fremder", "der Fremde", "the stranger", "The old label returns, but you understand it faster."),
            ],
        },
    },
    {
        "section_number": 5,
        "section_type": "reforco",
        "content": {
            "recap": {"characters": ["Marta die Heilerin", "Otto", "Lina"], "story": "Marta knows more than she says. Otto feels it before he can prove it.", "now": "A quiet clue: Bruder."},
            "steps": [
                {"kind": "scene", "text": "Marta ties the bandage and turns your hand palm up. A small mark from the spark is still there."},
                {"kind": "npc", "npc": "Marta die Heilerin", "line": "Hast du einen Bruder?", "translation": "Do you have a brother?", "pace": "slow"},
                {"kind": "player", "text": "You only catch one word clearly. Otto catches it too, and his smile disappears."},
                mc("Marta die Heilerin", "The word Marta used for brother is:", [{"id": "a", "text": "Bruder"}, {"id": "b", "text": "Brot"}, {"id": "c", "text": "Brunnen"}, {"id": "d", "text": "Billig"}], "a", "de_bruder", "Bruder", "brother", "Marta looks away too quickly."),
                mc("Otto", "Otto asks what hurts. You answer with the body word:", [{"id": "a", "text": "Hand"}, {"id": "b", "text": "Tor"}, {"id": "c", "text": "Lampe"}, {"id": "d", "text": "Muenze"}], "a", "de_hand", "Hand", "hand", "Otto nods, but he is thinking about Bruder."),
                mc("Lina", "Lina asks what Marta gave you:", [{"id": "a", "text": "Medizin"}, {"id": "b", "text": "Feuer"}, {"id": "c", "text": "Drei"}, {"id": "d", "text": "Halt"}], "a", "de_medizin", "Medizin", "medicine", "The cup is empty now."),
            ],
        },
    },
    {
        "section_number": 6,
        "section_type": "obstaculo",
        "content": {
            "recap": {"characters": ["Marta die Heilerin", "Otto", "Lina"], "story": "Marta helped your hand and planted a question about a brother.", "now": "Leave with the bandage and the suspicion."},
            "steps": [
                {"kind": "scene", "text": "Outside, the market noise returns. Marta stands in the doorway, one hand still stained green from the herbs."},
                mc("Marta die Heilerin", "Marta asks if the hand still hurts. Answer clearly:", [{"id": "a", "text": "Die Hand tut weh"}, {"id": "b", "text": "Das Tor ist rechts"}, {"id": "c", "text": "Ich moechte Brot"}, {"id": "d", "text": "Guten Morgen"}], "a", "de_hand_tut_weh", "Die Hand tut weh", "The hand hurts", "She tightens the bandage once more.", True),
                mc("Otto", "Otto whispers the clue Marta should not have known:", [{"id": "a", "text": "Bruder"}, {"id": "b", "text": "Lampe"}, {"id": "c", "text": "Apfel"}, {"id": "d", "text": "Suppe"}], "a", "de_bruder", "Bruder", "brother", "Bruder stays in Otto's mouth like a bad taste.", True),
                mc("Lina", "Lina asks what will help for now:", [{"id": "a", "text": "Medizin"}, {"id": "b", "text": "Muenze"}, {"id": "c", "text": "Wald"}, {"id": "d", "text": "Drei"}], "a", "de_medizin", "Medizin", "medicine", "For now, medicine. Later, answers.", True),
                {"kind": "narrative", "text": "Marta closes the door gently. Otto does not move until the latch clicks."},
            ],
        },
    },
]

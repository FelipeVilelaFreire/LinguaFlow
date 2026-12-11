"""
EN -> DE A1 T1 Phase 9 - Four at the Table.

The four begin to feel like a group: protagonist, Otto, Lina, Marta. Otto's
private distrust of Marta starts here. New load stays narrow: Essen, Kaffee,
Orange, plus me gusta style adapted as Ich mag / Ich mag nicht.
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
                {"kind": "skill_check", "skill": "versorgung", "min_level": 1, "uses_item_tag": "comida", "success": "You read the rhythm of the table before anyone has to translate it.", "fallback": "You hesitate, but Otto makes room and the meal continues."},
                {"kind": "scene", "text": "Clear morning. A small kitchen table. Four places. Coffee steam, bread, cheese, and an orange cut into uneven slices."},
                {"kind": "npc", "npc": "Marta die Heilerin", "line": "Guten Morgen. Setz dich. Kaffee ist stark.", "translation": "Good morning. Sit down. The coffee is strong.", "pace": "normal"},
                {"kind": "npc", "npc": "Lina", "line": "Marta hat Essen gemacht.", "translation": "Marta made food."},
                {"kind": "npc", "npc": "Otto", "line": "Here, stranger. Warm bread. Best piece before Marta makes rules.", "pace": "slow"},
                {"kind": "narrative", "text": "Marta laughs. Lina laughs with her. Otto smiles late, and only with half his face."},
                {"kind": "npc", "npc": "Otto", "line": "Come here one second.", "pace": "slow"},
                {"kind": "player", "text": "He leans closer while Lina and Marta talk loudly about the market."},
                {"kind": "npc_speak", "npc": "Otto", "line": "She knows too much. I do not know why. But... too much.", "translation": "Otto's distrust starts here, quietly."},
                {"kind": "narrative", "text": "Then he drinks coffee like he said nothing at all."},
            ],
            "exercises": [
                {"kind": "vocab_list", "items": [{"target": "Essen", "native": "food"}, {"target": "Kaffee", "native": "coffee"}, {"target": "Orange", "native": "orange"}]},
                mc("Marta die Heilerin", "Marta puts bread, cheese, and fruit on the table. Together, this is:", [{"id": "a", "text": "Essen"}, {"id": "b", "text": "Lampe"}, {"id": "c", "text": "Tor"}, {"id": "d", "text": "Hand"}], "a", "de_essen", "Essen", "food", "Essen. The body understands before the mind."),
                mc("Lina", "The dark hot drink in the cup is:", [{"id": "a", "text": "Wasser"}, {"id": "b", "text": "Kaffee"}, {"id": "c", "text": "Medizin"}, {"id": "d", "text": "Funke"}], "b", "de_kaffee", "Kaffee", "coffee", "Kaffee. Strong enough to wake the whole village."),
                mc("Otto", "Otto rolls the round orange fruit across the table. It is an:", [{"id": "a", "text": "Apfel"}, {"id": "b", "text": "Brot"}, {"id": "c", "text": "Orange"}, {"id": "d", "text": "Muenze"}], "c", "de_orange", "Orange", "orange", "Orange. Same shape, new word."),
            ],
        },
    },
    {
        "section_number": 2,
        "section_type": "revisao_srs",
        "content": {
            "recap": {"characters": ["Otto", "Lina", "Marta die Heilerin"], "story": "The four sit together for the first time, but Otto's distrust is already awake.", "now": "Food words pull old hunger, water, and market phrases back in."},
            "steps": [
                {"kind": "narrative", "text": "The table is the review: bread from Hanna, water from the pitcher, fruit from the market, medicine smell still on Marta's hands."},
                mc("Otto", "The warm piece Otto saved for you is:", [{"id": "a", "text": "Brot"}, {"id": "b", "text": "Lampe"}, {"id": "c", "text": "Tor"}, {"id": "d", "text": "Stein"}], "a", "de_brot", "Brot", "bread", "Brot. Hanna would approve."),
                mc("Lina", "You are thirsty after the strong coffee. You ask for:", [{"id": "a", "text": "Wasser"}, {"id": "b", "text": "Feuer"}, {"id": "c", "text": "Wald"}, {"id": "d", "text": "Angst"}], "a", "de_wasser", "Wasser", "water", "Water saves you from Marta's coffee."),
                mc("Marta die Heilerin", "You want to say you are hungry:", [{"id": "a", "text": "Ich habe Hunger"}, {"id": "b", "text": "Ich muss gehen"}, {"id": "c", "text": "Wo ist das Tor?"}, {"id": "d", "text": "Ich kann helfen"}], "a", "de_hunger", "Ich habe Hunger", "I am hungry", "Marta adds another slice to your plate."),
                mc("Otto", "Otto asks how much the oranges cost at market. Which phrase asks the price?", [{"id": "a", "text": "Wie viel kostet das?"}, {"id": "b", "text": "Die Hand tut weh"}, {"id": "c", "text": "Ich heisse Kaffee"}, {"id": "d", "text": "Halt!"}], "a", "de_wie_viel", "Wie viel kostet das?", "How much does that cost?", "Market words come back at breakfast."),
            ],
        },
    },
    {
        "section_number": 3,
        "section_type": "gramatica_narrativa",
        "content": {
            "recap": {"characters": ["Lina", "Otto"], "story": "The table has real choices now: what you like, what you do not like, and what you pretend to like.", "now": "Ich mag / Ich mag nicht."},
            "steps": [
                {"kind": "npc_speak", "npc": "Lina", "line": "Ich mag Kaffee. Otto mag ihn nicht.", "translation": "I like coffee. Otto does not like it.", "pace": "slow"},
                {"kind": "pattern", "parts": [{"text": "Ich mag ", "isKey": True}, {"text": "Kaffee", "isKey": False}, {"text": ". Ich mag ", "isKey": False}, {"text": "nicht", "isKey": True}, {"text": " Kaffee.", "isKey": False}], "example": "Ich mag Orange. Ich mag Kaffee nicht.", "translation": "I like orange. I do not like coffee.", "note": "Use it for taste, not for deep explanations yet."},
                mc("Lina", "You like the orange. Which phrase fits?", [{"id": "a", "text": "Ich mag Orange"}, {"id": "b", "text": "Ich bin Orange"}, {"id": "c", "text": "Orange geht links"}, {"id": "d", "text": "Ich muss Orange"}], "a", "de_ich_mag", "Ich mag Orange", "I like orange", "Lina smiles. Useful table German."),
                mc("Otto", "Otto hates the bitter coffee. Which phrase fits?", [{"id": "a", "text": "Ich mag Kaffee nicht"}, {"id": "b", "text": "Ich habe Kaffee"}, {"id": "c", "text": "Kaffee ist Tor"}, {"id": "d", "text": "Ich heisse Kaffee"}], "a", "de_ich_mag_nicht", "Ich mag Kaffee nicht", "I do not like coffee", "Otto points at you like you finally understand him."),
                mc("Marta die Heilerin", "Marta asks what you like at the table. Choose a natural answer.", [{"id": "a", "text": "Ich mag Essen"}, {"id": "b", "text": "Ich bin Essen"}, {"id": "c", "text": "Essen ist rechts"}, {"id": "d", "text": "Halt, Essen!"}], "a", "de_essen", "Ich mag Essen", "I like food", "Marta laughs softly. That answer travels well."),
            ],
        },
    },
    {
        "section_number": 4,
        "section_type": "pratica_aplicada",
        "content": {
            "recap": {"characters": ["Marta die Heilerin", "Otto", "Lina"], "story": "Breakfast becomes a small test of trust.", "now": "Answer like someone at the table, not someone in a textbook."},
            "steps": [
                mc("Marta die Heilerin", "Marta offers more coffee. You really do not want it.", [{"id": "a", "text": "Ich mag Kaffee nicht, danke"}, {"id": "b", "text": "Halt, Kaffee!"}, {"id": "c", "text": "Wo ist Kaffee?"}, {"id": "d", "text": "Kaffee ist krank"}], "a", "de_ich_mag_nicht", "Ich mag Kaffee nicht, danke", "I do not like coffee, thanks", "Polite enough. Honest enough."),
                mc("Lina", "Lina offers an orange slice. You like it.", [{"id": "a", "text": "Ich mag Orange"}, {"id": "b", "text": "Ich muss Orange"}, {"id": "c", "text": "Orange tut weh"}, {"id": "d", "text": "Orange ist Waechter"}], "a", "de_orange", "Ich mag Orange", "I like orange", "She gives you the bigger piece."),
                mc("Otto", "Otto whispers, friend to friend: Marta knows too much. Which old word captures that feeling?", [{"id": "a", "text": "Angst"}, {"id": "b", "text": "billig"}, {"id": "c", "text": "drei"}, {"id": "d", "text": "Brot"}], "a", "de_angst", "Angst", "fear", "Not panic. Information."),
                mc("Marta die Heilerin", "Marta asks if your hand still hurts. You answer:", [{"id": "a", "text": "Die Hand tut weh"}, {"id": "b", "text": "Ich mag Hand"}, {"id": "c", "text": "Hand ist Kaffee"}, {"id": "d", "text": "Zum Tor"}], "a", "de_hand_tut_weh", "Die Hand tut weh", "The hand hurts", "She hears more than the sentence."),
            ],
        },
    },
    {
        "section_number": 5,
        "section_type": "reforco",
        "content": {
            "recap": {"characters": ["Der Markthaendler", "Marta die Heilerin", "Lina", "Otto"], "story": "Marta takes the group to market after breakfast, supposedly for supplies.", "now": "A look between Marta and the seller plants the next clue."},
            "steps": [
                {"kind": "scene", "text": "Back at the market, Marta buys more food than four people need. The seller sees her and stops smiling for one breath."},
                {"kind": "npc", "npc": "Der Markthaendler", "line": "Marta. Wieder hier?", "translation": "Marta. Here again?"},
                {"kind": "narrative", "text": "The look between them is fast. Too fast for a stranger, too familiar for coincidence."},
                mc("Der Markthaendler", "The group buys food. Which word returns?", [{"id": "a", "text": "Essen"}, {"id": "b", "text": "Lampe"}, {"id": "c", "text": "Tor"}, {"id": "d", "text": "Hand"}], "a", "de_essen", "Essen", "food", "Food is the excuse for coming here."),
                mc("Marta die Heilerin", "Marta asks the price. Which phrase is useful?", [{"id": "a", "text": "Wie viel kostet das?"}, {"id": "b", "text": "Ich mag nicht Tor"}, {"id": "c", "text": "Die Hand ist links"}, {"id": "d", "text": "Gute Nacht"}], "a", "de_wie_viel", "Wie viel kostet das?", "How much does that cost?", "She asks like she already knows."),
                mc("Otto", "Otto notices the look and mutters what he thinks:", [{"id": "a", "text": "Ich mag das nicht"}, {"id": "b", "text": "Ich mag Orange"}, {"id": "c", "text": "Ich heisse Markt"}, {"id": "d", "text": "Ich kann Feuer"}], "a", "de_ich_mag_nicht", "Ich mag das nicht", "I do not like that", "That is Otto's whole mood."),
            ],
        },
    },
    {
        "section_number": 6,
        "section_type": "obstaculo",
        "content": {
            "recap": {"characters": ["Otto", "Lina", "Marta die Heilerin", "Der Waechter"], "story": "The group feels warmer, but the market clue makes Otto colder toward Marta.", "now": "Leave the market under the watchman's eyes."},
            "steps": [
                {"kind": "scene", "text": "On the way back, the guard stands at the far corner. When you blink, he is gone."},
                mc("Lina", "Lina asks what the group carries from market:", [{"id": "a", "text": "Essen"}, {"id": "b", "text": "Feuer"}, {"id": "c", "text": "Lampe"}, {"id": "d", "text": "Wald"}], "a", "de_essen", "Essen", "food", "Enough food for the road, maybe too much.", True),
                mc("Otto", "Otto repeats his private reaction to Marta:", [{"id": "a", "text": "Ich mag das nicht"}, {"id": "b", "text": "Ich mag Kaffee"}, {"id": "c", "text": "Das ist billig"}, {"id": "d", "text": "Ich habe Durst"}], "a", "de_ich_mag_nicht", "Ich mag das nicht", "I do not like that", "He says it quietly, but he means it.", True),
                mc("Marta die Heilerin", "Marta offers one last orange slice. Name it.", [{"id": "a", "text": "Orange"}, {"id": "b", "text": "Muenze"}, {"id": "c", "text": "Tor"}, {"id": "d", "text": "Hand"}], "a", "de_orange", "Orange", "orange", "Sweet, bright, suspicious.", True),
                {"kind": "narrative", "text": "The guard is no longer at the corner. That does not feel like safety. It feels like the next phase."},
            ],
        },
    },
]

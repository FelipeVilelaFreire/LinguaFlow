"""
EN -> DE A1 T1 Phase 7 - A Normal Day.

The village acts ordinary on purpose. Direction words become survival words:
links, rechts, Tor, geradeaus. Otto stays the young friend; Lina starts helping.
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
                {"kind": "skill_check", "skill": "orientacao", "min_level": 1, "uses_item_tag": "mapa", "success": "You keep the route in your head before the square swallows it.", "fallback": "You lose the route for a moment, but Otto pulls you back to the right street."},
                {"kind": "scene", "text": "A normal day in Sankt Johann is not peaceful. It is staged: carts creak, doors open, neighbors stop talking when you pass."},
                {"kind": "npc", "npc": "Otto", "line": "Today we walk like normal people. Normal people know left and right.", "pace": "slow"},
                {"kind": "npc", "npc": "Lina", "line": "Links zum Brunnen. Rechts zum Tor.", "translation": "Left to the well. Right to the gate.", "pace": "slow"},
                {"kind": "player", "text": "Otto gives you the friendly version: quick, low, almost joking. Lina gives you the version you can use with anyone: clear and polite."},
                {"kind": "npc_speak", "npc": "Otto", "line": "With me: links, rechts, komm. With older people: Entschuldigung... wo ist das Tor?", "translation": "Otto separates friend talk from polite street talk.", "pace": "slow"},
                {"kind": "narrative", "text": "Greta watches from a doorway. She is not hostile, but she has already noticed you learning the shape of the village."},
            ],
            "exercises": [
                {"kind": "vocab_list", "items": [{"target": "links", "native": "left"}, {"target": "rechts", "native": "right"}, {"target": "Tor", "native": "gate"}]},
                mc("Lina", "Lina points left toward the well. Which word fits?", [{"id": "a", "text": "rechts"}, {"id": "b", "text": "links"}, {"id": "c", "text": "teuer"}, {"id": "d", "text": "krank"}], "b", "de_links", "links", "left", "Links. The well is there."),
                mc("Otto", "Otto points right toward the gate. Which word fits?", [{"id": "a", "text": "rechts"}, {"id": "b", "text": "Brot"}, {"id": "c", "text": "Lampe"}, {"id": "d", "text": "Hunger"}], "a", "de_rechts", "rechts", "right", "Rechts. Otto moves before you finish."),
                mc("Greta", "Greta asks where you are going. The big wooden exit is the:", [{"id": "a", "text": "Wald"}, {"id": "b", "text": "Muenze"}, {"id": "c", "text": "Tor"}, {"id": "d", "text": "Suppe"}], "c", "de_tor", "Tor", "gate", "Tor. Greta hears that you know one useful place."),
            ],
        },
    },
    {
        "section_number": 2,
        "section_type": "revisao_srs",
        "content": {
            "recap": {"characters": ["Otto", "Lina", "Greta"], "story": "The route through the village starts with left, right, and gate.", "now": "Market and road words come back while you move."},
            "steps": [
                {"kind": "narrative", "text": "The street passes the baker, the market, and the alley behind the inn. Review happens because every corner asks for a word."},
                mc("Otto", "Hanna's stall smells warm again. What does she sell?", [{"id": "a", "text": "Brot"}, {"id": "b", "text": "Lampe"}, {"id": "c", "text": "Tor"}, {"id": "d", "text": "Angst"}], "a", "de_brot", "Brot", "bread", "Brot. You know that smell now."),
                mc("Lina", "The path outside the village is still the:", [{"id": "a", "text": "Der Weg"}, {"id": "b", "text": "Die Hand"}, {"id": "c", "text": "Die Suppe"}, {"id": "d", "text": "Das Licht"}], "a", "de_weg", "Der Weg", "the road", "Der Weg. Direction words need a road."),
                mc("Otto", "Otto asks the fast friend version: 'Right?' You answer:", [{"id": "a", "text": "links"}, {"id": "b", "text": "rechts"}, {"id": "c", "text": "Feuer"}, {"id": "d", "text": "Danke"}], "b", "de_rechts", "rechts", "right", "Rechts. Quick enough for Otto."),
                mc("Greta", "With Greta, you should be a bit more polite. Which opening fits?", [{"id": "a", "text": "Entschuldigung"}, {"id": "b", "text": "Lauf!"}, {"id": "c", "text": "Feuer!"}, {"id": "d", "text": "Hey, alles gut?"}], "a", "de_entschuldigung", "Entschuldigung", "excuse me", "Good. Greta is not your friend yet."),
            ],
        },
    },
    {
        "section_number": 3,
        "section_type": "gramatica_narrativa",
        "content": {
            "recap": {"characters": ["Lina", "Otto"], "story": "You can name directions. Now you need one polite question.", "now": "Asking where something is."},
            "steps": [
                {"kind": "npc_speak", "npc": "Lina", "line": "Wo ist das Tor?", "translation": "Where is the gate?", "pace": "slow"},
                {"kind": "pattern", "parts": [{"text": "Wo ist ", "isKey": True}, {"text": "das Tor?", "isKey": False}], "example": "Entschuldigung, wo ist das Tor?", "translation": "Excuse me, where is the gate?", "note": "Use this with people you do not know well."},
                mc("Lina", "You need to ask politely where the gate is:", [{"id": "a", "text": "Wo ist das Tor?"}, {"id": "b", "text": "Das Tor ist ich"}, {"id": "c", "text": "Tor wo ich"}, {"id": "d", "text": "Ich habe Tor"}], "a", "de_wo_ist", "Wo ist das Tor?", "Where is the gate?", "Clear. Lina approves."),
                mc("Otto", "Otto points straight ahead and adds a new route word:", [{"id": "a", "text": "geradeaus"}, {"id": "b", "text": "krank"}, {"id": "c", "text": "billig"}, {"id": "d", "text": "Suppe"}], "a", "de_geradeaus", "geradeaus", "straight ahead", "Geradeaus. One more direction, no lecture."),
                mc("Lina", "A stranger asks you where the gate is. Which answer is useful?", [{"id": "a", "text": "Das Tor ist rechts"}, {"id": "b", "text": "Ich heisse Tor"}, {"id": "c", "text": "Das Brot ist teuer"}, {"id": "d", "text": "Ich habe Hunger"}], "a", "de_tor", "Das Tor ist rechts", "The gate is on the right", "Useful and short."),
            ],
        },
    },
    {
        "section_number": 4,
        "section_type": "pratica_aplicada",
        "content": {
            "recap": {"characters": ["Otto", "Lina"], "story": "The village route is starting to make sense, but the people watching it are the real problem.", "now": "Move without sounding lost."},
            "steps": [
                mc("Otto", "Otto whispers: friend mode. 'Come left.' Which word do you hear?", [{"id": "a", "text": "rechts"}, {"id": "b", "text": "links"}, {"id": "c", "text": "teuer"}, {"id": "d", "text": "Brot"}], "b", "de_links", "links", "left", "You turn before anyone notices."),
                mc("Lina", "Lina uses the polite street version: 'Excuse me...' Choose it.", [{"id": "a", "text": "Halt!"}, {"id": "b", "text": "Entschuldigung"}, {"id": "c", "text": "Lauf!"}, {"id": "d", "text": "Hey"}], "b", "de_entschuldigung", "Entschuldigung", "excuse me", "Good for someone older or unknown."),
                mc("Otto", "The guard appears at the far end. Otto says 'straight ahead, then right.' What comes first?", [{"id": "a", "text": "geradeaus"}, {"id": "b", "text": "rechts"}, {"id": "c", "text": "links"}, {"id": "d", "text": "Feuer"}], "a", "de_geradeaus", "geradeaus", "straight ahead", "Straight ahead first."),
                mc("Lina", "You point to the gate and ask for confirmation:", [{"id": "a", "text": "Ist das das Tor?"}, {"id": "b", "text": "Ich bin Tor"}, {"id": "c", "text": "Das ist Hunger"}, {"id": "d", "text": "Wie viel kostet das?"}], "a", "de_tor", "Ist das das Tor?", "Is that the gate?", "The question is simple enough to survive the street."),
            ],
        },
    },
    {
        "section_number": 5,
        "section_type": "reforco",
        "content": {
            "recap": {"characters": ["Greta", "Otto", "Lina"], "story": "Greta has seen you learning the village route.", "now": "Use the right tone with the right person."},
            "steps": [
                {"kind": "scene", "text": "Greta blocks the doorway with a basket on her hip. Otto goes quiet. Lina lets you answer."},
                {"kind": "npc", "npc": "Greta", "line": "Wohin gehst du?", "translation": "Where are you going?", "pace": "normal"},
                mc("Greta", "Greta is older and not your close friend. Which tone fits?", [{"id": "a", "text": "Entschuldigung, zum Tor."}, {"id": "b", "text": "Hey, Bruder, Tor!"}, {"id": "c", "text": "Lauf, Greta!"}, {"id": "d", "text": "Feuer!"}], "a", "de_entschuldigung", "Entschuldigung, zum Tor.", "Excuse me, to the gate.", "Greta steps aside by one handspan."),
                mc("Otto", "Otto quietly checks the route: left or right?", [{"id": "a", "text": "rechts"}, {"id": "b", "text": "Suppe"}, {"id": "c", "text": "Hand"}, {"id": "d", "text": "Lampe"}], "a", "de_rechts", "rechts", "right", "Otto grins. Now you sound less lost."),
                mc("Lina", "Lina points beyond Greta. The gate is not here; it is there:", [{"id": "a", "text": "dort"}, {"id": "b", "text": "hier"}, {"id": "c", "text": "krank"}, {"id": "d", "text": "teuer"}], "a", "de_dort", "dort", "there", "Dort. Old word, new use."),
            ],
        },
    },
    {
        "section_number": 6,
        "section_type": "obstaculo",
        "content": {
            "recap": {"characters": ["Otto", "Lina", "Greta"], "story": "You have a route, but too many people now know you know it.", "now": "Reach the gate without drawing the guard."},
            "steps": [
                {"kind": "scene", "text": "The gate is visible between two houses. A guard's shadow moves behind it."},
                mc("Otto", "Otto taps your shoulder: left, then straight. First word?", [{"id": "a", "text": "links"}, {"id": "b", "text": "rechts"}, {"id": "c", "text": "Lampe"}, {"id": "d", "text": "Brot"}], "a", "de_links", "links", "left", "You take the left lane.", True),
                mc("Lina", "Lina mouths the second direction: straight ahead.", [{"id": "a", "text": "geradeaus"}, {"id": "b", "text": "krank"}, {"id": "c", "text": "teuer"}, {"id": "d", "text": "Angst"}], "a", "de_geradeaus", "geradeaus", "straight ahead", "No hesitation.", True),
                mc("Greta", "Greta calls after you: where are you going?", [{"id": "a", "text": "Zum Tor."}, {"id": "b", "text": "Zur Suppe."}, {"id": "c", "text": "Zum Feuer."}, {"id": "d", "text": "Zur Muenze."}], "a", "de_tor", "Zum Tor.", "To the gate.", "Greta hears enough and says nothing else.", True),
                {"kind": "narrative", "text": "You reach the gate, but the normal day has done its work: the village now knows you can move through it."},
            ],
        },
    },
]

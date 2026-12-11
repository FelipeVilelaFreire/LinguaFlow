"""
EN -> DE A1 T1 Phase 5 - The First Spark.

Mirrors ES F05: tense afternoon, warning language, fire, fear, commands, and
the first visible living-word spark in the inn corridor.
"""

SECTIONS = [
    {
        "section_number": 1,
        "section_type": "narrativa",
        "content": {
            "beats": [
                {"kind": "skill_check", "skill": "ermittlung", "min_level": 1, "uses_item_tag": "documento", "success": "You notice the same low-hat silhouette before Otto has to pull you away.", "fallback": "You miss the silhouette until Otto moves fast and the phase stays alive."},
                {"kind": "scene", "text": "Late afternoon in Sankt Johann. Heavy clouds, no sun. Otto reaches the inn earlier than usual and calls you without explanation: 'Come.' A different route, away from the open square."},
                {"kind": "npc", "npc": "Otto", "line": "There are things you must know. I do not like village today.", "translation": "Otto's English is rough, but the warning is clear."},
                {"kind": "npc", "npc": "Otto", "line": "If a guard speaks, do not answer like friend. With me: hey, alles gut. With guard: Halt, wer sind Sie, kommen Sie mit.", "translation": "Otto contrasts friend speech with authority speech: stop, who are you, come with me.", "pace": "slow"},
                {"kind": "player", "text": "You follow without asking. His tone is different - not friendly, not worried. Alert."},
                {"kind": "scene", "text": "In a side alley, a group of potters keeps a large fire burning. Dark smoke climbs between the walls."},
                {"kind": "npc", "npc": "Otto", "line": "Feuer. They control it - for now. But fire does not ask permission."},
                {"kind": "player", "text": "Feuer. The flame is huge, hot, loud. You stand still watching."},
                {"kind": "npc", "npc": "Otto", "line": "Was fuehlst du, when you look?", "translation": "What do you feel when you look?"},
                {"kind": "player", "text": "You do not have the word yet. But the smell, heat, and sound pull at something in your chest."},
                {"kind": "scene", "text": "Three children turn the corner shouting, a dog barking behind them. They run, laughing with fear."},
                {"kind": "npc", "npc": "Otto", "line": "Sie laufen! Dog only barks - no bite. But Angst makes people run too.", "translation": "They run. Fear makes people run."},
                {"kind": "player", "text": "Laufen. Angst. Two new words in one second. The dog races past without stopping."},
            ],
            "exercises": [
                {"kind": "vocab_list", "items": [{"target": "Halt!", "native": "Stop!"}, {"target": "Lauf!", "native": "Run!"}, {"target": "Feuer", "native": "fire"}]},
                {"kind": "multiple_choice", "npc": "Der Waechter", "question": "A guard shouts 'Halt!' What does he want?", "options": [{"id": "a", "text": "Stop"}, {"id": "b", "text": "Run"}, {"id": "c", "text": "Eat"}, {"id": "d", "text": "Buy"}], "correct": "a", "word_id": "de_halt", "target": "Halt!", "native": "Stop!", "npc_reaction": "Halt is not a suggestion. It is a command."},
                {"kind": "multiple_choice", "npc": "Otto", "question": "Otto is your young friend. Which answer keeps Otto's casual tone, without confusing it with guard language?", "options": [{"id": "a", "text": "Hey, alles gut?"}, {"id": "b", "text": "Wer sind Sie?"}, {"id": "c", "text": "Wie viel kostet das?"}, {"id": "d", "text": "Lauf!"}], "correct": "a", "word_id": "de_alles_gut", "target": "Hey, alles gut?", "native": "hey, all good?", "npc_reaction": "Yes. With me, that sounds normal. With a guard, not."},
                {"kind": "multiple_choice", "npc": "Otto", "question": "Children run past with a barking dog behind them. Which German word fits 'run'?", "options": [{"id": "a", "text": "laufen"}, {"id": "b", "text": "Feuer"}, {"id": "c", "text": "teuer"}, {"id": "d", "text": "Brot"}], "correct": "a", "word_id": "de_lauf", "target": "laufen", "native": "to run", "npc_reaction": "Laufen. Good word to know before you need it."},
                {"kind": "multiple_choice", "npc": "Otto", "question": "The potters' flame is huge and hot. What is the German word for fire?", "options": [{"id": "a", "text": "Feuer"}, {"id": "b", "text": "Wasser"}, {"id": "c", "text": "Apfel"}, {"id": "d", "text": "Stein"}], "correct": "a", "word_id": "de_feuer", "target": "Feuer", "native": "fire", "npc_reaction": "Feuer. Say it carefully."},
                {"kind": "multiple_choice", "npc": "Otto", "question": "Your chest tightens when you notice the man watching again. What are you feeling?", "options": [{"id": "a", "text": "Angst"}, {"id": "b", "text": "Hunger"}, {"id": "c", "text": "Durst"}, {"id": "d", "text": "Danke"}], "correct": "a", "word_id": "de_angst", "target": "Angst", "native": "fear", "npc_reaction": "Angst. Not weakness - information."},
            ],
        },
    },
    {
        "section_number": 2,
        "section_type": "revisao_srs",
        "content": {
            "recap": {"characters": ["Otto"], "story": "Otto pulled you away from the market route, showed you fire, and warned you about guard language. The village feels wrong today.", "now": "Review while moving through tense streets."},
            "steps": [
                {"kind": "narrative", "text": "Otto stops in the shadow of the church. He looks at the empty square. A candle burns inside the window."},
                {"kind": "npc_speak", "npc": "Otto", "line": "While we walk, review. Fast, but not panic.", "translation": "Otto turns review into survival."},
                {"kind": "npc_speak", "npc": "Otto", "line": "What did you learn that helps now?"},
                {"kind": "multiple_choice", "npc": "Otto", "question": "A stranger stands at the far end of the street and looks at you. It is late afternoon. A simple greeting is:", "options": [{"id": "a", "text": "Guten Tag"}, {"id": "b", "text": "Gute Nacht"}, {"id": "c", "text": "Ich habe Hunger"}, {"id": "d", "text": "Drei Aepfel"}], "correct": "a", "word_id": "de_guten_tag", "target": "Guten Tag", "native": "good day", "npc_reaction": "Guten Tag. Polite, neutral, useful."},
                {"kind": "npc_speak", "npc": "Otto", "line": "And if someone new arrives and asks your name?"},
                {"kind": "multiple_choice", "npc": "Otto", "question": "A new outsider stops near you: 'Wie heisst du?' You answer:", "options": [{"id": "a", "text": "Ich heisse [your name]"}, {"id": "b", "text": "Gut, danke"}, {"id": "c", "text": "Es gibt Steine"}, {"id": "d", "text": "Feuer"}], "correct": "a", "word_id": "de_ich_heisse", "target": "ich heisse", "native": "my name is", "npc_reaction": "Name first. Story later."},
                {"kind": "npc_speak", "npc": "Otto", "line": "What was yesterday in field - near river?"},
                {"kind": "multiple_choice", "npc": "Otto", "question": "Yesterday by the river there were trees, stones, and water. Otto asks: 'Gibt es Baeume beim Fluss?'", "options": [{"id": "a", "text": "Ja, es gibt Baeume"}, {"id": "b", "text": "Nein, keine Baeume"}, {"id": "c", "text": "Drei Muenzen"}, {"id": "d", "text": "Ich bin Brot"}], "correct": "a", "word_id": "de_baum", "target": "Baum", "native": "tree", "npc_reaction": "Baeume by the river. You remember."},
                {"kind": "multiple_choice", "npc": "Otto", "question": "Otto takes one apple from his pocket and gives it to you. How many apples did he give?", "options": [{"id": "a", "text": "Einen Apfel"}, {"id": "b", "text": "Drei Aepfel"}, {"id": "c", "text": "Zwei Muenzen"}, {"id": "d", "text": "Kein Apfel"}], "correct": "a", "word_id": "de_eins", "target": "eins", "native": "one", "npc_reaction": "One apple. Enough for now."},
                {"kind": "npc_speak", "npc": "Otto", "line": "And how are you - with all this?"},
                {"kind": "multiple_choice", "npc": "Otto", "question": "The village is strange, Otto is tense, and a man has watched you for days. How are you?", "options": [{"id": "a", "text": "Ich habe Angst"}, {"id": "b", "text": "Gut, danke"}, {"id": "c", "text": "Ich habe Hunger"}, {"id": "d", "text": "Drei Aepfel"}], "correct": "a", "word_id": "de_angst", "target": "Angst", "native": "fear", "npc_reaction": "Angst is honest. Good. Honest keeps you alive."},
                {"kind": "multiple_choice", "npc": "Otto", "question": "Otto points to the potters' fire in the distance. 'Was gibt es dort?' You see the flame:", "options": [{"id": "a", "text": "Feuer"}, {"id": "b", "text": "Wasser"}, {"id": "c", "text": "Brot"}, {"id": "d", "text": "Blume"}], "correct": "a", "word_id": "de_feuer", "target": "Feuer", "native": "fire", "npc_reaction": "Feuer. The word sits too warm in your mouth."},
            ],
        },
    },
    {
        "section_number": 3,
        "section_type": "gramatica_narrativa",
        "content": {
            "recap": {"characters": ["Otto"], "story": "You reviewed greetings, names, the river, numbers, fear, and fire while Otto watched the street.", "now": "Commands: move now, think later."},
            "steps": [
                {"kind": "narrative", "text": "Otto steps closer and speaks low. 'Here, when things turn bad, people shout.'"},
                {"kind": "npc_speak", "npc": "Otto", "line": "If someone shouts Lauf!, you run. No question. Run.", "translation": "Lauf! = Run!"},
                {"kind": "reveal", "phrase": "Lauf!", "meaning": "Run!", "note": "Imperative command: move now."},
                {"kind": "npc_speak", "npc": "Otto", "line": "And if someone shouts Halt!, you stop. Still. No movement.", "translation": "Halt! = Stop!"},
                {"kind": "reveal", "phrase": "Halt!", "meaning": "Stop!", "note": "A command used by guards and anyone trying to stop you."},
                {"kind": "npc_speak", "npc": "Otto", "line": "And Schau! means look. Important thing. You look.", "translation": "Schau! = Look!"},
                {"kind": "reveal", "phrase": "Schau!", "meaning": "Look!", "note": "A quick attention command."},
                {"kind": "pattern", "parts": [{"text": "Lauf!", "isKey": True}, {"text": " · ", "isKey": False}, {"text": "Halt!", "isKey": True}, {"text": " · ", "isKey": False}, {"text": "Schau!", "isKey": True}], "example": "Otto says Lauf! and you run. A guard says Halt! and you stop.", "translation": "Run. Stop. Look. Short commands are normal when there is danger.", "note": "In emergencies, German often becomes short and direct."},
                {"kind": "multiple_choice", "npc": "Otto", "question": "Otto suddenly shouts 'Lauf!' What do you do?", "options": [{"id": "a", "text": "Run"}, {"id": "b", "text": "Stop"}, {"id": "c", "text": "Buy apples"}, {"id": "d", "text": "Say good night"}], "correct": "a", "word_id": "de_lauf", "target": "Lauf!", "native": "Run!", "npc_reaction": "Good. You moved before explaining."},
                {"kind": "multiple_choice", "npc": "Otto", "question": "Otto whispers 'Halt!' in the middle of the path. You:", "options": [{"id": "a", "text": "Stop moving"}, {"id": "b", "text": "Run faster"}, {"id": "c", "text": "Ask the price"}, {"id": "d", "text": "Eat bread"}], "correct": "a", "word_id": "de_halt", "target": "Halt!", "native": "Stop!", "npc_reaction": "Exactly. Sometimes stopping is safer than running."},
                {"kind": "multiple_choice", "npc": "Otto", "question": "Otto points to a shadow at the end of the street and whispers 'Schau!' What does he want?", "options": [{"id": "a", "text": "Look"}, {"id": "b", "text": "Run"}, {"id": "c", "text": "Sleep"}, {"id": "d", "text": "Count"}], "correct": "a", "word_id": "de_hier", "target": "Schau!", "native": "Look!", "npc_reaction": "Look first. Decide second."},
                {"kind": "multiple_choice", "npc": "Otto", "question": "A dog barks suddenly near you - loud, close. Otto shouts 'Lauf!' You:", "options": [{"id": "a", "text": "Run"}, {"id": "b", "text": "Stop and bargain"}, {"id": "c", "text": "Say 'Wie viel kostet das?'"}, {"id": "d", "text": "Ask for bread"}], "correct": "a", "word_id": "de_lauf", "target": "Lauf!", "native": "Run!", "npc_reaction": "Lauf. Your body understands it now."},
            ],
        },
    },
    {
        "section_number": 4,
        "section_type": "pratica_aplicada",
        "content": {
            "recap": {"characters": ["Otto"], "story": "Otto taught the urgent commands Lauf, Halt, and Schau. The village street keeps narrowing around you.", "now": "Apply the words to fast scenes."},
            "steps": [
                {"kind": "npc_speak", "npc": "Otto", "line": "Scene one: there is fire in a house. What do you do?"},
                {"kind": "multiple_choice", "npc": "Otto", "question": "Smoke comes from a house window. Flames are visible. What word matters first?", "options": [{"id": "a", "text": "Feuer!"}, {"id": "b", "text": "Drei Aepfel"}, {"id": "c", "text": "Gute Nacht"}, {"id": "d", "text": "Billig"}], "correct": "a", "word_id": "de_feuer", "target": "Feuer", "native": "fire", "npc_reaction": "Feuer. Say it so others move."},
                {"kind": "multiple_choice", "npc": "Otto", "question": "You are running from a threat. Your heart races, hands shake. What do you feel?", "options": [{"id": "a", "text": "Angst"}, {"id": "b", "text": "Hunger"}, {"id": "c", "text": "Durst"}, {"id": "d", "text": "Danke"}], "correct": "a", "word_id": "de_angst", "target": "Angst", "native": "fear", "npc_reaction": "Angst tells you the danger is real."},
                {"kind": "npc_speak", "npc": "Otto", "line": "Scene two: someone shouts Halt! behind you. What do you do?"},
                {"kind": "multiple_choice", "npc": "Otto", "question": "'HALT!' - a shout behind you. What do you do?", "options": [{"id": "a", "text": "Stop"}, {"id": "b", "text": "Run"}, {"id": "c", "text": "Buy"}, {"id": "d", "text": "Sleep"}], "correct": "a", "word_id": "de_halt", "target": "Halt!", "native": "Stop!", "npc_reaction": "Stop. Then check who shouted."},
                {"kind": "multiple_choice", "npc": "Otto", "question": "Otto points to the potters' fire still burning. 'Was gibt es dort?'", "options": [{"id": "a", "text": "Feuer"}, {"id": "b", "text": "Wasser"}, {"id": "c", "text": "Brot"}, {"id": "d", "text": "Blume"}], "correct": "a", "word_id": "de_feuer", "target": "Feuer", "native": "fire", "npc_reaction": "Feuer. You feel the word before you answer."},
                {"kind": "npc_speak", "npc": "Otto", "line": "The fire - viel or wenig?"},
                {"kind": "multiple_choice", "npc": "Otto", "question": "The potters' fire is enormous - two-meter flames, heat from far away. The fire is:", "options": [{"id": "a", "text": "viel"}, {"id": "b", "text": "wenig"}, {"id": "c", "text": "billig"}, {"id": "d", "text": "drei"}], "correct": "a", "word_id": "de_teuer", "target": "viel", "native": "much / a lot", "npc_reaction": "Viel. Too much to ignore."},
                {"kind": "multiple_choice", "npc": "Otto", "question": "You are afraid of something but cannot name it well. Otto asks: 'Geht es dir gut?' You answer honestly:", "options": [{"id": "a", "text": "Ich habe Angst"}, {"id": "b", "text": "Gut, danke"}, {"id": "c", "text": "Drei Muenzen"}, {"id": "d", "text": "Wie viel kostet das?"}], "correct": "a", "word_id": "de_angst", "target": "Angst", "native": "fear", "npc_reaction": "Good. Do not hide the useful word."},
                {"kind": "npc_speak", "npc": "Otto", "line": "Well done. Now to the inn. Stay close.", "translation": "Otto ends the drill and keeps moving."},
            ],
        },
    },
    {
        "section_number": 5,
        "section_type": "reforco",
        "content": {
            "recap": {"characters": ["Otto"], "story": "You practiced fire, fear, stop, run, and much/little while Otto guided you back toward the inn.", "now": "Last review before night."},
            "steps": [
                {"kind": "narrative", "text": "The candle shakes with wind from under the door. Otto does not move."},
                {"kind": "npc_speak", "npc": "Otto", "line": "Last review before sleep. I need know you have it."},
                {"kind": "multiple_choice", "npc": "Otto", "question": "Otto points at you: 'If someone asks who you are, you say...'", "options": [{"id": "a", "text": "Ich heisse [your name]"}, {"id": "b", "text": "Feuer"}, {"id": "c", "text": "Drei Aepfel"}, {"id": "d", "text": "Billig"}], "correct": "a", "word_id": "de_ich_heisse", "target": "ich heisse", "native": "my name is", "npc_reaction": "Name first. Clear voice."},
                {"kind": "multiple_choice", "npc": "Otto", "question": "Otto points at his own head. 'If someone shouts Lauf! - no thinking, you...'", "options": [{"id": "a", "text": "run"}, {"id": "b", "text": "stop forever"}, {"id": "c", "text": "buy apples"}, {"id": "d", "text": "ask the price"}], "correct": "a", "word_id": "de_lauf", "target": "Lauf!", "native": "Run!", "npc_reaction": "Lauf. Fast enough."},
                {"kind": "multiple_choice", "npc": "Otto", "question": "The candle goes out. Total dark. Your heart jumps. What do you feel?", "options": [{"id": "a", "text": "Angst"}, {"id": "b", "text": "Hunger"}, {"id": "c", "text": "Durst"}, {"id": "d", "text": "Danke"}], "correct": "a", "word_id": "de_angst", "target": "Angst", "native": "fear", "npc_reaction": "Angst. You can name it now."},
                {"kind": "npc_speak", "npc": "Otto", "line": "Good. Sleep. If problem, I shout your name."},
                {"kind": "multiple_choice", "npc": "Otto", "question": "Otto says 'if there is a problem.' Is there a problem now? Answer honestly:", "options": [{"id": "a", "text": "Nein... noch nicht"}, {"id": "b", "text": "Ja, Feuer"}, {"id": "c", "text": "Drei Muenzen"}, {"id": "d", "text": "Guten Morgen"}], "correct": "a", "word_id": "de_nein", "target": "Nein", "native": "no", "npc_reaction": "Noch nicht. That is not the same as safe."},
                {"kind": "narrative", "text": "Otto leaves one small candle by the window. You lie down without sleeping, listening to the wind and the steps outside."},
            ],
        },
    },
    {
        "section_number": 6,
        "section_type": "obstaculo",
        "content": {
            "recap": {"characters": ["Otto"], "story": "Night came with one small candle by the window. Otto told you to sleep, but the village stayed awake around you.", "now": "The watched feeling becomes a person."},
            "steps": [
                {"kind": "scene", "text": "Inn corridor. Only a thin line of moonlight from the window. A silhouette stands at the far end."},
                {"kind": "npc_speak", "npc": "Der Waechter", "line": "Ich habe dich gefunden, Fremder.", "translation": "I found you, stranger.", "is_new_npc": True, "pace": "slow"},
                {"kind": "player", "text": "Your legs want to run. But your back is near Otto's door."},
                {"kind": "multiple_choice", "npc": "Der Waechter", "question": "The man advances two steps. Your stomach drops. What do you feel?", "options": [{"id": "a", "text": "Angst"}, {"id": "b", "text": "Hunger"}, {"id": "c", "text": "Durst"}, {"id": "d", "text": "Danke"}], "correct": "a", "word_id": "de_angst", "target": "Angst", "native": "fear", "npc_reaction": "Angst. The word is true, but it is not enough.", "gated": True},
                {"kind": "scene", "text": "The guard stops. He looks at your hands. You look too. Nothing different. But he hesitates."},
                {"kind": "npc_speak", "npc": "Der Waechter", "line": "Was bist du, Fremder?", "translation": "What are you, stranger?", "pace": "slow"},
                {"kind": "narrative", "text": "You have no answer. But a word rises - not from your head. From the heat you felt watching the potters' fire earlier."},
                {"kind": "multiple_choice", "npc": "Der Waechter", "question": "The guard advances. You need something - protection, light, heat, a barrier. One word pulses in your chest. Which word?", "options": [{"id": "a", "text": "Feuer"}, {"id": "b", "text": "Apfel"}, {"id": "c", "text": "Muenze"}, {"id": "d", "text": "Brot"}], "correct": "a", "word_id": "de_feuer", "target": "Feuer", "native": "fire", "npc_reaction": "You say it. For three seconds, the corridor answers.", "gated": True},
                {"kind": "scene", "text": "Fire lasts three seconds. Then it disappears. The corridor is dark again. The guard is gone."},
                {"kind": "player", "text": "You stand there staring at your hands. Trembling."},
                {"kind": "npc_speak", "npc": "Otto", "line": "What was that?! Fremder! Are you okay?", "translation": "Otto opens the door, terrified.", "pace": "urgent"},
                {"kind": "multiple_choice", "npc": "Otto", "question": "Otto opens the door shouting. He sees the empty corridor and you shaking. 'Geht es dir gut?'", "options": [{"id": "a", "text": "Nein... ich habe Angst"}, {"id": "b", "text": "Drei Aepfel"}, {"id": "c", "text": "Wie viel kostet das?"}, {"id": "d", "text": "Guten Morgen"}], "correct": "a", "word_id": "de_angst", "target": "Angst", "native": "fear", "npc_reaction": "Otto goes pale. This is no longer only language.", "gated": True},
                {"kind": "npc_speak", "npc": "Otto", "line": "...Come in. Close door. We need talk.", "translation": "Otto's broken English comes out faster when he is afraid."},
                {"kind": "narrative", "text": "You enter Otto's room. He locks the door and stands with his back to you for a long moment. When he turns, his face is different: no longer the guide, but someone who knows the old stories were real."},
            ],
        },
    },
]

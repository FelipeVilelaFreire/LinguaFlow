# Generated split from the legacy Adventure seed catalog.
from apps.adventure.models import AdventureItem


PHASE1_ITEMS = [
    {"slug": "frisches_brot", "emoji": "🍞", "name": "Frisches Brot", "word_id": "de_brot", "item_tag": AdventureItem.TAG_COMIDA, "action": AdventureItem.ACTION_USAR, "source_character_slug": "hanna_baeckerin", "order": 1, "lore": "Warm from Hanna's oven. The first kind thing the village gives you."},
    {"slug": "apfel_vom_feld", "emoji": "🍎", "name": "Apfel vom Feld", "word_id": "de_apfel", "item_tag": AdventureItem.TAG_COMIDA, "action": AdventureItem.ACTION_USAR, "source_character_slug": "bauer_elias", "order": 2, "lore": "Small, red, and bruised on one side. Elias gives it without ceremony."},
    {"slug": "wasser_aus_dem_brunnen", "emoji": "💧", "name": "Wasser aus dem Brunnen", "word_id": "de_wasser", "item_tag": AdventureItem.TAG_BEBIDA, "action": AdventureItem.ACTION_USAR, "source_character_slug": None, "order": 3, "lore": "Cold well water with a clean mineral taste."},
    {"slug": "kupfermuenze", "emoji": "🪙", "name": "Kupfermuenze", "word_id": "de_muenze", "item_tag": AdventureItem.TAG_MONEDA, "action": AdventureItem.ACTION_ENTREGAR, "source_character_slug": "otto", "order": 4, "lore": "A small coin that has passed through many village hands."},
]


CHEST_POOL = [
    {"slug": "taschenmesser", "emoji": "🔪", "name": "Taschenmesser", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_ARMA, "lore": "A folding knife, useful for bread, rope, or sealed paper."},
    {"slug": "roggenbrot", "emoji": "🥖", "name": "Roggenbrot", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMIDA, "lore": "Dense rye bread that survives a long walk."},
    {"slug": "tonkrug", "emoji": "🏺", "name": "Tonkrug", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_BEBIDA, "lore": "A clay jug that keeps water cool."},
    {"slug": "verband", "emoji": "🩹", "name": "Sauberer Verband", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_REMEDIO, "lore": "Clean linen from Marta's shelf."},
    {"slug": "seil", "emoji": "🪢", "name": "Altes Seil", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM, "lore": "Frayed, but strong enough."},
    {"slug": "zinnbecher", "emoji": "🏺", "name": "Zinnbecher", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM, "lore": "Dented tin, polished where fingers hold it."},
    {"slug": "getrockneter_apfel", "emoji": "🍇", "name": "Getrockneter Apfel", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMIDA, "lore": "Sweet slices wrapped in paper."},
    {"slug": "hartkaese", "emoji": "🧀", "name": "Hartkaese", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMIDA, "lore": "Salty cheese that keeps through travel."},
    {"slug": "nussbeutel", "emoji": "🥜", "name": "Nussbeutel", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMIDA, "lore": "A small cloth bag of walnuts."},
    {"slug": "wasserflasche", "emoji": "🫗", "name": "Wasserflasche", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_BEBIDA, "lore": "Enough water for one tense afternoon."},
    {"slug": "bitterer_tee", "emoji": "🍵", "name": "Bitterer Tee", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_BEBIDA, "lore": "Marta says it clears the head. Otto says it tastes like bark."},
    {"slug": "wachstuch", "emoji": "🩹", "name": "Wachstuch", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM, "lore": "Keeps bread, paper, and bandages dry."},
    {"slug": "kurze_schnur", "emoji": "🪢", "name": "Kurze Schnur", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM, "lore": "Too short for escape, useful for repair."},
    {"slug": "duenne_kerze", "emoji": "🕯️", "name": "Duenne Kerze", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM, "lore": "Burns fast, but reveals ink in dark corners."},
    {"slug": "nadel_und_faden", "emoji": "🧵", "name": "Nadel und Faden", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM, "lore": "Greta says torn cloth tells too much if left open."},
    {"slug": "kreidestueck", "emoji": "🖍️", "name": "Kreidestueck", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM, "lore": "Marks stones, doors, and paths when memory fails."},
    {"slug": "kleine_muenze", "emoji": "🪙", "name": "Kleine Muenze", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_MONEDA, "lore": "Not much value, but sometimes enough to be polite."},
    {"slug": "befleckter_schein", "emoji": "📜", "name": "Befleckter Schein", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "A stained paper with an official-looking mark."},
    {"slug": "holzloeffel", "emoji": "🥄", "name": "Holzloeffel", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM, "lore": "Klara insists no traveler leaves hungry or empty-handed."},

    {"slug": "halbe_karte", "emoji": "🗺️", "name": "Halbe Karte", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "Half a map of the northern road. The missing half matters."},
    {"slug": "silbermuenze", "emoji": "🪙", "name": "Silbermuenze", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_MONEDA, "lore": "Too heavy for a simple village trade."},
    {"slug": "messingkompass", "emoji": "🧭", "name": "Messingkompass", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_COMUM, "lore": "The needle insists on north."},
    {"slug": "versiegelter_brief", "emoji": "✉️", "name": "Versiegelter Brief", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "Red wax, old paper, no sender."},
    {"slug": "glaslinse", "emoji": "🔍", "name": "Glaslinse", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "Small letters become large; small lies sometimes do too."},
    {"slug": "schluessel_ohne_tuer", "emoji": "🗝️", "name": "Schluessel ohne Tuer", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_COMUM, "lore": "It opens something. Somewhere."},
    {"slug": "lederflasche", "emoji": "🫗", "name": "Lederflasche", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_BEBIDA, "lore": "Keeps water cooler than a clay cup."},
    {"slug": "knochenwuerfel", "emoji": "🎲", "name": "Knochenwuerfel", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_COMUM, "lore": "Otto refuses to gamble with it. That says enough."},
    {"slug": "silbersporn", "emoji": "🐎", "name": "Silbersporn", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_COMUM, "lore": "Only one spur. The other may have been lost in flight."},
    {"slug": "falkenfeder", "emoji": "🪶", "name": "Falkenfeder", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "Cut for writing. A bird from roads, not kitchens."},
    {"slug": "lampenoel", "emoji": "🛢️", "name": "Lampenoel", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_COMUM, "lore": "Light for places the Vogt would prefer dark."},
    {"slug": "ledergurt", "emoji": "🔗", "name": "Ledergurt", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_COMUM, "lore": "Double stitching. Someone once hid a paper inside."},
    {"slug": "schmiedsrasiermesser", "emoji": "🗡️", "name": "Schmiedsrasiermesser", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_ARMA, "lore": "Friedrich dislikes it, but admits the edge is clean."},
    {"slug": "kaputter_rosenkranz", "emoji": "🪢", "name": "Kaputter Rosenkranz", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_COMUM, "lore": "One bead is missing."},
    {"slug": "nordzettel", "emoji": "📜", "name": "Nordzettel", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "A road name written in fading ink."},
    {"slug": "kraeuterbeutel", "emoji": "🌿", "name": "Kraeuterbeutel", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_REMEDIO, "lore": "Three pockets of dried herbs. Marta recognizes all of them."},

    {"slug": "kraeuterbuch", "emoji": "📕", "name": "Kraeuterbuch", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "Marta's notes in a tight hand. One page is missing."},
    {"slug": "alter_ring", "emoji": "💍", "name": "Alter Ring", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_COMUM, "lore": "Gold, thin, and engraved inside with a mark you nearly recognize."},
    {"slug": "zerbrochenes_medaillon", "emoji": "🥇", "name": "Zerbrochenes Medaillon", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_COMUM, "lore": "Half of a token. It was divided on purpose."},
    {"slug": "martas_kraut", "emoji": "🌿", "name": "Martas Kraut", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_REMEDIO, "lore": "Bitter leaves wrapped in dark cloth. They calm more than fever."},
    {"slug": "zeremoniendolch", "emoji": "🗡️", "name": "Zeremoniendolch", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_ARMA, "lore": "Curved blade, old sign. More oath than weapon."},
    {"slug": "stehende_uhr", "emoji": "⏱️", "name": "Stehende Uhr", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_COMUM, "lore": "Stopped at one exact hour."},
    {"slug": "volle_karte", "emoji": "🗺️", "name": "Volle Karte", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "The northern road in full, with one place left unnamed."},
    {"slug": "dunkle_phiole", "emoji": "🧪", "name": "Dunkle Phiole", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_REMEDIO, "lore": "No label. Marta knows what it is and says nothing."},
    {"slug": "handspiegel", "emoji": "🪞", "name": "Handspiegel", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_COMUM, "lore": "For a second the face inside seems to remember more than you do."},
    {"slug": "knochenamulett", "emoji": "🦴", "name": "Knochenamulett", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_COMUM, "lore": "The Seekers gave these to people who went too far."},
    {"slug": "verbranntes_register", "emoji": "📕", "name": "Verbranntes Register", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "A book of names, burned exactly where the answer should be."},

    {"slug": "alter_goldgulden", "emoji": "🏅", "name": "Alter Goldgulden", "rarity": AdventureItem.RARITY_LENDARIO, "tag": AdventureItem.TAG_MONEDA, "lore": "Gold from a village that is no longer on any map."},
    {"slug": "schwarzer_schluessel", "emoji": "🗝️", "name": "Schwarzer Schluessel", "rarity": AdventureItem.RARITY_LENDARIO, "tag": AdventureItem.TAG_COMUM, "lore": "Black iron. No rust. It waits for a final door."},
]


DEGRADED = [
    {"slug": "trockenes_brot", "emoji": "🥖", "name": "Trockenes Brot", "of": "frisches_brot", "lore": "Temporary fallback bread. It leaves when you master Brot."},
    {"slug": "schales_wasser", "emoji": "💧", "name": "Schales Wasser", "of": "wasser_aus_dem_brunnen", "lore": "Water that helps, but does not satisfy."},
    {"slug": "weicher_apfel", "emoji": "🍎", "name": "Weicher Apfel", "of": "apfel_vom_feld", "lore": "Bruised fruit for a word still not stable."},
]


CHEST_PHASES = {
    phase_num: (
        AdventureItem.RARITY_LENDARIO
        if phase_num == 25
        else AdventureItem.RARITY_EPICO
        if phase_num % 5 == 0
        else AdventureItem.RARITY_COMUM
    )
    for phase_num in range(1, 26)
}


BOSS_REWARDS = [
    {"slug": "siegel_des_dorfes", "emoji": "🛡️", "name": "Siegel des Dorfes", "rarity": AdventureItem.RARITY_LENDARIO, "action": AdventureItem.ACTION_EXAMINAR, "item_tag": AdventureItem.TAG_DOCUMENTO, "word_id": "de_siegel", "order": 25, "lore": "The Vogt's seal in red wax. Proof that the village has no legal hold over you now."},
    {"slug": "brief_fragment_2", "emoji": "📜", "name": "Brief Fragment 2", "rarity": AdventureItem.RARITY_LENDARIO, "action": AdventureItem.ACTION_EXAMINAR, "item_tag": AdventureItem.TAG_DOCUMENTO, "word_id": "de_bruder", "order": 26, "lore": "The second word on the old letter clears: BRUDER. You have a brother somewhere north."},
]

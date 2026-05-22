# Generated split from the legacy Adventure seed catalog.
from apps.adventure.models import AdventureItem


PHASE1_ITEMS = [
    {"slug": "pane_fresco", "emoji": "🥖", "name": "Pane Fresco", "word_id": "it_pane", "item_tag": AdventureItem.TAG_COMIDA, "action": AdventureItem.ACTION_USAR, "source_character_slug": "giulia_fornaia", "order": 1, "lore": "Quente do forno de Giulia. Primeiro gesto gentil do borgo."},
    {"slug": "mela_del_campo", "emoji": "??", "name": "Mela del Campo", "word_id": "it_mela", "item_tag": AdventureItem.TAG_COMIDA, "action": AdventureItem.ACTION_USAR, "source_character_slug": "antonio_contadino", "order": 2, "lore": "Pequena e doce, dada por Antonio sem explicacao."},
    {"slug": "acqua_del_pozzo", "emoji": "💧", "name": "Acqua del Pozzo", "word_id": "it_acqua", "item_tag": AdventureItem.TAG_BEBIDA, "action": AdventureItem.ACTION_USAR, "source_character_slug": None, "order": 3, "lore": "Agua fria do poco da piazza."},
    {"slug": "moneta_di_rame", "emoji": "🪙", "name": "Moneta di Rame", "word_id": "it_moneta", "item_tag": AdventureItem.TAG_MONEDA, "action": AdventureItem.ACTION_ENTREGAR, "source_character_slug": "nico", "order": 4, "lore": "Moeda pequena, gasta por muitas maos."},
]


CHEST_POOL = [
    {"slug": "coltello_tascabile", "emoji": "knife", "name": "Coltello Tascabile", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_ARMA, "lore": "Serve para pao, corda ou carta selada."},
    {"slug": "focaccia_avvolta", "emoji": "bread", "name": "Focaccia Avvolta", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMIDA, "lore": "Fria, mas sustenta."},
    {"slug": "brocca_d_acqua", "emoji": "water", "name": "Brocca d'Acqua", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_BEBIDA, "lore": "Barro frio por dentro."},
    {"slug": "bende_pulite", "emoji": "bandage", "name": "Bende Pulite", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_REMEDIO, "lore": "Linho fervido de Lucia."},
    {"slug": "mela_secca", "emoji": "apple", "name": "Mela Secca", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMIDA, "lore": "Fatia doce, boa para uma caminhada curta."},
    {"slug": "formaggio_duro", "emoji": "cheese", "name": "Formaggio Duro", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMIDA, "lore": "Queijo salgado que aguenta dias dentro da mochila."},
    {"slug": "noci_del_borgo", "emoji": "nuts", "name": "Noci del Borgo", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMIDA, "lore": "Um punhado de nozes embrulhado em pano simples."},
    {"slug": "fiaschetta_d_acqua", "emoji": "canteen", "name": "Fiaschetta d'Acqua", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_BEBIDA, "lore": "Pequena, mas suficiente para atravessar a tarde."},
    {"slug": "tisana_amara", "emoji": "tea", "name": "Tisana Amara", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_BEBIDA, "lore": "Bebida amarga que Lucia recomenda quando a cabeca pesa."},
    {"slug": "panno_cerato", "emoji": "cloth", "name": "Panno Cerato", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM, "lore": "Pano encerado para proteger papel, pao ou ferida."},
    {"slug": "corda_corta", "emoji": "rope", "name": "Corda Corta", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM, "lore": "Curta demais para fuga, util o bastante para improviso."},
    {"slug": "candela_sottile", "emoji": "candle", "name": "Candela Sottile", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM, "lore": "Queima rapido, mas revela letras pequenas."},
    {"slug": "ago_e_filo", "emoji": "needle", "name": "Ago e Filo", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM, "lore": "Bianca diz que roupa rasgada tambem conta historia."},
    {"slug": "gesso_bianco", "emoji": "chalk", "name": "Gesso Bianco", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM, "lore": "Marca portas, pedras e caminhos quando a memoria falha."},
    {"slug": "moneta_piccola", "emoji": "coin", "name": "Moneta Piccola", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_MONEDA, "lore": "Pouco valor, mas suficiente para uma gentileza."},
    {"slug": "permesso_macchiato", "emoji": "paper", "name": "Permesso Macchiato", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "Papel antigo com carimbo borrado. Nao vale muito, mas parece oficial."},
    {"slug": "cucchiaio_di_legno", "emoji": "spoon", "name": "Cucchiaio di Legno", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM, "lore": "De cozinha pobre. Donna Elena nao deixa ninguem sair sem um."},
    {"slug": "sacchetto_di_sale", "emoji": "salt", "name": "Sacchetto di Sale", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMIDA, "lore": "Sal grosso. Conserva comida e acorda feridas."},
    {"slug": "unguento_semplice", "emoji": "salve", "name": "Unguento Semplice", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_REMEDIO, "lore": "Pasta clara de cheiro forte. Lucia nao explica a receita."},
    {"slug": "mezza_mappa", "emoji": "map", "name": "Mezza Mappa", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "Mostra a estrada norte. Falta a metade importante."},
    {"slug": "moneta_d_argento", "emoji": "silver", "name": "Moneta d'Argento", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_MONEDA, "lore": "Pesada demais para compra comum."},
    {"slug": "lettera_sigillata", "emoji": "letter", "name": "Lettera Sigillata", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "Cera vermelha, sinal partido. Nao veio para voce, mas acabou na sua mao."},
    {"slug": "bussola_di_ottone", "emoji": "compass", "name": "Bussola di Ottone", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_COMUM, "lore": "Aponta sempre para o norte, como se insistisse no proximo caminho."},
    {"slug": "lente_di_vetro", "emoji": "lens", "name": "Lente di Vetro", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "Aumenta letras pequenas e suspeitas grandes."},
    {"slug": "chiave_senza_porta", "emoji": "key", "name": "Chiave Senza Porta", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_COMUM, "lore": "Abre alguma coisa. O problema e descobrir onde."},
    {"slug": "otre_di_cuoio", "emoji": "waterskin", "name": "Otre di Cuoio", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_BEBIDA, "lore": "Couro bem tratado. Mantem a agua fresca por mais tempo."},
    {"slug": "dado_d_osso", "emoji": "die", "name": "Dado d'Osso", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_COMUM, "lore": "Pontos gastos. Nico diz que nunca se deve confiar em dado perfeito."},
    {"slug": "sprone_d_argento", "emoji": "spur", "name": "Sprone d'Argento", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_COMUM, "lore": "So um. Quem perdeu o outro talvez tenha caido fugindo."},
    {"slug": "piuma_di_falco", "emoji": "feather", "name": "Piuma di Falco", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "Cortada para escrever. Ave de estrada, nao de cozinha."},
    {"slug": "olio_da_lampada", "emoji": "oil", "name": "Olio da Lampada", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_COMUM, "lore": "Acende luz quando o borgo prefere sombra."},
    {"slug": "cintura_di_cuoio", "emoji": "belt", "name": "Cintura di Cuoio", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_COMUM, "lore": "Fivela pesada, costura dupla. Alguem ja escondeu papel nela."},
    {"slug": "rasoio_del_fabbro", "emoji": "razor", "name": "Rasoio del Fabbro", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_ARMA, "lore": "Pietro nao gosta dele, mas admite que corta limpo."},
    {"slug": "rosario_rotto", "emoji": "rosary", "name": "Rosario Rotto", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_COMUM, "lore": "Falta uma conta. Talvez alguem tenha rezado contando errado."},
    {"slug": "cartiglio_del_nord", "emoji": "scroll", "name": "Cartiglio del Nord", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "Um nome de estrada, escrito com tinta que quase sumiu."},
    {"slug": "borsa_di_erbe", "emoji": "herbs", "name": "Borsa di Erbe", "rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_REMEDIO, "lore": "Ervas secas separadas em tres bolsos. Lucia reconhece todas."},
    {"slug": "libro_d_erbe", "emoji": "book", "name": "Libro d'Erbe", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "Notas de Lucia, uma pagina arrancada."},
    {"slug": "anello_vecchio", "emoji": "ring", "name": "Anello Vecchio", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_COMUM, "lore": "Ouro fino com sinal gravado por dentro."},
    {"slug": "erba_di_lucia", "emoji": "herb", "name": "Erba di Lucia", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_REMEDIO, "lore": "Folhas amargas, guardadas por Lucia em tecido escuro. Acalma mais do que deveria."},
    {"slug": "medaglione_spezzato", "emoji": "medallion", "name": "Medaglione Spezzato", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_COMUM, "lore": "Metade de um medalhao. A outra metade importa demais para ter sido perdida."},
    {"slug": "pugnale_cerimoniale", "emoji": "dagger", "name": "Pugnale Cerimoniale", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_ARMA, "lore": "Lamina curva com sinal antigo. Mais juramento que arma."},
    {"slug": "orologio_fermo", "emoji": "watch", "name": "Orologio Fermo", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_COMUM, "lore": "Parou numa hora precisa. Relogios nao escolhem parar sozinhos."},
    {"slug": "mappa_completa", "emoji": "full-map", "name": "Mappa Completa", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "Mostra a estrada norte inteira, incluindo um ponto sem nome."},
    {"slug": "fiala_scura", "emoji": "vial", "name": "Fiala Scura", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_REMEDIO, "lore": "Vidro escuro, sem rotulo. Lucia sabe o que e e nao comenta."},
    {"slug": "specchio_da_mano", "emoji": "mirror", "name": "Specchio da Mano", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_COMUM, "lore": "Por um segundo, o rosto refletido parece lembrar mais que voce."},
    {"slug": "amuleto_d_osso", "emoji": "bone", "name": "Amuleto d'Osso", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_COMUM, "lore": "Osso polido. Os Buscatori davam isso a quem ia longe demais."},
    {"slug": "registro_bruciato", "emoji": "registry", "name": "Registro Bruciato", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_DOCUMENTO, "lore": "Livro de nomes com uma pagina queimada exatamente onde deveria haver resposta."},
    {"slug": "ducato_antico", "emoji": "gold", "name": "Ducato Antico", "rarity": AdventureItem.RARITY_LENDARIO, "tag": AdventureItem.TAG_MONEDA, "lore": "Ouro de um borgo que nao aparece mais no mapa."},
    {"slug": "chiave_maestra", "emoji": "master-key", "name": "Chiave Maestra", "rarity": AdventureItem.RARITY_LENDARIO, "tag": AdventureItem.TAG_COMUM, "lore": "Ferro negro, sem ferrugem. Dizem que abre a ultima porta."},
]


DEGRADED = [
    {"slug": "pane_secco", "emoji": "🥖", "name": "Pane Secco", "of": "pane_fresco", "lore": "Versao temporaria ate dominar pane."},
    {"slug": "acqua_stantia", "emoji": "💧", "name": "Acqua Stantia", "of": "acqua_del_pozzo", "lore": "Ajuda, mas nao satisfaz."},
    {"slug": "mela_ammaccata", "emoji": "??", "name": "Mela Ammaccata", "of": "mela_del_campo", "lore": "Fruta machucada para uma palavra instavel."},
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
    {"slug": "sigillo_del_borgo", "emoji": "🛡️", "name": "Sigillo del Borgo", "rarity": AdventureItem.RARITY_LENDARIO, "action": AdventureItem.ACTION_EXAMINAR, "item_tag": AdventureItem.TAG_DOCUMENTO, "word_id": "it_sigillo", "order": 25, "lore": "O selo do Podesta em cera vermelha."},
    {"slug": "frammento_lettera_2", "emoji": "📜", "name": "Frammento 2 della Lettera", "rarity": AdventureItem.RARITY_LENDARIO, "action": AdventureItem.ACTION_EXAMINAR, "item_tag": AdventureItem.TAG_DOCUMENTO, "word_id": "it_fratello", "order": 26, "lore": "A segunda palavra aparece: FRATELLO."},
]

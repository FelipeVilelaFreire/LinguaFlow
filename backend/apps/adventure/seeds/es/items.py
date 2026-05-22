# Generated split from the legacy Adventure seed catalog.
from apps.adventure.models import AdventureItem


PHASE1_ITEMS = [
    {
        "slug": "pan_fresco",
        "emoji": "🍞",
        "name": "Pan Fresco",
        "lore": (
            "Quente, ainda saindo do forno de barro. Uma senhora de avental "
            "empoeirado te entregou um pedaço quando você passava pela porta "
            "de adobe dela. 'Para el camino, forastero.' Ela não pediu nada "
            "em troca — só sorriu e voltou pra dentro."
        ),
        "source_character_slug": "rosa_panadera",
        "word_id": "es_gracias",
        "item_tag": AdventureItem.TAG_COMIDA,
        "action":   AdventureItem.ACTION_USAR,
        "order": 1,
    },
    {
        "slug": "manzana_del_campo",
        "emoji": "🍎",
        "name": "Manzana del Campo",
        "lore": (
            "Don Miguel arrancou esta manzana da árvore atrás da casa dele e "
            "te passou sem cerimônia. Pequena, vermelha, com gosto de fruta "
            "de verdade. 'El campesino siempre tiene algo en el bolsillo, ¿eh?'"
        ),
        "source_character_slug": "don_miguel",
        "word_id": "es_manzana",
        "item_tag": AdventureItem.TAG_COMIDA,
        "action":   AdventureItem.ACTION_USAR,
        "order": 2,
    },
    {
        "slug": "agua_del_pozo",
        "emoji": "💧",
        "name": "Agua del Pozo",
        "lore": (
            "Você bebeu da água do poço da plaza central. Fria, com gosto leve "
            "de pedra molhada. Don Miguel acenou enquanto você bebia: 'El agua "
            "de este pozo es buena. Aquí no te enfermarás, forastero.'"
        ),
        "source_character_slug": None,
        "word_id": "es_agua",
        "item_tag": AdventureItem.TAG_BEBIDA,
        "action":   AdventureItem.ACTION_USAR,
        "order": 3,
    },
    {
        "slug": "moneda_de_cobre",
        "emoji": "🪙",
        "name": "Moneda de Cobre",
        "lore": (
            "Don Miguel te entregou esta moeda velha antes de você seguir caminho. "
            "'Quédatela. Te trae suerte en este pueblo.' Pequena, manchada de "
            "verde nas bordas, parece ter passado por muitas mãos antes da sua."
        ),
        "source_character_slug": "don_miguel",
        "word_id": "",
        "item_tag": AdventureItem.TAG_MONEDA,
        "action":   AdventureItem.ACTION_ENTREGAR,
        "order": 4,
    },
]


CHEST_POOL = [
    # ── COMUNS (~19) — caem pra todo mundo, sem filtro de maestria ───
    {"slug": "navaja_simple",     "emoji": "🔪", "name": "Navaja Simple",     "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_ARMA,    "lore": "Pequena, gasta nas dobradiças. Útil pra cortar pão, descascar fruta — ou abrir uma carta selada."},
    {"slug": "vino_de_la_casa",   "emoji": "🍷", "name": "Vino de la Casa",   "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_BEBIDA,  "lore": "Tinto jovem, ácido. A taverna da plaza serve em copos sem marca."},
    {"slug": "tortilla_envuelta", "emoji": "🌯", "name": "Tortilla Envuelta", "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMIDA,  "lore": "Embrulhada num pano sujo. Fria agora, mas enche."},
    {"slug": "queso_curado",      "emoji": "🧀", "name": "Queso Curado",      "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMIDA,  "lore": "Duro, salgado, com cheiro forte. Carmen guarda numa caixa de madeira. Dura semanas."},
    {"slug": "jarra_de_agua",     "emoji": "🏺", "name": "Jarra de Agua",     "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_BEBIDA,  "lore": "Barro cozido, fresca por dentro. A água do poço de San Cristóbal mantém o gosto de pedra molhada."},
    {"slug": "palo_de_caminar",   "emoji": "🦯", "name": "Palo de Caminar",   "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_ARMA,    "lore": "Galho de oliveira lixado liso pelo uso. Serve pra apoiar o passo — ou pra afastar um cão bravo."},
    {"slug": "pan_de_centeno",    "emoji": "🥖", "name": "Pan de Centeno",    "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMIDA,  "lore": "Pão escuro, denso. Rosa faz só às quartas. Aguenta a viagem melhor que o pão branco."},
    {"slug": "moneda_de_hierro",  "emoji": "🪙", "name": "Moneda de Hierro",  "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_MONEDA,  "lore": "Vale pouco — mas vale. Suficiente pra comprar o silêncio de um guarda jovem."},
    {"slug": "vendas_limpias",    "emoji": "🩹", "name": "Vendas Limpias",    "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_REMEDIO, "lore": "Tiras de linho fervidas. María sempre carrega — feridas no pueblo não esperam."},
    {"slug": "cuerda_gastada",    "emoji": "🪢", "name": "Cuerda Gastada",    "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM,   "lore": "Três braças de corda de cânhamo. Desfia nas pontas, mas aguenta o peso de um homem."},
    {"slug": "vela_de_sebo",      "emoji": "🕯️", "name": "Vela de Sebo",      "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM,   "lore": "Cheira a gordura queimada. Mas no escuro do pueblo à noite, qualquer luz é luz."},
    {"slug": "cuchara_de_palo",   "emoji": "🥄", "name": "Cuchara de Palo",   "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM,   "lore": "Talhada à faca por algum campesino entediado. Funciona."},
    {"slug": "sombrero_de_paja",  "emoji": "👒", "name": "Sombrero de Paja",  "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM,   "lore": "Aba larga, palha trançada. O sol de San Cristóbal não perdoa quem anda de cabeça nua."},
    {"slug": "manta_remendada",   "emoji": "🧶", "name": "Manta Remendada",   "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM,   "lore": "Lã grossa, três remendos de cores diferentes. As noites do pueblo são frias mais cedo do que se espera."},
    {"slug": "sal_en_papel",      "emoji": "🧂", "name": "Sal en Papel",      "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMIDA,  "lore": "Um punhado de sal dobrado num papel encerado. No pueblo, sal ainda é moeda de troca."},
    {"slug": "higos_secos",       "emoji": "🫐", "name": "Higos Secos",       "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMIDA,  "lore": "Doces, pegajosos, num saquinho de pano. Energia rápida pra quem caminha."},
    {"slug": "aguja_e_hilo",      "emoji": "🧵", "name": "Aguja e Hilo",      "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM,   "lore": "Agulha de osso, novelo pequeno. Carmen diria: 'quem sabe costurar nunca anda roto.'"},
    {"slug": "pedernal",          "emoji": "🪨", "name": "Pedernal",          "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMUM,   "lore": "Pedra de fazer fogo. Ironia — você faz fogo de outro jeito agora. Mas guarda mesmo assim."},
    {"slug": "fruta_seca",        "emoji": "🍇", "name": "Fruta Seca",        "rarity": AdventureItem.RARITY_COMUM, "tag": AdventureItem.TAG_COMIDA,  "lore": "Uvas passas e damascos secos misturados. Don Miguel diz que é comida de quem anda longe."},

    # ── RAROS (~15) — word-linked só pra quem domina a palavra ──────
    {"slug": "mapa_rasgado",      "emoji": "🗺️", "name": "Mapa Rasgado",      "rarity": AdventureItem.RARITY_RARO,  "tag": AdventureItem.TAG_DOCUMENTO,"lore": "Metade. Mostra caminhos pelo norte do pueblo. A outra metade falta — alguém a guarda."},
    {"slug": "carta_sellada",     "emoji": "✉️", "name": "Carta Sellada",     "rarity": AdventureItem.RARITY_RARO,  "tag": AdventureItem.TAG_DOCUMENTO,"lore": "Cera vermelha, símbolo de sol partido. Não tua — mas terminou na sua mão."},
    {"slug": "moneda_de_plata",   "emoji": "🪙", "name": "Moneda de Plata",   "rarity": AdventureItem.RARITY_RARO,  "tag": AdventureItem.TAG_MONEDA,  "lore": "Pesada. Imagem gasta — um rosto que ninguém do pueblo reconhece."},
    {"slug": "cuchillo_de_caza",  "emoji": "🗡️", "name": "Cuchillo de Caza",  "rarity": AdventureItem.RARITY_RARO,  "tag": AdventureItem.TAG_ARMA,    "lore": "Lâmina longa, cabo de osso. Eduardo forjou anos atrás — passou de mão em mão até a sua."},
    {"slug": "frasco_de_tinta",   "emoji": "🖋️", "name": "Frasco de Tinta",   "rarity": AdventureItem.RARITY_RARO,  "tag": AdventureItem.TAG_DOCUMENTO,"lore": "Tinta de nogueira. Quem tem tinta pode escrever — e quem escreve, no pueblo, tem poder."},
    {"slug": "brujula_de_laton",  "emoji": "🧭", "name": "Brújula de Latón",  "rarity": AdventureItem.RARITY_RARO,  "tag": AdventureItem.TAG_COMUM,   "lore": "Aponta o norte com teimosia. O norte — pra onde Carmen disse que você tem que ir."},
    {"slug": "lente_de_aumento",  "emoji": "🔍", "name": "Lente de Aumento",  "rarity": AdventureItem.RARITY_RARO,  "tag": AdventureItem.TAG_DOCUMENTO,"lore": "Vidro polido com moldura de cobre. Faz palavras pequenas ficarem grandes — útil pra cartas que não querem ser lidas."},
    {"slug": "llave_sin_puerta",  "emoji": "🗝️", "name": "Llave sin Puerta",  "rarity": AdventureItem.RARITY_RARO,  "tag": AdventureItem.TAG_COMUM,   "lore": "Ferro velho, dentes intactos. Abre alguma porta — em algum lugar. Você ainda não sabe qual."},
    {"slug": "cantimplora_cuero", "emoji": "🫗", "name": "Cantimplora de Cuero","rarity": AdventureItem.RARITY_RARO, "tag": AdventureItem.TAG_BEBIDA,  "lore": "Couro curtido, rolha de madeira. Mantém a água fresca um dia inteiro de caminhada."},
    {"slug": "dado_de_hueso",     "emoji": "🎲", "name": "Dado de Hueso",     "rarity": AdventureItem.RARITY_RARO,  "tag": AdventureItem.TAG_COMUM,   "lore": "Marfim amarelado, pontos gastos. Rodrigo apostaria nele sem pensar. Você ainda não conhece Rodrigo."},
    {"slug": "espuela_de_plata",  "emoji": "🐎", "name": "Espuela de Plata",  "rarity": AdventureItem.RARITY_RARO,  "tag": AdventureItem.TAG_COMUM,   "lore": "Só uma — a outra se perdeu. Prata de verdade. Quem usava isso montava bem."},
    {"slug": "pluma_de_halcon",   "emoji": "🪶", "name": "Pluma de Halcón",   "rarity": AdventureItem.RARITY_RARO,  "tag": AdventureItem.TAG_DOCUMENTO,"lore": "Pena longa, ponta cortada pra escrever. Halcão não é ave de pueblo — veio de fora, como você."},
    {"slug": "frasco_de_aceite",  "emoji": "🛢️", "name": "Frasco de Aceite",  "rarity": AdventureItem.RARITY_RARO,  "tag": AdventureItem.TAG_COMUM,   "lore": "Azeite de oliva puro. Acende lamparinas, frita comida, cura couro. No pueblo, vale ouro líquido."},
    {"slug": "cinturon_de_cuero", "emoji": "🔗", "name": "Cinturón de Cuero", "rarity": AdventureItem.RARITY_RARO,  "tag": AdventureItem.TAG_COMUM,   "lore": "Largo, fivela de bronze. Tem um corte fino por dentro — alguém escondia algo aqui."},
    {"slug": "navaja_del_herrero","emoji": "🔪", "name": "Navaja del Herrero","rarity": AdventureItem.RARITY_RARO,  "tag": AdventureItem.TAG_ARMA,    "lore": "Eduardo fez. Aço dobrado sete vezes. Corta o que a navaja simples não corta."},

    # ── ÉPICOS (~10) — word-linked só pra quem domina a palavra ─────
    {"slug": "hierba_de_maria",   "emoji": "🌿", "name": "Hierba de María",   "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_REMEDIO, "lore": "Folhas amargas que María seca no fundo da casa de hóspedes. Tira febre — talvez tire outras coisas também."},
    {"slug": "anillo_viejo",      "emoji": "💍", "name": "Anillo Viejo",      "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_COMUM,   "lore": "Ouro fino, gravação interna ilegível. Encontrado no chão da casa de Don Miguel sob uma tábua solta."},
    {"slug": "medallon_partido",  "emoji": "🥇", "name": "Medallón Partido",  "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_COMUM,   "lore": "Metade de um medalhão de bronze. O corte não é acidente — alguém partiu de propósito, pra que duas pessoas guardassem cada metade."},
    {"slug": "libro_de_hierbas",  "emoji": "📕", "name": "Libro de Hierbas",  "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_DOCUMENTO,"lore": "Caderno de couro com desenhos de plantas e notas numa letra apertada. A última página foi arrancada."},
    {"slug": "daga_ceremonial",   "emoji": "🗡️", "name": "Daga Ceremonial",   "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_ARMA,    "lore": "Lâmina curva, símbolo do sol partido gravado no cabo. A marca dos Buscadores. Não é arma de matar — é arma de jurar."},
    {"slug": "reloj_de_bolsillo", "emoji": "⏱️", "name": "Reloj de Bolsillo", "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_COMUM,   "lore": "Parou às 3h47. Ninguém sabe de que dia. Mas alguém parou de propósito — relógios não escolhem a hora de morrer."},
    {"slug": "mapa_completo",     "emoji": "🗺️", "name": "Mapa Completo",     "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_DOCUMENTO,"lore": "O mapa inteiro do norte — não a metade rasgada. Mostra um caminho marcado a tinta vermelha até um ponto sem nome."},
    {"slug": "frasco_de_veneno",  "emoji": "☠️", "name": "Frasco de Veneno",  "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_REMEDIO, "lore": "Vidro escuro, rótulo em branco. María sabe o que é. María sabe que você o tem. Nenhum dos dois comenta."},
    {"slug": "espejo_de_mano",    "emoji": "🪞", "name": "Espejo de Mano",    "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_COMUM,   "lore": "Prata fosca, moldura entalhada. Você olha — e por um segundo o rosto não parece o seu. Depois parece de novo."},
    {"slug": "amuleto_de_hueso",  "emoji": "🦴", "name": "Amuleto de Hueso",  "rarity": AdventureItem.RARITY_EPICO, "tag": AdventureItem.TAG_COMUM,   "lore": "Osso polido amarrado num cordão. Os Buscadores davam a quem ia 'longe demais'. Pesa mais do que devia."},

    # ── LENDÁRIOS DE POOL (~2) — só caem em baú alto, e raramente ────
    {"slug": "moneda_de_oro_antiguo","emoji": "🏅", "name": "Moneda de Oro Antiguo","rarity": AdventureItem.RARITY_LENDARIO, "tag": AdventureItem.TAG_MONEDA, "lore": "Ouro puro. A imagem é de um pueblo que não existe mais. No verso, em letra antiga: o mesmo sol partido da carta."},
    {"slug": "llave_maestra",     "emoji": "🗝️", "name": "Llave Maestra",     "rarity": AdventureItem.RARITY_LENDARIO, "tag": AdventureItem.TAG_COMUM,  "lore": "Ferro negro, sem ferrugem apesar dos anos. Os Buscadores diziam que abria 'a última porta'. Ninguém explicava qual."},
]


DEGRADED = [
    {"slug": "mendrugo_seco",       "emoji": "🥖", "name": "Mendrugo Seco",       "of": "pan_fresco",     "lore": "Pão velho, duro. Versão temporária — sai da mochila quando você dominar 'pan'."},
    {"slug": "agua_estancada",      "emoji": "💧", "name": "Agua Estancada",      "of": "agua_del_pozo",  "lore": "Tirada de uma poça que ficou da chuva. Mata a sede mas não satisfaz."},
    {"slug": "manzana_machucada",   "emoji": "🍎", "name": "Manzana Machucada",   "of": "manzana_del_campo", "lore": "Caiu do pé sozinha. Marrom de um lado. Ainda alimenta."},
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
    {
        "slug": "sello_del_pueblo",
        "emoji": "🛡️",
        "name": "Sello del Pueblo",
        "lore": (
            "Impresso em cera vermelha no papel do seu pase. Carmen "
            "fez o Alcalde recuar com três frases. Você ganhou o "
            "direito de ficar em San Cristóbal — sem prazo, sem "
            "condição. Provou ao pueblo que sobreviveu às regras dele."
        ),
        "rarity":   AdventureItem.RARITY_LENDARIO,
        "action":   AdventureItem.ACTION_EXAMINAR,
        "item_tag": AdventureItem.TAG_DOCUMENTO,
        "word_id":  "es_sello",
        "order":    25,
    },
    {
        "slug": "carta_fragmento_2",
        "emoji": "📜",
        "name": "Fragmento 2 de la Carta",
        "lore": (
            "Depois do juicio, a segunda palavra da carta de Valentina "
            "ficou legível: *'Hermano.'*\n\n"
            "Você sabe que tem um irmão mais velho. Não sabe onde. "
            "Não sabe se está vivo. Mas agora — a palavra existe."
        ),
        "rarity":   AdventureItem.RARITY_LENDARIO,
        "action":   AdventureItem.ACTION_EXAMINAR,
        "item_tag": AdventureItem.TAG_DOCUMENTO,
        "word_id":  "es_hermano",
        "order":    26,
    },
]

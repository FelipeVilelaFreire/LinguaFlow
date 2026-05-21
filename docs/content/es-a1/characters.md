# Talkly A1 — Bíblia de Personagens

> Este documento detalha todos os personagens do grupo principal e figuras-chave da série A1.
> Os nomes entre parênteses são os equivalentes ES. Cada idioma tem seus próprios nomes — os papéis são universais.

---

## Como ler este documento

- **Importância:** papel no arco central da série (5 = indispensável para a história)
- **Frequência:** em quais temporadas o personagem aparece ativamente
- **Amizade com o protagonista:** nível de confiança e vínculo emocional do protagonista *com* esse personagem
- **Especialidade:** o que esse personagem traz de único ao grupo

---

## O Grupo — Os 6 Companheiros

---

## Contrato para seed, API e modal

Todo personagem oficial que aparecer no banco precisa ter um perfil proprio no seed. O modal de personagem deve ler esses campos do personagem, sem repetir a fala como descricao.

| Campo | Regra |
|-------|-------|
| `name` | Nome exibido ao jogador. |
| `role` | Papel curto do personagem, como `Campesino`, `Panadera`, `Vigilante`. |
| `description` | Descricao curta, em terceira pessoa, sempre na lingua de origem do capitulo. No A1 espanhol, escrever em espanhol. |
| `quote` | Frase curta do personagem. Pode ser divertida ou marcante, mas nao substitui a descricao. |
| `lang_bridge` | `true` apenas para personagem que ajuda o jogador atravessando idiomas. |
| `first_phase` | Primeira fase em que o personagem fica oficialmente disponivel no elenco. |

Descricoes canonicas para seed/modal em ES A1:

| Personagem | Role | description |
|------------|------|-------------|
| Don Miguel el Campesino | Campesino | Un campesino mayor de San Cristobal. Habla despacio, observa antes de actuar y guia al forastero con paciencia. |
| Miguel el Campesino | Campesino | Un joven del pueblo, leal e irreverente. Conoce cada calle, cada favor pendiente y cada atajo de San Cristobal. |
| Rosa la Panadera | Panadera | La panadera del pueblo. Calida, rapida y sonriente, aparece con harina en las manos y pan recien hecho. |
| Ernesto | Lenador | Un lenador viejo y reservado. Habla poco, mira el rio como si guardara secretos y entrega ayuda sin explicar demasiado. |
| El Mercader | Mercader | Un vendedor atento y calculador. Sonrie mientras cuenta monedas, frutas y silencios ajenos en el mercado. |
| El Vigilante del Mercado | Vigilante | El guardia del mercado. Vigila puertas, pases y movimientos sospechosos con una severidad dificil de ignorar. |
| Senora Carmen | Vecina | Una vecina atenta del pueblo. Conoce a todos, recuerda cada gesto y defiende las pequenas reglas de la convivencia. |
| Sofia | Companera | Una aliada curiosa y electrica, lista para unir pistas, personas y palabras que parecen lejanas. |
| Maria | Curandera | Una curandera sabia y protectora en la superficie, con una paciencia peligrosa y un plan que avanza en silencio. |
| Catalina | Portadora | Una joven observadora ligada al mismo misterio del protagonista. Su memoria perdida la vuelve objetivo y clave de la historia. |
| Rodrigo | Mercader | Un negociador de sonrisa facil e intenciones menos simples, siempre cerca de informacion, objetos y oportunidad. |
| James | Otro Forastero | El otro forastero. Entiende mas sobre La Palabra Viva de lo que aparenta y cambia el eje de la jornada. |
| Valentina | Guardiana | Una figura envuelta en senales y presagios, ligada a verdades que la carta revela solo cuando el protagonista esta listo. |

Quando um personagem desta tabela entrar em um seed de temporada/fase, o seed deve copiar a descricao canonica para o campo `description` do `AdventureCharacter`.

---

### 1. Protagonista

| Campo | Valor |
|-------|-------|
| **Idade** | 20 anos |
| **Importância** | ★★★★★ |
| **Frequência** | T1 → T5 (toda a série) |
| **Especialidade** | La Palabra Viva — o único com o dom ativo e as técnicas completas |

**Personalidade:** adaptável, intuitivo, carrega uma calma estranha para alguém sem memória — como se o corpo soubesse coisas que a mente esqueceu. Não é herói por escolha; é herói por circunstância.

**O que ele não sabe:**
- Que tem um irmão mais velho
- Que esse irmão cometeu o crime que colocou todo mundo contra ele
- Que as técnicas que domina foram roubadas da família de María
- Que María sabe tudo isso desde T1 · F8

**Arco T1→T5:**
```
T1 — chega sem memória, aprende a língua, constrói os primeiros laços
T2 — o dom começa a acontecer com frequência. Catalina entra na vida dele.
T3 — James explica o que ele é. Usa o dom com intenção pela 1ª vez.
T4 — o passado começa a emergir. Alguém do grupo paga um preço.
T5 — a verdade completa. Confronto com María. Escolha sem resposta fácil.
```

**Momento-chave:** T3 — usa La Palabra Viva com consciência pela primeira vez, junto com James, para derrotar o boss. Ali ele para de ser passivo.

---

### 2. Miguel *(ES: Miguel el Campesino)*

| Campo | Valor |
|-------|-------|
| **Idade** | 20 anos |
| **Importância** | ★★★★☆ |
| **Frequência** | T1 → T5 |
| **Especialidade** | Conhecimento local — conhece cada rua, pessoa e favor que se deve no pueblo |
| **Amizade com o protagonista** | ★★★★★ Melhor amigo |

**Personalidade:** irreverente, leal sem fazer cerimônia disso, fala antes de pensar. Cresceu no pueblo mas nunca se sentiu completamente de lá — filho de Don Miguel el Campesino, que aprendeu palavras do avô forasteiro original que ficou no pueblo. Miguel reconhece a língua de origem do protagonista, mas responde principalmente em espanhol simples, com sotaque e pequenas pontes lexicais. Isso preserva a conexão sem colocar português acentuado como conteúdo ensinável.

Foi seu pai quem encontrou o protagonista primeiro na rua, na manhã da F1 · S1. Don Miguel chamou Miguel — e ali a amizade começou. Miguel não pergunta de onde o protagonista veio. Só pergunta se ele está com fome.

A amizade não é construída aos poucos — ela acontece rápido, como acontece quando duas pessoas se reconhecem sem ter palavras pra isso. No final da F1 já é o melhor amigo. Na T5 ainda é.

**Relação com o dom:** não tem o dom e não quer ter. Não entende completamente — e não finge que entende. Quando vê La Palabra Viva funcionar diz "tá bom" e segue em frente. Isso é raro e vale ouro.

**Por que é indispensável:** é a única pessoa no grupo que trata o protagonista exatamente igual independente do dom, do passado, da carta. Essa normalidade é o que ancora o protagonista quando tudo vira abstrato demais.

**Instinto sobre María:** desconfia dela desde cedo — nunca consegue articular o porquê, nunca vira acusação. Mas quando a verdade vem na T5, ele é o único que não fica surpreso.

**Arco T1→T5:**
```
T1 — primeiro aliado. Conecta com o protagonista na F1, entra no grupo na F2.
T2 — parceiro sólido quando Catalina e Rodrigo entram.
T3 — viaja com o grupo para além do pueblo. Fora do elemento, mas não recua.
T4 — o desconforto com María cresce. Começa a fazer perguntas.
T5 — confronta María antes do protagonista. Paga um preço por isso ou salva alguém.
```

**Momento-chave:** T5 — é ele que confronta María primeiro, sem ter o dom, sem saber se vai sobreviver. Melhor amigo acima de tudo.

**Relações com o grupo:**
| Com | Nível | Dinâmica |
|-----|-------|---------|
| Sofía | ★★★★☆ | Cresceram juntos. Brigam como irmãos. |
| María | ★★★☆☆ | Cordial. Instinto de desconfiança nunca verbalizado. |
| Catalina | ★★★★☆ | Parceiros por conta do protagonista. Respeito mútuo. |
| Rodrigo | ★★★★☆ | Dois locais práticos. Parceria sólida. |
| James | ★★★☆☆ | Mundos diferentes. Curiosidade mútua. |

---

### 3. Sofía

| Campo | Valor |
|-------|-------|
| **Idade** | 18 anos |
| **Importância** | ★★★★☆ |
| **Frequência** | T1 → T5 |
| **Especialidade** | Agilidade e ação — resolve na força quando os outros ainda estão pensando |
| **Amizade com o protagonista** | ★★★★☆ Próxima |

**Personalidade:** impulsiva, direta, sem filtro. Filha de comerciante — cresceu sabendo negociar mas prefere resolver na ação. A primeira a acreditar no dom do protagonista depois de ver acontecer na F6 da T1.

**Por que entrou no grupo:** viu o dom funcionar. Para ela foi simples — esse cara tem algo que ninguém mais tem, e ela quer estar perto disso.

**Relação com María:** confia completamente. María é a figura mais madura do grupo — Sofía a vê como protetora. A traição da T5 vai ser a mais pesada para ela.

**Arco T1→T5:**
```
T1 — vê o dom, decide que quer fazer parte disso. Entra.
T2 — torna-se próxima de Catalina. As duas são o núcleo emocional do grupo.
T3 — sai do pueblo pela primeira vez. Confrontada com um mundo maior.
T4 — começa a suspeitar. Nega internamente.
T5 — a traição de María cai sobre ela diferente — era a pessoa que ela mais confiava.
```

**Momento-chave:** T4 — é a primeira do grupo (depois de Miguel) a verbalizar a suspeita sobre María. Ninguém acredita nela ainda.

**Relações com o grupo:**
| Com | Nível | Dinâmica |
|-----|-------|---------|
| Miguel | ★★★★☆ | Irmãos de fato. Brigam e se protegem. |
| María | ★★★★★ | Confiança total. Por isso a traição vai ser devastadora. |
| Catalina | ★★★★★ | Melhores amigas. O vínculo mais forte do grupo além do protagonista/Catalina. |
| Rodrigo | ★★★☆☆ | Argumentam constantemente. Cuidam um do outro na prática. |
| James | ★★★★☆ | Fascinada pelo mundo que ele representa. |

---

### 4. María *(A Vilã Escondida)*

| Campo | Valor |
|-------|-------|
| **Idade** | 24 anos |
| **Importância** | ★★★★★ |
| **Frequência** | T1 → T5 |
| **Especialidade** | Cura e teoria do dom — maior especialista viva em La Palabra Viva, sem nunca ter podido usá-la |
| **Amizade com o protagonista** | ★★★★★ (superficial) / ★☆☆☆☆ (real) |

**Personalidade (superfície):** calorosa, protetora, sábia. A pessoa que o grupo procura quando não sabe o que fazer. Parece genuinamente se importar com cada membro.

**Personalidade (real):** paciente como ninguém. Capaz de passar anos construindo confiança para um objetivo. Não é cruel por natureza — é cruel por dor acumulada. Ela sofreu de verdade. O que ela faz ao grupo é errado. As duas coisas são verdade.

**O que ela sabe desde T1 · F8:** quando "curou" o protagonista, sentiu a assinatura do dom dele. Reconheceu as técnicas que o irmão mais velho roubou da família dela. Sabe quem ele é. Ficou no grupo sabendo disso.

**O que ela quer:** realizar o ritual de La Palabra Viva — dar a si mesma o dom que nunca teve. Para isso precisa do protagonista E de Catalina dentro da janela de 3 meses. Mas antes disso quer que ele sinta o que ela sentiu: perder todos que ama.

**A janela de 3 meses:** calculou que o dom do protagonista entra na janela ideal ~90 dias depois de despertar completamente. A série inteira é esse prazo.

**Por que é trágica:** tinha 17 anos quando perdeu toda a família. Passou 7 anos com esse peso. Não está errada sobre o que perdeu. Está errada sobre o que faz com isso.

**Arco T1→T5:**
```
T1 — entra como curandeira. Confirma quem é o protagonista. Fica.
T2 — constrói confiança total. Observa Catalina entrar. Ajusta o plano.
T3 — James chega. Ele sabe demais sobre o dom. Ela o monitora de perto.
T4 — o plano acelera. Começa a sabotar situações. Alguém paga o preço.
T5 — revela tudo. Confronto final.
```

**Momento-chave:** T5 — quando confrontada, não nega nada. Explica tudo com calma. E a explicação faz sentido. Esse é o momento mais difícil da série para o jogador.

**Relações com o grupo:**
| Com | Nível | Dinâmica |
|-----|-------|---------|
| Miguel | ★★★☆☆ | Ele desconfia. Ela sabe. Mantém distância calculada. |
| Sofía | ★★★★★ | Sofía confia completamente. María usa isso. |
| Catalina | ★★★☆☆ | Calorosa na superfície. Por baixo: Catalina é um recurso, não uma pessoa. |
| Rodrigo | ★★★☆☆ | Ele nunca foi completamente conquistado. Ela nunca força com ele. |
| James | ★★☆☆☆ | Tensão real. Ele sabe demais. Ela o mantém próximo para controlar. |

---

### 5. Catalina *(A Segunda Portadora)*

| Campo | Valor |
|-------|-------|
| **Idade** | 19 anos |
| **Importância** | ★★★★★ |
| **Frequência** | T1 (cameo) · T2 → T5 (ativa) |
| **Especialidade** | Diplomacia e acesso — abre portas sociais que ninguém mais abre. Filha do alcalde. |
| **Amizade com o protagonista** | ★★★★★ Romântica |

**Personalidade:** observadora, cautelosa, mais inteligente do que aparenta. Cresceu no pueblo sem saber que não é de lá de verdade. Tem uma leveza que esconde uma solidez enorme.

**O que ela não sabe:** que tem o dom adormecido. Que perdeu a memória. Que é o segundo alvo de María. Que ela e o protagonista são espelhos um do outro.

**Quando o dom dela aparece:** T3 — uma situação de perigo extremo faz o dom se manifestar involuntariamente pela primeira vez. Ela não entende o que aconteceu. James entende antes de todo mundo.

**Por que é alvo constante:** todos os antagonistas da série usam ela como alavanca contra o protagonista. Ameaçar ela é mais eficiente do que atacar ele diretamente. María estabeleceu essa dinâmica — todos os outros a seguiram.

**Arco T1→T5:**
```
T1 — cameo no mercado. O protagonista nota. Nada mais.
T2 — entra no grupo. A relação com o protagonista começa a crescer.
T3 — dom se manifesta pela 1ª vez. Ela fica assustada. James explica.
T4 — usada como pressão por María. O protagonista tem que escolher entre ela e a verdade.
T5 — está em perigo real. É o que força o confronto final.
```

**Momento-chave:** T3 — o dom se manifesta nela em plena crise. O protagonista vê pela primeira vez que não está sozinho naquilo.

**Relações com o grupo:**
| Com | Nível | Dinâmica |
|-----|-------|---------|
| Miguel | ★★★★☆ | Ele conhecia o pai dela. Protetor antigo. |
| Sofía | ★★★★★ | Melhores amigas. O vínculo mais próximo fora do protagonista. |
| María | ★★★☆☆ | Confia sem perceber o quanto é vigiada. |
| Rodrigo | ★★★☆☆ | Respeito profissional. Ele trabalhou com o pai dela. |
| James | ★★★☆☆ | Curiosidade mútua — dois forasteiros buscando entender onde estão. |

---

### 6. Rodrigo

| Campo | Valor |
|-------|-------|
| **Idade** | 22 anos |
| **Importância** | ★★★☆☆ |
| **Frequência** | T2 → T5 |
| **Especialidade** | Negociação e recursos — resolve o que custa dinheiro ou favores |
| **Amizade com o protagonista** | ★★★☆☆ Aliado |

**Personalidade:** prático, cético, sem paciência para abstrações. Entra no grupo por interesse (quer acesso ao que o protagonista pode fazer), fica por lealdade genuína. O mais difícil de conquistar — e por isso o mais confiável quando está do lado.

**Relação com o dom:** não acredita no que não vê. Depois de ver La Palabra Viva funcionar na T2, não nega mais — mas trata como ferramenta, não como mistério.

**Sobre María:** nunca foi completamente conquistado por ela. Não sabe articular o porquê — ela nunca fez nada errado na frente dele. Mas ele nunca baixou completamente a guarda. Na T5, é o segundo a não ficar surpreso (depois de Miguel).

**Arco T1→T5:**
```
T2 — entra por conveniência. Jovem negociante que quer acesso ao protagonista.
T3 — sai do pueblo. Fora do elemento, usa o que sabe: negociação e recursos.
T4 — começa a ligar os pontos sobre María. Não fala ainda.
T5 — é o que garante que o grupo tem o que precisa para o confronto final.
```

**Momento-chave:** T4 — em silêncio, começa a juntar evidências sobre María. Não acusa. Guarda. Entrega na hora certa na T5.

**Relações com o grupo:**
| Com | Nível | Dinâmica |
|-----|-------|---------|
| Miguel | ★★★★☆ | Dois locais práticos. A parceria mais funcional do grupo. |
| Sofía | ★★★☆☆ | Argumentam muito. Cuidam um do outro na prática. |
| María | ★★★☆☆ | Cordial. Nunca completamente conquistado por ela. |
| Catalina | ★★★☆☆ | Trabalhou com o pai dela. Respeito profissional. |
| James | ★★★☆☆ | Respeito mútuo. Mundos diferentes, objetivos alinhados. |

---

### 7. James *(El Otro Forasteiro)*

| Campo | Valor |
|-------|-------|
| **Idade** | 23 anos |
| **Importância** | ★★★★☆ |
| **Frequência** | T3 → T5 |
| **Especialidade** | Técnica e conhecimento externo — sabe usar o dom com método, conhece o mundo além do pueblo |
| **Amizade com o protagonista** | ★★★★☆ Próximo / mentor |

**Personalidade:** metódico, curioso, levemente arrogante sobre o próprio conhecimento — não por maldade, mas porque cresceu sendo o mais preparado da sala. Vindo da linhagem inglesa, tem o dom herdado da família. Sabe a teoria, a história, as técnicas.

**O papel dele:** é quem explica o mundo ao protagonista e ao grupo. Quando entra na T3, ele nomeia o que o protagonista experimentou sem entender por duas temporadas. Ensina técnica — como usar o dom com intenção, não por acidente.

**O que ele não consegue explicar:** de onde vem o dom do protagonista. Pelo sistema de linhagens que ele conhece, não deveria existir. Essa pergunta incomoda James genuinamente.

> *"Minha família me ensinou. O teu pai te ensinou? Alguém? ... Então como?"*

**Sobre María:** desconfia dela desde o primeiro encontro — ela sabe demais sobre o dom para ser apenas uma curandeira. Ele e ela estão num jogo silencioso de informação a partir da T3.

**Arco T3→T5:**
```
T3 — chega, explica o dom, ensina técnica. Derrota o boss junto com o protagonista.
T4 — confirma silenciosamente que María sabe coisas que não deveria saber.
T5 — junto com Valentina, é quem consegue explicar a verdade completa ao grupo.
```

**Momento-chave:** T3 — a cena em que explica La Palabra Viva ao grupo pela primeira vez. É o ponto de virada da série: de "algo estranho acontece com o protagonista" para "existe uma lei, existe uma história, e vocês estão no meio dela".

**Relações com o grupo:**
| Com | Nível | Dinâmica |
|-----|-------|---------|
| Miguel | ★★★☆☆ | Mundos diferentes. Respeito crescente. |
| Sofía | ★★★★☆ | Ela é fascinada pelo mundo dele. Ele acha ela imprevisível (positivamente). |
| María | ★★☆☆☆ | Tensão real. Jogo silencioso de informação. |
| Catalina | ★★★☆☆ | Dois forasteiros. Curiosidade sobre origens similares. |
| Rodrigo | ★★★☆☆ | Respeito prático. |

---

## Personagens Fora do Grupo

---

### Don Miguel el Campesino *(pai de Miguel)*

| Campo | Valor |
|-------|-------|
| **Idade** | 48 anos |
| **Importância** | ★★★☆☆ |
| **Frequência** | T1 (ativo nas primeiras fases) · T2–T5 (cameos do pueblo) |
| **Especialidade** | Âncora do pueblo — figura mais respeitada de San Cristóbal, conhece cada família e cada favor que se deve |

**Personalidade:** caloroso, direto, sem rodeios. Resolve situações antes de analisar. Viu forasteiros chegarem e irem por décadas — trata a chegada do protagonista com a mesma naturalidade calma com que trata tudo: problema surgiu, problema resolvido, chama o filho.

**A conexão com o protagonista:** foi o primeiro habitante do pueblo a se deparar com o protagonista, na manhã da F1 · S1. Tentou falar espanhol — não funcionou. Chamou Miguel. Considerou o assunto encerrado.

**Por que isso importa:** o avô de Miguel era um forasteiro que chegou ao pueblo décadas atrás, ficou, e aprendeu a língua. Don Miguel cresceu ouvindo essa história. Quando vê outro forasteiro perdido, não vê problema — vê uma história que já conhece o final.

**Língua:** fala só espanhol. Não tenta falar português — para isso existe o filho.

**Arco T1:**
```
F1 S1 — encontra o protagonista, chama Miguel. Missão cumprida.
F2+   — figura de fundo no pueblo. Acena pra Miguel. Já trata o protagonista como alguém do lugar.
```

**Momento-chave:** F1 · S1 — o grito "¡MIGUEL! ¡MIJO, VEN AQUÍ!" que começou tudo.

---

### Rosa la Panadera *(padeira — primeira personagem da série)*

| Campo | Valor |
|-------|-------|
| **Idade** | 40 anos |
| **Importância** | ★★★☆☆ |
| **Frequência** | T1 (ativa nas primeiras fases) · T2–T5 (cameos do pueblo) |
| **Especialidade** | Porta de entrada — a primeira pessoa que o protagonista ouve no mundo novo. Fala espanhol devagar, sem se frustrar com quem não entende. A padaria dela é o ponto mais acolhedor da plaza. |

**Personalidade:** calorosa, prática, sem drama. Não se surpreende com forasteiros — já viu muitos chegarem. Trata qualquer pessoa na frente do balcão como se fosse filho de alguém que ela conhece. Não faz perguntas desnecessárias.

**Por que é a primeira:** o protagonista atravessa o portão de adobe de San Cristóbal e a primeira voz que ouve é a dela — tentando vender pão. Não é um encontro planejado pela narrativa; é a banalidade do cotidiano de um pueblo. Isso é intencional: o mundo não parou pra receber o protagonista. Ele chegou no meio de uma manhã normal.

**A cena do pão:** Rosa estende o pão, pede vinte pesos — o protagonista tira moedas erradas. Rosa não se irrita, só franze a testa: *"¿Qué es esto? ¡Estas no son monedas de aquí!"* Don Miguel intervém, chama o filho. Rosa guarda o pão e ri. Sem rancor.

**O callback na S2:** quando Miguel leva o protagonista de volta pela rua e passa pela padaria, Rosa está na porta. Reconhece o forasteiro, chama pelo Miguel, e desta vez dá o pão de graça: *"¡Sin monedas esta vez!"* Esse momento é o primeiro ato de gentileza gratuita que o protagonista recebe no pueblo.

**Língua:** fala só espanhol. Nunca tenta outra língua — para isso existe Miguel. Fala devagar com forasteiros não por condescendência, mas por hábito de quem atende gente diferente todo dia.

**Arco T1:**
```
F1 S1 — primeira voz do jogo. Tenta vender pão, leva susto com as moedas erradas.
F1 S2 — callback. Dá o pão de graça. Primeira palavra ensinada ao player (gracias) é dita aqui.
F2+   — figura de fundo no pueblo. Sempre na porta da padaria. Acena quando o protagonista passa.
```

**Momento-chave:** F1 · S1 — *"¡Señor! ¡Señor, espere! ¿Quiere pan? ¡Pan fresco, recién salido del horno!"* — a primeira fala de toda a série.

---

### Valentina — V

| Campo | Valor |
|-------|-------|
| **Idade** | 67 anos |
| **Importância** | ★★★★☆ |
| **Frequência** | Presente via carta T1–T5 / aparece pessoalmente na T5 |
| **Especialidade** | Guardiã do conhecimento — a Portadora mais velha viva, sabe o que ninguém mais sabe |

A única que sentiu o protagonista chegar antes de María. Não conseguiu impedir o apagamento da memória — chegou tarde. Preparou a carta como artefato de La Palabra Viva: só abre conforme o portador domina a língua.

Cada fragmento da carta revelado após um boss é Valentina contando a verdade na velocidade que o dom do protagonista consegue receber. Na T5 aparece pessoalmente para revelar o que nenhum fragmento conseguiu dizer sozinho.

**Momento-chave:** T5 — a única cena em que aparece. Conta tudo. É ela que dá ao protagonista a informação que torna o confronto com María genuinamente possível.

---

### O Irmão Mais Velho *(morto — aparece em memórias/flashbacks)*

| Campo | Valor |
|-------|-------|
| **Idade ao morrer** | 20 anos (morreu 7 anos atrás) |
| **Importância** | ★★★☆☆ |
| **Frequência** | Flashbacks a partir da T3, revelação completa na T5 |

Nunca aparece em cena direta — só em fragmentos de memória que o protagonista começa a recuperar a partir da T3. Tinha o dom. Ensinou o protagonista. Depois quebrou o pacto e matou a família de María para roubar os segredos deles.

A imagem que o protagonista tem dele é de alguém protetor, que ensinou, que estava presente. A verdade é mais complexa. As memórias que chegam são incompletas — e María controla quais chegam enquanto o protagonista estiver perto dela.

**Momento-chave:** T5 — a memória completa volta. O protagonista vê o que o irmão realmente fez. E tem que decidir o que fazer com isso.

---

## Matriz de Relações — Visão Geral

| | Protagonista | Miguel | Sofía | María | Catalina | Rodrigo | James |
|---|---|---|---|---|---|---|---|
| **Protagonista** | — | ★★★★★ | ★★★★☆ | ★★★★★* | ★★★★★ | ★★★☆☆ | ★★★★☆ |
| **Miguel** | ★★★★★ | — | ★★★★☆ | ★★★☆☆ | ★★★★☆ | ★★★★☆ | ★★★☆☆ |
| **Sofía** | ★★★★☆ | ★★★★☆ | — | ★★★★★* | ★★★★★ | ★★★☆☆ | ★★★★☆ |
| **María** | ★☆☆☆☆† | ★★★☆☆ | ★★☆☆☆† | — | ★★☆☆☆† | ★★★☆☆ | ★★☆☆☆ |
| **Catalina** | ★★★★★ | ★★★★☆ | ★★★★★ | ★★★☆☆* | — | ★★★☆☆ | ★★★☆☆ |
| **Rodrigo** | ★★★☆☆ | ★★★★☆ | ★★★☆☆ | ★★★☆☆ | ★★★☆☆ | — | ★★★☆☆ |
| **James** | ★★★★☆ | ★★★☆☆ | ★★★★☆ | ★★☆☆☆ | ★★★☆☆ | ★★★☆☆ | — |

> `*` = confiança genuína no sentido da pessoa — María é vista com ★★★★★ por quem não sabe a verdade
> `†` = valor real da relação do ponto de vista de María — ela trata as pessoas como recursos, não como amigos

---

## Timeline de Entrada dos Personagens

```
T1 · F2   → Miguel entra no grupo
T1 · F5   → Catalina aparece (cameo)
T1 · F6   → Sofía entra no grupo
T1 · F8   → María entra no grupo

T2 · F3   → Catalina entra no grupo
T2 · F6   → Rodrigo entra no grupo

T3 · F2   → James entra no grupo

T5        → Valentina aparece pessoalmente
T5        → Confronto final com María
```

---

## Idades e Backstory — Cronologia

| Evento | Anos atrás | Idades na época |
|--------|-----------|-----------------|
| Massacre da família de María | 7 anos | Irmão: 20 · María: 17 · Protagonista: 13 |
| María mata o irmão mais velho | ~7 anos | María: 17 · Irmão: 20 |
| María apaga a memória do protagonista | ~7 anos | María: 17 · Protagonista: 13 |
| **Início da série (hoje)** | — | Protagonista: 20 · María: 24 · Catalina: 19 |

**Idades atuais:**
| Personagem | Idade |
|-----------|-------|
| Protagonista | 20 |
| Catalina | 19 |
| Sofía | 18 |
| Rodrigo | 22 |
| James | 23 |
| Miguel | 20 |
| María | 24 |
| Don Miguel el Campesino | 48 |
| Valentina | 67 |
| Irmão mais velho | teria 27 (morto) |

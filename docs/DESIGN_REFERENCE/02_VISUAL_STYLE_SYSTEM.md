# Design Reference 02 - Sistema Visual do HobbyMap

Status: referencia visual inicial
Escopo: cores, surfaces, bordas, sombras, radius, icones, espacamento e estados
Fonte principal: tokens em `frontend/packages/shared-core/src/theme`

## Objetivo

Este documento descreve o conceito visual geral do HobbyMap. Ele serve para
replicar a mesma sensacao visual em outra aplicacao sem copiar tela por tela.

O estilo do HobbyMap e baseado em um design calmo, com surfaces claras,
bordas sutis, sombras suaves, cantos arredondados consistentes, icones simples
e bastante uso de tokens.

Regra principal:

```text
Tela cheia -> background
Areas de conteudo -> surface
Cards/modais/dropdowns -> surface elevated
Separacao -> border sutil
Hierarquia -> spacing + typografia + sombra leve
```

## Arquivos Fonte

Tokens principais:

- `frontend/packages/shared-core/src/theme/colors.ts`
- `frontend/packages/shared-core/src/theme/spacing.ts`
- `frontend/packages/shared-core/src/theme/radius.ts`
- `frontend/packages/shared-core/src/theme/shadows.ts`
- `frontend/packages/shared-core/src/theme/sizing.ts`
- `frontend/packages/shared-core/src/theme/typography.ts`
- `frontend/packages/shared-core/src/theme/animation.ts`

Web:

- `frontend/web/src/styles/globals.css`
- `frontend/web/src/components/ui/Icon/Icon.tsx`
- `frontend/web/src/components/ui/Button/Button.module.css`
- `frontend/web/src/components/ui/Card/Card.module.css`

Mobile:

- arquivos `*.styles.ts`
- tabs e headers usam tokens de `@hobbymap/shared-core`

## Principio Visual

O HobbyMap nao tenta parecer pesado ou corporativo. A interface deve parecer:

- limpa;
- utilitaria;
- moderna;
- calma;
- levemente arredondada;
- com contraste suficiente;
- com feedback visual claro;
- sem exagero de sombra, borda ou gradiente.

O visual deve priorizar leitura e acao. O usuario precisa entender rapidamente:

```text
onde estou
o que e conteudo
o que e acao
o que esta ativo
o que precisa de atencao
```

## Box Sizing e Layout Base

No web, todo elemento usa:

```css
* {
  box-sizing: border-box;
}
```

Isso significa que largura e altura incluem padding e border. Ao replicar o
design, manter `border-box` como padrao global.

Layout base:

- Desktop usa grid de 12 colunas.
- Margem lateral desktop: `32px`.
- Margem lateral tablet: `24px`.
- Margem lateral mobile: `16px`.
- Gutter entre colunas: `16px`.
- Sections grandes usam gaps mais amplos, como `64px`.

Regra pratica:

```text
Mobile -> padding horizontal 16px
Tablet -> padding horizontal 24px
Desktop -> padding horizontal 32px
```

## Espacamento

O HobbyMap usa um sistema baseado em 8-point grid, com alguns valores
intermediarios.

Escala principal:

```text
2px  -> separacao minima
4px  -> badges, micro gaps
8px  -> gap pequeno
12px -> gap medio
16px -> padding padrao de tela/card
20px -> spacing confortavel
24px -> gap entre cards/secoes
32px -> blocos grandes
40px -> padding generoso
48px -> espacamento extra
64px -> grandes secoes
```

Uso recomendado:

- `8px` para icone + texto.
- `12px` para grupos proximos.
- `16px` para padding padrao de cards.
- `20px` para areas confortaveis em mobile.
- `24px` para separar cards e secoes.
- `32px+` para separar grandes blocos.

Evitar valores aleatorios como `13px`, `17px`, `23px`. Quando precisar de algo
especial, primeiro procurar se ja existe token.

## Cores e Surfaces

A interface separa fundo, superficies e conteudo.

Tokens conceituais:

```text
background       -> fundo da pagina/tela
surface          -> superficie principal
surfaceElevated  -> cards, modais, dropdowns
surfaceMuted     -> areas secundarias ou blocos suaves
border           -> divisorias visiveis
borderSubtle     -> divisorias quase invisiveis
textPrimary      -> texto principal
textSecondary    -> texto secundario
textMuted        -> texto auxiliar
```

No web, esses tokens aparecem como CSS variables:

```css
--color-background
--color-surface
--color-surface-elevated
--color-surface-muted
--color-border
--color-border-subtle
--color-text-primary
--color-text-secondary
--color-text-muted
```

Regra importante:

```text
Page shell, route shell e tela cheia usam background.
Cards, inputs, modais e dropdowns usam surface/surface-elevated.
Nao usar branco fixo como fundo de tela.
```

Isso e essencial para dark mode.

## Dark Mode

No web, o dark mode troca os tokens em:

```css
html[data-theme='dark']
```

Exemplo conceitual:

```text
background      -> quase preto azulado
surface         -> cinza escuro
surfaceElevated -> cinza escuro um pouco mais claro
border          -> cinza azulado
textPrimary     -> branco suave
textMuted       -> cinza claro
```

No mobile, a mesma ideia deve ser feita via `themeColors` ou tokens equivalentes.

Regra de dark mode:

```text
Nao usar colors.white para tela inteira.
Nao usar colors.black para texto principal.
Nao usar rgba fixo para surface se ja existe token.
```

Usar branco fixo apenas quando for um elemento intencionalmente isolado, como:

- card claro especifico;
- modal claro;
- input claro;
- avatar;
- icone sobre fundo colorido.

## Cores de Identidade

O HobbyMap usa cores por contexto.

```text
primary    -> usuario normal / marca principal
instructor -> modo instrutor
provider   -> modo provider/estabelecimento
activity   -> atividades
schedule   -> agenda/horarios
price      -> preco/financeiro
success    -> sucesso
warning    -> alerta
error      -> erro
info       -> informacao
```

Cada cor importante tem geralmente variantes:

```text
base
Light
Background
Border
```

Exemplo conceitual:

```text
provider
providerLight
providerBackground
providerBorder
```

Uso recomendado:

- Cor base para icone, texto de destaque ou botao principal.
- Background com opacidade para chips, badges e blocos suaves.
- Border com opacidade para cards selecionados ou estados ativos.
- Light para hover ou destaque fraco.

## Bordas

Bordas no HobbyMap sao sutis. Elas existem para organizar, nao para pesar.

Padrao:

```text
borderWidth: 1px
borderColor: border ou borderSubtle
```

Uso por tipo:

- Cards comuns: `1px solid border`.
- Areas internas suaves: `1px solid borderSubtle`.
- Estados selecionados: borda na cor do modo com opacidade.
- Erros: borda em `error` ou `errorLight/errorBorder`.
- Avisos: borda em `warningBorder`.

Evitar:

- bordas muito escuras em surfaces claras;
- bordas brancas fixas em dark mode;
- varias bordas competindo dentro do mesmo card;
- `borderWidth: 2px` sem motivo de estado ativo.

Regra pratica:

```text
Se a sombra ja separa, a borda deve ser sutil.
Se nao tem sombra, a borda pode fazer a separacao.
```

## Border Radius

O HobbyMap usa cantos arredondados consistentes.

Escala:

```text
4px    -> badges pequenos
8px    -> botoes pequenos, thumbnails, tags
12px   -> inputs, chips, pills nao circulares
16px   -> cards padrao
24px   -> cards grandes, modais, bottom sheets
32px   -> imagens/cards especiais
40px   -> containers destacados
9999px -> avatares, pills e botoes circulares
```

Uso recomendado:

- Card padrao: `16px`.
- Modal/bottom sheet: `24px`.
- Input: `12px`.
- Botao padrao: `12px`.
- Avatar circular: `9999px`.
- Botao circular: `9999px`.
- Imagem dentro de card: `16px`.

Evitar misturar muitos radius diferentes na mesma tela. Uma tela normalmente
deve usar 2 ou 3 niveis no maximo.

## Sombras

As sombras do HobbyMap sao suaves. A ideia e criar profundidade sem deixar a UI
pesada.

Web:

```text
sm -> 0 2px 4px rgba(0,0,0,0.10)
md -> 0 4px 12px rgba(0,0,0,0.12)
lg -> 0 8px 16px rgba(0,0,0,0.15)
xl -> 0 12px 24px rgba(0,0,0,0.18)
```

Mobile:

```text
sm -> offset y 2, opacity 0.10, radius 4, elevation 2
md -> offset y 4, opacity 0.12, radius 12, elevation 4
lg -> offset y 8, opacity 0.15, radius 16, elevation 8
xl -> offset y 12, opacity 0.18, radius 24, elevation 12
```

Uso recomendado:

- `sm`: badges, chips, pequenos elementos.
- `md`: cards e botoes importantes.
- `lg`: dropdowns, floating elements.
- `xl`: modais e sheets importantes.

Footer/tab bar usa sombra para cima:

```text
offset y negativo
opacity suave
radius medio
```

Evitar:

- sombras pretas fortes;
- shadow colorida em todo lugar;
- sombra grande em todos os cards;
- sombra + borda forte ao mesmo tempo.

Regra pratica:

```text
Surface normal -> borda sutil.
Surface elevada -> sombra suave.
Modal/dropdown -> sombra maior.
```

## Icones

O HobbyMap usa icones como apoio visual direto, nao como decoracao aleatoria.

Web:

- Usa componente `Icon`.
- O componente mapeia nomes compartilhados para FontAwesome.
- O tamanho e passado em pixels.

Mobile:

- Usa Ionicons e FontAwesome5 conforme contexto.
- Mantem os mesmos tamanhos conceituais dos tokens.

Escala de icones:

```text
12px -> micro icone
16px -> icone pequeno
20px -> icone medio
24px -> icone padrao
28px -> icone grande
32px -> icone destacado
40px+ -> logo, avatar iconico, empty state
```

Uso recomendado:

- Tab bar mobile: `24px`.
- BottomTabBar web: `22px` aproximado.
- Botao circular normal: icone de `18px` a `20px`.
- Botao de navegacao/Header: `18px` a `22px`.
- Empty state: `32px` a `48px`.
- FAB: `24px`.

Regra para icones:

```text
Icone deve reforcar o texto ou substituir uma acao obvia.
Nao usar icone so para preencher espaco.
```

Estados:

- Ativo: icone na cor do modo.
- Inativo: icone em muted/secondary.
- Desabilitado: icone com baixa opacidade.
- Perigoso: icone em error.
- Sucesso: icone em success.

## Botoes

Os botoes seguem a hierarquia de acao.

Tipos conceituais:

```text
Primary   -> acao principal da tela
Secondary -> acao secundaria
Ghost     -> acao leve
Icon      -> acao compacta
Danger    -> acao destrutiva
```

Medidas comuns:

```text
36px -> botao pequeno
44px -> botao medio / minimo confortavel
48px -> botao padrao
56px -> botao grande / CTA forte
```

Touch target:

```text
minimo 44px
ideal 48px
```

Visual:

- Radius normalmente `12px` ou `16px`.
- Texto semibold.
- Icone quando ajuda reconhecimento.
- Hover/pressed com mudanca leve de fundo, opacidade ou escala.
- Disabled com opacidade menor e sem sombra.

## Cards

Cards sao a unidade principal de informacao do HobbyMap.

Card padrao:

```text
background: surface/surfaceElevated
border: 1px solid border
borderRadius: 16px
padding: 16px ou 20px
gap interno: 8px a 16px
shadow: none ou md dependendo da elevacao
```

Card destacado:

```text
borderRadius: 24px
padding: 20px a 24px
shadow: md/lg
border colorida sutil se tiver contexto
```

Card selecionado:

```text
border na cor do modo
background com cor do modo em baixa opacidade
icone/texto ativo na cor do modo
```

Regra:

```text
Card organiza conteudo.
Nao colocar card dentro de card sem necessidade.
```

## Inputs, Chips e Pills

Inputs:

- Altura comum: `48px`.
- Radius: `12px`.
- Borda: `1px solid border`.
- Fundo: surface.
- Texto: textPrimary.
- Placeholder: textMuted.
- Foco: borda primary ou focus ring.

Chips:

- Radius: `12px` ou `9999px`.
- Padding horizontal pequeno/medio.
- Fonte pequena.
- Fundo em `surfaceMuted` ou cor semantica com opacidade.
- Ativo usa border e texto na cor do contexto.

Pills:

- Radius full.
- Usadas para status, filtros compactos e labels pequenas.
- Nao devem virar botoes grandes com muito texto.

## Tipografia

A fonte principal e Montserrat.

Escala principal:

```text
10px -> labels minimos, badges, tabs
12px -> captions
14px -> body small
16px -> body padrao
18px -> subtitle/body large
20px -> heading pequeno
24px -> heading medio
32px -> heading grande
40px+ -> display/hero
```

Regra visual:

```text
Uma tela normal deve usar poucos tamanhos de fonte.
Normalmente 3 tamanhos resolvem a maioria dos casos.
```

Pesos:

- Regular para corpo.
- Medium para texto com enfase.
- Semibold para subtitulos e labels importantes.
- Bold para titulos fortes.

Evitar:

- muitos tamanhos de fonte na mesma tela;
- texto hero dentro de card pequeno;
- letter-spacing negativo em labels pequenas;
- texto cinza claro demais em dark mode.

## Estados Visuais

Toda interacao deve deixar claro o estado atual.

Estados comuns:

```text
default
hover
pressed
active
selected
disabled
loading
error
success
empty
```

Padroes:

- Hover web: fundo muda levemente ou opacidade muda.
- Pressed mobile: escala pequena ou opacity.
- Active: cor do modo.
- Selected: background suave + border colorida.
- Disabled: opacity reduzida.
- Loading: skeleton ou spinner, sem layout pulando.
- Error: texto/borda em error.
- Empty: icone + titulo + descricao curta + CTA quando fizer sentido.

## Animacoes

Animacoes sao suaves e curtas.

Duracoes:

```text
150ms -> micro-interacoes
300ms -> transicoes normais
500ms -> transicoes maiores
800ms -> casos especiais/onboarding
```

Uso recomendado:

- Hover: `150ms`.
- Modal/sheet: `300ms`.
- Transicao de pagina: `300ms` a `500ms`.
- Skeleton: animacao mais lenta.

Escala:

```text
hover web   -> 1.02
pressed app -> 0.95
active      -> 0.98
```

Evitar animacao ornamental sem funcao. A animacao deve ajudar o usuario a
entender entrada, saida, foco ou feedback.

## Overlays, Modais e Dropdowns

Modais:

- Fundo elevado.
- Radius grande, geralmente `24px`.
- Sombra `xl`.
- Backdrop escuro com opacidade controlada.
- Conteudo com padding generoso.

Bottom sheets:

- Radius apenas no topo.
- Handle pequeno centralizado.
- Sombra suave.
- Respeita safe area.

Dropdowns:

- Surface elevated.
- Borda sutil.
- Sombra `lg` ou `xl`.
- Radius `16px` ou `24px`.
- Itens com hover claro.

## Como Replicar em Outra Aplicacao

Checklist visual:

1. Ativar `box-sizing: border-box`.
2. Criar tokens de background, surface, elevated surface e border.
3. Usar spacing baseado em 8px.
4. Usar padding lateral de `16px`, `24px`, `32px` por breakpoint.
5. Usar card padrao com radius `16px`.
6. Usar modal/dropdown com radius `24px`.
7. Usar sombra suave, nao sombra pesada.
8. Usar icones de `20px` a `24px` na maioria dos controles.
9. Usar labels de tab com `10px`.
10. Usar `44px` como minimo de toque.
11. Usar cor semantica com background/border em opacidade.
12. Garantir que tela cheia use background, nao branco fixo.
13. Garantir que dark mode troque tokens, nao componentes manualmente.
14. Evitar sidebar global se estiver seguindo o padrao HobbyMap.

Resumo:

```text
O estilo HobbyMap e tokenizado, calmo e funcional.
Ele usa surfaces, bordas sutis, sombras leves, radius consistente,
icones claros e cores semanticas por contexto.
```

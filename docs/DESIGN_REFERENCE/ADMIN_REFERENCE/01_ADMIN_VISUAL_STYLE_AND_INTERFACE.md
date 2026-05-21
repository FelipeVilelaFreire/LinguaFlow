# Admin Reference 01 - Estilo Visual e Interface do Admin

Status: referencia visual inicial
Escopo: layout, sidebar, topbar, tokens, cards, tabelas, formularios e estados
Fonte principal: `frontend/src/admin`

## Objetivo

Este documento descreve como e o design visual do Admin do HobbyMap. Ele existe
para servir como referencia quando for criar ou replicar uma interface admin em
outra aplicacao.

O Admin nao segue exatamente o mesmo padrao visual do web publico. Ele e mais
denso, operacional e orientado a gestao. A experiencia precisa favorecer:

- leitura rapida;
- navegacao entre modulos;
- tabelas;
- filtros;
- formularios;
- acoes administrativas;
- estados claros de sucesso, erro, alerta e informacao.

Resumo conceitual:

```text
Admin = sidebar fixa + topbar fixa + conteudo em cards/tabelas
Public web = header superior + bottom tabs responsivas
Mobile app = tabs nativas
```

No Admin, a sidebar existe e e parte central da navegacao.

## Arquivos Fonte

Tokens e base visual:

- `frontend/src/admin/styles/variables.css`
- `frontend/src/admin/styles/globals.css`
- `frontend/src/admin/styles/reset.css`

Layout:

- `frontend/src/admin/shared/layout/AdminLayout/AdminLayout.jsx`
- `frontend/src/admin/shared/layout/AdminLayout/AdminLayout.module.css`
- `frontend/src/admin/shared/layout/AdminLayout/components/Sidebar/Sidebar.jsx`
- `frontend/src/admin/shared/layout/AdminLayout/components/Sidebar/Sidebar.module.css`
- `frontend/src/admin/shared/layout/AdminLayout/components/TopBar/TopBar.jsx`
- `frontend/src/admin/shared/layout/AdminLayout/components/TopBar/TopBar.module.css`
- `frontend/src/admin/shared/layout/AdminLayout/components/Breadcrumbs/Breadcrumbs.jsx`

Componentes visuais:

- `frontend/src/admin/shared/components/ui/Button/Button.module.css`
- `frontend/src/admin/shared/components/ui/Card/Card.module.css`
- `frontend/src/admin/shared/components/ui/Badge/Badge.module.css`
- `frontend/src/admin/shared/components/ui/Input/Input.module.css`
- `frontend/src/admin/shared/components/ui/DataTable/DataTable.module.css`
- `frontend/src/admin/shared/components/layout/ListPage/ListPage.module.css`
- `frontend/src/admin/shared/components/layout/DetailPage/DetailPage.module.css`
- `frontend/src/admin/shared/components/layout/AddPage/AddPage.module.css`

## Conceito Geral

O Admin tem uma identidade mais "dashboard operacional" do que "produto
publico". Ele usa uma base clara, sidebar escura, destaque laranja, muitas
bordas sutis e componentes densos.

Visualmente:

```text
fundo da aplicacao -> cinza muito claro
sidebar            -> escura com gradiente
topbar             -> branca e fixa
conteudo           -> cards, tabelas e formularios
acao principal     -> laranja com gradiente
acoes secundarias  -> teal, roxo, azul, verde, vermelho
```

O design e mais intenso que o web publico. Ele aceita mais gradientes, icones e
badges porque o contexto e administrativo.

## Layout Principal

O Admin usa `AdminLayout` com esta estrutura:

```text
[ Sidebar fixa ] [ TopBar fixa ]
                 [ Breadcrumbs ]
                 [ Conteudo da rota ]
```

Medidas principais:

```text
sidebar aberta     -> 280px
sidebar recolhida  -> 80px
topbar             -> 60px
conteudo desktop   -> padding 24px
conteudo tablet    -> padding 16px
conteudo mobile    -> padding 12px
```

O layout usa:

- `display: flex`;
- altura minima de `100vh`;
- fundo `var(--admin-content-bg)`;
- conteudo com `margin-left` igual a largura da sidebar;
- transicao suave quando a sidebar recolhe;
- top padding no conteudo para compensar a topbar fixa.

Regra:

```text
O Admin tem sidebar global no desktop.
No mobile, a sidebar vira drawer sobre o conteudo.
```

## Sidebar

A sidebar e o principal elemento de identidade visual do Admin.

Visual:

- fixa na esquerda;
- altura `100vh`;
- largura aberta `280px`;
- largura recolhida `80px`;
- fundo escuro com gradiente vertical;
- borda direita sutil com branco em baixa opacidade;
- sombra grande;
- z-index fixo;
- overflow escondido para a animacao de collapse.

Background:

```css
linear-gradient(180deg, #1A1F35 0%, #0F1422 100%)
```

### Logo na Sidebar

A logo fica no topo da sidebar.

Visual:

- altura do header da sidebar: `60px`;
- icone `fa-map-marked-alt`;
- texto `HobbyMap`;
- icone grande com gradiente laranja;
- texto branco;
- peso forte/extrabold;
- linha decorativa inferior com gradiente hero.

Quando a sidebar recolhe:

- texto some;
- icone permanece centralizado;
- largura reduz para `80px`.

### Navegacao da Sidebar

Os itens sao agrupados por secoes:

```text
Principal
Gestao
Sistema
Business
```

Exemplos de rotas:

```text
Dashboard
Usuarios
Instrutores
Categorias
Hobbies
Atividades
Providers
Reviews
Biblioteca de exercicios
Device tokens
Historico
Lixeira
Database
Business plan
Modelo financeiro
```

Item de navegacao:

- display flex;
- icone + label;
- gap `16px`;
- padding vertical/horizontal generoso;
- radius `16px`;
- fonte `14px`;
- peso semibold;
- cor inativa azul acinzentada clara;
- hover com fundo laranja transparente;
- ativo com gradiente laranja/roxo transparente;
- ativo tem barra lateral esquerda de `4px`;
- ativo tem sombra laranja suave.

Icones:

- Font Awesome;
- tamanho visual por volta de `20px`;
- largura reservada de `24px`;
- no hover escala `1.1`;
- no ativo recebe gradiente laranja.

### Sidebar Responsiva

Em telas ate `1024px`:

- sidebar fica fora da tela com `translateX(-100%)`;
- quando abre, entra por cima do conteudo;
- usa z-index de modal;
- cria backdrop escuro com blur;
- largura em tablet: `280px`;
- em telas menores: `260px`;
- em celulares muito estreitos: `min(86vw, 320px)`.

Regra para copiar:

```text
Desktop -> sidebar persistente.
Tablet/mobile -> sidebar drawer com backdrop.
```

## TopBar

A TopBar fica fixa no topo.

Visual:

- altura `60px`;
- fundo branco;
- borda inferior cinza clara;
- ocupa a largura inteira;
- padding horizontal `24px`;
- padding-left compensa a sidebar aberta ou recolhida;
- z-index sticky;
- some ao rolar para baixo e volta ao rolar para cima.

Quando sidebar aberta:

```text
padding-left = 280px + 24px
```

Quando sidebar recolhida:

```text
padding-left = 80px + 24px
```

No mobile:

- padding-left volta ao padding normal;
- aparece botao hamburguer;
- busca some em telas pequenas;
- dropdowns viram sheets fixos na parte inferior em telas muito pequenas.

### Busca da TopBar

A busca fica na esquerda.

Visual:

- largura desktop: `400px`;
- largura tablet: `200px`;
- fundo cinza `admin-gray-100`;
- radius `12px`;
- padding horizontal `16px`;
- icone de busca;
- input transparente;
- atalho visual `Ctrl K`;
- no foco muda para fundo branco e sombra media.

Em telas abaixo de `640px`, a busca fica oculta.

### Acoes da TopBar

Na direita:

- notificacoes;
- ajuda;
- menu do usuario;
- avatar ou iniciais.

Botoes de icone:

- `36px x 36px`;
- radius `8px`;
- cor secundaria;
- hover cinza claro;
- badge de notificacao vermelho;
- badge com `18px` de altura e fonte `10px`.

Avatar:

- `36px x 36px`;
- circular;
- fallback com gradiente laranja;
- iniciais em branco.

Menu do usuario:

- botao com avatar, nome, role e chevron;
- hover com fundo cinza claro;
- em telas menores, nome e role somem.

Dropdown:

- largura minima `280px`;
- fundo branco;
- radius `12px`;
- borda clara;
- sombra grande;
- aparece abaixo do botao no desktop;
- em telas ate `480px`, vira sheet fixo no bottom.

## Paleta do Admin

O Admin tem uma paleta propria com tokens `--admin-*`.

Cores principais:

```text
primary   -> #FF6B35  laranja HobbyMap admin
secondary -> #00B4A6  teal
accent    -> #7B5FFF  roxo
success   -> #00C896  verde
danger    -> #FF4757  vermelho
warning   -> #FFA947  amarelo/laranja
info      -> #4F9EFA  azul
```

Gradientes:

```text
primary   -> laranja para laranja claro
secondary -> teal para teal claro
accent    -> roxo para roxo claro
hero      -> laranja + roxo + teal
```

Uso recomendado:

- Laranja: acao principal, foco, ativo, sidebar active.
- Teal: acao secundaria positiva.
- Roxo: criatividade, destaque, dados especiais.
- Verde: sucesso, ativo, confirmado.
- Vermelho: perigo, erro, logout, deletar.
- Amarelo: alerta, pendencia.
- Azul: informacao.

## Fundo, Surface e Cards

O fundo geral do Admin e cinza claro:

```text
--admin-content-bg: #f9fafb
```

Superficies:

```text
--admin-bg-white  -> branco
--admin-card-bg   -> branco
--admin-card-border -> cinza claro
```

Card global:

- fundo branco;
- radius `12px`;
- padding `24px`;
- borda `1px solid`;
- sombra leve;
- usado para filtros, blocos de conteudo e secoes.

Card de componente:

- radius `12px`;
- sombra pequena;
- hover sobe `-2px`;
- hover aumenta sombra;
- pode ter borda esquerda colorida de `4px` por variante.

Variantes de card:

```text
primary -> borda esquerda laranja
success -> borda esquerda verde
danger  -> borda esquerda vermelha
warning -> borda esquerda amarela
info    -> borda esquerda azul
```

Card clicavel:

- cursor pointer;
- hover sobe mais;
- sombra mais forte;
- active reduz a elevacao.

## Bordas

O Admin usa bordas mais presentes que o app publico, porque tem muitas tabelas e
forms.

Escala:

```text
1px -> divisoria padrao
2px -> foco de inputs/botoes
3px -> destaque raro
4px -> barra lateral de item ativo ou card variante
```

Cores:

```text
border-light  -> #e5e7eb
border-medium -> #d1d5db
border-dark   -> #9ca3af
```

Regra:

```text
Cards e tabelas usam 1px.
Inputs em foco usam 2px + ring.
Estados ativos podem usar 4px como indicador lateral.
```

## Radius

Escala do Admin:

```text
4px    -> detalhes pequenos, monoespaco, mini tags
8px    -> botoes de icone, inputs compactos, controles de tabela
12px   -> cards, campos, botoes, dropdowns
16px   -> sidebar nav item, cards maiores, mobile sheets
20px   -> destaque maior
50px   -> pill
9999px -> avatar, badge circular
```

Padroes:

- card: `12px`;
- nav item sidebar: `16px`;
- botao: `12px`;
- input: `12px`;
- dropdown: `12px`;
- avatar: circular;
- badge: pill.

## Sombras

O Admin usa sombras mais visiveis que o app publico, mas ainda controladas.

Escala:

```text
xs -> 0 1px 2px rgba(0,0,0,0.04)
sm -> 0 2px 4px + 0 1px 2px
md -> 0 4px 8px + 0 2px 4px
lg -> 0 12px 24px + 0 4px 8px
xl -> 0 24px 48px + 0 12px 24px
```

Sombras especiais:

```text
primary   -> sombra laranja
secondary -> sombra teal
accent    -> sombra roxa
success   -> sombra verde
danger    -> sombra vermelha
info      -> sombra azul
```

Uso:

- sidebar: sombra grande;
- card comum: sombra leve;
- hover de card: sombra maior;
- dropdown: sombra grande;
- botao primary: sombra laranja;
- modal: sombra `xl`.

## Tipografia

O Admin usa `Inter`, nao Montserrat.

Fonte:

```css
'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
```

Escala:

```text
11px -> texto extra pequeno
13px -> texto pequeno
14px -> texto base
16px -> texto medio
18px -> subtitulo
20px -> titulo pequeno
24px -> titulo medio
32px -> titulo grande
```

Pesos:

```text
300 light
400 normal
500 medium
600 semibold
700 bold
800 extrabold
900 black
```

Padroes:

- corpo: `14px`;
- labels e badges: `11px` a `13px`;
- titulo de pagina: `24px` a `32px`;
- nav item: `14px semibold`;
- botoes: bold;
- tabelas densas: `13px` ou `0.8125rem`.

## Icones

O Admin usa Font Awesome por classes CSS.

Exemplos:

```text
fa-chart-line
fa-users
fa-chalkboard-teacher
fa-th-large
fa-heart
fa-running
fa-store
fa-star
fa-database
fa-bell
fa-search
```

Padroes de tamanho:

```text
sidebar logo icon -> 32px
sidebar nav icon  -> 20px
topbar icon       -> 14px a 16px
card icon         -> 20px dentro de caixa 48px
empty state icon  -> 48px a 64px
table type icon   -> 10px dentro de caixa 20px
```

Regra:

```text
Icone no Admin ajuda scanning rapido.
Ele deve aparecer em navegacao, acoes, cards, empty states e tabelas.
```

## Botoes

Os botoes do Admin sao mais chamativos que os do produto publico.

Base:

- inline-flex;
- icone + texto;
- gap `8px`;
- fonte bold;
- radius `12px`;
- borda `2px solid transparent`;
- letter-spacing `0.3px`;
- hover sobe `-2px`;
- active volta e escala `0.98`;
- disabled com opacidade `0.5`.

Tamanhos:

```text
small  -> padding 8px 16px, fonte 11px
medium -> padding 12px 24px, fonte 13px
large  -> padding 16px 32px, fonte 16px
```

Variantes:

```text
primary   -> gradiente laranja
secondary -> gradiente teal
success   -> gradiente verde
danger    -> gradiente vermelho
warning   -> gradiente amarelo/laranja
info      -> gradiente azul
outline   -> transparente com borda laranja
ghost     -> transparente, hover cinza
```

Em mobile:

- minimo de toque `44px`;
- texto pode truncar;
- paddings reduzem.

## Tabelas

As tabelas do Admin tem estilo mais tecnico, inspirado em ferramentas como
pgAdmin/DBeaver.

Caracteristicas:

- container com borda e radius;
- header da tabela com fundo secundario;
- titulo com icone;
- row count em pill;
- busca embutida;
- refresh button;
- seletor de colunas;
- wrapper com scroll horizontal;
- header sticky;
- linhas com hover;
- colunas monoespacadas;
- valores tipados com chips.

Tipografia:

```text
tabela -> Fira Code / Consolas / Monaco
fonte  -> cerca de 13px
```

Headers:

- sticky no topo;
- fundo cinza claro;
- border-bottom `2px`;
- hover muda fundo;
- sorted usa laranja claro.

Linhas:

- border-bottom sutil;
- hover cinza claro;
- linha expandida usa fundo laranja claro;
- row number fica em coluna cinza.

Valores especiais:

```text
null   -> cinza, italic, chip pequeno
bool   -> verde/vermelho
date   -> azul
uuid   -> monoespaco cinza
email  -> azul
number -> roxo
array  -> chip azul claro
json   -> chip amarelo claro
```

Responsivo:

- tabela ganha `min-width` para manter legibilidade;
- scroll horizontal;
- header e footer viram blocos empilhados;
- seletor de colunas vira sheet/dropdown fixo em mobile.

## List Pages

As paginas de listagem seguem este padrao:

```text
titulo + contador + acao principal
card de filtros
bulk actions quando existe selecao
tabela/lista
empty/loading state
```

Header da listagem:

- display flex;
- titulo com icone laranja;
- tamanho responsivo com `clamp`;
- contador em pill cinza;
- acoes no lado direito.

Filtros:

- ficam em card;
- campos com altura `42px`;
- radius `12px`;
- border `2px`;
- foco laranja com ring;
- labels uppercase pequenas;
- em mobile viram grid de uma coluna.

Bulk actions:

- fundo laranja claro;
- radius `12px`;
- aparece com animacao slide down;
- botoes alinhados a direita no desktop;
- vira coluna no mobile.

Empty state:

- icone grande `48px` a `64px`;
- titulo;
- descricao curta;
- CTA quando aplicavel.

## Formularios e Inputs

Campos do Admin sao maiores e mais explicitos.

Padrao:

- altura comum `42px` a `48px`;
- border `2px solid border-light`;
- radius `12px`;
- fundo branco;
- texto `14px`;
- placeholder cinza;
- hover muda border para medium;
- focus muda border para primary e adiciona ring laranja claro.

Labels:

- pequenas;
- uppercase em filtros;
- semibold;
- cor secundaria.

Regra:

```text
Formulario admin deve parecer claro, auditavel e denso.
Nao usar campos enormes sem necessidade.
```

## Badges, Chips e Status

Badges sao muito usados no Admin.

Base:

- inline-flex;
- padding `4px 12px`;
- radius pill;
- fonte `11px`;
- peso semibold;
- uppercase;
- letter-spacing wide.

Tipos:

```text
primary
secondary
success
warning
danger
info
staff/roles
rating
price type
owner type
level
boolean status
```

Alguns badges usam gradientes suaves, por exemplo:

```text
success -> verde claro para verde mais claro
warning -> amarelo claro para amarelo
danger  -> vermelho claro para vermelho claro
info    -> azul claro
primary -> laranja claro
```

Regra:

```text
Badge no Admin serve para status e classificacao.
Nao usar badge como decoracao sem significado.
```

## Estados Visuais

Estados padrao:

```text
default
hover
active
selected
focus
disabled
loading
empty
danger
success
warning
info
```

Padroes:

- hover geralmente muda fundo e/ou sobe elemento;
- active reduz transform;
- selected usa fundo laranja claro;
- focus usa outline ou ring laranja;
- disabled reduz opacidade;
- loading usa spinner;
- empty usa icone grande e texto centralizado.

## Animacoes

O Admin usa transicoes curtas e funcionais.

Tokens:

```text
fast   -> 150ms
normal -> 200ms
slow   -> 300ms
```

Animacoes globais:

```text
slideInUp
slideInDown
slideInLeft
slideInRight
fadeIn
scaleIn
pulse
shimmer
```

Uso comum:

- sidebar collapse: `200ms`;
- hover de botao/card: `200ms`;
- dropdown: slide down;
- page content: fade in;
- bulk actions: slide down;
- mobile sheet: aproximadamente `180ms`.

## Responsividade

Breakpoints:

```text
640px
768px
1024px
1280px
1536px
```

Comportamento:

- ate `1024px`: sidebar vira drawer;
- ate `768px`: conteudo reduz padding e grids empilham;
- ate `640px`: busca da topbar some;
- ate `480px`: dropdown vira bottom sheet, botoes ganham toque minimo.

Regra:

```text
Admin mobile nao vira bottom tab app.
Admin mobile continua sendo sidebar drawer + topbar.
```

## Dark Mode

O Admin tem tokens parciais para dark mode:

```css
[data-theme="dark"]
```

Hoje ele redefine principalmente:

- fundo branco;
- fundo secundario;
- card background;
- card border;
- texto primario;
- texto secundario;
- texto terciario.

Importante:

```text
O dark mode do Admin ainda e parcial.
Ao replicar, usar tokens desde o inicio para evitar branco fixo.
```

## Como Replicar o Estilo do Admin

Checklist:

1. Usar fonte Inter.
2. Criar tokens `--admin-*`.
3. Usar sidebar fixa no desktop.
4. Usar sidebar drawer no mobile/tablet.
5. Usar topbar fixa de `60px`.
6. Usar fundo geral cinza claro.
7. Usar cards brancos com radius `12px`.
8. Usar laranja como cor primaria de acao.
9. Usar teal, roxo, verde, vermelho, amarelo e azul como semanticas.
10. Usar Font Awesome para icones.
11. Usar botoes com gradiente e hover elevando `-2px`.
12. Usar tabelas densas com header sticky e scroll horizontal.
13. Usar filtros em cards.
14. Usar badges para status e classificacoes.
15. Usar focus ring laranja.
16. Em mobile, transformar dropdowns complexos em sheets.

Resumo:

```text
O Admin do HobbyMap e uma interface operacional:
sidebar escura, topbar branca, conteudo claro, cards densos,
tabelas tecnicas, botoes com gradiente e status bem visiveis.
```

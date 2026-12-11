# Design Reference 01 - Header e Bottom Tabs

Status: referencia visual inicial
Escopo: web Header, web BottomTabBar e mobile Tabs
Fonte principal: implementacao atual do HobbyMap

## Objetivo

Este documento descreve como a navegacao visual do HobbyMap funciona hoje para
servir como referencia em outra aplicacao.

A regra principal da arquitetura visual e:

```text
Desktop web -> Header fixo no topo, sem sidebar global.
Mobile web  -> BottomTabBar fixa embaixo, sem sidebar global.
Mobile app  -> Tabs nativas embaixo, sem sidebar global.
```

O HobbyMap nao usa sidebar como navegacao global. A navegacao principal e
horizontal no topo no desktop e inferior no mobile.

## Arquivos Fonte

Web Header:

- `frontend/web/src/components/layout/Header/Header.tsx`
- `frontend/web/src/components/layout/Header/Header.module.css`

Web BottomTabBar:

- `frontend/web/src/components/layout/BottomTabBar/BottomTabBar.tsx`
- `frontend/web/src/components/layout/BottomTabBar/BottomTabBar.module.css`

Mobile tabs:

- `frontend/mobile/app/(tabs)/_layout.tsx`
- `frontend/mobile/app/manage-instructor/modo-instrutor/(tabs)/_layout.tsx`
- `frontend/mobile/app/manage-provider/gestao/[id]/(tabs)/_layout.tsx`

Mobile identity header:

- `frontend/mobile/src/components/layout/Header/Header.tsx`
- `frontend/mobile/src/components/layout/Header/Header.styles.ts`

## Sistema de Modos

A interface muda a cor de destaque conforme o modo atual do usuario.

```text
Usuario normal -> primary
Instrutor      -> instructor
Provider       -> provider
```

Essa regra aparece no Header web, no BottomTabBar web e nas tabs mobile.

## Web Header

O Header web e uma barra fixa no topo da tela.

Comportamento visual:

- Fica em `position: fixed`.
- Ocupa a largura inteira da tela.
- Altura normal: `80px`.
- Altura apos scroll: `60px`.
- Fundo: `var(--color-surface)`.
- Borda inferior: `1px solid var(--color-border)`.
- Sombra aparece quando a pagina rola.
- Usa `z-index: 1000`.
- Nao abre sidebar.

Estrutura visual:

```text
[ Logo + navegacao ]      [ busca / localizacao ]      [ notificacoes + perfil ]
```

O container interno usa tres colunas:

```css
grid-template-columns: auto 1fr auto;
padding: var(--spacing-md) var(--grid-margin);
gap: var(--spacing-2xl);
```

Isso cria uma barra com esquerda, centro e direita bem definidos.

### Logo HobbyMap

A logo fica na esquerda e funciona como link principal.

Medidas:

- Icone/logo normal: `40px x 40px`.
- Icone/logo no header compacto: `32px x 32px`.
- Texto da marca normal: `var(--font-size-xl)`.
- Texto da marca no header compacto: `var(--font-size-lg)`.
- Espaco entre logo e texto: `var(--spacing-md)`.
- Hover: escala levemente o icone e reduz a opacidade do texto.

Destino do clique:

```text
Usuario normal -> home
Instrutor      -> home do instrutor
Provider       -> area/perfil do provider
```

### Navegacao do Header

A navegacao muda por modo.

Usuario normal:

```text
Explorar | Praticar | Agenda
```

Instrutor:

```text
Alunos | Gestao | Agenda
```

Provider:

```text
Sem tabs globais no Header nesta fase beta.
```

Cada item visualmente tem:

- Icone + label.
- Padding vertical e horizontal medio.
- `border-radius` medio.
- Cor cinza quando inativo.
- Cor do modo quando ativo.
- Fundo leve quando ativo ou em hover.

O Header nao tem sidebar, gaveta lateral ou menu lateral persistente. Toda a
navegacao global de desktop acontece nessa linha superior.

### Busca e Localizacao

No centro do Header existe uma area de busca/localizacao.

Busca:

- Altura normal: `46px`.
- Altura compacta: `38px`.
- Largura maxima normal: `700px`.
- Largura maxima compacta: `600px`.
- `border-radius: 44px`.
- Fundo sutil de superficie/cinza.
- Texto com peso medio.

Localizacao:

- Formato de capsula.
- Icone circular colorido.
- Texto menor para bairro/contexto.
- Texto principal mais forte para cidade/local.
- No Header compacto, iconografia e textos reduzem de tamanho.

### Acoes da Direita

Na direita ficam as acoes de conta.

Elementos comuns:

- Botao de notificacoes.
- Botao de perfil.
- Dropdown de notificacoes.
- Dropdown de perfil.
- Modais auxiliares, como logout, streak e localizacao.

Medidas:

- Botao normal: `40px x 40px`.
- Botao compacto: `34px x 34px`.
- Formato circular.
- Badge de notificacao pequeno, com fonte de `10px`.
- Dropdown de notificacoes: cerca de `400px` de largura.
- Dropdown de perfil: largura minima de `340px`.

### Variante Explore

Em telas como Explore, o Header pode ficar mais leve.

Caracteristicas:

- Altura aproximada: `68px`.
- Fundo inicialmente transparente.
- Sem sombra forte no inicio.
- Busca, localizacao e perfil aparecem como capsulas com blur.
- Ao rolar, o Header volta a ficar mais solido.

Essa variante deixa a tela mais imersiva sem trocar o modelo de navegacao.

## Web BottomTabBar

O BottomTabBar web e a navegacao inferior usada no web responsivo.

Comportamento:

- No desktop fica oculto.
- Aparece em telas ate `768px`.
- Fica fixo no rodape da viewport.
- Ocupa a largura inteira.
- Fundo: `var(--color-surface)`.
- Borda superior: `1px solid var(--color-border)`.
- Sombra leve.
- Respeita safe area com `env(safe-area-inset-bottom)`.
- Usa `z-index: 1000`.

Estrutura visual:

```text
[ tab ] [ tab ] [ tab ] [ tab ] [ tab ]
```

Cada tab:

- Ocupa a mesma largura.
- Usa layout vertical.
- Icone em cima.
- Label embaixo.
- Icone web geralmente: `22px`.
- Label: `10px`.
- Label inativa: cor muted.
- Label ativa: cor do modo.
- Item ativo tem peso visual maior.

Tabs do usuario normal:

```text
Home | Explorar | Praticar | Agenda | Perfil
```

Tabs do instrutor:

```text
Home | Alunos | Gestao | Agenda | Perfil
```

Provider:

```text
Sem BottomTabBar global ativa no web beta atual.
```

### Badge

O tab de Alunos do instrutor pode mostrar badge de pendencias.

Medidas aproximadas:

- Altura: `16px`.
- Largura minima: `16px`.
- Fonte: `10px`.
- Posicao: sobre o canto superior do icone.

### Quando o BottomTabBar Some

O BottomTabBar web e escondido em telas internas/profundas para nao competir com
o conteudo.

Exemplos:

- detalhes de conexao;
- detalhes de atividade;
- provider;
- instructor;
- planos;
- checkout;
- uploads;
- configuracoes;
- rotas internas de gestao.

Regra para replicar:

```text
Tela principal/listagem -> mostra BottomTabBar.
Tela profunda/detalhe   -> esconde BottomTabBar.
```

## Mobile App Tabs

No app mobile, a navegacao inferior usa `Tabs` do Expo Router. Ela e parecida
com o BottomTabBar do web mobile, mas e nativa do app.

### Usuario Normal

Tabs:

```text
Home | Explorar | Praticar | Agenda | Perfil
```

Visual:

- Altura: `85px`.
- Padding superior: `8px`.
- Padding inferior: `20px`.
- Fundo: `themeColors.surface`.
- Borda superior sutil.
- Sombra leve.
- Label: `10px`.
- Fonte: medium.
- Icones principais: cerca de `24px`.
- Ativo: `colors.primary`.
- Inativo: `themeColors.textMuted`.

As telas principais usam `headerShown: false`. Isso significa que nao existe um
Header global fixo igual ao web dentro das tabs principais. Cada tela controla o
proprio topo quando precisa.

### Instrutor

Tabs:

```text
Home | Alunos | Gestao | Agenda | Perfil
```

Visual:

- Altura: `90px`.
- Padding superior: `12px`.
- Padding inferior: `20px`.
- Fundo: `themeColors.surface`.
- Sem borda superior forte.
- Sombra de footer.
- Ativo: `colors.instructor`.
- Inativo: `themeColors.textMuted`.
- Label: `10px`.
- Icones geralmente: `24px`.
- Icone de Gestao: `20px`.
- Tab de Alunos pode ter badge.

Badge de Alunos:

- Altura: `18px`.
- Largura minima: `18px`.
- Fonte: `10px`.
- Fundo: cor instructor.

### Provider

Tabs:

```text
Dashboard | Gestao | Add | Agenda | Perfil
```

Visual:

- Altura: `90px`.
- Padding superior: `12px`.
- Padding inferior: `20px`.
- Fundo: surface.
- Ativo: `colors.provider`.
- Inativo: cor secundaria.
- Label: `10px`.

A tab central de adicionar e um FAB.

FAB central:

- Tamanho: `56px x 56px`.
- Radius: `28px`.
- Fundo: `colors.provider`.
- Icone: plus branco com `24px`.
- Sobe acima da barra com `marginTop: -28`.
- Sombra colorida.

Esse FAB so aparece como acao principal do provider.

## Mobile Identity Header

O mobile tambem tem um Header simples de identidade usado em contextos de
instrutor/provider.

Esse Header nao e uma navegacao completa como o Header web. Ele mostra a
identidade da area atual.

Estrutura:

```text
[ imagem/logo ] [ nome ]
```

Medidas:

- Padding superior iOS: `60px`.
- Padding superior Android: `50px`.
- Padding horizontal: cerca de `16px`.
- Imagem/logo: `32px x 32px`.
- Instrutor: imagem circular.
- Provider: imagem com canto arredondado.
- Nome: texto grande, forte, uma linha.

Quando nao existe imagem:

- Instrutor usa placeholder circular com icone de instrutor.
- Provider usa placeholder arredondado com icone de business.

Esse Header tambem nao cria sidebar.

## Regras Para Outra Aplicacao

Ao copiar esse padrao para outra aplicacao, manter estas decisoes:

1. Nao usar sidebar global.
2. Usar Header fixo no desktop web.
3. Usar BottomTabBar fixa no mobile web.
4. Usar tabs nativas no app mobile.
5. Usar cor por modo/contexto.
6. Manter labels curtas nas tabs.
7. Usar icones de aproximadamente `22px` no web bottom bar.
8. Usar icones de aproximadamente `24px` no mobile app.
9. Usar labels de `10px` nas tabs inferiores.
10. Esconder bottom tabs em telas profundas/de detalhe.
11. Deixar a logo/marca forte no Header desktop.
12. Reduzir o Header no scroll para ganhar espaco vertical.

Resumo visual:

```text
Desktop:
80px top header -> 60px no scroll

Mobile web:
bottom tabs fixas, labels pequenas, sem sidebar

Mobile app:
tabs nativas de 85px a 90px, icones 24px, labels 10px
```

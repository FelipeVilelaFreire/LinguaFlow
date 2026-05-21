# LinguaFlow Docs

Indice central da documentacao do projeto. A raiz do repositorio deve ficar enxuta: `README.md`, `CLAUDE.md` e `CODEX.md`. O restante vive aqui.

## Produto

- [Product Spec](product/product-spec.md): visao canonica do produto, modos, telas e loop de aprendizado.
- [Current Validation Mode](product/current-validation.md): situacao atual do projeto: validar aprendizado real com uso diario antes de vender.
- [Strategy](product/strategy.md): estrategia de produto e posicionamento.
- [Game Concept](product/game-concept.md): conceito narrativo/gameficado e evolucao futura.

## Como Usar Os Docs

Documentos canonicos devem ficar nas pastas por assunto:

- `product/`: decisoes de produto, validacao, posicionamento e conceito.
- `architecture/`: fronteiras tecnicas e responsabilidades entre backend, shared-core, web, mobile e admin.
- `content/`: regras de conteudo, seeds, historia, personagens e inventario narrativo.
- `features/`: especificacoes de funcionalidades especificas.
- `design/`: sistema visual, diretrizes e assets.
- `archive/`: material antigo preservado como referencia, nao como fonte principal.

Ao criar um novo `.md`, prefira atualizar este indice ou o `README.md` da pasta correspondente. Isso evita documentos soltos e reduz bagunca.

## Conteudo

- [Content Generation](content/content-generation.md): regras de geracao e populacao de conteudo.
- [ES A1 Story](content/es-a1/story.md): biblia narrativa da serie A1.
- [ES A1 Characters](content/es-a1/characters.md): perfis e regras de personagens.
- [ES A1 Inventory System](content/es-a1/inventory-system.md): mochila, itens, raridades e item moments.
- [Seed ES Briefing](content/seeds/briefing-seed-es.md): briefing para seed de aventura ES.
- [Study Seed ES A1](content/seeds/study-seed-es-a1.md): seed de estudo guiado ES A1.

## Design

- [Design System](design/design-system.md): diretrizes visuais ativas.
- [ES Character Image Prompts](design/characters-es-image-prompts.md): prompts de imagem dos personagens ES.

## Arquitetura

- [Backend](architecture/backend.md): arquitetura Django/API.
- [Frontend Web](architecture/frontend-web.md): arquitetura do app web.
- [Admin](architecture/frontend-admin.md): arquitetura do admin React.
- [Admin Split](architecture/admin.md): divisao entre Django Admin e React Admin.

## Features

- [Guided Study](features/guided-study.md): especificacao da aba de estudo guiado.

## Arquivo

- [Implementation Spec Legacy](archive/implementation-spec-legacy.md): especificacao antiga preservada para referencia. Nao tratar como fonte canonica sem comparar com os documentos atuais.
- [Product Logic Legacy](archive/product-logic-legacy.md): versao antiga das regras de produto, substituida por Product Spec.
- [Roadmap Legacy](archive/roadmap-legacy.md): roadmap temporal antigo.
- [Design Prompts Legacy](archive/design-prompts-legacy.md): prompts soltos de design, preservados como referencia.
- [Design System Context Legacy](archive/design-system-context-legacy.md): dump antigo de contexto visual para prompts.
- [Goal System Legacy](archive/goal-system-legacy.md): especificacao curta substituida pelo Product Spec.

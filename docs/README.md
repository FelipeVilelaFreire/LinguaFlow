# LinguaFlow Docs

Índice central da documentação do projeto. A raiz do repositório deve ficar enxuta: `README.md`, `README.pt-BR.md`, `CLAUDE.md` e `AGENTS.md`. O restante vive aqui.

## Produto

- [Product Spec](product/product-spec.md): Visão canônica do produto, modos, telas e loop de aprendizado.
- [Current Validation Mode](product/current-validation.md): Validação de aprendizado com uso diário antes da monetização.
- [Strategy](product/strategy.md): Estratégia de produto e posicionamento de mercado.
- [Game Concept](product/game-concept.md): Conceito narrativo, gamificação e evolução futura de RPG.
- [Business Model](product/business-model.md): Projeções financeiras, custos operacionais e CAC/LTV.

## Como Usar Os Docs

Documentos canônicos devem ficar nas pastas por assunto:

- `product/`: Decisões de produto, validação, posicionamento, conceito e modelo de negócios.
- `architecture/`: Fronteiras técnicas e responsabilidades entre backend, shared-core, web, mobile e admin.
- `content/`: Regras de conteúdo, seeds, história, personagens e inventário narrativo.
- `features/`: Especificações de funcionalidades específicas.
- `design/`: Sistema visual, diretrizes, assets e prompts.

Ao criar um novo `.md`, prefira atualizar este índice ou o `README.md` da pasta correspondente. Isso evita documentos soltos e reduz bagunça.

## Conteúdo

- [Content Generation](content/content-generation.md): Diretrizes de geração e população de conteúdo.
- [ES A1 Story](content/es-a1/story.md): Bíblia narrativa da série A1 em Espanhol.
- [ES A1 Characters](content/es-a1/characters.md): Perfis, falas e regras de personagens.
- [ES A1 Inventory System](content/es-a1/inventory-system.md): Funcionamento de mochila, baús, itens, raridades e drop moments.
- [Seed ES Briefing](content/seeds/briefing-seed-es.md): Parâmetros para semente de aventura em Espanhol.
- [Study Seed ES A1](content/seeds/study-seed-es-a1.md): Semente de estudo guiado e lições em Espanhol A1.

## Design

- [Design System](design/design-system.md): Diretrizes visuais ativas.
- [ES Character Image Prompts](design/characters-es-image-prompts.md): Prompts de imagem para geração dos avatares de personagens em Espanhol.

## Arquitetura

- [Backend](architecture/backend.md): Arquitetura Django / API de serviços.
- [Frontend Web](architecture/frontend-web.md): Arquitetura do app web Next.js.
- [Admin](architecture/frontend-admin.md): Arquitetura do painel de administração React Vite.
- [Admin Split](architecture/admin.md): Divisão de responsabilidade entre Django Admin e React Admin.
- [Admin Spec](architecture/admin-spec.md): Especificações e regras visuais do painel admin.
- [Render-Only BFF Audit](architecture/render-only-bff-audit.md): Auditoria e limites de segurança das rotas de BFF.
- [Frontend Web Parity Audit](architecture/frontend-web-parity-gap-audit.md): Auditoria de lacunas de paridade em relação à versão legada.
- [Parity Audit Execution](../PARITY-AUDIT-EXECUTION.md): Planilha ativa de tarefas pendentes e progresso de paridade.

## Features

- [Guided Study](features/guided-study.md): Especificação da aba de estudo guiado.
- [Adventure TTS](features/adventure-tts.md): Integração e regras do sistema Text-to-Speech de falas da aventura.

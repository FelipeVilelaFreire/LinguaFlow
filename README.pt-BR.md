# 🌊 LinguaFlow

> **"Aprenda idiomas vivendo a história."**
> O LinguaFlow é uma plataforma premium de aprendizado de idiomas altamente gamificada de última geração. Ele combina uma narrativa imersiva de RPG (Modo Aventura) com práticas pedagógicas estruturadas (Modo Estudo), tudo envolvido em uma experiência visual e interativa de alta fidelidade.

---

## 🎮 O Conceito de Gamificação

O LinguaFlow divide o processo de aprendizado em dois módulos distintos e harmonizados:

### 1. ⚔️ Modo Aventura (Jornada Narrativa e RPG)
- **Caminho Progressivo de RPG:** O estudante avança por um mapa visual sinuoso composto por **25 Fases** por temporada. A progressão é bloqueada; é necessário concluir as fases anteriores e os checkpoints de seção para continuar avançando.
- **Imersão Narrativa:** Diálogos interativos com NPCs locais, contextos com escolhas orientadas pela história e consequências.
- **Sistema de Inventário e Recompensas:** Ganhe baús de tesouro contendo vocabulário, itens com diferentes raridades (Comum, Raro, Épico, Lendário) e equipamentos. Os itens correspondem a palavras reais estudadas e concedem melhorias específicas.
- **O Obstáculo (Gate):** A seção final de cada fase é um portal travado chamado "Obstáculo", com foco em produção ativa de frases. Errar respostas trava o portal, forçando o estudante a revisar o conteúdo antes de tentar novamente.
- **Batalhas de Chefe:** A fase 25 encerra a temporada com uma batalha épica de chefe, testando todo o vocabulário e a gramática aprendida ao longo do caminho.

### 2. 📖 Modo Estudo Guiado (Reforço Estruturado)
- **Modular e Livre:** Independente das travas narrativas da aventura, os estudantes podem praticar diretamente módulos, cenários e rotinas focadas.
- **StudyDays e Lições:** Práticas diárias estruturadas baseadas em situações da vida real (ex: pedir um café, perguntar direções).
- **Sistema de Repetição Espaçada (SRS):** Revisões inteligentes baseadas em algoritmos de fixação de memória para consolidar o vocabulário a longo prazo.

---

## 🏛️ Contrato de Arquitetura

Para garantir a consistência multiplataforma e um fluxo de conteúdo confiável, o projeto adere a uma separação rígida de responsabilidades em quatro camadas:

```
                  ┌─────────────────────────────────┐
                  │        Backend Django           │  ◄── FONTE DA VERDADE
                  │  (Regras de negócio, Seeds, Auth)│
                  └────────────────┬────────────────┘
                                   │  API (JWT)
                  ┌────────────────▼────────────────┐
                  │       Package shared-core       │  ◄── O CÉREBRO
                  │   (Hooks, Services, Strings)    │
                  └──────┬─────────┬─────────┬──────┘
                         │         │         │
      ┌──────────────────▼──┐      │      ┌──▼──────────────────┐
      │    Next.js Web      │      │      │     Expo Mobile     │  ◄── CLIENTES APENAS
      │ (CSS Modules/Vars)  │      │      │   (StyleSheet UI)   │      DE RENDERIZAÇÃO
      └─────────────────────┘      │      └─────────────────────┘
                                   │
                  ┌────────────────▼────────────────┐
                  │       React Vite Admin          │  ◄── CONFIG-DRIVEN
                  │  (Painel operacional admin)     │
                  └─────────────────────────────────┘
```

1. **Django Backend (`backend/`) — *Fonte da Verdade***
   - Centraliza as validações, persistência de dados, integridade de progresso do usuário, processamento de sementes (seeds), economia de recompensas (loot) e autenticação de segurança.
2. **Shared-Core (`frontend/packages/shared-core/`) — *O Cérebro***
   - Centraliza todos os tipos de domínio, chamadas de serviço de API, hooks de estado compartilhado, algoritmo de SRS e dicionário global de traduções de interface (i18n).
3. **Web Client (`frontend/web/`) — *Renderização Web***
   - Aplicação Next.js que apenas desenha o layout e os componentes. Não faz chamadas diretas ao banco de dados; consome puramente os hooks do `shared-core`. Utiliza **Vanilla CSS Modules** (não usa Tailwind).
4. **Mobile Client (`frontend/mobile/`) — *Renderização Native Expo***
   - Aplicativo Expo/React Native usando empacotadores nativos. Compartilha os mesmos hooks e tipos com o projeto web. Utiliza **React Native StyleSheet** padrão (não usa NativeWind).
5. **Painel Admin (`frontend/admin/`) — *Command Center Declarativo***
   - Projeto React Vite separado para operadores gerenciarem o catálogo de conteúdo, verificarem a integridade das seeds de idiomas, analisarem métricas de retenção e testarem cenários financeiros do modelo de negócios.

---

## 📁 Mapa de Estrutura do Repositório

```txt
LinguaFlow/
├── backend/                   # Backend Django REST Framework
│   ├── apps/                  # Aplicações Django modulares (accounts, adventure, learning...)
│   └── config/                # Configurações do projeto Django
├── frontend/                  # Monorepo do lado do cliente (frontends)
│   ├── admin/                 # Painel administrativo React Vite (ferramenta operacional)
│   ├── mobile/                # Aplicativo React Native Expo (cliente nativo de estudo)
│   ├── packages/
│   │   └── shared-core/       # Biblioteca TypeScript central (hooks, tipos, serviços API, traduções)
│   └── web/                   # Aplicativo Next.js para navegadores (cliente web de estudo)
├── docs/                      # Especificações arquiteturais, seeds de conteúdo e auditorias
│   ├── architecture/          # Limites de plataformas, esquemas do admin e contratos de API
│   ├── content/               # Parâmetros de seeds em espanhol/italiano e bíblias narrativas
│   ├── design/                # Tokens de cores, referências visuais e diretrizes de design
│   ├── features/              # Especificações de funcionalidades (sistemas TTS, fórmulas de baús, etc.)
│   └── product/               # Estratégia de validação de mercado e modelo de negócios
└── bats/                      # Scripts de automação do Windows (.bat) para desenvolvimento local
```

---

## 🚀 Como Rodar o Projeto

### 1. Pré-requisitos
- Python 3.10 ou superior
- Node.js 18 ou superior (npm)

### 2. Configurando o Backend
```bash
cd backend
python -m venv .venv
# No Windows:
.venv\Scripts\activate
# No macOS/Linux:
source .venv/bin/activate

pip install -r requirements.txt
python manage.py migrate

# Popular o banco de dados com conteúdo pedagógico:
python manage.py seed_es_full
python manage.py seed_it_study
python manage.py seed_de_study

python manage.py runserver 8001
```
A API Django estará disponível em `http://localhost:8001/api/`.

### 3. Configurando o Frontend
Instale as dependências a partir da raiz do monorepo (os pacotes são linkados automaticamente via workspaces):
```bash
# Entrar no pacote compartilhado e compilar:
cd frontend/packages/shared-core
npm install
npm run build

# Para rodar o App Web (Next.js):
cd ../../web
npm install
npm run dev  # Disponível em http://localhost:3000

# Para rodar o Painel Admin (React Vite):
cd ../admin
npm install
npm run dev  # Disponível em http://localhost:5178

# Para rodar o App Mobile (Expo):
cd ../mobile
npm install
npm run dev  # Inicia o servidor do Expo
```

---

## 🛠️ Automação (Windows)

Para desenvolvedores no Windows, existem atalhos em lote na pasta `bats/`:
- **`bats\setup.bat`** - Instala dependências globais e compila os pacotes compartilhados.
- **`bats\dev.bat`** - Inicia concorrentemente os servidores de desenvolvimento do web, mobile e backend.
- **`bats\backend\setup.bat`** - Instala requisitos do Python, roda as migrations e popula as seeds mocks.
- **`bats\backend\migrations.bat`** - Gera e aplica alterações de modelos do Django.

---

## 📜 Contrato do Desenvolvedor & Regras

1. **Textos e Localização (i18n):** Nunca insira textos fixos no código JSX (hardcoded). Todo conteúdo textual visível deve morar em `frontend/packages/shared-core/src/constants/strings/{pt-BR,en,de-DE}.ts`. Qualquer chave nova deve ser incluída nos três arquivos de idiomas antes de ser invocada no front.
2. **Sem Tailwind no Web e Admin:** O projeto web usa Vanilla CSS Modules. O admin usa estruturas config-driven e estilização com variáveis CSS nativas (prefixadas com `--admin-*`).
3. **Sem NativeWind no Mobile:** Utilize o `StyleSheet.create` padrão do React Native em conjunto com os tokens visuais importados do `shared-core`.
4. **Compilação do Shared-Core:** Toda alteração em hooks, tipos ou chamadas de API feitas dentro de `shared-core` exige sua compilação para atualizar os frontends clientes:
   ```bash
   cd frontend/packages/shared-core
   npm run typecheck
   npm run build
   ```

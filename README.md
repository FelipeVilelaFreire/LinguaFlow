# 🌊 LinguaFlow

> **"Learn languages by living the story."**
> LinguaFlow is a premium, highly gamified, state-of-the-art language learning platform. It blends immersive RPG storytelling (Adventure Mode) with structured pedagogical practice (Guided Study Mode), wrapped in a high-fidelity visual and interactive experience.

---

## 🎮 The Gamification Concept

LinguaFlow splits the learning process into two distinct, harmonized modules:

### 1. ⚔️ Adventure Mode (RPG & Narrative Journey)
- **Progressive RPG Path:** The learner advances through a winding visual path of **25 Phases** per season. Progression is locked; you must clear previous phases and section checkpoints to progress.
- **Narrative Immersion:** Interactive dialogues with local NPCs, story-driven context, and choices.
- **Inventory & Loot System:** Earn chests containing vocabulary words, items of varying rarities (Common, Rare, Epic, Legendary), and equipment. Items correspond to active vocabulary and give specific boosts.
- **The Obstacle (Gate):** The final section of each phase is a gated "Obstacle" featuring active sentence production. Mistakes freeze the gate, forcing the learner to review before trying again.
- **Boss Battles:** Phase 25 concludes the season with a climatic Boss Battle testing all acquired vocabulary and grammar.

### 2. 📖 Guided Study Mode (Structured Reinforcement)
- **Modular & Free:** Independent of narrative locks, learners can jump into focused modules, scenarios, and study routines.
- **StudyDays & Lessons:** Structured daily practices mapped to real-life situations (e.g., ordering coffee, asking for directions).
- **Spaced Repetition System (SRS):** Smart, algorithm-driven vocabulary reviews to solidify long-term memory retention.

---

## 🏛️ Architecture Contract

To support cross-platform consistency and a reliable content system, the project adheres to a strict division of labor across four layers:

```
                  ┌─────────────────────────────────┐
                  │        Django Backend           │  ◄── SOURCE OF TRUTH
                  │  (Business rules, Seeds, Auth)  │
                  └────────────────┬────────────────┘
                                   │  API (JWT)
                  ┌────────────────▼────────────────┐
                  │       shared-core Package       │  ◄── THE BRAIN
                  │   (Hooks, Services, Strings)    │
                  └──────┬─────────┬─────────┬──────┘
                         │         │         │
      ┌──────────────────▼──┐      │      ┌──▼──────────────────┐
      │    Next.js Web      │      │      │     Expo Mobile     │  ◄── RENDER-ONLY
      │ (CSS Modules/Vars)  │      │      │   (StyleSheet UI)   │      CLIENTS
      └─────────────────────┘      │      └─────────────────────┘
                                   │
                  ┌────────────────▼────────────────┐
                  │       Vite React Admin          │  ◄── CONFIG-DRIVEN
                  │   (Operational dashboard)       │
                  └─────────────────────────────────┘
```

1. **Django Backend (`backend/`) — *Source of Truth***
   - Owns validation, data persistence, user progress integrity, seed data ingestion, loot economy rules, and secure auth checks.
2. **Shared-Core (`frontend/packages/shared-core/`) — *The Brain***
   - Centralizes all domain types, API services, react hooks, SRS algorithms, unified state machines, and localized UI strings.
3. **Web Client (`frontend/web/`) — *Render-Only Web***
   - Next.js application that only renders layout and UI. Fetches no direct database; uses the shared-core API hooks. Uses **Vanilla CSS Modules** (no Tailwind).
4. **Mobile Client (`frontend/mobile/`) — *Render-Only Native Expo***
   - Expo/React Native app using native UI wrappers. Shares hooks and types with the web project. Uses **React Native StyleSheet** (no NativeWind).
5. **Admin Hub (`frontend/admin/`) — *Config-Driven Command Center***
   - Separate React Vite application for operators to audit user retention, inspect seed coverage, configure rewards, and run financial projections.

---

## 📁 Repository Directory Map

```txt
LinguaFlow/
├── backend/                   # Django REST Framework backend
│   ├── apps/                  # Modular backend applications (accounts, adventure, learning...)
│   └── config/                # Main Django config & settings
├── frontend/                  # Active client monorepo
│   ├── admin/                 # Vite React Admin application (operational tool)
│   ├── mobile/                # React Native Expo app (native client)
│   ├── packages/
│   │   └── shared-core/       # Core TypeScript library (shared hooks, types, API services, i18n strings)
│   └── web/                   # Next.js web application (learner client)
├── docs/                      # Architectural specs, content seeds, and developer audits
│   ├── architecture/          # Multi-platform boundaries, admin schemas, and API contracts
│   ├── content/               # Spanish/Italian seed parameters and story bibles
│   ├── design/                # Color tokens, visual references, and prompt blueprints
│   ├── features/              # Feature specifications (TTS systems, chest formulas, etc.)
│   └── product/               # Product strategy, validation methodology, and business model
└── bats/                      # Windows automation scripts (.bat) for local development
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Python 3.10+
- Node.js 18+ (npm)

### 2. Backend Setup
```bash
cd backend
python -m venv .venv
# On Windows:
.venv\Scripts\activate
# On macOS/Linux:
source .venv/bin/activate

pip install -r requirements.txt
python manage.py migrate

# Seed databases with language content:
python manage.py seed_es_full
python manage.py seed_it_study
python manage.py seed_de_study

python manage.py runserver 8001
```
The Django API will be live at `http://localhost:8001/api/`.

### 3. Frontend Development
Install dependencies from the workspace root (packages are linked via workspace configuration):
```bash
# In the frontend packages:
cd frontend/packages/shared-core
npm install
npm run build

# To run the Next.js Web App:
cd ../../web
npm install
npm run dev  # Runs on http://localhost:3000

# To run the React Vite Admin:
cd ../admin
npm install
npm run dev  # Runs on http://localhost:5178

# To run the React Native Mobile App:
cd ../mobile
npm install
npm run dev  # Starts Expo server
```

---

## 🛠️ Automation (Windows)

For developers on Windows, shortcut scripts are available under `bats/`:
- **`bats\setup.bat`** - Installs dependencies and builds the workspace packages in a single run.
- **`bats\dev.bat`** - Launches active web, mobile, and backend servers.
- **`bats\backend\setup.bat`** - Installs Python requirements, runs migrations, and populates mock seeds.
- **`bats\backend\migrations.bat`** - Safely makes and applies Django model changes.

---

## 📜 Developer Contract & Rules

1. **Strings & Localisation:** Never hardcode visible text. Centralize all copy in `frontend/packages/shared-core/src/constants/strings/{pt-BR,en,de-DE}.ts`. Every new key must be added to all three files before use.
2. **No Tailwind in Web or Admin:** Web uses Vanilla CSS Modules. Admin uses config-driven layouts with custom CSS variables (prefixed with `--admin-*`).
3. **No NativeWind in Mobile:** Use `StyleSheet.create` combined with theme tokens from `shared-core`.
4. **Shared-Core Rebuilds:** After modifying shared hooks, types, or services under `shared-core`, you must typecheck and build it so changes propagate to the clients:
   ```bash
   cd frontend/packages/shared-core
   npm run typecheck
   npm run build
   ```

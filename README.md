# LinguaFlow

Language learning platform for daily study in real-life situations.

## Structure

- `backend/`: Django + Django REST Framework.
- `frontend-web/`: React + Vite + Tailwind CSS.
- `admin/`: separate, modular, config-driven React administrative interface.
- `docs/`: documentation organized by product, content, design, architecture, and features.

## Documentation

Start at [`docs/README.md`](docs/README.md).

Main documents:

- Product: [`docs/product/product-spec.md`](docs/product/product-spec.md)
- Content ES A1: [`docs/content/es-a1/story.md`](docs/content/es-a1/story.md)
- Characters ES A1: [`docs/content/es-a1/characters.md`](docs/content/es-a1/characters.md)
- Backend Architecture: [`docs/architecture/backend.md`](docs/architecture/backend.md)
- Frontend Web Architecture: [`docs/architecture/frontend-web.md`](docs/architecture/frontend-web.md)

## Product Model

LinguaFlow splits learning into two main modules:

- **Adventure**: story/RPG mode, progressive and locked. The user advances by passing stages, sections, and gates.
- **Study**: free mode, guided by modules, scenarios, lessons, and StudyDays. The user can practice without relying on unlocking the adventure.

The two modules are separated in flow and progress, but they must follow the same pedagogical rhythm. Each language/season must have Adventure and Study seeds with equivalent weights of content, vocabulary, phrases, explanations, and practice.

## Run Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_es_full
python manage.py seed_it_study
python manage.py seed_de_study
python manage.py runserver 8001
```

API: `http://localhost:8001/api/`

## Run Frontend

```bash
cd frontend-web
npm install
npm run dev
```

App: `http://localhost:5173`

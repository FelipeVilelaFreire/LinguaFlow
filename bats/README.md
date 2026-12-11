# Local Automation

Use these scripts from the repository root.

```bat
bats\setup.bat
bats\dev.bat
bats\migrations.bat
bats\seed.bat
```

`setup.bat` is the one-time setup-from-zero flow based on this repository's current architecture:

- creates/uses the `linguaflow` Conda env
- installs backend requirements and runs Django migrations
- installs and builds `frontend\packages\shared-core`
- installs the new `frontend\web` Next app
- installs the new `frontend\mobile` Expo app
- installs and builds the new `frontend\admin` app
- runs `python manage.py check`, `makemigrations`, and `migrate`
- optionally opens `bats\seed.bat` to validate Adventure seeds and seed ES/IT/DE
- installs `frontend-web` only as the temporary legacy app for QA comparison

`migrations.bat` only syncs the backend database:

- activates the `linguaflow` Conda env
- runs `python manage.py check`
- runs `python manage.py makemigrations`
- runs `python manage.py migrate`
- does not run seeds

`seed.bat` only runs backend seeds:

- activates the `linguaflow` Conda env
- validates Adventure seed language with `validate_adventure_seed_language`
- offers the same seed choices: ES, IT, DE, ES+IT, ES+DE, IT+DE, or all
- runs Adventure sections and guided study seeds for the selected languages
- does not run migrations

Backend-specific helpers live under `bats\backend\`:

```bat
bats\backend\setup.bat
bats\backend\admin-superuser.bat
bats\backend\migrations.bat
```

`bats\backend\admin-superuser.bat` creates or updates the local React Admin
staff account through `python manage.py ensure_dev_superuser`. It defaults to
`admin` / `admin123` for local development unless the
`DJANGO_SUPERUSER_*` environment variables are set first.

`bats\backend\setup.bat` is kept as a compatibility backend helper. Prefer
`bats\seed.bat` for the normal seed-only flow. It runs
`python manage.py validate_adventure_seed_language` before seeding. Adventure
seed structure is documented in `docs\architecture\adventure-seeds.md`; keep
catalog data split by language into scenarios, phrases, phase metadata,
characters and items.

Do not add new automation under `backend\bats`; `bats\` is the single automation root.

`dev.bat` opens a menu so you can choose exactly what to run. It launches the selected services in Windows Terminal using one tab per service:

- `1`: Web - backend + web
- `2`: Mobile - backend + mobile
- `3`: Admin - backend + admin
- `4`: Web + Mobile - backend + web + mobile
- `5`: Web + Admin - backend + web + admin
- `6`: Mobile + Admin - backend + mobile + admin
- `7`: Web + Mobile + Admin - backend + web + mobile + admin
- `8`: Everything with legacy - backend + web + mobile + admin + frontend-web
- `9`: Backend only

The legacy `frontend-web/` app remains available during migration QA, but the target apps are `frontend/web/`, `frontend/mobile/`, and `frontend/admin/`.

# Automation Scripts

Copy these files to the generated project's `bats/` folder.

- `setup.bat`: one-time local setup. It creates/uses the Conda env, installs
  backend dependencies, copies `.env.example` only when `.env` is missing, runs
  SQLite local migrations, runs `ensure_dev_superuser`, installs shared-core,
  web, mobile, and optional admin dependencies, then opens Windows Terminal tabs.
- `dev.bat`: daily launcher. It opens one Windows Terminal tab per selected
  service and does not close existing terminals.

Rules:

- Keep scripts in `bats/`; do not leave them at project root.
- Do not overwrite `.env`, `.env.local`, or local secrets.
- Django local setup uses SQLite by default, not PostgreSQL.
- Do not call interactive `createsuperuser`.
- Demo/dev credentials in scripts or docs must satisfy the shared password
  policy: minimum 8 characters, uppercase, lowercase, and number.
- Remove admin/mobile/web blocks only when the blueprint explicitly omits that
  platform.
- Shared-core is normally built during setup. Use the watch option only when
  actively editing shared-core.

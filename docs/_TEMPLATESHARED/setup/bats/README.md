# Batch Scripts

Generated projects should include a root `bats/` folder for Windows-friendly
local commands.

## Required Files

```text
bats/
  README.md
  setup.bat
  dev.bat
```

## `setup.bat`

The setup script should:

- verify Node and Python are available;
- create backend virtualenv when the project uses Django;
- install backend dependencies;
- install frontend dependencies;
- copy `.env.example` to `.env` only when `.env` does not exist;
- run Django migrations;
- run seed command;
- run `ensure_dev_superuser`.

## `dev.bat`

The dev script should start the local development processes needed for the
project, usually:

- Django backend;
- public web app;
- admin app;
- mobile app instructions or Expo start when mobile is included.

If multiple terminals are required, say so in `bats/README.md`.

## Rule

Scripts are helpers, not the source of truth. Document the underlying commands
in each app README too.

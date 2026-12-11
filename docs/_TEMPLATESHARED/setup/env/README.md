# Environment Files

Generated projects must include committed `.env.example` files and ignore local
`.env`, `.env.local`, `.env.development.local`, and `.env.production.local`
files.

## Required Examples

Use the project shape to decide which files exist:

```text
.env.example
backend/.env.example
web/.env.example
frontend/.env.example
mobile/.env.example
```

Root `.env.example` is optional and should only contain monorepo orchestration
values. Surface-specific runtime values belong beside each app.

## Backend Example

Generated Django projects should default to SQLite locally and be
PostgreSQL-ready for staging/production.

```env
SECRET_KEY=dev-only-change-me
DJANGO_SETTINGS_MODULE=config.settings.development
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

DATABASE_ENGINE=sqlite
DATABASE_NAME=db.sqlite3

# Production/staging may use DATABASE_URL or explicit PostgreSQL fields.
# DATABASE_URL=postgresql://user:password@host:5432/database
# DATABASE_ENGINE=postgresql
# DATABASE_NAME=
# DATABASE_USER=
# DATABASE_PASSWORD=
# DATABASE_HOST=
# DATABASE_PORT=5432

CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
CSRF_TRUSTED_ORIGINS=http://localhost:3000,http://localhost:5173

JWT_ACCESS_TOKEN_LIFETIME=60
JWT_REFRESH_TOKEN_LIFETIME=7

DJANGO_SUPERUSER_EMAIL=admin@localhost.test
DJANGO_SUPERUSER_USERNAME=admin
DJANGO_SUPERUSER_PASSWORD=ChangeMeLocal123!
DJANGO_SUPERUSER_RESET_PASSWORD=false

# Optional sensitive/admin operations.
ADMIN_MASTER_PASSWORD=
SEED_TOKEN=

# Optional integrations.
GOOGLE_MAPS_API_KEY=
PEXELS_API_KEY=

# Optional email.
EMAIL_HOST=
EMAIL_PORT=587
EMAIL_HOST_USER=
EMAIL_HOST_PASSWORD=
EMAIL_USE_TLS=True

# Optional media storage: AWS S3 or Cloudflare R2-compatible S3.
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_S3_BUCKET_NAME=
AWS_S3_REGION_NAME=us-east-1
AWS_S3_ENDPOINT_URL=
AWS_S3_CUSTOM_DOMAIN=
AWS_DEFAULT_ACL=
MEDIA_URL=/media/

# Optional push notifications. Store the JSON as a single-line env value.
FIREBASE_SERVICE_ACCOUNT_JSON=
```

## Web Example

```env
NEXT_PUBLIC_USE_MOCKS=true
NEXT_PUBLIC_API_URL=http://localhost:8000/api

# Optional Firebase web push.
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_VAPID_KEY=
```

## Admin Frontend Example

The legacy `frontend/` folder is the admin app.

```env
VITE_API_URL=http://localhost:8000/api
VITE_WS_URL=ws://localhost:8000/ws
VITE_APP_ENV=development
```

## Mobile Example

Use the machine LAN IP for device testing; `localhost` points to the device.

```env
EXPO_PUBLIC_API_URL=http://YOUR_LOCAL_IP:8000/api
EXPO_PUBLIC_APP_NAME=ProjectName
EXPO_PUBLIC_APP_VERSION=1.0.0
EXPO_PUBLIC_ENVIRONMENT=development

EXPO_PUBLIC_ENABLE_ANALYTICS=false
EXPO_PUBLIC_ENABLE_PUSH_NOTIFICATIONS=false
EXPO_PUBLIC_ENABLE_MAPS=false

EXPO_PUBLIC_DEBUG_MODE=true
EXPO_PUBLIC_LOG_API_CALLS=true
```

## Rules

- Never commit real secrets.
- `.env.example` should make first run clear without production credentials.
- Keep public client variables prefixed correctly:
  `NEXT_PUBLIC_`, `VITE_`, or `EXPO_PUBLIC_`.
- Backend secrets never use public prefixes.
- If a feature is in the blueprint, its env keys must appear in the matching
  `.env.example`.
- If notifications/push exist, include Firebase public client vars where needed
  and `FIREBASE_SERVICE_ACCOUNT_JSON` on the backend.

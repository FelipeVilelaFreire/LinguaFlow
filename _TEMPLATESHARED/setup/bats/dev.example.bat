@echo off
setlocal

echo [dev] Starting local development services...

if exist backend\manage.py (
  start "backend" cmd /k "cd backend && call .venv\Scripts\activate.bat && python manage.py runserver 8000"
)

if exist web\package.json (
  start "web" cmd /k "cd web && npm run dev"
)

if exist frontend\package.json (
  start "admin" cmd /k "cd frontend && npm run dev"
)

if exist mobile\package.json (
  start "mobile" cmd /k "cd mobile && npm run start"
)

echo [dev] Services requested. Check the opened terminals for logs.
endlocal

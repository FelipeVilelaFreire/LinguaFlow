@echo off
setlocal

echo [setup] Checking local tools...
where python >nul 2>nul || (echo Python is required.& exit /b 1)
where node >nul 2>nul || (echo Node.js is required.& exit /b 1)

echo [setup] Preparing backend environment...
if not exist backend\.venv (
  python -m venv backend\.venv
)
call backend\.venv\Scripts\activate.bat
python -m pip install --upgrade pip
if exist backend\requirements.txt (
  pip install -r backend\requirements.txt
)

if not exist backend\.env (
  if exist backend\.env.example copy backend\.env.example backend\.env
)

echo [setup] Installing frontend dependencies...
if exist package.json (
  npm install
)

echo [setup] Running backend migrations and seed setup...
cd backend
python manage.py migrate
python manage.py seed_demo_data
python manage.py ensure_dev_superuser
cd ..

echo [setup] Done.
endlocal

@echo off
chcp 65001 > nul
title Setup {{DISPLAY_NAME}} - One-time setup

set "SCRIPT_DIR=%~dp0"
if "%SCRIPT_DIR:~-1%"=="\" set "SCRIPT_DIR=%SCRIPT_DIR:~0,-1%"
for %%I in ("%SCRIPT_DIR%") do set "SCRIPT_FOLDER=%%~nxI"
if /I "%SCRIPT_FOLDER%"=="bats" (
    for %%I in ("%SCRIPT_DIR%\..") do set "PROJECT_PATH=%%~fI"
) else (
    set "PROJECT_PATH=%SCRIPT_DIR%"
)

echo.
echo ==========================================
echo [1/6] Backend env and dependencies
echo ==========================================
cd /d "%PROJECT_PATH%\backend"
call conda create -n {{CONDA_ENV}} python=3.12 -y
call conda activate {{CONDA_ENV}}
pip install -r requirements.txt
if not exist .env copy .env.example .env

echo.
echo ==========================================
echo [2/6] Local SQLite migrations and dev admin
echo ==========================================
python manage.py makemigrations
python manage.py migrate
python manage.py ensure_dev_superuser

echo.
echo ==========================================
echo [3/6] Shared-core
echo ==========================================
cd /d "%PROJECT_PATH%\frontend\shared-core"
call npm install
call npm run build

echo.
echo ==========================================
echo [4/6] Web app
echo ==========================================
cd /d "%PROJECT_PATH%\frontend\web"
if not exist .env.local copy .env.example .env.local
call npm install

echo.
echo ==========================================
echo [5/6] Mobile app
echo ==========================================
cd /d "%PROJECT_PATH%\frontend\mobile"
if not exist .env copy .env.example .env
call npm install

:: ============================================================
:: ADMIN BLOCK
:: If Admin app is not generated, delete this block.
:: ============================================================
echo.
echo ==========================================
echo [6/6] Admin app
echo ==========================================
cd /d "%PROJECT_PATH%\frontend\admin"
if not exist .env copy .env.example .env
call npm install
:: ADMIN BLOCK END

echo.
echo ==========================================
echo Setup complete. Opening dev tabs...
echo ==========================================
pause

call :open_tab "backend" "%PROJECT_PATH%\backend" "call conda activate {{CONDA_ENV}} && python manage.py runserver 8000"
call :open_tab "web" "%PROJECT_PATH%\frontend\web" "npm run dev"
call :open_tab "mobile" "%PROJECT_PATH%\frontend\mobile" "npx expo start"
call :open_tab "admin" "%PROJECT_PATH%\frontend\admin" "npm run dev"

exit /b 0

:open_tab
set "TAB_TITLE=%~1"
set "TAB_PATH=%~2"
set "TAB_COMMAND=%~3"
if exist "%TAB_PATH%" (
  start "" wt -w 0 new-tab --title "%TAB_TITLE%" -d "%TAB_PATH%" cmd.exe /d /k "%TAB_COMMAND%"
  timeout /t 1 /nobreak > nul
) else (
  echo [skip] %TAB_TITLE% not found.
)
exit /b 0

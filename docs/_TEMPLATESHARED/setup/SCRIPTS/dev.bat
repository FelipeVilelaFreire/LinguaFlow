@echo off
chcp 65001 > nul
title {{DISPLAY_NAME}} Dev Launcher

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
echo {{DISPLAY_NAME}} daily dev
echo ==========================================
echo 1. Backend only
echo 2. Web only
echo 3. Mobile only
echo 4. Admin only
echo 5. Backend + Web
echo 6. Backend + Web + Mobile
echo 7. Backend + Web + Mobile + Admin
echo 8. Shared-core watch
echo.
set /p CHOICE="Choose: "

if "%CHOICE%"=="1" call :backend
if "%CHOICE%"=="2" call :web
if "%CHOICE%"=="3" call :mobile
if "%CHOICE%"=="4" call :admin
if "%CHOICE%"=="5" call :backend & call :web
if "%CHOICE%"=="6" call :backend & call :web & call :mobile
if "%CHOICE%"=="7" call :backend & call :web & call :mobile & call :admin
if "%CHOICE%"=="8" call :sharedcore

exit /b 0

:backend
call :open_tab "backend" "%PROJECT_PATH%\backend" "call conda activate {{CONDA_ENV}} && python manage.py runserver 8000"
exit /b 0

:web
call :open_tab "web" "%PROJECT_PATH%\frontend\web" "npm run dev"
exit /b 0

:mobile
call :open_tab "mobile" "%PROJECT_PATH%\frontend\mobile" "npx expo start"
exit /b 0

:admin
call :open_tab "admin" "%PROJECT_PATH%\frontend\admin" "npm run dev"
exit /b 0

:sharedcore
call :open_tab "shared-core" "%PROJECT_PATH%\frontend\shared-core" "npm run dev"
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

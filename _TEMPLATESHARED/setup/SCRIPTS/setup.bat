@echo off
setlocal EnableExtensions EnableDelayedExpansion
chcp 65001 >nul
title {{DISPLAY_NAME}} setup from zero

rem ============================================================
rem {{DISPLAY_NAME}} - one-time setup from zero
rem Target architecture:
rem   backend/              Django source of truth
rem   packages/shared-core/ Shared business logic
rem   web/                  Next.js render-only app
rem   mobile/               Expo render-only app
rem   admin/                Optional Vite React admin app
rem   frontend-web/         Optional legacy Vite app kept only for QA reference
rem ============================================================

set "SCRIPT_DIR=%~dp0"
if "%SCRIPT_DIR:~-1%"=="\" set "SCRIPT_DIR=%SCRIPT_DIR:~0,-1%"
for %%I in ("%SCRIPT_DIR%\..") do set "PROJECT_PATH=%%~fI"

set "CONDA_ENV={{CONDA_ENV}}"
set "PYTHON_VERSION=3.12"
set "BACKEND_PORT=8001"

echo.
echo ============================================================
echo {{DISPLAY_NAME}} - setup do zero
echo Projeto: "%PROJECT_PATH%"
echo Conda env: %CONDA_ENV%
echo ============================================================

call :require_command conda "Conda nao encontrado no PATH. Abra pelo Anaconda Prompt ou rode conda init primeiro."
if errorlevel 1 exit /b 1

call :require_command npm "npm nao encontrado no PATH. Instale Node.js LTS antes de continuar."
if errorlevel 1 exit /b 1

echo.
echo [1/8] Preparando ambiente Conda...
call conda env list | findstr /R /C:"^%CONDA_ENV% " /C:"^%CONDA_ENV%$" >nul 2>nul
if errorlevel 1 (
  echo Criando env "%CONDA_ENV%" com Python %PYTHON_VERSION%...
  call conda create -n %CONDA_ENV% python=%PYTHON_VERSION% -y
  if errorlevel 1 (
    echo ERRO: falha ao criar o ambiente Conda "%CONDA_ENV%".
    exit /b 1
  )
) else (
  echo Env "%CONDA_ENV%" ja existe.
)

call conda activate %CONDA_ENV%
if errorlevel 1 (
  echo ERRO: nao foi possivel ativar "%CONDA_ENV%".
  exit /b 1
)

echo.
echo [2/8] Instalando backend Django...
pushd "%PROJECT_PATH%\backend"
if errorlevel 1 (
  echo ERRO: pasta backend nao encontrada.
  exit /b 1
)
if not exist requirements.txt (
  echo ERRO: backend\requirements.txt nao encontrado.
  popd
  exit /b 1
)
python -m pip install --upgrade pip
if errorlevel 1 (
  echo ERRO: nao foi possivel atualizar pip.
  popd
  exit /b 1
)
pip install -r requirements.txt
if errorlevel 1 (
  echo ERRO: pip install -r requirements.txt falhou.
  popd
  exit /b 1
)
if exist .env.example if not exist .env (
  copy .env.example .env >nul
  echo Criado backend\.env a partir de backend\.env.example.
)
popd

echo.
echo [3/8] Sincronizando banco do backend...
pushd "%PROJECT_PATH%\backend"
echo.
echo --- Django check ---
python manage.py check
if errorlevel 1 (
  echo ERRO: python manage.py check falhou.
  popd
  exit /b 1
)
echo.
echo --- makemigrations ---
python manage.py makemigrations
if errorlevel 1 (
  echo ERRO: python manage.py makemigrations falhou.
  popd
  exit /b 1
)
echo.
echo --- migrate ---
python manage.py migrate
if errorlevel 1 (
  echo ERRO: python manage.py migrate falhou.
  popd
  exit /b 1
)
echo.
echo --- ensure_dev_superuser ---
python manage.py ensure_dev_superuser
if errorlevel 1 (
  echo ERRO: python manage.py ensure_dev_superuser falhou.
  popd
  exit /b 1
)
popd

echo.
echo [4/8] Instalando e buildando shared-core...
pushd "%PROJECT_PATH%\packages\shared-core"
if errorlevel 1 (
  echo ERRO: packages\shared-core nao encontrado.
  exit /b 1
)
call npm install
if errorlevel 1 (
  echo ERRO: npm install em packages\shared-core falhou.
  popd
  exit /b 1
)
call npm run build
if errorlevel 1 (
  echo ERRO: npm run build em packages\shared-core falhou.
  popd
  exit /b 1
)
popd

echo.
echo [5/8] Instalando web Next.js...
pushd "%PROJECT_PATH%\web"
if errorlevel 1 (
  echo ERRO: pasta web nao encontrada.
  exit /b 1
)
if exist .env.example if not exist .env.local (
  copy .env.example .env.local >nul
  echo Criado web\.env.local a partir de web\.env.example.
)
call npm install
if errorlevel 1 (
  echo ERRO: npm install em web falhou.
  popd
  exit /b 1
)
popd

echo.
echo [6/8] Instalando mobile Expo...
pushd "%PROJECT_PATH%\mobile"
if errorlevel 1 (
  echo ERRO: pasta mobile nao encontrada.
  exit /b 1
)
if exist .env.example if not exist .env (
  copy .env.example .env >nul
  echo Criado mobile\.env a partir de mobile\.env.example.
)
call npm install
if errorlevel 1 (
  echo ERRO: npm install em mobile falhou.
  popd
  exit /b 1
)
popd

echo.
echo [7/8] Instalando e buildando admin...
if exist "%PROJECT_PATH%\admin\package.json" (
  pushd "%PROJECT_PATH%\admin"
  if exist .env.example if not exist .env (
    copy .env.example .env >nul
    echo Criado admin\.env a partir de admin\.env.example.
  )
  call npm install
  if errorlevel 1 (
    echo ERRO: npm install em admin falhou.
    popd
    exit /b 1
  )
  call npm run build
  if errorlevel 1 (
    echo ERRO: npm run build em admin falhou.
    popd
    exit /b 1
  )
  popd
) else (
  echo admin nao encontrado; pulando app administrativo.
)

echo.
echo [8/8] Instalando frontend-web legado para QA...
if exist "%PROJECT_PATH%\frontend-web\package.json" (
  pushd "%PROJECT_PATH%\frontend-web"
  if exist .env.example if not exist .env (
    copy .env.example .env >nul
    echo Criado frontend-web\.env a partir de frontend-web\.env.example.
  )
  call npm install
  if errorlevel 1 (
    echo ERRO: npm install em frontend-web falhou.
    popd
    exit /b 1
  )
  popd
) else (
  echo frontend-web nao encontrado; pulando legado.
)

echo.
echo ============================================================
echo Setup concluido.
echo.
echo Arquitetura pronta:
echo - backend: fonte da verdade em Django
echo - packages\shared-core: logica compartilhada
echo - web: app Next.js render-only
echo - mobile: app Expo render-only
echo - admin: app administrativo opcional
echo - frontend-web: legado temporario apenas para QA/comparacao
echo.
echo Comandos de desenvolvimento:
echo - bats\dev.bat
echo - backend: cd backend ^& conda activate %CONDA_ENV% ^& python manage.py runserver %BACKEND_PORT%
echo - shared-core: cd packages\shared-core ^& npm run dev
echo - web: cd web ^& npm run dev
echo - mobile: cd mobile ^& npm run start
echo - admin: cd admin ^& npm run dev
echo ============================================================
echo.

set /p RUN_BACKEND_SEED="Rodar setup interativo de seeds do backend agora? (S/N): "
if /I "%RUN_BACKEND_SEED%"=="S" (
  if exist "%PROJECT_PATH%\bats\backend\setup.bat" (
    call "%PROJECT_PATH%\bats\backend\setup.bat"
    if errorlevel 1 (
      echo AVISO: setup de seeds falhou ou foi interrompido.
    )
  ) else (
    echo bats\backend\setup.bat nao encontrado; pulando seeds interativos.
  )
)

set /p OPEN_DEV="Abrir o ambiente dev agora? (S/N): "
if /I "%OPEN_DEV%"=="S" (
  call "%PROJECT_PATH%\bats\dev.bat"
)

pause
exit /b 0

:require_command
where %~1 >nul 2>nul
if errorlevel 1 (
  echo ERRO: %~2
  exit /b 1
)
exit /b 0

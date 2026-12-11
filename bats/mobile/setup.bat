@echo off
setlocal EnableExtensions
chcp 65001 >nul
title LinguaFlow mobile setup

set "SCRIPT_DIR=%~dp0"
if "%SCRIPT_DIR:~-1%"=="\" set "SCRIPT_DIR=%SCRIPT_DIR:~0,-1%"
for %%I in ("%SCRIPT_DIR%\..\..") do set "PROJECT_PATH=%%~fI"

echo.
echo ============================================================
echo LinguaFlow - setup mobile Expo
echo Projeto: "%PROJECT_PATH%"
echo ============================================================

call :require_command npm "npm nao encontrado no PATH. Instale Node.js LTS antes de continuar."
if errorlevel 1 goto :fail

echo.
echo [1/2] Instalando e buildando shared-core...
pushd "%PROJECT_PATH%\frontend\packages\shared-core"
call npm install
if errorlevel 1 (
  popd
  echo ERRO: npm install em frontend\packages\shared-core falhou.
  goto :fail
)
call npm run build
if errorlevel 1 (
  popd
  echo ERRO: npm run build em frontend\packages\shared-core falhou.
  goto :fail
)
popd

echo.
echo [2/2] Instalando mobile Expo...
pushd "%PROJECT_PATH%\frontend\mobile"
if exist .env.example if not exist .env (
  copy .env.example .env >nul
  echo Criado frontend\mobile\.env a partir de frontend\mobile\.env.example.
)
call npm install
if errorlevel 1 (
  popd
  echo ERRO: npm install em frontend\mobile falhou.
  goto :fail
)
popd

echo.
echo ============================================================
echo Setup mobile concluido.
echo.
echo Para abrir:
echo   cd frontend\mobile
echo   npm run start
echo ============================================================
echo.
pause
exit /b 0

:require_command
where %~1 >nul 2>nul
if errorlevel 1 (
  echo ERRO: %~2
  exit /b 1
)
exit /b 0

:fail
echo.
echo Setup mobile interrompido. Veja o erro acima.
echo.
pause
exit /b 1

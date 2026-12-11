@echo off
setlocal EnableExtensions
chcp 65001 >nul
title LinguaFlow migrations

rem ============================================================
rem LinguaFlow - migrations only
rem Runs Django check, makemigrations, and migrate. No seeds.
rem ============================================================

set "SCRIPT_DIR=%~dp0"
if "%SCRIPT_DIR:~-1%"=="\" set "SCRIPT_DIR=%SCRIPT_DIR:~0,-1%"
for %%I in ("%SCRIPT_DIR%\..") do set "PROJECT_PATH=%%~fI"

set "CONDA_ENV=linguaflow"

echo.
echo ============================================================
echo LinguaFlow - migrations
echo Projeto: "%PROJECT_PATH%"
echo Conda env: %CONDA_ENV%
echo ============================================================

call :require_command conda "Conda nao encontrado no PATH. Abra pelo Anaconda Prompt ou rode conda init primeiro."
if errorlevel 1 goto :fail

echo.
echo Ativando ambiente conda...
call conda activate %CONDA_ENV%
if errorlevel 1 (
  echo ERRO: nao foi possivel ativar "%CONDA_ENV%".
  goto :fail
)

set PYTHONIOENCODING=utf-8

pushd "%PROJECT_PATH%\backend"
if errorlevel 1 goto :fail

echo.
echo [1/3] Django check...
python manage.py check
if errorlevel 1 (
  echo ERRO: python manage.py check falhou.
  popd
  goto :fail
)

echo.
echo [2/3] makemigrations...
python manage.py makemigrations
if errorlevel 1 (
  echo ERRO: python manage.py makemigrations falhou.
  popd
  goto :fail
)

echo.
echo [3/3] migrate...
python manage.py migrate
if errorlevel 1 (
  echo ERRO: python manage.py migrate falhou.
  popd
  goto :fail
)

popd

echo.
echo ============================================================
echo Migrations concluidas. Banco sincronizado com os models.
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
echo Migrations interrompidas. Veja o erro acima.
echo.
pause
exit /b 1

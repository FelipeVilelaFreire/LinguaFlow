@echo off
setlocal EnableExtensions
chcp 65001 >nul
title LinguaFlow seed

rem ============================================================
rem LinguaFlow - seeds only
rem Validates Adventure seed language and runs selected seeds.
rem Does not run makemigrations or migrate.
rem ============================================================

set "SCRIPT_DIR=%~dp0"
if "%SCRIPT_DIR:~-1%"=="\" set "SCRIPT_DIR=%SCRIPT_DIR:~0,-1%"
for %%I in ("%SCRIPT_DIR%\..") do set "PROJECT_PATH=%%~fI"

set "CONDA_ENV=linguaflow"

echo.
echo ============================================================
echo LinguaFlow - seeds
echo Projeto: "%PROJECT_PATH%"
echo Conda env: %CONDA_ENV%
echo ============================================================
echo.
echo Escolha o seed:
echo.
echo   1 - ES
echo   2 - IT
echo   3 - DE
echo   4 - ES + IT
echo   5 - ES + DE
echo   6 - IT + DE
echo   7 - Tudo
echo.
set /p CHOICE="Digite uma opcao de 1 a 7: "

if "%CHOICE%"=="1" goto valid_choice
if "%CHOICE%"=="2" goto valid_choice
if "%CHOICE%"=="3" goto valid_choice
if "%CHOICE%"=="4" goto valid_choice
if "%CHOICE%"=="5" goto valid_choice
if "%CHOICE%"=="6" goto valid_choice
if "%CHOICE%"=="7" goto valid_choice

echo.
echo ERRO: escolha invalida.
goto :fail

:valid_choice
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
echo [1/3] Validacao dos seeds Adventure...
python manage.py validate_adventure_seed_language
if errorlevel 1 (
  echo ERRO: validate_adventure_seed_language
  echo Corrija os seeds em backend\apps\adventure\seeds antes de rodar o seed.
  echo Consulte docs\architecture\adventure-seeds.md na raiz do repositorio.
  popd
  goto :fail
)

echo.
echo [2/3] Seed base de linguas...
python manage.py seed_languages 2>nul

echo.
echo [3/3] Seed selecionado...
if "%CHOICE%"=="1" goto seed_es
if "%CHOICE%"=="2" goto seed_it
if "%CHOICE%"=="3" goto seed_de
if "%CHOICE%"=="4" goto seed_es_it
if "%CHOICE%"=="5" goto seed_es_de
if "%CHOICE%"=="6" goto seed_it_de
if "%CHOICE%"=="7" goto seed_all

:seed_es
call :run_es
if errorlevel 1 goto fail_after_pushd
goto done

:seed_it
call :run_it
if errorlevel 1 goto fail_after_pushd
goto done

:seed_de
call :run_de
if errorlevel 1 goto fail_after_pushd
goto done

:seed_es_it
call :run_es
if errorlevel 1 goto fail_after_pushd
call :run_it
if errorlevel 1 goto fail_after_pushd
goto done

:seed_es_de
call :run_es
if errorlevel 1 goto fail_after_pushd
call :run_de
if errorlevel 1 goto fail_after_pushd
goto done

:seed_it_de
call :run_it
if errorlevel 1 goto fail_after_pushd
call :run_de
if errorlevel 1 goto fail_after_pushd
goto done

:seed_all
call :run_es
if errorlevel 1 goto fail_after_pushd
call :run_it
if errorlevel 1 goto fail_after_pushd
call :run_de
if errorlevel 1 goto fail_after_pushd
goto done

:run_es
echo.
echo --- Seed ES aventura ---
python manage.py seed_es
if errorlevel 1 (
  echo ERRO: seed_es
  exit /b 1
)
echo.
echo --- Seed ES secoes (F1-F25) ---
python manage.py seed_es_sections --reset
if errorlevel 1 (
  echo ERRO: seed_es_sections
  exit /b 1
)
echo.
echo --- Seed ES estudo ---
python manage.py seed_es_study
if errorlevel 1 (
  echo ERRO: seed_es_study
  exit /b 1
)
exit /b 0

:run_it
echo.
echo --- Seed IT aventura ---
python manage.py seed_it
if errorlevel 1 (
  echo ERRO: seed_it
  exit /b 1
)
echo.
echo --- Seed IT secoes (F1-F25) ---
python manage.py seed_it_sections --reset
if errorlevel 1 (
  echo ERRO: seed_it_sections
  exit /b 1
)
echo.
echo --- Seed IT estudo ---
python manage.py seed_it_study
if errorlevel 1 (
  echo ERRO: seed_it_study
  exit /b 1
)
exit /b 0

:run_de
echo.
echo --- Seed DE aventura ---
python manage.py seed_de
if errorlevel 1 (
  echo ERRO: seed_de
  exit /b 1
)
echo.
echo --- Seed DE secoes (F1-F25) ---
python manage.py seed_de_sections --reset
if errorlevel 1 (
  echo ERRO: seed_de_sections
  exit /b 1
)
echo.
echo --- Seed DE estudo ---
python manage.py seed_de_study
if errorlevel 1 (
  echo ERRO: seed_de_study
  exit /b 1
)
exit /b 0

:done
popd
echo.
echo ============================================================
echo Seeds concluidos.
echo ============================================================
echo.
pause
exit /b 0

:fail_after_pushd
popd

:fail
echo.
echo Seed interrompido. Veja o erro acima.
echo.
pause
exit /b 1

:require_command
where %~1 >nul 2>nul
if errorlevel 1 (
  echo ERRO: %~2
  exit /b 1
)
exit /b 0

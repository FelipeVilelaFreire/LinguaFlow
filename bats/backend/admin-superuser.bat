@echo off
REM ============================================================================
REM  LinguaFlow Backend - Admin Superuser
REM
REM  Creates/updates a local dev superuser through a repeatable Django command.
REM  Defaults are local-only and can be overridden before running this script:
REM
REM    set DJANGO_SUPERUSER_USERNAME=admin
REM    set DJANGO_SUPERUSER_EMAIL=admin@localhost.test
REM    set DJANGO_SUPERUSER_PASSWORD=admin123
REM    set DJANGO_SUPERUSER_RESET_PASSWORD=true
REM ============================================================================

pushd "%~dp0..\..\backend"

echo.
echo === LinguaFlow Admin Superuser ===
echo.

call conda activate linguaflow
if %errorlevel% neq 0 (
    echo ERRO: nao foi possivel ativar o ambiente "linguaflow".
    echo Verifique se o conda esta instalado e o ambiente existe.
    popd
    pause
    exit /b 1
)

if "%DJANGO_SUPERUSER_USERNAME%"=="" set DJANGO_SUPERUSER_USERNAME=admin
if "%DJANGO_SUPERUSER_EMAIL%"=="" set DJANGO_SUPERUSER_EMAIL=admin@localhost.test
if "%DJANGO_SUPERUSER_PASSWORD%"=="" set DJANGO_SUPERUSER_PASSWORD=admin123
if "%DJANGO_SUPERUSER_RESET_PASSWORD%"=="" set DJANGO_SUPERUSER_RESET_PASSWORD=false

echo Usuario: %DJANGO_SUPERUSER_USERNAME%
echo Email: %DJANGO_SUPERUSER_EMAIL%
echo Reset password: %DJANGO_SUPERUSER_RESET_PASSWORD%
echo.

python manage.py ensure_dev_superuser
if %errorlevel% neq 0 (
    echo ERRO: ensure_dev_superuser falhou.
    popd
    pause
    exit /b 1
)

echo.
echo Superuser pronto para o React Admin.
echo Login padrao local:
echo   usuario: %DJANGO_SUPERUSER_USERNAME%
echo   senha: %DJANGO_SUPERUSER_PASSWORD%
echo.

popd
pause
exit /b 0

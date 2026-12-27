@echo off
setlocal
chcp 65001 >nul
set "HERE=%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%HERE%launcher.ps1"
if errorlevel 1 (
    echo.
    echo [ERROR] Launcher exited with code %errorlevel%.
    pause
)
endlocal

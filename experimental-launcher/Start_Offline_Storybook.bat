@echo off
setlocal
chcp 65001 >nul
set "HERE=%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%HERE%launcher.ps1" -Action offline-storybook
if errorlevel 1 pause
endlocal

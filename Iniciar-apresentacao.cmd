@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Node.js nao encontrado. Instale o Node.js para iniciar a visualizacao.
 pause
 exit /b 1
)
start "" "http://localhost:8088/apresentacao/"
node preview.cjs
pause

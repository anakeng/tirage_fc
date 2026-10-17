@echo off
cd /d "%~dp0"
echo Tirage FC - demarrage local
echo Ouvre http://127.0.0.1:5173/ dans ton navigateur.
echo.
call npm.cmd run dev
if errorlevel 1 (
  echo.
  echo Le lancement a echoue. Verifie Node.js et lance npm.cmd install si necessaire.
  pause
)

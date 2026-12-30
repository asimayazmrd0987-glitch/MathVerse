@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Install Node.js 24 LTS or newer from https://nodejs.org to use the server.
  echo For offline study, open MathVerse-v24-Offline.html instead.
  pause
  exit /b 1
)
echo Once the server starts, open http://127.0.0.1:4173 in your browser.
echo To stop the server, press Ctrl+C.
node server.cjs
if errorlevel 1 pause

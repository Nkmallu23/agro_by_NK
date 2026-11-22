@echo off
title AgroGuide - Startup Launcher
echo ========================================================
echo   🌾 AgroGuide – Smart Agriculture Advisory System
echo   3rd Semester Engineering Community Project
echo ========================================================
echo.

echo [1/2] Starting AgroGuide Backend Server (Port 5000)...
start "AgroGuide Backend" cmd /k "cd /d "%~dp0backend" && node server.js"

timeout /t 2 /nobreak >nul

echo [2/2] Starting AgroGuide React Frontend (Port 5173)...
start "AgroGuide Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"

echo.
echo ========================================================
echo  AgroGuide is running!
echo  Frontend UI: http://localhost:5173
echo  Backend API: http://localhost:5000/api/status
echo ========================================================
echo.
pause


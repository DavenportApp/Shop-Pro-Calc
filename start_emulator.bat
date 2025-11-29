@echo off
echo Starting Drill Chart App...

REM Change to project directory
cd /d C:\DrillChartApp

REM Check if we're in the right directory
echo Current directory: %CD%
echo.

REM Start Expo dev server (will show QR code and menu)
echo Starting Expo...
npm start

pause

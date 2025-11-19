@echo off
echo =====================================================
echo    Building Drill Chart Reference App
echo =====================================================
echo.

cd /d "%~dp0"

echo Step 1: Installing EAS CLI...
call npm install -g eas-cli

echo.
echo Step 2: Logging into Expo (you'll need to create a free account)...
call eas login

echo.
echo Step 3: Building APK for Android...
call eas build --platform android --profile preview

echo.
echo =====================================================
echo Build complete! 
echo The APK file will be available for download from:
echo https://expo.dev/accounts/[your-username]/projects/drill-chart-reference-app/builds
echo =====================================================
pause
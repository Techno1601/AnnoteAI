@echo off
REM AnnoteAI Website Quick Setup Script for Windows

echo.
echo 🚀 AnnoteAI Website Setup
echo =========================
echo.

REM Check Node.js installation
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install from https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js version:
node --version

echo ✓ npm version:
npm --version

echo.
echo 📦 Installing dependencies...
call npm install

if errorlevel 1 (
    echo ❌ Error installing dependencies
    pause
    exit /b 1
)

echo ✓ Dependencies installed successfully
echo.
echo ⚙️  Configuration
echo ================
echo.
echo Before starting the server, please configure email:
echo 1. Open the .env file in a text editor
echo 2. Add your Gmail credentials:
echo    - EMAIL_USER: your Gmail address
echo    - EMAIL_PASSWORD: your App Password from https://myaccount.google.com/apppasswords
echo.
echo 3. Update ADMIN_EMAIL if needed
echo.
echo Press ENTER to start the server (after configuring .env)...
pause

echo.
echo ✓ Starting AnnoteAI website...
npm start

pause

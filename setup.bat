@echo off
echo.
echo ==========================================
echo Manufacturing Excellence Portal Setup
echo ==========================================
echo.

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo X Node.js is not installed. Please install Node.js 14+ first.
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do (
    echo OK Node.js version: %%i
)
for /f "tokens=*" %%i in ('npm -v') do (
    echo OK npm version: %%i
)
echo.

REM Setup Backend
echo Setting up Backend...
cd backend

if not exist "node_modules" (
    echo Installing backend dependencies...
    call npm install
) else (
    echo Backend dependencies already installed
)

if not exist ".env" (
    echo Creating .env from .env.example...
    copy .env.example .env
    echo ^!^! Please update backend\.env with your MongoDB URI and other configurations
)

echo OK Backend setup complete
echo.

REM Setup Frontend
echo Setting up Frontend...
cd ..\frontend

if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
) else (
    echo Frontend dependencies already installed
)

echo OK Frontend setup complete
echo.

echo ==========================================
echo OK Setup Complete!
echo ==========================================
echo.
echo To start the application:
echo.
echo Command Prompt 1 (Backend):
echo   cd backend
echo   npm run dev
echo.
echo Command Prompt 2 (Frontend):
echo   cd frontend
echo   npm start
echo.
echo Then open: http://localhost:3000
echo.

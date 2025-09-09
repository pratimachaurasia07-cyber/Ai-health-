@echo off
echo Starting AI Health Assistant...
echo.

echo Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error installing dependencies!
    pause
    exit /b 1
)

echo.
echo Building CSS...
call npm run build-css
if %errorlevel% neq 0 (
    echo Warning: CSS build failed, but continuing...
)

echo.
echo Starting server...
echo The application will be available at: http://localhost:3000
echo Press Ctrl+C to stop the server
echo.

call npm start

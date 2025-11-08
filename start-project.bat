@echo off
echo Starting Grocery MERN App...

echo Starting Backend Server...
start "Backend" cmd /k "cd backend && npm run dev"

timeout /t 5

echo Starting Frontend Server...
start "Frontend" cmd /k "cd client && npm run dev"

echo.
echo Both servers are starting...
echo Frontend will be available at http://localhost:5173
echo Backend API will be available at http://localhost:5000
echo.
echo Press any key to exit...
pause >nul
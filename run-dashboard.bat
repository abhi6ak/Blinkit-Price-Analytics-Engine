@echo off
echo 🚀 Starting Blinkit Real-time Dashboard...

REM Start API server
echo 🔧 Starting API server on port 8000...
cd scraper
start "API Server" cmd /k "python simple_api_server.py"

REM Wait for API server
timeout /t 5 /nobreak > nul

REM Start frontend
echo 🌐 Starting frontend on port 5173...
cd ..
start "Frontend" cmd /k "npm run dev"

echo.
echo ✅ Services started successfully!
echo 📊 Dashboard: http://localhost:5173
echo 🔌 API Server: http://localhost:8000
echo 📖 API Docs: http://localhost:8000/docs
echo.
echo 💡 Click the 'Live Data' button in the top-right to see real-time data
echo 🛑 Close the opened windows to stop services
echo.
pause

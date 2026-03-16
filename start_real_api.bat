@echo off
echo ========================================
echo Starting Blinkit Real Scraper API
echo ========================================
echo.

cd /d "c:\Users\Abhishek\OneDrive\Documents\blink it project\scraper"

echo Starting API Server...
echo Frontend: http://localhost:5173
echo API: http://localhost:8000
echo API Docs: http://localhost:8000/docs
echo.
echo Press Ctrl+C to stop the server
echo.

python sqlite_real_api.py

pause

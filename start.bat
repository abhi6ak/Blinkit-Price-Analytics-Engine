@echo off
echo ========================================
echo Blinkit Real Scraper - Clean Version
echo ========================================
echo.

cd /d "c:\Users\Abhishek\OneDrive\Documents\blink it project\scraper"

echo Starting API Server...
echo Frontend: http://localhost:5173
echo API: http://localhost:8000
echo.
echo Press Ctrl+C to stop
echo.

python sqlite_real_api.py

pause

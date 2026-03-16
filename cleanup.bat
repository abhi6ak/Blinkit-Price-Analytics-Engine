@echo off
echo ========================================
echo Cleaning Up Unnecessary Files
echo ========================================
echo.

cd /d "c:\Users\Abhishek\OneDrive\Documents\blink it project\scraper"

echo Removing unnecessary API files...
if exist "api_server.py" del "api_server.py"
if exist "real_scraper_api.py" del "real_scraper_api.py"
if exist "realtime_api.py" del "realtime_api.py"
if exist "simple_api_server.py" del "simple_api_server.py"

echo Removing old scraper files...
if exist "blinkit_scraper.py" del "blinkit_scraper.py"
if exist "enhanced_blinkit_scraper.py" del "enhanced_blinkit_scraper.py"
if exist "test_real_scraper.py" del "test_real_scraper.py"

echo Removing database setup files...
if exist "database_setup.sql" del "database_setup.sql"
if exist "setup_test.py" del "setup_test.py"

echo Removing Linux setup files...
if exist "setup.sh" del "setup.sh"

echo Removing proxy manager (not used in SQLite version)...
if exist "proxy_manager.py" del "proxy_manager.py"

echo Removing virtual environment...
if exist "venv" rmdir /s /q "venv"

echo Removing Python cache...
if exist "__pycache__" rmdir /s /q "__pycache__"

echo Removing dbt directory (not used)...
if exist "dbt" rmdir /s /q "dbt"

echo.
echo Cleaning up root directory files...
cd /d "c:\Users\Abhishek\OneDrive\Documents\blink it project"

if exist "setup_real_scraper.bat" del "setup_real_scraper.bat"
if exist "start-dashboard.bat" del "start-dashboard.bat"
if exist "start-dashboard.sh" del "start-dashboard.sh"
if exist "start-realtime.bat" del "start-realtime.bat"

echo.
echo ✅ Cleanup completed!
echo.
echo Files remaining:
echo - sqlite_real_api.py (Main API)
echo - start_real_api.bat (Start script)
echo - requirements.txt (Dependencies)
echo - .env (Configuration)
echo - README.md (Documentation)
echo.
echo 🚀 Your project is now clean and optimized!

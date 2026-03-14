@echo off
echo Starting Presage Engine...
powershell -Command "$env:Path += ';C:\Program Files\Docker\Docker\resources\bin'; & 'C:\Program Files\Docker\Docker\resources\bin\docker-compose.exe' -f docker-compose.presage.yml up -d --build"
echo.
echo Presage Engine should be running on port 8080.
echo To stop, run: powershell -Command "$env:Path += ';C:\Program Files\Docker\Docker\resources\bin'; & 'C:\Program Files\Docker\Docker\resources\bin\docker-compose.exe' -f docker-compose.presage.yml down"
pause

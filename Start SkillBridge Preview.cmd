@echo off
cd /d "%~dp0backend"
set "SERVE_FRONTEND=1"
set "PORT=5501"
set "DB_PATH=./db/preview.bin"
set "UPLOAD_DIR=./uploads/preview"
if not exist db\preview.bin node db/seed.js || exit /b 1
node server.js
pause

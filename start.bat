@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Обновляю данные каталога...
where python >nul 2>nul
if %errorlevel%==0 (
  python parser\parse.py
) else (
  echo Python не найден — открою страницу с уже собранными данными.
)
start "" "%~dp0index.html"

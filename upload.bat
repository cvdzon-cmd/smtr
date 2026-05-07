@echo off
title SMTR Upload
echo === SMTR — Cursussen uploaden naar website ===
echo.

:: Controleer of Python beschikbaar is
python --version >nul 2>&1
if errorlevel 1 (
    echo Python niet gevonden. Download via https://python.org
    pause
    exit /b
)

:: Controleer of openpyxl geinstalleerd is
python -c "import openpyxl" >nul 2>&1
if errorlevel 1 (
    echo openpyxl installeren...
    pip install openpyxl
)

:: Script uitvoeren
python "%~dp0upload.py"

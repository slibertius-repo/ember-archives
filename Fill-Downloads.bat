@echo off
setlocal EnableExtensions
rem Copies the joined Ember installers (made by Ember-Assemble.bat) into this site's downloads folder.
set "SRC=%USERPROFILE%\Downloads"
if not "%~1"=="" set "SRC=%~1"
set "HERE=%~dp0"
if not exist "%HERE%downloads" mkdir "%HERE%downloads"
set "N=0"
for /d %%D in ("%SRC%\Ember *") do (
  for %%F in ("%%D\Ember-Setup-*.exe") do (
    echo Copying %%~nxF
    copy /y "%%F" "%HERE%downloads\" >nul
    set /a N+=1
  )
)
echo.
dir /b "%HERE%downloads\*.exe" 2>nul
echo.
echo Installers in downloads: check you have 1.2.0, 1.3.0, 1.3.1 and 1.3.2.
pause

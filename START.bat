@echo off
rem Opens the program in its own window (Chrome / Edge) - works with NO internet.
set "F=%~dp0index.html"
set "URL=file:///%F:\=/%"
set "C1=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
set "C2=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
set "C3=%LocalAppData%\Google\Chrome\Application\chrome.exe"
set "E1=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
set "E2=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if exist "%C1%" start "" "%C1%" --app="%URL%" & exit /b
if exist "%C2%" start "" "%C2%" --app="%URL%" & exit /b
if exist "%C3%" start "" "%C3%" --app="%URL%" & exit /b
if exist "%E1%" start "" "%E1%" --app="%URL%" & exit /b
if exist "%E2%" start "" "%E2%" --app="%URL%" & exit /b
start "" "%F%"

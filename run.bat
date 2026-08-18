@echo off
cd /d "%~dp0"
title Candidate Timeline
start "" http://localhost:5173
call npm run dev
pause
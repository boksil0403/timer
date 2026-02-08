@echo off
chcp 65001 > nul
echo.
echo 💖 핑크 코다리가 타이머를 켜고 있어용! 잠시만 기다려주세용! 💖
echo.
cd /d "%~dp0"
start http://localhost:5173
cmd /c "npm run dev"
pause

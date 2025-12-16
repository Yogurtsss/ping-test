@echo off
echo ========================================
echo   Pushing to GitHub - ping-test
echo ========================================
echo.

REM Check if git is initialized
if not exist ".git" (
    echo Initializing Git repository...
    git init
    git branch -M main
    git remote add origin https://github.com/Yogurtsss/ping-test
)

echo.
echo Adding files...
git add .

echo.
echo Committing changes...
set /p commit_msg="Enter commit message (or press Enter for default): "
if "%commit_msg%"=="" set commit_msg=Update project

git commit -m "%commit_msg%"

echo.
echo Pushing to main branch...
git push -u origin main

echo.
echo ========================================
echo   Push completed!
echo ========================================
pause

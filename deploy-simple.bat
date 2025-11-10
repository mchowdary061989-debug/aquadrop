@echo off
echo ====================================
echo AquaDrop Simple Deployment Package
echo ====================================
echo.

echo Step 1: Building frontend...
cd client
call npm run build
if errorlevel 1 (
    echo ERROR: Frontend build failed!
    pause
    exit /b 1
)
cd ..

echo.
echo Step 2: Creating deployment package...
if exist "deploy-package" rmdir /s /q "deploy-package"
mkdir deploy-package
mkdir deploy-package\server
mkdir deploy-package\client

echo Copying server files...
xcopy /E /I /Y server\* deploy-package\server\
echo Copying built frontend...
xcopy /E /I /Y client\dist\* deploy-package\client\

echo.
echo Step 3: Creating package.json...
copy package.json deploy-package\ >nul

echo.
echo Step 4: Creating .env template...
(
echo NODE_ENV=production
echo PORT=5000
echo JWT_SECRET=change-this-to-a-random-secret-key
) > deploy-package\server\.env.example

echo.
echo ====================================
echo Deployment package created!
echo Location: deploy-package folder
echo ====================================
echo.
echo Next steps:
echo 1. Upload the "deploy-package" folder to your hosting
echo 2. Rename server\.env.example to server\.env
echo 3. Change JWT_SECRET in .env to a random string
echo 4. Run: npm install in server folder
echo 5. Start server with: node server/index.js
echo.
pause







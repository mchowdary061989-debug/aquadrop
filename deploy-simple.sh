#!/bin/bash

echo "===================================="
echo "AquaDrop Simple Deployment Package"
echo "===================================="
echo ""

echo "Step 1: Building frontend..."
cd client
npm run build
if [ $? -ne 0 ]; then
    echo "ERROR: Frontend build failed!"
    exit 1
fi
cd ..

echo ""
echo "Step 2: Creating deployment package..."
rm -rf deploy-package
mkdir -p deploy-package/server
mkdir -p deploy-package/client

echo "Copying server files..."
cp -r server/* deploy-package/server/
echo "Copying built frontend..."
cp -r client/dist/* deploy-package/client/

echo ""
echo "Step 3: Creating package.json..."
cp package.json deploy-package/

echo ""
echo "Step 4: Creating .env template..."
cat > deploy-package/server/.env.example << EOF
NODE_ENV=production
PORT=5000
JWT_SECRET=change-this-to-a-random-secret-key
EOF

echo ""
echo "===================================="
echo "Deployment package created!"
echo "Location: deploy-package folder"
echo "===================================="
echo ""
echo "Next steps:"
echo "1. Upload the 'deploy-package' folder to your hosting"
echo "2. Rename server/.env.example to server/.env"
echo "3. Change JWT_SECRET in .env to a random string"
echo "4. Run: npm install in server folder"
echo "5. Start server with: node server/index.js"
echo ""







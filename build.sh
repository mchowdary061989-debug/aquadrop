#!/bin/bash
# Build script for Render
set -e

echo "Current directory: $(pwd)"
echo "Listing files:"
ls -la

# Check if we're in the right directory
if [ -d "client" ]; then
  echo "Found client directory"
  cd client
  npm install
  npm run build
  cd ..
else
  echo "ERROR: client directory not found"
  exit 1
fi

# Install server dependencies
if [ -d "server" ]; then
  echo "Found server directory"
  cd server
  npm install --production
  cd ..
else
  echo "ERROR: server directory not found"
  exit 1
fi

echo "Build completed successfully"

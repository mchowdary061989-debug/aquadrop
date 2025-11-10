// Render start script - handles path resolution
const path = require('path');
const fs = require('fs');

// Try to find server/index.js from current directory
let serverPath = path.join(__dirname, 'server', 'index.js');

// If not found, try alternative paths
if (!fs.existsSync(serverPath)) {
  // Try without server prefix (if already in server directory)
  serverPath = path.join(__dirname, 'index.js');
  if (!fs.existsSync(serverPath)) {
    // Try from parent directory
    serverPath = path.join(__dirname, '..', 'server', 'index.js');
  }
}

// Verify file exists
if (!fs.existsSync(serverPath)) {
  console.error('ERROR: Cannot find server/index.js');
  console.error('Current directory:', __dirname);
  console.error('Tried paths:');
  console.error('  -', path.join(__dirname, 'server', 'index.js'));
  console.error('  -', path.join(__dirname, 'index.js'));
  console.error('  -', path.join(__dirname, '..', 'server', 'index.js'));
  process.exit(1);
}

// Change to server directory if needed
const serverDir = path.dirname(serverPath);
if (serverDir !== __dirname) {
  process.chdir(serverDir);
}

// Require the server
require(serverPath);



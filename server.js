// Alternative entry point - works from any directory
// This file can be placed anywhere and will find the server
const path = require('path');
const fs = require('fs');

// Function to find server/index.js
function findServerIndex() {
  // Try multiple possible locations
  const possiblePaths = [
    path.join(__dirname, 'server', 'index.js'),           // From root: ./server/index.js
    path.join(__dirname, 'index.js'),                      // If already in server: ./index.js
    path.join(__dirname, '..', 'server', 'index.js'),      // From src: ../server/index.js
    path.join(__dirname, '..', '..', 'server', 'index.js'), // From deeper: ../../server/index.js
    '/opt/render/project/server/index.js',                  // Absolute path on Render
    '/opt/render/project/src/server/index.js',             // If in src directory
  ];

  for (const serverPath of possiblePaths) {
    if (fs.existsSync(serverPath)) {
      console.log('Found server at:', serverPath);
      return serverPath;
    }
  }

  // If not found, show error with all tried paths
  console.error('ERROR: Cannot find server/index.js');
  console.error('Current directory:', __dirname);
  console.error('Tried paths:');
  possiblePaths.forEach(p => console.error('  -', p));
  process.exit(1);
}

// Find and require the server
const serverPath = findServerIndex();
const serverDir = path.dirname(serverPath);

// Change to server directory if needed
if (serverDir !== __dirname) {
  process.chdir(serverDir);
}

// Require the server
require(serverPath);



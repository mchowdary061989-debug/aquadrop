// Debug script to see what Render sees
const fs = require('fs');
const path = require('path');

console.log('=== RENDER DEBUG INFO ===\n');
console.log('Current directory (__dirname):', __dirname);
console.log('Working directory (process.cwd()):', process.cwd());
console.log('\n=== Files in current directory ===');
try {
  const files = fs.readdirSync(__dirname);
  files.forEach(file => {
    const filePath = path.join(__dirname, file);
    const stats = fs.statSync(filePath);
    const type = stats.isDirectory() ? '[DIR]' : '[FILE]';
    console.log(`  ${type} ${file}`);
  });
} catch (err) {
  console.error('Error reading directory:', err);
}

console.log('\n=== Checking for server directory ===');
const serverPath = path.join(__dirname, 'server');
if (fs.existsSync(serverPath)) {
  console.log('✅ server directory found at:', serverPath);
  try {
    const serverFiles = fs.readdirSync(serverPath);
    console.log('   Files in server:', serverFiles.slice(0, 5).join(', '), '...');
  } catch (err) {
    console.error('   Error reading server directory:', err);
  }
} else {
  console.log('❌ server directory NOT found at:', serverPath);
  // Try alternative paths
  const altPaths = [
    path.join(__dirname, '..', 'server'),
    path.join(__dirname, '..', '..', 'server'),
    '/opt/render/project/server',
    '/opt/render/project/src/server',
  ];
  console.log('   Trying alternative paths:');
  altPaths.forEach(altPath => {
    if (fs.existsSync(altPath)) {
      console.log(`   ✅ Found at: ${altPath}`);
    } else {
      console.log(`   ❌ Not found: ${altPath}`);
    }
  });
}

console.log('\n=== Checking for client directory ===');
const clientPath = path.join(__dirname, 'client');
if (fs.existsSync(clientPath)) {
  console.log('✅ client directory found at:', clientPath);
} else {
  console.log('❌ client directory NOT found at:', clientPath);
}

console.log('\n=== Checking for index.js ===');
const indexPaths = [
  path.join(__dirname, 'index.js'),
  path.join(__dirname, 'server.js'),
  path.join(__dirname, 'server', 'index.js'),
];
indexPaths.forEach(indexPath => {
  if (fs.existsSync(indexPath)) {
    console.log(`✅ Found: ${indexPath}`);
  } else {
    console.log(`❌ Not found: ${indexPath}`);
  }
});

console.log('\n=== Environment Variables ===');
console.log('NODE_ENV:', process.env.NODE_ENV);
console.log('PORT:', process.env.PORT);
console.log('JWT_SECRET:', process.env.JWT_SECRET ? 'SET' : 'NOT SET');

console.log('\n=== END DEBUG INFO ===');



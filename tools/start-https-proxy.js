#!/usr/bin/env node

const { spawn } = require('node:child_process');
const { platform } = require('node:os');

console.log('Starting HTTPS proxy...');

// Start the proxy process
const proxy = spawn(
  'local-ssl-proxy',
  [
    '--source',
    '443',
    '--target',
    '8081',
    '--cert',
    'tools/certs/localhost.pem',
    '--key',
    'tools/certs/localhost-key.pem',
  ],
  {
    stdio: 'inherit',
  }
);

console.log(`Proxy started with PID: ${proxy.pid}`);
console.log('Waiting 5 seconds before opening browser...');

// Wait 5 seconds then open browser
setTimeout(() => {
  const openCommand =
    platform() === 'darwin' ? 'open' : platform() === 'win32' ? 'start' : 'xdg-open';
  const browser = spawn(openCommand, ['https://localhost'], {
    stdio: 'ignore',
    detached: true,
  });

  browser.unref(); // Allow the parent process to exit independently

  console.log('Browser opened. Proxy is running on https://localhost');
  console.log('Press Ctrl+C to stop the proxy');
}, 5000);

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down proxy...');
  proxy.kill('SIGTERM');
  process.exit(0);
});

process.on('SIGTERM', () => {
  proxy.kill('SIGTERM');
  process.exit(0);
});

// Handle proxy process exit
proxy.on('close', (code) => {
  console.log(`Proxy process exited with code ${code}`);
  process.exit(code);
});

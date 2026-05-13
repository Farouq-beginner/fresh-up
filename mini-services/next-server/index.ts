import { spawn } from 'child_process';
import { createServer } from 'http';

const PORT = 3000;

// Start Next.js dev server as a child process
const nextProcess = spawn('npx', ['next', 'dev', '-p', String(PORT), '--webpack'], {
  cwd: '/home/z/my-project',
  stdio: ['ignore', 'pipe', 'pipe'],
  detached: false,
});

nextProcess.stdout?.on('data', (data: Buffer) => {
  console.log(`[next] ${data.toString().trim()}`);
});

nextProcess.stderr?.on('data', (data: Buffer) => {
  console.error(`[next:err] ${data.toString().trim()}`);
});

nextProcess.on('exit', (code) => {
  console.log(`Next.js exited with code ${code}. Restarting in 3s...`);
  setTimeout(() => {
    process.exit(1); // Exit so bun --hot restarts us
  }, 3000);
});

// Keep-alive HTTP server on a different port so the service is detectable
const healthServer = createServer((req, res) => {
  res.writeHead(200);
  res.end('Next.js server is running');
});

healthServer.listen(3001, () => {
  console.log(`Health check server on port 3001`);
});

// Prevent process from exiting
process.on('SIGTERM', () => {
  nextProcess.kill();
  healthServer.close();
  process.exit(0);
});

// Keep the process alive
setInterval(() => {
  // heartbeat
}, 30000);

console.log(`Starting Next.js dev server on port ${PORT}...`);

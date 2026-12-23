const { spawn } = require('child_process');
const path = require('path');

const root = path.join(__dirname, '..');
const processes = [
  {
    name: 'api',
    cmd: 'node',
    args: ['index.js'],
    cwd: path.join(root, 'Source-Code', 'server'),
  },
  {
    name: 'web',
    cmd: process.platform === 'win32' ? 'npm.cmd' : 'npm',
    args: ['run', 'dev', '--', '--port', '5173'],
    cwd: path.join(root, 'Source-Code', 'client'),
  },
];

const children = processes.map(({ name, cmd, args, cwd }) => {
  const child = spawn(cmd, args, {
    cwd,
    shell: process.platform === 'win32' && cmd.endsWith('.cmd'),
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const prefix = `[${name}] `;
  for (const stream of [child.stdout, child.stderr]) {
    stream.on('data', (chunk) => {
      process.stdout.write(
        chunk
          .toString()
          .split(/\r?\n/)
          .filter(Boolean)
          .map((line) => prefix + line + '\n')
          .join('')
      );
    });
  }
  child.on('exit', (code) => {
    if (code !== 0) {
      console.error(prefix + `exited with code ${code}`);
    }
  });
  return child;
});

function shutdown() {
  for (const child of children) child.kill('SIGTERM');
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

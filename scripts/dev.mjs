import { spawn } from 'node:child_process';

// Translate the preview host's Vite-style flags for the Next.js dev server.
const args = process.argv
  .slice(2)
  .filter((flag) => flag !== '--strictPort')
  .map((flag) => (flag === '--host' ? '--hostname' : flag));
const child = spawn(
  process.execPath,
  ['node_modules/next/dist/bin/next', 'dev', '--webpack', ...args],
  {
    stdio: 'inherit',
  },
);
child.on('exit', (code) => {
  process.exitCode = code ?? 0;
});
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));

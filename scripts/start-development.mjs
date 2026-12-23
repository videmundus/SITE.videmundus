import { spawn, spawnSync } from 'node:child_process';
import { appendFileSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const certDirectory = mkdtempSync(join(tmpdir(), 'videmundus-dev-cert-'));
const certPath = join(certDirectory, 'localhost.pem');

function cleanup() {
  rmSync(certDirectory, { recursive: true, force: true });
}

try {
  const extraCerts = process.env.NODE_EXTRA_CA_CERTS
    ? readFileSync(process.env.NODE_EXTRA_CA_CERTS)
    : undefined;
  const exportResult = spawnSync(
    'dotnet',
    ['dev-certs', 'https', '--export-path', certPath, '--format', 'PEM'],
    { stdio: 'inherit' },
  );

  if (exportResult.error) {
    throw exportResult.error;
  }
  if (exportResult.status !== 0) {
    throw new Error('Failed to export the .NET development HTTPS certificate.');
  }
  if (extraCerts) {
    appendFileSync(certPath, '\n');
    appendFileSync(certPath, extraCerts);
  }

  const angularCli = fileURLToPath(new URL('../node_modules/@angular/cli/bin/ng.js', import.meta.url));
  const server = spawn(process.execPath, [angularCli, 'serve', ...process.argv.slice(2)], {
    stdio: 'inherit',
    env: { ...process.env, NODE_EXTRA_CA_CERTS: certPath },
  });

  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.on(signal, () => server.kill(signal));
  }
  server.on('error', (error) => {
    console.error('Failed to start the Angular development server:', error);
    process.exitCode = 1;
  });
  server.on('close', (code, signal) => {
    cleanup();
    process.exitCode = code ?? (signal ? 1 : process.exitCode);
  });
} catch (error) {
  cleanup();
  console.error('Failed to configure the development HTTPS certificate:', error);
  process.exitCode = 1;
}

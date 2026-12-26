const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

if (process.env.ST_APP_SKIP_WASI_FALLBACK === '1') {
  process.exit(0);
}

function canLoad(id) {
  try {
    require(id);
    return true;
  } catch {
    return false;
  }
}

const nativeBinding =
  process.platform === 'win32' && process.arch === 'x64'
    ? '@rolldown/binding-win32-x64-msvc'
    : null;

if (!nativeBinding || canLoad(nativeBinding)) {
  process.exit(0);
}

const wasiDir = path.join(
  __dirname,
  '..',
  'node_modules',
  '@rolldown',
  'binding-wasm32-wasi',
);

if (fs.existsSync(path.join(wasiDir, 'rolldown-binding.wasi.cjs'))) {
  process.exit(0);
}

const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const result = spawnSync(
  npmCmd,
  ['install', '@rolldown/binding-wasm32-wasi@1.0.0-rc.4', '--force', '--no-save'],
  {
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: { ...process.env, ST_APP_SKIP_WASI_FALLBACK: '1' },
  },
);

process.exit(result.status ?? 1);

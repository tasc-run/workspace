import { execFileSync } from 'node:child_process';
import { lstatSync } from 'node:fs';
import { resolve } from 'node:path';

const siblings = ['core', 'specs', 'registry', 'link', 'gateway', 'web', '.github', 'find'];
const args = process.argv.slice(2);
if (args.length > 1 || (args.length === 1 && args[0] !== '--apply')) {
  console.error('Usage: node tools/checkout.mjs [--apply]');
  process.exit(2);
}

for (const name of siblings) {
  const path = resolve(import.meta.dirname, '../..', name);
  // lstat also detects dangling symlinks. Never follow or change an existing path.
  if (lstatSync(path, { throwIfNoEntry: false })) {
    console.log('Skip existing:', path);
    continue;
  }
  const url = 'https://github.com/tasc-run/' + name + '.git';
  console.log(args.length ? 'Clone:' : 'Would clone:', url, path);
  if (args.length) execFileSync('git', ['clone', '--', url, path], { stdio: 'inherit' });
}

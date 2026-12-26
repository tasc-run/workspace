import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const repos = ['core', 'specs', 'registry', 'link', 'gateway', 'find', 'web'];
const json = path => JSON.parse(readFileSync(resolve(root, path), 'utf8'));

function run(repo, args, input) {
  return execFileSync(process.execPath, args, {
    cwd: resolve(root, repo), encoding: 'utf8', input, stdio: ['pipe', 'pipe', 'inherit'],
  });
}

for (const repo of repos) {
  if (!statSync(resolve(root, repo), { throwIfNoEntry: false })?.isDirectory()) {
    throw new Error('Missing sibling ' + repo + '. See docs/index.md for checkout instructions.');
  }
}
for (const repo of repos) {
  console.log('Testing', repo);
  try {
    if (repo === 'web') {
      execFileSync('pnpm', ['build'], { cwd: resolve(root, repo), stdio: 'inherit' });
    }
    process.stdout.write(run(repo, ['--test']));
  } catch (error) {
    process.stderr.write(error.stdout ?? '');
    throw error;
  }
}

process.stdout.write(run('core', ['experiments/notes-wasm/bundle.mjs']));
process.stdout.write(run('core', ['src/inspect.mjs', '--vectors', '../specs/cartridges/vectors.json']));
const catalog = JSON.parse(run('registry', ['tools/index.mjs']));
assert.deepEqual(catalog, json('registry/index.json'), 'Stale registry index');
assert.ok(catalog.cartridges.length, 'Expected a sample cartridge');
for (const { manifest } of catalog.cartridges) {
  process.stdout.write(run('core', ['src/inspect.mjs', '../registry/' + manifest]));
}

const inventory = 'examples/inventory.json';
const request = run('link', ['src/link.mjs', 'request', inventory]);
const response = run('gateway', ['src/gateway.mjs', 'examples/remote.json'], request);
for (const repo of ['link', 'gateway']) {
  assert.deepEqual(JSON.parse(request), json(repo + '/examples/request.json'));
  assert.deepEqual(JSON.parse(response), json(repo + '/examples/response.json'));
}
const preview = run('link', ['src/link.mjs', 'preview', inventory], response);
assert.deepEqual(JSON.parse(preview), JSON.parse(response).items);
console.log('Link → Gateway → Link preview matches both fixture sets.');

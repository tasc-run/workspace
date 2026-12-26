import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { test } from 'node:test';

const root = resolve(import.meta.dirname, '..');
const read = path => readFileSync(resolve(root, path));
const config = name => JSON.parse(read('tools/github/' + name + '.config.json'));
const repos = config('repositories');
const assets = config('assets');
const community = '../.github/';
const hasCommunity = existsSync(resolve(root, community));

test('each checked-out project links its contributor guide and credits', () => {
  for (const { name } of repos) {
    const directory = '../' + name + '/';
    if (!existsSync(resolve(root, directory))) continue;
    const readme = read(directory + 'README.md').toString();
    const guide = read(directory + 'CONTRIBUTORS.md').toString();
    assert.ok(readme.includes('[Contributors](CONTRIBUTORS.md)'), name);
    assert.ok(guide.includes('https://github.com/tasc-run/' + name + '/graphs/contributors'), name);
    assert.ok(guide.includes('https://tasc.run/contributors/'), name);
    assert.match(guide, /## First contribution[\s\S]*```sh[\s\S]*## Share your work/);
    for (const [, path] of guide.matchAll(/\]\(([^)# ]+)/g)) {
      if (!path.startsWith('https://')) assert.ok(existsSync(resolve(root, directory, path)), name + '/' + path);
    }
  }
});

test('organization identity and repository metadata agree', () => {
  const org = config('organization');
  assert.equal(org.login, 'tasc-run');
  assert.equal(org.blog, 'https://tasc.run');
  assert.equal(org.email, 'hello@tasc.run');
  assert.deepEqual(org.pins, ['core', 'specs', 'registry', 'link', 'gateway', 'workspace']);
  assert.deepEqual(repos.map(r => r.name).sort(), [...org.pins, 'web', '.github', 'find'].sort());
  assert.equal(org.discussions, '.github');
  assert.equal(new Set(repos.map(r => r.description)).size, repos.length);
  for (const repo of repos) {
    assert.ok(repo.description && repo.status && repo.topics.length);
    assert.equal(new Set(repo.topics).size, repo.topics.length);
    for (const topic of repo.topics) assert.match(topic, /^[a-z0-9][a-z0-9-]{0,49}$/);
  }
});

test('shared labels have a color and description', () => {
  const labels = config('labels');
  for (const name of ['architecture', 'rfc', 'firmware', 'wasm', 'compiler', 'ui', 'design',
    'accessibility', 'hardware', 'companion', 'gateway', 'security', 'documentation',
    'good first issue', 'help wanted', 'blocked']) {
    const [color, description] = labels[name];
    assert.match(color, /^[\da-f]{6}$/i);
    assert.ok(description.trim() && description.length <= 100);
  }
});

function png(name, size) {
  const bytes = read('design-system/' + name + '.png');
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(bytes.toString('ascii', 12, 16), 'IHDR');
  assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], size, name);
  assert.equal(bytes.toString('ascii', -8 + bytes.length, bytes.length - 4), 'IEND');
}

test('avatar variants use all required dimensions', () => {
  assert.deepEqual([...assets.avatar].sort((a, b) => a - b), [16, 128, 256, 512]);
  for (const size of assets.avatar) png('avatar-' + size, [size, size]);
});

test('each repository has a distinct 1280 × 640 preview', () => {
  assert.deepEqual(assets.preview, [1280, 640]);
  const seen = new Set();
  for (const { name } of repos) {
    const path = 'previews/' + (name === '.github' ? 'community' : name);
    png(path, assets.preview);
    seen.add(read('design-system/' + path + '.png').toString('base64'));
  }
  assert.equal(seen.size, repos.length);
});

test('community templates match and local document links resolve', { skip: !hasCommunity }, () => {
  const list = path => readdirSync(resolve(root, community, path)).sort();
  const names = list('.github/ISSUE_TEMPLATE');
  assert.ok(names.includes('config.yml') && names.some(name => name.endsWith('.md')));
  assert.deepEqual(names, list('ISSUE_TEMPLATE'));
  for (const name of names) {
    assert.deepEqual(read(community + '.github/ISSUE_TEMPLATE/' + name), read(community + 'ISSUE_TEMPLATE/' + name));
  }
  for (const file of ['CONTRIBUTING', 'CODE_OF_CONDUCT', 'GOVERNANCE', 'SUPPORT', 'SECURITY', 'PULL_REQUEST_TEMPLATE']) {
    const content = read(community + file + '.md').toString();
    assert.ok(content.trim());
    for (const [, href] of content.matchAll(/\]\(([^)#\s]+)/g)) {
      if (!href.includes(':')) assert.ok(existsSync(resolve(root, community, href)), href);
    }
  }
});

test('checkout defaults to a read-only plan', () => {
  const plan = execFileSync(process.execPath, ['tools/checkout.mjs'], { cwd: root, encoding: 'utf8' });
  const lines = plan.trim().split('\n');
  const siblings = repos.filter(repo => repo.name !== 'workspace');
  assert.equal(lines.length, siblings.length);
  for (const line of lines) assert.match(line, /^(Skip existing|Would clone): /);
  for (const repo of siblings) assert.ok(lines.some(line => line.endsWith('/' + repo.name)), repo.name);
});

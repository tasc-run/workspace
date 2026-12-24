import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const tools = join(import.meta.dirname, '../tools/device');
const run = (...args) => spawnSync(process.execPath, [join(tools, 'index.mjs'), ...args], { encoding: 'utf8' });

test('detect needs no Python tooling, and cannot open a specified port', () => {
  const result = run('detect');
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /^(No USB serial candidates found\.|\/dev\/)/);
  assert.notEqual(run('detect', '--port', '/dev/null').status, 0);
});

test('rejects non-USB transports and path traversal before loading serial dependencies', () => {
  const badPort = run('monitor', '--port', 'socket://localhost:3333');
  assert.notEqual(badPort.status, 0);
  assert.match(badPort.stderr, /explicit local USB/);
  const badId = run('backup', '--id', '../core', '--port', '/dev/null', '--revision', 'V1.1');
  assert.notEqual(badId.status, 0);
  assert.match(badId.stderr, /Invalid backup alias/);
});

test('no local file grants flash or restore access to an unreviewed board', () => {
  for (const command of ['flash', 'restore']) {
    const result = run(command, '--port', '/dev/null', '--id', 'sample', '--revision', 'V1.1',
      '--manifest', join(tools, '../../package.json'), '--confirm', 'yes');
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /No approved physical release/);
  }
});

test('verify backups, ranges, identity and recovery against a fake flash chip', () => {
  const check = spawnSync('python3', ['-IB', join(tools, 'test_device.py')], { encoding: 'utf8' });
  assert.equal(check.status, 0, check.stderr);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { main } from '../tools/github/main.mjs';

const owner = { login: 'tasc-run', id: 372914986 };
const protection = {
  enforce_admins: { enabled: true },
  allow_force_pushes: { enabled: false },
  allow_deletions: { enabled: false },
  restrictions: { users: [{ login: 'frnwtr' }], teams: [], apps: [] },
  required_linear_history: { enabled: false },
};

function fixture(initial = [], change = (_, value) => value) {
  const active = new Set(initial);
  const puts = [];
  function api(path, method = 'GET', body) {
    if (path === 'user') return change(path, { login: 'frnwtr' });
    if (path === 'orgs/tasc-run') return change(path, owner);
    if (path === 'user/memberships/orgs/tasc-run') return change(path, { role: 'admin', state: 'active' });
    if (path === 'graphql') {
      assert.match(body.query, /^query\(/);
      assert.equal(body.variables.owner, 'tasc-run');
      const nodes = active.has(body.variables.name) ? [{ pattern: 'main' }] : [];
      return change(path, { data: { repository: { branchProtectionRules: { totalCount: nodes.length, nodes } } } });
    }
    const [, name, endpoint] = path.match(/^repos\/tasc-run\/([^/]+)(.*)$/);
    if (method === 'PUT') {
      assert.equal(endpoint, '/branches/main/protection');
      assert.ok(!active.has(name), 'must never update existing protection');
      puts.push({ name, body });
      active.add(name);
      return;
    }
    assert.equal(method, 'GET');
    if (!endpoint) return change(path, { owner, full_name: 'tasc-run/' + name,
      default_branch: 'main', permissions: { admin: true }, visibility: 'public' });
    if (endpoint === '/branches/main') return change(path, { name: 'main', protected: active.has(name) });
    if (endpoint === '/branches/main/protection') return change(path, active.has(name) ? structuredClone(protection) : null);
    assert.ok(['/rules/branches/main', '/rulesets?includes_parents=true'].includes(endpoint));
    return change(path, []);
  }
  return { puts, run: (...args) => main(args, api, () => {}) };
}

test('preview never writes, apply skips the canary, verifies all targets and reruns cleanly', () => {
  const { run, puts } = fixture(['core']);
  assert.equal(run(), 8);
  assert.equal(puts.length, 0);
  assert.throws(() => run('--apply', '--force'), /Usage/);
  assert.equal(run('--apply'), 0);
  assert.equal(run(), 0);
  assert.equal(run('--apply'), 0);
  assert.deepEqual(puts.map(item => item.name).sort(), ['.github', 'find', 'gateway', 'link', 'registry', 'specs', 'web', 'workspace']);
  for (const { body } of puts) assert.deepEqual(body, {
    required_status_checks: null, enforce_admins: true, required_pull_request_reviews: null,
    restrictions: { users: ['frnwtr'], teams: [], apps: [] }, allow_force_pushes: false, allow_deletions: false,
  });
});

test('authorization and late target failures prevent every write', () => {
  for (const [path, override] of [
    ['user', { login: 'another' }], ['orgs/tasc-run', { id: 1 }],
    ['user/memberships/orgs/tasc-run', { role: 'member' }], ['user/memberships/orgs/tasc-run', { state: 'pending' }],
    ...[{ owner: { id: 2 } }, { permissions: { admin: false } }, { visibility: 'private' },
      { default_branch: 'master' }, { archived: true }].map(value => ['repos/tasc-run/.github', value]),
  ]) {
    const { run, puts } = fixture([], (key, value) => key === path ? { ...value, ...override } : value);
    assert.throws(() => run('--apply'), /Unsafe|authorized/);
    assert.equal(puts.length, 0);
  }
});

test('inherited, active, wildcard or unreadable rules block creation', () => {
  for (const [path, override] of [
    ['repos/tasc-run/.github/rulesets?includes_parents=true', [{ source_type: 'Organization' }]],
    ['repos/tasc-run/.github/rules/branches/main', [{ type: 'pull_request' }]],
    ['graphql', { data: { repository: { branchProtectionRules: { totalCount: 1, nodes: [{ pattern: '*' }] } } } }],
    ['graphql', { errors: [{ message: 'forbidden' }] }],
    ['repos/tasc-run/.github/branches/main/protection', undefined],
  ]) {
    const { run, puts } = fixture([], (key, value) => key === path ? override : value);
    assert.throws(() => run('--apply'), /ruleset|classic|inconsistent/);
    assert.equal(puts.length, 0);
  }
});

test('existing settings are never replaced, even on the last repository', () => {
  for (const override of [
    { enforce_admins: { enabled: false } }, { allow_force_pushes: { enabled: true } },
    { allow_deletions: { enabled: true } }, { required_status_checks: {} },
    { required_pull_request_reviews: {} }, { required_linear_history: { enabled: true } },
    ...[{ users: [] }, { users: [{ login: 'frnwtr' }, { login: 'another' }] },
      { teams: [{}] }, { apps: [{}] }].map(extra => ({ restrictions: { ...protection.restrictions, ...extra } })),
  ]) {
    const { run, puts } = fixture(['find'], (path, value) =>
      path === 'repos/tasc-run/find/branches/main/protection' ? { ...value, ...override } : value);
    assert.throws(() => run('--apply'), /inconsistent/);
    assert.equal(puts.length, 0);
  }
});

test('detects a change between initial checks and PUT, then verifies activation after a write', () => {
  for (const attempt of [2, 3]) {
    let count = 0;
    const { run, puts } = fixture([], (path, value) =>
      path === 'repos/tasc-run/core/branches/main/protection' && ++count === attempt ? {} : value);
    assert.throws(() => run('--apply'), /inconsistent/);
    assert.equal(puts.length, attempt - 2);
  }
});

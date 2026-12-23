import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { roadmap } from '../tools/github/roadmap.mjs';

const config = JSON.parse(readFileSync(new URL('../tools/github/roadmap.config.json', import.meta.url)));
const unpublished = config.map(({ number, ...entry }) => entry);

function fixture() {
  const created = new Map();
  const api = (path, body) => {
    const [, org, repo, endpoint] = path.split('/');
    if (!endpoint) return { full_name: org + '/' + repo, owner: { id: 372914986 }, visibility: 'public', has_issues: true, permissions: { push: true } };
    if (path.endsWith('/issues/1')) return { ...created.get(repo)?.[0], number: 1, html_url: 'https://github.com/tasc-run/' + repo + '/issues/1' };
    if (endpoint.startsWith('labels?')) return ['architecture', 'rfc', 'hardware', 'firmware', 'companion'].map(name => ({ name }));
    if (endpoint.startsWith('issues?state=all')) return created.get(repo) ?? [];
    assert.equal(endpoint, 'issues');
    assert.ok(body && !created.has(repo));
    created.set(repo, [body]);
    return body;
  };
  return { created, api };
}

test('preview is read-only and apply preserves closed or renamed issues', () => {
  const { created, api } = fixture();
  roadmap([], api, () => {}, unpublished);
  assert.equal(created.size, 0);
  roadmap(['--apply'], api, () => {}, unpublished);
  assert.equal(created.size, 3);
  Object.assign(created.get('core')[0], { title: 'Edited title', state: 'closed' });
  const issue = created.get('specs')[0];
  Object.assign(issue, { body: '', title: '  ' + issue.title.toUpperCase() });
  roadmap(['--apply'], api, () => {});
  assert.equal(created.get('core')[0].title, 'Edited title');
});

test('reject unsafe or ambiguous targets before writing', () => {
  const { created, api } = fixture();
  assert.throws(() => roadmap(['--force'], api), /Usage/);
  assert.throws(() => roadmap(['--apply'], path => path.endsWith('/link') ? { ...api(path), visibility: 'private' } : api(path), () => {}, unpublished), /Unsafe/);
  assert.equal(created.size, 0);
  created.set('link', Array(2).fill({ title: 'Detect stale responses in the offline sync preview' }));
  assert.throws(() => roadmap(['--apply'], api, () => {}, unpublished), /Duplicate issues/);
  assert.equal(created.size, 1);
});

test('canonical issue links override stale lists and never fall back to creation', () => {
  const { created, api } = fixture();
  for (const entry of config) created.set(entry.repo, [entry]);
  const direct = (path, body) => {
    assert.equal(body, undefined);
    assert.ok(!path.includes('?'));
    return api(path);
  };
  roadmap(['--apply'], direct, () => {});
  created.set('core', [{ title: 'Unrelated issue' }]);
  assert.throws(() => roadmap(['--apply'], direct), /Unexpected issue/);
});

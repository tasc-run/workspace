import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { roadmap } from '../tools/github/roadmap.mjs';

const config = JSON.parse(readFileSync(new URL('../tools/github/roadmap.config.json', import.meta.url)));
const unpublished = config.map(({ number, ...entry }) => entry);

function fixture() {
  const created = new Map();
  const api = (path, body) => {
    const [, org, repo, endpoint, number] = path.split('/');
    if (!endpoint) return { full_name: org + '/' + repo, owner: { id: 372914986 }, visibility: 'public', has_issues: true, permissions: { push: true } };
    if (number) return created.get(repo)?.find(issue => issue.number === Number(number));
    if (endpoint.startsWith('labels?')) {
      const labels = JSON.parse(readFileSync(new URL('../tools/github/labels.config.json', import.meta.url)));
      return Object.keys(labels).map(name => ({ name }));
    }
    if (endpoint.startsWith('issues?state=all')) return created.get(repo) ?? [];
    assert.equal(endpoint, 'issues');
    assert.ok(body);
    const list = created.get(repo) ?? [];
    const id = list.length + 1;
    const issue = { ...body, number: id, html_url: 'https://github.com/tasc-run/' + repo + '/issues/' + id };
    list.push(issue);
    created.set(repo, list);
    return issue;
  };
  return { created, api };
}

test('preview is read-only and apply preserves closed or renamed issues', () => {
  const { created, api } = fixture();
  roadmap([], api, () => {}, unpublished);
  assert.equal(created.size, 0);
  roadmap(['--apply'], api, () => {}, unpublished);
  assert.equal([...created.values()].flat().length, unpublished.length);
  Object.assign(created.get('core')[0], { title: 'Edited title', state: 'closed' });
  const issue = created.get('specs')[0];
  Object.assign(issue, { body: '', title: '  ' + issue.title.toUpperCase() });
  roadmap(['--apply'], api, () => {}, unpublished);
  assert.equal([...created.values()].flat().length, unpublished.length);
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
  const published = config.filter(entry => entry.number);
  for (const entry of published) {
    const issue = { ...entry, html_url: 'https://github.com/tasc-run/' + entry.repo + '/issues/' + entry.number };
    created.set(entry.repo, [...(created.get(entry.repo) ?? []), issue]);
  }
  const direct = (path, body) => {
    assert.equal(body, undefined);
    assert.ok(!path.includes('?'));
    return api(path);
  };
  roadmap(['--apply'], direct, () => {}, published);
  created.get('core')[0].title = 'Unrelated issue';
  assert.throws(() => roadmap(['--apply'], direct, () => {}, published), /Unexpected issue/);
});

test('one project can host multiple tasks without duplicate markers, titles or numbers', () => {
  const { api, created } = fixture();
  const first = unpublished[0];
  const second = { ...first, key: 'other-task', title: 'Another scoped task' };
  for (const collision of [{ key: first.key }, { title: '  ' + first.title.toUpperCase() }]) {
    assert.throws(() => roadmap(['--apply'], api, () => {}, [first, { ...second, ...collision }]), /duplicate/);
    assert.equal(created.size, 0);
  }
  roadmap(['--apply'], api, () => {}, [first, second]);
  assert.equal(created.get(first.repo).length, 2);
  assert.throws(() => roadmap([], api, () => {}, [{ ...first, number: 1 }, { ...second, number: 1 }]), /duplicate/);
});

test('help requests give contributors a runnable check and a support channel', () => {
  const tasks = config.filter(entry => entry.labels.includes('help wanted'));
  assert.ok(tasks.length);
  for (const { body, repo } of tasks) {
    assert.ok(body.includes('git clone https://github.com/tasc-run/' + repo + '.git'));
    assert.match(body, /## Acceptance check\n\n- \[ \]/);
    assert.ok(body.includes('https://github.com/orgs/tasc-run/discussions/categories/developer-support'));
    assert.match(body, /node --test|go test/);
  }
});

import assert from 'node:assert/strict';
import test from 'node:test';
import { publicHandles, renderCredits } from '../tools/github/contributors.mjs';

test('credits use public user handles across pages, without email, bots or rankings', () => {
  const handles = publicHandles([
    [{ login: 'zoe', type: 'User', email: 'redacted@example.org' }, { login: 'ci[bot]', type: 'Bot' }],
    [{ login: 'Ada', type: 'User' }, { login: 'Zoe', type: 'User' }, { type: 'Anonymous' }],
  ]);
  assert.deepEqual(handles, ['Ada', 'zoe']);
  assert.throws(() => publicHandles([[]]), /empty/);
  assert.throws(() => publicHandles([[{ login: 'x](y)', type: 'User' }]]), /handle/);
});

test('refresh is idempotent and preserves the introduction, acknowledgements and guide', () => {
  const markers = '<!-- tasc:credits -->\n\n<!-- /tasc:credits -->';
  const suffix = '\n\n## Acknowledgements\n\nTested by A.\n\n## First contribution\n';
  const input = '# People\n\n' + markers + suffix;
  const refresh = text => renderCredits(text, 'core', ['Ada', 'zoe']);
  const page = refresh(input);
  assert.equal(refresh(page), page);
  assert.ok(page.startsWith('# People\n\n'));
  assert.ok(page.endsWith(suffix));
  assert.match(page, /\[@Ada\]\(https:\/\/github.com\/Ada\)/);
  assert.match(page, /tasc-run\/core\/graphs\/contributors/);
  for (const invalid of ['', markers + markers, markers.split('\n').reverse().join('\n')]) {
    assert.throws(() => refresh(invalid), /markers/);
  }
});

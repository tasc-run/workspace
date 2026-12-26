import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

export function publicHandles(pages) {
  const handles = new Map();
  for (const { type, login } of pages.flat()) {
    if (type !== 'User') continue;
    if (typeof login !== 'string' || !/^[a-z0-9][a-z0-9-]{0,38}$/i.test(login)) {
      throw Error('Invalid public handle');
    }
    const key = login.toLowerCase();
    if (!handles.has(key)) handles.set(key, login);
  }
  if (!handles.size) throw Error('Refusing to publish an empty contributor list');
  return [...handles.keys()].sort().map(key => handles.get(key));
}

export function renderCredits(page, repo, handles) {
  const start = '<!-- tasc:credits -->';
  const end = '<!-- /tasc:credits -->';
  if (page.split(start).length !== 2 || page.split(end).length !== 2 || page.indexOf(end) < page.indexOf(start)) {
    throw Error('Check credit markers in ' + repo + '/CONTRIBUTORS.md');
  }
  const names = handles.map(name => '[@' + name + '](https://github.com/' + name + ')');
  return [
    page.slice(0, page.indexOf(start) + start.length),
    '## Commit contributors',
    names.join(' · '),
    '[GitHub contributors](https://github.com/tasc-run/' + repo + '/graphs/contributors) · ' +
      '[Request credit for testing, design or review](https://github.com/tasc-run/.github/blob/main/CONTRIBUTING.md#recognition)',
    page.slice(page.indexOf(end)),
  ].join('\n\n');
}

function refresh(mode) {
  const root = resolve(import.meta.dirname, '../../..');
  const projects = JSON.parse(readFileSync(new URL('repositories.config.json', import.meta.url), 'utf8'));
  const directory = {};
  const changes = new Map();
  for (const { name } of projects) {
    const path = name + '/CONTRIBUTORS.md';
    const page = readFileSync(resolve(root, path), 'utf8');
    const pages = execFileSync('gh', ['api', '--hostname', 'github.com', '--paginate', '--jq', 'map({login,type}) | @json',
      'repos/tasc-run/' + name + '/contributors?per_page=100'], { encoding: 'utf8' });
    directory[name] = publicHandles(pages.trim().split('\n').map(line => JSON.parse(line)));
    const updated = renderCredits(page, name, directory[name]);
    if (updated !== page) {
      console.log(path, '→', directory[name].join(', '));
      changes.set(path, updated);
    }
  }
  const snapshot = 'web/src/data/contributors.json';
  const current = readFileSync(resolve(root, snapshot), 'utf8');
  const next = JSON.stringify(directory, null, 2) + '\n';
  if (current !== next) {
    console.log(snapshot, '→ refresh project directory');
    changes.set(snapshot, next);
  }
  // Validate every response and all Markdown boundaries before writing any file.
  if (mode === '--apply') {
    for (const [path, content] of changes) writeFileSync(resolve(root, path), content);
  } else if (mode === '--check' && changes.size) {
    process.exitCode = 1;
  }
  console.log(projects.length, 'repositories checked,', changes.size, mode === '--apply' ? 'files updated' : 'files differ');
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  if (args.length > 1 || (args.length && !['--apply', '--check'].includes(args[0]))) {
    throw Error('Usage: pnpm github:contributors [--check | --apply]');
  }
  refresh(args[0]);
}

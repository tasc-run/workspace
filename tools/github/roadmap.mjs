import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const issues = JSON.parse(readFileSync(new URL('./roadmap.config.json', import.meta.url)));
const normalize = text => text.trim().toLowerCase().replace(/\s+/g, ' ');

function github(path, body) {
  const args = ['api', '--hostname', 'github.com', path];
  if (body) args.push('--method', 'POST', '--input', '-');
  const pages = !body && path.includes('?');
  if (pages) args.push('--paginate', '--slurp');
  const data = JSON.parse(execFileSync('gh', args, { input: JSON.stringify(body), encoding: 'utf8' }));
  return pages ? data.flat() : data;
}

export function roadmap(args, api = github, log = console.log, config = issues) {
  if (args.length > 1 || (args.length && args[0] !== '--apply')) throw Error('Usage: node tools/github/roadmap.mjs [--apply]');
  const seen = new Set();
  const plans = config.map(({ repo, key, number, title, labels, body }) => {
    if (!['core', 'specs', 'link', 'find', 'gateway'].includes(repo) ||
        typeof key !== 'string' || !/^[a-z0-9-]+$/.test(key) || typeof title !== 'string' || !normalize(title)) {
      throw Error('Unexpected target');
    }
    const identifiers = ['key/' + key, 'title/' + normalize(title)];
    if (number !== undefined) identifiers.push('number/' + number);
    for (const id of identifiers) {
      const target = repo + '/' + id;
      if (seen.has(target)) throw Error('Unexpected duplicate target: ' + target);
      seen.add(target);
    }
    const name = 'tasc-run/' + repo;
    const path = 'repos/' + name;
    const live = api(path);
    if (live.owner.id !== 372914986 || live.full_name !== name || live.visibility !== 'public' ||
        live.archived || live.disabled || !live.has_issues || !live.permissions?.push) throw Error('Unsafe target: ' + name);
    const marker = '<!-- tasc-roadmap:' + key + ' -->';
    const isMatch = item => !item.pull_request && (normalize(item.title) === normalize(title) || item.body?.includes(marker));
    // Once published, use the canonical URL even when list endpoints lag behind writes.
    if (number !== undefined) {
      if (!Number.isSafeInteger(number) || number < 1) throw Error('Invalid issue number');
      const issue = api(path + '/issues/' + number);
      const url = 'https://github.com/' + name + '/issues/' + number;
      if (issue.html_url !== url || issue.number !== number || !isMatch(issue)) throw Error('Unexpected issue: ' + url);
      return { existing: url };
    }
    const matches = api(path + '/issues?state=all&per_page=100').filter(isMatch);
    if (matches.length > 1) throw Error('Duplicate issues: ' + name);
    if (matches.length) return { existing: matches[0].html_url };
    const available = api(path + '/labels?per_page=100').map(label => label.name);
    if (!labels.every(label => available.includes(label))) throw Error('Missing labels: ' + name);
    return { path, payload: { title, labels, body: body + '\n\n' + marker } };
  });
  for (const { existing, path, payload } of plans) {
    if (existing) log('unchanged', existing);
    else if (!args.length) log('would create', path, payload.title);
    else log('created', api(path + '/issues', payload).html_url);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) roadmap(process.argv.slice(2));

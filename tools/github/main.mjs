import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { isDeepStrictEqual as equal } from 'node:util';
import { pathToFileURL } from 'node:url';

const config = name => JSON.parse(readFileSync(new URL('./' + name + '.config.json', import.meta.url)));
const org = config('organization');
const names = config('repositories').map(repo => repo.name);
const { authorized } = config('main');
const desired = {
  required_status_checks: null,
  enforce_admins: true,
  required_pull_request_reviews: null,
  restrictions: { users: authorized, teams: [], apps: [] },
  allow_force_pushes: false,
  allow_deletions: false,
};

function github(path, method = 'GET', body) {
  const args = ['api', '--hostname', 'github.com', path, '--method', method];
  if (body) args.push('--input', '-');
  try {
    return JSON.parse(execFileSync('gh', args, { input: JSON.stringify(body), encoding: 'utf8', stdio: 'pipe' }));
  } catch (error) {
    // A missing repository, unavailable feature or authorization failure is never permission to write.
    if (method === 'GET' && path.endsWith('/branches/main/protection') &&
        error.stderr?.includes('(HTTP 404)') && JSON.parse(error.stdout || '{}').message === 'Branch not protected') {
      return null;
    }
    throw Error('GitHub request failed: ' + method + ' ' + path, { cause: error });
  }
}

function checkOwner(api) {
  if (org.login !== 'tasc-run' || org.id !== 372914986 || !equal(authorized, ['frnwtr']) ||
      !equal([...names].sort(), ['.github', 'core', 'find', 'gateway', 'link', 'registry', 'specs', 'web', 'workspace'])) {
    throw Error('Unexpected organization, accounts or repository list');
  }
  const viewer = api('user');
  const owner = api('orgs/' + org.login);
  const member = api('user/memberships/orgs/' + org.login);
  if (viewer.login !== authorized[0] || owner.id !== org.id || owner.login !== org.login ||
      member.state !== 'active' || member.role !== 'admin') throw Error('Expected the authorized organization owner');
}

function exact(rule) {
  const restrictions = rule.restrictions;
  return rule.enforce_admins?.enabled === true &&
    rule.allow_force_pushes?.enabled === false && rule.allow_deletions?.enabled === false &&
    rule.required_status_checks == null && rule.required_pull_request_reviews == null &&
    equal(restrictions?.users?.map(user => user.login), authorized) &&
    equal(restrictions?.teams, []) && equal(restrictions?.apps, []) &&
    ['required_signatures', 'required_linear_history', 'required_conversation_resolution',
      'block_creations', 'lock_branch', 'allow_fork_syncing'].every(key => rule[key] == null || rule[key].enabled === false);
}

const query = `query($owner: String!, $name: String!) {
  repository(owner: $owner, name: $name) {
    branchProtectionRules(first: 2) { totalCount nodes { pattern } }
  }
}`;

function inspect(api, name) {
  const fullName = org.login + '/' + name;
  const repo = 'repos/' + fullName;
  const target = api(repo);
  if (target.owner?.id !== org.id || target.full_name !== fullName || target.visibility !== 'public' ||
      target.default_branch !== 'main' || target.permissions?.admin !== true || target.archived || target.disabled) {
    throw Error('Unsafe repository: ' + fullName);
  }
  const branch = api(repo + '/branches/main');
  if (branch.name !== 'main' || !equal(api(repo + '/rules/branches/main'), []) ||
      !equal(api(repo + '/rulesets?includes_parents=true'), [])) throw Error('Unexpected branch or ruleset: ' + name);
  const result = api('graphql', 'POST', { query, variables: { owner: org.login, name } });
  const classic = result.data?.repository?.branchProtectionRules;
  if (result.errors || !classic) throw Error('Cannot inspect classic rules: ' + name);
  const rule = api(repo + '/branches/main/protection');
  if (rule === null && branch.protected === false && classic.totalCount === 0 && equal(classic.nodes, [])) return false;
  if (rule && branch.protected === true && classic.totalCount === 1 &&
      equal(classic.nodes, [{ pattern: 'main' }]) && exact(rule)) return true;
  throw Error('Conflicting or inconsistent protection: ' + name);
}

export function main(args, api = github, log = console.log) {
  if (args.length && !equal(args, ['--apply'])) throw Error('Usage: node tools/github/main.mjs [--apply]');
  checkOwner(api);
  // Inspect the entire set before allowing a single write. Recheck each target immediately before PUT.
  const pending = names.filter(name => !inspect(api, name));
  if (!args.length || !pending.length) {
    log('main:', names.length - pending.length, 'verified,', pending.length, 'pending', pending.join(' '));
    return pending.length;
  }
  for (const name of pending) {
    if (inspect(api, name)) continue;
    api('repos/' + org.login + '/' + name + '/branches/main/protection', 'PUT', desired);
    if (!inspect(api, name)) throw Error('Protection did not become active: ' + name);
    log('verified', name + '/main');
  }
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (main(process.argv.slice(2))) process.exitCode = 1;
}

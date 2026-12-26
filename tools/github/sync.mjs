import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { isDeepStrictEqual as equal } from 'node:util'
const config = name => JSON.parse(readFileSync(new URL('./' + name + '.config.json', import.meta.url)))
const org = config('organization'), repos = config('repositories'), labels = config('labels')
const [mode, ...flags] = process.argv.slice(2)
if (!['bootstrap','sync','doctor','verify'].includes(mode) || flags.some(f => f !== '--apply')) throw Error('Unknown command')
const apply = ['bootstrap','sync'].includes(mode) && flags.includes('--apply')
const owner = org.login
function api(path, method = 'GET', body) {
  const args = ['api', '--hostname', 'github.com', path, '-X', method]
  if (body) args.push('--input', '-')
  const result = execFileSync('gh', args, { input: JSON.stringify(body), encoding:'utf8' })
  return result.trim() ? JSON.parse(result) : null
}
const live = api('orgs/' + owner)
if (owner !== 'tasc-run' || live.id !== 372914986 || live.id !== org.id || live.login !== owner) throw Error('Unexpected organization')
const membership = api('user/memberships/orgs/' + owner)
if (membership.state !== 'active' || membership.role !== 'admin') throw Error('Expected an active organization owner')
console.log(owner, live.plan?.name, mode, apply ? 'apply' : 'read-only')
let drift = 0, writes = 0
function change(message, fn, safe = true) {
  if (!apply || !safe) {
    console.log(safe ? 'pending' : 'review', message)
    drift++
    return
  }
  console.log('apply', message)
  const value = fn()
  writes++
  return value
}
for (const k of ['name','description','blog','location']) {
  if (live[k] !== org[k]) change([k,live[k],org[k]], () => api('orgs/' + owner,'PATCH',{[k]:org[k]}), !live[k])
}
// Publishing an address always requires a fresh delivery check outside this script.
if (org.email !== live.email) change('public email differs, verify delivery before publishing', null, false)
const existing = new Map()
for (let page = 1; ; page++) {
  const list = api('orgs/' + owner + '/repos?type=all&per_page=100&page=' + page)
  for (const repo of list) existing.set(repo.name.toLowerCase(),repo)
  if (list.length < 100) break
}
for (const target of repos) {
  const {name,description,topics,homepage} = target
  if (!/^(core|specs|registry|link|gateway|find|web|workspace|\.github)$/.test(name)) throw Error('Unexpected repository')
  if (homepage !== 'https://' + (name === '.github' ? 'community' : name) + '.tasc.run/') throw Error('Unexpected homepage for ' + name)
  const path = 'repos/' + owner + '/' + name
  let repo = existing.get(name)
  if (!repo) repo = change('create public ' + name, () => api('orgs/' + owner + '/repos','POST',{name,description,private:false,auto_init:false}), mode === 'bootstrap')
  if (!repo) continue
  if (repo.full_name !== owner + '/' + name || repo.private || repo.archived || repo.fork) throw Error('Unexpected repository ' + name)
  if (repo.description !== description) change([name,repo.description,description], () => api(path,'PATCH',{description}), !repo.description)
  if (repo.homepage !== homepage) change([name,repo.homepage,homepage], () => api(path,'PATCH',{homepage}), !repo.homepage)
  if (name === org.discussions && !repo.has_discussions) change(name + ' enable discussions',() => api(path,'PATCH',{has_discussions:true}))
  const current = api(path + '/topics').names
  const missing = topics.filter(t => !current.includes(t))
  if (missing.length) change([name,'add topics',missing],() => api(path + '/topics','PUT',{names:[...current,...missing]}))
  const report = api(path + '/private-vulnerability-reporting')
  if (!report.enabled) change(name + ' enable private reporting', () => api(path + '/private-vulnerability-reporting','PUT'))
  const seen = new Map(api(path + '/labels?per_page=100').map(l => [l.name.toLowerCase(),[l.color,l.description]]))
  for (const [label,[color,description]] of Object.entries(labels)) {
    if (!seen.has(label)) change([name,'add label',label], () => api(path + '/labels','POST',{name:label,color,description}))
    else if (!equal(seen.get(label),[color,description])) change([name,label,seen.get(label),[color,description]],null,false)
  }
  if (mode === 'verify') {
    for (const file of ['README.md','CONTRIBUTORS.md','docs/index.md',...(name === '.github' ? ['CONTRIBUTING.md','profile/README.md',...config('assets').profile.map(a=>'profile/assets/'+a+'.svg')] : [])]) {
      const remote = api(path + '/contents/' + file)
      const local = readFileSync(new URL('../../../' + name + '/' + file,import.meta.url))
      if (!Buffer.from(remote.content,'base64').equals(local)) change([name,file,'remote differs'],null,false)
    }
  }
  console.log(name, 'checked')
}
console.log({writes,drift})
if (drift) process.exitCode = 1

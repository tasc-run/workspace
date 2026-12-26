import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { isDeepStrictEqual } from 'node:util'

const config = name => JSON.parse(readFileSync(new URL(name + '.config.json',import.meta.url)))
const org = config('organization')
const query = `{
  organization(login:"tasc-run"){
    avatarUrl(size:512) isVerified
    pinnedItems(first:6,types:REPOSITORY){nodes{...on Repository{name}}}
    repositories(first:100,privacy:PUBLIC){nodes{name usesCustomOpenGraphImage openGraphImageUrl}}
  }
  repository(owner:"tasc-run",name:".github"){
    discussionCategories(first:25){nodes{name}}
    discussion(number:1){url title category{name}}
  }
}`
const {organization,repository} = JSON.parse(execFileSync('gh',[
  'api','--hostname','github.com','graphql','-f','query='+query
])).data
function check(value,message){
  console.log(value ? 'ok' : 'review', message)
  if(!value) process.exitCode = 1
}
check(organization.isVerified,'verified domain badge')
const pins=organization.pinnedItems.nodes.map(r=>r.name)
check(isDeepStrictEqual(pins,org.pins),'public pin order '+pins.join(', '))
const categories=repository.discussionCategories.nodes.map(c=>c.name)
check(org.categories.every(c=>categories.includes(c)),'discussion categories')
check(repository.discussion?.category.name==='Announcements' &&
  repository.discussion.title.startsWith('Welcome to Tasc'), 'welcome announcement')
const raster=(source,dimensions)=>{
  const args=dimensions ? ['-resize',dimensions] : []
  return execFileSync('magick',['png:-',...args,'-depth','8','rgb:-'],{input:source,maxBuffer:5000000})
}
async function pixels(url,relative,avatar=false){
  const u=new URL(url)
  if (u.protocol!=='https:' || !['avatars.githubusercontent.com','repository-images.githubusercontent.com'].includes(u.hostname)) return false
  const response=await fetch(u,{signal:AbortSignal.timeout(20000)})
  if(!response.ok) return false
  const file=readFileSync(new URL('../../design-system/'+relative,import.meta.url))
  const remote=Buffer.from(await response.arrayBuffer())
  const size=avatar?'96x96':null
  const left=raster(file,size),right=raster(remote,size)
  if(left.length!==right.length) return false
  if(!avatar) return left.equals(right)
  // GitHub resizes avatars. Compare thumbnails with a two-percent RMS tolerance.
  let error=0
  for(let i=0;i<left.length;i++)error+=(left[i]-right[i])**2
  return Math.sqrt(error/left.length)/255<0.02
}
check(await pixels(organization.avatarUrl,'avatar-512.png',true),'public avatar matches master')
for(const {name} of config('repositories')){
  const actual=organization.repositories.nodes.find(r=>r.name===name)
  const file='previews/'+(name==='.github'?'community':name)+'.png'
  check(actual?.usesCustomOpenGraphImage && await pixels(actual.openGraphImageUrl,file),'social image '+name)
}

const docs = 'https://docs.tasc.run/'
const pages = [
  org.blog + '/', org.blog + '/contributors/', org.blog + '/docs/', docs, 'https://lab.tasc.run/', 'https://ui.tasc.run/',
  'https://sim.tasc.run/', 'https://sim.tasc.run/core/',
  ...config('repositories').map(repo => repo.homepage),
]
for (const url of pages) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20000), redirect: 'manual' })
  const html = await response.text()
  const canonical = url === org.blog + '/docs/' ? docs : url
  const mark = new URL(url).hostname === 'sim.tasc.run' ? 'class="wordmark"' : 'data-asset="wordmark.svg"'
  check(response.status === 200 && html.includes(mark) &&
    html.includes('rel="canonical" href="' + canonical + '"'), 'public site ' + url)
}
const redirect = await fetch('https://www.tasc.run/docs/?source=verification', {
  method: 'HEAD', signal: AbortSignal.timeout(20000), redirect: 'manual',
})
check(redirect.status === 301 && redirect.headers.get('location') === org.blog + '/docs/?source=verification',
  'www redirects to the canonical host with path and query')

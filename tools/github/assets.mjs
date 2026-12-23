import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { join, dirname } from 'node:path'

const root = fileURLToPath(new URL('../../../', import.meta.url))
const design = 'workspace/design-system/'
const load = name => JSON.parse(readFileSync(new URL(name + '.config.json',import.meta.url)))
const { ink, paper, accent, avatar, preview } = load('assets')
const repos = load('repositories')
const xml = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;')
function svg(w,h,title,body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
<title>${xml(title)}</title>
${body}
</svg>
`
}
function put(path, content) {
  const dst = join(root,path)
  mkdirSync(dirname(dst),{recursive:true})
  if (!existsSync(dst) || !readFileSync(dst).equals(Buffer.from(content))) writeFileSync(dst,content)
}
const block = (x,y,w,h,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
const group = (x,y,k,body) => `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`
const glyphs = JSON.parse(readFileSync(join(root,design,'outlines.json')))
function lettering(shape,c,w,h) {
  const scale = Math.min(w/shape.width,h/shape.height)
  return group((w-shape.width*scale)/2,(h-shape.height*scale)/2,scale,
    '<path fill="'+c+'" d="'+shape.d+'"/>')
}
const mark = c => '<rect x="0.5" y="0.5" width="15" height="15" rx="1.75" fill="none" stroke="'+c+'" stroke-width="1"/>' +
  group(4,3.105,1,lettering(glyphs.symbol,c,9.3,9.55))
const word = c => lettering(glyphs.wordmark,c,278,102)
function raster(path,body,w,h,background) {
  const data = execFileSync('magick',['-background',background,'-density','384','svg:-','-resize',w+'x'+h+'!','-strip','-define','png:exclude-chunks=date,time','png24:-'],{input:body,maxBuffer:16000000})
  put(path,data)
}
// Embedded SVG images inherit the chosen page color-scheme, including manual overrides.
function webImage(body) {
  const style = '<style>svg{color:'+ink+'}@media (prefers-color-scheme:dark){svg{color:'+paper+'}}</style>'
  return body.replace('</title>','</title>'+style).replaceAll('fill="'+ink+'"','fill="currentColor"').replaceAll('stroke="'+ink+'"','stroke="currentColor"')
}
const symbol = svg(16,16,'Tasc symbol',mark(ink))
const wordmark = svg(278,102,'tasc.',word(ink))
for (const [name,body] of Object.entries({symbol,wordmark})) {
  put(design+name+'.svg',body)
  put('web/public/'+name+'.svg',webImage(body))
  put('.github/profile/assets/'+name+'.svg',body)
}
put(design+'symbol-mono.svg',svg(16,16,'Tasc in slate',mark(ink)))
put(design+'symbol-inverted.svg',svg(16,16,'Tasc in white',mark('#ffffff')))
const tile = svg(512,512,'Tasc',block(0,0,512,512,ink)+group(64,64,24,mark(paper)))
put(design+'avatar.svg',tile)
for (const n of avatar) raster(design+'avatar-'+n+'.png',tile,n,n,ink)


// All artwork shares the same 8-unit grid. Text in diagrams is selectable.
const text = (x,y,size,value,color=ink,weight=500) =>
  `<text x="${x}" y="${y}" font-family="Helvetica Neue,Arial,sans-serif" font-size="${size}" font-weight="${weight}" fill="${color}">${xml(value)}</text>`
function profile(name,w,h,title,body) {
  const img = svg(w,h,title,body)
  put(design+name+'.svg',img)
  put('.github/profile/assets/'+name+'.svg',img)
}
function motif(index,fg,bg) {
  // Nine rows of keycaps represent the interchangeable parts of the system.
  const tests = [
    (x,y) => Math.max(Math.abs(x),Math.abs(y))%3===0,
    (x,y) => x===-3 || x===3 || (Math.abs(x)<2 && y%2===0),
    (x,y) => (x+4)%3<2 && (y+4)%3<2,
    (x,y) => Math.abs(x-y)<2 || (Math.abs(x+y)<2 && Math.abs(y)>2),
    (x,y) => Math.abs(x)+Math.abs(y)===4 || x*y===0,
    (x,y) => (x+y+9)%4<2,
    (x,y) => x*x+y*y<18 && (Math.abs(y)===2 || Math.abs(x)===2 || x*y===0),
    (x,y) => Math.abs(x)+Math.abs(y)===4 || Math.abs(x)+Math.abs(y)===3
  ]
  let body=''
  for (let y=-4;y<=4;y++) for(let x=-4;x<=4;x++) {
    const on=tests[index](x,y), size=on?36:6
    if (!on && !bg && (x || y)) continue
    body+=block(202+46*x-size/2,202+46*y-size/2,size,size,x===0&&y===0?accent:on?fg:bg)
  }
  return body
}
profile('banner',1080,304,'tasc. One device. Many identities.',
  block(0,0,1080,304,ink)+group(60,77,1.42,word(paper))+
  group(752,34,0.58,motif(0,paper,'#797b75'))+
  block(606,42,1,220,'#545753')+group(642,125,3.4,mark(paper)))
const tileName = repo => repo.name === '.github' ? 'community' : repo.name
const subsystem = i => {
  const bg = i%2 ? paper : ink
  const fg = i%2 ? ink : paper
  return block(0,0,512,512,bg)+group(54,54,1,motif(i,fg,'#838783'))
}
profile('ecosystem',720,416,'The eight Tasc subsystem marks',
  block(0,0,720,416,paper)+repos.map((repo,i) => {
    const x=(i%2)*360,y=Math.floor(i/2)*104
    return block(x,y,360,104,i%2 ? paper : ink)+group(x+9,y+8,88/512,subsystem(i))+
      text(x+112,y+63,32,repo.title,i%2 ? ink : paper,700)
  }).join(''))
const stack = [
  'TSX-to-WASM compiler','Installable applications','WebAssembly runtime',
  'Native system services','Hardware abstraction'
]
profile('architecture',720,635,'Proposed architecture. Dashed connectors indicate optional services. Hardware validation is pending.',
  block(0,0,720,635,paper)+text(26,45,26,'Target architecture  /  planned',ink,700)+
  block(207,96,3,452,ink)+
  '<path d="M383 197H570V453H416V386H383" fill="none" stroke="#525651" stroke-width="3" stroke-dasharray="7 6"/>'+
  stack.map((label,i)=>{
    const y=70+i*94
    return block(24,y,374,69,ink)+text(38,y+44,26,label,paper,600)
  }).join('')+
  [['Software','cartridges'],['Companion','applications'],['Personal','gateway']].map(([a,b],i)=>{
    const y=143+i*132
    return block(434,y,100+162,108,'#dcded5')+text(454,y+45,27,a)+text(454,y+78,27,b)
  }).join('')+block(24,540,672,71,'#ffd3c1')+text(38,585,25,'LILYGO T-Deck Pro  /  hardware validation required',ink,600))

// Raster previews use an installed bold sans face. No font files are bundled.
const face = process.env.TASC_PREVIEW_FONT || '/System/Library/Fonts/Supplemental/Arial Bold.ttf'
const [width,height]=preview
for (const [i,r] of repos.entries()) {
  const name = tileName(r)
  const badge = svg(512,512,'Tasc / '+r.title,subsystem(i))
  put(design+'identity/'+name+'.svg',badge)
  const adaptive = svg(512,512,'Tasc / '+r.title,group(54,54,1,motif(i,ink,null)))
  put('web/public/identity/'+name+'.svg',webImage(adaptive))
  const [fg,bg] = i%2 ? [ink,paper] : [paper,ink]
  const panel = svg(width,height,'Tasc / '+r.title,block(0,0,width,height,bg)+
    group(94,90,0.68,word(fg))+group(774,118,1,motif(i,fg,'#838783'))+
    block(94,458,568,2,'#848780')+block(94,458,71*(i+1),4,accent))
  const img = execFileSync('magick',['-background',bg,'-density','192','svg:-','-resize',width+'x'+height+'!',
    '-density','72','-font',face,'-fill',fg,'-pointsize',r.title.length>7?'100':'120',
    '-annotate','+90+377',r.title,'-pointsize','36','-annotate','+94+529',r.tag,
    '-strip','-define','png:exclude-chunks=date,time','png24:-'],{input:panel,maxBuffer:16000000})
  put(design+'previews/'+name+'.png',img)
}

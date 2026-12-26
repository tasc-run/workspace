import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const load = path => readFileSync(new URL('../' + path,import.meta.url),'utf8')
const art = JSON.parse(load('design-system/outlines.json'))
const colors = JSON.parse(load('tools/github/assets.config.json'))

test('letter contours never overlap and the stop matches the terminal',()=>{
  const contours = art.wordmark.d.split('Z').filter(Boolean).map(d=>{
    const xs = d.match(/[\d.]+/g).map(Number).filter((_,i)=>!(i%2))
    return [Math.min(...xs),Math.max(...xs)]
  })
  // The third contour is the counter of the a.
  for(const [a,b] of [[0,1],[1,3],[3,4]]) assert.ok(contours[b][0]-contours[a][1]>=20)
  assert.ok(contours[5][0]>=contours[4][1])
  const [stem,dot] = art.symbol.d.split('Z')
  const ys = dot.match(/[\d.]+/g).map(Number).filter((_,i)=>i%2)
  assert.deepEqual([Math.min(...ys),Math.max(...ys)],[562,672])
  assert.match(stem,/332\.000 672\.000 L332\.000 562\.000/)
})

test('the nine project identities have distinct graphics and one palette',()=>{
  const names = ['core','specs','registry','link','gateway','workspace','web','community','find']
  const ecosystem = load('design-system/ecosystem.svg')
  assert.equal((ecosystem.match(/<text /g) ?? []).length, names.length)
  assert.ok(ecosystem.includes('>Tasc Find</text>'))
  const graphics = new Set()
  for (const n of names) {
    const svg=load('design-system/identity/'+n+'.svg')
    for (const color of [colors.ink,colors.paper,colors.accent]) assert.ok(svg.includes(color))
    graphics.add(svg.replace(/<title>.*?<\/title>/,''))
  }
  assert.equal(graphics.size,names.length)
})

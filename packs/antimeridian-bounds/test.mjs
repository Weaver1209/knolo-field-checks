// SPDX-License-Identifier: Apache-2.0
import assert from 'node:assert/strict'

function bounds(points) {
  if (!points.length) throw new RangeError('No points')
  const xs = new Set()
  let south = 90, north = -90
  for (const [lon,lat] of points) {
    if (!Number.isFinite(lon) || !Number.isFinite(lat) || Math.abs(lon)>180 || Math.abs(lat)>90)
      throw new RangeError('Expected geographic coordinates')
    xs.add(lon === 180 ? -180 : lon)
    south = Math.min(south,lat)
    north = Math.max(north,lat)
  }
  const ordered = [...xs].sort((a,b)=>a-b)
  let gap = -1, west, east
  for (const [i,x] of ordered.entries()) {
    const next = ordered[i+1] ?? ordered[0]+360
    if (next-x > gap) {
      gap = next-x
      west = ordered[(i+1)%ordered.length]
      east = x
    }
  }
  return {west,south,east,north}
}
function rectangles({west,south,east,north}) {
  return west <= east
    ? [[west,south,east,north]]
    : [[west,south,180,north],[-180,south,east,north]]
}
const wrapped = bounds([[179,10],[-179,20]])
assert.deepEqual(rectangles(wrapped),[[179,10,180,20],[-180,10,-179,20]])
assert.deepEqual(rectangles(bounds([[-4,1],[9,-3]])),[[-4,-3,9,1]])
assert.deepEqual(rectangles(bounds([[180,4],[-180,7]])),[[-180,4,-180,7]])
assert.deepEqual(bounds([[0,1],[180,-1]]),bounds([[-180,-1],[0,1]]))
for (const v of [[],[[181,0]],[[0,NaN]],[[0,-91]]]) assert.throws(()=>bounds(v),RangeError)
const samples = Array.from({length:10},(_,i)=>i*36-180)
for (let mask=1;mask<2**samples.length;mask++) {
  const xs = samples.filter((_,i)=>mask & (1<<i))
  const rects = rectangles(bounds(xs.map(x=>[x,0])))
  for (const x of xs) assert(rects.some(([a,,b])=>a<=x && x<=b))
  const width = rects.reduce((sum,[a,,b])=>sum+b-a,0)
  const oracle = Math.min(...xs.map(start=>Math.max(...xs.map(x=>(x-start+360)%360))))
  assert.equal(width,oracle)
}
console.log('Antimeridian cases and all 1,023 nonempty subsets verified')

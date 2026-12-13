// SPDX-License-Identifier: Apache-2.0
import assert from 'node:assert/strict'

const limit = Math.atan(Math.sinh(Math.PI)) * 180 / Math.PI
function tile(lon,lat,z) {
  if (!Number.isInteger(z) || z<0 || z>30) throw new RangeError('Expected integer zoom 0–30')
  if (!Number.isFinite(lon) || Math.abs(lon)>180 || !Number.isFinite(lat) || Math.abs(lat)>90)
    throw new RangeError('Invalid point')
  const n = 2 ** z
  const index = f => Math.max(0, Math.min(n-1, Math.floor(f*n)))
  const phi = Math.max(-limit, Math.min(limit,lat)) * Math.PI / 180
  return {
    z,
    x:index(lon===180 ? 0 : (lon+180)/360),
    y:index((1-Math.asinh(Math.tan(phi))/Math.PI)/2),
    clipped:Math.abs(lat)>limit,
  }
}
function flip(y,z) {
  return 2**z - 1 - y
}
function center(x,y,z) {
  const n = 2 ** z
  return [(x+0.5)/n*360-180,Math.atan(Math.sinh(Math.PI*(1-2*(y+0.5)/n)))*180/Math.PI]
}
assert.deepEqual(tile(0,0,2),{z:2,x:2,y:2,clipped:false})
assert.deepEqual(tile(180,90,2),{z:2,x:0,y:0,clipped:true})
assert.equal(flip(2,2),1)
for (const z of [0,1,8,23,30]) {
  const last = 2**z-1
  assert.deepEqual(tile(180,0,z),tile(-180,0,z))
  assert.equal(tile(179.99999999999997,0,z).x,last)
  assert.equal(tile(0,-limit,z).y,last)
  assert.equal(tile(0,limit,z).y,0)
  assert.equal(tile(0,-90,z).y,last)
}
for (const args of [[181,0,3],[0,91,3],[0,0,-1],[0,0,0.5],[0,0,31],[NaN,0,0]]) {
  assert.throws(()=>tile(...args),RangeError)
}
let count=0
for (let z=0;z<=6;z++) {
  for (let y=0;y<2**z;y++) {
    assert.equal(flip(flip(y,z),z),y)
    for (let x=0;x<2**z;x++) {
      assert.deepEqual(tile(...center(x,y,z),z),{x,y,z,clipped:false})
      count++
    }
  }
}
console.log('XYZ edge checks passed and',count,'tile centers round-tripped')

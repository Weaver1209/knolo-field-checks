// SPDX-License-Identifier: Apache-2.0
import assert from 'node:assert/strict'

const R = 6371008.8
const radians = x => x * (Math.PI/180)
function point({lat,lon}) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat)>90 || Math.abs(lon)>180)
    throw new RangeError('Invalid coordinate')
  return {phi:radians(lat),lon:Math.abs(lat)===90 ? 0 : lon}
}
function distance(a,b) {
  const p=point(a), q=point(b)
  let delta=q.lon-p.lon
  if (delta>180) delta-=360
  if (delta< -180) delta+=360
  const L=radians(delta)
  const east=Math.cos(q.phi)*Math.sin(L)
  const north=Math.cos(p.phi)*Math.sin(q.phi)-Math.sin(p.phi)*Math.cos(q.phi)*Math.cos(L)
  const dot=Math.sin(p.phi)*Math.sin(q.phi)+Math.cos(p.phi)*Math.cos(q.phi)*Math.cos(L)
  return R*Math.atan2(Math.hypot(east,north),dot)
}
function close(actual,expected) {
  assert(Math.abs(actual-expected)<1e-6,actual+' vs '+expected+' m')
}
const origin={lat:0,lon:0}
assert.equal(distance(origin,origin),0)
assert.equal(distance({lat:90,lon:15},{lat:90,lon:-178}),0)
assert.equal(distance({lat:0,lon:-180},{lat:0,lon:180}),0)
close(distance(origin,{lat:90,lon:13}),Math.PI*R/2)
close(distance({lat:0,lon:179.9},{lat:0,lon:-179.9}),R*radians(0.2))
close(distance(origin,{lat:0,lon:179.999999}),Math.PI*R-R*radians(1e-6))
close(distance(origin,{lat:0,lon:1e-9}),R*radians(1e-9))
close(distance({lat:70,lon:-10},{lat:-70,lon:170}),Math.PI*R)
for (const p of [{lat:-91,lon:2},{lat:0,lon:NaN},{lat:1,lon:190},{lat:'0',lon:1}])
  assert.throws(()=>distance(origin,p),RangeError)
const points=Array.from({length:28},(_,i)=>({lat:(i*29)%181-90,lon:(i*83)%361-180}))
for (const a of points) for (const b of points) {
  const d=distance(a,b)
  assert(d>=0 && d<=Math.PI*R)
  close(d,distance(b,a))
  for (const c of points) assert(d<=distance(a,c)+distance(c,b)+1e-6)
}
console.log('Great-circle boundaries, 784 point pairs and 21,952 triangles verified')

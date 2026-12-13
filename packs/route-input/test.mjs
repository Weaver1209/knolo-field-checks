// SPDX-License-Identifier: Apache-2.0
import assert from 'node:assert/strict'

const DECIMAL = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/
function classify(raw) {
  if (typeof raw !== 'string') throw new TypeError('Expected a string')
  if (!raw.trim()) return {kind:'empty'}
  const parts = raw.split(',').map(s => s.trim())
  if (parts.length !== 2 || !parts.every(s => DECIMAL.test(s))) {
    return {kind:'unresolved', query:raw}
  }
  const [lat, lon] = parts.map(Number)
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
    return {kind:'range-error'}
  }
  return {kind:'point', query:raw, location:{lat,lon}}
}
function request(raw, cached) {
  if (cached?.kind === 'point' && cached.query === raw) {
    return {query:raw, location:cached.location}
  }
  return {query:raw}
}

for (const input of ['34 West 34th Street, 12th Floor', '33.86 S, 151.20 E', '1,2foo', '1e,2',
  '12,5, 45,2', '1,', ' ,0', '0x10,12', '1,2,3', 'NaN,1', 'Infinity,0', '1 2, 3']) {
  assert.deepEqual(classify(input), {kind:'unresolved',query:input})
}
for (const input of ['90.01,0', '0,-181', '1e400,0']) assert.equal(classify(input).kind,'range-error')
assert.equal(classify('  ').kind, 'empty')
assert.throws(() => classify(null), TypeError)
for (const [input,lat,lon] of [['-33.86, 151.20',-33.86,151.2], ['+.5, -1.5e1',0.5,-15],
  ['90,-180',90,-180], ['-90,180',-90,180], ['0,0',0,0]]) {
  const val = classify(input)
  assert.deepEqual(val.location, {lat,lon})
  assert.deepEqual(request(input,val), {query:input,location:{lat,lon}})
  assert.deepEqual(request('New Street',val), {query:'New Street'})
}
const geoJSON = [2.3522, 48.8566]
const copy = geoJSON[1] + ', ' + geoJSON[0]
const {location} = classify(copy)
assert.deepEqual([location.lon,location.lat],geoJSON)
console.log('Route input grammar, request state and map ordering checks passed')

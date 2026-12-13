// SPDX-License-Identifier: Apache-2.0
import assert from 'node:assert/strict'

function dms(value, axis, digits = 0) {
  if (axis !== 'lat' && axis !== 'lon') throw new RangeError('Unknown axis')
  const latitude = axis === 'lat'
  if (!Number.isFinite(value) || Math.abs(value) > (latitude ? 90 : 180))
    throw new RangeError('Invalid coordinate')
  if (!Number.isInteger(digits) || digits < 0 || digits > 3)
    throw new RangeError('Invalid precision')
  const scale = 10 ** digits
  const total = Math.round(Math.abs(value) * (3600 * scale))
  const deg = Math.floor(total / (3600 * scale))
  const min = Math.floor(total / (60 * scale)) % 60
  const sec = Math.floor(total / scale) % 60
  const suffix = (latitude ? 'NS' : 'EW')[value < 0 ? 1 : 0]
  const fraction = digits ? '.' + String(total % scale).padStart(digits, '0') : ''
  const pad = n => String(n).padStart(2, '0')
  return `${pad(deg)}°${pad(min)}′${pad(sec)}${fraction}″${suffix}`
}

assert.equal(dms(12.1, 'lat'), '12°06′00″N')
assert.equal(dms(-77.1, 'lon'), '77°06′00″W')
assert.equal(dms(10.999999, 'lat'), '11°00′00″N')
assert.equal(dms(59.8 / 3600, 'lat'), '00°01′00″N')
assert.equal(dms(59.8 / 3600, 'lat', 2), '00°00′59.80″N')
assert.equal(dms(-0, 'lon'), '00°00′00″E')
assert.equal(dms(-0.00001, 'lat'), '00°00′00″S')
assert.equal(dms(-90, 'lat'), '90°00′00″S')
assert.equal(dms(180, 'lon'), '180°00′00″E')
for (const args of [[NaN,'lat'],[Infinity,'lon'],[90.00001,'lat'],[-181,'lon'],[1,'x'],[1,'lon',4]]) {
  assert.throws(() => dms(...args), RangeError)
}
for (const digits of [0,1,2,3]) {
  for (let i = -400; i <= 400; i++) {
    const input = i * 0.44923717
    const [,d,m,s,h] = /^(\d+)°(\d\d)′(\d\d(?:\.\d+)?)″([EW])$/.exec(dms(input, 'lon', digits))
    assert(+m < 60 && +s < 60)
    const angle = (+d + m / 60 + s / 3600) * (h === 'W' ? -1 : 1)
    assert(Math.abs(angle - input) <= 0.5 / (3600 * 10 ** digits) + 1e-12)
  }
}
console.log('DMS examples and 3,204 round-trip checks passed')

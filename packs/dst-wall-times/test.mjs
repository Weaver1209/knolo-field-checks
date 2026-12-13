// SPDX-License-Identifier: Apache-2.0
import assert from 'node:assert/strict'

function possibleInstants(local, zone) {
  if (typeof local !== 'string' || !/^20\d\d-\d\d-\d\dT\d\d:\d\d$/.test(local))
    throw new RangeError('Expected YYYY-MM-DDTHH:mm in 2000–2099')
  const anchor = Date.parse(local+':00Z')
  if (!Number.isFinite(anchor) || new Date(anchor).toISOString().slice(0,16) !== local)
    throw new RangeError('Invalid date or time')
  if (typeof zone !== 'string' || !zone.trim()) throw new RangeError('Missing zone')
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone:zone, calendar:'gregory', numberingSystem:'latn', hourCycle:'h23',
    year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit'
  })
  const result = []
  // Descending offsets make candidate instants increase monotonically.
  for (let offset=840; offset>=-840; offset--) {
    const ms = anchor - offset*60000
    const p = Object.fromEntries(formatter.formatToParts(ms).map(({type,value})=>[type,value]))
    if (p.year+'-'+p.month+'-'+p.day+'T'+p.hour+':'+p.minute === local)
      result.push(new Date(ms).toISOString().slice(0,16)+'Z')
  }
  return result
}
const ny = 'America/New_York'
const island = 'Australia/Lord_Howe'
const cases = [
  [ny,'2024-03-10T01:59',['2024-03-10T06:59Z']],
  [ny,'2024-03-10T02:00',[]],
  [ny,'2024-03-10T02:30',[]],
  [ny,'2024-03-10T02:59',[]],
  [ny,'2024-03-10T03:00',['2024-03-10T07:00Z']],
  [ny,'2024-11-03T00:59',['2024-11-03T04:59Z']],
  [ny,'2024-11-03T01:00',['2024-11-03T05:00Z','2024-11-03T06:00Z']],
  [ny,'2024-11-03T01:30',['2024-11-03T05:30Z','2024-11-03T06:30Z']],
  [ny,'2024-11-03T01:59',['2024-11-03T05:59Z','2024-11-03T06:59Z']],
  [ny,'2024-11-03T02:00',['2024-11-03T07:00Z']],
  [island,'2024-04-07T01:45',['2024-04-06T14:45Z','2024-04-06T15:15Z']],
  [island,'2024-10-06T02:15',[]],
  ['Pacific/Apia','2011-12-30T12:00',[]],
  ['Asia/Kathmandu','2024-02-29T00:00',['2024-02-28T18:15Z']],
  ['Pacific/Kiritimati','2024-01-01T00:00',['2023-12-31T10:00Z']],
  ['UTC','2000-01-01T00:00',['2000-01-01T00:00Z']]
]
for (const [zone,input,expected] of cases) assert.deepEqual(possibleInstants(input,zone),expected,zone+' '+input)
for (const invalid of ['2023-02-29T00:00','2000-01-01T24:00','1999-12-31T00:00','2024-01-01',null])
  assert.throws(()=>possibleInstants(invalid,ny),RangeError)
for (const badZone of ['',null,'Mars/Olympus']) assert.throws(()=>possibleInstants('2024-04-01T00:00',badZone),RangeError)
console.log(cases.length+' civil-time cases and eight rejection checks passed with tzdata '+process.versions.tz)

// SPDX-License-Identifier: Apache-2.0
import assert from 'node:assert/strict'

const day=86400000, week=7*day
function weekday(t) {
  return new Date(t).getUTCDay() || 7
}
function thursday(t) {
  return t+(4-weekday(t))*day
}
function iso(date) {
  if (typeof date !== 'string' || !/^[1-9]\d{3}-\d\d-\d\d$/.test(date))
    throw new RangeError('Expected a calendar date in years 1000–9999')
  const t=Date.parse(date+'T00:00:00Z')
  if (!Number.isFinite(t) || new Date(t).toISOString().slice(0,10)!==date)
    throw new RangeError('Invalid calendar date')
  const current=thursday(t)
  const year=new Date(current).getUTCFullYear()
  const n=1+(current-thursday(Date.UTC(year,0,4)))/week
  return {key:String(year).padStart(4,'0')+'-W'+String(n).padStart(2,'0'), weekday:weekday(t)}
}
for (const [date,key,d] of [
  ['2020-12-28','2020-W53',1],['2021-01-01','2020-W53',5],
  ['2021-01-03','2020-W53',7],['2021-01-04','2021-W01',1],
  ['2024-12-30','2025-W01',1],['2025-01-01','2025-W01',3],
  ['2000-01-01','1999-W52',6],['2015-12-31','2015-W53',4],
  ['2019-12-30','2020-W01',1],['2024-02-29','2024-W09',4]
]) assert.deepEqual(iso(date),{key,weekday:d},date)
for (const bad of ['2021-02-29','2024-02-30','2024-01-01T00:00Z',null,'2024-1-1'])
  assert.throws(()=>iso(bad),RangeError)

function firstMonday(y) {
  const jan4=Date.UTC(y,0,4)
  return jan4-((new Date(jan4).getUTCDay()+6)%7)*day
}
let longYears=0, checked=0
for (let y=2000;y<2400;y++) {
  const span=(firstMonday(y+1)-firstMonday(y))/week
  assert([52,53].includes(span))
  if (span===53) longYears++
  for(let t=Date.UTC(y,0,1);t<Date.UTC(y+1,0,1);t+=day) {
    const owner=t<firstMonday(y) ? y-1 : t>=firstMonday(y+1) ? y+1 : y
    const start=firstMonday(owner)
    const key=owner+'-W'+String(Math.floor((t-start)/week)+1).padStart(2,'0')
    const date=new Date(t).toISOString().slice(0,10)
    assert.deepEqual(iso(date),{key,weekday:((t-start)/day)%7+1},date)
    checked++
  }
}
assert.equal(checked,146097)
assert.equal(longYears,71)
console.log(checked+' dates agree across two methods, '+longYears+' long ISO years')

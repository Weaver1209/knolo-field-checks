// SPDX-License-Identifier: Apache-2.0
import assert from 'node:assert/strict'

function leap(year) {
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)
}
function parseDate(input) {
  if (typeof input !== 'string' || input.length !== 10) return null
  const match = /^([0-9]{4})-([0-9]{2})-([0-9]{2})$/.exec(input)
  if (!match) return null
  const [year,month,day] = match.slice(1).map(Number)
  if (year < 1 || month < 1 || month > 12 || day < 1) return null
  const days = [31,leap(year) ? 29 : 28,31,30,31,30,31,31,30,31,30,31]
  return day <= days[month-1] ? {year,month,day} : null
}

for (const [date,year,month,day] of [
  ['0001-01-01',1,1,1],['0096-02-29',96,2,29],['2000-02-29',2000,2,29],
  ['2400-02-29',2400,2,29],['9999-12-31',9999,12,31]
]) assert.deepEqual(parseDate(date),{year,month,day})
for (const date of [null,20240229,{},'0000-01-01','0100-02-29','1900-02-29',
  '2100-02-29','2023-02-29','2020-02-30','2024-04-31','2024-13-01','2024-00-01',
  '2024-01-00','2024-1-01','2024-01-1',' 2024-02-29','2024-02-29\n','2024-02-29Z',
  '2024/02/29','2024-02-29T00:00','２０２４-02-29','2024-2e0-01']) assert.equal(parseDate(date),null)

assert.equal(new Date(Date.UTC(2023,1,29)).toISOString().slice(0,10),'2023-03-01')
assert.equal(new Date(Date.UTC(96,1,29)).getUTCFullYear(),1996)
const valid = new Set()
for (let t=Date.UTC(2000,0,1);t<Date.UTC(2400,0,1);t+=86400000)
  valid.add(new Date(t).toISOString().slice(0,10))
assert.equal(valid.size,146097)
const pad = n=>String(n).padStart(2,'0')
let days=0, leapDays=0, candidates=0
for (let y=2000;y<2400;y++) for (let m=1;m<=12;m++) for (let d=0;d<=32;d++) {
  const s=y+'-'+pad(m)+'-'+pad(d)
  const parsed=parseDate(s)
  assert.equal(parsed!==null,valid.has(s),s)
  candidates++
  if (parsed) {
    days++
    if (parsed.month===2 && parsed.day===29) leapDays++
  }
}
assert.equal(days,146097)
assert.equal(leapDays,97)
console.log(candidates+' date candidates verified, '+days+' valid, '+leapDays+' leap days')

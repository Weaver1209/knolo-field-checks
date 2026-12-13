import assert from 'node:assert/strict'
function summarize(rows) {
  const people=new Map(), seen=new Set()
  let eligible=0,here=0,scores=0,sum=0
  for (const [id,lesson,state,score] of rows) {
    const key=JSON.stringify([id,lesson])
    if (seen.has(key)) throw Error('duplicate')
    seen.add(key)
    if (!people.has(id)) people.set(id,[0,0])
    if (!['Present','Absent','Excused','Cancelled'].includes(state)) throw Error('unresolved')
    if (score!=null && (state!=='Present'||!Number.isFinite(score)||score<0||score>5)) throw Error('score')
    if (state==='Excused'||state==='Cancelled') continue
    eligible++;people.get(id)[1]++
    if(state==='Absent') continue
    here++;people.get(id)[0]++
    if(score!=null){scores++;sum+=score}
  }
  const divide=(n,d)=>d?n/d:null
  const rates=Array.from(people.values(),([a,b])=>divide(a,b)).filter(x=>x!==null)
  return [divide(here,eligible),divide(rates.reduce((a,b)=>a+b,0),rates.length),divide(sum,scores),divide(scores,here)]
}
const rows=[['A',1,'Present',4],['A',2,'Present'],['A',3,'Present',2],['A',4,'Absent'],['B',1,'Present',0],['C',2,'Excused']]
assert.deepEqual(summarize(rows),[.8,.875,2,.75])
assert.deepEqual(summarize([['Z',1,'Cancelled']]),[null,null,null,null])
assert.deepEqual(summarize([['Z',2,'Absent']]),[0,0,null,null])
assert.deepEqual(summarize([['Z',3,'Present']]),[1,1,null,0])
assert.throws(()=>summarize([...rows,rows[0]]),/duplicate/)
assert.throws(()=>summarize([['Z',1,'Pending']]),/unresolved/)
assert.throws(()=>summarize([['Z',1,'Present',6]]),/score/)

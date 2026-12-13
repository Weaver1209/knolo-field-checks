import assert from 'node:assert/strict'
function sweep(rows,lo,hi){
 const changes=new Map()
 const add=(t,d)=>changes.set(t,(changes.get(t)??0)+d)
 for(const [a,b] of rows){
  if(b<a)throw Error('reversed')
  const start=Math.max(a,lo),end=Math.min(b,hi)
  if(end<=start)continue
  add(start,1);add(end,-1)
 }
 let active=0,last=lo,covered=0,volume=0,peak=0
 for(const [t,d] of [...changes].sort(([a],[b])=>a-b)){
   if(active>0){covered+=t-last; volume+=active*(t-last); peak=Math.max(peak,active)}
   active+=d
   last=t
 }
 assert.equal(active,0)
 return {covered,volume,peak}
}
assert.deepEqual(sweep([[-5,15],[10,25],[25,40]],0,60),{covered:40,volume:45,peak:2})
assert.throws(()=>sweep([[4,2]],0,5),/reversed/)
const cases=[]
for(let i=-2;i<=8;i++)for(let j=i;j<=8;j++)cases.push([i,j])
for(const a of cases)for(const b of cases){
 const counts=Array.from({length:6},(_,i)=>[a,b].filter(([s,e])=>s<=i&&i<e).length)
 assert.deepEqual(sweep([a,b],0,6),{covered:counts.filter(Boolean).length,volume:counts.reduce((x,y)=>x+y,0),peak:Math.max(...counts)})
}

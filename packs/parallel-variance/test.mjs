import assert from 'node:assert/strict'
function stats(xs){
 const n=xs.length
 const mean=n?xs.reduce((a,b)=>a+b,0)/n:0
 return {n,mean,m2:xs.reduce((s,x)=>s+(x-mean)**2,0)}
}
function merge(a,b){
 if(!a.n)return b
 if(!b.n)return a
 const n=a.n+b.n,d=b.mean-a.mean
 return {n,mean:a.mean+d*(b.n/n),m2:a.m2+b.m2+d*d*(a.n/n)*b.n}
}
function variance(a,sample=false){
 const count=a.n-Number(sample)
 return count>0?a.m2/count:null
}
const result=merge(stats([10,10]),stats([14,14,14]))
assert.equal(result.mean,12.4)
assert(Math.abs(variance(result)-3.84)<1e-12)
assert(Math.abs(variance(result,true)-4.8)<1e-12)
assert.equal(variance(stats([])),null)
assert.equal(variance(stats([1]),true),null)
for(const offset of [0,1e9,-1e9]){
 const xs=[-5,10,10,14,14,14,6,7,3,0].map(v=>v+offset)
 const full=stats(xs)
 for(let i=0;i<=xs.length;i++)for(let j=i;j<=xs.length;j++){
  const parts=[xs.slice(0,i),xs.slice(i,j),xs.slice(j)].map(stats)
  for(const order of [parts,[...parts].reverse()]){
   const r=order.reduce(merge)
   assert.equal(r.n,full.n)
   assert(Math.abs(r.mean-full.mean)<1e-6)
   assert(Math.abs(r.m2-full.m2)<1e-4)
  }
 }
}

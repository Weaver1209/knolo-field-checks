import assert from 'node:assert/strict'
const rank=n=>Math.ceil(19*n/20)
const bounds=[10,25,200,1000,Infinity]
const hist=xs=>bounds.map(b=>xs.filter(x=>x<=b).length)
function interval(rows){
  const sum=bounds.map((_,i)=>rows.reduce((n,row)=>n+row[i],0))
  if(!sum.at(-1))return null
  const idx=sum.findIndex(x=>x>=rank(sum.at(-1)))
  return [bounds[idx-1]??-Infinity,bounds[idx]]
}
for(let a=0;a<=120;a++)for(let b=0;b<=20;b++){
  const A=Array(a).fill(20),B=Array(b).fill(900)
  const pair=interval([hist(A),hist(B)])
  if(!a&&!b){assert.equal(pair,null);continue}
  const exact=[...A,...B][rank(a+b)-1]
  assert(pair[0]<exact && exact<=pair[1])
  assert.equal(exact<=200,20*a>=19*(a+b))
}
assert.deepEqual(interval([hist([1200])]),[1000,Infinity])
assert.equal(rank(104),99)
assert.equal(rank(106),101)

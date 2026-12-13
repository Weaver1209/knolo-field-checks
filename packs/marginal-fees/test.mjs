import assert from 'node:assert/strict'
const max=(a,b)=>a>b?a:b
const min=(a,b)=>a<b?a:b
function evaluate(p,n) {
  if(p<0n||n<0n) throw Error('negative amount')
  const end=p+n
  const bands=[[0n,10000n,2000n],[10000n,30000n,1000n],[30000n,end,500n]]
  const slices=bands.map(([l,u])=>max(0n,min(end,u)-max(p,l)))
  assert.equal(slices.reduce((a,b)=>a+b,0n),n)
  const raw=slices.reduce((sum,x,i)=>sum+x*bands[i][2],0n)
  const fee=(raw+5000n)/10000n
  return {slices,raw,fee,net:n-fee}
}
const example=evaluate(8000n,25000n)
assert.deepEqual(example.slices,[2000n,20000n,3000n])
assert.equal(example.fee,2550n)
assert.equal(example.net,22450n)
assert.equal(evaluate(0n,2n).fee+evaluate(2n,2n).fee,0n)
assert.equal(evaluate(0n,4n).fee,1n)
assert.equal(evaluate(30000n,10n).fee,1n)
assert.deepEqual(evaluate(10000n,1n).slices,[0n,1n,0n])
assert.throws(()=>evaluate(0n,-1n),/negative/)
for(const p of [0n,9999n,10000n,29999n,30000n,70000n]) {
  for(const n of [0n,1n,10000n,30000n,40000n]) {
    const a=n/3n
    assert.equal(evaluate(p,n).raw,evaluate(p,a).raw+evaluate(p+a,n-a).raw)
  }
}

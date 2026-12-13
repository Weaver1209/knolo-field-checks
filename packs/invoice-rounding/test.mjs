import assert from 'node:assert/strict'
function cents(text) {
  const match=/^(-?)(\d+)(?:\.(\d{1,2}))?$/.exec(text)
  if(!match) throw Error('amount')
  const [,sign,whole,part='']=match
  return (sign? -1n:1n)*BigInt(whole+part.padEnd(2,'0'))
}
function charge(base,rate,even=false) {
  const product=base*rate
  const n=product<0n?-product:product
  const q=n/10000n, twice=2n*(n%10000n)
  const up=twice>10000n || (twice===10000n && (!even||q%2n===1n))
  return (product<0n?-1n:1n)*(q+BigInt(up))
}
const lines=['0.05','0.05','0.05'].map(cents)
const sum=xs=>xs.reduce((a,b)=>a+b,0n)
const base=sum(lines)
assert.equal(base+sum(lines.map(n=>charge(n,1000n))),18n)
assert.equal(base+charge(base,1000n),17n)
assert.equal(sum(lines.map(n=>charge(n,1000n,true))),0n)
assert.equal(charge(base,1000n,true),2n)
assert.equal(charge(-base,1000n),-2n)
assert.equal(Math.round(-1.5),-1)
assert.equal(cents('-3.4'),-340n)
assert.throws(()=>cents('1.005'),/amount/)
assert.equal(cents('12345678901234567890.01'),1234567890123456789001n)
for(let x=0n;x<200n;x++) {
  for(const rate of [0n,17n,999n,1000n,10000n]) {
    assert.equal(charge(x,rate)+charge(-x,rate),0n)
    assert(2n*(charge(x,rate)*10000n-x*rate)**2n<=50000000n)
  }
}

import assert from 'node:assert/strict'
const row=(id,ref,cents,currency='USD',account='main')=>({id,ref,cents,currency,account})
const ledger=[row('L1','SHOP',2500),row('L2','SHOP',2500),row('L3','INV7',5000),row('L4','INV8',2000)]
const bank=[row('B1','SHOP',2500),row('B2','INV7',5000),row('B3','INV8',1940)]
function inventory(rows) {
  const ids=new Set(),groups=new Map()
  for(const r of rows) {
    if(ids.has(r.id)) throw Error('duplicate ID')
    ids.add(r.id)
    const k=JSON.stringify([r.account,r.currency,r.ref,r.cents])
    if(!groups.has(k)) groups.set(k,[])
    groups.get(k).push(r)
  }
  return groups
}
function match(left,right) {
  const a=inventory(left),b=inventory(right),pairs=[]
  for(const [k,group] of a) if(group.length===1&&b.get(k)?.length===1)
    pairs.push([group[0].id,b.get(k)[0].id])
  return pairs.sort()
}
assert.deepEqual(match(ledger,bank),[['L3','B2']])
assert.deepEqual(match([...ledger].reverse(),[...bank].reverse()),[['L3','B2']])
assert.deepEqual(match(ledger,[row('other','INV7',5000,'EUR')]),[])
assert.deepEqual(match(ledger,[row('other','INV7',5000,'USD','second')]),[])
assert.throws(()=>match([...ledger,ledger[0]],bank),/duplicate/)
const documentedFee=60
assert.equal(ledger[3].cents-documentedFee,bank[2].cents)
const total=rows=>rows.reduce((sum,r)=>sum+r.cents,0)
assert.equal(total(ledger),12000)
assert.equal(total(bank),9440)
assert.equal(total(ledger)-total(bank)-documentedFee,total(ledger.slice(0,2))-bank[0].cents)

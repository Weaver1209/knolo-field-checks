import assert from 'node:assert/strict'
function unit(v){
  if (!v.length || !v.every(Number.isFinite)) return null
  const scale=v.reduce((a,x)=>Math.max(a,Math.abs(x)),0)
  if (!scale) return null
  const w=v.map(x=>x/scale), n=Math.sqrt(w.reduce((a,x)=>a+x*x,0))
  return w.map(x=>x/n)
}
function search(query,space,docs){
  const q=unit(query)
  if(!q) throw Error('Invalid query')
  const out=[]
  for(const [id,key,v] of docs){
    if(key!==space||q.length!==v.length)continue
    const x=unit(v)
    if(!x)continue
    const dot=q.reduce((a,y,i)=>a+y*x[i],0)
    out.push([id,Math.max(-1,Math.min(1,dot))])
  }
  return out.sort(([i,x],[j,y])=>y-x||(i<j?-1:i>j?1:0))
}
for(const scale of [Number.MIN_VALUE,1e-300,1,1e300,Number.MAX_VALUE]){
 const docs=[['old','v1',[1,0]],['wrong','v2',[1,0,0]],['neg','v2',[-scale,0]],['zero','v2',[0,0]],['b','v2',[0,scale]],['a','v2',[0,-scale]]]
 const expected=[['a',0],['b',0],['neg',-1]]
 assert.deepEqual(search([scale,0],'v2',docs),expected)
 assert.deepEqual(search([scale,0],'v2',docs.reverse()),expected)
}
for(const v of [[],[0],[NaN],[Infinity]]) assert.throws(()=>search(v,'v2',[]),/Invalid/)
assert.deepEqual(search([1],'v2',[]),[])

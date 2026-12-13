import assert from 'node:assert/strict'
import {execFileSync,spawnSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFileSync,readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const hash=p=>createHash('sha256').update(readFileSync(p)).digest('hex')
const text=p=>readFileSync(p,'utf8').trim()
const json=p=>JSON.parse(text(p))
const cli='node_modules/@knolo/cli/bin/knolo.mjs'
const run=(...args)=>execFileSync(process.execPath,args,{encoding:'utf8',timeout:30000})
const all=readdirSync('packs').sort()
const seen=new Set()
for(const [index,slug] of all.entries()){
  const dir='packs/'+slug+'/'
  const image=dir+'image.v5', bundle=dir+'receipt.json'
  const ref=json(bundle)
  const result=json(dir+'verify.txt')
  const cite=json(dir+'cite.json')
  const digest=hash(image)
  assert(!seen.has(digest))
  seen.add(digest)
  assert.equal(ref.pack.byteSha256,digest)
  assert.equal(ref.receipt.query,text(dir+'query.txt').normalize('NFKC'))
  assert.equal(ref.redacted.caller,true)
  assert.equal(cite.bundleSha256,'sha256-'+hash(bundle))
  assert.equal(cite.pack.stateRoot,result.stateRoot)
  assert.equal(result.ok,true)
  assert.equal(result.decision,'allow')
  assert(text(dir+'README.md').includes(digest))
  assert(text(dir+'README.md').includes(result.stateRoot))
  run(dir+'test.mjs')
  assert.deepEqual(JSON.parse(run(cli,'receipt','verify',bundle,'--pack',image)),result)
  assert.deepEqual(JSON.parse(run(cli,'receipt','cite',bundle,'--pack',image)),cite)
  const wrong='packs/'+all[(index+1)%all.length]+'/image.v5'
  const rejected=spawnSync(process.execPath,[cli,'receipt','verify',bundle,'--pack',wrong],{encoding:'utf8',timeout:10000})
  assert.ifError(rejected.error)
  assert(rejected.status>0 && /sha256|mismatch|pin/i.test(rejected.stderr+rejected.stdout),rejected.stderr+rejected.stdout)
  console.log('PASS',slug)
}
console.log(seen.size,'distinct images. All examples, receipt replays, citations and wrong-image controls passed.')

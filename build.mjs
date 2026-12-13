import {execFileSync, spawn} from 'node:child_process'
import {createInterface} from 'node:readline'
import {readFileSync,writeFileSync,mkdirSync,copyFileSync,rmSync,mkdtempSync,readdirSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {tmpdir} from 'node:os'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const bin=name=>resolve('node_modules/.bin',name)
const read=p=>readFileSync(p,'utf8').trim()
const sha=p=>createHash('sha256').update(readFileSync(p)).digest('hex')
async function question(config,query,options) {
  const server=spawn(bin('knolo-mcp'),['--config',config],{...options,stdio:['pipe','pipe','inherit']})
  const timer=setTimeout(()=>server.kill(),20000)
  const lines=createInterface({input:server.stdout})
  const send=(id,method,params)=>server.stdin.write(JSON.stringify({jsonrpc:'2.0',id,method,params})+'\n')
  try{
    send(1,'initialize',{protocolVersion:'2025-11-25',capabilities:{},clientInfo:{name:'field-checks',version:'1'}})
    for await(const line of lines){
      const msg=JSON.parse(line)
      if(msg.error) throw Error(msg.error.message)
      if(msg.id===1){
        assert.equal(msg.result.serverInfo.name,'knolo')
        send(undefined,'notifications/initialized')
        send(2,'tools/call',{name:'knolo_search',arguments:{query,imageIds:['skills']}})
      }
      if(msg.id===2){
        assert(!msg.result.isError,JSON.stringify(msg.result.content))
        const {hits,receipts}=msg.result.structuredContent
        assert(hits.length>0,'No hits for '+query)
        assert.equal(hits[0].imageId,'skills')
        assert.match(receipts[0].receiptId,/^qr_/)
        return receipts[0].receiptId
      }
    }
    throw Error('MCP closed before a result')
  } finally {clearTimeout(timer);lines.close();server.kill()}
}
async function build(slug) {
  assert.match(slug,/^[a-z0-9-]+$/)
  const dir=resolve('packs',slug), home=mkdtempSync(join(tmpdir(),'knolo-'))
  const options={cwd:home,env:{HOME:home,PATH:process.env.PATH},encoding:'utf8',timeout:30000}
  const run=(name,...args)=>execFileSync(bin(name),args,options).trim()
  const cli=(...args)=>run('knolo',...args)
  const config=join(home,'mcp.json'), art=join(home,'.knolo/box')
  const file=name=>join(dir,name)
  try{
    execFileSync(process.execPath,[file('test.mjs')],{...options,cwd:dir})
    mkdirSync(join(home,'skills',slug),{recursive:true})
    mkdirSync(join(home,'managed'))
    mkdirSync(join(home,'audit'))
    copyFileSync(file('guide.md'),join(home,'skills',slug,'SKILL.md'))
    run('knolo-box','init','--config',join(home,'box.json'),'--skills',join(home,'skills'),'--managed-skills',join(home,'managed'),'--agent','publisher')
    run('knolo-box','build','--config',join(home,'box.json'))
    run('knolo-box','export','--license','Apache-2.0','--config',join(home,'box.json'),'--out',join(home,'export'))
    const image=join(art,'skills.v5')
    const pin=JSON.parse(read(join(art,'pins.json'))).scopes.skills
    assert.equal(sha(image),pin.sha256)
    cli('verify',image)
    cli('mount','add','sha256:'+pin.sha256,'--path',image,'--policy',join(art,'policy.json'),'--config',config,'--id','skills','--agent','receiver','--audit-dir',join(home,'audit'))
    const query=read(file('query.txt'))
    const id=await question(config,query,options)
    const bundle=join(home,'receipt.json')
    cli('receipt','export',id,'--config',config,'--redact','--out',bundle)
    const verify=cli('receipt','verify',bundle,'--pack',image)
    const cite=cli('receipt','cite',bundle,'--pack',image)
    const proof=[verify,cite,read(bundle)].join('\n')
    assert(!proof.includes(home))
    copyFileSync(image,file('image.v5'))
    copyFileSync(bundle,file('receipt.json'))
    writeFileSync(file('verify.txt'),verify+'\n')
    writeFileSync(file('cite.json'),cite+'\n')
    const title=read(file('guide.md')).split('\n')[0]
    writeFileSync(file('README.md'),[title,'',query,'','[Guide](guide.md) · [Executable examples](test.mjs) · [Receipt](receipt.json) · [Verify output](verify.txt) · [Cite output](cite.json)','','Apache-2.0. This independent V5 image contains only the original guide. Its receipt verifies retrieval integrity. Run the separate example tests to check the calculations.','','- SHA-256 `'+pin.sha256+'`','- stateRoot `'+pin.stateRoot+'`','','From the [repository root](../../README.md) after npm ci','','```sh','node packs/'+slug+'/test.mjs',...['verify','cite'].map(cmd=>'npx --no-install knolo receipt '+cmd+' packs/'+slug+'/receipt.json --pack packs/'+slug+'/image.v5'),'```',''].join('\n'))
    console.log(slug,pin.sha256)
  } finally {rmSync(home,{recursive:true,force:true})}
}
const selected=process.argv.slice(2)
for(const slug of selected.length?selected:readdirSync('packs')) await build(slug)

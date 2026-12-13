import assert from 'node:assert/strict'
// Small fixture reader for UTF-8 comma-separated records, CRLF or LF.
function read(text) {
  const rows=[]
  let row=[],value='',quoted=false,closed=false
  function field(){row.push(value);value='';closed=false}
  function record(){
    field()
    if(rows.length&&row.length!==rows[0].length) throw Error('column count')
    rows.push(row);row=[]
  }
  for(let i=0;i<text.length;i++) {
    const ch=text[i]
    if(quoted){
      if(ch!=='"') value+=ch
      else if(text[i+1]==='"'){value+='"';i++}
      else{quoted=false;closed=true}
    }else if(ch===',') field()
    else if(ch==='\n') record()
    else if(ch==='\r'&&text[i+1]==='\n'){i++;record()}
    else if(closed) throw Error('after quote')
    else if(ch==='"'&&!value) quoted=true
    else if(ch==='"'||ch==='\r') throw Error('syntax')
    else value+=ch
  }
  if(quoted) throw Error('unfinished quote')
  if(row.length||value||closed) record()
  return rows
}
const expected=[['id','name','note'],['000731','Chen, Li',''],['731','A "Bee"','line 1\r\nline 2'],['12345678901234567890','Zoë','valid'],['1E10','अजय','ready']]
const text=expected.map(row=>row.map(x=>/[",\r\n]/.test(x)?'"'+x.replaceAll('"','""')+'"':x).join(',')).join('\r\n')
const rows=read(new TextDecoder().decode(new TextEncoder().encode(text)))
assert.deepEqual(rows,expected)
assert.deepEqual(read(text+'\r\n'),expected)
assert.equal(new Set(rows.slice(1).map(r=>r[0])).size,4)
assert.equal(Number(rows[1][0]),Number(rows[2][0]))
assert.notEqual(String(Number(rows[3][0])),rows[3][0])
assert.equal(Number(rows[4][0]),10000000000)
assert.throws(()=>read('a,b\n1'),/column count/)
assert.throws(()=>read('"oops'),/unfinished/)
assert.throws(()=>read('"closed"x'),/after quote/)

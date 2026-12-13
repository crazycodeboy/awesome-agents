import fs from 'node:fs'
import assert from 'node:assert/strict'
const read=name=>fs.readFileSync(new URL(name,import.meta.url),'utf8')
const verified=(answer,last,sum)=>{
  if (!answer.startsWith(last)) return false
  const rest=answer.slice(last.length)
  return /^(?: 总件数 | 三天合计)(\d+)(?:件)?$/.exec(rest)?.[1]===String(sum)
}
assert.equal(verified('2026-12-13,51 总件数 186','2026-12-13,51',86),false)
assert.equal(verified('2026-12-13,51 总件数 86.7','2026-12-13,51',86),false)
for(const id of ['normal','missing-file','missing-inbox']){
  const r=JSON.parse(read(id+'.json'))
  assert.equal(r.case,id)
  assert.deepEqual(r.toolCalls,['Read'])
  assert.equal(r.agentExit,0)
  assert.equal(r.readVerified,id!=='missing-file')
  assert.equal(r.fileArrived,id==='normal')
  assert.equal(r.identical,id==='normal')
  if(r.readVerified){
    const rows=read(id+'.csv').trim().split(/\r?\n/).slice(1)
    const sum=rows.reduce((acc,row)=>acc+Number(row.split(',')[1]),0)
    assert.equal(r.lastRow,rows.at(-1))
    assert.equal(r.expectedSum,sum)
    assert(verified(r.answer,rows.at(-1),sum))
    if(id==='normal') assert.equal(read('report.txt').replace(/\r?\n$/, ''),r.answer)
  }else assert.equal(r.answer,'未读到 sales.csv')
  assert.equal(r.delivery,({'normal':'written','missing-file':'not_attempted','missing-inbox':'DirectoryNotFoundException'})[id])
  console.log(id,r.delivery)
}

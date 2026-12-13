import {issues,faq,features} from '../src/reading.mjs'
import {matchesAgent} from '../src/search.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import {execFileSync} from 'node:child_process'
import {csvRows, checkDigest} from '../src/check.mjs'
import {makeText} from '../src/format.mjs'

process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const read=p=>fs.readFileSync(p,'utf8').replaceAll('\r\n','\n')
const hash=p=>createHash('sha256').update(read(p)).digest('hex')
const data=JSON.parse(read('catalog.json'))
const docs=['README','agents','examples','comparison','updates','answers','weekly/README',...issues.map(i=>'weekly/'+i.number)].flatMap(n=>[n+'.md',n+'.en.md'])
const guide='dist/awesome-agent.html'
const weekly='kits/weekly/'
const expected=read(weekly+'expected.csv')

test('build reproduces all tracked guides and the standalone file',()=>{
  const before=docs.map(hash)
  const build=()=>execFileSync(process.execPath,['src/build.mjs'])
  build()
  assert.deepEqual(docs.map(hash),before,'Regenerate and commit all guide changes')
  const first=hash(guide)
  build()
  assert.equal(hash(guide),first)
  assert.deepEqual(docs.map(hash),before)
})
test('every linked local file and manual anchor resolves with exact casing',()=>{
  for(const doc of [...docs,'kits/README.md','CONTRIBUTING.md','assets/icons/NOTICE.md']){
    const text=read(doc)
    const ids=[...text.matchAll(/<a id="([^"]+)"/g)].map(m=>m[1])
    assert.equal(new Set(ids).size,ids.length)
    for(const m of text.matchAll(/(?:href="|src="|\]\()([^")]+)(?:"|\))/g)){
      const target=m[1]
      if(target.startsWith('https://')){new URL(target);continue}
      const [p,id]=target.split('#')
      const file=p?path.posix.normalize(path.posix.join(path.posix.dirname(doc),p)):doc
      assert(!file.startsWith('../')&&!path.isAbsolute(file))
      let dir='.'
      for(const part of file.split('/').filter(Boolean)){
        assert(fs.readdirSync(dir).includes(part),doc+' -> '+file)
        dir=path.join(dir,part)
      }
      if(id)assert(read(file).includes('id="'+id+'"'),doc+' -> '+target)
    }
    assert.equal((text.match(/<details>/g)||[]).length,(text.match(/<\/details>/g)||[]).length)
  }
})
test('both languages expose every agent, workflow and builder',()=>{
  for(const [i,s] of ['','.en'].entries()){
    const nav=read('README'+s+'.md'),list=read('agents'+s+'.md'),cases=read('examples'+s+'.md')
    for(const r of data.resources){
      assert(nav.includes('agents'+s+'.md#'+r.id+')'))
      if(r.nameEn)assert(nav.includes(i?r.nameEn:r.name)&&list.includes(i?r.nameEn:r.name))
      for(const v of [r.use,r.start,r.cost,r.region])assert(v[i].trim()&&list.includes(v[i]))
      for(const u of [r.url,r.terms,r.extra].filter(Boolean))assert(list.includes(u))
    }
    for(const r of data.builders)assert(list.includes(r.url))
    for(const c of data.cards){
      assert(cases.includes(c.job[i]) && nav.includes('examples'+s+'.md#'+c.id+')'))
      for(const mode of ['task','web','files','practice']){
        const text=makeText(c,i,mode)
        assert(text.includes(c.stop[i]))
        assert(text.includes(mode==='practice'?c.example[i]:c.steps[i]))
      }
    }
  }
})
test('legacy bookmarks and numbering remain aligned across languages',()=>{
  for(const [l,s] of ['','.en'].entries()){
    const page=read('README'+s+'.md'),cases=read('examples'+s+'.md')
    for(const id of ['group-trip','group-inbox','group-brief','group-course'])assert(page.includes('id="'+id+'"'))
    assert.deepEqual([...cases.matchAll(/<a id="([^"]+)"/g)].map(m=>m[1]),data.order)
    for(const [i,id] of data.order.entries()){
      const card=data.cards.find(c=>c.id===id)
      assert(cases.includes('## '+String(i+1).padStart(2,'0')+' · '+card.job[l]))
      const practice=makeText(card,l,'practice').replace(/\s+/g,'')
      assert(cases.replace(/\s+/g,'').includes(practice))
    }
    for(const path of (l?['A/001.jpg','B/001.jpg','C/002.jpg']:['甲/001.jpg','乙/001.jpg','丙/002.jpg'])) assert(cases.includes(path))
    assert(cases.includes('2026-06-06 09:03:11'))
    assert(read('agents'+s+'.md').includes('kits/README.md#files'+(l?'-en':'')))
  }
})
test('offline edition ships data, requires no external scripts and compiles',()=>{
  const html=read(guide)
  assert(html.startsWith('<!DOCTYPE html>\n<html'))
  assert(html.trimEnd().endsWith('</body></html>'))
  for(const s of ['','.en']){
    const page=read('comparison'+s+'.md')
    assert.match(page,/^# [^\n]+\n\n\[(首页|Home)\]/)
    assert(page.indexOf('runs/files-claude.txt')<page.indexOf('--tools Read'))
    assert(page.includes("-c 'windows.sandbox=\"unelevated\"'"))
  }
  assert(!/@@\w+@@|<script[^>]+src|<link\b|fetch\(|localStorage|XMLHttpRequest|sendBeacon|innerHTML/.test(html))
  assert(html.includes("connect-src 'none'"))
  const js=html.match(/<script>([\s\S]+)<\/script>/)[1]
  assert.doesNotThrow(()=>new Function(js))
  const payload=JSON.parse(js.split('const book=')[1].split('\n')[0])
  assert.equal(Object.keys(payload.bundle).length,3)
  for(const lang of [0,1]){
    const p=payload.bundle.files[lang].prompt
    assert.equal((p.match(/\.jpg,/g)||[]).length,12)
    assert(payload.bundle.brief[lang].prompt.includes('G5'))
    assert.equal((payload.bundle.course[lang].prompt.match(/https:\/\//g)||[]).length,3)
  }
})
test('recorded text matches archived hashes and format observations',()=>{
  const meta=JSON.parse(read(weekly+'runs.json'))
  assert.equal(meta.runs.length,5)
  for(const [file,sha] of Object.entries(meta.inputs))assert.equal(hash(weekly+'input/'+file),sha)
  for(const r of meta.runs){
    assert.equal(hash(weekly+(r.mode==='paste'?'paste':'prompt')+'.txt'),r.prompt)
    assert.equal(hash(weekly+r.output),r.sha256)
    const raw=read(weekly+r.output)
    if(r.mode==='paste')assert.deepEqual(checkDigest(raw),[])
    else if(r.tool==='claude'){
      assert(checkDigest(raw).length)
      assert.deepEqual(checkDigest(raw.trim().split('\n').slice(1,-1).join('\n')),[])
    }else assert(checkDigest(raw).length)
  }
})
test('weekly packet matches both snapshots and Chinese and English checks',()=>{
  const sources=fs.readdirSync(weekly+'input').sort().map(f=>read(weekly+'input/'+f))
  const rows=sources.join('\n').match(/^[SHG]\d+ \[/gm)
  assert.equal(rows.length,13)
  for(const s of ['','.en']){
    const paste=read(weekly+'paste'+s+'.txt')
    for(const text of sources)assert(paste.includes(text.trim()))
    assert.deepEqual(checkDigest(read(weekly+'expected'+s+'.csv')),[])
  }
})
test('reject missing, repeated, unknown, fenced and malformed rows',()=>{
  for(const faulty of ['','~~~csv\n'+expected+'~~~',expected.replace('PRINT','FERRY'),expected.replace('FILM','BIKE'),expected.replace('H1+H3+G3','H1+H3'),expected.replace('S4','S4+S3'),expected.replace('unknown','changed'),expected.replace('scope,',''),expected.trim().split('\n').slice(0,-1).join('\n'),expected+'FILM,unknown,,,x,S2,x',expected+'"']){
    assert(checkDigest(faulty).length,faulty)
    assert(checkDigest(faulty,1).length)
  }
  assert.deepEqual(checkDigest('\ufeff'+expected.replaceAll('\n','\r\n')),[])
  assert.deepEqual(csvRows('alpha,"b,b","c""c"\r\n1,,"two\nlines"'),[['alpha','b,b','c"c'],['1','','two\nlines']])
  assert.deepEqual(checkDigest(expected.replace('11:00','23:00')),[],'Semantics require manual review')
})
test('allow spaced citations and optional notes, reject invisible fields',()=>{
  const ok=read(weekly+'expected.en.csv').replace('H1+H3+G3','H1 + H3 + G3').replace('New. G5 repeats it','')
  assert.deepEqual(checkDigest(ok,1),[])
  for(const v of ['\u200b','\u200e\u2060','\t\ufeff','\x00','\u00ad']){
    assert(checkDigest(ok.replace('Volunteers only',v)).length)
    assert(checkDigest(ok.replace('11:00',v)).length)
  }
  assert.match(checkDigest('   ~~~csv\n'+ok+'~~~',1)[0],/fence/)
  assert(checkDigest(' \n'.repeat(39000)+'a').length)
  assert(checkDigest('\n'.repeat(90000)+'a').length)
  assert(checkDigest('\r\n'.repeat(45000)+'a').length)
  assert.equal(csvRows('\n'.repeat(90000)+'a',11).length,11)
  assert.deepEqual(checkDigest(expected+'\n'.repeat(90000)),[])
})
test('line separators, indented fences and the correction label',()=>{
  const html=read(guide)
  assert(html.includes('listing was corrected from 40 to 24 places'))
  for(const sep of ['\u2028','\u2029','\r\n','\n']){
    assert(checkDigest(sep.repeat(39000)+'a',1).length)
    assert.match(checkDigest(sep+' \t~~~csv\n'+expected+'~~~',1)[0],/fence/)
  }
})
test('camera map preserves files, does not infer duplicates and handles missing dates',()=>{
  const root='kits/photos/'
  const items=['a','b'].flatMap(k=>csvRows(read(root+'input/camera-'+k+'.csv')).slice(1))
  const outputs=csvRows(read(root+'expected.csv')).slice(1)
  assert.equal(items.length,12)
  assert.deepEqual(outputs.map(r=>r[0]).sort(),items.map(r=>r[0]).sort())
  const names=new Set()
  for(const [p,d] of items){
    const [,name,status]=outputs.find(r=>r[0]===p)
    if(!d){assert.equal(name,'');assert.equal(status,'review');continue}
    const peers=items.filter(x=>x[1]===d).map(x=>x[0]).sort()
    assert.equal(name,d.replace(/[-:]/g,'').replace(' ','_')+'_'+String(peers.indexOf(p)+1).padStart(2,'0')+'.jpg')
    assert.equal(status,'ready'); names.add(name)
  }
  assert.equal(names.size,10)
})
test('both course sheets retain the three original sources and estimates',()=>{
  const root='kits/courses/'
  const urls=read(root+'input/sources.txt').trim().split('\n')
  for(const s of ['','.en']){
    const records=csvRows(read(root+'expected'+s+'.csv')).slice(1)
    assert.deepEqual(records.map(r=>r[6]),urls)
    assert.deepEqual(records.map(r=>r[3]),['45 min','<5 h','7 h'])
    assert.deepEqual(records.map(r=>r[4]),s?['fits','uncertain','too long']:['可安排','无法确定','超时'])
    for(const r of records)assert(r.length===8&&r[7].trim())
    for(const u of urls)assert(read(root+'prompt'+s+'.txt').includes(u))
    const payload=JSON.parse(read(guide).split('const book=')[1].split('\n')[0])
    const card=payload.bundle.course[s?1:0]
    assert.equal(card.answer,read(root+'expected'+s+'.csv'))
    assert.deepEqual(card.courses.map(c=>[c.time,c.decision,c.url,c.reason]),records.map(r=>[r[3],r[4],r[6],r[7]]))
  }
})

test('back issues, sourced changes and answers stay reachable in both languages',()=>{
 const ids=new Set()
 const records=[...issues.flatMap(i=>[i.lead,...i.news,i.field]),...faq]
 for(const x of records){
  assert(!ids.has(x.id)&&/^[a-z0-9-]+$/.test(x.id))
  ids.add(x.id)
  for(const id of x.agents)assert(data.resources.some(r=>r.id===id))
  for(const u of x.sources)assert.equal(new URL(u[2]).protocol,'https:')
  if(x.task)assert(data.order.includes(x.task))
 }
 for(const [l,s] of ['','.en'].entries()){
  const nav=read('README'+s+'.md'), log=read('updates'+s+'.md'), qa=read('answers'+s+'.md')
  const archive=read('weekly/README'+s+'.md')
  for(const i of issues){
    const issue=read('weekly/'+i.number+s+'.md')
    assert(archive.includes(i.lead.title[l]))
    assert(issue.includes(i.lead.take[l])&&issue.includes(i.field.fact[l]))
    assert(issue.includes(i.lead.intro[l])&&!issue.includes(i.lead.intro[1-l]))
    if(i.lead.sample){
      const sample='weekly/'+i.lead.filename+s+'.csv'
      assert.equal(read(sample),i.lead.sample[l])
      const sampleRows=csvRows(read(sample))
      assert(sampleRows.length>1)
      if(i.number==='001'){
        assert.equal(sampleRows.at(-1).at(-1),'37')
        assert(!i.lead.exercise[l].includes('37'))
      }
    }
    for (const row of i.lead.rows||[])for(const cell of row)assert(issue.includes(cell[l]))
    if(i===issues[0])assert(nav.includes(i.deck[l])&&nav.includes(i.diaryTitle[l]))
    const svg=read('assets/issue-'+i.number+s+'.svg')
    assert(svg.includes(i.number)&&!/<script|<foreignObject|href="(?!#)/i.test(svg))
    assert.deepEqual(i.news.map(x=>x.date),i.news.map(x=>x.date).sort().reverse())
    for(const x of i.news){
      if(x.timing)assert(issue.includes(x.timing[l])&&log.includes(x.timing[l]))
      assert(x.date>=i.start&&x.date<=i.end&&x.sources.length)
      assert(log.includes(x.fact[l])&&log.includes(x.take[l])&&issue.includes(x.title[l])&&issue.includes(x.fact[l]))
      for(const u of x.sources)assert(log.includes(u[2])&&issue.includes(u[2]))
      if(i===issues[0])assert(nav.includes(x.title[l]))
    }
  }
  for(const x of faq)assert(qa.includes(x.title[l])&&qa.includes(x.take[l])&&x.sources.length)
 }
 assert.deepEqual(JSON.parse(read(guide).split('const book=')[1].split('\n')[0]).features,features)
})
test('site-only references are not recommendations and release labels match',()=>{
 for(const x of data.resources.filter(x=>x.linkOnly))assert(!data.cards.some(c=>c.links.includes(x.id)))
 assert.equal(issues[0].end,data.reviewed)
 assert(read('README.md').includes('template=question.md'))
 assert(fs.existsSync('.github/ISSUE_TEMPLATE/question.md'))
})

test('directory scenarios remain searchable from either language',()=>{
  const hits=(q,group='')=>data.resources.filter(r=>matchesAgent(data,r,q,group)).map(r=>r.id)
  for(const row of data.discover)for(const q of [...row.label,...row.terms]){
    for(const id of row.ids)assert(hits(q).includes(id),q+' -> '+id)
  }
  for(const q of ['简报','早报','BRIEF',' 定时 ']){
    assert(hits(q).includes('workbuddy'))
    assert(hits(q).includes('claude'))
    assert(!hits(q,'mainland').includes('claude'))
  }
  for(const q of ['酒店','hotel'])assert.deepEqual(hits(q).sort(),['gemini','research'])
  assert.deepEqual(hits('xyzw-not-in-directory'),[])
  assert(read(guide).includes('return matchesAgent(book,x,q,'))
})

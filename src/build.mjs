import {issues,faq,features} from './reading.mjs'
import {issueStrip} from './cover.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {makeText} from './format.mjs'
import {csvRows} from './check.mjs'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const read = p => fs.readFileSync(p, 'utf8').replaceAll('\r\n','\n')
const write = (file,s) => fs.writeFileSync(file, s.trimEnd()+'\n')
const book = JSON.parse(read('catalog.json'))
const agents = book.resources
const tasks = book.order.map(id => book.cards.find(c => c.id === id))
const groups = {
  mainland: ['国内入口','Mainland China'],
  web: ['日常工作与研究','Work and research'],
  cli: ['终端助手','Terminal assistants'],
  host: ['可自行部署','Self-hosted']
}
const ids = [...agents,...book.builders,...book.cards].map(c=>c.id)
assert.equal(new Set(ids).size, ids.length)
assert.deepEqual([...book.order].sort(),book.cards.map(c=>c.id).sort())
const agent = id => agents.find(r=>r.id===id)
for(const id of ids) assert.match(id,/^[a-z0-9-]+$/)
for(const item of [...agents,...book.builders]) {
  for(const u of [item.url,item.extra,item.terms].filter(Boolean)) assert.equal(new URL(u).protocol,'https:')
}
for(const r of agents) {
  assert(Object.hasOwn(groups, r.group) && r.terms)
  assert(r.linkOnly||tasks.some(c=>c.links.includes(r.id)),r.id)
}
for(const c of tasks) {
  assert(c.links.length>=2 && c.links.every(agent), c.id)
  for (const k of ['job','inputs','steps','accept','stop','instruction','check','example','mistake']) {
    assert(c[k].length===2 && c[k].every(s=>s.trim() && !s.includes('~~~')),c.id+' '+k)
  }
}
const author='https://github.com/crazycodeboy'
const repo=author+'/awesome-agent'
const download=repo+'/releases/latest/download/'
const offline=download+'awesome-agent.html'
const zip=download+'awesome-agent-kits.zip'
const a=(label,url)=>'['+label+']('+url+')'
const tag=(label,url)=>'<a href="'+url+'">'+label+'</a>'
const icon=id=>'<img src="assets/icons/'+id+'.svg" width="26" height="26" alt="">'
const h=(id,label)=>'## '+icon(id)+' '+label
const center=content=>'<p align="center">'+content+'</p>'
const badge=(file,name,url)=>tag('<img src="assets/icons/'+file+'.svg" alt="'+name+'">',url)
const anchor=id=>'<a id="'+id+'"></a>'
const table=(header,rows)=>[header,header.map(()=>'---'),...rows].map(xs=>'| '+xs.join(' | ')+' |').join('\n')
const more=(title,s)=>'<details>\n<summary><strong>'+title+'</strong></summary>\n\n'+s+'\n\n</details>'
function block(s) {
  const lines=[]
  for(const para of s.split('\n')){
    let line=''
    // Break at Chinese punctuation or English spaces. Keep paths and names intact.
    const chunks=/[\u4e00-\u9fff]/u.test(para) ? para.match(/[^，。！？、；]+[，。！？、；]*/gu) : para.match(/\S+\s*/gu)
    for(const unit of chunks||[]){
      const width=Array.from(line+unit).reduce((n,ch)=>n+(ch.codePointAt(0)>255?2:1),0)
      if (line && width>54){lines.push(line.trimEnd());line=''}
      line+=unit
    }
    lines.push(line.trimEnd())
  }
  return '~~~text\n'+lines.join('\n')+'\n~~~'
}
fs.mkdirSync('weekly',{recursive:true})
const out = (name,parts)=>write(name,parts.filter(Boolean).join('\n\n'))
for(const l of [0,1]) {
  const t=(zh,en)=>l?en:zh
  const md=(base,lang=l)=>base+(lang?'.en':'')+'.md'
  const index=md('README'), guide=md('examples'), catalog=md('agents'), test=md('comparison')
  const start=a(t('首页','Home'),index)
  const switchTo=file=>a(t('English','简体中文'),md(file,1-l))
  const display=r=>l&&r.nameEn?r.nameEn:r.name
  const ref=id=>a(display(agent(id)),catalog+'#'+id)
  const task=c=>a(c.job[l],guide+'#'+c.id)
  const howTo=a(t('案例包说明','Kit guide'),'kits/README.md'+t('','#english'))
  const take=a(t('下载三个任务包','Get all three kits'),zip)
  const launch=a(t('离线手册','Offline guide'),offline)
  const current=issues[0],lead=current.lead
  const updates=md('updates'), tips=md('answers')
  const question=repo+'/issues/new?template=question.md'
  const issueFile=i=>md('weekly/'+i.number)
  const issue=issueFile(current)
  const src=x=>x.sources.map(u=>a(u[l],u[2])).join(' · ')
  const day=date=>l?new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(date)):date.slice(5).replace('-','/')
  const stamp=x=>x.date+' · '+x.kind[l]
  const byId=id=>features.find(x=>x.id===id)
  const tip=id=>a(byId(id).title[l],tips+'#'+id)
  const dots=' · '
  const nav=[start,a(t('本期','This issue'),issue),a(t('找 Agent','Agents'),catalog),a(t('动态','Updates'),updates),a(t('入门与答疑','Q&A'),tips)]
  const thumb=i=>'!['+i.lead.title[l]+'](assets/issue-'+i.number+t('','.en')+'.svg)'
  const qLink=a(t('把你的问题写在这里','Ask a question'),question)
  const art=x=>x.agents.map(ref).join(dots)
  const related=x=>[art(x),x.task&&task(tasks.find(c=>c.id===x.task))].filter(Boolean).join(dots)
  const language=tag(t('English','简体中文'),md('README',1-l))
  const head=[
    '<h1 align="center"><img src="assets/cover.webp" width="100%" alt="Awesome Agent · '+book.file[l]+'"></h1>',
    center([badge('awesome','Awesome','https://awesome.re'),badge('download','Offline HTML',offline),
      badge('author','Follow crazycodeboy on GitHub',author)].join(' &nbsp; ')),
    center('<strong>'+t('发现值得用的 AI 智能体','Discover AI agents worth trying')+'</strong>　'+language),
    center([tag(t('周刊','Weekly'),issue),tag(t('找 Agent','Agents'),'#agents'),tag(t('新功能','News'),updates),tag(t('用法','Tips'),'#tasks'),tag(t('问答','Q&A'),tips)].join(' · ')),
    a(thumb(current),issue),
    current.deck[l],
    '**'+a(t('第 '+current.number+' 期 · ','#'+current.number+' · ')+lead.cta[l],issue)+'**'+dots+a(lead.tryLink[l],issue+'#dry-run')+dots+a(t('目录','Archive'),md('weekly/README')),
    h('sparkles',t('本周还有这几件事','Also this week')),
    current.news.map(x=>'- **'+day(x.date)+'**　'+a(x.title[l],updates+'#'+x.id)).join('\n'),
    anchor('agents'),h('rocket',t('发现 Agent','Find an agent')),
    t('**下周要交一份 PPT，我会先试一页。** 还在想讲什么，先用 Kimi 理提纲。图表得留给同事改，先让灵犀做最复杂的那页，导出来改个数字，看图能不能跟着变。','**I’d try one slide before making the whole deck.** For a rough outline, I’d start in Kimi. If a teammate needs to edit the charts, I’d export the hardest slide from WPS Lingxi and see if the chart updates when they change a number.')+' '+a(t('看这两款怎么选','How I’d choose'),tips+'#slides'),
    t('点产品名，查用法、费用和地区限制。','Open a name for first steps, pricing and regional limits.'),
    table([t('手头的事','What you have'),t('可以先看','Where to start')],book.discover.map(row=>[row.label[l],row.ids.map(ref).join(dots)])),
    '**'+a(t('浏览全部 '+agents.length+' 个条目','Browse all '+agents.length+' listings'),catalog)+'**'+dots+a(t('搭建工具与开发参考','Builder resources'),catalog+'#build'),
    h('bullseye',t('选型答疑和入门','Questions worth asking')),
    [tip('slides'),tip('research-pick'),tip('three-parts'),tip('memory'),tip('delivered')].map(x=>'- '+x).join('\n'),
    qLink+t('。说说手头有什么、想交出什么、卡在哪一步。','. Tell me what you have, what you need and where you got stuck.'),
    ['tasks','group-trip','group-inbox','group-brief','group-course'].map(anchor).join('\n'),h('open_book',t('使用手记','Field notes')),
    current.diaryTitle[l],
    current.diaryTeaser[l],
    a(t('看五份原始回答和测试条件','Five runs and their setup'),test)+dots+a(t('复制同一份模拟材料','Try the fictional notices'),'kits/weekly/paste'+t('','.en')+'.txt'),
    more(t('展开 8 种日常用法，前 3 项有练习文件','Eight everyday workflows, three with practice files'),table([t('想试的事','Try this'),t('会得到什么','What to expect')],tasks.map(c=>[task(c),c.result[l]]))),
    '**'+a(t('看所有用法','Browse workflows'),guide)+'**'+dots+take+dots+howTo,
    anchor('offline'),h('star',t('把这一期带走','Take this issue with you')),
    '**'+launch+'**'+t('　保存 HTML，浏览器打开就能读本期、筛选助手、复制练习，还能核对周报表格。查原文或使用在线助手时再联网。','　Open the file and select English at the top. Read this issue, filter agents, copy exercises and check the digest CSV offline. External links require internet access.'),
    a('!['+book.file[l]+'](assets/preview-'+t('zh','en')+'.png)',offline),
    t('点 Star 收藏这份目录。想收到新版本通知，在 Watch 里选 Custom → Releases。','Star the directory for your next search. Choose Watch → Custom → Releases for release notifications.'),
    a('@crazycodeboy',author)+dots+a(t('推荐一个 Agent','Suggest an agent'),repo+'/issues/new/choose')+dots+
      a(t('找 AI 工具','AI tools'),author+'/awesome-ai'+t('','/blob/main/README.en.md'))+dots+a(t('找现成技能','Reusable skills'),author+'/awesome-skill'+t('','/blob/main/README.en.md')),
    more(t('关于取舍和实测','How I choose and test'),t('我会优先写那些足以改变一次选择、一个设置或一笔订阅的变化。产品资料来自官方说明。关机安排没有做实机验证。动手记录只覆盖两款终端工具和一组中文模拟公告。国际版 Coze 只列出入口，方便跟国内版区分。','I prioritize changes that affect a choice, a setting or a subscription. The scheduling guide uses official documentation. I didn’t run a shutdown test. Hands-on evidence covers two terminal clients and one set of fictional Chinese notices. Coze Global is included only to distinguish the sites.')),
    book.reviewed+' · [Contributing](CONTRIBUTING.md) · [MIT](LICENSE) · ['+t('图标来源','Credits')+'](assets/icons/NOTICE.md)'
  ]
  out(index,head)
  const archive=['# '+t('周刊目录','Weekly archive'),a(t('首页','Home'),'../'+index)+dots+switchTo('README')]
  const logbook=['# '+t('新功能与产品变动','Product changes and new features'),[start,switchTo('updates'),...nav.slice(1,3),nav.at(-1)].join(dots),
    t('按公告或生效日期倒序。灰度功能分批开放，没看到入口时先查版本。以下依据官方资料，建议是我的判断。','Newest announcements or effective dates first. Staged releases may reach you later. Facts come from provider notes. The recommendations are my own.')]
  for(const entry of issues){
    const main=entry.lead, experience=entry.field
    write('assets/issue-'+entry.number+t('','.en')+'.svg',issueStrip(entry,l))
    const range=entry.start+' — '+entry.end
    archive.push('**'+a('#'+entry.number+'　'+main.title[l],md(entry.number))+'**　'+range,
      entry.news.map(z=>z.short[l]).join(dots))
    const issueHome=a(t('首页','Home'),'../'+index)
    const sample=main.sample&&main.filename+t('','.en')+'.csv'
    if(sample)write('weekly/'+sample,main.sample[l])
    const packet=['# '+main.title[l],[issueHome,switchTo(entry.number),a(t('周刊目录','Archive'),index),'#'+entry.number,range].join(dots),
      main.intro[l],main.rows&&table(main.rows[0].map(z=>z[l]),main.rows.slice(1).map(row=>row.map(z=>z[l]))),
      main.evidence[l]+' '+src(main),anchor('dry-run'),'## '+main.practiceTitle[l],
      main.take[l],sample&&a(main.practiceLink[l],sample)+t('　在 GitHub 文件页点 Download raw file，或在离线手册里点“保存样表 CSV”。','　On GitHub choose Download raw file, or use Save sample CSV in the offline guide.'),'> '+main.exercise[l],
      main.practiceNote[l]+(main.related?' '+a(byId(main.related).short[l],'../'+tips+'#'+main.related):''),
      '## '+t('这一周，哪些变化值得你动手？','What’s worth changing this week?')]
    logbook.push('## '+a('#'+entry.number,issueFile(entry))+'　'+range,entry.news.map(x=>'- '+a(x.title[l],'#'+x.id)).join('\n'))
    for(const x of entry.news){
      logbook.push(anchor(x.id),'### '+x.title[l],'**'+stamp(x)+'**',x.fact[l],x.timing?.[l],x.take[l],src(x)+dots+art(x))
      packet.push('### '+a(x.title[l],'../'+updates+'#'+x.id),stamp(x),x.fact[l],x.timing?.[l],x.take[l],src(x))
    }
    packet.push('## '+experience.title[l],experience.fact[l],experience.take[l],
      a(t('五份原始记录','Five recorded responses'),'../'+test)+dots+a(t('自己试一遍','Run the exercise'),'../'+guide+'#brief'),
      '---',[issueHome,a(t('发现 Agent','Agents'),'../'+catalog),a(t('问一个选型问题','Ask a question'),question)].join(dots))
    out(issueFile(entry),packet)
  }
  out(md('weekly/README'),archive)
  out(updates,[...logbook,nav.join(dots)])
  const answers=['# '+t('选型答疑与入门','Choosing an agent and learning the basics'),[...nav.slice(0,-1),switchTo('answers')].join(dots),
    t('这些问题由我选，建议也带着我的偏好。想对照自己用的版本，每篇末尾都有官方说明。','I picked these questions and explain how I’d decide. Each answer links to the documentation so you can check your own setup.'),
    faq.map(x=>'- '+a(x.title[l],'#'+x.id)).join('\n')]
  for(const x of faq)answers.push(anchor(x.id),'## '+x.title[l],x.fact[l],x.take[l],related(x),src(x))
  out(tips,[...answers,'---',qLink+dots+start])
  const directory=['# '+t('发现 Agent','Discover agents'),start+' · '+switchTo('agents')+' · '+a(t('同题实测','Field test'),test)+dots+a(t('新功能','Updates'),updates),
    Object.entries(groups).map(([id,names])=>a(names[l],'#section-'+id)).join(dots),
    t('资料核对日期 ','Checked ')+book.reviewed+t('。前两组无需先搭建工作流。国际版 Coze 仅列入口。地区标注以服务商页面为准，中文界面不能证明当地可用。费用描述只说明门槛，具体数额查看账号内的权益。','. The first two groups need no workflow builder. Coze Global is a site reference only. A translated interface does not establish regional availability. Check provider policies and your account for current limits and pricing.')]
  for (const [group,names] of Object.entries(groups)) {
    directory.push(anchor('section-'+group),'## '+names[l],agents.filter(r=>r.group===group).map(r=>a(display(r),'#'+r.id)).join(dots))
    for(const r of agents.filter(x=>x.group===group)){
      const src=[a(t('官方入口','Official page'),r.url)]
      if(r.url!==r.terms) src.push(a(t('使用条件','Access'),r.terms))
      if(r.extra)src.push(a(r.id==='kimi'?t('演示教程','Slides guide'):t('支持地区','Regions'),r.extra))
      directory.push(anchor(r.id),'### '+display(r),
        '**'+r.use[l]+'** '+r.start[l],
        r.cost[l]+' '+r.region[l]+t('。','.'),
        src.join(' · ')+' · '+(group==='cli'?a(t('准备练习目录','Set up the folder'),'kits/README.md#files'+t('','-en'))+' · '+a(t('终端对照','Terminal test'),test):r.id==='coze'?t('仅核对入口','Link only'):t('文档核对','Documentation only')),
        features.filter(x=>x.agents.includes(r.id)).map(x=>a(x.short[l],x.date?updates+'#'+x.id:x===lead?issue:x===current.field?test:tips+'#'+x.id)).join(dots),
        tasks.filter(c=>c.links.includes(r.id)).map(task).join(dots))
    }
  }
  directory.push(anchor('build'),'## '+t('进阶 · 搭建工作流','Advanced · Build a workflow'),
    t('先做完一次，再考虑长期维护。以下是平台或开发参考，不计入助手数量。','Try a one-off run before committing to maintenance. These platforms and references are separate from the agent count.'),
    ...book.builders.map(r=>'- '+a(r.name,r.url)+'　'+r.use[l]),start)
  out(catalog,directory)
  const pages=['# '+t('8 个 Agent 工作流','Eight agent workflows'),start+' · '+switchTo('examples')+' · '+take+' · '+howTo,
    t('有任务包时，先用包内材料。处理自己的任务时只提供必要的脱敏副本。下方是用法建议，哪些做过实测请看各项标注。','Start with the kit where available. Use sanitized copies for your own task. Each workflow identifies the available evidence.'),
    tasks.map(c=>'- '+a(c.job[l],'#'+c.id)).join('\n')]
  for(const [indexInGuide,c] of tasks.entries()){
    const original=indexInGuide+1
    pages.push(anchor(c.id),'## '+String(original).padStart(2,'0')+' · '+c.job[l],c.links.map(ref).join(' · '),
      '**'+c.result[l]+'**　'+c.proof[l], c.kit?a(t('打开任务包','Open kit'),'kits/'+c.kit+'/')+' · '+a(t('参考成品','Reference output'),'kits/'+c.kit+'/expected'+(l&&c.kit!=='photos'?'.en':'')+'.csv')+' · '+a(t('专用指令','Kit instructions'),'kits/'+c.kit+'/prompt'+t('','.en')+'.txt')+(c.id==='brief'?' · '+a(t('对照结果','Read the test'),test):''):'',
      '**'+t('准备','Prepare')+'**　'+c.inputs[l],
      '**'+t('换成自己的任务','Adapt to your data')+'**',block(makeText(c,l)),
      more(t('只想练习？展开虚构样例','Practice with fictional input'),block(makeText(c,l,'practice'))+'\n\n**'+t('核对要点','Check')+'**　'+c.check[l]+'\n\n**'+t('易错点','Pitfall')+'**　'+c.mistake[l]),
      a(t('返回任务表','Back to tasks'),index+'#tasks'))
  }
  out(guide,pages)
}

fs.mkdirSync('dist',{recursive:true})
const bundle={}
for(const c of tasks.filter(c=>c.kit)){
  const folder='kits/'+c.kit+'/'
  const isWeekly=c.kit==='weekly'
  bundle[c.id]=[0,1].map(l=>{
    const suffix=l?'.en':''
    let prompt=read(folder+(isWeekly?'paste':'prompt')+suffix+'.txt')
    if(c.kit==='photos') {
      const marker=l?' Return a preview':'只出预览'
      assert(prompt.includes(marker),'Update the photo input introduction')
      prompt=(l?'Read both camera inventories below.':'读取下方两张清单，保留每一条原路径。')+prompt.slice(prompt.indexOf(marker))+
        '\n\n'+['a','b'].map(k=>read(folder+'input/camera-'+k+'.csv')).join('\n')
    }
    const answer=read(folder+'expected'+(c.kit==='photos'?'':suffix)+'.csv')
    const result={prompt,answer}
    if(c.kit==='courses'){
      const [, ...rows]=csvRows(answer)
      result.courses=rows.map(([name,,,time,decision,,url,reason])=>{
        assert.equal(new URL(url).protocol,'https:')
        assert(reason && time && decision && prompt.split('\n').includes(url))
        return {name:name.replace('Google Introduction to Generative AI','Google Intro').replace(' (Coursera)',''),time,decision,url,reason}
      })
    }
    return result
  })
}
const payload={...book,features,bundle,samples:['paste-claude','paste-codex','files-claude'].map(k=>read('kits/weekly/runs/'+k+'.txt').trim())}
const app=read('src/app.html')
  .replace('@@COVER@@','data:image/webp;base64,'+fs.readFileSync('assets/cover.webp').toString('base64'))
  .replace('@@BOOK@@',()=>JSON.stringify(payload).replaceAll('<','\\u003c'))
  .replace('@@SEARCH@@',()=>read('src/search.mjs').split('// Module exports')[0])
  .replace('@@FORMAT@@',()=>read('src/format.mjs').split('// Module exports')[0])
  .replace('@@CHECK@@',()=>read('src/check.mjs').split('// Module exports')[0])
assert(!/@@[A-Z]+@@/.test(app))
write('dist/awesome-agent.html',app)
console.log('Built '+agents.length+' agent profiles and '+tasks.length+' workflows in two languages.')

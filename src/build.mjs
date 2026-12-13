import fs from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {makeText, skillFile} from './format.mjs'

process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const read = p=>fs.readFileSync(p,'utf8').replaceAll('\r\n','\n')
const write = (p,s)=>fs.writeFileSync(p,s.trimEnd()+'\n')
const book = JSON.parse(read('catalog.json'))
const {key,cards,resources} = book
const slug = 'awesome-' + key
const home = 'https://github.com/crazycodeboy/'
const repo = home + slug
const asset = repo + '/releases/latest/download/' + slug + '.html'
const title = {ai:'Awesome AI',skill:'Awesome Skill',agent:'Awesome Agent'}[key]
const skill = key === 'skill'
const agent = key === 'agent'
const resource = id => resources.find(r => r.id === id)
const number = i => String(i+1).padStart(2,'0')
const filename = en => en ? 'README.en.md' : 'README.md'
const guide = en => en ? 'examples.en.md' : 'examples.md'
const inline = (label, href) => '[' + label + '](' + href + ')'
function wrap(s) {
  const output = []
  for (const paragraph of s.split('\n')) {
    let line = ''
    const parts = paragraph.match(/[^。！？]+[。！？]?/gu) || ['']
    for (const part of parts) {
      const units = /[\u4e00-\u9fff]/u.test(part) ? part.split(/(?<=[，。；、！？])/u) : part.split(/(?<=\s)/u)
      for (const unit of units) {
        const width = Array.from(line + unit).reduce((n,c)=>n+(c.codePointAt(0)>255 ? 2 : 1),0)
        if (line && width>72) {
          output.push(line.trimEnd())
          line = ''
        }
        line += unit
      }
    }
    output.push(line.trimEnd())
  }
  return output.join('\n')
}


const fence = s => ['```text',wrap(s),'```'].join('\n')
const demo = (c,l) => makeText(c,l) + '\n\n' + (l?'Material':'材料') + '\n' + c.example[l]
const safeID = /^[a-z0-9]+(-[a-z0-9]+)*$/
for (const group of [cards,resources]) {
  assert.equal(new Set(group.map(x=>x.id)).size, group.length, 'Repeated ID')
  group.forEach(x=>assert.match(x.id,safeID))
}
for (const r of resources) {
  assert.equal(new URL(r.url).protocol,'https:')
  assert(cards.some(c=>c.links.includes(r.id)), 'Unreferenced '+r.id)
}
for (const c of cards) {
  assert(c.links.length>=2 && c.links.every(resource),c.id)
  for (const v of [c.title,c.category,c.instruction,c.example,c.check,c.mistake,...(agent?[c.stop]:[]),...(skill?[c.description]:[])]) {
    assert.equal(v.length,2)
    assert(v.every(x=>x && x.trim().length && !x.includes('```')))
  }
  if (skill) {
    assert(c.id.length <= 64 && c.description.join(' ').length <= 1024)
    fs.mkdirSync('skills/'+c.id,{recursive:true})
    write('skills/'+c.id+'/SKILL.md', skillFile(c))
  }
}
fs.mkdirSync('dist',{recursive:true})
const html = read('src/app.html')
  .replace('@@BOOK@@',()=>JSON.stringify(book).replaceAll('<','\\u003c'))
  .replace('@@FORMAT@@',()=>read('src/format.mjs').split('// Module exports')[0])
assert(!/@@[A-Z]+@@/.test(html))
write('dist/'+slug+'.html',html)

for (const l of [0,1]) {
  const t = (zh,en) => l ? en : zh
  const go = (c,i) => inline(number(i)+' · '+c.title[l],guide(l)+'#'+c.id)
  const lang = t('[English](README.en.md) · 简体中文','English · [简体中文](README.md)')
  const get = inline(t('下载离线版','Download offline')+' · HTML',asset)
  const pack = inline(t('下载技能包','Download skills')+' · ZIP',repo+'/releases/latest/download/everyday-skills.zip')
  const exampleLink = inline(t('全部示例与指令','Examples and instructions'),guide(l))
  const what = skill ? t('外部技能','external skills') : agent ? t('产品与搭建工具','products and builders') : t('工具与功能入口','tool and feature links')
  const count = t(cards.length+(skill?' 个原创技能':agent?' 份任务单':' 个日常任务')+' · '+resources.length+' 个'+what,
    cards.length+(skill?' original skills':agent?' delegation briefs':' everyday tasks')+' · '+resources.length+' '+what)
  const brief = skill ?
    t('技能是写给 AI 的一套可重复使用的步骤。直接粘贴指令就能试。支持 [Agent Skills](https://agentskills.io/specification) 的助手还可以读取整个技能文件夹。',
      'A skill is a set of instructions you can reuse. Paste the text into a chat, or use the complete folder with an assistant that supports [Agent Skills](https://agentskills.io/specification).') :
    agent ? t('一步就能答完的问题，先用普通对话。要查多处资料、按结果决定下一步时，再考虑智能体。下面的任务单默认只读你粘贴的材料。','Start with chat for a single question. Consider an agent when the next step depends on what it finds. Each brief starts with pasted material only.') :
    t('先用你已有的聊天助手跑一遍示例。需要转写、读表或做图时，再选对应工具。部分链接是帮助页或专用编辑器，可按提示词的要求检查成品。','Try a sample in your usual chat assistant. Choose a specialist tool for transcription, spreadsheets or design. Some links are guides or dedicated editors. Use the prompt as a checklist for their output.')
  const cta = t('如果你会再用这份手册，可以点 **Star** 收藏。关注 [@crazycodeboy](https://github.com/crazycodeboy)，查看下一批实用案例。','Star this guide to find it again. Follow [@crazycodeboy](https://github.com/crazycodeboy) for more worked examples.')
  const nav = [
    ['ai',t('选 AI 工具','Pick AI tools')],['skill',t('复用 Skill','Reuse a skill')],['agent',t('交给 Agent','Delegate to an agent')]
  ].filter(([k])=>k!==key).map(([k,n])=>inline(n,home+'awesome-'+k+(l?'/blob/main/README.en.md':''))).join(' · ')
  const readme = [
    '# '+title+' · '+book.file[l],
    lang+'　｜　'+exampleLink+'　｜　'+get+(skill?'　｜　'+pack:''),
    '**'+book.summary[l]+'**',
    count+' · '+t('最近核对 ','Reviewed ')+book.reviewed,
    '## '+t('先试一个例子','Try one example'),
    t('将下面整段复制到常用的 AI 对话框。','Copy the entire block into a chat assistant.'),
    fence(demo(cards[0],l)),
    '**'+t('核对答案','Check the answer')+'**　'+cards[0].check[l],
    '## '+t('按任务选','Choose a task'),brief,
    [t('| 点开看完整例子 | 参考入口 | 留意这些错误 |','| Open a worked example | Starting points | Watch out for |'),'| --- | --- | --- |',
      ...cards.map((c,i)=>'| '+go(c,i)+' | '+(skill?inline('SKILL.md','skills/'+c.id+'/SKILL.md')+' · ':'')+c.links.map(id=>inline(resource(id).name.split(' · ').at(-1),resource(id).url)).join(' · ')+' | '+c.mistake[l]+' |')].join('\n'),
    '## '+book.file[l],
    inline(t('下载 '+slug+'.html','Download '+slug+'.html'),asset)+t('，保存后用浏览器打开。可以搜索、切换语言、替换示例并复制文字。工具在本地运行，不调用模型。打开外部链接或把内容发给助手时，请先检查资料能否分享。',
      ' and open the saved file in a browser. Search, switch languages, replace sample input and copy the text. This local tool makes no model calls. Check what you can share before following a link or sending content to an assistant.'),
    skill ? t('下载 [技能合集]('+repo+'/releases/latest/download/everyday-skills.zip)，解压后按客户端说明选择需要的文件夹。每项都含 SKILL.md，全包无执行脚本。单独下载 SKILL.md 时，请保存在与文件头 name 相同的目录。','Download the [skill pack]('+repo+'/releases/latest/download/everyday-skills.zip), unzip it and select a skill folder following your client’s instructions. The pack contains no executable scripts. Save any standalone SKILL.md under its frontmatter name.') :
    agent ? t('离线版可以更换资料范围。文字约定不能代替真实的权限控制。试用时关闭写入、发送和付款权限，用副本核对第一轮结果。','Change the source scope in the offline edition. Written instructions cannot enforce permissions. Disable write, send and payment capabilities and check the first run on copies.') : '',
    inline('!['+book.file[l]+'](assets/preview-'+t('zh','en')+'.png)',asset),
    '## '+t('怎么挑选','How to choose'),
    skill ? t('下面是独立项目的技能源文件，链接锁定在核对过的版本，没有打进下载包。先看文件及其引用的脚本、所需权限和许可，再决定是否使用。','These are separate projects linked at a reviewed revision and excluded from the download. Inspect the skill, referenced scripts, permissions and license before use.') :
      agent ? t('直接用的助手适合先试一次。搭建平台适合已经跑通、需要反复执行的流程。可部署项目还需要技术维护。','Use a ready-made assistant for an initial trial. Builders suit repeatable workflows you already understand. Deployable projects need technical maintenance.') :
      t('从手上的材料和想要的成品出发。表中的建议是选用线索，任务里的示例可以拿来验收。','Start with the material you have and the output you want. The suggestions below pair with the checks in each example.'),
    [t('| 入口 | 适用情况与注意事项 |','| Resource | When to use it |'),'| --- | --- |',...resources.map(r=>'| '+inline(r.name,r.url)+' | '+r.use[l]+' |')].join('\n'),
    '## '+t('核对与反馈','Checks and feedback'),
    t('按具体任务、可查来源和可检查的结果收录。已核对链接或源文件。示例是虚构的教学材料，参考结果由本项目编写。没有逐一实测所有外部产品，功能、地区、费用与账号条件以各服务为准。',
      'Entries need a specific job, a source and a way to check the result. Links or source files were reviewed. The fictional examples and reference answers are original teaching material. External products were not all tested hands-on. Features, regions, pricing and account requirements vary.'),
    t('发现过期入口或有更好的例子？请[提交线索]('+repo+'/issues/new/choose)，只用虚构或脱敏材料。','Found a stale link or a better example? [Send a suggestion]('+repo+'/issues/new/choose) using synthetic or anonymized input.'),
    cta,nav+' · [Contributing](CONTRIBUTING.md) · [MIT](LICENSE)'
  ]
  write(filename(l), readme.filter(Boolean).join('\n\n'))

  const pages = [
    '# '+title+' · '+t('可复制示例','Worked examples'),
    inline(t('返回首页','Home'),filename(l))+' · '+inline(t('English','简体中文'),guide(1-l))+' · '+get,
    t('先复制整段试用，再换掉“材料”下方的内容。核对要点时看事实和条件，措辞可以不同。','Try an entire block, then replace the text under “Material”. Check the facts and conditions. The wording can vary.'),
    cards.map((c,i)=>'- '+inline(number(i)+' '+c.title[l],'#'+c.id)).join('\n')
  ]
  cards.forEach((c,i)=>{
    pages.push('<a id="'+c.id+'"></a>', '## '+number(i)+' · '+c.title[l],
      (skill?inline('SKILL.md','skills/'+c.id+'/SKILL.md')+' · ':'')+c.links.map(id=>inline(resource(id).name,resource(id).url)).join(' · '),
      fence(demo(c,l)), '**'+t('参考结果','Reference check')+'**　'+c.check[l],
      '**'+t('常见错误','Common error')+'**　'+c.mistake[l],
      inline(t('返回任务表','Back to tasks'),filename(l)))
  })
  write(guide(l),pages.join('\n\n'))
}
console.log(slug+' · '+cards.length+' examples, '+resources.length+' sources')
